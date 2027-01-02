/* b8-two-stomatopods v1 — Tôm tích: con đập vỏ ốc, con núp dưới cát đâm cá, sao khác vậy?
 * Nguồn tham khảo (đọc ngày 2026-12-31):
 * - Bảo tàng Lịch sử Tự nhiên London, nhm.ac.uk/discover/mantis-shrimps.html [trích]: hai nhóm càng; nhóm lao núp hang rình cá, mực; nhóm búa săn ốc, cua; hang là chỗ săn, trốn và giữ trứng.
 * - Bảo tàng Úc, australian.museum/learn/animals/crustaceans/mantis-shrimp/ [trích]: đào hang ở đáy mềm giúp xới và đưa oxygen vô bùn cát.
 * - BOEM, boem.gov/newsroom/ocean-science-news/peacock-mantis-shrimp [trích]: nhóm lao ưa đáy mềm đào hang, nhóm búa ở san hô hay chỗ cứng.
 * - deVries 2017, Biology Letters, royalsocietypublishing.org/rsbl/article/13/4/20170055/87950/The-role-of-feeding-morphology-and-competition-in [trích]: càng búa 14–23 m/s, càng lao 2–7 m/s; cùng bãi vụn san hô: mồi cứng chừng 70% ở loài búa, mồi mềm chừng 73% ở loài lao; cả hai đều ăn lẫn món kia một phần.
 * - deVries 2012, journals.biologists.com/jeb/article/215/24/4374/11185/Strike-mechanics-of-an-ambush-predator-the [trích]: loài lao lớn ngoài tự nhiên săn phần lớn vào ban đêm (chỉ dùng giải câu a2).
 * - AN TOÀN: NHS, nhs.uk/conditions/cuts-and-grazes/ [trích]: vết cắt rửa nước sạch, ép cầm máu; máu không ngừng thì gọi cấp cứu. Gọi 115 hoặc 113 (QĐ 1166/QĐ-TTg, đang chuyển tiếp).
 * - Cùng An Khám Phá Sự Sống, youtube.com/watch?v=9SOpNEV_bGo [đọc trọn lời thoại, tiếng Việt]: vòng đời tôm tít, đào hang, săn ốc cua, giữ trứng.
 * - Deep Look, youtube.com/watch?v=Lm1ChtK9QDU [đọc trọn lời thoại, tiếng Anh]: càng búa đập ốc, càng lao vùi mình phóng ra ghim mồi.
 * Quy ước: mọi số trong câu hỏi, bảng bốn bãi và trò chơi 1 đều là giả sử (trừ các số thật có nguồn trên).
 */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card;
  var INK = '#0f172a', SLATE = '#334155', MUTED = '#64748b';
  var WATER = '#e0f2fe', SAND = '#fde68a', BURROW = '#78350f', ROCK = '#d6d3d1';
  var SMASH = '#16a34a', CLUB = '#ea580c', SPEAR = '#b45309', FISH = '#94a3b8', SHELL = '#92400e';

  function nbVi(s) {
    return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')
      .replace(/(\d) (m\/s|m²|con|hang|khung|bể|khay|lần|giờ|ngày|đêm|phút|câu|khúc|mẩu)(?![a-zà-ỹ²³])/g, '$1\u00a0$2');
  }
  function nbEn(s) {
    return s.replace(/(\d) (m\/s|m²|shrimp|burrows|frames|tanks|trays|times|hours|days|nights|minute|sentences|pieces|slices)(?![a-z²³])/g, '$1\u00a0$2');
  }
  function q(vi, en) { return { vi: nbVi(vi), en: nbEn(en) }; }
  function lab(x, y, vi, en, fill, size, anchor) {
    return S.t(x, y, nbVi(vi), nbEn(en), { size: size || 22, weight: 700, fill: fill || INK, anchor: anchor });
  }
  function same(x, y, s, fill, size) {
    var v = nbVi(s);
    return S.t(x, y, v, v, { size: size || 22, weight: 700, fill: fill || INK });
  }
  function R(x, y, w, h, fill, stroke, rx, extra) {
    return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '"'
      + (rx ? ' rx="' + rx + '"' : '')
      + ' fill="' + fill + '"'
      + (stroke ? ' stroke="' + stroke + '" stroke-width="1.5"' : '')
      + (extra ? ' ' + extra : '') + '/>';
  }
  function L(x1, y1, x2, y2, stroke, w, dash) {
    return '<line x1="' + x1 + '" y1="' + y1 + '" x2="' + x2 + '" y2="' + y2 + '" stroke="' + stroke
      + '" stroke-width="' + (w || 2) + '"' + (dash ? ' stroke-dasharray="' + dash + '"' : '') + '/>';
  }
  function arr(x1, y1, x2, y2, col, w) { return S.arrow(x1, y1, x2, y2, col || SLATE, w || 3); }

  function smasher(cx, cy, sc) {
    var k = sc || 1;
    var s = '';
    // Tail fan
    s += '<polygon points="' + (cx - 42 * k) + ',' + cy + ' ' + (cx - 56 * k) + ',' + (cy - 10 * k) + ' ' + (cx - 56 * k) + ',' + (cy + 10 * k) + '" fill="' + SMASH + '" stroke="#14532d" stroke-width="1.3"/>';
    // Segmented body
    for (var i = 0; i < 4; i++) {
      s += '<ellipse cx="' + (cx - (30 - i * 14) * k) + '" cy="' + cy + '" rx="' + (10 * k) + '" ry="' + (9 * k) + '" fill="' + SMASH + '" stroke="#14532d" stroke-width="1.2"/>';
    }
    // Stalked eyes
    s += L(cx + 22 * k, cy - 5 * k, cx + 28 * k, cy - 15 * k, '#14532d', 1.8);
    s += '<circle cx="' + (cx + 29 * k) + '" cy="' + (cy - 16 * k) + '" r="' + (4 * k) + '" fill="#ffffff" stroke="' + INK + '" stroke-width="1.3"/>';
    s += '<circle cx="' + (cx + 29 * k) + '" cy="' + (cy - 16 * k) + '" r="' + (1.6 * k) + '" fill="' + INK + '"/>';
    // Orange-red club claw
    s += L(cx + 18 * k, cy + 5 * k, cx + 34 * k, cy + 8 * k, '#9a3412', 3 * k);
    s += '<circle cx="' + (cx + 38 * k) + '" cy="' + (cy + 8 * k) + '" r="' + (7.5 * k) + '" fill="' + CLUB + '" stroke="#9a3412" stroke-width="1.4"/>';
    return s;
  }

  function spearer(cx, cy, sc) {
    var k = sc || 1;
    var s = '';
    s += '<polygon points="' + (cx - 42 * k) + ',' + cy + ' ' + (cx - 56 * k) + ',' + (cy - 9 * k) + ' ' + (cx - 56 * k) + ',' + (cy + 9 * k) + '" fill="' + SPEAR + '" stroke="#78350f" stroke-width="1.3"/>';
    for (var i = 0; i < 4; i++) {
      s += '<ellipse cx="' + (cx - (30 - i * 14) * k) + '" cy="' + cy + '" rx="' + (10 * k) + '" ry="' + (8 * k) + '" fill="#d97706" stroke="#78350f" stroke-width="1.2"/>';
    }
    s += L(cx + 22 * k, cy - 5 * k, cx + 28 * k, cy - 14 * k, '#78350f', 1.8);
    s += '<circle cx="' + (cx + 29 * k) + '" cy="' + (cy - 15 * k) + '" r="' + (4 * k) + '" fill="#ffffff" stroke="' + INK + '" stroke-width="1.3"/>';
    s += '<circle cx="' + (cx + 29 * k) + '" cy="' + (cy - 15 * k) + '" r="' + (1.6 * k) + '" fill="' + INK + '"/>';
    // Long spiny comb-like claw
    s += L(cx + 18 * k, cy + 4 * k, cx + 48 * k, cy + 2 * k, SPEAR, 3 * k);
    for (var j = 0; j < 4; j++) {
      var sx = cx + (26 + j * 6) * k;
      s += L(sx, cy + 3 * k, sx + 2 * k, cy + 10 * k, '#78350f', 1.6);
    }
    return s;
  }

  function snail(cx, cy, r) {
    r = r || 14;
    return '<circle cx="' + cx + '" cy="' + cy + '" r="' + r + '" fill="' + SHELL + '" stroke="#451a03" stroke-width="1.5"/>'
      + '<circle cx="' + cx + '" cy="' + cy + '" r="' + Math.round(r * 0.5) + '" fill="none" stroke="#fde68a" stroke-width="1.6"/>';
  }
  function fish(cx, cy, dir) {
    var d = dir || 1;
    return '<ellipse cx="' + cx + '" cy="' + cy + '" rx="12" ry="6" fill="' + FISH + '" stroke="' + SLATE + '" stroke-width="1.2"/>'
      + '<polygon points="' + (cx - 11 * d) + ',' + cy + ' ' + (cx - 19 * d) + ',' + (cy - 5) + ' ' + (cx - 19 * d) + ',' + (cy + 5) + '" fill="' + FISH + '" stroke="' + SLATE + '" stroke-width="1"/>'
      + '<circle cx="' + (cx + 6 * d) + '" cy="' + (cy - 1.5) + '" r="1.5" fill="' + INK + '"/>';
  }

  /* ===== Figures (all text size >= 22, y <= 214 at bottom, no rect/line overlaps) ===== */
  var figHook = card(
    lab(100, 26, 'Càng lao', 'Spearer', SPEAR, 22)
    + spearer(96, 110, 0.95)
    + L(200, 14, 200, 184, '#cbd5e1', 1.6)
    + lab(300, 26, 'Càng búa', 'Smasher', '#15803d', 22)
    + smasher(294, 110, 0.95)
    + lab(200, 214, 'Sao hai cặp càng khác nhau?', 'Why two different claws?', INK, 22),
    256
  );

  var figTwoGroups = card(
    lab(100, 26, 'Đầu búa tròn', 'Club claw', '#15803d', 22)
    + smasher(96, 112, 0.95)
    + L(200, 14, 200, 184, '#cbd5e1', 1.6)
    + lab(300, 26, 'Hàng gai dài', 'Spiny claw', SPEAR, 22)
    + spearer(296, 112, 0.95)
    + lab(200, 214, 'Hai nhóm tôm tích', 'Two mantis shrimp groups', INK, 22),
    256
  );

  var figReef = card(
    R(16, 14, 368, 126, WATER, '#94a3b8', 8)
    + '<polygon points="24,140 60,96 116,108 148,140" fill="' + ROCK + '" stroke="' + MUTED + '" stroke-width="1.5"/>'
    + '<polygon points="254,140 292,98 354,104 378,140" fill="' + ROCK + '" stroke="' + MUTED + '" stroke-width="1.5"/>'
    + smasher(188, 102, 0.9)
    + snail(256, 124, 13)
    + lab(200, 168, 'Rạn đá nhiều ốc, cua', 'Reefs hold snails, crabs', '#15803d', 22)
    + lab(200, 214, 'Càng búa đập vỡ vỏ cứng', 'Club claws crack hard shells', INK, 22),
    256
  );

  var figBurrow = card(
    R(16, 14, 368, 128, WATER, '#94a3b8', 8)
    + R(16, 98, 368, 44, SAND, '#d97706', 4)
    + R(96, 98, 28, 44, BURROW, '#451a03', 4)
    + '<circle cx="105" cy="94" r="4" fill="#ffffff" stroke="' + INK + '" stroke-width="1.3"/>'
    + '<circle cx="115" cy="94" r="4" fill="#ffffff" stroke="' + INK + '" stroke-width="1.3"/>'
    + '<circle cx="105" cy="94" r="1.5" fill="' + INK + '"/>'
    + '<circle cx="115" cy="94" r="1.5" fill="' + INK + '"/>'
    + fish(248, 66, -1)
    + arr(224, 66, 152, 74, '#0284c7', 2.8)
    + lab(200, 168, 'Hang dưới bùn cát mềm', 'Burrow in soft mud', SPEAR, 22)
    + lab(200, 214, 'Ló mắt rình cá bơi ngang', 'Eyes watch passing fish', INK, 22),
    256
  );

  var figMatch = card(
    lab(100, 28, 'Vỏ cứng chậm', 'Slow hard prey', '#15803d', 22)
    + snail(100, 108, 16)
    + L(200, 14, 200, 184, '#cbd5e1', 1.6)
    + lab(300, 28, 'Mồi mềm lẹ', 'Fast soft prey', SPEAR, 22)
    + fish(300, 108, -1)
    + lab(200, 214, 'Càng, chỗ ở, mồi hợp nhau', 'Claw, home, prey fit', INK, 22),
    256
  );

  /* figRealNum: exact prompt geometry (y=62 h=58 text y=86; y=132 h=58 text y=154; total h=208) */
  var figRealNum = card(
    lab(200, 26, 'Số thật từ khảo sát biển', 'Real ocean study numbers', INK, 22)
    + R(14, 62, 372, 58, '#f0fdf4', SMASH, 8)
    + lab(200, 86, 'Búa: 14–23 m/s · 70% cứng', 'Club: 14–23 m/s · 70% hard', '#166534', 22)
    + R(14, 132, 372, 58, '#fffbeb', '#d97706', 8)
    + lab(200, 154, 'Lao: 2–7 m/s · 73% mềm', 'Spear: 2–7 m/s · 73% soft', '#92400e', 22),
    208
  );

  var figOxygen = card(
    R(16, 14, 368, 128, WATER, '#94a3b8', 8)
    + R(16, 86, 368, 56, SAND, '#d97706', 4)
    + R(168, 86, 34, 56, BURROW, '#451a03', 4)
    + arr(185, 34, 185, 76, '#0284c7', 3.2)
    + '<circle cx="164" cy="48" r="4" fill="#38bdf8"/>'
    + '<circle cx="206" cy="54" r="4" fill="#38bdf8"/>'
    + lab(200, 168, 'Hang xới lớp bùn cát', 'Burrows turn soft mud', '#075985', 22)
    + lab(200, 214, 'Đưa thêm oxygen xuống đáy', 'Adds oxygen to seabed', INK, 22),
    256
  );

  /* Question figures — neutral, single ? */
  var figC1 = card(
    R(16, 14, 368, 126, WATER, '#94a3b8', 8)
    + R(16, 114, 368, 26, ROCK, '#94a3b8', 4)
    + smasher(112, 86, 0.8)
    + spearer(284, 86, 0.8)
    + lab(100, 166, 'Búa: đông', 'Club: steady', SLATE, 22)
    + lab(300, 166, 'Lao: đông', 'Spear: steady', SLATE, 22)
    + lab(200, 214, 'Sao không lấn mất nhau?', 'Why do both stay steady?', INK, 22),
    256
  );

  var figC2 = card(
    R(24, 36, 76, 78, '#fef9c3', '#94a3b8', 6) + same(62, 84, '1', SLATE, 22)
    + R(116, 36, 76, 78, '#fde68a', '#94a3b8', 6) + same(154, 84, '2', SLATE, 22)
    + R(208, 36, 76, 78, '#d6d3d1', '#94a3b8', 6) + same(246, 84, '3', SLATE, 22)
    + R(300, 36, 76, 78, '#94a3b8', '#475569', 6) + same(338, 84, '4', '#ffffff', 22)
    + lab(100, 152, 'Mềm', 'Soft', SLATE, 22)
    + lab(300, 152, 'Cứng', 'Hard', SLATE, 22)
    + lab(200, 214, 'Cách thử nào chắc nhất?', 'Which test is best?', INK, 22),
    256
  );

  var figP1 = card(
    R(24, 36, 72, 62, SAND, '#94a3b8', 6) + lab(60, 134, 'Bùn', 'Mud', SLATE, 22)
    + L(105, 22, 105, 168, '#cbd5e1', 1.4)
    + fish(152, 68, -1) + lab(152, 134, 'Cá', 'Fish', SLATE, 22)
    + L(200, 22, 200, 168, '#cbd5e1', 1.4)
    + '<ellipse cx="247" cy="68" rx="18" ry="10" fill="#cbd5e1" stroke="' + SLATE + '"/>'
    + lab(247, 134, 'Mực', 'Squid', SLATE, 22)
    + L(295, 22, 295, 168, '#cbd5e1', 1.4)
    + L(332, 92, 336, 48, '#64748b', 3) + L(344, 92, 344, 44, '#64748b', 3) + L(356, 92, 352, 50, '#64748b', 3)
    + lab(344, 134, 'Cỏ', 'Grass', SLATE, 22)
    + lab(200, 214, 'Cái nào là vô sinh?', 'Which is abiotic?', INK, 22),
    256
  );

  var figP2 = card(
    R(16, 14, 368, 104, WATER, '#94a3b8', 8)
    + R(16, 86, 368, 32, SAND, '#d97706', 4)
    + smasher(118, 66, 0.78)
    + fish(272, 56, -1)
    + lab(200, 152, 'Phúc: Búa nhanh nên giỏi hơn', 'Phuc: Faster beats all', SLATE, 22)
    + lab(200, 214, 'Phúc nhầm ở đâu?', 'Where is Phuc wrong?', INK, 22),
    256
  );

  var figP3 = card(
    R(16, 14, 368, 126, WATER, '#94a3b8', 8)
    + R(16, 108, 368, 32, SAND, '#d97706', 4)
    + '<circle cx="80" cy="108" r="14" fill="' + ROCK + '" stroke="' + MUTED + '"/>'
    + '<circle cx="122" cy="110" r="16" fill="' + ROCK + '" stroke="' + MUTED + '"/>'
    + '<circle cx="168" cy="108" r="14" fill="' + ROCK + '" stroke="' + MUTED + '"/>'
    + '<circle cx="216" cy="110" r="16" fill="' + ROCK + '" stroke="' + MUTED + '"/>'
    + '<circle cx="264" cy="108" r="14" fill="' + ROCK + '" stroke="' + MUTED + '"/>'
    + '<circle cx="310" cy="110" r="15" fill="' + ROCK + '" stroke="' + MUTED + '"/>'
    + fish(200, 56, -1)
    + lab(200, 168, 'Đá phủ kín đáy mềm', 'Rocks cover soft mud', SLATE, 22)
    + lab(200, 214, 'Tôm càng lao ra sao?', 'What happens to spearers?', INK, 22),
    256
  );

  /* figP4: strictly NO 720, 960, 240, 1440 */
  var figP4 = card(
    R(18, 18, 174, 68, '#f8fafc', '#94a3b8', 8, 'class="p4-tile"')
    + lab(105, 44, '5 ô × 2 m²', '5 × 2 m²', SLATE, 22)
    + R(208, 18, 174, 68, '#f8fafc', '#94a3b8', 8, 'class="p4-tile"')
    + lab(295, 44, 'Đếm 15 hang', '15 burrows', SLATE, 22)
    + R(18, 102, 174, 68, '#f8fafc', '#94a3b8', 8, 'class="p4-tile"')
    + lab(105, 128, 'Bãi 640 m²', '640 m² flat', SLATE, 22)
    + R(208, 102, 174, 68, '#f8fafc', '#94a3b8', 8, 'class="p4-tile"')
    + lab(295, 128, '3/4 có tôm', '3/4 occupied', SLATE, 22)
    + lab(200, 214, 'Ước lượng bao nhiêu con?', 'Estimated shrimp count?', INK, 22),
    256
  );

  var figP5 = card(
    R(18, 44, 62, 62, '#f8fafc', '#94a3b8', 8) + same(49, 84, '1', SLATE, 24)
    + R(93, 44, 62, 62, '#f8fafc', '#94a3b8', 8) + same(124, 84, '2', SLATE, 24)
    + R(168, 44, 62, 62, '#f8fafc', '#94a3b8', 8) + same(199, 84, '3', SLATE, 24)
    + R(243, 44, 62, 62, '#f8fafc', '#94a3b8', 8) + same(274, 84, '4', SLATE, 24)
    + R(318, 44, 62, 62, '#f8fafc', '#94a3b8', 8) + same(349, 84, '5', SLATE, 24),
    150
  );

  var P6_ROWS = [
    ['A', '88', '14'],
    ['B', '23', '1'],
    ['C', '76', '3'],
    ['D', '51', '8']
  ];
  var figP6 = card(
    lab(200, 26, 'Bãi nào hợp cả hai mức?', 'Which beach fits both?', INK, 22)
    + R(14, 60, 372, 56, '#f1f5f9', '#94a3b8', 6)
    + lab(60, 84, 'Bãi', 'Site', SLATE, 22)
    + lab(184, 84, 'Mềm (%)', 'Soft (%)', SLATE, 22)
    + lab(312, 84, 'Lưới/th', 'Trawls', SLATE, 22)
    + P6_ROWS.map(function (r, i) {
      var y0 = 124 + i * 58;
      return R(14, y0, 372, 50, '#ffffff', '#94a3b8', 6, 'class="trow" data-site="' + r[0] + '" data-soft="' + r[1] + '" data-trawl="' + r[2] + '"')
        + same(60, y0 + 33, r[0], INK, 22)
        + same(184, y0 + 33, r[1], SLATE, 22)
        + same(312, y0 + 33, r[2], SLATE, 22);
    }).join(''),
    364
  );

  var figA1 = card(
    R(24, 24, 152, 108, WATER, '#94a3b8', 6)
    + R(24, 104, 152, 28, SAND, '#d97706', 3)
    + spearer(96, 82, 0.72)
    + lab(100, 162, 'Bể khác', 'Others', SLATE, 22)
    + L(200, 18, 200, 180, '#cbd5e1', 1.6)
    + R(224, 24, 152, 108, WATER, '#94a3b8', 6)
    + '<circle cx="248" cy="118" r="10" fill="' + ROCK + '" stroke="' + MUTED + '"/>'
    + '<circle cx="278" cy="118" r="11" fill="' + ROCK + '" stroke="' + MUTED + '"/>'
    + '<circle cx="310" cy="118" r="10" fill="' + ROCK + '" stroke="' + MUTED + '"/>'
    + '<circle cx="344" cy="118" r="11" fill="' + ROCK + '" stroke="' + MUTED + '"/>'
    + spearer(296, 86, 0.72)
    + lab(300, 162, 'Bể 3: sỏi to', 'Tank 3: gravel', SLATE, 22)
    + lab(200, 214, 'Nghi gì và kiểm ra sao?', 'Suspect and test?', INK, 22),
    256
  );

  var figA2 = card(
    R(24, 20, 152, 108, WATER, '#94a3b8', 6)
    + '<circle cx="146" cy="48" r="14" fill="#fbbf24" stroke="#d97706" stroke-width="1.4"/>'
    + R(24, 102, 152, 26, SAND, '#d97706', 3)
    + R(86, 102, 22, 26, BURROW, '#451a03', 3)
    + lab(100, 162, 'Ban ngày', 'Daytime', SLATE, 22)
    + L(200, 18, 200, 180, '#cbd5e1', 1.6)
    + R(224, 20, 152, 108, '#1e293b', '#475569', 6)
    + '<circle cx="344" cy="48" r="12" fill="#e2e8f0"/>'
    + '<circle cx="350" cy="44" r="10" fill="#1e293b"/>'
    + R(224, 102, 152, 26, '#a16207', '#78350f', 3)
    + R(286, 102, 22, 26, '#451a03', '#1c1917', 3)
    + lab(300, 162, 'Ban đêm', 'Nighttime', SLATE, 22)
    + lab(200, 214, 'So ngày đêm sao công bằng?', 'How to compare fairly?', INK, 22),
    256
  );

  /* figA3: strictly neutral greyscale, NO hands touching shrimp */
  var figA3 = card(
    R(40, 24, 320, 114, '#f1f5f9', '#94a3b8', 8)
    + R(40, 96, 320, 42, '#e2e8f0', '#94a3b8', 4)
    + R(184, 96, 32, 42, '#475569', '#1e293b', 4)
    + '<circle cx="195" cy="91" r="4.5" fill="#ffffff" stroke="' + INK + '" stroke-width="1.5"/>'
    + '<circle cx="205" cy="91" r="4.5" fill="#ffffff" stroke="' + INK + '" stroke-width="1.5"/>'
    + '<circle cx="195" cy="91" r="1.8" fill="' + INK + '"/>'
    + '<circle cx="205" cy="91" r="1.8" fill="' + INK + '"/>'
    + lab(200, 166, 'Hang có hai mắt ló lên', 'Eyes peeking from burrow', SLATE, 22)
    + lab(200, 214, 'Em tính thò tay: làm gì?', 'Sibling reaches: what now?', INK, 22),
    256
  );

  var figSummary = card(
    lab(200, 26, 'Hai nhóm tôm tích biển', 'Two mantis shrimp groups', INK, 22)
    + lab(72, 92, 'Càng búa', 'Smasher', '#166534', 22)
    + lab(72, 148, 'Rạn đá', 'Reef', SLATE, 22)
    + lab(72, 204, 'Vỏ cứng', 'Hard prey', SLATE, 22)
    + L(136, 66, 136, 232, '#cbd5e1', 1.5)
    + lab(200, 92, 'Càng lao', 'Spearer', SPEAR, 22)
    + lab(200, 148, 'Đáy mềm', 'Soft mud', SLATE, 22)
    + lab(200, 204, 'Mồi mềm', 'Soft prey', SLATE, 22)
    + L(264, 66, 264, 232, '#cbd5e1', 1.5)
    + lab(332, 92, 'Hang cát', 'Burrow', '#075985', 22)
    + lab(332, 148, 'Thêm khí', 'Oxygen', SLATE, 22)
    + lab(332, 204, 'Xem xa', 'Stay back', SLATE, 22),
    256
  );

  var altReef = q('Tôm tích càng búa thân xanh lục, càng tròn đỏ cam ở rạn đá xám hồng, cạnh con ốc vỏ xoắn nâu.',
    'A green smasher mantis shrimp with orange-red club claws on a grey-pink rocky reef beside a brown spiral snail.');
  var altBurrow = q('Tôm tích càng lao núp trong hang ống nâu đậm dưới nền bùn vàng cát, chỉ ló đôi mắt canh con cá bạc bơi ngang.',
    'A spearer mantis shrimp inside a dark brown burrow in sandy yellow mud, only eyes peeking out as a silver fish swims by.');
  var altOxygen = q('Hang ống nâu đậm xuyên xuống lớp bùn vàng cát giúp xới đáy và đưa oxygen từ nước biển xanh nhạt xuống sâu.',
    'A dark brown burrow in sandy yellow mud turns the sediment and brings oxygen from light blue seawater deeper down.');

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
    id: 'b8-two-stomatopods',
    version: 1,
    minutes: 30,
    summary: q(
      'Bài mở rộng môi trường sống: cùng là tôm tích mà sao con đập vỏ ốc, con núp hang đâm cá?',
      'An extension on habitats: why do some mantis shrimps smash shells while others spear fish from burrows?'
    ),
    terms: [
      q('môi trường sống', 'habitat'),
      q('nhân tố sinh thái', 'ecological factor'),
      q('nhân tố vô sinh', 'abiotic factor'),
      q('nhân tố hữu sinh', 'biotic factor'),
      q('quần thể', 'population'),
      q('quần xã', 'community'),
      q('cạnh tranh', 'competition')
    ],
    videos: [
      { kind: 'video', lang: 'vi', source: 'Cùng An Khám Phá Sự Sống', verified: '2027-01-02', title: q('Vòng đời tôm tít, từ ấu trùng tới lúc giữ trứng', 'A mantis shrimp’s life, from larva to guarding eggs (in Vietnamese)'), url: 'https://www.youtube.com/watch?v=9SOpNEV_bGo' },
      { kind: 'video', lang: 'en', source: 'Deep Look', verified: '2027-01-02', title: q('Tôm tích đập ốc, đâm cá và đôi mắt lạ (tiếng Anh)', 'The snail-smashing, fish-spearing mantis shrimp'), url: 'https://www.youtube.com/watch?v=Lm1ChtK9QDU' }
    ],
    steps: {
      hook: {
        scenario: q(
          'Mẹ đi chợ về, trong rổ có mấy con tôm tích. Con ngó cặp càng: dài, mép có một hàng gai nhọn như cái lược. Tối, coi phim về biển, con thấy một con tôm tích khác, xanh đỏ sặc sỡ, càng nó lại có cục tròn như đầu búa, gõ một phát là vỏ ốc nứt. Ủa, cùng là tôm tích mà sao hai cặp càng khác nhau dữ vậy?',
          'Mum comes home from the market with mantis shrimps in her basket. You spot their long claws lined with sharp spines like a comb. That night on a sea show, another colourful mantis shrimp has rounded hammer-like clubs that crack a snail shell in one strike. Both are mantis shrimps—why are their claws so different?'
        ),
        prompt: q('Theo con, vì sao hai nhóm tôm tích lại có hai kiểu càng khác hẳn nhau như vậy?', 'Why do you think two groups of mantis shrimps have such different claws?'),
        figure: {
          svg: figHook,
          alt: q('Hai con tôm tích nhìn ngang: bên trái con càng lao màu be nâu có hàng gai dài, bên phải con càng búa xanh lục có cục tròn đỏ cam, kèm câu hỏi sao khác nhau.',
            'Side view of two mantis shrimps: beige-brown spearer with spiny claws on the left, green smasher with orange-red club claws on the right, asking why they differ.')
        },
        options: [
          { text: q('Vì con nào lớn tuổi hơn thì hàng gai nhọn trên càng rụng dần rồi tròn thành đầu búa', 'Because older shrimps shed their sharp claw spines until the tips turn into round clubs') },
          { text: q('Vì hai nhóm sống ở nơi khác nhau và săn kiểu mồi khác hẳn nhau dưới biển', 'Because the two groups live in different habitats and hunt very different prey') },
          { text: q('Vì con càng búa sống ở vùng nước rất lạnh nên vỏ càng đóng dày lên thành cục tròn', 'Because smashers live in very cold water that makes their claw shells thicken into clubs') }
        ],
        answer: 1,
        reveal: q(
          'Tôm tích có mấy trăm loài, chia hai nhóm chính. Nhóm càng búa thường ở rạn đá săn mồi vỏ cứng; nhóm càng lao thường đào hang đáy mềm rình mồi mềm bơi nhanh.',
          'There are hundreds of mantis shrimp species in two main groups. Smashers usually live on rocky reefs hunting hard-shelled prey; spearers usually dig burrows in soft sediment to ambush fast soft prey.'
        )
      },
      explore: {
        intro: q(
          'Con thử hai trò đoán trước. Mọi tình huống ở trò 1 đều là giả sử để tập suy luận. Đoán xong hình mới hiện kết quả; mỗi câu chỉ tính lần đoán đầu.',
          'Try two guess-first games. Every scenario in Game 1 is assumed for reasoning practice. Results show only after you guess; only your first try counts.'
        ),
        widget: 'b8-two-stomatopods/lab',
        tasks: [
          { id: 'b8ti-t1', auto: true, text: q('Mở Tối nay tôm càng lao dễ bắt mồi hơn hay khó hơn? Đoán đúng ngay lần đầu ở 4 câu.', 'Open Is hunting easier or harder for the spearer tonight? Get 4 cases right on the first try.') },
          { id: 'b8ti-t2', auto: true, text: q('Mở Cái này hợp với càng nào? Đoán đúng ngay lần đầu ở 4 câu.', 'Open Which claw type does this fit? Get 4 cases right on the first try.') },
          { id: 'b8ti-t3', auto: false, text: q('Tự trả lời rồi đánh dấu: kiểu càng, nơi ở và món ăn của mỗi nhóm đi với nhau ra sao?', 'Answer for yourself, then tick: how do claw type, habitat, and prey go together for each group?') }
        ]
      },
      why: {
        blocks: [
          {
            type: 'chain',
            title: q('Hai kiểu càng, hai chỗ ở, hai món ăn', 'Two claw types, two homes, two kinds of prey'),
            items: [
              {
                svg: figTwoGroups,
                alt: q('Tôm tích chia hai nhóm chính: bên trái càng búa tròn đỏ cam, bên phải càng lao dài có hàng gai.',
                  'Mantis shrimps split into two main groups: orange-red club claws on the left and long spiny spear claws on the right.'),
                text: q('Tôm tích (tôm tít, bề bề) có mấy trăm loài, chia hai nhóm theo kiểu càng.',
                  'Mantis shrimps have hundreds of species divided into two main groups by claw shape.')
              },
              {
                svg: figReef, alt: altReef,
                text: q('Nhóm càng búa thường ở rạn san hô, kẽ đá, tìm ốc, cua, trai vỏ cứng để đập.',
                  'Smashers usually live on reefs and crevices, hunting slow hard-shelled snails, crabs, and clams.')
              },
              {
                svg: figBurrow, alt: altBurrow,
                text: q('Nhóm càng lao thường đào hang đáy bùn cát mềm, ló mắt chờ cá con hay tôm nhỏ.',
                  'Spearers usually dig burrows in soft mud and sand, peeking out to ambush small fish or shrimp.')
              },
              {
                svg: figMatch,
                alt: q('So sánh hai bộ ăn khớp: bên trái ốc vỏ cứng chậm chạp, bên phải cá bạc thân mềm bơi lẹ.',
                  'Comparison of matching traits: a slow hard-shelled snail on the left and a fast soft silver fish on the right.'),
                text: q('Kiểu càng, chỗ ở và món ăn đi thành một bộ khớp nhau, không phải tôm tự chọn càng.',
                  'Claw shape, habitat, and prey form a matched set; shrimps do not choose their claws.')
              }
            ]
          },
          {
            type: 'check',
            question: mc('b8ti-c1', 'explain',
              q('Giả sử bãi vụn san hô có hai loài tôm tích cùng cỡ: một càng búa, một càng lao. Mười năm liền cả hai vẫn đông. Vì sao không loài nào lấn mất loài kia?',
                'Suppose one coral-rubble flat holds two equal-sized mantis shrimp species: one smasher, one spearer. For ten years both stay abundant. Why does neither crowd the other out?'),
              [
                [q('Hai loài cùng họ tôm tích nên biết chia bãi và nhường mồi cho nhau', 'Both are mantis shrimps so they share the flat and give way to each other'),
                  q('Con cá, con tôm ngoài biển có biết nhường mồi cho loài khác không?', 'Do fish and shrimp in the sea give up food for another species?')],
                [q('Biển rất rộng nên thức ăn ở bãi lúc nào cũng dư, ăn bao nhiêu cũng không hết', 'The ocean is so vast that food on the flat is always endless and never runs short'),
                  q('Bãi nhỏ thì số ốc và số cá con có giới hạn không?', 'On a small flat, is the number of snails and small fish limited?')],
                [q('Món chính của hai loài khác nhau nên chúng ít cạnh tranh giành thức ăn', 'Their main prey differ, so they compete little for the same food'),
                  q('Loài càng búa chủ yếu ăn mồi vỏ cứng còn loài càng lao chủ yếu bắt mồi mềm bơi nhanh.', 'The smasher mainly eats hard-shelled prey while the spearer mainly catches fast soft prey.'), true],
                [q('Loài càng lao đẻ nhiều hơn nên bù được số con bị loài càng búa ăn mất', 'The spearer breeds faster, which makes up for those eaten by the smasher'),
                  q('Đề có nói loài này ăn loài kia không?', 'Does the question say that one species eats the other?')]
              ],
              q('Phần lớn thức ăn của loài càng búa là mồi vỏ cứng, còn loài càng lao chủ yếu săn mồi mềm bơi nhanh. Do ít giành nhau cùng nguồn thức ăn, cả hai quần thể có thể sống chung lâu dài trong quần xã.',
                'Smashers mostly eat hard-shelled prey while spearers mainly hunt fast soft prey. With little competition for the same food, both populations can persist together in the community.'),
              {
                svg: figC1,
                alt: q('Bãi vụn đá có cả tôm càng búa và tôm càng lao sống chung và đều đông, kèm câu hỏi vì sao không loài nào lấn mất loài kia.',
                  'A rubble flat with both a smasher and a spearer staying abundant, asking why neither crowds the other out.')
              })
          },
          {
            type: 'callout', kind: 'myth',
            text: q('“Tôm tích nào cũng đấm vỡ vỏ ốc.” Không: nhiều loài có càng lao, chuyên ghim mồi thân mềm như cá con hay mực nhỏ.',
              '“Every mantis shrimp smashes shells.” No: many species are spearers that impale soft prey like small fish or squid.')
          },
          {
            type: 'callout', kind: 'myth',
            text: q('“Càng lao chậm hơn nên là càng dở.” Không: nó vươn dài, đủ lẹ để ghim con cá đang bơi vụt ngang miệng hang.',
              '“Spearer claws are slower so they are worse.” No: they reach far and move fast enough to impale fish darting past.')
          },
          {
            type: 'chain',
            title: q('Số thật ngoài biển và lợi ích của cái hang', 'Real ocean numbers and what burrows do'),
            items: [
              {
                svg: figRealNum,
                alt: q('Hai khung số thật: càng búa vung 14 tới 23 m/s và ăn chừng 70% mồi vỏ cứng; càng lao 2 tới 7 m/s và ăn chừng 73% mồi mềm.',
                  'Two real-number cards: smashers strike at 14–23 m/s with about 70% hard prey; spearers strike at 2–7 m/s with about 73% soft prey.'),
                text: q('Số thật: càng búa vung 14 tới 23 m/s; càng lao 2 tới 7 m/s nhưng vươn dài hơn.',
                  'Real numbers: smashers strike at 14 to 23 m/s; spearers strike at 2 to 7 m/s with longer reach.')
              },
              {
                svg: figReef, alt: altReef,
                text: q('Ở cùng bãi vụn san hô, mồi cứng chiếm chừng 70% ở loài búa, mồi mềm 73% ở loài lao.',
                  'On one rubble flat, hard prey made up about 70% for smashers and soft prey 73% for spearers.')
              },
              {
                svg: figMatch,
                alt: q('Minh hoạ hai món mồi chính: vỏ cứng và mồi mềm; cả hai nhóm đều ăn lẫn một phần món kia.',
                  'Illustration of both main prey types; each group still eats a share of the other prey type.'),
                text: q('Cả hai nhóm đều ăn lẫn món kia một phần, nên luôn dùng từ thường hay phần lớn.',
                  'Each group still eats some of the other prey, so we say usually or mostly rather than always.')
              },
              {
                svg: figOxygen, alt: altOxygen,
                text: q('Hang tôm tích giúp xới lớp bùn cát đáy biển, đưa thêm oxygen xuống sâu cho sinh vật khác.',
                  'Mantis shrimp burrows turn over seabed mud and bring more oxygen deeper for other organisms.')
              }
            ]
          },
          {
            type: 'check',
            question: mc('b8ti-c2', 'real-world',
              q('Giả sử muốn kiểm riêng ĐỘ MỀM CỦA ĐÁY có làm loài càng lao chọn chỗ đào hang không. Cách nào chắc nhất?',
                'Suppose you want to test whether BOTTOM SOFTNESS alone guides where spearers dig burrows. Which method is most reliable?'),
              [
                [q('Một bể gồm 4 khay từ mềm tới cứng, cùng cỡ, cùng sâu; thả 12 con, lặp 3 lần đổi chỗ khay, đếm hang', 'One tank with 4 equal trays from soft to hard; 12 shrimps, 3 runs swapping tray spots, count burrows'),
                  q('Giữ cố định nước, cỡ khay, số tôm và đổi vị trí khay qua 3 lần giúp tách riêng ảnh hưởng của độ mềm đáy.', 'Holding water, tray size, and shrimp count constant while swapping tray positions across 3 runs isolates bottom softness.'), true],
                [q('Đặt 4 bể có độ mềm đáy khác nhau nhưng mỗi bể lại pha nhiệt độ nước nóng lạnh một kiểu khác nhau', 'Use 4 tanks with different bottom softness, but keep each tank at a different water temperature'),
                  q('Tôm chọn bể đó vì đáy mềm, hay vì nước ấm?', 'Did they pick that tank for its soft bottom or its warm water?')],
                [q('Xếp 4 khay đáy từ mềm tới cứng trong một bể, nhưng riêng khay mềm nhất lại thả nhiều cá con hơn hẳn', 'Place 4 trays from soft to hard in one tank, yet put far more small fish over the softest tray'),
                  q('Tôm tới khay đó vì đáy mềm, hay vì có nhiều cá?', 'Did they come for the soft bottom or for the extra fish?')],
                [q('Thả duy nhất 1 con tôm vô bể có 4 khay khác độ mềm, quan sát đúng 1 lần coi nó bò tới khay nào trước', 'Put just 1 shrimp into a tank with 4 trays and watch once to see which tray it walks to first'),
                  q('Nếu con tôm đó chỉ tình cờ bò ngang thì sao?', 'What if that one shrimp just wandered there by chance?')]
              ],
              q('Dùng một bể chia 4 khay cùng cỡ, cùng sâu từ mềm tới cứng, thả 12 con và lặp 3 lần có đổi vị trí khay giúp giữ mọi điều kiện khác như nhau, chỉ đổi độ mềm của đáy.',
                'Using one tank with 4 equal trays from soft to hard, 12 shrimps, and 3 repeated runs swapping tray positions keeps all other conditions fixed so only bottom softness varies.'),
              {
                svg: figC2,
                alt: q('Bốn khay đánh số 1, 2, 3, 4 chuyển màu từ mềm sang cứng, kèm câu hỏi cách thử nào chắc nhất.',
                  'Four numbered trays 1 to 4 graded from soft to hard, asking which test is most reliable.')
              })
          },
          {
            type: 'callout', kind: 'warning',
            text: q('Đừng thò tay vô hang, đừng cầm tôm tích: càng đâm rách tay. Bị đâm: rửa nước sạch, kêu người lớn. Máu chảy không ngừng: gọi 115 hoặc 113.',
              'Never reach into burrows or hold mantis shrimps: their claws cut deep. If struck, wash with clean water and tell an adult. Non-stop bleeding: call 115 or 113.')
          }
        ]
      },
      summary: {
        figure: {
          svg: figSummary,
          alt: q('Sơ đồ ba cột: càng búa ở rạn đá săn vỏ cứng; càng lao ở đáy mềm săn mồi mềm; hang đưa thêm oxygen và cần xem từ xa.',
            'Three-column summary: smashers on reefs hunt hard prey; spearers in soft mud hunt soft prey; burrows add oxygen and we observe from afar.')
        },
        keyPoints: [
          { svg: figReef, alt: altReef, text: q('Càng búa thường ở rạn đá, đập ốc cua vỏ cứng.', 'Smashers usually live on reefs and crack hard shells.') },
          { svg: figBurrow, alt: altBurrow, text: q('Càng lao đào hang đáy mềm, rình ghim cá tôm nhanh.', 'Spearers dig soft-mud burrows to ambush fast prey.') },
          { svg: figOxygen, alt: altOxygen, text: q('Hang tôm xới bùn cát, đưa thêm oxygen xuống đáy biển.', 'Burrows turn seabed mud and bring oxygen deeper down.') }
        ],
        links: [
          { lesson: 'b8-ecological-factors', note: q('Ôn lại môi trường sống và nhân tố vô sinh, hữu sinh.', 'Review habitats together with abiotic and biotic factors.') },
          { lesson: 'b8-ecosystem', note: q('Xem lại cách các loài nối với nhau qua thức ăn trong hệ sinh thái.', 'Review how species connect through food inside an ecosystem.') }
        ]
      },
      practice: {
        questions: [
          mc('b8ti-p1', 'connect',
            q('Với một con tôm tích càng lao, yếu tố nào sau đây là nhân tố VÔ SINH giúp nó sống được ở nơi ở của mình?',
              'For a spearer mantis shrimp, which of the following is an ABIOTIC factor that helps it live in its habitat?'),
            [
              [q('Đàn cá con thường bơi ngang miệng hang', 'Schools of small fish swimming past the burrow'),
                q('Cá con có lớn lên và sinh sản không?', 'Do small fish grow and breed?')],
              [q('Lớp đáy bùn cát mềm để nó đào được hang', 'A soft mud-and-sand bottom where it digs burrows'),
                q('Đáy bùn cát mềm là phần không sống (vô sinh) tạo chỗ đào hang núp cho tôm càng lao.', 'Soft mud and sand are non-living (abiotic) and let the spearer dig its shelter.'), true],
              [q('Con mực lớn rình săn tôm gần đáy biển', 'A larger squid hunting shrimp near the seabed'),
                q('Con mực là vật sống hay vật không sống?', 'Is a squid living or non-living?')],
              [q('Đám cỏ biển mọc rậm ở gần quanh miệng hang', 'Clumps of seagrass growing near the burrow mouth'),
                q('Cỏ biển có cần ánh sáng để lớn không?', 'Does seagrass need light to grow?')]
            ],
            q('Nhân tố vô sinh là yếu tố không sống như ánh sáng, nước, nhiệt độ, chất đáy. Lớp đáy bùn cát mềm không sống, còn cá con, mực lớn và cỏ biển đều là nhân tố hữu sinh.',
              'Abiotic factors are non-living conditions such as light, water, temperature, and sediment. Soft mud and sand are non-living, whereas fish, squid, and seagrass are biotic.'),
            {
              svg: figP1,
              alt: q('Bốn ô trung tính vẽ nền bùn mềm, cá con, con mực và cỏ biển, kèm câu hỏi cái nào là nhân tố vô sinh.',
                'Four neutral tiles showing soft mud, a small fish, a squid, and seagrass, asking which is abiotic.')
            }),
          mc('b8ti-p2', 'find-error',
            q('Bạn Phúc nói: "Càng búa vung nhanh hơn nên thả xuống bãi bùn nào nó cũng bắt mồi giỏi hơn càng lao." Phúc nhầm ở đâu?',
              'Phuc says: "Smasher claws strike faster, so on any mudflat a smasher will always hunt better than a spearer." Where is Phuc wrong?'),
            [
              [q('Càng búa thật ra vung chậm hơn càng lao rất nhiều lần', 'Smasher claws actually strike many times slower than spearer claws'),
                q('Số đo ngoài biển cho thấy càng nào vung nhanh hơn?', 'In the real measurements, which claw swings faster?')],
              [q('Trên bãi bùn mềm không có con mồi nào sống được cả', 'No prey animals at all can survive on a soft mudflat'),
                q('Vậy tôm càng lao sống ở bãi bùn ăn gì?', 'Then what do spearers living on mudflats eat?')],
              [q('Càng búa nặng quá nên con tôm sẽ lún xuống bùn rồi chết ngạt', 'Smasher claws are so heavy that the shrimp would sink in'),
                q('Tôm tích nhẹ vậy thì có dễ lún xuống bùn không?', 'Would such a light shrimp really sink into mud?')],
              [q('Bãi bùn nhiều cá tôm bơi lẹ, càng lao vươn dài mới hợp', 'Mudflats hold fast fish and shrimp; long spearers fit best'),
                q('Đập mạnh mà tầm ngắn khó ghim mồi mềm bơi lẹ; càng lao vươn dài từ hang mới hợp bãi bùn.', 'Short club strikes miss fast soft prey; long-reaching spearer claws from a burrow suit mudflats.'), true]
            ],
            q('Càng nhanh không có nghĩa là hợp mọi chỗ. Ở bãi bùn mềm, mồi chính là cá con, tôm nhỏ bơi lẹ và ít động vật vỏ cứng; càng lao vươn dài từ trong hang mới bắt hiệu quả.',
              'Faster strikes do not suit every habitat. On soft mudflats, prey are mainly fast fish and shrimp with few hard shells, so a spearer’s long reach from a burrow works far better.'),
            {
              svg: figP2,
              alt: q('Hình tôm càng búa ở bãi bùn bên cạnh con cá con bơi lẹ và câu nói của bạn Phúc, kèm câu hỏi Phúc nhầm ở đâu.',
                'A smasher on a mudflat beside a fast fish with Phuc’s claim, asking where Phuc is wrong.')
            }),
          mc('b8ti-p3', 'what-if',
            q('Giả sử người ta đổ đá phủ kín một bãi bùn mềm. Vài tháng sau, quần thể tôm tích càng lao ở đó dễ ra sao nhất?',
              'Suppose people dump rocks covering an entire soft mudflat. A few months later, what will most likely happen to the spearer population there?'),
            [
              [q('Không đào được hang để núp nên chúng giảm mạnh hoặc bỏ sang chỗ khác, dù cá con vẫn bơi ngang', 'Unable to dig burrows to hide, they decline sharply or leave, even though small fish still swim past'),
                q('Mất lớp đáy mềm thì tôm càng lao mất chỗ đào hang rình mồi và trốn kẻ thù nên khó trụ lại.', 'Without soft mud to dig burrows for ambush and shelter, spearers cannot stay even with fish around.'), true],
              [q('Chúng tăng đông gấp đôi ngay vì cá con bơi ngang sẽ dồn lại quanh các hòn đá mới đổ', 'They quickly double in number because passing fish gather around the newly dumped rocks'),
                q('Mồi vẫn còn đó, nhưng tôm rình mồi ở đâu?', 'The prey is still there, but where would they hide and wait?')],
              [q('Càng gai của chúng cứng dần thành đầu búa trong vài tháng để chuyển sang đập ốc trên đá', 'Their spiny claws harden into clubs within months so they switch to smashing snails on rocks'),
                q('Con gà có mọc được chân vịt khi dọn ra ở gần ao không?', 'Would a chicken grow duck feet after moving next to a pond?')],
              [q('Số lượng giữ nguyên hoàn toàn vì nước biển phía trên vẫn mặn và có đủ oxygen như trước', 'Their numbers stay completely unchanged because the seawater above is still salty with enough oxygen'),
                q('Nước vẫn vậy, còn lớp đáy thì sao?', 'The water is the same, but what about the seabed?')]
            ],
            q('Tôm tích càng lao cần lớp đáy bùn cát mềm để đào hang ẩn nấp và rình mồi. Khi đá phủ kín đáy, dù vẫn có cá bơi ngang, chúng không đào được hang nên số lượng dễ giảm mạnh hoặc bỏ đi.',
              'Spearer mantis shrimps need soft mud and sand to dig burrows for shelter and ambush. Once rocks cover the bottom, they cannot burrow even if fish remain, so numbers drop or they leave.'),
            {
              svg: figP3,
              alt: q('Bãi bùn mềm bị phủ kín một lớp đá tròn xám trong khi cá con vẫn bơi phía trên, kèm câu hỏi tôm càng lao sẽ ra sao.',
                'A soft mudflat covered by grey rocks while small fish still swim above, asking what happens to spearers.')
            }),
          {
            id: 'b8ti-p4', type: 'numeric', kind: 'compute',
            prompt: q('Giả sử đặt 5 khung (mỗi khung 2 m²) trên bãi rộng 640 m², đếm 15 hang. Cứ 4 hang có 3 hang có tôm (mỗi hang 1 con). Ước lượng trên bãi đó có bao nhiêu con?',
              'Suppose a team places 5 frames of 2 m² each on a 640 m² mudflat and counts 15 burrows in total. 3 of every 4 burrows hold 1 shrimp each. Estimate how many shrimp live on the flat.'),
            figure: {
              svg: figP4,
              alt: q('Bốn ô dữ kiện: 5 khung nhân 2 m², đếm được 15 hang, bãi rộng 640 m², 3 phần 4 số hang có tôm, kèm câu hỏi ước lượng bao nhiêu con.',
                'Four data tiles: 5 frames of 2 m², 15 burrows counted, 640 m² flat, 3/4 of burrows occupied, asking for the estimated shrimp count.')
            },
            answer: 720, tolerance: 0, unit: q('con', 'shrimp'),
            commonErrors: [
              { value: 960, feedback: q('Hang nào cũng có tôm ở hả con?', 'Does every burrow have a shrimp in it?') },
              { value: 240, feedback: q('Con đang đếm hang có tôm hay hang trống?', 'Are you counting burrows with shrimps or empty ones?') },
              { value: 1440, feedback: q('Mỗi khung rộng mấy mét vuông?', 'How many square metres does each frame cover?') }
            ],
            hint: q('Số hang đếm được nằm trên bao nhiêu mét vuông, và có phải hang nào cũng có tôm không?', 'How many square metres did the counted burrows cover, and does every burrow hold a shrimp?'),
            wrongFeedback: q('Con đã tính đủ diện tích các khung chưa, và số của con là số hang hay số tôm?', 'Did you count the full area of the frames, and is your number burrows or shrimps?'),
            explain: q('5 khung có tổng diện tích 5 × 2 = 10 m², nên trung bình 15 : 10 = 1,5 hang/m². Cả bãi 640 m² ước tính 1,5 × 640 = 960 hang; số con tôm ước lượng là 960 × 3 : 4 = 720 con.',
              'Five frames cover 5 × 2 = 10 m², giving 15 / 10 = 1.5 burrows/m². The 640 m² flat has about 1.5 × 640 = 960 burrows, and 960 × 3 / 4 = 720 shrimp.')
          },
          {
            id: 'b8ti-p5', type: 'order', kind: 'explain',
            prompt: q('Sắp đúng thứ tự năm chặng săn mồi của một con tôm tích càng lao.', 'Put these five hunting stages of a spearer mantis shrimp in order.'),
            figure: {
              svg: figP5,
              alt: q('Năm ô số trống 1, 2, 3, 4, 5 để sắp thứ tự năm chặng săn mồi của tôm tích càng lao.',
                'Five blank numbered boxes 1, 2, 3, 4, 5 for ordering the spearer’s hunting stages.')
            },
            items: [
              { text: q('Đào cái hang trong lớp bùn cát mềm', 'Dig a burrow in the soft mud and sand') },
              { text: q('Núp trong hang, chỉ ló đôi mắt ra ngoài', 'Hide inside the burrow with only eyes peeking out') },
              { text: q('Cá con bơi ngang qua sát miệng hang', 'A small fish swims right past the burrow mouth') },
              { text: q('Phóng cặp càng dài ra ghim lấy con cá', 'Shoot the long spiny claws out to impale the fish') },
              { text: q('Kéo con mồi xuống sâu bên trong hang', 'Pull the caught prey down inside the burrow') }
            ],
            hint: q('Nghĩ xem tôm cần chuẩn bị chỗ núp trước, rồi chờ chuyện gì tới mới phóng càng được?', 'Think what shelter the shrimp prepares first, then what must happen before it can strike.'),
            wrongFeedback: q('Chưa đúng trình tự. Con tìm xem chặng nào phải xảy ra rồi thì chặng kia mới bắt đầu được?', 'Not the right order yet. Which stage must happen before another can begin?'),
            explain: q('Tôm càng lao đào hang trước, núp bên trong ló mắt rình, đợi cá con bơi ngang miệng hang thì phóng càng ghim lại rồi kéo mồi xuống hang.',
              'The spearer digs its burrow first, hides with only eyes peeking out, waits for a small fish to pass, strikes to impale it, and drags the prey down inside.')
          },
          mc('b8ti-p6', 'real-world',
            q('Giả sử bảng so bốn bãi biển (đáy mềm 23 tới 88%; kéo lưới 1 tới 14 lần/tháng). Khu bảo vệ tôm càng lao cần đáy mềm ít nhất 70% và nhiều nhất 5 lần kéo lưới/tháng. Chọn bãi nào?',
              'Suppose the table compares four beaches (soft bottom 23 to 88%; trawling 1 to 14 times/month). A spearer reserve needs at least 70% soft bottom and at most 5 trawls/month. Which beach fits?'),
            [
              [q('Bãi A, vì có tới 88% đáy mềm, nhiều nhất trong cả bảng', 'Beach A, because 88% soft bottom is the most in the whole table'), q('Cột đáy mềm thì đạt, còn cột kéo lưới thì sao?', 'The soft bottom passes, but what about the trawling?')],
              [q('Bãi B, vì mỗi tháng chỉ bị kéo lưới 1 lần, ít nhất bảng', 'Beach B, because it gets only 1 trawl a month'), q('Cột kéo lưới thì đạt, còn cột đáy mềm thì sao?', 'The trawling passes, but what about the soft bottom?')],
              [q('Bãi C, vì 76% đáy mềm và 3 lần kéo lưới đều đạt mức', 'Beach C, because 76% soft and 3 hauls both pass'), q('76% nhiều hơn mức 70%, còn 3 lần ít hơn mức 5 lần.', '76% is above 70%, and 3 hauls is below 5.'), true],
              [q('Bãi D, vì 51% và 8 lần đều nằm ở khoảng giữa của bảng', 'Beach D, because 51% and 8 hauls both sit mid-table'), q('Đặt từng số của bãi D cạnh mức cần có, số nào đạt?', 'Put each number of beach D beside its limit. Which one passes?')]
            ],
            q('A bị kéo lưới 14 lần (vượt 5); B chỉ có 23% đáy mềm (dưới 70%); D hỏng cả hai mức (51% và 8 lần). Chỉ bãi C (76% và 3 lần) hợp cả hai điều kiện.',
              'A has 14 trawls (over 5); B has only 23% soft bottom (under 70%); D fails both (51% and 8). Only beach C (76% and 3) meets both rules.'),
            {
              svg: figP6,
              alt: q('Bảng trung tính bốn bãi biển A, B, C, D với tỉ lệ đáy mềm (88, 23, 76, 51%) và số lần kéo lưới mỗi tháng (14, 1, 3, 8), đầu bảng hỏi bãi nào hợp cả hai mức.',
                'Neutral table of four beaches A, B, C, D showing soft bottom (88, 23, 76, 51%) and monthly trawls (14, 1, 3, 8), asking which beach fits both limits.')
            })
        ]
      },
      apply: {
        intro: q('Mọi tình huống dưới đây đều là giả sử để con tập suy luận khoa học và biết cách giữ an toàn ngoài bãi biển.',
          'All scenarios below are assumed so you can practise scientific reasoning and safe habits at the beach.'),
        questions: [
          mc('b8ti-a1', 'real-world',
            q('Giả sử bể 3 tôm càng lao cứ bò quanh thành, ít bắt cá; bể khác săn đều. Nước, đèn, số cá như nhau, chỉ bể 3 thay cát mịn bằng sỏi to. Nghi gì và kiểm ra sao?',
              'Suppose tank 3 spearers pace the walls and barely catch fish while other tanks hunt well. Water, light, and fish match; only tank 3 switched fine sand to coarse gravel. What to suspect and test?'),
            [
              [q('Nghi tôm bể 3 sắp lột vỏ nên bỏ ăn; soi từng con mỗi tối, ghi ngày lột và số cá bị ăn suốt 5 đêm liền', 'Suspect tank 3 shrimps are about to moult; check each one nightly, noting moults and fish eaten for 5 nights'),
                q('Sắp lột vỏ thì có đúng lúc chỉ bể vừa thay đáy bị không?', 'Would moulting hit only the tank whose bottom was just changed?')],
              [q('Nghi bể 3 đặt gần lối đi nên tôm sợ người; che kín ba mặt bể 3 rồi đếm số cá bị ăn sau 5 đêm liền', 'Suspect people walking by scare tank 3; cover three sides of the tank and count the fish eaten after 5 nights'),
                q('Đề có nói chỗ đặt bể thay đổi không?', 'Does the question say that the tank was moved?')],
              [q('Nghi cá ở bể 3 lanh hơn nên khó bắt; đổi cá giữa bể 3 với một bể khác rồi đếm cá bị ăn sau 5 đêm', 'Suspect tank 3 fish are quicker; swap the fish with another tank, then count how many get eaten after 5 nights'),
                q('Cá bể 3 với cá bể khác có khác nhau không?', 'Are the fish in tank 3 any different from the others?')],
              [q('Nghi sỏi to khiến tôm không đào hang núp được; 6 bể y nhau: 3 cát mịn, 3 sỏi to, cùng cá, đếm sau 5 đêm', 'Suspect coarse gravel blocks burrowing; 6 equal tanks (3 fine sand, 3 gravel), same fish, count after 5 nights'),
                q('So 3 bể cát mịn với 3 bể sỏi to trong 5 đêm khi giữ nguyên nước, đèn, số cá sẽ kiểm trực tiếp nguyên nhân này.', 'Comparing 3 fine-sand and 3 coarse-gravel tanks over 5 nights with identical water, light, and fish tests this cleanly.'), true]
            ],
            q('Tôm càng lao săn kiểu phục kích từ trong hang. Đáy sỏi to làm nó không đào được hang nên chỉ bò quanh thành bể; thử 6 bể giống nhau (3 cát mịn, 3 sỏi to) trong 5 đêm giúp kiểm chứng rõ ràng.',
              'Spearers ambush from burrows. Coarse gravel prevents burrowing so they pace the walls; testing 6 identical tanks (3 fine sand, 3 gravel) over 5 nights cleanly verifies this cause.'),
            {
              svg: figA1,
              alt: q('Hai bể cá: bên trái bể khác có đáy cát mịn, bên phải bể 3 có đáy sỏi to, mỗi bể một con tôm càng lao, kèm câu hỏi nghi gì và kiểm ra sao.',
                'Two tanks: another tank with fine sand and a burrow on the left, tank 3 with coarse gravel and a spearer outside on the right, asking what to suspect and test.')
            }),
          mc('b8ti-a2', 'real-world',
            q('Giả sử muốn biết tôm tích càng lao săn ban đêm nhiều hơn ban ngày không. Cách so nào công bằng nhất?',
              'Suppose you want to test whether spearer mantis shrimps hunt more at night than by day. Which comparison is fairest?'),
            [
              [q('Bơi lặn ra bãi một lần buổi trưa và một lần buổi tối, nhớ lại xem buổi nào thấy tôm phóng càng nhiều hơn', 'Dive once at noon and once at night, then rely on memory for which trip had more claw strikes'),
                q('Mỗi buổi một lần rồi nhớ lại, con có chắc không? Người lại gần thì tôm có còn ló ra không?', 'Is one visit from memory reliable, and would shrimps stay out with a diver nearby?')],
              [q('Quay phim cùng 6 cái hang, mỗi hang 3 giờ ban ngày và 3 giờ ban đêm trong 5 ngày liền, đếm lần phóng càng', 'Film the same 6 burrows for 3 hours by day and 3 hours by night over 5 days, counting claw strikes'),
                q('Giữ nguyên 6 hang, cùng thời lượng 3 giờ mỗi buổi và lặp 5 ngày liền bằng máy quay giúp so công bằng.', 'Filming the same 6 burrows for equal 3-hour blocks across 5 days compares day and night fairly.'), true],
              [q('Quay 6 hang ở bãi phía bắc vào ban ngày, rồi quay 6 hang khác ở bãi phía nam vào ban đêm để so số lần săn', 'Film 6 burrows on a northern beach by day and 6 different burrows on a southern beach by night'),
                q('Hai bãi khác nhau thì số cá mồi có bằng nhau không?', 'Would two different beaches have the same amount of prey?')],
              [q('Quay 1 hang duy nhất trong 1 giờ buổi sáng và 6 giờ buổi tối rồi so thẳng tổng số lần phóng càng', 'Film 1 single burrow for 1 hour in the morning and 6 hours at night, then compare total strikes directly'),
                q('Quay 1 giờ với quay 6 giờ thì bên nào dễ đếm được nhiều hơn?', 'Which will show more strikes, 1 hour of film or 6 hours?')]
            ],
            q('Quay phim cùng 6 hang, cùng 3 giờ ban ngày và 3 giờ ban đêm trong 5 ngày liền giữ cố định vị trí và thời lượng quan sát. Ngoài tự nhiên, nhiều loài càng lao lớn săn phần lớn vào ban đêm.',
              'Filming the same 6 burrows for 3 hours by day and 3 hours by night over 5 days holds location and duration constant. In nature, large spearers do most of their hunting at night.'),
            {
              svg: figA2,
              alt: q('Hai khung so sánh cùng một cái hang dưới đáy biển vào ban ngày có mặt trời và ban đêm có mặt trăng, kèm câu hỏi so sao cho công bằng.',
                'Two panels showing the same seabed burrow by day with a sun and by night with a moon, asking how to compare fairly.')
            }),
          {
            id: 'b8ti-a3', type: 'open', kind: 'explain',
            prompt: q('Ở bãi biển lúc nước rút, em nhỏ thấy một cái hang có hai con mắt ló lên, tính thò tay vô bắt. Con nói gì và làm gì?',
              'At low tide on the beach, your younger sibling spots a burrow with two eyes peeking out and starts reaching in to grab it. What do you say and do?'),
            figure: {
              svg: figA3,
              alt: q('Hình xám trung tính vẽ cái hang trên bãi có hai con mắt ló lên, kèm câu hỏi con làm gì khi em nhỏ tính thò tay vô.',
                'Neutral grey diagram of a burrow with two eyes peeking out, asking what to do when a younger sibling reaches toward it.')
            },
            points: [
              q('Kêu em dừng lại ngay, kéo em lùi ra vì càng tôm tích đâm rách tay.', 'Tell them to stop and step back because mantis shrimp claws cut deep.'),
              q('Rủ em đứng yên coi từ xa hoặc vẽ lại, và báo người lớn đi cùng.', 'Invite them to watch quietly from afar or sketch it, and tell an adult.'),
              q('Nhớ: lỡ bị đâm thì rửa nước sạch; máu chảy không ngừng thì gọi 115 hoặc 113.', 'Remember: if cut, rinse with clean water; for non-stop bleeding call 115 or 113.')
            ],
            model: q('Mình kêu em dừng tay liền và kéo em lùi ra xa cái hang. Mình nói trong đó có thể là tôm tích, càng nó đâm rách tay. Mình kêu người lớn lại, rồi rủ em đứng xa coi hay vẽ lại đôi mắt nó. Lỡ bị đâm thì rửa nước sạch, máu chảy không ngừng thì gọi 115 hoặc 113.', 'I stop my sibling and pull them back from the burrow. I say a mantis shrimp may live there and its claws can cut. I call an adult, and we watch from afar or sketch it. If cut, rinse with clean water; for non-stop bleeding call 115 or 113.'),
            explain: q('Không bao giờ thò tay vô hang biển hay cầm tôm tích vì cặp càng có thể gây vết cắt sâu. Lùi ra xa, báo người lớn và chỉ quan sát từ xa giúp cả hai an toàn; nếu lỡ bị đâm, rửa nước sạch, máu chảy không ngừng thì gọi 115 hoặc 113.',
              'Never reach into sea burrows or handle mantis shrimps because their claws cause deep cuts. Stepping back, telling an adult, and watching from afar keeps everyone safe; if cut, wash with clean water and call 115 or 113 for non-stop bleeding.')
          }
        ],
        mission: q('Thử ở nhà (không đụng con vật nào): lấy 1 muỗng làm "càng búa", 1 nĩa nhựa làm "càng lao"; chuẩn bị 10 mẩu mì gói sống và 10 khúc chuối nhỏ. Với mỗi dụng cụ, bấm 1 phút, đếm số mẩu mì gõ vỡ được và số khúc chuối ghim lên được mà không nát. Kẻ bảng 2 hàng 2 cột. Viết 2 câu: dụng cụ nào hợp món nào, và điều đó giống gì với hai nhóm tôm tích.',
          'Home activity (no animals touched): use 1 spoon as a "club claw" and 1 plastic fork as a "spear claw", with 10 raw instant-noodle pieces and 10 small banana slices. Time 1 minute per tool, counting how many noodle pieces you crack and how many banana slices you spear without mashing. Make a 2-by-2 table and write 2 sentences: which tool fits which food, and how that matches the two mantis shrimp groups.')
      },
      review: {
        cards: [
          {
            id: 'b8ti-r1',
            front: q('Hai nhóm tôm tích khác nhau thế nào về chỗ ở và món ăn chính?', 'How do the two mantis shrimp groups differ in habitat and main prey?'),
            back: q('Nhóm càng búa thường ở rạn đá săn ốc, cua vỏ cứng; nhóm càng lao thường đào hang đáy mềm rình cá, tôm thân mềm.', 'Smashers usually live on rocky reefs hunting hard-shelled snails and crabs; spearers dig soft-mud burrows to ambush soft fish and shrimp.')
          },
          {
            id: 'b8ti-r2',
            front: q('Vì sao một loài càng búa và một loài càng lao có thể sống chung lâu dài trên cùng bãi?', 'Why can a smasher species and a spearer species persist together on one flat?'),
            back: q('Món ăn chính khác nhau (vỏ cứng so với mồi mềm bơi nhanh) nên hai loài ít cạnh tranh giành thức ăn.', 'Their main prey differ (hard-shelled vs fast soft prey), so they compete little for the same food.')
          },
          {
            id: 'b8ti-r3',
            front: q('Tốc độ vung càng và tỉ lệ mồi thật của hai nhóm là khoảng bao nhiêu?', 'What are the real strike speeds and main prey shares of the two groups?'),
            back: q('Càng búa 14 tới 23 m/s (chừng 70% mồi cứng); càng lao 2 tới 7 m/s (chừng 73% mồi mềm), cả hai đều ăn lẫn một phần.', 'Smashers: 14 to 23 m/s (about 70% hard prey); spearers: 2 to 7 m/s (about 73% soft prey), with some overlap.')
          },
          {
            id: 'b8ti-r4',
            front: q('Việc tôm tích đào hang ở đáy bùn cát mềm có ích gì cho đáy biển?', 'How do mantis shrimp burrows in soft mud help the seabed?'),
            back: q('Hang giúp xới lớp bùn cát đáy biển lên, đưa thêm oxygen xuống sâu cho nhiều sinh vật khác.', 'Burrows turn over the seabed sediment and bring more oxygen deeper for other organisms.')
          },
          {
            id: 'b8ti-r5',
            front: q('Gặp hang có tôm tích ở bãi biển cần nhớ quy tắc an toàn nào?', 'What safety rule should you remember around mantis shrimp burrows at the beach?'),
            back: q('Đừng thò tay vô hang, đừng cầm tôm tích: càng đâm rách tay. Bị đâm: rửa nước sạch, kêu người lớn. Máu chảy không ngừng: gọi 115 hoặc 113.', 'Never reach into burrows or hold mantis shrimps: their claws cut deep. If struck, wash with clean water and tell an adult. Non-stop bleeding: call 115 or 113.')
          }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
