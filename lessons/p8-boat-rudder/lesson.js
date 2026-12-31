/* Lesson: p8-boat-rudder — Bánh lái ghe: tấm ván nhỏ sau đuôi sao quay được cả chiếc ghe? /
 * The boat rudder: how can a small board at the stern turn the whole boat?:
 * trên sông, bác lái ghe chở dừa chỉ khẽ đẩy cần gỗ sang trái là mũi ghe quay sang phải; lúc tắt
 * máy trôi sát bến thì đẩy cần mấy cái ghe vẫn trơ trơ, phải chống sào; cấu tạo gồm tấm lái chìm
 * sau đuôi, trục đứng và cần lái dài chĩa về phía trước vào trong ghe; khi tấm lái nằm chéo, dòng
 * nước chảy dọc thân ghe bị đổi hướng và đẩy lại tấm lái một lực sang bên; lực đặt ở đuôi, xa chỗ
 * giữa ghe nên làm quay cả con ghe (đuôi dạt một bên, mũi quay về bên kia); không có nước chảy qua
 * tấm lái thì không có lực; ghe chạy càng nhanh hoặc chân vịt phun mạnh vào tấm lái thì lực càng
 * lớn; góc lái quá khoảng 35–40 độ thì nước tách khỏi tấm lái, lực quay giảm mà sức cản tăng; cần
 * lái dài giúp tay nhẹ; chiều quay ngược (cần sang trái thì tấm lái sang phải, đuôi dạt trái, mũi
 * sang phải); khi quay đuôi ghe văng ra ngoài nên rời bến cần chừa chỗ cho đuôi; an toàn: trẻ không
 * tự lái ghe, đi ghe mặc áo phao, ngồi yên, không thò tay xuống gần chân vịt, người lớn lái (bài mở
 * rộng phần Tác dụng làm quay của lực, KHTN 8).
 *
 * Kĩ năng đo:
 * - p8-bl-why: p8bl-c1 p8bl-p1 p8bl-p2 p8bl-p3 p8bl-a1
 * - p8-bl-act: p8bl-c2 p8bl-p4 p8bl-p5 p8bl-p6 p8bl-a2 p8bl-a3
 *
 * Nguồn tham khảo (đọc/xem ngày 2026-12-31; các mục ghi [trích] chỉ đọc đoạn trích đã kiểm chứng):
 * - Học viện Hải quân Hoa Kỳ, EN400 chương 9,
 *   https://www.usna.edu/NAOE/_files/documents/Courses/EN400/02.09_Chapter_9-May20-.pdf [trích]:
 *   bánh lái thường chỉ xoay tới khoảng 35 độ mỗi bên; góc lớn hơn thì dòng nước tách khỏi tấm lái,
 *   lực ngang giảm, lực cản tăng; tàu chậm thì bánh lái kém tác dụng; đặt sau chân vịt để có nước mạnh.
 * - Cộng đồng Thái Bình Dương (SPC),
 *   https://coastfish.spc.int/Sections/training/fts_pdf/statutory/nautical_lg_en.pdf [trích]: muốn
 *   quay nhanh hơn thì tăng góc lái hoặc tăng nước chảy qua; quá 40 độ thì mất tác dụng quay.
 * - The Contact Patch, https://www.thecontactpatch.com/marine/m0505-steering-gear [trích]: đuôi
 *   văng ra trước khi tàu quay; muốn sang phải thì đẩy cần sang trái; cần càng dài tay càng nhẹ;
 *   lực tăng theo diện tích tấm lái, góc và tốc độ nước.
 * - Casual Navigation, https://www.youtube.com/watch?v=jWD-IxjdFrs [xem]: nước bị đổi hướng, một
 *   mặt tấm lái bị đẩy mạnh hơn, đuôi dạt đi; không có nước chảy thì bánh lái nào cũng vô dụng.
 * - HIỂU THẾ GIỚI và Hành Trình Giả Thuyết, https://www.youtube.com/watch?v=aHZfQA20BY4 [xem]:
 *   bánh lái sang phải thì đuôi dạt sang trái, mũi hướng sang phải; nước qua càng mạnh thì lực càng
 *   lớn; tàu gần đứng yên thì lái rất kém.
 * - Suy luận từ kiến thức chung: buông tay tấm lái tự về thẳng theo dòng; phép tính cân bằng cần lái.
 *
 * Quy ước số liệu: ghe tắt máy trôi xuôi ở p8bl-c1, ghe đậu sát cầu bến ở p8bl-c2, cần lái ngắn một
 * nửa ở p8bl-p3, lực nước 240 N cách trục 0,25 m và tay cách trục 1,2 m ở p8bl-p4, bảng bốn bộ lái
 * A–D ở p8bl-p6 (12/160, 15/60, 40/30, 38/140), ghe hỏng tấm lái ở p8bl-a1, thuyền giấy bìa ở
 * p8bl-a2 và các ca trò 1 đều là giả sử (ghi rõ trên màn hình). */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card, D = KL.widgets['p8-boat-rudder/lab'].model.draw;
  var path = D.path, rect = D.rect, dot = D.dot, poly = D.poly,
    boatTop = D.boatTop, sternSide = D.sternSide, flowDown = D.flowDown;

  var INK = '#0f172a', RED = '#dc2626', BLUE = '#1d4ed8', GREEN = '#15803d', LINE = '#334155',
    SURF = '#0284c7', AMBER = '#d97706', SLATE = '#64748b',
    WATER = '#e0f2fe', WOOD = '#78350f', TEAL = '#0d9488';

  function nbVi(s) {
    return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')
      .replace(/(\d) (cm|m|N|giây|độ|câu|lần|chặng|bộ|phút)(?![a-zà-ỹ²³])/g, '$1\u00a0$2');
  }
  function nbEn(s) {
    return s.replace(/(\d) (cm|m|N|s|sec|degrees?|cases?|tries|stages?|sets?|minutes?|sentences?)(?![a-z²³])/g, '$1\u00a0$2');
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
  function bowStern(x, yTop, yBot) {
    return lab(x, yTop, 'mũi', 'bow', INK) + lab(x, yBot, 'đuôi', 'stern', INK);
  }

  /* ---------- hook figure: top-down boat, tiller pushed left -> bow turns right -> ? ---------- */
  var figHook = card(
    rect(16, 18, 174, 152, WATER, LINE, 2, 10) +
    flowDown([26, 180], 34, 146, SURF, 2.4) +
    boatTop(132, 88, 0.78, { rudderDeg: 24 }) +
    go(132, 42, 162, 48, GREEN, 3.8) +
    bowStern(68, 46, 106) +
    go(196, 94, 226, 94, SURF, 5) +
    rect(234, 26, 150, 136, '#f8fafc', SLATE, 2, 12, ' stroke-dasharray="6 4"') +
    same(309, 108, '?', RED, 40) +
    lab(104, 206, 'đẩy cần trái', 'push tiller left', BLUE) +
    lab(300, 206, 'sao rẽ phải?', 'why right?', RED),
    244
  );

  /* ---------- learning part 1: parts (side view), water deflected -> push stern left, far from centre, no flow -> no force ---------- */
  var figParts = card(
    sternSide(24, 18, 1.56) +
    lab(200, 212, 'tấm lái sau chân vịt', 'rudder behind prop', BLUE),
    252
  );

  var figPush = card(
    rect(16, 18, 368, 152, WATER, LINE, 2, 10) +
    flowDown([118, 282], 32, 148, SURF, 3) +
    boatTop(200, 88, 1.0, { rudderDeg: 28 }) +
    /* Water push force on rudder to the LEFT (red arrow), bow swings RIGHT (green) */
    go(206, 144, 152, 144, RED, 4.8) +
    go(202, 42, 246, 50, GREEN, 4.2) +
    bowStern(62, 42, 136) +
    lab(200, 212, 'nước đẩy đuôi trái, mũi phải', 'stern left, bow right', RED),
    252
  );

  var figLeverTurn = card(
    rect(16, 18, 368, 152, WATER, LINE, 2, 10) +
    boatTop(200, 86, 1.0, { rudderDeg: 24 }) +
    dot(200, 86, 5, AMBER, INK) +
    path('M226,86 V134', AMBER, 2.4, ' stroke-dasharray="4 3"') +
    go(206, 140, 154, 140, RED, 4.8) +
    bowStern(62, 42, 126) +
    lab(300, 96, 'xa giữa', 'far mid', AMBER) +
    lab(200, 212, 'lực ở đuôi quay cả ghe', 'stern force turns boat', BLUE),
    252
  );

  var figNoFlow = card(
    rect(16, 18, 168, 152, WATER, LINE, 2, 10) +
    boatTop(122, 88, 0.78, { rudderDeg: 28 }) +
    bowStern(56, 46, 114) +
    path('M200,16 V174', '#cbd5e1', 2) +
    rect(216, 18, 168, 152, WATER, LINE, 2, 10) +
    flowDown([226, 374], 34, 146, BLUE, 2.4) +
    boatTop(326, 88, 0.78, { rudderDeg: 28 }) +
    go(330, 138, 294, 138, RED, 4) +
    bowStern(266, 46, 104) +
    lab(100, 212, 'nước đứng yên', 'still water', SLATE) +
    lab(300, 212, 'nước chảy qua', 'flowing water', BLUE),
    252
  );

  /* ---------- learning part 2: angle limit 35 deg, long tiller lever, stern swings out, opposite directions ---------- */
  var figAngle = card(
    rect(16, 18, 168, 152, WATER, LINE, 2, 10) +
    flowDown([54, 146], 34, 144, SURF, 2.6) +
    boatTop(100, 86, 0.88, { rudderDeg: 25 }) +
    go(104, 136, 68, 136, RED, 4) +
    path('M200,16 V174', '#cbd5e1', 2) +
    rect(216, 18, 168, 152, WATER, LINE, 2, 10) +
    flowDown([254, 346], 34, 144, SURF, 2.6) +
    boatTop(300, 86, 0.88, { rudderDeg: 70 }) +
    path('M286,144 Q300,136 314,146 Q324,154 334,144', RED, 2.4) +
    lab(100, 212, 'dưới 35 độ', 'under 35 deg', GREEN) +
    lab(300, 212, 'quá 40 độ', 'over 40 deg', RED),
    252
  );

  var figTiller = card(
    rect(16, 18, 368, 152, '#ffffff', LINE, 2, 10) +
    /* Top-down close-up of pivot O, long tiller up-left, short rudder blade down-right */
    path('M200,104 L132,34', WOOD, 5.5, ' stroke-linecap="round"') +
    path('M200,104 L228,134', '#1e293b', 7, ' stroke-linecap="round"') +
    dot(200, 104, 6, '#ffffff', INK) +
    go(100, 62, 128, 38, GREEN, 4) +
    go(256, 128, 224, 130, RED, 4.5) +
    lab(88, 102, 'cần dài', 'long', GREEN) +
    lab(312, 66, 'tấm ngắn', 'short', RED) +
    lab(200, 212, 'cần dài nên nhẹ tay', 'long tiller needs less push', BLUE),
    252
  );

  var figSwing = card(
    rect(16, 18, 368, 152, WATER, LINE, 2, 10) +
    boatTop(200, 86, 0.96, { rudderDeg: 26 }) +
    go(204, 42, 238, 48, GREEN, 4.2) +
    go(194, 132, 132, 132, RED, 4.8) +
    path('M138,144 Q168,148 198,138', RED, 2, ' stroke-dasharray="4 3"') +
    bowStern(62, 46, 122) +
    lab(314, 52, 'rẽ phải', 'right', GREEN) +
    lab(306, 118, 'đuôi dạt', 'stern out', RED) +
    lab(200, 212, 'khi quay, đuôi văng ra', 'stern swings wide', RED),
    252
  );

  var figOpposite = card(
    rect(16, 18, 368, 152, WATER, LINE, 2, 10) +
    boatTop(200, 86, 0.98, { rudderDeg: 28 }) +
    go(192, 92, 154, 92, BLUE, 4) +
    go(206, 140, 246, 140, AMBER, 4) +
    bowStern(62, 46, 122) +
    lab(306, 56, 'cần trái', 'left', BLUE) +
    lab(306, 120, 'tấm phải', 'right', AMBER) +
    lab(200, 212, 'hai bên trục ngược chiều', 'opposite across pivot', BLUE),
    252
  );

  /* ---------- summary map ---------- */
  var figSummary = card(
    rect(16, 18, 168, 108, WATER, LINE, 2, 10) +
    flowDown([44, 156], 28, 114, SURF, 2.2) +
    boatTop(100, 68, 0.7, { rudderDeg: 24 }) +
    go(104, 104, 72, 104, RED, 3.6) +
    rect(216, 18, 168, 108, '#ffffff', LINE, 2, 10) +
    path('M300,78 L256,36', WOOD, 4.5, ' stroke-linecap="round"') +
    path('M300,78 L322,100', '#1e293b', 5.5, ' stroke-linecap="round"') +
    dot(300, 78, 5, '#ffffff', INK) +
    path('M200,140 V266', '#cbd5e1', 2) +
    lab(100, 168, 'nước đẩy đuôi', 'flow pushes', BLUE) +
    lab(300, 168, 'cần dài nhẹ', 'long tiller', GREEN) +
    lab(100, 228, 'dưới 35 độ', 'under 35 deg', TEAL) +
    lab(300, 228, 'đuôi văng ra', 'stern swings', RED),
    274
  );

  /* ---------- question figures (STRICTLY NEUTRAL, NO answers shown!) ---------- */
  /* figC1: engine off, boat drifting at same speed as river, rudder angled + ? */
  var figC1 = card(
    rect(16, 22, 214, 144, WATER, LINE, 2, 10) +
    flowDown([30, 214], 34, 152, SURF, 2.4) +
    boatTop(136, 90, 0.84, { rudderDeg: 26 }) +
    bowStern(76, 48, 120) +
    rect(246, 36, 136, 114, '#f8fafc', SLATE, 2, 12, ' stroke-dasharray="6 4"') +
    same(314, 106, '?', RED, 38) +
    lab(200, 208, 'trôi theo dòng, sao đứng?', 'drifting, why no turn?', BLUE),
    248
  );

  /* figC2: boat docked right next to a pier on its RIGHT side, wants to leave to the LEFT + ? */
  var figC2 = card(
    rect(16, 22, 214, 144, WATER, LINE, 2, 10) +
    rect(192, 24, 36, 140, '#cbd5e1', SLATE, 2, 4) +
    boatTop(158, 92, 0.84, { rudderDeg: 0 }) +
    go(132, 86, 94, 86, BLUE, 3.4) +
    bowStern(58, 46, 118) +
    rect(246, 36, 136, 114, '#f8fafc', SLATE, 2, 12, ' stroke-dasharray="6 4"') +
    same(314, 106, '?', RED, 38) +
    lab(200, 208, 'rời cầu bên phải cách nào?', 'how to leave right pier?', BLUE),
    248
  );

  /* figP1 (connect): three identical boats A (rudder at middle), B (halfway back), C (at stern) + ? */
  var figP1 = card(
    rect(16, 22, 214, 144, WATER, LINE, 2, 10) +
    boatTop(56, 84, 0.68, { rudderDeg: 22, rudderPosY: 84, rudderLen: 15, tillerLen: 13 }) +
    boatTop(122, 84, 0.68, { rudderDeg: 22, rudderPosY: 98, rudderLen: 15, tillerLen: 13 }) +
    boatTop(188, 84, 0.68, { rudderDeg: 22, rudderPosY: 112, rudderLen: 15, tillerLen: 13 }) +
    same(56, 152, 'A', INK, 22) + same(122, 152, 'B', INK, 22) + same(188, 152, 'C', INK, 22) +
    rect(246, 36, 136, 114, '#f8fafc', SLATE, 2, 12, ' stroke-dasharray="6 4"') +
    same(314, 106, '?', RED, 38) +
    lab(200, 208, 'mũi trên, đuôi dưới: nào dễ?', 'bow up, stern down: best?', BLUE),
    248
  );

  /* figP2 (find-error): rudder angled 90 degrees perpendicular to hull + ? */
  var figP2 = card(
    rect(16, 22, 214, 144, WATER, LINE, 2, 10) +
    flowDown([30, 214], 34, 152, SURF, 2.4) +
    boatTop(136, 88, 0.84, { rudderDeg: 90 }) +
    bowStern(76, 48, 120) +
    rect(246, 36, 136, 114, '#f8fafc', SLATE, 2, 12, ' stroke-dasharray="6 4"') +
    same(314, 106, '?', RED, 38) +
    lab(200, 208, 'bẻ vuông góc: quẹo gấp nhất?', '90 deg: sharpest turn?', RED),
    248
  );

  /* figP3 (what-if): tiller replaced by one HALF as long, same rudder & speed + ? */
  var figP3 = card(
    rect(16, 22, 214, 144, WATER, LINE, 2, 10) +
    boatTop(112, 90, 0.78, { rudderDeg: 22, tillerLen: 28 }) +
    boatTop(186, 90, 0.78, { rudderDeg: 22, tillerLen: 14 }) +
    bowStern(54, 48, 118) +
    rect(246, 36, 136, 114, '#f8fafc', SLATE, 2, 12, ' stroke-dasharray="6 4"') +
    same(314, 106, '?', RED, 38) +
    lab(200, 208, 'cần ngắn nửa: sao đổi?', 'half tiller: what shifts?', BLUE),
    248
  );

  /* figP4 (numeric): 4 data tiles + ? box, ZERO answers or intermediates (50, 60, 1152) */
  var figP4 = card(
    rect(8, 14, 186, 64, '#e0f2fe', SURF, 2, 10, ' class="p4-tile"') +
    lab(101, 38, 'nước: 240 N', 'water: 240 N', BLUE) +
    rect(206, 14, 186, 64, '#dcfce7', GREEN, 2, 10, ' class="p4-tile"') +
    lab(299, 38, 'trục 0,25 m', 'at 0.25 m', GREEN) +
    rect(8, 88, 186, 64, '#fef3c7', AMBER, 2, 10, ' class="p4-tile"') +
    lab(101, 112, 'tay 1,2 m', 'hand 1.2 m', AMBER) +
    rect(206, 88, 186, 64, '#f1f5f9', SLATE, 2, 10, ' class="p4-tile"') +
    lab(299, 112, 'giữ đứng yên', 'hold steady', SLATE) +
    rect(156, 162, 88, 44, '#f8fafc', SLATE, 2, 10, ' stroke-dasharray="6 4"') +
    same(200, 194, '?', RED, 30) +
    lab(200, 236, 'lực tay cần bao nhiêu N?', 'how many N by hand?', RED),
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

  /* figP6 (table): 4 supposed rudder sets A-D, ALL rows neutral white, NO results */
  var figP6 = (function () {
    var rows = [
      ['A', '12', '160'],
      ['B', '15', '60'],
      ['C', '40', '30'],
      ['D', '38', '140']
    ];
    var s = lab(42, 28, 'Bộ', 'Set', INK) +
      lab(168, 28, 'Quay 1/4 (s)', '1/4 turn (s)', BLUE) +
      lab(326, 28, 'Tay (N)', 'Hand (N)', AMBER) +
      path('M8,62 H392', SLATE, 2);
    rows.forEach(function (r, i) {
      var y0 = 68 + 62 * i;
      s += rect(8, y0, 384, 58, '#ffffff', '#cbd5e1', 1.4, 6, ' class="trow" data-set="' + r[0] + '" data-sec="' + r[1] + '" data-force="' + r[2] + '"') +
        same(42, y0 + 37, r[0], INK) +
        same(168, y0 + 37, r[1], INK) +
        same(326, y0 + 37, r[2], INK);
    });
    return card(s + lab(200, 340, 'bộ lái nào đạt cả hai?', 'which set meets both?', BLUE), 380);
  })();

  /* figA1: boat moving normally, tiller feels super light and barely turns + ? */
  var figA1 = card(
    rect(16, 22, 214, 144, WATER, LINE, 2, 10) +
    flowDown([30, 214], 34, 152, SURF, 2.4) +
    boatTop(136, 90, 0.84, { rudderDeg: 28, rudderLen: 8 }) +
    bowStern(76, 48, 120) +
    rect(246, 36, 136, 114, '#f8fafc', SLATE, 2, 12, ' stroke-dasharray="6 4"') +
    same(314, 106, '?', RED, 38) +
    lab(200, 204, 'cần nhẹ tênh, khó quay?', 'light tiller, hard turn?', BLUE),
    244
  );

  /* figA2: cardboard boat in a water trough + ? */
  var figA2 = card(
    rect(16, 22, 214, 144, '#f8fafc', LINE, 2, 10) +
    rect(30, 36, 186, 116, WATER, SURF, 2, 8) +
    flowDown([40, 206], 46, 142, SURF, 2.2) +
    boatTop(148, 94, 0.66, { rudderDeg: 22 }) +
    bowStern(84, 56, 104) +
    rect(246, 36, 136, 114, '#f8fafc', SLATE, 2, 12, ' stroke-dasharray="6 4"') +
    same(314, 106, '?', RED, 38) +
    lab(200, 204, 'bày thử sao công bằng?', 'how to test fairly?', BLUE),
    244
  );

  /* figA3 (open): STRICTLY NEUTRAL — car steered in front vs boat steered at stern + ? */
  var figA3 = card(
    rect(20, 28, 208, 132, '#f8fafc', LINE, 2, 10) +
    /* Simple neutral car top-down on left */
    rect(46, 54, 42, 74, '#e2e8f0', LINE, 1.8, 8) +
    rect(40, 62, 6, 16, SLATE, LINE, 1, 2) + rect(88, 62, 6, 16, SLATE, LINE, 1, 2) +
    rect(40, 104, 6, 16, SLATE, LINE, 1, 2) + rect(88, 104, 6, 16, SLATE, LINE, 1, 2) +
    /* Neutral boat top-down on right */
    boatTop(168, 90, 0.78, { rudderDeg: 0 }) +
    rect(246, 36, 136, 114, '#f8fafc', SLATE, 2, 12, ' stroke-dasharray="6 4"') +
    same(314, 106, '?', RED, 38) +
    lab(200, 198, 'xe lái trước, ghe lái sau?', 'car front, boat stern?', INK),
    238
  );

  var altParts = q('Hình cắt cạnh đuôi ghe: tấm lái chìm dưới nước ngay sau chân vịt, nối lên trục đứng và cây cần lái chĩa vào trong ghe.',
    'Side cut of a boat stern: rudder blade submerged behind the propeller, joined to a vertical post and a tiller pointing into the boat.');
  var altPush = q('Ghe gỗ nhìn từ trên có nhãn mũi và đuôi: cần lái sang trái, tấm lái sang phải, dòng nước chảy từ mũi về đuôi đẩy đuôi sang trái làm mũi quay sang phải.',
    'Top-down wooden boat labelled bow and stern: tiller left, rudder right, water flowing bow to stern pushes the stern left and turns the bow right.');
  var altTiller = q('Nhìn từ trên xuống trục quay: cần lái dài về một phía nên lực tay nhỏ cân bằng được lực nước lớn ở tấm lái ngắn phía bên kia.',
    'Top view of the pivot: a long tiller on one side lets a small hand force balance a larger water force on the short blade on the other side.');
  var altSwing = q('Ghe gỗ nhìn từ trên khi quay phải: mũi ghe quay sang phải trong khi phần đuôi văng rộng sang bên trái.',
    'Top-down boat turning right: the bow turns right while the stern swings wide to the left.');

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
    id: 'p8-boat-rudder',
    version: 1,
    minutes: 30,
    summary: q('Bài mở rộng về tác dụng làm quay. Một tấm ván nhỏ sau đuôi sao xoay nổi cả chiếc ghe?',
      'An extension on turning effects. How can one small board at the stern turn a whole loaded boat?'),
    terms: [
      q('lực', 'force'),
      q('trục quay', 'axis of rotation'),
      q('tác dụng làm quay', 'turning effect'),
      q('đòn bẩy', 'lever'),
      q('tốc độ', 'speed'),
      q('dòng nước', 'water flow')
    ],
    videos: [
      { kind: 'video', lang: 'vi', source: 'HIỂU THẾ GIỚI và Hành Trình Giả Thuyết', verified: '2026-12-31', title: q('Tàu thuỷ lái thế nào? (xem khoảng 5 phút đầu)', 'How ships steer (in Vietnamese, watch the first 5 minutes)'), url: 'https://www.youtube.com/watch?v=aHZfQA20BY4' },
      { kind: 'video', lang: 'en', source: 'Casual Navigation', verified: '2026-12-31', title: q('Bánh lái hoạt động thế nào? (tiếng Anh)', 'How does a rudder work?'), url: 'https://www.youtube.com/watch?v=jWD-IxjdFrs' }
    ],
    steps: {
      hook: {
        scenario: q('Trên sông, bác lái ghe chở đầy dừa chỉ khẽ đẩy cần gỗ sang trái, mũi ghe liền từ từ quay sang phải. Lúc tắt máy trôi sát bến, bác đẩy cần mấy cái mà ghe vẫn trơ trơ, phải dùng sào.',
          'On the river, a driver on a coconut-laden boat nudges the wooden tiller left and the bow turns right. With the engine off near the dock, pushing the tiller does nothing and a pole is needed.'),
        prompt: q('Theo con, vì sao lúc chạy thì tấm ván nhỏ sau đuôi quay được ghe, còn lúc tắt máy đứng yên thì không?',
          'Why can that small board at the stern turn the boat while moving, yet fail when the boat sits still?'),
        figure: { svg: figHook, alt: q('Ghe gỗ nhìn từ trên có nhãn mũi và đuôi, đẩy cần lái sang trái làm mũi quay sang phải, bên phải là khung dấu hỏi.',
          'Top-down wooden boat labelled bow and stern, tiller pushed left turning the bow right, beside a question mark box.') },
        options: [
          { text: q('Tấm lái tự quạt nước như mái chèo mỗi lần bác đẩy cần qua lại', 'The rudder fans water like an oar each time you push the tiller') },
          { text: q('Phải có dòng nước chảy qua tấm lái chéo mới đẩy lệch đuôi ghe', 'Water must flow past the angled rudder to push the stern aside') },
          { text: q('Khi tắt máy thì cần lái bị khoá cứng nên tấm lái không xoay nữa', 'Shutting off the engine locks the tiller so the board cannot move') }
        ],
        answer: 1,
        reveal: q('Bánh lái không tự quạt nước cho ghe chạy. Nó chỉ đổi hướng dòng nước đang chảy qua để nước đẩy lệch đuôi ghe, làm cả chiếc ghe dài quay đi. Vậy một tấm ván nhỏ tạo lực quay lớn bằng cách nào?',
          'A rudder does not paddle the boat forward. It deflects water flowing past so the water pushes the stern aside, turning the whole long boat. How does a small board make a big turning effect?')
      },
      explore: {
        intro: q('Lần bẻ lái mẫu và các tình huống ở trò 1 đều là giả sử. Con chọn một câu, đoán trước rồi mới thấy kết quả. Mỗi câu chỉ tính lần đoán đầu.',
          'The sample turn and cases in game 1 are supposed models. Pick a case, guess first, then see the result. Only your first guess of each case counts.'),
        widget: 'p8-boat-rudder/lab',
        tasks: [
          { id: 'p8bl-t1', auto: true, text: q('Mở Ghe quay nhanh hơn hay chậm hơn? Đoán đúng ngay lần đầu ở 4 câu.', 'Open Does the boat turn faster or slower? Get 4 cases right on the first guess.') },
          { id: 'p8bl-t2', auto: true, text: q('Mở Dấu này nói gì? Đoán đúng ngay lần đầu ở 4 câu.', 'Open What does this clue say? Get 4 cases right on the first guess.') },
          { id: 'p8bl-t3', auto: false, text: q('Tự trả lời rồi đánh dấu: ở trò 1, những việc nào làm đổi lực nước lên tấm lái và việc nào không?', 'Answer for yourself, then tick: in game 1, which changes alter the water force on the rudder and which do not?') }
        ]
      },
      why: {
        blocks: [
          {
            type: 'chain',
            title: q('Tấm ván nhỏ sau đuôi làm quay cả chiếc ghe thế nào?', 'How does a small board at the stern turn the whole boat?'),
            items: [
              { svg: figParts, alt: altParts,
                text: q('Bánh lái gồm tấm lái chìm sau chân vịt, **trục quay** đứng và cần lái dài vào trong ghe.', 'A rudder has a submerged blade behind the propeller, a vertical **axis of rotation** and a long tiller.') },
              { svg: figPush, alt: altPush,
                text: q('Tấm lái chéo đổi hướng **dòng nước**; nước đẩy lại tấm lái một **lực** sang bên.', 'An angled blade deflects **water flow**; the water pushes back on the blade with a sideways **force**.') },
              { svg: figLeverTurn, alt: q('Ghe gỗ nhìn từ trên: chấm ở giữa ghe, lực đỏ ở đuôi cách xa giữa ghe tạo tác dụng làm quay mạnh.', 'Top-down boat: dot at centre, red force at the stern far from centre gives a strong turning effect.'),
                text: q('**Lực** đặt tận đuôi, xa chỗ giữa ghe nên có **tác dụng làm quay** mạnh như đẩy mép cửa.', 'Acting at the stern, far from mid-boat, gives a strong **turning effect**, like pushing a door edge.') },
              { svg: figNoFlow, alt: q('Bên trái là ghe trên nước đứng yên nên không có mũi tên lực; bên phải là nước chảy qua làm xuất hiện lực đỏ đẩy đuôi.', 'Left: boat in still water with no force arrow; right: water flowing past creates a red sideways force at the stern.'),
                text: q('Không có **dòng nước** chảy qua tấm lái thì không có **lực** đẩy ngang, ghe không quay.', 'Without **water flow** past the blade, there is no sideways **force** and the boat will not turn.') }
            ]
          },
          { type: 'callout', kind: 'myth', text: q('Bánh lái đẩy trực tiếp mũi ghe hay làm ghe chạy tới? Không. Nó chỉ đẩy lệch đuôi nhờ nước chảy qua.', 'Does a rudder push the bow or drive the boat forward? No. It pushes the stern aside using flowing water.') },
          { type: 'callout', kind: 'myth', text: q('Muốn mũi sang phải thì đẩy cần sang phải? Ngược lại: đẩy cần sang trái thì tấm lái sang phải, mũi sang phải.', 'Push the tiller right to turn right? The reverse: tiller left swings the blade right, turning the bow right.') },
          {
            type: 'check',
            question: mc('p8bl-c1', 'explain',
              q('Giả sử ghe tắt máy, trôi xuôi đúng bằng tốc độ dòng sông. Bờ chạy vùn vụt hai bên mà bác bẻ lái mãi ghe vẫn không quay. Vì sao?',
                'Suppose the engine is off and the boat drifts downstream at the exact river speed. Banks race past, yet turning the rudder does nothing. Why?'),
              [
                [q('Nước sông chảy xuôi mạnh quá nên ép chặt tấm lái không cho xoay được', 'Strong river flow jams the rudder blade so it cannot swing'),
                  q('Đề nói bác vẫn bẻ lái mãi được. Hãy so tốc độ của ghe với tốc độ của khối nước quanh nó.', 'The prompt says the driver keeps turning the rudder. Compare the boat’s speed with the water around it.')],
                [q('Ghe đứng yên so với khối nước quanh nó nên không có nước chảy qua tấm lái', 'Relative to the river water, the boat is still so no water flows'),
                  q('Ghe trôi cùng tốc độ với nước nên không có dòng nước chảy qua tấm lái để tạo lực đẩy ngang.', 'Drifting at the water’s speed leaves no water flowing past the blade to make a sideways push.'), true],
                [q('Tắt máy thì ghe hết đà, mà hết đà thì tấm lái nào cũng bị kẹt cứng', 'With the engine off the boat loses its push, and then any rudder jams'),
                  q('Bác vẫn bẻ lái được nên tấm lái không kẹt. Con so tốc độ của ghe với khối nước quanh nó nhé.', 'The driver can still move it, so it is not jammed. Compare the boat speed with the water around it.')]
              ],
              q('Bờ chạy nhanh vì cả ghe lẫn nước cùng trôi theo sông. So với khối nước quanh mình, ghe đứng yên nên không có nước chảy qua tấm lái để tạo lực đẩy ngang.',
                'The banks race past because boat and water move together. Relative to the surrounding water, the boat is still, so no water flows past the rudder to create a sideways force.'),
              { svg: figC1, alt: q('Ghe gỗ nhìn từ trên có mũi và đuôi, mũi tên nước chảy cùng chiều ghe trôi, tấm lái đang bẻ chéo, bên phải là khung dấu hỏi.', 'Top-down boat labelled bow and stern drifting with river arrows and angled rudder, beside a question mark box.') })
          },
          {
            type: 'chain',
            title: q('Góc lái, cần lái dài và đuôi ghe khi quay', 'Rudder angle, long tiller and stern swing'),
            items: [
              { svg: figAngle, alt: q('Bên trái tấm lái chéo dưới 35 độ nước chảy êm đẩy ngang tốt; bên phải bẻ quá 40 độ nước xoáy cuộn sau tấm.', 'Left: rudder under 35 degrees with smooth flow; right: over 40 degrees with swirling separated flow behind it.'),
                text: q('Tấm lái làm việc tốt khi **dòng nước** còn chảy êm sát mặt tấm, nên góc lái có giới hạn.', 'A blade works well while **water flow** stays smooth along its face, so rudder angle has a limit.') },
              { svg: figTiller, alt: altTiller,
                text: q('Cần lái là **đòn bẩy**: tay đặt xa **trục quay** nên lực nhỏ vẫn giữ được tấm lái.', 'The tiller is a **lever**: a hand far from the **axis of rotation** holds the blade with less force.') },
              { svg: figOpposite, alt: q('Ghe gỗ nhìn từ trên: cần lái chĩa trước sang trái, tấm lái sau trục chĩa sang phải, ngược chiều nhau.', 'Top-down boat: tiller points forward-left while blade behind the pivot points right, opposite each other.'),
                text: q('Cần lái và tấm lái nằm hai bên trục nên đi ngược chiều: cần trái, tấm phải, mũi phải.', 'Tiller and blade sit on opposite sides of the post: tiller left puts the blade right and turns the bow right.') },
              { svg: figSwing, alt: altSwing,
                text: q('Lúc ghe quay, đuôi dạt về phía ngược với mũi và quét ra ngoài vòng cua.', 'During a turn, the stern slides opposite to the bow and sweeps outside the curve.') }
            ]
          },
          { type: 'callout', kind: 'real', text: q('Phần lớn tàu chỉ cho bánh lái xoay tối đa khoảng 35 độ mỗi bên; tài liệu dạy thợ biển nêu mức chặn là 40 độ.', 'Most ships limit rudder angle to about 35 degrees each side; marine training material gives 40 degrees as the cut-off.') },
          {
            type: 'check',
            question: mc('p8bl-c2', 'real-world',
              q('Giả sử ghe đậu sát cầu bến bên phải, muốn rời bến sang trái ra giữa sông. Cách nào ít bị đuôi ghe quẹt vào cầu nhất?',
                'Suppose a boat sits right beside a pier on its right and wants to head left into the river. Which way best avoids scraping the stern?'),
              [
                [q('Dùng sào đẩy cả ghe dạt ra xa cầu rồi mới chạy và bẻ lái từ từ', 'Pole the whole boat away from the pier first, then move and steer gently'),
                  q('Muốn quay mũi sang trái thì đuôi sẽ văng sang phải về phía cầu; đẩy cả ghe ra xa trước giúp chừa chỗ cho đuôi.', 'Turning the bow left swings the stern right toward the pier; pushing clear first leaves room for the stern.'), true],
                [q('Bẻ lái hết cỡ sang trái ngay khi còn sát cầu rồi tăng máy thật mạnh', 'Steer hard left right against the pier and throttle up hard'),
                  q('Khi mũi ghe quay sang trái, phần đuôi ghe sẽ văng về bên nào so với cây cầu bến?', 'When the bow turns left, which way does the stern swing relative to the pier?')],
                [q('Tắt máy rồi bẻ cần lái qua lại chờ ghe tự xoay mũi hướng ra sông', 'Keep the engine off and swing the tiller until the bow turns out'),
                  q('Khi ghe đang đứng yên tắt máy bên bến, xoay tấm lái có tạo ra lực quay ghe không?', 'With the engine off and the boat still at the pier, does swinging the rudder create any turning force?')],
                [q('Dồn hết người về phía mũi ghe rồi bẻ lái hết cỡ cho mũi xoay nhanh', 'Move everyone to the bow and steer hard so the bow swings fast'),
                  q('Dồn người về mũi không ngăn được việc đuôi ghe văng sang phải về phía cầu khi bẻ lái gắt.', 'Moving people forward does not stop the stern from swinging right into the pier on a sharp turn.')]
              ],
              q('Khi quay mũi sang trái, đuôi ghe văng sang phải đúng phía cầu bến. Đẩy cả ghe dạt ra xa cầu bằng sào trước rồi mới chạy và bẻ lái nhẹ sẽ tránh quẹt đuôi vào cầu.',
                'Turning the bow left swings the stern right straight toward the pier. Poling the whole boat clear before throttling up and steering gently keeps the stern from scraping.'),
              { svg: figC2, alt: q('Ghe gỗ nhìn từ trên có mũi và đuôi đậu sát cầu bến bên phải, mũi tên chỉ hướng muốn ra bên trái, kèm khung dấu hỏi.', 'Top-down boat labelled bow and stern docked beside a right-hand pier, arrow pointing left into the river, beside a question mark box.') })
          },
          { type: 'callout', kind: 'warning', text: q('Trẻ không tự lái ghe; đi ghe phải mặc áo phao, ngồi yên, không thò tay xuống gần chân vịt; luôn để người lớn lái.', 'Children must not steer boats; wear a life jacket, stay seated, keep hands away from the propeller, and let adults steer.') }
        ]
      },
      summary: {
        figure: { svg: figSummary, alt: q('Tóm tắt bốn ý: nước chảy đẩy đuôi tạo lực quay, cần dài nhẹ tay, góc dưới 35 độ và đuôi văng ra ngoài.', 'Summary of four points: water flow pushes the stern, long tiller saves effort, stay under 35 degrees and the stern swings wide.') },
        keyPoints: [
          { svg: figPush, alt: altPush, text: q('Dòng nước qua tấm lái chéo đẩy đuôi lệch, làm quay cả ghe.', 'Water past an angled rudder pushes the stern to turn the boat.') },
          { svg: figNoFlow, alt: q('So sánh nước đứng yên không có lực và nước chảy tạo lực đẩy đuôi.', 'Comparing still water with no force against flowing water pushing the stern.'), text: q('Không có nước chảy qua tấm lái thì xoay cần lái vô ích.', 'With no water flowing past the rudder, moving the tiller does nothing.') },
          { svg: figTiller, alt: altTiller, text: q('Cần lái dài như đòn bẩy giúp tay giữ tấm lái nhẹ hơn.', 'A long tiller acts as a lever, making the rudder lighter to hold.') },
          { svg: figSwing, alt: altSwing, text: q('Góc quá 35–40 độ gây cản; lúc quay đuôi ghe văng ra ngoài.', 'Past 35–40 degrees drag rises; during turns the stern swings wide.') }
        ],
        links: [
          { lesson: 'p8-lever', note: q('Nối với bài Đòn bẩy: cả chiếc ghe và cây cần lái đều dùng nguyên tắc lực đặt xa trục quay thì dễ làm quay hơn.', 'Links to Levers: both the whole boat and the tiller use the rule that a force farther from the pivot turns more easily.') }
        ]
      },
      practice: {
        questions: [
          mc('p8bl-p1', 'connect',
            q('Nối bài Đòn bẩy. Ba chiếc ghe giống nhau, cùng tấm lái và tốc độ, chỉ khác chỗ gắn tấm lái: A ở giữa ghe, B lưng chừng về sau, C tận cùng đuôi. Ghe nào quay dễ nhất?',
              'Link to Levers. Three identical boats have the same rudder and speed, differing only in rudder position: A at mid-boat, B halfway back, C at the stern. Which turns most easily?'),
            [
              [q('Ghe A, vì tấm lái ở ngay giữa nên chia đều lực cho cả mũi lẫn đuôi', 'Boat A, since a mid-boat rudder splits the force evenly front and back'),
                q('Lực đặt ngay gần tâm quay ở giữa ghe thì khoảng cách tới tâm quay lớn hay gần bằng không?', 'If the force acts right near the boat’s centre, is its distance to the turning centre large or nearly zero?')],
              [q('Ghe B, vì tấm lái nằm gần giữa ghe hơn nên ít bị nước cản mạnh', 'Boat B, since sitting nearer mid-boat keeps water drag smaller'),
                q('So khoảng cách từ tấm lái tới chỗ giữa ghe của B và C: chỗ nào xa hơn để tạo tác dụng làm quay mạnh hơn?', 'Compare how far the rudder sits from mid-boat on B and C: which gives the larger turning effect?')],
              [q('Ghe C, vì lực nước đặt ở đuôi xa chỗ giữa ghe nhất nên quay dễ nhất', 'Boat C, since the water force acts farthest from mid-boat here'),
                q('Cùng một lực đẩy ngang của nước, đặt ở tận đuôi xa chỗ giữa ghe nhất sẽ cho tác dụng làm quay lớn nhất.', 'For the same sideways water force, acting at the stern farthest from mid-boat gives the strongest turning effect.'), true],
              [q('Cả ba quay như nhau vì kích thước tấm lái và tốc độ ghe giống hệt nhau', 'All three turn alike since the rudder size and boat speed are identical'),
                q('Trong bài Đòn bẩy, cùng một lực nhưng đặt ở các khoảng cách khác nhau tới trục quay có làm quay như nhau không?', 'From Levers, does the same force turn equally when placed at different distances from the pivot?')]
            ],
            q('Tác dụng làm quay phụ thuộc cả lực lẫn khoảng cách từ lực tới tâm quay. Ghe C đặt tấm lái ở tận đuôi, xa chỗ giữa ghe nhất, nên cùng lực nước mà quay dễ nhất.',
              'Turning effect depends on both force and distance from the turning centre. Boat C places the rudder at the stern, farthest from mid-boat, so the same water force turns it most easily.'),
            { svg: figP1, alt: q('Ba chiếc ghe A, B, C nhìn từ trên, mũi ở trên đuôi ở dưới: tấm lái gắn ở giữa (A), lưng chừng sau (B) và tận đuôi (C), kèm khung dấu hỏi.', 'Three top-down boats A, B, C facing up: rudder at mid-boat (A), halfway back (B) and at the stern (C), beside a question mark box.') }),
          mc('p8bl-p2', 'find-error',
            q('Bạn Phúc nói: “Muốn ghe quẹo thật gấp thì cứ bẻ bánh lái vuông góc hẳn với thân ghe cho nước đập mạnh nhất.” Bạn Phúc nhầm ở đâu?',
              'Phuc says: “For the sharpest turn, swing the rudder perpendicular to the hull so water hits it hardest.” Where is Phuc wrong?'),
            [
              [q('Bẻ vuông góc đúng là quẹo gấp nhất, chỉ sai ở chỗ tay sẽ rất mỏi', 'A right angle does turn sharpest; the only problem is a very tired arm'),
                q('Khi tấm lái chắn ngang hẳn, nước còn trượt theo mặt tấm để đẩy đuôi sang bên không, hay chủ yếu ghì ghe lại?', 'With the blade fully across, does water still slide along it and push the stern aside, or mostly hold the boat back?')],
              [q('Bẻ vuông góc làm nước đổi chiều chảy ngược từ đuôi lên mũi ghe', 'Turning it perpendicular reverses the water so it flows stern to bow'),
                q('Ghe vẫn đang chạy về phía trước nên dòng nước vẫn chảy từ mũi về đuôi. Điều gì xảy ra ngay phía sau tấm lái?', 'The boat still moves forward so water flows bow to stern. What happens to the flow right behind the blade?')],
              [q('Bẻ vuông góc thì mũi ghe quay về phía ngược với hướng bác muốn', 'At a right angle the bow turns the opposite way from the one intended'),
                q('Đuôi vẫn bị đẩy về cùng một phía. Vậy cái thay đổi là lực đẩy sang bên mạnh lên hay yếu đi?', 'The stern is still pushed to the same side. So does that sideways push get stronger or weaker?')],
              [q('Quá 35–40 độ nước tách khỏi tấm lái, lực quay giảm và cản tăng', 'Past 35–40 degrees the flow separates, so turning force drops, drag grows'),
                q('Ở góc quá lớn hay vuông góc, tấm lái như cái phanh cản nước hơn là đổi hướng êm, nên ghe chậm lại và kém quay.', 'At huge or right angles, the blade acts more like a brake than a deflector, slowing the boat and losing turning power.'), true]
            ],
            q('Bẻ lái quá khoảng 35–40 độ (nhất là 90 độ) làm dòng nước tách khỏi tấm lái và xoáy cuộn. Tấm lái trở thành vật cản ghì ghe chậm lại, còn lực đẩy ngang để quay lại giảm đi.',
              'Past about 35–40 degrees (especially at 90 degrees), water separates and swirls behind the blade. It acts like a brake slowing the boat while sideways turning force drops.'),
            { svg: figP2, alt: q('Ghe gỗ nhìn từ trên có mũi và đuôi, tấm lái bẻ vuông góc 90 độ chắn ngang dòng nước, bên phải là khung dấu hỏi.', 'Top-down wooden boat labelled bow and stern with the rudder turned 90 degrees across the flow, beside a question mark box.') }),
          mc('p8bl-p3', 'what-if',
            q('Giả sử cần lái bị gãy, bác thay bằng cây cần chỉ dài bằng một nửa, còn tấm lái và tốc độ ghe như cũ. Tay bác và chiếc ghe thấy khác gì?',
              'Suppose the tiller breaks and is replaced by one half as long, with the same rudder and boat speed. What changes for the driver’s hand and the boat?'),
            [
              [q('Tay phải đẩy nặng gấp đôi; giữ cùng góc lái thì ghe quay như cũ', 'The hand pushes twice as hard; at the same angle, turns match'),
                q('Cánh tay đòn của tay giảm một nửa nên tay cần lực gấp đôi để giữ tấm lái; tấm lái cùng góc và tốc độ nên ghe vẫn quay như cũ.', 'Halving the hand’s lever arm doubles the force needed; with the same blade angle and speed, the boat still turns the same.'), true],
              [q('Tay đẩy nhẹ đi một nửa và chiếc ghe quay nhanh gấp đôi lúc trước', 'The hand pushes half as hard and the boat turns twice as fast'),
                q('Cần lái ngắn đi thì tay đặt gần trục quay hơn. Trong đòn bẩy, đặt gần trục quay hơn thì nhẹ tay hay nặng tay hơn?', 'A shorter tiller puts the hand closer to the pivot. On a lever, is pushing closer to the pivot lighter or heavier?')],
              [q('Tay đẩy vẫn nhẹ như cũ nhưng chiếc ghe quay chậm đi còn một nửa', 'The hand push stays the same, yet the boat turns half as fast'),
                q('Tấm lái dưới nước và tốc độ ghe đều giữ nguyên. Cái nào bị đổi độ dài: tấm lái hay tay cầm của bác?', 'The underwater blade and boat speed stay the same. What actually got shorter: the blade or the handle?')],
              [q('Tay phải đẩy nặng gấp đôi và chiếc ghe cũng quay chậm đi một nửa', 'The hand pushes twice as hard and the boat also turns half as fast'),
                q('Nếu bác vẫn giữ được tấm lái chéo cùng góc như cũ trong cùng dòng nước, lực nước lên đuôi ghe có đổi không?', 'If the driver holds the blade at the same angle in the same flow, does the water force on the stern change?')]
            ],
            q('Cần ngắn còn một nửa nên khoảng cách từ tay tới trục giảm một nửa, tay phải đẩy lực gấp đôi mới giữ được tấm lái. Khi tấm lái vẫn giữ cùng góc và tốc độ như cũ, lực nước không đổi nên ghe vẫn quay như cũ.',
              'Halving the tiller halves the hand’s distance to the pivot, so the hand must push twice as hard. Holding the blade at the same angle and speed keeps the water force unchanged, so the boat turns the same.'),
            { svg: figP3, alt: q('Hai chiếc ghe nhìn từ trên có mũi và đuôi: bên trái cần lái dài, bên phải cần lái chỉ dài bằng một nửa, kèm khung dấu hỏi.', 'Two top-down boats labelled bow and stern: left with a long tiller, right with a tiller half as long, beside a question mark box.') }),
          {
            id: 'p8bl-p4', type: 'numeric', kind: 'compute',
            prompt: q('Giả sử nước đẩy vuông góc vào tấm lái 240 N, cách trục 0,25 m. Tay bác đặt ở cần lái cách trục 1,2 m, bỏ qua ma sát. Tay phải đẩy bao nhiêu N để giữ đứng yên?',
              'Suppose water pushes perpendicular to the rudder with 240 N at 0.25 m from the post. Your hand holds the tiller 1.2 m from the post, ignoring friction. How many N must you push to hold it steady?'),
            figure: { svg: figP4, alt: q('Bốn ô số liệu giả sử: lực nước 240 N, cách trục 0,25 m, tay cách trục 1,2 m, giữ đứng yên, cùng ô dấu hỏi.', 'Four supposed data tiles: water 240 N, 0.25 m to post, hand at 1.2 m, hold steady, plus a question mark.') },
            answer: 50, tolerance: 0, unit: q('N', 'N'),
            commonErrors: [
              { value: 1152, feedback: q('Con nhân chia bị ngược rồi. Tay đặt xa trục hơn tấm lái thì lực tay phải nhỏ hơn hay lớn hơn 240 N?', 'You flipped the multiply and divide. Since the hand is farther from the post than the blade, should hand force be smaller or larger than 240 N?') },
              { value: 60, feedback: q('Con mới tính tích lực nhân khoảng cách bên tấm lái rồi dừng lại. Con còn phải chia cho khoảng cách của tay nữa nhé.', 'You only found force times distance on the blade side and stopped. You still need to divide by the hand’s distance.') },
              { value: 240, feedback: q('Tay và tấm lái không cách trục bằng nhau. Đặt tay xa trục hơn nhiều thì lực tay có cần bằng lực nước không?', 'The hand and blade are not at equal distances from the post. Farther from the post, does your hand need the full water force?') }
            ],
            wrongFeedback: q('Hai bên trục quay cân bằng khi tích lực nhân khoảng cách tới trục bằng nhau. Con so hai khoảng cách xem lực tay nhỏ hơn lực nước mấy lần?', 'Both sides of the post balance when force times distance to the post matches. Compare the two distances: how many times smaller is the hand force?'),
            hint: q('Tính tích lực nhân khoảng cách ở bên tấm lái, rồi chia cho khoảng cách từ tay tới trục.', 'Multiply force by distance on the blade side, then divide by the hand’s distance to the post.'),
            explain: q('Để tấm lái đứng yên: F · 1,2 = 240 · 0,25 = 60. Suy ra F = 60 : 1,2 = 50 N. Tay ở xa trục gấp 4,8 lần nên lực tay nhỏ đi 4,8 lần.',
              'To hold the rudder steady: F · 1.2 = 240 · 0.25 = 60. Thus F = 60 / 1.2 = 50 N. The hand is 4.8 times farther from the post, so the needed force is 4.8 times smaller.')
          },
          {
            id: 'p8bl-p5', type: 'order', kind: 'explain',
            prompt: q('Con xếp năm chặng sau theo đúng trình tự xảy ra khi bác lái ghe cho ghe đang chạy quẹo sang hướng mới.',
              'Put these five stages in the right order when steering a moving boat into a new direction.'),
            figure: { svg: figP5, alt: q('Năm ô số trống đánh số 1, 2, 3, 4, 5 nối với nhau bằng mũi tên.', 'Five empty numbered boxes 1, 2, 3, 4, 5 joined by arrows.') },
            items: [
              { text: q('Tay người lái đẩy cần lái sang một bên', 'The driver pushes the tiller to one side') },
              { text: q('Tấm lái dưới nước xoay nằm chéo với dòng chảy', 'The underwater rudder swings at an angle to the flow') },
              { text: q('Dòng nước bị đổi hướng và đẩy lại tấm lái sang bên', 'Water flow is deflected and pushes back sideways on the blade') },
              { text: q('Đuôi ghe bị đẩy dạt sang một bên', 'The boat’s stern is pushed aside') },
              { text: q('Mũi ghe xoay chỉ về hướng đi mới', 'The boat’s bow swings to point in the new direction') }
            ],
            wrongFeedback: q('Con lần từ bàn tay người lái xuống tấm lái dưới nước rồi tới dòng nước và cả con ghe: bước nào trực tiếp gây ra bước kế?', 'Trace from the driver’s hand down to the underwater blade, then the water and the whole boat: which step directly causes the next?'),
            hint: q('Hỏi ở từng bước: cái gì chuyển động trước khi dòng nước bị đổi hướng, và phần nào của ghe bị nước đẩy trực tiếp?', 'Ask at each step: what moves before water is deflected, and which end of the boat does the water push directly?'),
            explain: q('Tay đẩy cần lái làm tấm lái dưới nước nằm chéo với dòng chảy. Dòng nước bị đổi hướng nên đẩy lại tấm lái, làm đuôi ghe dạt đi và mũi ghe xoay về hướng mới.',
              'Pushing the tiller angles the underwater rudder. Deflected water pushes back on the blade, shifting the stern sideways and swinging the bow onto the new heading.')
          },
          mc('p8bl-p6', 'real-world',
            q('Bảng ghi bốn bộ lái giả sử (cùng ghe, cùng tốc độ): số giây quay 1/4 vòng và lực tay (N). Cần tối đa 20 giây và tối đa 80 N. Chọn bộ nào?',
              'Four supposed rudder sets (same boat, speed): seconds for a 1/4 turn and hand force (N). Need at most 20 s and at most 80 N. Which set fits?'),
            [
              [q('Bộ A, vì quay một phần tư vòng nhanh nhất chỉ mất 12 giây', 'Set A, since 12 s is the fastest quarter turn of all'),
                q('Bộ A quay rất nhanh thật, nhưng con nhìn sang cột lực tay xem 160 N có vượt mức 80 N không?', 'Set A turns fast, yet check the hand force column—does 160 N stay within the 80 N limit?')],
              [q('Bộ B, vì quay mất 15 giây và lực tay chỉ cần 60 N', 'Set B, taking 15 s and needing only 60 N at the tiller'),
                q('Bộ B đạt cả hai yêu cầu: 15 giây (≤ 20 giây) và lực tay 60 N (≤ 80 N).', 'Set B meets both requirements: 15 s (≤ 20 s) and 60 N hand force (≤ 80 N).'), true],
              [q('Bộ C, vì lực tay nhẹ nhất trong bảng chỉ có 30 N', 'Set C, needing the lightest hand force of only 30 N'),
                q('Bộ C rất nhẹ tay, nhưng thời gian quay một phần tư vòng là bao nhiêu giây? Có quá 20 giây không?', 'Set C is very light to hold, yet how many seconds does a quarter turn take? Is that within 20 s?')],
              [q('Bộ D, vì lực tay 140 N nhẹ hơn so với bộ A', 'Set D, since 140 N is lighter on the hand than Set A'),
                q('Con so cả hai cột của bộ D với giới hạn đề bài: không quá 20 giây và không quá 80 N.', 'Check both columns of Set D against the limits: at most 20 s and at most 80 N.')]
            ],
            q('Chỉ bộ B thỏa cả hai điều kiện: quay một phần tư vòng trong 15 giây (≤ 20 giây) và lực tay 60 N (≤ 80 N). Bộ A quá nặng tay, bộ C quay quá chậm, bộ D không đạt cả hai.',
              'Only Set B meets both limits: 15 s for a quarter turn (≤ 20 s) and 60 N hand force (≤ 80 N). Set A is too heavy, Set C too slow, and Set D fails both.'),
            { svg: figP6, alt: q('Bảng bốn bộ lái giả sử: A 12 giây và 160 N; B 15 giây và 60 N; C 40 giây và 30 N; D 38 giây và 140 N.', 'Table of four supposed rudder sets: A 12 s and 160 N; B 15 s and 60 N; C 40 s and 30 N; D 38 s and 140 N.') })
        ]
      },
      apply: {
        intro: q('Ba tình huống về hỏng tấm lái, bày thí nghiệm thuyền bìa và trả lời em nhỏ. Các tình huống đều là giả sử.',
          'Three situations about a damaged rudder, testing a cardboard boat and answering a younger sibling. All situations are made up.'),
        questions: [
          mc('p8bl-a1', 'real-world',
            q('Giả sử ghe chạy bình thường nhưng mấy hôm nay bẻ lái mãi mới quay, tay lại thấy cần nhẹ tênh. Nên nghi điều gì trước và kiểm thế nào?',
              'Suppose a boat cruises normally, yet lately barely turns when steered and the tiller feels super light. What should you suspect first and how do you check?'),
            [
              [q('Nghi ghe chở nặng hơn mọi hôm; bớt hàng rồi bẻ lái thử lại', 'Suspect a heavier load than usual; unload some and try again'),
                q('Ghe nặng thì khó quay hơn thật. Nhưng nó có làm cần lái nhẹ tênh không?', 'A heavy boat is harder to turn, true. But would that make the tiller feel light?')],
              [q('Nghi cần lái dài quá nên mới nhẹ; cưa ngắn bớt rồi thử lại', 'Suspect the tiller is too long, so it feels light; saw some off and try'),
                q('Tuần trước cần vẫn dài đúng như thế mà ghe quay tốt. Vậy cái gì mới thay đổi?', 'Last week the tiller was just as long and the boat turned well. So what has changed?')],
              [q('Nghi chân vịt quay yếu; bảo người lặn xuống sau đuôi lúc máy chạy', 'Suspect a weak propeller; dive behind the stern while running'),
                q('Đề nói ghe vẫn chạy bình thường, vả lại lặn gần chân vịt đang chạy cực kì nguy hiểm!', 'The boat still cruises normally—and diving near a spinning propeller is extremely dangerous!')],
              [q('Nghi tấm lái gãy mất mảng hay tuột trục; kéo lên bãi xem', 'Suspect a broken or slipped blade; haul the boat ashore and check'),
                q('Tấm lái nhỏ lại hoặc không xoay theo trục làm lực nước giảm hẳn nên cần nhẹ tênh và ghe khó quay; kéo ghe lên bãi kiểm là an toàn nhất.', 'A broken or slipped blade gets little water force, making the tiller feel light and turns weak; hauling ashore is the safe way to check.'), true]
            ],
            q('Ghe vẫn chạy bình thường mà cần nhẹ tênh và khó quay thì nên nghi tấm lái bị gãy mất một mảng hoặc tuột khỏi trục. Cách kiểm an toàn là kéo ghe lên bãi xem, không lặn xuống gần chân vịt.',
              'Normal speed paired with a feather-light tiller and poor turning points to a broken or slipped rudder blade. Haul the boat ashore to inspect safely rather than diving in.'),
            { svg: figA1, alt: q('Ghe gỗ nhìn từ trên có mũi và đuôi, tấm lái rất nhỏ bất thường phía sau, bên phải là khung dấu hỏi.', 'Top-down boat labelled bow and stern with an unusually tiny rudder behind, beside a question mark box.') }),
          mc('p8bl-a2', 'real-world',
            q('Giả sử con có thuyền bìa gắn tấm lái và một máng nước. Muốn kiểm xem nước chảy nhanh hơn có làm thuyền quay nhanh hơn không, bày thử thế nào cho công bằng?',
              'Suppose you have a cardboard boat with a rudder and a water trough. To test whether faster water makes it turn faster, which setup is fairest?'),
            [
              [q('Mở vòi mạnh rồi gắn tấm lái to hơn, so với lúc vòi yếu và tấm nhỏ', 'Turn the tap up with a bigger rudder, versus weak tap and small rudder'),
                q('Nếu đổi cả tốc độ nước lẫn cỡ tấm lái cùng lúc thì sao biết quay nhanh hơn là do cái nào?', 'If you change both water speed and rudder size at once, how do you know which one caused the change?')],
              [q('Thả thuyền một lần ở vòi yếu rồi một lần ở góc lái gắt hơn cho dễ thấy', 'Run once with a weak tap and once at a sharper angle to see clearly'),
                q('Đổi góc lái giữa hai lần thử làm thay đổi thêm một yếu tố nữa. Phép thử công bằng chỉ nên đổi mấy yếu tố?', 'Changing the rudder angle between runs alters a second factor. How many factors should a fair test change?')],
              [q('Giữ cùng thuyền, cùng góc lái và chỗ thả; chỉ đổi mạnh yếu vòi, đo nhiều lần', 'Keep boat, angle and release spot fixed; change only tap flow'),
                q('Giữ cố định thuyền, góc lái và vị trí thả, chỉ đổi tốc độ nước chảy và đo lặp lại nhiều lần là phép thử công bằng.', 'Holding boat, rudder angle and release point fixed while changing only flow speed over repeated runs is a fair test.'), true],
              [q('Đổi sang chiếc thuyền nhựa nhẹ hơn ở lần mở vòi mạnh rồi đo đúng một lần', 'Switch to a lighter plastic boat for the fast flow and test just once'),
                q('Đổi loại thuyền lại chỉ thử một lần thì không so được công bằng tác động của tốc độ nước.', 'Switching boats and testing only once cannot fairly isolate the effect of water speed.')]
            ],
            q('Phép thử công bằng chỉ đổi đúng yếu tố cần kiểm là tốc độ dòng nước (độ mạnh vòi), còn thuyền, góc lái và chỗ thả giữ nguyên, rồi lặp lại nhiều lần để giảm sai lệch.',
              'A fair test changes only the factor under study—water flow speed—while keeping the boat, rudder angle and release spot identical across repeated runs.'),
            { svg: figA2, alt: q('Thuyền bìa có tấm lái đặt trong máng nước chảy ở bên trái, khung dấu hỏi ở bên phải.', 'A cardboard boat with a rudder in a flowing water trough on the left, beside a question mark box on the right.') }),
          {
            id: 'p8bl-a3', type: 'open', kind: 'explain',
            prompt: q('Em nhỏ hỏi: “Sao xe đạp, ô tô thì lái ở bánh trước, còn ghe thuyền lại đặt bánh lái ở tận đuôi?” Con giải thích cho em thế nào?',
              'A younger sibling asks: “Why do bikes and cars steer at the front wheels, while boats put the rudder at the stern?” How do you explain?'),
            figure: { svg: figA3, alt: q('Khung trung tính vẽ ô tô nhìn từ trên bên trái và chiếc ghe nhìn từ trên bên phải, kèm khung dấu hỏi.', 'A neutral frame showing a top-down car on the left and a top-down boat on the right, beside a question mark box.') },
            points: [
              q('Ghe đặt tấm lái ở đuôi để xa giữa ghe và hứng thẳng dòng nước mạnh từ chân vịt.', 'Stern placement sits far from mid-boat and catches strong propeller flow.'),
              q('Không phải không thể lái ở mũi, nhưng đặt sau đuôi gọn và tận dụng luồng nước tốt hơn.', 'Bow steering is not impossible, yet stern steering uses the water flow better.'),
              q('Xe dùng bánh lăn bám mặt đường nên xoay bánh trước là đổi hướng đi trực tiếp.', 'Cars rely on wheels gripping the road, so turning front wheels steers directly.')
            ],
            model: q('Xe chạy trên đường nhờ bánh lăn bám mặt đường, xoay bánh trước là xe rẽ ngay. Còn ghe nổi trên nước cần dòng nước chảy mạnh vào tấm lái; đặt sau đuôi vừa xa chỗ giữa ghe để dễ quay, vừa hứng thẳng nước từ chân vịt phun ra nên rất hiệu quả, dù không phải lái mũi là không thể.',
              'Cars grip the road with tyres, so turning the front wheels steers directly. Boats float in water and need strong flow over a rudder; placing it at the stern puts it far from mid-boat and right behind the propeller’s jet, though bow steering is not impossible.'),
            explain: q('Xe có bánh bám mặt đường nên xoay bánh trước là rẽ được. Ghe dùng lực dòng nước: đặt tấm lái sau đuôi vừa xa tâm quay của ghe, vừa hứng trực tiếp luồng nước mạnh từ chân vịt phun ra.',
              'Cars steer via tyres gripping the road. Boats steer with water flow: putting the rudder at the stern sets it far from mid-boat and right in the propeller’s strong jet.')
          }
        ],
        mission: q('Nhiệm vụ ở nhà (có người lớn bên cạnh): cắt một thuyền bìa phủ băng keo, gắn miếng bìa nhỏ ở đuôi làm tấm lái. Thả trong chậu nước và đẩy nhẹ cho chạy: lần 1 tấm lái thẳng, lần 2 bẻ sang phải, lần 3 bẻ phải nhưng để thuyền đứng yên. Vẽ đường đi ba lần, viết 2 câu rồi đổ nước đi.',
          'At-home task (with an adult nearby): cut a tape-coated cardboard boat with a small rudder at the stern. In a basin of water, nudge it gently: run 1 rudder straight, run 2 angled right, run 3 angled right while still. Sketch all three paths, write 2 sentences, then empty the water.')
      },
      review: {
        cards: [
          { id: 'p8bl-r1', front: q('Một tấm lái nhỏ sau đuôi làm quay được cả chiếc ghe dài nhờ đâu?', 'How can a small rudder blade at the stern turn a whole long boat?'),
            back: q('Tấm lái chéo đổi hướng dòng nước chảy qua nên nước đẩy lại tấm lái một lực sang bên. Lực này đặt ở đuôi, rất xa chỗ giữa ghe nên tạo tác dụng làm quay mạnh, làm đuôi dạt một bên và mũi quay sang bên kia.', 'An angled blade deflects flowing water, which pushes back sideways on the blade. Acting at the stern, far from mid-boat, it creates a strong turning effect that shifts the stern one way and the bow the other.') },
          { id: 'p8bl-r2', front: q('Vì sao ghe tắt máy đứng yên hoặc trôi đúng bằng tốc độ dòng sông thì bẻ lái không quay?', 'Why does steering fail when a boat sits still or drifts at the exact river speed?'),
            back: q('Trong cả hai trường hợp, ghe đứng yên so với khối nước quanh nó nên không có dòng nước chảy qua tấm lái. Không có nước chảy qua thì không có lực đẩy ngang lên tấm lái.', 'In both cases the boat is still relative to the water around it, so no water flows past the rudder. Without flow past the blade, no sideways force is created.') },
          { id: 'p8bl-r3', front: q('Muốn mũi ghe quay sang phải thì đẩy cần lái sang bên nào, và đuôi ghe đi đâu?', 'To turn the bow right, which way do you push the tiller, and where does the stern go?'),
            back: q('Đẩy cần lái sang trái. Vì cần lái và tấm lái ở hai phía trục quay nên tấm lái xoay sang phải, nước đẩy đuôi ghe văng sang trái và mũi ghe quay sang phải.', 'Push the tiller left. Since tiller and blade sit on opposite sides of the pivot, the blade swings right, water pushes the stern left, and the bow turns right.') },
          { id: 'p8bl-r4', front: q('Vì sao không nên bẻ lái quá 35–40 độ, và vì sao cần lái thường làm dài?', 'Why avoid rudder angles past 35–40 degrees, and why are tillers made long?'),
            back: q('Quá khoảng 35–40 độ, dòng nước tách khỏi tấm lái và xoáy cuộn, làm lực quay giảm mà sức cản tăng khiến ghe chậm lại. Cần lái dài như đòn bẩy giúp tay ở xa trục quay nên giữ tấm lái nhẹ hơn.', 'Past about 35–40 degrees, water separates and swirls off the blade, cutting turning force while adding drag. A long tiller acts as a lever, letting your hand hold the blade with less force.') },
          { id: 'p8bl-r5', front: q('Khi rời bến có cầu bên cạnh cần lưu ý gì về đuôi ghe, và nhớ quy tắc an toàn nào?', 'What must you watch about the stern when leaving a pier, and what safety rules apply?'),
            back: q('Lúc quay, đuôi ghe văng ra ngoài vòng cua nên phải đẩy ghe dạt xa cầu trước khi bẻ lái. Trẻ không tự lái ghe; đi ghe luôn mặc áo phao, ngồi yên, không thò tay gần chân vịt và để người lớn lái.', 'During a turn the stern swings wide, so push clear of the pier before steering. Children must not steer; wear a life jacket, stay seated, keep hands away from the propeller and let adults drive.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
