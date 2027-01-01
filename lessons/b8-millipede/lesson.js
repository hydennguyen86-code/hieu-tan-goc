/* Lesson: b8-millipede — Cuốn chiếu: con vật trăm chân làm gì dưới đống lá mục? /
 * The millipede: what is it doing under the rotting leaves?
 * Bài mở rộng phần Hệ sinh thái và Nhân tố sinh thái (KHTN 8).
 *
 * Kĩ năng đo:
 * - b8-vd-why: b8vd-c1 b8vd-p1 b8vd-p2 b8vd-p3 b8vd-a1
 * - b8-vd-act: b8vd-c2 b8vd-p4 b8vd-p5 b8vd-p6 b8vd-a2 b8vd-a3
 *
 * Nguồn tham khảo (đọc/xem ngày 2026-12-31; mục [trích] chỉ đọc đoạn trích đã kiểm chứng):
 * - Nguyen Duc Anh và cộng sự 2025, Zootaxa, https://mapress.com/zt/article/view/zootaxa.5649.1.1 [trích]:
 *   Việt Nam đã ghi nhận 280 loài cuốn chiếu.
 * - Semenyuk và cộng sự 2011, International Journal of Myriapodology, https://doi.org/10.3897/ijm.6.2214 [trích]:
 *   rừng Cát Tiên ghi nhận từ 36 loài trở lên; cuối mùa khô lớp lá rụng dày 800–1 000 g/m².
 * - Dangerfield & Milner 1993, Journal of Zoology, https://doi.org/10.1111/j.1469-7998.1993.tb02664.x [trích]:
 *   6 loài cuốn chiếu ở miền Nam châu Phi chỉ giữ lại 7–26% lượng lá đã ăn, phần lớn thải ra phân.
 * - Joly và cộng sự 2020, Communications Biology, https://www.nature.com/articles/s42003-020-01392-4 [trích]:
 *   sau 180 ngày, viên phân cuốn chiếu mất 32,9% carbon so với 23,8% ở lá nguyên.
 * - Ruan và cộng sự 2005, https://data.fs.usda.gov/research/pubs/iitf/ja_iitf_2005_ruan001.pdf [trích]:
 *   lá mục nhanh hơn khi có nhiều cuốn chiếu hơn.
 * - Nhật Ký Côn Trùng, https://www.youtube.com/watch?v=4-JZ7iZ-4K8 [xem]:
 *   quan sát cuốn chiếu ở vườn Việt Nam, thân tròn, bò chậm, hai đôi chân mỗi đốt.
 * - Still Garden, https://www.youtube.com/watch?v=wG-2b95ZmAk [xem]:
 *   cuốn chiếu ăn lá khô và tạo viên phân nhỏ dưới thảm lá.
 * - Kiến thức chung: dời đống lá xa cửa và bịt khe cửa khi mưa lớn; lá xoài non mềm so với lá già dai dày.
 *
 * Quy ước số liệu: mọi con số trong câu hỏi (trừ số đo thật có nguồn ở trên) đều là giả sử (ghi rõ trên màn hình). */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card;

  var INK = '#0f172a', RED = '#dc2626', BLUE = '#1d4ed8', GREEN = '#15803d', LINE = '#334155',
    SLATE = '#64748b', BROWN = '#78350f', DARK_B = '#451a03', SOIL = '#d6b28d',
    LEAF = '#a16207', AMBER = '#f59e0b';

  function nbVi(s) {
    return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')
      .replace(/(\d) (m²|kg|g|%|con|ngày|tháng|tuần|loài|câu|hộp|túi|chiếc)(?![a-zà-ỹ²])/g, '$1\u00a0$2');
  }
  function nbEn(s) {
    return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')
      .replace(/(\d) (m²|kg|g|%|millipedes?|days?|months?|weeks?|species|sentences?|boxes?|bags?|leaves?)(?![a-z²])/g, '$1\u00a0$2');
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
      (stroke ? ' stroke="' + stroke + '" stroke-width="' + (sw || 1.2) + '"' : '') + '/>';
  }
  function go(x1, y1, x2, y2, c, w) { return S.arrow(x1, y1, x2, y2, c || BLUE, w || 3.4); }

  /* Cylindrical dark-brown segmented millipede with 2 short leg pairs per segment underneath + round head + 2 short antennae */
  function millipede(x, y, segs, scale) {
    segs = segs || 6;
    scale = scale || 1;
    var r = 6 * scale, step = 9 * scale, s = '';
    for (var i = 0; i < segs; i++) {
      var cx = x + i * step;
      s += '<ellipse cx="' + cx + '" cy="' + y + '" rx="' + (r * 0.85) + '" ry="' + r + '" fill="' + DARK_B + '" stroke="' + BROWN + '" stroke-width="1.2"/>';
      s += path('M' + (cx - 2 * scale) + ',' + (y + r - 1) + ' L' + (cx - 3 * scale) + ',' + (y + r + 5 * scale) +
        ' M' + (cx + 2 * scale) + ',' + (y + r - 1) + ' L' + (cx + 3 * scale) + ',' + (y + r + 5 * scale), DARK_B, 1.4);
    }
    var hx = x + segs * step - 1 * scale;
    s += dot(hx, y, r * 0.9, DARK_B);
    s += path('M' + (hx + r * 0.6) + ',' + (y - 3 * scale) + ' L' + (hx + r * 1.5) + ',' + (y - 7 * scale) +
      ' M' + (hx + r * 0.7) + ',' + (y + 1 * scale) + ' L' + (hx + r * 1.6) + ',' + (y + 3 * scale), DARK_B, 1.4);
    return s;
  }

  function litterPanel(x, y, w, h, opts) {
    opts = opts || {};
    var bg = opts.dry ? '#fef9c3' : '#f8fafc';
    var s = rect(x, y, w, h, bg, LINE, 1.6, 8);
    var gy = y + h - 26;
    s += rect(x + 1, gy, w - 2, 25, SOIL, null);
    var nLeaves = opts.leaves !== undefined ? opts.leaves : 4;
    for (var i = 0; i < nLeaves; i++) {
      var lx = x + 32 + i * Math.floor((w - 64) / Math.max(1, nLeaves - 1 || 1));
      var ly = gy - 8 - (i % 2) * 10;
      s += '<ellipse cx="' + lx + '" cy="' + ly + '" rx="17" ry="7" fill="' + LEAF + '" stroke="' + BROWN + '" stroke-width="1.3"/>';
    }
    if (opts.pellets) {
      for (var j = 0; j < 7; j++) {
        s += dot(x + 30 + j * 18, gy - 4, 3.2, DARK_B);
      }
    }
    if (opts.millipede) {
      s += millipede(x + Math.round(w * 0.25), gy - 26, 6, 0.9);
    }
    if (opts.fungi) {
      s += path('M' + (x + 28) + ',' + (gy - 12) + ' Q' + (x + 56) + ',' + (gy - 22) + ' ' + (x + 84) + ',' + (gy - 10), '#ffffff', 2.2);
      s += path('M' + (x + 68) + ',' + (gy - 14) + ' Q' + (x + 96) + ',' + (gy - 24) + ' ' + (x + 124) + ',' + (gy - 12), '#ffffff', 2.2);
    }
    if (opts.sun) {
      s += dot(x + w - 26, y + 22, 10, AMBER);
    }
    return s;
  }

  /* ===== FIGURES ===== */
  var figHook = card(
    litterPanel(14, 16, 174, 138, { leaves: 5, millipede: true }) +
    litterPanel(212, 16, 174, 138, { leaves: 1, pellets: true }) +
    lab(101, 186, 'đầu: lá dày', 'start: thick', BROWN, 22) +
    lab(299, 186, 'sau: vơi hẳn', 'later: low', GREEN, 22) +
    same(200, 232, '?', RED, 26),
    248
  );

  var figShred = card(
    rect(18, 16, 364, 136, '#f8fafc', LINE, 1.6, 8) +
    '<ellipse cx="86" cy="82" rx="44" ry="22" fill="' + LEAF + '" stroke="' + BROWN + '" stroke-width="1.8"/>' +
    millipede(146, 80, 6, 1.0) +
    go(228, 82, 268, 82, BLUE, 3.2) +
    dot(294, 76, 4.5, DARK_B) + dot(310, 86, 4.5, DARK_B) + dot(326, 74, 4.5, DARK_B) +
    dot(342, 86, 4.5, DARK_B) + dot(306, 98, 4.5, DARK_B) + dot(330, 98, 4.5, DARK_B) +
    lab(200, 188, 'lá nguyên → mảnh vụn, phân', 'whole leaf → bits, pellets', BROWN, 22),
    230
  );

  var figMicrobe = card(
    litterPanel(18, 16, 364, 136, { leaves: 2, pellets: true, fungi: true }) +
    lab(200, 188, 'nấm, vi khuẩn bám mặt ngoài', 'fungi, bacteria on surface', GREEN, 22),
    230
  );

  var figMoist = card(
    litterPanel(18, 16, 364, 136, { leaves: 4, millipede: true }) +
    dot(64, 34, 4, BLUE) + dot(112, 28, 4, BLUE) + dot(168, 36, 4, BLUE) + dot(232, 30, 4, BLUE) + dot(296, 36, 4, BLUE) +
    lab(200, 188, 'cần độ ẩm và chỗ tối', 'needs moisture and shade', BLUE, 22),
    230
  );

  var figRealNum = card(
    lab(200, 26, 'Số đo thật về cuốn chiếu', 'Real millipede data', INK, 22) +
    rect(10, 62, 380, 146, '#ffffff', BLUE, 1.8, 10) +
    lab(200, 102, 'VN 280 loài · giữ 7–26%', 'VN 280 · keep 7–26%', BLUE, 22) +
    path('M24,134 H376', '#cbd5e1', 1.6) +
    lab(200, 174, 'Cát Tiên 800–1 000 g/m²', 'Cat Tien 800–1 000 g/m²', BROWN, 22),
    222
  );

  var figSummary = card(
    litterPanel(18, 16, 364, 120, { leaves: 3, pellets: true, millipede: true, fungi: true }) +
    path('M200,150 V254', '#cbd5e1', 2) +
    lab(104, 174, 'gặm vụn lá', 'shreds leaves', BROWN, 22) +
    lab(296, 174, 'tăng bề mặt', 'more surface', BLUE, 22) +
    lab(104, 230, 'nấm, vi khuẩn', 'fungi, microbes', GREEN, 22) +
    lab(296, 230, 'cần độ ẩm', 'needs moisture', RED, 22),
    268
  );

  var figC1 = card(
    rect(18, 18, 164, 124, '#f8fafc', LINE, 1.8, 8) +
    path('M58,18 V142 M100,18 V142 M142,18 V142 M18,60 H182 M18,100 H182', SLATE, 1.6) +
    '<ellipse cx="150" cy="126" rx="14" ry="7" fill="' + LEAF + '" stroke="' + BROWN + '" stroke-width="1.4"/>' +
    millipede(54, 78, 5, 0.8) +
    rect(218, 18, 164, 124, '#f8fafc', LINE, 1.8, 8) +
    '<ellipse cx="256" cy="122" rx="24" ry="10" fill="' + LEAF + '" stroke="' + BROWN + '" stroke-width="1.4"/>' +
    '<ellipse cx="304" cy="124" rx="24" ry="10" fill="' + LEAF + '" stroke="' + BROWN + '" stroke-width="1.4"/>' +
    '<ellipse cx="348" cy="120" rx="22" ry="10" fill="' + LEAF + '" stroke="' + BROWN + '" stroke-width="1.4"/>' +
    '<ellipse cx="280" cy="102" rx="24" ry="10" fill="' + LEAF + '" stroke="' + BROWN + '" stroke-width="1.4"/>' +
    '<ellipse cx="328" cy="102" rx="24" ry="10" fill="' + LEAF + '" stroke="' + BROWN + '" stroke-width="1.4"/>' +
    path('M246,18 V142 M274,18 V142 M302,18 V142 M330,18 V142 M358,18 V142 M218,52 H382 M218,84 H382 M218,116 H382', SLATE, 1.1) +
    lab(100, 172, 'thưa: ít lá', 'coarse: less', GREEN, 22) +
    lab(300, 172, 'mịn: nhiều lá', 'fine: more', BROWN, 22) +
    lab(200, 230, 'cùng 100 g lá, sao khác?', 'both 100 g, why differ?', RED, 22),
    266
  );

  var figC2 = card(
    rect(18, 16, 364, 134, '#f8fafc', LINE, 1.6, 8) +
    rect(152, 26, 96, 108, '#e2e8f0', LINE, 2, 4) +
    rect(152, 126, 96, 10, '#ffffff', RED, 1.4) +
    millipede(168, 136, 5, 0.75) +
    dot(64, 34, 4, BLUE) + dot(96, 42, 4, BLUE) + dot(304, 34, 4, BLUE) + dot(336, 42, 4, BLUE) +
    lab(200, 188, 'mưa lớn bò vào lớp: làm gì?', 'rain drives indoors: do?', RED, 22),
    230
  );

  var figP1 = card(
    rect(12, 18, 376, 134, '#f8fafc', LINE, 1.6, 8) +
    rect(44, 114, 312, 28, SOIL, null) +
    millipede(154, 96, 6, 0.9) +
    lab(200, 52, 'đất hấp + lá + cuốn chiếu', 'steamed soil + leaves', INK, 22) +
    lab(200, 188, 'chất khoáng có về đất không?', 'do minerals return?', RED, 22),
    230
  );

  var figP2 = card(
    rect(10, 18, 380, 136, '#ffffff', LINE, 1.8, 12) +
    lab(200, 58, 'Cây héo, gốc thối có 3 con', 'Wilted plant, 3 millipedes', INK, 22) +
    lab(200, 108, 'cuốn chiếu: nó cắn chết?', 'at rotted base: they did it?', INK, 22) +
    lab(200, 192, 'Tú nhầm ở đâu?', 'Where is Tu wrong?', RED, 22),
    234
  );

  var figP3 = card(
    litterPanel(18, 16, 364, 136, { leaves: 5, dry: true, sun: true }) +
    lab(200, 190, 'mùa khô thêm 2 tháng?', 'dry season +2 months?', RED, 22),
    232
  );

  var figP4 = card(
    rect(18, 18, 364, 136, '#f8fafc', LINE, 1.6, 8) +
    lab(200, 54, '60 con · 0,5 g · 25 ngày', '60 · 0.5 g · 25 days', BLUE, 22) +
    lab(200, 108, 'giữ 20% · còn lại là phân', 'keep 20% · rest is pellets', BROWN, 22) +
    lab(200, 192, 'tổng phân là bao nhiêu g?', 'total droppings in g?', RED, 22),
    234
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
      ['A', '20%', '30'],
      ['B', '80%', '2'],
      ['C', '30%', '4'],
      ['D', '60%', '15']
    ];
    var s = lab(56, 28, 'Cách', 'Plan', SLATE, 22) +
      lab(178, 28, 'Lá chưa mục', 'Unrotted', SLATE, 22) +
      lab(318, 28, 'Vào lớp', 'Indoors', SLATE, 22);
    rows.forEach(function (r, i) {
      var y0 = 62 + i * 62;
      s += rect(16, y0, 368, 56, '#ffffff', '#94a3b8', 1.4, 8, ' class="plan-row" data-plan="' + r[0] + '" data-leaf="' + r[1].replace('%', '') + '" data-in="' + r[2] + '"') +
        same(56, y0 + 36, r[0], INK, 22) +
        same(178, y0 + 36, r[1], INK, 22) +
        same(318, y0 + 36, r[2], INK, 22);
    });
    return card(s + lab(200, 326, '≤ 40% và ≤ 5 con: ?', '≤ 40% & ≤ 5/wk: ?', RED, 22), 366);
  })();

  var figA1 = card(
    rect(18, 18, 164, 120, '#f8fafc', LINE, 1.6, 8) +
    '<ellipse cx="100" cy="76" rx="44" ry="20" fill="#86efac" stroke="' + GREEN + '" stroke-width="1.6"/>' +
    rect(218, 18, 164, 120, '#f8fafc', LINE, 1.6, 8) +
    '<ellipse cx="300" cy="76" rx="44" ry="20" fill="' + LEAF + '" stroke="' + BROWN + '" stroke-width="2.4"/>' +
    lab(100, 166, 'lá xoài non', 'soft leaf', GREEN, 22) +
    lab(300, 166, 'lá già dai', 'tough leaf', BROWN, 22) +
    lab(200, 226, 'nghi gì và kiểm sao?', 'suspect and test?', RED, 22),
    262
  );

  var figA2 = card(
    rect(24, 18, 156, 114, '#ffffff', LINE, 1.8, 10) +
    rect(220, 18, 156, 114, '#ffffff', LINE, 1.8, 10) +
    rect(50, 74, 104, 40, SOIL, BROWN, 1.4, 4) +
    rect(246, 74, 104, 40, SOIL, BROWN, 1.4, 4) +
    lab(102, 158, 'hộp A', 'box A', INK, 22) +
    lab(298, 158, 'hộp B', 'box B', INK, 22) +
    lab(200, 218, 'thử công bằng sao?', 'fair test how?', RED, 22),
    258
  );

  var figA3 = card(
    rect(20, 18, 360, 134, '#ffffff', '#64748b', 1.8, 12) +
    lab(200, 56, 'Con nhiều chân ghê quá,', 'Creepy many-legged bug,', INK, 22) +
    lab(200, 104, 'sao không giẫm chết đi?', 'why not step on it?', INK, 22) +
    lab(200, 186, 'Con giải thích em sao?', 'How do you explain?', '#334155', 22),
    224
  );

  var altShred = q('Chiếc lá khô nguyên được cuốn chiếu thân tròn có hai đôi chân mỗi đốt gặm thành nhiều viên phân nhỏ màu nâu.', 'Whole dry leaf chewed by a round-bodied millipede with two leg pairs per segment into tiny brown pellets.');
  var altMicrobe = q('Lớp lá mục và viên phân nâu có sợi nấm trắng bám trên bề mặt ngoài để phân giải chất hữu cơ.', 'Rotting leaves and brown pellets with white fungal threads growing over their outer surface.');
  var altMoist = q('Cuốn chiếu nằm dưới thảm lá ẩm có giọt nước mưa rơi xuống để giữ ẩm và tránh nắng.', 'Millipede under a damp leaf layer with raindrops falling to keep moisture and shade.');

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
    id: 'b8-millipede',
    version: 1,
    minutes: 30,
    summary: q(
      'Mở rộng hệ sinh thái: cuốn chiếu làm gì dưới đống lá mục giúp lá biến mất nhanh?',
      'Extension on ecosystems and ecological factors: what do millipedes do under rotting leaves to speed decay?'
    ),
    terms: [
      q('hệ sinh thái', 'ecosystem'),
      q('sinh vật phân giải', 'decomposer'),
      q('chất hữu cơ', 'organic matter'),
      q('chất khoáng', 'minerals'),
      q('diện tích tiếp xúc', 'surface area'),
      q('độ ẩm', 'moisture'),
      q('nhân tố sinh thái', 'ecological factor')
    ],
    videos: [
      { kind: 'video', lang: 'vi', source: 'Nhật Ký Côn Trùng', verified: '2026-12-31', title: q('Cuốn chiếu ở vườn Việt Nam: thân tròn, bò chậm, hai đôi chân mỗi đốt', 'Millipedes in a Vietnamese garden: round body, slow crawl, two leg pairs per ring (in Vietnamese)'), url: 'https://www.youtube.com/watch?v=4-JZ7iZ-4K8' },
      { kind: 'video', lang: 'en', source: 'Still Garden', verified: '2026-12-31', title: q('Cuốn chiếu ăn lá khô và để lại viên phân nhỏ (tiếng Anh)', 'Millipedes feeding on dry leaves and leaving tiny pellets'), url: 'https://www.youtube.com/watch?v=wG-2b95ZmAk' }
    ],
    steps: {
      hook: {
        scenario: q(
          'Cuối mùa khô, lá rụng ngập mắt cá chân dưới tán rừng Cát Tiên. Sang mùa mưa vài tháng, lớp lá dày ấy vơi đi trông thấy. Lật lớp lá ẩm lên sẽ gặp những con cuốn chiếu nâu sẫm đang bò chậm rì rồi cuộn tròn lại.',
          'Late in the dry season, fallen leaves pile ankle-deep in Cat Tien forest. A few months into the rains, that thick carpet shrinks noticeably. Lifting damp leaves reveals dark-brown millipedes curling into tight spirals.'
        ),
        prompt: q(
          'Cuốn chiếu đang làm gì dưới đống lá mục để lớp lá dày vơi nhanh đến vậy?',
          'What are millipedes doing under the rotting leaves that helps the thick carpet shrink so fast?'
        ),
        figure: {
          svg: figHook,
          alt: q('Trái: lớp lá rụng dày có cuốn chiếu bò dưới tán cây. Phải: vài tháng sau lá vơi hẳn còn nhiều viên phân nhỏ, kèm dấu hỏi.', 'Left: thick fallen leaves with a millipede crawling. Right: months later leaves mostly gone with tiny pellets, with a question mark.')
        },
        options: [
          { text: q('Chúng ăn sạch lá rồi biến toàn bộ thành thịt và vỏ nên đất chẳng nhận thêm gì', 'They eat all the leaves and turn every bit into body weight, leaving nothing for soil') },
          { text: q('Chúng gặm lá mục thành vụn, thải ra viên phân nhỏ, rồi sinh vật khác làm tiếp', 'They chew rotting leaves to bits, drop small pellets, and other living things carry on') },
          { text: q('Chúng đào hố kéo hết lá nguyên xuống sâu hàng mét để giấu kín khỏi mặt đất', 'They dig deep burrows and drag whole leaves metres underground out of sight') }
        ],
        answer: 1,
        reveal: q('Cuốn chiếu gặm lá mục thành mảnh vụn, giữ lại một ít, còn phần lớn thải ra thành viên phân. Nấm và vi khuẩn trong lớp lá ẩm nhận phần việc tiếp theo.', 'Millipedes chew rotting leaves into bits, keep a little and drop most of it as pellets. Fungi and bacteria in the damp litter take over from there.')
      },

      explore: {
        intro: q(
          'Ô mẫu giả sử là góc vườn râm ẩm có lá khô và vài con cuốn chiếu; các ca ở trò 1 đều là giả sử. Con đoán trước rồi mới xem kết quả.',
          'The supposed baseline patch is a shady damp garden corner with dry leaves and a few millipedes; game 1 cases are supposed. Guess first, then see the result.'
        ),
        widget: 'b8-millipede/lab',
        tasks: [
          { id: 'b8vd-t1', auto: true, text: q('Mở Lá mục nhanh hơn hay chậm hơn? Đoán đúng ngay lần đầu ở 4 câu.', 'Open Do the leaves rot faster or slower? Get 4 cases right on the first guess.') },
          { id: 'b8vd-t2', auto: true, text: q('Mở Dấu này nói gì? Đoán đúng ngay lần đầu ở 4 câu.', 'Open What does this clue say? Get 4 cases right on the first guess.') },
          { id: 'b8vd-t3', auto: false, text: q('Tự trả lời rồi đánh dấu: vì sao cắm bảng tên hay đổi cây chổi không đổi tốc độ lá mục, còn lưới mịn chặn cuốn chiếu lại đổi?', 'Answer for yourself, then tick: why do a garden sign or new broom change nothing while fine mesh blocking millipedes does?') }
        ]
      },

      why: {
        blocks: [
          {
            type: 'chain',
            title: q('Ai làm việc gì dưới thảm lá ẩm?', 'Who does what under the damp leaf carpet?'),
            items: [
              { svg: figShred, alt: altShred,
                text: q('Cuốn chiếu gặm lá rụng thành vụn nhỏ, giữ lại rất ít; phần lớn **chất hữu cơ** thải thành phân.', 'Millipedes chew fallen leaves into tiny bits; they retain little, excreting most **organic matter** as pellets.') },
              { svg: figMicrobe, alt: altMicrobe,
                text: q('Nấm, vi khuẩn là **sinh vật phân giải**, bám mặt ngoài lá và phân để tạo **chất khoáng**.', 'Fungi and bacteria are **decomposers**: they grow on outer surfaces of leaves and pellets, turning them into **minerals**.') },
              { svg: figMoist, alt: altMoist,
                text: q('**Độ ẩm** là **nhân tố sinh thái** giúp lá mềm, giữ nước cho cuốn chiếu và vi sinh vật.', '**Moisture** is a key **ecological factor** that softens leaves, keeps millipedes hydrated, and fuels fungi and bacteria.') }
            ]
          },
          { type: 'callout', kind: 'myth', text: q('Cuốn chiếu là rết hay cắn người? Không: cuốn chiếu thân tròn, bò chậm, hai đôi chân mỗi đốt, không cắn mà chỉ cuộn tròn tự vệ.', 'Are millipedes biting centipedes? No: millipedes are round and slow with two leg pairs per ring, curling up instead of biting.') },
          {
            type: 'check',
            question: mc('b8vd-c1', 'explain',
              q('Giả sử hai túi lưới đều đựng 100 g lá khô: lưới thưa cho cuốn chiếu vào, lưới mịn chỉ cho nấm và vi khuẩn vào. Sau ba tháng túi thưa vơi hẳn. Vì sao?',
                'Suppose two mesh bags each hold 100 g dry leaves: coarse mesh lets millipedes in, fine mesh admits only fungi and bacteria. After three months coarse has far less left. Why?'),
              [
                [q('Túi thưa thoáng gió hơn nên lá trong đó khô nhanh, vụn thành bụi rồi lọt ra ngoài', 'The coarse bag is airier, so its leaves dry fast, crumble to dust and fall out'),
                  q('Hai túi cùng nằm trong đất ẩm. Lá khô ráo thì mục nhanh hay mục chậm hơn?', 'Both bags lie in damp soil. Do dry leaves rot faster or slower?')],
                [q('Cuốn chiếu tiêu hoá hết sạch chất hữu cơ thành khí nên không để lại mảnh nào trong túi', 'Millipedes digested every bit of organic matter into gas, leaving nothing inside the bag'),
                  q('Đề đã nhắc cuốn chiếu thải phần lớn thức ăn ra thành phân — sao viên phân ấy lại mất nhanh hơn lá nguyên?', 'The prompt notes millipedes excrete most of what they eat — why do those pellets vanish faster?')],
                [q('Cuốn chiếu gặm lá thành mảnh vụn nhỏ làm tăng diện tích tiếp xúc cho nấm và vi khuẩn', 'Millipedes shred leaves into tiny bits, boosting surface area for fungi and bacteria'),
                  q('Gặm nhỏ lá tạo thêm nhiều bề mặt tiếp xúc để nấm và vi khuẩn bám kín, phân giải nhanh hơn hẳn.', 'Shredding leaves creates far more surface area for fungi and bacteria to attack and break down faster.'), true],
                [q('Nấm và vi khuẩn bị lỗ lưới mịn chặn lại hết nên trong túi mịn không có sinh vật nào sống', 'Fungi and bacteria were blocked by the fine mesh so zero microbes lived inside that bag'),
                  q('Đề nói rõ túi lưới mịn vẫn cho nấm và vi khuẩn đi qua — chỉ có cuốn chiếu là bị chặn lại.', 'The prompt states fungi and bacteria pass through fine mesh — only millipedes are blocked.')]
              ],
              q('Dù cuốn chiếu chỉ giữ lại phần nhỏ, việc gặm lá thành mảnh vụn và viên phân làm tăng mạnh diện tích tiếp xúc để nấm và vi khuẩn bám vào phân giải nhanh hơn nhiều so với lá nguyên tấm.',
                'Though millipedes retain little, shredding leaves into tiny fragments and pellets greatly increases surface area, letting fungi and bacteria break them down far faster than whole leaves.'),
              { svg: figC1, alt: q('Hai túi lưới đựng 100 g lá: túi lưới thưa có cuốn chiếu còn ít lá, túi lưới mịn còn nhiều lá, hỏi vì sao.', 'Two mesh bags with 100 g leaves: coarse mesh with millipedes has less left, fine mesh has much left, asking why.') })
          },
          {
            type: 'chain',
            title: q('Số đo thật ngoài tự nhiên', 'Real measurements from nature'),
            items: [
              { svg: figRealNum, alt: q('Hai khung số đo thật: Việt Nam 280 loài cuốn chiếu, 6 loài châu Phi giữ 7 đến 26 phần trăm; rừng Cát Tiên cuối mùa khô có 800 đến 1 000 g lá trên mét vuông.', 'Two real-data boxes: Vietnam 280 species, 7 to 26 percent retained; Cat Tien 800 to 1 000 g/m2 leaf litter.'),
                text: q('Việt Nam có 280 loài; rừng Cát Tiên 800–1 000 g/m² lá; 6 loài châu Phi giữ 7–26%.', 'Vietnam has 280 species; Cat Tien holds 800–1 000 g/m² litter; 6 African species keep 7–26%.') },
              { svg: figShred, alt: altShred,
                text: q('Trong **hệ sinh thái** rừng và vườn, cuốn chiếu làm việc cùng nấm, vi khuẩn và các sinh vật đất khác.', 'In forest and garden **ecosystems**, millipedes work alongside fungi, bacteria, and other soil life.') }
            ]
          },
          { type: 'callout', kind: 'myth', text: q('Lá rụng dưới gốc cây chỉ là rác? Không hẳn: đó còn là thức ăn và chỗ ở của nhiều sinh vật đất.', 'Are fallen leaves just rubbish? Not quite: they are also food and shelter for many soil creatures.') },
          {
            type: 'check',
            question: mc('b8vd-c2', 'real-world',
              q('Giả sử sau trận mưa lớn, nhiều cuốn chiếu từ đống lá sát tường bò qua khe cửa vào lớp học. Người lớn nên làm gì trước?',
                'Suppose heavy rain drives millipedes from a leaf pile by the wall under the classroom door. What should adults do first?'),
              [
                [q('Dời đống lá ẩm ra xa cửa, bịt khe cửa rồi dùng bìa cứng đưa cuốn chiếu ra ngoài vườn', 'Move the damp leaf pile away from the door, seal the gap, and carry them on cardboard'),
                  q('Dời nơi trú ẩm xa cửa và bịt khe chặn đường vào lớp, còn bìa cứng giúp đưa chúng ra vườn an toàn.', 'Moving damp shelter away and sealing the gap stops entry, while cardboard returns them safely.'), true],
                [q('Phun thuốc diệt côn trùng khắp vườn để từ nay không còn con nào bò vào lớp học nữa', 'Spray insecticide over the whole garden so that none will ever crawl into class again'),
                  q('Thuốc còn giết những con nào khác trong vườn? Rồi ai gặm lớp lá rụng năm sau?', 'What else in the garden would the spray kill? And who would chew next year’s leaves?')],
                [q('Gom hết lá rụng trong cả khu vườn đem đốt cho sạch, để cuốn chiếu không còn chỗ trú', 'Rake up and burn every fallen leaf in the garden so they have nowhere left to shelter'),
                  q('Đốt lá thì có khói, đất cũng mất lớp che. Chỉ đống lá sát cửa gây chuyện, sao phải bỏ cả vườn lá?', 'Burning makes smoke and bares the soil. Only the pile by the door is a problem, so why clear the whole garden?')],
                [q('Mở rộng cửa lớp ra thêm rồi cứ để yên đó, đợi trời nắng lên thì chúng sẽ tự bò về vườn', 'Open the door wider and leave them be; once the sun is out they will crawl back alone'),
                  q('Chờ như vậy thì trong lúc đó các bạn ngồi học ra sao? Trận mưa sau có lặp lại không?', 'What happens in class while you wait? And will it happen again with the next rain?')]
              ],
              q('Mưa lớn làm ngập chỗ trú nên cuốn chiếu bò tìm chỗ ráo. Người lớn nên dời đống lá ra xa cửa, bịt khe cửa và dùng bìa cứng hoặc chổi hốt đưa chúng về vườn, không chạm tay trần.',
                'Heavy rain floods their shelter, pushing them onto dry floors. Adults should move leaves away, seal door gaps, and use cardboard or a dustpan to return them without bare-hand contact.'),
              { svg: figC2, alt: q('Cánh cửa lớp học có khe hở dưới chân và cuốn chiếu bò vào khi trời mưa, hỏi người lớn nên làm gì.', 'Classroom door with a bottom gap and a millipede crawling in during rain, asking what adults should do.') })
          },
          { type: 'callout', kind: 'warning', text: q('Không bắt cuốn chiếu bằng tay trần, không đưa sát mắt vì nhiều loài tiết chất làm rát da và mắt; con dẹt chạy nhanh có thể là rết thì tránh xa, gọi người lớn; chạm phải thì rửa tay bằng xà phòng.', 'Do not touch millipedes bare-handed or hold near eyes, as many secrete irritating fluid; flat fast runners may be centipedes—stay back and call an adult; wash hands with soap if touched.') }
        ]
      },

      summary: {
        figure: { svg: figSummary, alt: q('Tóm tắt bốn ý: cuốn chiếu gặm vụn lá, tăng bề mặt tiếp xúc, nấm và vi khuẩn phân giải, cần độ ẩm.', 'Summary of four points: shredding leaves, more surface area, fungi and bacteria break down, needs moisture.') },
        keyPoints: [
          { svg: figShred, alt: altShred, text: q('Cuốn chiếu gặm lá mục thành vụn nhỏ và viên phân.', 'Millipedes shred dead leaves into tiny bits and pellets.') },
          { svg: figMicrobe, alt: altMicrobe, text: q('Mảnh vụn tăng diện tích tiếp xúc cho nấm, vi khuẩn.', 'Shredded bits boost surface area for fungi and bacteria.') },
          { svg: figMoist, alt: altMoist, text: q('Độ ẩm giúp lá mềm và sinh vật phân giải hoạt động.', 'Moisture softens leaves and keeps decomposers active.') },
          { svg: figRealNum, alt: q('Số đo thật: Việt Nam 280 loài; 6 loài châu Phi giữ 7–26%.', 'Real data: 280 Vietnam species; 6 African species keep 7–26%.'), text: q('Không bắt bằng tay trần; phân biệt cuốn chiếu với rết.', 'Never handle bare-handed; tell millipedes apart from centipedes.') }
        ],
        links: [
          { lesson: 'b8-ecosystem', note: q('Nối bài Hệ sinh thái: cuốn chiếu hỗ trợ sinh vật phân giải khép kín vòng tuần hoàn chất.', 'Links to Ecosystems: millipedes assist decomposers in returning nutrients to the soil.') },
          { lesson: 'b8-ecological-factors', note: q('Nối bài Nhân tố sinh thái: độ ẩm và ánh nắng quyết định hoạt động của sinh vật dưới thảm lá.', 'Links to Ecological factors: moisture and sunlight govern life under the leaf litter.') }
        ]
      },

      practice: {
        questions: [
          mc('b8vd-p1', 'connect',
            q('Nối Hệ sinh thái: cho đất đã hấp chín (không còn nấm, vi khuẩn), lá khô và cuốn chiếu vào lọ ẩm. Chất khoáng có trở về đất như ngoài vườn không, vì sao?',
              'Link to Ecosystems: steamed soil (no fungi or bacteria), dry leaves, and millipedes are placed in a damp jar. Do minerals return like outdoors, and why?'),
            [
              [q('Không như ngoài vườn, vì cuốn chiếu chỉ gặm vụn lá, còn nấm, vi khuẩn mới tạo chất khoáng', 'Not like outdoors: millipedes only shred leaves while fungi and bacteria free minerals'),
                q('Cuốn chiếu làm nhỏ lá thành phân, nhưng cần nấm và vi khuẩn mới phân giải chất hữu cơ thành chất khoáng.', 'Millipedes shred leaves into pellets, yet fungi and bacteria are needed to turn organic matter into minerals.'), true],
              [q('Có như ngoài vườn, vì chỉ cần có cuốn chiếu gặm lá là chất khoáng tự sinh ra đầy đủ ngay', 'Yes just like outdoors, because millipedes chewing leaves release all minerals on their own'),
                q('Cuốn chiếu giữ vai trò gặm nhỏ lá hay trực tiếp biến đổi hết chất hữu cơ thành chất khoáng?', 'Do millipedes shred leaves mechanically, or convert all organic matter into minerals alone?')],
              [q('Nhanh hơn ngoài vườn, vì hấp chín đất giúp tiêu diệt nấm cạnh tranh thức ăn với cuốn chiếu', 'Faster than outdoors, because steaming removes fungi that would compete with millipedes'),
                q('Trong tự nhiên, nấm và vi khuẩn cản trở hay phối hợp cùng cuốn chiếu để trả chất khoáng về đất?', 'In nature, do fungi and bacteria hinder millipedes, or team up with them to return minerals?')],
              [q('Không có gì thay đổi với lá, vì cuốn chiếu không thể gặm bất kì mẩu lá nào khi thiếu nấm', 'Nothing changes in the leaves, because millipedes can never chew any leaf without fungi'),
                q('Cuốn chiếu vẫn có thể gặm nhỏ lá ẩm thành vụn, nhưng bước phân giải tiếp theo thành chất khoáng mới bị tắc.', 'Millipedes can still shred damp leaves, yet the final breakdown into minerals stalls without microbes.')]
            ],
            q('Chất khoáng không trở về đất như ngoài vườn: cuốn chiếu chỉ gặm nhỏ lá thành mảnh vụn và viên phân, còn nấm và vi khuẩn mới là sinh vật phân giải chính chuyển chất hữu cơ thành chất khoáng.',
              'Minerals do not return as they do outdoors: millipedes mainly shred leaves into fragments and pellets, whereas fungi and bacteria are the key decomposers converting organic matter into minerals.'),
            { svg: figP1, alt: q('Lọ kín chứa đất đã hấp chín, lá khô và cuốn chiếu, hỏi chất khoáng có trở về đất không.', 'Jar with steamed soil, dry leaves, and millipede, asking whether minerals return to soil.') }),
          mc('b8vd-p2', 'find-error',
            q('Bạn Tú thấy một cây rau con héo rũ, gốc đã thối nhũn và có 3 con cuốn chiếu bò quanh nên kết luận chắc chắn cuốn chiếu đã cắn chết cây. Tú nhầm ở đâu?',
              'Tu sees a wilted seedling with a rotted base and 3 millipedes nearby, concluding they certainly killed the plant. Where is Tu wrong?'),
            [
              [q('Ba con này tới uống nước ở gốc, hút cạn nước trong thân nên cây rau mới héo rũ như vậy', 'The three came to drink at the base and sucked the stem dry, so the plant wilted'),
                q('Miệng cuốn chiếu để gặm vụn hay để hút? Thiếu nước thì gốc cây có thối nhũn không?', 'Is a millipede’s mouth made for chewing or sucking? Would a thirsty plant have a rotten base?')],
              [q('Cuốn chiếu đúng là thủ phạm cắn chết mọi cây khoẻ, nhưng 3 con thì quá ít nên phải có đàn lớn hơn', 'Millipedes always kill healthy plants, yet 3 are too few so a larger swarm must be hiding'),
                q('Cuốn chiếu chủ yếu ăn xác thực vật mục hay chuyên đi cắn chết cây rau đang khoẻ?', 'Do millipedes mostly feed on decaying plant matter, or hunt down healthy seedlings?')],
              [q('Cuốn chiếu không bao giờ chạm tới bất kì cây sống nào dù cây yếu hay đang thối nhũn', 'Millipedes never touch any living plant at all, even if it is weak or already rotting'),
                q('Cần nói cẩn thận: cuốn chiếu thường ăn đồ mục nhưng đôi khi vẫn có thể gặm cây non rất yếu.', 'Be careful: millipedes mostly eat dead matter, yet they can occasionally nibble very weak seedlings.')],
              [q('Cuốn chiếu thường tới ăn phần đã thối sẵn; nên kiểm thêm sâu, ốc sên hay nấm gây thối gốc', 'Millipedes mostly eat already-rotted tissue; also check pests, snails, or root fungi'),
                q('Thấy cuốn chiếu ở gốc đã thối chưa đủ kết luận chúng gây chết cây; đôi khi chúng gặm cây yếu nên cần kiểm thêm nguyên nhân khác.', 'Finding millipedes on a rotted base does not prove they caused it; check pests, snails, or fungi too.'), true]
            ],
            q('Cuốn chiếu thường ăn xác thực vật đang mục nên hay tìm tới gốc cây đã thối sẵn; dù đôi khi chúng có thể gặm cây non yếu, Tú chưa nên đổ lỗi ngay mà cần kiểm thêm sâu, ốc sên hoặc nấm gây thối gốc.',
              'Millipedes usually feed on decaying tissue and gather around already-rotted stems; while they may occasionally nibble weak seedlings, Tu should also check for pests, snails, or rot fungi.'),
            { svg: figP2, alt: q('Khung ghi lời bạn Tú thấy cây héo gốc thối có 3 cuốn chiếu nên kết luận nó cắn chết, hỏi Tú nhầm ở đâu.', 'Frame quoting Tu blaming 3 millipedes at a rotted seedling base, asking where Tu is wrong.') }),
          mc('b8vd-p3', 'what-if',
            q('Giả sử mùa khô năm nay ở khu rừng kéo dài thêm 2 tháng so với mọi năm. Chuyện gì dễ xảy ra với lớp lá rụng?',
              'Suppose the forest dry season lasts 2 months longer than usual this year. What is likely to happen to the leaf litter?'),
            [
              [q('Lá rụng phân giải nhanh gấp đôi vì nắng nóng đốt lá giòn ra thành chất khoáng ngay', 'Fallen leaves break down twice as fast because hot sun turns brittle leaves into minerals'),
                q('Nắng khô làm lá giòn dễ gãy thật, nhưng có chuyển chất hữu cơ thành chất khoáng được không?', 'Dry sun makes leaves brittle, yet does sunlight alone turn organic matter into soil minerals?')],
              [q('Lá khô nên cuốn chiếu, nấm và vi khuẩn chậm lại, lá mục chậm và dày thêm', 'Dry litter slows millipedes, fungi, and bacteria, so dead leaves decay slowly and build up'),
                q('Thiếu độ ẩm khiến lá cứng, cuốn chiếu trốn xuống sâu hoặc chết, nấm và vi khuẩn kém hoạt động nên lá ứ dày.', 'Low moisture keeps leaves tough, drives millipedes deeper, and slows microbes so litter builds up.'), true],
              [q('Cuốn chiếu ăn nhiều hơn để lấy nước trong lá, nên lớp lá vơi nhanh hơn mọi năm', 'Millipedes eat more to get water from the leaves, so the litter shrinks faster than usual'),
                q('Lá khô giòn còn bao nhiêu nước? Gặp lúc khô, cuốn chiếu ra ăn hay trốn đi?', 'How much water is left in crisp leaves? When it is dry, do millipedes feed or hide?')],
              [q('Lá vẫn mục như mọi năm, vì nấm và vi khuẩn ở đâu cũng có, khô hay ẩm đều vậy', 'Leaves rot as usual, because fungi and bacteria are everywhere, dry or damp alike'),
                q('Nấm và vi khuẩn có cần độ ẩm để sinh trưởng và phân giải chất hữu cơ không?', 'Do fungi and bacteria need moisture to grow and break down organic matter?')]
            ],
            q('Mùa khô kéo dài làm thảm lá khô lâu: cuốn chiếu, nấm và vi khuẩn giảm hoạt động, lánh xuống sâu hoặc chết bớt, khiến lá mục chậm hẳn và chất dày thêm trên mặt đất.',
              'A longer dry season leaves litter parched: millipedes, fungi and bacteria slow down, shelter deeper or die off, so dead leaves rot much slower and pile up thicker.'),
            { svg: figP3, alt: q('Thảm lá khô dày dưới nắng gắt kéo dài thêm 2 tháng, kèm dấu hỏi chuyện gì xảy ra.', 'Thick dry leaf litter under hot sun for 2 extra months, with a question mark.') }),
          {
            id: 'b8vd-p4', type: 'numeric', kind: 'compute',
            prompt: q(
              'Giả sử góc vườn có 60 con cuốn chiếu, mỗi con ăn 0,5 g lá khô mỗi ngày trong 25 ngày; giữ 20%, còn lại là phân. Tổng lượng phân là bao nhiêu gam?',
              'Suppose a garden corner has 60 large millipedes. Each eats 0.5 g dry leaf per day for 25 days; its body retains 20%, and the rest becomes droppings. How many grams of droppings are produced in total?'
            ),
            figure: { svg: figP4, alt: q('Khung ghi 60 con, 0,5 g mỗi ngày, 25 ngày, cơ thể giữ 20 phần trăm, hỏi tổng lượng phân tính bằng gam.', 'Box showing 60 millipedes, 0.5 g/day, 25 days, 20 percent retained, asking total droppings in grams.') },
            answer: 600, tolerance: 0, unit: q('g', 'g'),
            commonErrors: [
              { value: 750, feedback: q('Đó là tổng lượng lá cả 60 con đã ăn; con đã trừ đi 20% phần cơ thể giữ lại chưa?', 'That is total leaf eaten by all 60 millipedes; have you subtracted the 20% retained yet?') },
              { value: 150, feedback: q('Con đang tính 20% phần cơ thể giữ lại; đề hỏi 80% phần thải ra thành phân cơ mà?', 'You computed the 20% retained in the body; does the prompt ask for the 80% excreted as droppings?') },
              { value: 24, feedback: q('Đó là lượng phân thải ra trong 1 ngày thôi; con đã nhân đủ 25 ngày chưa?', 'That is droppings for just 1 day; have you multiplied by all 25 days yet?') }
            ],
            wrongFeedback: q('Kiểm lại hai bước: tính tổng gam lá ăn trong 25 ngày, rồi lấy 80% (phần thải ra phân) nhé?', 'Recheck two steps: total grams of leaves eaten over 25 days, then take 80% (the excreted part)?'),
            hint: q('Tính 60 · 0,5 · 25 để ra tổng gam lá đã ăn, rồi nhân với 80% vì cơ thể chỉ giữ 20% nhé?', 'Compute 60 · 0.5 · 25 for total grams eaten, then take 80% since 20% is retained?'),
            explain: q('Tổng lá ăn trong 25 ngày là 60 · 0,5 · 25 = 750 g. Cơ thể giữ 20%, nên phần thải ra phân chiếm 80%: 750 · 80% = 600 g.',
              'Total leaf eaten over 25 days is 60 · 0.5 · 25 = 750 g. Since 20% is retained, 80% becomes droppings: 750 · 80% = 600 g.')
          },
          {
            id: 'b8vd-p5', type: 'order', kind: 'explain',
            prompt: q(
              'Con xếp đúng 5 chặng biến chiếc lá già trên cành thành chất khoáng để rễ cây hút lại.',
              'Put the 5 stages in order turning a fallen leaf back into minerals for tree roots.'
            ),
            figure: { svg: figP5, alt: q('Năm ô số trống đánh số 1, 2, 3, 4, 5 nối bằng mũi tên cho câu sắp xếp năm chặng.', 'Five empty numbered boxes 1 to 5 linked by arrows for ordering five stages.') },
            items: [
              { text: q('Lá già rụng xuống đất', 'Old leaves fall to the ground') },
              { text: q('Mưa làm lá mềm, nấm mọc trên lá', 'Rain softens leaves and fungi grow on them') },
              { text: q('Cuốn chiếu gặm lá thành mảnh vụn', 'Millipedes chew leaves into tiny fragments') },
              { text: q('Nấm và vi khuẩn phân giải viên phân', 'Fungi and bacteria break down the pellets') },
              { text: q('Rễ cây hút chất khoáng', 'Tree roots absorb the minerals') }
            ],
            wrongFeedback: q('Chưa đúng trình tự. Con tìm xem chặng nào phải xảy ra rồi thì chặng kia mới bắt đầu được?', 'Not the right order yet. Which stage must happen before another can begin?'),
            hint: q('Thử lấy từng cặp thẻ mà hỏi: việc nào là nguyên nhân, việc nào là kết quả?', 'Take the cards in pairs and ask: which one is the cause and which is the result?'),
            explain: q('Lá già rụng xuống đất; mưa làm lá mềm và nấm mọc trên lá; cuốn chiếu gặm lá thành mảnh vụn; nấm và vi khuẩn phân giải viên phân; cuối cùng rễ cây hút chất khoáng.',
              'Old leaves fall; rain softens them and fungi grow; millipedes shred them into bits; fungi and bacteria break down pellets; tree roots absorb minerals.')
          },
          mc('b8vd-p6', 'real-world',
            q('Bảng bốn cách dọn vườn trường giả sử sau 6 tháng: trường cần lá chưa mục nhiều nhất 40% và số cuốn chiếu vào lớp nhiều nhất 5 con mỗi tuần. Chọn cách nào?',
              'Table of four supposed school-garden plans after 6 months: the school needs at most 40% unrotted leaves and at most 5 millipedes indoors per week. Which plan fits?'),
            [
              [q('Cách A, vì lá chưa mục chỉ còn 20% là thấp nhất trong cả bốn cách thử nghiệm', 'Plan A, leaving just 20% unrotted leaves, the lowest of all four plans'),
                q('Cách A lá mục rất tốt thật, nhưng 30 con vào lớp mỗi tuần có đạt mốc nhiều nhất 5 con không?', 'Plan A decays leaves well, yet does 30 millipedes per week meet the at-most-5 limit?')],
              [q('Cách B, vì chỉ có 2 con vào lớp mỗi tuần là ít nhất trong bảng số liệu này', 'Plan B, allowing just 2 millipedes indoors per week, the fewest in the table'),
                q('Cách B ít cuốn chiếu vào lớp thật, nhưng lá chưa mục tới 80% có đạt mốc nhiều nhất 40% không?', 'Plan B keeps millipedes out, yet does 80% unrotted leaves meet the at-most-40% limit?')],
              [q('Cách C, vì lá chưa mục 30% và chỉ 4 con vào lớp mỗi tuần, đạt cả hai điều kiện', 'Plan C, with 30% unrotted leaves and 4 millipedes per week, meeting both limits'),
                q('Cách C đạt cả hai mốc: lá chưa mục 30% (≤ 40%) và cuốn chiếu vào lớp 4 con/tuần (≤ 5).', 'Plan C satisfies both limits: 30% unrotted leaves (≤ 40%) and 4 indoors per week (≤ 5).'), true],
              [q('Cách D, vì lá chưa mục 60% và 15 con vào lớp nằm gọn ở khoảng giữa của bảng', 'Plan D, with 60% unrotted leaves and 15 millipedes per week near the middle'),
                q('So 60% với mốc 40% và 15 con với mốc 5 con xem cách D có đạt điều kiện nào không?', 'Compare 60% with 40% and 15 with 5 — does Plan D pass either condition?')]
            ],
            q('Chỉ cách C đạt cả hai điều kiện: lá chưa mục 30% (≤ 40%) và cuốn chiếu vào lớp 4 con/tuần (≤ 5). A có quá nhiều con vào lớp (30), B còn quá nhiều lá chưa mục (80%), D trượt cả hai.',
              'Only Plan C meets both limits: 30% unrotted leaves (≤ 40%) and 4 indoors per week (≤ 5). A lets 30 indoors, B leaves 80% unrotted, and D fails both.'),
            { svg: figP6, alt: q('Bảng bốn cách dọn vườn trường giả sử A, B, C, D: A 20 phần trăm và 30 con; B 80 phần trăm và 2 con; C 30 phần trăm và 4 con; D 60 phần trăm và 15 con.', 'Table of four supposed garden plans: A 20% and 30; B 80% and 2; C 30% and 4; D 60% and 15.') })
        ]
      },

      apply: {
        intro: q(
          'Ba tình huống giả sử về hai loại lá mềm dai khác nhau, phép thử số lượng cuốn chiếu và câu hỏi của em nhỏ.',
          'Three supposed cases on soft versus tough leaves, a fair test of millipede numbers, and a younger sibling’s question.'
        ),
        questions: [
          mc('b8vd-a1', 'real-world',
            q('Giả sử hai hộp giống nhau có cùng khối lượng lá, độ ẩm và số cuốn chiếu: hộp lá xoài non mềm vơi rất nhanh, hộp lá già dai dày vơi rất chậm. Nghi gì và kiểm sao?',
              'Suppose two identical boxes have equal leaf mass, moisture and millipedes: soft young mango leaves shrink fast, tough old leaves shrink slowly. What to suspect and test?'),
            [
              [q('Nghi đàn cuốn chiếu ở hộp lá già lười ăn hơn; thả thêm mười con nữa vào hộp ấy rồi chờ vài ngày', 'Suspect the millipedes in the tough-leaf box eat less; add ten more to it and wait some days'),
                q('Thêm mười con thì hai hộp khác nhau tới hai điều. Lúc đầu, hai hộp khác nhau ở điều gì?', 'With ten more, the boxes differ in two ways. At the start, what was the one difference?')],
              [q('Nghi do độ dai của lá; cân hai lượng bằng nhau đặt chung một hộp ẩm có cuốn chiếu rồi cân lại sau vài ngày', 'Suspect leaf toughness; put equal weighed amounts in one damp box and reweigh later'),
                q('Đặt chung một hộp ẩm với cùng đàn cuốn chiếu rồi cân lại cho thấy rõ chúng gặm loại lá nào nhanh hơn.', 'Putting equal weighed amounts together in one damp box and reweighing tests which leaf they eat faster.'), true],
              [q('Nghi hộp lá non được giữ ẩm hơn; tưới thêm nước vào hộp lá già rồi xem nó có vơi nhanh lên không', 'Suspect the soft-leaf box is damper; water the tough-leaf box and see whether it shrinks faster'),
                q('Đề cho biết hai hộp ẩm như nhau. Vậy còn điều gì khác nhau giữa hai hộp?', 'The question says both boxes are equally damp. So what else differs between them?')],
              [q('Nghi lá non nhẹ hơn nên ăn mau hết; đếm xem mỗi hộp có bao nhiêu chiếc lá rồi so với nhau', 'Suspect soft leaves are lighter so they run out sooner; count the leaves in each box and compare'),
                q('Hai hộp đã cùng khối lượng lá. Đếm số lá có cho biết loại nào dễ gặm hơn không?', 'Both boxes hold the same mass. Would a leaf count tell you which kind is easier to chew?')]
            ],
            q('Khi khối lượng, độ ẩm và số cuốn chiếu giống nhau, điểm khác chính là độ dai của lá. Đặt hai lượng lá cân bằng nhau vào chung một hộp ẩm có cuốn chiếu rồi cân phần còn lại sau vài ngày để kiểm.',
              'With mass, moisture and millipede count equal, leaf toughness is the prime suspect. Place equal weighed amounts of both in one damp box with millipedes and reweigh what remains after a few days.'),
            { svg: figA1, alt: q('Trái: lá xoài non mềm; phải: lá già dai dày, hỏi nghi nguyên nhân gì và kiểm tra ra sao.', 'Left: soft young mango leaf; right: tough old thick leaf, asking what to suspect and test.') }),
          mc('b8vd-a2', 'real-world',
            q('Giả sử muốn kiểm xem nhiều cuốn chiếu hơn có làm lá mục nhanh hơn không. Bày phép thử thế nào cho công bằng?',
              'Suppose you want to test whether more millipedes make leaves rot faster. How should you set up a fair test?'),
            [
              [q('Cho nhiều cuốn chiếu vào hộp lá ẩm trong bóng râm và cho ít cuốn chiếu vào hộp lá khô ngoài sân nắng', 'Put more millipedes in a shady damp box and fewer in a sunny dry box outdoors'),
                q('Đổi cả độ ẩm, nắng lẫn số cuốn chiếu thì sao biết lá mục nhanh hơn là do cuốn chiếu?', 'Changing moisture, sunlight and millipede count at once hides which factor sped decay.')],
              [q('Chỉ làm đúng hai hộp: một hộp thả 10 con, một hộp thả 20 con rồi nhìn mắt thường sau hai ngày', 'Use only two boxes, 10 versus 20 millipedes, and eyeball both after two days'),
                q('Chỉ hai hộp và hai ngày chưa đủ, lại thiếu hộp 0 con để đối chứng và cần cân khối lượng lá còn lại.', 'Just two boxes for two days lacks a 0-millipede control, repeats, and proper weighing.')],
              [q('Dùng lá xoài non mềm cho hộp nhiều cuốn chiếu và lá già dày cho hộp ít cuốn chiếu rồi cân sau một tháng', 'Use soft young leaves for more millipedes and tough old leaves for fewer, weighing after a month'),
                q('Dùng hai loại lá khác độ mềm ngay từ đầu thì phép so sánh số lượng cuốn chiếu không còn công bằng.', 'Using two different leaf types from the start ruins any fair test of millipede numbers.')],
              [q('Giữ cùng loại lá, khối lượng, hộp, ẩm, chỗ đặt; chỉ đổi số cuốn chiếu (có mức 0 con), nhiều hộp, cân lá còn', 'Keep leaf type, mass, box, moisture and spot equal; vary only count (with 0-control), repeats, weigh left'),
                q('Giữ mọi nhân tố khác cố định, có nhóm đối chứng 0 con, lặp lại nhiều hộp và cân lá còn lại giúp phép thử công bằng.', 'Holding every other factor constant, including a 0-millipede control, multiple boxes and weighing remaining leaves is fair.'), true]
            ],
            q('Phép thử công bằng cần giữ cùng loại lá, khối lượng lá, hộp, độ ẩm và chỗ đặt; chỉ đổi số cuốn chiếu (có nhóm 0 con để đối chứng); lặp lại nhiều hộp mỗi mức và cân lượng lá còn lại.',
              'A fair test keeps leaf type, mass, box, moisture and location identical, varies only millipede count (including a 0-millipede control) across multiple boxes, and weighs remaining leaves.'),
            { svg: figA2, alt: q('Hai hộp đất trung tính hộp A và hộp B, kèm dấu hỏi cách thử công bằng số cuốn chiếu.', 'Two neutral soil boxes A and B, with a question mark on running a fair test.') }),
          {
            id: 'b8vd-a3', type: 'open', kind: 'explain',
            prompt: q(
              'Em nhỏ thấy cuốn chiếu bò dưới gốc cây liền hỏi: "Con nhiều chân nhìn ghê quá, sao anh chị không giẫm chết nó đi?" Con giải thích cho em thế nào?',
              'A younger sibling sees a millipede under a tree and asks: "That many-legged bug looks creepy—why not step on it?" How do you explain?'
            ),
            figure: { svg: figA3, alt: q('Khung trung tính ghi câu hỏi Con nhiều chân ghê quá sao không giẫm chết đi kèm dấu hỏi.', 'Neutral frame quoting Creepy many-legged bug why not step on it, with a question mark.') },
            points: [
              q('Cuốn chiếu không cắn người, gặp động chỉ cuộn tròn lại để tự vệ.', 'Millipedes do not bite; they just curl into a spiral to defend themselves.'),
              q('Chúng gặm vụn lá rụng giúp nấm, vi khuẩn trả chất khoáng cho đất nuôi cây.', 'They shred dead leaves so fungi and bacteria return minerals to feed trees.'),
              q('Không giẫm nhưng cũng không bắt bằng tay trần vì dịch tiết có thể làm rát da.', 'Do not step on them, yet never touch bare-handed as secretions can irritate skin.')
            ],
            model: q(
              'Cuốn chiếu không cắn người đâu, thấy động nó chỉ cuộn tròn lại thôi. Nó đang gặm vụn lá rụng thành phân để nấm và vi khuẩn trả chất khoáng cho đất nuôi cây lớn. Mình để yên cho nó làm việc, không giẫm mà cũng không bắt bằng tay trần kẻo rát da nhé.',
              'Millipedes do not bite—they just curl into a ball when startled. They shred fallen leaves into pellets so fungi and bacteria return minerals to feed the trees. Let us leave them to work without stepping on them or touching them bare-handed.'
            ),
            explain: q('Câu trả lời cần nói rõ cuốn chiếu không cắn người, giúp gặm vụn lá rụng để trả chất khoáng nuôi cây, và nhắc em không bắt bằng tay trần.',
              'A complete reply explains that millipedes do not bite, help shred fallen leaves to return minerals to trees, and reminds the child not to handle them bare-handed.')
          }
        ],
        mission: q(
          'Nhiệm vụ ở nhà (không cần cuốn chiếu thật): lấy 2 chiếc lá khô giống nhau, để nguyên 1 chiếc, xé chiếc kia thành nhiều mảnh nhỏ; đặt lên giấy, vẽ viền quanh chiếc lá nguyên và quanh từng mảnh nhỏ rồi so tổng chiều dài đường viền; tìm và vẽ một chiếc lá mục bị thủng trong vườn; viết 2 câu nhận xét.',
          'At-home task (no live millipedes needed): take 2 identical dry leaves, keep 1 whole and tear the other into small pieces; trace the outline of the whole leaf and all small pieces on paper to compare total perimeter; find and sketch a perforated rotting leaf in a garden; write 2 sentences.'
        )
      },

      review: {
        cards: [
          { id: 'b8vd-r1', front: q('Cuốn chiếu làm công việc gì giúp đống lá rụng biến mất nhanh hơn?', 'What job do millipedes do that helps fallen leaves disappear faster?'),
            back: q('Chúng gặm lá mục thành mảnh vụn nhỏ và thải phần lớn ra thành viên phân ẩm, làm tăng mạnh diện tích tiếp xúc cho nấm và vi khuẩn.', 'They shred dead leaves into tiny bits and damp pellets, greatly increasing surface area for fungi and bacteria.') },
          { id: 'b8vd-r2', front: q('Nếu chỉ có cuốn chiếu mà không có nấm và vi khuẩn thì lá rụng có thành chất khoáng như ngoài vườn không?', 'With millipedes alone and no fungi or bacteria, do leaves return to minerals as they do outdoors?'),
            back: q('Không: cuốn chiếu chỉ gặm nhỏ lá, còn nấm và vi khuẩn mới là sinh vật phân giải chính biến chất hữu cơ thành chất khoáng.', 'No: millipedes mainly shred leaves, whereas fungi and bacteria are the key decomposers turning organic matter into minerals.') },
          { id: 'b8vd-r3', front: q('Vì sao cuốn chiếu thường trốn dưới lớp lá ẩm và ít khi bò trên mặt sân nắng gắt?', 'Why do millipedes hide under damp leaves instead of crawling on hot sunny ground?'),
            back: q('Vỏ cuốn chiếu giữ nước kém nên chúng cần độ ẩm và chỗ tối mát; ngoài ra độ ẩm cũng làm lá mềm để gặm dễ hơn.', 'Their shells lose water easily so they need damp, shady shelter; moisture also softens leaves for chewing.') },
          { id: 'b8vd-r4', front: q('Làm sao phân biệt nhanh cuốn chiếu với con rết?', 'How can you quickly tell a millipede apart from a centipede?'),
            back: q('Cuốn chiếu thân tròn, bò chậm, có hai đôi chân ngắn mỗi đốt và hay cuộn tròn; rết thân dẹt, chạy nhanh, chỉ có một đôi chân dài mỗi đốt.', 'Millipedes are round and slow with two short leg pairs per segment and curl up; centipedes are flat and fast with one long leg pair per segment.') },
          { id: 'b8vd-r5', front: q('Cần giữ quy tắc an toàn nào khi gặp cuốn chiếu hoặc con vật nhiều chân ngoài vườn?', 'What safety rules matter when meeting millipedes or many-legged creatures outdoors?'),
            back: q('Không bắt bằng tay trần và không đưa sát mắt vì nhiều loài tiết chất làm rát da, mắt; thấy con dẹt chạy nhanh nghi là rết thì tránh xa, gọi người lớn; chạm phải thì rửa tay bằng xà phòng.', 'Never touch bare-handed or hold near eyes since secretions can irritate skin and eyes; stay back from fast flat runners and call an adult; wash with soap if touched.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
