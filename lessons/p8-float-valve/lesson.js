/* Lesson: p8-float-valve — Bồn nước tự khoá khi đầy: quả phao nhỏ thắng dòng nước mạnh nhờ đâu? /
 * The tank that shuts itself off: how does a small ball beat strong water?
 *
 * Nguồn tham khảo (đọc ngày 2026-12-31; các mục ghi [trích] chỉ đọc đoạn trích đã kiểm chứng):
 * - ATCM Tanks 2022, https://www.atcmtanks.org.uk/float-operated-inlet-control-valves-their-ins-and-outs/ [trích]:
 *   phao không nên chìm quá nửa khi van đóng ở mức nước mạnh nhất; cần dài hơn hoặc phao to hơn thì khoá khoẻ hơn; phao hỏng thì không đủ lực đẩy.
 * - Educational-Animation.org, https://www.educational-animation.org/en/structure-of-a-toilet-cistern/ [trích]:
 *   cần dài gấp 10 thì lực lớn gấp 10; miệng ống 2 mm, nước 3 bar, lực khoảng 0,9 N.
 * - Đại học Illinois, Physics Van 2011, https://van.physics.illinois.edu/ask/listing/17517 [trích]:
 *   lực cần để chặn dòng bằng áp suất nhân diện tích miệng ống; lực đẩy lên phao bằng trọng lượng nước bị chiếm chỗ.
 * - Tank Depot, https://www.tank-depot.com/media/downloadable/files/attachment/float_instructions.pdf [trích]:
 *   van đóng dần chứ không đóng phụt; phao chìm hết mà chưa khoá là phao nhỏ quá hoặc cần ngắn quá; nước mạnh lên thì mực nước lúc khoá đổi một chút.
 * - TBdiy, https://www.youtube.com/watch?v=HdjO6srF58M [xem]:
 *   bồn tràn vì phao đặt cao quá mức ống tràn, không phải phao hỏng; hạ phao thấp hơn ống tràn khoảng 5 cm.
 * - plumberparts, https://www.youtube.com/watch?v=4qkQa-BRry4 [xem]:
 *   phao kín đầy không khí, nước dâng nâng phao, cần ép van đóng; phao chìm thì thay phao.
 *
 * Lưu ý phạm vi và số liệu: phép tính đòn bẩy và chuyện phao thủng làm mực nước cao dần là suy luận từ kiến thức chung.
 * Mọi tình huống, phép tính và bảng số liệu trong câu hỏi (cầu nhựa đặc, nước máy bơm mạnh hơn, ba cần khác vị trí trục,
 * bạn Hải, phao thủng lỗ nhỏ, lực 5 N với cánh tay đòn 24 cm và 3 cm, bảng bốn bộ phao A/B/C/D, bồn bác Tám, thước kiểm
 * chứng) và trò 1 đều là giả sử. */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card;

  var INK = '#0f172a', GREEN = '#15803d', BLUE = '#1d4ed8', RED = '#dc2626',
    AMBER = '#f59e0b', ORANGE = '#ea580c', SLATE = '#64748b',
    SKY = '#e0f2fe', LINE = '#334155', SURF = '#0284c7';

  function nbVi(s) {
    return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')
      .replace(/(\d) (cm|mm|N|bar|lần|câu|phần|tuần|bộ)(?![a-zà-ỹ²³])/g, '$1\u00a0$2');
  }
  function nbEn(s) {
    return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')
      .replace(/(\d) (cm|mm|N|bar|times|cases?|weeks?|sentences?)(?![a-z²³])/g, '$1\u00a0$2');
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
  function r1(n) { return Math.round(n * 10) / 10; }
  function path(d, stroke, w, more) {
    return '<path d="' + d + '" fill="none" stroke="' + stroke + '" stroke-width="' + w + '"' + (more || '') + '/>';
  }
  function rect(x, y, w, h, fill, stroke, sw, rx, extra) {
    return '<rect x="' + r1(x) + '" y="' + r1(y) + '" width="' + r1(w) + '" height="' + r1(h) + '"' +
      (rx ? ' rx="' + rx + '"' : '') + ' fill="' + fill + '"' +
      (stroke ? ' stroke="' + stroke + '" stroke-width="' + (sw || 2) + '"' : '') + (extra || '') + '/>';
  }
  function dot(x, y, r, fill, stroke, sw) {
    return '<circle cx="' + r1(x) + '" cy="' + r1(y) + '" r="' + r1(r) + '" fill="' + fill + '"' +
      (stroke ? ' stroke="' + stroke + '" stroke-width="' + (sw || 1.6) + '"' : '') + '/>';
  }

  /* Small tank cutaway helper (x, y, w, h, openFlag, overflowFlag) */
  function miniTank(x, y, w, h, open, extra) {
    var waterY = open ? y + h * 0.62 : y + h * 0.34;
    var ballX = x + w - 28;
    var ballY = waterY - 2;
    var pivX = x + 30, pivY = y + 22;
    var out = rect(x, y, w, h, '#f8fafc', LINE, 2, 5);
    out += rect(x + 2, waterY, w - 4, y + h - waterY - 2, '#bae6fd', SURF, 1.2, 2);
    /* inlet pipe top left + rubber plug */
    out += rect(x - 10, y + 14, 24, 10, '#cbd5e1', LINE, 1.5, 2);
    out += rect(x + 14, y + 13, 8, 12, '#1e293b', INK, 1.2, 2);
    /* overflow pipe top right */
    out += rect(x + w, y + 18, 12, 8, '#e2e8f0', LINE, 1.4, 2);
    /* lever arm + pivot */
    out += path('M' + r1(x + 18) + ',' + r1(y + 19) + ' L' + r1(pivX) + ',' + r1(pivY) + ' L' + r1(ballX) + ',' + r1(ballY), LINE, 3.2);
    out += dot(pivX, pivY, 4, AMBER, INK, 1.4);
    /* hollow orange float ball */
    out += dot(ballX, ballY, 13, ORANGE, INK, 1.6);
    if (open) {
      out += dot(x + 18, y + 36, 2.8, BLUE) + dot(x + 18, y + 48, 2.8, BLUE);
    }
    return out + (extra || '');
  }

  /* ---------- Hook figure ---------- */
  var figHook = card(
    rect(18, 22, 164, 136, SKY, SLATE, 2, 10) +
    miniTank(36, 46, 126, 94, true) +
    path('M200,18 V164', '#cbd5e1', 2) +
    rect(218, 22, 164, 136, '#f0fdf4', GREEN, 2, 10) +
    miniTank(236, 46, 126, 94, false) +
    lab(100, 198, 'nước thấp: mở', 'low: open', BLUE) +
    lab(300, 198, 'nước đầy: tắt', 'full: shut', GREEN),
    240
  );

  /* ---------- Chain 1 (BEFORE c1): parts & how rising water shuts valve ---------- */
  var figParts = card(
    rect(20, 22, 360, 136, '#f8fafc', SLATE, 2, 10) +
    miniTank(64, 38, 272, 106, false) +
    lab(100, 198, 'van và trục', 'plug & pivot', INK) +
    lab(300, 198, 'cần và phao', 'arm & ball', ORANGE),
    240
  );

  var figFloatLift = card(
    rect(22, 22, 156, 136, SKY, SLATE, 2, 10) +
    rect(46, 86, 108, 56, '#bae6fd', SURF, 1.4, 4) +
    dot(100, 86, 22, ORANGE, INK, 1.8) +
    go(100, 132, 100, 108, BLUE, 4) +
    path('M200,18 V164', '#cbd5e1', 2) +
    rect(222, 22, 156, 136, '#f0fdf4', GREEN, 2, 10) +
    miniTank(242, 46, 114, 94, false) +
    lab(100, 198, 'phao rỗng nổi', 'hollow floats', BLUE) +
    lab(300, 198, 'nâng cần bịt', 'lifts to seal', GREEN),
    240
  );

  /* ---------- Chain 2 (BEFORE c2): lever ratio, nozzle area, half-submerged margin ---------- */
  var figLever = card(
    rect(18, 22, 364, 136, '#fff7ed', AMBER, 2, 10) +
    rect(46, 82, 18, 28, '#1e293b', INK, 1.5, 3) +
    path('M64,96 H326', LINE, 5) +
    dot(104, 96, 7, AMBER, INK, 1.8) +
    dot(326, 96, 20, ORANGE, INK, 1.8) +
    go(326, 144, 326, 120, BLUE, 4) +
    go(55, 114, 55, 146, RED, 5) +
    lab(100, 198, 'gần: ép mạnh', 'near: strong', RED) +
    lab(300, 198, 'xa trục: nhẹ', 'far: light', BLUE),
    240
  );

  var figNozzle = card(
    rect(22, 22, 156, 136, '#eff6ff', BLUE, 2, 10) +
    rect(44, 72, 48, 34, '#cbd5e1', LINE, 1.8, 3) +
    rect(92, 82, 18, 14, '#cbd5e1', LINE, 1.6, 2) +
    rect(112, 78, 12, 22, '#1e293b', INK, 1.4, 2) +
    go(50, 89, 88, 89, BLUE, 4) +
    path('M200,18 V164', '#cbd5e1', 2) +
    rect(222, 22, 156, 136, '#f0fdf4', GREEN, 2, 10) +
    rect(246, 92, 108, 48, '#bae6fd', SURF, 1.4, 4) +
    dot(300, 92, 24, ORANGE, INK, 1.8) +
    lab(100, 198, 'miệng nhỏ', 'small nozzle', BLUE) +
    lab(300, 198, 'chìm nửa quả', 'half in water', GREEN),
    240
  );

  var figOverflow = card(
    rect(22, 22, 156, 136, '#fef2f2', RED, 2, 10) +
    miniTank(40, 46, 118, 94, true, dot(56, 60, 4, AMBER, INK, 1.2)) +
    path('M200,18 V164', '#cbd5e1', 2) +
    rect(222, 22, 156, 136, '#fff7ed', AMBER, 2, 10) +
    miniTank(240, 46, 118, 94, false, dot(364, 76, 3.5, BLUE) + dot(364, 90, 3.5, BLUE)) +
    lab(100, 198, 'cặn kẹt van', 'grit in valve', RED) +
    lab(300, 198, 'phao thủng', 'leaky ball', AMBER),
    240
  );

  /* ---------- Chain 3 (AFTER c2): real measured numbers ---------- */
  var figRealNum = card(
    lab(200, 26, 'Số liệu kĩ thuật có nguồn', 'Reported technical figures', BLUE) +
    rect(12, 62, 376, 58, '#f0fdf4', GREEN, 1.8, 8) +
    lab(200, 88, 'miệng 2 mm → lực ~0,9 N', '2 mm nozzle → ~0.9 N', GREEN) +
    rect(12, 130, 376, 58, '#fff7ed', AMBER, 1.8, 8) +
    lab(200, 156, 'phao chìm ≤ nửa quả', 'ball ≤ half submerged', ORANGE),
    206
  );

  /* ---------- Summary diagram ---------- */
  var figSummary = card(
    miniTank(44, 22, 126, 92, false) +
    path('M200,20 V118', '#cbd5e1', 2) +
    rect(236, 56, 16, 22, '#1e293b', INK, 1.4, 2) +
    path('M252,67 H356', LINE, 4) +
    dot(274, 67, 5, AMBER, INK, 1.6) +
    dot(356, 67, 14, ORANGE, INK, 1.6) +
    path('M20,136 H380', '#cbd5e1', 2) +
    path('M200,144 V264', '#cbd5e1', 2) +
    lab(100, 174, 'phao rỗng nổi', 'hollow floats', BLUE) +
    lab(300, 174, 'cần đòn bẩy', 'lever arm', AMBER) +
    lab(100, 232, 'miệng ống nhỏ', 'small nozzle', GREEN) +
    lab(300, 232, 'đậy kín bồn', 'lid stays shut', RED),
    274
  );

  /* ---------- Question figures (neutral, no answers leaked) ---------- */
  var figC1 = card(
    rect(22, 26, 156, 130, SKY, SLATE, 2, 10) +
    rect(40, 56, 120, 86, '#f8fafc', LINE, 1.8, 5) +
    rect(42, 82, 116, 58, '#bae6fd', SURF, 1.2, 2) +
    dot(132, 122, 14, '#475569', INK, 1.8) +
    go(188, 90, 224, 90, SURF, 5) +
    rect(236, 26, 142, 130, '#ffffff', SLATE, 2, 10, ' stroke-dasharray="6 4"') +
    same(307, 104, '?', RED, 36) +
    lab(200, 198, 'cầu nhựa đặc: sao vẫn chảy?', 'solid ball: why still flow?', BLUE),
    244
  );

  var figC2 = card(
    rect(22, 26, 156, 130, '#eff6ff', BLUE, 2, 10) +
    miniTank(40, 48, 120, 92, true) +
    go(22, 66, 48, 66, RED, 5) +
    go(188, 90, 224, 90, RED, 5) +
    rect(236, 26, 142, 130, '#ffffff', SLATE, 2, 10, ' stroke-dasharray="6 4"') +
    same(307, 104, '?', RED, 36) +
    lab(200, 198, 'nước mạnh hơn: sửa thế nào?', 'stronger water: best fix?', RED),
    244
  );

  var figP1 = card(
    /* 3 levers with pivot at different positions: A near valve, B middle, C near ball */
    rect(16, 20, 368, 42, '#f8fafc', SLATE, 1.8, 6) +
    same(34, 49, 'A', BLUE, 22) +
    rect(56, 34, 12, 14, '#1e293b', INK, 1.2, 2) +
    path('M68,41 H342', LINE, 3.5) + dot(102, 41, 5, AMBER, INK, 1.4) + dot(342, 41, 11, ORANGE, INK, 1.4) +

    rect(16, 70, 368, 42, '#f8fafc', SLATE, 1.8, 6) +
    same(34, 99, 'B', BLUE, 22) +
    rect(56, 84, 12, 14, '#1e293b', INK, 1.2, 2) +
    path('M68,91 H342', LINE, 3.5) + dot(205, 91, 5, AMBER, INK, 1.4) + dot(342, 91, 11, ORANGE, INK, 1.4) +

    rect(16, 120, 368, 42, '#f8fafc', SLATE, 1.8, 6) +
    same(34, 149, 'C', BLUE, 22) +
    rect(56, 134, 12, 14, '#1e293b', INK, 1.2, 2) +
    path('M68,141 H342', LINE, 3.5) + dot(304, 141, 5, AMBER, INK, 1.4) + dot(342, 141, 11, ORANGE, INK, 1.4) +

    lab(200, 198, 'cần nào ép van mạnh nhất?', 'which arm presses hardest?', RED),
    236
  );

  var figP2 = card(
    rect(22, 26, 156, 130, '#ffffff', SLATE, 2, 10) +
    miniTank(40, 48, 120, 92, false) +
    go(188, 90, 224, 90, RED, 5) +
    rect(236, 26, 142, 130, '#ffffff', SLATE, 2, 10, ' stroke-dasharray="6 4"') +
    same(307, 104, '?', RED, 36) +
    lab(200, 198, 'bạn Hải nhầm ở đâu?', 'where is Hai wrong?', RED),
    244
  );

  var figP3 = card(
    rect(22, 26, 156, 130, SKY, SLATE, 2, 10) +
    rect(40, 56, 120, 86, '#f8fafc', LINE, 1.8, 5) +
    rect(42, 92, 116, 48, '#bae6fd', SURF, 1.2, 2) +
    dot(124, 96, 16, ORANGE, INK, 1.8) +
    '<path d="M112,102 A14,14 0 0,0 136,102 Z" fill="#38bdf8"/>' +
    go(188, 90, 224, 90, AMBER, 5) +
    rect(236, 26, 142, 130, '#ffffff', SLATE, 2, 10, ' stroke-dasharray="6 4"') +
    same(307, 104, '?', RED, 36) +
    lab(200, 198, 'phao thủng nhỏ: mực nước?', 'pinhole leak: water level?', AMBER),
    244
  );

  var figP4 = card(
    rect(14, 18, 178, 62, SKY, SURF, 2, 10, ' class="p4-tile"') +
    lab(103, 44, 'Lực: 5 N', 'Push: 5 N', BLUE) +
    rect(208, 18, 178, 62, '#f8fafc', SLATE, 2, 10, ' class="p4-tile"') +
    lab(297, 44, 'Phao: 24 cm', 'Ball: 24 cm', INK) +
    rect(14, 94, 178, 62, '#fef3c7', AMBER, 2, 10, ' class="p4-tile"') +
    lab(103, 120, 'Van: 3 cm', 'Plug: 3 cm', ORANGE) +
    rect(208, 94, 178, 62, '#fef2f2', RED, 2, 10, ' class="p4-tile"') +
    lab(297, 120, 'Ép van: ? N', 'Plug: ? N', RED) +
    lab(200, 196, 'Lực ép lên cao su: ? N', 'Force on rubber plug: ? N', RED),
    240
  );

  var figP5 = card(
    rect(17, 70, 54, 58, '#dbeafe', BLUE, 3, 10) + same(44, 108, '1', BLUE, 26) +
    go(74, 99, 92, 99, LINE, 4) +
    rect(95, 70, 54, 58, '#dbeafe', BLUE, 3, 10) + same(122, 108, '2', BLUE, 26) +
    go(152, 99, 170, 99, LINE, 4) +
    rect(173, 70, 54, 58, '#dbeafe', BLUE, 3, 10) + same(200, 108, '3', BLUE, 26) +
    go(230, 99, 248, 99, LINE, 4) +
    rect(251, 70, 54, 58, '#dbeafe', BLUE, 3, 10) + same(278, 108, '4', BLUE, 26) +
    go(308, 99, 326, 99, LINE, 4) +
    rect(329, 70, 54, 58, '#dbeafe', BLUE, 3, 10) + same(356, 108, '5', BLUE, 26),
    190
  );

  var figP6 = card(
    lab(200, 26, 'Bốn bộ phao (giả sử)', 'Four float sets (assumed)', BLUE) +

    rect(4, 62, 74, 50, SKY, SLATE, 2, 6) + lab(41, 82, 'Bộ', 'Set', INK) +
    rect(82, 62, 156, 50, SKY, SLATE, 2, 6) + lab(160, 82, 'Lực (N)', 'Force', INK) +
    rect(242, 62, 154, 50, SKY, SLATE, 2, 6) + lab(319, 82, 'Dài (cm)', 'Length', INK) +

    rect(4, 118, 74, 48, '#ffffff', SLATE, 2, 6, ' class="set-row"') + same(41, 149, 'A', INK, 22) +
    rect(82, 118, 156, 48, '#ffffff', SLATE, 2, 6) + same(160, 149, '45', INK, 22) +
    rect(242, 118, 154, 48, '#ffffff', SLATE, 2, 6) + same(319, 149, '48', INK, 22) +

    rect(4, 172, 74, 48, '#ffffff', SLATE, 2, 6, ' class="set-row"') + same(41, 203, 'B', INK, 22) +
    rect(82, 172, 156, 48, '#ffffff', SLATE, 2, 6) + same(160, 203, '18', INK, 22) +
    rect(242, 172, 154, 48, '#ffffff', SLATE, 2, 6) + same(319, 203, '26', INK, 22) +

    rect(4, 226, 74, 48, '#ffffff', SLATE, 2, 6, ' class="set-row"') + same(41, 257, 'C', INK, 22) +
    rect(82, 226, 156, 48, '#ffffff', SLATE, 2, 6) + same(160, 257, '15', INK, 22) +
    rect(242, 226, 154, 48, '#ffffff', SLATE, 2, 6) + same(319, 257, '50', INK, 22) +

    rect(4, 280, 74, 48, '#ffffff', SLATE, 2, 6, ' class="set-row"') + same(41, 311, 'D', INK, 22) +
    rect(82, 280, 156, 48, '#ffffff', SLATE, 2, 6) + same(160, 311, '42', INK, 22) +
    rect(242, 280, 154, 48, '#ffffff', SLATE, 2, 6) + same(319, 311, '28', INK, 22) +

    lab(200, 360, 'Bộ nào đạt cả hai?', 'Which set fits both?', RED),
    400
  );

  var figA1 = card(
    rect(22, 26, 156, 130, '#fff7ed', AMBER, 2, 10) +
    miniTank(40, 48, 120, 92, false, dot(166, 78, 3.5, BLUE) + dot(166, 92, 3.5, BLUE)) +
    go(188, 90, 224, 90, AMBER, 5) +
    rect(236, 26, 142, 130, '#ffffff', SLATE, 2, 10, ' stroke-dasharray="6 4"') +
    same(307, 104, '?', RED, 36) +
    lab(200, 198, 'nhấc phao tắt: chỉnh gì?', 'lift stops: adjust?', RED),
    244
  );

  var figA2 = card(
    rect(22, 26, 156, 130, '#ffffff', SLATE, 2, 10) +
    rect(42, 92, 116, 48, '#bae6fd', SURF, 1.4, 4) +
    path('M48,78 H152', LINE, 3.5) + dot(80, 78, 4.5, AMBER, INK, 1.4) +
    dot(138, 92, 12, ORANGE, INK, 1.5) +
    go(188, 90, 224, 90, SURF, 5) +
    rect(236, 26, 142, 130, '#ffffff', SLATE, 2, 10, ' stroke-dasharray="6 4"') +
    same(307, 104, '?', RED, 36) +
    lab(200, 198, 'thử cần dài công bằng?', 'fair long-arm test?', BLUE),
    244
  );

  var figA3 = card(
    rect(16, 26, 112, 130, SKY, SLATE, 2, 10) +
    dot(72, 90, 24, ORANGE, INK, 1.8) +
    rect(144, 26, 112, 130, '#ffffff', SLATE, 2, 10) +
    path('M162,90 H238', LINE, 4) + dot(182, 90, 5, AMBER, INK, 1.4) +
    rect(272, 26, 112, 130, '#ffffff', SLATE, 2, 10, ' stroke-dasharray="6 4"') +
    same(328, 104, '?', RED, 36) +
    lab(200, 198, 'giải thích cho em nhỏ?', 'explain to a younger kid?', BLUE),
    244
  );

  var altParts = q('Bồn nước cắt ngang: ống nước vào góc trên trái có miếng cao su và trục quay sát van, nối cần dài sang quả phao tròn màu cam.',
    'Cutaway water tank: top-left inlet with rubber plug and nearby pivot, linked by a long metal arm to a hollow orange float ball.');
  var altFloatLift = q('Bên trái là quả phao rỗng nổi trên nước nhờ lực đẩy lên; bên phải mặt nước dâng nâng phao làm cần quay bịt miệng ống.',
    'Left shows a hollow ball lifted by buoyancy; right shows rising water lifting the ball so the arm seals the nozzle.');
  var altLever = q('Cần đòn bẩy có trục quay sát miếng cao su: lực đẩy nhỏ ở quả phao xa trục tạo lực ép lớn gần trục.',
    'Lever arm with pivot near the rubber plug: a light upward push at the far ball makes a strong force near the pivot.');
  var altNozzle = q('Bên trái miệng ống nhỏ giúp lực dòng nước nhỏ; bên phải quả phao chìm khoảng nửa quả khi van đóng.',
    'Left shows a narrow nozzle keeping water force small; right shows the float ball roughly half submerged at shut-off.');
  var altOverflow = q('Bên trái cặn kẹt dưới miếng cao su làm van rỉ; bên phải phao thủng nên nước tràn ra ống tràn.',
    'Left shows grit trapped under the rubber plug causing leaks; right shows a leaky float letting water overflow.');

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
    id: 'p8-float-valve',
    version: 1,
    minutes: 30,
    summary: q('Bài mở rộng vật lí lớp 8. Nửa đêm nước chảy rào rào lên bồn trên mái rồi tự tắt hẳn, chẳng cần điện hay ai khoá vòi. Nhờ đâu vậy?',
      'Grade 8 physics extension. Late at night water rushes into the rooftop tank and shuts off on its own with no power or hand. How?'),
    terms: [
      q('lực', 'force'),
      q('đòn bẩy', 'lever'),
      q('trục quay', 'pivot'),
      q('cánh tay đòn', 'lever arm'),
      q('lực đẩy Archimedes', 'Archimedes buoyant force'),
      q('thể tích chiếm chỗ', 'displaced volume'),
      q('trọng lượng', 'weight'),
      q('áp suất', 'pressure')
    ],
    videos: [
      { kind: 'video', lang: 'vi', source: 'TBdiy', verified: '2026-12-31', title: q('Chỉnh phao cơ để bồn nước không tràn (chỉ xem, người lớn làm)', 'Adjusting a float valve to stop overflow (in Vietnamese)'), url: 'https://www.youtube.com/watch?v=HdjO6srF58M' },
      { kind: 'video', lang: 'en', source: 'plumberparts', verified: '2026-12-31', title: q('Van phao hoạt động thế nào? (tiếng Anh, chỉ xem, không tháo)', 'How float ball valves work'), url: 'https://www.youtube.com/watch?v=4qkQa-BRry4' }
    ],
    steps: {
      hook: {
        scenario: q('Nửa đêm cả nhà đang ngủ, trên mái vang tiếng nước chảy rào rào vào bồn, rồi nhỏ dần, rồi im hẳn. Chẳng ai lên khoá vòi, cũng không có dây điện nào. Người lớn mở nắp bồn ra chỉ thấy một quả bóng nhựa nằm trên mặt nước, gắn vào cái cần nhỏ.',
          'At midnight, water rushes into the rooftop tank, slows down, and stops completely. Nobody turns a tap and there are no wires. Inside sits only a plastic ball floating on the water at the end of a rod.'),
        prompt: q('Con đoán nhờ đâu quả bóng nhựa nhỏ đó lại tự khoá được dòng nước máy chảy mạnh?',
          'How do you guess that small plastic ball shuts off a strong stream of mains water by itself?'),
        figure: { svg: figHook, alt: q('Bên trái nước thấp, phao hạ xuống nên van mở và nước chảy; bên phải nước đầy, phao nổi lên nâng cần khoá van.',
          'Left shows low water with the ball down and valve open; right shows full water with the ball up and valve shut.') },
        options: [
          { text: q('Quả bóng chứa nam châm mạnh hút chặt miếng sắt đậy kín miệng ống nước', 'The ball holds a magnet that snaps a steel cap over the pipe') },
          { text: q('Nước dâng đẩy phao nổi, quay cần ép miếng cao su bịt ống', 'Rising water lifts the ball, turning an arm to press a plug') },
          { text: q('Quả bóng hút hết nước máy vào bên trong cho tới khi ống cạn hẳn', 'The ball soaks up mains water inside itself until the pipe runs dry') }
        ],
        answer: 1,
        reveal: q('Không cần điện hay nam châm. Khi nước dâng, **lực đẩy Archimedes** nâng quả phao rỗng lên; phao gắn ở đầu xa của chiếc **đòn bẩy** nên tạo lực lớn ở sát trục quay, ép miếng cao su bịt kín miệng ống.',
          'No power or magnets are needed. Rising water lifts the hollow ball with **buoyant force**; sitting at the far end of a **lever**, it multiplies force near the pivot to press a rubber plug shut.')
      },
      explore: {
        intro: q('Mọi ca ở trò 1 đều là bộ phao mẫu giả sử. Con chọn câu, đoán trước rồi mới thấy kết quả. Mỗi câu chỉ tính lần đoán đầu.',
          'All cases in Game 1 use an assumed sample float valve. Pick a case, guess first, then see the result. Only your first guess counts.'),
        widget: 'p8-float-valve/lab',
        tasks: [
          { id: 'p8rb-t1', auto: true, text: q('Mở Van khoá chặt hơn hay lỏng hơn? Đoán đúng ngay lần đầu ở 4 câu.', 'Open Does the valve shut tighter or looser? Get 4 cases right on the first guess.') },
          { id: 'p8rb-t2', auto: true, text: q('Mở Dấu này nói gì? Đoán đúng ngay lần đầu ở 4 câu.', 'Open What does this clue say? Get 4 cases right on the first guess.') },
          { id: 'p8rb-t3', auto: false, text: q('Tự trả lời rồi đánh dấu: ở trò 1, những thay đổi nào làm van khoá chặt hơn, lỏng hơn hay vẫn thế?', 'Answer for yourself, then tick: in Game 1, which changes made the valve shut tighter, looser, or stay the same?') }
        ]
      },
      why: {
        blocks: [
          {
            type: 'chain',
            title: q('Cấu tạo bộ van phao và cách tự đóng mở', 'Parts of a float valve and how it opens and shuts'),
            items: [
              { svg: figParts, alt: altParts,
                text: q('Bộ phao gồm miếng cao su bịt miệng ống, trục quay sát van, cần dài và quả phao rỗng.', 'A float valve has a rubber plug, a nearby pivot, a long arm and a hollow ball.') },
              { svg: figFloatLift, alt: altFloatLift,
                text: q('Nước dâng đẩy phao nổi lên, cần quay ép miếng cao su; nước vơi thì phao hạ mở van.', 'Rising water lifts the ball to press the plug; falling water drops it to reopen.') }
            ]
          },
          {
            type: 'check',
            question: mc('p8rb-c1', 'explain',
              q('Giả sử thợ thay quả phao rỗng bằng quả cầu nhựa ĐẶC cùng cỡ, nặng hơn nước một chút. Bồn đầy mà nước cứ chảy mãi. Vì sao?',
                'Suppose a worker replaces the hollow ball with a SOLID plastic sphere of the same size, slightly heavier than water. Water never stops. Why?'),
              [
                [q('Quả cầu đặc nặng hơn nước nên bị chìm xuống, không thể nâng cần lên', 'The solid ball outweighs buoyancy, so it sinks instead of lifting'),
                  q('Vì cầu đặc nặng hơn phần nước nó chiếm chỗ nên bị chìm, không tạo lực nâng quay cần đóng van.', 'Because the solid ball is heavier than the water it displaces, it sinks instead of lifting the lever.'), true],
                [q('Quả cầu đặc làm nước trong bồn đặc quánh lại nên không đẩy được cần', 'The solid ball thickens the tank water so it cannot push the arm'),
                  q('Thay quả cầu bằng nhựa đặc có làm đổi tính chất của nước trong bồn hay làm đổi trọng lượng quả cầu?', 'Does a solid plastic ball change the water itself, or does it change the ball’s own weight?')],
                [q('Quả cầu đặc không có không khí nên làm miệng ống tự rộng gấp đôi', 'With no air inside, the solid ball makes the nozzle twice as wide'),
                  q('Miệng ống nằm ở đầu kia của cần; quả cầu đặc nặng hơn nước sẽ nổi lên hay chìm xuống?', 'The nozzle sits at the far end; will a ball heavier than water float up or sink down?')],
                [q('Quả cầu đặc trượt nhanh quá khiến trục quay bị gãy ngay khi xả nước', 'The solid ball slides too fast and snaps the pivot right away'),
                  q('Quả cầu đặc nặng hơn nước thì xu hướng của nó là chìm xuống hay bắn vọt lên làm gãy trục?', 'If a ball is heavier than water, does it sink down or shoot upward to snap the pivot?')]
              ],
              q('Phao chỉ đẩy cần lên khi nhẹ hơn nước và được lực đẩy Archimedes nâng lên. Quả cầu đặc nặng hơn nước nên chìm xuống, không thể đẩy cần ép miếng cao su.',
                'A float lifts the arm only when buoyant force beats its weight. A solid ball heavier than water sinks instead of pushing the arm up to seal the plug.'),
              { svg: figC1, alt: q('Bồn nước chứa quả cầu nhựa đặc chìm sâu dưới nước, chỉ mũi tên sang ô dấu hỏi vì sao nước cứ chảy.', 'A tank with a solid plastic ball sunk underwater points to a question mark box asking why water keeps flowing.') })
          },
          { type: 'callout', kind: 'myth', text: q('“Bồn nước tự khoá được là nhờ có dây điện bên trong?” Không. Bộ van phao chỉ dùng lực đẩy của nước và đòn bẩy, không dùng điện.', '“Does the tank shut off using hidden wires?” No. A float valve uses only water buoyancy and a lever, with no electricity.') },
          {
            type: 'chain',
            title: q('Vì sao quả phao nhỏ thắng được dòng nước mạnh?', 'How does a small ball beat a strong stream of water?'),
            items: [
              { svg: figLever, alt: altLever,
                text: q('Cần là đòn bẩy: F₁·d₁ = F₂·d₂. Cánh tay đòn phía phao càng dài, lực ép van càng lớn.', 'The arm is a lever: F₁·d₁ = F₂·d₂. A longer float arm multiplies the force at the plug.') },
              { svg: figNozzle, alt: altNozzle,
                text: q('Miệng ống nhỏ (F = p·S) giảm lực cần chặn; lúc khoá phao mới chìm nửa quả để còn phần dư.', 'A small nozzle (F = p·S) cuts the needed force; half-submerged at shut-off leaves reserve push.') },
              { svg: figOverflow, alt: altOverflow,
                text: q('Bồn vẫn tràn khi cặn kẹt dưới miếng cao su, hoặc phao thủng nên nước lọt vào trong.', 'Tanks can still overflow if grit jams the plug or water leaks into the ball.') }
            ]
          },
          {
            type: 'check',
            question: mc('p8rb-c2', 'real-world',
              q('Giả sử nước máy khu phố vừa được bơm mạnh hơn khiến van cũ khoá không kín, nước cứ rỉ. Cách nào hợp nhất?',
                'Suppose street water pressure was raised, so the old valve drips and cannot seal tightly. Which fix works best?'),
              [
                [q('Cưa ngắn chiếc cần phao lại cho gọn và cứng cáp hơn', 'Saw the float arm shorter to make it neater and stiffer'),
                  q('Cưa ngắn cần làm cánh tay đòn phía phao giảm đi thì lực ép lên miếng cao su mạnh hơn hay yếu đi?', 'Shortening the float’s lever arm — does that make the closing force stronger or weaker?')],
                [q('Buộc thêm một hòn đá nhỏ vào quả phao để kéo cần mạnh hơn', 'Tie a small stone to the float ball to pull the arm harder'),
                  q('Buộc thêm đá kéo quả phao chìm xuống thì kéo cần đóng van hay mở van ra thêm?', 'Does weighing the ball down with a stone help lift the arm shut, or pull the valve open?')],
                [q('Thay phao to hơn hoặc lắp cần dài hơn', 'Fit a larger ball or longer arm'),
                  q('Phao to tăng lực đẩy nước, còn cần dài tăng cánh tay đòn; cả hai đều tăng lực ép miếng cao su.', 'A larger ball boosts buoyancy and a longer arm boosts leverage; both raise the force sealing the plug.'), true],
                [q('Khoan rộng miệng ống van ra để dòng nước thoát bớt lực', 'Drill the valve nozzle wider so the water loses force'),
                  q('Theo công thức F = p · S, miệng ống rộng hơn thì lực dòng nước ép vào miếng cao su nhỏ đi hay lớn lên?', 'From F = p · S, does a wider nozzle make the water’s push on the plug smaller or larger?')]
              ],
              q('Nước mạnh hơn tạo lực ép lớn hơn lên miếng cao su. Muốn khoá kín, cần tăng lực ép bằng cách dùng quả phao to hơn (tăng lực đẩy nước) hoặc cần dài hơn (tăng cánh tay đòn).',
                'Stronger water pushes harder on the rubber plug. To seal it, increase closing force with a larger float ball (more buoyancy) or a longer arm (greater leverage).'),
              { svg: figC2, alt: q('Bồn nước có mũi tên đỏ dòng nước mạnh từ trái vào làm van rỉ, chỉ sang ô dấu hỏi cách sửa hợp nhất.', 'A tank with a strong red water arrow causing a dripping valve points to a question mark box asking for the best fix.') })
          },
          {
            type: 'chain',
            title: q('Những con số kĩ thuật đã được ghi nhận', 'Reported technical measurements'),
            items: [
              { svg: figRealNum, alt: q('Số liệu kĩ thuật: miệng ống 2 mm với nước máy mạnh chịu lực khoảng 0,9 N; khi van đóng phao không nên chìm quá nửa quả.', 'Technical data: a 2 mm nozzle under strong mains water feels about 0.9 N; at shut-off the ball should stay at most half submerged.'),
                text: q('Với miệng ống 2 mm và nước máy mạnh, lực nước ép vào miếng cao su chỉ khoảng 0,9 N.', 'With a 2 mm nozzle and strong mains water, the push on the rubber plug is only about 0.9 N.') },
              { svg: figLever, alt: altLever,
                text: q('Cần dài gấp 10 thì lực ép gấp 10; lúc đóng phao nên chìm không quá nửa quả.', 'A 10× longer arm gives 10× force; at shut-off the ball should be at most half submerged.') }
            ]
          },
          { type: 'callout', kind: 'real', text: q('Số thật: miệng ống 2 mm chịu lực khoảng 0,9 N; hướng dẫn kĩ thuật khuyên phao chìm không quá nửa quả lúc van đóng.', 'Real data: a 2 mm nozzle feels ~0.9 N; technical guides keep the ball at most half submerged at shut-off.') },
          { type: 'callout', kind: 'model', text: q('Mọi tình huống, phép tính, bảng bốn bộ phao trong câu hỏi và trò 1 đều là giả sử để luyện tập.', 'All stories, calculations, four-set tables in exercises and Game 1 cases are assumed for practice.') },
          { type: 'callout', kind: 'warning', text: q('Không trèo lên mái hay mở nắp bồn nước; sửa bồn là việc của người lớn. Bể, chum có nước phải đậy nắp vì em nhỏ có thể ngã vào.', 'Never climb onto roofs or open tank lids; adults repair tanks. Keep water tubs and jars covered so young children cannot fall in.') }
        ]
      },
      summary: {
        figure: { svg: figSummary, alt: q('Sơ đồ tóm tắt: phao rỗng nổi trên nước, cần đòn bẩy nhân lực, miệng ống nhỏ giảm lực cần chặn, nắp bồn đậy kín.', 'Summary diagram: hollow float rises, lever multiplies force, small nozzle cuts water force, tank lid stays shut.') },
        keyPoints: [
          { svg: figFloatLift, alt: altFloatLift, text: q('Nước dâng đẩy phao rỗng nổi lên, tự đóng van không cần điện.', 'Rising water lifts the hollow ball, shutting the valve without power.') },
          { svg: figLever, alt: altLever, text: q('Cần là đòn bẩy: lực đẩy nhỏ ở xa thắng lực lớn gần trục.', 'The lever lets a small far push beat a large near force.') },
          { svg: figNozzle, alt: altNozzle, text: q('Miệng ống nhỏ giảm lực nước; phao chìm nhiều hơn thì đẩy mạnh hơn.', 'A small nozzle lowers water force; deeper submersion boosts buoyant push.') },
          { svg: figOverflow, alt: altOverflow, text: q('Cặn kẹt, phao thủng hay lắp quá cao đều làm bồn tràn nước.', 'Trapped grit, a leaking ball, or a high arm causes overflow.') }
        ],
        links: [
          { lesson: 'p8-lever', note: q('Bài Đòn bẩy giải thích quy tắc cánh tay đòn F₁·d₁ = F₂·d₂ giúp lực nhỏ thắng lực lớn.', 'Levers explains the lever-arm rule F₁·d₁ = F₂·d₂ behind multiplying small forces.') },
          { lesson: 'p8-buoyancy', note: q('Bài Lực đẩy Archimedes giải thích vì sao quả phao rỗng chìm một phần lại được nước đẩy lên.', 'Buoyancy explains why a partly submerged hollow ball receives an upward push from water.') }
        ]
      },
      practice: {
        questions: [
          mc('p8rb-p1', 'connect',
            q('Nối bài Đòn bẩy. Hình vẽ ba cần A, B, C cùng lực đẩy ở phao, chỉ khác chỗ đặt trục quay: sát van (A), chính giữa (B), sát phao (C). Cần nào ép miếng cao su mạnh nhất?',
              'Link to Levers. Three arms A, B, C share the same upward push at the ball but move the pivot: near plug (A), middle (B), near ball (C). Which presses the plug hardest?'),
            [
              [q('Cần B vì trục nằm chính giữa nên lực chia đều cho cả hai đầu', 'Arm B because a centred pivot shares the force evenly on both ends'),
                q('Khi trục nằm giữa thì hai cánh tay đòn bằng nhau, lực có được nhân lên lớn hơn lực đẩy phao không?', 'With equal lever arms on both sides, does the force at the plug get multiplied?')],
              [q('Cần A vì cánh tay đòn phía phao dài hơn phía miếng cao su nhiều nhất', 'Arm A because the float’s lever arm is much longer than the plug’s'),
                q('Trục đặt sát van làm cánh tay đòn phía phao dài nhất so với phía van nên lực ép miếng cao su lớn nhất.', 'Putting the pivot near the plug maximizes the float-to-plug arm ratio, giving the greatest force.'), true],
              [q('Cần C vì trục đặt sát phao giúp quả phao đỡ phải đi quãng đường dài', 'Arm C because putting the pivot near the ball shortens the ball’s travel'),
                q('Nếu cánh tay đòn phía phao ngắn hơn phía van thì lực ép lên miếng cao su mạnh hơn hay yếu đi?', 'If the float’s lever arm is shorter than the plug’s, is the force at the plug stronger or weaker?')],
              [q('Cả ba cần ép mạnh như nhau vì đều dùng cùng một quả phao rỗng', 'All three press equally hard because they use the same hollow ball'),
                q('Cùng một lực đẩy phao nhưng đổi vị trí trục quay có làm thay đổi cánh tay đòn hai bên không?', 'With the same ball push, does moving the pivot change the two lever arms?')]
            ],
            q('Theo quy tắc đòn bẩy F₁·d₁ = F₂·d₂, tỉ số cánh tay đòn phía phao trên phía van càng lớn thì lực ép van càng lớn. Cần A đặt trục sát van nên có tỉ số này lớn nhất.',
              'By F₁·d₁ = F₂·d₂, a larger ratio of float arm to plug arm gives a stronger closing force. Arm A places the pivot closest to the plug, giving the largest ratio.'),
            { svg: figP1, alt: q('Ba cần đòn bẩy A trục sát van, B trục ở giữa, C trục sát phao, cùng quả phao cam ở đầu phải, hỏi cần nào ép van mạnh nhất.', 'Three levers: A pivot near plug, B pivot in middle, C pivot near ball, asking which presses the plug hardest.') }),
          mc('p8rb-p2', 'find-error',
              q('Bạn Hải nói: “Phao nổi càng cao khỏi mặt nước thì nước đẩy nó càng mạnh, van càng khoá chặt.” Bạn Hải nhầm ở đâu?', 'Hai says: “The higher the ball floats out of the water, the harder the water pushes it and the tighter the valve shuts.” Where is Hai wrong?'),
            [
              [q('Nước không đẩy phao, chính không khí trong phao kéo nó lên', 'Water does not push the ball; the air inside pulls it up'),
                q('Đặt quả phao ấy trên sàn khô, không khí bên trong có kéo nó bay lên không?', 'On a dry floor, does the air inside make the same ball rise?')],
              [q('Nước đẩy phao mạnh như nhau, dù phao chìm nhiều hay ít', 'Water pushes equally hard, whether the ball is deep or shallow'),
                q('Thử ấn quả bóng xuống chậu nước: càng ấn sâu xuống, tay con thấy thế nào?', 'Press a ball into a tub: as more of it goes under, what does your hand feel?')],
              [q('Phao nổi cao thì bị trọng lực kéo xuống mạnh hơn trước', 'A ball riding high is pulled down harder by gravity than before'),
                q('Quả phao vẫn chừng ấy khối lượng. Trọng lượng của nó có đổi khi nổi cao hơn chút không?', 'The ball has the same mass. Does its weight change if it rides slightly higher?')],
              [q('Phao chìm càng nhiều, chiếm chỗ càng nhiều nước thì mới bị đẩy càng mạnh', 'The more of the ball is under water, the harder the water pushes it'),
                q('Lực đẩy Archimedes phụ thuộc phần thể tích nằm trong nước, không phải phần nhô lên.', 'Buoyancy depends on the volume under water, not on the part sticking out.'), true]
            ],
            q('Lực đẩy Archimedes bằng trọng lượng phần nước bị phao chiếm chỗ. Phao nhô lên nhiều thì chiếm chỗ ít nước nên lực đẩy nhỏ. Nước dâng làm phao chìm sâu hơn thì van mới được ép chặt hơn.', 'Buoyancy equals the weight of the water the ball displaces. A ball sticking out displaces little, so the push is small. When rising water covers more of it, the valve presses tighter.'),
            { svg: figP2, alt: q('Bồn nước có phao trên mặt nước, mũi tên sang ô dấu hỏi xem bạn Hải nhầm ở đâu.', 'A tank with a ball on the water and an arrow to a question mark box asking where Hai is wrong.') }),
          mc('p8rb-p3', 'what-if',
            q('Giả sử quả phao có một lỗ thủng rất nhỏ nên mỗi ngày nước rỉ vào ruột một ít. Trong vài tuần, mực nước lúc van khoá thay đổi thế nào?',
              'Suppose the float ball has a tiny pinhole letting a little water seep inside each day. Over several weeks, how does the shut-off water level change?'),
            [
              [q('Mực nước lúc khoá thấp dần vì quả phao nặng hơn nên đóng van sớm hơn', 'The shut-off level drops lower because a heavier ball shuts sooner'),
                q('Phao nặng thêm thì nó dễ nổi lên sớm hơn hay phải chìm sâu hơn mới đủ lực nâng cần?', 'When a ball gets heavier, does it lift sooner or must it sink deeper to push hard enough?')],
              [q('Mực nước lúc khoá giữ nguyên mãi vì kích thước bên ngoài quả phao không đổi', 'The shut-off level stays fixed because the ball’s outer size never changes'),
                q('Lực nâng cần bằng lực đẩy nước trừ trọng lượng phao; khi phao nặng dần lên thì cần chìm thêm bao nhiêu?', 'Net lift equals buoyancy minus ball weight; as the ball gets heavier, does it need more submersion?')],
              [q('Mực nước cao dần vì phao chìm sâu hơn tới khi tràn', 'Water level rises as the ball sinks deeper to overflow'),
                q('Phao nặng dần nên phải chìm sâu hơn mới đủ lực nâng cần; mực nước cao dần rồi tràn khi phao không khoá nổi.', 'As the ball gets heavier it must sink deeper to lift the arm, raising the water level until it fails to shut.'), true],
              [q('Nước ngừng chảy hoàn toàn ngay hôm đầu vì lỗ thủng hút không khí vào ống', 'Water stops on day one because the pinhole pulls air into the pipe'),
                q('Lỗ thủng nằm trên vỏ quả phao rỗng nằm trên mặt nước; nước rỉ vào ruột phao làm phao nặng hay nhẹ đi?', 'The pinhole is in the float ball itself; does water seeping inside make the ball heavier or lighter?')]
            ],
            q('Nước rỉ vào làm quả phao nặng dần, nên phao phải chìm sâu hơn mới có đủ lực đẩy dư để nâng cần khoá van. Mực nước lúc khoá vì vậy cao dần, đến lúc phao chìm hẳn thì nước chảy mãi.',
              'Water seeping in makes the ball heavier each day, so it must sit deeper to generate enough net upward force. The shut-off level rises week by week until the ball sinks and water never stops.'),
            { svg: figP3, alt: q('Quả phao cam có ít nước xanh đọng bên trong, chỉ mũi tên sang ô dấu hỏi mực nước lúc khoá đổi ra sao.', 'An orange ball with a little blue water inside points to a question mark box asking how the shut-off level changes.') }),
          {
            id: 'p8rb-p4', type: 'numeric', kind: 'compute',
            prompt: q('Giả sử nước đẩy phao lên lực 5 N (đã trừ trọng lượng phao và cần), phao cách trục 24 cm, miếng cao su cách trục 3 cm. Lực ép lên miếng cao su là bao nhiêu N?',
              'Suppose water pushes the ball up with 5 N (net of ball and arm weight), 24 cm from the pivot, while the rubber plug is 3 cm from the pivot. What force in N presses the plug?'),
            figure: { svg: figP4, alt: q('Bốn ô số giả sử: đẩy phao 5 N, phao cách trục 24 cm, van cách trục 3 cm, hỏi lực ép van bao nhiêu N.', 'Four assumed tiles: ball push 5 N, ball arm 24 cm, plug arm 3 cm, asking plug force in N.') },
            answer: 40, tolerance: 0, unit: q('N', 'N'),
            commonErrors: [
              { value: 120, feedback: q('120 mới là tích 5 × 24. Để ra lực ép lên miếng cao su, con còn phải chia cho cánh tay đòn 3 cm nữa nhé?', '120 is just 5 × 24. Have you divided by the 3 cm plug arm to get the force on the plug?') },
              { value: 5, feedback: q('5 N là lực đẩy ở đầu phao xa trục. Nhờ cần đòn bẩy, lực ở gần trục có giữ nguyên bằng 5 N không?', '5 N is the push at the far ball. With a lever arm, does the force near the pivot stay at 5 N?') },
              { value: 8, feedback: q('8 mới là tỉ số cánh tay đòn 24 : 3. Con cần nhân tỉ số này với lực đẩy phao 5 N để ra kết quả nhé?', '8 is just the arm ratio 24 ÷ 3. What do you get when you multiply that ratio by the 5 N push?') }
            ],
            wrongFeedback: q('Con áp dụng quy tắc đòn bẩy F₁·d₁ = F₂·d₂ với lực 5 N ở 24 cm và lực cần tìm ở 3 cm nhé?', 'Apply the lever rule F₁·d₁ = F₂·d₂ with 5 N at 24 cm and the unknown force at 3 cm?'),
            hint: q('Lấy lực đẩy phao nhân khoảng cách từ phao tới trục, rồi chia cho khoảng cách từ miếng cao su tới trục.', 'Multiply the ball push by the ball’s distance from the pivot, then divide by the plug’s distance.'),
            explain: q('Áp dụng F₁·d₁ = F₂·d₂: 5 × 24 = F × 3, suy ra F = 120 : 3 = 40 N. Cần dài gấp 8 lần nên lực ép van mạnh gấp 8 lần.',
              'Using F₁·d₁ = F₂·d₂: 5 × 24 = F × 3, so F = 120 ÷ 3 = 40 N. The arm is 8 times longer, multiplying the force by 8.')
          },
          {
            id: 'p8rb-p5', type: 'order', kind: 'explain',
            prompt: q('Con xếp năm chặng nối tiếp nhau từ lúc có người trong nhà mở vòi sen.',
              'Put these five events in order starting from when someone turns on the shower.'),
            figure: { svg: figP5, alt: q('Năm ô số trống đánh số 1, 2, 3, 4, 5 nối với nhau bằng mũi tên.', 'Five empty boxes numbered 1, 2, 3, 4, 5 joined by arrows.') },
            items: [
              { text: q('Nước trong bồn vơi xuống', 'Water in the tank drops') },
              { text: q('Quả phao hạ theo mặt nước', 'The float ball lowers with the surface') },
              { text: q('Miếng cao su rời miệng ống', 'The rubber plug pulls away from the nozzle') },
              { text: q('Nước máy chảy vào bồn', 'Mains water pours into the tank') },
              { text: q('Mặt nước dâng, cần nâng lên và dòng nước tắt', 'Water rises, the arm lifts, and flow stops') }
            ],
            wrongFeedback: q('Con dò từng cặp liền nhau: mở vòi sen làm mực nước trong bồn đổi thế nào trước khi phao nhúc nhích?', 'Check each pair: when the shower opens, what happens to the tank water before the ball moves?'),
            hint: q('Bắt đầu từ lúc nước trong bồn tụt xuống và kết thúc khi mặt nước dâng trở lại làm tắt dòng nước.', 'Start with tank water dropping and end when rising water lifts the arm to stop the flow.'),
            explain: q('Khi mở vòi sen, nước bồn vơi xuống kéo quả phao hạ theo, miếng cao su mở ra cho nước máy chảy vào; khi bồn đầy lại, mặt nước nâng cần làm dòng nước tắt.',
              'Opening the shower lowers tank water, dropping the ball and opening the plug so mains water flows in; as the tank refills, rising water lifts the arm and shuts it off.')
          },
          mc('p8rb-p6', 'real-world',
            q('Bảng giả sử ghi bốn bộ phao theo lực ép lúc chìm nửa quả (N) và chiều dài (cm). Cần ép ít nhất 35 N và dài không quá 30 cm thì chọn bộ nào?',
              'This assumed table lists four float sets by half-submerged plug force (N) and total length (cm). Needing at least 35 N and at most 30 cm, which fits?'),
            [
              [q('Bộ A vì tạo lực ép mạnh nhất tới 45 N, giữ van rất chắc', 'Set A because it gives the strongest 45 N force on the plug'),
                q('Bộ A đạt lực 45 N, nhưng dài 48 cm có lọt được giới hạn không quá 30 cm không?', 'Set A reaches 45 N, yet does 48 cm fit inside the 30 cm length limit?')],
              [q('Bộ B vì dài chỉ 26 cm, lắp rất gọn vào trong lòng bồn', 'Set B because 26 cm fits neatly inside the water tank'),
                q('Bộ B dài 26 cm rất gọn, nhưng lực ép 18 N có đạt mốc ít nhất 35 N không?', 'Set B fits at 26 cm, yet does 18 N meet the 35 N minimum?')],
              [q('Bộ C vì cần dài tới 50 cm nên cánh tay đòn nhìn rất thoải mái', 'Set C because a 50 cm length gives plenty of arm room'),
                q('Con đối chiếu cả hai số của bộ C (15 N và 50 cm) với mốc ít nhất 35 N và không quá 30 cm nhé?', 'Check both numbers for Set C (15 N and 50 cm) against at least 35 N and at most 30 cm?')],
              [q('Bộ D vì ép được 42 N và dài 28 cm, đạt cả hai điều kiện', 'Set D with 42 N force and 28 cm length, meeting both rules'),
                q('Bộ D ép 42 N (đạt ít nhất 35 N) và dài 28 cm (không quá 30 cm), đạt cả hai yêu cầu.', 'Set D gives 42 N (at least 35) at 28 cm (at most 30), meeting both rules.'), true]
            ],
            q('Bộ D đạt cả hai điều kiện: lực ép 42 N (≥ 35 N) và dài 28 cm (≤ 30 cm). Bộ A quá dài (48 cm), bộ B quá yếu (18 N), còn bộ C trượt cả hai.',
              'Set D meets both rules: 42 N (≥ 35 N) and 28 cm (≤ 30 cm). Set A is too long (48 cm), Set B is too weak (18 N), and Set C misses both.'),
            { svg: figP6, alt: q('Bảng giả sử bốn bộ phao: A 45 N và 48 cm; B 18 và 26; C 15 và 50; D 42 và 28; hỏi bộ nào đạt cả hai.', 'Assumed table of four float sets: A 45 N and 48 cm; B 18 and 26; C 15 and 50; D 42 and 28; asks which fits both.') })
        ]
      },
      apply: {
        intro: q('Ba tình huống thực tế về bồn nước bị tràn, cách bày phép thử công bằng kiểm chứng cần dài và giải thích cho em nhỏ. Mọi tình huống đều là giả sử.',
          'Three real-world cases on an overflowing tank, designing a fair test for a longer arm, and explaining to a younger child. All scenarios are assumed.'),
        questions: [
          mc('p8rb-a1', 'real-world',
            q('Giả sử bồn nhà bác Tám cứ tràn qua ống tràn dù phao còn nguyên; người lớn nhấc nhẹ phao lên thì nước tắt ngay. Chỗ nào cần chỉnh và vì sao?',
              'Suppose Uncle Tam’s tank overflows even though the ball is intact; lifting the ball slightly shuts water off at once. What needs adjusting and why?'),
            [
              [q('Hạ vị trí cần phao thấp xuống dưới ống tràn để van đóng sớm hơn', 'Lower the float arm below the overflow pipe so the valve shuts sooner'),
                q('Nhấc nhẹ đã tắt ngay chứng tỏ van và phao còn tốt; chỉ cần hạ phao thấp hơn ống tràn để bồn khoá trước khi tràn.', 'Lifting it shut proves the ball and valve work; lowering the arm lets it close before water reaches the overflow.'), true],
              [q('Thay ngay quả phao mới vì quả phao hiện tại chắc chắn đã bị thủng', 'Replace the float ball right away because it must be leaking'),
                q('Đề cho phao còn nguyên và nhấc nhẹ là tắt ngay; vậy lỗi nằm ở vỏ phao hay ở độ cao lắp đặt?', 'The prompt says the ball is intact and lifting stops flow; is the shell broken or is the height too high?')],
              [q('Bịt kín miệng ống tràn lại để nước trong bồn không còn chỗ chảy ra', 'Plug the overflow pipe shut so tank water has nowhere to escape'),
                q('Ống tràn là đường thoát an toàn phòng khi van hỏng; bịt nó lại có giải quyết được chuyện van đóng muộn không?', 'The overflow pipe is a safety drain; does plugging it fix a valve that shuts too late?')],
              [q('Tháo bỏ miếng cao su trong van để dòng nước máy chạy êm hơn', 'Remove the rubber plug inside the valve so mains water runs quieter'),
                q('Tháo miếng cao su đi thì bộ phận nào còn bịt được miệng ống nước khi bồn đầy?', 'Without the rubber plug, what could seal the water nozzle when the tank fills?')]
            ],
            q('Phao còn nguyên và nhấc nhẹ đã tắt chứng tỏ van vẫn kín, chỉ bị đặt cao hơn miệng ống tràn. Người lớn cần hạ cần phao thấp xuống dưới ống tràn để van đóng trước khi nước kịp tràn.',
              'Because the intact ball shuts flow when lifted slightly, the valve seals fine — it is just set above the overflow rim. An adult should lower the arm so it closes before reaching the overflow.'),
            { svg: figA1, alt: q('Bồn nước tràn ra ống tràn bên phải dù phao nguyên, chỉ mũi tên sang ô dấu hỏi chỗ cần chỉnh.', 'A tank overflowing on the right with an intact ball points to a question mark box asking what to adjust.') }),
          mc('p8rb-a2', 'real-world',
            q('Giả sử con muốn kiểm xem cần dài có thật khoẻ hơn không bằng cây thước có trục, lực kế móc gần trục và quả bóng ấn trong chậu nước. Bày thử sao cho công bằng?',
              'Suppose you test whether a longer arm is stronger using a pivoted ruler, a spring scale near the pivot, and a ball pushed into a basin of water. How do you keep it fair?'),
            [
              [q('Đổi vừa chỗ gắn bóng vừa thay quả bóng to hơn ở lần đo sau', 'Move the ball farther and also swap to a bigger ball on the second try'),
                q('Nếu đổi cả vị trí gắn lẫn cỡ bóng cùng lúc thì có biết lực tăng là nhờ cần dài hay nhờ bóng to không?', 'If you change both arm length and ball size together, can you tell which one increased the force?')],
              [q('Giữ cùng quả bóng, chìm đúng nửa quả, lực kế cùng chỗ; chỉ đổi chỗ gắn bóng', 'Keep the same ball, half submerged, and fixed scale spot; move only the ball'),
                q('Giữ nguyên quả bóng, độ chìm và vị trí lực kế, chỉ đổi khoảng cách gắn bóng mới kiểm đúng vai trò chiều dài cần.', 'Holding ball, submersion and scale position constant while moving only the ball isolates arm length fairly.'), true],
              [q('Ấn quả bóng chìm hết ở lần cần ngắn rồi để nổi hẳn ở lần cần dài', 'Submerge the ball fully for the short arm and barely dip it for the long arm'),
                q('Đổi độ chìm làm lực đẩy nước khác hẳn nhau giữa hai lần đo; vậy độ chìm nên giữ thế nào?', 'Changing submersion changes buoyant force between trials — how should submersion be kept?')],
              [q('Mỗi lần thử lại dời cả lực kế ra xa trục hơn cho dễ nhìn vạch số', 'Move the spring scale farther from the pivot on the second trial to read easier'),
                q('Dời luôn chỗ móc lực kế là đổi thêm một cánh tay đòn nữa; chỉ nên đổi mấy yếu tố trong phép thử?', 'Moving the scale changes the other lever arm too; how many variables should change in a fair test?')]
            ],
            q('Phép thử công bằng giữ nguyên quả bóng, độ chìm (cùng nửa quả) và vị trí móc lực kế; chỉ thay đổi khoảng cách gắn bóng tới trục quay rồi đọc số chỉ lực kế.',
              'A fair test keeps the same ball, the same half submersion, and the same spring-scale spot; change only the ball’s distance from the pivot and compare readings.'),
            { svg: figA2, alt: q('Cây thước đặt trên trục với quả bóng nhựa trong chậu nước, chỉ mũi tên sang ô dấu hỏi cách bày phép thử công bằng.', 'A pivoted ruler with a plastic ball in a water basin points to a question mark box asking how to design a fair test.') }),
          {
            id: 'p8rb-a3', type: 'open', kind: 'explain',
            prompt: q('Em nhỏ hỏi: “Anh chị ơi, ai lên khoá nước cho bồn lúc cả nhà ngủ hết rồi?” Con giải thích cho em thế nào cho dễ hiểu?',
              'A younger sibling asks: “Who goes up to turn off the tank water while everyone is asleep?” How do you explain simply?'),
            figure: { svg: figA3, alt: q('Ba khung trung tính: quả bóng cam, chiếc cần có trục và ô dấu hỏi cách giải thích cho em nhỏ.', 'Three neutral panels: orange ball, pivoted rod, and a question mark box asking how to explain to a younger child.') },
            points: [
              q('Nói không có ai trèo lên hay dùng điện; tự bộ phao trong bồn làm.', 'Say nobody climbs up and no power is used; the float inside does it.'),
              q('Nước dâng đẩy quả bóng rỗng nổi lên như đồ chơi nổi trong chậu.', 'Rising water lifts the hollow ball like a floating toy in a tub.'),
              q('Bóng nâng đầu cần dài như bập bênh, ép miếng cao su bịt kín miệng ống.', 'The ball lifts a seesaw-like arm, pressing a rubber plug shut.')
            ],
            model: q('Chẳng có ai lên mái đâu em, cũng không cần điện. Trong bồn có quả bóng rỗng gắn ở đầu một cái cần giống bập bênh. Khi nước đầy, nước đẩy quả bóng nổi lên, nâng cần ép miếng cao su bịt kín miệng ống nên nước tự tắt.',
              'Nobody climbs up, and there is no electricity either. Inside sits a hollow ball on a seesaw-like rod. When water rises, it lifts the ball, tipping the rod to press a rubber plug shut so the water stops on its own.'),
            explain: q('Lời giải thích gần gũi cho em nhỏ: không có ai khoá hay dùng điện, nước dâng nâng quả bóng rỗng lên, cần giống bập bênh ép miếng cao su bịt kín miệng ống.',
              'A kid-friendly explanation: no person or electricity is needed; rising water lifts a hollow ball on a seesaw-like arm, pressing a rubber plug shut.')
          }
        ],
        mission: q('Thử ở nhà cùng người lớn: gắn quả bóng nhựa nhỏ vào một đầu cây thước, kê giữa thước lên cạnh chậu rồi rót nước từ từ; xem đầu kia của thước ấn xuống miếng xốp; thử lại với chỗ kê gần miếng xốp hơn; vẽ hai lần và viết 2 câu nhận xét.',
          'Try at home with an adult: tape a small plastic ball to one end of a ruler, rest the ruler across a basin rim and pour water slowly; watch the far end press onto a foam pad; retry with the support closer to the foam; draw both and write 2 sentences.')
      },
      review: {
        cards: [
          { id: 'p8rb-r1', front: q('Bộ van phao gồm những bộ phận chính nào?', 'What are the main parts of a float valve?'),
            back: q('Miếng cao su bịt miệng ống, trục quay ở sát van, cần kim loại dài và quả phao rỗng nằm trên mặt nước.', 'A rubber plug over the nozzle, a pivot near the valve, a long metal arm, and a hollow float ball on the water.') },
          { id: 'p8rb-r2', front: q('Vì sao quả phao nhỏ thắng được dòng nước máy chảy mạnh?', 'How can a small float ball stop a strong stream of mains water?'),
            back: q('Nước đẩy phao rỗng lên ở đầu xa trục (đòn bẩy F₁·d₁ = F₂·d₂) làm lực ép gần trục lớn lên nhiều lần, lại chỉ cần bịt miệng ống rất nhỏ.', 'Water lifts the ball at the far end of a lever (F₁·d₁ = F₂·d₂), multiplying force near the pivot against a very small nozzle.') },
          { id: 'p8rb-r3', front: q('Vì sao người ta chọn phao sao cho lúc khoá xong phao mới chìm chừng nửa quả?', 'Why is a float chosen so it is only about half submerged when closed?'),
            back: q('Vì phao chìm thêm sẽ đẩy mạnh hơn; chừa nửa trên giúp còn lực đẩy dự phòng nếu nước máy mạnh lên.', 'Because deeper submersion boosts buoyant force; leaving the top half above water keeps reserve force if mains pressure rises.') },
          { id: 'p8rb-r4', front: q('Ba nguyên nhân thường gặp nào khiến bồn có van phao vẫn bị tràn?', 'What three common issues make a float-valve tank still overflow?'),
            back: q('Phao bị thủng ngấm nước nên nặng và chìm; cặn kẹt dưới miếng cao su làm van rỉ; cần lắp cao quá miệng ống tràn.', 'A pinhole lets water sink the ball; grit jams under the rubber plug; or the arm sits higher than the overflow pipe.') },
          { id: 'p8rb-r5', front: q('Cần giữ quy tắc an toàn nào với bồn nước trên mái và bể, chum chứa nước?', 'What safety rules apply to rooftop tanks and household water tubs?'),
            back: q('Không trèo lên mái hay mở nắp bồn nước; sửa bồn là việc của người lớn; bể và chum có nước phải đậy kín nắp để tránh em nhỏ ngã vào.', 'Never climb onto roofs or open tank lids; adults do repairs; keep tubs and jars covered so young children cannot fall in.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
