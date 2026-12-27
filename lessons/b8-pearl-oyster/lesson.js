/* Lesson: b8-pearl-oyster — Không ai cho ăn, sao trai ngọc vẫn lớn và làm nước trong hơn? /
 * How do unfed pearl oysters grow and clear the water?:
 * trai ngọc là động vật hai mảnh vỏ ăn lọc: hút nước biển qua bộ mang có chất nhầy và lông nhỏ giữ lại tảo đơn bào
 * và vụn hữu cơ đưa vào miệng, đẩy nước đã lọc ra ngoài nên người nuôi không phải cho ăn; một con trưởng thành lọc
 * vài lít tới vài chục lít nước mỗi giờ tuỳ loài, cỡ, nhiệt độ; trong chuỗi thức ăn: tảo (sinh vật sản xuất) -> trai
 * (sinh vật tiêu thụ bậc 1); bớt tảo và hạt lơ lửng giúp nước trong hơn, ánh nắng xuống sâu cho cỏ biển và rong đáy
 * mọc; chất đạm trong tảo đi vào thân và vỏ trai, phần không tiêu hoá thành phân rơi xuống đáy, đạm chỉ thật sự rời
 * vịnh khi thu hoạch trai lên bờ (một phần ở đáy hoá khí); giới hạn: treo quá dày gây thiếu tảo, phân dồn làm đáy
 * thiếu oxygen; mưa lớn làm nhạt nước, nước quá lạnh (dưới khoảng 13 °C trai Mã Thị gần như ngừng hoạt động) hay quá
 * đục bùn làm trai ngừng ăn hoặc chết; trai không biến nước thải bẩn thành nước sạch và có thể tích chất độc; ngọc
 * hình thành khi mô áo tiết xà cừ bọc nhiều lớp mỏng quanh vật lạ hoặc nhân cấy (nuôi 2–3 năm); chuyện Việt Nam ở
 * vụng Tùng Sâu, Vung Viêng (vịnh Hạ Long), Vân Đồn với trai Mã Thị (bài mở rộng phần Hệ sinh thái, chuỗi và lưới
 * thức ăn, KHTN 8).
 *
 * Kĩ năng đo:
 * - b8-po-why: b8po-c1 b8po-p1 b8po-p2 b8po-p3 b8po-a1
 * - b8-po-act: b8po-c2 b8po-p4 b8po-p5 b8po-p6 b8po-a2 b8po-a3
 *
 * Nguồn tham khảo (đọc ngày 2026-12-27; các mục ghi [trích] chỉ đọc đoạn trích đã kiểm chứng):
 * - The Nature Conservancy, Marine Pearl Farming,
 *   https://www.nature.org/content/dam/tnc/nature/en/documents/Pearl_Case_Study_TNC_web.pdf [trích]:
 *   trai ngọc nuôi không cần cho ăn; con trưởng thành lọc tới khoảng 22 lít mỗi giờ, loài lớn 50–100; con nhỏ
 *   2–4 lít mỗi giờ; nhiệt độ ảnh hưởng tốc độ lọc.
 * - Pouvreau và cộng sự 2000, Aquaculture, https://archimer.ifremer.fr/doc/00000/382/75.pdf [trích]:
 *   tránh nuôi quá dày, chọn nơi có dòng nước mang thức ăn.
 * - Gifford và cộng sự 2004, https://pubmed.ncbi.nlm.nih.gov/14967499/ [trích]:
 *   thu hoạch trai lấy chất đạm khỏi vùng ven biển.
 * - NOAA, giá trị hệ sinh thái của động vật có vỏ,
 *   https://repository.library.noaa.gov/view/noaa/44144/noaa_44144_DS1.pdf [trích]:
 *   lọc tảo làm nước trong, ánh sáng xuống giúp cỏ biển; phân lắng xuống đáy; đạm rời hệ khi thu hoạch.
 * - FAO, Pearl Oyster Farming, https://www.fao.org/4/ab726e/ab726e11.htm [trích]:
 *   vật lạ, túi ngọc, nhiều lớp xà cừ.
 * - FAO, Regional Seafarming Atlas (Việt Nam), https://www.fao.org/4/ab732e/AB732E09.htm [trích]:
 *   lồng treo sâu 3–5 m, 50–70 con mỗi lồng, khoảng 36 tháng.
 * - Báo Nhân Dân 02/02/2015, https://nhandan.vn/quang-ninh-bien-ngoc-post224382.html [trích]:
 *   trai Mã Thị hợp 20–25 °C; dưới 13 °C gần như ngừng hoạt động; độ mặn 22–30 phần nghìn, nhạy khi độ mặn đổi;
 *   ăn sinh vật phù du.
 * - Báo Quảng Ninh 20/09/2026, https://baoquangninh.vn/tinh-te-nghe-nuoi-cay-ngoc-trai-post3421207.html [trích]:
 *   vụng Tùng Sâu, Vung Viêng; 24–36 tháng; cạo hà, rong bám vỏ; khoảng 30% trai cấy cho ngọc.
 *
 * Quy ước số liệu: thí nghiệm hai bể ở b8po-c1, bè treo dày gấp ba ở b8po-c2, bộ số bể 600 lít (5 lít/giờ, 4 giờ,
 * 3/4 con sống) ở b8po-p4, bảng bốn vụng A–D ở b8po-p6, các tình huống ở phần Vận dụng và các bể/vụng thử trong
 * trò chơi đều là giả sử (ghi rõ trên màn hình). */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card, D = KL.widgets['b8-pearl-oyster/lab'].model.draw;
  var path = D.path, rect = D.rect, dot = D.dot, seaBox = D.seaBox, oyster = D.oyster,
    cage = D.cage, raftBeam = D.raftBeam, algaeDots = D.algaeDots, seagrass = D.seagrass,
    sun = D.sun, rainCloud = D.rainCloud, thermo = D.thermo, checkMark = D.checkMark, crossMark = D.crossMark;
  var INK = '#0f172a', RED = '#dc2626', BLUE = '#1d4ed8', GREEN = '#15803d', LINE = '#334155',
    SURF = '#0284c7', CYAN = '#0d9488', AMBER = '#d97706', SLATE = '#64748b',
    ALGA = '#22c55e', DARKSAND = '#78716c', SHELL = '#94a3b8', SHELL2 = '#cbd5e1', WOOD = '#92400e';

  function nbVi(s) {
    return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')
      .replace(/(\d) (°C|‰|km²|km|ha|tấn|kg|lít|L|m|cm|ngày|tuần|tháng|năm|giờ|phút|con|ô)(?![a-zà-ỹ²³])/g, '$1\u00a0$2');
  }
  function nbEn(s) {
    return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')
      .replace(/(\d) (°C|‰|km²|km|ha|tonnes?|t|kg|litres?|L|m|cm|days?|weeks?|months?|years?|hours?|minutes?|oysters?)(?![a-z²³])/g, '$1\u00a0$2');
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
  function smallCrab(x, y) {
    return '<ellipse cx="' + x + '" cy="' + y + '" rx="10" ry="6.5" fill="#ea580c" stroke="' + LINE + '" stroke-width="1.2"/>' +
      path('M' + (x - 8) + ',' + (y - 3) + ' L' + (x - 14) + ',' + (y - 9) +
        ' M' + (x + 8) + ',' + (y - 3) + ' L' + (x + 14) + ',' + (y - 9) +
        ' M' + (x - 9) + ',' + (y + 3) + ' L' + (x - 13) + ',' + (y + 9) +
        ' M' + (x + 9) + ',' + (y + 3) + ' L' + (x + 13) + ',' + (y + 9), '#c2410c', 1.8, ' stroke-linecap="round"');
  }
  function smallFish(x, y, color) {
    return '<ellipse cx="' + x + '" cy="' + y + '" rx="10" ry="5" fill="' + (color || '#38bdf8') + '" stroke="' + LINE + '" stroke-width="1.2"/>' +
      '<polygon points="' + (x - 9) + ',' + y + ' ' + (x - 16) + ',' + (y - 5) + ' ' + (x - 16) + ',' + (y + 5) + '" fill="' + (color || '#38bdf8') + '" stroke="' + LINE + '" stroke-width="1.1"/>' +
      dot(x + 5, y - 1, 1.4, INK);
  }
  function cupIcon(x, y) {
    return '<polygon points="' + (x - 11) + ',' + (y - 12) + ' ' + (x + 11) + ',' + (y - 12) + ' ' + (x + 8) + ',' + (y + 12) + ' ' + (x - 8) + ',' + (y + 12) + '" fill="#e0f2fe" stroke="' + BLUE + '" stroke-width="2" stroke-linejoin="round"/>' +
      path('M' + (x - 9) + ',' + (y - 2) + ' H' + (x + 9), SURF, 2);
  }

  /* ---------- hook figure: hanging oyster cages in green bay, no feed -> ? ---------- */
  var figHook = card(
    seaBox(16, 22, 168, 144, 62, 138, 'green') +
    raftBeam(30, 62, 140) +
    path('M70,62 V78 M130,62 V78', LINE, 1.8) +
    cage(70, 78, 34, 46, false) + cage(130, 78, 34, 46, false) +
    algaeDots(32, 78, 4, 2, 34, 26) +
    go(190, 94, 224, 94, SURF, 5) +
    rect(232, 28, 150, 132, '#f8fafc', SLATE, 2, 12, ' stroke-dasharray="6 4"') +
    same(307, 110, '?', RED, 40) +
    lab(100, 200, 'không rải cám', 'no feed given', INK) +
    lab(300, 200, 'ăn gì để lớn?', 'how do they eat?', BLUE),
    236
  );

  /* ---------- learning part 1: bivalve cages, gill filter, rate by size, clarity & seagrass, pearl ---------- */
  var figBivalve = card(
    seaBox(16, 22, 368, 148, 58, 144, 'clear') +
    raftBeam(92, 58, 216) +
    path('M152,58 V74 M248,58 V74', LINE, 2) +
    cage(152, 74, 48, 56, false) + cage(248, 74, 48, 56, false) +
    sun(348, 40, 9) +
    lab(200, 212, 'hai mảnh vỏ treo trong lồng', 'bivalves in hanging cages', BLUE),
    252
  );

  var figGill = card(
    rect(16, 22, 368, 148, '#f0fdfa', CYAN, 2, 12) +
    '<ellipse cx="200" cy="96" rx="84" ry="52" fill="' + SHELL2 + '" stroke="' + LINE + '" stroke-width="2.4"/>' +
    '<ellipse cx="204" cy="96" rx="64" ry="38" fill="#fef3c7" stroke="' + AMBER + '" stroke-width="1.8"/>' +
    path('M162,76 Q200,66 238,76 M158,90 Q200,80 242,90 M162,104 Q200,94 238,104 M168,118 Q200,108 232,118', AMBER, 2.2, ' stroke-linecap="round"') +
    go(34, 88, 112, 88, GREEN, 5) +
    dot(54, 74, 3, ALGA, GREEN) + dot(74, 102, 3, ALGA, GREEN) + dot(92, 76, 3, ALGA, GREEN) +
    dot(178, 86, 2.8, ALGA, GREEN) + dot(204, 96, 2.8, ALGA, GREEN) + dot(188, 108, 2.8, ALGA, GREEN) +
    go(288, 96, 366, 96, SURF, 5) +
    lab(200, 212, 'mang giữ tảo, đẩy nước ra', 'gills trap algae, water exits', CYAN),
    252
  );

  var figRate = card(
    seaBox(16, 22, 168, 148, 60, 140, 'clear') +
    oyster(70, 104, 0.9, true) +
    go(104, 104, 164, 104, SURF, 4.5) +
    path('M200,16 V174', '#cbd5e1', 2) +
    seaBox(216, 22, 168, 148, 60, 140, 'clear') +
    oyster(266, 104, 1.55, true) +
    go(306, 84, 368, 84, SURF, 4.5) +
    go(306, 104, 368, 104, SURF, 4.5) +
    go(306, 124, 368, 124, SURF, 4.5) +
    lab(100, 212, 'trai nhỏ', 'small oyster', INK) +
    lab(300, 212, 'trai lớn', 'adult oyster', BLUE),
    252
  );

  var figClarity = card(
    seaBox(16, 22, 168, 148, 60, 142, 'green') +
    sun(62, 40, 8) +
    path('M62,52 L62,64', AMBER, 2.2) +
    algaeDots(30, 74, 5, 2, 26, 18) +
    seagrass(70, 142, 16, true) + seagrass(128, 142, 14, true) +
    path('M200,16 V174', '#cbd5e1', 2) +
    seaBox(216, 22, 168, 148, 60, 142, 'clear') +
    sun(262, 40, 8) +
    path('M262,52 L286,122 M274,50 L328,122', AMBER, 2, ' stroke-dasharray="5 3"') +
    oyster(254, 134, 0.85, true) +
    seagrass(306, 142, 34, false) + seagrass(348, 142, 30, false) +
    lab(100, 212, 'đục, ít nắng', 'cloudy, dim', INK) +
    lab(300, 212, 'trong, cỏ mọc', 'clear, seagrass', GREEN),
    252
  );

  var figPearl = card(
    rect(16, 22, 368, 148, '#fefce8', AMBER, 2, 12) +
    oyster(96, 96, 2.3, true) +
    dot(104, 98, 4.5, WOOD) +
    go(156, 96, 212, 96, AMBER, 5) +
    dot(294, 96, 42, '#fef9c3', AMBER) +
    dot(294, 96, 31, '#ffffff', AMBER) +
    dot(294, 96, 20, '#fef3c7', AMBER) +
    dot(294, 96, 10, '#fde68a', AMBER) +
    dot(294, 96, 4, WOOD) +
    lab(200, 212, 'mô áo bọc nhiều lớp xà cừ', 'mantle adds thin nacre layers', AMBER),
    252
  );

  /* ---------- learning part 2: nitrogen to body/waste, harvest, food limit, stress, cannot clean sewage ---------- */
  var figNitrogen = card(
    seaBox(16, 22, 368, 148, 56, 136, 'clear') +
    dot(58, 84, 5, ALGA, GREEN) + dot(74, 98, 5, ALGA, GREEN) + dot(56, 108, 5, ALGA, GREEN) +
    dot(58, 84, 2, '#fde047') + dot(74, 98, 2, '#fde047') + dot(56, 108, 2, '#fde047') +
    go(94, 94, 152, 94, GREEN, 5) +
    oyster(212, 94, 2.1, true) +
    dot(204, 90, 3.2, '#fde047', AMBER) + dot(222, 96, 3.2, '#fde047', AMBER) + dot(212, 104, 3.2, '#fde047', AMBER) +
    go(264, 108, 304, 134, DARKSAND, 4.5) +
    dot(316, 144, 4, DARKSAND) + dot(330, 146, 4, DARKSAND) + dot(344, 143, 4, DARKSAND) +
    lab(200, 212, 'đạm vào trai, phân lắng đáy', 'N enters oyster, waste sinks', BLUE),
    252
  );

  var figHarvest = card(
    seaBox(16, 22, 224, 148, 62, 138, 'clear') +
    cage(94, 82, 42, 46, false) +
    dot(154, 132, 3, '#94a3b8') + dot(162, 118, 3, '#94a3b8') + dot(170, 104, 3, '#94a3b8') +
    go(130, 86, 258, 66, GREEN, 5) +
    rect(256, 44, 128, 126, '#f1f5f9', LINE, 2, 10) +
    oyster(300, 104, 1.25, false) + oyster(344, 104, 1.25, false) +
    dot(300, 100, 3.2, '#fde047', AMBER) + dot(344, 100, 3.2, '#fde047', AMBER) +
    lab(200, 212, 'thu hoạch đưa đạm rời vịnh', 'harvest takes N out of bay', GREEN),
    252
  );

  var figLimitFood = card(
    seaBox(16, 22, 368, 148, 56, 134, 'dark') +
    raftBeam(52, 56, 296) +
    cage(92, 66, 34, 46, false) + cage(136, 66, 34, 46, false) + cage(180, 66, 34, 46, false) +
    cage(224, 66, 34, 46, false) + cage(268, 66, 34, 46, false) +
    dot(120, 142, 4, '#1e293b') + dot(148, 144, 4.5, '#1e293b') + dot(178, 142, 4.5, '#1e293b') +
    dot(208, 144, 4.5, '#1e293b') + dot(238, 142, 4, '#1e293b') +
    lab(200, 212, 'tảo có hạn, đáy dễ thiếu O₂', 'limited algae, low seabed O₂', RED),
    252
  );

  var figStress = card(
    seaBox(16, 22, 168, 148, 64, 136, 'clear') +
    thermo(52, 32, 0.22, BLUE) +
    oyster(124, 118, 1.35, false) +
    path('M200,16 V174', '#cbd5e1', 2) +
    seaBox(216, 22, 168, 148, 64, 136, 'mud') +
    rainCloud(270, 36) +
    oyster(328, 118, 1.35, false) +
    lab(100, 212, 'lạnh < 13 °C', 'cold < 13 °C', BLUE) +
    lab(300, 212, 'đục, nhạt', 'muddy, fresh', AMBER),
    252
  );

  var figNotClean = card(
    seaBox(16, 22, 236, 148, 64, 138, 'dark') +
    rect(24, 44, 48, 16, '#64748b', LINE, 1.6, 3) +
    go(76, 52, 112, 82, RED, 4.5) +
    dot(106, 94, 3.5, RED) + dot(134, 110, 3.5, RED) + dot(176, 92, 3.5, RED) +
    oyster(166, 116, 1.45, true) +
    dot(162, 116, 3, RED) + dot(174, 118, 3, RED) +
    rect(268, 44, 114, 108, '#f8fafc', SLATE, 2, 10) +
    '<path d="M325,74 Q306,102 325,120 Q344,102 325,74 Z" fill="#bae6fd" stroke="' + SURF + '" stroke-width="2"/>' +
    crossMark(325, 100, 14) +
    lab(200, 212, 'trai không khử nước thải', 'oysters cannot clean sewage', RED),
    252
  );

  /* ---------- summary map ---------- */
  var figSummary = card(
    seaBox(16, 18, 152, 108, 44, 100, 'green') +
    algaeDots(28, 56, 3, 2, 24, 16) +
    oyster(116, 86, 1.15, true) +
    go(174, 72, 226, 72, SURF, 5) +
    seaBox(232, 18, 152, 108, 44, 100, 'clear') +
    sun(260, 32, 6) +
    seagrass(272, 100, 24, false) +
    cage(340, 48, 34, 42, false) +
    path('M200,140 V266', '#cbd5e1', 2) +
    lab(100, 168, 'ăn lọc tảo', 'filter algae', CYAN) +
    lab(300, 168, 'nước trong', 'clearer water', BLUE) +
    lab(100, 228, 'thu hoạch đạm', 'harvest N out', GREEN) +
    lab(300, 228, 'mật độ vừa', 'moderate cages', AMBER),
    274
  );

  /* ---------- question figures (NO answers shown!) ---------- */
  var figC1 = card(
    seaBox(16, 22, 168, 148, 60, 140, 'green') +
    algaeDots(32, 74, 5, 3, 26, 18) +
    path('M200,16 V174', '#cbd5e1', 2) +
    seaBox(216, 22, 168, 148, 60, 140, 'clear') +
    oyster(256, 130, 0.85, true) + oyster(300, 130, 0.85, true) + oyster(344, 130, 0.85, true) +
    rect(322, 28, 52, 42, '#f8fafc', SLATE, 2, 8, ' stroke-dasharray="5 3"') +
    same(348, 58, '?', RED, 28) +
    lab(100, 208, 'không có trai', 'no oysters', GREEN) +
    lab(300, 208, 'có 20 trai?', '20 oysters?', BLUE),
    248
  );

  var figC2 = card(
    seaBox(18, 22, 204, 148, 54, 132, 'dark') +
    raftBeam(32, 54, 176) +
    cage(58, 62, 28, 44, false) + cage(94, 62, 28, 44, false) +
    cage(130, 62, 28, 44, false) + cage(166, 62, 28, 44, false) +
    dot(76, 142, 4, '#1e293b') + dot(106, 144, 4.5, '#1e293b') + dot(138, 142, 4.5, '#1e293b') + dot(168, 144, 4, '#1e293b') +
    rect(240, 36, 140, 114, '#f8fafc', SLATE, 2, 12, ' stroke-dasharray="6 4"') +
    same(310, 106, '?', RED, 38) +
    lab(200, 208, 'treo dày gấp 3: làm gì?', '3× crowded: what to do?', BLUE),
    248
  );

  /* figP1 (connect): 4 marine food chains with true relative sizes and uniform neutral colours */
  var figP1 = card(
    /* Row A: sun -> oyster -> algae */
    rect(10, 12, 380, 64, '#ffffff', '#cbd5e1', 1.6, 10) +
    same(28, 52, 'A', INK) +
    rect(54, 18, 76, 52, '#f1f5f9', SLATE, 1.5, 8) +
    sun(72, 34, 6) + oyster(104, 48, 0.9, false) +
    lab(260, 39, 'nắng → trai → tảo', 'sun → oyster → algae', INK) +
    /* Row B: algae (tiny) -> oyster (medium) -> crab (larger) */
    rect(10, 82, 380, 64, '#ffffff', '#cbd5e1', 1.6, 10) +
    same(28, 122, 'B', INK) +
    rect(54, 88, 76, 52, '#f1f5f9', SLATE, 1.5, 8) +
    dot(64, 114, 2.5, ALGA, GREEN) + dot(70, 108, 2.5, ALGA, GREEN) +
    oyster(88, 116, 0.72, false) + smallCrab(114, 114) +
    lab(260, 109, 'tảo → trai → cua', 'algae → oyster → crab', INK) +
    /* Row C: fish -> oyster -> algae */
    rect(10, 152, 380, 64, '#ffffff', '#cbd5e1', 1.6, 10) +
    same(28, 192, 'C', INK) +
    rect(54, 158, 76, 52, '#f1f5f9', SLATE, 1.5, 8) +
    smallFish(78, 182, '#38bdf8') + oyster(110, 186, 0.8, false) +
    lab(260, 179, 'cá → trai → tảo', 'fish → oyster → algae', INK) +
    /* Row D: dead fish -> oyster -> salt */
    rect(10, 222, 380, 64, '#ffffff', '#cbd5e1', 1.6, 10) +
    same(28, 262, 'D', INK) +
    rect(54, 228, 76, 52, '#f1f5f9', SLATE, 1.5, 8) +
    smallFish(78, 254, '#94a3b8') + rect(104, 246, 12, 12, '#ffffff', BLUE, 1.4, 2) +
    lab(260, 249, 'xác → trai → muối', 'waste → oyster → salt', INK) +
    lab(200, 314, 'sơ đồ nào đúng vai trò?', 'which chain is right?', RED),
    348
  );

  var figP2 = card(
    seaBox(18, 22, 142, 144, 62, 134, 'clear') +
    oyster(62, 124, 0.88, true) + oyster(116, 124, 0.88, true) +
    go(166, 96, 194, 96, SURF, 4) +
    cupIcon(214, 96) +
    rect(242, 38, 138, 112, '#f8fafc', SLATE, 2, 12, ' stroke-dasharray="6 4"') +
    same(311, 108, '?', RED, 38) +
    lab(200, 204, 'nước trong, uống được?', 'clear: safe to drink?', RED),
    244
  );

  var figP3 = card(
    seaBox(18, 22, 204, 144, 62, 134, 'green') +
    rect(24, 42, 42, 14, '#64748b', LINE, 1.5, 3) +
    dot(74, 58, 3.2, '#fde047', AMBER) + dot(88, 70, 3.2, '#fde047', AMBER) +
    oyster(154, 92, 0.95, false) + crossMark(154, 92, 11) +
    seagrass(84, 134, 24, false) + seagrass(142, 134, 24, false) +
    rect(242, 38, 138, 112, '#f8fafc', SLATE, 2, 12, ' stroke-dasharray="6 4"') +
    same(311, 108, '?', RED, 38) +
    lab(200, 204, 'hết trai, thừa đạm: sao?', 'no oysters, extra N?', BLUE),
    244
  );

  var figP4 = card(
    rect(6, 16, 184, 68, '#e0f2fe', SURF, 2, 10, ' class="p4-tile"') +
    lab(98, 46, 'bể 600 lít', 'tank 600 L', BLUE) +
    rect(198, 16, 196, 68, '#dcfce7', GREEN, 2, 10, ' class="p4-tile"') +
    lab(296, 46, '5 lít/giờ', '5 L per hour', GREEN) +
    rect(6, 100, 184, 68, '#ffedd5', AMBER, 2, 10, ' class="p4-tile"') +
    lab(98, 130, 'lọc 4 giờ', 'in 4 hours', AMBER) +
    rect(198, 100, 196, 68, '#fee2e2', RED, 2, 10, ' class="p4-tile"') +
    lab(296, 130, '3/4 con sống', '3 of 4 live', RED) +
    lab(200, 206, 'thả ít nhất ? con', 'stock at least ?', RED),
    246
  );

  var figP5 = (function () {
    var xs = [44, 122, 200, 278, 356];
    var s = rect(22, 18, 44, 34, '#ffffff', BLUE, 1.6, 8) + same(44, 42, 'N', BLUE, 21) +
      rect(334, 18, 44, 34, '#f1f5f9', LINE, 1.6, 8) + oyster(356, 35, 0.8, false);
    xs.forEach(function (cx, i) {
      s += rect(cx - 27, 74, 54, 62, '#dbeafe', BLUE, 2.5, 10) + same(cx, 114, String(i + 1), BLUE, 26);
      if (i < 4) s += go(cx + 30, 105, xs[i + 1] - 30, 105, LINE, 3.5);
    });
    return card(s, 176);
  })();

  var figP6 = (function () {
    /* Four supposed coves: [id, salt, algaeVi, algaeEn, flowVi, flowEn, winterC] — all rows neutral */
    var rows = [
      ['A', '14‰', 'cao', 'high', 'đều', 'good', '18 °C'],
      ['B', '26‰', 'vừa', 'mid', 'tù', 'still', '19 °C'],
      ['C', '27‰', 'vừa', 'mid', 'đều', 'good', '18 °C'],
      ['D', '25‰', 'vừa', 'mid', 'đều', 'good', '10 °C']
    ];
    var s = lab(36, 28, 'Vụng', 'Cove', INK) +
      lab(104, 28, 'Mặn', 'Salt', BLUE) +
      lab(184, 28, 'Tảo', 'Algae', GREEN) +
      lab(266, 28, 'Dòng', 'Flow', CYAN) +
      lab(348, 28, 'Đông', 'Winter', SLATE) +
      path('M6,62 H394', SLATE, 2);
    rows.forEach(function (r, i) {
      var y0 = 68 + 58 * i;
      s += rect(6, y0, 388, 54, '#ffffff', '#cbd5e1', 1.4, 6) +
        same(36, y0 + 35, r[0], INK) +
        same(104, y0 + 35, r[1], INK) +
        lab(184, y0 + 23, r[2], r[3], INK) +
        lab(266, y0 + 23, r[4], r[5], INK) +
        same(348, y0 + 35, r[6], INK);
    });
    return card(s + lab(200, 326, 'chọn vụng nào treo lồng?', 'which cove fits cages?', BLUE), 366);
  })();

  var figA1 = card(
    seaBox(18, 22, 204, 144, 66, 134, 'green') +
    rainCloud(120, 36) +
    algaeDots(34, 82, 4, 2, 40, 18) +
    oyster(76, 124, 1.0, false) + oyster(156, 124, 1.0, false) +
    rect(242, 38, 138, 112, '#f8fafc', SLATE, 2, 12, ' stroke-dasharray="6 4"') +
    same(311, 108, '?', RED, 38) +
    lab(200, 204, 'còn tảo, sao trai gầy đi?', 'algae left, why thin?', RED),
    244
  );

  var figA2 = card(
    seaBox(18, 22, 204, 144, 56, 134, 'clear') +
    raftBeam(36, 56, 168) +
    path('M82,56 V70 M158,56 V70', LINE, 1.8) +
    cage(82, 70, 40, 50, true) + cage(158, 70, 40, 50, true) +
    rect(242, 38, 138, 112, '#f8fafc', SLATE, 2, 12, ' stroke-dasharray="6 4"') +
    same(311, 108, '?', RED, 38) +
    lab(200, 204, 'hà, rong bám dày: làm gì?', 'fouled cages: what to do?', BLUE),
    244
  );

  var figA3 = card(
    rect(18, 34, 98, 154, '#fef2f2', RED, 2, 12) +
    seaBox(26, 62, 82, 114, 94, 152, 'dark') +
    oyster(67, 136, 0.9, false) +
    crossMark(67, 50, 9) +
    rect(134, 34, 150, 154, '#dcfce7', GREEN, 2, 12) +
    seaBox(144, 44, 130, 134, 76, 148, 'clear') +
    raftBeam(156, 76, 106) +
    cage(184, 86, 30, 40, false) + cage(234, 86, 30, 40, false) +
    go(150, 118, 168, 118, SURF, 3.5) +
    rect(300, 68, 82, 86, '#e0f2fe', SURF, 2, 12) +
    checkMark(341, 111),
    222
  );

  var altGill = q('Mặt cắt trai ngọc đang mở vỏ: dòng nước mang chấm tảo xanh đi vào bộ mang, tảo được giữ lại còn nước trong đi ra bên phải.',
    'Cross-section of an open pearl oyster: algae-filled water enters the gills where green algae are trapped, and clear water exits right.');
  var altClarity = q('Bên trái nước xanh đục nhiều tảo, ánh nắng bị chặn nên cỏ biển ngắn yếu. Bên phải có trai lọc nên nước trong, nắng chiếu sâu và cỏ biển xanh cao.',
    'Left: cloudy green water blocks sunlight so seagrass is stunted. Right: oysters clear water so sun reaches tall green seagrass.');
  var altHarvest = q('Lồng trai ngọc được kéo lên bờ mang theo các chấm đạm vàng rời khỏi vùng vịnh.',
    'A cage of pearl oysters is lifted onto shore carrying yellow nitrogen dots out of the bay.');
  var altStress = q('Bên trái nhiệt kế xanh lạnh dưới 13 độ C và trai đóng vỏ. Bên phải mây mưa đổ xuống nước đục bùn và trai đóng chặt vỏ.',
    'Left: cold blue thermometer below 13 °C with a shut oyster. Right: rain cloud over muddy water with a tightly shut oyster.');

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
    id: 'b8-pearl-oyster',
    version: 1,
    minutes: 30,
    summary: q('Bài mở rộng. Không ai cho ăn, sao trai ngọc vẫn lớn và làm nước trong hơn?',
      'Extension. How do unfed pearl oysters grow and clear the water?'),
    terms: [
      q('động vật hai mảnh vỏ', 'bivalve'),
      q('ăn lọc', 'filter feeding'),
      q('sinh vật phù du', 'plankton'),
      q('mô áo và xà cừ', 'mantle and nacre'),
      q('độ mặn', 'salinity')
    ],
    videos: [
      { kind: 'video', lang: 'vi', source: 'VTV4', verified: '2026-12-27', title: q('Nghề nuôi cấy ngọc trai trên Vịnh Hạ Long', 'Pearl farming in Ha Long Bay (Vietnamese)'), url: 'https://www.youtube.com/watch?v=92fxOPPP9Zo' },
      { kind: 'video', lang: 'en', source: 'Oyster Recovery Partnership', verified: '2026-12-27', title: q('Hàu làm trong nước, quay tua nhanh (tiếng Anh)', 'Oysters Clean the Bay! (Filtration Time-Lapse)'), url: 'https://www.youtube.com/watch?v=EAUq0X0GMFo' }
    ],
    steps: {
      hook: {
        scenario: q('Ở vụng Tùng Sâu trên vịnh Hạ Long, người nuôi treo hàng trăm lồng trai ngọc sâu vài mét dưới mặt biển. Suốt hai, ba năm liền, không ai rải cám xuống cho chúng, vậy mà trai vẫn lớn đều và nước quanh bè thường trong hơn.',
          'In Tung Sau cove on Ha Long Bay, farmers hang hundreds of pearl oyster cages a few metres below the sea surface. For two or three years nobody throws feed to them, yet the oysters keep growing and water around the rafts often looks clearer.'),
        prompt: q('Theo con, không ai cho ăn thì trai ngọc lấy thức ăn từ đâu để lớn?',
          'With nobody feeding them, where do pearl oysters get food to grow?'),
        figure: { svg: figHook, alt: q('Bên trái là bè treo hai lồng trai ngọc trong nước biển xanh màu tảo, không rải cám. Mũi tên chỉ sang khung dấu hỏi.',
          'On the left is a raft hanging two oyster cages in algae-tinted sea water with no feed. An arrow points to a question mark box.') },
        options: [
          { text: q('Chỉ cần uống nước biển mặn là đủ chất để lớn', 'Just drink salty seawater to grow steadily') },
          { text: q('Lọc lấy tảo nhỏ và vụn hữu cơ trong nước biển', 'Filter tiny algae and organic bits from water') },
          { text: q('Chui ra khỏi lồng ban đêm để săn bắt cá nhỏ dưới đáy', 'Slip out of cages at night to hunt small bottom fish') }
        ],
        answer: 1,
        reveal: q('Trai ngọc sống bằng cách **ăn lọc**: nó hút dòng nước qua mang để giữ lại tảo đơn bào và vụn hữu cơ, rồi đẩy nước đã lọc ra ngoài. Vì vậy người nuôi không phải rải cám. Bộ mang lọc nước ra sao, và treo bao nhiêu lồng là vừa?',
          'Pearl oysters are **filter feeders**: they draw seawater over their gills to trap tiny algae and organic specks, then push filtered water out. That is why farmers do not throw feed. How do their gills filter water, and how many cages are too many?')
      },
      explore: {
        intro: q('Các bể thử và tình huống ghi giả sử dưới đây giúp con tự kiểm tra cách trai ngọc lọc nước. Con chọn câu, đoán trước rồi mới thấy kết quả. Mỗi câu chỉ tính lần đoán đầu.',
          'The test tanks and situations marked made up below let you test how pearl oysters filter water. Pick a case, guess first, then see the result. Only your first guess of each case counts.'),
        widget: 'b8-pearl-oyster/lab',
        tasks: [
          { id: 'b8po-t1', auto: true, text: q('Mở Nước trong nhanh hay chậm? Đoán đúng ngay lần đầu ở 4 câu.', 'Open Faster or slower clearing? Get 4 cases right on the first guess.') },
          { id: 'b8po-t2', auto: true, text: q('Mở Dấu này nói gì? Đoán đúng ngay lần đầu ở 4 câu.', 'Open What does this clue say? Get 4 cases right on the first guess.') },
          { id: 'b8po-t3', auto: false, text: q('Tự trả lời rồi đánh dấu: vì sao nhiệt độ và độ mặn thay đổi mạnh lại làm tốc độ lọc nước của trai ngọc chậm hẳn đi?', 'Answer for yourself, then tick: why do big shifts in water temperature or salinity sharply slow down how fast oysters filter water?') }
        ]
      },
      why: {
        blocks: [
          {
            type: 'chain',
            title: q('Trai ngọc ăn thế nào và làm nước trong ra sao?', 'How do pearl oysters feed and clear the water?'),
            items: [
              { svg: figBivalve, alt: q('Bè nổi treo hai lồng lưới sâu dưới mặt biển, bên trong có các con trai hai mảnh vỏ.', 'A floating raft hangs two mesh cages below the sea surface holding bivalve oysters.'),
                text: q('Trai ngọc là động vật hai mảnh vỏ, nằm trong lồng treo sâu vài mét dưới mặt biển.', 'Pearl oysters are bivalves kept in cages hung a few metres beneath the sea surface.') },
              { svg: figGill, alt: altGill,
                text: q('Trai hút nước qua mang; chất nhầy và lông nhỏ giữ tảo đơn bào, vụn hữu cơ đưa vào miệng.', 'They pump water over gills whose mucus and tiny hairs trap single-celled algae and organic bits.') },
              { svg: figRate, alt: q('Bên trái là con trai nhỏ với một mũi tên nước nhỏ. Bên phải là con trai lớn hơn rõ rệt với ba mũi tên nước.', 'Left: a small oyster with one water arrow. Right: a visibly larger adult oyster with three water arrows.'),
                text: q('Con trưởng thành lọc vài lít tới vài chục lít mỗi giờ tuỳ loài, cỡ và nhiệt độ.', 'An adult filters a few to dozens of litres per hour depending on species, size and warmth.') },
              { svg: figClarity, alt: altClarity,
                text: q('Bớt tảo và hạt lơ lửng giúp nước trong hơn, ánh nắng xuống sâu cho cỏ biển và rong đáy mọc.', 'With fewer algae and particles, water clears and sunlight reaches deeper so seagrass and seaweeds grow.') },
              { svg: figPearl, alt: q('Bên trái là trai ngọc có hạt vật lạ bên trong. Mũi tên chỉ sang viên ngọc cắt đôi gồm nhiều lớp xà cừ mỏng đồng tâm.', 'Left: an oyster with a foreign bit inside. An arrow points to a cut pearl with many thin concentric nacre rings.'),
                text: q('Gặp vật lạ, mô áo tiết xà cừ bọc nhiều lớp thành ngọc; trai cấy nhân nuôi 2–3 năm.', 'Around a foreign bit, the mantle adds thin nacre layers to form a pearl; seeded oysters grow 2–3 years.') }
            ]
          },
          { type: 'callout', kind: 'real', text: q('Ở vụng Tùng Sâu, Vung Viêng (vịnh Hạ Long) và Vân Đồn, người nuôi treo lồng trai Mã Thị sâu 3–5 m trong 24–36 tháng.', 'In Tung Sau, Vung Vieng (Ha Long Bay) and Van Don, farmers hang Akoya oyster cages 3–5 m deep for 24–36 months.') },
          { type: 'callout', kind: 'myth', text: q('Hạt cát nào rơi vào trai cũng thành ngọc tròn đẹp? Không. Thường chỉ khoảng 30% trai đã cấy nhân cùng mảnh mô áo mới cho ngọc.', 'Does every sand grain become a round pearl? No. Usually only about 30% of oysters seeded with a nucleus and mantle piece make pearls.') },
          {
            type: 'check',
            question: mc('b8po-c1', 'explain',
              q('Giả sử hai bể nước biển xanh màu tảo như nhau. Bể có 20 con trai sau vài giờ trong thấy đáy, bể kia vẫn xanh. Tảo ở bể có trai đã đi đâu?',
                'Suppose two tanks hold equally green, algae-rich seawater. After a few hours, the tank with 20 oysters clears to the bottom while the other stays green. Where did the algae go?'),
              [
                [q('Bị nước biển mặn hoà tan hết khi trai mở vỏ khuấy nước', 'Dissolved completely into seawater when oyster shells stirred'),
                  q('Khuấy đều một cốc nước xanh màu tảo có làm các tế bào tảo tự tan biến mất không?', 'Does stirring a glass of green algae water make the algae cells dissolve and vanish?')],
                [q('Chết rũ rồi tự chìm hết xuống đáy vì vỏ trai che mất nắng', 'Died and sank because shells blocked light'),
                  q('Vài con trai nằm dưới đáy bể có che kín được ánh nắng chiếu từ mặt bể xuống không?', 'Can oysters lying on the tank floor block sunlight shining in from the top?')],
                [q('Được mang trai lọc giữ lại làm thức ăn nuôi thân và vỏ', 'Trapped by oyster gills as food for body and shell'),
                  q('Trai hút nước qua mang, giữ lại tảo làm thức ăn nên nước bể trong dần.', 'Oysters draw water over their gills and eat the trapped algae, leaving the tank clear.'), true]
              ],
              q('Trai ngọc hút nước qua mang để giữ tảo đơn bào và đưa vào miệng. Tảo không tự tan hay biến mất mà trở thành thức ăn nuôi trai lớn, nhờ đó nước bể trong thấy đáy.',
                'Pearl oysters draw water over their gills to trap single-celled algae for food. The algae do not vanish; they nourish the oysters, leaving the tank clear to the bottom.'),
              { svg: figC1, alt: q('Bên trái là bể nước xanh màu tảo không có trai. Bên phải là bể trong có ba con trai ở đáy kèm khung dấu hỏi.', 'Left: a green algae-filled tank with no oysters. Right: a clear tank with oysters on the bottom and a question mark box.') })
          },
          {
            type: 'chain',
            title: q('Chất đạm đi đâu, và giới hạn của trai ngọc là gì?', 'Where does nitrogen go, and what limits pearl oysters?'),
            items: [
              { svg: figNitrogen, alt: q('Tảo mang chấm đạm vàng đi vào trai ngọc làm giàu cho thân và vỏ, còn các hạt phân tối màu rơi xuống đáy.', 'Algae with yellow nitrogen dots enter an oyster to build body and shell, while dark waste pellets fall to the seabed.'),
                text: q('Chất đạm trong tảo đi vào thân và vỏ trai; phần không tiêu hoá thành phân rơi xuống đáy.', 'Nitrogen from algae enters oyster flesh and shell, while undigested remains fall to the seabed as waste.') },
              { svg: figHarvest, alt: altHarvest,
                text: q('Chất đạm chỉ thật sự rời vịnh khi người nuôi thu hoạch trai lên bờ; một phần ở đáy hoá khí.', 'Nitrogen truly leaves the bay only when oysters are harvested ashore; some waste at the seabed turns into gas.') },
              { svg: figLimitFood, alt: q('Năm lồng trai treo sát nhau dưới bè, bên dưới đáy tối màu tích nhiều hạt phân.', 'Five oyster cages hang closely together under a raft with dark waste piled on the seabed below.'),
                text: q('Mỗi vụng chỉ có một lượng tảo nhất định, và phân dồn nhiều dưới bè làm đáy thiếu oxygen.', 'Each cove holds only a limited supply of algae, and waste piling under rafts depletes oxygen on the seabed.') },
              { svg: figStress, alt: altStress,
                text: q('Nước dưới 13 °C, quá đục bùn hay đổi độ mặn mạnh khiến trai Mã Thị ngừng ăn hoặc chết.', 'Water below 13 °C, heavy silt or sudden salinity drops make Akoya oysters stop feeding or die.') },
              { svg: figNotClean, alt: q('Ống nước thải đổ chất độc chấm đỏ vào bể có trai ngọc, bên phải là giọt nước sạch bị gạch chéo đỏ.', 'A wastewater pipe pours red toxin dots into water with an oyster; on the right is a crossed-out clean water drop.'),
                text: q('Trai chỉ gom tảo và hạt nhỏ, không biến nước thải thành nước sạch, lại dễ tích chất độc.', 'Oysters only gather algae and particles; they do not turn sewage into clean water and can store toxins.') }
            ]
          },
          { type: 'callout', kind: 'real', text: q('Trai Mã Thị hợp nước ấm 20–25 °C và độ mặn 22–30‰; mỗi lồng nuôi thường treo khoảng 50–70 con.', 'Akoya oysters thrive at 20–25 °C and 22–30‰ salinity; each hanging cage commonly holds about 50–70 oysters.') },
          { type: 'callout', kind: 'myth', text: q('Chất đạm tự biến mất khi trai ăn tảo? Không. Đạm nằm lại trong thân, vỏ trai hoặc rơi theo phân xuống đáy.', 'Does nitrogen vanish when oysters eat algae? No. It stays in their bodies and shells or sinks to the seabed in waste.') },
          {
            type: 'check',
            question: mc('b8po-c2', 'real-world',
              q('Giả sử chủ bè treo lồng trai dày gấp ba mức cũ. Sau một năm, trai nhỏ hơn và đáy dưới bè đen, hôi. Chủ bè nên làm gì?',
                'Suppose a farmer hangs three times as many oyster cages as before. A year later, oysters are smaller and the seabed smells foul and dark. What should the farmer do?'),
              [
                [q('Giãn thưa lồng, dời bớt sang vụng có nước chảy', 'Space cages out and move some to flowing coves'),
                  q('Giãn mật độ giúp mỗi con đủ tảo ăn và phân không dồn dày dưới một chỗ đáy.', 'Spacing cages lets each oyster get enough algae and stops waste from piling in one spot.'), true],
                [q('Rải thêm cám xuống bè cho đàn trai mau lớn', 'Throw extra feed down so oysters grow fast'),
                  q('Trai ăn lọc tảo trôi trong nước. Cám rơi thừa xuống đáy đang đen hôi sẽ gây chuyện gì?', 'Oysters filter drifting algae. What would leftover grain sinking onto a foul seabed do?')],
                [q('Treo thêm thật nhiều lồng trai để lọc sạch lớp bùn đáy', 'Hang many more cages to filter the dark seabed clean'),
                  q('Mỗi vụng chỉ có lượng tảo nhất định. Treo thêm trai nữa thì phân rơi xuống đáy tăng hay giảm?', 'Each cove has limited algae. Would hanging even more cages increase or reduce seabed waste?')],
                [q('Che kín hết mặt bè để chắn ánh nắng chiếu xuống', 'Cover the whole raft tightly to block sunlight'),
                  q('Tảo đơn bào trong vịnh cần gì để quang hợp và sinh sôi làm thức ăn cho trai?', 'What do single-celled algae in the bay need to photosynthesise and grow as oyster food?')]
              ],
              q('Treo quá dày khiến trai tranh nhau lượng tảo có hạn trong vụng nên chậm lớn, còn phân tích tụ làm đáy thiếu oxygen và bốc mùi. Giãn lồng và chuyển bớt sang nơi có dòng chảy mới giải quyết từ gốc.',
                'Overcrowding forces oysters to share limited algae, slowing growth while piling waste depletes seabed oxygen. Thinning cages and moving some to flowing water fixes the root cause.'),
              { svg: figC2, alt: q('Bè treo bốn lồng trai sát nhau phía trên đáy đen nhiều hạt phân, bên phải là khung dấu hỏi.', 'A raft with four tightly packed cages over a dark waste-covered bottom, plus a question mark box on the right.') })
          },
          { type: 'callout', kind: 'warning', text: q('Vỏ trai và vỏ hà rất sắc; lên bè phải mặc áo phao, đi cùng người lớn. Không ăn trai ốc sống và không nhặt trai nơi nước thải.', 'Oyster and barnacle shells are razor-sharp; wear a life jacket with an adult on rafts. Never eat raw shellfish or pick oysters near sewage.') }
        ]
      },
      summary: {
        figure: { svg: figSummary, alt: q('Bên trái trai ăn lọc tảo trong nước xanh. Mũi tên chỉ sang bên phải nước trong, cỏ biển mọc và lồng trai thu hoạch.', 'Left: an oyster filters algae from green water. An arrow points right to clear water, seagrass and a harvested cage.') },
        keyPoints: [
          { svg: figGill, alt: altGill, text: q('Trai ăn lọc bằng mang, giữ tảo và vụn hữu cơ.', 'Oysters filter-feed with gills, trapping algae and organic bits.') },
          { svg: figClarity, alt: altClarity, text: q('Nước trong hơn giúp ánh nắng xuống sâu nuôi cỏ biển.', 'Clearer water lets sunlight reach deeper to help seagrass grow.') },
          { svg: figHarvest, alt: altHarvest, text: q('Đạm chỉ rời vịnh khi thu hoạch; phân rơi xuống đáy.', 'Nitrogen leaves the bay upon harvest; waste sinks to bottom.') },
          { svg: figStress, alt: altStress, text: q('Cần độ mặn, nhiệt độ hợp, dòng chảy và tránh treo dày.', 'Oysters need proper salinity, warmth, flow and moderate density.') }
        ],
        links: [
          { lesson: 'b8-ecosystem', note: q('Bài này mở rộng phần Hệ sinh thái: xem lại vai trò các nhóm sinh vật và chiều mũi tên trong chuỗi thức ăn để đặt trai ngọc vào đúng chỗ.', 'Extends Ecosystems: review producer, consumer and decomposer roles and food-chain arrows to place pearl oysters correctly.') },
          { lesson: 'b8-populations-communities', note: q('Treo lồng quá dày làm tăng mật độ quần thể trai vượt nguồn thức ăn, khiến trai chậm lớn và làm biến đổi đáy quần xã.', 'Overcrowded cages raise oyster population density past food limits, slowing growth and altering the bottom community.') }
        ]
      },
      practice: {
        questions: [
          mc('b8po-p1', 'connect',
            q('Nối với bài Hệ sinh thái. Trong bốn sơ đồ chuỗi thức ăn biển ở hình, sơ đồ nào xếp đúng vai trò và vị trí của trai ngọc?',
              'Link to Ecosystems. Among the four marine food-chain diagrams shown, which one places pearl oysters in the right role and position?'),
            [
              [q('Sơ đồ A: sinh vật sản xuất tự tạo thức ăn', 'Diagram A: producer making its own food'),
                q('Trai ngọc có diệp lục để tự dùng ánh nắng tạo chất hữu cơ như tảo hay cỏ biển không?', 'Do pearl oysters have chlorophyll to make food from sunlight like algae or seagrass?')],
              [q('Sơ đồ B: tiêu thụ bậc 1, sau tảo, trước cua', 'Diagram B: level 1 consumer, algae to crab'),
                q('Trai ăn lọc tảo đơn bào nên đứng ngay sau sinh vật sản xuất và làm mồi cho cua hay cá ăn vỏ.', 'Filter-feeding oysters eat producer algae and in turn serve as prey for shell-crushing crabs.'), true],
              [q('Sơ đồ C: tiêu thụ bậc 2, săn bắt cá nhỏ', 'Diagram C: level 2 consumer hunting fish'),
                q('Trai nằm yên trong lồng, có bơi đuổi bắt cá nhỏ được không, và tảo có ăn trai không?', 'Oysters sit still in cages—can they chase small fish, and do algae eat oysters?')],
              [q('Sơ đồ D: sinh vật phân giải biến xác cá thành muối', 'Diagram D: decomposer turning dead fish into salt'),
                q('Nhóm phân giải xác thành chất vô cơ là nấm và vi khuẩn. Trai ăn gì từ dòng nước biển?', 'Fungi and bacteria break down dead matter into minerals. What do oysters filter from seawater?')]
            ],
            q('Tảo đơn bào quang hợp nên là sinh vật sản xuất đứng đầu chuỗi. Trai ngọc ăn lọc tảo nên là sinh vật tiêu thụ bậc 1, đứng sau tảo và trước động vật ăn trai như cua biển.',
              'Single-celled algae photosynthesise as producers at the start. Filter-feeding pearl oysters eat algae, making them primary consumers after algae and before predators like crabs.'),
            { svg: figP1, alt: q('Bốn hàng khung màu trung tính: A nắng tới trai tới tảo, B tảo nhỏ tới trai vừa tới cua lớn hơn, C cá tới trai tới tảo, D xác cá tới trai tới muối.', 'Four neutral rows: A sun to oyster to algae, B tiny algae to medium oyster to larger crab, C fish to oyster to algae, D dead fish to oyster to salt.') }),
          mc('b8po-p2', 'find-error',
            q('Nam thấy bể nước có trai ngọc trở nên trong vắt liền nói: “Trai đã lọc sạch nước rồi, múc thẳng nước đó lên uống luôn được.” Nam nhầm ở đâu?',
              'Seeing oyster tank water turn crystal clear, Nam says: “The oysters filtered it clean, so we can scoop it straight up to drink.” Where is Nam wrong?'),
            [
              [q('Trai không hề lọc được tảo nên bể vẫn đục', 'Oysters never filter algae so it stays cloudy'),
                q('Bể trong đi rõ rệt là nhờ trai đã lọc tảo. Nhưng nước nhìn trong mắt thường đã đủ an toàn chưa?', 'The tank clearly got clearer from algae filtration. Yet is clear-looking seawater automatically safe to drink?')],
              [q('Trai lọc mất muối biển khiến nước bị nhạt hẳn', 'Oysters remove salt so water turns too flat'),
                q('Bộ mang trai giữ hạt lơ lửng hay lọc tách được muối hoà tan trong nước biển?', 'Do oyster gills trap floating bits or separate dissolved salt from seawater?')],
              [q('Phải đợi trai tạo xong hạt ngọc thì nước mới sạch hẳn', 'Water turns safe only after oysters finish growing pearls'),
                q('Việc tiết xà cừ bọc vật lạ có liên quan tới việc bỏ muối hay chất độc trong nước không?', 'Does coating a grain with nacre remove salt or dissolved toxins from the tank water?')],
              [q('Nước vẫn mặn và có thể còn vi khuẩn, chất độc', 'Water stays salty and may still hold germs or toxins'),
                q('Nước trong mắt thường chỉ là ít hạt lơ lửng, không bỏ được muối biển, vi khuẩn hay chất độc tan.', 'Clear-looking water merely has fewer particles; it still holds sea salt, germs or dissolved toxins.'), true]
            ],
            q('Trai chỉ gom tảo và hạt lơ lửng làm nước trông trong hơn, chứ không bỏ được muối mặn, vi khuẩn hay chất độc hoà tan. Vì vậy không được múc nước bể nuôi để uống.',
              'Oysters only remove algae and floating specks, not sea salt, microbes or dissolved toxins. Clear-looking tank seawater is therefore never safe to drink.'),
            { svg: figP2, alt: q('Bể nước trong có trai ngọc, mũi tên chỉ sang một cốc nước và khung dấu hỏi bên phải.', 'A clear tank with pearl oysters, an arrow pointing to a drinking glass and a question mark box on the right.') }),
          mc('b8po-p3', 'what-if',
            q('Giả sử người ta vớt hết trai ngọc khỏi một vụng biển nông, trong khi nước thải giàu đạm vẫn chảy ra đều. Độ trong của nước và cỏ biển đáy sẽ ra sao?',
              'Suppose all pearl oysters are removed from a shallow cove while nitrogen-rich wastewater keeps flowing in. What will happen to water clarity and bottom seagrass?'),
            [
              [q('Tảo mọc dày làm nước đục, cỏ biển thiếu sáng thưa dần', 'Algae thicken, water clouds, seagrass thins from dim light'),
                q('Mất loài ăn lọc trong khi đạm vẫn vào khiến tảo nở dày, chặn ánh nắng xuống cỏ biển.', 'Losing filter feeders while nitrogen keeps flowing lets algae bloom and shade bottom seagrass.'), true],
              [q('Nước trong hơn vì không còn phân trai rơi xuống đáy', 'Water clears up since oyster waste stops sinking down'),
                q('Đạm từ nước thải vẫn chảy vào đều. Không còn trai ăn lọc thì lượng tảo trong nước tăng hay giảm?', 'Wastewater nitrogen still enters steadily. Without oysters filtering, will algae increase or shrink?')],
              [q('Cỏ biển mọc dày hơn nhiều vì được hưởng hết chất đạm', 'Seagrass grows thicker by using all the extra nitrogen'),
                q('Trước khi cỏ biển ở đáy dùng được đạm, tảo nổi tầng trên mọc dày sẽ làm gì với ánh nắng?', 'Before bottom seagrass can use nitrogen, what will blooming surface algae do to sunlight?')],
              [q('Độ trong và cỏ biển giữ nguyên vì nước biển tự pha loãng', 'Clarity and seagrass stay unchanged as seawater dilutes waste'),
                q('Nước thải giàu đạm chảy vào đều đặn mỗi ngày mà mất loài ăn tảo, lượng tảo có giữ nguyên được không?', 'With nitrogen-rich wastewater entering daily and no oysters eating algae, will algae stay unchanged?')]
            ],
            q('Thiếu trai ăn lọc trong lúc nước thải liên tục cấp đạm, tảo đơn bào sinh sôi dày đặc làm nước đục. Ánh nắng bị cản mạnh nên cỏ biển dưới đáy khó quang hợp và thưa dần.',
              'Without filter feeders while wastewater feeds nitrogen in, algae bloom and cloud the water. Blocked sunlight leaves bottom seagrass unable to photosynthesise well, so it thins out.'),
            { svg: figP3, alt: q('Ống nước thải chảy chấm đạm vàng vào vụng xanh có trai bị gạch chéo đỏ và cỏ biển ở đáy, bên phải là khung dấu hỏi.', 'A wastewater pipe adds yellow nitrogen dots to a green cove with a crossed-out oyster and seagrass below, plus a question mark box right.') }),
          {
            id: 'b8po-p4', type: 'numeric', kind: 'compute',
            prompt: q('Giả sử bể có 600 lít nước, mỗi con trai lọc 5 lít mỗi giờ. Muốn lọc hết một bể trong 4 giờ, biết cứ 4 con thả có 3 con sống. Cần thả ít nhất mấy con?',
              'Suppose a tank holds 600 L of water and each oyster filters 5 L per hour. To filter one tank in 4 hours when 3 of every 4 stocked survive, at least how many oysters must be stocked?'),
            figure: { svg: figP4, alt: q('Bốn ô số liệu giả sử: bể 600 lít, 5 lít mỗi giờ, lọc 4 giờ, 3 trên 4 con sống và dòng hỏi thả ít nhất mấy con.', 'Four supposed values: tank 600 L, 5 L per hour, in 4 hours, 3 of 4 live, asking to stock at least how many.') },
            answer: 40, tolerance: 0, unit: q('con', 'oysters'),
            commonErrors: [
              { value: 30, feedback: q('30 mới là số con sống cần có. Cứ 4 con thả vào chỉ có 3 con sống, vậy cần thả bao nhiêu con?', '30 is only the number of surviving oysters needed. Only 3 of every 4 stocked survive, so how many must be stocked?') },
              { value: 160, feedback: q('160 con là nếu chỉ lọc trong 1 giờ. Đề cho trai lọc suốt 4 giờ, mỗi con sống lọc được bao nhiêu lít?', '160 oysters assumes filtering in just 1 hour. Over 4 hours, how many litres does each surviving oyster filter?') },
              { value: 22.5, feedback: q('Con đã nhân 30 với 0,75 nên số thả lại nhỏ hơn số con cần sống. Muốn còn đủ con sống thì phải thả nhiều hơn hay ít hơn?', 'You multiplied 30 by 0.75, giving fewer stocked than survivors needed. Should you stock more or fewer than the needed survivors?') },
              { value: 23, feedback: q('Con đã lấy 30 nhân 0,75 rồi làm tròn thành 23. Thả ít hơn số con cần sống thì sao đủ lượng lọc?', 'You multiplied 30 by 0.75 and rounded to 23. Can stocking fewer than the survivors needed ever leave enough alive?') }
            ],
            wrongFeedback: q('Con đã tính mỗi con sống lọc được mấy lít trong suốt thời gian đó, rồi tính thêm phần hao hụt chưa?', 'Have you found how many litres one surviving oyster filters over that time, then allowed for the ones that do not survive?'),
            hint: q('Tìm số con sống cần có trước; sau đó nhớ cứ 4 con thả vào mới giữ lại được 3 con sống.', 'Find how many surviving oysters are needed first, then remember only 3 of every 4 stocked survive.'),
            explain: q('Mỗi con sống trong 4 giờ lọc 5 · 4 = 20 lít, nên cần 600 : 20 = 30 con sống. Vì 3/4 số thả sống sót (0,75), cần thả ít nhất 30 : 0,75 = 40 con.',
              'Each surviving oyster filters 5 · 4 = 20 L in 4 hours, so 600 / 20 = 30 survivors are needed. Since 3/4 (0.75) survive, stock at least 30 / 0.75 = 40 oysters.')
          },
          {
            id: 'b8po-p5', type: 'order', kind: 'explain',
            prompt: q('Con xếp năm bước sau theo đúng đường đi của chất đạm, từ lúc theo sông ra vịnh cho tới khi rời khỏi biển.',
              'Put these five steps in the right order for nitrogen’s path, from entering the bay by river until it leaves the sea.'),
            figure: { svg: figP5, alt: q('Năm ô đánh số 1, 2, 3, 4, 5 nối bằng mũi tên, trên ô 1 có chữ N và trên ô 5 có hình trai thu hoạch trên bờ.', 'Five boxes numbered 1, 2, 3, 4, 5 joined by arrows, with N above box 1 and a harvested oyster on shore above box 5.') },
            items: [
              { text: q('Chất đạm từ đất liền theo dòng nước sông đổ ra vùng vịnh ven biển', 'Nitrogen from land washes down rivers into the coastal bay') },
              { text: q('Tảo đơn bào trong nước vịnh hút chất đạm để quang hợp và sinh sôi', 'Single-celled algae in bay water take up nitrogen and multiply') },
              { text: q('Trai ngọc hút dòng nước qua mang để lọc giữ các tế bào tảo nhỏ', 'Pearl oysters pump water over their gills to filter out tiny algae') },
              { text: q('Chất đạm từ tảo được tiêu hoá và đi vào tạo nên phần thân, vỏ trai', 'Nitrogen from digested algae becomes part of oyster flesh and shell') },
              { text: q('Người nuôi kéo lồng thu hoạch trai trưởng thành đưa hẳn lên bờ', 'Farmers pull up cages and harvest grown oysters onto the shore') }
            ],
            wrongFeedback: q('Với mỗi bước, con tự hỏi chất đạm đang nằm ở đâu và phải qua việc nào ngay trước đó.', 'For each step, ask where the nitrogen is and which event had to happen right before.'),
            hint: q('Chất đạm đi vào tảo trước hay vào thân trai trước, và nhờ việc nào nó mới rời khỏi vịnh?', 'Does nitrogen enter algae first or oyster bodies first, and what action finally takes it out of the bay?'),
            explain: q('Đạm từ sông nuôi tảo sinh sôi, rồi trai lọc tảo đưa đạm vào thân và vỏ. Chỉ khi người nuôi thu hoạch trai đưa lên bờ thì phần đạm ấy mới thật sự rời khỏi vịnh.',
              'River nitrogen feeds growing algae, which oysters filter into their flesh and shells. Only when farmers harvest oysters ashore does that nitrogen truly leave the bay.')
          },
          mc('b8po-p6', 'real-world',
            q('Bảng ghi số liệu bốn vụng biển (giả sử): độ mặn sau mưa, lượng tảo, dòng chảy và nhiệt độ mùa đông. Nên chọn vụng nào để treo lồng trai Mã Thị?',
              'The table shows four supposed coves: post-rain salinity, algae level, water flow and winter temperature. Which cove is best for hanging Akoya oyster cages?'),
            [
              [q('Vụng A, vì nhiều tảo nhất và mùa đông ấm 18 °C', 'Cove A, most algae and mild 18 °C winter'),
                q('Vụng A đúng là nhiều tảo, nhưng nhìn cột độ mặn sau mưa xem 14‰ có hợp trai Mã Thị không?', 'Cove A has the most algae, yes—yet check its post-rain salinity: does 14‰ suit Akoya oysters?')],
              [q('Vụng B, vì độ mặn 26‰ phù hợp và nước đứng yên', 'Cove B, 26‰ salinity and calm still water'),
                q('Nước tù không chảy thì tảo mới có trôi vào lồng đều và phân dưới bè có thoát đi được không?', 'In still stagnant water, can fresh algae keep reaching cages and seabed waste disperse?')],
              [q('Vụng C, vì đủ mặn 27‰, có dòng chảy và ấm 18 °C', 'Cove C, 27‰ salinity, good flow and 18 °C'),
                q('Vụng C đạt cả độ mặn 22–30‰, dòng nước lưu thông mang tảo và mùa đông trên 13 °C.', 'Cove C hits 22–30‰ salinity, steady algae-carrying flow and winter warmth above 13 °C.'), true],
              [q('Vụng D, vì có dòng chảy đều và mùa đông mát 10 °C', 'Cove D, steady flow and cool 10 °C winters'),
                q('Mùa đông ở vụng D xuống tới 10 °C. Dưới 13 °C thì trai Mã Thị sẽ hoạt động thế nào?', 'Winter in Cove D drops to 10 °C. What happens to Akoya oysters below 13 °C?')]
            ],
            q('Vụng C hội đủ các điều kiện cho trai Mã Thị: mặn 27‰ (trong mức 22–30‰), có dòng chảy mang tảo và mùa đông 18 °C (trên ngưỡng 13 °C). Vụng A quá nhạt sau mưa, vụng B nước tù còn vụng D quá lạnh mùa đông.',
              'Cove C meets every need for Akoya oysters: 27‰ salinity (within 22–30‰), flowing water bringing algae, and an 18 °C winter (above 13 °C). Cove A turns too fresh, Cove B is stagnant, and Cove D gets too cold.'),
            { svg: figP6, alt: q('Bảng bốn vụng biển giả sử: vụng A mặn 14 phần nghìn, tảo cao, dòng đều, đông 18 độ C; vụng B mặn 26 phần nghìn, tảo vừa, dòng tù, đông 19 độ C; vụng C mặn 27 phần nghìn, tảo vừa, dòng đều, đông 18 độ C; vụng D mặn 25 phần nghìn, tảo vừa, dòng đều, đông 10 độ C.', 'Table of four supposed coves: Cove A 14‰, high algae, good flow, 18 °C winter; Cove B 26‰, mid algae, still water, 19 °C; Cove C 27‰, mid algae, good flow, 18 °C; Cove D 25‰, mid algae, good flow, 10 °C.') })
        ]
      },
      apply: {
        intro: q('Ba tình huống ở bè nuôi trai ngọc ven vịnh. Các tình huống và tên người đều là giả sử.',
          'Three situations around coastal pearl farms. All situations and names are made up.'),
        questions: [
          mc('b8po-a1', 'real-world',
            q('Sau đợt mưa lớn kéo dài đổ nước ngọt ra vịnh (giả sử), nhiều con trai ngọc đóng chặt vỏ suốt mấy ngày và gầy đi, dù nước quanh bè vẫn còn tảo. Vì sao?',
              'After days of heavy rain pour freshwater into a cove (suppose), many pearl oysters clamp their shells shut for days and lose weight even though algae remain in the water. Why?'),
            [
              [q('Nước mưa đã cuốn trôi sạch hết tảo nên trai chẳng còn gì ăn', 'Heavy rain washed away every bit of algae leaving nothing'),
                q('Con đọc lại đề bài xem nước quanh bè lúc này còn tảo hay đã hết tảo.', 'Re-read the prompt: are algae still in the water around the raft, or all gone?')],
              [q('Tiếng mưa rơi trên mặt biển làm trai giật mình ngủ quên', 'Rain noise on the sea surface startled oysters into sleep'),
                q('Lồng trai treo sâu vài mét dưới mặt nước. Mưa lớn làm đổi tính chất nào của nước biển?', 'Cages hang metres below the surface. What property of seawater changes after heavy rain?')],
              [q('Trai đóng vỏ nhiều ngày để tập trung tiết xà cừ tạo ngọc', 'Oysters shut shells for days to focus on making a pearl'),
                q('Ngọc được tạo dần suốt hai, ba năm khi trai ăn khoẻ. Có phải đóng vỏ nhịn ăn là ra ngọc không?', 'Pearls form slowly over 2–3 years while oysters feed well. Does starving shut make pearls?')],
              [q('Nước nhạt hẳn khiến trai đóng vỏ tránh sốc, ngừng ăn lọc', 'Low salinity makes oysters shut tight and stop filtering'),
                q('Độ mặn tụt thấp buộc trai khép kín vỏ tự vệ nên không hút nước lọc tảo được.', 'Low salinity forces oysters to clamp shut for protection, stopping filter feeding.'), true]
            ],
            q('Mưa lớn kéo dài làm lớp nước vịnh nhạt hẳn, giảm độ mặn ra ngoài ngưỡng chịu đựng của trai biển. Trai đóng chặt vỏ để tự vệ nên ngừng lọc tảo và gầy đi dù tảo vẫn còn quanh bè.',
              'Prolonged heavy rain freshens cove water below a marine oyster’s salinity range. Clamping shut protects it from freshwater shock, yet stops filter feeding so it loses weight despite nearby algae.'),
            { svg: figA1, alt: q('Mây mưa lớn trút xuống vịnh còn nhiều chấm tảo xanh, hai con trai đóng chặt vỏ ở dưới kèm khung dấu hỏi.', 'A heavy rain cloud pours over a cove still full of green algae dots with two tightly shut oysters below and a question mark box right.') }),
          mc('b8po-a2', 'real-world',
            q('Sau nhiều tháng treo dưới biển (giả sử), lồng và vỏ trai bám dày hà, rong nên nước khó chui qua và trai chậm lớn. Người nuôi nên làm gì?',
              'After months underwater (suppose), barnacles and seaweed coat the cages and shells, blocking water flow and slowing oyster growth. What should farmers do?'),
            [
              [q('Đổ thuốc diệt rong thật mạnh thẳng xuống quanh các bè trai', 'Pour strong seaweed-killing chemicals right around the rafts'),
                q('Thuốc diệt rong hoá học chảy quanh lồng sẽ ảnh hưởng thế nào tới tảo thức ăn và chính đàn trai?', 'How would strong algaecide chemicals poured around cages affect food algae and the oysters themselves?')],
              [q('Kéo lồng lên cạo sạch hà, rong bám trên vỏ rồi treo lại', 'Haul cages up, scrape barnacles and weeds off, rehang'),
                q('Cạo sạch sinh vật bám giúp khe lồng thoáng, dòng nước mang tảo lại chảy đều qua vỏ trai.', 'Scraping biofouling clears the mesh so algae-rich seawater flows freely past the shells again.'), true],
              [q('Hạ lồng chạm bùn đáy để rong thiếu nắng tự chết', 'Drop cages onto seabed mud so dark kills weeds'),
                q('Sát đáy bùn đục và hay thiếu oxygen thì bộ mang ăn lọc của trai ngọc sẽ ra sao?', 'Down in muddy, low-oxygen seabed silt, what would happen to the oysters’ filter gills?')],
              [q('Bọc kín lồng bằng thêm hai lớp lưới thật dày để chặn hà', 'Wrap cages in two extra layers of fine mesh to block pests'),
                q('Bọc thêm hai lớp lưới dày thì dòng nước mang tảo có chảy thông vào cho trai ăn được không?', 'Wrapped in two extra layers of fine mesh, could algae-carrying water still reach the oysters?')]
            ],
            q('Ở vịnh Hạ Long, người nuôi định kì kéo lồng lên cạo hà, rong bám trên lồng và vỏ trai rồi treo lại. Cách này giúp nước lưu thông mang tảo tới mà không đầu độc vùng nuôi.',
              'In Ha Long Bay, farmers regularly haul cages up to scrape barnacles and seaweed off cages and shells before rehanging them. This restores water and algae flow without poisoning the cove.'),
            { svg: figA2, alt: q('Hai lồng trai treo dưới bè bám dày vỏ hà xám và sợi rong xanh, bên phải là khung dấu hỏi.', 'Two hanging oyster cages coated with grey barnacles and green seaweed, with a question mark box on the right.') }),
          {
            id: 'b8po-a3', type: 'open', kind: 'explain',
            prompt: q('Một bạn nói: “Cứ thả thật nhiều trai ngọc xuống cái ao nước thải sau khu chợ là nước tự hết ô nhiễm ngay!” Con trả lời bạn thế nào?',
              'A friend says: “Just dump lots of pearl oysters into the wastewater pond behind the market and the pollution will vanish!” How do you reply?'),
            figure: { svg: figA3, alt: q('Bên trái là ao nước tối có trai bị gạch chéo đỏ. Ở giữa là vịnh biển có dòng chảy qua hai lồng trai treo thưa. Bên phải là dấu tích xanh.', 'Left: a dark waste pond with an oyster crossed out in red. Middle: a coastal bay with water flowing past spaced cages. Right: a green checkmark.') },
            points: [
              q('Trai ngọc là động vật biển cần độ mặn thích hợp, không sống nổi ở ao nước thải ngọt.', 'Pearl oysters need proper seawater salinity and cannot survive a freshwater waste pond.'),
              q('Trai chỉ lọc tảo và hạt lơ lửng, không biến nước thải bẩn thành nước sạch, dễ tích độc.', 'Oysters only filter algae and specks; they cannot clean sewage and can build up toxins.'),
              q('Thả quá dày còn làm đáy thiếu oxygen; muốn hết ô nhiễm phải xử lí nước thải từ nguồn.', 'Crowding depletes seabed oxygen; stopping pollution needs waste treatment at source.')
            ],
            model: q('Cậu ơi, không làm thế được đâu. Trai ngọc là trai biển cần độ mặn, thả vào ao nước thải ngọt thì khó sống nổi. Trai cũng chỉ lọc tảo chứ không biến nước thải thành nước sạch, lại dễ tích chất độc. Thả dày quá còn làm đáy thiếu oxygen nữa, nên phải xử lí nước thải từ nguồn.',
              'That won’t work. Pearl oysters are marine animals and would die in a freshwater waste pond. They only filter algae, cannot turn sewage into clean water, and can store toxins. Overcrowding also drains bottom oxygen, so we must treat wastewater at its source.'),
            explain: q('Câu trả lời cần chỉ rõ ba giới hạn của trai ngọc: cần nước biển có độ mặn phù hợp, không khử được nước thải bẩn hay chất độc, và mật độ quá dày gây thiếu oxygen đáy.',
              'A good reply covers three limits: pearl oysters need marine salinity, cannot purify sewage or toxins, and overcrowding depletes bottom oxygen.')
          }
        ],
        mission: q('Pha một thìa nhỏ bột mì vào cốc nước cho đục, rồi rót một nửa qua khăn giấy lót trên rây vào cốc sạch. So độ trong của hai cốc, chỉ ra thứ nào giống mang trai, thứ nào giống tảo, và nói một điểm khác: trai sống ăn phần giữ lại. Không uống nước thử này, làm xong đổ bỏ và rửa cốc.',
          'Stir a small spoon of flour into a glass of water until cloudy, then pour half through a paper towel inside a strainer into a clean glass. Compare clarity, name what acts like oyster gills and algae, and note one difference: live oysters eat what they trap. Do not drink it; discard and wash the glasses.')
      },
      review: {
        cards: [
          { id: 'b8po-r1', front: q('Trai ngọc ăn theo kiểu nào, và vì sao người nuôi không cần rải cám cho ăn?', 'How do pearl oysters feed, and why do farmers not need to throw them feed?'),
            back: q('Trai ngọc là động vật hai mảnh vỏ ăn lọc: hút nước qua mang có chất nhầy và lông nhỏ giữ tảo đơn bào, vụn hữu cơ đưa vào miệng rồi đẩy nước đã lọc ra.', 'Pearl oysters are filter-feeding bivalves: they draw water over gills with mucus and tiny hairs to trap single-celled algae and organic bits for food, then push filtered water out.') },
          { id: 'b8po-r2', front: q('Trong chuỗi thức ăn biển, trai ngọc giữ vai trò gì và giúp ích gì cho cỏ biển dưới đáy?', 'What role do pearl oysters play in a marine food chain, and how do they help bottom seagrass?'),
            back: q('Tảo là sinh vật sản xuất, trai là sinh vật tiêu thụ bậc 1. Trai lọc bớt tảo và hạt lơ lửng giúp nước trong hơn, ánh nắng xuống sâu cho cỏ biển mọc.', 'Algae are producers and pearl oysters are primary consumers. Filtering algae and particles clears the water so sunlight reaches deeper for seagrass to grow.') },
          { id: 'b8po-r3', front: q('Chất đạm trong tảo đi đâu sau khi trai ăn, và khi nào mới thật sự rời khỏi vịnh?', 'Where does nitrogen from eaten algae go, and when does it truly leave the bay?'),
            back: q('Một phần đạm đi vào thân và vỏ trai, phần không tiêu hoá thành phân rơi xuống đáy. Đạm chỉ thật sự rời vịnh khi người nuôi thu hoạch trai đưa lên bờ.', 'Part enters oyster flesh and shells while undigested waste sinks to the seabed. Nitrogen truly leaves the bay only when farmers harvest the oysters ashore.') },
          { id: 'b8po-r4', front: q('Những giới hạn nào làm trai ngọc chậm lớn hoặc chết, và trai có làm sạch được nước thải không?', 'What limits slow or harm pearl oysters, and can they clean polluted wastewater?'),
            back: q('Treo quá dày gây thiếu tảo và đáy thiếu oxygen; nước dưới 13 °C với trai Mã Thị, quá đục bùn hay quá nhạt làm trai ngừng ăn. Trai không khử nước thải bẩn và có thể tích chất độc.', 'Overcrowding depletes algae and seabed oxygen; water below 13 °C for Akoya oysters, heavy silt or low salinity stops feeding. Oysters cannot purify sewage and may accumulate toxins.') },
          { id: 'b8po-r5', front: q('Ngọc trai hình thành thế nào, và cần nhớ những quy tắc an toàn nào quanh bè nuôi trai?', 'How do pearls form, and what safety rules apply around pearl farms?'),
            back: q('Khi có vật lạ hay nhân cấy cùng mảnh mô áo, mô áo tiết xà cừ bọc nhiều lớp mỏng trong 2–3 năm. Vỏ trai, vỏ hà rất sắc; đi bè cần áo phao và người lớn; không ăn trai sống hay nhặt trai nơi nước thải.', 'Around a foreign bit or seeded nucleus with mantle tissue, the mantle secretes thin nacre layers over 2–3 years. Shells and barnacles are razor-sharp; wear a life jacket with an adult on rafts; never eat raw shellfish or gather oysters near sewage.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
