/* Lesson: b8-azolla — Thả bèo hoa dâu xuống ruộng, sao lúa bớt cần phân đạm? /
 * Why does rice need less fertiliser when azolla floats beside it?:
 * bèo hoa dâu là một loài dương xỉ nhỏ nổi trên nước (không phải hoa, không phải rong rêu); trong hốc lá có
 * vi khuẩn lam sống cộng sinh lấy khí nitrogen từ không khí biến thành chất đạm (cố định đạm), đổi lại bèo
 * cho vi khuẩn chỗ ở kín đáo và chất đường quang hợp; cây lúa không tự lấy được khí nitrogen dù không khí có
 * khoảng 78% nitrogen; khi bèo sống phần lớn đạm vẫn nằm trong thân bèo, phải đợi bèo chết hoặc bị vùi xuống
 * bùn để sinh vật phân giải trả đạm ra đất trong vài tuần; bèo lớn nhanh (gấp đôi sau vài ngày tới mươi ngày),
 * che bớt nắng hạn chế cỏ dại; thích nước mát (18–28 °C), cần nước đứng và lân, dày quá dễ che lấp mạ non thấp;
 * giúp bớt phân đạm chứ không thay được mọi loại phân; chuyện làng La Vân (Thái Bình cũ, nay thuộc Hưng Yên)
 * và ông Nguyễn Công Tiễu (bài mở rộng phần Quần xã và Hệ sinh thái, KHTN 8).
 *
 * Kĩ năng đo:
 * - b8-az-why: b8az-c1 b8az-p1 b8az-p2 b8az-p3 b8az-a1
 * - b8-az-act: b8az-c2 b8az-p4 b8az-p5 b8az-p6 b8az-a2 b8az-a3
 *
 * Nguồn tham khảo (đọc ngày 2026-12-27; các mục ghi [trích] chỉ đọc đoạn trích đã kiểm chứng):
 * - IRRI Rice Knowledge Bank, http://www.knowledgebank.irri.org/training/fact-sheets/nutrient-management/item/azolla [trích]:
 *   bèo cùng vi khuẩn lam cố định đạm, lúa dùng được khi vùi vào đất; thả khoảng 500 kg tươi mỗi ha, 16–20 ngày
 *   phủ khoảng 20 tấn; hợp nhất quanh 25 °C; luôn cần nước đứng; lân quan trọng nhất.
 * - FAO Soils Bulletin 41, https://www.fao.org/4/ar120e/ar120e.pdf [trích]:
 *   gấp đôi sau 3–5 ngày; vùi khoảng hai tuần thì phân huỷ; đạm chỉ dùng được sau khi bèo phân huỷ, sau hai tuần
 *   mới khoảng 40%, tám tuần 75%; 43 °C ngừng lớn.
 * - Wagner 1997, The Botanical Review 63, https://accp.re-search.se/resources/research/Azolla,%20a%20review%20of%20its%20biology%20and%20utilization.pdf [trích]:
 *   vi khuẩn lam ở hốc lá làm toàn bộ việc cố định đạm, bèo mất vi khuẩn không làm được; bèo che chở và cho chất
 *   carbon; lúc sống chỉ khoảng 3–4% đạm thoát ra nước; thảm bèo hạn chế cỏ.
 * - FAO, Floating aquatic macrophytes, https://www.fao.org/4/i1141e/i1141e02.pdf [trích]:
 *   thiếu lân thì lá đỏ, chậm lớn, rễ cong; nhiệt độ hợp quanh 25 °C.
 * - Học viện Nông nghiệp Việt Nam 12/05/2023, https://vnua.edu.vn/tin-tuc-su-kien/nghien-cuu-khoa-hoc/cay-beo-hoa-dau-nguon-phan-bon-tot-cho-san-xuat-nong-nghiep-huu-co-53770 [trích]:
 *   cộng sinh với vi khuẩn lam; gấp đôi diện tích sau 5–10 ngày.
 * - Viện Khoa học Nông nghiệp Việt Nam 06/03/2023, https://vaas.vn/vi/khoa-hoc/phat-hien-gay-chan-dong-o-bac-bang-duong [trích]:
 *   làng La Vân; ông Nguyễn Công Tiễu nghiên cứu bèo từ những năm 1920; năm 1973 hơn nửa triệu ha cấy lúa thả bèo.
 * - Nông nghiệp và Môi trường 08/03/2023, https://nongnghiepmoitruong.vn/den-tho-than-beo-va-chuyen-san-xuat-beo-lam-duoc-lieu-d345392.html [trích]:
 *   giống lúa ngắn ngày, mạ thấp dễ bị bèo che; phân hoá học tiện nên bèo mất dần.
 * - Viện Thổ nhưỡng Nông hoá 04/06/2025, https://sfri.org.vn/chi-tiet-tin/404/dung-quen-lang-beo-hoa-dau [trích]:
 *   đang sưu tầm lại giống bèo; bèo phủ hạn chế cỏ.
 *
 * Quy ước số liệu: thí nghiệm hai chậu ở b8az-c1, ruộng bác Năm ở b8az-c2, bộ số 0,5 tấn → 16 tấn (gấp đôi mỗi 4 ngày)
 * ở b8az-p4, bảng bốn ruộng thử sau 15 ngày ở b8az-p6, ao nhà bên, ruộng mạ thấp và các ruộng thử trong trò chơi đều là
 * giả sử (ghi rõ trên màn hình). */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card, D = KL.widgets['b8-azolla/lab'].model.draw;
  var path = D.path, rect = D.rect, dot = D.dot, waterBox = D.waterBox, azolla = D.azolla,
    duckweed = D.duckweed, ricePlant = D.ricePlant, microbe = D.microbe, sun = D.sun,
    dropIcon = D.dropIcon, bagP = D.bagP, weed = D.weed, checkMark = D.checkMark, crossMark = D.crossMark;
  var INK = '#0f172a', RED = '#dc2626', BLUE = '#1d4ed8', GREEN = '#15803d', LINE = '#334155',
    SURF = '#0284c7', MUD = '#a67c52', DARKMUD = '#7c5332', CYAN = '#0d9488',
    AMBER = '#d97706', SLATE = '#64748b', LUSH = '#22c55e', HEAD = '#78350f';

  function nbVi(s) {
    return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')
      .replace(/(\d) (°C|km²|km|ha|tấn|kg|m|cm|ngày|tuần|tháng|năm|giờ|phút|ô|hạt)(?![a-zà-ỹ²³])/g, '$1\u00a0$2');
  }
  function nbEn(s) {
    return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')
      .replace(/(\d) (°C|km²|km|ha|tonnes?|t|kg|m|cm|days?|weeks?|months?|years?|hours?|minutes?|boxes?|grains?)(?![a-z²³])/g, '$1\u00a0$2');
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
  function panicle(x, baseY) {
    return path('M' + x + ',' + baseY + ' Q' + (x + 2) + ',' + (baseY - 14) + ' ' + (x + 12) + ',' + (baseY - 22), '#ca8a04', 2.4, ' stroke-linecap="round"') +
      dot(x + 4, baseY - 14, 2.5, '#eab308') + dot(x + 8, baseY - 18, 2.5, '#eab308') +
      dot(x + 12, baseY - 22, 2.5, '#eab308') + dot(x + 11, baseY - 14, 2.3, '#eab308');
  }

  /* ---------- hook figure: paddy with rice & floating azolla -> ? ---------- */
  var figHook = card(
    waterBox(16, 22, 168, 144, 102, 134, false) +
    ricePlant(62, 134, 62, false) + ricePlant(138, 134, 62, false) +
    azolla(36, 102, 0.85, false) + azolla(98, 102, 0.9, false) + azolla(162, 102, 0.85, false) +
    go(190, 94, 224, 94, SURF, 5) +
    rect(232, 28, 150, 132, '#f8fafc', SLATE, 2, 12, ' stroke-dasharray="6 4"') +
    same(307, 110, '?', RED, 40) +
    lab(100, 200, 'thả bèo lúa', 'azolla & rice', INK) +
    lab(300, 200, 'sao bớt đạm?', 'why less N?', BLUE),
    236
  );

  /* ---------- learning part 1: fern, leaf pocket bacteria, mutualism, rice cannot fix air N ---------- */
  var figFern = card(
    waterBox(16, 22, 368, 148, 86, 144, false) +
    azolla(132, 86, 2.0, false) + azolla(256, 86, 1.85, false) +
    sun(348, 46, 10) +
    lab(200, 212, 'dương xỉ nhỏ nổi trên nước', 'tiny floating water fern', GREEN),
    252
  );

  var figPocket = card(
    rect(16, 22, 368, 148, '#f0fdfa', CYAN, 2, 12) +
    rect(30, 34, 66, 38, '#ffffff', BLUE, 1.8, 10) +
    same(63, 61, 'N₂', BLUE, 22) +
    go(104, 54, 152, 74, BLUE, 4.5) +
    '<ellipse cx="246" cy="96" rx="108" ry="54" fill="#dcfce7" stroke="' + GREEN + '" stroke-width="2.4"/>' +
    '<ellipse cx="250" cy="98" rx="68" ry="34" fill="#ffffff" stroke="' + CYAN + '" stroke-width="2"/>' +
    microbe(228, 92, 1.55) + microbe(272, 104, 1.55) +
    dot(246, 76, 3.2, '#f59e0b') + dot(268, 82, 3.2, '#f59e0b') +
    lab(200, 212, 'vi khuẩn lam trong hốc lá', 'bacteria in leaf pockets', CYAN),
    252
  );

  var figSymbiosis = card(
    rect(16, 36, 136, 120, '#dcfce7', GREEN, 2, 14) +
    azolla(84, 88, 1.75, false) +
    rect(248, 36, 136, 120, '#f0fdfa', CYAN, 2, 14) +
    microbe(316, 86, 1.8) + microbe(316, 112, 1.6) +
    go(160, 72, 240, 72, GREEN, 5) +
    go(240, 122, 160, 122, BLUE, 5) +
    lab(200, 212, 'cộng sinh, cùng có lợi', 'mutualism: both benefit', BLUE),
    252
  );

  var figAirN = card(
    waterBox(16, 22, 368, 148, 116, 142, false) +
    rect(34, 34, 96, 38, '#ffffff', BLUE, 1.8, 10) +
    same(82, 61, '78%', BLUE, 22) +
    ricePlant(256, 142, 86, false) +
    go(140, 62, 206, 82, SLATE, 4.5) +
    crossMark(174, 72, 10) +
    lab(200, 212, 'lúa không tự lấy khí trời', 'rice cannot use air gas', RED),
    252
  );

  /* ---------- learning part 2: doubling, weed shade, nitrogen locked in live azolla, decay, limits ---------- */
  var figDouble = card(
    waterBox(16, 24, 96, 144, 88, 132, false) +
    azolla(64, 88, 0.85, false) +
    go(118, 96, 146, 96, GREEN, 4.5) +
    waterBox(152, 24, 96, 144, 88, 132, false) +
    azolla(180, 88, 0.8, false) + azolla(220, 88, 0.8, false) +
    go(254, 96, 282, 96, GREEN, 4.5) +
    waterBox(288, 24, 96, 144, 88, 132, false) +
    azolla(306, 88, 0.65, false) + azolla(326, 88, 0.65, false) +
    azolla(346, 88, 0.65, false) + azolla(366, 88, 0.65, false) +
    lab(200, 212, 'lan nhanh, gấp đôi sớm', 'doubles every few days', GREEN),
    252
  );

  var figWeed = card(
    waterBox(16, 22, 368, 148, 80, 140, false) +
    sun(74, 44, 10) +
    path('M92,56 L124,72 M78,60 L90,72 M62,58 L46,72', AMBER, 2.2, ' stroke-linecap="round"') +
    rect(20, 80, 360, 60, '#94a3b8', null, 0, 2, ' fill-opacity="0.35"') +
    azolla(52, 80, 1.05, false) + azolla(102, 80, 1.05, false) + azolla(152, 80, 1.05, false) +
    azolla(202, 80, 1.05, false) + azolla(252, 80, 1.05, false) + azolla(302, 80, 1.05, false) +
    azolla(350, 80, 1.0, false) +
    weed(130, 140, 14) + crossMark(130, 128, 7) +
    weed(268, 140, 14) + crossMark(268, 128, 7) +
    lab(200, 212, 'bèo kín che nắng, bớt cỏ', 'dense mat shades weeds', GREEN),
    252
  );

  var figLocked = card(
    waterBox(16, 22, 368, 148, 92, 136, false) +
    azolla(72, 92, 1.05, false) + azolla(124, 92, 1.05, false) + azolla(176, 92, 1.05, false) +
    azolla(228, 92, 1.05, false) + azolla(280, 92, 1.05, false) +
    dot(72, 90, 3.2, '#fde047', AMBER) + dot(124, 90, 3.2, '#fde047', AMBER) +
    dot(176, 90, 3.2, '#fde047', AMBER) + dot(228, 90, 3.2, '#fde047', AMBER) +
    dot(280, 90, 3.2, '#fde047', AMBER) +
    ricePlant(334, 136, 78, true) +
    lab(200, 212, 'bèo sống giữ phần lớn đạm', 'live azolla holds nitrogen', AMBER),
    252
  );

  var figDecay = card(
    waterBox(16, 22, 368, 148, 88, 122, false) +
    rect(18, 122, 364, 46, DARKMUD, null, 0, 6) +
    '<ellipse cx="96" cy="144" rx="30" ry="10" fill="#78350f" stroke="' + LINE + '" stroke-width="1.4"/>' +
    '<ellipse cx="172" cy="146" rx="28" ry="10" fill="#78350f" stroke="' + LINE + '" stroke-width="1.4"/>' +
    dot(106, 136, 3.4, '#fde047') + dot(142, 142, 3.4, '#fde047') +
    dot(184, 136, 3.4, '#fde047') + dot(224, 144, 3.4, '#fde047') +
    dot(262, 138, 3.4, '#fde047') +
    go(198, 144, 248, 144, '#fde047', 4) +
    ricePlant(298, 122, 82, false) +
    lab(200, 212, 'phân giải trả đạm ra bùn', 'decay frees mud nitrogen', GREEN),
    252
  );

  var figLimits = card(
    rect(16, 22, 168, 148, '#f1f5f9', SLATE, 2, 10) +
    waterBox(26, 32, 148, 128, 92, 130, false) +
    sun(146, 54, 11) +
    azolla(72, 92, 0.85, true) + azolla(124, 92, 0.85, true) +
    path('M200,16 V174', '#cbd5e1', 2) +
    rect(216, 22, 168, 148, '#f1f5f9', SLATE, 2, 10) +
    waterBox(226, 32, 148, 128, 92, 130, false) +
    ricePlant(298, 130, 34, true) +
    azolla(264, 92, 1.0, false) + azolla(300, 90, 1.05, false) + azolla(336, 92, 1.0, false) +
    azolla(282, 84, 0.95, false) + azolla(318, 84, 0.95, false) +
    lab(100, 212, 'nóng, ít lân', 'hot or low P', INK) +
    lab(300, 212, 'dày lấp mạ', 'buries rice', INK),
    252
  );

  /* ---------- summary map ---------- */
  var figSummary = card(
    rect(16, 18, 152, 108, '#f0fdfa', CYAN, 2, 10) +
    rect(26, 26, 52, 32, '#ffffff', BLUE, 1.5, 8) +
    same(52, 49, 'N₂', BLUE, 21) +
    go(82, 44, 108, 60, BLUE, 3.8) +
    azolla(122, 82, 1.15, false) + microbe(122, 78, 0.9) +
    go(174, 72, 226, 72, GREEN, 5) +
    waterBox(232, 18, 152, 108, 72, 96, false) +
    dot(266, 108, 3.2, '#fde047') + dot(296, 112, 3.2, '#fde047') + dot(334, 108, 3.2, '#fde047') +
    ricePlant(316, 96, 58, false) +
    path('M200,140 V266', '#cbd5e1', 2) +
    lab(100, 168, 'cố định đạm', 'fixes nitrogen', CYAN) +
    lab(300, 168, 'cộng sinh', 'mutualism', BLUE) +
    lab(100, 228, 'vùi bùn mục', 'bury to decay', AMBER) +
    lab(300, 228, 'bớt phân đạm', 'less fertiliser', GREEN),
    274
  );

  /* ---------- question figures (NO answers shown!) ---------- */
  var figC1 = card(
    rect(16, 22, 168, 148, '#f8fafc', SLATE, 2, 10) +
    waterBox(28, 34, 144, 124, 88, 134, false) +
    duckweed(76, 88, 1.1, true) + duckweed(116, 88, 1.1, true) +
    path('M200,16 V174', '#cbd5e1', 2) +
    rect(216, 22, 168, 148, '#f8fafc', SLATE, 2, 10) +
    waterBox(228, 34, 144, 124, 88, 134, false) +
    azolla(258, 88, 0.9, false) + azolla(300, 88, 0.95, false) + azolla(342, 88, 0.9, false) +
    rect(322, 28, 52, 42, '#f8fafc', SLATE, 2, 8, ' stroke-dasharray="5 3"') +
    same(348, 58, '?', RED, 28) +
    lab(100, 208, 'bèo tấm vàng', 'yellow duckweed', AMBER) +
    lab(300, 208, 'hoa dâu xanh?', 'azolla green?', BLUE),
    248
  );

  var figC2 = card(
    waterBox(18, 22, 204, 148, 96, 134, false) +
    ricePlant(78, 134, 68, true) + ricePlant(164, 134, 68, true) +
    azolla(46, 96, 0.95, false) + azolla(102, 96, 0.95, false) +
    azolla(144, 96, 0.95, false) + azolla(196, 96, 0.9, false) +
    rect(240, 36, 140, 114, '#f8fafc', SLATE, 2, 12, ' stroke-dasharray="6 4"') +
    same(310, 106, '?', RED, 38) +
    lab(200, 208, 'bèo xanh, lúa vẫn vàng?', 'green mat, yellow rice?', BLUE),
    248
  );

  /* figP1 (connect): 4 species pairs with true relative sizes and uniform neutral colours */
  var figP1 = card(
    /* Row A: large host tree + thin dodder vine */
    rect(10, 12, 380, 64, '#ffffff', '#cbd5e1', 1.6, 10) +
    same(28, 52, 'A', INK) +
    rect(54, 18, 76, 52, '#f1f5f9', SLATE, 1.5, 8) +
    rect(86, 42, 12, 24, HEAD, LINE, 1.2, 1) +
    dot(92, 34, 13, GREEN, LINE) +
    path('M82,42 Q94,30 102,40 Q88,48 98,58', '#f59e0b', 2.4, ' stroke-linecap="round"') +
    lab(260, 39, 'tơ hồng – cây chủ', 'dodder & host tree', INK) +
    /* Row B: bean plant + tiny root nodules */
    rect(10, 82, 380, 64, '#ffffff', '#cbd5e1', 1.6, 10) +
    same(28, 122, 'B', INK) +
    rect(54, 88, 76, 52, '#f1f5f9', SLATE, 1.5, 8) +
    path('M92,118 V96 M92,108 L80,100 M92,106 L104,98', GREEN, 2.5, ' stroke-linecap="round"') +
    path('M92,118 L82,134 M92,118 V135 M92,118 L102,134', HEAD, 1.8, ' stroke-linecap="round"') +
    dot(85, 128, 2.4, '#f59e0b', LINE) + dot(92, 131, 2.4, '#f59e0b', LINE) + dot(99, 127, 2.4, '#f59e0b', LINE) +
    lab(260, 109, 'cây đậu – nốt sần', 'bean & root nodes', INK) +
    /* Row C: rice + weeds */
    rect(10, 152, 380, 64, '#ffffff', '#cbd5e1', 1.6, 10) +
    same(28, 192, 'C', INK) +
    rect(54, 158, 76, 52, '#f1f5f9', SLATE, 1.5, 8) +
    path('M76,204 Q72,184 68,170 M76,204 V168 M76,204 Q82,184 86,172', GREEN, 2.2, ' stroke-linecap="round"') +
    weed(108, 204, 24) +
    lab(260, 179, 'lúa – cỏ dại', 'rice & paddy weeds', INK) +
    /* Row D: larger frog + tiny grasshopper */
    rect(10, 222, 380, 64, '#ffffff', '#cbd5e1', 1.6, 10) +
    same(28, 262, 'D', INK) +
    rect(54, 228, 76, 52, '#f1f5f9', SLATE, 1.5, 8) +
    '<ellipse cx="78" cy="260" rx="14" ry="10" fill="#16a34a" stroke="' + LINE + '" stroke-width="1.3"/>' +
    dot(85, 251, 3.6, '#16a34a', LINE) + dot(86, 250, 1.5, INK) +
    '<ellipse cx="114" cy="262" rx="5.5" ry="2.8" fill="#84cc16" stroke="' + LINE + '" stroke-width="1.1"/>' +
    path('M112,262 L117,256 L120,265', LINE, 1.2) +
    lab(260, 249, 'ếch – châu chấu', 'frog & grasshopper', INK) +
    lab(200, 314, 'cặp nào giống bèo – khuẩn?', 'which pair fits best?', RED),
    348
  );

  var figP2 = card(
    waterBox(18, 22, 204, 144, 112, 138, false) +
    rect(28, 30, 86, 36, '#ffffff', BLUE, 1.8, 10) +
    same(71, 56, '78%', BLUE, 22) +
    ricePlant(168, 138, 74, false) +
    go(118, 54, 152, 76, SLATE, 4) +
    rect(242, 38, 138, 112, '#f8fafc', SLATE, 2, 12, ' stroke-dasharray="6 4"') +
    same(311, 108, '?', RED, 38) +
    lab(200, 204, 'lúa tự lấy khí trời được?', 'can rice use air gas?', RED),
    244
  );

  var figP3 = card(
    rect(18, 22, 204, 144, '#f8fafc', LINE, 2, 10) +
    '<ellipse cx="120" cy="94" rx="76" ry="44" fill="#dcfce7" stroke="' + GREEN + '" stroke-width="2"/>' +
    '<ellipse cx="120" cy="94" rx="46" ry="26" fill="#ffffff" stroke="' + CYAN + '" stroke-width="1.8"/>' +
    microbe(120, 94, 1.35) + crossMark(120, 94, 14) +
    rect(242, 38, 138, 112, '#f8fafc', SLATE, 2, 12, ' stroke-dasharray="6 4"') +
    same(311, 108, '?', RED, 38) +
    lab(200, 204, 'mất vi khuẩn lam thì sao?', 'no cyanobacteria: what?', BLUE),
    244
  );

  var figP4 = card(
    rect(6, 16, 184, 68, '#dcfce7', GREEN, 2, 10, ' class="p4-tile"') +
    lab(98, 46, 'đầu 0,5 tấn', 'start 0.5 t', GREEN) +
    rect(198, 16, 196, 68, '#e0f2fe', SURF, 2, 10, ' class="p4-tile"') +
    lab(296, 46, '4 ngày ×2', '×2 every 4 d', BLUE) +
    rect(6, 100, 184, 68, '#ffedd5', AMBER, 2, 10, ' class="p4-tile"') +
    lab(98, 130, 'phủ 16 tấn', 'full at 16 t', AMBER) +
    rect(198, 100, 196, 68, '#fee2e2', RED, 2, 10, ' class="p4-tile"') +
    lab(296, 130, 'trên 1 ha', 'on 1 ha paddy', RED) +
    lab(200, 206, 'phủ kín sau ? ngày', 'full after ? days', RED),
    246
  );

  var figP5 = (function () {
    var xs = [44, 122, 200, 278, 356];
    var s = rect(18, 18, 52, 34, '#ffffff', BLUE, 1.6, 8) + same(44, 42, 'N₂', BLUE, 21) + panicle(350, 50);
    xs.forEach(function (cx, i) {
      s += rect(cx - 27, 74, 54, 62, '#dbeafe', BLUE, 2.5, 10) + same(cx, 114, String(i + 1), BLUE, 26);
      if (i < 4) s += go(cx + 30, 105, xs[i + 1] - 30, 105, LINE, 3.5);
    });
    return card(s, 176);
  })();

  var figP6 = (function () {
    /* Four trial fields after 15 days: [id, tempC, hasP, hasWater, coverPct] */
    var rows = [
      ['1', '24', true, true, '95%'],
      ['2', '24', false, true, '30%'],
      ['3', '36', false, true, '10%'],
      ['4', '24', true, false, '15%']
    ];
    var s = lab(34, 30, 'Ô', '#', INK) +
      same(102, 38, '°C', RED) +
      lab(174, 30, 'Lân', 'P', AMBER) +
      lab(258, 30, 'Nước', 'Water', BLUE) +
      lab(350, 30, 'Phủ', 'Cover', GREEN) +
      path('M10,64 H390', SLATE, 2);
    rows.forEach(function (r, i) {
      var y0 = 70 + 42 * i, yc = y0 + 21;
      if (i % 2 === 0) s += rect(10, y0, 380, 42, '#f1f5f9', null, 0, 6);
      s += same(34, yc + 8, r[0], INK) +
        same(102, yc + 8, r[1], INK) +
        (r[2] ? checkMark(174, yc) : crossMark(174, yc, 7)) +
        (r[3] ? dropIcon(258, yc) : crossMark(258, yc, 7)) +
        same(350, yc + 8, r[4], INK);
    });
    return card(s + lab(200, 264, 'sao ruộng 3 phủ ít nhất?', 'why is field 3 lowest?', BLUE), 296);
  })();

  var figA1 = card(
    waterBox(18, 22, 204, 144, 88, 134, false) +
    sun(176, 48, 13) +
    path('M124,62 Q132,52 140,62 M148,68 Q156,58 164,68', RED, 2.2, ' stroke-linecap="round"') +
    azolla(66, 88, 0.85, true) + azolla(144, 88, 0.8, true) +
    rect(242, 38, 138, 112, '#f8fafc', SLATE, 2, 12, ' stroke-dasharray="6 4"') +
    same(311, 108, '?', RED, 38) +
    lab(200, 204, 'nước đầy sao bèo đỏ, thưa?', 'full pond, why red/thin?', RED),
    244
  );

  var figA2 = card(
    waterBox(18, 22, 204, 144, 96, 134, false) +
    ricePlant(76, 134, 34, true) + ricePlant(156, 134, 34, true) +
    azolla(52, 96, 0.95, false) + azolla(92, 96, 1.0, false) + azolla(134, 96, 1.0, false) +
    azolla(176, 96, 0.95, false) + azolla(74, 88, 0.95, false) + azolla(154, 88, 0.95, false) +
    rect(242, 38, 138, 112, '#f8fafc', SLATE, 2, 12, ' stroke-dasharray="6 4"') +
    same(311, 108, '?', RED, 38) +
    lab(200, 204, 'bèo sắp lấp mạ: làm gì?', 'mat buries rice: act?', BLUE),
    244
  );

  var figA3 = card(
    rect(18, 34, 98, 154, '#fef2f2', RED, 2, 12) +
    azolla(67, 136, 1.25, false) +
    go(67, 118, 67, 74, RED, 4.5) +
    crossMark(67, 64, 10) +
    rect(134, 34, 150, 154, '#dcfce7', GREEN, 2, 12) +
    waterBox(144, 44, 130, 134, 96, 138, false) +
    azolla(178, 96, 0.85, false) +
    dot(186, 152, 3, '#fde047') + dot(214, 156, 3, '#fde047') + dot(244, 152, 3, '#fde047') +
    ricePlant(232, 138, 64, false) +
    rect(300, 68, 82, 86, '#e0f2fe', SURF, 2, 12) +
    checkMark(341, 111),
    222
  );

  var altFern = q('Cây bèo hoa dâu là loài dương xỉ nhỏ có nhiều lá xếp vảy và rễ mảnh rủ dưới mặt nước.',
    'Azolla is a tiny floating fern with overlapping scale leaves and fine roots hanging in water.');
  var altPocket = q('Hốc nhỏ bên trong lá bèo chứa các chuỗi vi khuẩn lam, nhận khí N2 từ không khí đi vào.',
    'A tiny pocket inside an azolla leaf holds chains of cyanobacteria taking in N2 gas from air.');
  var altSymbiosis = q('Hai khung nối bằng hai mũi tên ngược chiều: bên trái là bèo hoa dâu, bên phải là vi khuẩn lam, biểu thị quan hệ cộng sinh.',
    'Two frames linked by opposing arrows: azolla on the left and cyanobacteria on the right, showing mutualism.');
  var altDecay = q('Xác bèo mục trong lớp bùn sẫm màu tạo các chấm đạm vàng lan sang rễ khóm lúa xanh tốt.',
    'Decaying azolla in dark mud releases yellow nitrogen dots moving toward the roots of a green rice clump.');
  var altLimits = q('Hai khung nền trung tính: bên trái bèo ngả đỏ thưa dưới nắng nóng hoặc thiếu lân; bên phải bèo dày chồng lớp sắp che mạ non thấp.',
    'Two neutral frames: on the left azolla reddens and thins in heat or low phosphorus; on the right thick azolla crowds low rice seedlings.');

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
    id: 'b8-azolla',
    version: 1,
    minutes: 30,
    summary: q('Bài mở rộng. Thả bèo hoa dâu xuống ruộng, sao lúa bớt cần phân đạm?',
      'Extension. Why does rice need less fertiliser when azolla floats beside it?'),
    terms: [
      q('bèo hoa dâu', 'azolla (mosquito fern)'),
      q('vi khuẩn lam', 'cyanobacteria'),
      q('cố định đạm', 'nitrogen fixation'),
      q('cộng sinh', 'mutualism'),
      q('sinh vật phân giải', 'decomposer')
    ],
    videos: [
      { kind: 'video', lang: 'vi', source: 'Bens Mind', verified: '2026-12-27', title: q('Vì sao thả bèo hoa dâu xuống ruộng lúa?', 'Why put azolla in rice fields? (Vietnamese)'), url: 'https://www.youtube.com/watch?v=-Q-CBEAvw_I' },
      { kind: 'video', lang: 'en', source: 'seedsavers', verified: '2026-12-27', title: q('Bèo hoa dâu, phân đạm miễn phí cho ruộng lúa (tiếng Anh)', 'Free Nitrogenous Fertiliser from Azolla on Rice Paddies'), url: 'https://www.youtube.com/watch?v=1D6HlPR_cE4' }
    ],
    steps: {
      hook: {
        scenario: q('Ở nhiều làng quê Bắc Bộ xưa, nông dân thả những cánh bèo hoa dâu nhỏ xíu xuống mặt nước ruộng lúa. Bèo mọc xanh rì khắp ruộng, mà bà con lại bón ít phân đạm hơn cho lúa.',
          'In many villages of northern Vietnam, farmers used to float tiny azolla ferns across flooded rice paddies. The azolla grew lush and green, and farmers needed less nitrogen fertiliser for their rice.'),
        prompt: q('Theo con, vì sao thả bèo hoa dâu xuống ruộng lại giúp lúa bớt cần phân đạm?',
          'Why does floating azolla on a paddy help rice need less nitrogen fertiliser?'),
        figure: { svg: figHook, alt: q('Bên trái là ruộng lúa có bèo hoa dâu nổi xanh trên mặt nước. Mũi tên chỉ sang khung dấu hỏi.',
          'On the left is a rice paddy with green azolla floating on the water. An arrow points to a question mark box.') },
        options: [
          { text: q('Bèo phủ kín mặt ruộng nên cây lúa không cần chất đạm nữa', 'A thick mat of azolla means rice no longer needs nitrogen') },
          { text: q('Vi khuẩn sống trong lá bèo biến khí trời thành chất đạm', 'Bacteria living inside its leaves turn air into nitrogen') },
          { text: q('Rễ bèo kéo thẳng phân đạm từ tầng đất rất sâu lên cho cây lúa', 'Its roots pump ready-made nitrogen from deep soil up to rice') }
        ],
        answer: 1,
        reveal: q('Trong hốc lá bèo hoa dâu có vi khuẩn lam lấy khí nitrogen từ không khí biến thành chất đạm. Bèo lớn nhanh, giữ chất đạm trong thân rồi cuối cùng trả lại cho đất ruộng. Hai bên giúp nhau thế nào và khi nào lúa mới nhận được đạm ấy?',
          'Inside azolla’s leaf pockets live cyanobacteria that turn nitrogen gas from air into nitrogen nutrients. Azolla grows fast, stores nitrogen in its body, and later returns it to paddy soil. How do the two partners help each other, and when does rice get that nitrogen?')
      },
      explore: {
        intro: q('Các ruộng thử và ao thử ghi giả sử dưới đây đều được dựng để con tự kiểm tra. Con chọn câu, đoán trước rồi mới thấy kết quả. Mỗi câu chỉ tính lần đoán đầu.',
          'The trial paddies and ponds marked made up below let you test ideas yourself. Pick a case, guess first, then see the result. Only your first guess of each case counts.'),
        widget: 'b8-azolla/lab',
        tasks: [
          { id: 'b8az-t1', auto: true, text: q('Mở Bèo lan nhanh hay chậm? Đoán đúng ngay lần đầu ở 4 câu.', 'Open Faster or slower? Get 4 cases right on the first guess.') },
          { id: 'b8az-t2', auto: true, text: q('Mở Dấu này nói gì? Đoán đúng ngay lần đầu ở 4 câu.', 'Open What does this clue say? Get 4 cases right on the first guess.') },
          { id: 'b8az-t3', auto: false, text: q('Tự trả lời rồi đánh dấu: vì sao một thảm bèo hoa dâu lớn nhanh cần đồng thời đủ nước đứng, trời mát và đủ lân?', 'Answer for yourself, then tick: why does fast-spreading azolla need standing water, cool weather and phosphorus all at once?') }
        ]
      },
      why: {
        blocks: [
          {
            type: 'chain',
            title: q('Vì sao bèo hoa dâu tạo được chất đạm?', 'How does azolla build nitrogen nutrients?'),
            items: [
              { svg: figFern, alt: altFern,
                text: q('Bèo hoa dâu là một loài dương xỉ nhỏ nổi trên nước, không phải hoa cũng không phải rong rêu.', 'Azolla is a tiny floating fern on water, neither a flowering plant nor algae or moss.') },
              { svg: figPocket, alt: altPocket,
                text: q('Trong hốc lá bèo có vi khuẩn lam sống cùng, biến khí nitrogen không khí thành chất đạm.', 'Inside azolla’s leaf pockets live cyanobacteria that turn nitrogen gas from air into nitrogen nutrients.') },
              { svg: figSymbiosis, alt: altSymbiosis,
                text: q('Bèo cho vi khuẩn chỗ ở kín và chất đường quang hợp; hai bên cùng lợi gọi là cộng sinh.', 'Azolla gives the bacteria shelter and sugar from photosynthesis; both benefit in mutualism.') },
              { svg: figAirN, alt: q('Không khí phía trên ghi 78% khí nitrogen có mũi tên gạch chéo tới cây lúa.', 'Air above labelled 78% nitrogen has a crossed-out arrow pointing to a rice plant.'),
                text: q('Không khí có khoảng 78% khí nitrogen, nhưng cây lúa và nhiều cây khác không tự lấy khí này được.', 'Air holds about 78% nitrogen gas, yet rice and most plants cannot use this gas directly.') }
            ]
          },
          { type: 'callout', kind: 'real', text: q('Làng La Vân (Thái Bình cũ, nay thuộc Hưng Yên) xưa giữ giống bèo; ông Nguyễn Công Tiễu nghiên cứu bèo từ thập niên 1920.', 'La Van village (formerly Thai Binh, now Hung Yen) kept azolla stock; Nguyen Cong Tieu studied it from the 1920s.') },
          { type: 'callout', kind: 'myth', text: q('Vi khuẩn lam sống trong lá nên hút hại bèo? Không. Bèo che chở, nuôi đường còn vi khuẩn cung cấp chất đạm.', 'Do leaf bacteria harm azolla? No. Azolla offers shelter and sugar while the bacteria supply nitrogen.') },
          {
            type: 'check',
            question: mc('b8az-c1', 'explain',
              q('Giả sử thả bèo tấm và bèo hoa dâu vào hai chậu nước gần như không có đạm. Bèo tấm vàng, ngừng lớn; bèo hoa dâu vẫn xanh, lan nhanh. Vì sao?',
                'Suppose duckweed and azolla grow in two tubs of water with almost no nitrogen. Duckweed turns yellow and stalls, while azolla stays green and spreads. Why?'),
              [
                [q('Bèo hoa dâu không cần chút chất đạm nào để tạo lá mới', 'Azolla needs zero nitrogen at all to make new leaves'),
                  q('Mọi cây xanh đều cần chất đạm để lớn. Vậy bèo hoa dâu lấy đạm từ nguồn nào thay cho nước?', 'Every green plant needs nitrogen to grow. Where else can azolla get nitrogen besides water?')],
                [q('Lá bèo hoa dâu tự hút khí nitrogen mà không cần sinh vật khác', 'Azolla leaves absorb nitrogen gas alone with no other organism'),
                  q('Bản thân cây dương xỉ có tự biến khí nitrogen thành chất đạm được không, hay nhờ ai trong hốc lá?', 'Can a fern turn nitrogen gas into nutrients on its own, or who inside its leaf pockets does that?')],
                [q('Vi khuẩn lam trong hốc lá lấy khí nitrogen tạo đạm cho bèo', 'Cyanobacteria in its leaf pockets fix air nitrogen for it'),
                  q('Nhờ vi khuẩn lam cố định khí nitrogen từ không khí, bèo hoa dâu vẫn đủ đạm dù nước rất nghèo đạm.', 'Because leaf cyanobacteria fix nitrogen gas from air, azolla still gets nitrogen in poor water.'), true]
              ],
              q('Bèo tấm không có vi khuẩn cố định đạm nên thiếu đạm trong nước là ngừng lớn. Bèo hoa dâu có vi khuẩn lam trong hốc lá biến khí nitrogen từ không khí thành chất đạm nên vẫn xanh tốt.',
                'Duckweed lacks nitrogen-fixing bacteria, so it stalls without nitrogen in water. Azolla’s leaf cyanobacteria turn air nitrogen into nutrients, keeping it green.'),
              { svg: figC1, alt: q('Bên trái là chậu nước nghèo đạm có bèo tấm vàng ít ỏi. Bên phải là chậu bèo hoa dâu xanh tốt kèm dấu hỏi.', 'On the left, a nitrogen-poor tub with sparse yellow duckweed. On the right, lush green azolla with a question mark.') })
          },
          {
            type: 'chain',
            title: q('Khi nào lúa nhận được đạm từ bèo, và bèo cần gì?', 'When does rice get azolla’s nitrogen, and what limits azolla?'),
            items: [
              { svg: figDouble, alt: q('Ba ô ruộng nối mũi tên cho thấy bèo hoa dâu gấp đôi số cụm nhanh chóng từ một lên hai rồi bốn.', 'Three paddy boxes linked by arrows show azolla clumps doubling quickly from one to two to four.'),
                text: q('Đủ nước, mát 18–28 °C và đủ lân, bèo gấp đôi sau vài ngày tới mươi ngày.', 'With standing water, 18–28 °C warmth and phosphorus, azolla doubles every few to ten days.') },
              { svg: figWeed, alt: q('Lớp bèo hoa dâu phủ kín mặt nước cản tia nắng, làm cỏ dại dưới đáy bùn bị gạch chéo.', 'A full azolla mat on the water blocks sun rays, with crossed-out weeds at the mud bottom.'),
                text: q('Thảm bèo phủ kín giúp che bớt nắng xuống đáy ruộng nên cỏ dại khó mọc lên tranh chất của lúa.', 'A closed azolla mat shades the paddy floor, making it harder for weeds to sprout and compete.') },
              { svg: figLocked, alt: q('Bèo hoa dâu xanh nổi trên nước giữ các chấm đạm vàng bên trong thân, còn lúa bên cạnh ngả vàng.', 'Green floating azolla holds yellow nitrogen dots inside its body while nearby rice turns yellow.'),
                text: q('Khi bèo còn sống, phần lớn chất đạm vẫn nằm trong thân bèo; chỉ rất ít thoát ra nước cho lúa.', 'While azolla stays alive, most nitrogen stays locked inside its body; very little leaks into water.') },
              { svg: figDecay, alt: altDecay,
                text: q('Khi xác bèo mục trong đất, sinh vật phân giải mất vài tuần mới nhả đạm cho rễ lúa hút.', 'When dead azolla decays in soil, decomposers take a few weeks to free nitrogen for rice roots.') },
              { svg: figLimits, alt: altLimits,
                text: q('Bèo thích nước mát, cần lân và nước đứng; nóng quá thì chết, dày quá lại che lấp mạ non thấp.', 'Azolla likes cool standing water and phosphorus; excess heat harms it, and thick mats smother low seedlings.') }
            ]
          },
          { type: 'callout', kind: 'real', text: q('Năm 1973, miền Bắc từng có hơn nửa triệu ha lúa thả bèo. Nay ít thấy vì phân hoá học tiện và giống lúa ngắn ngày thấp cây.', 'In 1973, over half a million ha of rice used azolla. It faded as chemical fertiliser grew handy and short rice stayed low.') },
          { type: 'callout', kind: 'myth', text: q('Thả bèo hoa dâu rồi thì khỏi cần bón phân gì nữa? Không. Bèo chủ yếu giúp bớt phân đạm, lúa và bèo vẫn cần lân và khoáng khác.', 'With azolla, no fertiliser is ever needed? No. Azolla mainly cuts nitrogen fertiliser; rice and azolla still need phosphorus and other minerals.') },
          {
            type: 'check',
            question: mc('b8az-c2', 'real-world',
              q('Giả sử ruộng nhà bác Năm phủ kín bèo hoa dâu xanh rì, nhưng lá lúa vẫn vàng vì thiếu đạm. Bác nên làm gì với lớp bèo này?',
                'Suppose Uncle Nam’s paddy is covered with green azolla, yet rice leaves stay yellow from low nitrogen. What should he do with the azolla?'),
              [
                [q('Dìm vùi phần lớn bèo xuống bùn cho phân giải trả đạm', 'Push most azolla into mud so decay frees nitrogen'),
                  q('Vùi phần lớn bèo xuống bùn giúp sinh vật phân giải trả chất đạm ra đất cho rễ lúa hút.', 'Burying most azolla in mud lets decomposers release nitrogen into soil for rice roots.'), true],
                [q('Thả thêm nhiều giống bèo mới cho mặt ruộng dày hơn nữa', 'Add more azolla starter so the mat grows twice as thick'),
                  q('Lúc bèo còn sống, phần lớn chất đạm nằm ở đâu, và lúa có nhận ngay được không?', 'While azolla is alive, where does most of its nitrogen stay, and can rice use it yet?')],
                [q('Vớt sạch toàn bộ lớp bèo mang lên bờ phơi cho thật khô', 'Scoop out every bit of azolla to dry out on the bank'),
                  q('Nếu mang hết bèo ra khỏi ruộng lên bờ thì lượng chất đạm trong thân bèo có về với lúa không?', 'If you carry all azolla onto the bank, does the nitrogen inside it ever reach the rice?')],
                [q('Để yên lớp bèo xanh vì đạm đang tự chảy vào lúa', 'Leave the mat alone as nitrogen flows to rice'),
                  q('Đề bài nói lá lúa đang vàng vì thiếu đạm dù bèo xanh rì. Đạm có tự thoát nhiều khi bèo sống không?', 'Rice leaves are yellow despite green azolla. Does much nitrogen leak out while azolla is alive?')]
              ],
              q('Khi bèo còn sống, chỉ rất ít chất đạm thoát ra nước nên lá lúa vẫn đói đạm. Vùi phần lớn lớp bèo giúp đất nhận đạm dần trong vài tuần, đồng thời chừa ít bèo giống để nhân tiếp.',
                'While azolla lives, very little nitrogen leaks into water, so rice stays hungry. Burying most of the mat feeds the soil over a few weeks while leaving a little starter to regrow.'),
              { svg: figC2, alt: q('Ruộng phủ kín bèo hoa dâu xanh nhưng hai khóm lúa đang ngả vàng, bên phải là khung dấu hỏi.', 'A paddy covered in green azolla yet with two yellowing rice clumps, plus a question mark box on the right.') })
          },
          { type: 'callout', kind: 'warning', text: q('Không tự xuống ao hay ruộng ngập một mình. Nước ruộng dễ có thuốc trừ sâu, đỉa nên đi cùng người lớn, rửa tay, không ăn hay thả bèo lạ.', 'Never enter ponds or flooded paddies alone. Field water may hold pesticides or leeches, so go with an adult, wash hands, and do not eat or dump azolla.') }
        ]
      },
      summary: {
        figure: { svg: figSummary, alt: q('Sơ đồ nối khí N2 đi vào bèo hoa dâu và vi khuẩn lam cộng sinh, rồi phân giải trong bùn trả đạm nuôi cây lúa xanh.', 'Diagram linking air N2 entering azolla and symbiotic cyanobacteria, then mud decay returning nitrogen to green rice.') },
        keyPoints: [
          { svg: figFern, alt: altFern, text: q('Bèo hoa dâu là dương xỉ nhỏ có vi khuẩn lam trong hốc lá.', 'Azolla is a small floating fern hosting cyanobacteria in leaf pockets.') },
          { svg: figSymbiosis, alt: altSymbiosis, text: q('Vi khuẩn lam cố định khí nitrogen thành đạm, cộng sinh cùng bèo.', 'Cyanobacteria fix air nitrogen into nutrients in mutualism with azolla.') },
          { svg: figDecay, alt: altDecay, text: q('Đạm ở thân bèo; vùi bùn vài tuần phân giải lúa mới hút.', 'Nitrogen stays in azolla; burying it frees nutrients over weeks.') },
          { svg: figLimits, alt: altLimits, text: q('Bèo cần nước đứng, trời mát, đủ lân và giúp bớt phân đạm.', 'Azolla needs cool standing water and phosphorus, cutting nitrogen fertiliser.') }
        ],
        links: [
          { lesson: 'b8-populations-communities', note: q('Bài này mở rộng bài Quần thể và quần xã sinh vật: bèo hoa dâu và vi khuẩn lam là ví dụ cộng sinh giữa hai loài.', 'Extends Populations and communities: azolla and cyanobacteria show mutualism between two species.') },
          { lesson: 'b8-ecosystem', note: q('Bèo hoa dâu là sinh vật sản xuất, còn sinh vật phân giải trong bùn trả chất đạm từ xác bèo về cho lúa.', 'Azolla is a producer, while mud decomposers return nitrogen from dead azolla to rice.') }
        ]
      },
      practice: {
        questions: [
          mc('b8az-p1', 'connect',
            q('Nối với bài Quần thể và quần xã sinh vật. Trong bốn cặp sinh vật ở hình, cặp nào có kiểu quan hệ giống bèo hoa dâu và vi khuẩn lam nhất?',
              'Link to Populations and communities. Among the four pairs shown, which has a relationship most like azolla and cyanobacteria?'),
            [
              [q('Cặp A: dây tơ hồng và cây chủ', 'Pair A: dodder vine and host tree'),
                q('Dây tơ hồng hút chất của cây chủ làm cây chủ yếu đi. Bèo và vi khuẩn lam có làm hại nhau không?', 'Dodder drains nutrients and weakens its host. Do azolla and cyanobacteria harm each other?')],
              [q('Cặp B: cây đậu và vi khuẩn nốt sần', 'Pair B: bean plant and root bacteria'),
                q('Vi khuẩn nốt sần cũng cố định đạm cho cây đậu và nhận lại chất đường cùng chỗ ở.', 'Root-nodule bacteria also fix nitrogen for bean plants in exchange for shelter and sugar.'), true],
              [q('Cặp C: cây lúa và cỏ dại trong ruộng', 'Pair C: rice plants and weeds in a paddy'),
                q('Lúa và cỏ dại tranh giành ánh sáng và chất khoáng của nhau. Hai bên có giúp nhau lớn không?', 'Rice and weeds compete for sunlight and minerals. Do they help each other grow?')],
              [q('Cặp D: con ếch và con châu chấu', 'Pair D: a frog and a grasshopper'),
                q('Ếch săn bắt ăn thịt châu chấu. Bèo hoa dâu và vi khuẩn lam có ăn thịt nhau không?', 'Frogs hunt and eat grasshoppers. Do azolla and cyanobacteria eat each other?')]
            ],
            q('Bèo hoa dâu và vi khuẩn lam sống cộng sinh cùng có lợi, giống cây đậu và vi khuẩn nốt sần. Ba cặp còn lại là kí sinh (dây tơ hồng – cây chủ), cạnh tranh (lúa – cỏ dại) và săn mồi (ếch – châu chấu).',
              'Azolla and cyanobacteria live in mutualism, just like bean plants and root-nodule bacteria. The other three show parasitism (dodder and host), competition (rice and weeds) and predation (frog and grasshopper).'),
            { svg: figP1, alt: q('Bốn hàng khung màu trung tính: A dây tơ hồng quấn cây chủ lớn, B cây đậu có nốt sần nhỏ ở rễ, C lúa mọc cạnh cỏ dại, D ếch lớn bắt châu chấu nhỏ.', 'Four neutral rows: A dodder vine on a larger host tree, B bean plant with tiny root nodules, C rice beside weeds, D larger frog catching a small grasshopper.') }),
          mc('b8az-p2', 'find-error',
            q('Hùng nói: “Không khí có tới 78% khí nitrogen, lúa đứng giữa trời đầy nitrogen thì tự lấy mà dùng, cần gì thả bèo.” Hùng nhầm ở đâu?',
              'Hung says: “Air is 78% nitrogen gas, so rice standing in open air can just take it directly without azolla.” Where is Hung wrong?'),
            [
              [q('Không khí thực ra chỉ có oxygen, chẳng có khí nitrogen', 'Air really contains only oxygen and no nitrogen gas'),
                q('Con nhớ lại thành phần không khí ở phần Vì sao: khí nitrogen chiếm khoảng bao nhiêu phần trăm?', 'Recall air composition from the lesson: about what percent of air is nitrogen gas?')],
              [q('Cây lúa không cần chất đạm mà chỉ cần nước với nắng', 'Rice needs no nitrogen nutrients, only water and sun'),
                q('Nếu lúa không cần chất đạm thì vì sao bà con vẫn phải bón phân đạm hay thả bèo?', 'If rice needed no nitrogen, why would farmers add nitrogen fertiliser or grow azolla?')],
              [q('Khí nitrogen chìm hết dưới đất sâu nên lá lúa không gặp được', 'Nitrogen gas sinks deep underground away from rice leaves'),
                q('Khí nitrogen trộn đều ngay trong lớp không khí quanh lá lúa. Vậy vì sao lúa vẫn không dùng thẳng được?', 'Nitrogen gas mixes right around rice leaves in air. So why can rice still not use it directly?')],
              [q('Lúa không tự dùng khí nitrogen trời mà hút chất đạm ở đất', 'Rice cannot use air nitrogen gas; it takes soil nitrogen'),
                q('Dù không khí giàu khí nitrogen, rễ lúa chỉ hút được chất đạm đã biến đổi trong đất.', 'Even though air is rich in nitrogen gas, rice roots only absorb converted nitrogen from soil.'), true]
            ],
            q('Không khí đúng là có khoảng 78% khí nitrogen, nhưng cây lúa không tự biến khí này thành chất đạm được. Lúa phải hút chất đạm hoà tan trong đất từ phân bón hoặc từ xác bèo đã phân giải.',
              'Air indeed has about 78% nitrogen gas, yet rice cannot convert that gas into nutrients. Rice must absorb dissolved nitrogen from soil via fertiliser or decomposed azolla.'),
            { svg: figP2, alt: q('Cây lúa trên ruộng dưới bầu trời ghi 78% với mũi tên chỉ xuống lúa, bên phải có khung dấu hỏi.', 'A rice plant in a paddy under air labelled 78% with an arrow pointing to the rice, plus a question mark box on the right.') }),
          mc('b8az-p3', 'what-if',
            q('Giả sử có một giống bèo hoa dâu đã mất sạch vi khuẩn lam trong hốc lá. Nếu thả giống bèo ấy vào chậu nước gần như không có đạm thì sao?',
              'Suppose a strain of azolla has lost all cyanobacteria inside its leaf pockets. What happens if it floats in water with almost no nitrogen?'),
            [
              [q('Bèo không tự cố định đạm được nên dần vàng úa, ngừng lớn', 'Azolla cannot fix nitrogen alone, so it yellows and stalls'),
                q('Chính vi khuẩn lam làm nhiệm vụ cố định đạm; mất bạn cộng sinh, bèo không tự lấy khí trời được.', 'Cyanobacteria do the nitrogen fixing; without its partner, azolla cannot use air nitrogen alone.'), true],
              [q('Bèo vẫn xanh đậm và lan nhanh gấp đôi vì đỡ tốn đường nuôi khuẩn', 'Azolla stays dark green and doubles faster without feeding bacteria'),
                q('Đúng là bèo đỡ chia chất đường, nhưng ở nước gần như không có đạm thì bèo lấy đạm ở đâu?', 'It saves sugar, yes—yet in water with almost no nitrogen, where will azolla get nitrogen?')],
              [q('Lá bèo tự biến khí nitrogen không khí thành đạm thay cho vi khuẩn', 'Azolla leaves convert air nitrogen into nutrients instead'),
                q('Trong mối quan hệ cộng sinh này, bên nào mới là bên cố định được khí nitrogen?', 'In this mutualism, which partner is the one able to fix nitrogen gas?')],
              [q('Bèo đổi thành cây có hoa để tự hút đạm từ đất đáy chậu', 'Azolla turns into a flowering plant to pull nitrogen up'),
                q('Bèo hoa dâu là dương xỉ nổi trên nước. Mất vi khuẩn lam có làm cây đổi hẳn thành loài khác không?', 'Azolla is a floating fern. Does losing cyanobacteria turn it into a flowering plant?')]
            ],
            q('Toàn bộ việc cố định khí nitrogen do vi khuẩn lam trong hốc lá đảm nhận. Khi mất sạch vi khuẩn lam, bèo hoa dâu không tự tạo đạm được nên dần vàng và ngừng lớn trong nước nghèo đạm.',
              'Cyanobacteria inside the leaf pockets handle all nitrogen fixation. Without them, azolla cannot make its own nitrogen, so it yellows and stalls in nitrogen-poor water.'),
            { svg: figP3, alt: q('Hốc lá bèo hoa dâu có chuỗi vi khuẩn lam bị gạch chéo đỏ, bên phải là khung dấu hỏi.', 'An azolla leaf pocket with cyanobacteria crossed out in red, plus a question mark box on the right.') }),
          {
            id: 'b8az-p4', type: 'numeric', kind: 'compute',
            prompt: q('Giả sử lúc đầu thả 0,5 tấn bèo cho 1 ha ruộng. Cứ 4 ngày khối lượng bèo gấp đôi, và đạt 16 tấn thì phủ kín ruộng. Sau bao nhiêu ngày bèo phủ kín ruộng?',
              'Suppose you start with 0.5 tonnes of azolla on 1 ha of paddy. Its mass doubles every 4 days and covers the field at 16 tonnes. After how many days does it cover the field?'),
            figure: { svg: figP4, alt: q('Bốn ô số liệu giả sử: lúc đầu 0,5 tấn, cứ 4 ngày gấp đôi, phủ kín ở 16 tấn, diện tích 1 ha và dòng hỏi sau bao nhiêu ngày.', 'Four supposed figures: start 0.5 tonnes, double every 4 days, full at 16 tonnes, on 1 ha paddy, asking after how many days.') },
            answer: 20, tolerance: 0, unit: q('ngày', 'days'),
            commonErrors: [
              { value: 128, feedback: q('128 ngày là khi con chia 16 cho 0,5 được 32 rồi nhân thẳng 4. Mỗi 4 ngày khối lượng bèo tăng thêm hay gấp đôi?', '128 days comes from dividing 16 by 0.5 to get 32 then multiplying by 4. Does azolla add a step or double every 4 days?') },
              { value: 5, feedback: q('5 mới là số lần khối lượng bèo gấp đôi từ 0,5 tấn lên 16 tấn. Mỗi lần gấp đôi cần bao nhiêu ngày?', '5 is only the number of doublings from 0.5 to 16 tonnes. How many days does each doubling take?') },
              { value: 124, feedback: q('124 ngày là nếu mỗi 4 ngày chỉ tăng đều thêm 0,5 tấn. Bèo tăng đều hay gấp đôi khối lượng sau mỗi 4 ngày?', '124 days assumes adding a steady 0.5 tonnes every 4 days. Does azolla add 0.5 tonnes or double each time?') }
            ],
            wrongFeedback: q('Con đã đếm xem từ 0,5 tấn phải gấp đôi mấy lần mới lên 16 tấn, rồi nhân với số ngày mỗi lần chưa?', 'Have you counted how many doublings take 0.5 tonnes to 16 tonnes, then multiplied by the days per doubling?'),
            hint: q('Con viết dần khối lượng bèo sau mỗi lần gấp đôi bắt đầu từ 0,5 tấn, rồi đếm số lần gấp đôi.', 'Write out the azolla mass after each doubling starting from 0.5 tonnes, then count the doublings.'),
            explain: q('Sau mỗi lần gấp đôi, khối lượng bèo tăng: 0,5 → 1 → 2 → 4 → 8 → 16 tấn, gồm 5 lần gấp đôi. Mỗi lần mất 4 ngày nên cần 5 · 4 = 20 ngày để bèo phủ kín ruộng.',
              'After each doubling, the mass grows: 0.5 → 1 → 2 → 4 → 8 → 16 tonnes, which is 5 doublings. At 4 days each, covering the field takes 5 · 4 = 20 days.')
          },
          {
            id: 'b8az-p5', type: 'order', kind: 'explain',
            prompt: q('Con xếp năm bước sau theo đúng đường đi của nitrogen, từ khí trong không khí cho tới khi rễ lúa hút được chất đạm.',
              'Put these five steps in the right order for nitrogen’s path, from gas in the air until rice roots absorb nitrogen nutrients.'),
            figure: { svg: figP5, alt: q('Năm ô đánh số 1, 2, 3, 4, 5 nối bằng mũi tên, trên ô 1 có kí hiệu N2 và trên ô 5 có bông lúa vàng.', 'Five boxes numbered 1, 2, 3, 4, 5 joined by arrows, with N2 above box 1 and a rice panicle above box 5.') },
            items: [
              { text: q('Khí nitrogen từ không khí đi vào các hốc nhỏ bên trong lá bèo hoa dâu', 'Nitrogen gas from the air enters tiny pockets inside azolla leaves') },
              { text: q('Vi khuẩn lam trong hốc lá biến khí nitrogen thành chất đạm cây dùng được', 'Cyanobacteria in the leaf pockets turn nitrogen gas into usable nitrogen') },
              { text: q('Cây bèo hoa dâu dùng lượng chất đạm đó để lớn lên và nhân thêm nhiều nhánh', 'The azolla plant uses that nitrogen to grow and sprout new branches') },
              { text: q('Bèo bị vùi xuống bùn, sinh vật phân giải làm xác bèo mục và nhả đạm ra đất', 'Azolla is buried in mud, where decomposers break it down and release nitrogen') },
              { text: q('Rễ cây lúa hút chất đạm hoà tan trong bùn đất để nuôi thân, lá và hạt gạo', 'Rice roots absorb the dissolved nitrogen from mud to nourish stems, leaves and grain') }
            ],
            wrongFeedback: q('Với mỗi bước, con tự hỏi chất nitrogen đang nằm ở dạng nào và phải qua bước nào ngay trước đó.', 'For each step, ask what form the nitrogen is in and which step had to happen right before.'),
            hint: q('Chất đạm đi vào thân bèo trước hay ra bùn đất trước, và khi nào rễ lúa mới hút được?', 'Does nitrogen enter the azolla body first or the mud first, and when can rice roots absorb it?'),
            explain: q('Khí nitrogen vào hốc lá để vi khuẩn lam biến thành chất đạm nuôi bèo lớn. Khi bèo bị vùi xuống bùn, sinh vật phân giải làm đạm tan ra đất để rễ lúa hút nuôi hạt gạo.',
              'Nitrogen gas enters leaf pockets for cyanobacteria to convert for azolla growth. Once buried in mud, decomposers free dissolved nitrogen for rice roots to nourish the grain.')
          },
          mc('b8az-p6', 'real-world',
            q('Bảng ghi bốn ruộng thử bèo sau 15 ngày (giả sử): nhiệt độ nước, bón lân, mực nước và độ phủ. So với ruộng 1, điều gì khiến ruộng 3 phủ thấp nhất?',
              'The table shows four azolla test fields after 15 days (suppose): water heat, phosphorus, water and cover. Compared with field 1, why is field 3 lowest?'),
            [
              [q('Ruộng 3 bị cạn hết nước nên bèo không nổi được', 'Field 3 dried out completely so azolla could not float'),
                q('Con nhìn cột mực nước ở hàng ruộng 3: ruộng 3 đang có nước hay bị cạn?', 'Check the water column for Field 3: is it flooded or dry?')],
              [q('Ruộng 3 chỉ vì thiếu lân, còn nhiệt độ nước vẫn hợp', 'Field 3 only lacked phosphorus while water heat was fine'),
                q('Con đối chiếu cả cột nhiệt độ của ruộng 3 với ruộng 2 xem có gì khác nhau nữa.', 'Compare the temperature column of Field 3 with Field 2 to see what else differs.')],
              [q('Ruộng 3 vừa bị nước quá nóng vừa không được bón lân', 'Field 3 had both overheated water and no phosphorus'),
                q('Cột nhiệt độ và cột lân đều bất lợi ở ruộng 3 dù ruộng vẫn giữ được nước.', 'Both temperature and phosphorus are unfavourable in Field 3 even though it kept water.'), true],
              [q('Ruộng 3 có quá nhiều bèo giống ban đầu nên bị ngạt', 'Field 3 started with too much azolla and suffocated'),
                q('Bảng có ghi ruộng 3 thả nhiều bèo hơn không? Con đọc lại các cột nhiệt độ, lân và nước.', 'Does the table say Field 3 got more starter? Recheck the temperature, phosphorus and water columns.')]
            ],
            q('So với ruộng 1 (24 °C, có lân, đủ nước, phủ 95%), ruộng 3 vừa bị nước nóng 36 °C vừa không bón lân nên chỉ phủ 10%. Ruộng 2 chỉ thiếu lân (30%) và ruộng 4 chỉ cạn nước (15%) đều phủ cao hơn.',
              'Compared with Field 1 (24 °C, phosphorus, water, 95% cover), Field 3 suffered both 36 °C heat and no phosphorus, dropping to 10%. Field 2 lacked only phosphorus (30%) and Field 4 lacked only water (15%).'),
            { svg: figP6, alt: q('Bảng bốn ruộng thử giả sử sau 15 ngày: ô 1 nước 24 độ C, có lân, có nước, phủ 95%; ô 2 nước 24 độ C, không lân, có nước, phủ 30%; ô 3 nước 36 độ C, không lân, có nước, phủ 10%; ô 4 nước 24 độ C, có lân, cạn nước, phủ 15%.', 'Table of four supposed test fields after 15 days: field 1 has 24 °C, phosphorus, water, 95% cover; field 2 has 24 °C, no phosphorus, water, 30%; field 3 has 36 °C, no phosphorus, water, 10%; field 4 has 24 °C, phosphorus, no water, 15%.') })
        ]
      },
      apply: {
        intro: q('Ba tình huống quanh ao và ruộng lúa. Các tình huống và tên người đều là giả sử.',
          'Three real-world situations around ponds and paddies. All situations and names are made up.'),
        questions: [
          mc('b8az-a1', 'real-world',
            q('Ao nhà bên thả bèo hoa dâu mùa xuân xanh rì (giả sử). Sang tháng sáu nắng nóng gay gắt, bèo ngả đỏ rồi thưa hẳn dù nước ao vẫn đầy. Vì sao?',
              'A neighbour’s pond had lush green azolla in spring (suppose). By harsh June heat, the azolla turns red and thins out even though the pond stays full. Why?'),
            [
              [q('Mùa hè nắng nhiều làm bèo quang hợp quá mức nên đổi màu', 'Strong summer sun makes azolla over-photosynthesise and turn red'),
                q('Ánh nắng mạnh thường đi cùng nhiệt độ nước tăng cao. Bèo hoa dâu thích nước nóng hay mát?', 'Harsh summer sun heats the pond water up. Does azolla prefer hot water or cool water?')],
              [q('Hết mùa xuân là bèo tự ra hoa kết hạt rồi chết héo theo mùa', 'After spring azolla naturally flowers, sets seed and dies back'),
                q('Bèo hoa dâu là dương xỉ hay cây có hoa, và vì sao trời nóng lại ảnh hưởng tới bèo?', 'Is azolla a fern or a flowering plant, and why would summer heat affect it?')],
              [q('Trời nắng làm không khí quanh ao mất sạch khí nitrogen', 'Hot weather removes all nitrogen gas from the air above'),
                q('Khí nitrogen trong không khí có biến mất vào mùa hè không, hay thứ gì trong ao đã đổi?', 'Does nitrogen gas vanish from air in summer, or what condition in the pond changed?')],
              [q('Nước ao nóng vượt mức mát bèo thích nên bèo yếu, chết bớt', 'Pond water gets too hot for cool-loving azolla so it dies'),
                q('Nước ao mùa hè nóng vượt mức mát bèo chịu được nên bèo yếu và thưa dần.', 'Summer pond water overheats beyond azolla’s cool range, weakening and thinning it.'), true]
            ],
            q('Dù nước ao vẫn đầy, bèo hoa dâu chỉ lớn tốt ở khoảng 18–28 °C. Nắng nóng tháng sáu làm nước vượt ngưỡng chịu nhiệt khiến bèo ngả đỏ, chậm lớn rồi chết bớt.',
              'Even in a full pond, azolla thrives around 18–28 °C. Harsh June heat warms the water past its limit, making azolla redden, slow down and thin out.'),
            { svg: figA1, alt: q('Ao đầy nước dưới mặt trời nắng gắt, chỉ còn vài cụm bèo hoa dâu ngả đỏ thưa thớt, kèm dấu hỏi bên phải.', 'A full pond under a blazing sun with sparse reddish azolla clumps, plus a question mark box on the right.') }),
          mc('b8az-a2', 'real-world',
            q('Ruộng vừa cấy giống lúa ngắn ngày, cây mạ còn thấp (giả sử). Lớp bèo hoa dâu đã phủ dày sắp lấp mất ngọn mạ. Bác nông dân nên chọn cách nào?',
              'A paddy was just planted with short-duration rice whose seedlings are still low (suppose). Thick azolla is about to bury the tips. What should the farmer do?'),
            [
              [q('Dâng mực nước cao thêm để lớp bèo nổi lên thật cao', 'Raise the paddy water so the azolla floats higher'),
                q('Nước dâng cao thêm thì ngọn mạ non thấp có bị ngập chìm theo dưới nước và lớp bèo không?', 'If water rises higher, won’t the short young rice tips get drowned under water and azolla?')],
              [q('Vớt bớt hay dồn bèo gọn lại rồi vùi phần dư xuống bùn', 'Skim or push extra azolla aside and bury it in mud'),
                q('Giảm độ dày giúp ngọn mạ hở nắng, còn phần bèo dư vùi xuống bùn lại trả dần chất đạm cho lúa.', 'Thinning frees seedling tips for sunlight while burying the surplus returns nitrogen to rice.'), true],
              [q('Thả thêm nhiều bèo giống vào ruộng để đè cỏ dại khỏi mọc', 'Add even more starter azolla to block weeds from growing'),
                q('Bèo đang dày sắp lấp kín ngọn mạ non rồi. Thả thêm nữa thì cây mạ có nhận được ánh nắng không?', 'Azolla is already about to bury the young seedlings. Will adding more leave them any sunlight?')],
              [q('Phun thuốc diệt cỏ thật mạnh để diệt sạch toàn bộ lớp bèo', 'Spray strong herbicide to wipe out all the azolla at once'),
                q('Phun thuốc mạnh vừa tốn kém, vừa dễ làm hại mạ non và môi trường ruộng. Có cách nào nhẹ nhàng hơn không?', 'Strong spray costs money and can harm young rice and paddy life. Is there a gentler fix?')]
            ],
            q('Mạ non của giống lúa ngắn ngày còn thấp nên dễ bị thảm bèo dày che kín nắng. Vớt bớt hoặc dồn gọn rồi vùi phần bèo dư xuống bùn vừa cứu ngọn mạ vừa trả đạm cho đất.',
              'Short-duration seedlings sit low and are easily smothered by thick azolla. Skimming or pushing the surplus aside and burying it in mud frees the tips and feeds the soil.'),
            { svg: figA2, alt: q('Ruộng có hai khóm mạ non thấp sắp bị lớp bèo hoa dâu chồng dày che lấp, bên phải là khung dấu hỏi.', 'A paddy with two short rice seedlings nearly buried by thick piled azolla, plus a question mark box on the right.') }),
          {
            id: 'b8az-a3', type: 'open', kind: 'explain',
            prompt: q('Đi qua ruộng lúa có bèo hoa dâu, một bạn bảo: “Bèo mọc kín thế kia là đang ăn hết chất đạm của lúa rồi, phải vớt bỏ hết đi!” Con trả lời bạn thế nào?',
              'Passing a rice paddy with azolla, a friend says: “That thick azolla is eating up all the rice’s nitrogen—we must scoop it all out!” How do you reply?'),
            figure: { svg: figA3, alt: q('Bên trái là mũi tên vớt bỏ bèo bị gạch chéo đỏ. Ở giữa là ruộng có bèo hoa dâu phân giải trả chấm đạm vàng nuôi khóm lúa xanh. Bên phải là dấu tích xanh.', 'On the left, throwing azolla out is crossed out in red. In the middle, azolla decays in mud to feed yellow nitrogen dots to green rice. On the right, a green check.') },
            points: [
              q('Bèo nhờ vi khuẩn lam lấy khí nitrogen từ không khí, không tranh cướp hết đạm của lúa.', 'Azolla’s cyanobacteria fix air nitrogen, so it does not steal the rice’s nitrogen.'),
              q('Vùi phần lớn bèo xuống bùn giúp phân giải trả đạm cho lúa, không nên vớt bỏ sạch.', 'Burying most azolla in mud returns nitrogen to rice instead of throwing it all out.'),
              q('Vẫn cần canh độ dày để bèo không lấp mạ non, và bón thêm lân hay khoáng khi thiếu.', 'Still manage mat thickness around low seedlings and add phosphorus when needed.')
            ],
            model: q('Cậu ơi, bèo hoa dâu không ăn hết đạm của lúa đâu. Trong lá bèo có vi khuẩn lam lấy khí nitrogen từ không khí tạo ra chất đạm. Đừng vớt bỏ hết, chỉ cần canh đừng để bèo dày lấp mạ non rồi vùi phần lớn xuống bùn, vài tuần sau phân giải sẽ trả đạm cho lúa đấy.',
              'Azolla does not steal the rice’s nitrogen. Cyanobacteria in its leaves turn nitrogen gas from air into nutrients. Instead of throwing it all away, just keep it from burying young seedlings and push most of it into the mud so decay returns nitrogen to the rice.'),
            explain: q('Trả lời rõ nguồn đạm từ khí trời nhờ vi khuẩn lam, cách vùi bùn trả đạm và việc giữ độ dày vừa phải cho mạ non sẽ giúp bạn hiểu đúng vai trò của bèo hoa dâu.',
              'Explaining air nitrogen fixation by cyanobacteria, burying azolla in mud, and watching mat thickness around young seedlings clears up the misconception.')
          }
        ],
        mission: q('Không cần lấy bèo hay để nước đọng nuôi muỗi. Con kẻ 6 ô thành hàng trên giấy, đặt 1 hạt đậu hay hạt gạo vào ô đầu, mỗi ô sau đặt gấp đôi ô trước. So với việc mỗi ô chỉ thêm 1 hạt, rồi nói với người thân vì sao nông dân phải canh đúng ngày vùi bèo.',
          'No azolla or standing water needed. Draw 6 boxes in a row on paper, put 1 bean or rice grain in the first box, and double the count in each next box. Compare this with adding just 1 grain per box, and tell your family why farmers must time when to bury azolla.')
      },
      review: {
        cards: [
          { id: 'b8az-r1', front: q('Bèo hoa dâu thuộc nhóm thực vật nào, và vì sao bèo sống được ở nước rất nghèo đạm?', 'What kind of plant is azolla, and why can it grow in very nitrogen-poor water?'),
            back: q('Bèo hoa dâu là một loài dương xỉ nhỏ nổi trên nước. Trong hốc lá có vi khuẩn lam cố định khí nitrogen từ không khí thành chất đạm cho bèo.', 'Azolla is a tiny floating fern. Cyanobacteria in its leaf pockets fix nitrogen gas from air into nutrients for the fern.') },
          { id: 'b8az-r2', front: q('Bèo hoa dâu và vi khuẩn lam giúp nhau thế nào, và quan hệ hai bên gọi là gì?', 'How do azolla and cyanobacteria help each other, and what is this relationship called?'),
            back: q('Vi khuẩn lam cố định khí nitrogen thành chất đạm; bèo cho vi khuẩn chỗ ở kín trong hốc lá và chất đường quang hợp. Hai bên cùng có lợi gọi là cộng sinh.', 'Cyanobacteria fix air nitrogen into nutrients; azolla gives safe leaf-pocket shelter and sugar from photosynthesis. Both benefit in mutualism.') },
          { id: 'b8az-r3', front: q('Khi bèo còn sống trên mặt ruộng, lúa đã nhận được nhiều đạm chưa? Cần làm gì để lúa hút được?', 'While azolla floats alive, does rice get much of its nitrogen? What is needed so rice can absorb it?'),
            back: q('Chưa, vì phần lớn chất đạm còn nằm trong thân bèo. Khi bèo bị vùi xuống bùn, sinh vật phân giải cần vài tuần mới nhả chất đạm tan ra đất cho rễ lúa hút.', 'Not yet, because most nitrogen stays inside living azolla. Once buried in mud, decomposers need a few weeks to release dissolved nitrogen for rice roots.') },
          { id: 'b8az-r4', front: q('Bèo hoa dâu cần điều kiện nào để lan nhanh, và khi nào bèo có thể gây hại cho lúa?', 'What conditions help azolla spread fast, and when can it hinder rice?'),
            back: q('Bèo cần nước đứng, trời mát khoảng 18–28 °C và đủ lân; nóng quá hay thiếu lân bèo đỏ, chậm lớn. Bèo quá dày dễ che lấp mạ non thấp nên cần vớt bớt hay vùi phần dư.', 'Azolla needs standing water, 18–28 °C warmth and phosphorus; excess heat or low phosphorus makes it red and slow. Overly thick mats can bury low seedlings and need thinning.') },
          { id: 'b8az-r5', front: q('Bèo hoa dâu có thay được mọi loại phân bón không, và cần nhớ quy tắc an toàn nào khi ra ruộng?', 'Can azolla replace every fertiliser, and what safety rules apply near ponds and paddies?'),
            back: q('Bèo chủ yếu giúp bớt phân đạm, không thay được lân hay mọi khoáng khác. Không tự xuống ao, ruộng ngập một mình; đi cùng người lớn, rửa tay, không ăn hay thả bèo lạ.', 'Azolla mainly cuts nitrogen fertiliser and cannot replace phosphorus or all minerals. Never enter ponds or paddies alone; go with an adult, wash hands, and do not eat or dump azolla.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
