/* Lesson: c8-iron-pan — Chảo gang mới: sao bôi dầu rồi nung lại thành lớp đen cứng? /
 * The new iron pan: how does runny oil become a hard black skin?:
 * cảnh thật: mẹ mua cái chảo gang mới xám xịt, người bán dặn phải "tôi dầu" trước khi xài;
 * mẹ lau một lớp dầu ăn lên chảo, nung nóng một hồi, để nguội rồi làm lại mấy lần; xong, mặt
 * chảo đen bóng, lấy khăn giấy chùi thử không thấy dính dầu; dầu ăn lỏng vì các hạt dầu (phân tử)
 * trượt qua nhau được; khi nung nóng trong không khí, dầu phản ứng với oxygen, các hạt dầu nối
 * lại thành một tấm lưới rắn; tấm lưới là chất mới không còn là dầu nên đun nóng lại cũng không
 * chảy ra; nhiệt làm phản ứng chạy nhanh hơn nhiều; màng rắn bám vào mặt gang gồ ghề che gang
 * khỏi nước và không khí; nhiều người thấy đỡ dính nhưng các nhà khoa học còn đang bàn, chưa chắc;
 * số thật: thí nghiệm đại học Mỹ nung ở khoảng 260 °C; hướng dẫn hoá học nhà bếp làm ít nhất
 * 6 lớp, mỗi lớp nung 1 giờ rồi để nguội.
 * Mở rộng phần Phản ứng hoá học và Định luật bảo toàn khối lượng (KHTN 8).
 *
 * Kĩ năng đo:
 * - c8-cg-why: c8cg-c1 c8cg-p1 c8cg-p2 c8cg-p3 c8cg-a1
 * - c8-cg-act: c8cg-c2 c8cg-p4 c8cg-p5 c8cg-p6 c8cg-a2 c8cg-a3
 *
 * Nguồn tham khảo (đọc ngày 2026-12-31; các mục ghi [trích] chỉ đọc đoạn trích đã kiểm chứng):
 * - Andy Brunning, C&EN, 2024 (đính chính 24/9/2024),
 *   https://cen.acs.org/food/food-science/Periodic-Graphics-chemistry-cast-iron/102/i9 [trích]:
 *   gang gồm sắt, carbon và silicon; lớp dầu mỏng nung nóng nhiều lần thành màng; đính chính: chưa chứng minh chắc màng này là lí do chảo đỡ dính.
 * - Báo cáo sinh viên Đại học California, Merced,
 *   https://escholarship.org/content/qt5cb343q4/qt5cb343q4.pdf [trích]:
 *   nung chảo có lớp dầu ở 500 °F, tức khoảng 260 °C.
 * - Sheryl Canter, 2010,
 *   https://sherylcanter.com/wordpress/2010/01/a-science-based-technique-for-seasoning-cast-iron/ [trích]:
 *   lau lớp dầu thật mỏng, nung 1 giờ, để nguội 2 giờ, ít nhất 6 lớp; bôi dày thì mặt lồi lõm, dính.
 * - Juita và cộng sự, Fire Science Reviews, 2012,
 *   https://link.springer.com/article/10.1186/2193-0414-1-3 [trích]:
 *   dầu khô nhờ phản ứng với oxygen và nối thành lưới; có thể nặng thêm tới 40% trong lúc khô (bài không bảo con dùng dầu lanh).
 * - Điều ngẫu nhiên mà bạn có thể không biết, https://www.youtube.com/watch?v=1QAjLeKDEXo [đọc trọn lời thoại, VI, xác minh 2027-01-01]:
 *   dầu nung thành lớp cứng, đồ chua làm hỏng lớp này, chảo gỉ cạo ra làm lại được; phần đỡ dính còn đang bàn.
 * - Edible Science, https://www.youtube.com/watch?v=O69CWDsl9l8 [đọc gần trọn lời thoại, EN, xác minh 2027-01-01]:
 *   dầu không ngấm mà thành chất rắn, lớp dày bị dẻo dính, màng che nước và oxygen.
 *
 * Quy ước số liệu: chảo mẫu 60 phút và 6 ca trò 1, lớp dầu dày ở c8cg-c1, 5 miếng có màng vs
 * 5 miếng trần ở c8cg-c2, chảo mỡ đông vs chảo tôi dầu ở c8cg-p1, canh me chua ở c8cg-p3,
 * 400 mg dầu → 460 mg màng + 30 mg khói ở c8cg-p4, bảng 4 loại dầu A–D ở c8cg-p6,
 * hai chảo trái/phải ở c8cg-a1 và 3 miếng kính mỗi loại ở c8cg-a2 đều là giả sử (ghi rõ trên màn hình). */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card, D = KL.widgets['c8-iron-pan/lab'].model.draw;
  var path = D.path, rect = D.rect, dot = D.dot, poly = D.poly,
    panSlice = D.panSlice, oilFilm = D.oilFilm, skinFilm = D.skinFilm,
    oxyPair = D.oxyPair, heatWaves = D.heatWaves, waterDrop = D.waterDrop, rustSpot = D.rustSpot;

  var INK = '#0f172a', BORDER = '#64748b', BG = '#f8fafc', LINE = '#334155',
    PAN = '#475569', PAN_D = '#334155', OIL = '#fde047', OIL_S = '#ca8a04',
    SKIN = '#292524', OXY = '#dc2626', HEAT = '#ea580c', RUST = '#c2410c',
    WATER = '#2563eb', RED = '#dc2626', GREEN = '#15803d', BLUE = '#1d4ed8', AMBER = '#d97706';

  function nbVi(s) {
    return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')
      .replace(/(\d) (mg|°C|%|phút|giờ|ngày|tuần|tháng|lớp|miếng|giọt|chảo|câu|lần)(?![a-zà-ỹ])/g, '$1\u00a0$2');
  }
  function nbEn(s) {
    return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')
      .replace(/(\d) (mg|°C|%|min|h|days?|weeks?|months?|layers?|pieces?|drops?|pans?|cases?|times?)(?![a-z])/g, '$1\u00a0$2');
  }
  function q(vi, en) { return { vi: nbVi(vi), en: nbEn(en) }; }
  function lab(x, y, vi, en, fill, anchor) {
    return S.t(x, y, nbVi(vi), nbEn(en), { size: 22, weight: 700, fill: fill || INK, anchor: anchor });
  }
  function same(x, y, s, fill, size) {
    var v = nbVi(s);
    return S.t(x, y, v, v, { size: size || 22, weight: 800, fill: fill || INK });
  }
  function go(x1, y1, x2, y2, c, w) { return S.arrow(x1, y1, x2, y2, c || BORDER, w || 4); }

  /* ---------- hook figure: yellow runny oil + heat -> dark black skin + ? ---------- */
  var figHook = card(
    rect(16, 20, 178, 146, BG, BORDER, 1.8, 10) +
    panSlice(32, 92, 146, 26) + oilFilm(32, 82, 146, 10) +
    heatWaves(48, 126, 4) +
    go(198, 94, 224, 94, BORDER, 4) +
    rect(232, 28, 152, 130, BG, BORDER, 2, 12, ' stroke-dasharray="6 4"') +
    panSlice(248, 102, 120, 22) + skinFilm(248, 94, 120, 8) +
    same(308, 72, '?', RED, 36) +
    lab(105, 202, 'dầu + nhiệt', 'oil + heat', AMBER) +
    lab(304, 202, 'hoá cứng?', 'why hard?', RED),
    242
  );

  /* ---------- learning part 1: runny oil, oxygen + web, solid new substance, shield ---------- */
  var figLiquid = card(
    rect(16, 22, 368, 146, BG, BORDER, 1.8, 10) +
    rect(34, 48, 332, 96, '#fef9c3', OIL_S, 1.6, 10) +
    dot(88, 82, 10, OIL, OIL_S, 1.8) + dot(148, 106, 10, OIL, OIL_S, 1.8) +
    dot(212, 78, 10, OIL, OIL_S, 1.8) + dot(276, 110, 10, OIL, OIL_S, 1.8) +
    dot(328, 82, 10, OIL, OIL_S, 1.8) +
    go(104, 82, 130, 82, OIL_S, 2.5) + go(228, 78, 254, 78, OIL_S, 2.5) +
    lab(200, 212, 'hạt dầu trượt qua nhau', 'oil particles slide past', AMBER),
    252
  );

  var figWeb = card(
    rect(16, 22, 368, 146, BG, BORDER, 1.8, 10) +
    panSlice(46, 114, 308, 26) + skinFilm(46, 104, 308, 10) +
    oxyPair(114, 52) + oxyPair(200, 46) + oxyPair(286, 52) +
    path('M96,86 L146,74 L196,86 L246,74 L296,86', SKIN, 3) +
    dot(96, 86, 6, SKIN) + dot(146, 74, 6, SKIN) + dot(196, 86, 6, SKIN) + dot(246, 74, 6, SKIN) + dot(296, 86, 6, SKIN) +
    heatWaves(112, 146, 6) +
    lab(200, 212, 'gặp oxygen, nối thành lưới', 'with oxygen, forms a web', OXY),
    252
  );

  var figHeat = card(
    rect(16, 22, 168, 146, BG, BORDER, 1.8, 10) +
    panSlice(34, 96, 132, 24) + oilFilm(34, 86, 132, 10) +
    path('M200,18 V172', '#cbd5e1', 2) +
    rect(216, 22, 168, 146, BG, BORDER, 1.8, 10) +
    panSlice(234, 82, 132, 24) + skinFilm(234, 74, 132, 8) +
    heatWaves(248, 116, 4) +
    lab(100, 212, 'nguội: chậm', 'cool: slow', BLUE) +
    lab(300, 212, 'nóng: mau hơn', 'hot: much faster', HEAT),
    252
  );

  var figShield = card(
    rect(16, 22, 368, 146, BG, BORDER, 1.8, 10) +
    panSlice(46, 112, 308, 30) +
    skinFilm(46, 100, 308, 12) +
    waterDrop(116, 62) + oxyPair(200, 62) + waterDrop(284, 62) +
    lab(200, 212, 'màng che nước và oxygen', 'skin blocks water and air', WATER),
    252
  );

  /* ---------- learning part 2: real numbers (figRealNum) ---------- */
  /* figRealNum: box 1 y=62 h=58 text y=86; box 2 y=132 h=58 text y=154; height 208 */
  var figRealNum = card(
    lab(200, 32, 'Số đo khi tôi chảo gang', 'Real pan-seasoning numbers', BLUE) +
    rect(14, 62, 372, 58, '#ffedd5', HEAT, 2, 10) +
    lab(200, 86, 'Nung khoảng 260 °C', 'Baked near 260 °C', HEAT) +
    rect(14, 132, 372, 58, '#e0f2fe', '#0284c7', 2, 10) +
    lab(200, 154, 'Ít nhất 6 lớp, 1 giờ/lớp', 'At least 6 layers, 1 h', BLUE),
    208
  );

  /* ---------- summary map ---------- */
  var figSummary = card(
    rect(16, 18, 168, 108, BG, BORDER, 1.8, 10) +
    panSlice(32, 78, 136, 24) + skinFilm(32, 70, 136, 8) + oxyPair(100, 44) +
    rect(216, 18, 168, 108, BG, BORDER, 1.8, 10) +
    panSlice(232, 78, 136, 24) + skinFilm(232, 70, 136, 8) + waterDrop(272, 46) + oxyPair(328, 46) +
    path('M200,138 V264', '#cbd5e1', 2) +
    lab(100, 168, 'lưới chất mới', 'new solid web', SKIN) +
    lab(300, 168, 'che nước, khí', 'blocks water', WATER) +
    lab(100, 228, 'khoảng 260 °C', 'about 260 °C', HEAT) +
    lab(300, 228, '6 lớp, 1 giờ', '6 layers, 1 h', BLUE),
    274
  );

  /* ---------- question figures (NEUTRAL, ONE ? at end) ---------- */
  /* figC1: thick oil layer on pan, thin dark top crust, soft yellow underneath + ? */
  var figC1 = card(
    rect(16, 22, 214, 144, BG, BORDER, 1.8, 10) +
    panSlice(30, 114, 186, 28) +
    oilFilm(30, 82, 186, 32) +
    skinFilm(30, 74, 186, 8) +
    rect(246, 36, 136, 114, BG, BORDER, 2, 12, ' stroke-dasharray="6 4"') +
    same(314, 106, '?', RED, 38) +
    lab(200, 208, 'sao lớp dày lại dẻo dính?', 'why is a thick coat sticky?', BLUE),
    248
  );

  /* figC2: 5 coated pieces vs 5 bare pieces with water drops + ? */
  var figC2 = card(
    rect(16, 22, 214, 106, BG, BORDER, 1.8, 10) +
    panSlice(28, 76, 86, 24) + skinFilm(28, 68, 86, 8) + waterDrop(70, 48) +
    panSlice(130, 76, 86, 24) + waterDrop(172, 48) +
    lab(62, 154, 'có màng', 'coated', SKIN) +
    lab(182, 154, 'gang trần', 'bare iron', PAN) +
    rect(246, 22, 136, 106, BG, BORDER, 2, 12, ' stroke-dasharray="6 4"') +
    same(314, 88, '?', RED, 38) +
    lab(200, 208, 'cách thử nào chắc nhất?', 'which test is fairest?', BLUE),
    248
  );

  /* figP1 (connect): pan 1 solid white lard vs pan 2 black baked oil skin + ? */
  var figP1 = card(
    rect(16, 22, 214, 106, BG, BORDER, 1.8, 10) +
    panSlice(28, 78, 86, 24) + rect(28, 66, 86, 12, '#f1f5f9', BORDER, 1.6, 3) +
    panSlice(130, 78, 86, 24) + skinFilm(130, 70, 86, 8) +
    lab(64, 154, 'chảo 1', 'pan 1', LINE) +
    lab(180, 154, 'chảo 2', 'pan 2', SKIN) +
    rect(246, 22, 136, 106, BG, BORDER, 2, 12, ' stroke-dasharray="6 4"') +
    same(314, 88, '?', RED, 38) +
    lab(200, 208, 'chảo nào biến đổi hoá học?', 'which is a chemical change?', BLUE),
    248
  );

  /* figP2 (find-error): cast iron pan with orange rust spots + ? */
  var figP2 = card(
    rect(16, 22, 214, 144, BG, BORDER, 1.8, 10) +
    panSlice(30, 96, 186, 30) +
    rustSpot(72, 92, 8) + rustSpot(118, 90, 9) + rustSpot(164, 92, 7) +
    rect(246, 36, 136, 114, BG, BORDER, 2, 12, ' stroke-dasharray="6 4"') +
    same(314, 106, '?', RED, 38) +
    lab(200, 208, 'chảo gỉ là hư hẳn sao?', 'is a rusty pan ruined?', RED),
    248
  );

  /* figP3 (what-if): sour tamarind soup sitting overnight in seasoned pan + ? */
  var figP3 = card(
    rect(16, 22, 214, 144, BG, BORDER, 1.8, 10) +
    panSlice(30, 106, 186, 28) + skinFilm(30, 98, 186, 8) +
    rect(34, 62, 178, 36, '#fed7aa', HEAT, 1.6, 4) +
    dot(84, 78, 4, HEAT) + dot(126, 82, 4, HEAT) + dot(166, 76, 4, HEAT) +
    rect(246, 36, 136, 114, BG, BORDER, 2, 12, ' stroke-dasharray="6 4"') +
    same(314, 106, '?', RED, 38) +
    lab(200, 208, 'để canh chua qua đêm?', 'sour soup left overnight?', RED),
    248
  );

  /* figP4 (numeric): 400 mg oil -> 460 mg skin + 30 mg smoke, ? mg O2, ZERO answers/intermediates */
  var figP4 = card(
    rect(8, 18, 120, 66, '#fef3c7', OIL_S, 2, 10) +
    lab(68, 46, 'dầu 400', 'oil 400', AMBER) +
    rect(140, 18, 120, 66, '#e2e8f0', PAN_D, 2, 10) +
    lab(200, 46, 'rắn 460', 'skin 460', SKIN) +
    rect(272, 18, 120, 66, '#e0f2fe', BLUE, 2, 10) +
    lab(332, 46, 'khói 30', 'gas 30', BLUE) +
    rect(96, 100, 208, 64, BG, BORDER, 2, 10, ' stroke-dasharray="6 4"') +
    lab(200, 128, '? mg O₂', '? mg O2', RED) +
    lab(200, 204, 'bao nhiêu mg oxygen?', 'how many mg of oxygen?', RED),
    242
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

  /* figP6 (table): 4 supposed oils A-D, ALL rows neutral white */
  var figP6 = (function () {
    var rows = [
      ['A', '68', '68,0%', '68.0%', '4', '4,0%', '4.0%'],
      ['B', '10', '10,0%', '10.0%', '0.5', '0,5%', '0.5%'],
      ['C', '60', '60,0%', '60.0%', '0.5', '0,5%', '0.5%'],
      ['D', '30', '30,0%', '30.0%', '3', '3,0%', '3.0%']
    ];
    var s = lab(52, 28, 'Dầu', 'Oil', INK) +
      lab(176, 28, 'Dễ phản ứng', 'Reactive', BLUE) +
      lab(318, 28, 'Nước lẫn', 'Water', AMBER) +
      path('M4,62 H396', BORDER, 2);
    rows.forEach(function (r, i) {
      var y0 = 66 + 64 * i;
      s += rect(4, y0, 392, 60, '#ffffff', '#94a3b8', 1.4, 6,
        ' class="oil-row" data-oil="' + r[0] + '" data-react="' + r[1] + '" data-water="' + r[4] + '"') +
        same(52, y0 + 26, r[0], INK) +
        S.t(176, y0 + 26, nbVi(r[2]), nbEn(r[3]), { size: 22, weight: 800, fill: INK }) +
        S.t(318, y0 + 26, nbVi(r[5]), nbEn(r[6]), { size: 22, weight: 800, fill: INK });
    });
    return card(s + lab(200, 350, 'chọn loại dầu nào?', 'which oil fits best?', BLUE), 390);
  })();

  /* figA1: left pan soaked in water with rust vs right pan dried + ? */
  var figA1 = card(
    rect(16, 22, 214, 106, BG, BORDER, 1.8, 10) +
    panSlice(28, 82, 84, 24) + rect(28, 56, 84, 26, '#bfdbfe', WATER, 1.4, 3) +
    rustSpot(56, 82, 5) + rustSpot(84, 82, 5) +
    panSlice(130, 82, 84, 24) + skinFilm(130, 74, 84, 8) +
    lab(64, 154, 'trái', 'left', RUST) +
    lab(180, 154, 'phải', 'right', SKIN) +
    rect(246, 22, 136, 106, BG, BORDER, 2, 12, ' stroke-dasharray="6 4"') +
    same(314, 88, '?', RED, 38) +
    lab(200, 208, 'nghi gì và kiểm sao?', 'what to suspect and test?', BLUE),
    248
  );

  /* figA2: soybean oil vs coconut oil on glass slides + ? */
  var figA2 = card(
    rect(16, 22, 214, 106, BG, BORDER, 1.8, 10) +
    rect(28, 66, 84, 28, '#e0f2fe', BORDER, 1.6, 4) + oilFilm(36, 58, 68, 8) +
    rect(130, 66, 84, 28, '#e0f2fe', BORDER, 1.6, 4) + rect(138, 58, 68, 8, '#fef9c3', OIL_S, 1.4, 3) +
    lab(62, 154, 'đậu nành', 'soy oil', AMBER) +
    lab(182, 154, 'dầu dừa', 'coconut', LINE) +
    rect(246, 22, 136, 106, BG, BORDER, 2, 12, ' stroke-dasharray="6 4"') +
    same(314, 88, '?', RED, 38) +
    lab(200, 208, 'so hai loại dầu sao đều?', 'how to compare fairly?', BLUE),
    248
  );

  /* figA3 (open): STRICTLY NEUTRAL greys + red ? only */
  var figA3 = card(
    rect(20, 28, 208, 128, '#f8fafc', '#64748b', 2, 10) +
    rect(34, 102, 180, 26, '#475569', '#334155', 1.8, 4) +
    rect(34, 94, 180, 8, '#334155', '#0f172a', 1.4, 2) +
    rect(136, 56, 54, 24, '#cbd5e1', '#475569', 1.8, 8) +
    rect(246, 36, 136, 114, '#f8fafc', '#64748b', 2, 12, ' stroke-dasharray="6 4"') +
    same(314, 106, '?', '#dc2626', 38) +
    lab(200, 194, 'con trả lời em thế nào?', 'what do you tell them?', '#0f172a'),
    234
  );

  var altLiquid = q('Năm hạt dầu màu vàng nằm rời nhau trong lớp dầu lỏng, có mũi tên chỉ chúng trượt qua nhau.',
    'Five yellow oil particles sitting loose in liquid oil with arrows showing them sliding past each other.');
  var altWeb = q('Các hạt dầu gặp cặp chấm đỏ oxygen khi có nhiệt cam bên dưới, nối thành tấm lưới nâu đen trên mặt chảo gang xám.',
    'Oil particles meeting red oxygen pairs over orange heat, linking into a dark-brown web on a grey cast-iron pan.');
  var altHeat = q('Bên trái là chảo nguội còn lớp dầu vàng; bên phải có vệt nhiệt cam bên dưới và lớp màng nâu đen đã cứng.',
    'Left: cool pan with liquid yellow oil; right: orange heat underneath with a hardened dark-brown skin.');
  var altShield = q('Lớp màng nâu đen nằm trên mặt chảo gang xám đậm, chắn các giọt nước xanh dương và cặp chấm đỏ oxygen bên trên.',
    'A dark-brown skin over grey cast iron blocking blue water drops and red oxygen pairs above.');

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
    id: 'c8-iron-pan',
    version: 1,
    minutes: 30,
    summary: q('Mở rộng Phản ứng hoá học: bôi dầu lỏng lên chảo gang rồi nung, sao lại thành lớp đen cứng?',
      'Extension of Chemical Reactions: rub runny oil on cast iron and bake—how does it turn hard and black?'),
    terms: [
      q('chất ban đầu', 'reactant'),
      q('sản phẩm', 'product'),
      q('chất mới', 'new substance'),
      q('phản ứng hoá học', 'chemical reaction'),
      q('biến đổi vật lí', 'physical change'),
      q('oxygen', 'oxygen'),
      q('khối lượng', 'mass'),
      q('tốc độ phản ứng', 'reaction rate'),
      q('acid', 'acid')
    ],
    videos: [
      { kind: 'video', lang: 'vi', source: 'Điều ngẫu nhiên mà bạn có thể không biết', verified: '2027-01-01', title: q('Lớp đen trên chảo gang từ đâu ra (phần đỡ dính còn đang bàn)', 'Where the black layer on an iron pan comes from (non-stick claim still debated)'), url: 'https://www.youtube.com/watch?v=1QAjLeKDEXo' },
      { kind: 'video', lang: 'en', source: 'Edible Science', verified: '2027-01-01', title: q('Dầu trên chảo gang hoá rắn (tiếng Anh, có chữ khó)', 'Oil on cast iron turns solid (some hard words)'), url: 'https://www.youtube.com/watch?v=O69CWDsl9l8' }
    ],
    steps: {
      hook: {
        scenario: q('Mẹ mua cái chảo gang mới, xám xịt. Người bán dặn phải "tôi dầu" trước khi xài. Mẹ lau một lớp dầu ăn lên chảo, nung nóng một hồi, để nguội rồi làm lại mấy lần. Xong, mặt chảo đen bóng, con lấy khăn giấy chùi thử mà không thấy dính dầu.',
          'Mum buys a dull grey cast-iron pan. The seller says to season it first. She rubs on cooking oil, bakes it, cools it and repeats. Now the pan shines black, and wiping with paper leaves no grease.'),
        prompt: q('Dầu lỏng đâu mất rồi, sao mặt chảo lại có cái lớp đen cứng chùi không ra dầu này?',
          'Where did the runny oil go, and how did it become a hard black layer that wipes clean?'),
        figure: { svg: figHook, alt: q('Bên trái là chảo gang xám có lớp dầu vàng đun trên nhiệt cam; mũi tên sang ô dấu hỏi có lớp màng đen.', 'Left: grey cast-iron pan with yellow oil over orange heat; arrow to a question mark box with a dark skin.') },
        options: [
          { text: q('Dầu lỏng đã ngấm sâu hết vào các lỗ li ti trong gang nên mặt chảo khô ráo', 'The liquid oil soaked deep into tiny pores in the iron, leaving the surface dry') },
          { text: q('Dầu nóng gặp oxygen đã phản ứng thành chất rắn mới bám trên mặt chảo', 'Hot oil reacted with oxygen to form a new solid layer on the pan') },
          { text: q('Dầu ăn đã bay hơi sạch vào không khí, để lại màu đen vốn có của gang nóng', 'All the cooking oil evaporated into air, leaving behind the iron’s own dark colour') }
        ],
        answer: 1,
        reveal: q('Khi nung nóng trong không khí, dầu ăn phản ứng với oxygen để các hạt dầu nối lại thành một tấm lưới rắn. Đó là chất mới, không còn là dầu lỏng nữa, nên chùi khăn giấy không dính dầu.',
          'When heated in air, cooking oil reacts with oxygen so its particles link into a solid web. It is a new substance, no longer liquid oil, so paper wipes away clean.')
      },
      explore: {
        intro: q('Chảo mẫu cứng sau 60 phút và 6 ca trò 1 đều là giả sử. Con chọn câu, đoán trước rồi mới thấy kết quả; mỗi câu chỉ tính lần đoán đầu.',
          'The 60 min model pan and all 6 cases in game 1 are supposed models. Pick a case, guess first, then see the result; only your first guess counts.'),
        widget: 'c8-iron-pan/lab',
        tasks: [
          { id: 'c8cg-t1', auto: true, text: q('Mở Màng cứng lại mau hơn hay lâu hơn? Đoán đúng ngay lần đầu ở 4 câu.', 'Open Does the skin harden faster or slower? Get 4 cases right on the first guess.') },
          { id: 'c8cg-t2', auto: true, text: q('Mở Dấu này nói gì? Đoán đúng ngay lần đầu ở 4 câu.', 'Open What does this clue tell you? Get 4 cases right on the first guess.') },
          { id: 'c8cg-t3', auto: false, text: q('Tự trả lời rồi đánh dấu: ở trò 1, đổi yếu tố nào làm màng cứng mau hơn, lâu hơn hay vẫn thế?', 'Answer for yourself, then tick: in game 1, which changes make hardening faster, slower, or unchanged?') }
        ]
      },
      why: {
        blocks: [
          {
            type: 'chain',
            title: q('Vì sao dầu lỏng bôi lên chảo rồi nung lại thành lớp đen cứng?', 'How does runny oil baked on cast iron become a hard black skin?'),
            items: [
              { svg: figLiquid, alt: altLiquid,
                text: q('Dầu ăn trong chai ở thể lỏng vì các hạt dầu (phân tử) trượt qua nhau dễ dàng.', 'Cooking oil in a bottle is liquid because its particles (molecules) slide past each other.') },
              { svg: figWeb, alt: altWeb,
                text: q('Khi nung trong không khí, dầu phản ứng với oxygen, các hạt dầu nối thành tấm lưới rắn.', 'Baked in air, oil reacts with oxygen and its particles join into a solid web.') },
              { svg: figHeat, alt: altHeat,
                text: q('Tấm lưới là chất mới nên đun lại không chảy; nhiệt làm phản ứng nhanh hơn nhiều.', 'This web is a new substance that does not melt back; heat speeds the reaction greatly.') },
              { svg: figShield, alt: altShield,
                text: q('Màng rắn bám mặt gang gồ ghề, che nước và khí; vì sao đỡ dính thì còn đang bàn.', 'The skin clings to rough iron, blocking water and air; why food sticks less is still debated.') }
            ]
          },
          { type: 'callout', kind: 'myth', text: q('Dầu ngấm vô lỗ nhỏ trong gang rồi nằm yên đó? Không: dầu đã thành chất rắn mới bám ngay trên mặt chảo.', 'Does oil soak into tiny pores and sit there? No: it turns into a new solid layer on the surface.') },
          { type: 'callout', kind: 'myth', text: q('Lớp đen là chảo dơ, phải chà cho hết? Không: đó là lớp màng rắn giúp che mặt gang.', 'Is the black layer dirt to scrub away? No: it is the protective solid skin shielding the iron.') },
          {
            type: 'check',
            question: mc('c8cg-c1', 'explain',
              q('Giả sử cô hàng xóm muốn làm một lần cho xong nên đổ lớp dầu dày cộm rồi nung; nguội lại, mặt trên khô mà ấn vô thì dẻo dính như keo. Vì sao?',
                'Suppose a neighbour pours a thick layer of oil to finish in one go and bakes it; once cool, the top is dry but pressing feels sticky like glue. Why?'),
              [
                [q('Vì lớp dầu dày cộm nặng quá nên chảo không nóng nổi, dầu còn nguyên như lúc mới đổ', 'Because such a thick layer is too heavy to heat, so the oil stays just as it was poured'),
                  q('Mặt trên đã khô cứng, vậy chảo có đủ nóng không? Lớp trên và lớp dưới chạm vô những gì khác nhau?', 'The top went hard, so was the pan hot enough? What do the top and the bottom each touch?')],
                [q('Vì chảo gang mới hút hết hơi ẩm trong bếp vào dưới lớp dầu dày khiến dầu bị loãng ra', 'Because a new iron pan pulls kitchen moisture underneath the thick oil and thins it out'),
                  q('Mặt trên đã khô cứng thì hơi ẩm còn lọt xuống được không? Con so phía trên với phía dưới lớp dầu xem?', 'If the top is dry and hard, can moisture still get through? Compare the top with the bottom of the oil?')],
                [q('Vì mặt trên cứng lại trước, che mất oxygen, nên phần dầu bên dưới chưa kịp phản ứng', 'Top hardens first, blocking oxygen from the oil below'),
                  q('Lớp mặt cứng trước đã chắn đường oxygen từ không khí, nên phần dầu dày bên dưới chỉ phản ứng dở dang và dẻo dính.', 'A hardened top crust shuts out air’s oxygen, leaving the thick oil underneath only partly reacted and sticky.'), true],
                [q('Vì dầu ăn chỉ cứng được một lớp mỏng, phần dư thì luôn dẻo dính dù nung cách nào', 'Because cooking oil can only ever harden once, and any extra always stays sticky somehow'),
                  q('Giả sử lấy phần dầu dư đó trải mỏng lên chảo khác rồi nung. Nó có cứng lại không, vì sao?', 'Suppose that extra oil were spread thinly on another pan and baked. Would it harden, and why?')]
              ],
              q('Khi đổ dầu quá dày, lớp mặt trên gặp oxygen nên cứng lại trước và che kín đường khí. Phần dầu bên dưới thiếu oxygen, chưa kịp phản ứng hết nên còn dẻo dính như keo.',
                'In a thick coat, the top meets oxygen and hardens first, sealing out air. The oil underneath lacks oxygen and reacts only partly, staying sticky like glue.'),
              { svg: figC1, alt: q('Chảo gang xám có lớp dầu vàng dày, phía trên có váng đen mỏng chắn cặp chấm đỏ oxygen, cạnh ô dấu hỏi.', 'Grey cast iron with thick yellow oil, topped by a thin dark crust blocking red oxygen pairs, beside a question mark.') })
          },
          {
            type: 'chain',
            title: q('Hai con số thật khi tôi chảo gang', 'Two real numbers from cast-iron seasoning'),
            items: [
              { svg: figRealNum, alt: q('Hai thẻ số đo thật: nhiệt độ nung khoảng 260 °C; ít nhất 6 lớp, mỗi lớp nung 1 giờ.', 'Two real measurement tiles: baking heat about 260 °C; at least 6 layers, 1 h each.'),
                text: q('Thí nghiệm ở một trường đại học Mỹ nung chảo có lớp dầu ở khoảng 260 °C.', 'An American university experiment baked the oiled cast-iron pan at roughly 260 °C.') },
              { svg: figHeat, alt: altHeat,
                text: q('Hướng dẫn hoá học nhà bếp làm ít nhất 6 lớp, mỗi lớp nung 1 giờ rồi để nguội.', 'A kitchen-chemistry guide applies at least 6 layers, baking 1 hour per layer then cooling.') }
            ]
          },
          {
            type: 'check',
            question: mc('c8cg-c2', 'real-world',
              q('Giả sử nhóm con muốn biết lớp màng dầu có làm gang chậm gỉ không. Cách thử nào chắc nhất?',
                'Suppose your group wants to test whether the oil skin slows iron rusting. Which test is most reliable?'),
              [
                [q('5 miếng có màng và 5 miếng trần cùng cỡ, nhỏ nước như nhau, để chung chỗ, coi mỗi ngày 1 tuần', '5 coated and 5 bare pieces of equal size, same water drops, kept together, checked daily for 1 week'),
                  q('Giữ cùng kích cỡ, lượng nước và chỗ để trên 5 miếng mỗi loại rồi theo dõi mỗi ngày giúp so công bằng và chắc chắn.', 'Matching size, water and place across 5 pieces per group checked daily gives a fair, reliable comparison.'), true],
                [q('Nhìn đúng một cái chảo đen đang dùng trong bếp thấy không có vết gỉ là ghi ngay kết luận chắc chắn', 'Look at one black pan in the kitchen with no rust spots and immediately write down a firm conclusion'),
                  q('Chỉ nhìn một cái chảo mà không có miếng gang trần để so trong cùng điều kiện thì có chắc được không?', 'Without a bare iron control under the same conditions, can one pan alone prove the effect?')],
                [q('Đặt miếng gang có màng ở trong tủ thật khô ráo, còn miếng gang trần thì mang ra để ngoài trời mưa', 'Keep the coated piece inside a dry cupboard while leaving the bare iron piece outside in the rain'),
                  q('Hai miếng gặp lượng nước khác hẳn nhau rồi. Gỉ ít hơn là nhờ lớp màng hay nhờ để trong tủ khô?', 'Both pieces face totally different moisture. Would less rust be from the skin or the dry cupboard?')],
                [q('Hỏi chú bán chảo ngoài chợ xem lớp màng dầu trên chảo gang có thật sự làm chậm gỉ sắt không', 'Ask the pan seller at the market whether the oil skin on cast iron truly slows down rusting'),
                  q('Lời nói của người bán có thay cho việc tự quan sát và so sánh trực tiếp trên hai nhóm miếng gang không?', 'Does a seller’s opinion replace observing and comparing two matched sets of iron pieces directly?')]
              ],
              q('Cách chắc nhất là dùng 5 miếng gang có màng và 5 miếng gang trần cùng cỡ, nhỏ lượng nước như nhau, để cùng một chỗ rồi quan sát mỗi ngày suốt một tuần.',
                'The most reliable test uses 5 coated and 5 bare iron pieces of equal size, adds identical water drops, keeps them in the same spot, and checks daily for a week.'),
              { svg: figC2, alt: q('Hai miếng gang cạnh nhau: bên trái có màng đen, bên phải gang trần, đều có giọt nước xanh; ô dấu hỏi bên phải.', 'Two iron pieces side by side with blue water drops: left coated in black, right bare; question mark box on right.') })
          },
          { type: 'callout', kind: 'warning', text: q('Người lớn mới tôi chảo, mở cửa vì dầu bốc khói dễ bén lửa; dầu cháy đừng tạt nước; tắt bếp chảo vẫn nóng lâu, không chạm.', 'Only adults season pans, with windows open because smoking oil can ignite; never throw water on burning oil; pans stay hot long after heat is off, so never touch.') }
        ]
      },
      summary: {
        figure: { svg: figSummary, alt: q('Khung tóm tắt: lưới chất mới trên gang, che nước và khí, nung khoảng 260 °C, ít nhất 6 lớp mỗi lớp 1 giờ.', 'Summary map: new solid web on iron, blocks water and air, baked around 260 °C, at least 6 layers of 1 h.') },
        keyPoints: [
          { svg: figLiquid, alt: altLiquid, text: q('Dầu ăn lỏng vì các hạt dầu trượt qua nhau được.', 'Liquid oil flows because its particles slide past each other.') },
          { svg: figWeb, alt: altWeb, text: q('Gặp oxygen khi nóng, dầu nối thành tấm lưới rắn mới.', 'Heated with oxygen, oil links into a new solid web.') },
          { svg: figHeat, alt: altHeat, text: q('Nhiệt cao làm phản ứng tạo màng chạy nhanh hơn nhiều.', 'High heat makes the skin-forming reaction run much faster.') },
          { svg: figShield, alt: altShield, text: q('Màng rắn che gang khỏi nước và không khí.', 'The solid skin shields cast iron from water and air.') },
          { svg: figRealNum, alt: altHeat, text: q('Nung khoảng 260 °C; làm ít nhất 6 lớp, mỗi lớp 1 giờ.', 'Baked near 260 °C; at least 6 layers, 1 hour each.') }
        ],
        links: [
          { lesson: 'c8-reactions', note: q('Nối với bài Phản ứng hoá học: dầu gặp oxygen thành chất rắn mới, đun lại không chảy.', 'Links to Chemical Reactions: oil plus oxygen makes a new solid that will not melt back.') },
          { lesson: 'c8-conservation', note: q('Nối với bài Bảo toàn khối lượng: cộng màng rắn và khói bằng dầu ban đầu cộng oxygen.', 'Links to Conservation of Mass: solid skin plus smoke equals starting oil plus oxygen.') }
        ]
      },
      practice: {
        questions: [
          mc('c8cg-p1', 'connect',
            q('Nối bài Phản ứng hoá học. Giả sử hai chảo có lớp cứng: chảo 1 là mỡ heo đông tủ lạnh, chảo 2 là màng dầu nung. Chảo nào biến đổi hoá học, dấu nào cho biết?',
              'Link to Chemical Reactions. Suppose two pans have hard layers: pan 1 has chilled solid lard, pan 2 has baked oil skin. Which is a chemical change, and what sign shows it?'),
            [
              [q('Chảo 1, vì mỡ heo đổi từ màu trong sang màu trắng đục cứng ngắc khi để trong tủ lạnh', 'Pan 1, because liquid lard turns opaque white and stiff when chilled inside a fridge'),
                q('Đổi màu trắng khi đông lạnh là đổi thể hay tạo chất mới? Khi đem chảo 1 hâm nóng lại thì mỡ ra sao?', 'Is turning white when chilled a state change or a new substance? What happens if you warm pan 1?')],
              [q('Chảo 2: hâm nóng lại lớp màng không chảy ra dầu vì đã thành chất mới, còn mỡ đông thì chảy', 'Pan 2: reheating will not melt the baked skin back into oil, whereas chilled lard melts'),
                q('Mỡ đông chỉ đổi thể (biến đổi vật lí) nên hâm lên là chảy; màng dầu đã thành chất rắn mới nên không chảy ra dầu nữa.', 'Chilled lard only changed state (physical) and melts back; baked oil formed a new solid that will not melt.'), true],
              [q('Cả hai chảo đều là biến đổi hoá học vì cả hai lớp phủ lúc sờ vào đều cứng thành thể rắn', 'Both pans show chemical changes because both coatings have turned completely firm and solid'),
                q('Cứ cứng lại thành thể rắn là biến đổi hoá học sao? Nước đá đông cứng lại có phải biến đổi hoá học không?', 'Does turning solid always mean a chemical change? Is freezing water into solid ice a chemical change?')],
              [q('Cả hai chảo đều là biến đổi vật lí vì cả mỡ heo lẫn dầu ăn ban đầu đều là chất béo lỏng', 'Both pans show physical changes because both pork fat and cooking oil started out as liquid fats'),
                q('Cùng bắt đầu là chất béo lỏng, nhưng sau khi hâm nóng lại, hai lớp cứng đó có hành xử giống nhau không?', 'Both started as liquid fats, yet when you warm them again, do both hard coatings behave the same way?')]
            ],
            q('Chảo 2 là biến đổi hoá học: dầu đã phản ứng thành chất mới nên hâm nóng lại không chảy thành dầu nữa. Mỡ heo ở chảo 1 chỉ đông đặc (biến đổi vật lí), hâm lên lại chảy.',
              'Pan 2 is a chemical change: oil reacted into a new solid that will not melt back on reheating. Pan 1’s lard only froze (physical change) and melts right back when warmed.'),
            { svg: figP1, alt: q('Hai mảnh chảo gang cạnh nhau: chảo 1 phủ lớp trắng đục, chảo 2 phủ lớp màng đen; ô dấu hỏi bên phải.', 'Two pan slices side by side: pan 1 with a pale layer, pan 2 with a black skin; question mark box on right.') }),
          mc('c8cg-p2', 'find-error',
            q('Bạn Huy thấy cái chảo gang bị lấm tấm gỉ cam liền nói: "Chảo gang bị gỉ cam là hư luôn rồi, bỏ đi thôi." Bạn Huy nhầm ở đâu?',
              'Huy sees orange rust spots on a cast-iron pan and says: "A rusty cast-iron pan is ruined forever—throw it away." Where is Huy wrong?'),
            [
              [q('Gỉ đã ăn từ ngoài vô tận lõi, nên chà lớp ngoài thì bên trong vẫn là gỉ hết', 'Rust has already eaten right to the core, so scrubbing the outside only shows more rust'),
                q('Chảo gang dày, mà đề nói gỉ chỉ lấm tấm. Dưới lớp gỉ mỏng đó còn gì?', 'The pan is thick and the rust is only in spots. What lies under that thin rust?')],
              [q('Gỉ cam cũng là lớp màng che gang, nên cứ để nguyên vậy mà nấu, khỏi cần làm gì', 'Orange rust is also a skin that shields the iron, so just keep cooking and leave it be'),
                q('Gỉ sắt xốp, lấy tay quẹt là bong. Lớp như vậy có ngăn được nước và khí đi vô không?', 'Rust is loose and rubs off on a finger. Can a layer like that keep water and air out?')],
              [q('Chỉ cần đổ nước thật nhiều ngâm qua đêm là đốm gỉ cam tự tan sạch hoàn toàn khỏi mặt gang', 'Simply soak the pan overnight in plenty of water and the orange rust will dissolve cleanly away'),
                q('Sắt gỉ vì gặp những chất nào? Ngâm nước qua đêm thì chảo gặp thêm chất nào?', 'Which substances make iron rust? Soaking overnight adds more of which one?')],
              [q('Gỉ mới ăn lớp mặt ngoài; người lớn chà sạch gỉ, lau khô rồi tôi dầu lại là dùng tiếp được', 'Rust is only on the surface; an adult scrubs it clean, dries it well and re-seasons it to reuse'),
                q('Lớp gang bên dưới vẫn còn chắc; chà sạch phần gỉ bề mặt, lau thật khô rồi tôi dầu lại là chảo lại xài tốt.', 'The iron underneath is still solid; scrubbing off surface rust, drying and re-seasoning restores the pan.'), true]
            ],
            q('Gỉ cam mới chỉ ăn lớp mặt ngoài của chảo gang dày. Người lớn có thể chà sạch lớp gỉ, rửa và lau thật khô rồi tôi dầu lại để tạo lớp màng mới và dùng tiếp.',
              'Orange rust only affects the outer surface of thick cast iron. An adult can scrub the rust away, dry the pan thoroughly, and re-season it to keep using it.'),
            { svg: figP2, alt: q('Mảnh cắt chảo gang xám có ba đốm gỉ màu cam nâu trên mặt, cạnh ô dấu hỏi.', 'Grey cast-iron slice with three orange-brown rust spots on top, beside a question mark.') }),
          mc('c8cg-p3', 'what-if',
            q('Giả sử nấu nồi canh me thật chua trong chảo gang rồi để luôn trong chảo tới sáng. Lớp màng và mặt gang dễ ra sao, vì sao?',
              'Suppose you cook very sour tamarind soup in a seasoned iron pan and leave it in the pan until morning. What likely happens to the skin and iron, and why?'),
            [
              [q('Acid làm hỏng dần lớp màng, tới lớp gang thì phản ứng với sắt nên chỗ lộ ra rất dễ gỉ', 'Acid gradually damages the skin, reaches the iron to react with it, and bare spots rust easily'),
                q('Để canh chua chứa acid ngâm lâu làm mòn lớp màng bảo vệ, để lộ sắt gặp nước và không khí nên dễ gỉ.', 'Long contact with acidic soup wears away the protective skin, exposing iron to water and air so it rusts.'), true],
              [q('Canh me chua làm lớp màng đen dày thêm gấp đôi nên sáng ra mặt chảo còn bóng mượt hơn trước', 'Sour tamarind soup doubles the black skin thickness so by morning the pan looks even shinier'),
                q('Muốn có thêm màng thì cần dầu, oxygen và nhiệt. Canh chua để nguội có đủ ba thứ đó không?', 'A new skin needs oil, oxygen and heat. Does cold sour soup offer all three?')],
              [q('Canh me để nguội thì hết chua, nên sáng ra màng và mặt gang còn y như lúc mới nấu', 'Once it cools the soup stops being sour, so by morning skin and iron are just as before'),
                q('Con nếm canh me nguội thấy còn chua không? Vậy acid trong canh có mất đi không?', 'Does cold tamarind soup still taste sour? So has the acid gone away?')],
              [q('Không ảnh hưởng gì vì sắt trong gang không bao giờ phản ứng với chất có vị chua như canh me', 'Nothing changes because iron in cast iron never reacts with sour acidic liquids like soup'),
                q('Con nhớ bài Acid: bỏ cây đinh sắt vô dung dịch acid thì thấy gì?', 'Think of the acid lesson: what do you see when an iron nail goes into acid?')]
            ],
            q('Canh me chứa acid; để lâu trong chảo sẽ làm hỏng dần lớp màng dầu, tới lớp gang thì acid phản ứng với sắt và chỗ gang bị lộ ra gặp nước, oxygen sẽ rất dễ gỉ.',
              'Tamarind soup contains acid; leaving it overnight wears down the oil skin, reacts with the iron beneath, and leaves exposed spots prone to rusting.'),
            { svg: figP3, alt: q('Chảo gang có lớp màng đen đựng lớp canh màu cam đậm qua đêm, cạnh ô dấu hỏi.', 'Seasoned grey cast iron holding deep-orange sour soup overnight, beside a question mark.') }),
          {
            id: 'c8cg-p4', type: 'numeric', kind: 'compute',
            prompt: q('Giả sử bôi 400 mg dầu lên một miếng gang rồi nung. Xong, lớp màng cứng nặng 460 mg, còn 30 mg bay đi thành khói và hơi. Có bao nhiêu mi-li-gam oxygen đã tham gia phản ứng?',
              'Suppose 400 mg of oil is rubbed on an iron piece and baked. Afterward, the hard skin weighs 460 mg and 30 mg escaped as smoke and vapour. How many milligrams of oxygen reacted?'),
            figure: { svg: figP4, alt: q('Ba ô dữ kiện giả sử: 400 mg dầu, 460 mg màng cứng, 30 mg khói hơi và ô dấu hỏi số mg oxygen.', 'Three supposed tiles: 400 mg oil, 460 mg skin, 30 mg smoke, plus a question mark box for mg oxygen.') },
            answer: 90, tolerance: 0, unit: q('mg', 'mg'),
            commonErrors: [
              { value: 60, feedback: q('Con mới lấy 460 trừ 400. Còn 30 mg bay đi thành khói và hơi cũng là sản phẩm nhé?', 'You only took 460 minus 400. Is the 30 mg of smoke and vapour also part of the products?') },
              { value: 30, feedback: q('30 mg là phần bay đi thành khói và hơi, chưa phải lượng oxygen từ không khí tham gia đâu?', '30 mg is the smoke and vapour that escaped—is that the oxygen that joined in from air?') },
              { value: 890, feedback: q('Con cộng cả ba số lại rồi. Theo bảo toàn khối lượng, chất tham gia nằm một vế, sản phẩm nằm vế kia nhé?', 'You added all three numbers. By mass conservation, shouldn’t reactants be on one side and products on the other?') }
            ],
            wrongFeedback: q('Chất nào tham gia, chất nào sinh ra? Hai bên có khối lượng bằng nhau thì còn thiếu bao nhiêu?', 'Which substances go in and which come out? If both sides weigh the same, how much is missing?'),
            hint: q('Con kẻ hai cột "trước" và "sau" rồi ghi từng khối lượng vô. Cột nào còn một ô trống?', 'Draw two columns, before and after, and fill in each mass. Which column still has a gap?'),
            explain: q('Theo định luật bảo toàn khối lượng: dầu + oxygen = màng cứng + khói hơi. Vậy oxygen = 460 + 30 − 400 = 90 mg.',
              'By conservation of mass: oil + oxygen = hard skin + smoke. So oxygen = 460 + 30 − 400 = 90 mg.')
          },
          {
            id: 'c8cg-p5', type: 'order', kind: 'explain',
            prompt: q('Con xếp năm chặng tạo một lớp màng trên chảo gang theo đúng thứ tự từ lúc chuẩn bị tới khi xong.',
              'Put these five stages of building one seasoning layer in order, from prep to finish.'),
            figure: { svg: figP5, alt: q('Năm ô số trống đánh số 1, 2, 3, 4, 5 nối với nhau bằng mũi tên.', 'Five empty numbered boxes 1, 2, 3, 4, 5 joined by arrows.') },
            items: [
              { text: q('Chảo được rửa sạch và lau thật khô', 'The pan is washed clean and dried thoroughly') },
              { text: q('Một lớp dầu mỏng được lau đều lên mặt chảo', 'A thin coat of oil is wiped evenly over the pan') },
              { text: q('Chảo nóng dần lên', 'The pan heats up steadily') },
              { text: q('Dầu phản ứng và đặc lại', 'The oil reacts and thickens') },
              { text: q('Chảo nguội, lớp màng cứng đã bám', 'The pan cools with a hard skin bonded on') }
            ],
            wrongFeedback: q('Chưa đúng trình tự. Con tìm xem chặng nào phải xảy ra rồi thì chặng kia mới bắt đầu được?', 'Not the right order yet. Which stage must happen before another can begin?'),
            hint: q('Nghĩ xem việc nào cần làm trước khi dầu chạm mặt chảo và kết quả nào chỉ thấy sau cùng?', 'Think about what must happen before oil touches the iron, and what you see only at the end?'),
            explain: q('Chảo phải rửa sạch và lau khô trước, kế đến lau lớp dầu mỏng, làm chảo nóng dần lên để dầu phản ứng đặc lại, rồi để nguội mới có lớp màng cứng bám chắc.',
              'First wash and dry the pan, wipe on a thin oil coat, heat the pan so oil reacts and thickens, and let it cool into a bonded hard skin.')
          },
          mc('c8cg-p6', 'real-world',
            q('Bảng bốn loại dầu giả sử (phần dễ phản ứng 10% tới 68%, nước 0,5% tới 4%). Cần phần dễ phản ứng ít nhất 50% và nước không quá 1%. Chọn loại nào?',
              'The table shows four supposed oils (reactive part 10% to 68%, water 0.5% to 4%). You need at least 50% reactive and at most 1% water. Which fits?'),
            [
              [q('Loại A, vì có phần dễ phản ứng cao nhất bảng tới 68%', 'Oil A, because it has the highest reactive share at 68%'),
                q('Loại A đạt cột dễ phản ứng rồi. Còn cột nước lẫn của loại A thì sao?', 'Oil A passes the reactive column. What about its water column?')],
              [q('Loại B, vì lượng nước lẫn rất thấp chỉ 0,5% nên không lo rỗ', 'Oil B, because its 0.5% water is very low and avoids pitting'),
                q('Loại B đạt cột nước lẫn rồi. Còn cột dễ phản ứng của loại B thì sao?', 'Oil B passes the water column. What about its reactive column?')],
              [q('Loại C, vì có 60% dễ phản ứng và chỉ 0,5% nước, đạt cả hai', 'Oil C, because 60% reactive and 0.5% water meet both limits'),
                q('Loại C đạt cả hai điều kiện: 60% dễ phản ứng và 0,5% nước.', 'Oil C meets both limits: 60% reactive and 0.5% water.'), true],
              [q('Loại D, vì cả hai con số 30% và 3% nằm khoảng giữa bảng', 'Oil D, because 30% and 3% both sit near the middle of the table'),
                q('Con so cả hai cột của loại D với hai điều kiện của đề. Có cột nào đạt không?', 'Check both columns for Oil D against the two limits. Does either one pass?')]
            ],
            q('Cần phần dễ phản ứng ít nhất 50% và nước không quá 1%. Loại A quá nhiều nước (4%), loại B quá ít phần dễ phản ứng (10%), loại D thiếu cả hai; chỉ loại C (60%; 0,5%) đạt đủ.', 'You need at least 50% reactive and no more than 1% water. Oil A has too much water (4%), Oil B too little reactive part (10%), Oil D misses both; only Oil C (60%; 0.5%) fits.'),
            { svg: figP6, alt: q('Bảng bốn loại dầu giả sử: A 68%, 4%; B 10%, 0,5%; C 60%, 0,5%; D 30%, 3%.', 'Table of four supposed oils: A 68%, 4%; B 10%, 0.5%; C 60%, 0.5%; D 30%, 3%.') })
        ]
      },
      apply: {
        intro: q('Ba tình huống giả sử về chảo gỉ khi ngâm nước, so tốc độ khô của hai loại dầu, và giữ an toàn khi chảo vừa tắt bếp.',
          'Three supposed cases on soaking pans, comparing drying speeds of two oils, and staying safe around a recently heated pan.'),
        questions: [
          mc('c8cg-a1', 'real-world',
            q('Giả sử hai chảo gang giống nhau tôi cùng ngày, nấu cùng món; chảo trái hay ngâm nước, chảo phải lau khô liền; sau 1 tháng chảo trái lấm tấm gỉ. Nghi gì, kiểm sao?',
              'Suppose two identical pans seasoned the same day cook the same dishes; left soaks overnight daily while right is dried at once; after 1 month left has rust spots. Suspect and test?'),
            [
              [q('Nghi chảo trái đặt gần cửa sổ đón nắng hơn; đổi chỗ cất hai chảo rồi chờ xem một tuần', 'Suspect the left pan sat closer to a sunny window; swap their storage hooks and watch for one week'),
                q('Đề nói hai chảo khác nhau rõ nhất ở thói quen nào mỗi tối? Đổi chỗ cất có thay thói quen đó không?', 'What nightly habit clearly differed between the two pans? Does swapping hooks change that habit?')],
              [q('Nghi do ngâm nước lâu; chà sạch, tôi lại chảo trái rồi tháng sau lau khô liền, đếm gỉ mỗi tuần', 'Suspect soaking; scrub, re-season and dry left daily next month, counting rust weekly'),
                q('Giữ nguyên món nấu, chỉ đổi đúng thói quen ngâm nước sang lau khô liền sau khi tôi lại rồi đếm đốm gỉ hai chảo mỗi tuần sẽ kiểm chứng rõ.', 'Keeping dishes identical while switching only from soaking to drying after re-seasoning cleanly tests the cause.'), true],
              [q('Nghi do món ăn tháng đó mặn quá; giữ nguyên cách ngâm nước nhưng tháng sau đổi sang nấu toàn món ngọt', 'Suspect last month’s dishes were too salty; keep soaking overnight but cook only sweet dishes next month'),
                q('Cả hai chảo nấu cùng món mà chảo phải có bị gỉ không? Vậy hai chảo khác nhau ở chuyện gì?', 'Both pans cooked the same dishes, yet did the right one rust? So what differs between them?')],
              [q('Nghi người bán giao nhầm gang xấu; mua chảo mới thay chảo trái rồi so lại sau một tháng', 'Suspect the seller sent poor iron; buy a new left pan and compare the two again in a month'),
                q('Đề nói hai chảo giống nhau. Thay chảo mới mà thói quen vẫn y như cũ thì con biết thêm được gì?', 'The pans are the same. If you swap the pan but keep the same habits, what would you learn?')]
            ],
            q('Nghi việc ngâm nước lâu qua đêm làm gỉ chảo. Kiểm bằng cách nhờ người lớn chà sạch và tôi dầu lại chảo trái; tháng sau chảo trái cũng rửa xong lau khô liền, nấu món như cũ, rồi đếm đốm gỉ cả hai chảo mỗi tuần.',
              'Suspect overnight soaking. Have an adult scrub and re-season the left pan; next month dry it right after washing while cooking the same dishes, and count rust spots on both pans weekly.'),
            { svg: figA1, alt: q('Hai chảo gang cạnh nhau: chảo trái ngâm trong nước xanh có đốm gỉ cam, chảo phải khô ráo có màng đen; ô dấu hỏi bên phải.', 'Two pans side by side: left soaked in blue water with orange rust, right dry with black skin; question mark box on right.') }),
          mc('c8cg-a2', 'real-world',
            q('Giả sử nhóm con muốn biết dầu đậu nành hay dầu dừa khô thành màng mau hơn (việc này có thể mất nhiều tuần). Cách so nào công bằng nhất?',
              'Suppose your group wants to see if soybean oil or coconut oil dries into a skin faster (this can take weeks). Which comparison is fairest?'),
            [
              [q('Nhỏ 10 giọt dầu đậu nành vào đĩa lớn rồi phơi nắng, còn 1 giọt dầu dừa để trong ngăn mát tủ lạnh', 'Put 10 drops of soybean oil on a big plate in the sun, and 1 drop of coconut oil inside the cold fridge'),
                q('Vừa khác số giọt, vừa khác nhiệt độ lẫn chỗ để rồi. Khô nhanh hơn là do loại dầu hay do phơi nắng?', 'Drop count, temperature and place all differ. Could you tell if oil type or sunshine made it dry faster?')],
              [q('Chỉ thử đúng 1 giọt mỗi loại, sáng hôm sau thấy cả hai còn ướt là dừng ngay và ghi bằng nhau', 'Test just 1 drop of each; if both are still wet the next morning, stop and call them equal'),
                q('Đề đã nhắc ở nhiệt độ phòng dầu khô rất chậm, có thể mất nhiều tuần. Xem một đêm đã đủ kết luận chưa?', 'At room temperature oil dries very slowly—often taking weeks. Is checking after one night enough?')],
              [q('Dùng một miếng kính cho dầu đậu nành và một miếng gỗ thấm dầu cho dầu dừa rồi chờ xem cái nào khô', 'Spread soybean oil on glass and coconut oil on absorbent wood, then see which surface feels dry first'),
                q('Gỗ hút dầu vào thớ gỗ chứ không phải dầu đã khô thành màng. Có so công bằng được trên hai vật liệu khác nhau không?', 'Wood soaks up oil rather than letting it form a skin. Can you compare fairly on two different surfaces?')],
              [q('Cùng số giọt, tán đều trên hai miếng kính cùng cỡ, để chung chỗ thoáng, mỗi ngày chạm tăm thử; mỗi loại 3 miếng', 'Same drops on matching glass slides in one airy spot, checked daily by toothpick; 3 slides each'),
                q('Giữ cố định lượng dầu, mặt kính, chỗ để trên 3 miếng mỗi loại rồi kiểm đều mỗi ngày bằng que tăm giúp so công bằng.', 'Fixing drop count, glass surface and airy spot across 3 slides per oil checked daily with a toothpick is fair.'), true]
            ],
            q('Để so công bằng (và kiên nhẫn vì ở nhiệt độ phòng có thể mất nhiều tuần), nhỏ cùng số giọt, tán đều trên hai miếng kính cùng cỡ, để cùng chỗ thoáng, mỗi ngày chạm nhẹ que tăm coi còn dính không; làm 3 miếng mỗi loại.',
              'For a fair test (expecting weeks at room temperature), spread equal drops on matching glass slides kept in one airy spot, tap gently each day with a toothpick to test tackiness, using 3 slides per oil.'),
            { svg: figA2, alt: q('Hai miếng kính cạnh nhau: bên trái ghi đậu nành, bên phải ghi dầu dừa; ô dấu hỏi bên phải.', 'Two glass slides side by side labelled soy oil on left and coconut on right, beside a question mark box.') }),
          {
            id: 'c8cg-a3', type: 'open', kind: 'explain',
            prompt: q('Em nhỏ thấy bếp đã tắt, chảo đen bóng không còn khói, đòi rờ thử coi có láng không. Con trả lời em thế nào?',
              'Your younger sibling sees the stove off and the shiny black pan no longer smoking, and wants to touch it to feel how smooth it is. What do you say?'),
            figure: { svg: figA3, alt: q('Khung trung tính màu xám vẽ mặt chảo gang và bàn tay nhỏ đưa lại gần, cạnh ô dấu hỏi màu đỏ.', 'A neutral grey frame showing a cast-iron pan with a hand reaching close beside a red question mark.') },
            points: [
              q('Ngăn ngay, không cho rờ: gang dày giữ nóng rất lâu, tắt bếp vẫn bỏng.', 'Stop them at once: thick iron holds heat long and still burns after heat is off.'),
              q('Giải thích nhìn mắt thường không biết chảo còn nóng dù đã hết khói.', 'Explain eyes cannot tell if a pan is still hot even when smoke has stopped.'),
              q('Nhắc hỏi người lớn và đợi chảo nguội hẳn rồi mới được chạm.', 'Tell them to ask an adult and wait until the pan is completely cool.')
            ],
            model: q('Đừng rờ nha em! Chảo gang dày giữ nóng rất lâu, tắt bếp và hết khói rồi mà chạm vô vẫn bị bỏng nặng đó. Nhìn bằng mắt thường không biết được chảo còn nóng hay chưa đâu. Em muốn xem thì hỏi mẹ trước và đợi chảo nguội hẳn đã nhé.',
              'Don’t touch it! Thick cast iron holds heat for a long time—even with the stove off and no smoke, it can still burn badly. You can’t tell by looking if it’s still hot. Ask Mum first and wait until it’s completely cool.'),
            explain: q('Cần đủ ba ý: ngăn em không rờ vì gang dày giữ nóng rất lâu và dễ gây bỏng; giải thích nhìn bằng mắt thường (hết khói) không biết còn nóng; nhắc hỏi người lớn và đợi nguội hẳn. Lỡ bị phỏng thì xả nước mát 15–20 phút, không chườm đá, báo người lớn ngay.',
              'Cover three points: stop touching because thick iron stays scalding, explain eyes cannot judge heat even without smoke, and ask an adult to wait until fully cool. For a burn, run cool water over it for 15–20 minutes, use no ice, and tell an adult at once.')
          }
        ],
        mission: q('Nhiệm vụ ở nhà (không dùng bếp): nhờ người lớn đưa 2 con ốc vít sắt cũ đã chà sáng; 1 con lau lớp dầu ăn mỏng, 1 con để trần; đặt trên 2 miếng khăn giấy ẩm như nhau, cùng một chỗ trong 5 ngày; mỗi ngày ghi có đốm cam không rồi kẻ bảng; viết 2 câu nói lớp dầu còn lỏng này khác lớp màng trên chảo ở điểm nào.',
          'At-home task (no stove): ask an adult for 2 old iron screws scrubbed shiny; wipe 1 with a thin coat of cooking oil and leave 1 bare; place both on equally damp paper towels in the same spot for 5 days; log daily whether orange spots appear in a table; write 2 sentences on how this liquid oil differs from the hard skin on a pan.')
      },
      review: {
        cards: [
          { id: 'c8cg-r1', figure: { svg: figWeb, alt: altWeb }, front: q('Vì sao dầu ăn lỏng khi bôi lên chảo gang rồi nung nóng lại thành lớp màng rắn?', 'How does runny cooking oil baked on cast iron turn into a solid skin?'),
            back: q('Khi nung nóng trong không khí, dầu phản ứng với oxygen làm các hạt dầu nối lại với nhau thành một tấm lưới rắn mới bám trên mặt gang.', 'Heated in air, oil reacts with oxygen so its particles link into a new solid web clinging to the cast iron.') },
          { id: 'c8cg-r2', front: q('Làm sao phân biệt lớp màng dầu đã nung với lớp mỡ đông lạnh trên chảo?', 'How can you tell a baked oil skin apart from chilled solid lard on a pan?'),
            back: q('Mỡ đông là biến đổi vật lí nên hâm nóng lại sẽ chảy; màng dầu là chất mới từ biến đổi hoá học nên đun nóng lại không chảy ra dầu.', 'Chilled lard is a physical change and melts when warmed; baked oil skin is a new chemical substance that will not melt back.') },
          { id: 'c8cg-r3', front: q('Lớp màng đen trên chảo gang có tác dụng gì chắc chắn, và điều gì còn đang bàn?', 'What does the black skin definitely do, and what is still debated?'),
            back: q('Màng rắn che mặt gang gồ ghề khỏi nước và không khí; còn việc vì sao chảo đỡ dính hơn thì các nhà khoa học vẫn đang bàn, chưa chắc.', 'The solid skin shields rough iron from water and air; why food sticks less is still being debated by scientists.') },
          { id: 'c8cg-r4', front: q('Hai con số thật nào đáng nhớ khi tôi chảo gang?', 'Which two real numbers are worth remembering from cast-iron seasoning?'),
            back: q('Thí nghiệm đại học Mỹ nung ở khoảng 260 °C; hướng dẫn hoá học nhà bếp làm ít nhất 6 lớp, mỗi lớp nung 1 giờ rồi để nguội.', 'A US university test baked at about 260 °C; a kitchen-chemistry guide applies at least 6 layers, baking 1 hour each then cooling.') },
          { id: 'c8cg-r5', front: q('Cần nhớ quy tắc an toàn nào khi nhà có chảo gang đang tôi dầu hoặc vừa tắt bếp?', 'What safety rules matter when a cast-iron pan is seasoning or just off the heat?'),
            back: q('Tôi chảo là việc của người lớn, mở cửa vì dầu nóng dễ bén lửa. Dầu cháy: người lớn đậy nắp, tắt bếp, không tạt nước; không tắt được thì ra ngoài gọi 114. Gang nóng rất lâu, không chạm.', 'Seasoning is for adults with open windows because hot oil can ignite. Oil fire: an adult slides a lid on, turns off the heat, and never uses water; if it keeps burning, get out and call 114. Iron stays hot long, so never touch.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
