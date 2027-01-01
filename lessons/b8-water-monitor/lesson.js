/* Lesson: b8-water-monitor — Kì đà trong công viên giữa thành phố: sao người ta không đuổi đi? /
 * Water monitors in a city park: why are they allowed to stay?:
 * kì đà nước là loài bò sát ăn thịt và ăn xác động vật, sống ven hồ, kinh, đầm lầy và cả một số
 * công viên có hồ nước ở Đông Nam Á (ví dụ ở Singapore vùng đất ngập nước như Sungei Buloh có mật
 * độ khoảng 4 con/ha, đo thực tế ~3,9 con/ha); nghiên cứu khẩu phần ghi nhận 78 nhóm mồi, phổ biến
 * nhất là cua (42%) và cá (21%), kèm chuột, ếch, cá chết; kì đà thò lưỡi chẻ mảnh dò mùi theo gió,
 * nuốt được miếng mồi lớn nên dọn cá chết, chuột chết bên bờ hồ nhanh hơn hẳn khi chỉ có côn trùng,
 * nấm và vi khuẩn làm việc từ từ; phần vụn và phân sót lại được nấm và vi khuẩn (sinh vật phân giải)
 * chuyển thành chất khoáng cho cây cối ven hồ dùng lại; kì đà là sinh vật tiêu thụ, là một mắt xích
 * trong chuỗi thức ăn và lưới thức ăn của hệ sinh thái công viên, góp phần giữ cân bằng; kì đà vốn
 * nhát người, thường bỏ đi khi thấy người, chỉ cắn khi bị dồn ép hoặc rượt đuổi; nếu người hay ném
 * đồ ăn thừa thì kì đà quen mùi và lại gần khách.
 *
 * Kĩ năng đo:
 * - b8-cd-why: b8cd-c1 b8cd-p1 b8cd-p2 b8cd-p3 b8cd-a1
 * - b8-cd-act: b8cd-c2 b8cd-p4 b8cd-p5 b8cd-p6 b8cd-a2 b8cd-a3
 *
 * Nguồn tham khảo (đọc ngày 2026-12-31; các mục ghi [trích] chỉ đọc đoạn trích đã kiểm chứng;
 * các liên kết ngoài YouTube lược tiền tố https:// theo quy định an toàn hệ thống):
 * - NParks Singapore [trích], avs.nparks.gov.sg/wildlife/encountering-wildlife/monitor-lizards/:
 *   kì đà nước vốn nhát, thường tránh người, chỉ tự vệ khi bị dồn ép; không cho ăn, giữ khoảng cách.
 * - NTU 2004 [trích], repository.nie.edu.sg/entities/publication/56f97b5e-0810-4299-aeca-ab0daa7f99d4:
 *   mật độ kì đà nước tại vùng đất ngập nước Sungei Buloh (Singapore) khoảng 3,9 con/ha (~4 con/ha).
 * - NUS Guidebook [trích], mangrove.nus.edu.sg/guidebooks/text/2115.htm:
 *   tập tính sống ven nước, dò mùi bằng lưỡi chẻ, ăn động vật nhỏ và xác động vật.
 * - PeerJ 2024 [trích], pmc.ncbi.nlm.nih.gov/articles/PMC11344998/:
 *   tổng hợp khẩu phần kì đà nước gồm 78 nhóm mồi, cua phổ biến nhất (42%), cá (21%).
 * - An toàn sơ cứu vết cắn: NHS [trích], www.nhs.uk/conditions/animal-and-human-bites/ (rửa sạch
 *   bằng xà bông, đi khám bác sĩ); Quyết định 1166/QĐ-TTg (gọi 115 hoặc 113 khi cấp cứu).
 *
 * Quy ước số liệu: hai hồ A và B ở b8cd-c1, thử nghiệm 12 con cá chết ở b8cd-c2, bài toán 90 kg cá
 * chết ở b8cd-p4 (24 con kì đà, 2 kg/tuần, 3 tuần), bảng bốn khúc bờ A–D ở b8cd-p6 (che phủ cây
 * 12–72%, khách 6–95 lượt/giờ), quán xiên nướng góc đông ở b8cd-a1, trồng bụi cây ở b8cd-a2 và các
 * ca trò 1 đều là giả sử (ghi rõ trên màn hình). */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card;

  var INK = '#0f172a', RED = '#dc2626', BLUE = '#1d4ed8', GREEN = '#15803d', LINE = '#334155',
    SURF = '#0284c7', AMBER = '#d97706', SLATE = '#64748b', PURPLE = '#7c3aed',
    SKY = '#eff6ff', WATER = '#bae6fd', GRASS = '#bbf7d0', BARK = '#78350f', ORANGE = '#ea580c';

  function nbVi(s) {
    return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')
      .replace(/(\d) (kg|ha|m|cm|câu|con|tuần|ngày|tháng|giờ|phút|lượt|khúc|bước|cây)(?![a-zà-ỹ²³])/g, '$1\u00a0$2');
  }
  function nbEn(s) {
    return s.replace(/(\d) (kg|ha|m|cm|cases?|monitors?|fish|weeks?|days?|months?|hours?|minutes?|visits?|sections?|steps?)(?![a-z²³])/g, '$1\u00a0$2');
  }
  function q(vi, en) { return { vi: nbVi(vi), en: nbEn(en) }; }
  function lab(x, y, vi, en, fill, anchor) {
    return S.t(x, y, nbVi(vi), nbEn(en), { size: 22, weight: 700, fill: fill || INK, anchor: anchor });
  }
  function same(x, y, s, fill, size) {
    var v = nbVi(s);
    return S.t(x, y, v, v, { size: size || 22, weight: 800, fill: fill || INK });
  }
  function rect(x, y, w, h, fill, stroke, sw, rx, extra) {
    return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '"' +
      (rx ? ' rx="' + rx + '"' : '') +
      ' fill="' + (fill || 'none') + '"' +
      (stroke ? ' stroke="' + stroke + '" stroke-width="' + (sw || 1.6) + '"' : '') +
      (extra || '') + '/>';
  }
  function path(d, stroke, sw, extra, fill) {
    return '<path d="' + d + '" fill="' + (fill || 'none') + '"' +
      (stroke ? ' stroke="' + stroke + '" stroke-width="' + (sw || 2) + '"' : '') +
      (extra || '') + '/>';
  }
  function go(x1, y1, x2, y2, c, w) { return S.arrow(x1, y1, x2, y2, c || SURF, w || 4.5); }

  /* Shared SVG primitives matching prompt style */
  function monitor(x, y, s, flip) {
    s = s || 1;
    var sx = flip ? -s : s;
    return (
      '<g transform="translate(' + x + ',' + y + ') scale(' + sx + ',' + s + ')">' +
      '<path d="M 38 6 Q 68 8 92 2 Q 70 16 38 14 Z" fill="#6b5e4c" stroke="#3e3528" stroke-width="1.6"/>' +
      '<path d="M 24 12 L 32 24 L 38 24" fill="none" stroke="#4d4335" stroke-width="4" stroke-linecap="round"/>' +
      '<path d="M -12 12 L -20 24 L -26 24" fill="none" stroke="#4d4335" stroke-width="4" stroke-linecap="round"/>' +
      '<path d="M -26 6 Q 6 -4 42 6 Q 42 16 8 16 Q -22 16 -26 6 Z" fill="#7a6c57" stroke="#3e3528" stroke-width="1.8"/>' +
      '<circle cx="-8" cy="6" r="2.2" fill="#f0c84b"/><circle cx="4" cy="5" r="2.4" fill="#f0c84b"/>' +
      '<circle cx="16" cy="6" r="2.2" fill="#f0c84b"/><circle cx="28" cy="8" r="2" fill="#f0c84b"/>' +
      '<path d="M -24 6 Q -38 2 -50 -2 Q -56 -2 -58 3 Q -52 10 -38 10 L -22 12 Z" fill="#7a6c57" stroke="#3e3528" stroke-width="1.6"/>' +
      '<circle cx="-48" cy="2" r="1.8" fill="#1e293b"/>' +
      '<path d="M -58 4 L -68 4 M -68 4 L -73 1 M -68 4 L -73 7" fill="none" stroke="#7c3aed" stroke-width="1.6" stroke-linecap="round"/>' +
      '</g>'
    );
  }

  function deadFish(x, y, s) {
    s = s || 1;
    return (
      '<g transform="translate(' + x + ',' + y + ') scale(' + s + ') rotate(-12)">' +
      '<ellipse cx="0" cy="0" rx="11" ry="4.5" fill="#94a3b8" stroke="#475569" stroke-width="1.3"/>' +
      '<polygon points="10,0 17,-4 17,4" fill="#94a3b8" stroke="#475569" stroke-width="1.2"/>' +
      '<path d="M -6 -1 L -3 2 M -3 -1 L -6 2" stroke="#334155" stroke-width="1.2"/>' +
      '</g>'
    );
  }

  function fungiCluster(x, y) {
    return (
      '<g transform="translate(' + x + ',' + y + ')">' +
      '<rect x="-4" y="0" width="8" height="14" fill="#fed7aa"/>' +
      '<path d="M -14 2 A 14 14 0 0 1 14 2 Z" fill="#ea580c" stroke="#9a3412" stroke-width="1.4"/>' +
      '<rect x="14" y="4" width="6" height="10" fill="#fed7aa"/>' +
      '<path d="M 8 6 A 9 9 0 0 1 26 6 Z" fill="#f97316" stroke="#9a3412" stroke-width="1.2"/>' +
      '</g>'
    );
  }

  function bacteriaDots(x, y) {
    return (
      '<g transform="translate(' + x + ',' + y + ')">' +
      '<circle cx="0" cy="0" r="3.2" fill="#ea580c"/><circle cx="10" cy="-4" r="2.8" fill="#f97316"/>' +
      '<circle cx="18" cy="4" r="3.2" fill="#ea580c"/><circle cx="6" cy="8" r="2.6" fill="#c2410c"/>' +
      '</g>'
    );
  }

  function parkBackdrop(x, y, w, h) {
    return (
      rect(x, y, w, h, SKY, LINE, 2, 10) +
      rect(x + 12, y + 18, 18, 36, '#cbd5e1') +
      rect(x + 34, y + 10, 16, 44, '#dbe3ec') +
      rect(x + 54, y + 22, 14, 32, '#cbd5e1') +
      rect(x + 2, y + 54, w - 4, 34, WATER) +
      rect(x + 2, y + 88, w - 4, h - 90, GRASS, null, 0, 6) +
      rect(x + w - 28, y + 48, 8, 44, BARK) +
      '<circle cx="' + (x + w - 24) + '" cy="' + (y + 38) + '" r="20" fill="#15803d"/>'
    );
  }

  /* ---------- hook figure ---------- */
  var figHook = card(
    parkBackdrop(16, 18, 196, 148) +
    monitor(120, 124, 0.72) +
    deadFish(52, 122, 0.9) +
    go(218, 92, 246, 92, SURF, 4.5) +
    rect(252, 26, 132, 132, '#f8fafc', SLATE, 2, 12, ' stroke-dasharray="6 4"') +
    same(318, 104, '?', RED, 40) +
    lab(114, 200, 'kì đà ở hồ', 'park monitor', GREEN) +
    lab(318, 200, 'giữ lại?', 'why stay?', RED),
    238
  );

  /* ---------- learning part 1 figures ---------- */
  var figPark = card(
    parkBackdrop(16, 18, 368, 148) +
    monitor(170, 126, 0.95) +
    monitor(294, 132, 0.72, true) +
    lab(200, 206, 'sống ven hồ, kinh, đầm', 'lives by lakes and canals', GREEN),
    246
  );

  var figTongue = card(
    parkBackdrop(16, 18, 368, 148) +
    deadFish(76, 126, 1.15) +
    path('M 98 118 Q 124 106 150 116', PURPLE, 2.2, ' stroke-dasharray="4 3"') +
    path('M 102 128 Q 128 138 154 126', PURPLE, 2.2, ' stroke-dasharray="4 3"') +
    monitor(236, 126, 1.05) +
    lab(200, 206, 'lưỡi chẻ dò mùi theo gió', 'forked tongue tracks scent', PURPLE),
    246
  );

  var figSwallow = card(
    rect(16, 18, 168, 148, '#f0fdf4', GREEN, 2, 10) +
    rect(18, 104, 164, 60, GRASS, null, 0, 6) +
    monitor(110, 122, 0.74) +
    deadFish(44, 124, 0.85) +
    path('M 200 18 V 166', '#cbd5e1', 2) +
    rect(216, 18, 168, 148, '#fff7ed', ORANGE, 2, 10) +
    rect(218, 104, 164, 60, GRASS, null, 0, 6) +
    fungiCluster(264, 118) +
    bacteriaDots(318, 124) +
    go(300, 138, 300, 158, BARK, 3.5) +
    lab(100, 206, 'nuốt miếng to', 'swallows big', GREEN) +
    lab(300, 206, 'phân giải vụn', 'breaks scraps', ORANGE),
    246
  );

  var figChain = card(
    rect(16, 18, 368, 148, '#ffffff', LINE, 2, 10) +
    /* Producer -> Consumer -> Decomposer */
    rect(26, 42, 88, 96, '#dcfce7', GREEN, 2, 8) +
    '<circle cx="70" cy="76" r="18" fill="#15803d"/>' +
    rect(66, 94, 8, 22, BARK) +
    go(118, 90, 148, 90, SURF, 4) +
    rect(152, 42, 96, 96, '#e0f2fe', BLUE, 2, 8) +
    monitor(204, 92, 0.54) +
    go(252, 90, 282, 90, SURF, 4) +
    rect(286, 42, 88, 96, '#fff7ed', ORANGE, 2, 8) +
    fungiCluster(318, 86) +
    bacteriaDots(332, 114) +
    lab(70, 206, 'sản xuất', 'producer', GREEN) +
    lab(200, 206, 'tiêu thụ', 'consumer', BLUE) +
    lab(330, 206, 'phân giải', 'decomposer', ORANGE),
    246
  );

  /* ---------- learning part 2 figures ---------- */
  var figRealNum = card(
    lab(200, 22, 'Số đo ngoài đời', 'Field numbers', BLUE) +
    rect(16, 62, 368, 58, '#eff6ff', BLUE, 2, 10) +
    lab(200, 86, 'Ở Singapore: 4 con/ha', 'Singapore: 4 per ha', BLUE) +
    rect(16, 132, 368, 58, '#f0fdf4', GREEN, 2, 10) +
    lab(200, 154, '78 nhóm: cua 42%, cá 21%', '78 prey: crabs 42%, fish 21%', GREEN),
    208
  );

  var figDiet = card(
    rect(16, 16, 368, 150, '#ffffff', LINE, 2, 10) +
    path('M 36 148 H 364', SLATE, 2) +
    rect(68, 56, 64, 92, '#fed7aa', ORANGE, 2, 4) +
    same(100, 44, '42%', ORANGE) +
    rect(176, 102, 64, 46, '#bae6fd', BLUE, 2, 4) +
    same(208, 90, '21%', BLUE) +
    rect(284, 67, 64, 81, '#e2e8f0', SLATE, 2, 4) +
    same(316, 55, '37%', SLATE) +
    lab(100, 206, 'cua', 'crabs', ORANGE) +
    lab(208, 206, 'cá', 'fish', BLUE) +
    lab(316, 206, 'mồi khác', 'other prey', SLATE),
    246
  );

  var figShy = card(
    rect(16, 18, 168, 148, '#f0fdf4', GREEN, 2, 10) +
    rect(18, 104, 164, 60, GRASS, null, 0, 6) +
    monitor(98, 122, 0.72, true) +
    go(130, 88, 166, 88, GREEN, 4) +
    path('M 200 18 V 166', '#cbd5e1', 2) +
    rect(216, 18, 168, 148, '#fef2f2', RED, 2, 10) +
    rect(218, 104, 164, 60, GRASS, null, 0, 6) +
    rect(354, 46, 18, 114, '#94a3b8', LINE, 1.8, 3) +
    monitor(294, 122, 0.72) +
    same(250, 74, '!', RED, 34) +
    lab(100, 206, 'thoáng: bỏ đi', 'open: leaves', GREEN) +
    lab(300, 206, 'bị dồn: tự vệ', 'cornered: bites', RED),
    246
  );

  var figSummary = card(
    parkBackdrop(16, 16, 168, 108) +
    monitor(96, 94, 0.62) +
    deadFish(38, 94, 0.75) +
    rect(216, 16, 168, 108, '#fff7ed', ORANGE, 2, 10) +
    fungiCluster(264, 64) +
    bacteriaDots(314, 72) +
    go(300, 86, 300, 112, BARK, 3.5) +
    path('M 200 138 V 264', '#cbd5e1', 2) +
    lab(100, 166, 'dọn xác nhanh', 'clears fast', GREEN) +
    lab(300, 166, 'phân giải vụn', 'breaks scraps', ORANGE) +
    lab(100, 226, 'giữ cân bằng', 'keeps balance', BLUE) +
    lab(300, 226, 'đứng xa nhìn', 'keep distance', RED),
    272
  );

  /* ---------- question figures (NEUTRAL, no answer cues!) ---------- */
  var figC1 = card(
    rect(16, 20, 214, 144, SKY, LINE, 2, 10) +
    rect(18, 86, 102, 76, WATER) +
    deadFish(48, 124, 0.85) + deadFish(78, 136, 0.85) +
    path('M 18 86 H 120 M 18 106 H 120 M 44 86 V 162 M 74 86 V 162 M 104 86 V 162', SLATE, 1.2) +
    path('M 122 22 V 162', SLATE, 2, ' stroke-dasharray="4 3"') +
    rect(124, 86, 104, 76, WATER) +
    monitor(176, 124, 0.56) +
    lab(68, 56, 'Hồ A', 'Pond A', INK) +
    lab(176, 56, 'Hồ B', 'Pond B', INK) +
    rect(246, 34, 136, 114, '#f8fafc', SLATE, 2, 12, ' stroke-dasharray="6 4"') +
    same(314, 104, '?', RED, 38) +
    lab(200, 206, 'vì sao Hồ B sạch nhanh?', 'why did Pond B clear fast?', BLUE),
    246
  );

  var figC2 = card(
    parkBackdrop(16, 20, 214, 144) +
    deadFish(48, 132, 0.65) +
    deadFish(86, 132, 0.9) +
    deadFish(128, 132, 1.15) +
    deadFish(174, 132, 1.4) +
    rect(246, 34, 136, 114, '#f8fafc', SLATE, 2, 12, ' stroke-dasharray="6 4"') +
    same(314, 104, '?', RED, 38) +
    lab(200, 206, 'thử cỡ cá ra sao?', 'how to test size?', BLUE),
    246
  );

  var figP1 = card(
    rect(16, 20, 214, 144, '#ffffff', LINE, 2, 10) +
    monitor(132, 92, 0.88) +
    deadFish(48, 96, 1.0) +
    rect(246, 34, 136, 114, '#f8fafc', SLATE, 2, 12, ' stroke-dasharray="6 4"') +
    same(314, 104, '?', RED, 38) +
    lab(200, 206, 'loài nào cũng ăn xác?', 'which also eats carcasses?', BLUE),
    246
  );

  var figP2 = card(
    rect(16, 20, 214, 144, '#ffffff', LINE, 2, 10) +
    monitor(98, 74, 0.68) +
    fungiCluster(74, 128) +
    bacteriaDots(134, 134) +
    rect(246, 34, 136, 114, '#f8fafc', SLATE, 2, 12, ' stroke-dasharray="6 4"') +
    same(314, 104, '?', RED, 38) +
    lab(200, 206, 'cùng nhóm phân giải?', 'both decomposers?', RED),
    246
  );

  var figP3 = card(
    parkBackdrop(16, 20, 214, 144) +
    deadFish(56, 126, 0.95) + deadFish(96, 134, 0.95) + deadFish(136, 124, 0.95) +
    rect(246, 34, 136, 114, '#f8fafc', SLATE, 2, 12, ' stroke-dasharray="6 4"') +
    same(314, 104, '?', RED, 38) +
    lab(200, 206, 'không còn kì đà: ra sao?', 'no monitors left: what next?', RED),
    246
  );

  /* figP4 (numeric): ZERO 126, 42, 144, 270, 48! */
  var figP4 = card(
    rect(8, 14, 186, 64, '#e0f2fe', SURF, 2, 10) +
    lab(101, 38, '90 kg / tuần', '90 kg / week', BLUE) +
    rect(206, 14, 186, 64, '#dcfce7', GREEN, 2, 10) +
    lab(299, 38, '24 con kì đà', '24 monitors', GREEN) +
    rect(8, 88, 186, 64, '#fef3c7', AMBER, 2, 10) +
    lab(101, 112, '2 kg mỗi con', '2 kg/monitor', AMBER) +
    rect(206, 88, 186, 64, '#f1f5f9', SLATE, 2, 10) +
    lab(299, 112, 'trong 3 tuần', 'over 3 weeks', SLATE) +
    rect(156, 162, 88, 44, '#f8fafc', SLATE, 2, 10, ' stroke-dasharray="6 4"') +
    same(200, 194, '?', RED, 30) +
    lab(200, 236, 'còn lại bao nhiêu kg?', 'how many kg remain?', RED),
    274
  );

  /* figP5 (order): ONLY five empty numbered boxes 1..5 */
  var figP5 = (function () {
    var xs = [44, 122, 200, 278, 356];
    var s = '';
    xs.forEach(function (cx, i) {
      s += rect(cx - 27, 74, 54, 62, '#dbeafe', BLUE, 2.5, 10) + same(cx, 114, String(i + 1), BLUE, 26);
      if (i < 4) s += go(cx + 30, 105, xs[i + 1] - 30, 105, LINE, 3.5);
    });
    return card(s, 176);
  })();

  /* figP6 (table): 4 bank sections A-D, neutral white rows */
  var figP6 = (function () {
    var rows = [
      ['A', '72%', '95'],
      ['B', '12%', '6'],
      ['C', '64%', '18'],
      ['D', '35%', '51']
    ];
    var s = lab(56, 28, 'Khúc', 'Spot', INK) +
      lab(176, 28, 'Cây che', 'Shade', GREEN) +
      lab(314, 28, 'Khách / giờ', 'Visits/h', BLUE) +
      path('M 4 62 H 396', SLATE, 2);
    rows.forEach(function (r, i) {
      var y0 = 68 + 62 * i;
      s += rect(4, y0, 392, 58, '#ffffff', '#cbd5e1', 1.4, 6) +
        same(56, y0 + 37, r[0], INK) +
        same(176, y0 + 37, r[1], INK) +
        same(314, y0 + 37, r[2], INK);
    });
    return card(s + lab(200, 340, 'Khúc nào hợp cả hai mức?', 'Which section fits both?', BLUE), 380);
  })();

  var figA1 = card(
    parkBackdrop(16, 20, 214, 144) +
    rect(28, 80, 56, 38, '#fef3c7', AMBER, 2, 6) +
    rect(24, 72, 64, 10, '#f97316', LINE, 1.4, 3) +
    monitor(152, 130, 0.68) +
    rect(246, 34, 136, 114, '#f8fafc', SLATE, 2, 12, ' stroke-dasharray="6 4"') +
    same(314, 104, '?', RED, 38) +
    lab(200, 206, 'nghi do đâu, kiểm thế nào?', 'what cause, how to check?', BLUE),
    246
  );

  var figA2 = card(
    parkBackdrop(16, 20, 214, 144) +
    '<circle cx="64" cy="128" r="14" fill="#16a34a"/>' +
    '<circle cx="94" cy="132" r="12" fill="#15803d"/>' +
    path('M 124 88 V 162', SLATE, 2, ' stroke-dasharray="4 3"') +
    rect(246, 34, 136, 114, '#f8fafc', SLATE, 2, 12, ' stroke-dasharray="6 4"') +
    same(314, 104, '?', RED, 38) +
    lab(200, 206, 'trồng bụi cây có thêm kì đà?', 'do shrubs bring more monitors?', BLUE),
    246
  );

  /* figA3 (open): strictly neutral slate/grey/white, NO green/blue/purple/orange/brown cues */
  var figA3 = card(
    rect(20, 24, 208, 132, '#f8fafc', SLATE, 2, 10) +
    rect(34, 118, 180, 28, '#e2e8f0', SLATE, 1.4, 6) +
    monitor(128, 92, 0.88).replace(/#7c3aed/g, '#334155') +
    rect(246, 34, 136, 114, '#f8fafc', SLATE, 2, 12, ' stroke-dasharray="6 4"') +
    same(314, 104, '?', RED, 38) +
    lab(200, 194, 'em đòi ném xúc xích, rượt?', 'throw sausage and chase?', INK),
    234
  );

  var altSwallow = q('Bên trái là kì đà nuốt cá chết trên bờ cỏ; bên phải là nấm cam và vi khuẩn phân giải phần vụn thành chất khoáng cho đất.',
    'Left: a water monitor swallowing dead fish on grass; right: orange fungi and bacteria breaking scraps into minerals for soil.');
  var altChain = q('Sơ đồ ba ô nối mũi tên: sinh vật sản xuất (cây xanh) sang sinh vật tiêu thụ (kì đà) rồi sang sinh vật phân giải (nấm, vi khuẩn).',
    'Three linked boxes: producer (green tree) to consumer (water monitor) to decomposer (fungi and bacteria).');
  var altShy = q('Bên trái là kì đà gặp chỗ thoáng liền bỏ đi; bên phải là kì đà bị dồn sát tường nên giơ dấu cảnh báo tự vệ.',
    'Left: a monitor in open space walking away; right: a monitor cornered against a wall showing a defense warning.');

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
    id: 'b8-water-monitor',
    version: 1,
    minutes: 30,
    summary: q('Bài mở rộng Hệ sinh thái. Kì đà nước dọn xác ở hồ công viên ra sao và vì sao nên đứng xa nhìn?',
      'Ecosystem extension. How do water monitors clear park lakes and why should visitors watch from afar?'),
    terms: [
      q('kì đà nước', 'water monitor'),
      q('bò sát', 'reptile'),
      q('sinh vật sản xuất', 'producer'),
      q('sinh vật tiêu thụ', 'consumer'),
      q('sinh vật phân giải', 'decomposer'),
      q('chuỗi thức ăn', 'food chain'),
      q('lưới thức ăn', 'food web'),
      q('quần thể', 'population'),
      q('hệ sinh thái', 'ecosystem'),
      q('cân bằng', 'balance')
    ],
    videos: [
      { kind: 'video', lang: 'vi', source: 'Sách đỏ Việt Nam', verified: '2027-01-02', title: q('Kì đà vân và kì đà nước: sống ở đâu, ăn gì?', 'Clouded and water monitors: where they live and what they eat (in Vietnamese)'), url: 'https://www.youtube.com/watch?v=B2jzYfDAemI' },
      { kind: 'video', lang: 'en', source: 'Just Keep Thinking', verified: '2027-01-02', title: q('Kì đà nước trong công viên Singapore (tiếng Anh)', 'Water monitors in Singapore city parks'), url: 'https://www.youtube.com/watch?v=RQmB8z5JsLk' }
    ],
    steps: {
      hook: {
        scenario: q('Ở vài công viên có hồ lớn tại Singapore và Đông Nam Á, thỉnh thoảng người ta thấy **kì đà nước** dài cả mét bò chậm trên bãi cỏ. Dù trông dữ tợn, ban quản lí vẫn để chúng sống yên ở đó.',
          'In several lakeside parks in Singapore and Southeast Asia, metre-long **water monitors** sometimes stroll across the grass. Even though they look fierce, park staff still let them stay.'),
        prompt: q('Theo con, vì sao ban quản lí công viên lại không đuổi hết kì đà nước đi?',
          'Why do you think park managers do not chase all the water monitors away?'),
        figure: { svg: figHook, alt: q('Bờ hồ công viên xa xa có nhà cao tầng, kì đà nước bò gần con cá chết nhỏ bên cỏ, mũi tên chỉ sang ô dấu hỏi.', 'A park lake with distant buildings and a water monitor near a small dead fish on grass, with an arrow to a question mark.') },
        options: [
          { text: q('Vì kì đà hiền, quen người, khách cho ăn được nên công viên đông vui', 'Because monitors are tame and visitors can hand-feed them, which draws crowds') },
          { text: q('Vì kì đà ăn cá chết, chuột, góp phần giữ cân bằng', 'Because monitors eat dead fish and aid balance') },
          { text: q('Vì kì đà ăn hết rong rêu làm nước hồ trong suốt như nước máy', 'Because monitors eat all pond algae to make water crystal clear') }
        ],
        answer: 1,
        reveal: q('Kì đà không phải thú nuôi để khách cho ăn, cũng không ăn rong làm trong nước. Nó ăn cá chết, chuột và nhiều loài ven hồ, góp phần giữ cân bằng hệ sinh thái. Nhưng nó dọn bờ hồ ra sao và khách cần tránh gì khi gặp?', 'Monitors are not pets to feed, and they do not eat algae to clear the water. They eat dead fish, rats and many lakeside animals, helping keep the ecosystem balanced. But how do they clean the shore, and what should visitors avoid?')
      },
      explore: {
        intro: q('Hai trò dưới đây đều dùng tình huống giả sử. Con chọn từng câu, đoán trước rồi mới xem kết quả; mỗi câu chỉ tính lần đoán đầu.',
          'Both games below use supposed models. Pick a case, guess first, then see the result; only your first guess per case counts.'),
        widget: 'b8-water-monitor/lab',
        tasks: [
          { id: 'b8cd-t1', auto: true, text: q('Mở Bờ hồ sạch cá chết chậm hơn hay nhanh hơn? Đoán đúng ngay lần đầu 4 câu.', 'Open Does the bank clear dead fish slower or faster? Get 4 first-try hits.') },
          { id: 'b8cd-t2', auto: true, text: q('Mở Ở công viên, nó thuộc nhóm nào? Đoán đúng ngay lần đầu 4 câu.', 'Open In the park, which group is it in? Get 4 first-try hits.') },
          { id: 'b8cd-t3', auto: false, text: q('Tự trả lời rồi đánh dấu: ở trò 1, yếu tố nào làm bờ hồ sạch nhanh hơn, chậm hơn hay giữ nguyên?', 'Answer for yourself, then tick: in game 1, what makes clearing faster, slower, or unchanged?') }
        ]
      },
      why: {
        blocks: [
          {
            type: 'chain',
            title: q('Kì đà nước dọn bờ hồ ra sao?', 'How do water monitors help clear a lake bank?'),
            items: [
              { svg: figPark, alt: q('Hai con kì đà nước thân xám nâu đốm vàng bò gần bờ hồ công viên có cây xanh và nhà cao tầng xa xa.', 'Two grey-brown yellow-spotted water monitors beside a park lake with green trees and distant city buildings.'),
                text: q('Kì đà nước là **bò sát** sống ven hồ, kinh, đầm; vài công viên ở Đông Nam Á vẫn có chúng.', 'Water monitors are **reptiles** living by lakes, canals and wetlands, including some parks in Southeast Asia.') },
              { svg: figTongue, alt: q('Con cá chết nhỏ bên bờ cỏ phát ra đường mùi tím theo gió tới lưỡi chẻ mảnh của kì đà nước.', 'A small dead fish on grass with purple scent lines drifting on the breeze to a monitor’s forked tongue.'),
                text: q('Khi cá chết dạt vào bờ, kì đà thò lưỡi chẻ mảnh dò mùi theo gió để tìm tới nhanh.', 'When dead fish wash ashore, monitors flick their forked tongue to follow the scent on the breeze.') },
              { svg: figSwallow, alt: altSwallow,
                text: q('Kì đà nuốt miếng lớn nên xác hết nhanh; vụn sót lại được nấm, vi khuẩn phân giải thành chất khoáng.', 'Monitors swallow large chunks so carcasses shrink fast; fungi and bacteria break remaining scraps and droppings into minerals.') },
              { svg: figChain, alt: altChain,
                text: q('Cây là **sinh vật sản xuất**, kì đà là **sinh vật tiêu thụ**, nấm và vi khuẩn là **sinh vật phân giải**.', 'In an **ecosystem**, plants are **producers**, monitors are **consumers**, and fungi and bacteria are **decomposers**.') }
            ]
          },
          { type: 'callout', kind: 'myth', text: q('Con vật chết để ngoài trời sẽ tự biến mất? Không. Có động vật ăn bớt xác, rồi nấm và vi khuẩn phân giải phần còn lại.', 'Do dead animals just vanish on their own? No. Scavengers eat parts first, then fungi and bacteria break down what remains.') },
          {
            type: 'check',
            question: mc('b8cd-c1', 'explain',
              q('Giả sử Hồ A, B đều có 10 cá chết. Hồ A rào lưới chỉ côn trùng vào; Hồ B mở. Sau 2 ngày, Hồ B gần sạch, Hồ A còn mùi. Vì sao?',
                'Suppose Ponds A and B each have 10 dead fish. Pond A uses fine mesh for insects only; Pond B stays open. After 2 days Pond B is nearly clean. Why?'),
              [
                [q('Lưới ở Hồ A che hết nắng nên nước hồ đó lạnh hơn hẳn Hồ B', 'The mesh over Pond A blocks sun so its water stays much colder'),
                  q('Tấm lưới có che hết nắng không, hay chỉ cản thứ gì đi vô?', 'Does the mesh block all the sun, or only keep something out?')],
                [q('Hồ A chỉ có côn trùng, nấm, vi khuẩn làm chậm; Hồ B có kì đà nuốt miếng lớn', 'Pond A has only slow insects and microbes; Pond B has monitors swallowing chunks'),
                  q('Hồ B có kì đà nuốt nhanh từng miếng lớn nên xác hết sớm hơn hẳn.', 'Monitors in Pond B swallow big chunks quickly, clearing carcasses far faster.'), true],
                [q('Nước ở Hồ B tự hoà tan hết xương và thịt cá chỉ sau hai ngày nắng', 'Water in Pond B dissolves fish flesh and bones on its own in two days'),
                  q('Nếu nước làm tan được cá thì Hồ A cũng có nước, sao cá còn đó?', 'If water could dissolve fish, why are the fish still there in Pond A?')],
                [q('Côn trùng ở Hồ A ăn no rồi thôi, còn côn trùng ở Hồ B đói hơn nên ăn gấp đôi cho mau hết cá', 'Insects at Pond A filled up and stopped, while hungrier ones at Pond B ate twice as many dead fish'),
                  q('Đề có nói côn trùng hai hồ khác nhau không? Hồ nào có thêm con vật khác vô được?', 'Does the question say the insects differ? Which pond can other animals enter?')]
              ],
              q('Hai hồ giống hệt nhau, chỉ khác việc kì đà có vào được hay không. Ở Hồ A, côn trùng, nấm và vi khuẩn xử lí chậm hơn nhiều so với khi có kì đà nuốt từng miếng lớn ở Hồ B.',
                'Both ponds are identical except for monitor access. In Pond A, insects, fungi and bacteria work far more slowly than monitors swallowing large chunks in Pond B.'),
              { svg: figC1, alt: q('Khung bên trái chia đôi: Hồ A có lưới mịn và cá chết, Hồ B mở có kì đà nước; bên phải là ô dấu hỏi.', 'Left panel split in two: Pond A with fine mesh and dead fish, Pond B open with a water monitor; right has a question mark.') })
          },
          {
            type: 'chain',
            title: q('Số đo thật, vai trò trong lưới thức ăn và cách ứng xử', 'Field numbers, food-web role, and staying safe'),
            items: [
              { svg: figRealNum, alt: q('Hai khung số đo thật: vùng đất ngập nước Sungei Buloh ở Singapore có khoảng 4 con kì đà trên 1 ha; tổng hợp khẩu phần gồm 78 nhóm mồi, cua 42% và cá 21%.', 'Two field data boxes: Sungei Buloh wetland in Singapore has about 4 monitors per ha; diet spans 78 prey groups with 42% crabs and 21% fish.'),
                text: q('Vùng ngập nước Singapore có khoảng 4 con/ha; khẩu phần gồm 78 nhóm mồi, nhiều nhất là cua và cá.', 'A Singapore wetland holds about 4 monitors/ha; diet records show 78 prey groups, led by crabs and fish.') },
              { svg: figDiet, alt: q('Biểu đồ ba cột khẩu phần kì đà nước: cua 42%, cá 21% và các nhóm mồi khác 37%.', 'Three-bar chart of water monitor diet: crabs 42%, fish 21%, and other prey 37%.'),
                text: q('Ăn cua, cá, chuột giúp kì đà nối nhiều **chuỗi thức ăn** thành **lưới thức ăn**, giữ **cân bằng**.', 'Eating crabs, fish and rats links many **food chains** into a **food web**, helping keep **balance**.') },
              { svg: figShy, alt: altShy,
                text: q('Kì đà vốn nhát, thường bỏ đi khi thấy người; nó chỉ cắn tự vệ lúc bị dồn hay rượt.', 'Monitors are shy and usually move away from people; they only bite in self-defense when cornered or chased.') }
            ]
          },
          { type: 'callout', kind: 'myth', text: q('Kì đà to thấy người là rượt cắn? Không. Chúng vốn nhát, thường bỏ đi; chỉ cắn khi bị dồn ép hoặc rượt đuổi.', 'Do big monitors chase people to bite? No. They are shy and usually leave; they bite only if cornered or chased.') },
          {
            type: 'check',
            question: mc('b8cd-c2', 'real-world',
              q('Giả sử nhân viên đeo găng muốn thử xem cá chết to hay nhỏ được kì đà dọn nhanh hơn. Cách làm nào chỉ đổi đúng cỡ cá?',
                'Suppose gloved staff want to test whether big or small dead fish are cleared faster by monitors. Which setup changes fish size alone?'),
              [
                [q('12 con cá chết cùng loài, 4 cỡ mỗi cỡ 3 con, cùng bờ, cùng sáng, đặt máy quay', '12 dead fish of one species, 4 sizes times 3, same bank and morning, camera trap'),
                  q('Cùng loài, cùng bờ hồ, cùng buổi sáng và có lặp lại 3 con mỗi cỡ nên chỉ đổi đúng cỡ cá.', 'Same species, bank and morning with 3 repeats per size isolates fish size cleanly.'), true],
                [q('Đặt cá nhỏ vào sáng nắng, còn cá lớn đặt vào chiều mưa to ở bờ hồ phía bên kia', 'Put small fish out on a sunny morning and big fish on a rainy afternoon across the lake'),
                  q('Nếu đổi cả thời tiết lẫn bờ hồ thì sao biết nhanh chậm là do cỡ cá hay do trời mưa?', 'Changing weather and bank too makes it impossible to tell if size or rain caused the result.')],
                [q('Đặt 1 con cá nhỏ và 1 con cá lớn, rồi đứng sát bên cạnh gọi kì đà lại ăn thử', 'Place 1 small and 1 big fish, then stand right beside them calling monitors over'),
                  q('Mỗi cỡ một con đã đủ chắc chưa? Người đứng sát thì kì đà có tới ăn như thường không?', 'Is one fish per size enough? Would monitors eat as usual with people so close?')],
                [q('Dùng cá rô nhỏ so với con cua lớn ở hai công viên khác nhau trong hai tháng khác nhau', 'Compare small perch against large crabs in two different parks across two months'),
                  q('Đổi cả loài mồi, công viên lẫn tháng thì đâu còn chỉ thử riêng cỡ cá chết nữa?', 'Changing prey species, park and month mixes too many factors at once.')]
              ],
              q('Thí nghiệm công bằng chỉ thay đổi cỡ cá chết, giữ nguyên loài cá, bờ hồ, buổi đặt và lặp lại mỗi cỡ 3 con, đồng thời dùng máy quay đặt sẵn để không làm kì đà sợ.',
                'A fair test changes only fish size while keeping species, bank and morning fixed, repeating 3 fish per size, and using a camera trap so people do not disturb the monitors.'),
              { svg: figC2, alt: q('Bờ hồ công viên có bốn con cá chết xếp từ nhỏ tới lớn, bên phải là khung dấu hỏi.', 'A park lake bank with four dead fish arranged from small to large, beside a question mark box.') })
          },
          { type: 'callout', kind: 'warning', text: q('Gặp kì đà: đứng xa, đừng cho ăn, đừng rượt. Bị cắn: rửa xà bông, kêu người lớn đưa đi khám; máu chảy nhiều: gọi 115 hoặc 113.', 'If you see a monitor: stay back, never feed or chase it. If bitten: wash with soap, tell an adult to see a doctor; heavy bleeding: call 115 or 113.') }
        ]
      },
      summary: {
        figure: { svg: figSummary, alt: q('Hai khung tóm tắt: kì đà ăn cá chết ven hồ và nấm, vi khuẩn phân giải phần vụn, kèm bốn ý chính.', 'Two summary scenes: a monitor clearing dead fish by a lake and fungi and bacteria breaking scraps down, with four key ideas.') },
        keyPoints: [
          { svg: figSwallow, alt: altSwallow, text: q('Kì đà dò mùi bằng lưỡi chẻ, nuốt miếng lớn rất nhanh.', 'Monitors track scent with forked tongues and clear carcasses fast.') },
          { svg: figChain, alt: altChain, text: q('Kì đà là sinh vật tiêu thụ; nấm, vi khuẩn phân giải vụn.', 'Monitors are consumers; fungi and bacteria are decomposers.') },
          { svg: figDiet, alt: altDiet(), text: q('Khẩu phần đa dạng giúp kì đà giữ cân bằng lưới thức ăn.', 'A varied diet helps monitors keep the food web balanced.') },
          { svg: figShy, alt: altShy, text: q('Kì đà nhát người: luôn đứng xa, không cho ăn và không rượt.', 'Monitors are shy: keep distance, never feed, and never chase.') }
        ],
        links: [
          { lesson: 'b8-ecosystem', note: q('Nối với bài Hệ sinh thái: cây, kì đà, nấm và vi khuẩn cùng tạo nên chuỗi thức ăn và lưới thức ăn quanh hồ.', 'Links to Ecosystems: plants, monitors, fungi and bacteria form food chains and webs around the lake.') },
          { lesson: 'b8-populations-communities', note: q('Nối với bài Quần thể và quần xã sinh vật: quần thể kì đà cùng cá, cua, cò, cây cối sống chung trong quần xã công viên.', 'Links to Populations and communities: the monitor population shares the park community with fish, crabs, birds and trees.') }
        ]
      },
      practice: {
        questions: [
          mc('b8cd-p1', 'connect',
            q('Giống kì đà nước ăn cá chết ven bờ hồ, sinh vật nào dưới đây cũng tham gia ăn xác động vật chết?',
              'Like water monitors eating dead fish by a lake, which organism below also feeds on dead animal remains?'),
            [
              [q('Con bướm đậu hút mật ngọt trên chùm bông trang ven lối đi', 'A butterfly sipping sweet nectar from flowers along a park path'),
                q('Bướm hút mật hoa là ăn phần của cây xanh hay ăn xác động vật chết?', 'Is sipping flower nectar feeding on plant nectar or on dead animals?')],
              [q('Con mèo nhà rình bắt chuột nhắt còn sống chạy qua góc sân', 'A house cat stalking a live mouse running across a yard'),
                q('Con chuột lúc mèo rình còn sống hay đã chết?', 'Is the mouse alive or already dead when the cat stalks it?')],
              [q('Đàn kiến kéo xác con gián đã chết trên nền gạch về tổ', 'A line of ants carrying a dead cockroach on the tiles back to their nest'),
                q('Đàn kiến ăn và tha xác con gián chết, làm công việc ăn xác tương tự kì đà ở cỡ nhỏ hơn.', 'Ants carry and eat dead insect remains, doing a similar scavenging job on a smaller scale.'), true],
              [q('Con ốc nhỏ bò gặm lớp rong xanh bám trên phiến đá dưới nước', 'A small snail grazing on green algae coating a stone underwater'),
                q('Rong xanh là xác động vật, hay là thứ tự tạo ra thức ăn?', 'Is green algae a dead animal, or something that makes its own food?')]
            ],
            q('Đàn kiến tha và ăn xác con gián chết nên cũng góp phần dọn xác động vật nhỏ giống vai trò ăn xác của kì đà ở bờ hồ. Bướm hút mật, ốc gặm rong và mèo săn chuột sống.',
              'Ants haul and eat dead cockroaches, helping clear small carcasses just as monitors do with larger remains. Butterflies sip nectar, snails graze algae, and cats hunt live mice.'),
            { svg: figP1, alt: q('Khung trắng vẽ kì đà nước bên con cá chết nhỏ ở trái, bên phải là khung dấu hỏi.', 'White frame showing a water monitor beside a small dead fish on the left, with a question mark box on the right.') }),
          mc('b8cd-p2', 'find-error',
            q('Bạn Nam nói: “Kì đà ăn cá chết nên kì đà là sinh vật phân giải giống hệt nấm và vi khuẩn.” Bạn Nam nhầm ở đâu?',
              'Nam says: “Monitors eat dead fish, so monitors are decomposers just like fungi and bacteria.” Where is Nam wrong?'),
            [
              [q('Kì đà là sinh vật sản xuất vì nó sống cạnh cây xanh quanh hồ công viên', 'Monitors are producers because they live beside green park lake trees'),
                q('Kì đà có tự quang hợp tạo thức ăn từ ánh nắng như cây xanh không?', 'Can a monitor photosynthesise its own food from sunlight like a green plant?')],
              [q('Nấm và vi khuẩn mới là sinh vật tiêu thụ, còn kì đà thuộc nhóm vô sinh', 'Fungi and bacteria are consumers while monitors are non-living factors'),
                q('Con kì đà biết bò, biết ăn thì có phải vật vô sinh không?', 'Can a monitor that crawls and eats be a non-living thing?')],
              [q('Kì đà chỉ ăn cây cỏ ven hồ công viên chứ không bao giờ đụng tới cá chết', 'Monitors only eat lakeside park plants and never touch dead fish at all'),
                q('Đề nói kì đà ăn cá chết. Câu này có khớp với đề không?', 'The question says monitors eat dead fish. Does this option fit?')],
              [q('Kì đà nuốt mồi nên là sinh vật tiêu thụ; nấm, vi khuẩn mới tạo chất khoáng', 'Monitors swallow prey as consumers; fungi and bacteria make minerals'),
                q('Kì đà là sinh vật tiêu thụ; phần vụn và phân sót lại mới nhờ nấm và vi khuẩn phân giải thành chất khoáng cho cây.', 'Monitors are consumers; fungi and bacteria are the decomposers that turn scraps into minerals for plants.'), true]
            ],
            q('Ăn xác không biến động vật thành sinh vật phân giải. Kì đà nuốt và tiêu hoá mồi nên là sinh vật tiêu thụ; chỉ nấm và vi khuẩn phân giải vụn hữu cơ thành chất khoáng cho cây mới là sinh vật phân giải.',
              'Eating carcasses does not make an animal a decomposer. Monitors swallow and digest food as consumers; fungi and bacteria break organic scraps into minerals for plants as decomposers.'),
            { svg: figP2, alt: q('Khung trắng vẽ kì đà nước ở trên, nấm cam và vi khuẩn ở dưới, bên phải là khung dấu hỏi.', 'White frame with a water monitor above and orange fungi and bacteria below, beside a question mark box.') }),
          mc('b8cd-p3', 'what-if',
            q('Giả sử một công viên bắt dời hết toàn bộ quần thể kì đà nước sang nơi khác. Thời gian sau, điều gì dễ xảy ra quanh hồ?',
              'Suppose a park catches and removes its entire water monitor population. Later on, what is likely to happen around the lake?'),
            [
              [q('Cá chết, chuột chết nằm lâu hơn và vài loài mồi có thể tăng lên', 'Dead fish and rats linger longer, and some prey species may increase'),
                q('Mất loài ăn xác và săn mồi cỡ lớn, xác chết lâu sạch hơn và một số loài như chuột có thể tăng số lượng.', 'Without this large scavenger and predator, carcasses linger longer and prey like rats may rise.'), true],
              [q('Nước hồ trong hơn vì bớt con vật lội qua khuấy bùn', 'The lake water turns clearer with fewer animals stirring mud'),
                q('Kì đà đi rồi, những con cá chết dạt bờ sẽ nằm đó bao lâu?', 'With monitors gone, how long would dead fish lie on the shore?')],
              [q('Cá và cua dưới hồ giảm hẳn vì không còn kì đà canh giữ chúng nữa', 'Fish and crabs drop sharply because no monitors remain to guard them from hunters'),
                q('Kì đà canh giữ cua, cá, hay coi chúng là mồi?', 'Do monitors guard crabs and fish, or hunt them?')],
              [q('Hồ công viên sạch mùi hẳn vì không còn kì đà bò trên bãi cỏ nữa', 'The park lake smells much cleaner with no monitors on the grass'),
                q('Mùi ở bờ hồ tới từ con kì đà, hay từ thứ gì nằm trên bờ?', 'Does the smell come from the monitors, or from something lying on the shore?')]
            ],
            q('Kì đà vừa ăn xác cá, chuột vừa săn cua, chuột và cá nhỏ. Bắt dời hết kì đà làm xác động vật nằm lâu hơn ở bờ hồ và có thể khiến một số loài mồi tăng mạnh, làm lệch cân bằng.',
              'Monitors both clear carcasses and prey on crabs, rats and small fish. Removing them leaves dead animals lingering longer and can let some prey populations surge, upsetting balance.'),
            { svg: figP3, alt: q('Bờ hồ công viên không có kì đà, chỉ có vài con cá chết nằm trên bờ cỏ, bên phải là khung dấu hỏi.', 'A park lake bank with no monitors and several dead fish on the grass, beside a question mark box.') }),
          {
            id: 'b8cd-p4', type: 'numeric', kind: 'compute',
            prompt: q('Giả sử mỗi tuần hồ có 90 kg cá chết dạt bờ. Có 24 con kì đà, ăn 2 kg mỗi con mỗi tuần. Sau 3 tuần, còn bao nhiêu kg cá chết chưa ăn?',
              'Suppose 90 kg of dead fish wash ashore weekly. A group of 24 monitors eats 2 kg each per week. After 3 weeks, how many kg remain uneaten?'),
            figure: { svg: figP4, alt: q('Bốn ô số liệu giả sử: 90 kg mỗi tuần, 24 con kì đà, 2 kg mỗi con mỗi tuần, trong 3 tuần, và ô dấu hỏi còn lại bao nhiêu kg.', 'Four supposed data tiles: 90 kg/week, 24 monitors, 2 kg each per week, over 3 weeks, and a question mark asking how many kg remain.') },
            answer: 126, tolerance: 0, unit: q('kg', 'kg'),
            commonErrors: [
              { value: 42, feedback: q('Con số này là của mấy tuần? Đề hỏi mấy tuần?', 'How many weeks does this number cover? How many does the question ask about?') },
              { value: 144, feedback: q('Đây là phần cá đã vô bụng kì đà hay phần còn nằm trên bờ?', 'Is this the fish already eaten or the fish still on the shore?') },
              { value: 270, feedback: q('Trong số cá này, có phần nào kì đà đã ăn chưa?', 'Have the monitors already eaten part of this amount?') }
            ],
            wrongFeedback: q('Trong một tuần, cá dạt vô bao nhiêu và cả đàn kì đà ăn hết bao nhiêu?', 'In one week, how much fish washes up and how much does the whole group eat?'),
            hint: q('Con thử tính riêng một tuần trước: cuối tuần đó trên bờ còn lại bao nhiêu?', 'Try a single week first: how much is left on the shore when it ends?'),
            explain: q('Mỗi tuần kì đà ăn: 24 · 2 = 48 kg. Mỗi tuần còn lại: 90 − 48 = 42 kg. Sau 3 tuần còn lại: 42 · 3 = 126 kg.',
              'Each week monitors eat 24 · 2 = 48 kg, leaving 90 − 48 = 42 kg. Over 3 weeks, 42 · 3 = 126 kg remain.')
          },
          {
            id: 'b8cd-p5', type: 'order', kind: 'explain',
            prompt: q('Con xếp năm bước sau theo đúng thứ tự từ lúc cá chết dạt vào bờ tới khi phần vụn thành chất khoáng.',
              'Put these five steps in the right order from when a dead fish washes ashore until scraps become minerals.'),
            figure: { svg: figP5, alt: q('Năm ô số trống đánh số 1, 2, 3, 4, 5 nối với nhau bằng mũi tên.', 'Five empty numbered boxes 1, 2, 3, 4, 5 joined by arrows.') },
            items: [
              { text: q('Con cá chết trôi dạt vô bờ hồ', 'A dead fish washes onto the lake bank') },
              { text: q('Mùi cá theo gió bay đi quanh bờ', 'The scent of the fish drifts along the bank on the breeze') },
              { text: q('Kì đà thò lưỡi dò ra mùi, bò tới', 'A monitor flicks its tongue to track the scent and crawls over') },
              { text: q('Nó nuốt gần hết con cá chết', 'It swallows nearly the whole dead fish') },
              { text: q('Nấm và vi khuẩn phân giải phần vụn còn sót', 'Fungi and bacteria break down the remaining scraps') }
            ],
            wrongFeedback: q('Chưa đúng trình tự. Con tìm xem chặng nào phải xảy ra rồi thì chặng kia mới bắt đầu được?', 'Not the right order yet. Which stage must happen before another can begin?'),
            hint: q('Kì đà chỉ tìm tới được khi thứ gì đã bay đến chỗ nó?', 'What must reach the monitor before it can find the fish?'),
            explain: q('Cá chết dạt vô bờ trước, mùi bay theo gió, kì đà thò lưỡi dò mùi bò tới nuốt gần hết con cá, rồi nấm và vi khuẩn phân giải phần vụn còn sót.',
              'First the dead fish washes ashore, its scent drifts, a monitor tracks it and swallows most of it, and finally fungi and bacteria break down the scraps.')
          },
          mc('b8cd-p6', 'real-world',
            q('Bảng ghi bốn khúc bờ giả sử A–D theo cây che và khách mỗi giờ. Khúc yên tĩnh cần cây che từ 50% và khách tối đa 30 lượt/giờ. Khúc nào hợp cả hai mức?',
              'The table shows four supposed bank sections A–D by shade and visits/hour. A quiet zone needs at least 50% shade and at most 30 visits/hour. Which section fits both?'),
            [
              [q('Khúc A, vì có độ che phủ cây tới 72%, cao nhất trong cả bốn khúc', 'Section A, because its 72% tree shade is the highest of all four'),
                q('Khúc A nhiều bóng cây nhất bảng, còn cột khách thì sao?', 'Section A has the most shade, but what does the visits column say?')],
              [q('Khúc B, vì rất vắng, chỉ có 6 lượt khách mỗi giờ đi ngang qua', 'Section B, because it is quiet with only 6 visits per hour'),
                q('Khúc B vắng nhất bảng, còn cột cây che thì sao?', 'Section B is the quietest, but what does the shade column say?')],
              [q('Khúc C, vì cây che 64% (đạt từ 50%) và khách 18 lượt/giờ (không quá 30)', 'Section C, with 64% shade (at least 50%) and 18 visits/h (at most 30)'),
                q('Cây che 64% là trên mức 50%; khách 18 lượt mỗi giờ là dưới mức 30.', 'Shade of 64% is above the 50% mark, and 18 visits per hour is below 30.'), true],
              [q('Khúc D, vì cả cây che 35% lẫn khách 51 lượt/giờ đều ở mức vừa phải', 'Section D, because 35% shade and 51 visits/h are both moderate'),
                q('Con đặt từng số của khúc D cạnh mức cần, số nào đạt?', 'Put each number for Section D beside what is needed. Which one passes?')]
            ],
            q('Khúc A có 95 lượt khách mỗi giờ, quá mức 30. Khúc B chỉ có 12% cây che, chưa tới 50%; khúc D trượt cả hai. Chỉ khúc C hợp cả hai mức.', 'Section A has 95 visits per hour, over the 30 limit. Section B has only 12% shade, short of 50%; Section D misses both. Only Section C fits both.'),
            { svg: figP6, alt: q('Bảng bốn khúc bờ giả sử: A 72% và 95; B 12% và 6; C 64% và 18; D 35% và 51 lượt khách mỗi giờ.', 'Table of four supposed bank sections: A 72% and 95; B 12% and 6; C 64% and 18; D 35% and 51 visits per hour.') })
        ]
      },
      apply: {
        intro: q('Ba tình huống giả sử về quản lí công viên, thử nghiệm trồng bụi cây và xử lí khi đi chơi gặp kì đà.',
          'Three supposed situations about park management, testing shrub planting, and staying safe during a park visit.'),
        questions: [
          mc('b8cd-a1', 'real-world',
            q('Giả sử ở góc đông công viên, kì đà hay bò lại gần khách dù số kì đà, cá, trời không đổi. Quầy xiên nướng mới mở hay để que, xương trên cỏ. Nên nghi do đâu, kiểm ra sao?',
              'Suppose east-corner monitors now approach visitors though monitors, fish and weather stayed unchanged. A new skewer stall leaves bones on grass. What should staff suspect and test?'),
            [
              [q('Nghi kì đà tới mùa tìm bạn; quay phim góc đông 1 tháng rồi đếm con đực, con cái ghé mỗi ngày', 'Suspect mating season; film the east corner for 1 month and count males and females visiting each day'),
                q('Nếu do mùa thì mấy góc khác của công viên có đổi giống vậy không?', 'If the season were the cause, would other corners change too?')],
              [q('Nghi quen mùi thức ăn; đặt thùng có nắp, dọn sạch 1 tháng rồi so với góc khác', 'Suspect food scraps; add lidded bins, clean 1 month and compare corners'),
                q('Dọn sạch mùi thức ăn bằng thùng có nắp trong 1 tháng và so với góc đối chứng giúp kiểm đúng nguyên nhân.', 'Adding lidded bins, cleaning for 1 month and comparing with a control corner tests the cause cleanly.'), true],
              [q('Nghi nước hồ cạn bớt; cắm thước đo mực nước góc đông mỗi ngày', 'Suspect the water dropped; read a depth stick there every day'),
                q('Hồ cạn thì cả bờ đều cạn. Sao chỉ góc đông khác đi?', 'A falling lake would affect every shore. Why did only the east corner change?')],
              [q('Nghi gió đổi hướng; treo dải vải ở góc đông rồi ghi hướng gió mỗi sáng trong 1 tháng', 'Suspect the wind shifted; hang a ribbon in the east corner and note wind each morning for 1 month'),
                q('Đề nói thời tiết ra sao? Ở góc đông mới có thêm thứ gì?', 'What does the question say about the weather? What is new in the east corner?')]
            ],
            q('Điểm mới xuất hiện ở góc đông là mùi que và xương thừa trên cỏ khiến kì đà quen mùi mà lại gần khách. Đặt thùng rác có nắp, dọn sạch 1 tháng và so lượt lại gần trước–sau với góc không có quầy sẽ kiểm rõ nguyên nhân.',
              'The new factor at the east corner is leftover skewers and bones training monitors to approach people. Adding lidded bins, keeping the grass clean for 1 month and comparing counts before/after against a corner without a stall tests this directly.'),
            { svg: figA1, alt: q('Góc bờ hồ công viên có quầy nhỏ và kì đà nước bò lại gần ở bên trái, khung dấu hỏi ở bên phải.', 'A park lake corner with a small stall and a monitor approaching on the left, beside a question mark box.') }),
          mc('b8cd-a2', 'real-world',
            q('Giả sử công viên muốn kiểm xem trồng thêm bụi cây ven bờ có làm tăng số lượt kì đà ghé qua hay không. Cách thử nào công bằng nhất?',
              'Suppose a park wants to test whether planting shore shrubs increases monitor visits. Which test is the fairest?'),
            [
              [q('Trồng bụi cây quanh toàn bộ hồ rồi so với số lượt nhớ mang máng từ mùa mưa năm trước', 'Plant shrubs all around the lake and compare with rough memories from last year’s rainy season'),
                q('Còn khúc bờ nào không trồng để so không? Số nhớ mang máng có tin được không?', 'Is any bank left unplanted to compare with? Can rough memories be trusted?')],
              [q('Trồng bụi cây ở một khúc bờ vắng nhất rồi so với khúc bờ ngay cổng đông khách nhất', 'Plant shrubs on the quietest bank and compare it with the busiest gate bank'),
                q('Hai khúc bờ khác hẳn lượng khách; sao biết chênh lệch là do bụi cây hay do yên tĩnh?', 'The two banks differ sharply in crowd size, mixing two factors together.')],
              [q('Trồng bụi cây ở một hồ công viên này rồi so với hồ khác cách xa tận 10 km', 'Plant shrubs at one park lake and compare with a separate lake 10 km away'),
                q('Ngoài bụi cây, hai hồ cách xa nhau còn khác nhau những gì?', 'Besides the shrubs, what else could differ between two distant lakes?')],
              [q('Chia 1 hồ làm 6 khúc bờ: 3 khúc trồng, 3 khúc giữ nguyên, máy quay cùng giờ 2 tháng', 'Split 1 lake into 6 banks: 3 planted, 3 unchanged, cameras same hours 2 months'),
                q('Cùng một hồ, có 3 khúc trồng và 3 khúc giữ nguyên để đối chứng, quay cùng khung giờ suốt 2 tháng nên rất công bằng.', 'Same lake with 3 planted and 3 control sections recorded during identical hours for 2 months makes a fair comparison.'), true]
            ],
            q('Muốn biết tác động riêng của bụi cây, cần thử trên cùng một hồ với nhiều khúc lặp lại (3 khúc trồng, 3 khúc giữ nguyên) và đo bằng máy quay cùng khung giờ trong đủ dài (2 tháng).',
              'To isolate the effect of shrubs, test on the same lake with repeated pairs (3 planted, 3 unchanged) and record with camera traps at the same hours over 2 months.'),
            { svg: figA2, alt: q('Bờ hồ chia hai phần: một bên có bụi cây xanh mới trồng, một bên giữ nguyên, bên phải là khung dấu hỏi.', 'A lake bank split into a section with newly planted shrubs and an unchanged section, beside a question mark box.') }),
          {
            id: 'b8cd-a3', type: 'open', kind: 'explain',
            prompt: q('Giả sử đi công viên thấy một con kì đà bò gần bờ cỏ. Em nhỏ đòi ném xúc xích cho nó ăn rồi chạy theo quay phim. Con sẽ làm gì và giải thích với em ra sao?',
              'Suppose you spot a water monitor on park grass. A younger sibling wants to throw it a sausage and chase it to film. What will you do and explain to them?'),
            figure: { svg: figA3, alt: q('Khung trung tính xám nhạt vẽ bóng dáng con kì đà nước trên bãi cỏ, bên phải là khung dấu hỏi.', 'A neutral light-grey frame showing the outline of a water monitor on grass, beside a question mark box.') },
            points: [
              q('Nắm tay giữ em lùi xa, đứng yên lặng nhìn từ xa và báo người lớn.', 'Hold your sibling back, watch quietly from afar, and tell an adult.'),
              q('Cho ăn làm kì đà quen mùi và hay lại gần khách hơn.', 'Feeding trains the monitor to associate people with food and approach crowds.'),
              q('Rượt đuổi có thể làm kì đà hoảng, bị dồn và quay lại cắn tự vệ.', 'Chasing can panic or corner the monitor, causing it to bite in self-defense.')
            ],
            model: q('Mình nắm tay em lại rồi cùng lùi ra xa. Mình nói với em: cho ăn thì kì đà quen mùi, hay lại gần khách; chạy theo thì nó hoảng, có thể quay lại cắn. Hai đứa mình đứng xa nhìn yên lặng và báo người lớn.', 'I hold my sibling’s hand and we step back. I explain that feeding makes monitors come closer to visitors, and chasing may scare one into biting. We watch quietly from far away and tell an adult.'),
            explain: q('Câu trả lời tốt gồm hành động giữ em đứng xa, giải thích hai rủi ro (cho ăn làm kì đà quen lại gần người; rượt đuổi có thể khiến nó cắn tự vệ) và chọn cách đứng xa nhìn yên lặng, báo người lớn.',
              'A strong answer holds the sibling back, explains both risks (feeding attracts monitors to people; chasing can trigger a defensive bite), and chooses quiet distant viewing plus telling an adult.')
          }
        ],
        mission: q('Nhiệm vụ ở nhà: đặt 1 mẩu bánh mì cỡ đốt ngón tay (nửa để nguyên, nửa bẻ vụn, cách nhau 2 gang tay) ở góc sân có kiến. Không chọc phá; cứ 15 phút ghi nhận 1 lần trong 4 lần xem nửa nào hết nhanh hơn, rồi quét sạch, rửa tay và viết 2 câu về điều con thấy.',
          'At-home task: place 1 fingertip-sized piece of bread (half whole, half crumbled, two hand-spans apart) in a yard corner with ants. Do not poke them; check every 15 minutes 4 times to see which clears faster, then sweep clean, wash your hands and write 2 sentences on what you saw.')
      },
      review: {
        cards: [
          { id: 'b8cd-r1', front: q('Kì đà nước tìm và dọn cá chết ở bờ hồ bằng cách nào?', 'How do water monitors find and clear dead fish on a lake bank?'),
            back: q('Kì đà thò lưỡi chẻ mảnh dò mùi theo gió để tìm tới xác cá chết, rồi nuốt từng miếng lớn nên bờ hồ sạch nhanh hơn hẳn khi chỉ có côn trùng và vi sinh vật làm việc chậm.', 'Monitors flick their forked tongue to follow scent on the breeze, then swallow large chunks so carcasses clear much faster than with insects and microbes alone.') },
          { id: 'b8cd-r2', front: q('Trong hệ sinh thái công viên, kì đà nước thuộc nhóm nào và khác nấm, vi khuẩn ở đâu?', 'In a park ecosystem, which group is the water monitor in, and how does it differ from fungi and bacteria?'),
            back: q('Kì đà nuốt và tiêu hoá thức ăn nên là sinh vật tiêu thụ. Nấm và vi khuẩn là sinh vật phân giải, chuyển phần vụn và phân sót lại thành chất khoáng cho cây xanh dùng lại.', 'Monitors swallow and digest food, so they are consumers. Fungi and bacteria are decomposers that turn leftover scraps and droppings into minerals for plants.') },
          { id: 'b8cd-r3', front: q('Số đo thật cho thấy mật độ và khẩu phần của kì đà nước đa dạng ra sao?', 'What do field studies show about water monitor density and diet?'),
            back: q('Ở vùng đất ngập nước Singapore (Sungei Buloh) có khoảng 4 con/ha. Khẩu phần ghi nhận 78 nhóm mồi, nhiều nhất là cua (42%) và cá (21%), kèm chuột và xác động vật, giúp giữ cân bằng lưới thức ăn.', 'A Singapore wetland (Sungei Buloh) has about 4 monitors/ha. Diet records span 78 prey groups, led by crabs (42%) and fish (21%), plus rats and carcasses, helping keep food webs balanced.') },
          { id: 'b8cd-r4', front: q('Vì sao không nên ném đồ ăn thừa cho kì đà ở công viên?', 'Why should visitors never throw leftover food to water monitors in parks?'),
            back: q('Ném đồ ăn thừa khiến kì đà quen mùi, dễ bò lại gần khu đông khách hơn thay vì tự kiếm mồi ven hồ, làm tăng rủi ro va chạm cho cả người và vật.', 'Throwing food trains monitors to expect meals near crowds instead of foraging by the lake, raising safety risks for both people and wildlife.') },
          { id: 'b8cd-r5', front: q('Cần nhớ quy tắc an toàn và sơ cứu nào khi gặp kì đà nước?', 'What safety and first-aid rules should you remember around water monitors?'),
            back: q('Gặp kì đà: đứng xa, đừng cho ăn, đừng rượt. Bị cắn: rửa xà bông, kêu người lớn đưa đi khám; máu chảy nhiều: gọi 115 hoặc 113.', 'If you see a monitor: stay back, never feed or chase it. If bitten: wash with soap, tell an adult to see a doctor; heavy bleeding: call 115 or 113.') }
        ]
      }
    }
  });

  function altDiet() {
    return q('Biểu đồ ba cột khẩu phần kì đà nước: cua 42%, cá 21% và mồi khác 37%.',
      'Three-bar chart of water monitor diet: crabs 42%, fish 21%, and other prey 37%.');
  }
})(typeof window !== 'undefined' ? window : globalThis);
