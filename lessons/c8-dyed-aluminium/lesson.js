/* Lesson: c8-dyed-aluminium — Khung nhôm màu vàng đồng: lau chùi hoài không tróc, màu nằm ở đâu? /
 * A bronze-coloured aluminium frame never peels: where is the colour?:
 * mặt nhôm gặp oxygen trong không khí lập tức tạo lớp aluminium oxide Al₂O₃ rất mỏng (2,5–10 nm),
 * trong suốt, bám chặt (4Al + 3O₂ → 2Al₂O₃). Ở nhà máy, đặt thanh nhôm trong bể acid loãng rồi cho
 * dòng điện chạy qua làm lớp oxide dày lên (5–30 µm) với vô số lỗ li ti thẳng đứng. Nhúng vô bể màu
 * thì hạt màu chui vô lỗ; ngâm nước gần sôi 15–20 phút thì oxide ở miệng lỗ kết hợp với nước, nở ra
 * và khép miệng lỗ, nhốt màu bên trong. Lớp oxide mọc ra từ chính miếng nhôm nên không bong từng mảng
 * như sơn đắp bên ngoài; trên nhãn hàng hay gọi là nhôm anod (bài mở rộng phần Oxide, KHTN 8).
 *
 * Kĩ năng đo:
 * - c8-ok-why: c8ok-c1 c8ok-p1 c8ok-p2 c8ok-p3 c8ok-a1
 * - c8-ok-act: c8ok-c2 c8ok-p4 c8ok-p5 c8ok-p6 c8ok-a2 c8ok-a3
 *
 * Nguồn tham khảo (đọc ngày 2026-12-31; bỏ https:// với liên kết ngoài YouTube theo chính sách công cụ):
 * - Đại học Mở (Anh) [trích]: www.open.edu/openlearn/science-maths-technology/engineering-technology/manupedia/anodising
 * - Hội Hoá học New Zealand [trích]: www.nzic.org.nz/unsecure_files/book/8E.pdf
 * - Hiệp hội Nhôm Anh [trích]: alfed.org.uk/files/Fact%20sheets/Anodising.pdf
 * - An toàn: medlineplus.gov/ency/article/002492.htm (rửa nước sạch ít nhất 15 phút); Quyết định 1166/QĐ-TTg (115 hoặc 113).
 * - phanmemnho [đọc trọn lời thoại, tiếng Việt]: https://www.youtube.com/watch?v=-6UbKKurbq8
 * - Hydro [đọc trọn lời thoại, tiếng Anh]: https://www.youtube.com/watch?v=0yl35W0o9S0
 *
 * Quy ước số liệu: hai miếng nhôm ở c8ok-c1, 5 nhóm ở c8ok-c2, vết quẹt ở c8ok-p3, bài toán 0,8 mol Al
 * (M(Al₂O₃) = 102 g/mol → 40,8 g) ở c8ok-p4, bảng 4 kiểu phủ A–D ở c8ok-p6, lô nhôm phai màu ở c8ok-a1,
 * thử phai màu đỏ/đen ở c8ok-a2 và các ca trò 1 đều là giả sử (ghi rõ trên màn hình). Hình phóng to, không đúng tỉ lệ. */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card, D = KL.widgets['c8-dyed-aluminium/lab'].model.draw;
  var path = D.path, rect = D.rect, dot = D.dot, oval = D.oval, poly = D.poly,
    oxideSection = D.oxideSection, dyeTank = D.dyeTank;

  var INK = '#0f172a', RED = '#dc2626', BLUE = '#1d4ed8', GREEN = '#15803d', LINE = '#334155',
    SURF = '#0284c7', AMBER = '#d97706', ORANGE = '#ea580c', SLATE = '#64748b',
    AL_GREY = '#cbd5e1', OX_BLUE = '#bae6fd', DYE_GOLD = '#f59e0b',
    HOT_WATER = '#e0f2fe', PAINT_RED = '#ef4444', BRONZE = '#b45309';

  function nbVi(s) {
    return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')
      .replace(/(\d) (nm|µm|g|mol|cm|m|%|phút|giây|ngày|tuần|tháng|năm|lần|giọt|miếng|nhóm|mức|câu|mét)(?![a-zà-ỹ²³])/g, '$1\u00a0$2');
  }
  function nbEn(s) {
    return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')
      .replace(/(\d) (nm|µm|g|mol|cm|m|%|minutes?|min|seconds?|s|days?|weeks?|months?|years?|times?|drops?|pieces?|groups?|levels?|cases?|metres?)(?![a-z²³])/g, '$1\u00a0$2');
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

  /* ---------- hook figure ---------- */
  var figHook = card(
    rect(16, 22, 168, 146, '#f8fafc', LINE, 2, 10) +
    rect(34, 42, 62, 106, BRONZE, '#78350f', 2, 5) +
    rect(46, 54, 38, 82, '#e0f2fe', '#78350f', 1.6, 3) +
    rect(112, 42, 56, 106, '#16a34a', LINE, 2, 4) +
    poly('124,78 148,72 154,102 128,112', AL_GREY, LINE, 1.5) +
    go(188, 94, 218, 94, SURF, 5) +
    rect(226, 28, 156, 134, '#f8fafc', SLATE, 2, 12, ' stroke-dasharray="6 4"') +
    same(304, 110, '?', RED, 40) +
    lab(100, 202, 'không tróc', 'no peeling', BRONZE) +
    lab(300, 202, 'màu ở đâu?', 'where is it?', RED),
    238
  );

  /* ---------- learning part 1 ---------- */
  var figThin = card(
    rect(16, 22, 368, 148, '#f8fafc', LINE, 2, 10) +
    dot(110, 50, 8, '#38bdf8', BLUE) + dot(126, 50, 8, '#38bdf8', BLUE) +
    dot(270, 50, 8, '#38bdf8', BLUE) + dot(286, 50, 8, '#38bdf8', BLUE) +
    go(118, 66, 118, 86, SURF, 3.5) + go(278, 66, 278, 86, SURF, 3.5) +
    oxideSection(58, 94, 284, { oxH: 10, alH: 48, pores: 0 }) +
    lab(200, 212, 'lớp Al₂O₃ mỏng, bám chặt', 'thin tight Al₂O₃ skin', BLUE),
    252
  );

  var figThick = card(
    rect(16, 22, 368, 148, '#f8fafc', LINE, 2, 10) +
    oxideSection(58, 48, 284, { oxH: 58, alH: 44, pores: 6 }) +
    lab(200, 212, 'oxide dày, có lỗ li ti', 'thick oxide with pores', BLUE),
    252
  );

  var figDye = card(
    rect(16, 22, 368, 148, '#fffbeb', LINE, 2, 10) +
    dot(116, 36, 4.5, DYE_GOLD, ORANGE) + dot(168, 34, 4.5, DYE_GOLD, ORANGE) +
    dot(232, 36, 4.5, DYE_GOLD, ORANGE) + dot(284, 34, 4.5, DYE_GOLD, ORANGE) +
    go(168, 42, 168, 60, ORANGE, 3.5) + go(232, 42, 232, 60, ORANGE, 3.5) +
    oxideSection(58, 66, 284, { oxH: 52, alH: 38, pores: 5, dye: 3 }) +
    lab(200, 212, 'hạt màu chui vô các lỗ', 'dye enters tiny pores', ORANGE),
    252
  );

  var figSeal = card(
    rect(16, 22, 368, 148, '#f8fafc', LINE, 2, 10) +
    oxideSection(58, 66, 284, { oxH: 50, alH: 38, pores: 5, dye: 3, sealed: true, steam: true }) +
    lab(200, 212, 'nước sôi khép miệng lỗ', 'boiling water seals pores', SURF),
    252
  );

  var figVsPaint = card(
    rect(16, 22, 168, 148, '#f8fafc', LINE, 2, 10) +
    oxideSection(32, 64, 136, { oxH: 46, alH: 36, pores: 4, dye: 3, sealed: true }) +
    path('M200,16 V174', '#cbd5e1', 2) +
    rect(216, 22, 168, 148, '#f8fafc', LINE, 2, 10) +
    oxideSection(232, 92, 136, { oxH: 0, alH: 48, paint: true, peel: true }) +
    lab(100, 212, 'mọc từ nhôm', 'grown in Al', BLUE) +
    lab(300, 212, 'sơn dễ bong', 'paint peels', RED),
    252
  );

  /* ---------- learning part 2: figRealNum (strict box specs), equation, fair test, safety ---------- */
  var figRealNum = card(
    lab(200, 22, 'Số đo thật ở nhà máy', 'Real factory numbers', BLUE) +
    rect(16, 62, 368, 58, '#eff6ff', BLUE, 2, 10) +
    lab(200, 86, 'Oxide làm dày: 5–30 µm', 'Factory oxide: 5–30 µm', BLUE) +
    rect(16, 132, 368, 58, '#fef3c7', AMBER, 2, 10) +
    lab(200, 154, 'Khép lỗ: 15–20 phút sôi', 'Seal: 15–20 min boiling', AMBER),
    208
  );

  var figEq = card(
    rect(16, 26, 368, 140, '#f8fafc', LINE, 2, 10) +
    same(200, 76, '4Al + 3O₂ → 2Al₂O₃', BLUE, 26) +
    oxideSection(72, 102, 256, { oxH: 14, alH: 36, pores: 0 }) +
    lab(200, 210, 'tỉ lệ 4 mol Al : 2 mol Al₂O₃', '4 mol Al : 2 mol Al₂O₃', GREEN),
    250
  );

  var figFair = card(
    rect(16, 22, 368, 148, '#ffffff', LINE, 2, 10) +
    rect(34, 44, 62, 100, '#f8fafc', BLUE, 1.8, 6) +
    rect(108, 44, 62, 100, '#f8fafc', BLUE, 1.8, 6) +
    rect(182, 44, 62, 100, '#f8fafc', BLUE, 1.8, 6) +
    rect(256, 44, 62, 100, '#f8fafc', BLUE, 1.8, 6) +
    rect(326, 44, 46, 100, '#f8fafc', BLUE, 1.8, 6) +
    rect(46, 106, 38, 28, AL_GREY, LINE, 1.4, 2) + rect(46, 98, 38, 8, OX_BLUE, BLUE, 1.2, 1) +
    rect(120, 106, 38, 28, AL_GREY, LINE, 1.4, 2) + rect(120, 90, 38, 16, OX_BLUE, BLUE, 1.2, 1) +
    rect(194, 106, 38, 28, AL_GREY, LINE, 1.4, 2) + rect(194, 80, 38, 26, OX_BLUE, BLUE, 1.2, 1) +
    rect(268, 106, 38, 28, AL_GREY, LINE, 1.4, 2) + rect(268, 70, 38, 36, OX_BLUE, BLUE, 1.2, 1) +
    lab(200, 212, 'đổi 1 biến, lặp nhiều', 'vary 1 factor, repeat', BLUE),
    252
  );

  var figSafe = card(
    rect(16, 22, 368, 148, '#fef2f2', RED, 2, 10) +
    rect(68, 56, 76, 84, '#ffffff', LINE, 2, 6) +
    rect(72, 92, 68, 44, '#fde68a', AMBER, 1.5, 4) +
    path('M216,74 H316', SURF, 4, ' stroke-linecap="round"') +
    path('M316,74 V104', SURF, 4, ' stroke-linecap="round"') +
    dot(316, 118, 6, OX_BLUE, SURF) + dot(316, 134, 6, OX_BLUE, SURF) +
    path('M76,42 L136,150 M136,42 L76,150', RED, 4.5, ' stroke-linecap="round"') +
    lab(200, 212, 'không tự làm với acid, điện', 'never DIY with acid', RED),
    252
  );

  /* ---------- summary map ---------- */
  var figSummary = card(
    rect(16, 18, 168, 108, '#f8fafc', LINE, 2, 10) +
    oxideSection(32, 42, 136, { oxH: 38, alH: 30, pores: 4, dye: 2 }) +
    rect(216, 18, 168, 108, '#f8fafc', LINE, 2, 10) +
    oxideSection(232, 48, 136, { oxH: 36, alH: 28, pores: 4, dye: 3, sealed: true, steam: true }) +
    path('M200,140 V266', '#cbd5e1', 2) +
    lab(100, 168, 'lỗ giữ màu', 'pores hold dye', ORANGE) +
    lab(300, 168, 'nước sôi khép', 'boiling seals', SURF) +
    lab(100, 228, 'khó bong tróc', 'resists peel', BLUE) +
    lab(300, 228, 'tránh acid', 'avoid acid', RED),
    274
  );

  /* ---------- question figures (STRICTLY NEUTRAL, NO answers shown!) ---------- */
  var figC1 = card(
    rect(16, 22, 214, 144, '#f8fafc', LINE, 2, 10) +
    rect(30, 48, 78, 92, '#ef4444', '#991b1b', 2, 6) +
    same(69, 102, 'A', '#ffffff', 28) +
    rect(134, 48, 78, 92, AL_GREY, LINE, 2, 6) +
    same(173, 102, 'B', INK, 28) +
    rect(246, 36, 136, 114, '#f8fafc', SLATE, 2, 12, ' stroke-dasharray="6 4"') +
    same(314, 106, '?', RED, 38) +
    lab(200, 208, 'vì sao miếng B trôi màu?', 'why did piece B rinse off?', BLUE),
    248
  );

  var figC2 = card(
    rect(16, 22, 214, 144, '#ffffff', LINE, 2, 10) +
    rect(24, 46, 32, 90, AL_GREY, LINE, 1.6, 4) +
    rect(65, 46, 32, 90, AL_GREY, LINE, 1.6, 4) +
    rect(106, 46, 32, 90, AL_GREY, LINE, 1.6, 4) +
    rect(147, 46, 32, 90, AL_GREY, LINE, 1.6, 4) + rect(188, 46, 32, 90, AL_GREY, LINE, 1.6, 4) +
    rect(246, 36, 136, 114, '#f8fafc', SLATE, 2, 12, ' stroke-dasharray="6 4"') +
    same(314, 106, '?', RED, 38) +
    lab(200, 208, 'kiểm riêng số phút thế nào?', 'how to test time alone?', BLUE),
    248
  );

  var figP1 = card(
    rect(16, 22, 214, 144, '#ffffff', LINE, 2, 10) +
    oxideSection(34, 72, 178, { oxH: 14, alH: 48, pores: 0 }) +
    rect(246, 36, 136, 114, '#f8fafc', SLATE, 2, 12, ' stroke-dasharray="6 4"') +
    same(314, 106, '?', RED, 38) +
    lab(200, 208, 'vật nào tự có lớp che?', 'which self-protects?', BLUE),
    248
  );

  var figP2 = card(
    rect(16, 22, 214, 144, '#ffffff', LINE, 2, 10) +
    oxideSection(34, 60, 178, { oxH: 34, alH: 44, pores: 0 }) +
    rect(246, 36, 136, 114, '#f8fafc', SLATE, 2, 12, ' stroke-dasharray="6 4"') +
    same(314, 106, '?', RED, 38) +
    lab(200, 208, 'có nên cạo sạch oxide?', 'should it be scraped off?', RED),
    248
  );

  var figP3 = card(
    rect(16, 22, 214, 144, '#f8fafc', LINE, 2, 10) +
    rect(34, 52, 178, 86, BRONZE, '#78350f', 2, 6) +
    path('M56,74 L188,118', AL_GREY, 7, ' stroke-linecap="round"') +
    rect(246, 36, 136, 114, '#f8fafc', SLATE, 2, 12, ' stroke-dasharray="6 4"') +
    same(314, 106, '?', RED, 38) +
    lab(200, 208, 'vài tháng sau vết đó ra sao?', 'how does the scratch look?', RED),
    248
  );

  /* figP4: 4 data tiles + ? box, ZERO 40,8, 81,6, 0,4, 21,6, 27 */
  var figP4 = card(
    rect(8, 14, 186, 64, '#e0f2fe', SURF, 2, 10, ' class="p4-tile"') +
    lab(101, 38, '0,8 mol Al', '0.8 mol Al', BLUE) +
    rect(206, 14, 186, 64, '#f1f5f9', SLATE, 2, 10, ' class="p4-tile"') +
    lab(299, 38, '4Al → 2Al₂O₃', '4Al → 2Al₂O₃', INK) +
    rect(8, 88, 186, 64, '#fef3c7', AMBER, 2, 10, ' class="p4-tile"') +
    lab(101, 112, '102 gam/mol', '102 g/mol', AMBER) +
    rect(206, 88, 186, 64, '#f8fafc', BLUE, 2, 10, ' class="p4-tile"') +
    lab(299, 112, 'tìm số gam', 'find grams', BLUE) +
    rect(156, 162, 88, 44, '#f8fafc', SLATE, 2, 10, ' stroke-dasharray="6 4"') +
    same(200, 194, '?', RED, 30) +
    lab(200, 236, 'tạo ra bao nhiêu gam?', 'how many grams form?', RED),
    274
  );

  /* figP5: ONLY five empty numbered boxes 1..5 */
  var figP5 = (function () {
    var xs = [44, 122, 200, 278, 356];
    var s = '';
    xs.forEach(function (cx, i) {
      s += rect(cx - 27, 74, 54, 62, '#dbeafe', BLUE, 2.5, 10) + same(cx, 114, String(i + 1), BLUE, 26);
      if (i < 4) s += go(cx + 30, 105, xs[i + 1] - 30, 105, LINE, 3.5);
    });
    return card(s, 176);
  })();

  /* figP6: 4 supposed coatings A-D, neutral white rows, NO collision with p4 numbers */
  var figP6 = (function () {
    var rows = [
      ['A', '27', '94'],
      ['B', '6', '31'],
      ['C', '23', '52'],
      ['D', '17', '68']
    ];
    var s = lab(48, 28, 'Kiểu', 'Type', INK) +
      lab(194, 28, 'Dày (µm)', 'Thick (µm)', BLUE) +
      lab(326, 28, 'Giá', 'Price', AMBER) +
      path('M4,62 H396', SLATE, 2);
    rows.forEach(function (r, i) {
      var y0 = 68 + 62 * i;
      s += rect(4, y0, 392, 58, '#ffffff', '#cbd5e1', 1.4, 6) +
        same(48, y0 + 37, r[0], INK) +
        same(194, y0 + 37, r[1], INK) +
        same(326, y0 + 37, r[2], INK);
    });
    return card(s + lab(200, 340, 'chọn kiểu nào cho cửa?', 'which coating fits?', BLUE), 380);
  })();

  var figA1 = card(
    rect(16, 22, 214, 144, '#f8fafc', LINE, 2, 10) +
    rect(36, 56, 174, 54, BRONZE, '#78350f', 2, 6) +
    rect(72, 118, 96, 30, '#ffffff', SLATE, 1.8, 6) +
    oval(120, 133, 24, 9, '#f59e0b', ORANGE, 1.2) +
    rect(246, 36, 136, 114, '#f8fafc', SLATE, 2, 12, ' stroke-dasharray="6 4"') +
    same(314, 106, '?', RED, 38) +
    lab(200, 204, 'lau khăn ướt phai: kiểm sao?', 'wipes off: how to test?', BLUE),
    244
  );

  var figA2 = card(
    rect(16, 22, 214, 144, '#f8fafc', LINE, 2, 10) +
    rect(38, 62, 72, 74, '#ef4444', '#991b1b', 2, 6) +
    rect(134, 62, 72, 74, '#1e293b', INK, 2, 6) +
    dot(122, 38, 11, '#facc15', AMBER) +
    rect(246, 36, 136, 114, '#f8fafc', SLATE, 2, 12, ' stroke-dasharray="6 4"') +
    same(314, 106, '?', RED, 38) +
    lab(200, 204, 'so phai màu sao cho đều?', 'how to compare fairly?', BLUE),
    244
  );

  /* figA3 (open): STRICTLY NEUTRAL */
  var figA3 = card(
    rect(20, 26, 210, 130, '#f8fafc', LINE, 2, 10) +
    rect(46, 76, 46, 62, '#ffffff', LINE, 1.8, 6) +
    rect(50, 104, 38, 30, '#fde68a', AMBER, 1.2, 3) +
    rect(138, 86, 56, 44, '#e2e8f0', LINE, 1.8, 6) +
    path('M166,86 V62 H112 V76', SLATE, 2.2) +
    rect(246, 36, 136, 114, '#f8fafc', SLATE, 2, 12, ' stroke-dasharray="6 4"') +
    same(314, 106, '?', RED, 38) +
    lab(200, 194, 'chị rủ tự làm trong bếp?', 'cousin suggests kitchen DIY?', BLUE),
    234
  );

  var altThick = q('Hình phóng to, không đúng tỉ lệ: khối nhôm xám bạc ở dưới, phía trên là dải oxide xanh nhạt có các khe lỗ dọc trắng.',
    'Magnified, not to scale: silver-grey aluminium below, pale blue oxide layer above with vertical white pores.');
  var altDye = q('Hình phóng to, không đúng tỉ lệ: các chấm hạt màu vàng cam đi vào những lỗ dọc trong lớp oxide xanh nhạt.',
    'Magnified, not to scale: orange-gold dye dots moving into vertical pores inside the pale blue oxide layer.');
  var altSeal = q('Hình phóng to, không đúng tỉ lệ: nước nóng có ba gợn hơi phía trên làm miệng các lỗ oxide nở ra và khép lại, giữ hạt màu bên trong.',
    'Magnified, not to scale: hot water with steam above causes pore mouths to swell shut, trapping dye inside.');
  var altSafe = q('Hình cảnh báo gạch chéo đỏ lên lọ acid và vẽ vòi nước sạch đang xả.',
    'Warning graphic with a red cross over an acid bottle and a clean running water tap.');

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
    id: 'c8-dyed-aluminium',
    version: 1,
    minutes: 30,
    summary: q('Bài mở rộng Oxide. Khung nhôm vàng đồng lau không tróc, chú thợ bảo nhuộm. Kim loại mà nhuộm được sao?',
      'An extension on Oxides. A bronze aluminium frame never peels, and the worker calls it dyed. Can metal be dyed?'),
    terms: [
      q('kim loại', 'metal'),
      q('oxide', 'oxide'),
      q('acid', 'acid'),
      q('oxygen', 'oxygen'),
      q('phản ứng hoá học', 'chemical reaction'),
      q('chất mới', 'new substance'),
      q('số mol', 'number of moles'),
      q('khối lượng mol', 'molar mass'),
      q('dòng điện', 'electric current')
    ],
    videos: [
      { kind: 'video', lang: 'vi', source: 'phanmemnho', verified: '2027-01-02', title: q('Vì sao sắt gỉ nát mà nhôm thì không?', 'Why iron rusts away but aluminium does not (in Vietnamese)'), url: 'https://www.youtube.com/watch?v=-6UbKKurbq8' },
      { kind: 'video', lang: 'en', source: 'Hydro', verified: '2027-01-02', title: q('Nhà máy làm dày lớp oxide và nhuộm màu nhôm ra sao? (tiếng Anh)', 'What is aluminium anodizing and how does it work'), url: 'https://www.youtube.com/watch?v=0yl35W0o9S0' }
    ],
    steps: {
      hook: {
        scenario: q('Cửa sổ nhà ngoại là nhôm màu vàng đồng, lau chùi mười năm không bong một miếng. Cánh cửa sắt kế bên sơn xanh thì tróc từng mảng. Chú thợ nói: “Nhôm này đâu có sơn, nhuộm đó.”',
          'Grandma’s bronze aluminium window has been wiped for ten years without peeling, while the painted iron door beside it flakes off. The worker says: “This aluminium isn’t painted—it’s dyed.”'),
        prompt: q('Theo con, vì sao khung nhôm màu vàng đồng này không bong tróc từng mảng như cửa sắt sơn?',
          'Why do you think this bronze aluminium frame does not peel off in flakes like painted iron?'),
        figure: { svg: figHook, alt: q('Khung cửa sổ nhôm vàng đồng nguyên vẹn đặt cạnh cửa sắt sơn xanh đang tróc mảng và khung dấu hỏi.', 'An intact bronze aluminium window beside a peeling green painted iron door and a question mark box.') },
        options: [
          { text: q('Vì màu được nhốt trong lớp oxide mọc ra từ chính mặt nhôm', 'Because colour is locked inside an oxide layer grown from the aluminium') },
          { text: q('Vì nhôm màu vàng đồng vốn được đào lên từ mỏ có sẵn màu vàng như vậy', 'Because bronze aluminium is mined from the ground already coloured bronze') },
          { text: q('Vì sơn quét lên nhôm dính bằng keo đặc biệt nên mãi mãi không bong', 'Because paint on aluminium uses special glue so it can never peel off') }
        ],
        answer: 0,
        reveal: q('Nhôm ngoài tự nhiên có màu trắng bạc chứ không vàng đồng. Ở nhà máy, người ta làm dày lớp oxide mọc từ chính mặt nhôm, cho màu chui vô các lỗ li ti rồi khép miệng lỗ lại nên không bong như sơn.',
          'Natural aluminium is silvery-white, not bronze. Factories grow a thicker oxide layer from the aluminium itself, put dye into tiny pores, and seal them shut so it does not peel like paint.')
      },
      explore: {
        intro: q('Các tình huống ở trò 1 đều là giả sử. Con chọn một câu, đoán trước rồi mới thấy kết quả. Mỗi câu chỉ tính lần đoán đầu.',
          'The cases in game 1 are supposed models. Pick a case, guess first, then see the result. Only your first guess of each case counts.'),
        widget: 'c8-dyed-aluminium/lab',
        tasks: [
          { id: 'c8ok-t1', auto: true, text: q('Mở Màu nhạt hơn hay đậm hơn? Đoán đúng ngay lần đầu ở 4 câu.', 'Open Lighter or darker colour? Get 4 cases right on the first guess.') },
          { id: 'c8ok-t2', auto: true, text: q('Mở Màu này ở đâu ra? Đoán đúng ngay lần đầu ở 4 câu.', 'Open Where does this colour come from? Get 4 cases right on the first guess.') },
          { id: 'c8ok-t3', auto: false, text: q('Tự trả lời rồi đánh dấu: ở trò 1, thay đổi nào làm màu đậm hơn, nhạt hơn, hay gần như vẫn thế?', 'Answer for yourself, then tick: in game 1, which changes make the colour darker, lighter, or nearly unchanged?') }
        ]
      },
      why: {
        blocks: [
          {
            type: 'chain',
            title: q('Màu nằm ở đâu trên thanh nhôm nhuộm?', 'Where does the colour sit on dyed aluminium?'),
            items: [
              { svg: figThin, alt: q('Hình phóng to, không đúng tỉ lệ: khí oxygen chạm mặt nhôm tạo lớp Al₂O₃ xanh nhạt rất mỏng, bám chặt.', 'Magnified, not to scale: oxygen meets aluminium to form a very thin, tight pale-blue Al₂O₃ layer.'),
                text: q('Mặt **kim loại** nhôm gặp **oxygen** lập tức sinh lớp **oxide** Al₂O₃ rất mỏng, trong suốt, bám chặt.', 'Aluminium **metal** meets **oxygen** and quickly forms a very thin, clear, tight Al₂O₃ **oxide** skin.') },
              { svg: figThick, alt: altThick,
                text: q('Đặt nhôm trong bể **acid** loãng rồi cho **dòng điện** chạy qua, lớp oxide dày lên và có lỗ li ti.', 'Placed in dilute **acid** with **electric current**, the oxide grows thicker and forms tiny vertical pores.') },
              { svg: figDye, alt: altDye,
                text: q('Lớp tự nhiên quá mỏng không giữ màu; nhúng thanh đã làm dày vô bể màu thì hạt màu chui vô lỗ.', 'The natural skin is too thin for dye; dipping the thickened layer lets dye particles enter the pores.') },
              { svg: figSeal, alt: altSeal,
                text: q('Ngâm nước gần sôi, oxide ở miệng lỗ kết hợp nước, nở ra khép miệng lỗ, nhốt màu bên trong.', 'In near-boiling water, oxide at pore mouths joins water, swells shut and traps colour inside.') },
              { svg: figVsPaint, alt: q('Hình phóng to, không đúng tỉ lệ: bên trái lớp oxide mọc từ mặt nhôm giữ màu; bên phải lớp sơn đỏ đắp ngoài bị bong.', 'Magnified, not to scale: left oxide grown from aluminium holding dye; right red outer paint peeling away.'),
                text: q('Lớp này mọc ra từ chính nhôm nên không bong như sơn; trên nhãn hàng hay ghi là nhôm anod.', 'Because it grows from the metal itself it will not peel like paint; labels often call it anodised aluminium.') }
            ]
          },
          { type: 'callout', kind: 'real', text: q('Lớp oxide tự nhiên chỉ dày 2,5 tới 10 nm; lớp làm ở nhà máy dày 5 tới 30 µm và ngâm nước sôi 15 tới 20 phút để khép lỗ.', 'Natural oxide is only 2.5 to 10 nm thick; factory layers reach 5 to 30 µm and need 15 to 20 min in boiling water to seal.') },
          { type: 'callout', kind: 'myth', text: q('Nhôm không gỉ vì không phản ứng với oxygen? Không: nó phản ứng rất nhanh, chính lớp oxide khít che phần nhôm bên trong.', 'Does aluminium avoid rust by never reacting with oxygen? No: it reacts fast, and its tight oxide shields the metal inside.') },
          {
            type: 'check',
            question: mc('c8ok-c1', 'explain',
              q('Giả sử hai miếng nhôm mới làm dày oxide: miếng A nhúng màu đỏ rồi ngâm nước sôi; miếng B làm ngược lại. Xả nước, miếng B trôi màu. Vì sao?',
                'Suppose a lab has two freshly thickened aluminium pieces. Piece A dips in red dye then boiling water; piece B reverses the order. Rinsed, piece B loses its colour. Why?'),
              [
                [q('Nước nóng đã hoà tan hết lớp oxide của miếng B nên không còn lớp giữ màu', 'Hot water dissolved piece B’s entire oxide layer so nothing could hold dye'),
                  q('Nếu nước nóng làm tan lớp oxide thì sao miếng A cũng ngâm mà vẫn giữ màu?', 'If hot water dissolved the oxide, why does piece A keep its colour after the same soak?')],
                [q('Miệng lỗ của miếng B đã khép khi ngâm nước sôi trước, nên hạt màu chỉ dính bên ngoài', 'Boiling water sealed piece B’s pores first, so dye only sat outside'),
                  q('Ngâm nước sôi trước làm miệng lỗ khép kín, hạt màu không chui vô được nên xả nước là trôi.', 'Sealing pores first blocks dye from entering, so rinsing washes surface dye right off.'), true],
                [q('Miếng B còn nóng sau khi ngâm nên toàn bộ hạt màu đỏ bị bay hơi hết ngay', 'Piece B stayed hot after soaking so all red dye evaporated right away'),
                  q('Miếng A cũng ngâm nước nóng mà màu còn nguyên. Hai miếng khác nhau ở chỗ nào?', 'Piece A was in hot water too and kept its colour. What was done differently?')],
                [q('Miếng A ngâm lâu hơn nên bản thân kim loại nhôm đã tự đổi thành màu đỏ', 'Piece A soaked longer so the aluminium metal itself turned red'),
                  q('Nếu cạo lớp ngoài của miếng A đi, phần bên dưới có còn đỏ không?', 'If you scraped off piece A’s outer layer, would it still be red underneath?')]
              ],
              q('Miếng B ngâm nước gần sôi trước nên miệng lỗ oxide đã nở ra khép kín. Khi nhúng vô bể màu sau đó, hạt màu không chui vô lỗ được, chỉ bám ngoài mặt nên rửa vòi là trôi hết.',
                'Soaking piece B in near-boiling water first swelled its pore mouths shut. Dye dipped afterward stayed on the surface and rinsed away.'),
              { svg: figC1, alt: q('Miếng nhôm A giữ màu đỏ và miếng nhôm B trôi màu về xám bạc, cạnh khung dấu hỏi.', 'Piece A still red beside piece B rinsed back to silver-grey, next to a question mark box.') })
          },
          {
            type: 'chain',
            title: q('Phản ứng tạo oxide, đo công bằng và giới hạn cần biết', 'The oxide reaction, fair tests and real limits'),
            items: [
              { svg: figEq, alt: q('Phương trình cân bằng 4Al + 3O₂ → 2Al₂O₃ phía trên hình phóng to lớp oxide trên mặt nhôm.', 'Balanced equation 4Al + 3O₂ → 2Al₂O₃ above a magnified oxide layer on aluminium.'),
                text: q('**Phản ứng hoá học** tạo **chất mới**: 4Al + 3O₂ → 2Al₂O₃. Dùng **số mol**, **khối lượng mol** để tính gam.', 'The **chemical reaction** makes a **new substance**: 4Al + 3O₂ → 2Al₂O₃. Using **moles** and **molar mass** gives grams.') },
              { svg: figRealNum, alt: q('Thẻ số đo thật ở nhà máy: lớp oxide dày 5 tới 30 µm, ngâm nước sôi 15 tới 20 phút để khép lỗ.', 'Real factory numbers card: oxide 5 to 30 µm thick, boiling-water seal 15 to 20 min.'),
                text: q('Không phải khung nhôm màu nào cũng nhuộm; nhiều loại là nhôm sơn, và acid mạnh, base mạnh vẫn hại nhôm.', 'Not every coloured frame is dyed; many are painted, and strong acids or bases still damage aluminium.') },
              { svg: figFair, alt: q('Các miếng nhôm giống nhau đặt trong cùng điều kiện chỉ đổi một yếu tố để đo bề dày lớp oxide.', 'Identical aluminium pieces tested while varying only one factor to measure oxide thickness.'),
                text: q('Ở phòng thử nghiệm (có găng và kính), muốn kiểm riêng một yếu tố phải giữ các yếu tố khác giống hệt.', 'In a lab (with gloves and goggles), testing one factor requires keeping every other factor identical.') },
              { svg: figSafe, alt: altSafe,
                text: q('Bể nhà máy dùng acid và dòng điện rất nguy hiểm, đừng bao giờ tự làm tại nhà.', 'Factory tanks use hazardous acid and electric current; never try this at home.') }
            ]
          },
          { type: 'callout', kind: 'myth', text: q('Nhôm có màu là nhôm được sơn? Không hẳn: có loại sơn, có loại nhuộm, màu loại nhuộm nằm trong lỗ lớp oxide.', 'Is all coloured aluminium painted? Not always: some is painted, some is dyed with colour locked inside oxide pores.') },
          {
            type: 'check',
            question: mc('c8ok-c2', 'real-world',
              q('Giả sử phòng thử nghiệm (có găng, kính) muốn kiểm riêng SỐ PHÚT trong bể có điện có làm lớp oxide dày hơn không. Cách nào chắc nhất?',
                'Suppose a lab (wearing gloves and goggles) wants to test whether MINUTES in the electric bath alone thicken the oxide. Which design is best?'),
              [
                [q('Dùng 5 loại kim loại khác nhau, mỗi loại ngâm một mức số phút khác nhau rồi đo bề dày', 'Use 5 different metals, soak each for a different number of minutes, then measure thickness'),
                  q('Nếu vừa đổi số phút vừa đổi loại kim loại thì sao biết bề dày khác là do đâu?', 'If both metal type and minutes change together, how can you tell which caused the difference?')],
                [q('Cho cả 5 nhóm miếng nhôm cùng ngâm đúng một mức số phút như nhau rồi đo bề dày', 'Soak all 5 groups of aluminium pieces for the exact same number of minutes, then measure'),
                  q('Nếu mọi nhóm đều ngâm cùng một số phút thì có so sánh được tác dụng của số phút không?', 'If every group has the same soak time, can you test the effect of changing minutes?')],
                [q('Chỉ nhìn bằng mắt độ đậm nhạt của màu sau khi nhuộm để đoán miếng nào có lớp oxide dày hơn', 'Judge by eye from dye shade alone which piece grew a thicker oxide layer'),
                  q('Nhìn màu bằng mắt có đo trực tiếp bề dày lớp oxide một cách công bằng được không?', 'Can judging dye shade by eye directly and fairly measure oxide thickness?')],
                [q('Cắt 5 nhóm từ cùng tấm nhôm, cùng bể, cùng dòng điện, đổi 5 mức phút (mỗi mức 3 miếng) rồi đo', '5 groups from one sheet, same bath & current, 5 minute levels (3 each)'),
                  q('Giữ giống tấm nhôm, bể và dòng điện, chỉ đổi số phút và lặp 3 miếng mỗi mức tách đúng nguyên nhân.', 'Holding sheet, bath and current equal while varying only minutes across 3 replicates isolates the cause.'), true]
              ],
              q('Để kiểm riêng số phút, phòng thử nghiệm phải giữ giống tấm nhôm, bể và dòng điện, chỉ đổi 5 mức số phút và lặp 3 miếng cho mỗi mức rồi đo trực tiếp bề dày.',
                'To isolate minutes, the lab keeps the same sheet, bath and current, varies only 5 time levels with 3 replicates each, and measures thickness directly.'),
              { svg: figC2, alt: q('Các miếng nhôm xếp hàng ngang bằng nhau bên trái và khung dấu hỏi bên phải.', 'Equal aluminium strips lined up on the left beside a question mark box on the right.') })
          },
          { type: 'callout', kind: 'warning', text: q('Đừng tự nhuộm nhôm: acid ăn da, hại mắt. Lỡ dính: rửa nước sạch ít nhất 15 phút, kêu người lớn, gọi 115 hoặc 113.', 'Never dye aluminium yourself: acid burns skin and eyes. If splashed: rinse with clean water at least 15 min, tell an adult, call 115 or 113.') }
        ]
      },
      summary: {
        figure: { svg: figSummary, alt: q('Bản đồ tóm tắt bốn ý chính: lỗ oxide giữ màu, nước sôi khép lỗ, khó bong tróc và tránh tự làm với acid.', 'Summary map of four key ideas: pores hold dye, boiling seals, resists peeling and avoid acid.') },
        keyPoints: [
          { svg: figThick, alt: altThick, text: q('Nhôm có lớp Al₂O₃ bám chặt; nhà máy làm dày thành nhiều lỗ.', 'Aluminium forms tight Al₂O₃; factories thicken it with tiny pores.') },
          { svg: figDye, alt: altDye, text: q('Hạt màu chui vô lỗ oxide, rồi nước sôi khép miệng lỗ lại.', 'Dye enters the oxide pores, then boiling water seals them shut.') },
          { svg: figVsPaint, alt: q('Lớp oxide mọc từ nhôm nên bền, khác sơn đắp dễ bong.', 'Oxide grows from aluminium, unlike outer paint that peels.'), text: q('Lớp oxide mọc từ mặt nhôm nên không bong mảng như sơn.', 'The oxide grows from aluminium, so it will not flake like paint.') },
          { svg: figSafe, alt: altSafe, text: q('Đừng tự nhuộm; dính acid: rửa ít nhất 15 phút, gọi 115 hoặc 113.', 'Never DIY; if acid splashes, rinse at least 15 min, call 115 or 113.') }
        ],
        links: [
          { lesson: 'c8-oxides', note: q('Mở rộng bài Oxide: Al₂O₃ tạo ra từ nhôm và oxygen giúp bảo vệ mặt kim loại và giữ hạt màu.', 'Extends Oxides: Al₂O₃ formed from aluminium and oxygen shields the metal and holds dye.') },
          { lesson: 'c8-mole', note: q('Nối với bài Mol: từ tỉ lệ hệ số 4Al + 3O₂ → 2Al₂O₃ và khối lượng mol, tính được số gam oxide tạo thành.', 'Links to The mole: equation ratios in 4Al + 3O₂ → 2Al₂O₃ and molar mass give oxide grams.') }
        ]
      },
      practice: {
        questions: [
          mc('c8ok-p1', 'connect',
            q('Nhôm tự tạo lớp oxide mỏng, khít để che kim loại bên trong. Chuyện nào dưới đây cũng bảo vệ theo đúng cách tự sinh lớp oxide đó?',
              'Aluminium forms its own thin, tight oxide skin to shield the metal inside. Which example protects in that exact same self-formed oxide way?'),
            [
              [q('Con dao inox có pha chromium để trong ngăn bếp vẫn giữ mặt sáng bóng', 'A stainless-steel knife containing chromium stays shiny in the kitchen drawer'),
                q('Chromium gặp oxygen tự tạo lớp oxide mỏng, khít che mặt dao, giống hệt cách của nhôm.', 'Chromium meets oxygen to form a thin, tight protective oxide skin, just like aluminium.'), true],
              [q('Xích xe đạp được tra dầu nhớt đều đặn nên lâu bị gỉ sét hơn', 'A bicycle chain oiled regularly takes much longer to rust'),
                q('Dầu nhớt là lớp tự kim loại phản ứng tạo ra hay là lớp người ta bôi thêm từ bên ngoài?', 'Did the chain grow that oil film itself, or was oil coated on from outside?')],
              [q('Cánh cửa sắt được quét hai lớp sơn chống gỉ nên lâu xuống màu', 'An iron door brushed with two coats of anti-rust paint lasts longer'),
                q('Lớp sơn là lớp đắp thêm từ ngoài hay lớp oxide tự mọc ra từ chính kim loại?', 'Is paint an added outer coat, or an oxide skin grown from the metal itself?')],
              [q('Cuốn tập học sinh được bọc bìa ni lông kín nên không bị ướt khi mưa nhẹ', 'A school notebook wrapped in plastic cover stays dry in light rain'),
                q('Bìa ni lông do cuốn tập tự sinh ra, hay do người ta bọc vô?', 'Did the notebook make that plastic cover itself, or did someone wrap it on?')]
            ],
            q('Dao inox có pha chromium tự phản ứng với oxygen tạo lớp oxide mỏng, khít che kim loại bên trong giống nhôm. Dầu, sơn và bìa ni lông đều là lớp bọc đắp từ bên ngoài.',
              'Chromium in stainless steel reacts with oxygen to form a thin, tight oxide shield like aluminium. Oil, paint and plastic are outer coats added separately.'),
            { svg: figP1, alt: q('Hình phóng to, không đúng tỉ lệ: khối kim loại có lớp oxide mỏng khít ở trên, cạnh khung dấu hỏi.', 'Magnified, not to scale: metal with a thin tight oxide skin on top, beside a question mark box.') }),
          mc('c8ok-p2', 'find-error',
            q('Bạn Khôi nói: “Lớp oxide trên nhôm cũng là sét, để nó dày lên thì nhôm sẽ nát vụn, phải cạo cho sạch.” Nhận xét nào chỉ đúng chỗ sai của Khôi?',
              'Khoi says: “Oxide on aluminium is just rust—letting it thicken will crumble the metal, so scrape it off.” Which reply spots Khoi’s error?'),
            [
              [q('Khôi đúng vì mọi oxide kim loại đều làm thanh kim loại vỡ nát nếu không cạo đi', 'Khoi is right because every metal oxide crumbles metal unless scraped clean'),
                q('Lớp trên mặt nhôm có xốp và bong vụn như gỉ sắt không?', 'Is the layer on aluminium porous and crumbly like rust?')],
              [q('Khôi sai vì nhôm là kim loại quý không bao giờ phản ứng với oxygen tạo oxide', 'Khoi is wrong because aluminium is a noble metal that never reacts with oxygen'),
                q('Nếu nhôm không phản ứng với oxygen thì lớp trong suốt trên mặt nó từ đâu ra?', 'If aluminium never reacts with oxygen, where does its clear skin come from?')],
              [q('Khôi sai: lớp Al₂O₃ khít, bám chặt giúp che cho nhôm, khác gỉ sắt xốp dễ bong', 'Khoi is wrong: tight Al₂O₃ protects the aluminium inside, unlike flaky rust'),
                q('Lớp Al₂O₃ khít và bám chặt bảo vệ nhôm bên trong; cạo đi nhôm lại lộ ra gặp oxygen.', 'Tight Al₂O₃ protects the aluminium underneath, unlike flaky iron rust.'), true],
              [q('Khôi sai vì lớp trên mặt nhôm là bụi bẩn bám lâu ngày, không phải oxide', 'Khoi is wrong because that layer is old dirt, not an oxide at all'),
                q('Nhôm mới cắt, chưa kịp dơ, thì gặp oxygen mặt nó có sinh ra gì không?', 'When freshly cut, still clean aluminium meets oxygen, does anything form on it?')]
            ],
            q('Không phải oxide nào cũng xốp và phá huỷ kim loại như gỉ sắt. Lớp Al₂O₃ trên nhôm khít, bám chặt nên che chắn phần nhôm bên trong thay vì làm nó nát vụn.',
              'Not all oxides flake like iron rust. Aluminium oxide is tight and clinging, shielding the metal inside instead of crumbling it.'),
            { svg: figP2, alt: q('Hình phóng to, không đúng tỉ lệ: lớp oxide dày bám trên mặt nhôm, cạnh khung dấu hỏi.', 'Magnified, not to scale: thick oxide layer clinging to aluminium, beside a question mark box.') }),
          mc('c8ok-p3', 'what-if',
            q('Giả sử xe chở hàng quẹt khung nhôm nhuộm vàng đồng thành một đường sâu qua hết lớp có màu. Vài tháng sau, nhìn vết quẹt đó dễ thấy ra sao?',
              'Suppose a delivery cart scratches a bronze dyed aluminium frame deep through the coloured layer. Months later, how will that scratch likely look?'),
            [
              [q('Vết quẹt tự lấp đầy lại màu vàng đồng như cũ vì màu quanh đó tự chảy sang', 'The scratch fills back in with bronze colour as nearby dye flows across'),
                q('Hạt màu trong các lỗ đã khép miệng có tự chảy sang lấp vết xước mới không?', 'Can dye locked inside sealed pores flow over to fill a bare scratch?')],
              [q('Vẫn là đường màu bạc: nhôm ở đó tự có lớp oxide mỏng mới nhưng không có màu', 'Still a silver line: bare aluminium grows a thin new oxide skin with no dye'),
                q('Nhôm lộ ra tạo lại lớp Al₂O₃ rất mỏng, trong suốt, không qua bể màu nên vẫn thấy màu bạc.', 'Exposed aluminium regrows a very thin clear Al₂O₃ skin without dye, so it stays silver.'), true],
              [q('Cả khung nhôm bong tróc sạch hết màu vàng đồng xung quanh vết quẹt từng mảng lớn', 'Bronze colour peels off in huge flakes across the whole frame around the scratch'),
                q('Lớp oxide nhuộm có giống lớp sơn đắp ngoài dễ bong từng mảng khi bị trầy không?', 'Does dyed oxide flake off in big sheets like outer paint when scratched?')],
              [q('Vết quẹt ăn thủng dần thành lỗ gỉ nâu đỏ xốp giống cánh cửa sắt bị tróc sơn', 'The scratch eats through as flaky brown-red rust like a scratched iron door'),
                q('Nhôm lộ ra gặp oxygen thì sinh ra lớp gì? Lớp đó có giống gỉ sắt không?', 'What forms when bare aluminium meets oxygen? Is it like rust?')]
            ],
            q('Nhôm mới lộ ở đáy vết quẹt lập tức gặp oxygen tạo lại lớp Al₂O₃ tự nhiên rất mỏng, trong suốt nên vết đó vẫn hiện màu bạc chứ không tự có lại màu vàng đồng.',
              'Bare aluminium in the scratch meets oxygen and forms a very thin, clear natural Al₂O₃ layer, so the line stays silver without regaining bronze dye.'),
            { svg: figP3, alt: q('Mảng khung nhôm vàng đồng có một vạch quẹt màu xám bạc ở giữa, cạnh khung dấu hỏi.', 'A bronze aluminium panel with a silver-grey scratch across it, beside a question mark box.') }),
          {
            id: 'c8ok-p4', type: 'numeric', kind: 'compute',
            prompt: q('Giả sử ở nhà máy có 0,8 mol nhôm trên mặt thanh biến hết thành Al₂O₃. Cứ 4 mol Al cho 2 mol Al₂O₃. Biết khối lượng mol Al₂O₃ là 102 g/mol, tạo ra bao nhiêu gam Al₂O₃?',
              'Suppose 0.8 mol of surface aluminium turns completely into Al₂O₃. Every 4 mol Al yields 2 mol Al₂O₃. Given molar mass 102 g/mol for Al₂O₃, how many grams of Al₂O₃ form?'),
            figure: { svg: figP4, alt: q('Bốn ô số liệu giả sử: 0,8 mol Al, tỉ lệ 4Al tạo 2Al₂O₃, M = 102 g/mol, tìm gam Al₂O₃, cùng ô dấu hỏi.', 'Four supposed data tiles: 0.8 mol Al, 4Al to 2Al₂O₃, M = 102 g/mol, find grams of Al₂O₃, plus a question mark.') },
            answer: 40.8, tolerance: 0, unit: q('g', 'g'),
            commonErrors: [
              { value: 81.6, feedback: q('Con coi lại phương trình: bao nhiêu mol nhôm thì ra một mol Al₂O₃?', 'Look at the equation again: how many moles of aluminium make one mole of Al₂O₃?') },
              { value: 0.4, feedback: q('Con số này đang tính bằng mol hay bằng gam?', 'Is this number in moles or in grams?') },
              { value: 21.6, feedback: q('Con vừa tính khối lượng của nhôm hay của Al₂O₃?', 'Did you just find the mass of aluminium or of Al₂O₃?') }
            ],
            wrongFeedback: q('Con đã đổi từ mol nhôm qua mol Al₂O₃ theo phương trình chưa?', 'Did you go from moles of aluminium to moles of Al₂O₃ using the equation?'),
            hint: q('Chừng này nhôm sinh ra bao nhiêu mol Al₂O₃? Mỗi mol chất đó nặng bao nhiêu gam?', 'How many moles of Al₂O₃ come from this aluminium? How heavy is one mole of it?'),
            explain: q('Số mol Al₂O₃: 0,8 · 2 : 4 = 0,4 mol. Khối lượng Al₂O₃: 0,4 · 102 = 40,8 g.',
              'Moles of Al₂O₃: 0.8 × 2 ÷ 4 = 0.4 mol. Mass of Al₂O₃: 0.4 × 102 = 40.8 g.')
          },
          {
            id: 'c8ok-p5', type: 'order', kind: 'explain',
            prompt: q('Con xếp năm chặng làm khung nhôm nhuộm ở nhà máy theo đúng thứ tự.',
              'Put these five factory stages of making a dyed aluminium frame in the right order.'),
            figure: { svg: figP5, alt: q('Năm ô số trống đánh số 1, 2, 3, 4, 5 nối với nhau bằng mũi tên.', 'Five empty numbered boxes 1, 2, 3, 4, 5 joined by arrows.') },
            items: [
              { text: q('Rửa sạch dầu mỡ trên thanh nhôm', 'Wash oil and grease off the aluminium bar') },
              { text: q('Cho dòng điện chạy qua để lớp oxide dày lên', 'Pass electric current to thicken the oxide layer') },
              { text: q('Nhúng thanh nhôm vô bể màu', 'Dip the aluminium bar into the dye bath') },
              { text: q('Ngâm nước gần sôi cho miệng lỗ khép', 'Soak in near-boiling water to seal pore mouths') },
              { text: q('Lau khô, đóng gói giao thợ', 'Dry and pack for delivery to builders') }
            ],
            wrongFeedback: q('Chưa đúng trình tự. Con tìm xem chặng nào phải xảy ra rồi thì chặng kia mới bắt đầu được?', 'Not the right order yet. Which stage must happen before another can begin?'),
            hint: q('Màu chỉ chui vô được khi mặt nhôm đã có sẵn thứ gì?', 'What must the aluminium surface already have before dye can get in?'),
            explain: q('Nhà máy rửa sạch dầu mỡ trước, cho dòng điện làm dày lớp oxide có lỗ, nhúng vô bể màu cho hạt màu vô lỗ, ngâm nước gần sôi khép miệng lỗ, cuối cùng lau khô đóng gói.',
              'Factories wash off grease first, thicken the porous oxide with current, dip in dye, seal pores in near-boiling water, and finally dry and pack.')
          },
          mc('c8ok-p6', 'real-world',
            q('Bảng 4 kiểu phủ cửa sổ gần biển giả sử (dày 6 tới 27 µm; giá 31 tới 94 nghìn đồng/m). Cần dày ít nhất 20 µm và giá nhiều nhất 60 nghìn đồng/m. Chọn kiểu nào?',
              'Table of 4 supposed coastal window coatings (thickness 6 to 27 µm; price 31 to 94 thousand VND per metre). Need at least 20 µm and at most 60 thousand VND/m. Which fits?'),
            [
              [q('Kiểu A vì lớp oxide dày 27 µm là lớn nhất bảng nên bỏ qua mức giá', 'Type A because 27 µm is thickest in the table, ignoring the price cap'),
                q('Kiểu A dày nhất bảng, còn cột giá thì sao?', 'Type A is the thickest, but what does the price column say?')],
              [q('Kiểu B vì giá 31 nghìn đồng mỗi mét là rẻ nhất bảng', 'Type B because 31 thousand VND/m is the cheapest price'),
                q('Kiểu B rẻ nhất bảng, còn cột bề dày thì sao?', 'Type B is the cheapest, but what does the thickness column say?')],
              [q('Kiểu C vì dày 23 µm, giá 52 nghìn đồng, đạt cả hai yêu cầu', 'Type C: 23 µm thick and 52 thousand VND/m fit both limits'),
                q('Kiểu C vừa đạt từ 20 µm trở lên (23 µm) vừa không vượt quá 60 nghìn đồng mỗi mét (52).', 'Type C meets at least 20 µm (23 µm) and stays under 60 thousand VND/m (52).'), true],
              [q('Kiểu D vì hai số 17 µm và 68 nghìn đồng mỗi mét nằm ở khoảng giữa', 'Type D because 17 µm and 68 thousand VND/m sit near the middle'),
                q('Con đặt từng số của kiểu D cạnh mức cần, số nào đạt?', 'Put each number for Type D beside what is needed. Which one passes?')]
            ],
            q('Kiểu A giá 94 nghìn đồng, quá mức 60. Kiểu B chỉ dày 6 µm, chưa tới 20 µm. Kiểu D trượt cả hai. Chỉ kiểu C đạt cả hai điều kiện.', 'Type A costs 94 thousand VND, over the 60 limit. Type B is only 6 µm, short of 20 µm. Type D misses both. Only Type C meets both.'),
            { svg: figP6, alt: q('Bảng bốn kiểu phủ giả sử: A 27 µm giá 94; B 6 µm giá 31; C 23 µm giá 52; D 17 µm giá 68 nghìn đồng mỗi mét.', 'Table of four supposed coatings: A 27 µm price 94; B 6 µm price 31; C 23 µm price 52; D 17 µm price 68 thousand VND/m.') })
        ]
      },
      apply: {
        intro: q('Ba tình huống về lô nhôm phai màu, thử phai ngoài nắng và an toàn tại nhà. Các tình huống đều là giả sử.',
          'Three situations about fading aluminium, sunlight testing, and home safety. All situations are made up.'),
        questions: [
          mc('c8ok-a1', 'real-world',
            q('Giả sử tuần này lô nhôm màu nào lau khăn ướt cũng phai; nhôm, điện, số phút, thuốc màu y tuần trước, chỉ bộ đun bể cuối hư làm nước chỉ hơi ấm. Nghi gì và kiểm sao?',
              'Suppose this week’s dyed batch wipes off with a wet cloth; aluminium, current, time and dye match last week, only the final tank heater broke so water is lukewarm. Suspect and test?'),
            [
              [q('Nghi miệng lỗ chưa khép nên màu trôi; lấy 6 miếng cùng lô: 3 miếng ngâm nước gần sôi, 3 miếng ngâm nước hơi ấm cùng số phút, lau khăn ướt 50 lần so màu', 'Unsealed pores: take 6 batch pieces—3 in near-boiling vs 3 in lukewarm water, equal minutes, wipe 50 times'),
                q('Kiểm đúng nhiệt độ nước khép lỗ trên cùng lô, giữ bằng số phút và 50 lần lau khăn ướt sẽ tìm đúng nguyên nhân.', 'Testing water temperature on the same batch with equal soak minutes and 50 wet wipes isolates the cause cleanly.'), true],
              [q('Nghi thuốc màu đã hết hạn; pha mẻ thuốc màu mới hoàn toàn rồi ngâm toàn bộ lô tuần sau gấp đôi số phút mà không cần giữ mẫu đối chứng', 'Suspect expired dye; mix a whole new dye bath and dip next week’s entire batch twice as long with no control samples'),
                q('Đề nói thuốc màu tuần này so với tuần trước ra sao?', 'What does the question say about this week’s dye compared with last week’s?')],
              [q('Nghi dòng điện bị yếu; tăng mạnh dòng điện lên gấp đôi cho cả dây chuyền rồi nhìn bằng mắt một thanh bất kì xem màu có đậm hơn không', 'Suspect weak current; double the line’s current and eyeball one random bar to see if it looks darker'),
                q('Đề nói dòng điện ra sao? Nhìn một thanh thôi có đủ để kết luận không?', 'What does the question say about the current? Is looking at one bar enough to decide?')],
              [q('Nghi tấm nhôm tuần này đổi loại; gửi mẫu nhôm đi cân khối lượng rồi lấy khăn khô chà mạnh một miếng duy nhất để xem có trầy không', 'Suspect different aluminium stock; weigh a sample and rub one piece with a dry cloth for scratches'),
                q('Nhôm tuần này có khác tuần trước không? Chà khăn khô có giống lỗi phai khi lau khăn ướt không?', 'Is this week’s aluminium different? Does a dry rub copy the fading seen with a wet cloth?')]
            ],
            q('Chỉ có nhiệt độ nước ở chặng khép lỗ bị giảm nên miệng lỗ chưa khép kín. So 3 miếng ngâm nước gần sôi với 3 miếng ngâm nước hơi ấm cùng lô, cùng phút và lau khăn ướt 50 lần sẽ kiểm đúng nguyên nhân.',
              'Only the sealing water cooled down, leaving pores unsealed. Comparing 3 pieces in near-boiling water vs 3 in lukewarm water for equal minutes and 50 wet wipes tests the cause cleanly.'),
            { svg: figA1, alt: q('Thanh nhôm vàng đồng đặt trên khăn trắng có vết màu phai, cạnh khung dấu hỏi.', 'A bronze aluminium bar above a white cloth stained with faded dye, beside a question mark box.') }),
          mc('c8ok-a2', 'real-world',
            q('Giả sử muốn biết nhôm nhuộm đỏ hay nhôm nhuộm đen phai chậm hơn ngoài nắng. Cách so nào công bằng nhất?',
              'Suppose you want to know whether red or black dyed aluminium fades more slowly in sunlight. Which comparison is fairest?'),
            [
              [q('Treo 1 miếng đỏ ở ban công hướng nắng gắt và 1 miếng đen dưới mái hiên râm trong một tháng rồi nhìn bằng mắt', 'Hang 1 red piece on a sunny balcony and 1 black piece under a shady porch for a month, then eyeball them'),
                q('Ban công và mái hiên có nắng như nhau không?', 'Do the balcony and the porch get the same sun?')],
              [q('Lấy 5 miếng đỏ có lớp oxide dày 25 µm và 5 miếng đen dày 6 µm treo chung ngoài sân trong ba tuần', 'Hang 5 red pieces with 25 µm oxide and 5 black pieces with 6 µm oxide together outdoors for three weeks'),
                q('Ngoài màu, hai nhóm miếng nhôm còn khác nhau thứ gì?', 'Besides colour, what else differs between the two groups?')],
              [q('Treo 3 miếng đỏ ngoài nắng hai tuần, sau đó cất đi rồi mới treo 3 miếng đen hai tuần kế tiếp', 'Hang 3 red pieces outside for two weeks, then put them away and hang 3 black pieces the next two weeks'),
                q('Hai đợt treo có chắc nắng mưa giống nhau không?', 'Can you be sure both periods had the same sun and rain?')],
              [q('Mỗi màu 5 miếng cùng bề dày oxide, treo cùng chỗ cùng số tuần, mỗi màu giữ 1 miếng trong tối đối chiếu', '5 pieces per colour with equal oxide thickness, hung together in the same spot, 1 each kept dark'),
                q('Giữ giống bề dày oxide, chỗ treo, số tuần, lặp 5 miếng và có mẫu trong tối đối chiếu là công bằng nhất.', 'Matching oxide thickness, spot, duration, 5 replicates and a dark control gives the fairest test.'), true]
            ],
            q('Muốn so công bằng giữa màu đỏ và màu đen, cần mỗi màu 5 miếng có lớp oxide dày như nhau, treo cùng chỗ cùng số tuần, và mỗi màu giữ 1 miếng trong tối để đối chiếu độ phai.',
              'A fair comparison uses 5 pieces per colour with equal oxide thickness hung together for equal weeks, plus 1 piece of each kept in the dark as a reference.'),
            { svg: figA2, alt: q('Một miếng nhôm đỏ và một miếng nhôm đen dưới biểu tượng mặt trời, cạnh khung dấu hỏi.', 'A red and a black aluminium piece beneath a sun icon, beside a question mark box.') }),
          {
            id: 'c8ok-a3', type: 'open', kind: 'explain',
            prompt: q('Chị họ coi trên mạng thấy người ta tự nhuộm móc khoá nhôm, rủ con lấy acid và cục sạc ra làm trong bếp. Con nói gì và làm gì ngay lúc đó?',
              'Your cousin saw DIY aluminium dyeing online and invites you to use acid and a charger in the kitchen. What do you say and do right away?'),
            figure: { svg: figA3, alt: q('Khung trung tính vẽ lọ chất lỏng đặt cạnh cục sạc có dây dẫn trong phòng, cạnh khung dấu hỏi.', 'Neutral frame showing a bottle beside a wired charger indoors, next to a question mark box.') },
            points: [
              q('Từ chối làm ngay, vì acid ăn da, hại mắt và thêm dòng điện rất nguy hiểm.', 'Refuse right away because acid burns skin and eyes and electricity adds danger.'),
              q('Rủ chị báo người lớn cất gọn chai acid, không mở hay pha trong bếp.', 'Ask your cousin to tell an adult to put the acid away, never open it in the kitchen.'),
              q('Gợi ý muốn có móc khoá màu thì mua loại làm sẵn ở tiệm cho an toàn.', 'Suggest buying a ready-made coloured keyring from a shop instead for safety.')
            ],
            model: q('Mình nói không làm đâu: acid dính da hay mắt thì bị phỏng nặng, lại thêm cục sạc có điện dễ bị giật. Mình rủ chị đi báo người lớn cất chai acid liền. Thích móc khoá màu thì hai đứa mình ra tiệm mua cái làm sẵn.', 'I say no: acid badly burns skin and eyes, and a charger adds a risk of electric shock. I ask my cousin to come with me and tell an adult to lock the acid away. If we want a coloured keyring, we can buy a ready-made one.'),
            explain: q('Câu trả lời tốt gồm ba ý: kiên quyết không làm vì acid ăn da hại mắt và có điện; rủ chị báo người lớn cất acid đi; muốn có móc khoá màu thì mua cái làm sẵn.',
              'A strong answer includes three actions: refuse due to acid burns and electrical danger; tell an adult to store the acid; buy a ready-made coloured keyring.')
          }
        ],
        mission: q('Nhiệm vụ ở nhà (chỉ dùng nước màu vẽ): lấy một miếng vải bông trắng và một miếng ni lông trắng cỡ bằng nhau. Nhỏ lên mỗi miếng 3 giọt nước màu vẽ, chờ 5 phút rồi xả dưới vòi nước trong 10 giây. Làm 3 lần, chấm điểm màu còn lại từ 0 tới 3 và kẻ bảng. Viết 2 câu: miếng nào giữ màu hơn, và miếng đó giống lớp nào trên khung nhôm.',
          'At-home task (use watercolour paint only): take a white cotton cloth piece and a white plastic sheet of the same size. Put 3 drops of watercolour on each, wait 5 min, then rinse under a tap for 10 s. Repeat 3 times, score remaining colour from 0 to 3 in a table, and write 2 sentences: which kept more colour, and which layer on an aluminium frame it resembles.')
      },
      review: {
        cards: [
          { id: 'c8ok-r1', front: q('Vì sao mặt nhôm không bị gỉ nát như sắt dù nhôm phản ứng rất nhanh với oxygen?', 'Why does aluminium not rust away like iron even though it reacts fast with oxygen?'),
            back: q('Nhôm gặp oxygen tạo ngay lớp Al₂O₃ rất mỏng (2,5 tới 10 nm), trong suốt, khít và bám chặt nên che phần nhôm bên trong, khác gỉ sắt xốp dễ bong.', 'Aluminium meets oxygen to form a very thin (2.5 to 10 nm), tight, clinging Al₂O₃ skin that shields the metal inside, unlike flaky iron rust.') },
          { id: 'c8ok-r2', front: q('Nhà máy đưa màu vô thanh nhôm bằng các bước chính nào?', 'What are the main factory steps to put colour into an aluminium bar?'),
            back: q('Cho dòng điện chạy qua nhôm trong bể acid loãng để lớp oxide dày lên (5 tới 30 µm) có nhiều lỗ li ti, nhúng vô bể màu, rồi ngâm nước gần sôi 15 tới 20 phút để khép miệng lỗ.', 'Pass current in dilute acid to grow a thicker porous oxide (5 to 30 µm), dip in dye, then soak in near-boiling water for 15 to 20 min to seal the pores.') },
          { id: 'c8ok-r3', front: q('Vì sao khung nhôm nhuộm không bong từng mảng như cửa sắt sơn?', 'Why does a dyed aluminium frame not peel in flakes like painted iron?'),
            back: q('Hạt màu nằm bên trong các lỗ của lớp oxide mọc ra từ chính mặt nhôm và đã khép miệng, còn sơn chỉ là lớp phủ đắp thêm bên ngoài.', 'Dye particles sit inside sealed pores of an oxide layer grown from the aluminium itself, whereas paint is an outer coat laid on top.') },
          { id: 'c8ok-r4', front: q('Từ 4Al + 3O₂ → 2Al₂O₃, biết số mol Al thì tìm khối lượng Al₂O₃ thế nào?', 'From 4Al + 3O₂ → 2Al₂O₃, how do you find the mass of Al₂O₃ from moles of Al?'),
            back: q('Dùng tỉ lệ 4 mol Al tạo 2 mol Al₂O₃ (tức số mol Al₂O₃ bằng một nửa số mol Al), rồi nhân số mol Al₂O₃ với khối lượng mol M của Al₂O₃.', 'Use the 4 mol Al to 2 mol Al₂O₃ ratio (moles of Al₂O₃ equal half the moles of Al), then multiply by the molar mass M of Al₂O₃.') },
          { id: 'c8ok-r5', front: q('Cần nhớ quy tắc an toàn nào trước lời rủ tự nhuộm nhôm bằng acid?', 'What safety rule must you remember if invited to dye aluminium with acid?'),
            back: q('Đừng tự nhuộm nhôm: acid ăn da, hại mắt. Lỡ dính: rửa nước sạch ít nhất 15 phút, kêu người lớn, gọi 115 hoặc 113.', 'Never dye aluminium yourself: acid burns skin and eyes. If splashed: rinse with clean water at least 15 min, tell an adult, call 115 or 113.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
