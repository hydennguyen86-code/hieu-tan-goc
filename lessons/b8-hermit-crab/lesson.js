/* Lesson: b8-hermit-crab — Ốc mượn hồn: sao một chiếc vỏ trống giúp cả hàng đổi nhà? /
 * Hermit crabs: how can one empty shell rehouse a whole line?:
 * ốc mượn hồn (cua ẩn sĩ) không phải ốc mà là giáp xác, họ hàng tôm cua; nửa thân trước cứng, bụng mềm và xoắn nên
 * phải giấu trong vỏ ốc rỗng; không tự tạo vỏ và vỏ không lớn theo cơ thể; vỏ ốc rỗng còn nguyên có hạn nên các con
 * cùng loài cạnh tranh nhau như các nguồn sống có hạn khác; chuỗi đổi vỏ: gặp vỏ rộng thì chờ, nhiều con xếp hàng từ
 * lớn tới nhỏ rồi nối nhau chuyển sang vỏ con trước bỏ lại (có khi không xếp hàng mà con sau đi qua dùng tiếp), trung
 * bình hơn 3 con mỗi vỏ trống; vỏ thủng vỡ bị bỏ làm chuỗi dừng sớm; vỏ cỡ vừa tạo chuỗi nhiều trạm hơn vỏ quá lớn;
 * vỏ quá chật khiến không rút hết thân (dễ bị ăn thịt) và lớn chậm hơn dù ăn gần như nhau; khảo sát Costa Rica thấy
 * 714 con đều ở vỏ tự nhiên dù có 66 món nhân tạo (nhiều nắp nhựa) và 1 vỏ tự nhiên trống; gặp ở Lý Sơn, Phú Quý,
 * Cù Lao Chàm, Phú Quốc và bị bắt bán làm cảnh; một bãi Tây Ban Nha giảm khoảng 60% vỏ sau 30 năm; không nhặt vỏ đẹp
 * trên bãi, dọn rác nhựa và giữ an toàn bãi biển (bài mở rộng phần Quần thể và quần xã, KHTN 8).
 *
 * Kĩ năng đo:
 * - b8-hc-why: b8hc-c1 b8hc-p1 b8hc-p2 b8hc-p3 b8hc-a1
 * - b8-hc-act: b8hc-c2 b8hc-p4 b8hc-p5 b8hc-p6 b8hc-a2 b8hc-a3
 *
 * Nguồn tham khảo (đọc ngày 2026-12-27; các mục ghi [trích] chỉ đọc đoạn trích đã kiểm chứng):
 * - Lewis và Rotjan 2009, Ethology, https://doi.org/10.1111/j.1439-0310.2009.01626.x [trích]:
 *   trung bình 3,2 con mỗi chuỗi; vỏ hỏng bị bỏ, chuỗi dừng sớm.
 * - Rotjan, Chabot, Lewis 2010, Behavioral Ecology, https://doi.org/10.1093/beheco/arq027 [trích]:
 *   xếp hàng từ lớn tới nhỏ; chờ quanh vỏ; 9/9 trạm vỏ vừa và 3/11 trạm vỏ lớn có chuỗi; hai kiểu chuỗi.
 * - Ball, Pechenik, Starks 2025, https://doi.org/10.71161/ivb.144.4.2025.00022 [trích]:
 *   vỏ quá nhỏ thì lớn chậm hơn dù ăn gần như nhau.
 * - Cotton và cộng sự 2025, Animal Behaviour, https://doi.org/10.1016/j.anbehav.2025.123347 [trích]:
 *   714 con đều ở vỏ tự nhiên; 66 món nhân tạo và 1 vỏ tự nhiên trống; vỏ hay thiếu, truyền qua nhiều con.
 * - VnExpress 20/05/2024, https://vnexpress.net/ly-do-khong-nen-lay-vo-so-tu-bai-bien-4748288.html [trích]:
 *   vỏ rỗng là nguồn sống của cua ẩn sĩ; số vỏ giảm tới 60%.
 * - VietNamNet 16/09/2020, https://vietnamnet.vn/thu-hai-san-co-ten-rung-ron-khong-an-duoc-2-3-trieucon-dan-viet-van-mua-am-am-674140.html [trích]:
 *   bụng mềm, xoắn; bị bán làm cảnh; Lý Sơn.
 * - Dân Việt 25/08/2022, https://danviet.vn/trom-tro-bo-suu-tap-oc-muon-hon-cua-9x-ha-noi-20220823131253304-d1039057.html [trích]:
 *   gặp ở Phú Quý, Cù Lao Chàm.
 * - Kiến thức chung: ốc mượn hồn là động vật giáp xác họ hàng tôm cua; ốc cối sống có thể chích độc nguy hiểm.
 *
 * Quy ước số liệu: tình huống 1 vỏ giúp 4 con ở b8hc-c1, nhóm chọn 1 vỏ ở b8hc-c2, hàng 5 con ở b8hc-p3, bộ số bãi
 * 240 con (45% chật, 3 con mỗi vỏ, 10% sóng cuốn) ở b8hc-p4, bảng bốn bãi A–D ở b8hc-p6, các tình huống ở phần Vận
 * dụng và các bãi thử trong trò 1 đều là giả sử (ghi rõ trên màn hình). */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card, D = KL.widgets['b8-hermit-crab/lab'].model.draw;
  var path = D.path, rect = D.rect, dot = D.dot, beachBox = D.beachBox, spiralShell = D.spiralShell,
    hermitCrab = D.hermitCrab, plasticCap = D.plasticCap, netScrap = D.netScrap,
    checkMark = D.checkMark, crossMark = D.crossMark;
  var INK = '#0f172a', RED = '#dc2626', BLUE = '#1d4ed8', GREEN = '#15803d', LINE = '#334155',
    SURF = '#0284c7', AMBER = '#d97706', SLATE = '#64748b',
    CRAB = '#ea580c', CRAB2 = '#fb923c', SOFT = '#fed7aa', SHELL = '#d6b48a', SHELL_LINE = '#78350f';

  function nbVi(s) {
    return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')
      .replace(/(\d) (°C|%|km²|km|ha|tấn|kg|lít|L|m|cm|ngày|tuần|tháng|năm|giờ|phút|con|vỏ|trạm|món|ô)(?![a-zà-ỹ²³])/g, '$1\u00a0$2');
  }
  function nbEn(s) {
    return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')
      .replace(/(\d) (°C|%|km²|km|ha|tonnes?|t|kg|litres?|L|m|cm|days?|weeks?|months?|years?|hours?|minutes?|crabs?|shells?|sites?|items?)(?![a-z²³])/g, '$1\u00a0$2');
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
  /** Exposed hermit crab showing hard front claws and soft curled abdomen (no shell). */
  function bareHermit(x, y) {
    return '<path d="M' + (x - 42) + ',' + (y + 10) + ' C' + (x - 66) + ',' + (y + 4) + ' ' + (x - 62) + ',' + (y - 26) + ' ' + (x - 32) + ',' + (y - 24) +
      ' C' + (x - 16) + ',' + (y - 22) + ' ' + (x - 10) + ',' + (y - 10) + ' ' + (x - 4) + ',' + (y - 2) +
      '" fill="' + SOFT + '" stroke="' + CRAB + '" stroke-width="2.2"/>' +
      '<ellipse cx="' + (x - 28) + '" cy="' + (y - 6) + '" rx="22" ry="13" fill="' + SOFT + '" stroke="' + CRAB + '" stroke-width="2"/>' +
      '<ellipse cx="' + (x + 12) + '" cy="' + (y + 2) + '" rx="18" ry="13" fill="' + CRAB + '" stroke="' + LINE + '" stroke-width="2"/>' +
      '<ellipse cx="' + (x + 36) + '" cy="' + (y + 4) + '" rx="12" ry="8" fill="' + CRAB2 + '" stroke="' + LINE + '" stroke-width="2"/>' +
      path('M' + (x + 4) + ',' + (y + 12) + ' L' + (x + 12) + ',' + (y + 26) + ' L' + (x + 24) + ',' + (y + 28) +
        ' M' + (x + 16) + ',' + (y + 12) + ' L' + (x + 26) + ',' + (y + 24) + ' L' + (x + 38) + ',' + (y + 26),
        CRAB, 3.2, ' stroke-linecap="round" stroke-linejoin="round"') +
      path('M' + (x + 18) + ',' + (y - 9) + ' L' + (x + 24) + ',' + (y - 20) +
        ' M' + (x + 24) + ',' + (y - 7) + ' L' + (x + 32) + ',' + (y - 18), CRAB, 2.2) +
      dot(x + 24, y - 21, 3, INK) + dot(x + 32, y - 19, 3, INK);
  }
  function predatorBird(x, y) {
    return '<ellipse cx="' + x + '" cy="' + y + '" rx="18" ry="10" fill="#cbd5e1" stroke="' + LINE + '" stroke-width="1.8"/>' +
      dot(x - 16, y - 6, 7, '#e2e8f0', LINE) +
      '<polygon points="' + (x - 22) + ',' + (y - 6) + ' ' + (x - 34) + ',' + (y - 2) + ' ' + (x - 21) + ',' + (y - 1) + '" fill="' + AMBER + '" stroke="' + LINE + '" stroke-width="1.3"/>' +
      dot(x - 18, y - 7, 1.8, INK) +
      path('M' + (x - 4) + ',' + (y + 10) + ' L' + (x - 8) + ',' + (y + 24) +
        ' M' + (x + 6) + ',' + (y + 10) + ' L' + (x + 2) + ',' + (y + 24), AMBER, 2.2, ' stroke-linecap="round"');
  }

  /* ---------- hook figure: hermit crab in snail shell on beach -> grows bigger -> ? ---------- */
  var figHook = card(
    beachBox(16, 22, 168, 144, 54, 84) +
    hermitCrab(96, 126, 1.25) +
    go(190, 94, 224, 94, SURF, 5) +
    rect(232, 28, 150, 132, '#f8fafc', SLATE, 2, 12, ' stroke-dasharray="6 4"') +
    same(307, 110, '?', RED, 40) +
    lab(100, 200, 'giáp xác ở vỏ', 'crab in shell', INK) +
    lab(300, 200, 'vỏ lớn theo?', 'shell grows?', BLUE),
    236
  );

  /* ---------- learning part 1: anatomy, shell doesn't grow, waiting line, pass down, async swap ---------- */
  var figAnatomy = card(
    rect(16, 22, 368, 148, '#fff7ed', AMBER, 2, 12) +
    bareHermit(118, 96) +
    go(186, 96, 232, 96, SURF, 5) +
    spiralShell(306, 96, 2.3) +
    lab(100, 212, 'bụng mềm xoắn', 'soft belly', CRAB) +
    lab(300, 212, 'giấu trong vỏ', 'hides in shell', SHELL_LINE),
    252
  );

  var figNoGrow = card(
    beachBox(16, 22, 168, 148, 54, 84) +
    hermitCrab(96, 126, 1.05) +
    path('M200,16 V174', '#cbd5e1', 2) +
    beachBox(216, 22, 168, 148, 54, 84) +
    hermitCrab(294, 126, 1.4, { tight: true }) +
    lab(100, 212, 'lúc còn nhỏ', 'when smaller', INK) +
    lab(300, 212, 'lớn lên, chật', 'grew, tight', RED),
    252
  );

  var figLineUp = card(
    beachBox(16, 22, 368, 148, 54, 86) +
    hermitCrab(78, 132, 0.72) +
    hermitCrab(146, 126, 0.98) +
    hermitCrab(226, 120, 1.25) +
    spiralShell(332, 118, 1.65) +
    go(264, 118, 294, 118, SURF, 4.5) +
    lab(200, 212, 'xếp hàng từ lớn tới nhỏ', 'lined up big to small', BLUE),
    252
  );

  var figRelay = card(
    beachBox(16, 22, 368, 148, 54, 86) +
    spiralShell(68, 132, 0.75) +
    go(104, 130, 132, 130, GREEN, 4) +
    hermitCrab(166, 126, 0.95) +
    go(204, 124, 232, 124, GREEN, 4) +
    hermitCrab(274, 120, 1.25) +
    spiralShell(348, 118, 1.55) +
    lab(200, 212, 'con sau nhận vỏ bỏ lại', 'next crab takes vacated shell', GREEN),
    252
  );

  var figAsync = card(
    beachBox(16, 22, 168, 148, 54, 84) +
    spiralShell(64, 132, 1.0) +
    go(96, 128, 122, 128, SURF, 4) +
    hermitCrab(150, 124, 1.15) +
    path('M200,16 V174', '#cbd5e1', 2) +
    beachBox(216, 22, 168, 148, 54, 84) +
    hermitCrab(266, 132, 0.8) +
    go(300, 130, 326, 130, GREEN, 4) +
    spiralShell(352, 130, 1.0) +
    lab(100, 212, 'để vỏ lại', 'leaves shell', INK) +
    lab(300, 212, 'lúc sau dùng', 'used later', GREEN),
    252
  );

  /* ---------- learning part 2: limited shells, damaged shell stops chain, tight & predator, slow growth, plastic ---------- */
  var figLimited = card(
    beachBox(16, 22, 368, 148, 54, 86) +
    hermitCrab(78, 126, 1.05) + hermitCrab(148, 134, 0.95) +
    hermitCrab(224, 124, 1.1) + hermitCrab(294, 134, 0.95) +
    spiralShell(346, 124, 1.25) +
    lab(200, 212, 'nhiều con, ít vỏ nguyên', 'many crabs, few intact shells', AMBER),
    252
  );

  var figBroken = card(
    beachBox(16, 22, 368, 148, 54, 86) +
    hermitCrab(90, 128, 0.9) + hermitCrab(166, 124, 1.1) +
    spiralShell(266, 122, 1.35, { holed: true }) +
    crossMark(338, 122, 16) +
    lab(200, 212, 'vỏ hỏng: chuỗi dừng sớm', 'damaged shell: chain halts', RED),
    252
  );

  var figTight = card(
    beachBox(16, 22, 368, 148, 54, 86) +
    hermitCrab(126, 128, 1.35, { tight: true }) +
    predatorBird(288, 108) +
    go(244, 114, 194, 122, RED, 4.5) +
    lab(200, 212, 'vỏ chật: không rút kín', 'tight shell: exposed', RED),
    252
  );

  var figGrowth = card(
    rect(16, 22, 168, 148, '#f0fdf4', GREEN, 2, 12) +
    hermitCrab(96, 102, 1.45) +
    path('M200,16 V174', '#cbd5e1', 2) +
    rect(216, 22, 168, 148, '#fef2f2', RED, 2, 12) +
    hermitCrab(296, 110, 1.0, { tight: true }) +
    lab(100, 212, 'vỏ vừa: lớn', 'fitted: grows', GREEN) +
    lab(300, 212, 'vỏ nhỏ: chậm', 'tiny: slower', RED),
    252
  );

  var figPlastic = card(
    beachBox(16, 22, 368, 148, 54, 86) +
    plasticCap(62, 134, 1.15, '#ef4444') + plasticCap(108, 120, 1.1, '#3b82f6') +
    plasticCap(154, 136, 1.05, '#22c55e') + crossMark(108, 96, 11) +
    hermitCrab(266, 126, 1.15) + spiralShell(342, 124, 1.25) +
    checkMark(342, 86) +
    lab(200, 212, 'chọn vỏ tự nhiên hơn nhựa', 'prefer natural over plastic', BLUE),
    252
  );

  /* ---------- summary map ---------- */
  var figSummary = card(
    beachBox(16, 18, 152, 108, 42, 62) +
    hermitCrab(68, 92, 0.85) + spiralShell(130, 90, 1.05) +
    go(174, 72, 226, 72, SURF, 5) +
    beachBox(232, 18, 152, 108, 42, 62) +
    hermitCrab(270, 96, 0.72) + hermitCrab(314, 92, 0.9) + spiralShell(356, 90, 1.0) +
    path('M200,140 V266', '#cbd5e1', 2) +
    lab(100, 168, 'giáp xác', 'crustacean', CRAB) +
    lab(300, 168, 'chuỗi đổi vỏ', 'swap chain', BLUE) +
    lab(100, 228, 'vỏ có hạn', 'limited homes', AMBER) +
    lab(300, 228, 'để vỏ ở bãi', 'leave shells', GREEN),
    274
  );

  /* ---------- question figures (NO answers shown!) ---------- */
  var figC1 = card(
    beachBox(16, 22, 168, 148, 54, 84) +
    hermitCrab(58, 134, 0.72) + hermitCrab(104, 128, 0.92) +
    spiralShell(152, 124, 1.15) +
    path('M200,16 V174', '#cbd5e1', 2) +
    beachBox(216, 22, 168, 148, 54, 84) +
    hermitCrab(244, 118, 0.6) + hermitCrab(296, 114, 0.7) + hermitCrab(256, 150, 0.75) + hermitCrab(330, 144, 0.95) +
    rect(322, 28, 52, 42, '#f8fafc', SLATE, 2, 8, ' stroke-dasharray="5 3"') +
    same(348, 58, '?', RED, 28) +
    lab(100, 208, '1 vỏ trống', '1 empty shell', BLUE) +
    lab(300, 208, '4 con vỏ mới?', '4 new homes?', RED),
    248
  );

  var figC2 = card(
    beachBox(16, 22, 214, 148, 52, 82) +
    hermitCrab(64, 132, 0.7) + hermitCrab(120, 128, 0.95) + hermitCrab(184, 122, 1.2) +
    rect(246, 36, 136, 114, '#f8fafc', SLATE, 2, 12, ' stroke-dasharray="6 4"') +
    same(314, 106, '?', RED, 38) +
    lab(200, 208, 'chọn 1 vỏ nào cho nhóm?', 'which 1 shell to drop?', BLUE),
    248
  );

  /* figP1 (connect): two same-species crabs tussling over 1 empty shell, neutral frame */
  var figP1 = card(
    beachBox(16, 22, 368, 148, 54, 86) +
    hermitCrab(86, 126, 1.15) +
    go(132, 126, 168, 126, LINE, 4) +
    spiralShell(200, 124, 1.35) +
    go(268, 126, 232, 126, LINE, 4) +
    '<g transform="translate(314 126) scale(-1 1)">' + hermitCrab(0, 0, 1.15) + '</g>' +
    rect(176, 32, 48, 40, '#f8fafc', SLATE, 2, 8, ' stroke-dasharray="5 3"') +
    same(200, 61, '?', RED, 26) +
    lab(200, 208, '2 con cùng loài, 1 vỏ: gì?', '2 same species, 1 shell?', BLUE),
    248
  );

  /* figP2 (find-error): Vy's wrong drawing — tiny crab in tiny shell -> huge crab in giant grown shell */
  var figP2 = card(
    rect(16, 22, 148, 144, '#f8fafc', SLATE, 2, 10) +
    hermitCrab(86, 110, 0.85) +
    go(170, 94, 202, 94, LINE, 4.5) +
    rect(208, 22, 176, 144, '#f8fafc', SLATE, 2, 10) +
    hermitCrab(286, 106, 1.55) +
    rect(326, 30, 48, 40, '#ffffff', SLATE, 2, 8, ' stroke-dasharray="5 3"') +
    same(350, 59, '?', RED, 26) +
    lab(200, 204, 'vỏ tự dài thêm xoắn?', 'shell adds new turns?', RED),
    244
  );

  /* figP3 (what-if): line of 5 crabs of graded sizes; front crab wears a holed shell */
  var figP3 = card(
    beachBox(16, 22, 368, 144, 52, 84) +
    hermitCrab(50, 136, 0.55, { cls: 'line-crab' }) +
    hermitCrab(96, 134, 0.7, { cls: 'line-crab' }) +
    hermitCrab(150, 130, 0.88, { cls: 'line-crab' }) +
    hermitCrab(212, 126, 1.05, { cls: 'line-crab' }) +
    hermitCrab(284, 122, 1.22, { holed: true, cls: 'line-crab' }) +
    spiralShell(352, 120, 1.42) +
    rect(176, 30, 48, 38, '#f8fafc', SLATE, 2, 8, ' stroke-dasharray="5 3"') +
    same(200, 58, '?', RED, 26) +
    lab(200, 204, 'con đầu vỏ thủng: sao?', 'front shell holed: then?', BLUE),
    244
  );

  /* figP4 (numeric): 4 data tiles, NO answers or intermediate results shown */
  var figP4 = card(
    rect(6, 16, 184, 68, '#e0f2fe', SURF, 2, 10, ' class="p4-tile"') +
    lab(98, 46, 'bãi 240 con', '240 crabs', BLUE) +
    rect(198, 16, 196, 68, '#ffedd5', AMBER, 2, 10, ' class="p4-tile"') +
    lab(296, 46, '45% vỏ chật', '45% cramped', AMBER) +
    rect(6, 100, 184, 68, '#dcfce7', GREEN, 2, 10, ' class="p4-tile"') +
    lab(98, 130, '1 vỏ giúp 3', '1 helps 3', GREEN) +
    rect(198, 100, 196, 68, '#fee2e2', RED, 2, 10, ' class="p4-tile"') +
    lab(296, 130, 'sóng cuốn 10%', '10% washed', RED) +
    lab(200, 206, 'cần thả bao nhiêu vỏ?', 'drop how many shells?', RED),
    246
  );

  var figP5 = (function () {
    var xs = [44, 122, 200, 278, 356];
    var s = rect(18, 16, 52, 36, '#ffffff', BLUE, 1.6, 8) + spiralShell(44, 34, 0.85) +
      rect(330, 16, 52, 36, '#f1f5f9', LINE, 1.6, 8) + spiralShell(356, 34, 0.55);
    xs.forEach(function (cx, i) {
      s += rect(cx - 27, 74, 54, 62, '#dbeafe', BLUE, 2.5, 10) + same(cx, 114, String(i + 1), BLUE, 26);
      if (i < 4) s += go(cx + 30, 105, xs[i + 1] - 30, 105, LINE, 3.5);
    });
    return card(s, 176);
  })();

  var figP6 = (function () {
    /* Four supposed beaches: [id, crabs, emptyShells, tightPct] — all rows neutral white */
    var rows = [
      ['A', '200', '100', '10%'],
      ['B', '50', '20', '15%'],
      ['C', '300', '30', '45%'],
      ['D', '80', '16', '20%']
    ];
    var s = lab(40, 28, 'Bãi', 'Site', INK) +
      lab(126, 28, 'Số con', 'Crabs', BLUE) +
      lab(232, 28, 'Vỏ rỗng', 'Shells', AMBER) +
      lab(338, 28, 'Chật', 'Tight', SLATE) +
      path('M6,62 H394', SLATE, 2);
    rows.forEach(function (r, i) {
      var y0 = 68 + 58 * i;
      s += rect(6, y0, 388, 54, '#ffffff', '#cbd5e1', 1.4, 6) +
        same(40, y0 + 35, r[0], INK) +
        same(126, y0 + 35, r[1], INK) +
        same(232, y0 + 35, r[2], INK) +
        same(338, y0 + 35, r[3], INK);
    });
    return card(s + lab(200, 326, 'bãi nào thiếu vỏ nhất?', 'which is shortest?', BLUE), 366);
  })();

  var figA1 = card(
    rect(16, 22, 168, 144, '#f8fafc', SLATE, 2, 10) +
    hermitCrab(96, 106, 1.3) +
    path('M200,16 V170', '#cbd5e1', 2) +
    rect(216, 22, 168, 144, '#f8fafc', SLATE, 2, 10) +
    hermitCrab(292, 114, 0.92, { tight: true }) +
    rect(326, 28, 50, 40, '#ffffff', SLATE, 2, 8, ' stroke-dasharray="5 3"') +
    same(351, 57, '?', RED, 26) +
    lab(100, 204, 'nhóm vỏ vừa', 'fitted shell', INK) +
    lab(300, 204, 'nhóm vỏ nhỏ?', 'tiny shell?', RED),
    244
  );

  var figA2 = card(
    beachBox(16, 22, 214, 144, 52, 82) +
    plasticCap(58, 128, 1.2, '#ef4444') +
    netScrap(120, 124) +
    spiralShell(184, 126, 1.2) +
    rect(246, 38, 136, 112, '#f8fafc', SLATE, 2, 12, ' stroke-dasharray="6 4"') +
    same(314, 108, '?', RED, 38) +
    lab(200, 204, 'dọn rác bãi biển: làm gì?', 'beach cleanup: what to do?', BLUE),
    244
  );

  var figA3 = card(
    rect(30, 40, 104, 116, '#f8fafc', SLATE, 2, 12) +
    rect(46, 74, 72, 62, '#e2e8f0', LINE, 2, 6) +
    hermitCrab(80, 112, 0.8) +
    beachBox(150, 40, 122, 116, 66, 90) +
    hermitCrab(182, 124, 0.75) + spiralShell(238, 126, 0.95) +
    rect(288, 40, 88, 116, '#f8fafc', SLATE, 2, 12, ' stroke-dasharray="6 4"') +
    same(332, 112, '?', RED, 38) +
    lab(200, 194, 'mang về hay để lại?', 'take it or leave it?', BLUE),
    234
  );

  var altAnatomy = q('Bên trái là ốc mượn hồn có phần đầu và càng cứng nhưng bụng sau mềm và xoắn. Mũi tên chỉ sang chiếc vỏ ốc xoắn rỗng bên phải.',
    'Left: a hermit crab with hard front claws and a soft spiral belly. An arrow points right to an empty spiral snail shell.');
  var altLineUp = q('Ba con ốc mượn hồn xếp hàng từ nhỏ tới lớn trên cát hướng về một chiếc vỏ ốc trống lớn hơn ở đầu hàng.',
    'Three hermit crabs lined up on sand from smallest to largest facing a bigger empty snail shell at the front.');
  var altBroken = q('Hai con ốc mượn hồn đứng trước một chiếc vỏ ốc bị thủng lỗ lớn, bên cạnh có dấu gạch chéo đỏ.',
    'Two hermit crabs facing a spiral snail shell with a big hole beside a red cross mark.');
  var altPlastic = q('Bên trái là ba nắp chai nhựa có dấu gạch chéo đỏ. Bên phải là ốc mượn hồn chọn chiếc vỏ ốc tự nhiên có dấu tích xanh.',
    'Left: three plastic bottle caps with a red cross. Right: a hermit crab choosing a natural snail shell with a green checkmark.');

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
    id: 'b8-hermit-crab',
    version: 1,
    minutes: 30,
    summary: q('Bài mở rộng. Ốc mượn hồn: sao một chiếc vỏ trống giúp cả hàng đổi nhà?',
      'Extension. Hermit crabs: how can one empty shell rehouse a whole line?'),
    terms: [
      q('ốc mượn hồn (cua ẩn sĩ)', 'hermit crab'),
      q('động vật giáp xác', 'crustacean'),
      q('chuỗi đổi vỏ', 'vacancy chain'),
      q('vỏ ốc rỗng', 'empty snail shell'),
      q('nguồn sống có hạn', 'limited resource')
    ],
    videos: [
      { kind: 'video', lang: 'vi', source: 'Khám Phá Thế Giới', verified: '2026-12-27', title: q('Những sự thật bất ngờ về ốc mượn hồn', 'Surprising facts about hermit crabs (Vietnamese)'), url: 'https://www.youtube.com/watch?v=gD7gPTTbo0M' },
      { kind: 'video', lang: 'en', source: 'BBC Earth', verified: '2026-12-27', title: q('Cua ẩn sĩ đổi vỏ (tiếng Anh)', 'Crabs Trade Shells in the Strangest Way'), url: 'https://www.youtube.com/watch?v=f1dnocPQXDQ' }
    ],
    steps: {
      hook: {
        scenario: q('Trên bãi cát ở đảo Lý Sơn hay Phú Quý, con nhìn thấy một chiếc vỏ ốc xoắn đang bò đi khá nhanh. Nhưng thò ra từ miệng vỏ không phải thân ốc trơn mà là hai cái càng và những chiếc chân có đốt.',
          'On a sandy beach on Ly Son or Phu Quy island, you spot a spiral snail shell walking briskly across the sand. Poking out of its opening is not a snail’s soft foot, but two claws and jointed legs.'),
        prompt: q('Theo con, khi con vật trong vỏ ốc này lớn lên thì chiếc vỏ ốc có lớn theo không?',
          'As the animal inside this snail shell grows bigger, does the shell grow with it?'),
        figure: { svg: figHook, alt: q('Bên trái là con ốc mượn hồn có càng và chân có đốt nằm trong vỏ ốc trên cát. Mũi tên chỉ sang khung dấu hỏi.',
          'Left: a hermit crab with claws and jointed legs inside a snail shell on sand. An arrow points to a question mark box.') },
        options: [
          { text: q('Vỏ lớn dần theo thân nó giống như vỏ của các loài ốc biển thật', 'The shell grows steadily with its body just like a real snail') },
          { text: q('Không, vỏ giữ nguyên cỡ nên nó phải đi tìm vỏ ốc rỗng lớn hơn', 'No, the shell stays fixed so it must find a larger empty one') },
          { text: q('Nó chui hẳn ra khỏi vỏ rồi sống trần trên cát như cua thường', 'It leaves the shell for good and lives bare on sand like a crab') }
        ],
        answer: 1,
        reveal: q('Ốc mượn hồn (cua ẩn sĩ) **không phải ốc** mà là giáp xác, họ hàng tôm cua. Bụng nó mềm và xoắn nên phải giấu trong vỏ ốc rỗng. Vỏ mượn không tự lớn theo cơ thể được. Khi lớn lên thấy chật, nó xoay xở ra sao?',
          'A hermit crab is **not a snail** but a crustacean related to shrimp and crabs. Its soft, spiral belly must hide inside an empty snail shell. That borrowed shell cannot grow with the crab. When it outgrows its home, how does it cope?')
      },
      explore: {
        intro: q('Các bãi thử ghi giả sử và dấu hiệu thực tế dưới đây giúp con khám phá chuyện vỏ ốc. Con chọn câu, đoán trước rồi mới thấy kết quả. Mỗi câu chỉ tính lần đoán đầu.',
          'The test beaches marked made up and real beach clues below let you test how shells work. Pick a case, guess first, then see the result. Only your first guess of each case counts.'),
        widget: 'b8-hermit-crab/lab',
        tasks: [
          { id: 'b8hc-t1', auto: true, text: q('Mở Thêm hay bớt con có vỏ vừa? Đoán đúng ngay lần đầu ở 4 câu.', 'Open More or fewer crabs in fitted shells? Get 4 cases right on the first guess.') },
          { id: 'b8hc-t2', auto: true, text: q('Mở Dấu này nói gì? Đoán đúng ngay lần đầu ở 4 câu.', 'Open What does this clue say? Get 4 cases right on the first guess.') },
          { id: 'b8hc-t3', auto: false, text: q('Tự trả lời rồi đánh dấu: vì sao mảnh vỏ hến dẹt lại không giúp thêm được con ốc mượn hồn nào có vỏ vừa?', 'Answer for yourself, then tick: why do flat loose clam valves fail to give hermit crabs fitted homes?') }
        ]
      },
      why: {
        blocks: [
          {
            type: 'chain',
            title: q('Ốc mượn hồn là ai và đổi vỏ ra sao?', 'What are hermit crabs and how do they swap shells?'),
            items: [
              { svg: figAnatomy, alt: altAnatomy,
                text: q('Ốc mượn hồn là giáp xác họ tôm cua. Thân trước cứng, bụng sau mềm xoắn nên cần vỏ ốc rỗng.', 'Hermit crabs are crustaceans related to crabs. Their front is hard, but their soft spiral belly needs an empty shell.') },
              { svg: figNoGrow, alt: q('Bên trái là ốc mượn hồn nhỏ nằm gọn trong vỏ. Bên phải con vật lớn hơn hẳn nên bị chật, thân thò ra ngoài.', 'Left: a small hermit crab fits neatly inside its shell. Right: a visibly larger crab is cramped with body sticking out.'),
                text: q('Nó không tự tạo vỏ ốc, vỏ cũng không lớn theo. Lớn lên thấy chật thì nó phải tìm vỏ khác.', 'It cannot make a snail shell, nor does the shell grow. When it grows tight, it must seek another.') },
              { svg: figLineUp, alt: altLineUp,
                text: q('Gặp vỏ trống còn rộng, con đầu ở lại chờ; nhiều con khác kéo tới, xếp hàng từ lớn tới nhỏ.', 'Finding a shell too wide, the first crab waits; more crabs arrive and form a line from biggest to smallest.') },
              { svg: figRelay, alt: q('Các con ốc mượn hồn cỡ khác nhau lần lượt chuyển sang chiếc vỏ rộng hơn bên phải, để lại vỏ cũ cho con nhỏ hơn.', 'Hermit crabs of graded sizes shift into roomier shells to the right, leaving old shells for smaller crabs.'),
                text: q('Khi một con sang nhà mới, vỏ cũ nó để lại vẫn có thể vừa với con nhỏ hơn.', 'When one crab takes a new home, the old shell it leaves behind can still fit a smaller crab.') },
              { svg: figAsync, alt: q('Bên trái con lớn đổi vỏ rồi để vỏ cũ lại trên cát. Bên phải lúc sau một con nhỏ hơn đi tới dùng tiếp chiếc vỏ ấy.', 'Left: a bigger crab swaps and leaves its old shell on sand. Right: later a smaller crab comes along to use it.'),
                text: q('Có khi không xếp hàng: con trước để vỏ lại, lúc khác con nhỏ hơn đi ngang qua dùng tiếp.', 'Sometimes no line forms: one crab leaves its old shell behind, and a smaller passerby uses it later.') }
            ]
          },
          { type: 'callout', kind: 'real', text: q('Trong phép thử, một vỏ trống giúp trung bình hơn 3 con đổi vỏ. Kiểu truyền vỏ nối tiếp này gọi là chuỗi đổi vỏ.', 'In trials, one empty shell lets over 3 crabs swap on average. This relay of shells is called a vacancy chain.') },
          { type: 'callout', kind: 'myth', text: q('Ốc mượn hồn luôn giết ốc biển để cướp vỏ? Không hẳn. Phần lớn chúng dùng vỏ ốc đã rỗng sẵn trên bãi.', 'Do hermit crabs always kill snails for shells? Mostly no. Most use snail shells that are already empty on the beach.') },
          {
            type: 'check',
            question: mc('b8hc-c1', 'explain',
              q('Giả sử đặt một vỏ ốc trống cạnh nhóm ốc mượn hồn; sáng sau có bốn con đang ở vỏ mới với chúng. Vì sao một vỏ mà bốn con đổi được?',
                'Suppose one empty snail shell is placed near a group of hermit crabs; next morning four crabs wear shells new to them. How can one shell rehouse four crabs?'),
              [
                [q('Cả bốn con cùng chui chung vào ở trong chiếc vỏ trống đó', 'All four crabs crowd together inside that one big empty shell'),
                  q('Đề nói sáng sau cả bốn con đều có vỏ mới, tức là mỗi con vẫn ở một chiếc vỏ riêng hay ở chung?', 'Next morning each of the four wears a shell new to it—do hermit crabs share one shell together?')],
                [q('Chúng bẻ chiếc vỏ trống làm bốn mảnh rời rồi ghép thành vỏ mới', 'They split the empty shell into four pieces to patch their homes'),
                  q('Bụng ốc mượn hồn mềm và xoắn nên cần vỏ nguyên. Bẻ vỏ ra bốn mảnh có che kín thân được không?', 'A soft spiral belly needs an intact spiral shell. Could four broken shards protect a crab?')],
                [q('Con lớn vào vỏ trống, các con nhỏ nối nhau nhận vỏ bỏ lại', 'The largest takes it; smaller crabs swap into each shell left'),
                  q('Mỗi con chuyển sang vỏ rộng hơn sẽ để lại vỏ cũ cho con nhỏ kế tiếp, tạo thành chuỗi đổi vỏ.', 'Each crab stepping up leaves its old shell for the next smaller crab, forming a vacancy chain.'), true]
              ],
              q('Con lớn nhất chuyển vào chiếc vỏ trống và bỏ lại vỏ cũ của nó. Con nhỏ hơn kế tiếp lại chui vào chiếc vỏ vừa bỏ đó, cứ thế nối tiếp nhau nên chỉ 1 vỏ trống giúp được 4 con đổi nhà.',
                'The largest crab moves into the empty shell and leaves its old one behind. The next smaller crab takes that vacated shell, and so on down the line, letting 1 shell rehouse 4 crabs.'),
              { svg: figC1, alt: q('Bên trái đặt 1 vỏ trống cạnh các con ốc mượn hồn. Bên phải có 4 con ở vỏ mới kèm khung dấu hỏi.', 'Left: 1 empty shell placed beside hermit crabs. Right: crabs in new shells with a question mark box.') })
          },
          {
            type: 'chain',
            title: q('Vỏ ốc có hạn, vỏ hỏng và vỏ quá chật gây chuyện gì?', 'Limited shells: what happens when shells break or get tight?'),
            items: [
              { svg: figLimited, alt: q('Bốn con ốc mượn hồn trên bãi cát nhưng chỉ có một chiếc vỏ ốc rỗng còn nguyên bên cạnh.', 'Four hermit crabs on a sandy beach with only one intact empty snail shell nearby.'),
                text: q('Vỏ ốc rỗng còn tốt trên bãi có hạn, giống như thức ăn hay chỗ ở của nhiều quần thể khác.', 'Good empty snail shells on a beach are limited, just like food or shelter in other populations.') },
              { svg: figBroken, alt: altBroken,
                text: q('Vỏ bị thủng, vỡ hoặc không vừa con nào thì không con nào chuyển vào, chuỗi đổi vỏ dừng sớm.', 'If a shell is holed, broken or fits no crab, none moves in and the chain stops early.') },
              { svg: figTight, alt: q('Con ốc mượn hồn ở vỏ quá nhỏ bị lộ thân mềm ra ngoài, bên phải có chim biển hướng tới.', 'A hermit crab in an overly small shell has its soft body exposed while a seabird approaches from the right.'),
                text: q('Vỏ quá chật khiến con vật không rút hết thân vào được, dễ bị kẻ săn mồi tấn công.', 'A shell too tight stops the crab from pulling fully inside, leaving it open to predators.') },
              { svg: figGrowth, alt: q('Bên trái con ở vỏ vừa to khoẻ hơn hẳn. Bên phải con ở vỏ quá nhỏ vẫn nhỏ hơn dù ăn gần như nhau.', 'Left: a crab in a fitted shell is visibly larger. Right: a crab in an undersized shell stays smaller despite equal food.'),
                text: q('Thử nghiệm hai tuần cho thấy những con ở vỏ quá nhỏ lớn chậm hơn dù ăn gần như nhau.', 'A two-week study found crabs in undersized shells grew slower even when eating nearly the same amount.') },
              { svg: figPlastic, alt: altPlastic,
                text: q('Ở một bãi Costa Rica, 714 con đều ở vỏ tự nhiên dù bãi có 66 món rác nhân tạo.', 'On a Costa Rica beach, all 714 crabs used natural shells despite 66 man-made items on the sand.') }
            ]
          },
          { type: 'callout', kind: 'real', text: q('Ốc mượn hồn gặp ở Lý Sơn, Phú Quý, Cù Lao Chàm, Phú Quốc và hay bị bắt bán làm cảnh. Một bãi Tây Ban Nha mất chừng 60% vỏ sau 30 năm.', 'Hermit crabs live on Ly Son, Phu Quy, Cu Lao Cham and Phu Quoc and are caught for pets. One Spanish beach lost about 60% of shells in 30 years.') },
          { type: 'callout', kind: 'myth', text: q('Vài nơi thấy con chui vào nắp nhựa nghĩa là nhựa tốt như vỏ ốc? Không. Khi được chọn, chúng vẫn chọn vỏ tự nhiên; nhựa không thay được vỏ.', 'A few crabs using plastic caps means plastic works like shells? No. Given a choice they pick natural shells; plastic cannot replace shells.') },
          {
            type: 'check',
            question: mc('b8hc-c2', 'real-world',
              q('Giả sử chỉ có một vỏ trống để đặt xuống bãi trước một nhóm ốc mượn hồn nhiều cỡ. Muốn nhiều con được đổi nhà nhất, nên chọn vỏ nào?',
                'Suppose you have just one empty shell to drop near a mixed-size group of hermit crabs. To let the most crabs swap homes, which shell should you pick?'),
              [
                [q('Vỏ còn nguyên, vừa nhỉnh hơn con lớn trong nhóm', 'An intact shell slightly wider than the big crab'),
                  q('Con lớn chuyển vào chiếc vỏ nguyên ấy sẽ mở đầu chuỗi truyền vỏ xuống các con nhỏ hơn.', 'The large crab takes that intact shell and starts a relay down to smaller crabs.'), true],
                [q('Vỏ nguyên to gấp ba con lớn nhất cho thật rộng rãi', 'An intact shell three times the big crab for room'),
                  q('Nếu chiếc vỏ quá nặng và quá rộng, có con nào trong nhóm chịu chui vào ở không?', 'If a shell is far too big and heavy, will any crab in the group move into it?')],
                [q('Vỏ vừa cỡ con lớn nhưng thủng một lỗ ở thân', 'A right-sized shell with a hole in its side'),
                  q('Vỏ bị thủng lỗ ở thân có bảo vệ được phần bụng mềm, hay cả nhóm sẽ bỏ qua?', 'Can a holed shell protect a soft belly, or will the whole group reject it?')],
                [q('Vỏ còn nguyên nhưng chỉ vừa đúng con nhỏ nhất', 'An intact shell that fits only the smallest one'),
                  q('Con nhỏ nhất đổi xong thì vỏ cũ nhỏ hơn nữa của nó có vừa cho con lớn hơn nào không?', 'Once the smallest crab swaps, can its even tinier old shell fit any larger crab?')]
              ],
              q('Con lớn nhất chuyển vào vỏ nguyên nhỉnh hơn nó sẽ bỏ lại vỏ cũ cho các con nhỏ nối nhau đổi tiếp. Vỏ quá to hay bị thủng thì không con nào nhận, còn vỏ vừa con nhỏ nhất chỉ giúp đúng một con. Ngoài bãi, vỏ cỡ vừa tạo chuỗi ở cả 9/9 trạm, còn vỏ quá lớn chỉ có 3/11 trạm.',
                'When the largest crab moves into an intact shell slightly bigger than itself, smaller crabs can take each vacated shell in turn. Oversized or holed shells get rejected, and a tiny shell helps only one crab. On beaches, medium shells sparked chains at 9 of 9 sites versus 3 of 11 for oversized ones.'),
              { svg: figC2, alt: q('Nhóm ba con ốc mượn hồn từ nhỏ tới lớn trên bãi cát, bên phải là khung dấu hỏi chọn 1 vỏ.', 'A mixed-size group of three hermit crabs on sand, with a question mark box on the right.') })
          },
          { type: 'callout', kind: 'warning', text: q('Không thò tay vào vỏ ốc hay hốc đá vì càng nó kẹp đau, còn ốc cối sống có thể chích độc nguy hiểm. Ra bãi đá, ra biển luôn có người lớn.', 'Do not reach into shells or crevices: crab claws pinch hard, and live cone snails can inject dangerous venom. Always go to beaches with an adult.') }
        ]
      },
      summary: {
        figure: { svg: figSummary, alt: q('Bên trái là con ốc mượn hồn giáp xác cạnh vỏ ốc trống. Mũi tên chỉ sang bên phải là hàng đổi vỏ và lời nhắc để vỏ lại bãi.', 'Left: a hermit crab beside an empty snail shell. An arrow points right to a swap line and a reminder to leave shells on the beach.') },
        keyPoints: [
          { svg: figAnatomy, alt: altAnatomy, text: q('Ốc mượn hồn là giáp xác, bụng mềm xoắn cần vỏ ốc rỗng.', 'Hermit crabs are crustaceans whose soft spiral belly needs an empty shell.') },
          { svg: figLineUp, alt: altLineUp, text: q('Vỏ không tự lớn; một vỏ trống hợp cỡ giúp nhiều con đổi.', 'Shells never grow; one well-sized empty shell helps several crabs swap.') },
          { svg: figBroken, alt: altBroken, text: q('Vỏ hỏng làm chuỗi dừng sớm; vỏ quá chật khiến con chậm lớn.', 'Damaged shells halt chains; overly tight shells slow growth and raise risk.') },
          { svg: figPlastic, alt: altPlastic, text: q('Vỏ ốc có hạn, nhựa không thay được; hãy để vỏ lại bãi.', 'Empty shells are limited and plastic cannot replace them; leave shells behind.') }
        ],
        links: [
          { lesson: 'b8-populations-communities', note: q('Bài này mở rộng phần Quần thể và quần xã: xem lại cách các cá thể cùng loài chia sẻ nguồn sống có hạn và ảnh hưởng nhau trong quần thể.', 'Extends Populations and communities: review how members of one species share limited resources and affect one another.') },
          { lesson: 'b8-ecosystem', note: q('Ốc biển để lại vỏ rỗng cho ốc mượn hồn dùng tiếp, cho thấy các loài trong hệ sinh thái bãi biển gắn bó chặt chẽ với nhau.', 'Sea snails leave empty shells that hermit crabs reuse, showing how species in a beach ecosystem depend on one another.') }
        ]
      },
      practice: {
        questions: [
          mc('b8hc-p1', 'connect',
            q('Nối với bài Quần thể và quần xã. Hai con ốc mượn hồn cùng loài gặp một chiếc vỏ trống tốt và giằng nhau để chiếm vỏ. Đó là kiểu quan hệ nào?',
              'Link to Populations and communities. Two hermit crabs of the same species find one good empty shell and tussle over it. What relationship is this?'),
            [
              [q('Quan hệ cộng sinh vì hai con cùng hợp tác', 'Mutualism, because both crabs cooperate together'),
                q('Trong cộng sinh, hai loài khác nhau đều có lợi. Hai con này có khác loài và cùng được chiếc vỏ không?', 'In mutualism, two different species both benefit. Are these two different species sharing the win?')],
              [q('Cạnh tranh cùng loài vì tranh nguồn sống có hạn', 'Intraspecific competition for a limited resource'),
                q('Hai cá thể cùng loài tranh nhau một chiếc vỏ trống hiếm là cạnh tranh cùng loài.', 'Two individuals of the same species contesting a scarce shell is intraspecific competition.'), true],
              [q('Quan hệ kí sinh vì một con sống bám con kia', 'Parasitism, because one lives on the other’s body'),
                q('Kí sinh là một loài lấy chất dinh dưỡng từ cơ thể loài khác. Hai con này đang tranh thứ gì?', 'Parasitism means one species feeds off another’s body. What are these two crabs fighting over?')],
              [q('Quan hệ vật ăn thịt và con mồi vì một con ăn thịt', 'Predator and prey, because one hunts the other'),
                q('Hai con này cùng một loài và đang giằng nhau chỗ ở chứ có săn nhau làm thức ăn không?', 'These two belong to the same species and tussle for shelter—are they hunting each other for food?')]
            ],
            q('Hai con ốc mượn hồn thuộc cùng một loài đang tranh nhau chiếc vỏ rỗng có hạn. Đây là quan hệ cạnh tranh cùng loài, tương tự động vật cùng loài tranh thức ăn hay chỗ ở trong bài Quần thể và quần xã.',
              'Both hermit crabs belong to the same species and contest a scarce empty shell. That is intraspecific competition, just like members of one species competing for food or shelter in Populations and communities.'),
            { svg: figP1, alt: q('Hai con ốc mượn hồn cùng loài đối mặt nhau hai bên một chiếc vỏ ốc trống ở giữa, phía trên là khung dấu hỏi.', 'Two hermit crabs of the same species face each other on either side of one empty snail shell, with a question mark box above.') }),
          mc('b8hc-p2', 'find-error',
            q('Bạn Vy vẽ tranh một con ốc mượn hồn lớn lên từ nhỏ tới to, chiếc vỏ ốc trên lưng cũng tự dài thêm vòng xoắn theo. Tranh của bạn Vy sai ở chỗ nào?',
              'Vy draws a hermit crab growing from tiny to large, with its snail shell adding new spiral turns along with it. What is wrong with Vy’s drawing?'),
            [
              [q('Ốc mượn hồn không lớn lên sau khi đã có vỏ', 'Hermit crabs stop growing once they find a shell'),
                q('Nếu con vật không lớn thêm nữa thì vì sao chúng phải xếp hàng chờ đổi vỏ mới?', 'If hermit crabs never grew larger, why would they line up to swap into new shells?')],
              [q('Vỏ ốc chỉ lớn thêm vào mùa mưa khi nước mát', 'The shell only adds turns during cool rainy months'),
                q('Chiếc vỏ ốc rỗng này còn con ốc biển sống bên trong để tiết thêm vỏ nữa không?', 'Is a live sea snail still inside that empty shell to keep building new spiral turns?')],
              [q('Con lớn lên thì vỏ ốc tự tách đôi thành hai mảnh', 'As the crab grows, the snail shell splits into two'),
                q('Vỏ ốc xoắn là một khối liền, đâu có tách thành hai mảnh như vỏ trai hay vỏ hến.', 'A spiral snail shell is one single piece—it never splits into two halves like a clam shell.')],
              [q('Vỏ mượn là vỏ chết, không mọc thêm vòng xoắn', 'A borrowed empty shell is dead and adds no turns'),
                q('Ốc mượn hồn không tự tiết ra vỏ ốc nên phải bỏ vỏ cũ để đổi sang vỏ rỗng rộng hơn.', 'Hermit crabs cannot secrete snail shell, so they must leave old shells for roomier empty ones.'), true]
            ],
            q('Chỉ con ốc biển thật mới tự tiết thêm vòng xoắn cho vỏ của mình. Ốc mượn hồn chỉ ở nhờ vỏ đã rỗng nên vỏ không mọc thêm được; lớn lên thì nó phải đi tìm vỏ rộng hơn.',
              'Only a living sea snail secretes extra spiral turns onto its shell. A hermit crab borrows an empty shell that cannot grow, so it must move into a wider one as it grows.'),
            { svg: figP2, alt: q('Bên trái là con ốc mượn hồn nhỏ trong vỏ nhỏ. Mũi tên chỉ sang bên phải là con lớn trong vỏ tự phình to dài thêm xoắn kèm dấu hỏi.', 'Left: a small hermit crab in a tiny shell. An arrow points right to a large crab in a shell drawn grown larger, with a question mark.') }),
          mc('b8hc-p3', 'what-if',
            q('Giả sử 5 con ốc mượn hồn xếp hàng chờ đổi vỏ. Con đầu hàng đang mang vỏ thủng lỗ lớn. Khi nó sang vỏ trống mới, hàng phía sau sẽ ra sao?',
              'Suppose 5 hermit crabs line up to swap shells. The front crab wears a shell with a big hole. Once it enters the new empty shell, what happens behind it?'),
            [
              [q('Các con sau bỏ qua vỏ thủng nên đợt truyền vỏ dừng ngay', 'Crabs behind skip the holed shell, halting the relay early'),
                q('Vỏ thủng không giữ an toàn cho bụng mềm nên không con nào nhận, làm đứt mạch truyền vỏ.', 'A holed shell cannot guard a soft belly, so no crab takes it and the relay breaks.'), true],
              [q('Con kế tiếp vẫn nhận vỏ thủng rồi dùng cát ướt bịt kín lỗ', 'The next crab takes it anyway and packs wet sand into it'),
                q('Cát ướt bị sóng rửa trôi ngay khi bò đi. Chiếc vỏ có lỗ lớn như vậy có bảo vệ được bụng mềm không?', 'Waves wash wet sand away at once. Can a shell with a big hole protect a soft belly?')],
              [q('Các con phía sau vẫn nối nhau đổi hết lượt như mọi khi', 'All remaining crabs still pass shells down the line as usual'),
                q('Để các con phía sau đổi được thì con thứ hai phải nhận chiếc vỏ mà con đầu vừa bỏ lại. Nó có nhận vỏ thủng không?', 'For crabs behind to swap, the second crab must accept the front crab’s old shell. Will it take a holed one?')],
              [q('Cả nhóm dùng chất tiết từ bụng mềm để tự vá lành lỗ thủng', 'The group patches the broken shell wall using belly fluid'),
                q('Ốc mượn hồn có tự tiết ra chất tạo vỏ ốc như con ốc biển thật không?', 'Can a hermit crab secrete snail shell material like a living sea snail does?')]
            ],
            q('Trong phép thử ngoài tự nhiên, những chiếc vỏ bị thủng hoặc vỡ đều bị các con ốc mượn hồn bỏ qua. Khi con thứ hai không nhận vỏ cũ của con đầu hàng, cả chuỗi đổi vỏ dừng lại ngay từ đó.',
              'In field trials, hermit crabs reject holed or broken shells. Because the second crab refuses the front crab’s damaged shell, the entire vacancy chain halts right there.'),
            { svg: figP3, alt: q('Hàng năm con ốc mượn hồn từ nhỏ tới lớn xếp trước một vỏ trống; con đầu hàng mang vỏ có lỗ thủng đen viền đỏ, phía trên có dấu hỏi.', 'A line of five hermit crabs from smallest to largest facing an empty shell; the front crab wears a holed shell, with a question mark above.') }),
          {
            id: 'b8hc-p4', type: 'numeric', kind: 'compute',
            prompt: q('Giả sử một bãi có 240 con ốc mượn hồn, 45% đang ở vỏ quá chật. Mỗi vỏ trống ở lại giúp 3 con đổi vỏ, nhưng sóng cuốn mất 10% số vỏ thả. Cần thả bao nhiêu vỏ?',
              'Suppose a beach has 240 hermit crabs and 45% wear cramped shells. Each empty shell staying helps 3 crabs swap, but waves wash away 10% of shells dropped. How many shells must be dropped?'),
            figure: { svg: figP4, alt: q('Bốn ô số liệu giả sử: bãi 240 con, 45% vỏ chật, 1 vỏ giúp 3 con, sóng cuốn 10% và dòng hỏi cần thả bao nhiêu vỏ.', 'Four supposed values: 240 crabs, 45% cramped, 1 helps 3, 10% washed, asking how many shells to drop.') },
            answer: 40, tolerance: 0, unit: q('vỏ', 'shells'),
            commonErrors: [
              { value: 36, feedback: q('36 vỏ mới là số vỏ cần ở lại trên bãi. Sóng cuốn mất 10% số vỏ thả, vậy phải thả nhiều hơn hay ít hơn?', '36 shells is how many must stay on the sand. Waves wash 10% away, so should you drop more or fewer?') },
              { value: 108, feedback: q('108 là số con đang ở vỏ chật. Mỗi vỏ ở lại giúp tới 3 con đổi vỏ, lại còn phần vỏ sóng cuốn nữa.', '108 is the number of cramped crabs. Each remaining shell helps 3 crabs swap, plus waves wash some away.') },
              { value: 80, feedback: q('80 là tính cho cả 240 con trên bãi. Đề chỉ nói 45% đang ở vỏ chật, lại còn phần vỏ bị sóng cuốn.', '80 counts all 240 crabs on the beach. Only 45% are cramped, and waves also wash some shells away.') }
            ],
            wrongFeedback: q('Con đã tìm số con ở vỏ chật, chia cho số con mỗi vỏ giúp, rồi bù thêm phần sóng cuốn chưa?', 'Have you found the cramped crabs, divided by crabs helped per shell, and allowed for wave loss?'),
            hint: q('Tính số con đang ở vỏ chật trước, rồi tìm số vỏ cần ở lại bãi trước khi tính phần bị sóng cuốn.', 'First find how many crabs are cramped, then how many shells must stay before allowing for wave loss.'),
            explain: q('Số con ở vỏ chật là 240 · 0,45 = 108 con. Số vỏ cần ở lại bãi là 108 : 3 = 36 vỏ. Vì sóng cuốn 10% (còn lại 90%), cần thả 36 : 0,9 = 40 vỏ.',
              'Cramped crabs: 240 · 0.45 = 108. Shells needed to remain: 108 / 3 = 36. Since waves wash away 10% (leaving 90%), drop 36 / 0.9 = 40 shells.')
          },
          {
            id: 'b8hc-p5', type: 'order', kind: 'explain',
            prompt: q('Con xếp năm giai đoạn sau theo đúng trình tự một chuỗi đổi vỏ có xếp hàng trên bãi biển.',
              'Put these five stages in the right order for a vacancy chain with a waiting line on a beach.'),
            figure: { svg: figP5, alt: q('Năm ô đánh số 1, 2, 3, 4, 5 nối bằng mũi tên, trên ô 1 có vỏ trống lớn và trên ô 5 có vỏ trống nhỏ hơn.', 'Five boxes numbered 1, 2, 3, 4, 5 joined by arrows, with a large empty shell above box 1 and a tiny shell above box 5.') },
            items: [
              { text: q('Một con gặp vỏ trống còn quá rộng với thân nó nên dừng lại đứng chờ cạnh vỏ', 'A crab finds an empty shell too big for its body and waits beside it') },
              { text: q('Nhiều con khác kéo tới quanh vỏ trống và bám vỏ nhau thành hàng từ lớn tới nhỏ', 'More crabs gather near the shell and hold onto each other from largest to smallest') },
              { text: q('Con vừa cỡ nhất rời vỏ cũ của mình để chui vào chiếc vỏ trống vừa tìm thấy', 'The best-fitting large crab leaves its old shell to enter the newly found empty one') },
              { text: q('Các con đứng phía sau nối nhau chuyển vào những chiếc vỏ vừa được con trước bỏ lại', 'Crabs behind move one by one into the shells vacated by the crab ahead of them') },
              { text: q('Chiếc vỏ nhỏ nhất ở cuối hàng bị bỏ lại trống trên cát khi cả hàng tản đi', 'The tiniest shell at the back is left empty on the sand as the crabs scatter') }
            ],
            wrongFeedback: q('Ở từng giai đoạn, con tự hỏi sự việc nào phải xong trước thì bước kế mới diễn ra được.', 'For each stage, ask which event must finish before the next one can happen.'),
            hint: q('Phải có con gặp vỏ rồi xếp hàng trước, hay phải có con đổi vỏ trước? Chiếc vỏ nào bị bỏ lại sau hết?', 'Must crabs gather and line up before swapping starts? Which shell ends up left behind at the very end?'),
            explain: q('Con gặp trước thấy vỏ quá rộng nên đứng chờ để các con khác tới xếp hàng từ lớn tới nhỏ. Con vừa cỡ nhất đổi vào vỏ trống, các con sau nối nhau nhận vỏ bỏ lại, còn chiếc nhỏ nhất ở cuối hàng bị bỏ trống.',
              'The first crab waits beside the oversized shell until others line up from largest to smallest. The largest suitable crab takes the empty shell, smaller crabs shift up in turn, and the smallest shell is left behind.')
          },
          mc('b8hc-p6', 'real-world',
            q('Bảng khảo sát bốn bãi biển (giả sử) ghi số ốc mượn hồn, số vỏ rỗng còn nguyên và tỉ lệ con ở vỏ chật. Bãi nào thiếu vỏ nhất, cần ưu tiên nhắc khách không nhặt vỏ?',
              'The table shows four supposed beach surveys: hermit crab count, intact empty shells and share in cramped shells. Which beach is shortest on shells and needs visitor signs most?'),
            [
              [q('Bãi D, vì có ít vỏ ốc rỗng nhất trên bãi', 'Beach D, as it has the fewest empty shells'),
                q('Bãi D chỉ có 16 vỏ trống nhưng chỉ có 80 con, tức 2 vỏ cho 10 con. Có bãi nào nhiều con hơn hẳn mà tỉ lệ vỏ lại thấp hơn nữa không?', 'Beach D has 16 shells for 80 crabs, or 2 shells per 10 crabs. Does another beach have far more crabs per shell?')],
              [q('Bãi B, vì có ít ốc mượn hồn nhất trên bãi', 'Beach B, as it has the fewest hermit crabs'),
                q('Ít con nhất không có nghĩa là thiếu vỏ nhất. Bãi B có 20 vỏ cho 50 con, tỉ lệ con ở vỏ chật là bao nhiêu?', 'Fewest crabs does not mean shortest on shells. Beach B has 20 shells for 50 crabs—how cramped are they?')],
              [q('Bãi C, vì chỉ 1 vỏ cho 10 con, chật nhất', 'Beach C, with 1 shell per 10 crabs, tightest'),
                q('Bãi C chỉ có 30 vỏ cho 300 con (1 vỏ cho 10 con) và gần một nửa đàn đang ở vỏ chật.', 'Beach C has just 30 shells for 300 crabs (1 per 10 crabs), and nearly half are cramped.'), true],
              [q('Bãi A, vì có nhiều vỏ nhất nên dễ bị nhặt', 'Beach A, since most shells attract collectors'),
                q('Bãi A có 100 vỏ cho 200 con và chỉ 10% bị chật. Có bãi nào đang thiếu vỏ trầm trọng hơn nhiều không?', 'Beach A has 100 shells for 200 crabs and only 10% cramped. Is another beach far shorter on shells?')]
            ],
            q('Phải so số vỏ trống với số con chứ không nhìn một cột riêng lẻ. Bãi C chỉ có 30 : 300 = 1 vỏ cho 10 con và 45% đang ở vỏ chật, nặng hơn hẳn bãi D (2 vỏ cho 10 con), bãi B (4 vỏ cho 10 con) và bãi A (5 vỏ cho 10 con).',
              'Compare empty shells against crab numbers instead of reading one column alone. Beach C has only 30/300 = 1 shell per 10 crabs with 45% cramped, far worse than D (2 per 10), B (4 per 10) and A (5 per 10).'),
            { svg: figP6, alt: q('Bảng bốn bãi biển giả sử: bãi A 200 con, 100 vỏ rỗng, 10% chật; bãi B 50 con, 20 vỏ rỗng, 15% chật; bãi C 300 con, 30 vỏ rỗng, 45% chật; bãi D 80 con, 16 vỏ rỗng, 20% chật.', 'Table of four supposed beaches: A 200 crabs, 100 shells, 10% tight; B 50 crabs, 20 shells, 15% tight; C 300 crabs, 30 shells, 45% tight; D 80 crabs, 16 shells, 20% tight.') })
        ]
      },
      apply: {
        intro: q('Ba tình huống ngoài bãi biển và quanh chuyện nuôi thú cảnh. Các tình huống và tên người đều là giả sử.',
          'Three situations on beaches and around keeping pets. All situations and names are made up.'),
        questions: [
          mc('b8hc-a1', 'real-world',
            q('Giả sử hai nhóm ốc mượn hồn ăn gần như nhau. Nhóm ở vỏ quá nhỏ lớn chậm hơn nhóm ở vỏ vừa, lại dễ bị ăn thịt hơn. Vì sao?',
              'Suppose two groups of hermit crabs eat nearly the same. Those in tiny shells grow slower than those in fitted shells and are easier prey. Why?'),
            [
              [q('Vỏ nhỏ quá nặng nên chúng không bò tới ăn được nữa', 'Tiny shells are too heavy to walk around and find food'),
                q('Chiếc vỏ quá nhỏ thường nhẹ hơn vỏ vừa, và đề nói hai nhóm được cho ăn gần như nhau mà.', 'An undersized shell is usually lighter than a fitted one, and both groups ate nearly the same food.')],
              [q('Nhóm vỏ nhỏ không nhận ra mùi thức ăn đặt ngay trước mặt', 'Crabs in tiny shells cannot smell food placed right ahead'),
                q('Đề bài nêu rõ hai nhóm được cho ăn gần như nhau, nên lí do không phải là thiếu đồ ăn.', 'The prompt states both groups ate nearly the same amount, so lack of food is not the reason.')],
              [q('Vỏ nhỏ làm chúng ngủ suốt ngày nên bỏ qua hết các bữa ăn', 'Tiny shells make them sleep all day and miss every meal'),
                q('Nếu chúng bỏ bữa thì hai nhóm có ăn gần như nhau không? Con nhìn lại tác hại của khoang vỏ chật.', 'If they skipped meals, would both groups have eaten nearly the same? Think about a cramped shell.')],
              [q('Vỏ chật làm chúng khó lớn thêm và không rút kín thân', 'Tight shells limit growth and leave body parts exposed'),
                q('Khoang vỏ quá chật kìm tốc độ lớn dù ăn đủ, lại khiến thân thò ra ngoài dễ bị tấn công.', 'A cramped shell slows growth despite enough food and leaves body parts exposed to attack.'), true]
            ],
            q('Nghiên cứu trong hai tuần cho thấy những con ở vỏ quá nhỏ lớn chậm hơn hẳn dù ăn gần như nhau. Ngoài ra, thân không rút kín được vào vỏ chật nên chúng cũng dễ bị kẻ săn mồi bắt hơn.',
              'A two-week study showed crabs in overly small shells grow much slower despite eating nearly the same food. Unable to pull fully inside, they are also far more vulnerable to predators.'),
            { svg: figA1, alt: q('Bên trái là ốc mượn hồn ở vỏ vừa lớn khoẻ hơn. Bên phải là con ở vỏ quá nhỏ bị chật thò thân ra ngoài kèm dấu hỏi.', 'Left: a hermit crab in a fitted shell looking larger. Right: a crab in a tiny shell stuck half-out with a question mark.') }),
          mc('b8hc-a2', 'real-world',
            q('Lớp con đi dọn rác bãi biển (giả sử). Trên cát có nắp chai nhựa, dây lưới rách và nhiều vỏ ốc rỗng còn nguyên. Cả lớp nên làm gì?',
              'Your class cleans up a beach (suppose). On the sand lie plastic bottle caps, torn fishing net and intact empty snail shells. What should the class do?'),
            [
              [q('Gom sạch cả nhựa, lưới lẫn mọi vỏ ốc cho bãi cát thật trống', 'Collect plastic, nets and every shell for bare sand'),
                q('Vỏ ốc rỗng trên cát là rác nhân tạo hay là nguồn chỗ ở tự nhiên của ốc mượn hồn?', 'Are empty snail shells man-made trash, or natural homes needed by beach hermit crabs?')],
              [q('Gom nhựa và lưới; nhìn xem có con không rồi để vỏ tại chỗ', 'Bag plastic and nets; glance at shells and leave them put'),
                q('Dọn rác nhựa, lưới giúp sạch biển, còn để vỏ ốc nguyên tại bãi giữ lại nhà cho đàn ốc mượn hồn.', 'Removing plastic and nets cleans the shore, while leaving intact shells keeps homes for hermit crabs.'), true],
              [q('Chỉ gom dây lưới, để lại nắp chai nhựa làm nhà cho cua', 'Bag only nets and leave plastic caps as crab homes'),
                q('Rác nhựa gây hại cho sinh vật biển và ốc mượn hồn vẫn chọn vỏ tự nhiên. Có nên để lại nắp chai trên bãi không?', 'Plastic trash harms sea life and hermit crabs prefer natural shells. Should bottle caps ever stay on sand?')],
              [q('Gom hết rác rồi nhặt vài vỏ ốc đẹp nhất mang về trưng', 'Bag all trash, then pick the prettiest shells to take home'),
                q('Nếu mỗi du khách đều nhặt vài vỏ đẹp mang về, lâu dần số vỏ trên bãi biển sẽ ra sao?', 'If every visitor takes home a few pretty shells, what happens to the beach’s shell supply over time?')]
            ],
            q('Nắp chai nhựa và dây lưới là rác cần dọn sạch, không để lại bãi. Còn vỏ ốc rỗng nguyên lành là nguồn sống có hạn của ốc mượn hồn nên chỉ nhìn từ ngoài (không thò tay vào) rồi để nguyên tại chỗ.',
              'Plastic caps and torn nets are litter to remove, never leave behind. Intact empty shells are limited homes for hermit crabs, so look without reaching inside and leave them right on the beach.'),
            { svg: figA2, alt: q('Trên bãi cát có nắp chai nhựa đỏ, mảnh dây lưới rách và một chiếc vỏ ốc nguyên lành, bên phải là khung dấu hỏi.', 'On the beach sand sit a red plastic bottle cap, torn net scraps and an intact snail shell, with a question mark box right.') }),
          {
            id: 'b8hc-a3', type: 'open', kind: 'explain',
            prompt: q('Đi chơi đảo về, một bạn bảo: “Mình bắt một con ốc mượn hồn về nuôi trong hộp nhựa, rồi nhặt thêm ít vỏ đẹp thôi, biển thiếu gì vỏ!” Con trả lời bạn thế nào?',
              'On an island trip, a friend says: “I will catch a hermit crab to keep in a plastic box and grab a few pretty shells—the sea has plenty!” How do you reply?'),
            figure: { svg: figA3, alt: q('Bên trái là ốc mượn hồn trong hộp nhựa. Ở giữa là bãi biển có ốc mượn hồn và vỏ ốc. Bên phải là khung dấu hỏi.', 'Left: a hermit crab in a plastic box. Middle: a beach with a crab and a shell. Right: a question mark box.') },
            points: [
              q('Nên để ốc mượn hồn sống ngoài bãi biển, không bắt bỏ hộp nhựa và không thò tay vào vỏ.', 'Leave hermit crabs on the beach; do not catch them in boxes or poke fingers into shells.'),
              q('Vỏ ốc rỗng nguyên lành trên bãi có hạn; mỗi khách nhặt một ít làm đàn cua thiếu vỏ vừa.', 'Intact empty shells are limited; every visitor taking a few leaves crabs short of homes.'),
              q('Thiếu vỏ vừa khiến con lớn lên ở vỏ chật, chậm lớn và dễ bị ăn thịt hơn.', 'Without fitted shells, growing crabs get stuck in tight ones, grow slower and face risk.')
            ],
            model: q('Cậu ơi, đừng bắt nó bỏ hộp nhựa và cũng đừng nhặt vỏ đẹp mang về nhé. Càng nó kẹp đau, còn vỏ ốc rỗng còn nguyên trên bãi thật ra rất có hạn. Ai đi biển cũng lấy một ít thì đàn ốc mượn hồn thiếu vỏ để đổi khi lớn lên, phải ở vỏ chật nên chậm lớn và dễ bị ăn thịt lắm.',
              'Please don’t put it in a box or take shells home. Its claws pinch hard, and intact empty shells on beaches are actually scarce. If everyone grabs a few, growing hermit crabs run short of homes, get stuck in tight shells, grow slower and face predators.'),
            explain: q('Câu trả lời cần nhắc bạn để ốc mượn hồn lại bãi biển, không thò tay vì càng kẹp đau, và giải thích rằng vỏ ốc rỗng còn nguyên trên bãi có hạn nên nhặt về sẽ làm nhiều con thiếu vỏ vừa.',
              'A good reply asks your friend to leave the crab on the beach, notes claws pinch hard, and explains that intact empty shells are scarce, so taking them leaves crabs short of fitted homes.')
          }
        ],
        mission: q('Xếp 5 cái cốc hay hộp cỡ từ lớn tới nhỏ và 5 đồ vật đặt hơi chật trong mỗi hộp. Thêm 1 hộp trống lớn hơn hộp to nhất, chuyển dần từng vật từ lớn tới nhỏ sang hộp rộng hơn rồi đếm xem bao nhiêu vật đổi được nhà. Sau đó đánh dấu một hộp ở giữa là “bị thủng”, làm lại và so sánh hai lần.',
          'Line up 5 cups or boxes from largest to smallest, each holding an object slightly snugly. Add 1 empty box larger than the biggest, shift each item from largest to smallest into a roomier box, and count how many got new homes. Then mark one middle box “holed”, repeat and compare both runs.')
      },
      review: {
        cards: [
          { id: 'b8hc-r1', front: q('Ốc mượn hồn thuộc nhóm động vật nào, và vì sao nó cần vỏ ốc rỗng?', 'What animal group do hermit crabs belong to, and why do they need empty snail shells?'),
            back: q('Ốc mượn hồn là giáp xác, họ hàng của tôm cua. Nửa thân trước cứng nhưng bụng mềm và xoắn nên nó phải giấu thân trong vỏ ốc rỗng.', 'Hermit crabs are crustaceans related to shrimp and crabs. Their front is armoured, but their soft spiral belly must hide inside an empty snail shell.') },
          { id: 'b8hc-r2', front: q('Chiếc vỏ ốc trên lưng ốc mượn hồn có lớn theo nó không, và chuỗi đổi vỏ diễn ra thế nào?', 'Does a hermit crab’s shell grow with it, and how does a vacancy chain work?'),
            back: q('Vỏ ốc rỗng không tự lớn theo cơ thể. Khi gặp vỏ trống hợp cỡ, nhiều con xếp hàng từ lớn tới nhỏ rồi nối nhau chuyển vào vỏ con trước bỏ lại; trung bình một vỏ trống giúp hơn 3 con đổi nhà.', 'Empty shells never grow. Near a good empty shell, crabs line up from largest to smallest and move into each vacated shell in turn; on average one shell helps over 3 crabs swap.') },
          { id: 'b8hc-r3', front: q('Điều gì xảy ra khi gặp vỏ bị thủng, vỡ hoặc khi con vật phải ở vỏ quá chật?', 'What happens with a damaged shell or when a hermit crab stays in an overly tight shell?'),
            back: q('Vỏ thủng hay vỡ không con nào nhận nên chuỗi đổi vỏ dừng sớm. Vỏ quá chật làm nó không rút kín thân vào được, dễ bị ăn thịt và lớn chậm hơn dù ăn gần như nhau.', 'No crab accepts a holed or broken shell, halting the chain early. An overly tight shell prevents full retraction, increases predation risk and slows growth despite similar food.') },
          { id: 'b8hc-r4', front: q('Vỏ ốc rỗng liên hệ gì với bài Quần thể, và nhựa có thay được vỏ ốc không?', 'How do empty shells relate to Populations, and can plastic replace snail shells?'),
            back: q('Vỏ ốc rỗng còn nguyên có hạn nên các con cùng loài cạnh tranh nhau như thức ăn hay chỗ ở. Khảo sát cho thấy chúng chọn vỏ tự nhiên dù bãi có nhiều nhựa; nhựa không thay được vỏ ốc.', 'Intact empty shells are limited resources that same-species crabs compete for like food or shelter. Surveys show crabs choose natural shells over abundant plastic; plastic cannot replace shells.') },
          { id: 'b8hc-r5', front: q('Khi đi biển hay dọn rác bãi biển, con cần làm gì để giữ vỏ cho ốc mượn hồn và giữ an toàn?', 'At the beach or on a cleanup, how do you protect hermit crab shells and stay safe?'),
            back: q('Gom rác nhựa, lưới nhưng để vỏ ốc nguyên lại bãi, không bắt ốc mượn hồn. Không thò tay vào vỏ hay hốc đá vì càng kẹp đau và ốc cối sống có độc; ra bãi đá, ra biển luôn có người lớn.', 'Collect plastic and nets but leave intact snail shells and crabs on the beach. Never reach into shells or crevices because claws pinch hard and live cone snails are venomous; always go with an adult.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
