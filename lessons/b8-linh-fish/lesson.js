/* Lesson: b8-linh-fish — Cá linh mùa nước nổi: từ đâu tới mà cứ nước đổ là đầy đồng? /
 * Linh fish of the flood season: where do they come from each year?:
 * tháng khô, ruộng đầu nguồn An Giang nứt nẻ, không một con cá; nước sông đỏ phù sa tràn vào
 * được ít tuần, lưới đã đầy cá linh nhỏ bằng đầu đũa; nước rút, đồng cạn, cá lại biến mất;
 * vòng đời theo con nước: đầu mùa lũ (khoảng tháng 5 tới tháng 7) cá lớn đẻ ở sông thượng nguồn,
 * trứng và cá bột trôi theo dòng về hạ lưu, nước tràn bờ đưa cá con vào đồng ngập ăn rong tảo và
 * mùn rồi lớn nhanh, cuối năm nước rút cá theo kênh ra sông bơi ngược lên, mùa khô trú trong các
 * hố sâu lòng sông; cá linh cần ba môi trường sống nối liền nhau (sông thượng nguồn để đẻ, đồng
 * ngập để lớn, hố sâu qua mùa khô); cá linh là mắt xích trong lưới thức ăn; lũ vừa có lợi vừa có
 * hại; an toàn: nước lũ chảy xiết, đục, khó thấy hố sâu, trẻ không tự ra đồng ngập, đi xuồng phải
 * mặc áo phao và có người lớn (bài mở rộng phần Quần thể và Hệ sinh thái, KHTN 8).
 *
 * Kĩ năng đo:
 * - b8-ln-why: b8ln-c1 b8ln-p1 b8ln-p2 b8ln-p3 b8ln-a1
 * - b8-ln-act: b8ln-c2 b8ln-p4 b8ln-p5 b8ln-p6 b8ln-a2 b8ln-a3
 *
 * Nguồn tham khảo (đọc/xem ngày 2026-12-31; các mục ghi [trích] chỉ đọc đoạn trích đã kiểm chứng):
 * - Uỷ hội sông Mê Công (MRC), Poulsen và cộng sự 2004,
 *   https://pdg.mrcmekong.org/wp-content/uploads/2026/09/34_Poulsen-A.-F.-2004.pdf [trích]:
 *   cá linh đẻ đầu mùa lũ; trứng và cá bột trôi vào đồng ngập, lớn ở đó, nước rút thì ra sông;
 *   mùa khô ở hố sâu; khoảng 50% lượng cá ở hàng đáy Tonle Sap từ tháng 11 tới tháng 2; tháng 6–7
 *   rất nhiều cá bột trôi qua An Giang, Đồng Tháp.
 * - MRC, báo cáo kĩ thuật số 8,
 *   https://archive.iwlearn.org/mrcmekong.org/download/free_download/Technical_paper8.pdf [trích]:
 *   lấy mẫu 45 ngày tháng 6–7/1999 ở hai điểm tại An Giang: 127 loài trong dòng cá con trôi; ba
 *   nơi sống tách nhau theo mùa.
 * - MRC 2015, https://doi.org/10.52107/mrc.ajg82y [trích]:
 *   cá bột dưới 15 ngày tuổi có thể đã trôi vài trăm kilômét (ước tính cao nhất).
 * - PLOS ONE 2014, https://journals.plos.org/plosone/article?id=10.1371/journal.pone.0103722 [trích]:
 *   đẻ mùa mưa, rộ khoảng tháng 5–6; đầu mùa khô cá con rời đồng theo nước rút.
 * - KHAM PHA AN GIANG, https://www.youtube.com/watch?v=HQDnsx7RdJ0 [xem]:
 *   cá linh đầy khoang vỏ lãi ở đồng lũ An Phú, bán cho thương lái.
 * - Mekong River Commission, https://www.youtube.com/watch?v=VD206UnYmB4 [xem]:
 *   sông Tonle Sap đổi chiều theo mùa, hồ rộng ra gấp nhiều lần, nước rút là lúc cá di cư.
 * - Kiến thức chung: lưới mắt dày và đê bao kín làm cá ít đi; lượng rong tảo đổi theo số cá ăn nó.
 *
 * Quy ước số liệu: tình huống nước về trễ ở b8ln-c1, chọn việc ở b8ln-c2, chuỗi thức ăn ở
 * b8ln-p1, đê bao vụ ba ở b8ln-p3, 400 000 cá bột × 25% × 4% = 4 000 con ở b8ln-p4, bảng bốn
 * cánh đồng A–D ở b8ln-p6, hai cánh đồng cạnh nhau ở b8ln-a1, máng thử hạt nhựa ở b8ln-a2 và
 * các ca trò 1 đều là giả sử (ghi rõ trên màn hình). */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card;

  var INK = '#0f172a', RED = '#dc2626', BLUE = '#1d4ed8', GREEN = '#15803d', LINE = '#334155',
    SLATE = '#64748b', SKY = '#e0f2fe', RIVER_LT = '#d97706', DEEP = '#78350f',
    FIELD_LT = '#bae6fd', BANK = '#a16207', DRY = '#d6b98c', GRASS = '#16a34a', AMBER = '#f59e0b',
    SILVER = '#cbd5e1', FISH_TOP = '#475569';

  function path(d, stroke, sw, extra) {
    return '<path d="' + d + '" fill="none" stroke="' + (stroke || LINE) + '" stroke-width="' + (sw || 2) + '"' + (extra || '') + '/>';
  }
  function rect(x, y, w, h, fill, stroke, sw, rx, extra) {
    return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '"' +
      (rx ? ' rx="' + rx + '"' : '') + ' fill="' + fill + '"' +
      (stroke ? ' stroke="' + stroke + '" stroke-width="' + (sw || 1.6) + '"' : '') + (extra || '') + '/>';
  }
  function dot(cx, cy, r, fill, stroke, sw) {
    return '<circle cx="' + cx + '" cy="' + cy + '" r="' + r + '" fill="' + fill + '"' +
      (stroke ? ' stroke="' + stroke + '" stroke-width="' + (sw || 1.4) + '"' : '') + '/>';
  }
  function poly(pts, fill, stroke, sw) {
    return '<polygon points="' + pts + '" fill="' + fill + '"' +
      (stroke ? ' stroke="' + stroke + '" stroke-width="' + (sw || 1.4) + '"' : '') + '/>';
  }
  function linhFish(cx, cy, s, flip) {
    var k = s || 1, d = flip ? -1 : 1;
    var body = '<path d="M' + (cx + 18 * k * d) + ',' + cy +
      ' Q' + (cx + 6 * k * d) + ',' + (cy - 8 * k) + ' ' + (cx - 12 * k * d) + ',' + (cy - 3 * k) +
      ' L' + (cx - 16 * k * d) + ',' + cy +
      ' L' + (cx - 12 * k * d) + ',' + (cy + 3 * k) +
      ' Q' + (cx + 6 * k * d) + ',' + (cy + 8 * k) + ' ' + (cx + 18 * k * d) + ',' + cy + ' Z"' +
      ' fill="' + SILVER + '" stroke="' + LINE + '" stroke-width="' + (1.3 * k).toFixed(1) + '"/>';
    var back = '<path d="M' + (cx + 16 * k * d) + ',' + (cy - 1 * k) +
      ' Q' + (cx + 4 * k * d) + ',' + (cy - 7 * k) + ' ' + (cx - 12 * k * d) + ',' + (cy - 2.5 * k) +
      ' Q' + (cx + 2 * k * d) + ',' + (cy - 2 * k) + ' ' + (cx + 16 * k * d) + ',' + (cy - 1 * k) + ' Z"' +
      ' fill="' + FISH_TOP + '"/>';
    var tail = poly(
      (cx - 14 * k * d) + ',' + cy + ' ' +
      (cx - 24 * k * d) + ',' + (cy - 7 * k) + ' ' +
      (cx - 20 * k * d) + ',' + cy + ' ' +
      (cx - 24 * k * d) + ',' + (cy + 7 * k),
      SILVER, LINE, (1.1 * k).toFixed(1)
    );
    var fin = poly(
      (cx + 2 * k * d) + ',' + (cy - 6 * k) + ' ' +
      (cx - 5 * k * d) + ',' + (cy - 12 * k) + ' ' +
      (cx - 8 * k * d) + ',' + (cy - 4 * k),
      FISH_TOP, LINE, (1.0 * k).toFixed(1)
    );
    var eye = dot(cx + 11 * k * d, cy - 1.5 * k, 1.8 * k, INK);
    return tail + fin + body + back + eye;
  }
  function fry(cx, cy, flip) {
    var d = flip ? -1 : 1;
    return '<ellipse cx="' + cx + '" cy="' + cy + '" rx="4.5" ry="2.2" fill="#e2e8f0" stroke="' + SLATE + '" stroke-width="0.9"/>' +
      path('M' + (cx - 4.5 * d) + ',' + cy + ' L' + (cx - 10 * d) + ',' + (cy - 1.5) + ' M' + (cx - 4.5 * d) + ',' + cy + ' L' + (cx - 10 * d) + ',' + (cy + 1.5), SLATE, 1) +
      dot(cx + 2.2 * d, cy - 0.5, 1.1, INK);
  }
  function riverScene(x, y, w, h, hasHole) {
    var s = rect(x, y, w, h, SKY, LINE, 1.6, 8) +
      rect(x + 1, y + h * 0.45, w - 2, h * 0.54, RIVER_LT, null);
    if (hasHole) {
      s += poly(
        (x + 1) + ',' + (y + h * 0.72) + ' ' +
        (x + w * 0.34) + ',' + (y + h * 0.72) + ' ' +
        (x + w * 0.44) + ',' + (y + h - 2) + ' ' +
        (x + w * 0.66) + ',' + (y + h - 2) + ' ' +
        (x + w * 0.76) + ',' + (y + h * 0.72) + ' ' +
        (x + w - 1) + ',' + (y + h * 0.72) + ' ' +
        (x + w - 1) + ',' + (y + h - 1) + ' ' +
        (x + 1) + ',' + (y + h - 1),
        DEEP, LINE, 1.2
      );
    }
    s += S.arrow(x + 18, y + h * 0.62, x + w - 24, y + h * 0.62, '#fef3c7', 3);
    return s;
  }
  function fieldRiver(x, y, w, h, opts) {
    opts = opts || {};
    var rw = Math.round(w * 0.34), fx = x + rw + 12, fw = w - rw - 12;
    var s = rect(x, y, w, h, SKY, LINE, 1.6, 8) +
      rect(x + 1, y + 1, rw, h - 2, RIVER_LT, null) +
      S.arrow(x + 12, y + h * 0.5, x + rw - 10, y + h * 0.5, '#fef3c7', 2.8);
    s += rect(fx, y + 1, fw - 1, h - 2, opts.dry ? DRY : FIELD_LT, null);
    if (opts.dry) {
      s += path('M' + (fx + 18) + ',' + (y + 34) + ' L' + (fx + 38) + ',' + (y + 52) + ' L' + (fx + 26) + ',' + (y + 72), BANK, 1.5) +
        path('M' + (fx + 62) + ',' + (y + 42) + ' L' + (fx + 82) + ',' + (y + 60) + ' L' + (fx + 70) + ',' + (y + 84), BANK, 1.5);
    } else {
      for (var i = 0; i < 4; i++) {
        var gx = fx + 18 + i * Math.round((fw - 36) / 3);
        var gy = y + h - 26 - (i % 2) * 16;
        s += path('M' + gx + ',' + gy + ' L' + (gx - 5) + ',' + (gy - 16) + ' M' + gx + ',' + gy + ' L' + (gx + 5) + ',' + (gy - 18), GRASS, 2.2);
      }
    }
    var gaps = opts.gaps == null ? 1 : opts.gaps;
    var bx = x + rw;
    if (gaps === 0) {
      s += rect(bx, y + 1, 12, h - 2, BANK, LINE, 1.2);
    } else {
      s += rect(bx, y + 1, 12, h * 0.34, BANK, LINE, 1.2) +
        rect(bx, y + h * 0.66, 12, h * 0.33, BANK, LINE, 1.2);
    }
    return s;
  }

  function nbVi(s) {
    return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')
      .replace(/(\d) (ngày|tháng|khe|km|con|loài|lần|câu|chặng|màu|m)(?![a-zà-ỹ²³])/g, '$1\u00a0$2');
  }
  function nbEn(s) {
    return s.replace(/(\d) (days?|months?|gaps?|km|fish|species|tries|cases?|stages?|colours?|sentences?|m)(?![a-z²³])/g, '$1\u00a0$2');
  }
  function q(vi, en) { return { vi: nbVi(vi), en: nbEn(en) }; }
  function lab(x, y, vi, en, fill, size) {
    return S.t(x, y, nbVi(vi), nbEn(en), { size: size || 22, weight: 700, fill: fill || INK });
  }
  function same(x, y, s, fill, size) {
    var v = nbVi(s);
    return S.t(x, y, v, v, { size: size || 22, weight: 800, fill: fill || INK });
  }
  function go(x1, y1, x2, y2, c, w) { return S.arrow(x1, y1, x2, y2, c || SLATE, w || 4.2); }

  /* ---------- Hook figure ---------- */
  var figHook = card(
    fieldRiver(12, 16, 174, 152, { dry: true, gaps: 0 }) +
    go(190, 92, 212, 92, SLATE, 4.2) +
    fieldRiver(216, 16, 172, 152, { gaps: 1 }) +
    linhFish(318, 68, 0.72, false) + linhFish(344, 102, 0.72, true) + linhFish(316, 128, 0.72, false) +
    same(344, 52, '?', RED, 34) +
    lab(99, 206, 'ruộng khô', 'dry field', BANK) +
    lab(302, 206, 'nước đầy cá', 'flood fish', BLUE),
    244
  );

  /* ---------- Chain 1 figures (4 items) ---------- */
  var figSpawn = card(
    riverScene(16, 18, 368, 150, false) +
    linhFish(96, 124, 1.15, false) +
    dot(126, 126, 3, AMBER) + dot(136, 120, 3, AMBER) + dot(142, 130, 3, AMBER) +
    fry(210, 122) + fry(246, 134) + fry(284, 118) + fry(318, 132) +
    lab(200, 208, 'đẻ sông trên, trôi xuôi', 'spawn up, drift down', BLUE),
    246
  );

  var figDrift = card(
    riverScene(16, 18, 368, 150, false) +
    fry(86, 126) + fry(128, 116) + fry(168, 134) + fry(214, 120) + fry(258, 132) + fry(304, 124) +
    lab(200, 208, 'cá bột yếu, theo dòng', 'weak fry ride flow', INK),
    246
  );

  var figNursery = card(
    fieldRiver(16, 18, 368, 150, { gaps: 1 }) +
    go(118, 92, 186, 92, BLUE, 4) +
    linhFish(242, 68, 0.85, false) + linhFish(304, 102, 0.95, true) + linhFish(254, 132, 0.85, false) +
    dot(216, 112, 5, GRASS) + dot(334, 72, 5, GRASS) +
    lab(200, 208, 'đồng ngập giàu mồi, dễ trốn', 'flooded field: food & cover', GREEN),
    246
  );

  var figReturn = card(
    riverScene(16, 18, 368, 150, true) +
    go(326, 96, 212, 96, BLUE, 3.8) +
    linhFish(282, 112, 0.82, true) + linhFish(206, 146, 0.82, false) + linhFish(228, 132, 0.78, true) +
    lab(200, 208, 'nước rút ra sông, trú hố sâu', 'drain to river & deep holes', DEEP),
    246
  );

  /* ---------- Chain 2 figures (4 items, including figRealNum with exact prompt layout) ---------- */
  var figThree = card(
    rect(14, 24, 108, 126, '#fef3c7', RIVER_LT, 2, 10) +
    linhFish(68, 98, 0.9, false) +
    go(126, 86, 142, 86, LINE, 3.5) +
    rect(146, 24, 108, 126, FIELD_LT, GREEN, 2, 10) +
    linhFish(200, 98, 0.75, false) +
    go(258, 86, 274, 86, LINE, 3.5) +
    rect(278, 24, 108, 126, '#e2e8f0', DEEP, 2, 10) +
    linhFish(332, 98, 0.85, true) +
    lab(68, 198, 'đẻ sông', 'spawn', RIVER_LT) +
    lab(200, 198, 'lớn đồng', 'grow', GREEN) +
    lab(330, 198, 'hố sâu', 'holes', DEEP),
    236
  );

  var figWeb = card(
    rect(16, 26, 102, 126, '#dcfce7', GREEN, 2, 10) +
    dot(54, 96, 10, GRASS) + dot(80, 108, 9, GRASS) + dot(72, 80, 8, BANK) +
    go(122, 90, 144, 90, LINE, 3.8) +
    rect(148, 26, 104, 126, FIELD_LT, BLUE, 2, 10) +
    linhFish(200, 90, 1.05, false) +
    go(256, 90, 278, 90, LINE, 3.8) +
    rect(282, 26, 102, 126, '#fee2e2', RED, 2, 10) +
    linhFish(333, 90, 1.25, true) +
    lab(72, 200, 'rong mùn', 'algae', GREEN) +
    lab(200, 200, 'cá linh', 'linh fish', BLUE) +
    lab(328, 200, 'cá lóc', 'hunters', RED),
    238
  );

  var figSurvival = card(
    fieldRiver(16, 18, 168, 150, { gaps: 1 }) +
    linhFish(126, 70, 0.65, false) + linhFish(146, 102, 0.65, true) + linhFish(124, 130, 0.65, false) +
    fieldRiver(216, 18, 168, 150, { dry: true, gaps: 0 }) +
    lab(100, 208, 'năm nước lớn', 'high flood year', GREEN) +
    lab(300, 208, 'năm nước nhỏ', 'low flood year', RED),
    246
  );

  /* Exact prompt spec for figRealNum: box 1 y=62 text y=88; box 2 y=130 text y=156; height 206 */
  var figRealNum = card(
    lab(200, 32, 'Số liệu đo thực tế (MRC)', 'Measured MRC data', BLUE) +
    rect(16, 62, 368, 58, '#f8fafc', BLUE, 2, 8) +
    lab(200, 86, 'An Giang 1999: 127 loài', 'An Giang 1999: 127 species', INK) +
    rect(16, 132, 368, 58, '#f8fafc', GREEN, 2, 8) +
    lab(200, 156, 'Tonle Sap 11–2: ~50%', 'Tonle Sap Nov–Feb: ~50%', GREEN),
    208
  );

  /* ---------- Summary map ---------- */
  var figSummary = card(
    rect(16, 16, 168, 104, '#fef3c7', RIVER_LT, 1.8, 10) +
    linhFish(76, 74, 0.9, false) + fry(136, 70) + fry(154, 82) +
    rect(216, 16, 168, 104, FIELD_LT, GREEN, 1.8, 10) +
    linhFish(282, 66, 0.85, false) + linhFish(328, 86, 0.85, true) +
    path('M200,136 V260', '#cbd5e1', 2) +
    lab(100, 166, 'đẻ → trôi', 'spawn → drift', RIVER_LT) +
    lab(300, 166, 'lớn ở đồng', 'grow on field', GREEN) +
    lab(100, 226, 'rút → hố sâu', 'retreat to holes', DEEP) +
    lab(300, 226, 'giữ lối thông', 'keep paths open', BLUE),
    270
  );

  /* ---------- Question figures (STRICTLY NEUTRAL, NO answers shown) ---------- */
  var figC1 = card(
    riverScene(16, 18, 168, 150, false) +
    linhFish(76, 126, 0.95, false) + fry(128, 118) + fry(146, 132) +
    fieldRiver(216, 18, 168, 150, { dry: true, gaps: 0 }) +
    same(336, 140, '?', RED, 30) +
    lab(100, 208, 'cá mẹ vẫn đẻ', 'adults spawn', RIVER_LT) +
    lab(300, 208, 'chưa tràn bờ', 'no flood', RED),
    246
  );

  var figC2 = card(
    fieldRiver(16, 18, 220, 152, { gaps: 1 }) +
    linhFish(166, 86, 0.8, false) + linhFish(192, 116, 0.8, true) +
    rect(250, 18, 134, 152, '#ffffff', SLATE, 1.8, 10) +
    same(317, 104, '?', RED, 40) +
    lab(200, 208, 'chọn 1 việc giữ đàn cá?', 'pick 1 way to keep fish?', BLUE),
    246
  );

  var figP1 = card(
    rect(14, 48, 80, 74, '#ffffff', LINE, 1.8, 8) +
    dot(44, 86, 8, GRASS) + dot(64, 92, 7, GRASS) +
    go(98, 86, 118, 86, LINE, 3.2) +
    rect(122, 48, 84, 74, '#ffffff', LINE, 1.8, 8) +
    linhFish(164, 86, 0.8, false) +
    go(210, 86, 230, 86, LINE, 3.2) +
    rect(234, 48, 84, 74, '#ffffff', LINE, 1.8, 8) +
    linhFish(276, 86, 1.0, true) +
    go(322, 86, 342, 86, LINE, 3.2) +
    same(366, 94, '?', RED, 34) +
    lab(54, 166, 'rong?', 'algae?', INK) +
    lab(166, 166, 'linh ít', 'few linh', BLUE) +
    lab(286, 166, 'cá lóc?', 'hunters?', INK) +
    lab(200, 220, 'mắt xích khác đổi sao?', 'how do other links shift?', BLUE),
    250
  );

  var figP2 = card(
    fieldRiver(16, 18, 168, 150, { dry: true, gaps: 0 }) +
    go(190, 92, 210, 92, LINE, 4) +
    fieldRiver(216, 18, 168, 150, { gaps: 1 }) +
    linhFish(318, 88, 0.82, false) +
    same(348, 56, '?', RED, 32) +
    lab(200, 208, 'nhận xét của bạn Khang', 'Khang’s claim', INK),
    246
  );

  var figP3 = card(
    fieldRiver(16, 18, 224, 152, { dry: true, gaps: 0 }) +
    rect(90, 18, 18, 152, '#64748b', LINE, 2) +
    same(164, 142, '?', RED, 30) +
    same(52, 54, '?', BLUE, 30) +
    rect(254, 18, 130, 152, '#ffffff', SLATE, 1.8, 10) +
    lab(319, 86, 'đê kín', 'closed', INK) +
    lab(319, 132, 'vụ ba', 'dike', INK) +
    lab(200, 208, 'đồng và sông đổi sao?', 'field & river change?', BLUE),
    246
  );

  var figP4 = card(
    rect(14, 16, 372, 62, '#e0f2fe', BLUE, 2, 10) +
    lab(200, 44, '400 000 cá bột', '400 000 fry', BLUE) +
    rect(14, 88, 180, 62, '#dcfce7', GREEN, 2, 10) +
    lab(104, 116, 'vào đồng 25%', '25% enter', GREEN) +
    rect(206, 88, 180, 62, '#fef3c7', BANK, 2, 10) +
    lab(296, 116, 'sống ra 4%', '4% return', BANK) +
    rect(156, 160, 88, 46, '#f8fafc', SLATE, 2, 10, ' stroke-dasharray="6 4"') +
    same(200, 192, '?', RED, 30) +
    lab(200, 236, 'mấy con ra lại sông?', 'how many return?', RED),
    272
  );

  var figP5 = (function () {
    var xs = [44, 122, 200, 278, 356];
    var s = '';
    xs.forEach(function (cx, i) {
      s += rect(cx - 27, 74, 54, 62, '#dbeafe', BLUE, 2.5, 10) + same(cx, 114, String(i + 1), BLUE, 26);
      if (i < 4) s += go(cx + 30, 105, xs[i + 1] - 30, 105, LINE, 3.5);
    });
    return card(s, 176);
  })();

  var figP6 = (function () {
    var rows = [
      ['A', '90', '0'],
      ['B', '20', '5'],
      ['C', '75', '4'],
      ['D', '30', '1']
    ];
    var s = lab(48, 28, 'Đồng', 'Field', INK) +
      lab(182, 28, 'Ngày ngập', 'Flood days', BLUE) +
      lab(326, 28, 'Khe / km', 'Gaps / km', GREEN) +
      path('M8,62 H392', SLATE, 2);
    rows.forEach(function (r, i) {
      var y0 = 68 + 62 * i;
      s += rect(8, y0, 384, 58, '#ffffff', '#cbd5e1', 1.4, 6, ' class="trow" data-field="' + r[0] + '"') +
        same(48, y0 + 37, r[0], INK) +
        same(182, y0 + 37, r[1], INK) +
        same(326, y0 + 37, r[2], INK);
    });
    return card(s + lab(200, 340, 'đồng nào đạt cả hai?', 'which field fits both?', BLUE), 380);
  })();

  var figA1 = card(
    fieldRiver(16, 18, 168, 150, { gaps: 1 }) +
    linhFish(122, 68, 0.72, false) + linhFish(146, 102, 0.72, true) + linhFish(126, 130, 0.72, false) +
    fieldRiver(216, 18, 168, 150, { gaps: 1 }) +
    same(324, 98, '?', RED, 36) +
    lab(100, 208, 'trên: đầy', 'upper: full', GREEN) +
    lab(300, 208, 'dưới: vắng', 'lower: empty', RED),
    246
  );

  var figA2 = card(
    rect(16, 22, 368, 142, '#ffffff', LINE, 1.8, 10) +
    rect(34, 48, 332, 38, FIELD_LT, BLUE, 1.8, 6) +
    dot(68, 67, 5, AMBER, LINE, 1.2) + go(88, 67, 176, 67, BLUE, 3.2) +
    rect(34, 106, 332, 38, FIELD_LT, BLUE, 1.8, 6) +
    dot(68, 125, 5, AMBER, LINE, 1.2) + go(88, 125, 290, 125, BLUE, 4.5) +
    same(338, 134, '?', RED, 30) +
    lab(200, 204, 'bày thử sao công bằng?', 'make trough test fair?', BLUE),
    242
  );

  var figA3 = card(
    rect(16, 18, 368, 150, '#ffffff', LINE, 1.8, 10) +
    path('M200,32 V154', '#cbd5e1', 2) +
    lab(108, 66, 'Vớt hết đi,', 'Catch all,', INK) +
    lab(108, 120, 'lại có thôi!', 'more next yr!', INK) +
    same(292, 104, '?', SLATE, 36) +
    lab(108, 206, 'Chú hàng xóm', 'Neighbour', INK) +
    lab(292, 206, 'Con đáp sao?', 'Your reply?', INK),
    244
  );

  var altSpawn = q('Sông chảy từ trái sang phải: cá linh mẹ đẻ trứng ở thượng nguồn, cá bột trôi theo dòng về hạ lưu.', 'River flowing left to right: adult linh fish spawns upstream and fry drift downstream.');
  var altNursery = q('Nước sông tràn qua khe bờ đưa cá linh con vào đồng ngập nông có cỏ và gốc lúa.', 'River water flows through a bank gap carrying young linh fish into a shallow grassy flooded field.');
  var altThree = q('Ba khung nối mũi tên: sông thượng nguồn để đẻ, đồng ngập để lớn và hố sâu lòng sông để trú mùa khô.', 'Three linked frames: upstream river to spawn, flooded field to grow, deep riverbed holes for dry season.');
  var altWeb = q('Chuỗi thức ăn: rong mùn nối mũi tên sang cá linh, cá linh nối mũi tên sang cá lóc và cò.', 'Food chain: algae and detritus point to linh fish, which points to snakehead and egrets.');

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
    id: 'b8-linh-fish',
    version: 1,
    minutes: 30,
    summary: q('Bài mở rộng về quần thể và hệ sinh thái. Ruộng khô nứt không một con cá, vì sao nước đổ là đầy cá linh?',
      'An extension on populations and ecosystems. Dry cracked fields hold no fish, yet floodwater fills them with linh fish — why?'),
    terms: [
      q('môi trường sống', 'habitat'),
      q('quần thể', 'population'),
      q('lưới thức ăn', 'food web'),
      q('nhân tố sinh thái', 'ecological factor'),
      q('di cư', 'migration'),
      q('vòng đời', 'life cycle')
    ],
    videos: [
      { kind: 'video', lang: 'vi', source: 'KHAM PHA AN GIANG', verified: '2026-12-31', title: q('Cá linh, sản vật mùa nước nổi An Giang', 'Linh fish, a flood-season speciality of An Giang (in Vietnamese)'), url: 'https://www.youtube.com/watch?v=HQDnsx7RdJ0' },
      { kind: 'video', lang: 'en', source: 'Mekong River Commission', verified: '2026-12-31', title: q('Nơi nào có nước, nơi đó có cá (tiếng Anh)', 'Where there is water there is fish'), url: 'https://www.youtube.com/watch?v=VD206UnYmB4' }
    ],
    steps: {
      hook: {
        scenario: q('Tháng khô, ruộng đầu nguồn An Giang nứt nẻ, không một con cá. Nước sông đỏ phù sa tràn vào được ít tuần, lưới đã đầy cá linh nhỏ bằng đầu đũa. Nước rút, đồng cạn, cá lại biến mất.',
          'In the dry months, An Giang fields crack open with not a single fish. Weeks after muddy river water floods in, nets fill with chopstick-tip linh fish. When water drains, they vanish.'),
        prompt: q('Theo con, đàn cá linh nhỏ đầy đồng mỗi mùa lũ đến từ đâu?',
          'Where do you think all those young linh fish in the flooded fields come from?'),
        figure: { svg: figHook, alt: q('Bên trái là ruộng khô nứt không có cá; mũi tên sang phải là ruộng ngập nước đầy cá linh nhỏ kèm dấu hỏi.',
          'Left shows a dry cracked fishless field; right shows a flooded field full of young linh fish with a question mark.') },
        options: [
          { text: q('Cá sống sẵn trong ao nhà gần đó, nước lên thì tràn sang đồng', 'They live in nearby ponds and spill into the fields when water rises') },
          { text: q('Trứng và cá bột trôi từ sông trên theo lũ vào đồng', 'Eggs and fry drift from rivers into fields with floods') },
          { text: q('Cá con tự bơi ngược từ ngoài biển vào tận các cánh đồng xa', 'Young fish swim all the way in from the sea to inland fields') }
        ],
        answer: 1,
        reveal: q('Cá linh không phải cá ao, cũng không bơi từ biển vào. Đầu mùa lũ, cá lớn đẻ ở sông thượng nguồn; trứng và cá bột trôi theo dòng chảy rồi theo nước tràn vào đồng ngập lớn lên.', 'Linh fish are not pond fish, nor do they swim in from the sea. Early in the flood, adults spawn upstream; eggs and fry drift with the current, then spill into flooded fields and grow.')
      },
      explore: {
        intro: q('Mùa lũ mẫu (đồng ngập 60 ngày, có vài khe thông sông, cá mẹ đông vừa) và các ca ở trò 1 đều là giả sử. Con đoán trước rồi mới xem kết quả.',
          'The baseline flood (60 days flooded, several river gaps, moderate adults) and cases in game 1 are supposed. Guess first, then see the result.'),
        widget: 'b8-linh-fish/lab',
        tasks: [
          { id: 'b8ln-t1', auto: true, text: q('Mở Cuối mùa đồng nhiều cá linh hơn hay ít hơn? Đoán đúng ngay lần đầu ở 4 câu.', 'Open More or fewer linh fish on the field at season’s end? Get 4 cases right on the first guess.') },
          { id: 'b8ln-t2', auto: true, text: q('Mở Dấu này nói gì? Đoán đúng ngay lần đầu ở 4 câu.', 'Open What does this clue say? Get 4 cases right on the first guess.') },
          { id: 'b8ln-t3', auto: false, text: q('Tự trả lời rồi đánh dấu: vì sao đổi màu phao hay sơn thước đo không đổi số cá, còn bịt khe lại đổi?', 'Answer for yourself, then tick: why do float colour or painted gauges leave fish unchanged while blocking gaps cuts them?') }
        ]
      },
      why: {
        blocks: [
          {
            type: 'chain',
            title: q('Vòng đời cá linh theo con nước', 'The linh fish life cycle with the flood'),
            items: [
              { svg: figSpawn, alt: altSpawn,
                text: q('Đầu mùa lũ (tháng 5–7), phần lớn cá lớn đẻ ở sông thượng nguồn; trứng và cá bột trôi theo dòng.', 'In early flood (May–July), most adults spawn upstream; eggs and fry drift downstream with the river.') },
              { svg: figDrift, alt: q('Cá bột nhỏ xíu được mũi tên dòng sông chảy mạnh cuốn từ trái sang phải.', 'Tiny fish fry carried from left to right by a strong river current arrow.'),
                text: q('Cá bột mới nở bơi rất yếu, cần dòng nước chảy mạnh đưa đi xa tới vùng giàu thức ăn.', 'Newly hatched fry swim very weakly and need strong currents to reach food-rich areas far downstream.') },
              { svg: figNursery, alt: altNursery,
                text: q('Nước tràn bờ đưa cá con vào đồng ngập rộng, nông, ấm, nhiều rong tảo, mùn và cỏ để trốn.', 'Overbank water carries fry into wide, warm flooded fields rich in algae, detritus and grassy shelter.') },
              { svg: figReturn, alt: q('Cá linh bơi từ đồng ra sông rồi rút xuống trú trong hố sâu lòng sông vào mùa khô.', 'Linh fish leave the field for the river and shelter in deep riverbed holes in dry season.'),
                text: q('Cuối năm nước rút, cá **di cư** ra sông bơi ngược lên, trú ở hố sâu lòng sông qua mùa khô.', 'As floods recede, fish **migrate** back to the river, swimming upstream to deep holes for dry season.') }
            ]
          },
          { type: 'callout', kind: 'myth', text: q('Nước rút thì cá linh chết hết trên đồng? Không. Phần lớn cá kịp theo dòng nước rút qua kênh trở ra sông.', 'Do linh fish all die when fields drain? No. Most follow receding water through canals back to the river.') },
          {
            type: 'check',
            question: mc('b8ln-c1', 'explain',
              q('Giả sử năm nay cá mẹ vẫn đẻ nhiều, nhưng nước về trễ, không tràn bờ ruộng. Cuối mùa lưới ở sông và đồng đều rất ít cá linh cỡ ngón tay. Vì sao?',
                'Suppose adults are plentiful and spawn well, yet floods arrive late and too low to overtop field banks. Late-season nets catch very few finger-sized fish. Why?'),
              [
                [q('Nước thấp nên trứng nở chậm, sang mùa khô cá bột mới trôi về', 'Low water slows hatching, so fry drift down only in the dry season'),
                  q('Trứng nở rồi thì cá bột còn cần tới được chỗ nào mới lớn bằng ngón tay?', 'Once hatched, what place must the fry still reach to grow finger-long?')],
                [q('Nước thấp thì trong hơn, cá con nhìn thấy lưới mà tránh hết', 'Low water is clearer, so young fish see the nets and avoid them'),
                  q('Cá né lưới thì trong sông vẫn còn đông. Con xem lại cá bột có chỗ nào để lớn không.', 'If they only dodged nets, the river would still be full. Check whether the fry had anywhere to grow.')],
                [q('Cá bột không vào được đồng ngập nên thiếu chỗ ăn, trú lớn', 'Fry cannot enter flooded fields, lacking food and cover to grow'),
                  q('Không có nước tràn bờ đưa vào đồng ngập giàu thức ăn và chỗ trú, rất ít cá bột sống tới cỡ ngón tay.', 'Without overbank water carrying fry into food-rich fields, very few survive to finger size.'), true],
                [q('Cá con lớn xong nhưng nằm yên dưới đáy sông không ra lưới', 'Young fish grew fully yet simply hid motionless on the riverbed'),
                  q('Nếu cá con không lên được đồng ngập giàu rong mùn thì chúng có dễ lớn nhanh và đông đúc không?', 'Without reaching algae-rich flooded fields, could young fish easily grow fast and abundant?')]
              ],
              q('Cá linh cần đồng ngập rộng, ấm và nhiều rong mùn để cá bột kiếm ăn, tránh kẻ thù và lớn lên. Nước không tràn bờ làm cá bột mất nơi nuôi lớn nên cuối mùa rất ít cá cỡ ngón tay.',
                'Linh fish need warm, food-rich flooded fields for fry to feed, hide and grow. When floods never overtop banks, fry lose their nursery and few reach finger size.'),
              { svg: figC1, alt: q('Trái là sông có cá mẹ và cá bột; phải là ruộng vẫn khô nứt không ngập kèm dấu hỏi.', 'Left shows river with adults and fry; right shows unflooded dry field with a question mark.') })
          },
          {
            type: 'chain',
            title: q('Ba nơi nối liền, lưới thức ăn và số liệu thật', 'Three linked habitats, food webs and real data'),
            items: [
              { svg: figThree, alt: altThree,
                text: q('**Vòng đời** cá linh cần ba **môi trường sống** nối liền: sông đẻ, đồng ngập lớn, hố sâu qua mùa khô.', 'Their **life cycle** needs three linked **habitats**: spawning river, flooded nursery and deep dry-season holes.') },
              { svg: figWeb, alt: altWeb,
                text: q('Trong **lưới thức ăn**, cá linh ăn rong tảo và mùn, còn cá lóc, cò, diệc và người bắt cá linh.', 'In the **food web**, linh fish eat algae and detritus, while snakehead, egrets, herons and people catch them.') },
              { svg: figSurvival, alt: q('Trái là năm nước lớn đồng ngập nhiều cá; phải là năm nước nhỏ đồng khô ít cá.', 'Left shows a high-flood year with many fish; right shows a low-flood year with few.'),
                text: q('Cá đẻ rất nhiều trứng nhưng đa số cá con bị ăn; năm nước lớn **quần thể** nhiều con sống hơn.', 'Fish lay huge egg clutches yet most fry die; high-flood years let more of the **population** survive.') },
              { svg: figRealNum, alt: q('Hai khung số liệu thực tế MRC: An Giang 1999 có 127 loài cá con trôi trong 45 ngày; Tonle Sap tháng 11 đến 2 cá linh chiếm khoảng 50%.', 'Two MRC data frames: 127 drifting fry species in 45 days in An Giang 1999; linh fish ~50% of Tonle Sap dai catch Nov–Feb.'),
                text: q('Đo ở An Giang (45 ngày, 1999): 127 loài cá con trôi; hàng đáy Tonle Sap (tháng 11–2): cá linh ~50%.', 'An Giang 1999 (45 days): 127 drifting fry species; Tonle Sap nets (Nov–Feb): ~50% linh fish.') }
            ]
          },
          { type: 'callout', kind: 'myth', text: q('Mùa lũ chỉ toàn gây hại? Không. Lũ lớn có thể gây ngập thiệt hại, nhưng cũng đem phù sa và tạo đồng ngập nuôi cá.', 'Are floods only harmful? No. Severe floods damage homes, yet floods also bring fertile silt and fish nurseries.') },
          {
            type: 'check',
            question: mc('b8ln-c2', 'real-world',
              q('Giả sử một xã muốn các năm sau vẫn còn nhiều cá linh. Chỉ chọn được một việc, việc nào hợp nhất?',
                'Suppose a commune wants plenty of linh fish in future years. Picking only one action, which fits best?'),
              [
                [q('Đầu mùa lũ không giăng lưới mắt dày ở khe nước vào đồng', 'Keep fine-mesh nets off field inlets during early flood'),
                  q('Chừa thông khe nước đầu mùa giúp cá bột vào đồng lớn và giữ đàn cá cho các vụ sau.', 'Leaving early-flood inlets open lets fry enter fields to grow and sustain future seasons.'), true],
                [q('Đắp kín mọi khe bờ để giữ cá ở luôn trong đồng quanh năm', 'Seal every bank gap to keep fish inside the field all year'),
                  q('Mùa khô đồng ruộng cạn nước; đắp kín khe thì cá con mùa sau vào sao được và cá lớn ra hố sâu sao được?', 'Fields dry out in dry season; sealed gaps block new fry entering and adults reaching deep river holes.')],
                [q('Rải thật nhiều thức ăn cho cá ở lòng sông vào giữa mùa khô', 'Scatter lots of fish food into the river during dry season'),
                  q('Mùa khô cá trú yên trong hố sâu; việc chính giúp đàn đông lại nằm ở lúc nước lên vào đồng hay mùa khô?', 'In dry season fish shelter in deep holes; does population growth depend more on dry feeding or flood entry?')],
                [q('Bắt sạch cá lóc và đuổi hết cò, diệc khỏi toàn bộ cánh đồng', 'Catch every snakehead and chase all egrets off the fields'),
                  q('Xáo trộn cả lưới thức ăn không thay được đường vào đồng cho cá bột mỗi đầu mùa lũ.', 'Disrupting the whole food web cannot replace open flood pathways for incoming fry.')]
              ],
              q('Đầu mùa lũ là lúc cá bột theo nước vào đồng lớn lên. Giữ khe nước thông thoáng, không giăng lưới mắt dày giúp nhiều cá con kịp lớn rồi quay ra sông làm cá bố mẹ vụ sau.',
                'Early flood is when fry ride water into fields to grow. Keeping inlets free of fine-mesh nets lets young fish mature and return to spawn next year.'),
              { svg: figC2, alt: q('Sông nối vào đồng ngập có cá linh bơi và khung dấu hỏi chọn một việc giữ đàn cá.', 'River linked to a flooded field with linh fish and a question mark asking which single action helps.') })
          },
          { type: 'callout', kind: 'warning', text: q('Nước lũ chảy xiết, đục, khó thấy hố sâu; trẻ không tự ra đồng ngập, đi xuồng phải mặc áo phao và có người lớn.', 'Floodwater runs fast and muddy, hiding deep holes; children never visit flooded fields alone and wear life jackets with adults.') }
        ]
      },
      summary: {
        figure: { svg: figSummary, alt: q('Tóm tắt bốn ý: đẻ thượng nguồn rồi trôi, lớn ở đồng ngập, nước rút ra hố sâu, giữ lối thông cho cá.', 'Summary of four ideas: spawn upstream and drift, grow on flooded fields, retreat to deep holes, keep paths open.') },
        keyPoints: [
          { svg: figSpawn, alt: altSpawn, text: q('Đầu lũ cá đẻ thượng nguồn; trứng và cá bột trôi về xuôi.', 'Adults spawn upstream early in floods; eggs and fry drift downstream.') },
          { svg: figNursery, alt: altNursery, text: q('Đồng ngập rộng, ấm, giàu rong mùn nuôi cá linh lớn nhanh.', 'Warm, algae-rich flooded fields help young linh fish grow fast.') },
          { svg: figThree, alt: altThree, text: q('Cá cần ba nơi nối liền: sông đẻ, đồng lớn, hố sâu.', 'Fish need three linked habitats: river, flooded field and deep holes.') },
          { svg: figWeb, alt: altWeb, text: q('Cá linh là mắt xích lưới thức ăn; giữ khe thông giúp đàn bền.', 'Linh fish link food webs; open inlets help the population last.') }
        ],
        links: [
          { lesson: 'b8-ecosystem', note: q('Nối bài Hệ sinh thái: cá linh kết nối rong tảo, mùn hữu cơ với cá lóc, chim nước và người.', 'Links to Ecosystems: linh fish connect algae and detritus to snakehead, waterbirds and people.') },
          { lesson: 'b8-populations-communities', note: q('Nối bài Quần thể và quần xã: giữ đường di cư và nơi trú giúp quần thể cá linh không suy giảm.', 'Links to Populations and communities: keeping migration paths and shelters sustains the population.') }
        ]
      },
      practice: {
        questions: [
          mc('b8ln-p1', 'connect',
            q('Nối bài Hệ sinh thái. Xét chuỗi rong tảo → cá linh → cá lóc → người. Giả sử một năm cá linh về rất ít, cuối mùa cá lóc và rong tảo trong đồng dễ đổi thế nào?',
              'Link to Ecosystems. In the chain algae → linh fish → snakehead → people, suppose very few linh fish arrive one year. How may snakehead and algae shift?'),
            [
              [q('Cá lóc tăng vọt vì đồng rộng hơn, còn rong tảo giảm mạnh hết sạch', 'Snakehead surge with extra room while algae drop to zero'),
                q('Nếu nguồn mồi cá linh giảm mạnh, loài ăn nó dễ tăng vọt hay dễ thiếu bớt thức ăn?', 'If prey linh fish drops sharply, would its predator surge or lose a food source?')],
              [q('Cá lóc dễ giảm vì bớt một nguồn mồi; rong tảo dễ tăng vì ít bị ăn', 'Snakehead may fall with less prey; algae may rise as less is eaten'),
                q('Cá lóc còn ăn con khác nên dễ giảm, còn rong tảo bớt cá linh ăn nên có thể tăng lên.', 'Snakehead eat other prey too so they may fall, while algae with fewer grazers may increase.'), true],
              [q('Cả cá lóc lẫn rong tảo đều không đổi vì mỗi loài sống riêng biệt', 'Both snakehead and algae stay unchanged as each lives apart'),
                q('Các mắt xích nối với nhau bằng mũi tên thức ăn có đứng tách riêng hoàn toàn không?', 'Are links joined by food arrows completely independent of one another?')],
              [q('Cá lóc đổi sang ăn thẳng rong tảo nên số cá lóc vẫn y như cũ', 'Snakehead switch to eating algae directly so their numbers stay steady'),
                q('Cá lóc là loài ăn thịt săn cá, tép, ếch; nó có chuyển sang ăn rong tảo thay mồi được không?', 'Snakehead are predators hunting fish, shrimp and frogs; can they switch to grazing algae?')]
            ],
            q('Khi cá linh giảm mạnh, cá lóc bớt một nguồn thức ăn quan trọng nên số lượng dễ giảm (dù vẫn còn mồi khác). Ngược lại, rong tảo bớt bị cá linh ăn nên có thể tăng lên.',
              'With far fewer linh fish, snakehead lose a key food source and may decline (though they eat other prey too). Meanwhile, less grazing lets algae increase.'),
            { svg: figP1, alt: q('Chuỗi thức ăn rong tảo sang cá linh ít, sang cá lóc và dấu hỏi, hỏi các mắt xích khác đổi sao.', 'Food chain from algae to few linh fish to snakehead and a question mark asking how other links change.') }),
          mc('b8ln-p2', 'find-error',
            q('Bạn Khang nói: "Ruộng khô nứt mà nước vô là có cá, vậy cá linh nằm ngủ sẵn dưới bùn." Bạn Khang nhầm ở đâu?',
              'Khang says: "Dry cracked fields suddenly have fish once water enters, so linh fish must sleep under dry mud." Where is Khang wrong?'),
            [
              [q('Khang nói đúng vì mọi loài cá đồng đều ngủ yên dưới lớp bùn khô', 'Khang is right since every field fish sleeps under dry mud'),
                q('Cá linh sống ở hố sâu lòng sông vào mùa khô hay nằm ngủ trong bùn ruộng khô nứt?', 'Do linh fish spend dry season in deep river holes or sleeping inside cracked field mud?')],
              [q('Cá linh ngủ thật, nhưng ngủ dưới mương cạn chứ không ở giữa ruộng', 'They do sleep, but under dry ditches rather than mid-field'),
                q('Mùa khô mương cũng cạn. Cá linh thở bằng mang thì qua mùa khô ở nơi nào còn nước?', 'Ditches dry out too. Breathing with gills, where can linh fish find water all dry season?')],
              [q('Cá linh không ngủ; cứ có nước là người ta thả cá giống xuống ruộng', 'They do not sleep; people stock the fields with young fish each flood'),
                q('Không ai thả mà đồng nào nước sông vào cũng có cá. Vậy cá đi theo cái gì?', 'Nobody stocks them, yet every field the river enters has fish. So what carries them in?')],
              [q('Cá linh không ngủ dưới bùn; trứng và cá bột trôi từ sông vào đồng', 'Linh fish do not sleep in mud; eggs and fry drift in from rivers'),
                q('Đầu mùa lũ, cá lớn đẻ ở sông thượng nguồn rồi dòng nước cuốn trứng và cá bột tràn vào đồng.', 'At flood onset, adults spawn upstream and currents wash eggs and fry into flooded fields.'), true]
            ],
            q('Cá linh không nằm ngủ dưới bùn khô. Mùa khô chúng trú ở hố sâu lòng sông; đầu lũ cá đẻ ở thượng nguồn, rồi trứng và cá bột trôi theo dòng nước tràn vào đồng ngập.',
              'Linh fish do not sleep under dry mud. They spend dry season in deep river holes, spawn upstream as floods begin, and currents carry eggs and fry into fields.'),
            { svg: figP2, alt: q('Bên trái là ruộng khô nứt, mũi tên sang phải là ruộng ngập có cá linh cùng dấu hỏi về nhận xét của bạn Khang.', 'Left shows dry cracked field, arrow right to flooded field with linh fish and a question mark on Khang’s claim.') }),
          mc('b8ln-p3', 'what-if',
            q('Giả sử người ta đắp đê cao quanh một cánh đồng để làm lúa vụ ba, cống đóng suốt mùa lũ. Lượng cá linh trong đồng và khúc sông ngoài đổi ra sao?',
              'Suppose tall dikes surround a field for a third rice crop with sluices closed all flood season. How do linh fish inside and in the outside river change?'),
            [
              [q('Trong đồng hầu như không có cá; khúc sông ngoài cũng dễ giảm cá', 'Almost no linh fish inside; river fish outside may also decline'),
                q('Cống đóng chặn đường nước mang cá bột vào đồng, làm mất chỗ lớn nên cá ra lại sông cũng ít đi.', 'Closed sluices block drifting fry from entering, cutting nursery space so fewer fish return to the river.'), true],
              [q('Trong đồng vẫn có cá như cũ vì nước mưa đọng lại đủ sâu cho cá sống', 'The field keeps as many fish, since rainwater collects deep enough'),
                q('Mưa cho nước thật. Nhưng cống đóng thì cá bột từ sông vào đồng bằng lối nào?', 'Rain does give water. But with the gate shut, how would fry get in from the river?')],
              [q('Khúc sông ngoài đông gấp nhiều lần vì cá bột không cần vào đồng', 'The river outside multiplies since fry never need flooded fields'),
                q('Cá bột ở lại dòng sông chảy xiết, ít chỗ trốn và ít mồi có dễ sống sót bằng trong đồng ngập không?', 'Do fry stuck in fast rivers with less food and cover survive as well as in flooded fields?')],
              [q('Trong đồng có ít cá đi nhưng cá linh trong đồng sẽ to gấp đôi', 'Fewer fish enter the field yet those inside grow twice as large'),
                q('Nếu cống đóng kín suốt mùa lũ ngăn nước sông tràn vào thì cá bột có vào được đồng từ đầu không?', 'If sluices stay shut all flood season, can drifting river fry enter the field at all?')]
            ],
            q('Đê bao đóng cống suốt mùa lũ cắt đứt đường vào đồng ngập nên bên trong hầu như không có cá linh. Mất vùng nuôi lớn làm ít cá con sống sót quay ra sông, nên khúc sông ngoài cũng dễ giảm.',
              'Closed flood dikes cut off field access, leaving almost no linh fish inside. Losing nursery habitat means fewer fry grow and return, so outside river numbers may also fall.'),
            { svg: figP3, alt: q('Bức tường đê cao đóng kín giữa khúc sông bên trái và cánh đồng khô bên phải, hai bên đều có dấu hỏi.', 'Tall closed dike wall between the river on the left and dry field on the right, with question marks on both sides.') }),
          {
            id: 'b8ln-p4', type: 'numeric', kind: 'compute',
            prompt: q('Giả sử 400 000 con cá bột trôi ngang khúc sông. 25% theo nước vào được đồng. Trong số vào đồng, 4% sống tới lúc nước rút ra lại sông. Có bao nhiêu con ra lại sông?',
              'Suppose 400 000 fry drift past a river stretch. 25% enter a flooded field. Of those entering, 4% survive until water drains back to the river. How many return?'),
            figure: { svg: figP4, alt: q('Ba ô dữ kiện giả sử: 400 000 cá bột, vào đồng 25%, sống ra 4%, cùng ô dấu hỏi mấy con ra lại sông.', 'Three supposed tiles: 400 000 fry, 25% enter, 4% return, plus a question mark asking how many return.') },
            answer: 4000, tolerance: 0, unit: q('con', 'fish'),
            commonErrors: [
              { value: 100000, feedback: q('Đó mới là số cá bột vào được đồng. Trong số đó chỉ 4% sống tới lúc nước rút ra sông thôi nhé.', 'That is only the number entering the field. Only 4% of those survive until draining back to the river.') },
              { value: 16000, feedback: q('Con lấy 4% của toàn bộ cá bột trôi qua sông rồi. Phải tính 4% trên phần đã vào được đồng nhé.', 'You took 4% of all drifting fry. Take 4% of the portion that actually entered the field.') },
              { value: 116000, feedback: q('Con đang cộng hai tỉ lệ phần trăm lại. Hai bước lọc nối tiếp nhau thì phải tính lần lượt từng bước nhé.', 'You added the two percentages. Two successive stages must be calculated one after the other.') }
            ],
            wrongFeedback: q('Con tính hai bước: trước hết bao nhiêu cá bột vào được đồng, rồi mấy phần trăm của riêng số đó sống tới lúc ra sông?', 'Work in two steps: first how many fry enter the field, then what percentage of only those survive to return?'),
            hint: q('Tìm 25% của tổng số cá bột để biết số vào đồng, sau đó lấy 4% của kết quả vừa tìm.', 'Find 25% of the total fry entering the field, then take 4% of that result.'),
            explain: q('Số cá bột vào được đồng là 400 000 · 25% = 100 000 con. Số cá sống tới lúc nước rút ra lại sông là 100 000 · 4% = 4 000 con.',
              'Fry entering the field: 400 000 · 25% = 100 000 fish. Survivors returning to the river: 100 000 · 4% = 4 000 fish.')
          },
          {
            id: 'b8ln-p5', type: 'order', kind: 'explain',
            prompt: q('Con xếp năm chặng sau theo đúng thứ tự vòng đời cá linh trong một mùa lũ, từ lúc cá mẹ đẻ trứng tới khi nước cạn.',
              'Put these five stages of the linh fish flood-season cycle in order, from spawning until floodwater drains.'),
            figure: { svg: figP5, alt: q('Năm ô số trống đánh số 1, 2, 3, 4, 5 nối với nhau bằng mũi tên.', 'Five empty numbered boxes 1, 2, 3, 4, 5 joined by arrows.') },
            items: [
              { text: q('Cá mẹ thả trứng ở khúc sông thượng nguồn', 'Adult females release eggs in the upstream river') },
              { text: q('Cá bột bị dòng nước cuốn về phía hạ lưu', 'Tiny fry are carried downstream by the current') },
              { text: q('Cá con theo nước tràn qua bờ vào ruộng', 'Young fish ride overbank water into flooded fields') },
              { text: q('Cá ăn rong và mùn, dài bằng ngón tay', 'Fish eat algae and detritus, growing finger-sized') },
              { text: q('Nước cạn dần, cá kéo ra kênh rồi ra sông', 'Water drains and fish move via canals to the river') }
            ],
            wrongFeedback: q('Chưa đúng trình tự. Hỏi ở từng chặng: việc gì phải xong ngay trước đó thì cá mới tới được chặng này?', 'Not quite in order. At each stage, ask what must finish right before fish can reach this step.'),
            hint: q('Xem cá bắt đầu ở khúc sông nào, đi nhờ gì tới đồng ngập và rời đồng vào lúc nước lên hay nước rút?', 'Check which river stretch starts the cycle, what carries fry to fields, and whether they leave as water rises or falls.'),
            explain: q('Cá mẹ đẻ ở thượng nguồn để cá bột trôi về hạ lưu, theo nước tràn vào đồng ngập ăn rong mùn lớn lên, rồi khi nước cạn dần cá kéo ra kênh về sông.',
              'Adults spawn upstream so fry drift downstream, enter fields with overbank floods, grow finger-sized on algae and detritus, then exit via canals as water drains.')
          },
          mc('b8ln-p6', 'real-world',
            q('Bảng ghi bốn cánh đồng giả sử: số ngày ngập và số khe thông sông mỗi kilômét bờ. Cá con cần ngập ít nhất 60 ngày và ít nhất 3 khe mỗi kilômét. Chọn đồng nào?',
              'Table of four supposed fields: flood days and river gaps per km. Young fish need at least 60 days and at least 3 gaps per km. Which field fits?'),
            [
              [q('Đồng A, vì có thời gian ngập lâu nhất là 90 ngày liền', 'Field A, having the longest flood at 90 days'),
                q('Đồng A ngập lâu nhất thật, nhưng con nhìn sang cột khe thông xem có 0 khe thì cá bột vào sao được?', 'Field A floods longest, yet check the gaps column: with 0 gaps, how can fry enter?')],
              [q('Đồng B, vì có nhiều khe thông với sông nhất là 5 khe', 'Field B, having the most river inlets at 5 gaps'),
                q('Đồng B mở nhiều khe thật, nhưng chỉ ngập 20 ngày có đạt điều kiện ít nhất 60 ngày không?', 'Field B has many gaps, yet does 20 days meet the 60-day minimum?')],
              [q('Đồng C, vì ngập 75 ngày và có 4 khe thông mỗi kilômét', 'Field C, flooded 75 days with 4 gaps per km'),
                q('Đồng C đạt cả hai điều kiện: 75 ngày (≥ 60) và 4 khe/km (≥ 3).', 'Field C meets both rules: 75 days (≥ 60) and 4 gaps/km (≥ 3).'), true],
              [q('Đồng D, vì vừa có khe thông sông vừa ngập được 30 ngày', 'Field D, with an open gap and 30 flood days'),
                q('Con so lại cả hai cột của đồng D với mốc 60 ngày và 3 khe/km xem có đạt mốc nào không nhé.', 'Compare both columns of Field D against 60 days and 3 gaps/km — does it meet either?')]
            ],
            q('Chỉ đồng C thoả cả hai điều kiện: ngập 75 ngày (≥ 60) và có 4 khe/km (≥ 3). Đồng A kín khe (0), đồng B ngập quá ngắn (20 ngày), còn đồng D thiếu cả hai.',
              'Only Field C meets both limits: 75 days (≥ 60) and 4 gaps/km (≥ 3). Field A has 0 gaps, Field B floods only 20 days, and Field D misses both.'),
            { svg: figP6, alt: q('Bảng bốn đồng giả sử A, B, C, D: A 90 ngày và 0 khe; B 20 ngày và 5 khe; C 75 ngày và 4 khe; D 30 ngày và 1 khe.', 'Table of four supposed fields: A 90 days, 0 gaps; B 20 days, 5 gaps; C 75 days, 4 gaps; D 30 days, 1 gap.') })
        ]
      },
      apply: {
        intro: q('Ba tình huống về hai cánh đồng cạnh nhau, bày thử máng nước và trò chuyện với chú hàng xóm. Tất cả đều là giả sử.',
          'Three situations about two neighbouring fields, a fair trough test, and replying to a neighbour. All are supposed.'),
        questions: [
          mc('b8ln-a1', 'real-world',
            q('Giả sử hai cánh đồng cạnh nhau, ngập sâu và lâu như nhau; đồng trên đầy cá con, đồng dưới gần như không có. Nghi điều gì trước và kiểm thế nào?',
              'Suppose two neighbouring fields flood equally deep and long; the upper is full of fry while the lower has almost none. What to suspect and check?'),
            [
              [q('Nghi đồng dưới ít rong hơn; vớt rong ở hai đồng lên rồi đem cân', 'Suspect less algae in the lower field; collect and weigh algae from both'),
                q('Ít rong thì cá lớn chậm. Nhưng gần như không có con nào thì phải hỏi điều gì trước?', 'Less algae means slower growth. But with almost no fish at all, what should you ask first?')],
              [q('Nghi cò ăn hết cá ở đồng dưới; ngồi trên bờ đếm cò suốt một buổi', 'Suspect egrets ate the fish below; sit on the bank and count egrets'),
                q('Hai đồng sát nhau, cò bay qua lại cả hai. Cái gì chỉ riêng đồng dưới mới có?', 'The fields are side by side and egrets visit both. What is different only in the lower one?')],
              [q('Nghi năm nay cá mẹ đẻ ít; hỏi người bắt cá ở khúc sông phía trên', 'Suspect few eggs this year; ask fishers on the river upstream'),
                q('Cá mẹ đẻ ít thì đồng trên cũng phải vắng, mà đồng trên lại đầy cá.', 'With few eggs, the upper field would be empty too, yet it is full of fish.')],
              [q('Nghi đường nước bị chặn hay giăng lưới mắt dày; cùng người lớn xem khe', 'Suspect a blocked inlet or fine net; check gaps with an adult'),
                q('Đi cùng người lớn kiểm tra các khe nước vào đồng dưới sẽ thấy ngay liệu lối cá bột vào có bị chặn không.', 'Checking lower-field inlets with an adult quickly shows whether a barrier or fine net blocked incoming fry.'), true]
            ],
            q('Hai đồng ngập sâu và lâu như nhau nhưng khác hẳn lượng cá con nên nghi trước đường vào đồng dưới bị chặn hoặc giăng lưới mắt dày. Cần đi cùng người lớn kiểm tra từng khe nước.',
              'Equal depth and duration yet almost no fry points first to a blocked inlet or fine-mesh net on the lower field. Inspect each water gap safely with an adult.'),
            { svg: figA1, alt: q('Trái là đồng trên đầy cá con; phải là đồng dưới ngập nước nhưng vắng cá kèm dấu hỏi.', 'Left shows upper flooded field full of fry; right shows lower flooded field empty with a question mark.') }),
          mc('b8ln-a2', 'real-world',
            q('Giả sử con muốn biết nước chảy mạnh hơn có đưa trứng cá đi xa hơn không, dùng hạt nhựa nhỏ lơ lửng trong máng nước. Bày thử thế nào cho công bằng?',
              'Suppose you test whether stronger flow carries fish eggs farther, using tiny buoyant plastic beads in a water trough. How do you make it a fair test?'),
            [
              [q('Dùng hạt nhựa nhỏ cho dòng yếu và viên sỏi nặng cho dòng chảy mạnh', 'Use tiny plastic beads in weak flow and heavy pebbles in strong flow'),
                q('Đổi cả loại vật thả lẫn độ mạnh dòng nước cùng lúc thì sao biết do nước hay do vật nặng nhẹ?', 'Changing both the test object and flow strength at once makes it impossible to tell what caused the distance.')],
              [q('Giữ cùng máng, cùng loại hạt, chỗ thả, thời gian; chỉ đổi độ mạnh, lặp nhiều lần', 'Keep trough, beads, start spot and time equal; vary only flow, repeat'),
                q('Chỉ thay đổi đúng độ mạnh dòng nước, giữ nguyên mọi yếu tố khác và lặp nhiều lần giúp kết luận đáng tin.', 'Varying only flow strength while keeping everything else identical and repeating trials gives a fair test.'), true],
              [q('Thả hạt ở dòng mạnh lâu gấp đôi thời gian dòng yếu rồi đo quãng đường', 'Let beads drift twice as long in strong flow before measuring distance'),
                q('Nếu dòng mạnh có nhiều thời gian trôi hơn thì phép so sánh quãng đường có còn công bằng không?', 'If strong flow gets twice the drift time, is comparing distance still fair?')],
              [q('Chỉ thả đúng một hạt mỗi mức nước trong hai máng dài ngắn khác nhau', 'Drop just one bead per flow inside two troughs of different lengths'),
                q('Máng khác nhau lại chỉ thử một lần dễ bị sai lệch ngẫu nhiên, không công bằng.', 'Different troughs with only a single trial easily distort the comparison.')]
            ],
            q('Phép thử công bằng giữ cùng máng, cùng loại hạt nhựa, cùng chỗ thả và cùng thời gian; chỉ đổi độ mạnh dòng nước và lặp lại nhiều lần để kết quả đáng tin.',
              'A fair test keeps the same trough, beads, drop point and time; only water flow strength changes, repeated across multiple trials for reliable results.'),
            { svg: figA2, alt: q('Hai máng nước trên dưới có hạt nhựa lơ lửng, mũi tên dòng nước yếu hơn và mạnh hơn cùng dấu hỏi.', 'Two troughs with buoyant beads showing weaker and stronger flow arrows plus a question mark.') }),
          {
            id: 'b8ln-a3', type: 'open', kind: 'explain',
            prompt: q('Chú hàng xóm nói: "Cá linh non vớt hết cũng được, năm sau nước đổ lại có". Con trả lời chú thế nào cho lễ phép mà đúng?',
              'Your neighbour says: "You can scoop up all the young linh fish; next year’s flood will bring more." How do you reply politely and accurately?'),
            figure: { svg: figA3, alt: q('Khung trung tính có lời chú hàng xóm bên trái và dấu hỏi cho lời đáp của con bên phải.', 'Neutral frame with the neighbour’s remark on the left and a question mark for your reply on the right.') },
            points: [
              q('Ghi nhận cá đẻ nhiều nên mùa nước lớn trông cá linh về rất đông.', 'Acknowledge linh fish lay many eggs so big floods bring dense schools.'),
              q('Nói nhẹ rằng cá non năm nay phải lớn và ra sông mới làm cá mẹ năm sau.', 'Gently explain this year’s fry must grow and return to spawn next year.'),
              q('Gợi ý chừa mắt lưới vừa phải hoặc chừa lối để cá còn lớn cho các vụ tới.', 'Suggest wider mesh or open paths so enough fish mature for future floods.')
            ],
            model: q('Dạ con thấy mùa nước lớn cá linh về đông thật chú ạ. Nhưng cá linh không tự sinh ra từ nước, mà cá non năm nay phải lớn rồi ra sông trú hố sâu mới làm cá mẹ đẻ cho mùa sau. Nếu vớt cạn cá quá nhỏ thì mấy năm tới đàn cá dễ ít dần chú ạ.',
              'Big floods really do bring huge schools of linh fish. Still, they do not come from water alone: this year’s young must grow and reach deep river holes to become next year’s parents. Scooping up all tiny fry can shrink future seasons.'),
            explain: q('Lời đáp lễ phép cần thừa nhận cá đẻ nhiều vào năm nước lớn, rồi nhẹ nhàng giải thích mối nối giữa cá non năm nay với đàn cá bố mẹ năm sau để thấy vì sao không nên vớt cạn.',
              'A polite reply acknowledges dense schools in big floods, then gently connects this year’s young fish to next year’s spawning adults to show why overfishing fry hurts future seasons.')
          }
        ],
        mission: q('Nhiệm vụ ở nhà (không ra sông): vẽ một vòng tròn 12 tháng; tô ba màu cho ba nơi cá linh ở (sông thượng nguồn, đồng ngập, hố sâu); đặt một hạt đậu làm con cá đi hết vòng; rồi lấy tay che một màu, viết 2 câu nói con cá kẹt ở tháng nào.',
          'At-home task (stay off the river): draw a 12-month circle; colour three habitats (upstream river, flooded field, deep holes); move a bean around the year; cover one colour with your hand and write 2 sentences on which months the fish gets stuck.')
      },
      review: {
        cards: [
          { id: 'b8ln-r1', front: q('Vòng đời cá linh diễn ra qua những chặng nào theo mùa nước nổi?', 'What stages make up the linh fish life cycle through the flood season?'),
            back: q('Đầu mùa lũ (tháng 5–7) cá đẻ ở sông thượng nguồn; trứng và cá bột trôi về hạ lưu rồi theo nước tràn vào đồng ngập lớn lên; cuối năm nước rút cá ra sông bơi ngược lên trú hố sâu qua mùa khô.', 'Early in floods (May–July) adults spawn upstream; eggs and fry drift downstream into flooded fields to grow; as water drains they return to the river and shelter in deep holes.') },
          { id: 'b8ln-r2', front: q('Vì sao cá linh đẻ đúng đầu mùa lũ và cần đồng ngập để lớn?', 'Why do linh fish spawn at flood onset and need flooded fields to grow?'),
            back: q('Cá bột mới nở bơi rất yếu nên cần dòng nước chảy mạnh đưa đi xa. Đồng ngập rộng, nông, ấm, có nhiều rong tảo, mùn hữu cơ để ăn và cây cỏ để trốn kẻ thù.', 'Newly hatched fry swim weakly and need strong currents to travel far. Wide, warm flooded fields offer rich algae and detritus to eat plus grassy cover from predators.') },
          { id: 'b8ln-r3', front: q('Cá linh cần ba nơi sống nào nối liền nhau, và điều gì xảy ra nếu đứt một chặng?', 'Which three linked habitats do linh fish need, and what happens if one link breaks?'),
            back: q('Cá cần sông thượng nguồn để đẻ, đồng ngập để cá con lớn và hố sâu lòng sông để trú mùa khô. Mất một nơi hoặc bị chặn đường nối (đê kín, lưới mắt dày) làm đàn cá giảm dần.', 'They need upstream rivers to spawn, flooded fields to grow, and deep river holes for dry season. Losing any habitat or blocking paths (closed dikes, fine nets) shrinks the population.') },
          { id: 'b8ln-r4', front: q('Cá linh giữ vai trò gì trong lưới thức ăn, và vì sao năm nước lớn thường nhiều cá hơn?', 'What role do linh fish play in the food web, and why do high floods bring more fish?'),
            back: q('Cá linh ăn rong tảo và mùn, làm thức ăn cho cá lóc, cò, diệc và người. Cá đẻ rất nhiều trứng nhưng đa số cá con bị ăn; năm nước lớn đồng ngập rộng và lâu nên nhiều con sống sót hơn.', 'Linh fish eat algae and detritus and feed snakehead, egrets, herons and people. Most fry get eaten, yet wider, longer floods in big-water years let more young survive.') },
          { id: 'b8ln-r5', front: q('Cần nhớ quy tắc an toàn nào vào mùa nước nổi?', 'What safety rule must you follow during the flood season?'),
            back: q('Nước lũ chảy xiết, đục và khó thấy hố sâu. Trẻ em không tự ra đồng ngập một mình; khi đi xuồng luôn phải mặc áo phao và có người lớn đi cùng.', 'Floodwater runs fast and muddy, hiding deep holes. Children never go to flooded fields alone; always wear a life jacket and go with an adult on boats.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
