/* Lesson: p8-water-wheel — Cọn nước: không máy bơm, sao nước tự lên ruộng cao? / Water wheels: how does stream water climb without a pump?:
 * dòng nước đẩy phên xa trục tạo moment lực, ống tre múc và đổ nước vào máng, moment cản của nước ở nửa đi lên,
 * chọn chỗ đặt cọn, cỡ bánh, xử lí sự cố thường gặp, năng lượng từ dòng chảy và an toàn bên suối
 * (bài mở rộng của bài Tác dụng làm quay của lực. Moment lực, KHTN 8).
 *
 * Nguồn tham khảo (ngày đọc 2026-12-27):
 * - FAO, Water lifting devices, mục 4.9.4, https://www.fao.org/4/ah810e/AH810E12.htm [trích]:
 *   bánh xe nước đẩy từ dưới dùng dòng chảy của sông; ở Việt Nam làm toàn bằng tre, ống tre bịt một đầu buộc quanh vành,
 *   chìm xuống múc nước, lên gần đỉnh đổ vào máng; đường kính bánh lớn hơn chiều cao cần nâng; ví dụ bánh 10 m quay một vòng
 *   khoảng 40 giây, đưa lên chừng 7 lít mỗi giây, tưới được khoảng 8 ha; đập thấp tạo chênh nước khoảng 10 cm giúp chạy tốt hơn.
 * - Wood, Ruff, Richardson 1977, Pumps and Water Lifters for Rural Development, https://hdl.handle.net/10217/180912 [trích]:
 *   sức nước truyền vào phên phải đủ để nâng nước và thắng ma sát; phên nhỏ quá thì làm to hơn hoặc thu hẹp dòng cho nước chảy nhanh hơn,
 *   nhưng phên to thì nặng hơn.
 * - Landels, Engineering in the Ancient World [trích]:
 *   bánh đẩy từ dưới lấy năng lượng bằng cách làm nước chậm lại; thêm tải thì bánh quay chậm lại.
 * - Heider và cs. 2021, https://doi.org/10.1016/j.agwat.2021.107240 [trích]:
 *   vành bánh nên quay với tốc độ bằng khoảng một nửa tốc độ dòng nước (vành không quay nhanh hơn dòng nước).
 * - Báo Sơn La 10/06/2021, https://baosonla.vn/vi/bai-viet/ve-dep-nhung-chiec-con-nuoc-o-xa-vung-cao-e-tong-42198 [trích]:
 *   nước chảy càng mạnh cọn quay càng nhanh; đặt chỗ đất chắc giáp bờ ruộng, có lũ vẫn giữ được; phên nứa cản nước;
 *   ống bương buộc chếch khoảng 30 độ; cọn phải chắc mà nhẹ, cân đối để quay đều; bản Nong Lanh có hơn 100 chiếc tưới 7 ha.
 * - TTXVN/VietnamPlus 17/05/2026, https://www.vietnamplus.vn/con-nuoc-tri-thuc-ban-dia-doc-dao-cua-dong-bao-thai-o-thung-lung-binh-chuan-post1110934.vnp [trích]:
 *   Bình Chuẩn (Nghệ An), hơn 80 ha ruộng cao hơn mặt suối 1–3 m nhờ cọn nước; cọn đặt sát bờ, không đặt giữa dòng;
 *   có hàng rào chắn rác phía trước; ống buộc hơi nghiêng để lên cao tự đổ vào máng.
 * - VnExpress 12/01/2020, https://vnexpress.net/guong-lay-nuoc-cay-lua-o-ban-nguoi-thai-4039135.html [trích]:
 *   bản Tong (Thanh Hoá), guồng 6–8 m, 3–4 hộ làm chung; lũ lớn có thể cuốn trôi.
 *
 * Quy ước tính toán: mọi lực đẩy, khoảng cách tới trục, số ống, cỡ bánh và tình huống bài tập đều là giả sử (ghi rõ trên màn hình). */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card, D = KL.widgets['p8-water-wheel/lab'].model.draw;
  var path = D.path, rect = D.rect, poly = D.poly, dot = D.dot, stream = D.stream,
    trough = D.trough, wheel = D.wheel, checkMark = D.checkMark;
  var INK = '#0f172a', RED = '#dc2626', BLUE = '#1d4ed8', GREEN = '#15803d', LINE = '#334155',
    SURF = '#0284c7', WATER = '#bae6fd', BAMBOO = '#b45309', BAMBOO_LIGHT = '#fde68a',
    BAMBOO_DARK = '#78350f', GRASS = '#86efac', ORANGE = '#ea580c', STONE = '#94a3b8';

  function nbVi(s) {
    return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')
      .replace(/(\d) (N·m|m³|m²|cm|m|kg|N|L|ha|giây|ống|độ)(?![a-zà-ỹ²³])/g, '$1\u00a0$2');
  }
  function nbEn(s) {
    return s.replace(/(\d) (N·m|m³|m²|cm|m|kg|N|L|ha|s|tubes|deg)(?![a-zà-ỹ²³])/g, '$1\u00a0$2');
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

  /* ---------- hook figure: wheel in stream beside terraced field + ? (no trough height shown) ---------- */
  var figHook = card(
    poly('12,154 12,86 84,86 112,154', GRASS, LINE, 2) +
    stream(12, 154, 376, 48) +
    wheel(210, 108, 56, { tubes: 6, footY: 196 }) +
    go(126, 178, 198, 178, BLUE, 5) +
    same(342, 92, '?', RED, 38),
    220
  );

  /* ---------- learning part 1: stream pushes bottom paddles, M = F · d, scooping, opposing moment ---------- */
  var figPush = card(
    stream(12, 148, 376, 42) +
    wheel(216, 98, 56, { tubes: 6, footY: 186 }) +
    go(34, 162, 152, 162, BLUE, 6) +
    go(48, 178, 148, 178, BLUE, 5) +
    path('M272,48 A74,74 0 0 0 222,24', GREEN, 4, ' stroke-linecap="round"') +
    path('M232,16 L220,24 L232,33', GREEN, 4, ' stroke-linecap="round" stroke-linejoin="round"') +
    lab(200, 218, 'dòng nước đẩy phên đáy', 'stream pushes bottom paddles', BLUE),
    252
  );

  var figMoment = card(
    stream(12, 150, 376, 40) +
    wheel(190, 96, 56, { tubes: 0, footY: 186 }) +
    path('M198,96 H274 M198,152 H274 M274,96 V152', RED, 3) +
    go(74, 162, 176, 162, BLUE, 6) +
    same(74, 134, 'F', BLUE, 24) +
    same(306, 130, 'd', RED, 24) +
    same(200, 224, 'M = F · d', INK, 24),
    248
  );

  var figScoop = card(
    stream(12, 148, 376, 42) +
    wheel(204, 98, 56, { tubes: 8, footY: 186 }) +
    trough(58, 44, 62, 14) +
    dot(132, 44, 3.5, SURF) + dot(124, 52, 3.5, SURF) +
    go(288, 136, 288, 62, SURF, 5) +
    lab(200, 218, 'ống tre múc rồi đưa lên', 'tubes scoop and lift water', SURF),
    252
  );

  var figOpposing = card(
    stream(12, 148, 376, 42) +
    wheel(200, 98, 56, { tubes: 8, footY: 186 }) +
    go(42, 164, 136, 164, BLUE, 6) +
    go(284, 62, 284, 128, RED, 6) +
    go(308, 74, 308, 128, RED, 5) +
    lab(200, 218, 'nước đi lên kéo quay ngược', 'rising water pulls backwards', RED),
    252
  );

  /* ---------- learning part 2: trough height, wheel diameter, weight trade-off ---------- */
  var figHeight = card(
    stream(12, 152, 376, 38) +
    wheel(220, 98, 56, { tubes: 6, footY: 186 }) +
    trough(56, 56, 86, 14) +
    path('M146,42 H220', '#64748b', 1.5, ' stroke-dasharray="4 4"') +
    path('M28,56 H40 M34,56 V152 M28,152 H40', GREEN, 3) +
    lab(200, 218, 'máng thấp hơn đỉnh bánh', 'trough below wheel top', GREEN),
    252
  );

  var figDiameter = card(
    stream(12, 154, 180, 34) +
    wheel(106, 122, 34, { tubes: 6, footY: 184 }) +
    trough(24, 96, 36, 12) +
    stream(208, 154, 180, 34) +
    wheel(306, 98, 58, { tubes: 8, footY: 184 }) +
    trough(214, 52, 42, 12) +
    path('M200,14 V190', '#cbd5e1', 2) +
    lab(100, 218, 'bánh nhỏ', 'small wheel', BLUE) +
    lab(300, 218, 'bánh to hơn', 'bigger wheel', GREEN),
    252
  );

  var figWeight = card(
    stream(12, 154, 180, 34) +
    wheel(104, 108, 46, { tubes: 6, footY: 184 }) +
    go(20, 168, 70, 168, BLUE, 4) +
    stream(208, 154, 180, 34) +
    wheel(294, 94, 62, { tubes: 10, footY: 184, paddleW: 7 }) +
    go(372, 66, 372, 134, RED, 6) +
    path('M200,14 V190', '#cbd5e1', 2) +
    lab(100, 218, 'vừa, nhẹ', 'right, light', GREEN) +
    lab(300, 218, 'quá to, nặng', 'huge, heavy', RED),
    252
  );

  /* ---------- learning part 3: energy from flow, floods, safety ---------- */
  var figEnergy = card(
    stream(12, 148, 376, 42) +
    wheel(200, 96, 56, { tubes: 6, footY: 186 }) +
    go(20, 160, 124, 160, BLUE, 6) +
    go(28, 176, 118, 176, BLUE, 5) +
    go(284, 162, 342, 162, SURF, 4) +
    go(292, 178, 336, 178, SURF, 3) +
    lab(200, 218, 'sau bánh nước chảy chậm', 'stream slows behind wheel', BLUE),
    252
  );

  var figFlood = card(
    stream(12, 122, 376, 68) +
    '<g transform="rotate(14 230 114)">' +
    wheel(230, 114, 46, { tubes: 6, noPosts: true }) +
    '</g>' +
    go(20, 140, 142, 140, RED, 7) +
    go(28, 166, 146, 166, BLUE, 6) +
    lab(200, 218, 'lũ lớn dễ cuốn trôi cọn', 'heavy floods sweep it away', RED),
    252
  );

  var figSafe = card(
    stream(12, 148, 196, 42) +
    wheel(104, 100, 48, { tubes: 6, footY: 186 }) +
    poly('208,190 236,132 388,132 388,190', GRASS, LINE, 2) +
    poly('194,32 166,86 222,86', '#fef08a', RED, 3.5) +
    path('M194,50 V68', RED, 4.5, ' stroke-linecap="round"') + dot(194, 77, 3, RED) +
    go(234, 114, 314, 114, GREEN, 6) +
    checkMark(346, 114) +
    lab(200, 218, 'đứng xa, không lội suối', 'stand back, do not wade', GREEN),
    252
  );

  /* ---------- summary map ---------- */
  var figSummary = card(
    stream(14, 116, 174, 24) +
    wheel(104, 82, 34, { tubes: 6, footY: 136 }) +
    go(20, 126, 66, 126, BLUE, 4) +
    checkMark(168, 34) +
    poly('274,42 246,96 302,96', '#fef08a', RED, 3.5) +
    path('M274,60 V78', RED, 4.5, ' stroke-linecap="round"') + dot(274, 87, 3, RED) +
    checkMark(358, 68) +
    path('M200,14 V266', '#cbd5e1', 2) +
    lab(100, 176, 'đẩy xa trục', 'push at rim', BLUE) +
    lab(300, 176, 'nước chảy', 'flowing water', GREEN) +
    lab(100, 228, 'cân hai bên', 'two moments', BLUE) +
    lab(300, 228, 'đứng xa xem', 'watch afar', GREEN),
    274
  );

  /* ---------- question figures (NO answers shown!) ---------- */
  var figC1 = card(
    lab(114, 26, 'ống rỗng: nhanh', 'empty: fast', BLUE) +
    stream(12, 164, 180, 38) +
    wheel(104, 118, 42, { tubes: 6, footY: 198, allEmpty: true }) +
    go(18, 180, 66, 180, BLUE, 4) +
    path('M158,90 A56,56 0 0 0 124,66', GREEN, 4, ' stroke-linecap="round"') +
    path('M133,60 L122,66 L133,73', GREEN, 4, ' stroke-linecap="round" stroke-linejoin="round"') +
    stream(208, 164, 180, 38) +
    wheel(286, 118, 42, { tubes: 6, footY: 198, allEmpty: true }) +
    go(216, 180, 260, 180, BLUE, 4) +
    same(368, 94, '?', RED, 32) +
    path('M200,66 V202', '#cbd5e1', 2) +
    lab(286, 230, 'sau một vòng: ?', 'after one turn: ?', RED),
    264
  );

  var figC2 = card(
    rect(12, 14, 376, 48, GRASS, LINE, 2, 8) +
    rect(12, 62, 376, 94, WATER, SURF, 2, 0) +
    rect(12, 156, 376, 34, '#e2e8f0', LINE, 2, 8) +
    go(100, 108, 144, 108, RED, 5) +
    go(214, 86, 248, 86, BLUE, 4) +
    dot(322, 144, 5, STONE, LINE) + dot(342, 146, 5, STONE, LINE) + dot(364, 142, 5, STONE, LINE) +
    rect(26, 86, 44, 44, '#ffffff', LINE, 2.5, 8) + same(48, 116, 'A', INK, 24) +
    rect(154, 86, 44, 44, '#ffffff', LINE, 2.5, 8) + same(176, 116, 'B', INK, 24) +
    rect(256, 68, 44, 44, '#ffffff', LINE, 2.5, 8) + same(278, 98, 'C', INK, 24) +
    rect(326, 86, 44, 44, '#ffffff', LINE, 2.5, 8) + same(348, 116, 'D', INK, 24) +
    lab(200, 218, 'chọn vị trí đặt cọn nước', 'choose where to site it', INK),
    252
  );

  var figP1 = card(
    stream(12, 148, 376, 42) +
    wheel(166, 98, 56, { tubes: 6, footY: 186 }) +
    go(22, 166, 100, 166, BLUE, 5) +
    path('M174,98 H262', RED, 2, ' stroke-dasharray="5 4"') +
    '<circle cx="314" cy="96" r="52" fill="#fef3c7" stroke="' + RED + '" stroke-width="3"/>' +
    poly('284,126 314,96 344,126 332,134 314,112 296,134', BAMBOO_DARK, INK, 1.5) +
    dot(314, 92, 18, BAMBOO, INK) +
    path('M292,106 L300,114 M336,106 L328,114 M296,118 L304,122 M332,118 L324,122', RED, 3, ' stroke-linecap="round"') +
    lab(200, 218, 'trục khô cọ mạnh vào gối', 'dry axle rubs hard on mount', RED),
    252
  );

  var figP2 = card(
    stream(12, 148, 376, 42) +
    wheel(190, 98, 56, { tubes: 6, footY: 186 }) +
    go(34, 168, 126, 168, BLUE, 6) +
    go(236, 30, 144, 30, ORANGE, 5) +
    same(338, 96, '?', RED, 36) +
    lab(200, 218, 'vành nhanh hơn dòng suối?', 'rim faster than stream?', RED),
    252
  );

  var figP3 = card(
    stream(12, 150, 180, 38) +
    wheel(114, 102, 42, { tubes: 8, footY: 184 }) +
    go(18, 166, 76, 166, BLUE, 6) +
    stream(208, 156, 180, 32) +
    wheel(290, 102, 42, { tubes: 8, footY: 184 }) +
    go(226, 168, 256, 168, BLUE, 4) +
    same(368, 50, '?', RED, 32) +
    path('M200,14 V190', '#cbd5e1', 2) +
    lab(100, 218, 'nước khoẻ', 'strong flow', BLUE) +
    lab(300, 218, 'lực còn nửa', 'half push', RED),
    252
  );

  var figP4 = card(
    stream(12, 150, 376, 40) +
    wheel(190, 96, 56, { tubes: 8, footY: 186 }) +
    go(52, 166, 156, 166, BLUE, 6) +
    go(268, 66, 268, 126, RED, 5) +
    same(70, 44, '180 N', BLUE, 22) +
    same(70, 84, '3 m', BLUE, 22) +
    same(336, 44, '15 N', RED, 22) +
    same(336, 84, '2 m', RED, 22) +
    lab(200, 218, 'nhiều nhất mấy ống?', 'at most how many?', RED),
    252
  );

  var figP5 = card(
    rect(22, 62, 68, 68, '#dbeafe', BLUE, 3, 10) + same(56, 104, '1', BLUE, 28) +
    go(94, 96, 114, 96, LINE, 4) +
    rect(118, 62, 68, 68, '#dbeafe', BLUE, 3, 10) + same(152, 104, '2', BLUE, 28) +
    go(190, 96, 210, 96, LINE, 4) +
    rect(214, 62, 68, 68, '#dbeafe', BLUE, 3, 10) + same(248, 104, '3', BLUE, 28) +
    go(286, 96, 306, 96, LINE, 4) +
    rect(310, 62, 68, 68, '#dbeafe', BLUE, 3, 10) + same(344, 104, '4', BLUE, 28),
    190
  );

  /* figP6: 4 wheel diameters (4, 6, 5, 10 m) with bars to scale (18 px / m) for a 4.5 m trough */
  var P6_ROWS = [['A', 4, '#60a5fa'], ['B', 6, '#38bdf8'], ['C', 5, '#60a5fa'], ['D', 10, '#f59e0b']];
  var figP6 = card(
    lab(200, 28, 'máng 4,5 m · bốn cỡ bánh', 'trough 4.5 m · four wheels', BLUE) +
    P6_ROWS.map(function (r, i) {
      var y0 = 64 + i * 48, yc = y0 + 28, bw = r[1] * 18;
      return rect(18, y0, 364, 42, '#ffffff', '#94a3b8', 2, 8) +
        same(50, yc, r[0], INK, 22) +
        same(126, yc, r[1] + ' m', BLUE, 22) +
        rect(176, y0 + 12, bw, 18, r[2], LINE, 1.5, 4, ' class="dbar" data-m="' + r[1] + '"');
    }).join(''),
    264
  );

  var figA1 = card(
    stream(12, 148, 376, 42) +
    wheel(226, 98, 56, { tubes: 6, footY: 186 }) +
    go(22, 168, 120, 168, BLUE, 5) +
    path('M112,162 L152,158 L174,166 M126,174 L168,170 L180,178 M140,154 L156,164', BAMBOO_DARK, 4, ' stroke-linecap="round"') +
    dot(134, 160, 4, '#15803d') + dot(158, 174, 4, '#b45309') + dot(148, 168, 4, '#15803d') +
    same(88, 92, '?', RED, 36) +
    lab(200, 218, 'rác, cành mắc vào phên', 'branches snag on paddles', RED),
    252
  );

  var figA2 = card(
    path('M64,174 A110,110 0 0 1 116,44', BAMBOO_DARK, 6) +
    '<g transform="rotate(-28 96 108)">' +
    rect(86, 78, 20, 54, BAMBOO_LIGHT, LINE, 2, 4) +
    rect(88, 94, 16, 36, SURF, null, 0, 2) +
    '</g>' +
    checkMark(158, 52) +
    path('M264,174 A110,110 0 0 1 316,44', BAMBOO_DARK, 6) +
    rect(284, 98, 54, 20, BAMBOO_LIGHT, LINE, 2, 4) +
    same(356, 56, '?', RED, 32) +
    path('M200,14 V190', '#cbd5e1', 2) +
    lab(100, 218, 'chếch 30 độ', '30-deg slant', GREEN) +
    lab(300, 218, 'buộc ngang: ?', 'tied flat: ?', RED),
    252
  );

  var figA3 = card(
    stream(12, 152, 224, 48) +
    wheel(114, 104, 48, { tubes: 6, footY: 194 }) +
    go(22, 172, 74, 172, BLUE, 5) +
    poly('274,38 244,98 304,98', '#fef08a', RED, 4) +
    path('M274,58 V78', RED, 5, ' stroke-linecap="round"') + dot(274, 88, 3.5, RED) +
    go(254, 156, 362, 156, GREEN, 6) +
    checkMark(354, 70),
    220
  );

  var altMoment = q('Cọn nước đặt trong dòng chảy. Mũi tên xanh F đẩy vào phên đáy, đoạn đỏ d đo từ trục giữa tới phên, bên dưới ghi M = F · d.',
    'A water wheel in a stream. Blue arrow F pushes a bottom paddle, red bracket d marks distance from the axle, with M = F · d below.');
  var altOpposing = q('Cọn nước quay ngược chiều kim đồng hồ: mũi tên xanh đẩy ở đáy, hai mũi tên đỏ kéo xuống ở các ống đầy nước bên nửa đi lên.',
    'A water wheel turning anticlockwise: a blue arrow pushes at the bottom, and two red arrows pull down on full tubes on the rising half.');
  var altHeight = q('Cọn nước với máng hứng nằm thấp hơn đỉnh bánh một chút, vạch xanh đo độ cao từ mặt suối lên máng.',
    'A water wheel with its catch trough sitting just below the wheel top, and a green bracket from stream surface to trough.');
  var altSafe = q('Cọn nước đang quay bên trái có biển cảnh báo tam giác vàng, mũi tên xanh chỉ lùi xa bờ suối với dấu tích xanh.',
    'A turning water wheel on the left with a yellow warning sign, and a green arrow stepping back from the stream with a green check mark.');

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
    id: 'p8-water-wheel',
    version: 1,
    minutes: 30,
    summary: q('Bài mở rộng về moment lực. Không máy bơm, sao cọn nước tự đưa nước suối lên ruộng cao?',
      'An extension of moment of a force. Without a pump, how does a water wheel lift stream water uphill?'),
    terms: [
      q('cọn nước (guồng nước)', 'water wheel (noria)'),
      q('phên (cánh đẩy)', 'paddle (blade)'),
      q('ống tre (ống bương)', 'bamboo bucket (tube)'),
      q('máng dẫn nước', 'trough (chute)'),
      q('moment cản', 'opposing moment')
    ],
    videos: [
      { kind: 'video', lang: 'vi', source: 'VTV24', verified: '2026-12-27', title: q('Cọn nước ở vùng cao xứ Thanh', 'Water wheels in highland Thanh Hoa (Vietnamese)'), url: 'https://www.youtube.com/watch?v=I9RQNydoNjY' },
      { kind: 'video', lang: 'en', source: 'Irrigation Australia', verified: '2026-12-27', title: q('Bánh xe nước noria (tiếng Anh)', 'The Noria Egyptian Water Wheel'), url: 'https://www.youtube.com/watch?v=Qed9Z1OPACU' }
    ],
    steps: {
      hook: {
        scenario: q('Ở thung lũng Bình Chuẩn (Nghệ An), bà con làm những chiếc cọn tre bên suối để đưa nước lên hơn 80 ha ruộng cao hơn mặt suối từ 1 đến 3 m mà không cần máy bơm. Ở bản Tong (Thanh Hoá), nhiều guồng cao tới 6 đến 8 m.',
          'In Binh Chuan valley (Nghe An), families build bamboo water wheels to lift stream water onto over 80 ha of fields 1 to 3 m above the stream without a pump. In Tong village (Thanh Hoa), wheels stand 6 to 8 m tall.'),
        prompt: q('Không dùng thêm bơm hay bậc phụ, một chiếc cọn nước tự đưa nước lên cao nhất tới đâu so với bánh xe?',
          'With no extra pump or second stage, how high can one water wheel lift water compared with the wheel itself?'),
        figure: {
          svg: figHook,
          alt: q('Chiếc cọn nước bằng tre đặt trong dòng suối bên cạnh ruộng bậc thang cao hơn, phía trên có dấu hỏi.',
            'A bamboo water wheel in a stream beside higher terraced fields, with a question mark on the right.')
        },
        options: [
          { text: q('Cao hơn đỉnh bánh vài mét nhờ lực văng mạnh', 'Several metres above the top from strong spin') },
          { text: q('Thấp hơn đỉnh bánh một chút, chỗ ống đổ ra máng', 'Just below the wheel top where tubes pour out') },
          { text: q('Chỉ ngang tới đúng tâm trục ở giữa bánh xe', 'Only up to the level of the central axle') }
        ],
        answer: 1,
        reveal: q('Nước chỉ lên được thấp hơn đỉnh bánh một chút, nơi ống tre nghiêng miệng đổ vào máng. Vì vậy ruộng càng cao thì bánh cọn phải làm càng to. Không có máy bơm hay điện, điều gì làm cả bánh tre lớn quay đều và đưa nước lên cao được?',
          'Water climbs only to just below the top of the wheel, where bamboo tubes tip into the trough. So higher fields need a bigger wheel. Without a pump or power, what keeps a large bamboo wheel turning steadily and lifting water?')
      },
      explore: {
        intro: q('Hai trò dưới đây dùng tình huống giả sử về một chiếc cọn tre. Con đoán trước rồi hình mới đổi. Mỗi câu chỉ tính lần đoán đầu.',
          'Both games below use made-up scenarios for a bamboo water wheel. Guess first before the picture updates. Only your first guess of each case counts.'),
        widget: 'p8-water-wheel/lab',
        tasks: [
          { id: 'p8ww-t1', auto: true, text: q('Mở Bánh quay thế nào? Đoán đúng ngay lần đầu ở 4 câu.', 'Open How does the wheel spin? Get 4 cases right on the first guess.') },
          { id: 'p8ww-t2', auto: true, text: q('Mở Chọn cách sửa nào? Đoán đúng ngay lần đầu ở 4 câu.', 'Open Which fix should you pick? Get 4 cases right on the first guess.') },
          { id: 'p8ww-t3', auto: false, text: q('Tự trả lời rồi đánh dấu: vì sao đặt phên ở sát mép vành ngoài lại đẩy bánh khoẻ hơn đặt gần trục?', 'Answer for yourself, then tick: why do paddles at the outer rim turn the wheel more strongly than paddles near the axle?') }
        ]
      },
      why: {
        blocks: [
          {
            type: 'chain',
            title: q('Dòng nước làm bánh xe quay và nâng nước ra sao?', 'How does the stream turn the wheel and lift water?'),
            items: [
              {
                svg: figPush,
                alt: q('Dòng suối chảy từ trái sang đẩy vào các phên ở đáy cọn nước, làm bánh quay ngược chiều kim đồng hồ.',
                  'Stream water flowing left to right pushes the bottom paddles, turning the water wheel anticlockwise.'),
                text: q('Nước suối chảy đập vào phên ở đáy bánh, đẩy bánh quay quanh trục giữa.',
                  'Stream water hits the bottom paddles, pushing the wheel around its central axle.')
              },
              {
                svg: figMoment,
                alt: altMoment,
                text: q('Phên đặt sát vành, xa trục quay nên lực vuông góc tạo moment M = F · d rất lớn.',
                  'Paddles sit at the outer rim far from the axle, so a right-angle push gives a large moment M = F · d.')
              },
              {
                svg: figScoop,
                alt: q('Các ống tre buộc quanh vành bánh chìm xuống suối múc đầy nước rồi theo vành đi lên đổ vào máng.',
                  'Bamboo tubes around the rim dip into the stream to fill, ride up the rising half and pour into a trough.'),
                text: q('Ống tre bịt một đầu buộc quanh vành. Chìm xuống suối ống múc đầy nước rồi đi lên theo vành.',
                  'Bamboo tubes sealed at one end circle the rim. They dip to fill, then climb up with the wheel.')
              },
              {
                svg: figOpposing,
                alt: altOpposing,
                text: q('Nước nặng trong các ống ở nửa đi lên lại kéo bánh quay ngược lại, gọi là moment cản.',
                  'Heavy water in tubes on the rising half pulls the wheel the other way, creating an opposing moment.')
              }
            ]
          },
          {
            type: 'callout', kind: 'real',
            text: q('Ở bản Nong Lanh (Sơn La) có hơn 100 cọn tre tưới 7 ha ruộng; ở Bình Chuẩn (Nghệ An) cọn đưa nước lên cao 1–3 m.',
              'In Nong Lanh (Son La), over 100 bamboo wheels irrigate 7 ha; in Binh Chuan (Nghe An), wheels lift water 1–3 m.')
          },
          {
            type: 'callout', kind: 'model',
            text: q('Moment đẩy cân bằng với moment cản và moment ma sát thì bánh quay đều. Các số tính trong bài đều là giả sử.',
              'When driving moment balances opposing moment and friction moment, the wheel turns steadily. Numbers in problems are made up.')
          },
          {
            type: 'check',
            question: mc('p8ww-c1', 'explain',
              q('Mới thả cọn xuống suối, các ống còn rỗng nên bánh quay khá nhanh. Qua một vòng, bánh chậm lại rồi quay đều dù suối chảy y như cũ. Vì sao vậy?',
                'When first set in a stream, the tubes are empty and the wheel spins fast. After one turn it slows down and turns evenly, though flow stays unchanged. Why?'),
              [
                [q('Dòng suối yếu dần sau khi đẩy xong một vòng', 'The stream weakened after pushing one turn'),
                  q('Đề đã nêu dòng suối vẫn chảy y như cũ. Thứ gì trên chính chiếc cọn đã đổi sau một vòng?', 'The stream flow stayed unchanged. What on the wheel itself changed after one turn?')],
                [q('Nửa đi lên giờ có các ống chứa đầy nước nặng', 'Rising-side tubes have now filled with water'),
                  q('Nước mới múc đầy trong các ống đi lên tạo moment cản kéo ngược lại.', 'Water scooped into the rising tubes adds an opposing moment.'), true],
                [q('Tre ngấm nước nhanh nên phên không còn đón nước', 'Wet bamboo stops the paddles catching the stream'),
                  q('Nếu phên tre ướt không đón được nước thì cọn có thể quay suốt ngày đêm không?', 'If wet bamboo paddles could not catch water, could a wheel keep turning all day?')]
              ],
              q('Lúc vừa thả xuống, các ống còn rỗng nên bánh chưa có tải nước kéo ngược. Sau một vòng, các ống ở nửa đi lên đã múc đầy nước khiến bánh chậm lại cho tới khi hai bên cân bằng.',
                'At launch every tube is empty, so there is no water load pulling back yet. After one turn the rising tubes hold water, slowing the wheel until both sides balance.'),
              {
                svg: figC1,
                alt: q('Bên trái là cọn nước lúc mới thả có mũi tên quay nhanh, ghi ống rỗng: nhanh. Bên phải là cùng chiếc cọn sau một vòng kèm dấu hỏi, ghi sau một vòng: ?.',
                  'On the left, the water wheel at launch with a fast-spin arrow, labelled empty: fast. On the right, the same wheel after one turn with a question mark, labelled after one turn: ?.')
              })
          },
          {
            type: 'chain',
            title: q('Nâng nước lên máng và chọn cỡ bánh', 'Lifting water to the trough and choosing wheel size'),
            items: [
              {
                svg: figHeight,
                alt: altHeight,
                text: q('Ống tre đi gần tới đỉnh mới nghiêng miệng đổ nước vào máng, nên máng luôn thấp hơn đỉnh bánh.',
                  'Each tube tips into the trough near the top, so the trough must sit below the wheel top.')
              },
              {
                svg: figDiameter,
                alt: q('Bên trái là bánh cọn nhỏ đặt máng thấp. Bên phải là bánh cọn to hơn đưa nước lên máng cao hơn.',
                  'On the left, a small wheel feeds a low trough. On the right, a bigger wheel feeds a higher trough.'),
                text: q('Muốn đưa nước lên ruộng cao thì bánh phải có đường kính lớn hơn chiều cao cần nâng.',
                  'To reach a higher field, the wheel diameter must be larger than the lift height.')
              },
              {
                svg: figWeight,
                alt: q('Bên trái là bánh cỡ vừa và nhẹ. Bên phải là bánh quá to và nặng với mũi tên đỏ kéo xuống.',
                  'On the left, a medium light wheel. On the right, an oversized heavy wheel with a downward red weight arrow.'),
                text: q('Bánh càng to thì đưa nước càng cao, nhưng khung và phên cũng nặng hơn, cần dòng suối khoẻ hơn.',
                  'A bigger wheel lifts water higher, yet its frame and paddles are heavier and need stronger flow.')
              }
            ]
          },
          {
            type: 'callout', kind: 'myth',
            text: q('Buộc thêm thật nhiều ống tre sẽ luôn lấy được nhiều nước hơn? Không. Quá tải làm moment cản vượt sức đẩy, bánh chậm lại rồi đứng yên.',
              'Does tying on more tubes always bring more water? No. Too much load makes opposing moment beat the push, slowing or stopping the wheel.')
          },
          {
            type: 'check',
            question: mc('p8ww-c2', 'real-world',
              q('Bản đồ vẽ bốn vị trí trên một con suối gần ruộng bậc thang. Con chọn đặt chiếc cọn tre ở vị trí nào là hợp lí nhất?',
                'The map shows four spots along a stream beside terraced fields. Which spot is best for placing a bamboo water wheel?'),
              [
                [q('Vị trí A: khúc suối sâu nhưng nước chảy rất lặng', 'Spot A: deep stream pool where water barely moves'),
                  q('Nước gần như đứng yên có đẩy vào phên để tạo moment làm quay bánh xe được không?', 'Can nearly still water push on the paddles to create a turning moment?')],
                [q('Vị trí B: giữa dòng suối rộng nơi hay có lũ lớn', 'Spot B: middle of the stream where big floods hit'),
                  q('Đặt giữa dòng vừa khó dẫn máng vào ruộng, lại dễ gặp chuyện gì khi lũ lớn đổ về?', 'Mid-stream makes piping to the field hard, and what happens there when a big flood hits?')],
                [q('Vị trí C: sát bờ chắc gần ruộng, nước chảy mạnh', 'Spot C: firm bank near the field with strong flow'),
                  q('Dòng chảy mạnh làm bánh quay tốt, bờ chắc giữ cột đỡ và máng dẫn vào ruộng ngắn.', 'Strong flow turns the wheel well, firm ground holds the posts, and the trough stays short.'), true],
                [q('Vị trí D: bãi đá cạn, nước chỉ chảy lướt rất nông', 'Spot D: shallow rocky bed with very thin water'),
                  q('Nước quá nông thì phên đẩy và ống tre có nhúng ngập để múc đầy nước được không?', 'In very shallow water, can paddles and bamboo tubes dip deep enough to scoop full?')]
              ],
              q('Cọn nước cần dòng chảy mạnh đủ sâu để đẩy phên và múc đầy ống. Bà con vùng cao đặt cọn sát bờ đất chắc giáp ruộng để cột đỡ vững khi có lũ và máng dẫn nước ngắn gọn.',
                'A water wheel needs strong, deep-enough flow to push paddles and fill tubes. Highland builders site wheels on firm banks beside fields so posts survive floods and troughs stay short.'),
              {
                svg: figC2,
                alt: q('Bản đồ nhìn từ trên xuống gồm ruộng bậc thang phía trên, dòng suối ở giữa và bốn vị trí A, B, C, D đánh dấu khác nhau.',
                  'Top-down map showing terraced fields at the top, a stream across the middle and four marked spots A, B, C and D.')
              })
          },
          {
            type: 'chain',
            title: q('Năng lượng từ dòng chảy và an toàn bên suối', 'Energy from the stream and safety by water'),
            items: [
              {
                svg: figEnergy,
                alt: q('Dòng nước chảy tới cọn có mũi tên xanh dài, sau khi đẩy qua bánh thì mũi tên phía sau ngắn hơn.',
                  'Stream water approaching the wheel has long blue arrows; behind the wheel the arrows are shorter.'),
                text: q('Nước chảy đẩy bánh quay và nâng nước lên cao, còn dòng nước phía sau bánh chảy chậm đi.',
                  'Flowing water turns the wheel and lifts water up, while the stream behind the wheel slows slightly.')
              },
              {
                svg: figFlood,
                alt: q('Dòng lũ dâng cao với các mũi tên đỏ xanh mạnh làm nghiêng cả chiếc cọn tre.',
                  'High rushing floodwater with thick arrows tilting a bamboo water wheel.'),
                text: q('Cọn làm bằng tre nứa nên nhẹ mà chắc, nhưng lũ lớn vẫn có thể cuốn trôi cả giàn cọn.',
                  'Bamboo wheels are light yet sturdy, though a heavy flood can still sweep the whole wheel away.')
              },
              {
                svg: figSafe,
                alt: altSafe,
                text: q('Cọn đang quay có lực rất mạnh, còn bờ suối dễ trơn trượt. Con luôn đứng quan sát từ xa.',
                  'A turning wheel carries strong force and stream banks are slippery. Always stand back to watch.')
              }
            ]
          },
          {
            type: 'callout', kind: 'warning',
            text: q('Không lại gần, không bám hay thò tay vào cọn đang quay vì nan tre và phên có thể kẹp hoặc đập rất mạnh.',
              'Never go close to, hang on or put hands into a spinning wheel; bamboo spokes and paddles can strike or pinch hard.')
          },
          {
            type: 'callout', kind: 'warning',
            text: q('Không lội suối một mình, nhất là sau mưa hay mùa lũ khi nước dâng nhanh, chảy xiết và đá bờ trơn trượt.',
              'Never wade into a stream alone, especially after rain or in flood season when water rises fast and rocks are slick.')
          }
        ]
      },
      summary: {
        figure: {
          svg: figSummary,
          alt: q('Bên trái là cọn nước nhấn mạnh đẩy xa trục và cân hai bên moment. Bên phải là nhắc năng lượng từ nước chảy và đứng xa xem.',
            'On the left, a water wheel showing rim push and two balanced moments. On the right, flowing-water energy and watching from afar.')
        },
        keyPoints: [
          { svg: figMoment, alt: altMoment, text: q('Đẩy phên xa trục tạo moment quay lớn M = F · d.', 'Pushing rim paddles gives a large moment M = F · d.') },
          { svg: figOpposing, alt: altOpposing, text: q('Ống nước đi lên tạo moment cản, cân hai bên thì quay đều.', 'Rising water creates opposing moment; balance keeps spin steady.') },
          { svg: figHeight, alt: altHeight, text: q('Nước lên thấp hơn đỉnh bánh, ruộng cao cần bánh to hơn.', 'Water stops below wheel top; higher fields need bigger wheels.') },
          { svg: figSafe, alt: altSafe, text: q('Cọn lấy năng lượng dòng chảy; đứng xa, không lội suối một mình.', 'Flow powers the wheel; stand back, never wade alone.') }
        ],
        links: [
          { lesson: 'p8-lever', note: q('Bài này mở rộng bài Tác dụng làm quay của lực. Phên đặt sát vành giúp tăng cánh tay đòn d nên moment lớn hơn.', 'This extends Turning effects and levers. Rim paddles lengthen lever arm d so the moment grows.') },
          { lesson: 'p7-friction', note: q('Ma sát luôn xuất hiện ở chỗ hai bề mặt trượt lên nhau khi bánh quay, nên dòng suối phải thắng thêm lực cản này.', 'Friction appears wherever surfaces rub during rotation, so the stream must overcome this extra drag too.') },
          { lesson: 'p6-energy-forms', note: q('Dòng nước đang chảy mang động năng và truyền năng lượng làm bánh quay để đưa nước lên cao hơn.', 'Flowing water carries kinetic energy and transfers energy to spin the wheel and lift water higher.') }
        ]
      },
      practice: {
        questions: [
          mc('p8ww-p1', 'connect',
            q('Nối với bài Lực ma sát. Nước suối vẫn chảy khoẻ, số ống không đổi, nhưng trục tre khô ráp cọ mạnh vào gối gỗ khiến bánh quay chậm hẳn. Vì sao trục cọ xát mạnh làm bánh chậm lại?',
              'Link to the Friction lesson. Stream flow and tube count stay unchanged, yet a dry bamboo axle rubs hard on its wooden mounts and slows the wheel. Why does strong axle friction slow it down?'),
            [
              [q('Ma sát ở trục tạo moment cản ngược chiều quay bánh', 'Axle friction creates an opposing turning moment'),
                q('Ma sát ở trục cản chiều quay, làm giảm tác dụng làm quay của dòng nước.', 'Axle friction resists rotation and lowers the net turning effect.'), true],
              [q('Ma sát làm dòng nước suối dưới đáy chảy yếu hẳn đi', 'Friction makes the stream below flow much slower'),
                q('Trục quay nằm tít trên cao khỏi mặt suối. Nó có chặn được dòng chảy dưới đáy không?', 'The axle sits high above the water. Can it block the stream flowing down below?')],
              [q('Ma sát hút thêm nước vào đầy gấp đôi trong các ống', 'Friction draws twice as much water into each tube'),
                q('Mỗi ống tre có sức chứa cố định. Trục khô ráp có làm ống chứa được thêm nước không?', 'Each bamboo tube holds a fixed volume. Can a dry axle pack extra water inside it?')],
              [q('Ma sát làm các phên đẩy dịch lại gần trục quay hơn', 'Friction shifts the bottom paddles nearer the axle'),
                q('Các phên buộc cố định trên vành bánh. Chỗ cọ xát ở trục có dời được phên không?', 'Paddles are tied firmly to the rim. Can rubbing at the axle move the paddles?')]
            ],
            q('Dòng nước suối vừa phải đủ sức nâng nước trong các ống, vừa phải thắng ma sát trượt ở gối đỡ. Khi trục khô ráp, phần năng lượng mất cho ma sát tăng lên nên bánh chậm hẳn.',
              'The stream must lift water in the tubes while also overcoming sliding friction at the mounts. A dry, rough axle wastes more energy to friction, slowing the wheel down.'),
            {
              svg: figP1,
              alt: q('Cọn nước đặt trong dòng chảy với vòng tròn phóng to ở bên phải cho thấy trục tre cọ sát mạnh vào gối gỗ.',
                'A water wheel in a stream with a zoomed circle on the right showing a dry bamboo axle rubbing hard on its wooden mount.')
            }),
          mc('p8ww-p2', 'find-error',
            q('Minh thấy bánh cọn quay tròn liên tục nên nói: “Nhờ cánh tay đòn dài, mép vành cọn sẽ quay nhanh hơn cả tốc độ dòng nước suối đẩy nó.” Minh nhầm ở đâu?',
              'Minh watches a water wheel turn steadily and says: “Thanks to the long lever arm, the wheel rim spins faster than the stream pushing it.” Where is Minh wrong?'),
            [
              [q('Mép vành luôn đứng yên, chỉ có trục giữa quay tròn', 'The rim stays still while only the axle spins round'),
                q('Vành và trục gắn cứng vào nhau qua các nan tre. Một cái quay thì cái kia có đứng yên được không?', 'The rim and axle are joined by spokes. If one spins, can the other stay still?')],
              [q('Cánh tay đòn dài chỉ giúp bánh quay ngược chiều nước', 'A long lever arm only turns the wheel against flow'),
                q('Nước đẩy vào phên đáy theo chiều chảy thì nửa dưới của bánh chạy xuôi hay ngược chiều nước?', 'When the stream pushes bottom paddles forward, does the bottom move with or against the flow?')],
              [q('Nước phải đẩy sát trục mới làm vành chạy nhanh hơn suối', 'Water must push near the axle so the rim beats the flow'),
                q('Con thử nghĩ, dù đẩy ở đâu, dòng nước có đẩy được một tấm phên đang chạy nhanh hơn chính nó không?', 'Think: wherever it pushes, can moving water push forward on a paddle moving faster than itself?')],
              [q('Vành chạy nhanh hơn nước thì nước không đẩy phên nữa', 'If the rim outran the stream, water could not push it'),
                q('Phên chỉ nhận lực đẩy khi chạy chậm hơn dòng nước.', 'Paddles only get pushed while moving slower than the stream.'), true]
            ],
            q('Nếu mép vành chạy bằng hoặc nhanh hơn dòng chảy, nước không đẩy tới nữa mà lại cản phên. Nghiên cứu cho thấy vành cọn thường quay khoảng một nửa tốc độ dòng nước.',
              'If the rim matched or beat the flow, water would hold the paddles back instead of pushing them. Studies show the rim turns at about half the stream speed.'),
            {
              svg: figP2,
              alt: q('Cọn nước có mũi tên xanh chỉ dòng suối dưới đáy và mũi tên cam chỉ chiều chuyển động của mép vành ở trên, kèm dấu hỏi.',
                'A water wheel with a blue bottom stream arrow and an orange top rim arrow, plus a question mark.')
            }),
          mc('p8ww-p3', 'what-if',
            q('Chiếc cọn đang quay đều. Vào mùa khô, nước suối chảy yếu làm lực đẩy vào phên giảm đi một nửa, còn số ống tre trên vành giữ nguyên. Điều gì dễ xảy ra?',
              'A water wheel turns steadily. In the dry season, weaker flow cuts the force on the bottom paddles in half while the tubes stay the same. What is likely to happen?'),
            [
              [q('Bánh quay đều y như cũ vì số ống nước không hề tăng', 'It keeps turning evenly as no extra tubes were added'),
                q('Số ống giữ nguyên nên moment cản giữ nguyên, nhưng moment đẩy của dòng nước lúc này thế nào?', 'The tube count and opposing moment stayed the same, yet what happened to the driving moment?')],
              [q('Bánh quay nhanh hơn để múc đủ nước lên ruộng cao', 'It spins faster to keep scooping enough water up'),
                q('Bánh tre có tự biết ruộng thiếu nước để tự tăng tốc khi lực đẩy yếu đi một nửa không?', 'Can a bamboo wheel speed itself up when the pushing force is cut in half?')],
              [q('Bánh chậm lại, có thể đứng hẳn vì sức cản lớn hơn', 'It slows down and may stop as drag beats the push'),
                q('Moment đẩy giảm một nửa nên bánh chậm lại, có khi đứng hẳn.', 'With half the driving moment, the wheel slows down and may stop.'), true]
            ],
            q('Khi tải ống giữ nguyên mà lực đẩy còn nửa, bánh chậm lại và có khi đứng hẳn nếu moment cản thắng thế. Muốn cọn chạy tiếp, có thể tháo bớt ống hoặc đắp đập thấp.',
              'With half the push and the same tube load, the wheel slows down and may stop if opposing moment wins. To keep it turning, one could remove some tubes or add a low weir.'),
            {
              svg: figP3,
              alt: q('Bên trái là cọn nước trong dòng chảy khoẻ. Bên phải là cùng chiếc cọn nhưng mũi tên dòng chảy ngắn đi một nửa, kèm dấu hỏi.',
                'On the left, a water wheel in strong flow. On the right, the same wheel with the flow arrow cut in half, and a question mark.')
            }),
          {
            id: 'p8ww-p4', type: 'numeric', kind: 'compute',
            prompt: q('Giả sử nước đẩy phên 180 N, cách trục 3 m. Mỗi ống đầy nặng 15 N nước, coi như cách trục 2 m, bỏ qua ma sát. Nửa đi lên có nhiều nhất mấy ống đầy để bánh không quay ngược?',
              'Suppose the stream pushes paddles with 180 N at 3 m from the axle. Each full tube carries 15 N of water at 2 m from the axle, ignoring friction. At most how many full rising tubes keep it from reversing?'),
            figure: {
              svg: figP4,
              alt: q('Cọn nước ghi lực đẩy 180 N cách trục 3 m ở đáy và sức nặng mỗi ống 15 N cách trục 2 m ở nửa đi lên, kèm câu hỏi nhiều nhất mấy ống.',
                'A water wheel showing 180 N push at 3 m at the bottom and 15 N per tube at 2 m on the rising side, asking at most how many tubes.')
            },
            answer: 18, tolerance: 0, unit: q('ống', 'tubes'),
            commonErrors: [
              { value: 12, feedback: q('Con mới lấy 180 chia 15 thôi. Lực nước đẩy và sức nặng ống nước có cách trục như nhau không?', 'You only divided 180 by 15. Are the stream push and tube load at the same distance from the axle?') },
              { value: 8, feedback: q('Con lấy nhầm khoảng cách 2 m với 3 m cho hai bên rồi. Lực nào ở sát vành cách trục 3 m?', 'You swapped the 2 m and 3 m distances between sides. Which force acts 3 m from the axle?') },
              { value: 540, feedback: q('540 N·m là moment đẩy của dòng nước. Đề hỏi nhiều nhất bao nhiêu ống đầy.', '540 N·m is the stream’s driving moment. The question asks how many full tubes.') },
              { value: 30, feedback: q('30 N·m là moment cản của riêng một ống đầy. Con cần so với moment đẩy của dòng nước.', '30 N·m is the opposing moment of one full tube. Compare it with the stream’s driving moment.') }
            ],
            wrongFeedback: q('Con so moment đẩy của dòng nước với moment cản của một ống nước đầy trước nhé.', 'Compare the stream’s driving moment with the opposing moment of one full tube first.'),
            hint: q('Đừng chỉ chia hai lực cho nhau. Mỗi bên đều có lực nhân khoảng cách tới trục.', 'Do not just divide the two forces. Multiply each force by its distance to the axle.'),
            explain: q('Moment đẩy của dòng nước là 180 · 3 = 540 N·m. Mỗi ống đầy tạo moment cản 15 · 2 = 30 N·m. Vậy nửa đi lên có nhiều nhất 540 : 30 = 18 ống đầy để bánh không bị kéo ngược.',
              'The driving moment is 180 · 3 = 540 N·m. Each full tube adds 15 · 2 = 30 N·m of opposing moment. So at most 540 / 30 = 18 full tubes can ride up without turning the wheel back.')
          },
          {
            id: 'p8ww-p5', type: 'order', kind: 'explain',
            prompt: q('Theo dõi một ống tre buộc trên vành cọn nước trong đúng một vòng quay, bắt đầu từ lúc ống chạm xuống dòng suối. Xếp bốn giai đoạn sau theo đúng thứ tự.',
              'Follow one bamboo tube tied to a water wheel rim through one full turn, starting as it dips into the stream. Put these four stages in the right order.'),
            figure: {
              svg: figP5,
              alt: q('Bốn ô đánh số 1, 2, 3, 4 nối với nhau bằng mũi tên theo hàng ngang.',
                'Four boxes numbered 1, 2, 3, 4 joined by arrows in a row.')
            },
            items: [
              { text: q('Ống chìm xuống đáy suối, nước tràn đầy vào lòng ống', 'The tube dips under the stream and fills with water') },
              { text: q('Bánh quay đưa ống đầy nước đi lên dọc theo nửa vành', 'The turning wheel carries the full tube up the rising side') },
              { text: q('Lên gần đỉnh bánh, miệng ống nghiêng hẳn để đổ nước vào máng', 'Near the wheel top, the tube tilts to pour water into the trough') },
              { text: q('Ống đã cạn nước, chúc miệng đi xuống theo nửa vành kia về lại suối', 'Now empty, the tube rides down the far side back toward the stream') }
            ],
            wrongFeedback: q('Con theo chân một ống từ lúc chìm dưới đáy, đi lên cao rồi đổ nước và quay trở xuống.', 'Trace one tube from dipping at the bottom, climbing high, pouring out and riding back down.'),
            hint: q('Ống chưa lên tới gần đỉnh bánh thì đã đổ nước vào máng trên cao được chưa?', 'Before the tube climbs near the top, can it pour into the high trough yet?'),
            explain: q('Mỗi vòng quay của một ống tre gồm bốn bước nối tiếp: chìm xuống suối múc đầy, đi lên theo vành, tới gần đỉnh nghiêng miệng đổ nước vào máng, rồi rỗng nước quay xuống suối để múc tiếp.',
              'Each turn of a bamboo tube follows four steps: dipping to fill, riding up the rim, tipping near the top into the trough, then descending empty to the stream to scoop again.')
          },
          mc('p8ww-p6', 'real-world',
            q('Giả sử máng cần cao hơn mặt suối 4,5 m, đặt thấp hơn đỉnh bánh 0,5 m, còn đáy bánh nhúng sâu 0,5 m. Nhìn bảng bốn cỡ bánh, chọn chiếc nào đủ cao mà không quá nặng?',
              'Suppose a trough sits 4.5 m above the stream and 0.5 m below the wheel top, with the bottom dipped 0.5 m deep. From the table of four wheels, which is tall enough without being too heavy?'),
            [
              [q('Bánh A (4 m), nhỏ gọn nên dễ quay nhất', 'Wheel A (4 m), small and easiest to spin'),
                q('Bánh đường kính 4 m nhúng đáy 0,5 m thì đỉnh bánh mới cao hơn mặt suối mấy mét?', 'With a 4 m wheel dipped 0.5 m deep, how high above the stream does its top even reach?')],
              [q('Bánh B (6 m), đủ cao tới máng mà nhẹ hơn', 'Wheel B (6 m), tall enough yet not too heavy'),
                q('Đỉnh bánh B cao hơn suối 5,5 m nên dư chỗ cho máng 4,5 m mà không nặng như bánh D.', 'Wheel B rises 5.5 m above the stream, fitting the 4.5 m trough without wheel D’s weight.'), true],
              [q('Bánh C (5 m), vừa khít độ cao 4,5 m máng', 'Wheel C (5 m), fits the 4.5 m trough height'),
                q('Con thử trừ 0,5 m đáy nhúng nước và 0,5 m khoảng dưới đỉnh bánh xem máng đặt được cao mấy mét.', 'Subtract the 0.5 m dipped bottom and 0.5 m top clearance: how high can its trough sit?')],
              [q('Bánh D (10 m), càng to càng tốt cho ruộng', 'Wheel D (10 m), bigger is always better for fields'),
                q('Bánh 10 m cao gần gấp đôi mức cần dùng, rất nặng và tốn nhiều tre công hơn mức cần thiết.', 'A 10 m wheel is nearly twice as tall as needed, making it far heavier and harder to build.')]
            ],
            q('Đỉnh bánh cần cao hơn mặt suối ít nhất 4,5 + 0,5 = 5 m, cộng thêm 0,5 m nhúng dưới nước nên đường kính tối thiểu là 5,5 m. Bánh A và C đều quá thấp, bánh D 10 m quá nặng, nên bánh B 6 m hợp nhất.',
              'The wheel top needs at least 4.5 + 0.5 = 5 m above water plus 0.5 m dipped below, giving a 5.5 m minimum diameter. Wheels A and C are too low and 10 m wheel D is far too heavy, so 6 m wheel B fits best.'),
            {
              svg: figP6,
              alt: q('Bảng bốn cỡ bánh A đường kính 4 m, B đường kính 6 m, C đường kính 5 m và D đường kính 10 m kèm thanh tỉ lệ độ lớn cho máng cao 4,5 m.',
                'Table of four wheel diameters: A 4 m, B 6 m, C 5 m and D 10 m with scale bars for a 4.5 m trough.')
            })
        ]
      },
      apply: {
        intro: q('Ba tình huống ngoài thực tế với cọn nước vùng cao. Các tình huống và tên người đều là giả sử.',
          'Three real-world situations with highland water wheels. The scenarios and names are made up.'),
        questions: [
          mc('p8ww-a1', 'real-world',
            q('Sau trận mưa, cành cây và rác trôi theo suối mắc vào phên đáy làm cọn quay chậm hẳn. Bà con thường làm cách nào phía trước cọn để giảm sự cố này?',
              'After rain, drifting branches and debris catch on the bottom paddles and slow the wheel down. What do builders usually add upstream to reduce this problem?'),
            [
              [q('Dựng hàng rào cọc tre chắn rác mà nước vẫn qua', 'Build a bamboo trash screen that lets water pass'),
                q('Hàng rào giữ cành rác lại phía trước trong khi dòng nước vẫn chảy qua đẩy phên.', 'The screen stops branches upstream while water still flows through to push the paddles.'), true],
              [q('Xây tường kín ngang cả lòng suối ngay trước cọn', 'Build a solid wall blocking the whole stream ahead'),
                q('Bịt kín cả lòng suối ngay trước bánh thì dòng nước có chảy vào đẩy phên được nữa không?', 'If you wall off the whole stream right ahead, can water still flow into the paddles?')],
              [q('Tháo bỏ toàn bộ các phên đẩy dưới đáy bánh xe', 'Take off all the bottom paddles from the wheel'),
                q('Không còn phên đón dòng nước thì cành cây hết mắc thật, nhưng còn gì đẩy bánh quay?', 'With no paddles, debris will not snag, yet what is left to catch the stream and spin it?')],
              [q('Buộc thêm thật nhiều ống tre để kéo rác trôi đi', 'Tie on many extra tubes to pull the debris past'),
                q('Buộc thêm ống làm tăng moment cản của bánh. Cách đó giúp bánh quay khoẻ hơn hay chậm hơn?', 'Adding tubes raises the opposing moment. Does that make the wheel turn stronger or slower?')]
            ],
            q('Rác và cành cây mắc vào phên cản dòng chảy và tăng sức cản quay bánh. Người dân dựng hàng rào cọc tre chắn rác phía trước để giữ cành rác lại mà nước vẫn chảy qua.',
              'Debris snagged on paddles blocks flow and adds drag. Builders place a bamboo trash screen upstream to hold branches back while water still flows through.'),
            {
              svg: figA1,
              alt: q('Cọn nước có cành cây và lá rác trôi theo suối mắc vào phên đáy, phía trước dòng nước có dấu hỏi.',
                'A water wheel with drifting branches and leaves caught on its bottom paddles, and a question mark upstream.')
            }),
          mc('p8ww-a2', 'real-world',
            q('Thường ống tre được buộc chếch khoảng 30 độ để múc nước và tự đổ vào máng. Nếu thợ buộc nhầm miệng ống thẳng ngang ra ngoài thay vì buộc chếch, chuyện gì dễ xảy ra?',
              'Bamboo tubes are tied at about a 30-degree slant to scoop water and pour into the trough. If a builder mistakenly ties them sticking straight out instead of slanted, what happens?'),
            [
              [q('Ống múc được gấp đôi lượng nước và đổ đầy máng', 'Tubes scoop twice as much water into the trough'),
                q('Thể tích lòng ống tre giữ nguyên, còn khi ống ngang ở lưng chừng thì nước có ở yên trong ống không?', 'A tube’s volume stays fixed, and when it points sideways halfway up, can water stay inside?')],
              [q('Nước bị giữ chặt trong lòng ống suốt cả một vòng', 'Water stays trapped inside for the entire turn'),
                q('Khi bánh quay tới chỗ miệng ống chúi xuống, trọng lực kéo nước trong ống hở miệng đi đâu?', 'Once the turn aims the open mouth downward, where does gravity pull the water?')],
              [q('Bánh lập tức quay ngược chiều dòng chảy con suối', 'The wheel turns backwards against the stream flow'),
                q('Chiều quay của bánh do dòng nước đẩy phên ở đáy quyết định hay do góc buộc ống tre?', 'Is the spin direction set by the stream pushing bottom paddles or by the tube angle?')],
              [q('Nước đổ ra sai chỗ, tràn xuống suối trượt máng', 'Water pours out too early and misses the trough'),
                q('Buộc sai góc làm nước đổ sớm xuống suối hoặc văng trượt khỏi máng.', 'The wrong angle spills water early or misses the trough.'), true]
            ],
            q('Ống buộc chếch khoảng 30 độ giữ miệng hơi ngửa suốt nửa đi lên nên nước không tràn ra. Tới gần đỉnh bánh, góc nghiêng ấy mới vừa đúng hướng để nước đổ gọn vào máng.',
              'A 30-degree slant keeps the mouth tilted up while rising so water stays inside. Near the top of the wheel, that same slant aims the water neatly into the trough.'),
            {
              svg: figA2,
              alt: q('Bên trái là ống tre buộc chếch 30 độ trên vành có dấu tích xanh. Bên phải là ống tre buộc thẳng ngang ra ngoài kèm dấu hỏi.',
                'On the left, a bamboo tube tied at a 30-degree slant with a green check. On the right, a tube tied sticking straight out with a question mark.')
            }),
          {
            id: 'p8ww-a3', type: 'open', kind: 'explain',
            prompt: q('Đọc một bài viết trên mạng, em con reo lên: “Cọn nước là động cơ vĩnh cửu, tự sinh ra năng lượng đưa nước lên ruộng! Ra sát bánh cọn xem đi!” Con giải thích cho em và dặn an toàn thế nào?',
              'After reading an online post, your sibling says: “A water wheel is a perpetual-motion machine that makes its own energy! Let’s stand right next to it!” What do you explain and warn about?'),
            figure: {
              svg: figA3,
              alt: q('Cọn nước đang quay bên trái, biển cảnh báo tam giác vàng, dấu tích xanh và mũi tên xanh chỉ đứng xa bờ suối.',
                'A turning water wheel on the left, a yellow warning sign, a green check mark and a green arrow stepping back from the stream.')
            },
            points: [
              q('Cọn nước không tự sinh năng lượng mà lấy năng lượng từ dòng nước suối chảy.', 'A water wheel makes no energy of its own; it takes energy from flowing stream water.'),
              q('Nếu suối cạn hoặc dòng chảy quá yếu thì bánh sẽ chậm lại rồi đứng yên.', 'If the stream dries up or slows too much, the wheel slows down and stops.'),
              q('Đứng xem từ xa, không bám hay thò tay vào cọn quay và không tự lội suối.', 'Watch from a safe distance; never touch a spinning wheel or wade into the stream alone.')
            ],
            model: q('Em ơi, cọn nước không phải động cơ vĩnh cửu đâu. Nó không tự sinh năng lượng mà lấy sức đẩy từ dòng nước suối đang chảy. Suối cạn hay chảy yếu là cọn đứng ngay. Mình chỉ đứng xa nhìn thôi, đừng lại gần, đừng thò tay vào cọn đang quay hay lội xuống suối nhé.',
              'Hey, a water wheel is not a perpetual-motion machine. It makes no energy of its own—it takes energy from the flowing stream. If the stream dries up or slows down, it stops. Let’s watch from afar and never reach into the spinning wheel or wade into the stream.'),
            explain: q('Cọn nước lấy năng lượng từ dòng suối đang chảy để quay bánh và nâng nước, làm nước phía sau chậm đi một chút. Nó không tự sinh năng lượng nên không phải động cơ vĩnh cửu. Khi xem cọn, luôn đứng xa và không lội suối một mình.',
              'A water wheel takes energy from the flowing stream to spin and lift water, slowing the water behind it slightly. It makes no energy of its own, so it is not perpetual motion. Always watch from afar and never wade alone.')
          }
        ],
        mission: q('Cùng người lớn gắn vài chiếc thìa sữa chua quanh mép một nắp nhựa hoặc đĩa giấy, xiên que làm trục quay. Đặt bánh dưới vòi nước chảy nhẹ, thử cho tia nước đập gần trục rồi xa trục xem lúc nào bánh quay khoẻ hơn. Đặt chậu hứng nước bên dưới để tưới cây, không ra suối thử một mình.',
          'With an adult, tape several yogurt spoons around a plastic lid or paper plate and add a skewer axle. Hold it under a gentle tap, letting water hit near the axle then near the rim to see when it spins faster. Catch the water in a basin for plants, and never test alone at a stream.')
      },
      review: {
        cards: [
          {
            id: 'p8ww-r1',
            front: q('Vì sao phên đẩy của cọn nước luôn đặt sát mép vành ngoài thay vì gần trục?', 'Why are a water wheel’s paddles placed on the outer rim instead of near the axle?'),
            back: q('Đặt xa trục giúp tăng khoảng cách d, nên cùng lực nước đẩy sẽ tạo moment làm quay lớn hơn (M = F · d khi lực vuông góc).', 'Placing them far from the axle increases distance d, so the same stream push creates a larger turning moment (M = F · d when perpendicular).')
          },
          {
            id: 'p8ww-r2',
            front: q('Vì sao buộc thêm quá nhiều ống tre quanh vành lại làm cọn quay chậm hoặc đứng lại?', 'Why does tying too many bamboo tubes around the rim slow or stop the wheel?'),
            back: q('Nước nặng trong các ống ở nửa đi lên kéo bánh quay ngược chiều. Quá nhiều ống làm moment cản lớn hơn moment đẩy của suối.', 'Heavy water in tubes on the rising half pulls the wheel backwards. Too many tubes make the opposing moment exceed the stream’s push.')
          },
          {
            id: 'p8ww-r3',
            front: q('Vì sao cọn nước không phải là “động cơ vĩnh cửu”?', 'Why is a water wheel not a perpetual-motion machine?'),
            back: q('Cọn không tự sinh năng lượng mà lấy năng lượng từ dòng nước suối đang chảy. Suối cạn hoặc chảy quá yếu thì bánh đứng yên.', 'It creates no energy of its own; it takes energy from flowing stream water. If the stream dries up or slows too much, the wheel stops.')
          },
          {
            id: 'p8ww-r4',
            front: q('Cọn nước đưa nước lên cao tối đa tới đâu, và nên đặt cọn ở chỗ nào trên suối?', 'How high can a water wheel lift water, and where on a stream should it be placed?'),
            back: q('Nước chỉ lên thấp hơn đỉnh bánh một chút, nên ruộng cao cần bánh to hơn. Đặt cọn sát bờ đất chắc gần ruộng, nơi nước chảy mạnh đều.', 'Water reaches only just below the wheel top, so higher fields need a larger wheel. Place it on a firm bank near the field with steady strong flow.')
          },
          {
            id: 'p8ww-r5',
            front: q('Cần nhớ nguyên tắc an toàn nào khi quan sát cọn nước bên suối?', 'What safety rules must you follow when watching a water wheel by a stream?'),
            back: q('Đứng xem từ xa, không bám hay thò tay vào cọn đang quay; không lội suối một mình, nhất là sau mưa hay mùa lũ.', 'Watch from a distance, never cling to or reach into a spinning wheel; never wade into a stream alone, especially after rain or in floods.')
          }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
