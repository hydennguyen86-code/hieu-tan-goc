/* Lesson: c8-sea-magnesium — Kim loại nhẹ lấy từ nước biển: vôi vỏ hàu giúp được chuyện gì? /
 * A light metal from seawater: what does oyster-shell lime do?:
 * Trong nước biển, magnesium nằm ở dạng muối tan như MgCl₂ nên mắt thường không thấy. Ngày xưa có
 * nhà máy nung vỏ hàu lấy vôi sống CaO; gặp nước thành base Ca(OH)₂. Base này gặp muối magnesium
 * trong nước biển: MgCl₂ + Ca(OH)₂ → Mg(OH)₂ + CaCl₂. Mg(OH)₂ hầu như không tan nên hiện ra thành
 * chất rắn trắng (kết tủa), lắng xuống đáy bể. Gạn lấy chất rắn đó, cho tác dụng với hydrochloric
 * acid để thu lại muối MgCl₂ sạch, đậm đặc, rồi làm nóng chảy và cho dòng điện chạy qua mới tách
 * được kim loại magnesium.
 *
 * Kĩ năng đo:
 * - c8-dv-why: c8dv-c1 c8dv-p1 c8dv-p2 c8dv-p3 c8dv-a1
 * - c8-dv-act: c8dv-c2 c8dv-p4 c8dv-p5 c8dv-p6 c8dv-a2 c8dv-a3
 *
 * Nguồn tham khảo (ngày đọc 2026-12-31; các mục ghi [trích] chỉ đọc đoạn trích đã kiểm chứng; bỏ
 * tiền tố giao thức trên liên kết ngoài YouTube theo quy định công cụ):
 * - Hội Hoá học Hoa Kỳ (ACS), www.acs.org/education/whatischemistry/landmarks/magnesium-extraction.html
 *   [đọc]: nung vỏ hàu lấy vôi, trộn với nước biển ra Mg(OH)₂ rắn lắng trong bể, dùng hydrochloric
 *   acid ra MgCl₂ rồi điện phân nóng chảy; hơn 800 tấn nước biển cho 1 tấn magnesium; khối lượng
 *   riêng chừng hai phần ba nhôm.
 * - Cục Khảo sát Địa chất Hoa Kỳ (USGS) 2001, pubs.usgs.gov/of/2001/of01-341/of01-341.pdf [trích]:
 *   nước biển chứa chừng 0,13% magnesium (~1 300 mg/L); khối lượng riêng 1,738 g/cm³ (~1,74 g/cm³);
 *   dùng làm vỏ máy chụp hình, điện thoại, máy tính.
 * - An toàn: medlineplus.gov/ency/article/002492.htm (rửa nước sạch ít nhất 15 phút khi hoá chất
 *   dính da, mắt) và QĐ 1166/QĐ-TTg (gọi 115 hoặc 113).
 * - Video kiểm chứng 2027-01-02: CYME DECODE (https://www.youtube.com/watch?v=HXlrRjaRaw4) và
 *   Freesciencelessons (https://www.youtube.com/watch?v=dBvpd9RhX8E).
 *
 * Quy ước số liệu: thí nghiệm hai cốc ở c8dv-c1, 5 bình thử lượng vôi ở c8dv-c2, tình huống sau
 * trận lũ ở c8dv-p3, bể 200 lít ở c8dv-p4, bảng bốn loại vôi A–D ở c8dv-p6, mấy bao vôi để hở ở
 * c8dv-a1, so nước ấm và lạnh ở c8dv-a2 và các ca trò 1 đều là giả sử (ghi rõ trên màn hình). */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card, D = KL.widgets['c8-sea-magnesium/lab'].model.draw;
  var path = D.path, rect = D.rect, dot = D.dot, oval = D.oval,
    tank = D.tank, limeGrains = D.limeGrains, oysterShell = D.oysterShell, mgBar = D.mgBar;

  var INK = '#0f172a', RED = '#dc2626', BLUE = '#1d4ed8', GREEN = '#15803d', LINE = '#334155',
    SURF = '#0284c7', AMBER = '#d97706', SLATE = '#64748b',
    SKY = '#e0f2fe', WATER = '#bae6fd', SILVER = '#cbd5e1';

  function nbVi(s) {
    return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')
      .replace(/(\d) (cm³|g\/cm³|g\/mol|mg|kg|g|lít|L|mol|tấn|câu|bình|cốc|giờ|lần|tháng|phút|chai)(?![a-zà-ỹ²³])/g, '$1\u00a0$2');
  }
  function nbEn(s) {
    return s.replace(/(\d) (cm³|g\/cm³|g\/mol|mg|kg|g|litres?|L|mol|tonnes?|tons?|cases?|beakers?|cups?|hours?|times?|months?|minutes?|bottles?|sentences?)(?![a-z²³])/g, '$1\u00a0$2');
  }
  function q(vi, en) { return { vi: nbVi(vi), en: nbEn(en) }; }
  function lab(x, y, vi, en, fill, anchor, size) {
    return S.t(x, y, nbVi(vi), nbEn(en), { size: size || 22, weight: 700, fill: fill || INK, anchor: anchor });
  }
  function same(x, y, s, fill, size) {
    var v = nbVi(s);
    return S.t(x, y, v, v, { size: size || 22, weight: 800, fill: fill || INK });
  }
  function go(x1, y1, x2, y2, c, w) { return S.arrow(x1, y1, x2, y2, c || SURF, w || 5); }

  function beaker(x, y, w, hh, fill, opts) {
    opts = opts || {};
    var s = rect(x + 3, y + 14, w - 6, hh - 16, fill || WATER, null, 0, 0) +
      path('M' + (x + 3) + ',' + (y + 14) + ' H' + (x + w - 3), SURF, 1.8);
    if (opts.cloudy) {
      s += rect(x + 4, y + 16, w - 8, hh - 20, '#f1f5f9', null, 0, 0, ' opacity="0.72"') +
        rect(x + 4, y + hh - 16, w - 8, 12, '#ffffff', LINE, 1.8, 3);
    }
    if (opts.dots) {
      s += dot(x + 16, y + 32, 2.8, opts.dotCol || GREEN) +
        dot(x + w - 18, y + 36, 2.8, opts.dotCol || GREEN) +
        dot(x + Math.round(w / 2), y + 50, 2.8, opts.dotCol || GREEN);
    }
    s += path('M' + x + ',' + y + ' V' + (y + hh) + ' H' + (x + w) + ' V' + y, LINE, 3.2);
    return s;
  }

  /* ---------- hook figure: clear seawater glass + arrow -> camera frame ? ---------- */
  var figHook = card(
    rect(16, 20, 154, 148, '#f8fafc', '#cbd5e1', 1.8, 10) +
    beaker(54, 48, 78, 96, WATER, { dots: true }) +
    go(176, 94, 218, 94, SURF, 5) +
    rect(226, 20, 158, 148, '#f8fafc', SLATE, 2, 10, ' stroke-dasharray="6 4"') +
    rect(252, 58, 106, 68, SILVER, LINE, 2.2, 8) +
    dot(305, 92, 20, '#f8fafc', LINE) +
    same(305, 100, '?', RED, 26) +
    lab(100, 202, 'nước biển', 'seawater', BLUE) +
    lab(305, 202, 'ra kim loại?', 'into metal?', RED),
    236
  );

  /* ---------- learning chain 1: dissolved MgCl2, oyster shell -> CaO -> Ca(OH)2, reaction, solid Mg(OH)2 ---------- */
  var figSalt = card(
    rect(16, 20, 368, 148, '#f8fafc', '#cbd5e1', 1.8, 10) +
    tank(110, 44, 180, 106, { waterFrac: 0.74, saltDots: true, saltCols: 5 }) +
    lab(200, 206, 'MgCl₂ tan đều trong nước', 'MgCl₂ dissolved in water', GREEN),
    244
  );

  var figShell = card(
    rect(16, 20, 368, 148, '#f8fafc', '#cbd5e1', 1.8, 10) +
    oysterShell(76, 94, 1.05) +
    go(122, 94, 158, 94, AMBER, 4.5) +
    rect(166, 62, 68, 64, '#ffffff', SLATE, 2, 8) +
    limeGrains(200, 94, 6) +
    go(242, 94, 278, 94, SURF, 4.5) +
    tank(286, 54, 82, 82, { waterFrac: 0.72, waterColor: SKY }) +
    lab(76, 206, 'vỏ hàu', 'shells', LINE) +
    lab(200, 206, 'CaO', 'CaO', AMBER) +
    lab(326, 206, 'Ca(OH)₂', 'Ca(OH)₂', BLUE),
    244
  );

  var figReact = card(
    rect(16, 18, 368, 148, '#f8fafc', '#cbd5e1', 1.8, 10) +
    tank(112, 42, 176, 108, { waterFrac: 0.72, saltDots: true, solidH: 26 }) +
    limeGrains(200, 30, 6) +
    go(200, 64, 200, 104, BLUE, 4) +
    lab(200, 202, 'MgCl₂ + Ca(OH)₂', 'MgCl₂ + Ca(OH)₂', BLUE),
    240
  );

  var figSolid = card(
    rect(16, 20, 168, 148, '#f8fafc', '#cbd5e1', 1.8, 10) +
    tank(40, 44, 120, 106, { waterFrac: 0.74, saltDots: true, saltCols: 3 }) +
    go(190, 94, 212, 94, SURF, 4.5) +
    rect(216, 20, 168, 148, '#f8fafc', '#cbd5e1', 1.8, 10) +
    tank(240, 44, 120, 106, { waterFrac: 0.74, solidH: 28 }) +
    lab(100, 206, 'muối tan', 'dissolved', GREEN) +
    lab(300, 206, 'kết tủa trắng', 'white solid', LINE),
    244
  );

  /* ---------- learning chain 2: acid -> clean MgCl2, electrolysis -> Mg bar, real numbers ---------- */
  var figAcid = card(
    rect(16, 20, 368, 148, '#f8fafc', '#cbd5e1', 1.8, 10) +
    tank(34, 52, 114, 96, { waterFrac: 0.25, solidH: 28 }) +
    go(160, 100, 224, 100, AMBER, 4.5) +
    lab(192, 76, '+ HCl', '+ HCl', AMBER) +
    tank(238, 52, 126, 96, { waterFrac: 0.74, saltDots: true, saltCols: 4 }) +
    lab(92, 206, 'Mg(OH)₂', 'Mg(OH)₂', LINE) +
    lab(302, 206, 'MgCl₂ sạch', 'clean MgCl₂', GREEN),
    244
  );

  var figMetal = card(
    rect(16, 20, 368, 148, '#f8fafc', '#cbd5e1', 1.8, 10) +
    tank(34, 52, 116, 96, { waterFrac: 0.72, waterColor: '#fef3c7' }) +
    path('M68,36 V88 M116,36 V88', LINE, 4) +
    go(164, 100, 222, 100, BLUE, 4.5) +
    mgBar(304, 102, 116, 46) +
    lab(92, 206, 'dòng điện', 'electricity', AMBER) +
    lab(304, 206, 'thỏi Mg bạc', 'silver Mg bar', LINE),
    244
  );

  /* figRealNum: exact geometry required by prompt (box1 y=62 h=58 text y=86; box2 y=132 h=58 text y=154; card h=208) */
  var figRealNum = card(
    lab(200, 34, 'Số liệu thật', 'Real numbers', BLUE) +
    rect(16, 62, 368, 58, '#eff6ff', BLUE, 2, 10) +
    lab(200, 86, '> 800 tấn → 1 tấn Mg', '> 800 t → 1 t Mg', INK) +
    rect(16, 132, 368, 58, '#f1f5f9', LINE, 2, 10) +
    lab(200, 154, '1,74 g/cm³ (2/3 nhôm)', '1.74 g/cm³ (2/3 Al)', INK),
    208
  );

  /* ---------- summary map ---------- */
  var figSummary = card(
    rect(16, 16, 168, 104, '#f8fafc', '#cbd5e1', 1.8, 10) +
    tank(44, 30, 112, 78, { waterFrac: 0.72, saltDots: true, solidH: 20 }) +
    rect(216, 16, 168, 104, '#f8fafc', '#cbd5e1', 1.8, 10) +
    mgBar(300, 68, 108, 42) +
    path('M200,132 V256', '#cbd5e1', 2) +
    lab(100, 162, 'ra Mg(OH)₂', 'to Mg(OH)₂', BLUE) +
    lab(300, 162, 'HCl → MgCl₂', 'HCl → MgCl₂', AMBER) +
    lab(100, 222, 'ra thỏi Mg', 'to Mg bar', LINE) +
    lab(300, 222, '1,74 g/cm³', '1.74 g/cm³', GREEN),
    264
  );

  /* ---------- question figures (STRICTLY NEUTRAL: NO #dcfce7/#16a34a, ONE '?' at end) ---------- */
  /* figC1: beaker 1 filtered seawater (cloudy) vs beaker 2 pure NaCl (clear) + ? */
  var figC1 = card(
    rect(16, 20, 214, 144, '#f8fafc', LINE, 2, 10) +
    beaker(32, 54, 76, 86, WATER, { cloudy: true }) +
    beaker(136, 54, 76, 86, SKY, {}) +
    same(70, 46, 'A', BLUE, 22) +
    same(174, 46, 'B', BLUE, 22) +
    rect(246, 36, 136, 112, '#f8fafc', SLATE, 2, 12, ' stroke-dasharray="6 4"') +
    same(314, 104, '?', RED, 38) +
    lab(200, 204, 'cốc A đục, B trong: vì sao?', 'cup A cloudy, B clear: why?', BLUE),
    244
  );

  /* figC2: 5 flasks testing lime amount alone -> ? */
  var figC2 = card(
    rect(16, 20, 214, 144, '#f8fafc', LINE, 2, 10) +
    beaker(26, 62, 34, 78, WATER, {}) +
    beaker(66, 62, 34, 78, WATER, {}) +
    beaker(106, 62, 34, 78, WATER, {}) +
    beaker(146, 62, 34, 78, WATER, {}) +
    beaker(186, 62, 34, 78, WATER, {}) +
    dot(43, 46, 2.5, '#ffffff', SLATE) +
    dot(83, 46, 3.2, '#ffffff', SLATE) +
    dot(123, 46, 4, '#ffffff', SLATE) +
    dot(163, 46, 4.8, '#ffffff', SLATE) +
    dot(203, 46, 5.5, '#ffffff', SLATE) +
    rect(246, 36, 136, 112, '#f8fafc', SLATE, 2, 12, ' stroke-dasharray="6 4"') +
    same(314, 104, '?', RED, 38) +
    lab(200, 204, 'thử riêng lượng vôi thế nào?', 'how to test lime alone?', BLUE),
    244
  );

  /* figP1 (connect): two clear beakers mixing -> solid settles + ? */
  var figP1 = card(
    rect(16, 20, 214, 144, '#ffffff', LINE, 2, 10) +
    beaker(30, 56, 52, 78, SKY, {}) +
    same(98, 98, '+', BLUE, 22) +
    beaker(114, 56, 52, 78, WATER, {}) +
    go(174, 96, 216, 96, SURF, 4) +
    rect(246, 36, 136, 112, '#f8fafc', SLATE, 2, 12, ' stroke-dasharray="6 4"') +
    same(314, 104, '?', RED, 38) +
    lab(200, 204, 'chuyện nào sinh kết tủa?', 'which forms a solid?', BLUE),
    244
  );

  /* figP2 (find-error): tank with lime added and white layer at bottom + ? */
  var figP2 = card(
    rect(16, 20, 214, 144, '#ffffff', LINE, 2, 10) +
    tank(52, 46, 142, 102, { waterFrac: 0.72, solidH: 24 }) +
    limeGrains(123, 34, 5) +
    rect(246, 36, 136, 112, '#f8fafc', SLATE, 2, 12, ' stroke-dasharray="6 4"') +
    same(314, 104, '?', RED, 38) +
    lab(200, 204, 'bạn Khôi nói sai chỗ nào?', 'where is Khoi wrong?', RED),
    244
  );

  /* figP3 (what-if): freshwater river flowing into seawater intake pipe + ? */
  var figP3 = card(
    rect(16, 20, 214, 144, SKY, LINE, 2, 10) +
    rect(18, 92, 210, 70, WATER, null, 0, 0) +
    go(28, 72, 104, 112, BLUE, 4.5) +
    rect(134, 108, 84, 24, '#94a3b8', LINE, 2, 4) +
    rect(246, 36, 136, 112, '#f8fafc', SLATE, 2, 12, ' stroke-dasharray="6 4"') +
    same(314, 104, '?', RED, 38) +
    lab(200, 204, 'nước ngọt tràn ra: chất rắn?', 'freshwater floods in: solid?', RED),
    244
  );

  /* figP4 (numeric): 3 data tiles + ? box, ZERO answers or intermediates (10, 240, 580, 1.2, 58) */
  var figP4 = card(
    rect(12, 18, 178, 62, '#e0f2fe', SURF, 2, 10) +
    lab(101, 44, '0,05 mol/L', '0.05 mol/L', BLUE) +
    rect(210, 18, 178, 62, '#eff6ff', BLUE, 2, 10) +
    lab(299, 44, '200 L nước', '200 L water', BLUE) +
    rect(12, 94, 178, 62, '#f1f5f9', LINE, 2, 10) +
    lab(101, 120, 'M(Mg) = 24', 'M(Mg) = 24', INK) +
    rect(210, 94, 178, 62, '#f8fafc', SLATE, 2, 10, ' stroke-dasharray="6 4"') +
    same(299, 132, '?', RED, 32) +
    lab(200, 202, 'thu được bao nhiêu gam Mg?', 'how many grams of Mg?', RED),
    240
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

  /* figP6 (table): 4 supposed lime types A-D, ALL rows neutral white */
  var figP6 = (function () {
    var rows = [
      ['A', '93%', '64'],
      ['B', '41%', '3'],
      ['C', '88%', '11'],
      ['D', '67%', '38']
    ];
    var s = lab(56, 28, 'Loại', 'Type', INK) +
      lab(190, 28, 'Tách Mg', 'Mg out', BLUE) +
      lab(326, 28, 'Bùn (kg)', 'Mud (kg)', AMBER) +
      path('M4,60 H396', SLATE, 2);
    rows.forEach(function (r, i) {
      var y0 = 66 + 62 * i;
      s += rect(4, y0, 392, 58, '#ffffff', '#cbd5e1', 1.4, 6, ' class="lime-row"') +
        same(56, y0 + 37, r[0], INK) +
        same(190, y0 + 37, r[1], BLUE) +
        same(326, y0 + 37, r[2], INK);
    });
    return card(s + lab(200, 338, 'loại nào đạt cả hai mức?', 'which type meets both?', BLUE), 378);
  })();

  /* figA1: open damp lime sack outdoors + tank giving less solid + ? */
  var figA1 = card(
    rect(16, 20, 214, 144, '#f8fafc', LINE, 2, 10) +
    path('M48,144 L56,74 H116 L124,144 Z', LINE, 2.2, '#e2e8f0') +
    path('M56,74 Q86,60 116,74', SLATE, 2, '#ffffff') +
    dot(68, 44, 3, SURF) + dot(96, 38, 3, SURF) + dot(112, 52, 3, SURF) +
    tank(142, 66, 74, 78, { waterFrac: 0.72, solidH: 10 }) +
    rect(246, 36, 136, 112, '#f8fafc', SLATE, 2, 12, ' stroke-dasharray="6 4"') +
    same(314, 104, '?', RED, 38) +
    lab(200, 204, 'nghi gì và kiểm thế nào?', 'what cause and check?', BLUE),
    244
  );

  /* figA2: warm vs cold water tank setup + ? */
  var figA2 = card(
    rect(16, 20, 214, 144, '#f8fafc', LINE, 2, 10) +
    beaker(34, 54, 74, 92, '#fef3c7', {}) +
    path('M123,28 V156', SLATE, 1.8, ' stroke-dasharray="4 3"') +
    beaker(140, 54, 74, 92, WATER, {}) +
    rect(246, 36, 136, 112, '#f8fafc', SLATE, 2, 12, ' stroke-dasharray="6 4"') +
    same(314, 104, '?', RED, 38) +
    lab(200, 204, 'so nước ấm và lạnh thế nào?', 'how to compare warm & cold?', BLUE),
    244
  );

  /* figA3 (open): STRICTLY NEUTRAL — white powder pile near building bricks + ? */
  var figA3 = card(
    rect(16, 20, 214, 144, '#f8fafc', LINE, 2, 10) +
    rect(34, 106, 46, 22, '#cbd5e1', LINE, 1.6, 2) +
    rect(34, 128, 46, 22, '#cbd5e1', LINE, 1.6, 2) +
    path('M96,150 Q148,86 206,150 Z', LINE, 2.2, '#ffffff') +
    rect(246, 36, 136, 112, '#f8fafc', SLATE, 2, 12, ' stroke-dasharray="6 4"') +
    same(314, 104, '?', RED, 38) +
    lab(200, 204, 'em định đổ nước: nói gì?', 'about to pour water: say?', BLUE),
    244
  );

  var altSalt = q('Bể khung xám chứa nước biển xanh nhạt với các chấm xanh lá biểu thị muối MgCl₂ tan đều.',
    'A grey tank of pale-blue seawater with green dots showing dissolved MgCl₂ salt.');
  var altShell = q('Vỏ hàu nung thành vôi sống CaO, rồi gặp nước thành Ca(OH)₂ trong bể.',
    'Oyster shells heated into quicklime CaO, then mixed with water to form Ca(OH)₂.');
  var altReact = q('Hạt vôi trắng rơi vào bể nước biển chứa MgCl₂, tạo lớp chất rắn trắng Mg(OH)₂ lắng ở đáy.',
    'White lime granules entering seawater with MgCl₂, forming a white solid Mg(OH)₂ layer on the floor.');
  var altMetal = q('Muối MgCl₂ nóng chảy có hai điện cực tạo ra thỏi kim loại magnesium màu bạc.',
    'Molten MgCl₂ with two electrodes producing a silver magnesium metal bar.');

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
    id: 'c8-sea-magnesium',
    version: 1,
    minutes: 30,
    summary: q('Bài mở rộng Base và Muối. Nước biển trong veo, làm sao tách được kim loại magnesium nhẹ?',
      'An extension on Bases and Salts. Seawater looks clear—how do we pull light magnesium metal out?'),
    terms: [
      q('muối', 'salt'),
      q('base', 'base'),
      q('acid', 'acid'),
      q('oxide base', 'basic oxide'),
      q('chất tan', 'soluble substance'),
      q('không tan', 'insoluble'),
      q('kết tủa', 'precipitate'),
      q('phương trình hoá học', 'chemical equation'),
      q('số mol', 'number of moles'),
      q('khối lượng mol', 'molar mass')
    ],
    videos: [
      { kind: 'video', lang: 'vi', source: 'CYME DECODE', verified: '2027-01-02', title: q('Magnesium: kim loại nhẹ có trong lá xanh và nước biển', 'Magnesium: the light metal in green leaves and seawater (in Vietnamese)'), url: 'https://www.youtube.com/watch?v=HXlrRjaRaw4' },
      { kind: 'video', lang: 'en', source: 'Freesciencelessons', verified: '2027-01-02', title: q('Muối kim loại gặp base: chất rắn nào hiện ra? (tiếng Anh)', 'Metal hydroxide precipitates'), url: 'https://www.youtube.com/watch?v=dBvpd9RhX8E' }
    ],
    steps: {
      hook: {
        scenario: q('Cậu Ba chỉ vỏ máy chụp hình: “Khung này bằng hợp kim **magnesium**, nhẹ hơn nhôm. Hồi xưa có nhà máy lấy kim loại này từ nước biển.” Con nhìn li nước biển trong veo, chẳng thấy miếng kim loại nào.',
          'Uncle Ba points at a camera body: “This **magnesium** alloy frame is lighter than aluminium. Old factories extracted it from seawater.” Yet a glass of seawater looks clear, with no metal in sight.'),
        prompt: q('Theo con, magnesium nằm ở đâu trong li nước biển trong veo đó?',
          'Where do you think the magnesium is hiding inside that clear glass of seawater?'),
        figure: { svg: figHook, alt: q('Cốc nước biển trong suốt có mũi tên chỉ sang khung máy chụp hình bạc mang dấu hỏi.',
          'A clear glass of seawater with an arrow pointing to a silver camera frame marked with a question mark.') },
        options: [
          { text: q('Nó nằm dưới dạng vụn kim loại nhỏ xíu nổi sát mặt nước', 'It floats near the top as tiny specks of solid metal') },
          { text: q('Nó nằm dưới dạng muối tan trong nước, như MgCl₂', 'It is dissolved in the water as a salt, such as MgCl₂') },
          { text: q('Nó chỉ xuất hiện khi nước biển bị đun sôi thật lâu', 'It only appears after seawater is boiled for a very long time') }
        ],
        answer: 1,
        reveal: q('Trong nước biển, magnesium không phải mảnh kim loại mà nằm ở dạng muối tan như MgCl₂ nên mắt không thấy. Nhờ dùng vôi vỏ hàu, người ta biến phần muối tan đó thành chất rắn trắng rồi mới tách ra kim loại.',
          'In seawater, magnesium is not metal flakes but a dissolved salt such as MgCl₂, so your eyes cannot see it. Using oyster-shell lime, workers turn that dissolved salt into a white solid and later extract the metal.')
      },
      explore: {
        intro: q('Các tình huống ở trò 1 đều là giả sử so với một bể nước biển có lượng vôi vừa đủ. Chọn câu, đoán trước rồi mới thấy kết quả; mỗi câu chỉ tính lần đoán đầu.',
          'Game 1 uses supposed cases compared with one sample tank of seawater and enough lime. Pick a case, guess first, then see the result; only your first guess counts.'),
        widget: 'c8-sea-magnesium/lab',
        tasks: [
          { id: 'c8dv-t1', auto: true, text: q('Mở Chất rắn trắng ít hơn hay nhiều hơn? Đoán đúng ngay lần đầu ở 4 câu.', 'Open Less or more white solid? Get 4 cases right on the first guess.') },
          { id: 'c8dv-t2', auto: true, text: q('Mở Nó thuộc nhóm nào? Đoán đúng ngay lần đầu ở 4 câu.', 'Open Which group is it in? Get 4 cases right on the first guess.') },
          { id: 'c8dv-t3', auto: false, text: q('Tự trả lời rồi đánh dấu: ở trò 1, thay đổi nào làm đổi lượng chất rắn trắng, thay đổi nào không?', 'Answer for yourself, then tick: in game 1, which changes alter the white solid, and which do not?') }
        ]
      },
      why: {
        blocks: [
          {
            type: 'chain',
            title: q('Vôi vỏ hàu kéo magnesium ra khỏi nước biển thế nào?', 'How does oyster-shell lime pull magnesium out of seawater?'),
            items: [
              { svg: figSalt, alt: altSalt,
                text: q('Nước biển chứa **muối** magnesium tan như MgCl₂ nên nhìn trong veo.', 'Seawater holds dissolved magnesium **salts** like MgCl₂, so it looks clear.') },
              { svg: figShell, alt: altShell,
                text: q('Nung vỏ hàu thu **oxide base** CaO; gặp nước thành **base** Ca(OH)₂.', 'Heating oyster shells gives **basic oxide** CaO; water turns it into **base** Ca(OH)₂.') },
              { svg: figReact, alt: altReact,
                text: q('**Phương trình hoá học**: MgCl₂ + Ca(OH)₂ → Mg(OH)₂ + CaCl₂.', '**Chemical equation**: MgCl₂ + Ca(OH)₂ → Mg(OH)₂ + CaCl₂.') },
              { svg: figSolid, alt: q('Bên trái là bể muối tan trong veo; bên phải là bể có lớp chất rắn trắng Mg(OH)₂ lắng ở đáy.', 'Left: clear tank of dissolved salt; right: tank with white solid Mg(OH)₂ settled at the bottom.'),
                text: q('Mg(OH)₂ hầu như **không tan**, hiện ra thành **kết tủa** (chất rắn không tan hiện ra trong dung dịch).', 'Mg(OH)₂ is nearly **insoluble**, forming a **precipitate** (an insoluble solid appearing in solution).') }
            ]
          },
          { type: 'callout', kind: 'myth', text: q('Nước biển trong veo thì chỉ có muối ăn? Không. Ngoài muối ăn còn nhiều muối khác tan trong đó, có cả muối magnesium.', 'Does clear seawater hold only table salt? No. Many other salts dissolve in it too, including magnesium salts.') },
          { type: 'callout', kind: 'myth', text: q('Hai chất lỏng trong suốt trộn lại thì vẫn trong suốt? Không. Nếu sinh ra chất không tan thì nước đục lên ngay.', 'Do two clear liquids always stay clear when mixed? No. If an insoluble product forms, the liquid turns cloudy.') },
          {
            type: 'check',
            question: mc('c8dv-c1', 'explain',
              q('Giả sử cốc A là nước biển đã lọc, cốc B là nước cất pha muối ăn NaCl. Thêm cùng lượng nước vôi: cốc A đục trắng, cốc B vẫn trong. Vì sao?',
                'Suppose cup A is filtered seawater and cup B is distilled water with pure NaCl. Adding equal limewater turns cup A white while cup B stays clear. Why?'),
              [
                [q('Nước cất quá sạch nên nước vôi trong không thể tan đều vào cốc B', 'Distilled water is too pure for clear limewater to mix evenly inside cup B'),
                  q('Nước vôi trong vốn là dung dịch trong nước; trộn hai chất lỏng cùng gốc nước có bị tách ra không?', 'Limewater is already dissolved in water; would mixing it with distilled water fail to blend?')],
                [q('Muối ăn NaCl tinh khiết đã phản ứng hết với nước vôi tạo thành nước sạch', 'Pure NaCl salt reacted completely with the limewater to form clean water'),
                  q('Nếu đã phản ứng hết thì chất mới nào phải hiện ra trong cốc B?', 'If it all reacted, what new substance should show up in cup B?')],
                [q('Cốc B không có muối magnesium nên NaCl gặp nước vôi không tạo chất rắn', 'Cup B has no magnesium salts, so NaCl with limewater makes no solid'),
                  q('Chỉ muối magnesium trong cốc A mới gặp Ca(OH)₂ tạo kết tủa trắng Mg(OH)₂; NaCl thì không.', 'Only magnesium salts in cup A react with Ca(OH)₂ to make white Mg(OH)₂; NaCl does not.'), true],
                [q('Cốc A đục trắng là do hạt cát mịn trong nước biển bị khuấy nổi lên', 'Cup A turned cloudy because fine sand grains from seawater were stirred up'),
                  q('Đề nói cốc A là nước biển đã lọc sạch rồi; vậy chất trắng mới hiện ra đến từ đâu?', 'The prompt says cup A was already filtered; so where did the new white solid come from?')]
              ],
              q('Cốc A có muối magnesium tan nên gặp nước vôi tạo chất rắn trắng Mg(OH)₂ làm nước đục. Cốc B chỉ có muối ăn NaCl nên không tạo chất không tan nào.',
                'Cup A holds dissolved magnesium salts that react with limewater to form white solid Mg(OH)₂. Cup B holds only NaCl, which forms no insoluble product.'),
              { svg: figC1, alt: q('Hai cốc ghi chữ A và B: cốc A đục trắng có lớp lắng, cốc B trong suốt, bên phải là khung dấu hỏi.', 'Two cups labelled A and B: cup A is cloudy with white solid, cup B is clear, beside a question mark box.') })
          },
          {
            type: 'chain',
            title: q('Từ chất rắn trắng tới thỏi kim loại nhẹ', 'From white solid to light metal bar'),
            items: [
              { svg: figAcid, alt: q('Chất rắn trắng Mg(OH)₂ cộng hydrochloric acid HCl tạo dung dịch muối MgCl₂ sạch.', 'White solid Mg(OH)₂ plus hydrochloric acid HCl yielding clean MgCl₂ solution.'),
                text: q('Gạn chất rắn Mg(OH)₂, cho tác dụng **acid** HCl để ra muối MgCl₂ sạch, đậm đặc.', 'Separate Mg(OH)₂ solid and add HCl **acid** to get clean, concentrated MgCl₂ salt.') },
              { svg: figMetal, alt: altMetal,
                text: q('Làm nóng chảy muối MgCl₂ rồi cho dòng điện chạy qua mới tách được kim loại magnesium.', 'Melt the MgCl₂ salt and pass an electric current through it to obtain magnesium metal.') },
              { svg: figRealNum, alt: q('Hai khung số liệu thật: hơn 800 tấn nước biển cho 1 tấn Mg; khối lượng riêng 1,74 g/cm³, khoảng hai phần ba nhôm.', 'Two real-number boxes: over 800 tonnes seawater for 1 tonne Mg; density 1.74 g/cm³, about two-thirds of aluminium.'),
                text: q('Hơn 800 tấn nước biển mới cho 1 tấn magnesium; nặng chỉ 1,74 g/cm³, khoảng hai phần ba nhôm.', 'Over 800 tonnes of seawater yield 1 tonne of magnesium; at 1.74 g/cm³, its density is about two-thirds of aluminium’s.') }
            ]
          },
          { type: 'callout', kind: 'real', text: q('Nhờ rất nhẹ và cứng, hợp kim magnesium thường được dùng làm vỏ máy chụp hình, điện thoại và máy tính xách tay.', 'Being very light yet rigid, magnesium alloys are widely used for camera bodies, phones and laptops.') },
          {
            type: 'check',
            question: mc('c8dv-c2', 'real-world',
              q('Giả sử phòng thử nghiệm (có găng và kính) muốn biết riêng lượng vôi có làm chất rắn trắng nhiều hơn không. Cách làm nào chắc nhất?',
                'Suppose a lab (with gloves and goggles) wants to test whether lime amount alone increases the white solid. Which method is soundest?'),
              [
                [q('5 bình 1 lít nước biển cùng thùng, đổi 5 mức vôi, khuấy như nhau, lắng 1 giờ, cân, lặp 3 lần', '5 equal 1 L flasks from one barrel, 5 lime levels, same stir, settle 1 hour, weigh, repeat 3 times'),
                  q('Giữ giống nguồn nước biển, thể tích, cách khuấy và thời gian lắng, chỉ đổi 5 mức vôi và lặp 3 lần giúp kết quả chắc chắn.', 'Holding seawater source, volume, stirring and settling equal while varying only 5 lime levels over 3 repeats isolates lime cleanly.'), true],
                [q('Lấy 5 bình nước biển ở 5 bãi khác nhau, mỗi bình cho một mức nước vôi khác nhau rồi đem cân', 'Take 5 flasks of seawater from 5 different beaches, give each a different lime amount and weigh'),
                  q('Lấy nước ở 5 bãi khác nhau thì lượng muối ban đầu đã có thể khác nhau rồi. Chỉ nên đổi mấy yếu tố?', 'Water from 5 beaches may start with different salt levels. How many factors should change at once?')],
                [q('Dùng cả 5 bình nước biển lấy cùng một thùng và cho cùng một mức nước vôi giống hệt nhau rồi cân', 'Use 5 flasks of seawater from one barrel and add the exact same amount of lime to all 5 before weighing'),
                  q('Nếu bình nào cũng cho cùng một mức vôi thì con lấy gì để so xem nhiều hay ít vôi tạo ra khác biệt?', 'If every flask gets the exact same amount of lime, how can you compare more lime against less?')],
                [q('Nhìn độ đục trắng của nước trong 5 bình bằng mắt thường để đoán xem bình nào nhiều chất rắn hơn', 'Judge cloudiness in all 5 flasks by eye to guess which flask holds more white solid at the bottom'),
                  q('Nhìn bằng mắt có đo chính xác được khối lượng chất rắn lắng xuống không?', 'Can looking by eye accurately measure the mass of solid formed in each flask?')]
              ],
              q('Thử nghiệm công bằng phải giữ giống nguồn nước biển, thể tích, cách khuấy và thời gian lắng 1 giờ; chỉ đổi 5 mức vôi, lọc sấy cân và lặp 3 lần để chắc kết quả.',
                'A fair test keeps seawater source, volume, stirring and 1-hour settling identical, varies only 5 lime levels, then filters, dries, weighs and repeats 3 times.'),
              { svg: figC2, alt: q('Năm bình 1 lít giống nhau có năm mức hạt vôi tăng dần phía trên, bên phải là khung dấu hỏi.', 'Five equal 1 L flasks with five increasing lime amounts above, beside a question mark box.') })
          },
          { type: 'callout', kind: 'warning', text: q('Vôi sống gặp nước rất nóng, ăn da, hại mắt: đừng đụng. Lỡ dính: rửa nước sạch ít nhất 15 phút, kêu người lớn, gọi 115 hoặc 113.', 'Quicklime gets very hot with water and burns skin and eyes: do not touch. If splashed: rinse with clean water at least 15 minutes, tell an adult, call 115 or 113.') }
        ]
      },
      summary: {
        figure: { svg: figSummary, alt: q('Bản đồ tóm tắt hai khung: bể nước biển gặp vôi tạo Mg(OH)₂ và thỏi magnesium bạc kèm bốn ý chính.', 'Two-panel summary: seawater plus lime making Mg(OH)₂ and a silver Mg bar with four key ideas.') },
        keyPoints: [
          { svg: figSalt, alt: altSalt, text: q('Magnesium trong nước biển nằm ở dạng muối tan như MgCl₂.', 'Magnesium in seawater is dissolved as a salt like MgCl₂.') },
          { svg: figReact, alt: altReact, text: q('Vôi Ca(OH)₂ gặp MgCl₂ tạo kết tủa trắng Mg(OH)₂ lắng đáy.', 'Lime Ca(OH)₂ meets MgCl₂ to form white solid Mg(OH)₂.') },
          { svg: figAcid, alt: q('Mg(OH)₂ gặp acid HCl thành MgCl₂ sạch trước khi điện phân.', 'Mg(OH)₂ reacts with HCl to form clean MgCl₂ first.'), text: q('Gạn Mg(OH)₂, cho gặp HCl rồi dùng dòng điện tách kim loại.', 'Add HCl to Mg(OH)₂, then use electricity to get metal.') },
          { svg: figMetal, alt: altMetal, text: q('Magnesium rất nhẹ (1,74 g/cm³), làm vỏ máy chụp hình.', 'Magnesium is very light (1.74 g/cm³), used in camera frames.') }
        ],
        links: [
          { lesson: 'c8-salts', note: q('Nối với bài Muối: muối tan gặp base sinh kết tủa không tan giúp tách chất khỏi dung dịch.', 'Links to Salts: a dissolved salt meeting a base forms an insoluble precipitate that separates out.') },
          { lesson: 'c8-mole', note: q('Nối với bài Mol: dùng số mol và khối lượng mol để tính số gam magnesium lấy được từ bể nước biển.', 'Links to The mole: use moles and molar mass to find grams of magnesium from a seawater tank.') }
        ]
      },
      practice: {
        questions: [
          mc('c8dv-p1', 'connect',
            q('Nối với bài Muối. Hai dung dịch trong suốt gặp nhau sinh ra chất rắn không tan. Chuyện nào dưới đây cùng kiểu đó?',
              'Link to Salts. Two clear solutions mix and form an insoluble solid. Which event below works the same way?'),
            [
              [q('Phơi nước muối ngoài nắng cho nước bay hơi dần rồi thu lấy hạt muối trắng', 'Leave salt water in sunlight until water evaporates and salt crystals appear'),
                q('Phơi nắng chỉ làm nước bay hơi đi, có phải hai dung dịch phản ứng tạo chất mới không tan không?', 'Sunlight only evaporates water; are two solutions reacting to create a new insoluble substance?')],
              [q('Nhỏ dung dịch NaOH vào dung dịch FeCl₃ thấy chất rắn màu nâu đỏ lắng xuống', 'Drop NaOH solution into FeCl₃ solution until a reddish-brown solid settles out'),
                q('Hai dung dịch trong gặp nhau sinh ra chất rắn nâu đỏ không tan, giống hệt cách vôi gặp MgCl₂.', 'Two clear solutions react to make an insoluble reddish-brown solid, just like lime meeting MgCl₂.'), true],
              [q('Khuấy vài muỗng đường trắng vào cốc nước ấm cho tới khi hạt đường tan hết', 'Stir a few spoons of white sugar into warm water until every grain dissolves'),
                q('Khuấy xong, trong cốc có chất rắn mới nào lắng xuống không?', 'After stirring, is there any new solid settling in the cup?')],
              [q('Đặt cục nước đá trong đĩa ra ngoài bàn để cục đá tan dần thành nước lỏng', 'Leave an ice cube on a dish until the solid ice melts slowly into liquid water'),
                q('Ở đây có mấy dung dịch gặp nhau, và có chất mới nào sinh ra không?', 'How many solutions meet here, and does any new substance form?')]
            ],
            q('Nhỏ dung dịch NaOH vào dung dịch FeCl₃ là hai dung dịch trong gặp nhau tạo kết tủa nâu đỏ không tan, giống phản ứng tạo chất rắn trắng Mg(OH)₂.',
              'Mixing NaOH and FeCl₃ solutions combines two clear liquids to form an insoluble reddish-brown precipitate, just like forming white Mg(OH)₂.'),
            { svg: figP1, alt: q('Hai cốc dung dịch trong nối dấu cộng và mũi tên chỉ sang khung dấu hỏi.', 'Two clear beakers with a plus sign and arrow pointing to a question mark box.') }),
          mc('c8dv-p2', 'find-error',
            q('Bạn Khôi nói: “Chỉ cần bỏ vôi vào bể nước biển là kim loại magnesium rớt ngay xuống đáy bể.” Khôi nói sai chỗ nào?',
              'Khoi says: “Just drop lime into the seawater tank and magnesium metal falls straight to the floor.” Where is Khoi wrong?'),
            [
              [q('Khôi nói đúng: vôi đẩy thẳng kim loại magnesium ra khỏi nước biển ngay lập tức', 'Khoi is right: lime pushes pure magnesium metal straight out of seawater at once'),
                q('Kim loại magnesium trông ra sao? Lớp lắng dưới đáy bể có giống vậy không?', 'What does magnesium metal look like? Does the settled layer look like that?')],
              [q('Khôi sai vì vôi tan hết trong nước biển nên dưới đáy bể không có gì lắng xuống', 'Khoi is wrong because all the lime dissolves, so nothing settles on the tank floor'),
                q('Con nhớ lại hình bể nước biển sau khi cho vôi: dưới đáy có gì?', 'Recall the picture of the tank after lime is added: what is on the floor?')],
              [q('Khôi sai vì chất lắng dưới đáy bể thật ra chỉ là hạt muối ăn NaCl kết tinh', 'Khoi is wrong because the white solid at the bottom is only table salt NaCl'),
                q('Muối ăn NaCl tan rất tốt trong nước, liệu nó có tự kết tủa lắng xuống khi gặp vôi không?', 'Table salt NaCl dissolves easily in water—would it settle out as an insoluble solid here?')],
              [q('Khôi sai: chất lắng là Mg(OH)₂, phải qua acid rồi dòng điện mới ra kim loại', 'Khoi is wrong: the solid is Mg(OH)₂, which still needs acid, then electricity'),
                q('Chất lắng xuống đáy là hợp chất base Mg(OH)₂; phải dùng acid tạo MgCl₂ rồi cho dòng điện qua mới ra kim loại.', 'The settled layer is the compound Mg(OH)₂; only after acid and electricity do you get magnesium metal.'), true]
            ],
            q('Bỏ vôi vào nước biển chỉ tạo hợp chất Mg(OH)₂ không tan lắng xuống. Muốn ra kim loại magnesium còn phải cho tác dụng với acid HCl rồi điện phân muối nóng chảy.',
              'Adding lime to seawater yields only the insoluble compound Mg(OH)₂. Getting magnesium metal still requires reacting it with HCl and passing electricity through molten salt.'),
            { svg: figP2, alt: q('Bể nước biển thêm hạt vôi và có lớp chất rắn trắng ở đáy, bên phải là khung dấu hỏi.', 'A seawater tank with lime added and a white solid layer at the bottom, beside a question mark box.') }),
          mc('c8dv-p3', 'what-if',
            q('Giả sử sau trận lũ, nước sông ngọt tràn ra chỗ ống hút của nhà máy. Bơm cùng số tấn nước như mọi ngày thì chất rắn trắng thu được dễ ra sao?',
              'Suppose floodwater from a river pours around the factory’s intake pipe. Pumping the same tonnes of water as usual, what happens to the white solid collected?'),
            [
              [q('Ít hơn, vì cùng số tấn nước nhưng pha loãng nên có ít muối magnesium hơn', 'Less, because diluted water holds less magnesium salt in the same tonnes'),
                q('Nước sông ngọt pha loãng nước biển làm lượng muối magnesium trong mỗi tấn nước giảm đi, nên chất rắn tạo thành ít hơn.', 'Fresh river water dilutes seawater, leaving less magnesium salt per tonne and therefore less white solid.'), true],
              [q('Nhiều hơn, vì nước sông ngọt chảy xiết nên đẩy được nhiều vôi xuống đáy hơn', 'More, because fast river water pushes more white lime straight to the bottom'),
                q('Lớp trắng sinh ra từ chất nào trong nước? Nước sông có mang thêm chất đó không?', 'Which substance in the water makes the white solid? Does river water bring more of it?')],
              [q('Giữ nguyên như cũ, vì máy bơm vẫn hút đúng số tấn nước giống mọi ngày', 'Unchanged, because the pumps still draw the exact same tonnes of water daily'),
                q('Số tấn nước vẫn vậy, nhưng trong mỗi tấn nước hôm đó có gì khác không?', 'The tonnes are the same, but is anything different inside each tonne that day?')],
              [q('Không lấy được chút nào nữa vì nước ngọt làm cho vôi không tan được', 'Zero solid forms because lime cannot dissolve at all once freshwater is present'),
                q('Trong ống hút lúc này chỉ có nước sông, hay vẫn còn nước biển?', 'Is the intake drawing only river water now, or is there still seawater in it?')]
            ],
            q('Nước sông ngọt pha loãng vùng nước biển quanh ống hút. Cùng số tấn nước bơm vào nhưng chứa ít muối magnesium hơn, nên lượng chất rắn trắng Mg(OH)₂ thu được sẽ ít hơn.',
              'Fresh river water dilutes the seawater around the intake. Pumping the same tonnes brings in less magnesium salt, so less white Mg(OH)₂ solid forms.'),
            { svg: figP3, alt: q('Dòng nước sông chảy vào vùng nước biển quanh ống hút nhà máy, bên phải là khung dấu hỏi.', 'Fresh river water flowing into seawater around a factory intake pipe, beside a question mark box.') }),
          {
            id: 'c8dv-p4', type: 'numeric', kind: 'compute',
            prompt: q('Giả sử mỗi lít có 0,05 mol muối magnesium (1 mol cho 1 mol Mg). Bể có 200 lít lấy hết Mg; M(Mg) là 24 g/mol. Thu bao nhiêu gam?', 'Suppose each litre has 0.05 mol magnesium salt (1 mol gives 1 mol Mg). All the Mg is taken from a 200 L tank; M(Mg) is 24 g/mol. How many grams?'),
            figure: { svg: figP4, alt: q('Ba ô số liệu giả sử: 0,05 mol/L, 200 L nước, M(Mg) = 24 và một ô dấu hỏi.', 'Three supposed data tiles: 0.05 mol/L, 200 L water, M(Mg) = 24, plus a question mark box.') },
            answer: 240, tolerance: 0, unit: q('g', 'g'),
            commonErrors: [
              { value: 10, feedback: q('Con đang có số mol hay số gam? Đề hỏi theo đơn vị nào?', 'Is that moles or grams? Which unit does the question ask for?') },
              { value: 580, feedback: q('Con thử coi lại: đề hỏi khối lượng của kim loại hay của chất rắn trắng?', 'Look again: does the question ask for the metal or for the white solid?') },
              { value: 1.2, feedback: q('Con vừa tính cho bao nhiêu lít nước biển? Cả bể có mấy lít?', 'How many litres did you work that out for? How many are in the tank?') }
            ],
            wrongFeedback: q('Con thử tự hỏi: cả bể có bao nhiêu mol, và mỗi mol Mg nặng bao nhiêu?', 'Ask yourself: how many moles are in the whole tank, and how heavy is each mole of Mg?'),
            hint: q('Đề cho số mol trong một lít. Muốn biết cho cả bể thì con cần thêm con số nào?', 'You are given moles for one litre. Which other number do you need for the whole tank?'),
            explain: q('Tổng số mol Mg: 0,05 × 200 = 10 mol. Khối lượng magnesium thu được: 10 × 24 = 240 g.',
              'Total moles of Mg: 0.05 × 200 = 10 mol. Mass of magnesium obtained: 10 × 24 = 240 g.')
          },
          {
            id: 'c8dv-p5', type: 'order', kind: 'explain',
            prompt: q('Con xếp năm chặng tách kim loại magnesium từ nước biển theo đúng thứ tự từ sớm nhất đến muộn nhất.',
              'Put these five stages of extracting magnesium metal from seawater in order from earliest to latest.'),
            figure: { svg: figP5, alt: q('Năm ô số trống đánh số 1, 2, 3, 4, 5 nối với nhau bằng mũi tên.', 'Five empty numbered boxes 1, 2, 3, 4, 5 joined by arrows.') },
            items: [
              { text: q('Nung vỏ hàu thành vôi sống', 'Heat oyster shells into quicklime') },
              { text: q('Cho vôi vô bể nước biển', 'Add lime into the seawater tank') },
              { text: q('Chất rắn trắng lắng xuống, gạn lấy ra', 'White solid settles and is separated out') },
              { text: q('Cho chất rắn gặp acid thành muối MgCl₂ sạch', 'React the solid with acid to make clean MgCl₂') },
              { text: q('Cho dòng điện qua muối nóng chảy, lấy kim loại', 'Pass electricity through molten salt for metal') }
            ],
            wrongFeedback: q('Chưa đúng trình tự. Con tìm xem chặng nào phải xảy ra rồi thì chặng kia mới bắt đầu được?', 'Not the right order yet. Which stage must happen before the next can begin?'),
            hint: q('Chặng nào làm được ngay mà chưa cần có chất nào từ chặng khác?', 'Which stage can be done first, before any of the others?'),
            explain: q('Nung vỏ hàu thành vôi sống, cho vôi vô bể nước biển để chất rắn trắng lắng xuống rồi gạn lấy; cho tác dụng với acid tạo MgCl₂ sạch, cuối cùng cho dòng điện qua muối nóng chảy để lấy kim loại.',
              'Heat shells into quicklime, add lime to seawater so white solid settles and is collected, react with acid for clean MgCl₂, then pass electricity through molten salt for metal.')
          },
          mc('c8dv-p6', 'real-world',
            q('Bảng ghi bốn loại vôi giả sử (tách 41 tới 93%; bùn 3 tới 64 kg/tấn). Nhà máy cần tách ít nhất 85%, bùn tối đa 20 kg/tấn. Chọn loại nào?',
              'The table lists four supposed limes (41 to 93% Mg recovered; 3 to 64 kg/t mud). The plant needs at least 85% recovery and at most 20 kg/t mud. Which fits?'),
            [
              [q('Loại A: tách được 93% nhưng bùn bẩn lên tới 64 kg mỗi tấn', 'Type A: recovers 93% Mg yet leaves 64 kg of mud per tonne'),
                q('Loại A tách cao nhất, nhưng 64 kg bùn có vượt quá mức tối đa 20 kg không?', 'Type A recovers the most, yet does 64 kg of mud exceed the 20 kg limit?')],
              [q('Loại B: bùn ít nhất (3 kg) nhưng chỉ tách được 41% magnesium', 'Type B: least mud (3 kg) yet recovers only 41% magnesium'),
                q('Loại B rất sạch, nhưng tách 41% có đạt mức tối thiểu 85% không?', 'Type B is very clean, yet does 41% meet the 85% minimum?')],
              [q('Loại C: tách được 88% và bùn chỉ có 11 kg mỗi tấn', 'Type C: recovers 88% magnesium with only 11 kg mud per tonne'),
                q('Loại C đạt cả hai yêu cầu: 88% cao hơn 85% và 11 kg thấp hơn 20 kg.', 'Type C meets both targets: 88% is above 85% and 11 kg is below 20 kg.'), true],
              [q('Loại D: tách được 67% và bùn bẩn là 38 kg mỗi tấn', 'Type D: recovers 67% Mg and leaves 38 kg mud per tonne'),
                q('Con đối chiếu cả hai cột của loại D xem có cột nào đạt chuẩn không?', 'Check both columns for Type D—does either one meet the plant target?')]
            ],
            q('Chỉ loại C đạt cả hai điều kiện: tách được 88% (từ 85% trở lên) và bùn 11 kg (không quá 20 kg). Loại A quá nhiều bùn, loại B tách quá ít, loại D không đạt mức nào.',
              'Only Type C meets both rules: 88% recovery (at least 85%) and 11 kg mud (at most 20 kg). Type A has too much mud, Type B recovers too little, and Type D misses both.'),
            { svg: figP6, alt: q('Bảng bốn loại vôi giả sử: A 93% bùn 64; B 41% bùn 3; C 88% bùn 11; D 67% bùn 38.', 'Table of four supposed lime types: A 93% mud 64; B 41% mud 3; C 88% mud 11; D 67% mud 38.') })
        ]
      },
      apply: {
        intro: q('Ba tình huống giả sử về nhà máy tách magnesium, thí nghiệm tốc độ lắng và an toàn gần chỗ xây nhà.',
          'Three supposed situations about a magnesium plant, a settling-speed test and safety near a building site.'),
        questions: [
          mc('c8dv-a1', 'real-world',
            q('Giả sử tuần này bể ra ít chất rắn trắng dù nước biển, số kí vôi và cách khuấy vẫn như cũ; chỉ có bao vôi để hở trời ẩm 1 tháng. Nghi gì, kiểm sao?', 'Suppose tanks yield far less white solid this week with the same seawater, lime mass and stirring; only the lime sacks sat open in damp air for 1 month. What cause and check?'),
            [
              [q('Nghi cánh khuấy mòn; phòng thử nghiệm sơn lại cánh khuấy rồi chạy thử một bể', 'Suspect worn paddles; repaint the mixing paddles and run one test tank'),
                q('Đề nói cách khuấy vẫn như cũ. Vậy thứ gì mới khác đi?', 'The stirring is the same as before. So what has changed?')],
              [q('Nghi vôi hút ẩm và CO₂ thành đá vôi; thử vôi cũ và mới cùng gam, cùng nước, 3 lần', 'Suspect damp CO₂ turned lime into limestone; test old vs new lime equally 3 times'),
                q('So vôi cũ với vôi mới cùng khối lượng, cùng nước biển và lặp 3 lần kiểm tra trực tiếp lượng base còn lại.', 'Testing equal masses of old versus fresh lime in identical seawater 3 times checks remaining base directly.'), true],
              [q('Nghi nước biển tuần này mặn quá; bơm gấp đôi lượng nước biển vào một bể xem sao', 'Suspect seawater is too salty this week; pump double the seawater into one tank'),
                q('Nước biển tuần này có khác tuần trước không? Bơm gấp đôi thì con so với bể nào?', 'Is the seawater different this week? If you double it, which tank do you compare with?')],
              [q('Nghi thành bể đổi màu; lau sạch thành bể rồi đo lại nhiệt độ nước biển ngoài khơi', 'Suspect the tank walls faded; scrub the tank walls and measure offshore sea temperature'),
                q('Màu của thành bể có chạm gì tới phản ứng trong nước không?', 'Does the colour of the wall play any part in the reaction in the water?')]
            ],
            q('Vôi để hở ngoài trời ẩm lâu ngày hút hơi nước và carbon dioxide, một phần biến thành đá vôi không tan nên lượng base còn ít. Phòng thử nghiệm so cùng số gam vôi cũ và vôi mới với cùng lượng nước biển, mỗi loại 3 lần rồi cân chất rắn.',
              'Lime left open in damp air absorbs water vapour and carbon dioxide, partly turning into limestone so less active base remains. Comparing equal masses of old and fresh lime in equal seawater 3 times each checks this directly.'),
            { svg: figA1, alt: q('Bao vôi mở miệng ngoài trời ẩm cạnh bể chỉ có lớp chất rắn mỏng, bên phải là khung dấu hỏi.', 'An open lime sack in damp air beside a tank with a thin solid layer, beside a question mark box.') }),
          mc('c8dv-a2', 'real-world',
            q('Giả sử phòng thử nghiệm muốn biết chất rắn trắng lắng nhanh hơn trong nước ấm hay nước lạnh. Cách bố trí nào công bằng nhất?',
              'Suppose a lab wants to know whether the white solid settles faster in warm or cold seawater. Which setup is fairest?'),
            [
              [q('Dùng 1 bình nước ấm khuấy thật mạnh và 1 bình nước lạnh không khuấy rồi bấm giờ', 'Use 1 vigorously stirred warm flask and 1 unstirred cold flask, then time settling'),
                q('Hai bình này khác nhau mấy thứ cùng lúc?', 'How many things differ between these two flasks at once?')],
              [q('Cho nhiều vôi hơn vào 5 bình nước ấm và ít vôi hơn vào 5 bình nước lạnh rồi bấm giờ', 'Add more lime to 5 warm flasks and less lime to 5 cold flasks, then time settling'),
                q('Nếu đổi cả lượng vôi thì khác biệt thời gian lắng là do nhiệt độ hay do lượng vôi?', 'If lime amounts differ too, can you tell whether temperature or lime changed the settling time?')],
              [q('Làm 5 bình nước ấm hôm nay rồi tuần sau múc nước biển mới làm 5 bình nước lạnh', 'Test 5 warm flasks today, then fetch new seawater next week for 5 cold flasks'),
                q('Nước biển múc ở hai tuần khác nhau có chắc là giống nhau không?', 'Is seawater collected in two different weeks sure to be the same?')],
              [q('Mỗi mức 5 bình giống nhau, cùng nước biển, cùng lượng vôi, chỉ khác nhiệt độ; bấm giờ', '5 matching flasks each, same seawater, same lime, only temperature differs; time clarity'),
                q('Giữ giống nhau số bình, nguồn nước biển và lượng vôi, chỉ đổi nhiệt độ rồi bấm giờ tới lúc nước trên trong lại là công bằng nhất.', 'Holding flasks, seawater and lime identical while varying only temperature and timing clarity isolates temperature cleanly.'), true]
            ],
            q('Để so công bằng tốc độ lắng, mỗi mức nhiệt độ cần 5 bình giống nhau, cùng nguồn nước biển, cùng lượng vôi và cách khuấy, chỉ khác nhiệt độ rồi bấm giờ tới lúc lớp nước trên trong lại.',
              'For a fair settling comparison, use 5 identical flasks per temperature with the same seawater, lime and stirring, varying only temperature and timing until the top water clears.'),
            { svg: figA2, alt: q('Khung chia đôi: bên trái là bình nước ấm, bên phải là bình nước lạnh, bên cạnh là khung dấu hỏi.', 'Split frame: a warm-water flask on the left and cold-water flask on the right, beside a question mark box.') }),
          {
            id: 'c8dv-a3', type: 'open', kind: 'explain',
            prompt: q('Đi ngang chỗ xây nhà thấy đống bột trắng, em nhỏ định đổ nước vào coi nó sủi. Con sẽ nói gì với em và làm gì tiếp theo?',
              'Walking past a building site, your younger sibling sees a white powder pile and wants to pour water on it to watch it fizz. What would you say and do?'),
            figure: { svg: figA3, alt: q('Khung trung tính vẽ đống bột trắng cạnh mấy viên gạch xây nhà, bên phải là khung dấu hỏi.', 'A neutral frame showing a pile of white powder beside building bricks, beside a question mark box.') },
            points: [
              q('Kéo em lùi ra xa, không cho đổ nước hay chạm vào đống bột.', 'Pull your sibling back and stop them pouring water or touching it.'),
              q('Nói bột trắng có thể là vôi sống, gặp nước rất nóng, văng vô mắt là hại mắt.', 'Explain it may be quicklime, which gets very hot with water and harms eyes.'),
              q('Báo người lớn hoặc thợ xây che đậy lại cho an toàn.', 'Tell an adult or the builders to cover the pile safely.')
            ],
            model: q('Em đứng lùi ra xa ngay, đừng đổ nước vào đó! Đống bột trắng ở chỗ xây nhà có thể là vôi sống, gặp nước sẽ nóng dữ lắm và dễ văng vào da, vào mắt gây bỏng nặng. Hai đứa mình đi tránh ra rồi báo người lớn hoặc thợ xây che đống bột lại nhé.',
              'Step back right away—do not pour water on it! White powder at a building site may be quicklime, which gets very hot with water and can splash and burn skin or eyes. Let’s move away and ask an adult or the builders to cover it.'),
            explain: q('Câu trả lời tốt kéo em nhỏ ra xa ngay, giải thích bột trắng có thể là vôi sống gặp nước rất nóng và hại mắt, đồng thời báo người lớn che đậy lại.',
              'A strong answer pulls the younger child back at once, explains the white powder may be quicklime that heats violently and harms eyes, and alerts an adult to cover it.')
          }
        ],
        mission: q('Nhiệm vụ ở nhà (chỉ đọc nhãn, không pha gì): tìm 3 chai nước uống có nhãn ở nhà hay ở tiệm, đọc dòng magnesium hoặc Mg (mg/L). Kẻ bảng ghi tên chai và số đó; không có thì ghi "không ghi". Nước biển có chừng 1 300 mg/L. Viết 2 câu: chai nào nhiều Mg nhất và nước biển nhiều hơn khoảng mấy lần.',
          'Home task (read labels only, mix nothing): find 3 labelled drinking-water bottles at home or in a shop and read the magnesium or Mg line (mg/L). Table the bottle names and values (or "not listed"). Seawater has about 1,300 mg/L. Write 2 sentences: which bottle has the most Mg, and roughly how many times more seawater has.')
      },
      review: {
        cards: [
          { id: 'c8dv-r1', front: q('Trong nước biển trong veo, magnesium tồn tại ở dạng nào?', 'In clear seawater, what form is magnesium in?'),
            back: q('Magnesium không ở dạng mảnh kim loại mà nằm ở dạng muối tan như MgCl₂ nên mắt thường không nhìn thấy.', 'Magnesium is not metal flakes; it is dissolved in seawater as a salt such as MgCl₂, so it stays invisible.') },
          { id: 'c8dv-r2', front: q('Vôi từ vỏ hàu giúp tách magnesium khỏi nước biển bằng phản ứng nào?', 'What reaction lets oyster-shell lime pull magnesium out of seawater?'),
            back: q('Nung vỏ hàu ra CaO, gặp nước thành base Ca(OH)₂. Phản ứng MgCl₂ + Ca(OH)₂ → Mg(OH)₂ + CaCl₂ tạo kết tủa trắng Mg(OH)₂ không tan lắng xuống đáy bể.', 'Heating shells gives CaO, which forms base Ca(OH)₂ in water. MgCl₂ + Ca(OH)₂ → Mg(OH)₂ + CaCl₂ makes insoluble white Mg(OH)₂ settle out.') },
          { id: 'c8dv-r3', front: q('Sau khi gạn được chất rắn trắng Mg(OH)₂, làm sao thu được kim loại magnesium?', 'After collecting white solid Mg(OH)₂, how is magnesium metal obtained?'),
            back: q('Cho Mg(OH)₂ tác dụng với hydrochloric acid HCl để tạo muối MgCl₂ sạch và đậm đặc, rồi làm nóng chảy muối và cho dòng điện chạy qua mới tách ra kim loại magnesium.', 'React Mg(OH)₂ with hydrochloric acid HCl to get clean concentrated MgCl₂, then melt the salt and pass an electric current through it to obtain magnesium metal.') },
          { id: 'c8dv-r4', front: q('Hai con số thật nổi bật về tách magnesium từ nước biển là gì?', 'What are two notable real numbers about extracting magnesium from seawater?'),
            back: q('Muốn có 1 tấn magnesium phải xử lí hơn 800 tấn nước biển; kim loại magnesium có khối lượng riêng chừng 1,74 g/cm³, chỉ khoảng hai phần ba nhôm.', 'Making 1 tonne of magnesium takes over 800 tonnes of seawater; magnesium has a density around 1.74 g/cm³, about two-thirds that of aluminium.') },
          { id: 'c8dv-r5', front: q('Cần nhớ nguyên tắc an toàn gì với vôi sống?', 'What safety rule must you remember about quicklime?'),
            back: q('Vôi sống gặp nước rất nóng, ăn da, hại mắt: đừng đụng. Lỡ dính: rửa nước sạch ít nhất 15 phút, kêu người lớn, gọi 115 hoặc 113.', 'Quicklime gets very hot with water and burns skin and eyes: do not touch. If splashed: rinse with clean water at least 15 minutes, tell an adult, call 115 or 113.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
