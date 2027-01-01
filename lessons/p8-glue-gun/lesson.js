/* Lesson: p8-glue-gun — Súng bắn keo: thanh keo cứng ngắc sao chảy ra rồi lại cứng? /
 * The glue gun: how does a hard stick flow out, then set hard again?:
 * dòng điện chạy qua một miếng nhỏ trong súng làm miếng đó nóng lên (tác dụng nhiệt của dòng điện);
 * miếng đốt áp sát ống nhôm (nhôm dẫn nhiệt tốt nên cả ống nóng theo); đầu thanh keo nằm trong ống
 * nhôm nhận nhiệt, nóng chảy từ rắn thành lỏng sệt; bóp cò thì phần thanh keo còn cứng phía sau bị
 * đẩy tới, ép phần keo lỏng chui qua lỗ nhỏ ở đầu súng; giọt keo nóng truyền nhiệt cho tờ bìa và
 * không khí, nguội dần rồi đông đặc lại, giữ chặt hai món đồ; số thật có nguồn: loại keo thường
 * chạy ở khoảng 195 °C, loại nguội hơn chạy ở khoảng 130 °C; cắm điện đợi 5 tới 7 phút súng mới đủ
 * nóng; an toàn: đầu súng và keo rất nóng, gây bỏng; súng để người lớn cầm, rút điện rồi vẫn dựng
 * trên giá đợi nguội (bài mở rộng phần Năng lượng nhiệt và Truyền nhiệt, KHTN 8).
 *
 * Kĩ năng đo:
 * - p8-nd-why: p8nd-c1 p8nd-p1 p8nd-p2 p8nd-p3 p8nd-a1
 * - p8-nd-act: p8nd-c2 p8nd-p4 p8nd-p5 p8nd-p6 p8nd-a2 p8nd-a3
 *
 * Nguồn tham khảo (đọc ngày 2026-12-31; các mục ghi [trích] chỉ đọc đoạn trích đã kiểm chứng):
 * - Tài liệu kĩ thuật về súng và keo nóng chảy,
 *   https://www.techsil.co.uk/media/wysiwyg/TECHSiL_Images/TECHSiL_PDFs/techsil_hot_melt_brochure.pdf
 *   [trích]: đa số keo chạy ở khoảng 195 °C, loại nhiệt độ thấp chạy ở khoảng 130 °C; ép hai món
 *   lại thì nhiệt truyền mau vào vật dán khiến keo rắn lại; nhiệt độ vật dán làm đổi thời gian dẻo.
 * - Tờ dữ liệu súng TEC 250, https://docs.rs-online.com/48da/0900766b80b2048a.pdf [trích]:
 *   cần đợi khoảng 5 tới 7 phút sau khi cắm điện để súng đủ nóng.
 * - Tờ hướng dẫn sử dụng súng cầm tay (2022),
 *   https://www.bosch-professional.com/binary/manualsmedia/o398254v21_160992A87T_202209.pdf
 *   [trích]: keo và đầu súng nóng tới khoảng 200 °C, dễ gây bỏng; vật làm keo nguội mau nên làm ấm.
 * - Bühnen, https://www.youtube.com/watch?v=inoeS_DFURw [đọc trọn lời thoại, tiếng Anh, 71 giây]:
 *   mặt cắt bên trong súng cho thấy cò đẩy thanh keo cứng phía sau ép keo lỏng ra đầu súng.
 * - Kênh MẸO, https://www.youtube.com/watch?v=EendbDOK2z8 [đọc trọn lời thoại, tiếng Việt]:
 *   giải thích thanh keo cứng ở đuôi đẩy keo nóng phía trước; ghi chú xem cùng người lớn, không làm theo.
 *
 * Quy ước số liệu: bài toán 40 J/giây, thoát 1/4, cần 5 400 J ở p8nd-p4, bảng bốn loại keo A–D ở
 * p8nd-p6 (130 tới 195 °C, 8 tới 40 giây), hai cây súng ở p8nd-a1, thí nghiệm dán bìa và gỗ ở
 * p8nd-a2, và giọt keo mẫu 30 giây ở trò 1 đều là giả sử (ghi rõ trên màn hình). */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card;

  var INK = '#0f172a', RED = '#dc2626', BLUE = '#1d4ed8', GREEN = '#15803d', LINE = '#334155',
    SURF = '#0284c7', AMBER = '#d97706', ORANGE = '#ea580c', SLATE = '#64748b',
    SHELL = '#cbd5e1', ALU = '#475569', STICK = '#f8fafc',
    SKY = '#f1f5f9', IRON = '#64748b', WOOD = '#b45309', MELT = '#fde047', CARD_BR = '#c28b5b';

  function path(d, stroke, w, extra) {
    return '<path d="' + d + '" fill="none" stroke="' + (stroke || LINE) + '" stroke-width="' + (w || 2) + '"' + (extra || '') + '/>';
  }
  function rect(x, y, w, h, fill, stroke, sw, rx, extra) {
    return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '"' +
      (rx ? ' rx="' + rx + '"' : '') +
      ' fill="' + (fill || 'none') + '"' +
      (stroke ? ' stroke="' + stroke + '" stroke-width="' + (sw || 1.6) + '"' : '') +
      (extra || '') + '/>';
  }
  function dot(cx, cy, r, fill, stroke, sw) {
    return '<circle cx="' + cx + '" cy="' + cy + '" r="' + r + '" fill="' + (fill || INK) + '"' +
      (stroke ? ' stroke="' + stroke + '" stroke-width="' + (sw || 1.4) + '"' : '') + '/>';
  }
  function oval(cx, cy, rx, ry, fill, stroke, rot) {
    return '<ellipse cx="' + cx + '" cy="' + cy + '" rx="' + rx + '" ry="' + ry + '"' +
      ' fill="' + (fill || 'none') + '"' +
      (stroke ? ' stroke="' + stroke + '" stroke-width="1.5"' : '') +
      (rot ? ' transform="rotate(' + rot + ' ' + cx + ' ' + cy + ')"' : '') + '/>';
  }
  function glueGun(ox, oy, sc, opt) {
    opt = opt || {};
    var p = '<path d="M24,18 H134 Q146,18 148,30 L150,48 Q148,58 136,58 H82 L70,104 Q66,112 56,112 H38 Q30,112 32,102 L44,58 H24 Q14,58 14,48 V28 Q14,18 24,18 Z"' +
      ' fill="' + SHELL + '" stroke="' + LINE + '" stroke-width="2" stroke-linejoin="round"/>' +
      rect(88, 25, 52, 24, ALU, LINE, 1.8, 4) +
      '<path d="M140,29 L164,34 V40 L140,45 Z" fill="' + ALU + '" stroke="' + LINE + '" stroke-width="1.8" stroke-linejoin="round"/>' +
      rect(98, 49, 30, 10, ORANGE, '#9a3412', 1.6, 2) +
      rect(-16, 31, 112, 12, STICK, SLATE, 1.6, 4);
    if (!opt.cold) p += rect(96, 31, 44, 12, MELT, AMBER, 1.2, 3);
    var trShift = opt.squeeze ? -8 : 0;
    p += '<path d="M' + (82 + trShift) + ',58 L' + (74 + trShift) + ',84 Q' + (72 + trShift) + ',90 ' + (79 + trShift) + ',90 L' + (86 + trShift) + ',90 L' + (94 + trShift) + ',58 Z"' +
      ' fill="' + INK + '" stroke="' + INK + '" stroke-width="1.4" stroke-linejoin="round"/>';
    if (opt.stand) p += path('M112,58 L128,108 H100', SLATE, 3, ' stroke-linecap="round" stroke-linejoin="round"');
    if (opt.drop) p += oval(172, 42, 7, 5, MELT, AMBER);
    if (opt.heatArrows) p += S.arrow(113, 49, 113, 39, RED, 2.6) + S.arrow(102, 23, 126, 23, RED, 2.4);
    if (opt.cord) p += path('M46,112 Q42,126 24,126', INK, 3, ' stroke-linecap="round"');
    return '<g transform="translate(' + ox + ' ' + oy + ') scale(' + sc + ')">' + p + '</g>';
  }
  function boardStrip(x, y, w, h, fill) {
    return rect(x, y, w, h, fill || CARD_BR, '#78350f', 1.8, 4);
  }
  function glueDrop(cx, cy, r, state) {
    var fill = state === 'set' ? '#e2e8f0' : (state === 'hot' ? '#fde047' : '#fef08a');
    var stroke = state === 'set' ? SLATE : AMBER;
    return oval(cx, cy, r * 1.35, r * 0.72, fill, stroke);
  }
  function checkMark(cx, cy) {
    return path('M' + (cx - 8) + ',' + cy + ' L' + (cx - 2) + ',' + (cy + 6) + ' L' + (cx + 10) + ',' + (cy - 7), GREEN, 3, ' stroke-linecap="round" stroke-linejoin="round"');
  }
  function crossMark(cx, cy, r) {
    var d = r || 7;
    return path('M' + (cx - d) + ',' + (cy - d) + ' L' + (cx + d) + ',' + (cy + d) +
      ' M' + (cx + d) + ',' + (cy - d) + ' L' + (cx - d) + ',' + (cy + d), RED, 2.8, ' stroke-linecap="round"');
  }

  function nbVi(s) {
    return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')
      .replace(/(\d) (giây|phút|lần|giọt|câu|°C|J|cm|m|gang)(?![a-zà-ỹ²³])/g, '$1\u00a0$2');
  }
  function nbEn(s) {
    return s.replace(/(\d) (s|sec|seconds?|minutes?|min|times|drops?|cases?|°C|J|cm|m)(?![a-z²³])/g, '$1\u00a0$2');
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

  /* ---------- hook figure: cutaway gun with hard stick -> melted drop -> ? ---------- */
  var figHook = card(
    rect(16, 20, 178, 148, SKY, LINE, 2, 10) +
    glueGun(32, 34, 0.82, { drop: true, cord: true }) +
    boardStrip(138, 126, 48, 16) +
    go(200, 94, 228, 94, SURF, 5) +
    rect(236, 28, 148, 132, '#f8fafc', SLATE, 2, 12, ' stroke-dasharray="6 4"') +
    same(310, 110, '?', RED, 40) +
    lab(105, 202, 'keo chảy, cứng', 'flows, sets', BLUE) +
    lab(310, 202, 'vì sao thế?', 'why so?', RED),
    238
  );

  /* ---------- learning part 1: electric heat, aluminium tube, trigger push, cool & set ---------- */
  var figElectricHeat = card(
    rect(16, 22, 368, 148, SKY, LINE, 2, 10) +
    glueGun(96, 26, 1.06, { heatArrows: true, cord: true }) +
    lab(200, 212, 'dòng điện làm nóng miếng đốt', 'current heats the heater block', RED),
    252
  );

  var figAluMelt = card(
    rect(16, 22, 168, 148, SKY, LINE, 2, 10) +
    glueGun(24, 34, 0.82, { heatArrows: true }) +
    path('M200,16 V174', '#cbd5e1', 2) +
    rect(216, 22, 168, 148, '#fefce8', AMBER, 2, 10) +
    /* Close-up of aluminium tube with solid stick turning into liquid glue */
    rect(230, 56, 140, 56, '#475569', LINE, 2, 6) +
    rect(224, 68, 66, 32, '#f8fafc', SLATE, 1.6, 4) +
    rect(290, 68, 76, 32, MELT, AMBER, 1.4, 4) +
    S.arrow(298, 42, 298, 58, RED, 3) +
    S.arrow(328, 42, 328, 58, RED, 3) +
    lab(100, 212, 'ống nhôm nóng', 'hot alu tube', ORANGE) +
    lab(300, 212, 'đầu keo chảy', 'tip melts', AMBER),
    252
  );

  var figTriggerPush = card(
    rect(16, 22, 368, 148, SKY, LINE, 2, 10) +
    glueGun(94, 28, 1.02, { squeeze: true, drop: true }) +
    S.arrow(68, 64, 114, 64, BLUE, 4) +
    lab(200, 212, 'cò đẩy thanh ép keo lỏng', 'trigger squeezes melt', BLUE),
    252
  );

  var figCoolSet = card(
    rect(16, 22, 168, 148, SKY, LINE, 2, 10) +
    boardStrip(30, 118, 140, 24) +
    glueDrop(100, 112, 18, 'hot') +
    S.arrow(100, 92, 100, 62, RED, 3) +
    S.arrow(100, 122, 100, 148, RED, 3) +
    path('M200,16 V174', '#cbd5e1', 2) +
    rect(216, 22, 168, 148, '#f0fdf4', GREEN, 2, 10) +
    boardStrip(230, 118, 140, 24) +
    glueDrop(300, 112, 18, 'set') +
    checkMark(354, 52) +
    lab(100, 212, 'toả nhiệt ra', 'heat leaves', RED) +
    lab(300, 212, 'nguội, cứng', 'cools, sets', GREEN),
    252
  );

  /* ---------- learning part 2: figRealNum (exact layout), wait warm, safe use ---------- */
  var figRealNum = card(
    lab(200, 34, 'Số đo từ tài liệu kĩ thuật', 'From technical guides', BLUE) +
    rect(14, 62, 372, 58, '#fee2e2', RED, 2, 10) +
    lab(200, 86, 'Keo: ~195 °C / ~130 °C', 'Glue: ~195 / ~130 °C', INK) +
    rect(14, 132, 372, 58, '#e0f2fe', SURF, 2, 10) +
    lab(200, 154, 'Đợi 5–7 phút đủ nóng', 'Wait 5–7 min to heat', INK),
    208
  );

  var figConductors = card(
    rect(16, 22, 168, 148, '#fef2f2', RED, 2, 10) +
    rect(46, 68, 108, 34, '#475569', LINE, 2, 6) +
    S.arrow(58, 52, 142, 52, RED, 3.2) +
    path('M200,16 V174', '#cbd5e1', 2) +
    rect(216, 22, 168, 148, '#f0fdf4', GREEN, 2, 10) +
    rect(246, 68, 108, 34, '#cbd5e1', LINE, 2, 6) +
    crossMark(300, 48, 7) +
    lab(100, 212, 'nhôm dẫn tốt', 'alu conducts', RED) +
    lab(300, 212, 'nhựa dẫn kém', 'plastic slows', GREEN),
    252
  );

  var figSafeStand = card(
    rect(16, 22, 368, 148, '#f0fdf4', GREEN, 2, 10) +
    glueGun(126, 24, 0.96, { stand: true }) +
    path('M64,132 H336', '#78350f', 3.5) +
    lab(200, 212, 'người lớn cầm, dựng giá', 'adult holds, on stand', GREEN),
    252
  );

  /* ---------- summary map ---------- */
  var figSummary = card(
    rect(16, 18, 168, 108, SKY, LINE, 2, 10) +
    glueGun(26, 28, 0.72, { heatArrows: true, drop: true }) +
    rect(216, 18, 168, 108, SKY, LINE, 2, 10) +
    boardStrip(236, 86, 128, 20) +
    glueDrop(300, 80, 14, 'set') +
    path('M200,140 V266', '#cbd5e1', 2) +
    lab(100, 168, 'điện đốt nóng', 'electric heat', RED) +
    lab(300, 168, 'nguội, cứng', 'cools, sets', GREEN) +
    lab(100, 228, 'nhôm dẫn tốt', 'alu conducts', BLUE) +
    lab(300, 228, 'để người lớn', 'adults only', AMBER),
    274
  );

  /* ---------- question figures (STRICTLY NEUTRAL, NO answers shown!) ---------- */
  /* figC1: wood board vs cold thick iron plate, glue drops on each + ? */
  var figC1 = card(
    rect(16, 22, 214, 144, SKY, LINE, 2, 10) +
    boardStrip(30, 68, 80, 20, WOOD) +
    glueDrop(70, 62, 11, 'set') +
    rect(128, 68, 88, 24, IRON, LINE, 2, 4) +
    glueDrop(172, 62, 11, 'set') +
    lab(70, 122, 'gỗ', 'wood', WOOD) +
    lab(168, 122, 'sắt', 'iron', SLATE) +
    rect(246, 36, 136, 114, '#f8fafc', SLATE, 2, 12, ' stroke-dasharray="6 4"') +
    same(314, 106, '?', RED, 38) +
    lab(200, 208, 'vì sao trên sắt dễ bong?', 'why does iron peel off?', BLUE),
    248
  );

  /* figC2: big drop vs small drop on cardboard + ? */
  var figC2 = card(
    rect(16, 22, 214, 144, SKY, LINE, 2, 10) +
    boardStrip(30, 112, 186, 22) +
    glueDrop(82, 104, 18, 'hot') +
    glueDrop(166, 107, 9, 'hot') +
    lab(82, 64, 'to', 'big', AMBER) +
    lab(166, 64, 'nhỏ', 'small', BLUE) +
    rect(246, 36, 136, 114, '#f8fafc', SLATE, 2, 12, ' stroke-dasharray="6 4"') +
    same(314, 106, '?', RED, 38) +
    lab(200, 208, 'cách đo nào chắc nhất?', 'which test is most reliable?', BLUE),
    248
  );

  /* figP1 (connect): neutral white panel, gun on stand, sensor above vs sensor beside nozzle at equal distance + ? */
  var figP1 = card(
    rect(16, 22, 214, 144, '#ffffff', LINE, 2, 10) +
    glueGun(28, 66, 0.72, { stand: true }) +
    /* position 1: above nozzle */
    oval(146, 44, 16, 9, '#bfdbfe', LINE) +
    path('M146,54 V84', SLATE, 1.6, ' stroke-dasharray="3 3"') +
    /* position 2: beside nozzle */
    oval(206, 92, 9, 16, '#bfdbfe', LINE) +
    path('M156,92 H194', SLATE, 1.6, ' stroke-dasharray="3 3"') +
    rect(246, 36, 136, 114, '#f8fafc', SLATE, 2, 12, ' stroke-dasharray="6 4"') +
    same(314, 106, '?', RED, 38) +
    lab(200, 208, 'trên đầu ấm hơn do đâu?', 'why warmer above tip?', BLUE),
    248
  );

  /* figP2 (find-error): neutral white frame, freshly plugged cold gun being squeezed + ? */
  var figP2 = card(
    rect(16, 22, 214, 144, '#ffffff', LINE, 2, 10) +
    glueGun(42, 34, 0.85, { cold: true, squeeze: true, cord: true }) +
    rect(246, 36, 136, 114, '#f8fafc', SLATE, 2, 12, ' stroke-dasharray="6 4"') +
    same(314, 106, '?', RED, 38) +
    lab(200, 208, 'bóp mạnh ngay có nhanh?', 'does early squeezing help?', RED),
    248
  );

  /* figP3 (what-if): paper cup with glued handle, hot steaming water poured in + ? */
  var figP3 = card(
    rect(16, 22, 214, 144, SKY, LINE, 2, 10) +
    /* Paper cup */
    '<path d="M74,64 L84,144 H146 L156,64 Z" fill="#ffffff" stroke="' + LINE + '" stroke-width="2"/>' +
    /* Hot water level + steam lines */
    '<path d="M77,82 H153 L146,144 H84 Z" fill="#fed7aa" stroke="none"/>' +
    path('M98,56 Q98,42 104,36 M124,56 Q124,42 130,36', SLATE, 2, ' stroke-linecap="round"') +
    /* Glued handle on right */
    path('M154,82 Q188,82 188,108 Q188,132 149,132', CARD_BR, 5, ' stroke-linecap="round"') +
    glueDrop(154, 82, 5, 'set') + glueDrop(150, 132, 5, 'set') +
    rect(246, 36, 136, 114, '#f8fafc', SLATE, 2, 12, ' stroke-dasharray="6 4"') +
    same(314, 106, '?', RED, 38) +
    lab(200, 208, 'rót nước sôi: quai ra sao?', 'boiling water: what happens?', RED),
    248
  );

  /* figP4 (numeric): 4 data tiles + ? box, ZERO answers or intermediates (30, 180, 135, 540, 108) */
  var figP4 = card(
    rect(8, 14, 186, 64, '#fee2e2', RED, 2, 10, ' class="p4-tile"') +
    lab(101, 38, '40 J / giây', '40 J / sec', RED) +
    rect(206, 14, 186, 64, '#fef3c7', AMBER, 2, 10, ' class="p4-tile"') +
    lab(299, 38, 'thoát ra 1/4', '1/4 lost out', AMBER) +
    rect(8, 88, 186, 64, '#e0f2fe', SURF, 2, 10, ' class="p4-tile"') +
    lab(101, 112, 'cần 5 400 J', 'need 5 400 J', BLUE) +
    rect(206, 88, 186, 64, '#f1f5f9', SLATE, 2, 10, ' class="p4-tile"') +
    lab(299, 112, 'phần vào ống', 'rest to tube', SLATE) +
    rect(156, 162, 88, 44, '#f8fafc', SLATE, 2, 10, ' stroke-dasharray="6 4"') +
    same(200, 194, '?', RED, 30) +
    lab(200, 236, 'phải đợi bao nhiêu giây?', 'how many seconds to wait?', RED),
    274
  );

  /* figP5 (order): ONLY five empty numbered boxes joined by arrows */
  var figP5 = (function () {
    var xs = [44, 122, 200, 278, 356];
    var s = '';
    xs.forEach(function (cx, i) {
      s += rect(cx - 27, 74, 54, 62, '#dbeafe', BLUE, 2.5, 10) + same(cx, 114, String(i + 1), BLUE, 26);
      if (i < 4) s += go(cx + 30, 105, xs[i + 1] - 30, 105, LINE, 3.5);
    });
    return card(s, 176);
  })();

  /* figP6 (table): 4 supposed glue types A-D, ALL rows neutral white, NO results */
  var figP6 = (function () {
    var rows = [
      ['A', 195, 40],
      ['B', 130, 8],
      ['C', 130, 30],
      ['D', 175, 15]
    ];
    var s = lab(48, 28, 'Loại', 'Type', INK) +
      lab(174, 28, 'Nhiệt độ', 'Temp.', RED) +
      lab(314, 28, 'Còn dẻo', 'Open time', BLUE) +
      path('M4,62 H396', SLATE, 2);
    rows.forEach(function (r, i) {
      var y0 = 68 + 62 * i;
      s += rect(4, y0, 392, 58, '#ffffff', '#94a3b8', 1.4, 6, ' class="trow" data-glue="' + r[0] + '" data-temp="' + r[1] + '" data-sec="' + r[2] + '"') +
        same(48, y0 + 37, r[0], INK) +
        same(174, y0 + 37, r[1] + ' °C', INK) +
        lab(314, y0 + 24, r[2] + ' giây', r[2] + ' s', INK);
    });
    return card(s + lab(200, 340, 'chọn loại keo nào?', 'which glue type fits?', BLUE), 380);
  })();

  /* figA1: left gun steady drop vs right gun with new stick pack oozing at back + ? */
  var figA1 = card(
    rect(16, 22, 214, 144, SKY, LINE, 2, 10) +
    glueGun(24, 28, 0.56, { drop: true }) +
    path('M24,94 H222', SLATE, 1.6, ' stroke-dasharray="4 3"') +
    glueGun(24, 102, 0.56, {}) +
    /* Ooze at tail of right/bottom gun */
    oval(34, 122, 6, 4, MELT, AMBER) +
    lab(184, 54, 'trái', 'left', BLUE) +
    lab(184, 126, 'phải', 'right', SLATE) +
    rect(246, 36, 136, 114, '#f8fafc', SLATE, 2, 12, ' stroke-dasharray="6 4"') +
    same(314, 106, '?', RED, 38) +
    lab(200, 204, 'nghi do đâu, thử sao?', 'what cause, how to test?', BLUE),
    244
  );

  /* figA2: cardboard joint vs wood joint + ? */
  var figA2 = card(
    rect(16, 22, 214, 144, SKY, LINE, 2, 10) +
    boardStrip(34, 62, 66, 16, CARD_BR) + boardStrip(34, 84, 66, 16, CARD_BR) +
    glueDrop(67, 81, 8, 'set') +
    boardStrip(132, 62, 66, 16, WOOD) + boardStrip(132, 84, 66, 16, WOOD) +
    glueDrop(165, 81, 8, 'set') +
    lab(67, 132, 'bìa', 'card', CARD_BR) +
    lab(165, 132, 'gỗ', 'wood', WOOD) +
    rect(246, 36, 136, 114, '#f8fafc', SLATE, 2, 12, ' stroke-dasharray="6 4"') +
    same(314, 106, '?', RED, 38) +
    lab(200, 204, 'so bìa và gỗ thế nào?', 'how to compare fairly?', BLUE),
    244
  );

  /* figA3 (open): STRICTLY NEUTRAL (only slate/grey/white/black/yellow-tint? No: avoid green/blue/purple/orange/brown!) */
  var figA3 = card(
    rect(24, 30, 204, 126, '#f8fafc', LINE, 2, 10) +
    /* Simple neutral monochrome gun silhouette with unplugged plug and drop at tip */
    '<path d="M56,56 H148 Q156,56 158,64 L160,76 Q158,84 148,84 H104 L94,118 H74 L84,84 H56 Z" fill="#e2e8f0" stroke="' + LINE + '" stroke-width="2"/>' +
    '<path d="M158,64 L178,68 V74 L158,78 Z" fill="#94a3b8" stroke="' + LINE + '" stroke-width="1.8"/>' +
    oval(184, 74, 6, 4, '#f1f5f9', SLATE) +
    path('M84,118 Q80,136 58,136', SLATE, 2.5, ' stroke-linecap="round"') +
    rect(46, 130, 12, 12, '#cbd5e1', LINE, 1.5, 2) +
    rect(246, 36, 136, 114, '#f8fafc', SLATE, 2, 12, ' stroke-dasharray="6 4"') +
    same(314, 106, '?', RED, 38) +
    lab(200, 194, 'con sẽ nói gì với em?', 'what will you tell them?', INK),
    234
  );

  var altElec = q('Mặt cắt súng bắn keo: dòng điện chạy vào làm nóng miếng đốt màu cam áp sát buồng nhôm màu xám đậm, mũi tên đỏ chỉ nhiệt đi lên.',
    'Cutaway glue gun: electric current heats the orange heater block pressed against the dark-grey aluminium chamber, with red heat arrows.');
  var altAlu = q('Bên trái là súng có ống nhôm nóng; bên phải là ống nhôm phóng to có thanh keo trắng đục phía sau chảy thành keo lỏng màu vàng nhạt ở đầu.',
    'Left: gun with hot aluminium tube; right: close-up of the tube where the white stick melts into pale-yellow liquid glue at the front.');
  var altTrig = q('Cò màu đen bóp vào đẩy thanh keo cứng phía sau tiến tới, ép keo lỏng màu vàng chui ra lỗ nhỏ ở đầu súng.',
    'The black trigger pushes the solid glue stick forward, squeezing pale-yellow liquid glue out of the tiny nozzle.');
  var altCool = q('Bên trái là giọt keo nóng trên tờ bìa nâu toả nhiệt ra theo mũi tên đỏ; bên phải là giọt keo nguội, cứng lại và có dấu tích xanh.',
    'Left: hot glue drop on brown cardboard losing heat along red arrows; right: cooled, hardened glue drop with a green tick.');
  var altSafe = q('Súng bắn keo dựng gọn trên chân chống bằng thép trên mặt bàn, để người lớn cầm và chờ nguội hẳn.',
    'A hot glue gun resting on its wire stand on a table, handled by an adult and left to cool completely.');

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
    id: 'p8-glue-gun',
    version: 1,
    minutes: 30,
    summary: q('Bài mở rộng Truyền nhiệt. Thanh keo cứng vào súng sao chảy ra trong veo, rồi lại cứng nhanh?',
      'An extension on Heat transfer. How does a hard stick melt in a glue gun, then set hard fast?'),
    terms: [
      q('năng lượng nhiệt', 'thermal energy'),
      q('truyền nhiệt', 'heat transfer'),
      q('dẫn nhiệt', 'conduction'),
      q('đối lưu', 'convection'),
      q('bức xạ nhiệt', 'thermal radiation'),
      q('chất dẫn nhiệt tốt', 'good heat conductor'),
      q('chất dẫn nhiệt kém', 'poor heat conductor'),
      q('tác dụng nhiệt của dòng điện', 'thermal effect of electric current'),
      q('nóng chảy', 'melting'),
      q('đông đặc', 'solidifying')
    ],
    videos: [
      { kind: 'video', lang: 'vi', source: 'MẸO', verified: '2027-01-01', title: q('Bóp cò mà keo không ra (coi cùng người lớn, đừng làm theo)', 'When no glue comes out (in Vietnamese; watch with an adult, do not copy)'), url: 'https://www.youtube.com/watch?v=EendbDOK2z8' },
      { kind: 'video', lang: 'en', source: 'Bühnen', verified: '2027-01-01', title: q('Nhìn vô bên trong súng bắn keo (tiếng Anh, hơn 1 phút)', 'A look inside a hot glue gun'), url: 'https://www.youtube.com/watch?v=inoeS_DFURw' }
    ],
    steps: {
      hook: {
        scenario: q('Tối đó cả nhà làm lồng đèn cho lớp con. Mẹ cắm súng bắn keo, đút thanh keo cứng như cây đèn cầy vô đuôi, đợi một lúc rồi bóp cò. Keo chảy ra trong veo, dán quai xong chưa tới một phút đã dính cứng ngắc.',
          'That evening the family makes a lantern for class. Mum plugs in a glue gun, slides a candle-hard stick into the back, waits, and squeezes. Clear glue flows out, and in under a minute the handle sets rock-hard.'),
        prompt: q('Keo cứng sao chảy ra được, mà chảy rồi sao tự nhiên cứng lại rất nhanh dù chẳng phơi khô gì cả?',
          'How can a hard stick melt and flow out, then turn solid again so quickly without drying out?'),
        figure: { svg: figHook, alt: q('Mặt cắt súng bắn keo có thanh keo trắng đục phía sau, keo lỏng chảy ra đầu súng lên tờ bìa nâu; mũi tên chỉ sang khung dấu hỏi.',
          'Cutaway glue gun with a solid white stick in back and melted glue dripping onto brown cardboard; an arrow points to a question mark box.') },
        options: [
          { text: q('Điện làm nóng chảy keo trong súng; ra ngoài keo nguội nên đông đặc lại', 'Electricity melts glue inside; outside, cooling makes it solidify again') },
          { text: q('Súng thổi luồng hơi nóng làm mềm keo, rồi gió ngoài làm bay hết nước', 'The gun blows hot air to soften glue, then room air dries its water') },
          { text: q('Lực bóp cò nghiền nát thanh keo thành nước rồi tờ bìa hút hết nước đi', 'Trigger force crushes the stick into liquid and cardboard soaks up water') }
        ],
        answer: 0,
        reveal: q('Trong súng có miếng đốt nóng lên nhờ dòng điện rồi truyền nhiệt sang ống nhôm làm đầu thanh keo nóng chảy. Khi ra tờ bìa, giọt keo mất nhiệt vào bìa và không khí, nguội đi rồi đông đặc lại chứ không phải bay hơi nước.',
          'Inside the gun, electric current heats a block and aluminium tube so the stick tip melts. On cardboard, the drop loses heat to the board and air, cooling and solidifying rather than drying water.')
      },
      explore: {
        intro: q('Giọt keo mẫu cứng sau 30 giây và sáu tình huống ở trò 1 đều là giả sử. Con chọn câu, đoán trước rồi mới thấy kết quả. Mỗi câu chỉ tính lần đoán đầu.',
          'The 30-second sample drop and six cases in game 1 are supposed models. Pick a case, guess first, then see the result. Only your first guess counts.'),
        widget: 'p8-glue-gun/lab',
        tasks: [
          { id: 'p8nd-t1', auto: true, text: q('Mở Giọt keo cứng lại mau hơn hay lâu hơn? Đoán đúng ngay lần đầu ở 4 câu.', 'Open Does the glue drop set faster or slower? Get 4 cases right on the first guess.') },
          { id: 'p8nd-t2', auto: true, text: q('Mở Dấu này nói gì? Đoán đúng ngay lần đầu ở 4 câu.', 'Open What does this clue say? Get 4 cases right on the first guess.') },
          { id: 'p8nd-t3', auto: false, text: q('Tự trả lời rồi đánh dấu: ở trò 1, những yếu tố nào làm giọt keo truyền nhiệt ra ngoài mau hơn?', 'Answer for yourself, then tick: in game 1, which factors make the glue drop lose heat faster?') }
        ]
      },
      why: {
        blocks: [
          {
            type: 'chain',
            title: q('Bên trong súng bắn keo diễn ra những chặng nào?', 'What happens step by step inside a hot glue gun?'),
            items: [
              { svg: figElectricHeat, alt: altElec,
                text: q('Dòng điện chạy qua miếng đốt nhỏ làm nó nóng lên: đó là **tác dụng nhiệt của dòng điện**.', 'Electric current runs through a small heater block and warms it: the **thermal effect of electric current**.') },
              { svg: figAluMelt, alt: altAlu,
                text: q('Miếng đốt áp sát ống nhôm. Nhôm là **chất dẫn nhiệt tốt**, truyền **năng lượng nhiệt** làm đầu keo **nóng chảy**.', 'The heater hugs an aluminium tube, a **good heat conductor**, passing **thermal energy** to **melt** the stick tip.') },
              { svg: figTriggerPush, alt: altTrig,
                text: q('Bóp cò đẩy phần thanh keo cứng phía sau tới, ép phần keo lỏng chui qua lỗ nhỏ ở đầu súng.', 'Squeezing the trigger pushes the solid stick in back, forcing melted glue through the tiny front nozzle.') },
              { svg: figCoolSet, alt: altCool,
                text: q('Giọt keo nóng **truyền nhiệt** ra bìa và không khí, nguội dần rồi **đông đặc** giữ chặt hai món đồ.', 'The hot drop passes heat to cardboard and air, cools down, and **solidifies** to hold both pieces tight.') }
            ]
          },
          { type: 'callout', kind: 'myth', text: q('Keo cứng lại vì nước bay đi như hồ dán? Không. Keo này không có nước; nó cứng lại vì nguội đi và đông đặc.', 'Does glue harden as water dries like paste? No. This glue has no water; it hardens by cooling and solidifying.') },
          {
            type: 'check',
            question: mc('p8nd-c1', 'explain',
              q('Giả sử ba dán hai miếng gỗ thì chắc, nhưng dán y vậy lên tấm sắt dày đang lạnh thì giọt keo vừa chạm đã cứng, lát sau bong cả mảng. Vì sao?',
                'Suppose Dad glues two wood strips firmly, yet on a thick cold iron plate the drop hardens on contact and peels off later. Why?'),
              [
                [q('Mặt sắt quá nhẵn nên keo nào cũng không bám được, dù nóng hay lạnh', 'Iron is so smooth that no glue can ever grip it, hot or not'),
                  q('Nếu chỉ vì nhẵn thì sao giọt keo lại cứng ngay lúc vừa chạm?', 'If smoothness were the only reason, why would the drop set the moment it touched?')],
                [q('Sắt dẫn nhiệt tốt, lấy nhiệt quá mau làm keo cứng trước khi loang bám', 'Iron conducts heat fast, so glue hardens before gripping well'),
                  q('Sắt là chất dẫn nhiệt tốt nên hút nhiệt từ giọt keo rất nhanh, khiến keo đông đặc trước khi kịp loang bám vào bề mặt.', 'Iron is a good conductor, pulling heat out so fast that the glue solidifies before spreading to grip.'), true],
                [q('Sắt lạnh làm nước trong keo đông thành đá nên keo giòn rồi bong ra', 'The cold iron freezes the water in the glue, so it turns brittle and peels'),
                  q('Trong thanh keo này có nước để đông thành đá không?', 'Is there any water in this glue stick to freeze?')],
                [q('Sắt dày giữ nhiệt cho giọt keo nóng lâu, keo chảy loang quá mỏng nên bong', 'Thick iron keeps the drop hot for long, so the glue spreads too thin and peels'),
                  q('Đề nói giọt keo vừa chạm đã cứng. Điều đó có hợp với ý keo nóng lâu không?', 'The drop set as soon as it touched. Does that fit glue staying hot for long?')]
              ],
              q('Sắt dẫn nhiệt tốt hơn gỗ nhiều lần. Khi giọt keo nóng chạm tấm sắt dày đang lạnh, nhiệt truyền vào sắt quá mau khiến keo đông đặc ngay trước khi kịp loang bám chặt lên mặt sắt.',
                'Iron conducts heat far better than wood. When hot glue hits a thick cold iron plate, heat leaves into the iron so fast that the glue solidifies before spreading to grip.'),
              { svg: figC1, alt: q('Miếng gỗ nâu bên trái và tấm sắt xám dày lạnh bên phải đều có giọt keo đặt trên mặt, bên cạnh là khung dấu hỏi.', 'Brown wood on the left and a thick cold grey iron plate on the right, each with a glue drop, beside a question mark box.') })
          },
          {
            type: 'chain',
            title: q('Nhiệt độ thật, thời gian đợi và cách giữ an toàn', 'Real temperatures, warm-up time and staying safe'),
            items: [
              { svg: figRealNum, alt: q('Hai khung số đo kĩ thuật: keo thường chạy khoảng 195 độ C, loại thấp khoảng 130 độ C; cắm điện đợi 5 tới 7 phút súng mới đủ nóng.', 'Two technical data boxes: regular glue ~195 °C, low-temp ~130 °C; wait 5 to 7 minutes after plugging in.'),
                text: q('Keo thường chảy ở khoảng 195 °C, loại thấp khoảng 130 °C; cắm điện cần đợi 5 tới 7 phút.', 'Regular glue runs near 195 °C, low-temp near 130 °C; plug in and wait 5 to 7 minutes.') },
              { svg: figConductors, alt: q('Bên trái là ống nhôm dẫn nhiệt tốt có mũi tên đỏ; bên phải là vỏ nhựa dẫn nhiệt kém có dấu chéo đỏ.', 'Left: aluminium tube conducting heat well with a red arrow; right: plastic shell conducting poorly with a red cross.'),
                text: q('Súng ghép **chất dẫn nhiệt tốt** (ống nhôm) làm chảy keo với **chất dẫn nhiệt kém** (vỏ nhựa) để cầm.', 'The gun pairs a **good heat conductor** (aluminium tube) to melt glue with a **poor heat conductor** (plastic shell) to hold.') },
              { svg: figSafeStand, alt: altSafe,
                text: q('Cần đợi súng đủ nóng mới dùng; khi nghỉ phải dựng súng trên giá để đầu nóng tránh xa tay và bàn.', 'Wait until the gun is fully hot; rest it upright on its stand so the hot tip stays away from hands and tables.') }
            ]
          },
          { type: 'callout', kind: 'myth', text: q('Súng thổi hơi nóng ra làm chảy keo? Không. Súng không có quạt thổi; keo nóng lên nhờ dẫn nhiệt từ ống nhôm.', 'Does the gun blow hot air to melt glue? No. It has no fan; glue heats by conduction from the aluminium tube.') },
          {
            type: 'check',
            question: mc('p8nd-c2', 'real-world',
              q('Giả sử nhóm con (người lớn cầm súng) muốn biết giọt keo to có lâu cứng hơn giọt nhỏ không. Cách thử nào chắc nhất?',
                'Suppose your group (an adult holds the gun) wants to test whether a big drop sets slower than a small drop. Which test is best?'),
              [
                [q('Bắn 5 giọt to và 5 giọt nhỏ, cùng súng, cùng bìa, bấm giờ lúc tăm đè không lõm', 'Make 5 big and 5 small drops, same gun and card, time until a toothpick leaves no dent'),
                  q('Lặp lại 5 lần mỗi cỡ, giữ nguyên súng, loại bìa, chỗ đặt và dùng cùng dấu hiệu que tăm giúp so sánh công bằng.', 'Repeating 5 times per size with the same gun, board, spot and toothpick check gives a fair test.'), true],
                [q('Chỉ bắn đúng 1 giọt to và 1 giọt nhỏ rồi nhìn mắt thường kết luận ngay', 'Make just 1 big drop and 1 small drop and decide right away by eye'),
                  q('Mỗi cỡ chỉ một giọt, nhìn bằng mắt. Lỡ giọt đó khác thường thì sao con biết?', 'One drop of each size, judged by eye. How would you know if that drop was unusual?')],
                [q('Bắn 5 giọt to lên tờ bìa còn 5 giọt nhỏ lên tấm sắt rồi bấm giờ so sánh', 'Put 5 big drops on cardboard and 5 small drops on an iron plate to time them'),
                  q('Đổi luôn cả vật liệu bên dưới (bìa với sắt) thì làm sao biết nhanh chậm do cỡ giọt hay do mặt dán?', 'Changing the surface (cardboard vs iron) mixes up drop size with how fast the surface conducts heat.')],
                [q('Hỏi người bán keo ở tiệm xem giọt to hay giọt nhỏ cứng lâu hơn là đủ', 'Ask the shopkeeper selling glue sticks which drop sets slower and stop there'),
                  q('Ý kiến nghe kể có thay thế được việc tự đo đạc có kiểm soát trong khoa học không?', 'Can someone else’s opinion replace a controlled measurement in science?')]
              ],
              q('Muốn so sánh công bằng chỉ được thay đổi cỡ giọt keo, giữ nguyên súng, loại bìa và nhiệt độ phòng, đo lặp lại 5 lần mỗi cỡ theo cùng tiêu chí que tăm đè không lõm.',
                'A fair test changes only drop size, keeps the gun, cardboard and room identical, and repeats 5 trials per size using the same toothpick-dent check.'),
              { svg: figC2, alt: q('Một giọt keo to và một giọt keo nhỏ nằm trên cùng dải bìa nâu ở bên trái, khung dấu hỏi ở bên phải.', 'A big glue drop and a small glue drop on the same brown cardboard strip on the left, beside a question mark box on the right.') })
          },
          { type: 'callout', kind: 'warning', text: q('Đầu súng, keo rất nóng: chỉ người lớn cầm, rút điện vẫn để trên giá đợi nguội. Bị bỏng: đừng bóc keo, xả nước mát 20 phút, gọi người lớn.', 'Nozzle and glue are very hot: adults only; even unplugged, cool it on its stand. If burned: do not peel the glue, run cool water for 20 minutes, call an adult.') }
        ]
      },
      summary: {
        figure: { svg: figSummary, alt: q('Hình tóm tắt gồm mặt cắt súng bắn keo đang nóng bên trái, giọt keo nguội cứng trên tờ bìa bên phải và bốn ý chính.', 'Summary diagram with a cutaway hot glue gun on the left, a cooled solid drop on cardboard on the right, and four key points.') },
        keyPoints: [
          { svg: figElectricHeat, alt: altElec, text: q('Dòng điện làm nóng miếng đốt nhờ tác dụng nhiệt.', 'Electric current heats the heater block via thermal effect.') },
          { svg: figAluMelt, alt: altAlu, text: q('Ống nhôm dẫn nhiệt tốt làm đầu thanh keo nóng chảy.', 'The aluminium tube conducts heat to melt the stick tip.') },
          { svg: figCoolSet, alt: altCool, text: q('Ra ngoài, keo truyền nhiệt ra bìa, nguội rồi đông đặc.', 'Outside, glue loses heat to board, cools and solidifies.') },
          { svg: figSafeStand, alt: altSafe, text: q('Súng để người lớn cầm, rút điện vẫn dựng đợi nguội.', 'Only adults use the gun; let it cool on its stand.') }
        ],
        links: [
          { lesson: 'p8-heat-transfer', note: q('Bài này mở rộng bài Sự truyền nhiệt: ống nhôm dẫn nhiệt làm chảy keo, vỏ nhựa dẫn nhiệt kém giúp cầm đỡ nóng.', 'Extends How heat travels: aluminium conducts heat to melt glue, while poor-conducting plastic shields the handle.') },
          { lesson: 'p8-current-effects', note: q('Nối với bài Tác dụng của dòng điện: miếng đốt trong súng nóng lên nhờ tác dụng nhiệt của dòng điện.', 'Links to Effects of electric current: the heater block warms up through the thermal effect of electric current.') }
        ]
      },
      practice: {
        questions: [
          mc('p8nd-p1', 'connect',
            q('Nối với bài Sự truyền nhiệt. Giả sử súng đang nóng trên giá; nhiệt kế treo phía trên đầu súng 2 gang chỉ cao hơn nhiệt kế đặt ngang bên cạnh cùng khoảng cách. Chủ yếu do cách nào?', 'Links to Heat Transfer. Suppose a hot gun sits on its stand; a thermometer 2 hand spans above the nozzle reads higher than one the same distance to the side. Mainly by which way?'),
            [
              [q('Chủ yếu do dẫn nhiệt qua lớp không khí tĩnh nằm ngang', 'Mainly conduction through still horizontal air layers'),
                q('Không khí là chất dẫn nhiệt kém, và nếu do dẫn nhiệt đều thì phía trên và ngang cạnh có chênh nhau nhiều không?', 'Air conducts heat poorly, and would conduction alone make above much warmer than beside?')],
              [q('Chủ yếu do bức xạ nhiệt chỉ đi thẳng lên trời, không đi ngang', 'Mainly thermal radiation going straight up and never sideways'),
                q('Bức xạ nhiệt từ vật nóng đi ra mọi hướng hay chỉ đi thẳng lên trên?', 'Does thermal radiation from a hot tip travel in all directions or only straight upward?')],
              [q('Chủ yếu do đối lưu: không khí nóng quanh đầu súng nhẹ hơn bay lên', 'Mainly convection: warmed air near the tip rises upward'),
                q('Không khí gần đầu súng nóng lên, nở ra, nhẹ hơn nên bay thẳng lên trên tạo dòng đối lưu làm phía trên ấm hơn rõ rệt.', 'Air near the hot tip warms, expands and rises, forming a convection current that warms the space above.'), true],
              [q('Chủ yếu do hơi keo nóng bốc hơi bay thẳng lên tới tận nhiệt kế', 'Mainly hot glue vapour boiling straight up to the thermometer'),
                q('Ở khoảng cách 2 gang tay, keo có sôi bốc hơi bay lên không hay chính không khí nóng đang chuyển động?', 'Two spans above, is glue boiling into vapour or is warmed air moving upward?')]
            ],
            q('Không khí sát đầu súng nhận nhiệt, nóng lên, nở ra và nhẹ hơn nên bay thẳng lên trên tạo dòng đối lưu. Vì vậy ở cùng khoảng cách, phía trên đầu súng ấm hơn hẳn bên cạnh.',
              'Air touching the hot nozzle warms, expands, becomes less dense and rises as a convection current. Thus at equal distance, the air above the tip feels noticeably warmer than beside it.'),
            { svg: figP1, alt: q('Khung trắng vẽ súng bắn keo dựng trên giá, hai vị trí đo cách đều ở phía trên và bên cạnh đầu súng, cùng khung dấu hỏi.', 'A white frame showing a glue gun on its stand with two equal-distance positions above and beside the nozzle, plus a question mark box.') }),
          mc('p8nd-p2', 'find-error',
            q('Giả sử bạn Khoa nói: “Mới cắm điện súng bắn keo xong cứ bóp cò thật mạnh thì keo chảy ra mau hơn.” Bạn Khoa nhầm ở đâu?',
              'Suppose Khoa says: “Right after plugging in a glue gun, squeezing the trigger really hard makes glue flow out faster.” Where is Khoa wrong?'),
            [
              [q('Bóp cò sớm làm ngắt mạch điện khiến miếng đốt không nóng lên nữa', 'Squeezing early opens the circuit so the heater stops warming up'),
                q('Cò súng dùng để đẩy thanh keo hay để bật tắt điện?', 'Does the trigger push the stick, or switch the power?')],
              [q('Bóp mạnh làm miếng đốt nguội bớt nên keo phải đợi thêm lâu hơn nữa', 'Squeezing hard cools the heater block, so the glue needs even longer to melt'),
                q('Miếng đốt nóng nhờ dòng điện. Bóp cò có đổi gì ở dòng điện không?', 'The heater is warmed by current. Does squeezing change that current?')],
              [q('Bóp mạnh vẫn ra keo mau hơn, chỉ có điều tốn thanh keo nhiều hơn thôi', 'Squeezing hard does bring glue faster; it just uses more'),
                q('Lúc mới cắm điện, phần keo nằm ngay lỗ nhỏ đang lỏng hay còn cứng?', 'Just after plugging in, is the glue right at the small hole liquid or still hard?')],
              [q('Đầu keo còn cứng bịt lỗ; ép mạnh khiến keo mềm dở trào ngược làm kẹt', 'Solid tip blocks the hole; forcing it jams half-soft glue back'),
                q('Khi súng chưa đủ nóng, đầu keo còn cứng bịt lỗ; bóp mạnh ép phần mềm nửa chừng trào ngược về đuôi gây kẹt súng, nên phải đợi đủ nóng.', 'Before warm-up, solid glue plugs the tip; hard squeezing forces half-melted glue backward and jams the gun, so you must wait.'), true]
            ],
            q('Khi mới cắm điện, keo ở đầu súng vẫn còn cứng nên bịt kín lỗ nhỏ. Bóp cò mạnh chỉ ép phần keo mềm nửa chừng trào ngược về phía đuôi làm kẹt súng; cần đợi đủ nóng mới bóp cò.',
              'Right after plugging in, solid glue still plugs the nozzle. Forcing the trigger pushes half-softened glue backward toward the rear and jams the gun; wait until fully heated.'),
            { svg: figP2, alt: q('Khung trắng vẽ súng bắn keo mới cắm điện, thanh keo còn cứng đang bị bóp cò mạnh, bên cạnh là khung dấu hỏi.', 'A white frame showing a newly plugged cold glue gun with the trigger squeezed hard, beside a question mark box.') }),
          mc('p8nd-p3', 'what-if',
            q('Giả sử dùng keo từ súng bắn keo dán quai cho một cái ly giấy, rồi rót nước vừa sôi vào ly. Chỗ dán quai dễ ra sao và vì sao?',
              'Suppose you glue a handle onto a paper cup with a hot glue gun, then pour freshly boiled water in. What likely happens to the joint and why?'),
            [
              [q('Chỗ dán dính chặt hơn nữa vì nước nóng giúp keo đông đặc mạnh', 'The joint bonds tighter because hot water helps glue solidify more'),
                q('Nhiệt độ cao làm keo đông đặc hơn hay làm keo nóng chảy trở lại?', 'Does high temperature make this glue solidify more or melt again?')],
              [q('Keo nhận nhiệt từ nước nóng, mềm ra khiến quai ly dễ bị bung', 'Glue gains heat from hot water, softens, and the handle may come loose'),
                q('Nhiệt từ nước sôi truyền qua thành ly giấy vào lớp keo làm keo nóng lên, mềm lại nên quai rất dễ bung ra.', 'Heat from boiling water passes through the paper cup into the glue, softening it so the handle can peel loose.'), true],
              [q('Keo tan vào nước nóng qua thành ly nên quai lỏng dần rồi rơi', 'The glue dissolves into the hot water through the cup wall, so the handle drops'),
                q('Lớp keo nằm bên trong hay bên ngoài ly? Nước có chạm tới nó không?', 'Is the glue inside or outside the cup? Does the water touch it?')],
              [q('Chỗ dán không đổi chút nào vì keo đã cứng thì không bị ảnh hưởng bởi nhiệt', 'The joint does not change at all since set glue ignores heat'),
                q('Thanh keo ban đầu vốn cứng mà gặp nóng vẫn mềm chảy ra được; vậy keo đã cứng gặp nước sôi thì sao?', 'The original stick was solid yet melted when heated—what happens when set glue meets boiling water?')]
            ],
            q('Keo nóng chảy cứng lại nhờ nguội đi, nên khi gặp nhiệt cao từ nước vừa sôi truyền qua thành ly giấy, keo nhận nhiệt và mềm lại, làm quai dễ bung (không dùng loại keo này dán đồ đựng nước nóng).',
              'Hot-melt glue sets by cooling, so when heat from boiling water conducts through the paper cup into the joint, the glue softens and the handle can detach.'),
            { svg: figP3, alt: q('Ly giấy đựng nước nóng bốc hơi có quai dán bằng hai chấm keo ở bên trái, khung dấu hỏi ở bên phải.', 'A paper cup of steaming hot water with a glued handle on the left, beside a question mark box on the right.') }),
          {
            id: 'p8nd-p4', type: 'numeric', kind: 'compute',
            prompt: q('Giả sử mỗi giây miếng đốt toả 40 J, trong đó 1/4 thoát ra không khí, phần còn lại vào ống nhôm và keo. Ống nhôm và keo cần nhận 5 400 J thì đủ nóng. Đợi bao nhiêu giây?',
              'Suppose the heater gives off 40 J per second, with 1/4 lost to the air and the rest heating the aluminium tube and glue. They need 5,400 J to get hot enough. How many seconds must you wait?'),
            figure: { svg: figP4, alt: q('Bốn ô số liệu giả sử: 40 J mỗi giây, thoát ra 1/4, cần 5 400 J, phần còn lại vào ống nhôm và keo, cùng ô dấu hỏi số giây phải đợi.', 'Four supposed data tiles: 40 J per second, 1/4 lost out, need 5,400 J, rest to tube, plus a question mark box for seconds.') },
            answer: 180, tolerance: 0, unit: q('giây', 's'),
            commonErrors: [
              { value: 135, feedback: q('Con đã chia cho cả 40 J. Có phải 40 J đó đều vào ống nhôm và keo không?', 'You divided by all 40 J. Does all of it reach the tube and glue?') },
              { value: 540, feedback: q('Con đã chia cho 10 J. Đó là phần đi vào hay phần thoát ra?', 'You divided by 10 J. Is that the part going in or the part escaping?') },
              { value: 108, feedback: q('Con đã chia cho 50 J. Phần thoát ra thì nên cộng thêm hay bớt đi?', 'You divided by 50 J. Should the escaping part be added or taken away?') }
            ],
            wrongFeedback: q('Mỗi giây có 40 J nhưng 1/4 thoát ra ngoài; vậy thực tế mỗi giây ống nhôm và keo nhận được bao nhiêu J?', '40 J is produced each second, yet 1/4 escapes to air; how many J actually reach the tube and glue each second?'),
            hint: q('Trước hết tính phần nhiệt thực sự vào ống nhôm và keo trong mỗi giây, rồi lấy 5 400 J chia cho số đó.', 'First find how many joules enter the tube and glue each second, then divide 5,400 J by that rate.'),
            explain: q('Mỗi giây phần nhiệt vào ống nhôm và keo là 40 · 3/4 = 30 J. Thời gian cần đợi là 5 400 : 30 = 180 giây (tức 3 phút).',
              'Each second, the tube and glue receive 40 · 3/4 = 30 J. Wait time: 5,400 / 30 = 180 s (3 minutes).')
          },
          {
            id: 'p8nd-p5', type: 'order', kind: 'explain',
            prompt: q('Con xếp năm chặng sau theo đúng thứ tự từ lúc có dòng điện chạy vào súng cho tới khi giọt keo dính chắc trên tờ bìa.',
              'Put these five stages in the right order from when electric current enters the gun until the glue drop sets on cardboard.'),
            figure: { svg: figP5, alt: q('Năm ô số trống đánh số 1, 2, 3, 4, 5 nối với nhau bằng mũi tên.', 'Five empty numbered boxes 1, 2, 3, 4, 5 joined by arrows.') },
            items: [
              { text: q('Miếng đốt nóng lên khi có dòng điện chạy qua', 'The heater block warms up as electric current flows through it') },
              { text: q('Ống nhôm nhận nhiệt từ miếng đốt và nóng theo', 'The aluminium tube gains heat from the block and warms up') },
              { text: q('Đầu thanh keo nằm trong ống nhôm chảy ra thành lỏng', 'The glue stick tip inside the tube melts into liquid') },
              { text: q('Cò đẩy thanh keo tới, ép keo lỏng chui qua lỗ nhỏ', 'The trigger pushes the stick forward, forcing melt out the nozzle') },
              { text: q('Giọt keo nằm trên tờ bìa nguội đi và cứng lại', 'The glue drop on cardboard cools down and sets hard') }
            ],
            wrongFeedback: q('Chưa đúng trình tự. Con tìm xem chặng nào phải xảy ra rồi thì chặng kia mới bắt đầu được?', 'Not the right order yet. Which stage must happen before another can begin?'),
            hint: q('Thử lấy từng cặp thẻ mà hỏi: việc nào là nguyên nhân, việc nào là kết quả?', 'Take the cards in pairs and ask: which one is the cause and which is the result?'),
            explain: q('Dòng điện làm nóng miếng đốt trước, nhiệt dẫn sang ống nhôm làm đầu thanh keo chảy lỏng. Sau đó cò đẩy thanh keo ép keo lỏng ra lỗ nhỏ, rồi giọt keo trên bìa nguội đi và cứng lại.',
              'Electric current heats the block first, heat conducts to the aluminium tube and melts the stick tip, the trigger forces liquid glue out the nozzle, and the drop cools and sets on cardboard.')
          },
          mc('p8nd-p6', 'real-world',
            q('Bảng ghi bốn loại keo giả sử (130 tới 195 °C, còn dẻo 8 tới 40 giây). Cô giáo cần dán xốp mềm chịu tối đa 140 °C và cần ít nhất 20 giây để chỉnh. Chọn loại nào?',
              'The table lists four supposed glues (130 to 195 °C, open time 8 to 40 s). A teacher needs to glue soft foam tolerating at most 140 °C with at least 20 s to adjust. Which glue fits?'),
            [
              [q('Loại A, vì còn dẻo lâu nhất tới 40 giây để chỉnh', 'Type A, because it stays soft longest at 40 s to adjust'),
                q('Loại A cho tới 40 giây để chỉnh, nhưng nhìn cột nhiệt độ 195 °C xem miếng xốp có chịu nổi không?', 'Type A gives 40 s to adjust, yet check its 195 °C temperature—can soft foam withstand that?')],
              [q('Loại B, vì nhiệt độ thấp 130 °C và cứng rất nhanh', 'Type B, because its 130 °C temperature is low and it sets fast'),
                q('Loại B an toàn cho xốp ở 130 °C, nhưng chỉ còn dẻo 8 giây thì cô giáo có đủ 20 giây để chỉnh không?', 'Type B is safe for foam at 130 °C, yet is 8 s enough when the teacher needs at least 20 s?')],
              [q('Loại C, ở 130 °C và còn dẻo 30 giây để chỉnh', 'Type C, because it runs at 130 °C with 30 s open time'),
                q('Loại C đạt cả hai điều kiện: 130 °C không quá 140 °C và còn dẻo 30 giây (trên 20 giây).', 'Type C meets both limits: 130 °C is at most 140 °C, and 30 s is at least 20 s.'), true],
              [q('Loại D, vì cả nhiệt độ 175 °C và thời gian 15 giây đều ở mức giữa', 'Type D, because both 175 °C and 15 s sit right in the middle'),
                q('Con so từng số của loại D với giới hạn: 175 °C có dưới 140 °C không, 15 giây có đủ 20 giây không?', 'Check Type D against both limits: is 175 °C at most 140 °C, and is 15 s at least 20 s?')]
            ],
            q('Xốp mềm chịu tối đa 140 °C và cần ít nhất 20 giây để chỉnh. Loại A (195 °C) và D (175 °C, 15 giây) quá nóng, loại B (8 giây) quá nhanh cứng; chỉ loại C (130 °C, 30 giây) đạt cả hai yêu cầu.',
              'Soft foam allows at most 140 °C and needs at least 20 s. Types A (195 °C) and D (175 °C, 15 s) are too hot, Type B (8 s) sets too fast; only Type C (130 °C, 30 s) fits both.'),
            { svg: figP6, alt: q('Bảng bốn loại keo giả sử: A 195 độ C và 40 giây; B 130 độ C và 8 giây; C 130 độ C và 30 giây; D 175 độ C và 15 giây.', 'Table of four supposed glues: A 195 °C and 40 s; B 130 °C and 8 s; C 130 °C and 30 s; D 175 °C and 15 s.') })
        ]
      },
      apply: {
        intro: q('Ba tình huống giả sử về súng rỉ keo ở đuôi, so độ bám trên bìa và gỗ, và nhắc em nhỏ khi thấy súng vừa rút điện.',
          'Three supposed situations about rear glue leaks, comparing cardboard vs wood grip, and warning a sibling near an unplugged gun.'),
        questions: [
          mc('p8nd-a1', 'real-world',
            q('Giả sử hai súng y hệt cắm cùng ổ, đợi bằng nhau: súng trái ra đều, súng phải từ hôm thay bịch thanh keo mới thì bóp trượt, keo rỉ ngược đuôi. Nghi gì và kiểm sao?',
              'Suppose two identical guns heat equally: left flows smoothly, while right slips and leaks backward since opening a new stick pack. What to suspect and test?'),
            [
              [q('Nghi thanh keo mới nhỏ hơn cỡ súng; đợi nguội đo bề ngang, lắp thanh đúng cỡ thử lại', 'Suspect thinner sticks; let cool, measure width, load matching stick and retest'),
                q('Thanh keo nhỏ hơn lỗ ống sẽ bị trượt cò và hở khiến keo chảy ngược; đợi súng nguội hẳn, người lớn đo bề ngang và thử lại thanh đúng cỡ.', 'An undersized stick slips and leaves a gap for melt to ooze back; once fully cool, an adult measures both sticks and retests with the right size.'), true],
              [q('Nghi ổ điện bị yếu dần; nhờ người lớn cắm súng phải sang ổ cắm ở phòng khác rồi bóp mạnh hơn', 'Suspect a weak wall socket; plug the right gun into another room and squeeze much harder'),
                q('Hai súng đang cắm chung cùng một ổ điện mà súng trái vẫn chảy đều; vậy nguyên nhân có phải do ổ điện không?', 'Both guns share the same outlet and the left one works fine—so could the outlet be the cause?')],
              [q('Nghi miếng đốt của súng phải yếu đi; đợi lâu gấp đôi rồi bóp mạnh hơn để keo ra cho đều', 'Suspect a weaker heater in the right gun; wait twice as long and squeeze harder for an even flow'),
                q('Nếu miếng đốt yếu thì trùng hợp gì mà hỏng đúng hôm thay bịch keo? Hôm đó có gì mới?', 'Would a heater fail on the very day the sticks were changed? What was new that day?')],
              [q('Nghi không khí quanh súng phải quá lạnh; mang cả hai súng ra ngoài sân nắng cắm điện dùng thử', 'Suspect cold air around the right gun; carry both guns out into a sunny yard to test them'),
                q('Hai súng đặt cạnh nhau trong cùng điều kiện, điểm duy nhất mới đổi ở súng phải là gì?', 'Both guns sit in the same room—what is the single thing that just changed on the right gun?')]
            ],
            q('Sự cố xuất hiện đúng lúc thay bịch thanh keo mới: thanh keo nhỏ cỡ khiến cò trượt và hở đường đẩy, keo lỏng trào ngược về đuôi. Đợi súng nguội hẳn, người lớn đo bề ngang hai loại thanh rồi lắp thanh đúng cỡ thử lại cùng số lần bóp.',
              'The trouble began right when switching packs: an undersized stick slips and lets melt leak backward. Wait until cool, have an adult measure both sticks, load the right size, heat equally and compare.'),
            { svg: figA1, alt: q('Súng trái keo chảy đều ở đầu, súng phải có giọt keo rỉ ngược ở đuôi thanh keo; bên phải là khung dấu hỏi.', 'Left gun dripping smoothly at the tip, right gun leaking glue backward at the stick tail; beside a question mark box.') }),
          mc('p8nd-a2', 'real-world',
            q('Giả sử nhóm con muốn biết keo này bám bìa hay bám gỗ chắc hơn. Cách thử nào công bằng nhất (người lớn bắn keo)?',
              'Suppose your group wants to test whether this glue grips cardboard or wood better (an adult runs the gun). Which test is fairest?'),
            [
              [q('Dán một miếng gỗ lớn với nhiều keo, một miếng bìa nhỏ với ít keo rồi kéo thử bằng tay', 'Glue a big wood piece with lots of glue and a small card with little glue, then pull by hand'),
                q('Hai mối dán khác nhau mấy thứ? Nếu một bên chắc hơn thì con biết do thứ nào?', 'How many things differ between the joints? If one wins, which of them caused it?')],
              [q('Dán mối bìa đợi 10 giây rồi kéo, dán mối gỗ đợi 10 phút rồi kéo xem bên nào bung trước', 'Pull the cardboard joint after 10 s and the wood joint after 10 min to see which pops first'),
                q('Một bên đợi 10 giây, một bên 10 phút. Hai mối keo đã nguội như nhau chưa?', 'One waits 10 seconds, the other 10 minutes. Has the glue cooled equally?')],
              [q('Chỉ dán đúng 1 mối bìa và 1 mối gỗ, lấy tay bẻ mạnh rồi ghi lại cảm giác bên nào cứng hơn', 'Make just 1 cardboard joint and 1 wood joint, snap them by hand and record which feels firmer'),
                q('Cảm giác tay hai lần bẻ có giống nhau không? Làm sao ghi thành số để so?', 'Do two bends by hand feel the same? How could you turn this into numbers to compare?')],
              [q('Cùng lượng keo, diện tích, thời gian đợi; treo từng chai nước nhỏ tới khi bung, làm 3 lần', 'Same glue amount, area and wait time; hang small water bottles until failure, 3 trials each'),
                q('Giữ giống lượng keo, diện tích dán và thời gian đợi, chỉ đổi bìa với gỗ, đo bằng số chai nước treo thêm và lặp lại 3 lần là công bằng.', 'Keeping glue amount, area and wait time equal, varying only cardboard vs wood and counting hung bottles across 3 trials is fair.'), true]
            ],
            q('Phép thử công bằng chỉ đổi vật liệu (bìa so với gỗ), giữ nguyên lượng keo, diện tích dán và thời gian chờ nguội, đo lực tách bằng cách treo từng chai nước nhỏ tới khi bung và lặp lại 3 lần mỗi loại.',
              'A fair test varies only the material (cardboard vs wood), holds glue amount, bond area and wait time fixed, measures strength by hanging small water bottles until failure, and repeats 3 trials each.'),
            { svg: figA2, alt: q('Bên trái là mối dán hai miếng bìa nâu và mối dán hai miếng gỗ sẫm, bên phải là khung dấu hỏi.', 'Left: a glued brown cardboard joint and a glued dark wood joint; right: a question mark box.') }),
          {
            id: 'p8nd-a3', type: 'open', kind: 'explain',
            prompt: q('Em nhỏ thấy súng bắn keo đã rút phích cắm, ở đầu súng có giọt keo trong veo như giọt nước liền định lấy tay quệt. Con sẽ nói với em thế nào?',
              'Your younger sibling sees an unplugged glue gun with a clear water-like glue drop at the tip and reaches to wipe it. What will you tell them?'),
            figure: { svg: figA3, alt: q('Hình nét xám trung tính vẽ súng bắn keo đã rút phích cắm có giọt keo đọng ở đầu, bên phải là khung dấu hỏi.', 'A neutral grey diagram of an unplugged glue gun with a drop at the nozzle, beside a question mark box.') },
            points: [
              q('Ngăn em đừng chạm: rút điện rồi nhưng đầu kim loại và keo vẫn còn rất nóng.', 'Stop them: even unplugged, the metal nozzle and clear glue stay very hot.'),
              q('Giải thích keo nóng dính chặt vào da, không phủi ra ngay được nên bỏng nặng.', 'Explain hot glue sticks to skin and cannot be brushed off, causing bad burns.'),
              q('Nhắc dựng súng trên giá đợi nguội hẳn; việc bắn keo để người lớn làm.', 'Leave the gun on its stand to cool fully; only adults should handle glue guns.')
            ],
            model: q('Em dừng lại, đừng rờ vào đầu súng nhé! Tuy đã rút điện nhưng đầu kim loại và giọt keo trong đó vẫn rất nóng. Keo nóng dính chặt vào da không phủi ra được nên bỏng đau lắm. Mình cứ dựng súng trên giá đợi nguội hẳn, việc bắn keo để người lớn làm nha.',
              'Stop, do not touch the tip! Even unplugged, the metal nozzle and clear glue drop stay very hot. Hot glue sticks to skin and cannot be brushed off, causing painful burns. Leave the gun on its stand to cool fully, and let adults handle glue guns.'),
            explain: q('Câu trả lời tốt ngăn em ngay, nêu rõ rút điện rồi đầu súng và giọt keo trong vẫn rất nóng, keo dính chặt vào da gây bỏng nặng, và nhắc dựng súng trên giá đợi nguội hẳn, chỉ để người lớn sử dụng.',
              'A strong answer stops the sibling at once, notes the unplugged tip and clear glue stay very hot and stick to skin causing severe burns, and reminds them to leave it on its stand to cool and let adults use it.')
          }
        ],
        mission: q('Nhiệm vụ ở nhà (không dùng súng, không dùng bếp): xin 1 miếng bơ hoặc sô-cô-la nhỏ, cắt 2 mẩu bằng nhau. Đặt 1 mẩu trên muỗng kim loại, 1 mẩu trên muỗng nhựa hoặc gỗ; nhờ người lớn cắm 2 cán muỗng vào cùng 1 ly nước ấm vừa tay. Sau 5 phút xem mẩu nào mềm trước; làm 3 lần, kẻ bảng rồi viết 2 câu nêu điểm giống ống nhôm trong súng.',
          'At-home task (no glue gun, no stove): cut 2 equal tiny bits of butter or chocolate. Place 1 on a metal spoon and 1 on a plastic or wooden spoon; ask an adult to stand both handles in 1 mug of hand-warm water. After 5 minutes note which softens first; repeat 3 times, make a table, and write 2 sentences comparing this to the gun’s aluminium tube.')
      },
      review: {
        cards: [
          { id: 'p8nd-r1', front: q('Thanh keo cứng nóng chảy bên trong súng bắn keo nhờ quá trình nào?', 'What process melts the solid glue stick inside a hot glue gun?'),
            back: q('Dòng điện chạy qua miếng đốt làm nó nóng lên (tác dụng nhiệt của dòng điện). Nhiệt dẫn qua ống nhôm (chất dẫn nhiệt tốt) làm đầu thanh keo bên trong nóng chảy thành lỏng sệt.', 'Electric current heats the heater block (thermal effect). Heat conducts through the aluminium tube (good conductor) and melts the stick tip into thick liquid.'),
            figure: { svg: figElectricHeat, alt: altElec } },
          { id: 'p8nd-r2', front: q('Điều gì đẩy keo lỏng chảy qua lỗ nhỏ ở đầu súng?', 'What forces liquid glue out through the small front nozzle?'),
            back: q('Súng không thổi hơi nóng. Khi bóp cò, phần thanh keo còn cứng phía sau bị đẩy tiến tới, ép phần keo đã nóng chảy phía trước chui qua lỗ nhỏ.', 'The gun does not blow hot air. Squeezing the trigger pushes the solid stick in back forward, forcing melted glue ahead out the small nozzle.'),
            figure: { svg: figTriggerPush, alt: altTrig } },
          { id: 'p8nd-r3', front: q('Vì sao giọt keo mới bắn ra lại cứng nhanh mà không cần phơi khô?', 'Why does a fresh glue drop harden quickly without drying out?'),
            back: q('Keo nóng chảy không chứa nước. Khi ra tờ bìa, giọt keo truyền nhiệt sang tờ bìa và không khí xung quanh, nguội dần rồi đông đặc từ thể lỏng sang thể rắn.', 'Hot-melt glue contains no water. On cardboard, the drop transfers heat to the board and surrounding air, cooling down and solidifying from liquid to solid.') },
          { id: 'p8nd-r4', front: q('Súng bắn keo phối hợp chất dẫn nhiệt tốt và chất dẫn nhiệt kém ở đâu?', 'Where does a glue gun combine good and poor heat conductors?'),
            back: q('Ống nhôm bên trong là chất dẫn nhiệt tốt để truyền nhiệt nhanh vào thanh keo. Vỏ ngoài và tay cầm bằng nhựa là chất dẫn nhiệt kém để nhiệt ít truyền ra tay.', 'The inner aluminium tube is a good conductor that passes heat quickly to the glue stick. The outer plastic shell and handle are poor conductors that keep heat away from hands.') },
          { id: 'p8nd-r5', front: q('Nhiệt độ keo thật khoảng bao nhiêu và cần nhớ quy tắc an toàn nào?', 'Roughly how hot is real glue, and what safety rule applies?'),
            back: q('Theo tài liệu kĩ thuật, keo thường chạy quanh 195 °C, loại thấp quanh 130 °C và cần đợi 5 tới 7 phút mới đủ nóng. Đầu súng và keo gây bỏng nên chỉ người lớn cầm; rút điện vẫn dựng trên giá đợi nguội.', 'Technical guides list regular glue near 195 °C, low-temp near 130 °C, with 5 to 7 minutes warm-up. Nozzle and glue cause burns, so only adults hold the gun and let it cool on its stand even unplugged.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
