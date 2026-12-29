/* Lesson: p8-floating-house — Nhà nổi mùa lũ: cần bao nhiêu thùng phuy?: vì sao nhà nổi lên theo nước lũ,
 * chìm thêm khi chất đồ, chừa phần nổi dự trữ, chia nhiều thùng kín, xếp đồ cân bằng, giữ nhà không trôi và an toàn mùa lũ
 * (bài mở rộng của phần lực đẩy Archimedes, KHTN 8).
 *
 * Nguồn chuyện thật (đã đọc ngày 2026-12-27):
 * - Báo Tuổi Trẻ (17/10/2016), "Căn nhà nổi trong 'rốn lũ'",
 *   https://tuoitre.vn/can-nha-noi-trong-ron-lu-1189633.htm :
 *   sau trận lũ 2010, người dân Tân Hoá ghép khoảng 20 thùng phuy làm bè, dựng nhà lên trên; bên hông chôn cọc cao 6–10 m giữ nhà.
 * - Báo Dân trí (22/10/2020), "Những nhà phao diệu kỳ cứu người dân vùng rốn lũ trong cơn đại hồng thuỷ",
 *   https://dantri.com.vn/thoi-su/nhung-nha-phao-dieu-ky-cuu-nguoi-dan-vung-ron-lu-trong-con-dai-hong-thuy-20201021110637045.htm :
 *   mỗi nhà dùng khoảng 20 đến 30 thùng phuy; có nơi ngập khoảng 8 m; gần 540 nhà phao.
 * - VietNamNet (04/12/2025), "Điều đặc biệt ở nơi lũ đến cả làng nổi theo con nước",
 *   https://vietnamnet.vn/dieu-dac-biet-o-noi-lu-den-ca-lang-noi-theo-con-nuoc-2468383.html :
 *   Tân Hoá nay thuộc xã Kim Phú, tỉnh Quảng Trị; có nhà ghép 50 thùng chịu tải khoảng 5 tấn; nước ở đây khá lặng nên người dân ở được trên nhà nổi.
 *
 * Quy ước tính toán: mọi thể tích thùng, khối lượng, số thùng và tên người trong các bài tập là giả sử (ghi rõ trên màn hình).
 * Lấy g ≈ 10 N/kg và trọng lượng riêng nước ngọt đứng yên d = 10 000 N/m³. */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card, D = KL.widgets['p8-floating-house/raft-lab'].model.draw;
  var path = D.path, rect = D.rect, drum = D.drum, water = D.water, house = D.house, raft = D.raft;
  var INK = '#0f172a', RED = '#dc2626', BLUE = '#1d4ed8', GREEN = '#15803d', LINE = '#334155',
    WOOD = '#b45309', SURF = '#0284c7', DRUM = '#60a5fa', CRATE = '#d97706';

  function nbVi(s) {
    return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')
      .replace(/(\d) (m³|m²|cm³|cm|m|kg|N\/m³|N\/kg|N|L)(?![a-zà-ỹ²³])/g, '$1\u00a0$2');
  }
  function nbEn(s) {
    return s.replace(/(\d) (m³|m²|cm³|cm|m|kg|N\/m³|N\/kg|N|L)(?![a-zà-ỹ²³])/g, '$1\u00a0$2');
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
  function crate(x, y, w, h) {
    return rect(x, y, w, h, CRATE, LINE, 2, 3) +
      path('M' + x + ',' + (y + h / 2) + ' H' + (x + w), '#78350f', 1.5);
  }
  function wave(x, y) {
    return path('M' + x + ',' + y + ' Q' + (x + 12) + ',' + (y - 6) + ' ' + (x + 24) + ',' + y +
      ' Q' + (x + 36) + ',' + (y + 6) + ' ' + (x + 48) + ',' + y, SURF, 3, ' stroke-linecap="round"');
  }
  function checkMark(x, y) {
    return path('M' + (x - 10) + ',' + y + ' L' + (x - 2) + ',' + (y + 9) + ' L' + (x + 12) + ',' + (y - 9), GREEN, 5, ' stroke-linecap="round" stroke-linejoin="round"');
  }
  function crossMark(x, y) {
    return path('M' + (x - 9) + ',' + (y - 9) + ' L' + (x + 9) + ',' + (y + 9) + ' M' + (x + 9) + ',' + (y - 9) + ' L' + (x - 9) + ',' + (y + 9), RED, 5, ' stroke-linecap="round"');
  }

  /* ---------- hook figure: 10 drums submerged right up to the floor + question about adding more ---------- */
  var figHook = card(
    water(10, 146, 380, 74) +
    raft(154, 146, 10, 18, 28, 3, 96, 36, 26) +
    path('M10,146 H390', SURF, 3) +
    drum(312, 132, 22, 30, '#e2e8f0') + drum(342, 132, 22, 30, '#e2e8f0') +
    same(338, 104, '?', RED, 40),
    236
  );

  /* ---------- learning part 1: rising with floodwater and balancing weight ---------- */
  var figDrums = card(
    water(12, 146, 376, 48) +
    raft(200, 132, 5, 24, 30, 6, 94, 34, 22) +
    path('M12,146 H388', SURF, 3) +
    go(136, 188, 136, 166, BLUE, 4) + go(200, 188, 200, 166, BLUE, 4) + go(264, 188, 264, 166, BLUE, 4) +
    lab(200, 28, 'thùng rỗng bịt kín', 'sealed empty drums') +
    lab(200, 218, 'nước đẩy từ dưới lên', 'water pushes upward', BLUE),
    252
  );

  var figBalance = card(
    water(12, 146, 376, 48) +
    raft(156, 130, 5, 24, 32, 5, 86, 34, 24) +
    path('M12,146 H388', SURF, 3) +
    go(300, 178, 300, 110, BLUE, 6) + go(348, 110, 348, 178, RED, 6) +
    same(300, 94, 'F_A', BLUE) + same(348, 94, 'P', RED) +
    same(200, 226, 'F_A = P', INK),
    244
  );

  var figRise = card(
    water(12, 164, 180, 30) + raft(102, 148, 4, 20, 32, 4, 62, 28, 20) + path('M12,164 H192', SURF, 3) +
    water(208, 114, 180, 80) + raft(298, 98, 4, 20, 32, 4, 62, 28, 20) + path('M208,114 H388', SURF, 3) +
    path('M200,14 V194', '#cbd5e1', 2) +
    lab(102, 218, 'nước thấp', 'low water', BLUE) + lab(298, 218, 'nước dâng', 'water rises', BLUE),
    252
  );

  var figLoad = card(
    water(12, 144, 180, 50) + raft(102, 124, 4, 20, 32, 4, 62, 28, 20) + path('M12,144 H192', SURF, 3) +
    go(102, 24, 102, 56, RED, 5) +
    water(208, 144, 180, 50) + raft(298, 136, 4, 20, 32, 4, 62, 28, 20) +
    crate(252, 114, 20, 14) + crate(324, 114, 20, 14) + path('M208,144 H388', SURF, 3) +
    go(298, 18, 298, 70, RED, 6) +
    path('M200,14 V194', '#cbd5e1', 2) +
    lab(102, 218, 'ít đồ', 'light load') + lab(298, 218, 'thêm đồ', 'more load'),
    252
  );

  /* ---------- learning part 2: drum lift, reserve buoyancy, punctured chamber ---------- */
  var figMaxLift = card(
    water(12, 58, 194, 128) +
    drum(66, 76, 76, 86, DRUM) +
    go(174, 160, 174, 80, BLUE, 6) +
    lab(302, 86, '0,2 m³', '0.2 m³', BLUE) +
    lab(302, 148, '≤ 2 000 N', '≤ 2,000 N', RED) +
    same(200, 220, 'F_A = d · V', INK),
    238
  );

  var figReserve = card(
    water(12, 120, 376, 76) +
    rect(82, 58, 80, 62, '#dcfce7', LINE, 2, 4) +
    rect(82, 120, 80, 62, DRUM, LINE, 2, 4) +
    path('M12,120 H388', SURF, 3) +
    path('M174,60 H186 V116 H174', GREEN, 4) +
    path('M174,124 H186 V180 H174', BLUE, 4) +
    lab(294, 72, 'phần dự trữ', 'reserve part', GREEN) +
    lab(294, 148, 'phần chìm', 'submerged', BLUE),
    212
  );

  var figLeak = card(
    water(12, 114, 180, 78) +
    rect(64, 84, 76, 60, '#f8fafc', LINE, 3, 6) + path('M12,114 H192', SURF, 3) +
    water(208, 114, 180, 78) +
    rect(260, 126, 76, 56, '#38bdf8', LINE, 3, 6) + path('M208,114 H388', SURF, 3) +
    '<circle cx="264" cy="160" r="7" fill="' + RED + '"/>' +
    go(228, 160, 254, 160, BLUE, 4) +
    path('M200,14 V192', '#cbd5e1', 2) +
    lab(102, 218, 'khoang kín', 'sealed', GREEN) + lab(298, 218, 'bị thủng', 'punctured', RED),
    252
  );

  /* ---------- learning part 3: balance, flood current, rising and falling ---------- */
  var figTilt = card(
    water(12, 144, 376, 50) +
    '<g transform="rotate(-11 200 132)">' +
    drum(102, 132, 24, 30) + drum(138, 132, 24, 30) + drum(174, 132, 24, 30) + drum(210, 132, 24, 30) + drum(246, 132, 24, 30) +
    rect(92, 124, 190, 8, WOOD, LINE, 2, 2) +
    crate(102, 92, 34, 32) + crate(140, 92, 34, 32) + crate(108, 60, 34, 32) +
    '</g>' +
    path('M12,144 H388', SURF, 3) +
    lab(200, 218, 'chất lệch → sàn nghiêng', 'off-centre → floor tilts', RED),
    252
  );

  var figCurrent = card(
    water(12, 138, 376, 56) +
    raft(200, 124, 4, 22, 30, 5, 76, 30, 20) +
    path('M12,138 H388', SURF, 3) +
    go(24, 156, 94, 156, BLUE, 4) + go(32, 176, 102, 176, BLUE, 4) +
    go(294, 102, 372, 102, RED, 5) +
    lab(200, 218, 'dòng chảy đẩy nhà trôi', 'current pushes house away', BLUE),
    252
  );

  var figFreeMove = card(
    water(12, 146, 376, 48) +
    raft(196, 130, 4, 22, 32, 5, 76, 32, 22) +
    path('M12,146 H388', SURF, 3) +
    go(340, 102, 340, 56, GREEN, 5) + go(340, 102, 340, 140, GREEN, 5) +
    go(26, 102, 84, 102, '#94a3b8', 4) + crossMark(56, 102) +
    lab(200, 218, 'vừa nổi lên, vừa ở yên', 'rises with water, stays put', GREEN),
    252
  );

  /* ---------- summary map ---------- */
  var figSummary = card(
    water(12, 114, 178, 36) + raft(100, 98, 4, 18, 28, 4, 58, 26, 18) + path('M12,114 H190', SURF, 3) + checkMark(168, 34) +
    water(210, 114, 178, 36) +
    '<g transform="rotate(-12 300 108)">' +
    drum(240, 108, 18, 28) + drum(266, 108, 18, 28) + drum(292, 108, 18, 28) + drum(318, 108, 18, 28) +
    rect(232, 100, 112, 8, WOOD, LINE, 2, 2) + crate(238, 76, 26, 24) + crate(268, 76, 26, 24) +
    '</g>' + path('M210,114 H388', SURF, 3) + crossMark(368, 34) +
    path('M200,14 V266', '#cbd5e1', 2) +
    lab(100, 176, 'còn dự trữ', 'reserve left', GREEN) + lab(300, 176, 'quá tải', 'overloaded', RED) +
    lab(100, 228, 'xếp cân đều', 'even load', BLUE) + lab(300, 228, 'nghiêng sàn', 'tilted floor', RED),
    274
  );

  /* ---------- question figures (NO answers shown!) ---------- */
  var figC1 = card(
    water(12, 150, 180, 44) + raft(102, 134, 4, 20, 32, 4, 62, 28, 20) + path('M12,150 H192', SURF, 3) +
    water(208, 104, 180, 90) + path('M208,104 H388', SURF, 3) +
    rect(256, 36, 84, 54, '#f8fafc', '#64748b', 2, 6, ' stroke-dasharray="6 4"') +
    same(298, 74, '?', RED, 34) +
    path('M200,14 V194', '#cbd5e1', 2) +
    lab(102, 220, '1,4 m', '1.4 m', BLUE) + lab(298, 220, '2,8 m', '2.8 m', BLUE),
    254
  );

  var figC2 = card(
    water(12, 138, 180, 50) +
    drum(36, 122, 22, 30) + drum(64, 122, 22, 30) + drum(92, 122, 22, 30) + drum(120, 122, 22, 30) + drum(148, 122, 22, 30) +
    rect(28, 114, 150, 8, WOOD, LINE, 2, 2) + path('M12,138 H192', SURF, 3) +
    water(208, 138, 180, 50) +
    rect(232, 122, 134, 30, DRUM, LINE, 2, 4) + rect(224, 114, 150, 8, WOOD, LINE, 2, 2) + path('M208,138 H388', SURF, 3) +
    path('M200,14 V192', '#cbd5e1', 2) +
    same(102, 222, 'A', INK) + same(298, 222, 'B', INK),
    240
  );

  var figP1 = card(
    water(12, 154, 376, 44) +
    raft(200, 138, 5, 24, 30, 5, 92, 32, 22) +
    path('M12,154 H388', SURF, 3) +
    lab(200, 30, 'nặng 1 200 kg', 'mass 1,200 kg', RED) +
    same(200, 226, '? m³', BLUE),
    244
  );

  var figP2 = card(
    water(12, 148, 376, 66) +
    raft(166, 132, 5, 24, 32, 5, 86, 34, 24) +
    path('M12,148 H388', SURF, 3) +
    rect(272, 154, 88, 16, '#78350f', LINE, 2, 6) +
    go(340, 192, 260, 174, RED, 5) +
    same(354, 96, '?', RED, 40),
    228
  );

  var figP3 = card(
    water(12, 152, 376, 52) +
    raft(126, 136, 4, 22, 32, 5, 76, 32, 22) +
    path('M12,152 H388', SURF, 3) +
    crate(272, 116, 34, 28) + crate(312, 116, 34, 28) +
    go(264, 126, 208, 126, RED, 5) +
    lab(294, 48, 'thêm 300 kg', 'add 300 kg', RED),
    220
  );

  var figP4 = card(
    water(12, 142, 376, 50) +
    house(114, 130, 136, 80, 30, 20) +
    rect(50, 130, 128, 28, '#e2e8f0', '#64748b', 2, 4, ' stroke-dasharray="6 4"') +
    rect(276, 114, 56, 56, DRUM, LINE, 2, 4) +
    path('M12,142 H388', SURF, 3) +
    lab(200, 30, 'tổng 2 700 kg', 'total 2,700 kg', RED) +
    lab(114, 218, 'mấy thùng?', 'how many?', RED) +
    lab(304, 218, '0,3 m³', '0.3 m³', BLUE),
    252
  );

  var figP5 = card(
    water(12, 156, 376, 54) +
    drum(90, 142, 24, 30) + drum(126, 142, 24, 30) + drum(162, 142, 24, 30) +
    drum(198, 142, 24, 30) + drum(234, 142, 24, 30) + drum(270, 142, 24, 30) +
    rect(78, 134, 228, 8, WOOD, LINE, 2, 2) +
    path('M12,156 H388', SURF, 3) +
    crate(112, 32, 42, 34) + crate(174, 22, 52, 44) + crate(246, 32, 42, 34) +
    same(200, 114, '?', RED, 34),
    226
  );

  var figP6 = card(
    rect(22, 62, 68, 68, '#dbeafe', BLUE, 3, 10) + same(56, 104, '1', BLUE, 28) +
    go(94, 96, 114, 96, LINE, 4) +
    rect(118, 62, 68, 68, '#dbeafe', BLUE, 3, 10) + same(152, 104, '2', BLUE, 28) +
    go(190, 96, 210, 96, LINE, 4) +
    rect(214, 62, 68, 68, '#dbeafe', BLUE, 3, 10) + same(248, 104, '3', BLUE, 28) +
    go(286, 96, 306, 96, LINE, 4) +
    rect(310, 62, 68, 68, '#dbeafe', BLUE, 3, 10) + same(344, 104, '4', BLUE, 28),
    190
  );

  /* figA1: red paint mark on drum — at waterline yesterday, below waterline today after flood dropped 0.5 m */
  var figA1 = card(
    water(12, 112, 180, 82) +
    rect(68, 82, 68, 60, DRUM, LINE, 2, 5) +
    path('M12,112 H192', SURF, 3) +
    path('M66,112 H138', RED, 5, ' class="mark" stroke-linecap="round"') +
    water(208, 142, 180, 52) +
    rect(264, 126, 68, 60, DRUM, LINE, 2, 5) +
    path('M208,142 H388', SURF, 3) +
    path('M262,156 H334', RED, 5, ' class="mark" stroke-linecap="round"') +
    same(362, 86, '?', RED, 34) +
    path('M200,14 V194', '#cbd5e1', 2) +
    lab(102, 218, 'hôm qua', 'yesterday') + lab(298, 218, 'sáng nay', 'today'),
    252
  );

  var figA2 = card(
    water(12, 138, 376, 72) +
    raft(154, 124, 4, 22, 30, 5, 76, 32, 20) +
    path('M12,138 H388', SURF, 3) +
    wave(20, 164) + wave(34, 186) +
    rect(322, 34, 18, 174, '#78350f', LINE, 2, 3) +
    same(278, 106, '?', RED, 38),
    226
  );

  var figA3 = card(
    water(12, 148, 212, 58) +
    raft(108, 132, 4, 20, 30, 4, 64, 28, 18) +
    path('M12,148 H224', SURF, 3) +
    '<polygon points="224,206 388,206 388,128 290,128" fill="#d6d3d1" stroke="' + LINE + '" stroke-width="2"/>' +
    go(230, 188, 324, 146, GREEN, 6) +
    '<polygon points="274,40 242,102 306,102" fill="#fef08a" stroke="' + RED + '" stroke-width="4" stroke-linejoin="round"/>' +
    path('M274,60 V82', RED, 5, ' stroke-linecap="round"') + '<circle cx="274" cy="93" r="3.5" fill="' + RED + '"/>' +
    rect(330, 44, 42, 56, '#f97316', LINE, 2, 8) +
    rect(342, 44, 18, 16, '#f8fafc', LINE, 2, 0) +
    path('M330,74 H372 M330,86 H372', LINE, 3),
    222
  );

  var altBalance = q('Nhà nổi đặt trên năm thùng kín. Mũi tên F_A hướng lên và mũi tên P hướng xuống dài bằng nhau, bên dưới ghi F_A = P.',
    'A floating house on five sealed drums. Upward arrow F_A and downward arrow P have equal length, with F_A = P below.');
  var altReserve = q('Một thùng kín chìm một nửa trong nước. Phần trên màu xanh lá ghi phần dự trữ, phần dưới mặt nước ghi phần chìm.',
    'A sealed drum half submerged in water. The green top is labelled reserve part, the submerged bottom is labelled submerged.');
  var altLeak = q('Bên trái là khoang kín nổi cao. Bên phải là khoang bị thủng lỗ đỏ, nước tràn đầy bên trong nên chìm sâu.',
    'On the left, a sealed chamber floats high. On the right, a punctured chamber fills with water and sinks deep.');
  var altFree = q('Nhà nổi trên nước có mũi tên xanh lên xuống và dấu gạch bỏ mũi tên trôi ngang.',
    'A floating house with a green up-and-down arrow and a crossed-out sideways drift arrow.');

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
    id: 'p8-floating-house',
    version: 1,
    minutes: 30,
    summary: q('Bài mở rộng phần lực đẩy Archimedes. Khi nước lũ dâng cao hàng mét, điều gì nâng cả căn nhà lên theo con nước, và cần bao nhiêu thùng phuy mới đủ an toàn?',
      'An extension of Archimedes’ buoyant force. When floodwater rises metres high, what lifts a whole house with the water, and how many drums keep it safe?'),
    terms: [
      q('thùng phuy', 'drum'),
      q('nhà phao (nhà nổi)', 'floating house'),
      q('lực đẩy Archimedes', 'Archimedes’ buoyant force'),
      q('phần nổi dự trữ', 'reserve buoyancy'),
      q('độ chìm', 'submerged depth')
    ],
    videos: [
      { kind: 'video', lang: 'vi', source: 'Báo Tuổi Trẻ', verified: '2026-12-27', title: q('Nhà phao sống chung với lũ ở Tân Hoá', 'Floating houses of Tan Hoa (Vietnamese)'), url: 'https://www.youtube.com/watch?v=ZXSLDUGIjwM' },
      { kind: 'video', lang: 'vi', source: 'Báo Thanh Niên', verified: '2026-12-27', title: q('Những căn nhà phao nổi theo con nước', 'Houses that rise with the flood (Vietnamese)'), url: 'https://www.youtube.com/watch?v=tlFdMkv2XiI' },
      { kind: 'video', lang: 'en', source: 'TED-Ed', verified: '2026-12-27', title: q('Chuyện con tàu khổng lồ của Archimedes (tiếng Anh)', 'The real story behind Archimedes’ Eureka!'), url: 'https://www.youtube.com/watch?v=0v86Yk14rf8' }
    ],
    steps: {
      hook: {
        scenario: q('Ở Tân Hoá (Quảng Bình cũ, nay thuộc Quảng Trị), nhiều nhà dựng sàn trên 20 đến 30 thùng phuy rỗng kín để nổi lên khi lũ có lúc ngập khoảng 8 m. Giả sử một căn nhà cần vừa đủ 10 thùng chìm ngập hết là nâng nổi cả nhà lẫn người.',
          'In Tan Hoa (former Quang Binh, now Quang Tri), many families build houses on 20 to 30 sealed empty drums to rise with floods that can reach about 8 m. Suppose one house needs exactly 10 fully submerged drums to lift house and people.'),
        prompt: q('Để nhà nổi an toàn trong mùa lũ, gia đình nên lắp bao nhiêu thùng như thế?',
          'To keep the floating house safe in flood season, how many such drums should they install?'),
        figure: { svg: figHook, alt: q('Nhà nổi đặt trên 10 thùng chìm sát mép sàn, bên cạnh có thêm các thùng mờ và dấu hỏi.',
          'A floating house on 10 drums submerged right up to the floor, with faint extra drums and a question mark beside it.') },
        options: [
          { text: q('Đúng 10 thùng cho gọn và đỡ tốn', 'Exactly 10 drums to save space and cost') },
          { text: q('Nhiều hơn 10 thùng để còn phần nổi dự trữ', 'More than 10 drums to keep reserve buoyancy') },
          { text: q('Ít hơn 10 thùng để nhà nhẹ và dễ nổi hơn', 'Fewer than 10 drums so the house is lighter') }
        ],
        answer: 1,
        reveal: q('Phải lắp nhiều hơn 10 thùng. Nếu 10 thùng đã chìm ngập tới mép sàn, chỉ thêm một người, một bao gạo hay một đợt sóng là nước tràn ngay lên sàn. Nhà nổi luôn cần chừa phần thùng nhô trên mặt nước làm phần nổi dự trữ.',
          'They must install more than 10 drums. If 10 drums already sit right under the floor, one extra person, a sack of rice or a wave sends water onto the floor. A floating house always needs drum volume above water as reserve buoyancy.')
      },
      explore: {
        intro: q('Tất cả số thùng và khối lượng dưới đây đều là giả sử, lấy g ≈ 10 N/kg và nước ngọt d = 10 000 N/m³. Con đoán trước rồi hình mới đổi. Mỗi câu chỉ tính lần đoán đầu.',
          'All drum counts and loads below are made up, using g ≈ 10 N/kg and fresh water d = 10,000 N/m³. Guess first before the picture updates. Only your first guess of each case counts.'),
        widget: 'p8-floating-house/raft-lab',
        tasks: [
          { id: 'p8fh-t1', auto: true, text: q('Mở Thùng chìm mấy phần? Đoán đúng ngay lần đầu ở 4 câu.', 'Open How deep do the drums sink? Get 4 cases right on the first guess.') },
          { id: 'p8fh-t2', auto: true, text: q('Mở Nhà nào nổi cao nhất? Đoán đúng ngay lần đầu ở 4 câu.', 'Open Which house floats highest? Get 4 cases right on the first guess.') },
          { id: 'p8fh-t3', auto: false, text: q('Tự trả lời rồi đánh dấu: giữ nguyên tải trọng, muốn sàn nhà nổi cao hơn thì cần tăng hay giảm số thùng?', 'Answer for yourself, then tick: for the same load, do you need more or fewer drums to make the floor sit higher?') }
        ]
      },
      why: {
        blocks: [
          {
            type: 'chain',
            title: q('Nhà nổi lên theo nước lũ ra sao?', 'How does a floating house rise with floodwater?'),
            items: [
              { svg: figDrums, alt: q('Nhà nổi đặt trên năm thùng kín. Ba mũi tên xanh dưới nước đẩy các thùng lên.', 'A floating house on five sealed drums. Three blue arrows under water push the drums up.'),
                text: q('Sàn nhà đặt trên những thùng phuy rỗng bịt kín. Khi nước lũ tràn về, nước đẩy các thùng lên.', 'The floor sits on sealed empty drums. When floodwater arrives, the water pushes the drums up.') },
              { svg: figBalance, alt: altBalance,
                text: q('Thùng chìm dần cho tới khi lực đẩy Archimedes F_A bằng tổng trọng lượng P của cả nhà.', 'The drums sink until Archimedes’ buoyant force F_A equals the total weight P of the house.') },
              { svg: figRise, alt: q('Bên trái nước thấp, nhà ở thấp. Bên phải nước dâng cao, nhà nổi lên cao theo.', 'On the left the water and house are low. On the right the water rises and the house rises with it.'),
                text: q('Khi mực nước dâng cao, sàn nhà nổi lên theo. Nước rút xuống thì nhà hạ dần về chỗ cũ.', 'As the water rises, the floor rises with it. When the water recedes, the house settles back down.') },
              { svg: figLoad, alt: q('Bên trái ít đồ, mũi tên đỏ ngắn, thùng nổi cao. Bên phải thêm đồ, mũi tên đỏ dài hơn, thùng chìm sâu hơn.', 'On the left with a light load the red arrow is short and drums ride high. On the right more load makes them sink deeper.'),
                text: q('Chất thêm gạo, đồ hay người lên sàn thì nhà nặng hơn. Sàn chìm sâu thêm để chiếm chỗ của nhiều nước hơn.', 'Adding rice, goods or people makes the house heavier. The floor sinks deeper to displace more water.') }
            ]
          },
          { type: 'callout', kind: 'real', text: q('Ở Tân Hoá (xã Kim Phú, Quảng Trị), có nhà phao ghép 50 thùng, chịu khoảng 5 tấn. Nhờ nước ở đó khá lặng, bà con ở được trên nhà nổi.', 'In Tan Hoa (Kim Phu, Quang Tri), some floating houses use 50 drums and hold about 5 tonnes. Because water there is fairly calm, families can stay aboard.') },
          { type: 'callout', kind: 'myth', text: q('Tường gỗ nhẹ nên chỉ cần vài thùng là đủ nâng cả nhà? Không hẳn. Phải cộng cả sàn, khung, mái, người và đồ đạc khi tính sức nâng.', 'Light wooden walls mean a few drums can lift the house? Not so. You must add floor, frame, roof, people and all supplies.') },
          {
            type: 'check',
            question: mc('p8fh-c1', 'predict',
              q('Nhà nổi yên trong nước sâu 1,4 m, thùng chìm một nửa. Nước dâng êm lên 2,8 m, tải không đổi, nhà lên xuống tự do. Thùng lúc này chìm thế nào?',
                'A house floats in 1.4 m water with drums half under. Water calmly rises to 2.8 m, load unchanged, free to move. How deep are the drums now?'),
              [
                [q('Chìm sâu gấp đôi, tới gần sát mép sàn', 'Twice as deep, close to the floor'),
                  q('Mực nước dưới đáy sâu thêm, nhưng cái nhà có nặng thêm chút nào không?', 'The water beneath got deeper, but did the house get any heavier?')],
                [q('Nổi cao lên, chỉ còn chìm một phần tư', 'Higher up, only one quarter under'),
                  q('Một chiếc thuyền trống đang nổi ở hồ sâu 1 m rồi trôi sang chỗ sâu 2 m thì có nhô cao hơn không?', 'Does an empty boat float any higher when it drifts from 1 m water into 2 m water?')],
                [q('Vẫn chìm đúng một nửa như lúc đầu', 'Still submerged halfway, as before'),
                  q('Nhà không nặng thêm nên các thùng vẫn chìm sâu y như cũ.', 'The house weighs no more, so the drums sit just as deep.'), true]
              ],
              q('Cả ngôi nhà nổi lên cao thêm 1,4 m cùng mặt nước. Nhà không nặng thêm nên các thùng vẫn chỉ cần chìm đúng một nửa như lúc đầu.',
                'The whole house rises 1.4 m with the water surface. Since the house weighs no more, the drums still sit only half submerged.'),
              { svg: figC1, alt: q('Bên trái nước sâu 1,4 m, thùng chìm một nửa. Bên phải nước sâu 2,8 m, vị trí nhà bị che bằng dấu hỏi.', 'On the left, 1.4 m water with drums half under. On the right, 2.8 m water with the house hidden by a question mark.') })
          },
          {
            type: 'chain',
            title: q('Chia nhiều thùng và chừa phần nổi dự trữ', 'Many drums and reserve buoyancy'),
            items: [
              { svg: figMaxLift, alt: q('Một thùng kín 0,2 m³ chìm trong nước có mũi tên đẩy lên tối đa 2 000 N và công thức F_A = d · V.', 'A 0.2 m³ sealed drum in water with an upward arrow up to 2,000 N and F_A = d · V.'),
                text: q('Mỗi thùng kín có F_A = d · V. Giả sử thùng 0,2 m³ nâng tối đa 2 000 N.', 'Each sealed drum obeys F_A = d · V. Suppose a 0.2 m³ drum lifts at most 2,000 N.') },
              { svg: figReserve, alt: altReserve,
                text: q('Thùng phải còn phần nhô trên mặt nước làm phần nổi dự trữ, phòng khi thêm tải hoặc gặp sóng.', 'Part of each drum must stay above water as reserve buoyancy, ready for extra load or waves.') },
              { svg: figLeak, alt: altLeak,
                text: q('Khi một khoang rỗng bị thủng, nước tràn vào chiếm chỗ không khí, làm khoang đó mất sức nâng.', 'When a hollow chamber is punctured, water floods in to replace the air and it loses its lift.') }
            ]
          },
          { type: 'callout', kind: 'myth', text: q('Bơm căng khí vào thùng kín làm lực đẩy mạnh hơn? Sai. Lực đẩy tuỳ thể tích chiếm chỗ của nước, vỏ không nở thì lực đẩy như cũ.', 'Pumping more air into a rigid drum increases lift? False. Lift depends on displaced water volume, so a rigid drum gets no extra lift.') },
          { type: 'callout', kind: 'model', text: q('Các phép tính trong bài lấy g ≈ 10 N/kg và nước ngọt đứng yên d = 10 000 N/m³. Lũ thật có sóng và dòng chảy nên cần dự trữ lớn hơn.', 'Sums here take g ≈ 10 N/kg and still fresh water d = 10,000 N/m³. Real floods have waves and currents, so extra margin is needed.') },
          {
            type: 'check',
            question: mc('p8fh-c2', 'real-world',
              q('Cùng tổng thể tích phao cho một sàn nhà nổi, cách A ghép 20 thùng kín rời nhau, cách B làm một khoang rỗng lớn. Vì sao ngoài đời chọn cách A?',
                'For equal total float volume under a floor, design A uses 20 separate sealed drums and design B uses one big hollow chamber. Why choose design A?'),
              [
                [q('Một thùng thủng thì các thùng khác vẫn nâng nhà', 'If one drum leaks, the rest still hold the house up'),
                  q('Chia nhiều thùng giúp một chỗ thủng không làm mất hết sức nâng.', 'Separate drums keep one hole from taking away all the lift.'), true],
                [q('Nhiều thùng nhỏ tạo lực đẩy mạnh hơn cùng thể tích', 'Many small drums give more upward push for equal volume'),
                  q('Thả hai chai nửa lít buộc chung và một chai một lít vào chậu, bên nào chiếm chỗ của nhiều nước hơn?', 'Drop two half-litre bottles and one one-litre bottle in a tub: which displaces more water?')],
                [q('Nhiều thùng giúp nhà nhẹ hơn khi chưa có đồ', 'Many small drums make the empty house lighter'),
                  q('Càng nhiều vách ngăn thì vỏ nhựa hay vỏ thép càng nhiều. Vậy nhà có nhẹ đi được không?', 'More separate walls mean more plastic or steel casing. Would that make the house lighter?')]
              ],
              q('Khi còn nguyên, cùng thể tích chiếm chỗ của nước thì hai cách nâng mạnh như nhau. Nhưng nếu bị vật trôi đập thủng một chỗ, khoang lớn sẽ ngập hết nước, còn nhiều thùng rời chỉ mất sức nâng của riêng thùng thủng.',
                'While intact, equal displaced water gives equal lift. If floating debris punches a hole, one big chamber floods completely, while separate drums lose only the damaged drum.'),
              { svg: figC2, alt: q('Cách A vẽ sàn đặt trên nhiều thùng nhỏ rời nhau. Cách B vẽ sàn đặt trên một khoang rỗng lớn liền khối.', 'Design A shows a floor on several separate drums. Design B shows a floor on one single big chamber.') })
          },
          {
            type: 'chain',
            title: q('Giữ nhà cân bằng và không bị trôi', 'Keeping the house level and in place'),
            items: [
              { svg: figTilt, alt: q('Các thùng hàng dồn hết về mép trái làm sàn nghiêng hẳn xuống, các thùng bên trái chìm sâu.', 'Crates piled along the left edge tilt the floor down, pushing the left drums deep under water.'),
                text: q('Chất đồ lệch về một mép làm sàn nghiêng hẳn xuống, dìm sâu các thùng bên đó.', 'Piling weight near one edge tips the floor down, pushing the drums on that side deep under water.') },
              { svg: figCurrent, alt: q('Các mũi tên dòng chảy từ trái sang đẩy nhà nổi có xu hướng trôi về bên phải.', 'Current arrows from the left push the floating house sideways toward the right.'),
                text: q('Gặp dòng nước chảy xiết, nhà nổi rất dễ bị cuốn trôi sang chỗ khác nếu không có gì giữ lại.', 'In fast floodwater, a floating house can easily be swept away if nothing holds it back.') },
              { svg: figFreeMove, alt: altFree,
                text: q('Nhưng nhà nổi lại cần tự do nổi lên theo con nước và hạ xuống khi nước rút.', 'Yet a floating house still needs to rise freely with the flood and settle back as water drops.') }
            ]
          },
          { type: 'callout', kind: 'warning', text: q('Ở đâu có lệnh sơ tán thì đi ngay, kể cả nhà mình có nhà nổi. Khi ở gần nước luôn mặc áo phao đúng cỡ, cài chặt khoá.', 'Wherever an evacuation order is given, leave at once, even if you have a floating house. Always wear a fitted, buckled life jacket near water.') },
          { type: 'callout', kind: 'warning', text: q('Con không tự đóng bè bằng thùng hay chai nhựa, không ra gần dòng nước lũ. Chỉ làm thử nghiệm trong chậu nước nông cùng người lớn.', 'Never build a DIY raft from drums or bottles, and stay away from floodwater. Only test models in a shallow basin with an adult.') }
        ]
      },
      summary: {
        figure: { svg: figSummary, alt: q('Bên trái là nhà nổi an toàn còn dự trữ và xếp cân đều. Bên phải là nhà quá tải và nghiêng sàn.', 'On the left, a safe floating house with reserve buoyancy and even load. On the right, an overloaded tilted floor.') },
        keyPoints: [
          { svg: figBalance, alt: altBalance, text: q('Nhà nổi yên khi lực đẩy bằng tổng trọng lượng: F_A = P.', 'A floating house rests when buoyant force equals weight: F_A = P.') },
          { svg: figReserve, alt: altReserve, text: q('Thùng cần phần nổi dự trữ để chịu thêm tải và sóng.', 'Drums need reserve buoyancy for extra loads and waves.') },
          { svg: figLeak, alt: altLeak, text: q('Chia nhiều thùng kín an toàn hơn một khoang rỗng lớn.', 'Many sealed drums are safer than one large hollow chamber.') },
          { svg: figFreeMove, alt: altFree, text: q('Xếp đồ cân bằng, giữ nhà không trôi và theo lệnh sơ tán.', 'Balance loads, keep the house from drifting, follow evacuation orders.') }
        ],
        links: [
          { lesson: 'p8-buoyancy', note: q('Bài này mở rộng bài Lực đẩy Archimedes. Nhà nổi dựa trực tiếp vào F_A = d · V và cân bằng F_A = P.', 'This lesson extends Archimedes’ buoyant force. A floating house relies on F_A = d · V and F_A = P.') },
          { lesson: 'p8-lever', note: q('Xếp đồ nặng lệch về một mép làm sàn nhà nổi bị nghiêng, giống chiếc bập bênh lệch một bên.', 'Heavy loads near one edge tilt the floating floor, just like a lopsided seesaw.') },
          { lesson: 'p8-fluid-pressure', note: q('Khi thùng thủng ở dưới mặt nước, áp suất nước đẩy nước tràn nhanh vào trong khoang.', 'When a drum leaks below the surface, water pressure drives water quickly inside.') }
        ]
      },
      practice: {
        questions: [
          {
            id: 'p8fh-p1', type: 'numeric', kind: 'compute',
            prompt: q('Giả sử sàn và khung nhà nổi nặng 1 200 kg (g ≈ 10 N/kg), nổi yên trong nước ngọt d = 10 000 N/m³. Tổng thể tích phần các thùng chìm dưới nước là bao nhiêu m³?',
              'Suppose a floating house frame has mass 1,200 kg (g ≈ 10 N/kg), resting in fresh water d = 10,000 N/m³. What is the total submerged drum volume, in m³?'),
            figure: { svg: figP1, alt: q('Nhà nổi nặng 1 200 kg đang nổi yên trên nước, phần thể tích chìm ghi dấu hỏi mét khối.', 'A 1,200 kg floating house resting in water, with a question mark in m³ for the submerged volume.') },
            answer: 1.2, tolerance: 0.01, unit: q('m³', 'm³'),
            commonErrors: [
              { value: 0.12, feedback: q('Con lấy thẳng 1 200 kg chia cho 10 000 N/m³ rồi. Con nhớ đổi khối lượng ra trọng lượng trước nhé.', 'You divided 1,200 kg straight by 10,000 N/m³. Remember to change mass into weight first.') },
              { value: 12, feedback: q('Con đếm lại số chữ số 0 khi chia cho 10 000 nhé.', 'Count the zeros again when dividing by 10,000.') },
              { value: 12000, feedback: q('12 000 N là trọng lượng cả nhà. Đề hỏi thể tích phần thùng chìm theo m³.', '12,000 N is the house’s weight. The question asks for submerged volume in m³.') }
            ],
            wrongFeedback: q('Đổi 1 200 kg ra trọng lượng P trước, rồi dùng F_A = P = d · V để tìm V.', 'Turn 1,200 kg into weight P first, then use F_A = P = d · V to find V.'),
            hint: q('1 200 kg nặng bao nhiêu niutơn?', 'How many newtons does 1,200 kg weigh?'),
            explain: q('Trọng lượng nhà là P = 10 · 1 200 = 12 000 N. Khi nổi yên, F_A = P = 12 000 N, nên V = 12 000 : 10 000 = 1,2 m³.',
              'The house weighs P = 10 · 1,200 = 12,000 N. Floating at rest gives F_A = P = 12,000 N, so V = 12,000 / 10,000 = 1.2 m³.')
          },
          mc('p8fh-p2', 'what-if',
            q('Nhà nổi trên nhiều thùng kín đang yên. Giả sử một thùng ở góc phải bị khúc gỗ đập thủng lớn nên nước ngập đầy bên trong, các thùng khác vẫn kín. Nhà đổi thế nào?',
              'A house floats at rest on many sealed drums. Suppose a drifting log punches a hole in one corner drum so water fills it, while the rest stay sealed. How does the house change?'),
            [
              [q('Nổi y như cũ vì vỏ thùng vẫn còn gắn dưới sàn', 'Floats as before since the drum stays under the floor'),
                q('Một chiếc chai rỗng nổi rất tốt, nhưng mở nắp cho nước tràn đầy vào chai thì sao?', 'An empty bottle floats well, yet what happens once water fills it up?')],
              [q('Chìm sâu thêm và nghiêng về phía thùng thủng', 'Sinks deeper and tilts toward the leaking drum'),
                q('Góc có thùng thủng hụt sức nâng nên tụt sâu xuống và kéo sàn nghiêng về phía đó.', 'That corner loses its lift, so it drops deeper and tilts the floor toward it.'), true],
              [q('Chìm thẳng xuống nhưng mặt sàn vẫn giữ phẳng', 'Sinks straight down while the floor stays level'),
                q('Chỗ hụt sức nâng nằm ở đúng một góc sàn chứ có trải đều khắp sàn đâu.', 'The lost lift sits at one corner of the floor, not evenly across it.')],
              [q('Chìm hẳn xuống đáy ngay lập tức', 'Sinks to the bottom at once'),
                q('Vẫn còn nhiều thùng kín khác đang đỡ dưới sàn. Một chiếc hỏng đã làm cả sàn chìm ngay chưa?', 'Many sealed drums still sit under the floor. Does one damaged drum sink the whole floor at once?')]
            ],
            q('Nước tràn đầy vào thùng thủng làm góc phải hụt sức nâng. Sàn chìm sâu hơn và nghiêng về góc phải, nhưng các thùng kín còn lại vẫn giữ nhà chưa chìm hẳn.',
              'Water fills the punctured drum, so the right corner loses lift. The floor sinks deeper and tilts toward that corner, while the remaining sealed drums keep the house afloat.'),
            { svg: figP2, alt: q('Nhà nổi trên năm thùng kín, một khúc gỗ trôi đang lao tới thùng ngoài cùng bên phải kèm dấu hỏi.', 'A floating house on five sealed drums with a drifting log heading toward the far-right drum and a question mark.') }),
          mc('p8fh-p3', 'find-error',
            q('Giả sử bác Tư khiêng thêm 300 kg gạo lên nhà nổi, nhà vẫn nổi yên. Minh nói: “Nước không đổi nên lực đẩy Archimedes vẫn như cũ, chỉ sàn chìm sâu hơn.” Minh sai ở đâu?',
              'Suppose Uncle Tu loads 300 kg more rice onto a floating house, and it stays afloat. Minh says: “The water did not change, so buoyant force stays the same; only the floor sinks deeper.” Where is Minh wrong?'),
            [
              [q('Gạo đặt trên sàn không chạm nước nên sàn không chìm thêm', 'Rice sits on the floor, not in water, so it stays as high'),
                q('Con bước lên một chiếc thuyền nhỏ, chân con không chạm nước nhưng thuyền có chìm thêm không?', 'When you step into a small boat, your feet stay dry, yet does the boat sink deeper?')],
              [q('Khi thùng chìm sâu hơn thì trọng lượng riêng của nước tăng mạnh', 'Going deeper makes the specific weight of fresh water jump'),
                q('Nước ở sát mặt hay sâu thêm một gang tay vẫn là cùng một thứ nước ngọt.', 'Fresh water near the surface and a hand-span deeper is still the same water.')],
              [q('Lực đẩy giảm đi vì phần thùng nhô trên nước nhỏ lại', 'Buoyant force drops because less drum stays above water'),
                q('Khi con ấn quả bóng xuống sâu thêm trong chậu, nước đẩy tay con mạnh lên hay yếu đi?', 'When you push a ball deeper into a basin, does water push your hand harder or weaker?')],
              [q('Thùng chìm thêm, chiếm chỗ của nhiều nước hơn nên lực đẩy tăng', 'Sinking deeper displaces more water, so upward lift grows'),
                q('Thùng chìm sâu hơn thì chiếm chỗ của nhiều nước hơn nên lực đẩy tăng lên.', 'Sinking deeper displaces more water, so the upward push grows.'), true]
            ],
            q('Nước không đổi, nhưng thùng chìm sâu hơn nên chiếm chỗ của nhiều nước hơn. Vì vậy lực đẩy tăng thêm đúng bằng sức nặng của 300 kg gạo.',
              'The water is unchanged, but the drums sit deeper and displace more water. The upward push therefore grows by the weight of the 300 kg of rice.'),
            { svg: figP3, alt: q('Nhà nổi bên trái, hai thùng gạo bên phải có mũi tên đưa lên sàn, phía trên ghi thêm 300 kg.', 'A floating house on the left, two rice crates on the right with an arrow onto the floor, labelled add 300 kg.') }),
          {
            id: 'p8fh-p4', type: 'numeric', kind: 'real-world',
            prompt: q('Giả sử cả nhà, người và gạo nặng 2 700 kg (g ≈ 10 N/kg, d = 10 000 N/m³). Mỗi thùng kín 0,3 m³ chỉ cho chìm tối đa một nửa. Cần ít nhất bao nhiêu thùng?',
              'Suppose house, people and rice total 2,700 kg (g ≈ 10 N/kg, d = 10,000 N/m³). Each 0.3 m³ sealed drum may submerge at most half. At least how many drums are needed?'),
            figure: { svg: figP4, alt: q('Nhà nặng tổng 2 700 kg, bên dưới có khung thùng chưa rõ số lượng. Bên phải là một thùng 0,3 m³ chìm một nửa.', 'A house with total mass 2,700 kg over unknown drums. On the right is one 0.3 m³ drum submerged halfway.') },
            answer: 18, tolerance: 0, unit: q('thùng', 'drums'),
            commonErrors: [
              { value: 9, feedback: q('Với 9 thùng thì mọi thùng đều chìm ngập hết, không còn phần nhô dự trữ nào. Con xem lại giới hạn độ chìm nhé.', 'With 9 drums every drum sits fully under water, leaving no reserve. Check the depth limit.') },
              { value: 36, feedback: q('Con nhân đôi hai lần rồi. Thử tính lại xem một thùng chìm nửa nâng được bao nhiêu kg.', 'You doubled twice. Recheck how many kg one half-submerged drum can hold.') },
              { value: 90, feedback: q('Số này lớn gấp mười lần mức cần có. Con kiểm lại dấu phẩy khi chia thể tích nhé.', 'That is ten times too large. Check the decimal place when you divide the volumes.') }
            ],
            wrongFeedback: q('Con đã tính tổng thể tích nước cần chiếm chỗ và chừa lại nửa thùng nhô trên nước chưa?', 'Have you found the water volume to displace and kept half of each drum above water?'),
            hint: q('Mỗi thùng chỉ được chìm tối đa một nửa. Con đã trừ phần phải nhô trên mặt nước chưa?', 'At most half of each drum may sit under water. Did you leave out the dry top half?'),
            explain: q('Nhà nặng P = 27 000 N nên cần chiếm chỗ V = 27 000 : 10 000 = 2,7 m³ nước. Mỗi thùng chỉ cho chìm 0,3 : 2 = 0,15 m³, nên cần 2,7 : 0,15 = 18 thùng.',
              'Weight is P = 27,000 N, needing V = 27,000 / 10,000 = 2.7 m³ of water displaced. Each drum may submerge 0.3 / 2 = 0.15 m³, so 2.7 / 0.15 = 18 drums are needed.')
          },
          mc('p8fh-p5', 'connect',
            q('Nối với bài Đòn bẩy. Trên sàn nhà nổi rộng, gia đình cần xếp hai thùng gạo rất nặng và một tủ đồ nặng. Xếp thế nào để sàn giữ phẳng, không bị nghiêng sâu một bên?',
              'Link to the Lever lesson. On a wide floating floor, a family must place two heavy rice bins and one heavy cabinet. How should they arrange them so the floor stays level?'),
            [
              [q('Dồn cả ba vật sát mép trái cho rộng lối đi giữa nhà', 'Put all three along the left edge to clear the walkway'),
                q('Con tưởng tượng chiếc bập bênh có ba người cùng ngồi dồn hẳn về một đầu.', 'Picture a seesaw with three people all sitting together at one end.')],
              [q('Xếp cả ba vật sát mép phải, ngay cạnh cửa ra vào', 'Stack all three on the right edge near the front door'),
                q('Toàn bộ đồ nặng vẫn dồn hết sang mép phải. Mép phải và mép trái có chia đều sức nặng không?', 'All the heavy load still piles on the right edge. Do both sides share the weight evenly?')],
              [q('Đặt vật nặng ở giữa hoặc chia đều sang hai bên sàn', 'Put heavy loads in the middle or evenly on both sides'),
                q('Xếp cân hai bên giúp mọi thùng chia đều sức nặng nên sàn giữ phẳng.', 'Balancing both sides lets every drum share the load so the floor stays level.'), true],
              [q('Chồng cả ba vật lên nhau tại một góc của sàn nhà', 'Pile all three on top of each other in one corner'),
                q('Dồn hết đồ nặng lên một góc vừa làm góc đó chúi xuống vừa dễ đổ chồng đồ.', 'Piling all heavy items in one corner tips that corner down and risks toppling.')]
            ],
            q('Giống chiếc bập bênh trong bài Đòn bẩy, đặt vật nặng lệch xa giữa sẽ làm sàn nghiêng xuống bên đó. Đặt vật nặng vào giữa hoặc cân hai bên giúp sàn giữ phẳng.',
              'Like a seesaw in the Lever lesson, placing heavy loads off-centre tips the floor down on that side. Placing them in the middle or evenly on both sides keeps it level.'),
            { svg: figP5, alt: q('Sàn nhà nổi đặt trên sáu thùng, phía trên là ba kiện đồ nặng đang chờ xếp kèm dấu hỏi.', 'A floating floor on six drums with three heavy crates waiting above and a question mark.') }),
          {
            id: 'p8fh-p6', type: 'order', kind: 'explain',
            prompt: q('Có tin lũ sắp về. Người lớn chuẩn bị sàn nhà nổi còn con ghi sổ theo dõi. Xếp bốn việc sau theo đúng thứ tự.',
              'A flood warning arrives. Adults prepare the floating floor while you keep notes. Put these four steps in the right order.'),
            figure: { svg: figP6, alt: q('Bốn ô đánh số 1, 2, 3, 4 nối với nhau bằng mũi tên theo hàng ngang.', 'Four boxes numbered 1, 2, 3, 4 joined by arrows in a row.') },
            items: [
              { text: q('Xem lại từng thùng phuy dưới sàn để phát hiện thùng thủng hay hở nắp', 'Check every drum under the floor to spot any leak or loose cap') },
              { text: q('Thay chiếc thùng hỏng vừa tìm thấy bằng thùng kín mới rồi mới chất đồ', 'Replace the damaged drum just found with a sealed one before loading') },
              { text: q('Chuyển các bao gạo nặng vào giữa sàn, rồi xếp đồ nhẹ cân hai bên', 'Place heavy rice sacks in the middle, then balance lighter goods on both sides') },
              { text: q('Khi nước lên làm sàn nổi, nhìn mực nước trên thùng xem còn đủ phần nhô dự trữ', 'Once floodwater lifts the floor, check the waterline on the drums for enough reserve') }
            ],
            wrongFeedback: q('Con nghĩ xem việc nào phải làm xong trước thì mới làm tiếp được việc sau.', 'Think about which job must finish before the next one can even be done.'),
            hint: q('Nếu đã chất đầy gạo lên sàn rồi thì có dễ chui xuống thay thùng hỏng nữa không?', 'Once heavy sacks fill the floor, is it easy to crawl under and swap a broken drum?'),
            explain: q('Phải kiểm từng thùng trước mới biết chiếc nào hỏng mà thay. Thay xong thùng mới chất đồ nặng vào giữa, rồi khi nước lên mới nhìn vạch nước trên thùng để xem còn đủ phần dự trữ không.',
              'You must inspect the drums first to know which one to replace. Finish replacing before loading heavy sacks, and only once the floor floats can you check the waterline for reserve buoyancy.')
          }
        ]
      },
      apply: {
        intro: q('Ba tình huống trong mùa lũ. Các tình huống và tên người đều là giả sử.', 'Three flood-season situations. The situations and names are made up.'),
        questions: [
          mc('p8fh-a1', 'real-world',
            q('Hôm qua, mặt nước ngang vạch sơn đỏ trên các thùng nhà nổi. Sáng nay lũ rút đi 0,5 m, nhà vẫn nổi không chạm đất, nhưng vạch đỏ đã chìm hẳn dưới nước. Chuyện gì chắc chắn đã xảy ra?',
              'Yesterday the waterline sat right on the red paint mark on the drums. Today the flood dropped by 0.5 m and the house still floats clear of the ground, yet the red mark is now under water. What must have happened?'),
            [
              [q('Nhà nặng thêm hoặc đã có thùng bị nước tràn vào', 'The house got heavier or a drum took in water'),
                q('Vạch sơn chìm sâu hơn nghĩa là các thùng còn lại phải ngập nhiều hơn để nâng nhà.', 'A submerged mark means the intact drums must sit deeper to hold up the house.'), true],
              [q('Nước lũ rút thấp làm lực đẩy của nước yếu hẳn đi', 'Lower floodwater made the water’s push much weaker'),
                q('Cái ca nhựa nổi trong chậu nước cạn có chìm sâu hơn khi nổi trong bể sâu không?', 'Does a plastic cup float any deeper in a shallow basin than in a deep tub?')],
              [q('Nước rút kéo mặt sàn tụt xuống nhanh hơn mặt nước', 'Receding water pulled the floor down faster than water'),
                q('Khi nước rút êm, cả nhà hạ cùng mặt nước chứ không bị kéo tụt sâu thêm vào nước.', 'As water drops calmly, the house lowers with the surface rather than plunging deeper.')],
              [q('Nước rút qua đêm làm vỏ thùng phuy co nhỏ hẳn', 'Cool night water made the drums shrink'),
                q('Thùng nhựa hay thép có co nhỏ rõ rệt đến mức vạch sơn chìm hẳn chỉ sau một đêm không?', 'Would plastic or steel drums shrink enough overnight to submerge a paint mark?')]
            ],
            q('Khi nhà vẫn nổi tự do, mực lũ rút không làm thùng chìm sâu thêm. Vạch sơn chìm xuống là dấu hiệu nhà đã nặng thêm hoặc có thùng bị rò nước nên cần kiểm tra ngay.',
              'While floating freely, dropping floodwater does not push drums deeper. A submerged paint mark warns that the house became heavier or a drum leaked, so check it right away.'),
            { svg: figA1, alt: q('Bên trái là hôm qua, vạch sơn đỏ trên thùng nằm ngay mặt nước. Bên phải là sáng nay, mực nước thấp hơn nhưng vạch đỏ đã chìm dưới mặt nước, kèm dấu hỏi.', 'On the left, yesterday, the red mark on the drum sits at the waterline. On the right, today, the water is lower yet the red mark is below the waterline, with a question mark.') }),
          mc('p8fh-a2', 'real-world',
            q('Vùng lũ có nước dâng cao vài mét và chảy xiết. Để giữ nhà nổi không bị cuốn trôi mà vẫn lên xuống tự do theo mực nước, cách nào hợp lí nhất?',
              'In a flood area where water rises several metres and flows fast, which way best stops a floating house from drifting while letting it move freely up and down?'),
            [
              [q('Buộc dây ngắn thật căng từ sàn nhà vào gốc cây gần đó', 'Tie a short tight rope from the floor to a nearby tree'),
                q('Nước dâng cao quá gốc cây mà sợi dây ngắn đã căng hết cỡ, dây sẽ kéo sàn đi đâu?', 'When water rises past the tree and the short rope pulls tight, what does it do to the floor?')],
              [q('Đóng cột chắc xuyên qua vòng trượt gắn ở khung nhà', 'Drive sturdy poles through sliding rings on the frame'),
                q('Cột chặn nhà khỏi trôi ngang, còn vòng trượt cho sàn lên xuống theo con nước.', 'The poles stop sideways drift while the rings let the floor rise and fall with the water.'), true],
              [q('Chất nhiều bao cát lên sàn để nhà nặng khỏi bị trôi', 'Pile heavy sandbags on the floor so it will not drift'),
                q('Chất thêm mấy bao cát nặng lên chiếc bè đang nổi, bè sẽ nổi cao hơn hay chìm sâu hơn?', 'Pile heavy sandbags onto a floating raft: does it ride higher or sink deeper?')],
              [q('Đóng đinh gắn chặt khung sàn vào bốn chiếc cột gỗ', 'Nail the floor frame straight onto four wooden posts'),
                q('Sàn bị đóng chặt ở một chỗ thì khi nước dâng cao qua sàn, nhà có lên theo được không?', 'If the floor is nailed at one height, can the house rise when floodwater climbs above it?')]
            ],
            q('Ở Tân Hoá, người dân chôn những chiếc cọc cao bên hông nhà xuyên qua vòng giữ ở khung sàn. Nhờ vậy nhà không bị cuốn trôi mà vẫn nổi lên, hạ xuống êm theo con nước.',
              'In Tan Hoa, families drive tall poles beside the house through guide rings on the frame. That stops sideways drift while letting the house rise and fall smoothly with the water.'),
            { svg: figA2, alt: q('Nhà nổi trên dòng nước chảy xiết đứng cạnh một chiếc cột cao bên phải, khoảng giữa có dấu hỏi.', 'A floating house in fast water next to a tall pole on the right, with a question mark between them.') }),
          {
            id: 'p8fh-a3', type: 'open', kind: 'explain',
            prompt: q('Xã vừa báo lệnh sơ tán vì lũ chảy xiết. Em con hỏi: “Có nhà nổi rồi, ở lại được không? Em tự ghép chai làm bè chơi nhé?” Con nói với em và dặn chuẩn bị nhà nổi thế nào?',
              'Authorities just ordered evacuation for a fast flood. Your sibling asks: “With a floating house, can we stay? Can I tie bottles into a raft?” What do you tell your sibling and advise for the house?'),
            figure: { svg: figA3, alt: q('Nhà nổi bên trái, biển cảnh báo lũ, áo phao màu cam và mũi tên xanh chỉ lên vùng đất cao bên phải.', 'A floating house on the left, a flood warning sign, an orange life jacket and a green arrow to high ground on the right.') },
            points: [
              q('Ở đâu có lệnh sơ tán thì đi ngay, kể cả nhà có nhà nổi; mặc áo phao gần nước.', 'Follow evacuation orders right away even with a floating house; wear a life jacket near water.'),
              q('Nhắc em không tự làm bè, không ra nước lũ vì dòng chảy rất nguy hiểm.', 'Tell the sibling never to build a raft or enter floodwater because currents are dangerous.'),
              q('Chuẩn bị nhà nổi: xem thùng còn kín, xếp đồ cân, chừa phần dự trữ, giữ nhà.', 'Prepare the house: check sealed drums, balance loads, keep reserve buoyancy, check mooring.')
            ],
            model: q('Em ơi, có lệnh sơ tán thì cả nhà đi ngay, dù mình có nhà nổi, và nhớ mặc áo phao nhé. Em đừng tự làm bè hay ra sân ngập, nước chảy nguy hiểm lắm. Với nhà nổi, người lớn kiểm thùng kín, xếp đồ cân, chừa phần dự trữ và kiểm chỗ giữ nhà.',
              'Hey, when an evacuation order comes, we leave right away even with a floating house, and wear life jackets. Don’t make a raft or enter floodwater. For the house, adults check sealed drums, balance loads, keep reserve buoyancy, and check the mooring.'),
            explain: q('Nơi nước lặng, người dân có thể trú trên nhà nổi, nhưng ở đâu có lệnh sơ tán thì phải đi ngay. Không bao giờ tự đóng bè hay ra chỗ nước lũ.',
              'Where floodwater is calm, people may stay on floating houses, but whenever an evacuation order is given, leave at once. Never build a DIY raft or enter floodwater.')
          }
        ],
        mission: q('Cùng người lớn đặt một hộp nhựa kín vào chậu nước nông. Con đặt lần lượt từng viên sỏi hoặc đồng xu vào giữa hộp, rồi thử dồn hết sang một mép và quan sát hộp chìm sâu thêm hay bị nghiêng thế nào. Không thử ở ao hồ hay chỗ nước sâu.',
          'With an adult, float a sealed plastic box in a shallow basin of water. Place pebbles or coins one by one in the middle, then move them to one edge, and watch how the box sinks deeper or tilts. Never test in ponds or deep water.')
      },
      review: {
        cards: [
          { id: 'p8fh-r1', front: q('Khi nhà nổi đang nổi yên, lực đẩy Archimedes và trọng lượng nhà quan hệ thế nào?', 'When a floating house rests on water, how do buoyant force and weight compare?'),
            back: q('Bằng nhau (F_A = P). Chất thêm đồ thì nhà nặng hơn, thùng chìm sâu thêm tới khi lực đẩy lại bằng trọng lượng.', 'They are equal (F_A = P). Adding load makes the house heavier, so the drums sink deeper until lift matches weight again.') },
          { id: 'p8fh-r2', front: q('Vì sao nhà nổi phải chừa phần nổi dự trữ trên các thùng phuy?', 'Why must a floating house keep reserve buoyancy on its drums?'),
            back: q('Để khi thêm người, thêm đồ hoặc gặp sóng, mặt sàn vẫn cao hơn mặt nước, không bị ngập.', 'So that extra people, goods or waves do not push the floor under water.') },
          { id: 'p8fh-r3', front: q('Vì sao nhiều thùng kín rời nhau an toàn hơn một khoang rỗng lớn?', 'Why are many separate sealed drums safer than one large hollow chamber?'),
            back: q('Nếu một thùng bị thủng và mất sức nâng, các thùng kín còn lại vẫn giữ được nhà nổi.', 'If one drum leaks and loses its lift, the remaining sealed drums still hold up the house.') },
          { id: 'p8fh-r4', front: q('Xếp đồ và giữ nhà nổi thế nào để sàn không nghiêng và không trôi?', 'How should you load and moor a floating house so it stays level and does not drift?'),
            back: q('Xếp đồ nặng ở giữa hoặc chia đều hai bên; giữ nhà bằng cột vòng trượt hoặc dây đủ chùng để sàn lên xuống theo con nước.', 'Put heavy loads near the middle or evenly on both sides; use poles with sliding rings or slack lines so the floor rises and falls with the water.') },
          { id: 'p8fh-r5', front: q('Cần nhớ nguyên tắc an toàn nào khi có lũ lớn dù đã có nhà nổi?', 'What flood safety rules still apply even with a floating house?'),
            back: q('Ở đâu có lệnh sơ tán thì đi ngay, kể cả khi có nhà nổi. Luôn mặc áo phao đúng cỡ, không tự làm bè và không ra gần nước lũ.', 'Leave right away wherever evacuation is ordered, even with a floating house. Wear a fitted life jacket, never build a raft, and stay away from floodwater.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
