/* Lesson: p8-tide-flap — Nắp cống ruộng: không ai canh mà sao biết giờ triều để đóng mở? /
 * The field flap gate: how does it open and shut with the tide on its own?
 * Bài mở rộng phần Áp suất chất lỏng (KHTN 8).
 *
 * Kĩ năng đo:
 * - p8-tg-why: p8tg-c1 p8tg-p1 p8tg-p2 p8tg-p3 p8tg-a1
 * - p8-tg-act: p8tg-c2 p8tg-p4 p8tg-p5 p8tg-p6 p8tg-a2 p8tg-a3
 *
 * Nguồn tham khảo (đọc/xem ngày 2026-12-31; các mục ghi [trích] chỉ đọc đoạn trích đã kiểm chứng):
 * - Pennington, Water New Zealand, https://www.waternz.org.nz/Attachment?Action=Download&Attachment_id=1230 [trích]:
 *   nắp cống mở nhiều hay ít tuỳ độ chênh mực nước; nắp sắt dày 12,5 mm, nặng 15 kg, đậy ống 380 mm
 *   cần chênh khoảng 39 mm (~4 cm) mới bắt đầu hé; nắp nặng cũ ít khi mở hết.
 * - Nguyễn Thanh Hải và cộng sự 2018, Tạp chí Khoa học và Công nghệ Thuỷ lợi số 49,
 *   https://tailieuthamkhao.vn/cong-tu-dong-vung-trieu-dong-bang-song-cuu-long-theo-yeu-cau-nghi-quyet-120-cua-chinh-phu-tai-co-cau-nganh-nong-nghiep-8375/ [trích]:
 *   cống tự động đóng mở theo chênh lệch mực nước; có thể mở không hết khi chênh dưới 0,10 m;
 *   không đóng mở cưỡng bức được; khoảng 984 cống vừa và lớn ở Đồng bằng sông Cửu Long.
 * - Vật tư thuỷ lợi, https://vattuthuyloi.com/nghien-cuu-giai-phap-thiet-ke-va-che-tao-thiet-bi-may-dong-mo-cuong-buc-cac-cua-van-tu-dong/ [trích]:
 *   cửa tự mở khi nước chênh đủ thắng trọng lượng cửa; mùa khô người dân cần lấy nước ngược nên phải có cách mở cưỡng bức.
 * - Bay of Plenty Regional Council, https://www.youtube.com/watch?v=qBijHOJHYgQ [xem]:
 *   nước sông dâng ép cửa đóng; sông hạ thì cửa mở cho nước thoát; đừng chèn vật làm kẹt cửa; có kiểu cửa cho cá qua.
 * - Ks. Nguyễn Đức Tiến, https://www.youtube.com/watch?v=TrBVWnZTMEA [xem]:
 *   triều lên đẩy nước ngược vào tầng hầm; gắn lá van một chiều ở miệng ống: nước trong ra được, nước ngoài ép lá van đóng lại.
 * - Kiến thức chung: chuyện nhánh cây làm kẹt nắp ở ruộng và phép tính lực chênh lệch.
 *
 * Quy ước số liệu: mọi con số trong câu hỏi (trừ số đo thật có nguồn ở trên) đều là giả sử (ghi rõ trên màn hình). */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card;

  var INK = '#0f172a', RED = '#dc2626', BLUE = '#1d4ed8', GREEN = '#15803d', LINE = '#334155',
    SLATE = '#64748b', SKY = '#e0f2fe', WATER = '#60a5fa', WATER_DK = '#2563eb',
    BANK = '#a16207', PIPE = '#cbd5e1', FLAP = '#475569', AMBER = '#f59e0b';

  function nbVi(s) {
    return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')
      .replace(/(\d) (cm|mm|m²|m³|m|kg|N\/m²|N\/m³|N|lít|phút|hecta|câu|hình|lần|chặng)(?![a-zà-ỹ²³])/g, '$1\u00a0$2');
  }
  function nbEn(s) {
    return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')
      .replace(/(\d) (cm|mm|m²|m³|m|kg|N\/m²|N\/m³|N|L\/min|L|ha|minutes?|sentences?|pictures?|cases?|stages?)(?![a-z²³])/g, '$1\u00a0$2');
  }
  function q(vi, en) { return { vi: nbVi(vi), en: nbEn(en) }; }
  function lab(x, y, vi, en, fill, size) {
    return S.t(x, y, nbVi(vi), nbEn(en), { size: size || 22, weight: 700, fill: fill || INK });
  }
  function same(x, y, s, fill, size) {
    var v = nbVi(s);
    return S.t(x, y, v, v, { size: size || 22, weight: 800, fill: fill || INK });
  }
  function rect(x, y, w, h, fill, stroke, sw, rx, extra) {
    return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '"' +
      (rx ? ' rx="' + rx + '"' : '') + ' fill="' + fill + '"' +
      (stroke ? ' stroke="' + stroke + '" stroke-width="' + (sw || 1.6) + '"' : '') + (extra || '') + '/>';
  }
  function path(d, stroke, sw, extra) {
    return '<path d="' + d + '" fill="none" stroke="' + (stroke || LINE) + '" stroke-width="' + (sw || 2) + '"' + (extra || '') + '/>';
  }
  function dot(cx, cy, r, fill, stroke, sw) {
    return '<circle cx="' + cx + '" cy="' + cy + '" r="' + r + '" fill="' + fill + '"' +
      (stroke ? ' stroke="' + stroke + '" stroke-width="' + (sw || 1.4) + '"' : '') + '/>';
  }
  function go(x1, y1, x2, y2, c, w) { return S.arrow(x1, y1, x2, y2, c || SLATE, w || 4); }

  /* Reusable cross-section culvert scene in (x,y,w,h):
   * LEFT = field (ruộng), MIDDLE = brown bank, RIGHT = river (sông).
   * Flap hung on TOP hinge at RIVER (right) mouth, swings ONLY right (deg >= 0). */
  function culvert(x, y, w, h, opts) {
    opts = opts || {};
    var bankX = x + Math.round(w * 0.39), bankW = Math.round(w * 0.22);
    var pipeY = y + Math.round(h * 0.56), pipeH = Math.round(h * 0.24);
    var fTop = y + Math.round(h * (opts.fFrac != null ? opts.fFrac : 0.34));
    var rTop = y + Math.round(h * (opts.rFrac != null ? opts.rFrac : 0.58));
    var hingeX = bankX + bankW + 3, hingeY = pipeY;
    var deg = Math.max(0, opts.deg || 0);
    var skyFill = opts.night ? '#1e293b' : SKY;
    var s = rect(x, y, w, h, skyFill, LINE, 1.6, 8);
    s += rect(x + 1, fTop, bankX - x, y + h - 1 - fTop, WATER, null);
    s += rect(bankX + bankW - 1, rTop, x + w - (bankX + bankW), y + h - 1 - rTop, WATER, null);
    s += path('M' + (x + 1) + ',' + fTop + ' H' + bankX, WATER_DK, 2.4);
    s += path('M' + (bankX + bankW) + ',' + rTop + ' H' + (x + w - 1), WATER_DK, 2.4);
    s += rect(bankX, y + Math.round(h * 0.22), bankW, y + h - 1 - (y + Math.round(h * 0.22)), BANK, LINE, 1.5);
    s += rect(bankX - 2, pipeY, bankW + 4, pipeH, PIPE, LINE, 1.6);
    s += rect(bankX - 1, pipeY + 4, bankW + 2, pipeH - 8, WATER, null);
    s += '<g data-deg="' + deg + '" transform="rotate(' + (-deg) + ' ' + hingeX + ' ' + hingeY + ')">' +
      rect(hingeX - 2, hingeY, 7, pipeH + 2, FLAP, INK, 1.5, 2) + '</g>';
    s += dot(hingeX + 1, hingeY, 4, AMBER, INK, 1.3);
    if (opts.arrows) {
      var ay = pipeY + Math.round(pipeH * 0.5);
      var fLen = opts.fArrow || 28, rLen = opts.rArrow || 18;
      s += S.arrow(hingeX - 6 - fLen, ay, hingeX - 6, ay, WATER_DK, 3.2);
      s += S.arrow(hingeX + 14 + rLen, ay, hingeX + 14, ay, WATER_DK, 3.2);
    }
    if (opts.branch) {
      s += path('M' + (hingeX - 14) + ',' + (pipeY + pipeH + 4) + ' L' + (hingeX + 18) + ',' + (pipeY + pipeH - 6), '#713f12', 4.5);
    }
    return s;
  }

  /* ===== FIGURES ===== */
  var figHook = card(
    culvert(14, 16, 174, 146, { fFrac: 0.30, rFrac: 0.62, deg: 34 }) +
    culvert(212, 16, 174, 146, { fFrac: 0.60, rFrac: 0.24, deg: 0, night: true }) +
    lab(101, 196, 'ròng: mở', 'ebb: open', BLUE, 22) +
    lab(299, 196, 'lớn: đóng', 'high: shut', INK, 22) +
    same(200, 232, '?', RED, 28),
    248
  );

  var figParts = card(
    lab(78, 28, 'ruộng', 'field', BLUE, 22) +
    lab(200, 28, 'bờ đất', 'bank', BANK, 22) +
    lab(322, 28, 'sông', 'river', BLUE, 22) +
    culvert(18, 60, 364, 136, { fFrac: 0.44, rFrac: 0.44, deg: 0 }) +
    lab(122, 220, 'ống cống', 'pipe', INK, 22) +
    lab(288, 220, 'bản lề & nắp', 'hinge & flap', INK, 22),
    260
  );

  var figOpen = card(
    culvert(18, 16, 364, 150, { fFrac: 0.26, rFrac: 0.64, deg: 34, arrows: true, fArrow: 44, rArrow: 16 }) +
    lab(200, 206, 'ruộng cao hơn → nắp hé', 'field higher → opens', BLUE, 22),
    238
  );

  var figShut = card(
    culvert(18, 16, 364, 150, { fFrac: 0.64, rFrac: 0.24, deg: 0, arrows: true, fArrow: 16, rArrow: 44 }) +
    lab(200, 206, 'sông cao hơn → ép sát', 'river higher → shuts', BLUE, 22),
    238
  );

  var figWeight = card(
    culvert(14, 16, 174, 146, { fFrac: 0.42, rFrac: 0.54, deg: 26 }) +
    culvert(212, 16, 174, 146, { fFrac: 0.42, rFrac: 0.54, deg: 6 }) +
    lab(101, 202, 'nắp nhẹ', 'light flap', GREEN, 22) +
    lab(299, 202, 'nắp nặng', 'heavy flap', RED, 22),
    238
  );

  var figTradeoff = card(
    culvert(18, 16, 364, 150, { fFrac: 0.62, rFrac: 0.26, deg: 0 }) +
    lab(200, 206, 'khít vành ống → chắn nước', 'snug on rim → blocks water', BLUE, 22),
    238
  );

  /* Exact prompt spec for figRealNum: box 1 y=62 text y=88; box 2 y=130 text y=156; height 206 */
  var figRealNum = card(
    lab(200, 32, 'Số đo thật từ cống triều', 'Real gate measurements', INK, 22) +
    rect(16, 62, 368, 58, '#ffffff', BLUE, 1.8, 10) +
    lab(200, 86, 'nắp 15 kg: chênh 4 cm', '15 kg flap: 4 cm gap', BLUE, 22) +
    rect(16, 132, 368, 58, '#ffffff', BANK, 1.8, 10) +
    lab(200, 156, '< 10 cm: mở chưa hết', '< 10 cm: partly open', BANK, 22),
    208
  );

  var figSummary = card(
    culvert(14, 16, 174, 126, { fFrac: 0.28, rFrac: 0.62, deg: 34, arrows: true, fArrow: 28, rArrow: 10 }) +
    culvert(212, 16, 174, 126, { fFrac: 0.62, rFrac: 0.26, deg: 0, arrows: true, fArrow: 10, rArrow: 28 }) +
    path('M200,154 V246', '#cbd5e1', 2) +
    lab(101, 182, 'ròng: mở', 'ebb: open', BLUE, 22) +
    lab(299, 182, 'lớn: đóng', 'high: shut', INK, 22) +
    lab(101, 228, 'nhẹ: mở sớm', 'light: early', GREEN, 22) +
    lab(299, 228, 'khít: chắn', 'snug: blocks', GREEN, 22),
    260
  );

  var figC1 = card(
    lab(126, 28, 'đồng 20 ha', '20 ha field', INK, 22) +
    lab(333, 28, 'rạch 2 m', '2 m canal', INK, 22) +
    rect(14, 60, 224, 122, '#1e293b', LINE, 1.6, 8) +
    rect(15, 114, 222, 67, WATER, null) +
    path('M15,114 H237', WATER_DK, 2.4) +
    rect(238, 84, 42, 98, BANK, LINE, 1.5) +
    rect(280, 60, 106, 122, '#1e293b', LINE, 1.6, 8) +
    rect(281, 96, 104, 85, WATER, null) +
    path('M281,96 H385', WATER_DK, 2.4) +
    rect(236, 136, 46, 28, PIPE, LINE, 1.6) +
    rect(237, 140, 44, 20, WATER, null) +
    rect(282, 136, 7, 30, FLAP, INK, 1.4, 2) +
    dot(285, 136, 4, AMBER, INK, 1.2) +
    lab(200, 212, 'rạch cao hơn 10 cm: ?', 'canal 10 cm higher: ?', RED, 22),
    252
  );

  var figC2 = card(
    lab(96, 28, 'ruộng khô', 'dry field', BANK, 22) +
    lab(304, 28, 'rạch ngọt', 'sweet canal', BLUE, 22) +
    culvert(18, 60, 364, 126, { fFrac: 0.72, rFrac: 0.28, deg: 0 }) +
    lab(200, 212, 'lấy nước vào ruộng: ?', 'let water in: ?', RED, 22),
    252
  );

  var figP1 = card(
    lab(72, 28, 'Lúc', 'Time', SLATE, 22) +
    lab(196, 28, 'Ruộng', 'Field', BLUE, 22) +
    lab(322, 28, 'Sông', 'River', BLUE, 22) +
    rect(16, 62, 368, 56, '#ffffff', '#94a3b8', 1.4, 8) +
    lab(72, 86, 'Sáng', 'Morn', INK, 22) + lab(196, 86, '1,2 m', '1.2 m', INK, 22) + lab(322, 86, '0,9 m', '0.9 m', INK, 22) +
    rect(16, 124, 368, 56, '#ffffff', '#94a3b8', 1.4, 8) +
    lab(72, 148, 'Trưa', 'Noon', INK, 22) + lab(196, 148, '1,0 m', '1.0 m', INK, 22) + lab(322, 148, '1,0 m', '1.0 m', INK, 22) +
    rect(16, 186, 368, 56, '#ffffff', '#94a3b8', 1.4, 8) +
    lab(72, 210, 'Tối', 'Eve', INK, 22) + lab(196, 210, '0,8 m', '0.8 m', INK, 22) + lab(322, 210, '1,4 m', '1.4 m', INK, 22) +
    lab(200, 270, 'lúc nào thoát nước?', 'when does it drain?', RED, 22),
    310
  );

  var figP2 = card(
    lab(70, 28, 'ruộng', 'field', INK, 22) +
    lab(280, 28, 'sông rộng', 'wide river', INK, 22) +
    rect(14, 60, 114, 124, SKY, LINE, 1.6, 8) +
    rect(15, 98, 112, 85, WATER, null) +
    path('M15,98 H127', WATER_DK, 2.4) +
    rect(128, 84, 42, 100, BANK, LINE, 1.5) +
    rect(170, 60, 216, 124, SKY, LINE, 1.6, 8) +
    rect(171, 130, 214, 53, WATER, null) +
    path('M171,130 H385', WATER_DK, 2.4) +
    rect(126, 138, 46, 28, PIPE, LINE, 1.6) +
    rect(127, 142, 44, 20, WATER, null) +
    rect(172, 138, 7, 30, FLAP, INK, 1.4, 2) +
    dot(175, 138, 4, AMBER, INK, 1.2) +
    lab(200, 212, 'Tín nói đúng không?', 'Is Tin right?', RED, 22),
    252
  );

  var figP3 = card(
    lab(96, 28, 'ruộng', 'field', INK, 22) +
    lab(304, 28, 'triều lợ', 'brackish', BLUE, 22) +
    culvert(18, 60, 364, 126, { fFrac: 0.62, rFrac: 0.28, deg: 14, branch: true, night: true }) +
    lab(200, 212, 'cành kẹt: sáng ra ?', 'wedged branch: morning?', RED, 22),
    252
  );

  var figP4 = card(
    lab(92, 28, '0,9 m', '0.9 m', BLUE, 22) +
    lab(308, 28, '0,75 m', '0.75 m', BLUE, 22) +
    culvert(18, 60, 364, 126, { fFrac: 0.22, rFrac: 0.34, deg: 0 }) +
    lab(200, 212, 'nắp 2 m² · lực = ? N', '2 m² flap · force = ? N', RED, 22),
    252
  );

  var figP5 = (function () {
    var xs = [44, 122, 200, 278, 356], s = '';
    xs.forEach(function (cx, i) {
      s += rect(cx - 27, 68, 54, 62, '#dbeafe', BLUE, 2.4, 10) + same(cx, 108, String(i + 1), BLUE, 26);
      if (i < 4) s += go(cx + 30, 99, xs[i + 1] - 30, 99, LINE, 3.5);
    });
    return card(s, 176);
  })();

  var figP6 = (function () {
    var rows = [
      ['A', '4', '30'],
      ['B', '15', '2'],
      ['C', '5', '3'],
      ['D', '12', '25']
    ];
    var s = lab(58, 28, 'Kiểu', 'Type', SLATE, 22) +
      lab(182, 28, 'Chênh mở', 'Open cm', SLATE, 22) +
      lab(322, 28, 'Rò/phút', 'Leak/min', SLATE, 22);
    rows.forEach(function (r, i) {
      var y0 = 62 + i * 62;
      s += rect(16, y0, 368, 56, '#ffffff', '#94a3b8', 1.4, 8, ' class="trow" data-gate="' + r[0] + '" data-cm="' + r[1] + '" data-leak="' + r[2] + '"') +
        same(58, y0 + 36, r[0], INK, 22) +
        same(182, y0 + 36, r[1] + ' cm', INK, 22) +
        lab(322, y0 + 24, r[2] + ' lít', r[2] + ' L', INK, 22);
    });
    return card(s, 320);
  })();

  var figA1 = card(
    lab(101, 28, 'ruộng trái', 'left field', INK, 22) +
    lab(299, 28, 'ruộng phải', 'right field', INK, 22) +
    rect(14, 60, 174, 114, SKY, LINE, 1.6, 8) +
    rect(15, 92, 172, 81, WATER, null) +
    path('M15,92 H187', WATER_DK, 2.4) +
    rect(212, 60, 174, 114, SKY, LINE, 1.6, 8) +
    rect(213, 128, 172, 45, WATER, null) +
    path('M213,128 H385', WATER_DK, 2.4) +
    lab(101, 200, '+1 gang, lợ', '+span, salty', RED, 22) +
    lab(299, 200, 'như cũ', 'unchanged', INK, 22) +
    lab(200, 252, 'nghi gì & kiểm sao?', 'suspect & check?', RED, 22),
    290
  );

  var figA2 = card(
    rect(24, 18, 352, 142, '#ffffff', LINE, 2, 10) +
    rect(194, 18, 12, 142, '#cbd5e1', LINE, 1.5) +
    rect(194, 96, 12, 34, '#ffffff', LINE, 1.5) +
    rect(206, 96, 7, 36, FLAP, INK, 1.4, 2) +
    dot(209, 96, 4, AMBER, INK, 1.2) +
    dot(246, 56, 10, AMBER, INK, 1.4) +
    dot(272, 56, 10, AMBER, INK, 1.4) +
    lab(110, 58, 'ngăn 1', 'side 1', INK, 22) +
    lab(326, 58, 'xu', 'coins', INK, 22) +
    lab(200, 204, 'thử công bằng thế nào?', 'fair test how?', RED, 22),
    238
  );

  var figA3 = card(
    rect(20, 18, 360, 134, '#ffffff', '#64748b', 1.8, 12) +
    lab(200, 56, 'Ai ra đóng cống', 'Who shut the gate', INK, 22) +
    lab(200, 106, 'lúc nửa đêm vậy?', 'at midnight?', INK, 22) +
    lab(200, 186, 'Con giải thích sao?', 'How do you explain?', '#334155', 22),
    218
  );

  var altParts = q('Mặt cắt bờ đất ngăn ruộng bên trái và sông bên phải, có ống cống nằm ngang và nắp treo bản lề phía sông.', 'Cross-section of an earthen bank between field on the left and river on the right, with horizontal pipe and river-side hinged flap.');
  var altOpen = q('Ruộng cao hơn sông nên mũi tên áp lực phía ruộng dài hơn, đẩy nắp hé sang phía sông.', 'Field higher than river gives a longer field-side arrow, pushing the flap open toward the river.');
  var altShut = q('Sông cao hơn ruộng nên mũi tên áp lực phía sông dài hơn, ép sát nắp vào miệng ống.', 'River higher than field gives a longer river-side arrow, pressing the flap shut on the pipe.');
  var altWeight = q('Cùng chênh mực nước nhỏ: nắp nhẹ đã hé rõ sang phía sông, nắp nặng mới nhích ít.', 'With the same small level difference, a light flap swings clearly open while a heavy flap barely moves.');
  var altTradeoff = q('Nắp áp khít quanh vành miệng ống nên nước sông cao hơn không vào được.', 'The flap sits snugly all round the pipe rim, so the higher river water stays out.');

  function mc(id, kind, prompt, options, explain, figure) {
    var o = {
      id: id, type: 'mcq', kind: kind, prompt: prompt,
      options: options.map(function (x) { var r = { text: x[0], feedback: x[1] }; if (x[2]) r.correct = true; return r; }),
      explain: explain
    };
    if (figure) o.figure = figure;
    return o;
  }

  /* ===== LESSON DATA ===== */
  KL.registerLesson({
    id: 'p8-tide-flap',
    version: 1,
    minutes: 30,
    summary: q(
      'Bài mở rộng về áp suất chất lỏng: không có mô tơ, sao nắp cống ruộng tự đóng mở theo triều?',
      'An extension on liquid pressure: with no motor, how does a field flap gate open and shut with the tide?'
    ),
    terms: [
      q('áp suất chất lỏng', 'liquid pressure'),
      q('độ sâu', 'depth'),
      q('áp lực', 'pushing force'),
      q('trọng lượng', 'weight'),
      q('bản lề', 'hinge'),
      q('tác dụng làm quay', 'turning effect')
    ],
    videos: [
      { kind: 'video', lang: 'vi', source: 'Ks. Nguyễn Đức Tiến', verified: '2026-12-31', title: q('Lá van một chiều chặn nước triều chảy ngược vào nhà', 'A one-way flap that stops the tide flowing back (in Vietnamese)'), url: 'https://www.youtube.com/watch?v=TrBVWnZTMEA' },
      { kind: 'video', lang: 'en', source: 'Bay of Plenty Regional Council', verified: '2026-12-31', title: q('Cửa cống một chiều bên sông hoạt động thế nào? (tiếng Anh)', 'Floodgates explained'), url: 'https://www.youtube.com/watch?v=qBijHOJHYgQ' }
    ],
    steps: {
      hook: {
        scenario: q(
          'Ruộng sát sông có triều: nước ròng, miệng cống ào ào xả nước ruộng ra sông. Nửa đêm nước lớn, sông dâng cao hơn ruộng cả gang tay mà ruộng không ngập thêm. Không có mô tơ, không ai thức canh.',
          'By a tidal river, a field culvert gushes out at ebb tide. At midnight high tide the river sits a handspan higher than the field, yet the field stays dry. No motor, no watchman.'
        ),
        prompt: q(
          'Theo con, nhờ đâu nắp cống ruộng tự mở lúc nước ròng và tự đóng lúc nước lớn?',
          'How do you think the field gate opens at ebb tide and shuts at high tide on its own?'
        ),
        figure: {
          svg: figHook,
          alt: q('Hai cảnh cắt ngang cùng một nắp cống ruộng: nước ròng nắp hé sang phải, nước lớn ban đêm nắp áp sát miệng ống và dấu hỏi.', 'Two cross-sections of the same field gate: open right at ebb tide, pressed shut at night high tide, with a question mark.')
        },
        options: [
          { text: q('Nắp treo phía sông nên nước hai bên tự đẩy theo độ chênh', 'A river-side flap is pushed by whichever side stands higher') },
          { text: q('Bản lề có bộ hẹn giờ lên dây cót khớp đúng hai con nước mỗi ngày', 'A hidden wind-up timer inside the hinge matches the two daily tides') },
          { text: q('Nước sông mặn nặng hơn nên tự lắng xuống đáy, không chảy qua ống được', 'Salty river water is heavier and sinks to the bottom instead of entering') }
        ],
        answer: 0,
        reveal: q(
          'Chẳng có đồng hồ hay mô tơ nào cả. Miệng ống phía sông treo một tấm nắp có bản lề ở mép trên. Nước hai bên cùng đẩy lên hai mặt nắp, và bên nào mực nước cao hơn thì đẩy mạnh hơn.',
          'There is no clock or motor. A flat flap hangs from a top hinge on the river mouth of the pipe. Water pushes on both faces, and whichever side stands higher pushes harder.'
        )
      },

      explore: {
        intro: q(
          'Cống mẫu giả sử (ruộng cao hơn sông 20 cm, nắp nặng vừa, ống sạch) và các ca ở trò 1 đều là giả sử. Con đoán trước rồi mới xem kết quả.',
          'The baseline gate (field 20 cm higher than river, medium flap, clean pipe) and cases in game 1 are supposed. Guess first, then see the result.'
        ),
        widget: 'p8-tide-flap/lab',
        tasks: [
          { id: 'p8tg-t1', auto: true, text: q('Mở Lúc nước ròng ruộng thoát nhanh hơn hay chậm hơn? Đoán đúng ngay lần đầu ở 4 câu.', 'Open At ebb tide, does the field drain faster or slower? Get 4 cases right on the first guess.') },
          { id: 'p8tg-t2', auto: true, text: q('Mở Dấu này nói gì? Đoán đúng ngay lần đầu ở 4 câu.', 'Open What does this clue say? Get 4 cases right on the first guess.') },
          { id: 'p8tg-t3', auto: false, text: q('Tự trả lời rồi đánh dấu: vì sao đổi thời tiết hay sơn lớp mỏng không đổi tốc độ thoát, còn đổi độ chênh lại đổi?', 'Answer for yourself, then tick: why do clouds or thin paint keep drainage steady while changing water difference shifts it?') }
        ]
      },

      why: {
        blocks: [
          {
            type: 'chain',
            title: q('Bộ phận và cách nắp tự mở, tự đóng', 'Parts and how the flap opens and shuts'),
            items: [
              { svg: figParts, alt: altParts,
                text: q('Ống cống xuyên bờ; tấm nắp treo bằng **bản lề** ở mép trên miệng ống phía sông.', 'A pipe crosses the bank; a flat flap hangs from a top **hinge** on the river mouth.') },
              { svg: figOpen, alt: altOpen,
                text: q('**Áp suất chất lỏng** tăng theo **độ sâu**; ruộng cao hơn thì **áp lực** phía ruộng đẩy nắp hé.', '**Liquid pressure** grows with **depth**; higher field water gives stronger **pushing force** to open it.') },
              { svg: figShut, alt: altShut,
                text: q('Khi sông cao hơn ruộng, lực phía sông thắng và ép sát nắp vào vành miệng ống.', 'When the river stands higher, river-side force wins and presses the flap shut onto the rim.') }
            ]
          },
          { type: 'callout', kind: 'myth', text: q('Nắp biết giờ triều? Không. Nắp không có đồng hồ; nó chỉ phản ứng ngay với độ chênh mực nước hai bên.', 'Does the flap know tide times? No. It has no clock; it responds directly to the water-level difference.') },
          {
            type: 'check',
            question: mc('p8tg-c1', 'explain',
              q('Giả sử đêm mưa to, đồng 20 hecta đầy nước, còn bên kia bờ là con rạch hẹp 2 m. Mực nước rạch cao hơn đồng 10 cm. Nắp treo phía rạch mở hay đóng?',
                'Suppose on a rainy night a 20 ha field is flooded, while across the bank is a 2 m canal. Canal water sits 10 cm higher than the field. Does the flap open or shut?'),
              [
                [q('Mở về phía rạch, vì đồng 20 hecta chứa lượng nước lớn hơn rạch nhiều', 'Opens toward the canal, since a 20 ha field holds far more water'),
                  q('Độ rộng hay tổng lượng nước có làm tăng áp suất chất lỏng tại cùng một độ sâu không?', 'Does surface width or total water volume raise liquid pressure at the same depth?')],
                [q('Đóng sát miệng ống, vì mực nước rạch cao hơn đồng nên đẩy mạnh hơn', 'Stays shut on the rim, as higher canal water pushes harder'),
                  q('Chỉ độ cao mực nước quyết định áp suất ở miệng cống, không phụ thuộc đồng rộng hay rạch hẹp.', 'Only water height sets pressure at the pipe mouth, regardless of how wide the field or canal is.'), true],
                [q('Mở ngược vào đồng, vì nước rạch cao hơn đẩy nắp lật vào trong ống', 'Swings into the field, because higher canal water pushes it inward'),
                  q('Nhìn lại vành miệng ống: tấm nắp tì vào vành thì có lật vào trong ống được không?', 'Check the pipe rim: when the flap seats on the rim, can it swing into the pipe?')],
                [q('Hé lơ lửng giữa chừng, vì chênh 10 cm quá nhỏ so với cánh đồng lớn', 'Hangs halfway open, since a 10 cm difference is tiny next to a wide field'),
                  q('Áp lực lên mặt nắp phụ thuộc độ sâu nước ngay tại nắp hay diện tích cánh đồng?', 'Does force on the flap depend on depth at the flap or on field area?')]
              ],
              q('Áp suất chất lỏng chỉ phụ thuộc độ sâu, không phụ thuộc rộng hay hẹp. Phía rạch cao hơn 10 cm nên tạo áp lực lớn hơn, ép sát nắp vào vành ống.',
                'Liquid pressure depends only on depth, not width. The canal sits 10 cm higher, so its force is larger and presses the flap shut on the rim.'),
              { svg: figC1, alt: q('Đêm mưa: đồng rộng 20 hecta bên trái thấp hơn con rạch hẹp 2 m bên phải 10 cm, nắp phía rạch và dấu hỏi.', 'Rainy night: wide 20 ha field on the left sits 10 cm lower than narrow 2 m canal on the right, with a question mark.') })
          },
          {
            type: 'chain',
            title: q('Trọng lượng nắp, mặt trái và số đo thật', 'Flap weight, trade-offs and real measurements'),
            items: [
              { svg: figWeight, alt: altWeight,
                text: q('Nắp có **trọng lượng** và ma sát bản lề; **tác dụng làm quay** phải thắng mới hé.', 'The flap has **weight** and hinge friction; the **turning effect** must beat them to open.') },
              { svg: figTradeoff, alt: altTradeoff,
                text: q('Nắp chỉ mở một chiều nên cá tôm khó qua lại; mép nắp phải áp khít vành ống mới chắn được nước.', 'A one-way flap hinders fish passage; its edge must sit snugly on the rim to block water.') },
              { svg: figRealNum, alt: q('Hai khung số đo thật: nắp sắt 15 kg đậy ống 38 cm cần chênh 4 cm mới hé; chênh dưới 10 cm cửa có thể mở chưa hết.', 'Two real-data boxes: 15 kg iron flap on 38 cm pipe needs 4 cm to crack open; below 10 cm gates may not open fully.'),
                text: q('Số thật: nắp sắt 15 kg (ống 38 cm) cần chênh ~4 cm; chênh dưới 10 cm dễ mở chưa hết.', 'Real data: a 15 kg flap (38 cm pipe) needs ~4 cm; below 10 cm it may not open fully.') }
            ]
          },
          { type: 'callout', kind: 'myth', text: q('Mọi cống lớn đều không cần máy? Cống đồng bằng có cửa trục đứng cùng nguyên lí, nhưng cống lớn ở thành phố phải dùng máy.', 'Do all huge gates work without motors? Delta vertical-axis gates share this principle, yet huge city tide barriers need motors.') },
          {
            type: 'check',
            question: mc('p8tg-c2', 'real-world',
              q('Giả sử mùa khô, nước rạch đang ngọt, bác nông dân muốn lấy nước vào ruộng lúc nước lớn mà nắp cứ đóng. Cách nào hợp nhất?',
                'Suppose in dry season canal water is fresh and a farmer wants to let high-tide water in, yet the flap stays shut. Which way fits best?'),
              [
                [q('Dùng dây kéo giữ nắp mở lúc nước lớn, đủ nước thì thả ra', 'Pull and hold the flap open with a rope, then release it'),
                  q('Vì nắp chỉ tự mở theo chiều ra sông, muốn lấy nước ngược phải kéo giữ nắp mở rồi thả khi đủ.', 'Since it opens on its own only outward, letting water in requires holding it open safely.'), true],
                [q('Đợi con nước cao hơn nữa để nước rạch tự đẩy nắp bật mở', 'Wait for an even higher tide to push the flap open inward'),
                  q('Nước rạch càng cao thì nắp bị ép vào vành miệng ống càng nhẹ hay càng chặt?', 'As canal water rises higher, does it press the flap onto the rim more lightly or tighter?')],
                [q('Thay tấm nắp nặng hơn để trọng lượng nắp tự kéo cửa mở ra', 'Fit a heavier flap so its weight pulls the gate open'),
                  q('Trọng lượng kéo nắp rũ thẳng xuống miệng ống chứ có kéo nắp nâng lên không?', 'Does weight pull the flap down over the mouth or lift it open?')],
                [q('Thay nắp rộng hơn miệng ống để nước rạch có diện tích đẩy lớn', 'Fit a wider flap so canal water pushes on a bigger area'),
                  q('Diện tích lớn hơn khiến nước rạch ép nắp theo chiều đóng hay chiều mở?', 'Does a wider area make canal water press the flap shut or pull it open?')]
              ],
              q('Lúc nước lớn, nước rạch luôn ép nắp đóng chặt. Muốn lấy nước ngọt ngược vào ruộng, người lớn cần dùng dây kéo giữ nắp mở, đủ nước thì thả ra.',
                'At high tide canal water always presses the flap shut. To let fresh water in, an adult holds the flap open with a rope and releases it once enough enters.'),
              { svg: figC2, alt: q('Mùa khô: rạch ngọt bên phải cao hơn ruộng khô bên trái nhưng nắp đang ép đóng kèm dấu hỏi.', 'Dry season: sweet canal on the right sits higher than dry field on the left while flap stays shut, with a question mark.') })
          },
          { type: 'callout', kind: 'warning', text: q('Miệng cống hút nước rất mạnh, bờ trơn; trẻ không lại gần, không thò tay hay chân vào nắp cống, không tắm gần cống.', 'Culvert mouths pull hard and banks are slick; stay away, never put hands or feet near the flap, and never swim nearby.') }
        ]
      },

      summary: {
        figure: { svg: figSummary, alt: q('Tóm tắt bốn ý: ruộng cao thì nắp mở, sông cao thì nắp đóng, nắp nhẹ mở sớm, nắp khít vành ống mới chắn nước.', 'Summary of four ideas: field high opens the flap, river high shuts it, a light flap opens early, a snug flap blocks water.') },
        keyPoints: [
          { svg: figOpen, alt: altOpen, text: q('Ruộng cao hơn sông: áp lực phía ruộng đẩy nắp hé ra sông.', 'Field higher than river: field-side force opens the flap.') },
          { svg: figShut, alt: altShut, text: q('Sông cao hơn ruộng: áp lực phía sông ép sát nắp vào ống.', 'River higher than field: river-side force presses it shut.') },
          { svg: figWeight, alt: altWeight, text: q('Nắp nặng và bản lề rít cần chênh nước lớn hơn mới hé.', 'Heavy flaps and stiff hinges need a larger level difference.') },
          { svg: figTradeoff, alt: altTradeoff, text: q('Mép nắp phải áp khít vành ống mới chắn được nước triều.', 'The flap edge must sit snugly on the rim to block the tide.') }
        ],
        links: [
          { lesson: 'p8-fluid-pressure', note: q('Nối bài Áp suất chất lỏng: mực nước sâu hơn tạo áp suất và áp lực lớn hơn lên mặt nắp.', 'Links to Liquid pressure: deeper water creates greater pressure and pushing force on the flap.') },
          { lesson: 'p8-lever', note: q('Nối bài Đòn bẩy: áp lực nước tạo tác dụng làm quay tấm nắp quanh bản lề ở mép trên.', 'Links to Levers: water force creates a turning effect on the flap around its top hinge.') }
        ]
      },

      practice: {
        questions: [
          mc('p8tg-p1', 'connect',
            q('Nối bài Áp suất chất lỏng: bảng ghi độ sâu nước so với đáy ống ở ruộng và sông lúc sáng, trưa, tối. Lúc nào nước ruộng thoát ra sông?',
              'Link to Liquid pressure: the table gives water depth above the pipe bottom on field and river sides at morning, noon, evening. When does field water drain?'),
            [
              [q('Cả sáng và trưa, vì trưa độ sâu phía ruộng vẫn là 1,0 m nên đủ đẩy nắp', 'Both morning and noon, since noon field depth is still 1.0 m'),
                q('Lúc trưa độ sâu phía sông cũng 1,0 m; áp suất hai mặt nắp hơn kém nhau ra sao?', 'At noon river depth is also 1.0 m; how do pressures on both faces compare?')],
              [q('Chỉ lúc tối, vì độ sâu phía sông 1,4 m tạo chênh lệch lớn nhất để mở nắp', 'Only in the evening, since 1.4 m on the river gives the largest difference'),
                q('Chênh lệch lớn nhưng bên nào đang sâu hơn, và lực bên đó ép nắp đóng hay mở?', 'The difference is large, yet which side is deeper, and does it press shut or open?')],
              [q('Chỉ lúc sáng, vì nước ruộng sâu hơn sông nên đẩy nắp hé ra phía sông', 'Only in the morning, as deeper field water pushes the flap open'),
                q('Sáng ruộng 1,2 m > sông 0,9 m nên thoát ra; trưa bằng nhau nắp buông yên; tối sông sâu hơn ép đóng.', 'Morning 1.2 m > 0.9 m drains; noon 1.0 m equals 1.0 m; evening 1.4 m > 0.8 m presses shut.'), true],
              [q('Cả sáng và tối, vì chỉ cần hai bên khác độ sâu là nắp tự mở hai chiều', 'Both morning and evening, since any depth difference opens the flap'),
                q('Nắp treo ở phía sông chỉ mở được một chiều hay mở được cả hai chiều?', 'Does a river-side flap open one way only or both ways?')]
            ],
            q('Sáng ruộng 1,2 m > sông 0,9 m nên nước ruộng đẩy nắp hé ra. Trưa cả hai 1,0 m nên cân bằng, nắp buông theo trọng lượng. Tối sông 1,4 m > ruộng 0,8 m nên nắp bị ép đóng.',
              'In the morning 1.2 m > 0.9 m opens the flap. At noon 1.0 m equals 1.0 m so the flap hangs still by its weight. In the evening 1.4 m > 0.8 m presses it shut.'),
            { svg: figP1, alt: q('Bảng độ sâu nước so với đáy ống: sáng 1,2 m và 0,9 m; trưa 1,0 m và 1,0 m; tối 0,8 m và 1,4 m cùng dấu hỏi.', 'Table of water depths: morning 1.2 m and 0.9 m; noon 1.0 m and 1.0 m; evening 0.8 m and 1.4 m, with a question mark.') }),
          mc('p8tg-p2', 'find-error',
            q('Giả sử bạn Tín nói: "Sông rộng hơn ruộng nhiều lần nên nước sông lúc nào cũng đẩy mạnh hơn, nắp chẳng bao giờ mở." Tín nhầm ở đâu?',
              'Suppose Tin says: "The river is many times wider than the field, so river water always pushes harder and the flap never opens." Where is Tin wrong?'),
            [
              [q('Tín quên rằng nước sông chảy xuôi nên không tạo áp suất lên nắp ở bờ', 'Tin forgot flowing river water puts no pressure on bank gates'),
                q('Nước sông đang chảy có còn ép vào bờ và vào mặt nắp cống không?', 'Does flowing river water still press against banks and flap faces?')],
              [q('Tín nhầm chiều treo, vì nắp cống ruộng phải treo ở phía trong ruộng mới mở', 'Tin mixed up sides, since field flaps must hang on the field side'),
                q('Nếu treo nắp phía ruộng thì khi nước sông dâng cao, nắp sẽ mở hay đóng?', 'If hung on the field side, would rising river water push it shut or open?')],
              [q('Tín quên nước ruộng có bùn nặng hơn nước sông nên nước ruộng luôn thắng', 'Tin forgot muddy field water is heavier and always beats the river'),
                q('Nếu nước ruộng luôn thắng thì lúc triều lên cao, nắp có đóng chặn sông được không?', 'If field water always won, could the flap shut at high tide?')],
              [q('Tín nhầm độ rộng với độ sâu; áp suất tại nắp chỉ phụ thuộc mực nước cao thấp', 'Tin confused width with depth; pressure depends only on water height'),
                q('Sông rộng đến đâu mà mực nước tụt thấp hơn ruộng thì áp lực phía sông vẫn nhỏ hơn phía ruộng.', 'No matter how wide the river is, when its level drops below the field its force is smaller.'), true]
            ],
            q('Áp suất chất lỏng tăng theo độ sâu, không phụ thuộc sông rộng hay hẹp. Khi nước ròng sông thấp hơn ruộng, phía ruộng đẩy mạnh hơn làm nắp mở.',
              'Liquid pressure grows with depth, not river width. At ebb tide the river sits lower than the field, so field-side force opens the flap.'),
            { svg: figP2, alt: q('Sông bên phải rất rộng nhưng mực nước thấp hơn ruộng bên trái, nắp phía sông và dấu hỏi về câu nói của Tín.', 'Very wide river on the right sits lower than the field on the left, with a question mark on Tin’s claim.') }),
          mc('p8tg-p3', 'what-if',
            q('Giả sử lúc nước ròng có một nhánh cây mắc vào mép dưới nắp cống. Đêm ấy nước lớn và hơi mặn. Sáng ra ruộng thế nào?',
              'Suppose at ebb tide a branch wedges under the bottom of the flap. That night a slightly brackish high tide arrives. What happens to the field by morning?'),
            [
              [q('Ruộng vẫn khô như cũ, vì nhánh cây nhỏ không cản nổi lực ép nước triều', 'The field stays just as dry, as a small branch cannot resist tide pressure'),
                q('Khi nhánh cây cứng kẹt ngay mép dưới, tấm nắp có ép kín quanh vành ống được không?', 'With a hard branch stuck at the bottom rim, can the flap seat flush?')],
              [q('Nước sông hơi mặn theo khe hở quanh mép nắp tràn vào ruộng suốt đêm', 'Slightly brackish river water leaks through the rim gap into the field'),
                q('Chỉ một khe hở ở mép nắp khi sông cao hơn ruộng là đủ cho nước triều chảy ngược vào ruộng.', 'Even a rim gap while the river sits higher lets brackish tidewater flow into the field.'), true],
              [q('Nhánh cây bị nước triều đẩy trôi ra giữa sông nên nắp tự đóng kín ngay', 'Rising tide pushes the branch out to mid-river so the flap shuts tight'),
                q('Lúc triều lên, dòng nước đẩy hướng vào trong ống hay kéo ra ngoài sông?', 'At high tide, does water push into the pipe or pull out to the river?')],
              [q('Nước ruộng lại chảy thêm ra sông vì nắp đang bị kênh hở thông hai bên', 'More field water drains out because the propped flap connects both sides'),
                q('Khi hai bên thông nhau, nước chảy từ bên thấp sang cao hay từ bên cao sang thấp?', 'When both sides connect, does water flow from lower to higher or higher to lower?')]
            ],
            q('Nhánh cây chèn khiến nắp không ép kín vành ống. Đêm nước lớn mực sông cao hơn ruộng nên nước hơi mặn theo khe hở chảy ngược vào ruộng.',
              'The wedged branch stops the flap from seating. Since the river is higher at night, brackish water leaks through the gap into the field.'),
            { svg: figP3, alt: q('Đêm nước lớn hơi mặn, nhánh cây mắc dưới mép nắp làm hở khe kèm dấu hỏi sáng ra ruộng thế nào.', 'Night high brackish tide with a branch wedged under the flap leaving a gap, with a question mark.') }),
          {
            id: 'p8tg-p4', type: 'numeric', kind: 'compute',
            prompt: q(
              'Giả sử nắp đứng 2 m² chìm hẳn. Ruộng cao hơn đỉnh nắp 0,9 m, sông cao hơn 0,75 m. Chênh áp suất bằng lớp nước chênh (10 000 N/m³). Lực đẩy phần hơn là bao nhiêu N?',
              'Suppose a vertical flat 2 m² flap is fully submerged. Field water is 0.9 m above its top, river water 0.75 m. Pressure difference equals the extra water layer (10 000 N/m³). What is the net force in N?'
            ),
            figure: { svg: figP4, alt: q('Nắp đứng 2 m² chìm hẳn dưới nước, ruộng cao hơn đỉnh nắp 0,9 m, sông 0,75 m, hỏi lực đẩy phần hơn bằng bao nhiêu N.', 'Vertical 2 m² flap fully submerged, field 0.9 m above top and river 0.75 m, asking net force in N.') },
            answer: 3000, tolerance: 0, unit: q('N', 'N'),
            commonErrors: [
              { value: 1500, feedback: q('Con mới tính chênh áp suất lên 1 m², còn thiếu nhân diện tích 2 m² của tấm nắp.', 'You found pressure difference per 1 m² only; multiply by the 2 m² flap area.') },
              { value: 18000, feedback: q('Con tính riêng lực phía ruộng mà quên trừ phần nước phía sông đẩy ngược lại.', 'You computed the field side alone and forgot to subtract the opposing river side.') },
              { value: 33000, feedback: q('Nước hai bên đẩy ngược chiều nhau vào hai mặt nắp, không cộng hai mực nước lại.', 'Water on both sides pushes in opposite directions; do not add the two heights.') }
            ],
            wrongFeedback: q('Kiểm lại ba bước: tìm độ chênh mực nước, tính chênh áp suất lên 1 m², rồi nhân diện tích nắp.', 'Recheck three steps: water-level difference, pressure difference per 1 m², then multiply by flap area.'),
            hint: q('Lấy mực nước ruộng trừ mực nước sông ra độ chênh, nhân trọng lượng riêng của nước, rồi nhân diện tích nắp.', 'Subtract river height from field height, multiply by water weight density, then multiply by flap area.'),
            explain: q('Độ chênh mực nước là 0,9 − 0,75 = 0,15 m. Chênh áp suất là 10 000 · 0,15 = 1 500 N/m². Lực đẩy phần hơn lên nắp 2 m² là 1 500 · 2 = 3 000 N.',
              'Level difference is 0.9 − 0.75 = 0.15 m. Pressure difference is 10 000 · 0.15 = 1 500 N/m². Net force on 2 m² is 1 500 · 2 = 3 000 N.')
          },
          {
            id: 'p8tg-p5', type: 'order', kind: 'explain',
            prompt: q(
              'Con xếp đúng 5 chặng của một vòng triều, bắt đầu từ lúc nước triều bắt đầu rút.',
              'Put the 5 stages of one tidal cycle in order, starting as the tide begins to ebb.'
            ),
            figure: { svg: figP5, alt: q('Năm ô số trống đánh số 1, 2, 3, 4, 5 nối bằng mũi tên cho câu sắp xếp vòng triều.', 'Five empty numbered boxes 1 to 5 linked by arrows for ordering a tidal cycle.') },
            items: [
              { text: q('Triều bắt đầu rút, mực nước sông hạ dần', 'The tide starts to ebb and the river level drops') },
              { text: q('Mực nước ruộng trở thành bên cao hơn', 'The field water becomes the higher side') },
              { text: q('Nắp hé về phía sông, nước ruộng chảy ra', 'The flap swings open toward the river and field water drains') },
              { text: q('Triều lên, mực nước sông vượt mực nước ruộng', 'The tide rises and the river passes the field level') },
              { text: q('Nắp áp sát miệng ống, chặn nước sông chảy ngược', 'The flap presses shut on the pipe mouth, blocking river backflow') }
            ],
            wrongFeedback: q('Chưa đúng trình tự. Ở mỗi nửa vòng nước ròng và nước lớn, mực nước đổi trước hay nắp đổi trước?', 'Not quite in order. In both the ebb and flood halves, does water height change before the flap moves?'),
            hint: q('Bắt đầu từ lúc mực sông hạ xuống, rồi theo từng bước nước đổi trước, nắp phản ứng theo sau.', 'Start as the river drops, keeping water-level change ahead of flap motion at each step.'),
            explain: q('Triều rút làm mực sông hạ xuống thấp hơn ruộng nên nắp hé xả nước; sau đó triều lên vượt mực ruộng làm nắp áp sát miệng ống.',
              'Ebb tide drops the river below the field so the flap opens to drain; rising tide then passes the field and presses the flap shut.')
          },
          mc('p8tg-p6', 'real-world',
            q('Bảng bốn kiểu nắp giả sử cùng cỡ ống: cần nắp hé khi chênh không quá 8 cm và rò không quá 5 lít mỗi phút khi đóng. Chọn kiểu nào?',
              'Table of four supposed flaps for the same pipe: it must open at 8 cm difference or less and leak 5 L/min or less when shut. Which type fits?'),
            [
              [q('Kiểu A, vì chỉ cần chênh 4 cm đã bắt đầu hé, thoát nước sớm nhất', 'Type A, opening at only 4 cm difference so it drains earliest'),
                q('Kiểu A đạt mức chênh mở, nhưng lượng nước rò 30 lít mỗi phút khi đóng có đạt không?', 'Type A passes the opening difference, yet does 30 L/min leak rate meet the limit?')],
              [q('Kiểu B, vì khi đóng chỉ rò 2 lít mỗi phút, chắn nước tốt nhất', 'Type B, leaking only 2 L/min when shut for the tightest seal'),
                q('Kiểu B rò ít thật, nhưng cần chênh tới 15 cm mới hé có đạt mốc đầu không?', 'Type B leaks little, yet does needing 15 cm to open pass the first rule?')],
              [q('Kiểu C, vì chênh 5 cm đã hé và khi đóng chỉ rò 3 lít mỗi phút', 'Type C, opening at 5 cm and leaking only 3 L/min'),
                q('Kiểu C đạt cả hai điều kiện: 5 cm (≤ 8 cm) và 3 lít mỗi phút (≤ 5 lít mỗi phút).', 'Type C meets both limits: 5 cm (≤ 8 cm) and 3 L/min (≤ 5 L/min).'), true],
              [q('Kiểu D, vì cả hai số 12 cm và 25 lít mỗi phút đều ở mức giữa', 'Type D, with both 12 cm and 25 L/min near the middle'),
                q('So cả hai số của kiểu D với mốc 8 cm và 5 lít mỗi phút xem có đạt mốc nào không?', 'Compare both numbers of Type D against 8 cm and 5 L/min — does either pass?')]
            ],
            q('Chỉ kiểu C đạt cả hai điều kiện: chênh 5 cm (≤ 8 cm) và rò 3 lít/phút (≤ 5 lít/phút). A rò quá mức (30), B cần chênh quá lớn (15), D trượt cả hai.',
              'Only Type C meets both limits: 5 cm (≤ 8 cm) and 3 L/min (≤ 5 L/min). A leaks too much (30), B needs too much head (15), and D misses both.'),
            { svg: figP6, alt: q('Bảng bốn kiểu nắp giả sử A, B, C, D: A 4 cm và 30 lít; B 15 cm và 2 lít; C 5 cm và 3 lít; D 12 cm và 25 lít.', 'Table of four supposed flaps: A 4 cm, 30 L; B 15 cm, 2 L; C 5 cm, 3 L; D 12 cm, 25 L.') })
        ]
      },

      apply: {
        intro: q(
          'Ba tình huống giả sử về hai ruộng cạnh nhau, hộp nhựa hai ngăn và giải thích cho em nhỏ.',
          'Three supposed situations about two neighbouring fields, a two-chamber box test, and explaining to a younger sibling.'
        ),
        questions: [
          mc('p8tg-a1', 'real-world',
            q('Giả sử hai ruộng cạnh nhau có hai cống giống nhau. Sáng nay ruộng trái dâng thêm một gang và hơi lợ, ruộng phải như cũ. Nghi gì trước và kiểm sao?',
              'Suppose two neighbouring fields have identical gates. Today the left field rose a handspan and tastes brackish; the right is unchanged. What to suspect and check?'),
            [
              [q('Nghi nắp trái kẹt hở; đợi nước ròng, nhờ người lớn kiểm tra mép nắp', 'Suspect the left flap jammed open; an adult checks its rim at ebb'),
                q('Cùng con nước mà chỉ ruộng trái vào nước lợ nên ưu tiên kiểm mép nắp trái lúc nước ròng an toàn.', 'Same tide yet only the left took brackish water, so an adult should check its rim safely at ebb.'), true],
              [q('Nghi sông bên trái mặn hơn; lội xuống miệng cống đo ngay lúc nước lớn', 'Suspect the river is saltier there; wade to the gate at high tide'),
                q('Hai cống sát nhau chung khúc sông, và lội gần miệng cống lúc nước lớn có an toàn không?', 'Both gates share the same river stretch, and is wading near a gate at high tide safe?')],
              [q('Nghi nắp phải kẹt đóng; nhờ người lớn tháo nắp phải cho hai ruộng bằng nhau', 'Suspect the right flap jammed shut; remove it to match both fields'),
                q('Ruộng phải không vào nước lợ là nắp phải đang chắn triều tốt hay đang hỏng?', 'Keeping brackish water out means the right flap is working well or broken?')],
              [q('Nghi đêm qua mưa riêng trên ruộng trái; bỏ qua không cần xem cống', 'Suspect rain fell only on the left field; skip checking the gate'),
                q('Nước mưa có làm nước trong ruộng trở nên hơi lợ không?', 'Would rainwater make field water taste slightly brackish?')]
            ],
            q('Cùng một con triều mà chỉ ruộng trái dâng và hơi lợ là dấu hiệu nắp trái bị kẹt hở. Cần đợi nước ròng cho an toàn để người lớn kiểm tra và dọn mép nắp.',
              'Only the left field rose and turned brackish under the same tide, pointing to a propped flap. Wait for ebb tide so an adult can safely inspect and clear the rim.'),
            { svg: figA1, alt: q('Trái là ruộng trái dâng thêm một gang và hơi lợ; phải là ruộng phải như cũ kèm dấu hỏi.', 'Left field rose a handspan and turned brackish; right field unchanged, with a question mark.') }),
          mc('p8tg-a2', 'real-world',
            q('Giả sử con có hộp nhựa hai ngăn, vách giữa đục lỗ và nắp nhựa mỏng treo băng keo. Muốn thử nắp nặng hơn có cần chênh nhiều nước hơn không, làm sao công bằng?',
              'Suppose you have a two-chamber plastic box with a divider hole and taped plastic flap. How do you test fairly if a heavier flap needs a bigger water difference?'),
            [
              [q('Dán thêm xu lên nắp rồi cắt lỗ rộng gấp đôi ở lần thử thứ hai', 'Tape coins on the flap and double the hole width on the second run'),
                q('Vừa thêm xu vừa đổi cỡ lỗ cùng lúc thì sao biết kết quả đổi do khối lượng nắp?', 'Changing both coin weight and hole size makes it impossible to tell which caused the change.')],
              [q('Đổ thật mạnh một gáo nước từ trên cao xuống ngăn đầu xem nắp có bung', 'Dump a scoop hard from high above into side one to see if it pops'),
                q('Đổ ào từ trên cao tạo sóng mạnh nên có đọc chính xác độ chênh khi nắp vừa hé không?', 'Splashing from high above makes waves — can you read the exact opening difference?')],
              [q('Dùng hai hộp nhựa khác cỡ với hai nắp khác nhau rồi đo một lần duy nhất', 'Use two different-sized boxes with different flaps for a single run'),
                q('Đổi cả hộp lẫn nắp và chỉ đo một lần có giữ công bằng và tin cậy không?', 'Changing both box and flap and running once — is that fair or reliable?')],
              [q('Giữ hộp, lỗ, nắp, mực bên kia; chỉ thêm xu, đổ chậm, đo chênh, lặp lại', 'Keep box, hole, flap, far level fixed; add coins, pour slowly, repeat'),
                q('Chỉ đổi khối lượng nắp bằng xu, rót chậm tránh sóng và lặp vài lần giúp phép thử công bằng.', 'Varying only coin weight, pouring slowly to avoid waves, and repeating keeps the test fair.'), true]
            ],
            q('Giữ nguyên hộp, lỗ, cỡ nắp và mực nước ngăn bên kia; chỉ dán thêm đồng xu vào nắp, đổ nước từ từ, đo độ chênh khi nắp vừa hé và lặp lại nhiều lần.',
              'Keep box, hole, flap size and far-side level unchanged; vary only taped coins, pour slowly, measure the difference when it cracks open, and repeat.'),
            { svg: figA2, alt: q('Hộp nhựa hai ngăn có vách giữa đục lỗ, nắp mỏng và đồng xu cùng dấu hỏi cách thử công bằng.', 'Two-chamber plastic box with divider hole, thin flap and coins plus a question mark on running a fair test.') }),
          {
            id: 'p8tg-a3', type: 'open', kind: 'explain',
            prompt: q(
              'Em nhỏ nhìn cống ruộng rồi hỏi: "Ai ra đóng cống lúc nửa đêm vậy?" Con giải thích thế nào cho em hiểu?',
              'A younger sibling looks at the field gate and asks: "Who went out to shut the gate at midnight?" How do you explain it?'
            ),
            figure: { svg: figA3, alt: q('Khung trung tính có câu hỏi của em nhỏ Ai ra đóng cống lúc nửa đêm vậy cùng dấu hỏi.', 'Neutral frame with a younger sibling’s question Who went out to shut the gate at midnight plus a question mark.') },
            points: [
              q('Nói rõ không có ai canh hay mô tơ; nắp treo bản lề ở miệng ống phía sông.', 'State there is no watchman or motor; the flap hangs on a river-side hinge.'),
              q('Nêu nửa đêm triều lên, nước sông cao hơn tự đẩy mạnh ép sát nắp đóng lại.', 'Say at midnight high tide, higher river water pushes harder and presses it shut.'),
              q('Nêu khi nước ròng, nước ruộng cao hơn lại tự đẩy nắp hé ra phía sông.', 'Say at ebb tide, higher field water pushes the flap open toward the river.')
            ],
            model: q(
              'Không ai ra đóng đâu em. Ngoài miệng ống phía sông có tấm nắp treo bản lề. Nửa đêm triều lên, nước sông cao hơn nên tự đẩy mạnh ép sát nắp đóng lại. Sáng nước ròng, nước ruộng cao hơn lại tự đẩy nắp hé ra phía sông cho nước thoát.',
              'Nobody went out! On the river end of the pipe hangs a hinged flap. At midnight high tide, higher river water pushes harder and presses the flap shut. At ebb tide, higher field water pushes the flap open toward the river so the field drains.'
            ),
            explain: q('Giải thích ngắn cho em thấy nắp treo phía sông và chính sự thay đổi mực nước giữa sông với ruộng tự đẩy nắp đóng lúc triều lên, mở lúc nước ròng.',
              'A clear reply shows the river-side hinged flap and how changing water levels between river and field shut it at high tide and open it at ebb tide.')
          }
        ],
        mission: q(
          'Nhiệm vụ ở nhà: trong thau nước, lấy một ống lõi nhựa hoặc chai nhựa cắt hai đầu (nhờ người lớn cắt), dán miếng nhựa mỏng làm nắp ở một miệng (chỉ dán mép trên). Đổ nước lần lượt từ hai phía xem lúc nào nắp hé; vẽ 2 hình có hai mực nước và viết 2 câu giải thích.',
          'At-home task: in a water basin, take a plastic core tube or a bottle with both ends cut off (ask an adult to cut), tape a thin plastic flap at one mouth (top edge only). Pour water from each side in turn to see when it opens; draw 2 pictures with both water levels and write 2 sentences.'
        )
      },

      review: {
        cards: [
          { id: 'p8tg-r1', front: q('Nắp cống ruộng treo ở miệng ống phía nào và mở theo chiều nào?', 'Which side of the pipe does the field flap hang on, and which way does it open?'),
            back: q('Treo bằng bản lề ở mép trên miệng ống phía sông; vành ống chặn lại nên nắp chỉ xoay mở ra phía sông.', 'Hung by a top hinge on the river-side mouth; the pipe rim stops it so it swings outward only toward the river.') },
          { id: 'p8tg-r2', front: q('Yếu tố nào quyết định nắp cống tự mở hay tự đóng?', 'What decides whether the flap gate opens or shuts on its own?'),
            back: q('Độ chênh mực nước giữa ruộng và sông. Áp suất chất lỏng tăng theo độ sâu nên bên cao hơn đẩy mạnh hơn, không phụ thuộc rộng hay hẹp.', 'The water-level difference between field and river. Liquid pressure grows with depth, so the higher side pushes harder regardless of width.') },
          { id: 'p8tg-r3', front: q('Khi mực nước ruộng và sông bằng nhau thì nắp cống ra sao?', 'What happens to the flap when field and river water levels are equal?'),
            back: q('Áp lực lên hai mặt nắp cân bằng nhau nên nước không chảy và nắp buông thẳng theo trọng lượng của nó.', 'Forces on both faces balance, so no water flows and the flap hangs straight down by its weight.') },
          { id: 'p8tg-r4', front: q('Vì sao nắp quá nặng hoặc bản lề gỉ làm ruộng thoát nước chậm?', 'Why do an overly heavy flap or rusty hinge slow down drainage?'),
            back: q('Nước ruộng phải tạo tác dụng làm quay đủ thắng trọng lượng nắp và ma sát bản lề nên nắp hé muộn và mở hẹp hơn.', 'Field water must create enough turning effect to beat flap weight and hinge friction, so the flap opens late and narrower.') },
          { id: 'p8tg-r5', front: q('Mặt trái và lưu ý an toàn của cống nắp tự động là gì?', 'What are a trade-off and safety rule for automatic flap gates?'),
            back: q('Mùa khô muốn lấy nước vào ruộng phải kéo giữ nắp mở, cá tôm khó qua; miệng cống hút nước mạnh và bờ trơn nên trẻ không lại gần hay tắm gần cống.', 'Dry-season intake needs holding the flap open and fish struggle to pass; culvert mouths pull hard with slick banks, so children stay away.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
