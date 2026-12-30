/* Lesson: b8-barnacle — Con hà bám cọc cầu: sao chúng chỉ bám thành một dải mà không phủ khắp cọc? /
 * Barnacles on pier posts: why do they form one band instead of covering the whole post?:
 * con hà trong bài là hà sun (miền Nam còn gọi là thôn hay con sun), vỏ trắng xám như núi lửa tí hon,
 * bám đá, cọc cầu tàu, đáy ghe ở nước mặn, nước lợ; không phải con hà đục gỗ, không phải con hàu;
 * trông như ốc sò nhưng là động vật giáp xác họ hàng tôm, cua; ấu trùng bơi theo dòng nước, dò tìm
 * mặt cứng (hay chọn chỗ đã có hà), dán đầu xuống bằng chất keo rất chắc rồi ở đó suốt đời; quanh
 * thân có 6 tấm vỏ cứng, trên đỉnh có 4 tấm nhỏ mở ra khép lại như cánh cửa; khi nước ngập, cửa mở
 * để 6 đôi chân lông tơ quạt bắt sinh vật phù du; khi nước rút, cửa khép kín giữ nước khỏi khô;
 * càng lên cao trên cọc càng phơi nắng gió lâu và ngập ngắn nên dễ khô và đói (ranh trên chủ yếu do
 * nhân tố vô sinh); càng xuống thấp ngập lâu dễ ăn nhưng gặp nhiều loài giành chỗ như vẹm, rong và
 * loài ăn hà như ốc săn mồi, sao biển (ranh dưới chủ yếu do nhân tố hữu sinh); hai phía ép lại tạo
 * thành một dải ở giữa; ranh trên và ranh dưới đổi theo loài hà, sóng, bóng râm và nơi sống; có loài
 * sống luôn dưới nước nên đáy ghe ngập suốt vẫn có hà bám; dải hà giúp ước lượng gần đúng khoảng nước
 * lên xuống thường ngày; hà bám đáy ghe làm mặt ghe xù xì, tăng lực cản nước nên ghe chạy chậm, tốn
 * dầu; ở Vĩnh Hy và Nam Du có nghề cạo hà và sơn chống hà; vỏ hà rất sắc (bài mở rộng phần Nhân tố
 * sinh thái, KHTN 8).
 *
 * Kĩ năng đo:
 * - b8-bn-why: b8bn-c1 b8bn-p1 b8bn-p2 b8bn-p3 b8bn-a1
 * - b8-bn-act: b8bn-c2 b8bn-p4 b8bn-p5 b8bn-p6 b8bn-a2 b8bn-a3
 *
 * Nguồn tham khảo (đọc ngày 2026-12-27; các mục ghi [trích] chỉ đọc đoạn trích đã kiểm chứng):
 * - NOAA, https://oceanservice.noaa.gov/facts/barnacles.html [trích]:
 *   6 tấm vỏ quanh thân, 4 tấm làm cửa; nước rút khép giữ ẩm, nước lên mở cửa, chân lông tơ lọc thức ăn; keo rất chắc.
 * - Vườn quốc gia Hoa Kỳ (NPS), http://nps.gov/articles/netn-species-spotlight-acorn-barnacle.htm [trích]:
 *   họ hàng tôm hùm, cua; ấu trùng bơi, tìm chỗ, dán đầu xuống; hà lớn tiết chất gọi ấu trùng tới gần.
 * - Viện Hải dương học Woods Hole, https://www.whoi.edu/science/B/people/kamaral/Barnacles.html [trích]:
 *   bám cọc cầu tàu, ghe; đế còn lại rất lâu sau khi hà chết; ốc săn mồi ăn hà, vẹm giành chỗ.
 * - Newman và Abbott, https://decapoda.nhm.org/pdfs/31753/31753.pdf [trích]:
 *   ranh trên do sức chịu khô, ranh dưới do cạnh tranh và bị ăn.
 * - Pannacciulli 1995, Đại học Liverpool, https://livrepository.liverpool.ac.uk/3175863/1/DX191600.pdf [trích]:
 *   phía trên bị giới hạn bởi nhân tố vật lí, phía dưới bởi nhân tố sinh học; dẫn Connell 1961.
 * - Znews 2016, https://znews.vn/cao-ha-nghe-khong-ai-them-lam-post641098.html [trích]:
 *   nghề cạo hà ở vịnh Vĩnh Hy; vỏ hà sắc cắt vào da.
 * - Báo Cần Thơ 2024, https://baocantho.com.vn/nhoc-nhan-nghe-ui-ha-thon-o-quan-dao-nam-du-a180383.html [trích]:
 *   nghề ủi hà, thôn ở Nam Du; hà làm tàu chậm, tốn dầu; sơn chống hà.
 * - Kiến thức chung: bóng râm nâng dải hà, bọt biển so sánh độ giữ ẩm, dải hà giúp đoán gần đúng mức nước.
 *
 * Quy ước số liệu: cọc của bạn An ở b8bn-c1, phép quây lưới ở b8bn-c2, tình huống đắp đập ở b8bn-p3,
 * bài toán số lượt quạt ở b8bn-p4 (8 giờ, 3/4, 20 lượt/phút), bảng bốn khoảng cao A–D ở b8bn-p6,
 * ghe nhà chú Ba ở b8bn-a1, quan sát của bạn Mai ở b8bn-a2 và các ca trò 1 đều là giả sử (ghi rõ trên màn hình). */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card, D = KL.widgets['b8-barnacle/lab'].model.draw;
  var path = D.path, rect = D.rect, dot = D.dot, barnacle = D.barnacle, barnacleBand = D.barnacleBand,
    pierPost = D.pierPost, mussel = D.mussel, snail = D.snail, seaStar = D.seaStar, seaweed = D.seaweed,
    boatHull = D.boatHull, sunDisc = D.sunDisc, waveLine = D.waveLine, checkMark = D.checkMark, crossMark = D.crossMark;
  var INK = '#0f172a', RED = '#dc2626', BLUE = '#1d4ed8', GREEN = '#15803d', LINE = '#334155',
    SURF = '#0284c7', AMBER = '#d97706', SLATE = '#64748b',
    SKY = '#e0f2fe', WATER = '#bae6fd', SHELL = '#e2e8f0', SHELL_LIGHT = '#f8fafc',
    SHELL_DARK = '#94a3b8', PLANKTON = '#22c55e', YELLOW = '#fde047';

  function nbVi(s) {
    return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')
      .replace(/(\d) (giờ|phút|lượt|tấm|đôi|câu|lần|cọc|miếng)(?![a-zà-ỹ²³])/g, '$1\u00a0$2');
  }
  function nbEn(s) {
    return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')
      .replace(/(\d) (hours?|h|min|minutes?|sweeps?|plates?|pairs?|cases?|times?|posts?|sentences?)(?![a-z²³])/g, '$1\u00a0$2');
  }
  function q(vi, en) { return { vi: nbVi(vi), en: nbEn(en) }; }
  function lab(x, y, vi, en, fill, anchor) {
    return S.t(x, y, nbVi(vi), nbEn(en), { size: 22, weight: 700, fill: fill || INK, anchor: anchor });
  }
  function same(x, y, s, fill, size) {
    var v = nbVi(s);
    return S.t(x, y, v, v, { size: size || 22, weight: 800, fill: fill || INK });
  }
  function go(x1, y1, x2, y2, c, w) { return S.arrow(x1, y1, x2, y2, c || SURF, w || 5); }

  function miniCrab(cx, cy) {
    return '<ellipse cx="' + cx + '" cy="' + cy + '" rx="14" ry="9" fill="#ea580c" stroke="' + LINE + '" stroke-width="1.6"/>' +
      path(
        'M' + (cx - 12) + ',' + (cy - 4) + ' L' + (cx - 21) + ',' + (cy - 12) +
        ' M' + (cx + 12) + ',' + (cy - 4) + ' L' + (cx + 21) + ',' + (cy - 12) +
        ' M' + (cx - 13) + ',' + (cy + 3) + ' L' + (cx - 22) + ',' + (cy + 9) +
        ' M' + (cx + 13) + ',' + (cy + 3) + ' L' + (cx + 22) + ',' + (cy + 9) +
        ' M' + (cx - 8) + ',' + (cy + 7) + ' L' + (cx - 14) + ',' + (cy + 15) +
        ' M' + (cx + 8) + ',' + (cy + 7) + ' L' + (cx + 14) + ',' + (cy + 15),
        LINE, 2, ' stroke-linecap="round"'
      ) +
      dot(cx - 5, cy - 8, 2.2, INK) + dot(cx + 5, cy - 8, 2.2, INK);
  }

  function larva(cx, cy, s) {
    var k = s || 1;
    return '<ellipse cx="' + cx + '" cy="' + cy + '" rx="' + (7 * k) + '" ry="' + (4.5 * k) + '" fill="#fef08a" stroke="' + AMBER + '" stroke-width="1.5"/>' +
      path(
        'M' + (cx - 6 * k) + ',' + (cy - 2 * k) + ' L' + (cx - 13 * k) + ',' + (cy - 6 * k) +
        ' M' + (cx - 6 * k) + ',' + (cy + 2 * k) + ' L' + (cx - 13 * k) + ',' + (cy + 6 * k),
        AMBER, 1.6, ' stroke-linecap="round"'
      );
  }

  /* ---------- hook figure: pier post at low tide, barnacle band exposed in sun -> ? ---------- */
  var figHook = card(
    rect(16, 20, 168, 148, SKY, LINE, 2, 10) +
    rect(18, 134, 164, 32, WATER, null, 0, 6) +
    waveLine(18, 182, 134) +
    sunDisc(48, 46, 11, { rays: true }) +
    pierPost(106, 28, 164, 36) +
    barnacleBand(106, 76, 122, 12, 4, 3, 0.36) +
    go(190, 94, 224, 94, SURF, 5) +
    rect(232, 28, 150, 132, '#f8fafc', SLATE, 2, 12, ' stroke-dasharray="6 4"') +
    same(307, 110, '?', RED, 40) +
    lab(100, 202, 'hà phơi cọc', 'exposed band', AMBER) +
    lab(300, 202, 'chúng ra sao?', 'what happens?', BLUE),
    238
  );

  /* ---------- learning part 1: crustacean, larva glues head, 6+4 plates, feed & close ---------- */
  var figCrustacean = card(
    rect(16, 22, 168, 148, SKY, GREEN, 2, 10) +
    barnacle(68, 136, 1.5, { fans: true }) +
    miniCrab(134, 116) +
    checkMark(162, 44) +
    path('M200,16 V174', '#cbd5e1', 2) +
    rect(216, 22, 168, 148, '#fef2f2', RED, 2, 10) +
    snail(298, 114, 2.4) +
    crossMark(362, 44, 8) +
    lab(100, 212, 'họ tôm cua', 'crab family', GREEN) +
    lab(300, 212, 'không phải ốc', 'not a snail', RED),
    252
  );

  var figAttach = card(
    rect(16, 22, 368, 148, WATER, LINE, 2, 10) +
    rect(18, 136, 364, 32, '#94a3b8', LINE, 1.4, 6) +
    waveLine(22, 378, 42, '#38bdf8') +
    larva(64, 82, 1.3) +
    go(94, 84, 144, 92, BLUE, 4.5) +
    larva(174, 112, 1.15) +
    barnacle(214, 138, 1.25) + barnacle(244, 138, 1.1) +
    go(264, 98, 300, 98, AMBER, 4.5) +
    '<ellipse cx="338" cy="138" rx="18" ry="5" fill="' + YELLOW + '" stroke="' + AMBER + '" stroke-width="1.6"/>' +
    barnacle(338, 136, 1.35) +
    lab(200, 212, 'ấu trùng dán đầu bằng keo', 'larva glues head down', BLUE),
    252
  );

  var figShell = card(
    rect(16, 22, 368, 148, '#f8fafc', LINE, 2, 10) +
    /* Side view of volcano shell */
    barnacle(110, 140, 2.9) +
    /* Top-down view showing 6 outer plates and 4 inner top doors */
    dot(286, 96, 46, SHELL, LINE) +
    path(
      'M286,50 V142 M246,73 L326,119 M246,119 L326,73',
      SHELL_DARK, 2
    ) +
    dot(286, 96, 22, SHELL_LIGHT, LINE) +
    path('M286,74 V118 M264,96 H308', BLUE, 2.2) +
    lab(200, 212, '6 tấm vỏ, 4 tấm cửa đỉnh', '6 wall plates, 4 top doors', INK),
    252
  );

  var figFeed = card(
    rect(16, 22, 168, 148, WATER, BLUE, 2, 10) +
    waveLine(20, 180, 40) +
    rect(18, 142, 164, 26, '#94a3b8', null, 0, 6) +
    barnacle(100, 144, 2.1, { fans: true }) +
    dot(64, 72, 3.5, PLANKTON) + dot(88, 60, 3.5, PLANKTON) + dot(122, 66, 3.5, PLANKTON) + dot(142, 82, 3.5, PLANKTON) +
    path('M200,16 V174', '#cbd5e1', 2) +
    rect(216, 22, 168, 148, '#fffbeb', AMBER, 2, 10) +
    sunDisc(346, 50, 12, { rays: true }) +
    rect(218, 142, 164, 26, '#94a3b8', null, 0, 6) +
    barnacle(300, 144, 2.1, { waterInside: true }) +
    lab(100, 212, 'ngập: quạt ăn', 'wet: fans food', BLUE) +
    lab(300, 212, 'rút: khép cửa', 'dry: shuts tight', AMBER),
    252
  );

  /* ---------- learning part 2: upper abiotic, lower crowded, shifts & boat hull, hull drag ---------- */
  var figUpperBand = card(
    rect(16, 22, 368, 148, SKY, LINE, 2, 10) +
    rect(18, 114, 364, 54, WATER, null, 0, 6) +
    waveLine(18, 382, 114) +
    path('M20,76 H380', SURF, 2, ' stroke-dasharray="6 4"') +
    sunDisc(76, 50, 13, { rays: true }) +
    path('M286,44 H352 M298,58 H362', SLATE, 2.6, ' stroke-linecap="round"') +
    pierPost(200, 28, 166, 44) +
    barnacleBand(200, 88, 138, 15, 4, 3, 0.4) +
    go(140, 44, 140, 84, RED, 5) +
    lab(200, 212, 'nắng gió ép từ trên xuống', 'sun and wind limit top', RED),
    252
  );

  var figLowerZone = card(
    rect(16, 22, 368, 148, WATER, LINE, 2, 10) +
    waveLine(18, 382, 36) +
    pierPost(200, 28, 166, 44) +
    seaweed(146, 166, 62) + seaweed(258, 166, 58) +
    mussel(186, 84, 1.15) + mussel(214, 98, 1.15) + mussel(188, 116, 1.15) + mussel(212, 130, 1.15) +
    snail(158, 114, 1.35) + snail(248, 122, 1.35) +
    seaStar(110, 134, 17) + seaStar(298, 134, 17) +
    lab(200, 212, 'dưới thấp đông nhiều loài', 'crowded below with life', GREEN),
    252
  );

  var figBandShift = card(
    rect(16, 22, 168, 148, SKY, LINE, 2, 10) +
    rect(18, 128, 164, 40, WATER, null, 0, 6) +
    waveLine(18, 182, 128) +
    rect(24, 24, 72, 102, '#94a3b8', null, 0, 4, ' fill-opacity="0.22"') +
    sunDisc(152, 46, 10, { rays: true }) +
    pierPost(100, 32, 164, 34) +
    barnacleBand(90, 64, 120, 4, 4, 1, 0.34) +
    barnacleBand(110, 92, 120, 4, 3, 1, 0.34) +
    path('M200,16 V174', '#cbd5e1', 2) +
    rect(216, 22, 168, 148, SKY, LINE, 2, 10) +
    rect(218, 106, 164, 62, WATER, null, 0, 6) +
    waveLine(218, 382, 106) +
    boatHull(300, 106, 1.05, { fouled: true }) +
    lab(100, 212, 'đổi theo râm', 'shifts in shade', BLUE) +
    lab(300, 212, 'bám đáy ghe', 'on boat hulls', AMBER),
    252
  );

  var figBoatDrag = card(
    rect(16, 22, 368, 148, SKY, LINE, 2, 10) +
    rect(18, 108, 364, 60, WATER, null, 0, 6) +
    waveLine(18, 382, 108) +
    boatHull(206, 108, 1.35, { fouled: true }) +
    go(286, 78, 352, 78, BLUE, 5) +
    go(136, 144, 64, 144, RED, 5) +
    go(236, 148, 174, 148, RED, 4.5) +
    lab(200, 212, 'đáy xù xì: nước cản mạnh', 'rough hull adds water drag', RED),
    252
  );

  /* ---------- summary map ---------- */
  var figSummary = card(
    rect(16, 18, 168, 108, SKY, LINE, 2, 10) +
    rect(18, 92, 164, 32, WATER, null, 0, 6) +
    waveLine(18, 182, 92) +
    sunDisc(44, 40, 8, { rays: true }) +
    pierPost(100, 26, 124, 30) +
    barnacleBand(100, 56, 88, 9, 3, 2, 0.3) +
    mussel(84, 108, 0.85) + snail(122, 108, 0.85) +
    rect(216, 18, 168, 108, WATER, LINE, 2, 10) +
    barnacle(268, 106, 1.5, { fans: true }) +
    dot(246, 50, 2.8, PLANKTON) + dot(276, 44, 2.8, PLANKTON) +
    barnacle(336, 106, 1.5, { waterInside: true }) +
    path('M200,140 V266', '#cbd5e1', 2) +
    lab(100, 168, 'giáp xác bám', 'fixed crustacean', BLUE) +
    lab(300, 168, 'quạt phù du', 'fans plankton', SURF) +
    lab(100, 228, 'trên vô sinh', 'top: abiotic', RED) +
    lab(300, 228, 'dưới hữu sinh', 'low: biotic', GREEN),
    274
  );

  /* ---------- question figures (NO answers shown!) ---------- */
  /* figC1: tall pier post, bare high section wet only briefly at peak tide + ? */
  var figC1 = card(
    rect(16, 22, 214, 144, SKY, LINE, 2, 10) +
    rect(18, 134, 210, 30, WATER, null, 0, 6) +
    waveLine(18, 228, 134) +
    path('M22,54 H224', SURF, 2, ' stroke-dasharray="5 4"') +
    sunDisc(50, 46, 10, { rays: true }) +
    pierPost(122, 28, 164, 38) +
    barnacleBand(122, 92, 132, 12, 3, 3, 0.36) +
    rect(98, 56, 48, 30, 'none', RED, 2, 5, ' stroke-dasharray="4 3"') +
    rect(246, 36, 136, 114, '#f8fafc', SLATE, 2, 12, ' stroke-dasharray="6 4"') +
    same(314, 106, '?', RED, 38) +
    lab(200, 208, 'đoạn cọc cao: sao vắng hà?', 'high post: why bare?', BLUE),
    248
  );

  /* figC2: caged lower post section packed with barnacles vs uncaged sparse beside it + ? */
  var figC2 = card(
    rect(16, 22, 152, 144, WATER, LINE, 2, 10) +
    pierPost(92, 28, 162, 34) +
    barnacleBand(92, 62, 142, 11, 5, 3, 0.34) +
    rect(60, 50, 64, 100, 'none', SLATE, 2.2, 6, ' stroke-dasharray="5 3"') +
    rect(232, 22, 152, 144, WATER, LINE, 2, 10) +
    pierPost(308, 28, 162, 34) +
    barnacle(302, 76, 0.34) + barnacle(314, 112, 0.34) +
    mussel(292, 94, 1.05) + mussel(324, 128, 1.05) + snail(334, 86, 1.15) +
    rect(176, 62, 48, 42, '#ffffff', SLATE, 2, 8, ' stroke-dasharray="5 3"') +
    same(200, 92, '?', RED, 28) +
    lab(100, 208, 'trong lưới', 'inside cage', BLUE) +
    lab(300, 208, 'ngoài lưới', 'outside cage', SLATE),
    248
  );

  /* figP1 (connect): neutral white frame with 4 pier-post factors + ? */
  var figP1 = card(
    rect(16, 22, 214, 144, '#ffffff', LINE, 2, 10) +
    pierPost(122, 30, 162, 32) +
    barnacleBand(122, 74, 114, 9, 3, 2, 0.32) +
    sunDisc(54, 48, 10, { rays: true }) +
    waveLine(28, 92, 96) +
    mussel(58, 138, 1.05) +
    snail(184, 134, 1.15) +
    rect(246, 36, 136, 114, '#f8fafc', SLATE, 2, 12, ' stroke-dasharray="6 4"') +
    same(314, 106, '?', RED, 38) +
    lab(200, 208, 'vô sinh hay hữu sinh?', 'abiotic or biotic?', BLUE),
    248
  );

  /* figP2 (find-error): neutral white frame with barnacle and snail + ? */
  var figP2 = card(
    rect(16, 22, 214, 144, '#ffffff', LINE, 2, 10) +
    barnacle(74, 124, 1.8) +
    snail(172, 112, 2.0) +
    rect(246, 36, 136, 114, '#f8fafc', SLATE, 2, 12, ' stroke-dasharray="6 4"') +
    same(314, 106, '?', RED, 38) +
    lab(200, 208, 'vỏ cứng: là loài ốc?', 'hard shell: a snail?', RED),
    248
  );

  /* figP3 (what-if): dammed still waterline leaving upper barnacle band permanently dry + ? */
  var figP3 = card(
    rect(16, 22, 214, 144, SKY, LINE, 2, 10) +
    rect(18, 112, 210, 52, WATER, null, 0, 6) +
    path('M18,112 H200', SURF, 3) +
    rect(198, 46, 28, 118, '#64748b', LINE, 1.8, 3) +
    sunDisc(48, 46, 10, { rays: true }) +
    pierPost(110, 32, 162, 34) +
    barnacleBand(110, 64, 100, 10, 3, 2, 0.34) +
    rect(246, 36, 136, 114, '#f8fafc', SLATE, 2, 12, ' stroke-dasharray="6 4"') +
    same(314, 106, '?', RED, 38) +
    lab(200, 208, 'nước đứng yên: hà trên sao?', 'still water: top band?', RED),
    248
  );

  /* figP4 (numeric): 4 data tiles + ? box, NO answers or intermediates (60, 480, 360, 7200, 9600, 120, 2400) */
  var figP4 = card(
    rect(8, 14, 186, 64, '#e0f2fe', SURF, 2, 10, ' class="p4-tile"') +
    lab(101, 41, 'ngập 8 giờ', 'wet 8 hours', BLUE) +
    rect(206, 14, 186, 64, '#dcfce7', GREEN, 2, 10, ' class="p4-tile"') +
    lab(299, 41, 'quạt 3/4 lúc', 'fans 3/4 time', GREEN) +
    rect(8, 88, 186, 64, '#fef3c7', AMBER, 2, 10, ' class="p4-tile"') +
    lab(101, 115, '20 lượt/phút', '20 / min', AMBER) +
    rect(206, 88, 186, 64, '#f1f5f9', SLATE, 2, 10, ' class="p4-tile"') +
    lab(299, 115, 'mỗi ngày', 'each day', SLATE) +
    rect(156, 162, 88, 44, '#f8fafc', SLATE, 2, 10, ' stroke-dasharray="6 4"') +
    same(200, 194, '?', RED, 30) +
    lab(200, 236, 'tổng bao nhiêu lượt quạt?', 'how many sweeps a day?', RED),
    274
  );

  /* figP5 (order): 5 numbered boxes joined by arrows */
  var figP5 = (function () {
    var xs = [44, 122, 200, 278, 356];
    var s = '';
    xs.forEach(function (cx, i) {
      s += rect(cx - 27, 74, 54, 62, '#dbeafe', BLUE, 2.5, 10) + same(cx, 114, String(i + 1), BLUE, 26);
      if (i < 4) s += go(cx + 30, 105, xs[i + 1] - 30, 105, LINE, 3.5);
    });
    return card(s, 176);
  })();

  /* figP6 (table): 4 supposed height zones A-D, ALL rows neutral white, NO numbers from p4 */
  var figP6 = (function () {
    var rows = [
      ['A', '1 giờ', '1 h', 'rất khô', 'very dry', 'không có', 'none'],
      ['B', '11 giờ', '11 h', 'ẩm vừa', 'mid damp', 'ít', 'few'],
      ['C', '19 giờ', '19 h', 'ẩm', 'damp', 'rất nhiều', 'very many'],
      ['D', '2 giờ', '2 h', 'khô', 'dry', 'không có', 'none']
    ];
    var s = lab(32, 28, 'Ô', 'Zone', INK) +
      lab(100, 28, 'Ngập', 'Wet', BLUE) +
      lab(200, 28, 'Lúc phơi', 'Dryness', AMBER) +
      lab(324, 28, 'Vẹm, ốc', 'Rivals', RED) +
      path('M4,62 H396', SLATE, 2);
    rows.forEach(function (r, i) {
      var y0 = 68 + 62 * i;
      s += rect(4, y0, 392, 58, '#ffffff', '#cbd5e1', 1.4, 6) +
        same(32, y0 + 37, r[0], INK) +
        lab(100, y0 + 25, r[1], r[2], INK) +
        lab(200, y0 + 25, r[3], r[4], INK) +
        lab(324, y0 + 25, r[5], r[6], INK);
    });
    return card(s + lab(200, 340, 'khoảng nào hà bám dày?', 'where do barnacles pack?', BLUE), 380);
  })();

  /* figA1: moored fishing boat with rough barnacle-fouled hull -> ? */
  var figA1 = card(
    rect(16, 22, 214, 144, SKY, LINE, 2, 10) +
    rect(18, 106, 210, 58, WATER, null, 0, 6) +
    waveLine(18, 228, 106) +
    boatHull(122, 106, 1.15, { fouled: true }) +
    go(80, 144, 38, 144, RED, 4.5) +
    rect(246, 36, 136, 114, '#f8fafc', SLATE, 2, 12, ' stroke-dasharray="6 4"') +
    same(314, 106, '?', RED, 38) +
    lab(200, 204, 'đáy ghe dày hà: làm gì?', 'fouled hull: what to do?', BLUE),
    244
  );

  /* figA2: pier deck with three posts showing barnacle bands at low tide, no measuring pole -> ? */
  var figA2 = card(
    rect(16, 22, 214, 144, SKY, LINE, 2, 10) +
    rect(18, 134, 210, 30, WATER, null, 0, 6) +
    waveLine(18, 228, 134) +
    rect(22, 34, 202, 12, SLATE, LINE, 1.8, 3) +
    pierPost(60, 46, 162, 22) + barnacleBand(60, 84, 122, 6, 3, 2, 0.28) +
    pierPost(122, 46, 162, 22) + barnacleBand(122, 86, 122, 6, 3, 2, 0.28) +
    pierPost(184, 46, 162, 22) + barnacleBand(184, 82, 122, 6, 3, 2, 0.28) +
    rect(246, 36, 136, 114, '#f8fafc', SLATE, 2, 12, ' stroke-dasharray="6 4"') +
    same(314, 106, '?', RED, 38) +
    lab(200, 204, 'đoán mực nước dâng sao?', 'guess high-tide level?', BLUE),
    244
  );

  /* figA3 (open): strictly neutral — pier post with middle barnacle band and plain underwater lower post + ? */
  var figA3 = card(
    rect(24, 30, 204, 126, SKY, LINE, 2, 10) +
    rect(26, 102, 200, 52, WATER, null, 0, 6) +
    waveLine(26, 226, 102) +
    pierPost(126, 36, 152, 34) +
    barnacleBand(126, 68, 102, 10, 3, 2, 0.34) +
    rect(246, 36, 136, 114, '#f8fafc', SLATE, 2, 12, ' stroke-dasharray="6 4"') +
    same(314, 106, '?', RED, 38) +
    lab(200, 194, 'sao không kéo xuống đáy?', 'why not all the way down?', BLUE),
    234
  );

  var altAttach = q('Bên trái là ấu trùng bơi theo nước, mũi tên sang ấu trùng đậu gần hai con hà lớn, rồi dán đầu xuống mặt đá bằng chất keo vàng.',
    'Left: a larva swims in seawater, arrows show it settling beside adult barnacles and gluing its head down with yellow glue.');
  var altFeed = q('Bên trái là con hà ngập nước mở cửa thò chân lông tơ quạt bắt chấm phù du xanh. Bên phải là con hà lúc nước rút khép kín cửa giữ nước bên trong.',
    'Left: a submerged barnacle opens to fan feathery legs toward green plankton dots. Right: a dry barnacle shuts tight, holding water inside.');
  var altUpperBand = q('Cây cọc cầu tàu có nắng và gió ép từ trên xuống, dải hà chỉ bắt đầu bám từ dưới vạch nước dâng trở xuống.',
    'A pier post with sun and wind pressing from above; the barnacle band starts only below the high-water mark.');
  var altLowerZone = q('Đoạn cọc ngập sâu dưới nước có rong xanh, vẹm xanh đậm, ốc săn mồi và sao biển sống dày đặc xung quanh.',
    'The submerged lower post is crowded with green seaweeds, dark mussels, predatory snails and orange sea stars.');
  var altBoatDrag = q('Chiếc ghe nổi trên nước có lớp hà xù xì bám đầy đáy, mũi tên xanh đi tới còn hai mũi tên đỏ kéo cản ngược lại.',
    'A floating boat with rough barnacles coating its hull, a blue forward arrow and two red water-drag arrows pulling back.');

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
    id: 'b8-barnacle',
    version: 1,
    minutes: 30,
    summary: q('Bài mở rộng phần nhân tố sinh thái. Trên cọc cầu tàu ven biển, điều gì ép đàn hà sun chỉ bám thành một dải rõ rệt mà không phủ khắp cây cọc?',
      'An extension on ecological factors. On coastal pier posts, what squeezes acorn barnacles into one clear band instead of covering the whole post?'),
    terms: [
      q('hà sun (con sun, thôn)', 'acorn barnacle'),
      q('nhân tố vô sinh', 'abiotic factor'),
      q('nhân tố hữu sinh', 'biotic factor'),
      q('giới hạn sinh thái', 'ecological tolerance range'),
      q('sinh vật phù du', 'plankton'),
      q('cạnh tranh', 'competition')
    ],
    videos: [
      { kind: 'video', lang: 'vi', source: 'Cuộc Sống Dân Biển', verified: '2026-12-30', title: q('Kéo ghe lên ụ để cạo hà', 'Scraping barnacles off a boat on the slipway (in Vietnamese)'), url: 'https://www.youtube.com/watch?v=0kjwE76wHNw' },
      { kind: 'video', lang: 'en', source: 'Highline MaST Center Aquarium', verified: '2026-12-30', title: q('Con hà quạt bắt thức ăn, quay chậm (tiếng Anh)', 'Slow Motion Barnacle Feeding'), url: 'https://www.youtube.com/watch?v=L2_P7V4lDHA' }
    ],
    steps: {
      hook: {
        scenario: q('Trên đá, cọc cầu tàu hay đáy ghe ở nước mặn và nước lợ, con dễ thấy từng mảng **con hà sun** (miền Nam còn gọi là thôn hay con sun) vỏ trắng xám như núi lửa tí hon. Đây không phải con hà đục gỗ, cũng không phải con hàu.',
          'On rocks, pier posts or boat hulls in salt and brackish water, you can spot clusters of **acorn barnacles** with grey-white shells like tiny volcanoes. These are neither wood-boring shipworms nor oysters.'),
        prompt: q('Khi nước rút xuống làm dải hà trên cọc phơi ngoài nắng gió, điều gì xảy ra với chúng?',
          'When the tide drops and leaves the barnacle band on a post in sun and wind, what happens to them?'),
        figure: { svg: figHook, alt: q('Bên trái là cây cọc cầu tàu lúc nước ròng, dải hà sun phơi dưới ánh nắng. Mũi tên chỉ sang khung dấu hỏi.',
          'Left: a pier post at low tide with its barnacle band exposed to sunlight. An arrow points to a question mark box.') },
        options: [
          { text: q('Chúng tự bò dần xuống thấp theo mép nước để khỏi bị khô', 'They crawl down the post with the falling tide to stay wet') },
          { text: q('Chúng khép kín bốn tấm cửa trên đỉnh để giữ ẩm', 'They shut four top plates tight to trap water inside') },
          { text: q('Chúng chết ngay khi rời nước, lần nước lên sau mọc đàn mới', 'They die once out of water and a new batch grows next tide') }
        ],
        answer: 1,
        reveal: q('Con hà trưởng thành bám cố định một chỗ chứ không bò theo nước, và cũng không chết ngay lúc nước rút. Nó khép kín bốn tấm cửa nhỏ trên đỉnh để giữ ẩm bên trong. Vậy con hà thuộc nhóm vật nào, và sao chúng chỉ bám thành một dải ngang trên cọc?',
          'Adult barnacles stay fixed in one spot instead of crawling down, and they do not die right away at low tide. They shut four small top plates to trap moisture inside. What kind of animal is a barnacle, and why do they form just one band on a post?')
      },
      explore: {
        intro: q('Các khoảng cọc ở trò 1 đều là giả sử. Con chọn một câu, đoán trước rồi mới thấy kết quả. Mỗi câu chỉ tính lần đoán đầu.',
          'All pier-post patches in game 1 are supposed models. Pick a case, guess first, then see the result. Only your first guess of each case counts.'),
        widget: 'b8-barnacle/lab',
        tasks: [
          { id: 'b8bn-t1', auto: true, text: q('Mở Đổi thế này thì hà ra sao? Đoán đúng ngay lần đầu ở 4 câu.', 'Open How do the barnacles fare? Get 4 cases right on the first guess.') },
          { id: 'b8bn-t2', auto: true, text: q('Mở Dấu này nói gì? Đoán đúng ngay lần đầu ở 4 câu.', 'Open What does this clue say? Get 4 cases right on the first guess.') },
          { id: 'b8bn-t3', auto: false, text: q('Tự trả lời rồi đánh dấu: vì sao sơn lại lan can trên cầu hay dời chiếc ghe ở bến khác không làm đổi đàn hà, còn bóng râm hay ốc săn mồi lại làm đổi?', 'Answer for yourself, then tick: why do repainting an upper railing or moving a boat at another dock leave the barnacles unchanged, while shade or predatory snails change them?') }
        ]
      },
      why: {
        blocks: [
          {
            type: 'chain',
            title: q('Con hà sun là loài nào và nó sống ra sao?', 'What is an acorn barnacle and how does it live?'),
            items: [
              { svg: figCrustacean, alt: q('Bên trái là con hà bên cạnh con cua kèm dấu tích xanh. Bên phải là con ốc xoắn kèm dấu gạch chéo đỏ.', 'Left: a barnacle beside a crab with a green check. Right: a spiral snail with a red cross.'),
                text: q('Trông như ốc sò nhưng hà là **giáp xác**, họ hàng gần với tôm và cua.', 'Though shelled like a snail, a barnacle is a **crustacean**, closely related to shrimp and crabs.') },
              { svg: figAttach, alt: altAttach,
                text: q('Ấu trùng bơi theo nước, tìm mặt cứng hay chỗ có hà rồi dán đầu bằng keo chắc suốt đời.', 'Tiny larvae swim, find a hard spot often near other barnacles, and glue their heads down for life.') },
              { svg: figShell, alt: q('Bên trái là hình cắt ngang con hà hình núi lửa. Bên phải là góc nhìn từ đỉnh cho thấy 6 tấm vỏ quanh thân và 4 tấm cửa ở giữa.', 'Left: side view of a volcano-shaped barnacle. Right: top view showing 6 outer wall plates and 4 inner door plates.'),
                text: q('Quanh thân có 6 tấm vỏ cứng; trên đỉnh có 4 tấm nhỏ mở khép như cánh cửa.', 'Six hard plates surround the body, while four small top plates open and shut like tiny doors.') },
              { svg: figFeed, alt: altFeed,
                text: q('Nước ngập, 6 đôi chân lông tơ quạt bắt sinh vật phù du; nước rút, cửa khép giữ ẩm.', 'Underwater, 6 pairs of feathery legs fan to catch plankton; at low tide, the doors shut to hold moisture.') }
            ]
          },
          { type: 'callout', kind: 'real', text: q('Chất keo của hà sun bám rất chắc; khi hà chết hay bị cạo đi, vòng đế trắng vẫn còn lại rất lâu trên đá hay cọc.', 'Acorn barnacle glue holds tightly; after a barnacle dies or is scraped off, its white base ring stays on rocks or posts for a long time.') },
          { type: 'callout', kind: 'myth', text: q('Hà bám gỗ, sắt nên hút chất từ gỗ, sắt để ăn? Không. Gỗ, sắt chỉ là mặt bám; hà sống nhờ lọc sinh vật phù du trong nước.', 'Do barnacles feed on wood or iron? No. Wood and iron are only a surface to cling to; barnacles filter plankton from seawater.') },
          {
            type: 'check',
            question: mc('b8bn-c1', 'explain',
              q('Giả sử trên cùng một cây cọc, bạn An thấy đoạn cọc cao chỉ ướt vài phút lúc nước lớn nhất không có con hà nào lớn được. Vì sao?',
                'Suppose on one pier post, An sees that the high part—wet for only minutes at peak tide—has no adult barnacles. Why?'),
              [
                [q('Nước dâng cao quá mạnh nên đập vỡ hết vỏ cứng của hà', 'High-tide waves smash every hard barnacle shell there'),
                  q('Hà sun có vỏ cứng bám rất chắc trên đá ven biển chịu sóng. Đoạn cọc trên cao đang thiếu thứ gì gần suốt ngày?', 'Acorn barnacles have tough plates glued tight on wave-washed rocks. What is missing up high for nearly the whole day?')],
                [q('Đoạn cọc trên cao quá khô nên gỗ không còn chất cho hà hút', 'Dry wood up high holds no nutrients for barnacles to suck'),
                  q('Hà có hút chất từ gỗ cọc để sống không, hay nó lấy thức ăn từ đâu?', 'Do barnacles suck nutrients out of wooden posts, or where does their food come from?')],
                [q('Phơi nắng gió quá lâu dễ khô, lại ngập quá ngắn nên đói', 'Long dry air dries them out and brief water starves them'),
                  q('Thời gian phơi nắng gió quá dài làm hà mất ẩm, còn vài phút ngập không đủ để quạt bắt thức ăn.', 'Hours in sun and wind dry barnacles out, and a few wet minutes are too brief to fan for food.'), true]
              ],
              q('Càng lên cao trên cọc, thời gian phơi nắng gió càng dài và thời gian ngập để ăn càng ngắn. Vượt quá giới hạn chịu khô và chịu đói, hà không lớn nổi, tạo nên ranh trên do nhân tố vô sinh.',
                'Higher on the post, drying time grows longer while submerged feeding time shrinks. Beyond their tolerance for drying and hunger, barnacles cannot grow, creating an upper edge set by abiotic factors.'),
              { svg: figC1, alt: q('Cây cọc có dải hà ở giữa, còn đoạn cao sát vạch nước lớn bị khoanh nét đứt trống trơn, bên phải là khung dấu hỏi.', 'A pier post with a middle barnacle band and a bare dashed high section near the peak tide line, beside a question mark box.') })
          },
          {
            type: 'chain',
            title: q('Trên cọc cầu tàu và đáy ghe, hai phía đổi ra sao?', 'How do conditions shift along posts and boat hulls?'),
            items: [
              { svg: figUpperBand, alt: altUpperBand,
                text: q('Càng lên cao, hà phơi nắng gió lâu và ngập ngắn; **nhân tố vô sinh** lập nên ranh trên.', 'Higher up, drying lasts longer and feeding is brief; **abiotic factors** set the upper limit.') },
              { svg: figLowerZone, alt: altLowerZone,
                text: q('Càng xuống thấp, nước ngập lâu hơn; nhiều loài như vẹm, rong, ốc và sao biển cùng sống ở đó.', 'Lower down stays wet longer, where mussels, seaweeds, predatory snails and sea stars live together.') },
              { svg: figBandShift, alt: q('Bên trái là cây cọc có mặt râm dải hà cao hơn mặt nắng. Bên phải là chiếc ghe nổi có hà bám suốt mặt đáy ngập nước.', 'Left: a pier post whose shaded face has a higher barnacle band than its sunny face. Right: a floating boat with barnacles along its submerged hull.'),
                text: q('Ranh trên và ranh dưới đổi theo loài hà, sóng, bóng râm; có loài sống hẳn dưới nước trên đáy ghe.', 'Upper and lower edges shift with species, waves and shade; some species live fully underwater on boat hulls.') },
              { svg: figBoatDrag, alt: altBoatDrag,
                text: q('Hà bám đáy ghe làm mặt ghe xù xì, nước cản mạnh hơn nên ghe chậm và tốn dầu.', 'Barnacles roughen boat hulls, raising water drag so boats slow down and burn more fuel.') }
            ]
          },
          { type: 'callout', kind: 'real', text: q('Ở vịnh Vĩnh Hy và quần đảo Nam Du có thợ làm nghề cạo hà bám đáy ghe và dùng sơn chống hà.', 'In Vinh Hy Bay and the Nam Du Islands, workers scrape barnacles off boat hulls and apply anti-fouling paint.') },
          { type: 'callout', kind: 'myth', text: q('Chỗ nào có nước biển là hà phủ kín hết? Không. Vị trí dải hà đổi theo loài, sóng và bóng râm; trên cọc thường chỉ thành một dải.', 'Do barnacles coat every spot touched by seawater? No. Band height varies with species, waves and shade, usually forming one band on posts.') },
          {
            type: 'check',
            question: mc('b8bn-c2', 'explain',
              q('Giả sử người ta quây lưới đoạn dưới dải hà, gỡ hết vẹm và chặn ốc săn mồi. Sau đó trong lưới hà dày, bên cạnh vẫn thưa. Kết quả cho biết gì?',
                'Suppose people cage a post patch below the barnacle band, removing mussels and blocking predatory snails. Barnacles soon grow thick inside while staying sparse outside. What does this show?'),
              [
                [q('Loài giành chỗ và loài ăn hà đã ép tạo nên ranh dưới', 'Competing species and predators set the lower edge'),
                  q('Khi gỡ vẹm giành chỗ và chặn ốc ăn hà, hà sống tốt ngay phía dưới, chứng tỏ nhân tố hữu sinh lập ranh dưới.', 'Removing competing mussels and blocking predatory snails lets barnacles thrive below, showing biotic factors set the lower edge.'), true],
                [q('Hà không sống nổi ở nơi ngập nước gần như suốt ngày', 'Barnacles cannot survive where water stays all day'),
                  q('Đoạn cọc trong lưới cũng ngập nước lâu y hệt bên cạnh, vậy mà hà vẫn bám dày. Hà có bị ngập làm chết không?', 'Inside the cage the post stays underwater just as long, yet barnacles grew thick. Did staying wet kill them?')],
                [q('Tấm lưới tự tiết ra nhiều sinh vật phù du nuôi đàn hà', 'The mesh cage itself creates extra plankton for them'),
                  q('Lưới chỉ chắn những con vật lớn như ốc săn mồi, chứ nước biển mang phù du vẫn chảy qua cả trong lẫn ngoài lưới.', 'Mesh only blocks larger animals like predatory snails; plankton-rich seawater flows past both inside and outside.')],
                [q('Ánh nắng dưới thấp yếu quá nên hà không tự tạo thức ăn', 'Dim light lower down stops barnacles making food'),
                  q('Hà là động vật ăn phù du chứ có tự quang hợp như rong đâu. Điểm khác duy nhất trong lưới là vắng những loài nào?', 'Barnacles eat plankton rather than photosynthesising. What was the only difference inside the cage?')]
              ],
              q('Trong và ngoài lưới đều ngập nước như nhau, chỉ khác là trong lưới không có vẹm cạnh tranh chỗ bám và ốc săn mồi. Vì vậy ranh dưới của dải hà chủ yếu do cạnh tranh và sinh vật ăn sinh vật khác (nhân tố hữu sinh) quyết định.',
                'Inside and outside the cage stay submerged equally, differing only in having no competing mussels or predatory snails inside. Thus competition and predation (biotic factors) mainly set the lower edge of the barnacle band.'),
              { svg: figC2, alt: q('Bên trái là đoạn cọc trong lưới có hà bám dày không có vẹm hay ốc. Bên phải là đoạn ngoài lưới hà thưa có vẹm và ốc, ở giữa có dấu hỏi.', 'Left: caged lower post packed with barnacles and no mussels or snails. Right: uncaged post with sparse barnacles, mussels and a snail, with a question mark between.') })
          },
          { type: 'callout', kind: 'myth', text: q('Hà ngập nước suốt sẽ chết? Không. Có loài sống hẳn dưới nước trên đáy ghe; trên cọc, ranh dưới chủ yếu do nhân tố hữu sinh ép lại.', 'Do barnacles die if submerged all the time? No. Some live fully underwater on boat hulls; on posts, biotic factors mainly hold back the lower edge.') },
          { type: 'callout', kind: 'warning', text: q('Vỏ hà sắc như dao. Không đi chân đất hay sờ tay vào đá, cọc có hà; chỉ xem cùng người lớn, lúc nước ròng, đứng chỗ khô.', 'Barnacle shells are razor-sharp. Never walk barefoot or touch barnacle-covered rocks or posts; only observe with an adult from dry ground at low tide.') }
        ]
      },
      summary: {
        figure: { svg: figSummary, alt: q('Bên trái là cọc cầu tàu có dải hà ở giữa, nắng phía trên và vẹm, ốc phía dưới. Bên phải là hà quạt phù du và hà khép vỏ, kèm bốn ý chính.', 'Left: pier post with a middle barnacle band, sun above and mussel and snail below. Right: fanning and shut barnacles, plus four key points.') },
        keyPoints: [
          { svg: figAttach, alt: altAttach, text: q('Hà sun là giáp xác; ấu trùng dán đầu bằng keo suốt đời.', 'Acorn barnacles are crustaceans; larvae glue their heads down for life.') },
          { svg: figFeed, alt: altFeed, text: q('Nước ngập, hà quạt phù du; nước rút, cửa khép giữ ẩm.', 'Underwater, barnacles fan plankton; at low tide, doors shut in moisture.') },
          { svg: figUpperBand, alt: altUpperBand, text: q('Ranh trên do nắng gió làm khô và đói (nhân tố vô sinh).', 'The upper edge comes from drying and hunger (abiotic factors).') },
          { svg: figLowerZone, alt: altLowerZone, text: q('Ranh dưới do cạnh tranh và loài ăn hà (nhân tố hữu sinh).', 'The lower edge comes from competition and predators (biotic factors).') }
        ],
        links: [
          { lesson: 'b8-ecological-factors', note: q('Bài này mở rộng phần Nhân tố sinh thái: cả nhân tố vô sinh lẫn hữu sinh đều góp phần tạo nên giới hạn sinh thái của đàn hà trên cọc.', 'Extends Ecological factors: both abiotic and biotic factors help shape the ecological tolerance limits of barnacles on pier posts.') },
          { lesson: 'b8-populations-communities', note: q('Nối với bài Quần thể và quần xã: trên cọc cầu tàu, hà sun chia sẻ không gian với nhiều sinh vật khác trong quần xã ven bờ.', 'Links to Populations and communities: on pier posts, acorn barnacles share space with many other species in the coastal community.') }
        ]
      },
      practice: {
        questions: [
          mc('b8bn-p1', 'connect',
            q('Nối với bài Nhân tố sinh thái. Trên cọc cầu tàu có bốn nhân tố: nắng gió làm khô, thời gian ngập nước, vẹm giành chỗ bám và ốc săn mồi ăn hà. Cách xếp nhóm nào đúng?',
              'Link to Ecological factors. Four factors act on pier barnacles: drying sun and wind, time underwater, mussels competing for space, and snails eating barnacles. Which grouping is right?'),
            [
              [q('Vô sinh: nắng gió, vẹm giành chỗ; hữu sinh: thời gian ngập, ốc ăn hà', 'Abiotic: sun-wind, mussels; biotic: time underwater, snails'),
                q('Vẹm là sinh vật sống, còn thời gian ngập nước có phải là sinh vật sống không?', 'Mussels are living organisms, while time underwater is a water condition—which group does each fit?')],
              [q('Vô sinh: thời gian ngập, ốc ăn hà; hữu sinh: nắng gió, vẹm giành chỗ', 'Abiotic: time underwater, snails; biotic: sun-wind, mussels'),
                q('Ốc săn mồi là động vật sống, còn nắng gió là điều kiện tự nhiên không sống.', 'Predatory snails are living animals, while sun and wind are non-living weather conditions.')],
              [q('Cả bốn nhân tố đều là vô sinh vì đều diễn ra tự nhiên ngoài biển', 'All four are abiotic because all happen naturally in the sea'),
                q('Nhân tố tự nhiên không đồng nghĩa với vô sinh. Trong bốn thứ đó, thứ nào là sinh vật sống?', 'Natural does not mean abiotic. Which of those four items are living organisms?')],
              [q('Vô sinh: nắng gió, thời gian ngập; hữu sinh: vẹm giành chỗ, ốc ăn hà', 'Abiotic: sun-wind, time underwater; biotic: mussels, snails'),
                q('Nắng gió và thời gian ngập là yếu tố không sống, còn vẹm và ốc là các sinh vật tác động lên hà.', 'Sun, wind and submersion time are non-living, while mussels and snails are living organisms affecting barnacles.'), true]
            ],
            q('Nhân tố vô sinh gồm các điều kiện không sống như nắng gió và thời gian ngập, chủ yếu lập ranh trên của dải hà. Nhân tố hữu sinh gồm các sinh vật sống như vẹm cạnh tranh chỗ bám và ốc săn mồi ăn hà, chủ yếu lập ranh dưới.',
              'Abiotic factors are non-living conditions like sun, wind and submersion time, mainly setting the upper edge. Biotic factors are living organisms like competing mussels and predatory snails, mainly setting the lower edge.'),
            { svg: figP1, alt: q('Khung trắng trung tính vẽ cọc có dải hà cùng nắng, sóng nước, vẹm và ốc săn mồi, bên phải là khung dấu hỏi vô sinh hay hữu sinh.', 'A neutral white frame with a pier post, sun, wave, mussel and predatory snail, beside a question mark asking abiotic or biotic.') }),
          mc('b8bn-p2', 'find-error',
            q('Bạn Khôi nói: “Con hà có lớp vỏ cứng và bám yên một chỗ trên cọc cầu tàu, nên nó là một loài ốc.” Bạn Khôi nhầm ở chỗ nào?',
              'Khoi says: “A barnacle wears a hard shell and stays stuck in one spot on a pier post, so it is a kind of snail.” Where is Khoi wrong?'),
            [
              [q('Hà chỉ là mảnh đá vôi kết tự nhiên trên cọc cầu', 'Barnacles are lifeless rock crusts on pier posts'),
                q('Đá có tự mở cửa, thò chân lông tơ ra quạt bắt thức ăn khi nước ngập không?', 'Can a lump of rock open top plates and fan feathery legs to catch food underwater?')],
              [q('Hà là loài hàu có hai mảnh vỏ úp kín sống bám trên cọc đá', 'Barnacles are two-shelled oysters living fixed on sea posts'),
                q('Hà có nhiều tấm vỏ quanh thân và chân có đốt như tôm cua, chứ có hai mảnh vỏ như hàu không?', 'Barnacles have wall plates around the body and jointed legs like crabs, not two hinged shells like oysters.')],
              [q('Vỏ cứng, bám yên chưa phải ốc; hà là động vật giáp xác', 'Shell and fixed spot aside, a barnacle is a crustacean'),
                q('Dù có vỏ cứng và sống cố định, hà có ấu trùng bơi và chân có đốt nên là giáp xác, họ hàng tôm cua.', 'Despite its hard shell and fixed life, its swimming larva and jointed legs make it a crustacean related to crabs.'), true],
              [q('Hà biết bò lên xuống cọc nên không thể là loài ốc sống yên', 'Barnacles crawl up and down posts so they are not fixed snails'),
                q('Hà trưởng thành dán chặt đầu xuống cọc suốt đời chứ không bò đi đâu, còn nhiều loài ốc lại bò được.', 'Adult barnacles stay glued head-down for life instead of crawling, whereas many real snails do crawl.')]
            ],
            q('Nhiều người nhầm hà là ốc hay hàu vì thấy vỏ cứng bám yên một chỗ. Thực ra hà là động vật giáp xác họ hàng với tôm, cua, có ấu trùng bơi và các đôi chân lông tơ có đốt để quạt thức ăn.',
              'People often mistake barnacles for snails or oysters because of their hard fixed shells. In fact they are crustaceans related to shrimp and crabs, with swimming larvae and jointed feathery legs.'),
            { svg: figP2, alt: q('Khung trắng vẽ con hà hình núi lửa bên cạnh con ốc xoắn, bên phải là khung dấu hỏi vỏ cứng có phải loài ốc không.', 'A white frame showing a volcano-shaped barnacle beside a spiral snail, with a question mark box asking if a hard shell makes it a snail.') }),
          mc('b8bn-p3', 'what-if',
            q('Giả sử người ta đắp đập chắn biển khiến mực nước quanh cây cọc đứng yên hẳn, không lên xuống nữa. Phần dải hà đang nằm phía trên mặt nước mới sẽ ra sao?',
              'Suppose a sea wall keeps the water around a pier post completely still at one level, with no tide rise or fall. What happens to the barnacles above that waterline?'),
            [
              [q('Dần chết vì phơi khô liên tục và không được ngập để ăn', 'They die off from constant drying and no water to feed'),
                q('Không còn nước dâng ngập trở lại thì phần hà nằm trên mặt nước vừa cạn ẩm bên trong vừa không quạt bắt được phù du.', 'Without rising water returning, barnacles stuck above the surface run out of trapped moisture and cannot feed.'), true],
              [q('Tự nhả keo rồi bò dần xuống dưới mặt nước để tiếp tục ăn', 'They loosen their glue and crawl down underwater to feed'),
                q('Con hà trưởng thành dán chặt đầu vào cọc bằng lớp keo rất chắc suốt đời. Nó có tự nhả keo bò đi được không?', 'Adult barnacles stay glued head-down for life with super-strong glue. Can they unglue themselves and crawl?')],
              [q('Mở cửa trên đỉnh để hít không khí và bắt bụi làm thức ăn', 'They open their top plates to catch dust in air for food'),
                q('Mở cửa ngoài không khí làm nước giữ bên trong bốc hơi nhanh hơn hay chậm hơn, và hà ăn bụi hay phù du trong nước?', 'Opening doors in dry air loses trapped water fast, and do barnacles eat air dust or waterborne plankton?')],
              [q('Sống khoẻ mãi vì đã khép chặt bốn tấm cửa giữ ẩm sẵn', 'They stay fine forever behind their shut top plates'),
                q('Khép cửa chỉ giữ ẩm được trong lúc chờ nước lên lại. Nếu nước không bao giờ dâng tới nữa thì hà ăn bằng gì?', 'Shutting doors only buys time until the next high tide. If water never returns, how could they ever eat?')]
            ],
            q('Hà trưởng thành bám cố định suốt đời nên không tự bò xuống nước được. Khép cửa chỉ giúp nó chịu khô tạm khi nước ròng; nếu mực nước đứng yên mãi bên dưới, phần hà trên khô sẽ dần chết vì khô và đói.',
              'Adult barnacles stay glued in place for life and cannot crawl down. Shutting their doors only tides them over low water; if water never rises back, those left high and dry eventually dry out and starve.'),
            { svg: figP3, alt: q('Đập chắn bên phải giữ mực nước đứng yên bên dưới, để dải hà trên cọc phơi khô dưới nắng, bên phải là khung dấu hỏi.', 'A sea wall on the right holds water still below, leaving the barnacle band high in the sun beside a question mark box.') }),
          {
            id: 'b8bn-p4', type: 'numeric', kind: 'compute',
            prompt: q('Giả sử một con hà ngập nước 8 giờ mỗi ngày. Lúc ngập, nó mở cửa quạt nước trong 3/4 thời gian, mỗi phút quạt 20 lượt. Mỗi ngày con hà đó quạt bao nhiêu lượt?',
              'Suppose a barnacle stays underwater for 8 hours a day. While submerged, it opens and fans water for 3/4 of that time at 20 sweeps per minute. How many sweeps does it make each day?'),
            figure: { svg: figP4, alt: q('Bốn ô số liệu giả sử: ngập 8 giờ, quạt 3/4 lúc, 20 lượt mỗi phút và mỗi ngày, cùng ô dấu hỏi tổng bao nhiêu lượt quạt.', 'Four supposed data tiles: wet 8 hours, fans 3/4 time, 20 per minute and each day, plus a question mark asking how many sweeps a day.') },
            answer: 7200, tolerance: 0, unit: q('lượt', 'sweeps'),
            commonErrors: [
              { value: 9600, feedback: q('Hình như con tính cho cả 8 giờ ngập mà quên rằng hà chỉ mở cửa quạt trong 3/4 thời gian ngập.', 'It looks like you counted all 8 submerged hours and skipped the 3/4 feeding fraction.') },
              { value: 120, feedback: q('Hình như con chưa đổi thời gian từ giờ sang phút trước khi nhân với 20 lượt mỗi phút.', 'It looks like you did not convert hours to minutes before multiplying by 20 sweeps per minute.') },
              { value: 2400, feedback: q('Hình như con tính theo 1/4 thời gian ngập thay vì 3/4 thời gian ngập như đề bài cho.', 'It looks like you used 1/4 of the submerged time instead of the 3/4 given in the prompt.') }
            ],
            wrongFeedback: q('Con đã đổi giờ ngập ra phút, lấy đúng phần thời gian hà mở quạt rồi mới nhân số lượt mỗi phút chưa?', 'Did you convert submerged hours to minutes, take the active fanning fraction, then multiply by sweeps per minute?'),
            hint: q('Đổi số giờ ngập ra phút trước, tìm số phút con hà thật sự mở cửa quạt nước, rồi tính tổng số lượt.', 'Convert submerged hours to minutes first, find the minutes spent fanning, then compute total sweeps.'),
            explain: q('Thời gian ngập mỗi ngày là 8 · 60 = 480 phút. Số phút mở cửa quạt nước là 480 · 3/4 = 360 phút. Tổng số lượt quạt mỗi ngày là 360 · 20 = 7 200 lượt.',
              'Submerged time each day is 8 · 60 = 480 minutes. Fanning time is 480 · 3/4 = 360 minutes. Total daily sweeps are 360 · 20 = 7,200 sweeps.')
          },
          {
            id: 'b8bn-p5', type: 'order', kind: 'explain',
            prompt: q('Con xếp năm việc sau theo đúng trình tự trong đời một con hà sun, từ khi nở tới lúc ăn lọc.',
              'Put these five events in the right order in an acorn barnacle’s life, from hatching to filter feeding.'),
            figure: { svg: figP5, alt: q('Năm ô đánh số 1, 2, 3, 4, 5 nối bằng mũi tên.', 'Five boxes numbered 1, 2, 3, 4, 5 joined by arrows.') },
            items: [
              { text: q('Trứng nở thành ấu trùng nhỏ xíu bơi theo dòng nước biển', 'Eggs hatch into tiny larvae that swim with sea currents') },
              { text: q('Ấu trùng dò tìm một mặt đá hay cọc cứng thích hợp', 'A larva searches for a suitable hard rock or pier post') },
              { text: q('Ấu trùng dán chặt phần đầu xuống mặt cứng bằng chất keo', 'The larva glues its head firmly onto the hard surface') },
              { text: q('Các tấm vỏ cứng mọc dần lên bao quanh thân con hà', 'Hard shell plates grow up around the barnacle’s body') },
              { text: q('Hà mở cửa trên đỉnh, thò chân lông tơ quạt thức ăn', 'The barnacle opens its top doors and fans feathery legs for food') }
            ],
            wrongFeedback: q('Ở từng việc, con tự hỏi chuyện nào phải xong ngay trước đó thì con hà mới làm bước này được?', 'For each event, ask which step had to finish right before so the barnacle could do this one.'),
            hint: q('Ấu trùng dán đầu vào mặt cứng trước hay sau khi dò tìm chỗ bám, và vỏ cứng mọc trước hay sau khi mở cửa quạt ăn?', 'Does the larva glue its head down before or after finding a surface, and do shell plates grow before or after opening doors to feed?'),
            explain: q('Trứng nở thành ấu trùng bơi đi tìm mặt cứng, dán chặt đầu bằng keo rồi mới mọc các tấm vỏ cứng quanh thân. Khi đã thành hình, con hà mở cửa trên đỉnh thò chân lông tơ ra quạt bắt thức ăn.',
              'Eggs hatch into swimming larvae that search for a hard surface, glue their heads down and then grow hard shell plates. Once formed, the barnacle opens its top doors and fans feathery legs to catch food.')
          },
          mc('b8bn-p6', 'real-world',
            q('Bảng ghi bốn khoảng cao (giả sử) trên cùng một cây cọc cầu tàu về thời gian ngập mỗi ngày, độ khô lúc phơi và lượng vẹm, ốc săn mồi. Khoảng nào hà dễ bám dày nhất?',
              'The table shows four supposed height zones on one pier post: hours underwater each day, dryness when exposed, and mussels or predatory snails. In which zone will barnacles grow thickest?'),
            [
              [q('Khoảng A, vì hoàn toàn không có vẹm và ốc săn mồi', 'Zone A, because no mussels or predatory snails live there'),
                q('Không có kẻ thù nhưng chỉ ngập 1 giờ mỗi ngày và rất khô thì hà có kịp ăn và giữ ẩm không?', 'No enemies is nice, yet with only 1 hour underwater and very dry air, can barnacles eat and stay moist?')],
              [q('Khoảng B, vì ngập 11 giờ, ẩm vừa và ít loài cản trở', 'Zone B, with 11 hours wet, moderate moisture and few rivals'),
                q('Khoảng B cân bằng cả hai phía: đủ thời gian ngập để ăn, không quá khô và ít vẹm hay ốc săn mồi.', 'Zone B balances both sides: enough submerged feeding time, moderate moisture, and few mussels or snails.'), true],
              [q('Khoảng C, vì ngập 19 giờ mỗi ngày nên hà ăn được lâu nhất', 'Zone C, with 19 hours underwater for the longest feeding time'),
                q('Khoảng C ngập lâu thật, nhưng cột cuối cho thấy lượng vẹm giành chỗ và ốc ăn hà ở đó ra sao?', 'Zone C stays wet longest, yet check the last column: how many competing mussels and predatory snails are there?')],
              [q('Khoảng D, vì vắng loài ăn thịt và ngập lâu gấp đôi khoảng A', 'Zone D, with no predators and twice the wet time of Zone A'),
                q('Ngập 2 giờ mỗi ngày vẫn còn quá ngắn và mặt cọc bị khô. Có khoảng nào vừa đủ ngập lâu vừa ít kẻ thù hơn không?', '2 hours underwater a day is still very brief and dry. Does another zone stay wetter while still having few enemies?')]
            ],
            q('Khoảng B có 11 giờ ngập mỗi ngày, độ ẩm vừa và ít vẹm, ốc săn mồi nên nằm giữa hai ranh giới và dễ có hà bám dày nhất. Khoảng A và D quá khô, ngập quá ngắn, còn khoảng C có rất nhiều vẹm cạnh tranh và ốc ăn hà.',
              'Zone B offers 11 submerged hours daily, moderate moisture and few mussels or snails, sitting cleanly between both limits where barnacles pack thickest. Zones A and D are too dry and brief, while C faces heavy competition and predation.'),
            { svg: figP6, alt: q('Bảng bốn khoảng cao giả sử: A ngập 1 giờ, rất khô, không có vẹm ốc; B ngập 11 giờ, ẩm vừa, ít; C ngập 19 giờ, ẩm, rất nhiều; D ngập 2 giờ, khô, không có.', 'Table of four supposed zones: A 1 h wet, very dry, none; B 11 h, mid damp, few; C 19 h, damp, very many; D 2 h, dry, none.') })
        ]
      },
      apply: {
        intro: q('Ba tình huống về chăm ghe ở cửa biển, ước lượng mực nước ở cầu tàu và trò chuyện cùng bạn. Các tình huống đều là giả sử.',
          'Three situations about boat hull care, estimating tide height at a pier and talking with a friend. All situations are made up.'),
        questions: [
          mc('b8bn-a1', 'real-world',
            q('Giả sử ghe nhà chú Ba neo yên ở cửa biển lâu ngày nên hà bám dày đáy, ghe chạy ì và tốn dầu. Cách xử lí nào vừa hiệu quả vừa an toàn?',
              'Suppose Uncle Ba’s boat sits moored in a sea estuary for months until barnacles coat the hull, making it slow and fuel-hungry. Which solution is both effective and safe?'),
            [
              [q('Chở thêm nhiều hàng nặng cho đáy ghe chìm sâu để hà chết ngạt', 'Load heavy cargo to sink the hull deeper so barnacles suffocate'),
                q('Nhiều loài hà sống được khi ngập nước suốt, mà chở quá tải còn gây nguy hiểm cho ghe.', 'Many barnacles live fully submerged, and overloading a boat is dangerous too.')],
              [q('Kéo ghe lên ụ, thợ đeo găng cạo hà rồi sơn lớp chống hà bám', 'Haul onto a slipway, wear gloves to scrape, and paint hull'),
                q('Cạo sạch vỏ hà bằng dụng cụ có găng bảo hộ làm mặt đáy nhẵn lại, còn lớp sơn giúp hạn chế hà bám mới.', 'Scraping with gloves restores a smooth hull safely, and anti-fouling paint slows new barnacles from settling.'), true],
              [q('Cứ để yên cho ghe chạy tiếp vài tuần để đàn hà tự bong rụng', 'Just keep sailing until the barnacles drop off alone'),
                q('Keo của hà sun bám rất chắc; khi hà chết thì phần đế vẫn bám lì trên đáy ghe chứ có tự rụng sạch không?', 'Barnacle glue holds super tight; even after barnacles die their bases stay stuck—will sailing knock them clean off?')],
              [q('Dùng đục khoét thật sâu vào ván đáy ghe để gỡ sạch từng con hà', 'Chisel deep into the wooden hull planks to dig every shell out'),
                q('Khoét sâu vào ván đáy sẽ làm hỏng thân gỗ, khiến ghe rò nước và mất an toàn khi ra biển.', 'Gouging deep into the planks damages the wooden hull, risking leaks and unsafe trips.')]
            ],
            q('Hà bám làm đáy ghe xù xì, tăng sức cản của nước nên ghe chậm và tốn dầu. Ở Vĩnh Hy và Nam Du cũng có thợ cạo hà cho ghe. Vỏ hà rất sắc nên thợ cần đeo găng; sơn chống hà giúp hà lâu bám lại.',
              'Barnacles roughen the hull and raise water drag, slowing the boat and burning extra fuel. Vinh Hy and Nam Du also have workers who scrape boats. The shells are very sharp, so gloves are needed, and anti-fouling paint delays new barnacles.'),
            { svg: figA1, alt: q('Chiếc ghe nổi trên nước có đáy bám dày hà xù xì kèm mũi tên cản đỏ, bên phải là khung dấu hỏi đáy ghe dày hà làm gì.', 'A boat on water with a rough barnacle-coated hull and a red drag arrow, beside a question mark asking what to do.') }),
          mc('b8bn-a2', 'real-world',
            q('Giả sử bạn Mai đứng trên cầu tàu lúc nước ròng, muốn ước lượng nước biển thường dâng lên tới đâu mà không có thước đo. Quan sát nào giúp Mai đoán gần đúng nhất?',
              'Suppose Mai stands on a pier at low tide and wants to estimate how high seawater usually rises without a measuring pole. Which observation helps her estimate it best?'),
            [
              [q('Xem độ cao hàng lan can sơn mới trên mặt cầu tàu', 'Check the height of freshly painted pier railings'),
                q('Lan can nằm cao trên mặt cầu cho người đi bộ, có cho biết mực nước thường dâng tới chỗ nào của cọc không?', 'Railings sit high on the walkway for people—do they mark how high daily seawater climbs up the posts?')],
              [q('Đếm số con hà còn bám ở đáy một chiếc ghe đang neo gần cầu', 'Count barnacles clinging to the hull of a nearby moored boat'),
                q('Chiếc ghe nổi lên hạ xuống theo mặt nước nên đáy ghe ngập nước suốt, không đánh dấu độ cao nước trên cọc.', 'A moored boat rises and falls with the water so its hull stays wet—it cannot mark tide height on fixed posts.')],
              [q('Xem màu gỗ ở phần đỉnh cọc trên cao chưa từng chạm nước biển', 'Check the dry wood colour at the very top of posts never wetted'),
                q('Phần đỉnh cọc không hề chạm nước biển thì làm sao chỉ ra ranh giới nước thường dâng tới?', 'A dry post tip that seawater never reaches cannot show where daily high water rises.')],
              [q('Nhìn mép trên của dải hà bám quanh nhiều cây cọc cầu tàu', 'Look at the upper edge of the barnacle band on several posts'),
                q('Mép trên dải hà đánh dấu nơi nước còn đủ ngập đều cho hà sống; xem nhiều cọc giúp giảm sai lệch do nắng hay sóng.', 'The band’s upper edge marks where water regularly wets the post; checking several posts averages out shade and wave differences.'), true]
            ],
            q('Hà cần được nước ngập đều để ăn và giữ ẩm nên mép trên của dải hà cho biết gần đúng mực nước thường dâng tới. Quan sát trên nhiều cây cọc giúp tránh lệch do một mặt cọc bị nắng gắt hay khuất bóng.',
              'Barnacles need regular submersion to feed and stay moist, so the upper edge of the barnacle band roughly marks usual high water. Checking several posts avoids error from a single sunny or shaded face.'),
            { svg: figA2, alt: q('Cầu tàu lúc nước ròng có ba cây cọc với dải hà nằm ngang nhau trên thân cọc, bên phải là khung dấu hỏi đoán mực nước dâng sao.', 'A pier at low tide with three posts showing barnacle bands at matching height, beside a question mark asking how to estimate high water.') }),
          {
            id: 'b8bn-a3', type: 'open', kind: 'explain',
            prompt: q('Một bạn hỏi: “Phần dưới cây cọc cầu tàu lúc nào cũng ngập nước và có sẵn sinh vật phù du, sao dải hà lại không kéo dài mãi xuống đáy?” Con trả lời bạn thế nào?',
              'A friend asks: “The lower pier post always has water and plankton, so why doesn’t the barnacle band stretch all the way down to the bottom?” How do you reply?'),
            figure: { svg: figA3, alt: q('Cây cọc đứng trong nước có dải hà ở đoạn giữa và phần ngập bên dưới để trống trung tính, bên phải là khung dấu hỏi sao không kéo xuống đáy.', 'A pier post in water with a middle barnacle band and a plain neutral lower post underwater, beside a question mark asking why not all the way down.') },
            points: [
              q('Phía dưới cọc ngập lâu và có thức ăn, nhưng có nhiều loài khác sống chung.', 'Lower down has water and food, yet many other marine species live there too.'),
              q('Vẹm, rong hay hà loài khác cạnh tranh giành chỗ bám trực tiếp với hà sun.', 'Mussels, seaweeds and other barnacles compete directly for attachment space.'),
              q('Ốc săn mồi và sao biển ăn thịt hà, nên nhân tố hữu sinh chặn ranh dưới lại.', 'Predatory snails and sea stars eat barnacles, so biotic factors set the lower edge.')
            ],
            model: q('Ở dưới cọc đúng là có nước và phù du, nhưng hà không sống một mình đâu. Chỗ ngập lâu có nhiều vẹm, rong giành chỗ bám, lại thêm ốc săn mồi và sao biển ăn thịt hà. Chính các nhân tố hữu sinh ấy chặn ranh dưới lại, không cho dải hà kéo dài mãi xuống.',
              'Lower down has plenty of water and plankton, but barnacles do not live alone there. Mussels and seaweeds crowd them out for space, while predatory snails and sea stars eat them. Those biotic factors stop the band from running all the way down.'),
            explain: q('Câu trả lời cần chỉ ra dù phía dưới có đủ nước và thức ăn, nhưng nhân tố hữu sinh gồm cạnh tranh chỗ bám (vẹm, rong) và sinh vật ăn thịt (ốc săn mồi, sao biển) đã giới hạn ranh dưới của dải hà.',
              'A strong reply notes that despite ample water and food below, biotic factors—space competition from mussels and seaweeds plus predation by snails and sea stars—limit the lower edge of the barnacle band.')
          }
        ],
        mission: q('Nhiệm vụ ở nhà: lấy hai miếng bọt biển rửa chén nhỏ bằng nhau, thấm nước như nhau. Đặt một miếng vào hộp đậy kín nắp, miếng kia để hở trên đĩa trong cùng phòng. Sau 3 giờ, bóp từng miếng trên bát xem miếng nào còn nhiều nước hơn; vẽ lại và viết 2 câu so sánh với lúc con hà khép cửa hay mở cửa khi nước ròng.',
          'At-home task: take two equal small kitchen sponges and soak them with the same amount of water. Put one inside a closed lidded box and leave the other uncovered on a plate in the same room. After 3 hours, squeeze each over a bowl to see which holds more water; sketch it and write 2 sentences comparing it to a barnacle shutting or opening its top doors at low tide.')
      },
      review: {
        cards: [
          { id: 'b8bn-r1', front: q('Con hà sun thuộc nhóm động vật nào, vỏ nó cấu tạo ra sao và khi nước lên xuống nó làm gì?', 'What animal group do acorn barnacles belong to, how is their shell built, and what do they do as tides change?'),
            back: q('Hà sun (thôn, con sun) là giáp xác họ hàng tôm, cua, không phải ốc, hàu hay hà đục gỗ. Quanh thân có 6 tấm vỏ cứng, trên đỉnh có 4 tấm cửa: nước ngập mở cửa thò 6 đôi chân lông tơ quạt phù du; nước rút khép cửa giữ ẩm.', 'Acorn barnacles are crustaceans related to shrimp and crabs, not snails, oysters or wood-boring shipworms. Six wall plates surround the body and 4 top doors open underwater for 6 pairs of feathery legs to fan plankton, then shut at low tide to hold moisture.') },
          { id: 'b8bn-r2', front: q('Đời sống một con hà sun từ lúc nở tới lúc ăn lọc diễn ra theo thứ tự nào?', 'In what order do the life stages of an acorn barnacle happen from hatching to filter feeding?'),
            back: q('Trứng nở thành ấu trùng nhỏ bơi theo nước → ấu trùng dò tìm mặt cứng (hay chọn chỗ đã có hà) → dán chặt đầu xuống bằng keo chắc → các tấm vỏ cứng mọc quanh thân → mở cửa đỉnh thò chân lông tơ quạt thức ăn.', 'Eggs hatch into swimming larvae → larva finds a hard surface (often near adults) → glues its head down firmly → hard shell plates grow around the body → top doors open and feathery legs fan for food.') },
          { id: 'b8bn-r3', front: q('Vì sao trên cọc cầu tàu, con hà chỉ bám thành một dải ở giữa mà không phủ khắp cọc?', 'Why do barnacles on a pier post form one middle band instead of covering the whole post?'),
            back: q('Phía trên phơi nắng gió lâu và ngập quá ngắn khiến hà khô và đói (ranh trên do nhân tố vô sinh). Phía dưới gặp nhiều loài cạnh tranh chỗ bám như vẹm, rong và sinh vật ăn hà như ốc săn mồi, sao biển (ranh dưới do nhân tố hữu sinh).', 'Higher up brings long drying and brief feeding, causing drying and hunger (upper edge from abiotic factors). Lower down brings space rivals like mussels and seaweed plus predators like snails and sea stars (lower edge from biotic factors).') },
          { id: 'b8bn-r4', front: q('Dải hà có cố định một độ cao không, và hà có chết nếu ngập nước suốt không?', 'Is the barnacle band always at one fixed height, and do barnacles die if kept underwater nonstop?'),
            back: q('Ranh trên và ranh dưới đổi theo loài hà, sóng, bóng râm và nơi sống; dải hà chỉ giúp ước lượng gần đúng mực nước lên xuống thường ngày. Có loài hà sống hẳn dưới nước nên đáy ghe ngập suốt vẫn có hà bám.', 'Upper and lower edges vary with species, waves, shade and site; the band only roughly estimates usual tide range. Some species live fully underwater, so constantly submerged boat hulls still collect barnacles.') },
          { id: 'b8bn-r5', front: q('Hà bám đáy ghe gây ảnh hưởng gì, và cần nhớ quy tắc an toàn nào quanh đá, cọc có hà?', 'How do barnacles affect boat hulls, and what safety rules apply around barnacle-covered rocks and posts?'),
            back: q('Hà làm đáy ghe xù xì, tăng lực cản nước nên ghe chậm và tốn dầu; ở Vĩnh Hy, Nam Du có thợ chuyên cạo hà. Vỏ hà rất sắc: không đi chân đất hay sờ tay vào đá, cọc có hà; chỉ xem cùng người lớn, lúc nước ròng, đứng chỗ khô.', 'Barnacles roughen hulls and increase drag, slowing boats and burning fuel; Vinh Hy and Nam Du have workers who scrape them off. Shells are razor-sharp: never go barefoot or touch covered rocks or posts; only observe with an adult from dry ground at low tide.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
