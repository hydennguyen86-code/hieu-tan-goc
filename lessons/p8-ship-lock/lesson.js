/* Lesson: p8-ship-lock — Âu tàu: sao tàu nghìn tấn được nâng lên mà không cần cẩu? /
 * Ship locks: how is a thousand-tonne ship lifted without a crane?
 * Ý chính vật lí (bài mở rộng Áp suất chất lỏng và Lực đẩy Archimedes, KHTN 8):
 * (1) Buồng âu bê tông đặt giữa hai đoạn sông chênh mực, hai đầu có cửa thép và ống van nối nước;
 * (2) Mở van, buồng và sông thành hai bình thông nhau: phía nước cao có áp suất ở miệng ống lớn hơn
 *     nên nước tự chảy sang cho tới khi hai mặt nước ngang nhau (nhiều âu như Panama không dùng bơm);
 * (3) Tàu nổi vì lực đẩy Archimedes bằng trọng lượng tàu; nước dâng chậm nên tàu cứ nổi theo mặt nước
 *     mà lên cao mà không cần cẩu hay lực đẩy lớn hơn hẳn trọng lượng;
 * (4) Khi mực hai bên chênh nhau, phía nước cao ép lên cửa mạnh hơn nhiều nên cửa bị khoá chặt;
 *     chỉ mở cửa khi hai mực ngang nhau. Cửa hai cánh chữ V hướng về phía nước cao để nước ép càng khít;
 * (5) Thể tích nước mỗi lần dâng = diện tích buồng × độ dâng (V = S · h), không phụ thuộc tàu to hay nhỏ;
 *     lúc đầu nước vào nhanh vì chênh mực lớn, gần đầy thì chậm lại; dây neo phải nới/thu theo nước và
 *     người xem phải đứng sau lan can an toàn.
 *
 * Nguồn tham khảo (ngày đọc 2026-12-27):
 * - Tuổi Trẻ 2/9/2024, https://tuoitre.vn/doc-dao-kenh-dao-panama-thu-nho-cua-viet-nam-20240901155431533.htm [trích]:
 *   buồng âu dài 179 m, rộng 17 m, cửa thép 87 tấn, tàu tới 3 000 tấn; qua kênh hơn 20 phút thay cho 5 giờ đi vòng.
 * - Báo Xây dựng 24/6/2025, https://baoxaydung.vn/kenh-dao-panama-thu-nho-giua-dong-bang-bac-bo-192250621072052595.htm [trích]:
 *   van điều tiết để mực nước trong buồng bằng mực nước bên ngoài rồi mới mở cửa kia.
 * - Báo Chính phủ 25/7/2023, https://baochinhphu.vn/mo-luong-duong-thuy-noi-diaquoc-giakenh-va-au-tau-nghia-hung-102230725182947982.htm [trích]:
 *   ngày mở luồng 25/7/2023 (kênh Nghĩa Hưng nối sông Đáy với sông Ninh Cơ).
 * - Công binh Lục quân Hoa Kì, https://www.nrc.gov/docs/ml0809/ml080980172.pdf [trích]:
 *   cửa chỉ mở, đóng được khi mực nước hai bên bằng nhau; hai cánh khép góc hướng về phía nước cao; nước tự chảy, không bơm.
 * - Cơ quan Kênh đào Panama, https://pancanal.com/en/design-of-the-locks/ [trích]:
 *   không dùng bơm; nước vào qua các lỗ ở sàn buồng.
 * - Canal & River Trust (Anh), https://canalrivertrust.org.uk/canals-and-rivers/how-does-a-canal-lock-work [trích]:
 *   trình tự đóng cửa, mở van, bằng mực thì mở cửa.
 * - Kiến thức chung suy ra từ lực đẩy Archimedes và vận hành âu tàu: dây neo phải nới/thu theo mực nước;
 *   lượng nước mỗi lần dâng không phụ thuộc cỡ tàu nổi.
 *
 * Quy ước tính toán: mọi kích thước buồng, mực nước, thời điểm và tình huống trong câu hỏi là giả sử
 * (ghi rõ trên màn hình), trừ số liệu thật có nguồn của kênh và âu tàu Nghĩa Hưng. */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card, D = KL.widgets['p8-ship-lock/lab'].model.draw;
  var path = D.path, rect = D.rect, poly = D.poly, dot = D.dot,
    ship = D.ship, lockView = D.lockView, miterTop = D.miterTop;
  var INK = '#0f172a', RED = '#dc2626', BLUE = '#1d4ed8', GREEN = '#15803d', LINE = '#334155',
    ORANGE = '#ea580c', GREY = '#cbd5e1', WALL_FILL = '#94a3b8',
    WATER = '#bae6fd', WATER_DEEP = '#7dd3fc', SURF = '#0284c7',
    GATE = '#475569', GATE_DARK = '#1e293b', SHIP = '#dc2626', SHIP_BLUE = '#2563eb';

  function nbVi(s) {
    return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')
      .replace(/(\d) (m³|m²|cm|m|tấn|phút|giờ|giây)(?![a-zà-ỹ²³])/g, '$1\u00a0$2');
  }
  function nbEn(s) {
    return s.replace(/(\d) (m³|m²|cm|m|min|s)(?![a-z²³])/g, '$1\u00a0$2');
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

  /* ---------- hook figure: ship inside lock between lower river and higher river + ? ---------- */
  var figHook = card(
    lockView({
      x0: 14, x1: 386, topY: 70, floorY: 186, leftGateX: 102, rightGateX: 292,
      leftY: 158, midY: 158, rightY: 100, showValve: false,
      ship: { w: 104, h: 24, sub: 11, hull: SHIP }
    }) +
    same(200, 48, '?', RED, 38),
    220
  );

  /* ---------- learning part 1: lock parts, connected vessels, floating up, draining down ---------- */
  var figLockParts = card(
    lab(200, 26, 'buồng bê tông hai đầu cửa', 'concrete lock, two gates', BLUE) +
    lockView({
      x0: 14, x1: 386, topY: 78, floorY: 170, leftGateX: 104, rightGateX: 296,
      leftY: 146, midY: 146, rightY: 104, valveOpen: false,
      ship: { w: 86, h: 20, sub: 9, hull: SHIP_BLUE }
    }) +
    lab(100, 218, 'cửa thép', 'steel gates', INK) +
    lab(300, 218, 'ống van nước', 'water valve', BLUE),
    252
  );

  var figConnected = card(
    lab(102, 26, 'áp suất thấp', 'lower pressure', BLUE) +
    lab(298, 26, 'áp suất cao', 'higher pressure', RED) +
    lockView({
      x0: 14, x1: 386, topY: 78, floorY: 170, leftGateX: 84, rightGateX: 264,
      leftY: 148, midY: 140, rightY: 98, valveOpen: true, flowArrows: true,
      ship: false
    }) +
    lab(200, 218, 'bình thông nhau: tự chảy', 'connected: water flows', BLUE),
    252
  );

  var figShipFloat = card(
    lockView({
      x0: 14, x1: 274, topY: 74, floorY: 170, leftGateX: 68, rightGateX: 222,
      leftY: 148, midY: 122, rightY: 98, valveOpen: true,
      ship: { w: 84, h: 20, sub: 9, hull: SHIP }
    }) +
    go(198, 114, 198, 82, GREEN, 4.5) +
    same(310, 92, 'Fₐ', BLUE, 22) +
    same(356, 92, 'P', RED, 22) +
    go(310, 164, 310, 108, BLUE, 6) +
    go(356, 108, 356, 164, RED, 6) +
    lab(200, 218, 'Fₐ = P: tàu nổi lên theo', 'Fₐ = P: ship rises afloat', BLUE),
    252
  );

  var figDrainDown = card(
    lab(200, 26, 'xả nước ra phía sông thấp', 'drain to the lower river', BLUE) +
    lockView({
      x0: 14, x1: 386, topY: 78, floorY: 170, leftGateX: 104, rightGateX: 296,
      leftY: 148, midY: 128, rightY: 104, showValve: false, valveLeftOpen: true,
      ship: { w: 84, h: 20, sub: 9, hull: SHIP }
    }) +
    go(200, 64, 200, 90, ORANGE, 5) +
    lab(200, 218, 'chiều ngược: tàu hạ xuống', 'going down: ship lowers', ORANGE),
    252
  );

  /* ---------- learning part 2: gate force balance, V-shaped miter gate, water volume, ship size ---------- */
  var figGateBalance = card(
    lab(200, 26, 'lực ép lên hai mặt cửa', 'push on both gate faces', INK) +
    /* Left: unequal levels */
    rect(14, 148, 86, 36, WATER, null, 0, 0) +
    rect(100, 92, 86, 92, WATER_DEEP, null, 0, 0) +
    path('M14,148 H100 M100,92 H186', SURF, 2.8) +
    rect(96, 74, 8, 110, GATE, GATE_DARK, 1.8, 1) +
    rect(14, 184, 172, 10, WALL_FILL, LINE, 2, 2) +
    go(130, 110, 112, 110, RED, 5) +
    go(156, 138, 112, 138, RED, 5) +
    go(182, 166, 112, 166, RED, 5) +
    go(70, 166, 88, 166, BLUE, 5) +
    /* Right: equal levels */
    rect(214, 100, 172, 84, WATER_DEEP, null, 0, 0) +
    path('M214,100 H386', SURF, 2.8) +
    rect(296, 74, 8, 110, GATE, GATE_DARK, 1.8, 1) +
    rect(214, 184, 172, 10, WALL_FILL, LINE, 2, 2) +
    go(262, 126, 288, 126, BLUE, 4.5) +
    go(234, 158, 288, 158, BLUE, 4.5) +
    go(338, 126, 312, 126, BLUE, 4.5) +
    go(366, 158, 312, 158, BLUE, 4.5) +
    path('M200,62 V194', GREY, 2) +
    lab(100, 218, 'chênh mực', 'unequal', RED) +
    lab(300, 218, 'ngang mực', 'level: opens', GREEN),
    252
  );

  var figMiterGate = card(
    lab(100, 26, 'nước thấp', 'low water', BLUE) +
    lab(300, 26, 'nước cao', 'high water', BLUE) +
    miterTop(26, 68, 348, 114, { tip: 38, arrows: true }) +
    lab(200, 218, 'cửa chữ V: ép càng khít', 'V-gate: pressed tighter', BLUE),
    252
  );

  var figWaterVol = card(
    same(200, 34, 'V = S · h', INK, 24) +
    same(190, 68, 'S', BLUE, 22) +
    rect(56, 84, 264, 92, '#e2e8f0', LINE, 2.2, 4) +
    rect(58, 136, 260, 38, WATER, null, 0, 0) +
    rect(58, 96, 260, 40, '#38bdf8', BLUE, 2, 0, ' fill-opacity="0.7" stroke-dasharray="5 3"') +
    path('M58,96 H318', SURF, 3) +
    path('M334,96 V136 M328,96 H340 M328,136 H340', RED, 2.5) +
    same(356, 124, 'h', RED, 22) +
    lab(200, 218, 'diện tích buồng × độ dâng', 'chamber area × rise', BLUE),
    252
  );

  var figSameVol = card(
    lab(200, 26, 'phần chìm tàu không đổi', 'submerged hull unchanged', GREEN) +
    /* Left: small ship */
    rect(26, 76, 148, 104, '#e2e8f0', LINE, 2, 3) +
    rect(28, 152, 144, 26, WATER, null, 0, 0) +
    rect(28, 112, 144, 40, '#38bdf8', null, 0, 0, ' fill-opacity="0.55"') +
    path('M28,152 H172', '#0369a1', 1.8, ' stroke-dasharray="4 3"') +
    path('M28,112 H172', SURF, 2.8) +
    ship(100, 112, { w: 44, h: 14, sub: 6, hull: SHIP_BLUE, cargo: false }) +
    /* Right: big ship (> 2.5x wider) */
    rect(226, 76, 148, 104, '#e2e8f0', LINE, 2, 3) +
    rect(228, 152, 144, 26, WATER, null, 0, 0) +
    rect(228, 112, 144, 40, '#38bdf8', null, 0, 0, ' fill-opacity="0.55"') +
    path('M228,152 H372', '#0369a1', 1.8, ' stroke-dasharray="4 3"') +
    path('M228,112 H372', SURF, 2.8) +
    ship(300, 112, { w: 112, h: 24, sub: 12, hull: SHIP }) +
    path('M200,62 V192', GREY, 2) +
    lab(100, 218, 'tàu nhỏ', 'small ship', BLUE) +
    lab(300, 218, 'tàu lớn', 'big ship', RED),
    252
  );

  /* ---------- learning part 3: mooring rope and level-gap flow speed ---------- */
  var figMooring = card(
    lab(200, 26, 'giữ dây theo mực nước', 'adjust rope with water', BLUE) +
    rect(14, 84, 82, 100, WALL_FILL, LINE, 2, 2) +
    rect(68, 70, 14, 14, GATE_DARK, INK, 1.8, 3) +
    rect(96, 136, 290, 48, WATER_DEEP, null, 0, 0) +
    path('M96,136 H386', SURF, 3) +
    ship(222, 136, { w: 100, h: 22, sub: 10, hull: SHIP_BLUE }) +
    path('M78,76 Q116,120 174,126', '#78350f', 3.5, ' stroke-linecap="round"') +
    go(346, 128, 346, 86, GREEN, 4.5) +
    go(346, 132, 346, 170, GREEN, 4.5) +
    lab(200, 218, 'nới hoặc thu dây cho êm', 'ease or haul smoothly', GREEN),
    252
  );

  var figFlowSpeed = card(
    lab(200, 26, 'chênh mực và sức chảy', 'level gap and flow', BLUE) +
    /* Left: big level gap, thick arrow */
    rect(14, 156, 88, 28, WATER_DEEP, null, 0, 0) +
    rect(108, 90, 78, 94, WATER, null, 0, 0) +
    path('M14,156 H102 M108,90 H186', SURF, 2.6) +
    rect(102, 74, 6, 110, GATE, GATE_DARK, 1.6, 1) +
    rect(14, 184, 172, 10, WALL_FILL, LINE, 2, 2) +
    rect(82, 186, 44, 6, '#38bdf8', GATE_DARK, 1.2, 2) +
    go(132, 174, 78, 174, BLUE, 6.5) +
    /* Right: small level gap, thin short arrow */
    rect(214, 104, 88, 80, WATER_DEEP, null, 0, 0) +
    rect(308, 90, 78, 94, WATER, null, 0, 0) +
    path('M214,104 H302 M308,90 H386', SURF, 2.6) +
    rect(302, 74, 6, 110, GATE, GATE_DARK, 1.6, 1) +
    rect(214, 184, 172, 10, WALL_FILL, LINE, 2, 2) +
    rect(282, 186, 44, 6, '#38bdf8', GATE_DARK, 1.2, 2) +
    go(318, 174, 294, 174, BLUE, 3) +
    path('M200,62 V194', GREY, 2) +
    lab(100, 218, 'chênh nhiều', 'big gap', RED) +
    lab(300, 218, 'chênh ít', 'small gap', BLUE),
    252
  );

  /* ---------- summary map ---------- */
  var figSummary = card(
    lockView({
      x0: 14, x1: 186, topY: 36, floorY: 132, leftGateX: 54, rightGateX: 146,
      leftY: 112, midY: 96, rightY: 72, valveOpen: true,
      ship: { w: 54, h: 16, sub: 7, hull: SHIP }
    }) +
    miterTop(222, 22, 156, 62, { tip: 18, arrows: false }) +
    poly('300,96 278,138 322,138', '#fef08a', RED, 3.5) +
    path('M300,110 V123', RED, 3.5, ' stroke-linecap="round"') +
    dot(300, 131, 2.5, RED) +
    path('M200,14 V152', GREY, 2) +
    lab(100, 180, 'nước tự chảy', 'water flows', BLUE) +
    lab(300, 180, 'ngang mới mở', 'level to open', GREEN) +
    lab(100, 232, 'tàu nổi theo', 'ship floats up', BLUE) +
    lab(300, 232, 'sau lan can', 'behind rail', ORANGE),
    274
  );

  /* ---------- question figures (NO answers leaked!) ---------- */
  var figC1 = card(
    lab(100, 26, 'chênh 1 m', '1 m gap', RED) +
    lab(300, 26, 'ngang mực', 'level', GREEN) +
    /* Left: unequal levels, gate stuck */
    rect(14, 150, 96, 34, WATER_DEEP, null, 0, 0) +
    rect(110, 100, 76, 84, WATER, null, 0, 0) +
    path('M14,150 H110 M110,100 H186', SURF, 2.6) +
    rect(106, 74, 8, 110, GATE, GATE_DARK, 1.8, 1) +
    rect(14, 184, 172, 10, WALL_FILL, LINE, 2, 2) +
    same(58, 112, '?', RED, 30) +
    /* Right: level water, gate open */
    rect(214, 100, 172, 84, WATER_DEEP, null, 0, 0) +
    path('M214,100 H386', SURF, 2.6) +
    rect(306, 74, 8, 16, GATE, GATE_DARK, 1.6, 1) +
    rect(214, 184, 172, 10, WALL_FILL, LINE, 2, 2) +
    path('M200,62 V194', GREY, 2) +
    lab(200, 218, 'vì sao lúc kẹt, lúc nhẹ?', 'why stuck, then easy?', RED),
    252
  );

  var figC2 = card(
    lab(200, 26, 'nước sắp hạ xuống 2 m', 'water about to drop 2 m', BLUE) +
    rect(14, 84, 82, 100, WALL_FILL, LINE, 2, 2) +
    rect(68, 70, 14, 14, GATE_DARK, INK, 1.8, 3) +
    rect(96, 108, 290, 76, WATER_DEEP, null, 0, 0) +
    path('M96,108 H386', SURF, 3) +
    path('M96,158 H386', '#0369a1', 2, ' stroke-dasharray="6 4"') +
    ship(212, 108, { w: 94, h: 20, sub: 9, hull: SHIP }) +
    path('M78,76 Q116,96 168,100', '#78350f', 3.5, ' stroke-linecap="round"') +
    go(304, 112, 304, 154, BLUE, 5) +
    same(358, 86, '?', RED, 30) +
    lab(200, 218, 'nên làm gì với dây neo?', 'what to do with the rope?', RED),
    252
  );

  var figP1 = card(
    lab(100, 26, 'lúc đầu', 'at start', BLUE) +
    lab(300, 26, 'dâng 1,5 m', 'up 1.5 m', BLUE) +
    /* Left: ship resting at low level */
    rect(14, 150, 172, 34, WATER_DEEP, null, 0, 0) +
    path('M14,150 H186', SURF, 2.8) +
    ship(100, 150, { w: 68, h: 18, sub: 8, hull: SHIP_BLUE }) +
    rect(14, 184, 172, 10, WALL_FILL, LINE, 2, 2) +
    /* Right: same ship resting 1.5 m higher, no force arrows */
    rect(214, 114, 172, 70, WATER_DEEP, null, 0, 0) +
    path('M214,114 H386', SURF, 2.8) +
    ship(292, 114, { w: 68, h: 18, sub: 8, hull: SHIP_BLUE }) +
    rect(214, 184, 172, 10, WALL_FILL, LINE, 2, 2) +
    same(358, 86, '?', RED, 30) +
    path('M200,62 V194', GREY, 2) +
    lab(200, 218, 'so lực đẩy hai lúc?', 'compare buoyant forces?', RED),
    252
  );

  var figP2 = card(
    lab(100, 26, '2 000 tấn', '2,000 t', RED) +
    lab(300, 26, '200 tấn', '200 t', BLUE) +
    /* Left: big 2 000 t ship */
    rect(26, 76, 148, 104, '#e2e8f0', LINE, 2, 3) +
    rect(28, 152, 144, 26, WATER, null, 0, 0) +
    path('M28,152 H172', SURF, 2.8) +
    path('M28,112 H172', '#0369a1', 2, ' stroke-dasharray="5 4"') +
    ship(100, 152, { w: 110, h: 24, sub: 12, hull: SHIP }) +
    /* Right: small 200 t ship */
    rect(226, 76, 148, 104, '#e2e8f0', LINE, 2, 3) +
    rect(228, 152, 144, 26, WATER, null, 0, 0) +
    path('M228,152 H372', SURF, 2.8) +
    path('M228,112 H372', '#0369a1', 2, ' stroke-dasharray="5 4"') +
    ship(300, 152, { w: 44, h: 14, sub: 6, hull: SHIP_BLUE, cargo: false }) +
    path('M200,62 V192', GREY, 2) +
    lab(200, 218, 'tàu lớn cần nhiều nước?', 'big ship needs more?', RED),
    252
  );

  var figP3 = card(
    lab(100, 26, 'cửa thấp mở', 'low gate open', RED) +
    lab(300, 26, 'van cao mở', 'high valve on', BLUE) +
    lockView({
      x0: 14, x1: 386, topY: 78, floorY: 170, leftGateX: 104, rightGateX: 296,
      leftY: 148, midY: 148, rightY: 100, leftGateOpen: true, rightGateOpen: false,
      valveOpen: true, ship: { w: 80, h: 20, sub: 9, hull: SHIP }
    }) +
    same(200, 110, '?', RED, 28) +
    lab(200, 218, 'mực nước buồng sẽ ra sao?', 'what happens to the lock?', RED),
    252
  );

  /* figP4: prints ONLY givens (120 m, 12 m, 1.5 m, 360 m³/min), never 6, 2160, 4, 777600 or 1440 */
  var figP4 = card(
    lab(200, 26, '120 m × 12 m (giả sử)', '120 m × 12 m (assumed)', BLUE) +
    rect(32, 86, 174, 84, '#e2e8f0', LINE, 2.2, 4) +
    rect(34, 132, 170, 36, WATER, null, 0, 0) +
    rect(34, 96, 170, 36, '#38bdf8', BLUE, 2, 0, ' fill-opacity="0.7" stroke-dasharray="5 3"') +
    path('M34,96 H204', SURF, 2.8) +
    path('M220,96 V132 M214,96 H226 M214,132 H226', RED, 2.5) +
    lab(314, 112, 'dâng 1,5 m', 'rise 1.5 m', RED) +
    lab(200, 196, 'van: 360 m³ / phút', 'valve: 360 m³ / min', BLUE) +
    lab(200, 250, 'mấy phút thì đủ?', 'how many minutes?', RED),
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

  /* figP6: neutral table of 4 assumed moments; every row shares identical styling */
  var P6_ROWS = [
    ['A', '2,1', '2.1', '3,4', '3.4', 'đóng', 'shut', 'closed'],
    ['B', '3,4', '3.4', '3,4', '3.4', 'đóng', 'shut', 'closed'],
    ['C', '3,1', '3.1', '3,4', '3.4', 'đóng', 'shut', 'closed'],
    ['D', '2,1', '2.1', '3,4', '3.4', 'mở', 'open', 'open']
  ];
  var figP6 = card(
    lab(200, 26, '4 thời điểm (giả sử)', '4 moments (assumed)', BLUE) +
    lab(112, 74, 'buồng m', 'lock m', INK) +
    lab(216, 74, 'sông m', 'river m', INK) +
    lab(326, 74, 'cửa thấp', 'low gate', INK) +
    P6_ROWS.map(function (r, i) {
      var y0 = 114 + i * 62;
      return rect(12, y0, 376, 56, '#ffffff', '#94a3b8', 2, 8,
        ' class="trow" data-moment="' + r[0] + '" data-lock="' + r[2] + '" data-river="' + r[4] + '" data-gate="' + r[7] + '"') +
        same(36, y0 + 36, r[0], INK, 22) +
        lab(112, y0 + 24, r[1], r[2], BLUE) +
        lab(216, y0 + 24, r[3], r[4], BLUE) +
        lab(326, y0 + 24, r[5], r[6], INK);
    }).join(''),
    374
  );

  var figA1 = card(
    lab(100, 26, 'lúc đầu', 'at start', RED) +
    lab(300, 26, 'gần đầy', 'near full', BLUE) +
    /* Left: big gap, fast rise */
    rect(14, 160, 88, 24, WATER_DEEP, null, 0, 0) +
    rect(108, 112, 78, 72, WATER, null, 0, 0) +
    path('M14,160 H102 M108,112 H186', SURF, 2.6) +
    rect(102, 86, 6, 98, GATE, GATE_DARK, 1.6, 1) +
    rect(14, 184, 172, 10, WALL_FILL, LINE, 2, 2) +
    rect(82, 186, 44, 6, '#38bdf8', GATE_DARK, 1.2, 2) +
    go(42, 152, 42, 118, BLUE, 4) +
    go(72, 152, 72, 118, BLUE, 4) +
    /* Right: small gap, slow rise + ? */
    rect(214, 118, 88, 66, WATER_DEEP, null, 0, 0) +
    rect(308, 112, 78, 72, WATER, null, 0, 0) +
    path('M214,118 H302 M308,112 H386', SURF, 2.6) +
    rect(302, 86, 6, 98, GATE, GATE_DARK, 1.6, 1) +
    rect(214, 184, 172, 10, WALL_FILL, LINE, 2, 2) +
    rect(282, 186, 44, 6, '#38bdf8', GATE_DARK, 1.2, 2) +
    same(258, 92, '?', RED, 28) +
    path('M200,62 V194', GREY, 2) +
    lab(200, 218, 'vì sao gần đầy lại chậm?', 'why slower near the top?', RED),
    252
  );

  var figA2 = card(
    lab(200, 26, 'bạn rủ trèo qua lan can', 'climbing past the rail?', RED) +
    /* Concrete bank, safety railing, wet steps into swirling lock water */
    rect(14, 102, 152, 82, WALL_FILL, LINE, 2, 2) +
    path('M116,74 H158 M122,74 V102 M152,74 V102 M116,88 H158', GATE_DARK, 3) +
    /* Person behind railing */
    path('M68,84 L64,102 M76,84 L80,102', LINE, 3.5, ' stroke-linecap="round"') +
    rect(65, 68, 14, 18, BLUE, INK, 1.6, 3) +
    dot(72, 60, 6.5, '#fdba74', INK) +
    /* Steep wet steps & swirling water */
    poly('166,102 184,102 184,120 198,120 198,136 166,136', '#64748b', LINE, 1.8) +
    rect(166, 134, 220, 50, WATER_DEEP, null, 0, 0) +
    path('M166,134 H386', SURF, 3) +
    path('M216,154 Q234,142 252,154 Q270,166 288,154', BLUE, 2.6) +
    path('M240,170 Q258,158 276,170 Q294,180 312,170', BLUE, 2.4) +
    same(278, 104, '?', RED, 34) +
    lab(200, 218, 'con chọn cách nào?', 'what do you choose?', BLUE),
    252
  );

  /* figA3: neutral drawing for open question (NO green, NO checkmarks, NO lift-answer arrows!) */
  var figA3 = card(
    lab(200, 26, 'tàu nặng hàng nghìn tấn', 'a thousand-tonne ship', INK) +
    lockView({
      x0: 14, x1: 386, topY: 74, floorY: 140, leftGateX: 98, rightGateX: 302,
      leftY: 124, midY: 100, rightY: 100, showValve: false,
      ship: { w: 100, h: 20, sub: 9, hull: SHIP }
    }) +
    rect(124, 158, 152, 38, '#e2e8f0', '#64748b', 2, 6, ' stroke-dasharray="5 4"') +
    same(200, 186, '?', RED, 24) +
    lab(200, 224, 'dưới đáy có máy đẩy?', 'pusher under the floor?', RED),
    260
  );

  var altConnected = q('Hai bình thông nhau gồm buồng âu nước thấp và sông nước cao nối qua ống van mở, mũi tên xanh chỉ nước tự chảy sang buồng.',
    'Connected vessels: a lower lock chamber and higher river joined by an open culvert valve, with blue arrows showing water flowing in.');
  var altFloat = q('Tàu nổi trong buồng âu đang dâng nước, bên phải vẽ mũi tên Fₐ hướng lên và mũi tên P hướng xuống dài bằng nhau.',
    'A ship floating in a filling lock chamber, with equal-length upward arrow Fₐ and downward arrow P on the right.');
  var altGateBal = q('Bên trái hai mực nước chênh nhau, mũi tên đỏ phía nước cao ép mạnh vào cửa. Bên phải hai mực ngang nhau, mũi tên hai bên bằng nhau.',
    'On the left, unequal water levels press far harder from the high side. On the right, level water pushes equally on both sides.');
  var altVol = q('Khối nước dâng thêm trong buồng âu hình hộp chữ nhật có diện tích mặt S, chiều cao dâng h và công thức V = S · h.',
    'The added rectangular water slab inside a lock chamber with water surface area S, rise height h, and formula V = S · h.');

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
    id: 'p8-ship-lock',
    version: 1,
    minutes: 30,
    summary: q('Bài mở rộng Áp suất chất lỏng và Lực đẩy Archimedes. Nhờ đâu tàu lớn vượt bậc nước giữa hai sông?',
      'An extension of Liquid pressure and Buoyancy. How does a huge ship cross a water step between two rivers?'),
    terms: [
      q('âu tàu', 'ship lock'),
      q('buồng âu', 'lock chamber'),
      q('áp suất chất lỏng', 'liquid pressure'),
      q('lực đẩy Archimedes', 'Archimedes’ buoyant force'),
      q('bình thông nhau', 'connected vessels')
    ],
    videos: [
      { kind: 'video', lang: 'vi', source: 'VnExpress', verified: '2026-12-29', title: q('Kênh đào 100 triệu USD rút ngắn 8 tiếng lái tàu', 'The canal that saves ships eight hours (Vietnamese)'), url: 'https://www.youtube.com/watch?v=zCPTtEsGDbQ' },
      { kind: 'video', lang: 'en', source: 'Sliced Open 3D', verified: '2026-12-29', title: q('Âu tàu nâng thuyền: không bơm, chỉ nhờ trọng lực (tiếng Anh)', 'How does a canal lock lift a boat? No pump, just gravity'), url: 'https://www.youtube.com/watch?v=-QF1wo9K-qk' }
    ],
    steps: {
      hook: {
        scenario: q('Kênh Nghĩa Hưng (Nam Định cũ, nay thuộc tỉnh Ninh Bình) nối sông Đáy với sông Ninh Cơ, mở luồng tháng 7 năm 2023. Mực nước hai sông chênh nhau và đổi theo thuỷ triều. Giữa kênh có âu tàu bằng bê tông dài 179 m, rộng 17 m cho tàu tới 3 000 tấn qua trong hơn 20 phút, thay cho đường vòng khoảng 5 giờ.',
          'The Nghia Hung canal (former Nam Dinh, now Ninh Binh) links the Day and Ninh Co rivers, opened in July 2023. Their water levels differ and shift with the tide. Mid-canal sits a concrete lock 179 m long and 17 m wide, letting ships up to 3,000 tonnes pass in just over 20 minutes instead of a 5 hour detour.'),
        prompt: q('Để nâng con tàu nặng hàng nghìn tấn từ mực sông thấp lên mực sông cao, âu tàu dùng cách nào?',
          'How does a ship lock lift a ship weighing thousands of tonnes from the lower river to the higher river?'),
        figure: {
          svg: figHook,
          alt: q('Buồng âu tàu nằm giữa sông thấp bên trái và sông cao bên phải, một con tàu lớn nổi ở mực thấp trong buồng kèm dấu hỏi phía trên.',
            'A ship lock chamber between a lower river on the left and a higher river on the right, with a large ship floating low inside and a question mark above.')
        },
        options: [
          { text: q('Dùng dàn cẩu thép khổng lồ nhấc bổng thân tàu lên', 'Use giant steel cranes to hoist the whole ship upward') },
          { text: q('Đóng cửa buồng rồi cho nước chảy vào để tàu tự nổi lên theo', 'Shut the lock gates and let water fill the chamber so the ship floats up') },
          { text: q('Cho tàu tăng hết ga để chạy vọt lên dốc nước giữa hai sông', 'Run the engines at full power to climb a water slope between rivers') }
        ],
        answer: 1,
        reveal: q('Âu tàu không cần cẩu mà dùng chính nước để nâng tàu. Đóng kín hai đầu buồng rồi cho nước vào, mặt nước dâng tới đâu tàu nổi lên tới đó. Vì sao nước tự chảy vào được, và vì sao cửa thép không mở được ngay?',
          'A ship lock needs no crane; it uses water itself to lift the ship. Close both ends and let water in: as the water rises, the floating ship rises with it. Why does water flow in on its own, and why must the steel gates wait?')
      },
      explore: {
        intro: q('Hai trò dưới đây giúp con đoán cách âu tàu cấp nước và đọc dấu hiệu quanh buồng âu. Mọi ca đều là mô hình giả sử. Con đoán trước rồi hình mới đổi. Mỗi câu chỉ tính lần đoán đầu.',
          'Both games let you predict how a ship lock fills and read clues around the chamber. Every case is a made-up model. Guess first before the picture updates. Only your first guess of each case counts.'),
        widget: 'p8-ship-lock/lab',
        tasks: [
          { id: 'p8al-t1', auto: true, text: q('Mở Nước vào buồng lâu hơn hay mau hơn? Đoán đúng ngay lần đầu ở 4 câu.', 'Open Does the lock fill slower or faster? Get 4 cases right on the first guess.') },
          { id: 'p8al-t2', auto: true, text: q('Mở Dấu này nói gì? Đoán đúng ngay lần đầu ở 4 câu.', 'Open What does this clue tell? Get 4 cases right on the first guess.') },
          { id: 'p8al-t3', auto: false, text: q('Tự trả lời rồi đánh dấu: muốn buồng âu đầy nước mau hơn, người vận hành có thể đổi yếu tố nào của buồng hay van?', 'Answer for yourself, then tick: to fill a lock chamber faster, what feature of the chamber or valves can operators change?') }
        ]
      },
      why: {
        blocks: [
          {
            type: 'chain',
            title: q('Âu tàu nâng con tàu lên bằng cách nào?', 'How does a ship lock lift a ship?'),
            items: [
              {
                svg: figLockParts,
                alt: q('Buồng âu bê tông nằm giữa hai sông chênh mực, hai đầu có cửa thép đóng kín và đường ống van thông nước.',
                  'A concrete lock chamber between two rivers at different levels, with closed steel gates at both ends and a water valve pipe.'),
                text: q('Giữa hai sông chênh mực, âu tàu là buồng bê tông có hai đầu cửa thép và ống van nối nước.',
                  'Between rivers at different levels, a lock is a concrete chamber with two steel gates and water valves.')
              },
              {
                svg: figConnected,
                alt: altConnected,
                text: q('Mở van, buồng và sông thành bình thông nhau; phía cao có áp suất lớn hơn nên nước tự chảy sang.',
                  'Open the valve and river and lock act as connected vessels; higher pressure pushes water across on its own.')
              },
              {
                svg: figShipFloat,
                alt: altFloat,
                text: q('Lực đẩy Archimedes đỡ trọn trọng lượng tàu. Nước dâng chậm, tàu cứ nổi trên mặt nước mà lên theo.',
                  'Archimedes’ buoyant force holds up the ship’s weight. Rising slowly, the water carries the floating ship upward.')
              },
              {
                svg: figDrainDown,
                alt: q('Tàu trong buồng âu đang hạ xuống theo mũi tên cam khi van phía sông thấp mở cho nước xả ra.',
                  'A ship in a lock chamber lowering with an orange downward arrow as the lower-river drain valve lets water out.'),
                text: q('Muốn đưa tàu sang phía sông thấp, người ta đóng cửa sau rồi xả nước từ buồng ra phía thấp.',
                  'To move a ship down to the lower river, operators shut the back gate and drain water out.')
              }
            ]
          },
          {
            type: 'callout', kind: 'real',
            text: q('Nhiều âu trên thế giới như kênh đào Panama không dùng máy bơm. Ở Việt Nam, âu Nghĩa Hưng có cửa thép nặng 87 tấn, đón tàu 3 000 tấn.',
              'Many locks worldwide, such as the Panama Canal, use no pumps. Vietnam’s Nghia Hung lock has 87 tonne steel gates for 3,000 tonne ships.')
          },
          {
            type: 'check',
            question: mc('p8al-c1', 'explain',
              q('Giả sử mực sông cao hơn mực nước trong buồng 1 m, động cơ kéo mãi cửa thép vẫn không nhúc nhích. Khi hai mực ngang nhau, cửa mở nhẹ nhàng. Vì sao?',
                'Suppose the river stands 1 m higher than the lock water and the motor cannot budge the steel gate. Once both levels match, the gate opens smoothly. Why?'),
              [
                [q('Lúc chênh mực, động cơ tự giảm sức kéo vì phải chờ tới lúc khoá van xong', 'With unequal levels, the motor lowers its pull while waiting for the valve to shut'),
                  q('Đề nói động cơ đang kéo mãi mà cửa vẫn không nhúc nhích. Có lực nào từ nước đang chặn cánh cửa không?', 'The motor is already pulling hard while the gate stays stuck. What water force is holding the gate back?')],
                [q('Lúc chênh mực, phần cửa nổi trên mặt nước nhiều hơn nên bản lề phải gánh nặng hơn', 'With unequal levels, more of the gate sits above water so its hinges carry extra load'),
                  q('Cửa mở bằng cách xoay ngang chứ không nhấc lên trời. Con thử so lực nước ép ngang lên hai mặt cửa xem.', 'The gate swings sideways rather than lifting upward. Compare the sideways water pushes on its two faces.')],
                [q('Lúc chênh mực, bên sông ép lên cửa mạnh hơn; khi ngang mực thì hai bên cân nhau', 'With unequal levels, the river pushes much harder; level water balances both sides'),
                  q('Chênh 1 m nước trên cánh cửa rộng tạo ra tổng lực ép rất lớn giữ chặt cánh cửa.', 'A 1 m water difference across a wide gate creates a huge net force pinning it shut.'), true]
              ],
              q('Nước bên sông sâu hơn bên buồng 1 m nên áp suất ép lên mặt cửa phía sông lớn hơn hẳn. Trải trên cánh cửa rộng, tổng lực ép rất lớn làm cửa không mở nổi; khi hai mực bằng nhau, lực hai bên cân bằng nên cửa mở nhẹ.',
                'River water is 1 m deeper than lock water, pressing much harder on the river face of the gate. Spread over a wide gate, that net force locks it tight; once both levels match, both pushes balance and the gate swings easily.'),
              {
                svg: figC1,
                alt: q('Bên trái mực nước chênh 1 m, cửa thép đóng kèm dấu hỏi. Bên phải hai mực ngang nhau và cửa đã mở.',
                  'On the left, a 1 m water level difference with a shut gate and a question mark. On the right, level water with the gate open.')
              })
          },
          {
            type: 'chain',
            title: q('Cửa chữ V và lượng nước mỗi lần dâng', 'V-shaped gates and water volume per lift'),
            items: [
              {
                svg: figGateBalance,
                alt: altGateBal,
                text: q('Khi hai bên ngang mực, lực nước ép lên hai mặt cửa bằng nhau nên cửa mở nhẹ và an toàn.',
                  'When both sides are level, water pushes equally on both gate faces, so the gate opens smoothly and safely.')
              },
              {
                svg: figMiterGate,
                alt: q('Nhìn từ trên xuống, cửa hai cánh gập chữ V hướng mũi nhọn về phía nước cao, hai mũi tên xanh ép cửa khép chặt.',
                  'Top view of two V-shaped gate leaves pointing into higher water, with blue arrows pressing them tight together.'),
                text: q('Nhiều âu dùng cửa hai cánh khép chữ V, mũi nhọn hướng phía nước cao để nước ép cửa càng khít.',
                  'Many locks use two V-shaped gate leaves pointing toward higher water so pressure presses them tighter shut.')
              },
              {
                svg: figWaterVol,
                alt: altVol,
                text: q('Thể tích nước cần thêm bằng diện tích mặt buồng nhân độ dâng: V = S · h.',
                  'The added water volume equals chamber water area times the rise: V = S · h.')
              },
              {
                svg: figSameVol,
                alt: q('Hai buồng giống nhau, bên trái tàu nhỏ, bên phải tàu lớn, cùng dâng lên một đoạn nước như nhau.',
                  'Two identical lock chambers, a small ship on the left and a large ship on the right, both rising by the same water slice.'),
                text: q('Tàu nổi giữ nguyên phần chìm khi dâng lên, nên tàu lớn hay nhỏ đều cần cùng lượng nước đó.',
                  'A floating ship keeps the same submerged hull as it rises, so large and small ships need equal water.')
              }
            ]
          },
          {
            type: 'callout', kind: 'myth',
            text: q('Động cơ thật khoẻ là mở cửa lúc nước còn chênh được? Không. Cửa âu chịu áp lực khổng lồ và chỉ được mở khi hai mực bằng nhau.',
              'Can a huge motor open the gate while levels differ? No. Huge water pressure pins the gate; it may open only at equal levels.')
          },
          {
            type: 'check',
            question: mc('p8al-c2', 'real-world',
              q('Giả sử tàu đang buộc dây vào trụ cố định trên bờ âu, nước trong buồng sắp xả hạ xuống 2 m. Người trên tàu nên làm gì với dây?',
                'Suppose a ship is tied by rope to a fixed post on the lock wall, and chamber water is about to drop 2 m. What should the crew do?'),
              [
                [q('Giữ đầu dây rồi nới dần đều theo đúng đà tàu hạ xuống', 'Hold the rope end and pay it out steadily as it drops'),
                  q('Nới dây dần giữ tàu sát bờ mà không bị treo lơ lửng khi mực nước tụt xuống.', 'Paying out rope keeps the ship steady without hanging it as the water drops.'), true],
                [q('Buộc thật chặt vào trụ cho tàu khỏi trôi va vào cửa', 'Tie it tight to the post so the ship will not drift'),
                  q('Nước tụt xuống 2 m mà dây buộc chặt vào trụ trên cao thì dây sẽ kéo nghiêng tàu hay đứt phựt?', 'If water drops 2 m while the rope stays tight on the upper post, will the rope tilt the ship or snap?')],
                [q('Tháo hết dây khỏi trụ để con tàu trôi tự do trong buồng', 'Untie all ropes and let the ship drift freely inside'),
                  q('Lúc xả nước trong buồng có dòng chảy xoáy. Không giữ dây thì tàu dễ va đập vào đâu?', 'Draining water stirs currents in the chamber. Without a line, what could the ship slam into?')],
                [q('Thu ngắn dây lại trước khi mở van cho tàu kéo sát tường', 'Shorten the rope before opening the valve to stay close'),
                  q('Tàu sắp hạ xuống thấp hơn trụ tới 2 m. Thu ngắn dây lại thì tàu có đủ dây để xuống theo nước không?', 'The ship is about to drop 2 m below the post. Will a shorter rope let it go down with the water?')]
              ],
              q('Nước hạ 2 m nên tàu cũng tụt thấp hơn trụ trên bờ 2 m. Người trên tàu phải cầm dây nới dần để vừa giữ tàu không va tường cửa, vừa không để dây căng cứng kéo nghiêng hay làm đứt dây.',
                'As water drops 2 m, the ship drops 2 m below the wall post. Paying out the line keeps the ship from drifting into walls or gates without pulling taut, tilting the hull or snapping.'),
              {
                svg: figC2,
                alt: q('Tàu buộc dây vào trụ trên bờ âu, mũi tên xanh chỉ mực nước sắp hạ xuống 2 m theo vạch đứt kèm dấu hỏi.',
                  'A ship tied to a wall bollard with a blue arrow showing water about to drop 2 m to a dashed line beside a question mark.')
              })
          },
          {
            type: 'chain',
            title: q('Giữ dây neo và nhịp chảy của nước vào buồng', 'Mooring lines and the pace of filling'),
            items: [
              {
                svg: figMooring,
                alt: q('Tàu buộc dây qua trụ trên bờ buồng âu, mũi tên xanh hai chiều bên phải chỉ tàu lên xuống theo nước.',
                  'A ship moored to a bollard on the lock wall, with a two-way green arrow on the right showing vertical movement.'),
                text: q('Trong buồng âu, thuỷ thủ luôn giữ dây neo và nới hay thu theo mực nước để tàu không va đập.',
                  'Inside a lock, crew keep mooring lines in hand and ease or haul them with the water to prevent bumps.')
              },
              {
                svg: figFlowSpeed,
                alt: q('Bên trái hai mực chênh nhiều có mũi tên nước qua van dày và dài; bên phải chênh ít có mũi tên mảnh ngắn.',
                  'On the left, a big water gap has a thick long arrow through the valve; on the right, a small gap has a thin short arrow.'),
                text: q('Hai mực nước càng lệch nhiều thì dòng qua ống van càng xiết, giống nước chảy qua lỗ ở đáy bình sâu.',
                  'A bigger level gap drives stronger flow through the valve culvert, much like water leaving a deeper pot.')
              }
            ]
          },
          {
            type: 'callout', kind: 'myth',
            text: q('Nước dâng tàu lên thì lực đẩy phải lớn hơn trọng lượng rất nhiều? Không hẳn. Nước dâng chậm, tàu gần như luôn cân bằng trên mặt nước.',
              'Must buoyant force far exceed weight to lift a ship? Not at all. Water rises slowly, so the ship stays nearly in balance on the surface.')
          },
          {
            type: 'callout', kind: 'warning',
            text: q('Không tắm, không trèo lan can hay đứng sát mép âu. Gần miệng van có nước xoáy mạnh, tường buồng trơn và dựng đứng rất nguy hiểm.',
              'Never swim, climb railings or stand by the lock edge. Strong swirls form near valves, and the walls are slick and vertical.')
          }
        ]
      },
      summary: {
        figure: {
          svg: figSummary,
          alt: q('Bên trái là âu tàu có nước tự chảy nâng tàu nổi lên theo. Bên phải là cửa chữ V và biển cảnh báo đứng sau lan can.',
            'On the left, a ship lock with water flowing to float the ship up. On the right, V-shaped gates and a stay-behind-railing warning.')
        },
        keyPoints: [
          { svg: figConnected, alt: altConnected, text: q('Mở van, buồng và sông thành bình thông nhau nên nước tự chảy.', 'Opening valves connects lock and river so water flows by itself.') },
          { svg: figShipFloat, alt: altFloat, text: q('Tàu nổi theo mặt nước đang dâng nhờ lực đẩy Archimedes.', 'Archimedes’ buoyant force lets the ship rise with the water.') },
          { svg: figGateBalance, alt: altGateBal, text: q('Chỉ mở cửa âu khi mực nước hai bên đã ngang bằng nhau.', 'Open lock gates only after both water levels stand equal.') },
          { svg: figWaterVol, alt: altVol, text: q('Lượng nước cần thêm bằng diện tích buồng nhân độ dâng.', 'Added water volume equals chamber water area times the rise.') }
        ],
        links: [
          { lesson: 'p8-fluid-pressure', note: q('Bài này mở rộng Áp suất chất lỏng: chênh lệch độ sâu tạo chênh áp suất đẩy nước qua van và ép chặt cửa âu.', 'This extends Liquid pressure: depth differences create pressure differences that drive water through valves and press gates shut.') },
          { lesson: 'p8-buoyancy', note: q('Bài này nối với Lực đẩy Archimedes: con tàu luôn nổi trên mặt nước đang dâng mà không cần cẩu nâng.', 'This links to Archimedes’ buoyant force: the ship stays afloat on the rising water without any crane.') }
        ]
      },
      practice: {
        questions: [
          mc('p8al-p1', 'connect',
            q('Nối với bài Lực đẩy Archimedes. Giả sử tàu đang nổi yên trong buồng, nước dâng từ từ thêm 1,5 m rồi dừng và tàu lại nổi yên. Lực đẩy Archimedes lúc sau so với lúc đầu thế nào?',
              'Link to Buoyant force. Suppose a ship floats at rest in the lock, water rises slowly by 1.5 m and stops, and the ship rests again. How does the final buoyant force compare with the start?'),
            [
              [q('Lớn hơn hẳn vì tàu đã được nâng lên cao thêm 1,5 m so với đáy', 'Much larger because the ship was lifted 1.5 m higher off the floor'),
                q('Lực đẩy phụ thuộc thể tích nước bị thân tàu chiếm chỗ, chứ có phụ thuộc độ cao so với đáy không?', 'Buoyant force depends on displaced water volume, not height above the floor. Did the ship’s weight change?')],
              [q('Nhỏ hơn trước vì nước chảy thêm vào buồng làm thân tàu nổi cao hơn', 'Smaller than before because added water makes the hull float higher'),
                q('Cả con tàu lên cao theo mặt nước, nhưng trọng lượng tàu và loại nước trong buồng có đổi không?', 'The whole ship rose with the surface, yet did the ship’s weight or the type of water change?')],
              [q('Lớn gấp đôi vì lớp nước phía dưới đáy tàu lúc sau dày lên nhiều', 'Twice as large because the water layer under the hull grew deeper'),
                q('Một chiếc thuyền nổi ở giữa sông sâu có chịu lực đẩy lớn hơn khi nổi ở chỗ sông cạn không?', 'Does a floating boat feel a larger buoyant force in deep river water than in shallow water?')],
              [q('Bằng nhau vì ở cả hai lúc lực đẩy đều bằng đúng trọng lượng tàu', 'Equal because at both times buoyant force matches the ship’s weight'),
                q('Khi tàu nổi yên, lực đẩy luôn cân bằng trọng lượng tàu không đổi.', 'While floating at rest, buoyant force always balances the ship’s unchanged weight.'), true]
            ],
            q('Ở cả hai thời điểm, tàu đều nổi yên trên mặt nước và không đổi khối lượng. Do đó lực đẩy Archimedes ở cả hai lúc đều bằng trọng lượng tàu nên bằng nhau.',
              'At both times the ship floats at rest with unchanged mass. Therefore Archimedes’ buoyant force equals the ship’s weight at both moments, so the two forces are equal.'),
            {
              svg: figP1,
              alt: q('Bên trái tàu nổi yên ở mực nước thấp. Bên phải cùng con tàu nổi yên sau khi nước dâng thêm 1,5 m kèm dấu hỏi.',
                'On the left, a ship floats at rest at low water. On the right, the same ship rests 1.5 m higher beside a question mark.')
            }),
          mc('p8al-p2', 'find-error',
            q('Giả sử cùng một buồng âu và cùng độ dâng mực nước. Bạn Hải nói: “Tàu 2 000 tấn đi qua thì phải cho vào buồng nhiều nước hơn tàu 200 tấn.” Hải nhầm ở đâu?',
              'Suppose the same lock chamber rises by the same height. Hai says: “A 2,000 tonne ship needs more water let into the lock than a 200 tonne ship.” Where is Hai wrong?'),
            [
              [q('Phần chìm của mỗi tàu không đổi lúc dâng lên nên nước cần thêm như nhau', 'Each hull stays equally submerged while rising, so added water matches'),
                q('Lượng nước thêm chỉ phụ thuộc diện tích buồng và độ dâng, không phụ thuộc tàu nặng hay nhẹ.', 'Added water depends only on chamber area and rise, not on how heavy the ship is.'), true],
              [q('Tàu 2 000 tấn chìm sâu hơn nên phải cho vào buồng ít nước hơn hẳn', 'A 2,000 tonne ship sits deeper so it needs much less added water'),
                q('Tàu nặng chiếm chỗ nhiều nước hơn ngay từ lúc đầu, nhưng lên cao thêm một đoạn thì phần tàu chìm có đổi không?', 'The heavy ship displaces more water from the start, yet as it rises does its submerged part change?')],
              [q('Tàu 200 tấn nhẹ hơn nên cần xả bớt nước ra ngoài rồi mới dâng được', 'A 200 tonne ship is lighter so water must drain out before rising'),
                q('Muốn đưa tàu lên mực sông cao hơn thì mực nước trong buồng phải tăng lên chứ sao lại xả bớt?', 'To reach a higher river level, water in the chamber must rise, not drain away.')],
              [q('Tàu nặng hơn chỉ cần thêm nước khi đóng chặt cả hai đầu cửa thép buồng âu', 'A heavier ship needs extra water only while both steel lock gates are shut'),
                q('Lúc dâng nước cho tàu nào thì cả hai cửa thép cũng đều đóng chặt. Con xem lại thể tích cần thêm.', 'Both steel gates are shut while filling for any ship. Look again at the volume that must be added.')]
            ],
            q('Khi tàu nổi từ mực thấp lên mực cao, phần thân tàu chìm trong nước giữ nguyên. Do đó thể tích nước cần chảy thêm vào buồng chỉ bằng diện tích buồng nhân độ dâng, không phụ thuộc tàu nặng hay nhẹ.',
              'As a floating ship rises from low to high water, its submerged hull volume stays the same. Thus the water needed equals chamber area times the rise, regardless of the ship’s weight.'),
            {
              svg: figP2,
              alt: q('Hai buồng âu giống nhau: bên trái tàu lớn 2 000 tấn, bên phải tàu nhỏ 200 tấn, cùng có vạch đứt độ dâng như nhau.',
                'Two identical lock chambers: a large 2,000 tonne ship on the left and a small 200 tonne ship on the right, with the same dashed rise line.')
            }),
          mc('p8al-p3', 'what-if',
            q('Giả sử tàu đã vào buồng từ sông thấp, nhưng người vận hành quên đóng cửa phía sông thấp mà đã mở van phía sông cao. Chuyện gì sẽ xảy ra?',
              'Suppose a ship enters from the lower river, but the operator forgets to shut the lower gate and opens the upper valve. What happens?'),
            [
              [q('Mực nước buồng vẫn dâng nhanh lên ngang sông cao như bình thường', 'Chamber water still rises swiftly to match the upper river as usual'),
                q('Đầu phía sông thấp đang mở toang. Nước từ van chảy vào có chịu ở yên trong buồng không?', 'The lower end stands wide open. Will water entering from the valve stay inside the chamber?')],
              [q('Nước phía sông thấp chảy ngược vào buồng làm con tàu hạ thấp hơn nữa', 'Lower-river water rushes back into the lock and drops the ship lower'),
                q('Nước chảy từ nơi mực cao sang nơi mực thấp. Sông thấp đang thấp hơn hay cao hơn sông cao?', 'Water flows from higher to lower level. Is the lower river higher or lower than the upper river?')],
              [q('Nước chảy tuột qua buồng ra sông thấp, mực buồng gần như không dâng', 'Water rushes straight out to the lower river and the lock barely rises'),
                q('Cửa phía thấp còn mở nên buồng không giữ được nước, tàu không lên được.', 'With the lower gate open, the chamber cannot hold water and the ship cannot rise.'), true],
              [q('Dòng nước mạnh đẩy cửa phía sông thấp tự động sập chặt rồi buồng đầy', 'Rushing water automatically slams the lower gate shut and fills the lock'),
                q('Cửa phía thấp mở rộng để tàu vừa vào, nước chảy xiết ra ngoài rất nguy hiểm chứ không tự đóng kín cửa lại.', 'The lower gate stands wide open; rushing water out is dangerous and does not safely seal the chamber.')]
            ],
            q('Buồng âu chỉ giữ được nước để dâng lên khi cả hai đầu cửa đều đóng kín. Nếu cửa phía sông thấp còn mở, nước từ sông cao qua van sẽ chảy tuột qua buồng ra sông thấp, mực nước gần như không dâng và tàu không lên được.',
              'A lock chamber holds water only when both gates are closed. With the lower gate open, water from the upper valve rushes right through to the lower river, so the level barely rises and the ship stays low.'),
            {
              svg: figP3,
              alt: q('Buồng âu có tàu ở trong, cửa phía sông thấp bên trái đang mở còn van phía sông cao bên phải cũng đang mở, ở giữa có dấu hỏi.',
                'A lock chamber with a ship inside, the lower-river gate on the left still open while the upper-river valve on the right is open, with a question mark.')
            }),
          {
            id: 'p8al-p4', type: 'numeric', kind: 'compute',
            prompt: q('Giả sử một buồng âu dài 120 m, rộng 12 m cần dâng mực nước thêm 1,5 m. Van cấp nước chảy đều 360 m³ mỗi phút. Hỏi sau mấy phút thì đủ nước?',
              'Suppose a lock chamber 120 m long and 12 m wide must raise its water level by 1.5 m. The valve feeds a steady 360 m³ per minute. How many minutes does it take?'),
            figure: {
              svg: figP4,
              alt: q('Sơ đồ buồng âu giả sử dài 120 m, rộng 12 m, cần dâng thêm 1,5 m, van chảy đều 360 m³ mỗi phút, hỏi mất mấy phút.',
                'Diagram of an assumed 120 m by 12 m lock chamber needing a 1.5 m rise with a valve feeding 360 m³ per minute, asking how many minutes.')
            },
            answer: 6, tolerance: 0.05, unit: q('phút', 'min'),
            commonErrors: [
              { value: 2160, feedback: q('2 160 m³ mới là thể tích nước cần thêm vào buồng. Con đã chia cho lượng nước chảy vào mỗi phút chưa?', '2,160 m³ is only the added water volume. Did you divide by the flow entering each minute?') },
              { value: 4, feedback: q('Con mới chia diện tích mặt buồng cho 360, quên nhân với độ dâng 1,5 m rồi.', 'You divided the surface area by 360 and forgot to multiply by the 1.5 m rise.') },
              { value: 777600, feedback: q('Con đem thể tích nước nhân với 360 rồi. Mỗi phút vào 360 m³ thì tìm số phút phải nhân hay chia?', 'You multiplied the volume by 360. With 360 m³ entering each minute, should you multiply or divide?') }
            ],
            wrongFeedback: q('Con tính thể tích nước cần thêm (dài × rộng × độ dâng), rồi chia cho lượng nước vào trong một phút.', 'Find the needed water volume (length × width × rise), then divide by the flow entering each minute.'),
            hint: q('Buồng âu hình hộp chữ nhật cần thêm bao nhiêu mét khối nước để dâng cao lên?', 'How many cubic metres of water must enter the box-shaped chamber to reach that rise?'),
            explain: q('Thể tích nước cần thêm là 120 × 12 × 1,5 = 2 160 m³. Mỗi phút van cấp 360 m³, nên thời gian cần thiết là 2 160 : 360 = 6 phút.',
              'The needed water volume is 120 × 12 × 1.5 = 2,160 m³. At 360 m³ per minute, filling takes 2,160 / 360 = 6 minutes.')
          },
          {
            id: 'p8al-p5', type: 'order', kind: 'explain',
            prompt: q('Xếp năm bước đưa một con tàu đi từ sông thấp qua buồng âu lên sông cao theo đúng thứ tự.',
              'Put these five steps for moving a ship from the lower river up to the higher river in the right order.'),
            figure: {
              svg: figP5,
              alt: q('Năm ô đánh số 1, 2, 3, 4, 5 nối với nhau bằng mũi tên theo hàng ngang.',
                'Five boxes numbered 1, 2, 3, 4, 5 joined by arrows in a row.')
            },
            items: [
              { text: q('Tàu từ phía sông thấp chạy vào nằm gọn trong buồng âu', 'The ship sails from the lower river into the lock chamber') },
              { text: q('Cửa thép phía sông thấp đóng kín lại phía sau con tàu', 'The lower-river steel gate closes tightly behind the ship') },
              { text: q('Van nối với sông cao mở ra cho nước chảy vào buồng âu', 'The upper-river valve opens to let water flow into the lock') },
              { text: q('Mặt nước trong buồng dâng lên ngang bằng với mực sông cao', 'Water inside the chamber rises level with the upper river') },
              { text: q('Cửa thép phía sông cao mở ra để con tàu chạy tiếp ra sông', 'The upper-river steel gate opens and the ship sails out') }
            ],
            wrongFeedback: q('Con xem từng cặp việc: việc đứng trước đã tạo đủ điều kiện cho việc ngay sau chưa?', 'Check each pair: does the earlier step set up what the next step needs?'),
            hint: q('Chưa đóng cửa phía sau đã mở van cấp nước được chưa, và mực nước chưa ngang đã mở cửa trước được chưa?', 'Can you open the filling valve before closing the rear gate, or open the front gate before both levels match?'),
            explain: q('Tàu từ sông thấp vào buồng, đóng kín cửa phía sông thấp, mở van phía sông cao cho nước vào tới khi ngang mực, rồi mới mở cửa phía sông cao để tàu đi ra.',
              'The ship enters from the lower river, the lower gate shuts, the upper valve fills the chamber until level with the upper river, and only then does the upper gate open for the ship to leave.')
          },
          mc('p8al-p6', 'real-world',
            q('Bảng ghi bốn thời điểm (giả sử) khi nâng tàu lên sông cao: mực nước trong buồng, mực sông cao và trạng thái cửa phía sông thấp. Lúc nào được phép mở cửa phía sông cao?',
              'The table shows four assumed moments while lifting a ship: lock water level, upper river level and lower gate state. At which moment may the upper gate open?'),
            [
              [q('Thời điểm A vì cửa phía sông thấp đã đóng kín là đủ an toàn', 'Moment A because having the lower gate shut is already safe'),
                q('Cửa phía thấp đã đóng thật, nhưng mực trong buồng mới 2,1 m so với sông cao 3,4 m thì cửa phía cao có mở nổi không?', 'The lower gate is shut, yet at 2.1 m vs 3.4 m on the river, can the upper gate even open safely?')],
              [q('Thời điểm B vì hai mực đã ngang 3,4 m và cửa phía thấp đang đóng', 'Moment B because both levels match at 3.4 m with the lower gate shut'),
                q('Cửa phía thấp đóng kín và hai mực cùng 3,4 m nên lực hai bên cửa cân nhau.', 'With the lower gate shut and both levels at 3.4 m, water pushes balance on the gate.'), true],
              [q('Thời điểm C vì hai mực chỉ chênh nhau 0,3 m nên không đáng kể', 'Moment C because a 0.3 m gap between the levels is too small to matter'),
                q('Chênh 0,3 m trải trên cánh cửa thép rộng hàng chục mét vuông vẫn tạo ra lực ép rất lớn.', 'Even 0.3 m spread across a steel gate tens of square metres wide creates a huge pushing force.')],
              [q('Thời điểm D vì cửa phía thấp đang mở giúp nước thoát bớt, đỡ ép cửa', 'Moment D because the open lower gate lets water escape to ease pressure'),
                q('Cửa phía thấp mở mà mở thêm cửa phía cao thì cả dòng sông cao sẽ đổ ập thẳng qua buồng âu.', 'Opening both ends at once would send the entire upper river surging straight through the chamber.')]
            ],
            q('Chỉ được mở cửa phía sông cao khi cửa phía sông thấp đang đóng kín và mực nước hai bên đã ngang bằng nhau. Trong bảng, chỉ thời điểm B đạt cả hai điều kiện (cùng 3,4 m và cửa thấp đóng).',
              'The upper gate may open only when the lower gate is shut and both water levels match. In the table, only moment B meets both conditions (both at 3.4 m with the lower gate shut).'),
            {
              svg: figP6,
              alt: q('Bảng 4 thời điểm giả sử gồm mực buồng (m), mực sông cao (m) và cửa phía sông thấp: A 2,1; 3,4; đóng; B 3,4; 3,4; đóng; C 3,1; 3,4; đóng; D 2,1; 3,4; mở.',
                'Table of 4 assumed moments with lock level (m), upper river level (m) and lower gate: A 2.1, 3.4, shut; B 3.4, 3.4, shut; C 3.1, 3.4, shut; D 2.1, 3.4, open.')
            })
        ]
      },
      apply: {
        intro: q('Ba tình huống ngoài đời quanh âu tàu. Các tình huống và tên người đều là giả sử.',
          'Three real-world situations around a ship lock. The situations and names are made up.'),
        questions: [
          mc('p8al-a1', 'real-world',
            q('Giả sử con đứng xem âu tàu cấp nước: lúc đầu mặt nước trong buồng dâng rất nhanh, tới gần đầy thì dâng chậm hẳn lại dù van vẫn mở y như cũ. Vì sao?',
              'Suppose you watch a lock filling: at first the chamber water rises fast, then near the top it slows way down even though the valve stays open the same. Why?'),
            [
              [q('Lúc gần đầy, con tàu lên cao hơn nên đè chặn bớt dòng nước dưới sàn', 'Near the top, the higher ship presses down and blocks flow under the floor'),
                q('Tàu nổi lên càng xa sàn buồng chứ có ép sát xuống sàn hơn đâu. Cái gì giữa sông và buồng đang đổi?', 'The ship rises farther from the floor rather than pressing on it. What between river and lock is changing?')],
              [q('Nước trong buồng nhiều lên làm nước đặc hơn nên chảy qua ống khó hơn', 'More water in the chamber makes it thicker and harder to push through'),
                q('Nước đổ vào vẫn là cùng thứ nước sông đó, có đặc hơn lúc đầu đâu. Con xem mực nước hai bên.', 'The water entering is still the same river water, no thicker than before. Look at the two water levels.')],
              [q('Van tự khép nhỏ dần lại khi thấy nước sắp đầy để khỏi tràn lên bờ', 'The valve closes partway near the top so water will not spill'),
                q('Đề đã nêu van vẫn mở y như cũ. Chênh lệch độ cao giữa sông cao và buồng đang tăng hay giảm?', 'The prompt says the valve stays open the same. Is the height gap between river and lock growing or shrinking?')],
              [q('Chênh mực hai bên còn ít dần nên chênh áp suất ở miệng ống nhỏ dần', 'The level gap shrinks, so the pressure difference at the pipe falls'),
                q('Mực buồng gần ngang sông làm chênh áp suất đẩy nước qua van giảm dần nên nước vào chậm lại.', 'As lock water nears river height, the pressure difference driving flow shrinks so filling slows.'), true]
            ],
            q('Nước chảy từ sông vào buồng nhờ chênh lệch áp suất ở miệng ống nối. Lúc đầu hai mực chênh nhau nhiều nên nước vào rất nhanh; càng gần đầy, chênh mực càng nhỏ làm chênh áp suất giảm dần nên nước dâng chậm hẳn lại.',
              'Water flows from river to chamber because of the pressure difference across the culvert. At first the big level gap drives fast flow; near full, the shrinking gap lowers the pressure difference so rising slows way down.'),
            {
              svg: figA1,
              alt: q('Bên trái lúc đầu mực buồng thấp hơn sông nhiều, hai mũi tên xanh dâng nhanh. Bên phải gần đầy, mực buồng sát sông kèm dấu hỏi.',
                'On the left at the start, chamber water sits far below the river with two upward arrows. On the right near full, levels are close with a question mark.')
            }),
          mc('p8al-a2', 'real-world',
            q('Giả sử đi tham quan âu tàu, một bạn rủ con trèo qua lan can, xuống bậc thang sát mặt nước để chụp ảnh lúc nước đang chảy vào buồng. Con chọn cách nào?',
              'Suppose while visiting a ship lock, a friend invites you to climb over the railing down to steps right by the water for photos while the chamber fills. What do you choose?'),
            [
              [q('Trèo xuống bậc sát nước nhưng mặc sẵn áo phao cho thật yên tâm', 'Climb down to the water steps while wearing a life jacket to feel safe'),
                q('Áo phao không cản được trượt ngã trên tường trơn hay nước xoáy mạnh quanh miệng van.', 'A life jacket cannot prevent slipping on slick walls or being pulled by swirls near the valves.')],
              [q('Đứng sau lan can cùng người lớn, giữ bạn ở lại rồi chụp ảnh từ xa', 'Stay behind the railing with adults, stop your friend and shoot afar'),
                q('Đứng sau lan can tránh xa tường trơn, buồng nước sâu và dòng xoáy khi âu đang vận hành.', 'Staying behind the railing keeps you clear of slick vertical walls and swirling water.'), true],
              [q('Xuống chụp thật nhanh một tấm ảnh rồi leo lên trước khi loa nhắc nhở', 'Duck down for one quick photo and climb back before the speaker warns'),
                q('Chỉ một bước trượt chân trên bậc ướt sát mép buồng sâu đã đủ gây tai nạn ngay tức thì.', 'One single slip on wet steps beside a deep vertical lock wall can cause an immediate accident.')],
              [q('Xuống phía cuối buồng không có tàu đậu để tránh va chạm vỏ tàu', 'Go down at the empty end of the lock away from the ship’s hull'),
                q('Chỗ không có tàu vẫn có tường dựng đứng trơn trượt và dòng nước xoáy ngầm khi mở van.', 'Even away from the ship, the walls stay slick and steep and filling valves pull strong swirls.')]
            ],
            q('Quanh âu tàu có tường bê tông trơn, dựng đứng và dòng nước xoáy mạnh gần miệng van. Dù mặc áo phao hay đứng xa tàu, không bao giờ trèo qua lan can hay xuống sát mặt nước; luôn đứng sau lan can cùng người lớn.',
              'Ship locks have slick, vertical concrete walls and strong swirls near the valves. Even with a life jacket or away from the ship, never climb railings or go near the water; always stay behind railings with adults.'),
            {
              svg: figA2,
              alt: q('Bờ bê tông âu tàu có lan can bảo vệ, bậc thang ướt dựng đứng sát dòng nước xoáy trong buồng và dấu hỏi phía trên.',
                'A concrete lock bank with a safety railing, steep wet steps down to swirling lock water, and a question mark above.')
            }),
          {
            id: 'p8al-a3', type: 'open', kind: 'explain',
            prompt: q('Bạn con nói: “Dưới đáy âu tàu chắc chắn phải có máy đẩy thuỷ lực cực khoẻ mới nâng nổi con tàu nặng hàng nghìn tấn lên cao.” Con trả lời bạn thế nào?',
              'Your friend says: “Under the lock floor there must be a giant hydraulic pusher strong enough to lift a thousand-tonne ship.” How do you reply?'),
            figure: {
              svg: figA3,
              alt: q('Con tàu lớn đang nổi trên nước cao trong buồng âu, bên dưới sàn bê tông có khung nét đứt kèm dấu hỏi dưới đáy có máy đẩy.',
                'A large ship floating high in a lock chamber, with a dashed box and question mark under the concrete floor asking about a floor pusher.')
            },
            points: [
              q('Không cần máy đẩy dưới đáy: chính nước chảy vào buồng nâng tàu lên theo mặt nước.', 'No pusher under the floor: water entering the chamber lifts the ship with the surface.'),
              q('Mở van, buồng và sông thành bình thông nhau nên nước phía cao tự chảy sang.', 'Opening valves connects lock and river, so higher-side water flows across by itself.'),
              q('Tàu nổi sẵn nhờ lực đẩy Archimedes đỡ trọng lượng, nên nước dâng tới đâu tàu lên tới đó.', 'Buoyant force already holds the ship’s weight, so it simply rides up as the water rises.')
            ],
            model: q('Không cần máy đẩy dưới đáy đâu cậu ơi. Khi đóng kín cửa rồi mở van, buồng âu và sông cao thành bình thông nhau nên nước tự chảy vào. Con tàu vốn đang nổi nhờ lực đẩy Archimedes đỡ trọng lượng, nên mặt nước dâng lên tới đâu thì tàu cứ nổi lên theo tới đó thôi.',
              'No giant pusher is needed under the floor! Shut the gates and open the valve: lock and upper river act as connected vessels, so water flows in on its own. Buoyant force already holds up the ship’s weight, so as the water rises slowly, the ship simply floats up with it.'),
            explain: q('Âu tàu không dùng máy đẩy dưới đáy để nâng tàu. Nhiều âu như ở kênh đào Panama không cần máy bơm: nước phía cao tự chảy sang qua van theo nguyên tắc bình thông nhau, còn tàu nổi nhờ lực đẩy Archimedes nên tự lên theo mặt nước.',
              'A ship lock uses no floor pusher to lift ships. Many locks like Panama’s use no pumps: higher water flows in through valves like connected vessels, and buoyant force keeps the ship riding up with the rising surface.')
          }
        ],
        mission: q('Nhờ người lớn cắt bỏ phần miệng của hai chai nhựa rồi nối hai đáy chai bằng một ống nhựa mềm có kẹp giữ ở giữa. Đặt cả bộ trên khay, kê một chai cao hơn mực nước chai kia và thả một nắp chai làm tàu ở chai thấp. Mở kẹp, đánh dấu mực nước mỗi 10 giây, viết một câu cho biết nước ngừng chảy lúc nào rồi lau khô sàn.',
          'Ask an adult to cut the tops off two plastic bottles and join their bases with a soft plastic tube pinched by a clip. Set both on a tray, prop one bottle higher than the other’s water level, and float a bottle cap as a ship in the lower bottle. Open the clip, mark the water level every 10 seconds, write one sentence stating when flow stops, and wipe the floor dry.')
      },
      review: {
        cards: [
          {
            id: 'p8al-r1',
            front: q('Vì sao nước chảy từ phía sông cao vào buồng âu khi mở van?', 'Why does water flow from the higher river into the lock chamber when the valve opens?'),
            back: q('Buồng âu và sông nối nhau qua ống van tạo thành bình thông nhau; phía mực nước cao có áp suất ở miệng ống lớn hơn nên đẩy nước tự chảy sang tới khi hai bên ngang mực.', 'Lock and river join through the valve like connected vessels; higher water creates greater pressure at the pipe opening, pushing water across until both surfaces are level.')
          },
          {
            id: 'p8al-r2',
            front: q('Vì sao âu tàu nâng được tàu nghìn tấn lên cao mà không cần cẩu hay máy đẩy dưới đáy?', 'Why can a ship lock lift a thousand-tonne ship without a crane or floor pusher?'),
            back: q('Con tàu đang nổi nhờ lực đẩy Archimedes cân bằng trọng lượng tàu. Khi nước trong buồng dâng từ từ, tàu cứ nổi trên mặt nước mà lên theo.', 'The ship floats as Archimedes’ buoyant force balances its weight. As chamber water rises slowly, the ship simply rides upward on the surface.')
          },
          {
            id: 'p8al-r3',
            front: q('Vì sao chỉ được mở cửa âu khi mực nước hai bên đã ngang nhau, và cửa chữ V hoạt động thế nào?', 'Why may lock gates open only when water levels match, and how do V-shaped gates work?'),
            back: q('Khi chênh mực, phía nước cao ép lên cửa mạnh hơn nhiều nên cửa bị khoá chặt; ngang mực thì lực hai bên cân nhau. Cửa hai cánh chữ V hướng mũi về phía nước cao để nước càng ép càng khít.', 'With unequal levels, higher water pins the gate shut; equal levels balance the forces. Two V-shaped leaves point toward higher water so pressure seals them tighter.')
          },
          {
            id: 'p8al-r4',
            front: q('Lượng nước cần thêm để dâng mực buồng âu tính thế nào, và có phụ thuộc tàu nặng hay nhẹ không?', 'How is the water needed to raise a lock calculated, and does it depend on ship weight?'),
            back: q('Thể tích nước thêm bằng diện tích mặt buồng nhân độ dâng (V = S · h). Nó không phụ thuộc tàu to hay nhỏ vì phần chìm của tàu nổi giữ nguyên trước và sau khi dâng.', 'Added water equals chamber water area times the rise (V = S · h). It does not depend on ship size because a floating ship keeps the same submerged volume before and after rising.')
          },
          {
            id: 'p8al-r5',
            front: q('Cần làm gì với dây neo khi tàu lên xuống trong buồng, và cần nhớ quy tắc an toàn nào khi tham quan âu tàu?', 'How should mooring ropes be handled inside a lock, and what safety rules apply when visiting?'),
            back: q('Người trên tàu phải cầm dây neo nới hoặc thu dần theo mực nước. Người xem không tắm, không trèo lan can, không đứng sát mép âu vì tường trơn dựng đứng và có nước xoáy gần miệng van.', 'Crew must ease or haul mooring lines as the water moves. Visitors must never swim, climb railings or stand by the edge due to slick steep walls and strong swirls near valves.')
          }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
