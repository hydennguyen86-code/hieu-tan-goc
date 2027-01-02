/* p8-brake-lever v1 — Tay thắng xe đạp: sao bóp đầu ngoài nhẹ, bóp sát trong nặng?
 * Nguồn tham khảo (đọc ngày 2026-12-31):
 * - Sheldon Brown, sheldonbrown.com/cantilever-geometry.html [trích]: tay thắng kiểu V làm lực lớn lên chừng 2 lần, kiểu khác 3,5 tới 4,5 lần; lực lớn bao nhiêu thì đoạn đi ngắn lại bấy nhiêu; bộ thắng gấp 8 lần: tay thắng vô 16 mm thì má nhích 2 mm.
 * - Sheldon Brown, sheldonbrown.com/rim-brakes.html [trích]: nhẹ quá thì tay thắng chạm ghi đông trước khi má ôm hết vành, bóp mạnh thêm cũng vô ích (giải câu p3); vành ướt làm thắng kém ăn (giải câu a2).
 * - AN TOÀN: NHS, nhs.uk/conditions/head-injury-and-concussion/ [trích]: đập đầu mà ngất, lơ mơ thì gọi cấp cứu. Gọi 115 hoặc 113 (QĐ 1166/QĐ-TTg, đang chuyển tiếp).
 * - Xe Đạp 88, youtube.com/watch?v=tQR0_havbkA [đọc trọn lời thoại, tiếng Việt]: thợ chỉnh cụm thắng trước xe đạp phổ thông.
 * - EngineerReeltor, youtube.com/watch?v=XasogOUD-F8 [đọc trọn lời thoại, tiếng Anh]: đường truyền lực từ tay thắng tới má thắng và ma sát lên vành.
 * Quy ước: mọi số trong câu hỏi, bảng so sánh và trò chơi đều là giả sử (trừ hai số thật có nguồn trên). Khi tính lực, bỏ qua cọ xát trong dây.
 */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card;
  var INK = '#0f172a', SLATE = '#334155', MUTED = '#64748b', GREY = '#475569';
  var RED = '#dc2626', BLUE = '#1e3a8a', GREEN = '#16a34a', RIM = '#cbd5e1', SKIN = '#fde68a';

  function nbVi(s) {
    return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')
      .replace(/(\d) (mm|N|lần|câu|giây|phút)(?![a-zà-ỹ²³])/g, '$1\u00a0$2');
  }
  function nbEn(s) {
    return s.replace(/(\d) (mm|N|times|sentences|runs|trials)(?![a-z²³])/g, '$1\u00a0$2');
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
      + (stroke ? ' stroke="' + stroke + '" stroke-width="1.6"' : '')
      + (extra ? ' ' + extra : '') + '/>';
  }
  function L(x1, y1, x2, y2, stroke, w, dash) {
    return '<line x1="' + x1 + '" y1="' + y1 + '" x2="' + x2 + '" y2="' + y2 + '" stroke="' + stroke
      + '" stroke-width="' + (w || 2) + '"' + (dash ? ' stroke-dasharray="' + dash + '"' : '') + '/>';
  }
  function arr(x1, y1, x2, y2, col, w) {
    return S.arrow(x1, y1, x2, y2, col || GREEN, w || 3.2);
  }
  function leverUnit(ox, oy, opts) {
    opts = opts || {};
    var len = opts.len || 130;
    var px = ox + 30, py = oy + 44;
    var s = '';
    s += R(ox + 8, oy + 18, len + 26, 14, BLUE, INK, 6);
    var ex = px + len, ey = py + 22;
    s += '<path d="M ' + (px - 6) + ' ' + py + ' Q ' + (px + len * 0.45) + ' ' + (py + 18) + ' ' + ex + ' ' + ey
      + ' L ' + (ex - 2) + ' ' + (ey + 10) + ' Q ' + (px + len * 0.42) + ' ' + (py + 28) + ' ' + (px - 8) + ' ' + (py + 10)
      + ' Z" fill="' + GREY + '" stroke="#1e293b" stroke-width="1.2"/>';
    var cx = px + (opts.cableDx || 22);
    s += L(cx, py + 8, cx - 16, oy + 18, RED, 2.5);
    s += '<circle cx="' + cx + '" cy="' + (py + 10) + '" r="3.5" fill="' + RED + '"/>';
    s += '<circle cx="' + px + '" cy="' + py + '" r="5" fill="' + INK + '" stroke="#ffffff" stroke-width="2"/>';
    if (opts.fingerDx != null) {
      var fx = px + opts.fingerDx;
      s += '<ellipse cx="' + fx + '" cy="' + (py + 40) + '" rx="13" ry="7" fill="' + SKIN + '" stroke="#92400e" stroke-width="1.3"/>';
      if (opts.arrowCol) {
        s += arr(fx, py + 40 + (opts.arrowLen || 22), fx, py + 48, opts.arrowCol, 3);
      }
    }
    return s;
  }

  /* ===== Figures (all SVG text size >= 22 for Rule 91) ===== */
  var figHook = card(
    lab(102, 28, 'Sát chốt', 'Near', SLATE, 22)
    + leverUnit(18, 48, { len: 118, fingerDx: 32, arrowCol: GREEN, arrowLen: 22 })
    + L(200, 14, 200, 184, '#cbd5e1', 1.6)
    + lab(298, 28, 'Đầu ngoài', 'Tip', SLATE, 22)
    + leverUnit(214, 48, { len: 118, fingerDx: 102, arrowCol: GREEN, arrowLen: 12 })
    + lab(200, 214, 'Sao đầu ngoài nhẹ hơn?', 'Why is the tip lighter?', INK, 22),
    256
  );

  var figPivot = card(
    lab(200, 24, 'Ghi đông', 'Handlebar', BLUE, 22)
    + leverUnit(62, 48, { len: 210, cableDx: 34, fingerDx: 184, arrowCol: GREEN, arrowLen: 20 })
    + lab(64, 110, 'Chốt', 'Pivot', INK, 22, 'end')
    + lab(142, 164, 'Dây gần chốt', 'Cable near', RED, 22)
    + L(92, 194, 276, 194, GREY, 2, '4,3')
    + lab(200, 218, 'Ngón tay xa chốt', 'Fingers far out', '#166534', 22),
    256
  );

  var figCableNear = card(
    leverUnit(62, 22, { len: 210, cableDx: 28, fingerDx: 184 })
    + L(92, 122, 120, 122, RED, 2.5)
    + lab(106, 150, 'Gần chốt', 'Near', RED, 22)
    + L(92, 186, 276, 186, '#166534', 2.5, '4,3')
    + lab(200, 214, 'Ngón xa chốt hơn nhiều', 'Fingers much farther', '#166534', 22),
    256
  );

  var figTurn = card(
    lab(102, 28, 'Xa chốt', 'Far', '#166534', 22)
    + leverUnit(18, 48, { len: 118, fingerDx: 102, arrowCol: GREEN, arrowLen: 12 })
    + lab(102, 214, 'Lực nhỏ', 'Small F', SLATE, 22)
    + L(200, 14, 200, 240, '#cbd5e1', 1.6)
    + lab(298, 28, 'Gần chốt', 'Near', '#991b1b', 22)
    + leverUnit(214, 48, { len: 118, fingerDx: 32, arrowCol: GREEN, arrowLen: 22 })
    + lab(298, 214, 'Lực lớn', 'Large F', SLATE, 22),
    256
  );

  var figShift = card(
    leverUnit(54, 16, { len: 220, cableDx: 32 })
    + '<ellipse cx="146" cy="100" rx="11" ry="6" fill="' + SKIN + '" stroke="#92400e"/>'
    + arr(146, 138, 146, 110, GREEN, 3)
    + '<ellipse cx="264" cy="104" rx="11" ry="6" fill="' + SKIN + '" stroke="#92400e"/>'
    + arr(264, 126, 264, 112, GREEN, 2.8)
    + lab(116, 166, 'Gần: nặng', 'Near: stiff', '#991b1b', 22)
    + lab(286, 166, 'Xa: nhẹ', 'Far: light', '#166534', 22)
    + lab(200, 214, 'Dời chỗ là đổi lực', 'Spot changes force', SLATE, 22),
    256
  );

  var figTravel = card(
    leverUnit(52, 20, { len: 216, cableDx: 34, fingerDx: 190 })
    + L(116, 74, 116, 94, RED, 3)
    + lab(176, 126, 'Dây ngắn', 'Short pull', RED, 22)
    + L(272, 98, 272, 164, GREEN, 3, '4,3')
    + lab(200, 214, 'Ngón đi đoạn dài', 'Long finger path', '#166534', 22),
    256
  );

  /* figRealNum: exact prompt geometry (y=62 h=58 text y=86; y=132 h=58 text y=154; total h=208) */
  var figRealNum = card(
    lab(200, 26, 'Số thật từ thắng xe đạp', 'Real bike brake numbers', INK, 22)
    + R(14, 62, 372, 58, '#f0f9ff', '#0284c7', 8)
    + lab(200, 86, 'Dây kéo gấp 2 tới 4,5 lần', 'Cable: 2 to 4.5× finger', '#075985', 22)
    + R(14, 132, 372, 58, '#f0fdf4', GREEN, 8)
    + lab(200, 154, 'Tay vô 16 mm → má 2 mm', '16 mm lever → 2 mm pad', '#166534', 22),
    208
  );

  var figEight = card(
    lab(101, 40, 'Tay vô', 'Lever', SLATE, 22)
    + R(41, 86, 120, 22, '#dcfce7', GREEN, 4)
    + lab(101, 146, '16 mm vô', '16 mm in', '#166534', 22)
    + L(200, 18, 200, 182, '#cbd5e1', 1.6)
    + lab(299, 40, 'Má nhích', 'Pads', SLATE, 22)
    + R(291, 86, 16, 22, '#fee2e2', RED, 3)
    + lab(299, 146, '2 mm vô', '2 mm in', RED, 22)
    + lab(200, 214, 'Gấp 8 lần → ngắn 8 lần', '8× force → 1/8 travel', INK, 22),
    256
  );

  var figRim = card(
    '<path d="M 110 132 A 92 92 0 0 1 290 132" fill="none" stroke="' + RIM + '" stroke-width="12"/>'
    + '<path d="M 110 132 A 92 92 0 0 1 290 132" fill="none" stroke="' + MUTED + '" stroke-width="1.5"/>'
    + R(142, 66, 22, 32, INK, SLATE, 3)
    + R(236, 66, 22, 32, INK, SLATE, 3)
    + L(153, 66, 196, 30, GREY, 4)
    + L(247, 66, 204, 30, GREY, 4)
    + L(200, 12, 200, 30, RED, 3)
    + arr(110, 82, 136, 82, GREEN, 3.2)
    + arr(290, 82, 264, 82, GREEN, 3.2)
    + lab(268, 30, 'Dây kéo', 'Cable', RED, 22, 'start')
    + lab(200, 162, 'Hai má ép vành', 'Pads press rim', INK, 22)
    + lab(200, 214, 'Ma sát làm bánh chậm', 'Friction slows wheel', SLATE, 22),
    256
  );

  /* Question figures — strictly neutral, single ? */
  var figC1 = card(
    lab(102, 28, 'Tay dài', 'Long', SLATE, 22)
    + leverUnit(18, 48, { len: 118, fingerDx: 106, arrowCol: MUTED, arrowLen: 16 })
    + L(200, 14, 200, 184, '#cbd5e1', 1.6)
    + lab(298, 28, 'Tay 1/2', 'Half', SLATE, 22)
    + leverUnit(214, 48, { len: 59, fingerDx: 50, arrowCol: MUTED, arrowLen: 16 })
    + lab(200, 214, 'Sao tay ngắn nặng hơn?', 'Why is short stiffer?', INK, 22),
    256
  );

  var figC2 = card(
    leverUnit(52, 22, { len: 216, cableDx: 32 })
    + '<circle cx="122" cy="94" r="5" fill="#94a3b8" stroke="' + SLATE + '"/>'
    + '<circle cx="168" cy="96" r="5" fill="#94a3b8" stroke="' + SLATE + '"/>'
    + '<circle cx="214" cy="97" r="5" fill="#94a3b8" stroke="' + SLATE + '"/>'
    + '<circle cx="260" cy="98" r="5" fill="#94a3b8" stroke="' + SLATE + '"/>'
    + same(122, 150, 'A', SLATE, 22) + same(168, 150, 'B', SLATE, 22)
    + same(214, 150, 'C', SLATE, 22) + same(260, 150, 'D', SLATE, 22)
    + lab(200, 214, 'Cách thử nào chắc nhất?', 'Which test is best?', INK, 22),
    256
  );

  var figP1 = card(
    R(33, 30, 48, 72, '#e2e8f0', GREY, 3)
    + '<circle cx="71" cy="66" r="4" fill="' + SLATE + '"/>'
    + lab(57, 140, 'Cửa', 'Door', SLATE, 22)
    + L(105, 18, 105, 174, '#cbd5e1', 1.4)
    + R(134, 38, 36, 50, RIM, GREY, 4)
    + '<circle cx="142" cy="94" r="5" fill="' + GREY + '"/>'
    + '<circle cx="162" cy="94" r="5" fill="' + GREY + '"/>'
    + lab(152, 140, 'Va li', 'Bag', SLATE, 22)
    + L(200, 18, 200, 174, '#cbd5e1', 1.4)
    + '<path d="M 234 42 L 260 52 L 234 62 L 260 72 L 234 82 L 260 92" fill="none" stroke="' + GREY + '" stroke-width="2.2"/>'
    + lab(247, 140, 'Nệm', 'Bed', SLATE, 22)
    + L(295, 18, 295, 174, '#cbd5e1', 1.4)
    + L(314, 42, 314, 96, GREY, 3) + L(372, 42, 372, 96, GREY, 3) + L(314, 56, 372, 56, MUTED, 2)
    + lab(342, 140, 'Dây', 'Line', SLATE, 22)
    + lab(200, 214, 'Vật nào giống vậy?', 'Which one is alike?', INK, 22),
    256
  );

  var figP2 = card(
    leverUnit(52, 14, { len: 210, cableDx: 32, fingerDx: 192 })
    + L(36, 134, 364, 134, '#cbd5e1', 1.4)
    + lab(200, 160, 'Nam: Nhẹ và đi ngắn', 'Nam: Light & short', SLATE, 22)
    + lab(200, 214, 'Nam nhầm ở đâu?', 'Where is Nam wrong?', INK, 22),
    256
  );

  var figP3 = card(
    R(18, 30, 176, 16, BLUE, INK, 6)
    + '<circle cx="42" cy="52" r="5" fill="' + INK + '" stroke="#ffffff" stroke-width="2"/>'
    + '<path d="M 36 50 L 182 46 L 182 56 L 36 60 Z" fill="' + GREY + '" stroke="#1e293b" stroke-width="1.2"/>'
    + L(62, 52, 46, 30, RED, 2.4)
    + lab(106, 122, 'Kịch ghi đông', 'Hits bar', SLATE, 22)
    + '<path d="M 244 130 A 64 64 0 0 1 364 130" fill="none" stroke="' + RIM + '" stroke-width="12"/>'
    + R(260, 64, 16, 26, INK, SLATE, 2)
    + R(332, 64, 16, 26, INK, SLATE, 2)
    + lab(304, 154, 'Má hở', 'Pads off', SLATE, 22)
    + lab(200, 214, 'Bóp gấp đôi thì sao?', 'Twice as hard?', INK, 22),
    256
  );

  var figP4 = card(
    lab(254, 24, 'Dây 180 N', 'Cable 180 N', RED, 22)
    + leverUnit(48, 48, { len: 222, cableDx: 44 })
    + L(78, 134, 122, 134, RED, 2)
    + '<ellipse cx="150" cy="134" rx="11" ry="6" fill="' + SKIN + '" stroke="#92400e"/>'
    + '<ellipse cx="270" cy="138" rx="11" ry="6" fill="' + SKIN + '" stroke="#92400e"/>'
    + lab(68, 166, 'Dây 24', '24 mm', RED, 22)
    + lab(196, 166, 'Trong 30', '30 mm', SLATE, 22)
    + lab(326, 166, 'Ngoài 72', '72 mm', SLATE, 22)
    + lab(200, 214, 'Chênh lực hai chỗ? (N)', 'Force diff? (N)', INK, 22),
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
    ['A', '22', '71'],
    ['B', '96', '18'],
    ['C', '38', '33'],
    ['D', '67', '52']
  ];
  var figP6 = card(
    lab(200, 26, 'Chọn tay thắng nào?', 'Which lever fits?', INK, 22)
    + R(14, 60, 372, 56, '#f1f5f9', '#94a3b8', 6)
    + lab(60, 84, 'Loại', 'Type', SLATE, 22)
    + lab(186, 84, 'Lực (N)', 'Force', SLATE, 22)
    + lab(312, 84, 'Đi (mm)', 'Path', SLATE, 22)
    + P6_ROWS.map(function (r, i) {
      var y0 = 124 + i * 58;
      return R(14, y0, 372, 50, '#ffffff', '#94a3b8', 6, 'class="trow" data-lever="' + r[0] + '" data-force="' + r[1] + '" data-travel="' + r[2] + '"')
        + same(60, y0 + 33, r[0], INK, 22)
        + same(186, y0 + 33, r[1], SLATE, 22)
        + same(312, y0 + 33, r[2], SLATE, 22);
    }).join(''),
    364
  );

  var figA1 = card(
    leverUnit(18, 38, { len: 128, cableDx: 24, fingerDx: 108 })
    + L(276, 30, 264, 58, '#94a3b8', 2.4) + L(304, 26, 292, 54, '#94a3b8', 2.4) + L(332, 32, 320, 60, '#94a3b8', 2.4)
    + lab(300, 96, 'Dầm mưa', 'In the rain', SLATE, 22)
    + lab(200, 214, 'Nghi gì và kiểm ra sao?', 'Suspect and test?', INK, 22),
    256
  );

  var figA2 = card(
    '<circle cx="101" cy="78" r="36" fill="none" stroke="' + RIM + '" stroke-width="8"/>'
    + '<circle cx="101" cy="78" r="5" fill="' + GREY + '"/>'
    + lab(101, 150, 'Vành khô', 'Dry rim', SLATE, 22)
    + L(200, 18, 200, 182, '#cbd5e1', 1.6)
    + '<circle cx="299" cy="78" r="36" fill="none" stroke="' + RIM + '" stroke-width="8"/>'
    + '<circle cx="299" cy="78" r="5" fill="' + GREY + '"/>'
    + '<circle cx="274" cy="54" r="3" fill="' + MUTED + '"/>'
    + '<circle cx="324" cy="60" r="3" fill="' + MUTED + '"/>'
    + '<circle cx="284" cy="106" r="3" fill="' + MUTED + '"/>'
    + lab(299, 150, 'Vành ướt', 'Wet rim', SLATE, 22)
    + lab(200, 214, 'So hai bên sao cho chắc?', 'How to compare both?', INK, 22),
    256
  );

  /* figA3: strictly neutral greyscale */
  var figA3 = card(
    R(22, 30, 152, 14, GREY, SLATE, 6)
    + '<path d="M 42 48 L 162 44 L 162 52 L 42 56 Z" fill="' + MUTED + '" stroke="' + SLATE + '" stroke-width="1.2"/>'
    + '<circle cx="46" cy="50" r="4.5" fill="' + INK + '" stroke="#ffffff" stroke-width="1.8"/>'
    + lab(98, 118, 'Sát ghi đông', 'Hits bar', SLATE, 22)
    + '<circle cx="294" cy="76" r="34" fill="none" stroke="' + RIM + '" stroke-width="8"/>'
    + '<circle cx="294" cy="76" r="5" fill="' + GREY + '"/>'
    + L(294, 42, 294, 110, '#94a3b8', 1.5) + L(260, 76, 328, 76, '#94a3b8', 1.5)
    + lab(294, 150, 'Bánh quay', 'Spins', SLATE, 22)
    + lab(200, 214, 'Em rủ dốc: làm gì?', 'Downhill: what now?', INK, 22),
    256
  );

  var figSummary = card(
    lab(200, 26, 'Tay thắng là đòn bẩy', 'Brake lever = lever', INK, 22)
    + lab(72, 92, 'Xa chốt', 'Far', '#166534', 22)
    + lab(72, 148, 'Nhẹ tay', 'Light', SLATE, 22)
    + lab(72, 204, 'Đi xa', 'Long', SLATE, 22)
    + L(136, 66, 136, 232, '#cbd5e1', 1.5)
    + lab(200, 92, 'Gần chốt', 'Near', '#991b1b', 22)
    + lab(200, 148, 'Nặng tay', 'Stiff', SLATE, 22)
    + lab(200, 204, 'Đi ngắn', 'Short', SLATE, 22)
    + L(264, 66, 264, 232, '#cbd5e1', 1.5)
    + lab(332, 92, 'Má vành', 'Pads', INK, 22)
    + lab(332, 148, 'Ma sát', 'Friction', SLATE, 22)
    + lab(332, 204, 'Thử xe', 'Test', SLATE, 22),
    256
  );

  var altPivot = q('Sơ đồ tay thắng xe đạp: chốt quay đen gần ghi đông xanh, dây đỏ móc gần chốt, ngón tay đặt ở đầu ngoài xa chốt.',
    'Diagram of a bike brake lever: black pivot near the blue handlebar, red cable hooked close to the pivot, fingers at the far tip.');
  var altTravel = q('Khi tay thắng quay quanh chốt, ngón tay ở đầu ngoài đi đoạn dài còn chỗ móc dây đỏ chỉ nhích đoạn ngắn.',
    'As the lever turns on its pivot, fingers at the outer tip sweep a long path while the red cable hook moves a short step.');
  var altRim = q('Vành xe cung bạc với hai má thắng đen hai bên: dây đỏ kéo hai càng khép lại, má ép vô vành tạo ma sát làm bánh chậm lại.',
    'Silver wheel rim with two black pads: the red cable closes the arms so pads press the rim and friction slows the wheel.');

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
    id: 'p8-brake-lever',
    version: 1,
    minutes: 30,
    summary: q(
      'Bài mở rộng đòn bẩy: sao dời ngón vài xăng-ti-mét mà tay thắng xe đạp lại nhẹ hẳn?',
      'An extension on levers: why does shifting your fingers a few centimetres make bike braking feel light?'
    ),
    terms: [
      q('đòn bẩy', 'lever'),
      q('trục quay', 'axis of rotation'),
      q('điểm tựa', 'pivot'),
      q('tác dụng làm quay', 'turning effect'),
      q('khoảng cách từ trục quay tới lực', 'distance from axis to force'),
      q('ma sát', 'friction')
    ],
    videos: [
      { kind: 'video', lang: 'vi', source: 'Xe Đạp 88', verified: '2027-01-02', title: q('Thợ chỉnh thắng trước của xe đạp phổ thông', 'A mechanic adjusts the front brake of an everyday bike (in Vietnamese)'), url: 'https://www.youtube.com/watch?v=tQR0_havbkA' },
      { kind: 'video', lang: 'en', source: 'EngineerReeltor', verified: '2027-01-02', title: q('Thắng xe đạp hoạt động ra sao? (tiếng Anh)', 'How bicycle brakes work'), url: 'https://www.youtube.com/watch?v=XasogOUD-F8' }
    ],
    steps: {
      hook: {
        scenario: q(
          'Ba mới cho con chiếc xe đạp của anh Hai. Dựng xe trong sân bóp thử thắng, con đặt hai ngón sát gốc tay thắng gần chốt: cứng ngắc, muốn đỏ tay. Ba cười, biểu dời ngón ra đầu ngoài. Vẫn tay thắng đó, vẫn sợi dây đó, mà bóp cái rột, hai má ôm chặt vành. Có ai đổi gì đâu mà nhẹ vậy?',
          'Dad just passed down your older brother’s bike. Standing in the yard, you squeeze the brake lever near the pivot: rock stiff, fingers turning red. Dad smiles and tells you to slide your fingers to the outer tip. Same lever, same cable—yet it pulls smoothly and grips the rim. Nothing changed, so why is it suddenly easy?'
        ),
        prompt: q('Theo con, vì sao bóp ở đầu ngoài lại nhẹ hơn hẳn so với sát chốt?', 'Why do you think squeezing at the outer tip feels much lighter than near the pivot?'),
        figure: {
          svg: figHook,
          alt: q('Hai khung vẽ cùng một tay thắng xám đậm gắn ghi đông xanh dương: bên trái ngón đặt sát chốt, bên phải ngón đặt ở đầu ngoài, kèm câu hỏi vì sao đầu ngoài nhẹ hơn.',
            'Two panels of the same dark grey lever on a dark blue bar: fingers near the pivot on the left, at the outer tip on the right, asking why the tip feels lighter.')
        },
        options: [
          { text: q('Vì đầu ngoài tay thắng làm bằng kim loại mỏng hơn nên dễ uốn cong hơn hẳn', 'Because the outer tip is thinner metal that bends much more easily') },
          { text: q('Vì chỗ đặt ngón cách chốt quay xa hơn nên lực nhỏ vẫn đủ quay tay thắng', 'Because fingers sit farther from the pivot, so less force turns it') },
          { text: q('Vì hai ngón đặt ở đầu ngoài nằm thẳng hàng nên tự nhiên khoẻ gấp mấy lần', 'Because two fingers at the tip line up straight and grow much stronger') }
        ],
        answer: 1,
        reveal: q(
          'Tay thắng là một thanh cứng quay quanh cái chốt gần ghi đông. Đặt ngón xa chốt hơn thì lực nhỏ vẫn tạo đủ tác dụng làm quay để kéo sợi dây thắng.',
          'The brake lever is a rigid bar turning on a pivot near the handlebar. Pressing farther from the pivot lets a smaller force create enough turning effect to pull the cable.'
        )
      },
      explore: {
        intro: q(
          'Con thử hai trò đoán trước. Mọi con số trong trò 1 đều là giả sử để so nhanh. Đoán xong hình mới hiện kết quả; mỗi câu chỉ tính lần đoán đầu.',
          'Try two guess-first games. All numbers in Game 1 are assumed for quick comparison. The picture updates only after you guess; only your first try counts.'
        ),
        widget: 'p8-brake-lever/lab',
        tasks: [
          { id: 'p8bt-t1', auto: true, text: q('Mở Ngón tay phải bóp nhẹ hơn hay mạnh hơn? Đoán đúng ngay lần đầu ở 4 câu.', 'Open Must your fingers squeeze lighter or harder? Get 4 cases right on the first try.') },
          { id: 'p8bt-t2', auto: true, text: q('Mở Lực này có làm vật quay không? Đoán đúng ngay lần đầu ở 4 câu.', 'Open Does this force make the object turn? Get 4 cases right on the first try.') },
          { id: 'p8bt-t3', auto: false, text: q('Tự trả lời rồi đánh dấu: vì sao dời ngón ra xa chốt quay lại giúp bóp tay thắng nhẹ hơn?', 'Answer for yourself, then tick: why does moving your fingers farther from the pivot make squeezing lighter?') }
        ]
      },
      why: {
        blocks: [
          {
            type: 'chain',
            title: q('Tay thắng làm việc như một đòn bẩy', 'How a brake lever works as a lever'),
            items: [
              {
                svg: figPivot, alt: altPivot,
                text: q('Tay thắng là một đòn bẩy quay quanh cái chốt nhỏ gắn gần ghi đông.',
                  'A bike brake lever is a lever that turns around a small pivot near the handlebar.')
              },
              {
                svg: figCableNear,
                alt: q('Tay thắng với đoạn dây thắng đỏ móc rất gần chốt và ngón tay đặt xa chốt hơn nhiều.',
                  'Brake lever showing the red cable hooked close to the pivot and fingers placed much farther out.'),
                text: q('Dây thắng móc rất gần chốt, còn ngón tay bóp ở đoạn xa chốt hơn.',
                  'The brake cable hooks very close to the pivot, while your fingers squeeze farther out.')
              },
              {
                svg: figTurn,
                alt: q('So sánh hai chỗ bóp trên cùng tay thắng: ngón xa chốt chỉ cần mũi tên lực nhỏ, ngón gần chốt cần mũi tên lực dài.',
                  'Comparison of two spots on one lever: far from pivot needs a small force arrow; near pivot needs a long force arrow.'),
                text: q('Tác dụng làm quay tuỳ lực mạnh hay yếu và khoảng cách từ trục quay tới lực.',
                  'The turning effect depends on force strength and the distance from the axis to the force.')
              },
              {
                svg: figShift,
                alt: q('Cùng một tay thắng: đặt ngón gần chốt thì cần lực nặng, dời ra xa chốt thì nhẹ tay hơn.',
                  'Same brake lever: pressing near the pivot feels stiff, while shifting out far from the pivot feels light.'),
                text: q('Ngón xa chốt thì lực nhỏ đã đủ kéo dây; dời vô sát chốt thì lực phải lớn lên.',
                  'Fingers far from the pivot need a small force; sliding close to the pivot requires a larger force.')
              }
            ]
          },
          {
            type: 'check',
            question: mc('p8bt-c1', 'explain',
              q('Giả sử xe con và xe em có bộ thắng và chỗ móc dây y hệt, nhưng tay thắng xe em ngắn bằng một nửa. Đều bóp đầu ngoài, sao xe em nặng hơn hẳn?',
                'Suppose your bike and your sibling’s bike have identical brakes and cable hooks, but your sibling’s lever is half as long. Both squeeze at the tip—why is theirs stiffer?'),
              [
                [q('Dây thắng của xe nhỏ ngắn hơn nên bị căng cứng sẵn từ lúc lắp', 'A smaller bike has a shorter cable stretched tighter from the start'),
                  q('Dây dài hay ngắn có được nói tới trong đề không? Hai tay thắng khác nhau chỗ nào?', 'Does the question mention cable length? What differs between the two levers?')],
                [q('Đầu ngoài của tay thắng ngắn vẫn gần chốt hơn nên phải bóp mạnh hơn', 'The short lever’s tip is still closer to the pivot, needing more force'),
                  q('Thanh ngắn một nửa thì ngón tay cũng chỉ cách chốt còn một nửa.', 'On a lever half as long, the fingers sit only half as far from the pivot.'), true],
                [q('Bánh xe nhỏ quay mau hơn nên bộ thắng phải ghì mạnh hơn mới dừng', 'A smaller wheel spins faster so the brake needs much more pull to stop'),
                  q('Lúc bóp thử, hai bánh xe có đang quay không?', 'Are the wheels turning while the two levers are being squeezed?')],
                [q('Tay thắng ngắn nhẹ hơn nên không đủ khối lượng để kéo sợi dây thắng', 'A shorter lever weighs less so it lacks enough mass to pull the cable'),
                  q('Sợi dây bị kéo nhờ ngón tay, hay nhờ sức nặng của tay thắng?', 'Is the cable pulled by your fingers or by the weight of the lever?')]
              ],
              q('Dù đều đặt ngón ở đầu ngoài, tay thắng ngắn bằng một nửa khiến khoảng cách từ chốt tới ngón tay chỉ còn một nửa. Để tạo cùng tác dụng làm quay kéo dây, ngón tay phải bóp mạnh gấp đôi.',
                'Even at the tip, a lever half as long cuts the finger-to-pivot distance in half. To produce the same turning effect on the cable, your fingers must squeeze twice as hard.'),
              {
                svg: figC1,
                alt: q('Hai khung trung tính vẽ tay thắng dài bên trái và tay thắng ngắn bằng một nửa bên phải, cùng chốt và cùng chỗ móc dây, kèm dấu hỏi.',
                  'Two neutral panels comparing a full-length lever on the left and a half-length lever on the right with identical pivots and cable hooks, with a question mark.')
              })
          },
          {
            type: 'callout', kind: 'myth',
            text: q('“Bóp đầu ngoài nhẹ vì chỗ đó kim loại mềm hay mỏng hơn.” Không: thanh cứng như nhau, chỉ vì đầu ngoài xa chốt quay hơn.',
              '“The tip feels lighter because the metal is softer or thinner.” No: the bar is rigid throughout; the tip is simply farther from the pivot.')
          },
          {
            type: 'callout', kind: 'myth',
            text: q('“Ngón nào khoẻ thì đặt đâu cũng như nhau.” Không: cùng một ngón tay mà dời vô sát chốt thì lực cần đã tăng lên.',
              '“Strong fingers feel the same anywhere.” No: moving the exact same fingers closer to the pivot raises the force needed.')
          },
          {
            type: 'chain',
            title: q('Đánh đổi đường đi và số thật', 'The travel trade-off and real numbers'),
            items: [
              {
                svg: figTravel, alt: altTravel,
                text: q('Đổi lại, ngón ở đầu ngoài phải đi một đoạn dài, còn dây thắng chỉ nhích đoạn ngắn.',
                  'In return, fingers at the outer tip travel a long way while the cable moves only a short step.')
              },
              {
                svg: figRealNum,
                alt: q('Hai khung số thật: dây kéo gấp 2 tới 4,5 lần lực tay tuỳ kiểu tay thắng; bộ thắng gấp 8 lần thì tay vô 16 mm, má nhích 2 mm.',
                  'Two real-number cards: cable pull is 2 to 4.5 times finger force depending on lever type; with an 8-fold system, 16 mm of lever travel shifts pads 2 mm.'),
                text: q('Số thật: tuỳ kiểu tay thắng, dây bị kéo mạnh gấp 2 tới 4,5 lần lực ngón tay.',
                  'Real numbers: depending on lever type, the cable is pulled 2 to 4.5 times finger force.')
              },
              {
                svg: figEight,
                alt: q('So sánh đoạn đi ở bộ thắng gấp 8 lần: tay thắng đi vô 16 mm, còn má thắng chỉ nhích 2 mm.',
                  'Travel comparison for an 8-fold brake system: lever moves 16 mm inward while the brake pads move 2 mm.'),
                text: q('Với bộ thắng gấp 8 lần, tay thắng vô 16 mm thì má thắng chỉ nhích 2 mm.',
                  'With an 8-fold brake system, 16 mm of lever travel moves the brake pads just 2 mm.')
              },
              {
                svg: figRim, alt: altRim,
                text: q('Tính lực thì bỏ qua cọ xát trong dây. Dây kéo hai càng ép má vô vành tạo ma sát.',
                  'Force math ignores cable friction. The cable closes two arms so pads press the rim with friction.')
              }
            ]
          },
          {
            type: 'check',
            question: mc('p8bt-c2', 'real-world',
              q('Giả sử muốn kiểm tra riêng chỗ đặt ngón tay có làm lực bóp nhỏ đi không. Cách làm nào chắc nhất?',
                'Suppose you want to test whether finger position alone lowers the squeeze force. Which method is most reliable?'),
              [
                [q('4 chỗ cùng tay thắng, móc lực kế kéo vuông góc cho dây nhích 5 mm, mỗi chỗ 5 lần', '4 spots on one lever, pull perpendicularly with a scale until cable moves 5 mm, 5 trials each'),
                  q('Chỉ đổi chỗ đặt lực, giữ nguyên xe, góc kéo và đoạn dây nhích 5 mm, lại đo 5 lần mỗi chỗ.', 'Only the spot changes while the bike, angle, and 5 mm shift stay fixed across 5 trials each.'), true],
                [q('Thử 4 chỗ cách chốt khác nhau nhưng mỗi chỗ lại bấm thử trên một chiếc xe khác hẳn', 'Test 4 distances from the pivot, using a different bike for each spot and recording the feel'),
                  q('Bốn chiếc xe khác nhau thì lực đổi là do chỗ đặt hay do chiếc xe?', 'With four bikes, does the force change because of the spot or the bike?')],
                [q('Giữ nguyên một chỗ trên tay thắng rồi nhờ 4 bạn khác nhau bóp thử và kể lại cảm giác', 'Keep one spot on the lever and ask 4 different friends to squeeze it and compare how it feels'),
                  q('Trong cách này, chỗ đặt ngón có thay đổi không?', 'Does the finger spot change at all in this test?')],
                [q('Chọn 4 chỗ trên cùng tay thắng, mỗi chỗ bóp một lần bằng tay rồi tự đoán nặng hay nhẹ', 'Pick 4 spots on one lever, squeeze each once by hand, and guess whether it feels heavy or light'),
                  q('Hôm nay thấy nặng, mai thấy nhẹ thì con tin lần nào?', 'If it feels heavy today and light tomorrow, which one do you trust?')]
              ],
              q('Thử 4 chỗ trên cùng một tay thắng, kéo vuông góc bằng lực kế tới cùng mức dây nhích 5 mm và lặp 5 lần giúp giữ cố định mọi yếu tố khác. Nhờ vậy kết quả phản ánh đúng ảnh hưởng của vị trí đặt lực.',
                'Testing 4 spots on the same lever with a perpendicular spring-scale pull to a fixed 5 mm cable shift, repeated 5 times, holds every other variable constant so the data reflect only finger position.'),
              {
                svg: figC2,
                alt: q('Một tay thắng đánh dấu bốn điểm A, B, C, D dọc thân thanh, kèm câu hỏi cách thử nào chắc nhất.',
                  'A brake lever marked with four spots A, B, C, D along its length, asking which test is most reliable.')
              })
          },
          {
            type: 'callout', kind: 'warning',
            text: q('Trước khi chạy xe: bóp thử hai thắng, đội nón. Thắng lỏng thì đừng chạy. Té đập đầu mà ngất hay lơ mơ: gọi 115 hoặc 113 ngay.',
              'Before riding: squeeze both brakes and wear a helmet. Do not ride with a loose brake. If a head hit causes fainting or drowsiness, call 115 or 113 right away.')
          }
        ]
      },
      summary: {
        figure: {
          svg: figSummary,
          alt: q('Sơ đồ tóm tắt ba cột: xa chốt lực nhẹ nhưng ngón đi xa; gần chốt lực nặng hơn; dây kéo má thắng ép vành tạo ma sát.',
            'Three-column summary diagram: far from pivot means lighter force and longer travel; near pivot means harder force; cable pulls pads onto the rim for friction.')
        },
        keyPoints: [
          { svg: figPivot, alt: altPivot, text: q('Tay thắng là đòn bẩy: ngón càng xa chốt, lực bóp càng nhỏ.', 'A brake lever is a lever: farther fingers need smaller squeeze force.') },
          { svg: figTravel, alt: altTravel, text: q('Bóp nhẹ hơn thì ngón phải đi xa hơn so với sợi dây.', 'Lighter squeezing means fingers travel farther than the brake cable.') },
          { svg: figRim, alt: altRim, text: q('Dây kéo hai má ép vô vành, ma sát làm bánh quay chậm.', 'The cable pulls pads onto the rim so friction slows the wheel.') }
        ],
        links: [
          { lesson: 'p8-lever', note: q('Ôn lại cách tính tác dụng làm quay và cân bằng lực trên đòn bẩy.', 'Review turning effects and how forces balance on a lever.') }
        ]
      },
      practice: {
        questions: [
          mc('p8bt-p1', 'connect',
            q('Vật nào dưới đây cũng giúp nhẹ tay hơn nhờ đặt lực xa trục quay giống đầu ngoài tay thắng?',
              'Which everyday object also feels easier to operate by applying force far from its axis, like a brake lever tip?'),
            [
              [q('Bốn bánh xe nhỏ gắn dưới đáy va li kéo', 'Four small wheels mounted under a rolling suitcase'),
                q('Bánh va li giúp lăn cho dễ, hay giúp tay đặt lực ở chỗ khác?', 'Do suitcase wheels help rolling, or change where your hand pushes?')],
              [q('Những vòng lò xo xếp đều bên trong tấm nệm', 'Metal coils lined up inside a mattress'),
                q('Nằm lên nệm thì lò xo quay, hay bị ép xuống?', 'When you lie down, do the springs turn or get squashed?')],
              [q('Tay nắm cửa gắn sát mép xa phía bản lề', 'A door handle mounted near the edge far from the hinges'),
                q('Bản lề là trục quay của cánh cửa, đặt tay nắm sát mép ngoài giúp đẩy nhẹ hơn hẳn.', 'The hinges form the door’s axis, so placing the handle at the far edge makes pushing easy.'), true],
              [q('Sợi dây phơi kéo căng thẳng giữa hai cây cột', 'A clothesline stretched tight between two posts'),
                q('Sợi dây phơi có quay quanh chỗ nào không?', 'Does the clothesline turn around any point?')]
            ],
            q('Cánh cửa quay quanh hàng bản lề như tay thắng quay quanh chốt. Gắn tay nắm sát mép xa bản lề làm tăng khoảng cách từ trục quay tới lực đẩy nên mở cửa nhẹ tay.',
              'A door turns around its hinges just as a brake lever turns around its pivot. Mounting the handle far from the hinges increases the distance to the axis so the door opens lightly.'),
            {
              svg: figP1,
              alt: q('Bốn ô trung tính vẽ cánh cửa có tay nắm xa bản lề, va li có bánh xe, lò xo trong nệm và dây phơi giữa hai cột, kèm câu hỏi.',
                'Four neutral tiles showing a door handle far from hinges, suitcase wheels, a mattress spring, and a clothesline between two posts, with a question.')
            }),
          mc('p8bt-p2', 'find-error',
            q('Giả sử bạn Nam nói: "Bóp đầu ngoài tay thắng vừa nhẹ tay hơn vừa đỡ phải đi xa, lợi cả hai đường." Bạn Nam nhầm ở đâu?',
              'Suppose Nam says: "Squeezing the brake lever tip is both lighter and takes less travel—you win both ways." Where is Nam wrong?'),
            [
              [q('Bóp đầu ngoài thật ra nặng hơn vì ngón tay cách dây thắng xa hơn nhiều', 'Squeezing the tip is actually heavier since fingers sit farther from cable'),
                q('Lúc thử, bóp đầu ngoài con thấy nhẹ hay nặng hơn?', 'When you try it, does the tip feel lighter or heavier?')],
              [q('Đầu ngoài và chỗ sát chốt đi đoạn đường dài bằng hệt nhau', 'The tip and the root travel the exact same distance when squeezed'),
                q('Mở cánh cửa, mép ngoài với chỗ sát bản lề, bên nào đi xa hơn?', 'When a door opens, which travels farther, the outer edge or the part by the hinge?')],
              [q('Bóp đầu ngoài làm dây thắng đứng yên nên má không chạm vành', 'Squeezing the tip leaves the cable still so pads never touch the rim'),
                q('Nếu dây đứng yên thì nhờ đâu bánh xe chậm lại?', 'If the cable stayed still, what would slow the wheel?')],
              [q('Lực nhẹ hơn nhưng ngón phải đi đoạn dài hơn sợi dây, không lợi cả hai', 'Force is lighter, yet fingers travel farther than cable, not both'),
                q('Đòn bẩy giúp nhẹ lực thì đổi lại đầu ngoài phải đi đoạn đường dài hơn đoạn dây nhích.', 'Saving force with a lever always trades for a longer path at your fingers than at the cable.'), true]
            ],
            q('Bóp ở đầu ngoài giúp lực nhỏ hơn, nhưng đổi lại ngón tay phải đi một đoạn dài hơn nhiều so với đoạn sợi dây được kéo. Đòn bẩy không bao giờ cho lợi cả lực lẫn đường đi cùng lúc.',
              'Squeezing at the tip lowers the force, but in return your fingers travel much farther than the cable moves. A lever never saves both force and distance at once.'),
            {
              svg: figP2,
              alt: q('Hình tay thắng với ngón tay ở đầu ngoài và khung lời nói của Nam cho rằng bóp đầu ngoài vừa nhẹ hơn vừa đi ngắn hơn, kèm câu hỏi sai ở đâu.',
                'Diagram of a brake lever with fingers at the tip and Nam claiming it is both lighter and shorter travel, asking where the error is.')
            }),
          mc('p8bt-p3', 'what-if',
            q('Giả sử dây thắng lâu ngày bị giãn nhão. Con bóp đầu ngoài tới khi tay thắng đụng hẳn ghi đông mà má thắng chưa chạm vành. Bóp mạnh gấp đôi nữa thì sao?',
              'Suppose an old brake cable has stretched slack. You squeeze the tip until the lever hits the handlebar, yet the pads have not touched the rim. What if you squeeze twice as hard?'),
            [
              [q('Lực gấp đôi kéo dây thắng tự co ngắn lại ngay để hai má thắng ôm chặt vành xe', 'Double the force pulls the stretched cable shorter so both pads grip the rim tight'),
                q('Kéo mạnh một sợi dây thì nó ngắn lại hay căng dài ra?', 'If you pull hard on a string, does it get shorter or stretch?')],
              [q('Tay thắng hết đường đi nên dây không kéo thêm; bánh vẫn lăn, phải nhờ thợ căng dây', 'Lever hits bar so cable pulls no further; wheel rolls free until mechanic tightens it'),
                q('Ghi đông chặn tay thắng lại khiến dây không nhích thêm được, bóp mạnh thêm cũng vô ích.', 'Once the handlebar stops the lever, extra force cannot pull the cable any farther.'), true],
              [q('Sợi dây thắng tự nhảy sang nấc gần chốt hơn để tăng thêm đoạn kéo cho má thắng', 'The brake cable jumps to a closer notch by itself to pull the pads onto the rim'),
                q('Đầu dây được móc cứng hay chạy tới lui tự do?', 'Is the cable end fixed, or free to slide around?')],
              [q('Chốt quay tự trượt ra ngoài ghi đông cho tay thắng tiếp tục quay thêm được nữa', 'The pivot pin slides outward off the handlebar so the lever turns even farther'),
                q('Nếu cái chốt trượt ra ngoài thì tay thắng còn dính vô xe không?', 'If the pivot slid out, would the lever still be attached to the bike?')]
            ],
            q('Khi tay thắng đã đụng ghi đông, nó hết đường quay nên không kéo sợi dây thêm được nữa. Bóp mạnh gấp đôi chỉ ép vô ghi đông chứ má vẫn không ôm vành; cần nhờ thợ hoặc người lớn chỉnh căng dây lại.',
              'Once the lever hits the handlebar, it has no travel left to pull the cable further. Squeezing twice as hard only presses into the bar while the pads stay off the rim; a mechanic or adult must tighten the cable.'),
            {
              svg: figP3,
              alt: q('Tay thắng đã bóp sát đụng ghi đông xanh dương nhưng bên phải hai má thắng đen vẫn còn hở khỏi vành bạc, kèm câu hỏi nếu bóp mạnh gấp đôi thì sao.',
                'A brake lever already touching the dark blue handlebar while the two black brake pads still sit away from the silver rim, asking what happens if squeezed twice as hard.')
            }),
          {
            id: 'p8bt-p4', type: 'numeric', kind: 'compute',
            prompt: q('Giả sử dây cần lực 180 N, móc cách chốt 24 mm. Bóp đầu ngoài cách chốt 72 mm; bóp sát trong cách chốt 30 mm. Bóp sát trong phải mạnh hơn đầu ngoài bao nhiêu niutơn?',
              'Suppose the cable needs 180 N and hooks 24 mm from the pivot. Tip grip is 72 mm from the pivot; inner grip is 30 mm. How many newtons harder is the inner grip than the tip?'),
            figure: {
              svg: figP4,
              alt: q('Tay thắng với dây cần lực 180 N móc cách chốt 24 mm, hai chỗ đặt ngón cách chốt 30 mm và 72 mm, kèm câu hỏi chênh lực bằng bao nhiêu N.',
                'A brake lever with a 180 N cable hooked 24 mm from the pivot and two finger spots at 30 mm and 72 mm, asking for the force difference in N.')
            },
            answer: 84, tolerance: 0, unit: q('N', 'N'),
            commonErrors: [
              { value: 144, feedback: q('Đây là lực ở một chỗ. Đề hỏi một lực, hay hỏi hai lực chênh nhau bao nhiêu?', 'This is the force at one spot. Does the question ask for one force or the gap between two?') },
              { value: 60, feedback: q('Số này là lực của chỗ nào? Còn chỗ kia thì sao?', 'Which spot does this force belong to? What about the other spot?') },
              { value: 204, feedback: q('Hỏi “mạnh hơn bao nhiêu” thì con cộng hay trừ?', 'For “how much harder”, do you add or subtract?') }
            ],
            hint: q('Dây cần lực 180 N ở chỗ cách chốt 24 mm; ngón đặt xa chốt hơn thì lực cần lớn hơn hay nhỏ đi, theo tỉ lệ nào?', 'The cable needs 180 N at 24 mm from the pivot. Farther out, does the needed force grow or shrink, and in what ratio?'),
            wrongFeedback: q('Con đã tính lực riêng cho từng chỗ bóp chưa, và đề hỏi lực hay hỏi phần chênh lệch?', 'Did you work out the force at each spot, and does the question ask for a force or a difference?'),
            explain: q('Bỏ qua cọ xát trong dây: bóp đầu ngoài cần 180 × 24 : 72 = 60 N; bóp sát trong cần 180 × 24 : 30 = 144 N. Chỗ sát trong phải mạnh hơn 144 − 60 = 84 N.',
              'Ignoring cable friction: the tip needs 180 × 24 / 72 = 60 N; the inner spot needs 180 × 24 / 30 = 144 N. The inner grip is 144 − 60 = 84 N harder.')
          },
          {
            id: 'p8bt-p5', type: 'order', kind: 'explain',
            prompt: q('Sắp đúng thứ tự năm chặng từ lúc bóp thắng tới khi bánh xe quay chậm lại.', 'Put these five stages in order from squeezing the brake to the wheel slowing down.'),
            figure: {
              svg: figP5,
              alt: q('Năm ô số trống 1, 2, 3, 4, 5 để sắp thứ tự các chặng khi bóp thắng.', 'Five blank numbered boxes 1, 2, 3, 4, 5 for ordering the braking stages.')
            },
            items: [
              { text: q('Ngón tay bóp tay thắng kéo về phía ghi đông', 'Fingers squeeze the brake lever toward the handlebar') },
              { text: q('Tay thắng quay quanh chốt và kéo sợi dây thắng', 'The lever turns on its pivot and pulls the brake cable') },
              { text: q('Hai càng thắng khép lại gần hai bên bánh', 'The two brake arms close in toward the wheel') },
              { text: q('Hai má cao su ép sát vô mặt vành xe', 'The two rubber pads press firmly against the rim') },
              { text: q('Lực ma sát giữa má và vành làm bánh quay chậm lại', 'Friction between pads and rim slows the spinning wheel') }
            ],
            hint: q('Đi lần lượt từ bàn tay trên ghi đông, theo sợi dây xuống cụm thắng rồi tới mặt vành xe.', 'Trace the motion step by step from your hand on the bar, down the cable, to the wheel rim.'),
            wrongFeedback: q('Chưa đúng trình tự. Con tìm xem chặng nào phải xảy ra rồi thì chặng kia mới bắt đầu được?', 'Not the right order yet. Which stage must happen before another can begin?'),
            explain: q('Lực đi theo chuỗi khép kín từ tay xuống bánh: ngón tay bóp tay thắng, tay thắng quay kéo dây, dây kéo hai càng khép lại, má cao su ép vô vành và ma sát làm bánh chậm lại.',
              'The action travels in one chain from hand to wheel: fingers squeeze the lever, the lever turns and pulls the cable, the arms close, rubber pads press the rim, and friction slows the wheel.')
          },
          mc('p8bt-p6', 'real-world',
            q('Giả sử bảng so bốn tay thắng (lực 22 tới 96 N; đoạn đi 18 tới 71 mm). Xe bạn nhỏ cần lực tối đa 45 N và đoạn đi tối đa 40 mm. Chọn loại nào?',
              'Suppose the table compares four levers (force 22 to 96 N; travel 18 to 71 mm). A small rider needs at most 45 N and at most 40 mm travel. Which lever fits?'),
            [
              [q('Tay thắng A, vì chỉ cần lực 22 N, nhẹ tay nhất trong cả bảng', 'Lever A, because 22 N is the lightest squeeze in the whole table'), q('Cột lực thì đạt, còn cột đoạn đi thì sao?', 'The force passes, but what about the travel?')],
              [q('Tay thắng B, vì ngón chỉ đi 18 mm, ngắn nhất bảng', 'Lever B, because 18 mm is the shortest travel'), q('Cột đoạn đi thì đạt, còn cột lực thì sao?', 'The travel passes, but what about the force?')],
              [q('Tay thắng C, vì lực 38 N và đoạn đi 33 mm đều đạt mức cần', 'Lever C, because 38 N and 33 mm both pass the limits'), q('38 N nhỏ hơn mức 45 N, còn 33 mm ngắn hơn mức 40 mm.', '38 N is below 45 N, and 33 mm is shorter than 40 mm.'), true],
              [q('Tay thắng D, vì 67 N và 52 mm đều ở khoảng giữa bảng', 'Lever D, because 67 N and 52 mm both sit mid-table'), q('Đặt từng số của D cạnh mức cần có, số nào đạt?', 'Put each number of D beside its limit. Which one passes?')]
            ],
            q('A có đoạn đi 71 mm vượt 40 mm; B cần 96 N vượt 45 N; D vượt cả hai mức (67 N và 52 mm). Chỉ tay thắng C (38 N và 33 mm) thoả cả hai điều kiện.',
              'A exceeds 40 mm (71 mm); B exceeds 45 N (96 N); D exceeds both (67 N and 52 mm). Only lever C (38 N and 33 mm) satisfies both limits.'),
            {
              svg: figP6,
              alt: q('Bảng trung tính bốn mẫu tay thắng A, B, C, D với lực ngón (22, 96, 38, 67 N) và đoạn đi (71, 18, 33, 52 mm), đầu bảng hỏi chọn mẫu nào.',
                'Neutral table of four brake lever models A, B, C, D with finger force (22, 96, 38, 67 N) and travel (71, 18, 33, 52 mm), asking which model fits both limits.')
            })
        ]
      },
      apply: {
        intro: q('Mọi tình huống dưới đây đều là giả sử để con tập suy luận và chọn cách làm an toàn khi đi xe đạp.',
          'All scenarios below are assumed so you can practise reasoning and safe choices around bicycles.'),
        questions: [
          mc('p8bt-a1', 'real-world',
            q('Giả sử thắng xe Tí bóp nặng hẳn và nhả chậm sau tuần dầm mưa, dù tay thắng, chỗ đặt ngón, má và vành sạch như cũ. Nghi gì và kiểm thế nào?',
              'Suppose Ti’s brake feels stiff and releases slowly after a week in the rain, though lever, grip, pads, and rim are unchanged and clean. What to suspect and test?'),
            [
              [q('Nghi dây gỉ cọ mạnh trong vỏ; nhờ thợ kéo lực kế dây cũ 5 lần và dây mới 5 lần cùng xe', 'Suspect a rusted cable rubbing inside; mechanic tests old vs new cable 5 times on same bike'),
                q('Nước vô vỏ làm dây gỉ và tăng ma sát; so dây cũ với dây mới trên cùng chiếc xe bằng lực kế sẽ rõ ngay.', 'Water inside rusts the cable and raises friction; comparing old and new cables on the same bike tests this directly.'), true],
              [q('Nghi lò xo ở càng thắng bị yếu nên má nhả chậm; nhờ thợ thay lò xo mới rồi đo lực bóp 5 lần', 'Suspect weak springs on the brake arms, so a mechanic fits new ones and measures the squeeze 5 times'),
                q('Lò xo yếu thì bóp sẽ nặng hơn hay nhẹ hơn?', 'Would weaker springs make squeezing harder or easier?')],
              [q('Nghi lốp xe non hơi làm thắng nặng; bơm căng hai bánh rồi nhờ thợ đo lại lực bóp 5 lần', 'Suspect soft tyres make braking stiff, so pump both up and measure the squeeze force 5 times'),
                q('Xe đứng yên, bóp thắng thử thì lốp xe có tham gia không?', 'With the bike standing still, do the tyres take part when you squeeze?')],
              [q('Nghi má thắng còn mới quá nên cứng; đổi cặp má cũ vô rồi nhờ thợ đo lại lực bóp 5 lần', 'Suspect the pads are too new and hard, so swap in an older pair and measure the squeeze 5 times'),
                q('Đề nói má thắng có gì khác trước không?', 'Does the question say anything about the pads has changed?')]
            ],
            q('Nước lọt vô vỏ dây làm lõi thép bị gỉ, tăng ma sát khi trượt nên bóp nặng và lò xo kéo trả rất chậm. Nhờ thợ đo lực kéo dây cũ và dây mới 5 lần trên cùng chiếc xe là cách kiểm chính xác.',
              'Water inside the housing rusts the steel wire, raising sliding friction so squeezing feels stiff and return is sluggish. Having a mechanic measure old and new cables 5 times on the same bike tests this cleanly.'),
            {
              svg: figA1,
              alt: q('Tay thắng xe đạp bên trái, những nét mưa nghiêng bên phải, kèm câu hỏi nghi điều gì và kiểm ra sao.',
                'A brake lever on the left and slanted rain lines on the right, asking what to suspect and how to test it.')
            }),
          mc('p8bt-a2', 'real-world',
            q('Giả sử muốn kiểm xem vành ướt có làm bánh dừng lâu hơn vành khô không. Cách so nào sát thực nhất?',
              'Suppose you want to test whether a wet rim takes longer to stop than a dry rim. Which comparison is most reliable?'),
            [
              [q('Tự chạy xe ngoài đường lúc nắng rồi lúc mưa to, bóp thắng gấp và ước chừng quãng đường', 'Ride outside in sunshine and again in heavy rain, brake hard, and estimate the distance'),
                q('Trời mưa mà thắng gấp ngoài đường thì có an toàn không, và tốc độ hai lần có bằng nhau không?', 'Is hard braking on a wet road safe, and would both speeds match?')],
              [q('Lấy hai chiếc xe khác nhau, xịt nước một vành, quay tay mỗi bánh xem bánh nào dừng trước', 'Take two different bikes, spray one rim, spin each by hand, and watch which stops first'),
                q('Bánh nào dừng trước là do nước hay do hai chiếc xe khác nhau?', 'Did the water stop it sooner, or was it just a different bike?')],
              [q('Đặt một bánh trên giá, quay rồi bóp tay thắng một lần khô và một lần ướt, không bấm giờ', 'Put one wheel on a stand, spin and squeeze once dry and once wet without using a timer'),
                q('Không bấm giờ thì con lấy gì để so?', 'Without a timer, what would you compare?')],
              [q('Ở tiệm, gắn một bánh trên giá, quay cùng tốc độ, kẹp cùng lực; bấm giờ 5 lần khô, 5 lần ướt', 'At a shop, one wheel on a stand, same speed and clamp force; time 5 dry runs, then 5 wet ones'),
                q('Giữ nguyên bánh, tốc độ quay và lực kẹp, chỉ đổi vành khô sang vành ướt và bấm giờ 5 lần mỗi bên.', 'Same wheel, spin speed, and clamp force—only rim wetness changes across 5 timed runs each.'), true]
            ],
            q('Nước trên vành làm giảm ma sát giữa má cao su và vành kim loại nên bánh dừng lâu hơn. Thử trên giá ở tiệm với cùng bánh, cùng tốc độ, cùng lực kẹp và bấm giờ 5 lần mỗi bên vừa an toàn vừa loại bỏ sai lệch.',
              'Water on the rim reduces friction between rubber pads and metal rim, lengthening stopping time. Testing on a shop stand with the same wheel, speed, and clamp force over 5 timed runs each is safe and controlled.'),
            {
              svg: figA2,
              alt: q('Hai khung trung tính vẽ bánh xe vành khô bên trái và vành ướt bên phải, kèm câu hỏi so thế nào cho chắc.',
                'Two neutral panels showing a dry wheel rim on the left and a wet rim on the right, asking how to compare them fairly.')
            }),
          {
            id: 'p8bt-a3', type: 'open', kind: 'explain',
            prompt: q('Em nhỏ rủ con chạy xe xuống dốc, nhưng con bóp thử thấy tay thắng sát ghi đông mà bánh vẫn quay trơn. Con nói gì và làm gì?',
              'Your younger sibling invites you to ride downhill, but you squeeze the lever flat to the bar and the wheel still spins freely. What do you say and do?'),
            figure: {
              svg: figA3,
              alt: q('Khung trung tính xám vẽ tay thắng bóp sát ghi đông mà bánh xe bên cạnh vẫn quay trơn, kèm câu hỏi con làm gì khi em nhỏ rủ chạy xuống dốc.',
                'Neutral grey diagram of a brake lever touching the handlebar while the wheel still spins freely, asking what to do when a younger sibling wants to ride downhill.')
            },
            points: [
              q('Nói không chạy, giữ xe dắt bộ; cho em coi bóp sát tay thắng mà bánh vẫn lăn.', 'Say no to riding, walk the bike, and show that the wheel rolls while squeezed.'),
              q('Báo người lớn đem xe đi chỉnh thắng xong rồi mới chạy lại.', 'Tell an adult to have the brake fixed before anyone rides again.'),
              q('Rủ em chơi một trò khác an toàn trong lúc chờ sửa xe.', 'Invite your sibling to play another safe game while waiting.')
            ],
            model: q('Mình nói thẳng với em: “Không chạy đâu, thắng hỏng rồi.” Mình dắt bộ xe vô sân, bóp tay thắng cho em thấy bánh vẫn lăn. Rồi mình nhờ người lớn đem xe đi chỉnh thắng, trong lúc chờ thì rủ em chơi trò khác.', 'I tell my sibling: “We are not riding, the brake is broken.” I walk the bike back and squeeze the lever to show the wheel still rolls. Then I ask an adult to get it fixed, and we play something else while we wait.'),
            explain: q('Thắng đã bóp kịch ghi đông mà không ghì được bánh thì tuyệt nhiên không được chạy, nhất là xuống dốc. Dắt bộ, chỉ cho em thấy rõ, nhờ người lớn đem thợ sửa và đổi sang trò khác giúp cả hai đều an toàn.',
              'When a lever hits the bar without gripping the wheel, you must not ride—especially downhill. Walking the bike, showing your sibling why, getting an adult to have a mechanic fix it, and switching games keeps both safe.')
          }
        ],
        mission: q('Nhờ người lớn dựng xe đạp đứng yên bằng chân chống, đừng chạy và đừng thò tay vô bánh. Bóp tay thắng bằng hai ngón ở ba chỗ: sát trong, giữa, đầu ngoài; mỗi chỗ 3 lần, chấm độ nặng từ 1 tới 5 rồi kẻ bảng. Không có xe thì đẩy một cánh cửa đang mở ở ba chỗ như vậy. Viết 2 câu: chỗ nào nhẹ nhất, và chỗ đó cách trục quay xa hay gần.',
          'Ask an adult to stand a bike still on its kickstand—do not ride or put hands near the wheel. Squeeze the lever with two fingers at three spots (inner, middle, tip), 3 times each, rate effort from 1 to 5 in a table. Without a bike, push an open door at three spots the same way. Write 2 sentences: which spot felt lightest, and whether it was far from or close to the pivot.')
      },
      review: {
        cards: [
          {
            id: 'p8bt-r1',
            front: q('Vì sao bóp đầu ngoài tay thắng nhẹ hơn bóp sát chốt?', 'Why is squeezing the brake lever tip lighter than near the pivot?'),
            back: q('Đầu ngoài cách chốt quay xa hơn nên lực nhỏ vẫn tạo đủ tác dụng làm quay để kéo dây thắng.', 'The tip is farther from the pivot, so a smaller force creates enough turning effect to pull the cable.')
          },
          {
            id: 'p8bt-r2',
            front: q('Bóp đầu ngoài nhẹ tay hơn thì phải đánh đổi điều gì?', 'What is the trade-off for lighter squeezing at the lever tip?'),
            back: q('Ngón tay ở đầu ngoài phải đi một đoạn dài hơn nhiều so với đoạn sợi dây thắng được kéo.', 'Your fingers at the tip must travel much farther than the distance the brake cable moves.')
          },
          {
            id: 'p8bt-r3',
            front: q('Dây thắng kéo mạnh gấp mấy lần lực ngón tay theo số thật?', 'By real numbers, how many times stronger is the cable pull than finger force?'),
            back: q('Tuỳ kiểu tay thắng, dây bị kéo mạnh gấp 2 tới 4,5 lần; bộ thắng gấp 8 lần thì tay vô 16 mm, má nhích 2 mm.', 'Depending on lever type, 2 to 4.5 times; with an 8-fold brake, 16 mm lever travel moves pads 2 mm.')
          },
          {
            id: 'p8bt-r4',
            front: q('Lực nào trực tiếp làm bánh xe quay chậm lại khi bóp thắng?', 'Which force directly slows the spinning wheel when you brake?'),
            back: q('Lực ma sát giữa hai má thắng cao su ép sát vô mặt vành xe.', 'Friction between the two rubber brake pads pressed against the wheel rim.')
          },
          {
            id: 'p8bt-r5',
            front: q('Trước khi chạy xe đạp cần nhớ quy tắc an toàn nào?', 'What safety rule should you remember before riding a bike?'),
            back: q('Trước khi chạy xe: bóp thử hai thắng, đội nón. Thắng lỏng thì đừng chạy. Té đập đầu mà ngất hay lơ mơ: gọi 115 hoặc 113 ngay.', 'Before riding: squeeze both brakes and wear a helmet. Do not ride with a loose brake. If a head hit causes fainting or drowsiness, call 115 or 113 right away.')
          }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
