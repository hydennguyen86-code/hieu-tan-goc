/* Lesson: c8-super-glue — Keo dán sắt: trong chai thì lỏng, ra ngoài sao cứng ngay? /
 * Super glue: liquid in the bottle, so why does it set at once outside?
 * Bài mở rộng phần Phản ứng hoá học và Tốc độ phản ứng (KHTN 8).
 *
 * Kĩ năng đo:
 * - c8-kd-why: c8kd-c1 c8kd-p1 c8kd-p2 c8kd-p3 c8kd-a1
 * - c8-kd-act: c8kd-c2 c8kd-p4 c8kd-p5 c8kd-p6 c8kd-a2 c8kd-a3
 *
 * Nguồn tham khảo (đọc/xem ngày 2026-12-31; mục [trích] chỉ đọc đoạn trích đã kiểm chứng):
 * - Henkel, https://dm.henkel-dam.com/is/content/henkel/Medical-Best-Practices-Flyer [trích]:
 *   keo cứng nhờ hơi ẩm trên bề mặt; toả nhiệt; độ ẩm 40–60%; khe không quá 0,008 inch (khoảng 0,2 mm); giữ được sau vài giây, cứng hẳn sau 24 giờ.
 * - Cyberbond, https://www.viamonte.net/wp-content/uploads/2024/06/cyberbook.pdf [trích]:
 *   lớp càng mỏng càng nhanh; độ ẩm dưới 30% rất chậm, trên 80% mối dán yếu; mặt có tính acid làm chậm; ấm hơn 10 độ C nhanh gấp đôi; đổ nhiều nóng tới 150 độ C.
 * - Chenso, https://www.chenso.com/instant_adhesives.pdf [trích]:
 *   trong chai có một chút acid yếu để giữ keo lỏng; giữ được trong vòng một phút, cứng hẳn sau 24 giờ.
 * - Panacol, https://pulsar.com.tr/kimya/wp-content/uploads/2021/12/cyanolit-241f-english-tds-panacol-adhesive.pdf [trích]:
 *   khối lượng riêng 1,1 g trên mỗi xăngtimét khối; nhựa PVC khoảng 5 giây, thép 10 giây.
 * - SAO LẠI NHƯ THẾ?, https://www.youtube.com/watch?v=l49AR9bxRVY [xem]:
 *   keo cứng vì các phân tử nối thành chuỗi chứ không phải khô như áo ướt; lớp ẩm trên bề mặt khơi mào; trong chai có chất ổn định tính acid.
 * - Moltrel, https://www.youtube.com/watch?v=AGrTPNXS_7U [xem]:
 *   cùng lời giải thích; ví phân tử như kẹp giấy nối thành dây; giọt dày thì cứng chậm.
 *
 * Quy ước số liệu: mọi con số trong câu hỏi (trừ số đo thật có nguồn ở trên) đều là giả sử (ghi rõ trên màn hình). */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card;

  var INK = '#0f172a', RED = '#dc2626', BLUE = '#1d4ed8', GREEN = '#15803d', LINE = '#334155',
    SLATE = '#64748b', PLASTIC = '#cbd5e1', GLUE = '#bae6fd', DROP = '#38bdf8', ORANGE = '#f97316';

  function nbVi(s) {
    return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')
      .replace(/(\d) (mm|cm|cm²|cm³|g|kg|%|độ|giây|phút|giờ|câu)(?![a-zà-ỹ²³])/g, '$1\u00a0$2');
  }
  function nbEn(s) {
    return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')
      .replace(/(\d) (mm|cm|cm²|cm³|g|kg|%|°C|s|sec|min|hours?|sentences?)(?![a-z²³])/g, '$1\u00a0$2');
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
  function path(d, stroke, sw, fill) {
    return '<path d="' + d + '" fill="' + (fill || 'none') + '" stroke="' + (stroke || LINE) + '" stroke-width="' + (sw || 2) + '"/>';
  }
  function dot(cx, cy, r, fill, stroke, sw) {
    return '<circle cx="' + cx + '" cy="' + cy + '" r="' + r + '" fill="' + fill + '"' +
      (stroke ? ' stroke="' + stroke + '" stroke-width="' + (sw || 1.2) + '"' : '') + '/>';
  }
  function go(x1, y1, x2, y2, c, w) { return S.arrow(x1, y1, x2, y2, c || BLUE, w || 3.4); }

  function bottle(cx, cy, uncapped) {
    var s = rect(cx - 20, cy - 36, 40, 62, '#f8fafc', LINE, 1.8, 6) +
      rect(cx - 16, cy - 16, 32, 28, '#93c5fd', LINE, 1.2, 3);
    if (uncapped) {
      s += rect(cx - 6, cy - 48, 12, 12, '#e2e8f0', LINE, 1.4, 2) +
        path('M' + (cx + 26) + ',' + (cy - 18) + ' L' + (cx + 34) + ',' + (cy - 34) + ' L' + (cx + 42) + ',' + (cy - 18) + ' Z', LINE, 1.4, '#e2e8f0');
    } else {
      s += path('M' + (cx - 8) + ',' + (cy - 36) + ' L' + cx + ',' + (cy - 54) + ' L' + (cx + 8) + ',' + (cy - 36) + ' Z', LINE, 1.6, '#e2e8f0');
    }
    return s;
  }

  function jointSection(cx, cy, gap, opts) {
    opts = opts || {};
    var g = gap || 10;
    var topY = cy - Math.round(g / 2) - 22;
    var botY = cy + Math.round(g / 2);
    var s = rect(cx - 66, topY, 132, 22, PLASTIC, LINE, 1.6, 3) +
      rect(cx - 66, botY, 132, 22, PLASTIC, LINE, 1.6, 3) +
      rect(cx - 62, topY + 22, 124, g, GLUE, DROP, 1.2);
    s += path('M' + (cx - 58) + ',' + (topY + 22) + ' L' + (cx - 40) + ',' + (topY + 19) + ' L' + (cx - 22) + ',' + (topY + 22) + ' L' + (cx - 4) + ',' + (topY + 19) + ' L' + (cx + 14) + ',' + (topY + 22) + ' L' + (cx + 32) + ',' + (topY + 19) + ' L' + (cx + 58) + ',' + (topY + 22), LINE, 1.2);
    s += path('M' + (cx - 58) + ',' + botY + ' L' + (cx - 40) + ',' + (botY + 3) + ' L' + (cx - 22) + ',' + botY + ' L' + (cx - 4) + ',' + (botY + 3) + ' L' + (cx + 14) + ',' + botY + ' L' + (cx + 32) + ',' + (botY + 3) + ' L' + (cx + 58) + ',' + botY, LINE, 1.2);
    if (opts.moist) {
      [-40, -14, 14, 40].forEach(function (dx) {
        s += dot(cx + dx, topY + 23, 2.3, BLUE) + dot(cx + dx + 4, botY - 1, 2.3, BLUE);
      });
    }
    if (opts.vinegar) {
      [-36, -12, 12, 36].forEach(function (dx) {
        s += dot(cx + dx, botY - 1, 2.6, '#d97706');
      });
    }
    return s;
  }

  function molBox(cx, cy, chained) {
    var s = rect(cx - 60, cy - 36, 120, 72, '#f8fafc', LINE, 1.6, 8);
    if (!chained) {
      var pts = [[-36, -14], [-8, -20], [28, -12], [-26, 14], [6, 18], [34, 12]];
      pts.forEach(function (p) { s += dot(cx + p[0], cy + p[1], 7, ORANGE, LINE, 1.2); });
    } else {
      var c1 = [[-40, -14], [-22, -18], [-4, -12], [14, -18], [32, -12]];
      var c2 = [[-34, 14], [-16, 10], [2, 16], [20, 10], [38, 16]];
      [c1, c2].forEach(function (arr) {
        var d = 'M' + (cx + arr[0][0]) + ',' + (cy + arr[0][1]);
        for (var i = 1; i < arr.length; i++) d += ' L' + (cx + arr[i][0]) + ',' + (cy + arr[i][1]);
        s += path(d, LINE, 2.6);
        arr.forEach(function (p) { s += dot(cx + p[0], cy + p[1], 6.5, ORANGE, LINE, 1.1); });
      });
    }
    return s;
  }

  /* ===== FIGURES ===== */
  var figHook = card(
    bottle(100, 96, false) +
    jointSection(300, 88, 10, { moist: true }) +
    lab(100, 168, 'chai: lỏng', 'in bottle', BLUE, 22) +
    lab(300, 168, 'ép: cứng', 'pressed', ORANGE, 22) +
    same(200, 218, '?', RED, 26),
    240
  );

  var figMols = card(
    molBox(100, 80, false) +
    go(170, 80, 230, 80, BLUE, 3) +
    molBox(300, 80, true) +
    lab(100, 152, 'rời: lỏng', 'free: liquid', ORANGE, 22) +
    lab(300, 152, 'chuỗi: rắn', 'linked: solid', LINE, 22),
    194
  );

  var figMoist = card(
    jointSection(200, 84, 12, { moist: true }) +
    lab(200, 168, 'lớp hơi nước mỏng', 'thin moisture film', BLUE, 22),
    210
  );

  var figBottle = card(
    bottle(200, 94, false) +
    lab(200, 168, 'khô + chút chất acid', 'dry + trace of acid', SLATE, 22),
    210
  );

  var figRealNum = card(
    lab(200, 26, 'Số đo thật của keo dán sắt', 'Real super-glue figures', INK, 22) +
    rect(10, 62, 380, 58, '#ffffff', BLUE, 1.8, 10) +
    lab(200, 86, 'Ẩm 40–60% · khe < 0,2 mm', '40–60% RH · < 0.2 mm', BLUE, 22) +
    rect(10, 132, 380, 58, '#ffffff', ORANGE, 1.8, 10) +
    lab(200, 154, 'Giữ nhanh · 24 giờ cứng', 'Fast hold · 24 h cure', ORANGE, 22),
    208
  );

  var figSummary = card(
    molBox(200, 68, true) +
    path('M200,136 V242', '#cbd5e1', 2) +
    lab(100, 166, 'hơi nước', 'moisture', BLUE, 22) +
    lab(300, 166, 'nối chuỗi', 'chains', ORANGE, 22) +
    lab(100, 218, 'khe < 0,2 mm', 'gap < 0.2 mm', GREEN, 22) +
    lab(300, 218, 'khô + acid', 'dry + acid', SLATE, 22),
    260
  );

  var figC1 = card(
    rect(44, 104, 112, 20, PLASTIC, LINE, 1.6, 3) +
    path('M64,104 Q100,52 136,104 Z', DROP, 1.8, GLUE) +
    jointSection(300, 92, 8, { moist: true }) +
    lab(100, 164, 'giọt dày 3 mm', '3 mm thick drop', BLUE, 22) +
    lab(300, 164, 'ép mỏng', 'pressed thin', ORANGE, 22) +
    lab(200, 226, 'sao cứng khác nhau?', 'why set differently?', RED, 22),
    264
  );

  var figC2 = card(
    jointSection(200, 82, 10) +
    lab(200, 168, 'dán quai ca nhựa bị gãy', 'mend broken plastic handle', INK, 22) +
    lab(200, 228, 'chọn cách nào?', 'which way fits?', RED, 22),
    266
  );

  var figP1 = card(
    rect(46, 102, 108, 12, '#94a3b8', LINE, 1.4, 3) +
    path('M70,102 Q100,74 130,102 Z', LINE, 1.4, '#f8fafc') +
    rect(246, 102, 108, 12, '#94a3b8', LINE, 1.4, 3) +
    path('M270,102 Q300,74 330,102 Z', DROP, 1.4, GLUE) +
    lab(100, 162, 'sữa: nhẹ đi', 'white: less', SLATE, 22) +
    lab(300, 162, 'sắt: như cũ', 'super: same', BLUE, 22) +
    lab(200, 224, 'nói gì về cách cứng?', 'shows what about setting?', RED, 22),
    262
  );

  var figP2 = card(
    rect(12, 18, 376, 134, '#ffffff', LINE, 1.8, 12) +
    lab(200, 58, 'Sấy khô sạch hơi nước', 'Dry away all moisture', INK, 22) +
    lab(200, 108, 'để keo cứng nhanh nhất?', 'so glue sets fastest?', INK, 22) +
    lab(200, 190, 'Phát nhầm ở đâu?', 'Where is Phat wrong?', RED, 22),
    232
  );

  var figP3 = card(
    jointSection(200, 84, 10, { vinegar: true }) +
    lab(200, 168, 'mặt còn vệt chanh khô', 'dried lemon on the face', '#d97706', 22) +
    lab(200, 228, 'nhanh hơn hay chậm hơn?', 'faster or slower?', RED, 22),
    266
  );

  var figP4 = card(
    rect(10, 18, 380, 134, '#f8fafc', LINE, 1.6, 8) +
    lab(200, 56, '50 mối · 4 cm² · 0,01 cm', '50 × 4 cm² × 0.01 cm', BLUE, 22) +
    lab(200, 108, 'mỗi cm³ keo nặng 1,1 g', 'each cm³ weighs 1.1 g', ORANGE, 22) +
    lab(200, 192, 'cần bao nhiêu gam keo?', 'how many grams of glue?', RED, 22),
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
      ['A', '8', '3'],
      ['B', '600', '40'],
      ['C', '25', '22'],
      ['D', '90', '15']
    ];
    var s = lab(56, 28, 'Loại', 'Type', SLATE, 22) +
      lab(178, 28, 'Giữ (giây)', 'Hold (s)', SLATE, 22) +
      lab(318, 28, 'Kéo (kg)', 'Pull (kg)', SLATE, 22);
    rows.forEach(function (r, i) {
      var y0 = 62 + i * 62;
      s += rect(16, y0, 368, 56, '#ffffff', '#94a3b8', 1.4, 8, ' class="trow" data-way="' + r[0] + '" data-sec="' + r[1] + '" data-kg="' + r[2] + '"') +
        same(56, y0 + 36, r[0], INK, 22) +
        same(178, y0 + 36, r[1], INK, 22) +
        same(318, y0 + 36, r[2], INK, 22);
    });
    return card(s + lab(200, 326, '≤ 60 giây và ≥ 20 kg: ?', '≤ 60 s and ≥ 20 kg: ?', RED, 22), 366);
  })();

  var figA1 = card(
    bottle(100, 94, true) +
    bottle(300, 94, false) +
    lab(100, 164, 'hở (đặc)', 'open (thick)', RED, 22) +
    lab(300, 164, 'kín (lỏng)', 'cap (liquid)', BLUE, 22) +
    lab(200, 224, 'nghi gì và kiểm sao?', 'suspect and test?', RED, 22),
    262
  );

  var figA2 = card(
    rect(24, 24, 156, 108, '#ffffff', LINE, 1.8, 8) +
    rect(220, 24, 156, 108, '#ffffff', LINE, 1.8, 8) +
    jointSection(102, 78, 8) +
    jointSection(298, 78, 22) +
    lab(102, 162, 'mẻ mối A', 'joint set A', INK, 22) +
    lab(298, 162, 'mẻ mối B', 'joint set B', INK, 22) +
    lab(200, 220, 'thử công bằng sao?', 'fair test how?', RED, 22),
    260
  );

  var figA3 = card(
    rect(20, 18, 360, 134, '#ffffff', '#64748b', 1.8, 12) +
    lab(200, 58, 'Dính được đủ thứ,', 'Glues so many things,', INK, 22) +
    lab(200, 106, 'sao lỏng trong chai?', 'why liquid inside?', INK, 22) +
    lab(200, 188, 'Con giải thích sao?', 'How do you explain?', '#334155', 22),
    226
  );

  var altMols = q('Hai khung phân tử keo: bên trái các vòng tròn cam rời nhau là thể lỏng, mũi tên sang bên phải nối thành chuỗi dài vướng nhau là thể rắn.', 'Two molecule boxes: left separate orange circles (liquid), arrow to right linked long chains (solid).');
  var altMoist = q('Mặt cắt ngang hai mảnh nhựa xám có lớp keo mỏng xanh nhạt ở giữa và các chấm xanh dương nhỏ biểu diễn lớp hơi nước mỏng trên mặt nhựa.', 'Cross-section of two grey plastic pieces with thin pale-blue glue layer and tiny blue moisture dots on the faces.');
  var altBottle = q('Chai keo nhỏ không ghi nhãn, nắp nhọn đóng kín, bên trong giữ khô và có chút chất tính acid.', 'Small unlabelled pointed-cap glue bottle kept dry with a trace of acid.');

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
    id: 'c8-super-glue',
    version: 1,
    minutes: 30,
    summary: q(
      'Mở rộng phản ứng hoá học: keo lỏng cả tháng trong chai, sao ép hai mảnh nhựa vài giây đã cứng?',
      'Extension on chemical reactions: liquid in the bottle for months, so why does it set in seconds once pressed?'
    ),
    terms: [
      q('phản ứng hoá học', 'chemical reaction'),
      q('chất phản ứng', 'reactant'),
      q('chất mới', 'new substance'),
      q('tốc độ phản ứng', 'reaction rate'),
      q('bề mặt tiếp xúc', 'contact surface'),
      q('toả nhiệt', 'exothermic'),
      q('acid', 'acid'),
      q('độ ẩm', 'humidity'),
      q('khối lượng riêng', 'density')
    ],
    videos: [
      { kind: 'video', lang: 'vi', source: 'SAO LẠI NHƯ THẾ?', verified: '2026-12-31', title: q('Keo dán sắt dính chặt, sao không cứng trong chai?', 'Why does super glue not set in its bottle? (in Vietnamese)'), url: 'https://www.youtube.com/watch?v=l49AR9bxRVY' },
      { kind: 'video', lang: 'en', source: 'Moltrel', verified: '2026-12-31', title: q('Vài giây đã cứng, sao trong chai vẫn lỏng? (tiếng Anh)', 'Super glue sets in seconds. So why not in the bottle?'), url: 'https://www.youtube.com/watch?v=AGrTPNXS_7U' }
    ],
    steps: {
      hook: {
        scenario: q(
          'Cái quai ca nhựa bị gãy, ba nhỏ một giọt keo dán sắt, ép hai mảnh lại, đếm tới mười rồi buông tay: dính cứng. Mà chai keo ấy mua từ tháng trước, lắc lên vẫn nghe lỏng.',
          'A plastic mug handle breaks; Dad adds a drop of super glue, presses both parts, counts to ten and lets go: locked tight. Yet the bottle bought last month still sloshes inside.'
        ),
        prompt: q(
          'Điều gì làm giọt keo lỏng bỗng chuyển thành chất rắn cứng ngay khi ép giữa hai mảnh nhựa?',
          'What turns liquid super glue into a hard solid right when pressed between two plastic pieces?'
        ),
        figure: {
          svg: figHook,
          alt: q('Trái: chai keo nhỏ còn lỏng; phải: mặt cắt hai mảnh nhựa ép sát có lớp keo mỏng ở giữa, kèm dấu hỏi.', 'Left: liquid glue bottle; right: cross-section of two pressed plastic pieces with thin glue layer, plus question mark.')
        },
        options: [
          { text: q('Nước pha sẵn trong keo vừa gặp gió ngoài trời liền bay hơi sạch hết ngay lập tức', 'Water mixed in the glue instantly evaporates into open air the moment it leaves the bottle') },
          { text: q('Keo gặp lớp hơi nước mỏng trên mặt nhựa nên các phân tử nối thành chuỗi rắn', 'Glue meets surface moisture so its molecules link into solid chains') },
          { text: q('Nhựa của cái ca tan chảy ra hoà trộn với không khí lạnh rồi đông cứng lại', 'The mug plastic melts into cool room air and freezes solid again') }
        ],
        answer: 1,
        reveal: q(
          'Trên mặt nhựa luôn có một lớp hơi nước cực mỏng; gặp lớp ẩm ấy, các phân tử keo rời nhau lập tức nối thành chuỗi dài vướng chặt vào nhau tạo chất rắn.',
          'Plastic surfaces hold a microscopic film of moisture; touching it triggers separate glue molecules to link into long tangled chains that form a solid.'
        )
      },

      explore: {
        intro: q(
          'Mối dán mẫu giả sử: hai tấm nhựa sạch, lớp keo dày 0,1 mm, không khí hơi khô; các ca trò 1 đều là giả sử. Đoán trước rồi xem kết quả.',
          'Supposed baseline joint: two clean plastic sheets, 0.1 mm glue layer, slightly dry air; game 1 cases are supposed. Guess first, then see.'
        ),
        widget: 'c8-super-glue/lab',
        tasks: [
          { id: 'c8kd-t1', auto: true, text: q('Mở Keo cứng nhanh hơn hay chậm hơn? Đoán đúng ngay lần đầu ở 4 câu.', 'Open Does the glue set faster or slower? Get 4 cases right on the first guess.') },
          { id: 'c8kd-t2', auto: true, text: q('Mở Dấu này nói gì? Đoán đúng ngay lần đầu ở 4 câu.', 'Open What does this clue say? Get 4 cases right on the first guess.') },
          { id: 'c8kd-t3', auto: false, text: q('Tự trả lời rồi đánh dấu: vì sao đổi màu nhãn chai không đổi tốc độ cứng, còn đổi độ ẩm hay độ dày lại đổi?', 'Answer for yourself, then tick: why does changing label color keep speed unchanged while humidity or layer thickness changes it?') }
        ]
      },

      why: {
        blocks: [
          {
            type: 'chain',
            title: q('Chuyện gì xảy ra khi keo gặp mặt nhựa?', 'What happens when glue meets plastic?'),
            items: [
              { svg: figMols, alt: altMols,
                text: q('Keo trong chai gồm những phân tử nhỏ, rời nhau nên chảy lỏng được.', 'Bottled glue holds small separate molecules, so it flows as a liquid.') },
              { svg: figMoist, alt: altMoist,
                text: q('Trên mặt mọi vật quanh ta gần như luôn bám lớp hơi nước cực mỏng.', 'Almost every everyday surface holds a microscopic film of moisture.') },
              { svg: figMols, alt: altMols,
                text: q('Gặp lớp ẩm ấy, phân tử keo nối tiếp nhau thành chuỗi dài vướng chặt, thành **chất mới** rắn.', 'Touching moisture, glue molecules link into tangled chains, forming a solid **new substance**.') },
              { svg: figBottle, alt: altBottle,
                text: q('Đây là **phản ứng hoá học** **toả nhiệt**; trong chai giữ khô và có chút chất tính **acid** kìm lại.', 'This is an **exothermic** **chemical reaction**; the bottle stays dry with a trace of **acid** holding it back.') },
              { svg: figMoist, alt: altMoist,
                text: q('Keo lỏng len vào khe lồi lõm li ti rồi cứng lại để bám chặt hai mảnh.', 'Liquid glue seeps into tiny surface pits before hardening to grip both parts.') }
            ]
          },
          { type: 'callout', kind: 'myth', text: q('Keo cứng lại giống nước đông thành đá? Không: nước đá gặp ấm lại chảy, còn keo đã cứng thì không trở về keo lỏng như cũ.', 'Does glue set the way water freezes? No: ice melts again when warmed, but set glue never turns back into the old liquid.') },
          {
            type: 'check',
            question: mc('c8kd-c1', 'explain',
              q('Giả sử một giọt keo dày 3 mm nằm trên khay nhựa, sau mười phút bên trong vẫn lỏng; giọt ép mỏng giữa hai tấm nhựa chỉ mười giây đã cứng. Vì sao khác?',
                'Suppose a 3 mm glue drop on a plastic tray stays liquid inside after ten minutes, while a thin pressed drop sets in ten seconds. Why?'),
              [
                [q('Khay nhựa phía dưới hút hết chất tính acid ra khỏi lớp keo ép mỏng trong mười giây', 'The plastic tray pulls all acid out of the thin pressed layer in ten seconds'),
                  q('Nhựa có tự hút hết chất tính acid trong keo ra ngoài trong vài giây không?', 'Does plastic suck acid out of the glue within a few seconds?')],
                [q('Ép mỏng khiến mọi phần keo đều sát mặt nhựa có hơi nước, phản ứng lan kín rất nhanh', 'Pressing thin puts all glue near moist faces so the reaction spreads fast'),
                  q('Lớp mỏng tăng bề mặt tiếp xúc với hơi nước trên cả hai mảnh nhựa nên nối chuỗi kín nhanh.', 'A thin layer gives huge contact with moisture on both faces, linking through rapidly.'), true],
                [q('Giọt keo dày 3 mm chứa nhiều nước lỏng hơn nên cần hơn mười phút để nước bốc hơi', 'The 3 mm drop holds more water so it takes over ten minutes to evaporate'),
                  q('Loại keo này có cứng lại nhờ nước pha bên trong keo bay hơi ra ngoài không?', 'Does this glue harden by evaporating water mixed inside the bottle?')],
                [q('Giọt keo dày 3 mm nặng hơn nên bị kéo xuống làm các phân tử không gặp được không khí', 'The 3 mm drop is heavier so gravity keeps molecules away from room air'),
                  q('Giọt keo nằm hở trên khay nhựa vẫn tiếp xúc không khí — phần bên trong thiếu gì mới chậm?', 'The drop sits open to air on the tray — what is missing deep inside it?')]
              ],
              q('Khi ép mỏng giữa hai tấm nhựa, hầu như mọi phân tử keo đều ở rất gần lớp hơi nước trên hai bề mặt nên phản ứng nối chuỗi lan hết trong vài giây. Giọt dày 3 mm chỉ cứng vỏ ngoài, phần ruột xa mặt nhựa vẫn lỏng.',
                'Pressed thin between two plastic faces, almost every molecule sits close to surface moisture so chain linking finishes in seconds. A 3 mm drop skins over while its core stays liquid.'),
              { svg: figC1, alt: q('Trái: giọt keo vòm dày 3 mm trên khay nhựa; phải: lớp keo ép mỏng giữa hai tấm nhựa, hỏi sao cứng khác nhau.', 'Left: thick 3 mm glue dome on tray; right: thin pressed glue layer between sheets, asking why setting differs.') })
          },
          {
            type: 'chain',
            title: q('Số đo thật từ tài liệu kĩ thuật', 'Real technical figures'),
            items: [
              { svg: figRealNum, alt: q('Hai khung số đo thật: độ ẩm 40–60% và khe mỏng hơn 0,2 mm; giữ được sau vài giây, cứng hẳn sau 24 giờ.', 'Two real-data boxes: 40–60% humidity and gap under 0.2 mm; holds in seconds, full cure in 24 hours.'),
                text: q('Hãng khuyên dùng ở **độ ẩm** 40–60%, khe dán mỏng hơn 0,2 mm.', 'Makers recommend 40–60% **humidity** and a glue gap thinner than 0.2 mm.') },
              { svg: figMoist, alt: altMoist,
                text: q('Vài giây đã giữ tạm, nhưng cần đủ 24 giờ để mối dán cứng hẳn.', 'It holds in seconds, yet needs a full 24 hours to reach full strength.') },
              { svg: figBottle, alt: altBottle,
                text: q('Nhiệt độ ấm hơn 10 độ C có thể làm tốc độ phản ứng tăng gấp đôi.', 'Being 10 °C warmer can double the setting reaction rate.') }
            ]
          },
          { type: 'callout', kind: 'myth', text: q('Keo dán sắt dính được mọi loại nhựa? Không: nhựa trơn như PE, PP ở nắp chai, hộp đựng thì keo này bám rất kém.', 'Does super glue stick to every plastic? No: it grips slippery plastics like PE and PP, used for caps and tubs, very poorly.') },
          {
            type: 'check',
            question: mc('c8kd-c2', 'real-world',
              q('Giả sử ba cần dán lại cái quai ca nhựa bị gãy cho chắc nhất. Cách làm nào hợp lí?',
                'Suppose Dad wants to mend the broken plastic mug handle as strongly as possible. Which method fits?'),
              [
                [q('Nhỏ một giọt nhỏ, ép sát hai mảnh, giữ yên rồi để qua 24 giờ mới dùng', 'Use one small drop, press tight, hold still, then wait 24 hours'),
                  q('Lớp keo mỏng, không bị xê dịch khi đang nối chuỗi và đủ 24 giờ cho mối dán chắc nhất.', 'A thin undisturbed layer given 24 hours cures completely for maximum strength.'), true],
                [q('Bôi thật nhiều keo cho tràn đầy dày cộm quanh chỗ gãy để hai mảnh dính chắc hơn', 'Pile on plenty of glue overflowing around the break to hold tighter'),
                  q('Lớp keo quá dày cứng nhanh hay chậm, và có chắc hơn khe mỏng dưới 0,2 mm không?', 'Does a thick overflowing layer set faster or stronger than a thin gap under 0.2 mm?')],
                [q('Nhúng ướt đẫm cả hai mảnh nhựa trong chậu nước rồi mới nhỏ keo dán lại ngay', 'Soak both plastic pieces dripping wet in water before adding glue'),
                  q('Quá nhiều nước đọng khiến keo cứng bọt loang lổ trên bề mặt nước chứ không bám chặt vào nhựa.', 'Excess water makes glue skin over bubbles instead of bonding cleanly to plastic.')],
                [q('Dán xong nhấc nhẹ hai mảnh ra chỉnh tới chỉnh lui vài lần cho thật thẳng hàng', 'Pull the pieces apart and adjust them several times to line them up'),
                  q('Các chuỗi phân tử đang nối liền mà bị kéo rời ra thì mối dán còn liền chắc không?', 'If forming chains are torn apart repeatedly, can the joint stay strong?')]
              ],
              q('Nhỏ một giọt nhỏ đủ tạo khe mỏng dưới 0,2 mm, ép sát và giữ yên để chuỗi phân tử nối liền, sau đó chờ đủ 24 giờ cho keo cứng hẳn trước khi dùng ca.',
                'One small drop keeps the gap under 0.2 mm; pressing still lets chains form unbroken, and waiting 24 hours lets the joint reach full strength.'),
              { svg: figC2, alt: q('Mặt cắt hai mảnh nhựa của quai ca bị gãy ép lại với lớp keo mỏng, hỏi chọn cách dán nào.', 'Cross-section of broken plastic handle pieces with thin glue layer, asking which method fits.') })
          },
          { type: 'callout', kind: 'warning', text: q('Chỉ người lớn dùng, nơi thoáng, tránh vải bông (sinh nóng). Dính da: ngâm nước xà phòng ấm, đừng giật. Dính mắt: xả nước, tới cơ sở y tế.', 'Adults only, airy place, keep off cotton (it heats up). Stuck skin: soak in warm soapy water, never yank. Eyes: rinse, then see a doctor now.') }
        ]
      },

      summary: {
        figure: { svg: figSummary, alt: q('Tóm tắt bốn ý: hơi nước khơi mào, nối chuỗi dài, khe dưới 0,2 mm, chai khô có acid.', 'Summary of four points: moisture starts, long chains, gap under 0.2 mm, dry acid bottle.') },
        keyPoints: [
          { svg: figMols, alt: altMols, text: q('Phân tử keo rời nhau khi lỏng, nối thành chuỗi dài khi rắn.', 'Glue molecules stay free when liquid and link into chains when solid.') },
          { svg: figMoist, alt: altMoist, text: q('Lớp hơi nước mỏng trên mặt vật khơi mào phản ứng toả nhiệt.', 'Thin surface moisture triggers an exothermic setting reaction.') },
          { svg: figRealNum, alt: q('Độ ẩm 40–60%, khe dưới 0,2 mm, cứng hẳn sau 24 giờ.', '40–60% humidity, gap under 0.2 mm, full cure in 24 hours.'), text: q('Khe mỏng dưới 0,2 mm giữ trong vài giây, cứng hẳn sau 24 giờ.', 'Gaps under 0.2 mm hold in seconds and reach full strength in 24 hours.') },
          { svg: figBottle, alt: altBottle, text: q('Trong chai giữ khô và có chút chất tính acid kìm phản ứng.', 'The bottle stays dry with trace acid holding back the reaction.') }
        ],
        links: [
          { lesson: 'c8-reactions', note: q('Nối Phản ứng hoá học: keo cứng tạo chất mới rắn và toả nhiệt.', 'Links to Chemical reactions: setting creates a new solid and releases heat.') },
          { lesson: 'c8-reaction-rate', note: q('Nối Tốc độ phản ứng: lớp mỏng tăng bề mặt tiếp xúc, ấm hơn phản ứng nhanh hơn.', 'Links to Reaction rate: thinner layers raise contact surface and warmth speeds setting.') }
        ]
      },

      practice: {
        questions: [
          mc('c8kd-p1', 'connect',
            q('Nối Bảo toàn khối lượng: giả sử nhỏ keo sữa và keo dán sắt lên hai đĩa cân; khi cứng, keo sữa nhẹ đi quá nửa, keo dán sắt gần như không đổi. Điều đó nói gì?',
              'Link to Mass conservation: suppose white glue and super glue harden on two scales; white glue loses over half its mass while super glue stays nearly unchanged. What does this show?'),
            [
              [q('Keo dán sắt hút hơi nước trong không khí, vừa đủ bù cho phần chất lỏng đã bay đi', 'Super glue soaks up moisture from the air, just enough to replace the liquid that left'),
                q('Lớp hơi nước trên mặt vật chỉ mỏng tí xíu. Nó có nặng bằng quá nửa giọt keo không?', 'The moisture film is extremely thin. Could it weigh as much as over half a drop of glue?')],
              [q('Cả hai loại keo đều chỉ đông lạnh lại như nước đá nên không có chất nào thay đổi', 'Both glues simply froze like ice with no substance changing at all'),
                q('Nếu không có gì bay đi thì vì sao đĩa keo sữa lại nhẹ đi quá nửa phần keo?', 'If nothing left, why did the white-glue dish lose over half its glue mass?')],
              [q('Keo sữa cứng do nước bay hơi đi, còn keo dán sắt nối phân tử sẵn có nên không hao khối lượng', 'White glue loses its water; super glue links the molecules it has, so mass stays'),
                q('Khối lượng không giảm cho thấy keo dán sắt cứng nhờ phản ứng nối phân tử tại chỗ, không phải bay hơi.', 'Unchanged mass proves super glue hardens by linking its own molecules rather than evaporating.'), true],
              [q('Keo dán sắt cũng mất nước như keo sữa, nhưng nước thoát ra rất chậm nên cân chưa kịp cho thấy nó nhẹ đi', 'Super glue loses water just like white glue, only so slowly that the scale has not shown it yet'),
                q('Đề nói cân sau khi keo đã cứng. Nếu cứng nhờ mất nước thì lúc ấy nước đã đi chưa?', 'It was weighed after setting. If setting came from losing water, would the water be gone by then?')]
            ],
            q('Theo định luật bảo toàn khối lượng, keo sữa nhẹ đi vì dung môi nước bay vào không khí; keo dán sắt gần như giữ nguyên khối lượng vì các phân tử keo tự nối chuỗi thành chất mới tại chỗ.',
              'By mass conservation, white glue loses mass as water evaporates into air, while super glue keeps its mass because its own molecules link in place into a new solid.'),
            { svg: figP1, alt: q('Hai đĩa cân: trái keo sữa nhẹ đi sau khi khô, phải keo dán sắt gần như giữ nguyên khối lượng, hỏi nói gì về cách cứng.', 'Two scales: left white glue got lighter, right super glue kept mass, asking what it shows about setting.') }),
          mc('c8kd-p2', 'find-error',
            q('Bạn Phát nói: "Muốn keo dán sắt cứng nhanh nhất thì sấy hai mảnh nhựa cho không còn một chút hơi nước nào". Phát nhầm ở đâu?',
              'Phat says: "To make super glue set fastest, bake both plastic pieces until zero moisture remains." Where is Phat wrong?'),
            [
              [q('Sấy nóng làm mặt nhựa nhẵn bóng đi nên keo lỏng không còn khe nào để len vào', 'Heating polishes the plastic smooth, so the liquid glue has no pits left to seep into'),
                q('Khe lồi lõm giúp keo bám chắc. Còn Phát đang nói về độ chắc hay về tốc độ cứng?', 'Tiny pits help the glue grip. Is Phat talking about grip or about how fast it sets?')],
              [q('Sấy hai mảnh nhựa chưa đủ, phải sấy cả giọt keo cho nước trong keo bay hết', 'Drying the plastic is not enough; the drop must be dried too so its water all leaves'),
                q('Bên trong chai keo này được giữ khô. Vậy trong giọt keo có sẵn nước để bay đi không?', 'This glue is kept dry in its bottle. So is there water inside the drop to drive off?')],
              [q('Keo dán sắt vốn chỉ cứng được khi hai mảnh nhựa được ngâm chìm hoàn toàn dưới nước', 'Super glue only sets when both plastic pieces are submerged under water'),
                q('Keo chỉ cần lớp hơi nước cực mỏng trên mặt vật hay cần ngâm chìm trong nước?', 'Does super glue need a thin moisture film or full immersion underwater?')],
              [q('Phản ứng cần lớp hơi nước mỏng để khơi mào; sấy quá khô thì keo lại cứng rất chậm', 'Setting needs surface moisture; baking too dry makes glue set slowly'),
                q('Không có lớp hơi nước mỏng trên bề mặt để mở đầu phản ứng nối chuỗi thì keo rất khó cứng nhanh.', 'Without a thin surface moisture film to trigger chain linking, the glue sets very slowly.'), true]
            ],
            q('Phát nhầm cách khô của keo thường với keo dán sắt: keo này cần lớp hơi nước mỏng trên mặt nhựa để khơi mào phản ứng; sấy sạch hơi ẩm làm keo cứng rất chậm.',
              'Phat confuses ordinary drying with super glue: it needs thin surface moisture to start the reaction, so drying all moisture away slows setting sharply.'),
            { svg: figP2, alt: q('Khung ghi lời bạn Phát khuyên sấy sạch hơi nước để keo cứng nhanh nhất, hỏi Phát nhầm ở đâu.', 'Frame quoting Phat advising baking away all moisture for fastest setting, asking where Phat is wrong.') }),
          mc('c8kd-p3', 'what-if',
            q('Giả sử mặt nhựa còn vệt nước chanh đã khô, chưa lau sạch mà đã nhỏ keo dán sắt. Keo cứng nhanh hơn hay chậm hơn, vì sao?', 'Suppose a dried streak of lemon juice is still on the plastic when super glue is dropped on. Does the glue set faster or slower, and why?'),
            [
              [q('Nhanh hơn, vì vệt chanh khô làm mặt nhựa nhám nên keo len vào bám tốt hơn', 'Faster, because the dried streak roughens the plastic so glue seeps in and grips better'),
                q('Bám chắc với cứng nhanh là hai chuyện. Trong chai keo, chút chất acid có việc gì?', 'Gripping well and setting fast are different. What job does the trace of acid do in the bottle?')],
              [q('Chậm hơn, vì vệt chanh có acid nên kìm phản ứng nối chuỗi giống chất giữ keo trong chai', 'Slower, because the lemon streak holds acid that slows chain linking, like the acid in the bottle'),
                q('Acid trong vệt chanh cản bước khơi mào nối chuỗi nên keo cứng chậm hẳn lại.', 'Acid in the lemon streak hinders the start of chain linking, so the glue sets much more slowly.'), true],
              [q('Vẫn như thường, vì vệt chanh đã khô thì trên mặt nhựa không còn lại chất gì', 'No change, because once the lemon juice has dried nothing is left on the plastic'),
                q('Nước bay hơi rồi, sao vẫn còn thấy vệt? Chất chua của chanh có bay theo nước không?', 'The water has gone, so why is a streak still visible? Did the sour substance leave with it?')],
              [q('Nhanh hơn, vì chất chua đẩy nước trong keo bay hơi sớm hơn lúc bình thường', 'Faster, because the sour substance drives water out of the glue sooner than usual'),
                q('Keo dán sắt cứng nhờ nước bay đi, hay nhờ các phân tử nối với nhau?', 'Does super glue set because water leaves, or because its molecules link up?')]
            ],
            q('Nước chanh khô đi nhưng acid của nó còn lại trên mặt nhựa. Giống chút acid giữ keo lỏng trong chai, nó cản phản ứng nối chuỗi nên keo cứng chậm hơn.', 'The lemon juice dries but its acid stays on the plastic. Like the trace of acid that keeps bottled glue liquid, it hinders chain linking, so the glue sets more slowly.'),
            { svg: figP3, alt: q('Mặt cắt hai mảnh nhựa có chấm vàng chỉ vệt nước chanh khô trên mặt dán, hỏi keo cứng nhanh hơn hay chậm hơn.', 'Cross-section of two plastic parts with yellow dots for dried lemon juice on the faces, asking if glue sets faster or slower.') }),
          {
            id: 'c8kd-p4', type: 'numeric', kind: 'compute',
            prompt: q(
              'Giả sử xưởng dán 50 mối; mỗi mối rộng 4 cm², lớp keo dày 0,01 cm; mỗi cm³ keo nặng 1,1 g. Cần bao nhiêu gam keo?',
              'Suppose a shop bonds 50 joints; each joint covers 4 cm² with a 0.01 cm glue layer; each cm³ weighs 1.1 g. How many grams of glue are needed?'
            ),
            figure: { svg: figP4, alt: q('Khung ghi 50 mối, mỗi mối rộng 4 cm², dày 0,01 cm, mỗi cm³ nặng 1,1 g, hỏi cần bao nhiêu gam keo.', 'Box showing 50 joints, 4 cm² area, 0.01 cm thick, 1.1 g per cm³, asking total grams of glue.') },
            answer: 2.2, tolerance: 0, unit: q('g', 'g'),
            commonErrors: [
              { value: 2, feedback: q('Đó mới là tổng số cm³ keo; con đã nhân với khối lượng riêng 1,1 g cho mỗi cm³ chưa?', 'That is only the total cm³ volume; have you multiplied by 1.1 g per cm³?') },
              { value: 0.044, feedback: q('Đó mới là khối lượng keo của một mối dán thôi; cả xưởng cần dán bao nhiêu mối tất cả?', 'That is the glue mass for just one joint; how many joints does the shop bond in total?') },
              { value: 22, feedback: q('Con xem lại hàng thập phân của độ dày 0,01 cm: 4 nhân 0,01 ra 0,04 hay 0,4?', 'Check the decimal place of 0.01 cm: does 4 times 0.01 give 0.04 or 0.4?') }
            ],
            wrongFeedback: q('Kiểm lại từng bước: thể tích một mối -> khối lượng một mối -> nhân với số mối nhé?', 'Recheck step by step: one joint volume -> one joint mass -> multiply by total joints?'),
            hint: q('Lấy diện tích nhân độ dày ra cm³ mỗi mối, nhân khối lượng riêng rồi nhân số mối nhé?', 'Multiply area by thickness for cm³ per joint, times density, then times number of joints?'),
            explain: q('Thể tích một mối là 4 · 0,01 = 0,04 cm³. Khối lượng một mối là 0,04 · 1,1 = 0,044 g. Cả 50 mối cần 0,044 · 50 = 2,2 g keo.',
              'One joint volume is 4 · 0.01 = 0.04 cm³. One joint mass is 0.04 · 1.1 = 0.044 g. For 50 joints: 0.044 · 50 = 2.2 g.')
          },
          {
            id: 'c8kd-p5', type: 'order', kind: 'explain',
            prompt: q(
              'Con xếp đúng 5 chặng từ lúc ép hai mảnh nhựa tới khi lớp keo cứng chặt.',
              'Put the 5 stages from pressing the plastic pieces to a hard bond in order.'
            ),
            figure: { svg: figP5, alt: q('Năm ô số trống đánh số 1, 2, 3, 4, 5 nối bằng mũi tên cho câu sắp xếp năm chặng.', 'Five empty numbered boxes 1 to 5 linked by arrows for ordering five stages.') },
            items: [
              { text: q('Ép hai mảnh, keo lan vào chỗ gồ ghề', 'Press both pieces so glue spreads into tiny grooves') },
              { text: q('Keo chạm lớp hơi nước mỏng trên mặt nhựa', 'Glue touches the thin moisture film on the plastic') },
              { text: q('Vài phân tử keo đầu tiên nối với nhau', 'The first few glue molecules link together') },
              { text: q('Các chuỗi dài ra và vướng chặt vào nhau', 'Chains grow longer and tangle tightly together') },
              { text: q('Lớp keo cứng lại, giữ chặt hai mảnh nhựa', 'The glue hardens and locks both plastic pieces') }
            ],
            wrongFeedback: q('Chưa đúng trình tự. Con tìm xem chặng nào phải xảy ra rồi thì chặng kia mới bắt đầu được?', 'Not the right order yet. Which stage must happen before another can begin?'),
            hint: q('Thử lấy từng cặp thẻ mà hỏi: việc nào là nguyên nhân, việc nào là kết quả?', 'Take the cards in pairs and ask: which one is the cause and which is the result?') ,
            explain: q('Ép hai mảnh cho keo lan vào chỗ gồ ghề; keo chạm lớp hơi nước mỏng; vài phân tử đầu tiên nối nhau; các chuỗi dài ra vướng vào nhau; cuối cùng lớp keo cứng giữ hai mảnh.',
              'Pressing spreads glue into grooves; it meets surface moisture; first molecules link; chains grow and tangle; finally the hardened layer locks both pieces.')
          },
          mc('c8kd-p6', 'real-world',
            q('Bảng bốn loại keo giả sử: việc sửa cần giữ tay không quá 60 giây và chịu sức kéo ít nhất 20 kg. Chọn loại nào?',
              'Table of four supposed glues: the repair needs at most 60 s hold time and at least 20 kg pull strength. Which type fits?'),
            [
              [q('Loại A, vì chỉ cần giữ tay 8 giây là nhanh nhất trong bảng', 'Type A, needing just 8 s hold time, the fastest in the table'),
                q('Loại A giữ 8 giây nhanh thật, nhưng chỉ chịu 3 kg có đạt mức ít nhất 20 kg không?', 'Type A holds in 8 s, yet does 3 kg meet the at-least-20 kg pull target?')],
              [q('Loại B, vì chịu được tới 40 kg là khỏe nhất trong cả bốn loại', 'Type B, holding up to 40 kg, the strongest pull in the table'),
                q('Loại B chịu 40 kg rất khỏe, nhưng giữ tay tới 600 giây có đạt mức không quá 60 giây không?', 'Type B holds 40 kg, yet does 600 s stay within the at-most-60 s limit?')],
              [q('Loại C, với 25 giây giữ tay và chịu 22 kg, đạt cả hai mức', 'Type C, with 25 s hold and 22 kg pull, meeting both limits'),
                q('Loại C đạt đồng thời hai điều kiện: 25 giây (≤ 60 giây) và 22 kg (≥ 20 kg).', 'Type C passes both conditions: 25 s (≤ 60 s) and 22 kg (≥ 20 kg).'), true],
              [q('Loại D, với 90 giây giữ tay và chịu 15 kg nằm ở khoảng giữa', 'Type D, with 90 s hold and 15 kg pull in the middle range'),
                q('So 90 giây với mốc không quá 60 giây và 15 kg với mốc ít nhất 20 kg xem loại D có đạt không?', 'Compare 90 s against 60 s and 15 kg against 20 kg—does Type D pass either?')]
            ],
            q('Chỉ loại C đạt cả hai điều kiện: giữ tay 25 giây (≤ 60 giây) và chịu kéo 22 kg (≥ 20 kg). A quá yếu (3 kg), B chờ quá lâu (600 giây), D trượt cả hai.',
              'Only Type C meets both targets: 25 s hold (≤ 60 s) and 22 kg pull (≥ 20 kg). A is too weak (3 kg), B takes too long (600 s), and D fails both.'),
            { svg: figP6, alt: q('Bảng bốn loại keo giả sử: A 8 giây và 3 kg; B 600 và 40; C 25 và 22; D 90 và 15.', 'Table of four supposed glues: A 8 s and 3 kg; B 600 and 40; C 25 and 22; D 90 and 15.') })
        ]
      },

      apply: {
        intro: q(
          'Ba tình huống giả sử về chai keo đặc quánh, phép thử độ dày lớp keo và câu hỏi của em nhỏ.',
          'Three supposed cases on a thickened bottle, a fair thickness test, and a sibling’s question.'
        ),
        questions: [
          mc('c8kd-a1', 'real-world',
            q('Giả sử hai chai keo cùng loại mở cùng ngày; 3 tuần sau chai trái đặc quánh, chai phải vẫn lỏng; chai trái hở nắp cạnh bồn rửa, chai phải đậy kín trong tủ khô. Nghi gì và kiểm sao?',
              'Suppose two identical bottles opened the same day differ after 3 weeks: left uncapped by sink turned thick, right capped in dry cabinet stayed liquid. Suspect and test?'),
            [
              [q('Nghi hơi nước lọt vào chai; người lớn đặt hai chai mới cùng chỗ, một hở nắp một đậy kín, mỗi tuần nghiêng so độ chảy', 'Suspect moisture entered; adult puts two fresh bottles together, one open one capped, tilting weekly'),
                q('Đặt hai chai mới cùng một chỗ, chỉ đổi mỗi việc hở nắp và đậy kín giúp kiểm trực tiếp vai trò của hơi ẩm lọt vào.', 'Placing two fresh bottles in one spot while varying only the cap directly tests moisture entering.'), true],
              [q('Nghi chai trái bị ánh đèn chiếu vào; người lớn đem cả hai chai đặt vào tủ lạnh 3 tuần rồi mở nắp xem màu keo', 'Suspect room light hit the left bottle; an adult chills both bottles in a fridge for 3 weeks to check color'),
                q('Nếu cả hai chai đều đổi chỗ và không so hở nắp với đậy kín thì sao kiểm được nguyên nhân gây đặc?', 'Chilling both without comparing capped versus uncapped cannot test why it thickened.')],
              [q('Nghi chất lỏng trong chai trái bay hơi bớt; cân chai trái một lần, thấy nhẹ thì kết luận ngay', 'Suspect liquid evaporated from the left bottle; weigh it once and conclude at once if it seems light'),
                q('Cân một lần thì so với số nào? Mà nhẹ đi có cho biết vì sao keo đặc lại không?', 'One weighing: compared with what? And would being lighter show why the glue thickened?')],
              [q('Nghi nhà máy pha nhầm chai trái; mua thêm một chai cùng loại, nghiêng thấy lỏng thì kết luận', 'Suspect a factory mix-up; buy one more bottle of the kind, tilt it and conclude if it flows'),
                q('Chai mới chưa hề bị để hở. Nó cho biết gì về ba tuần vừa qua của chai trái?', 'The new bottle was never left open. What can it tell you about the left bottle’s three weeks?')]
            ],
            q('Chai để hở cạnh bồn rửa khiến hơi nước ẩm lọt vào khơi mào phản ứng làm keo đặc dần. Người lớn kiểm bằng hai chai mới cùng loại đặt cùng một chỗ, một chai hở nắp, một chai đậy kín, mỗi tuần nghiêng xem độ chảy.',
              'Leaving the bottle uncapped near a sink lets moisture enter and thicken the glue. An adult tests two fresh identical bottles in one spot—one uncapped, one capped—tilting weekly to compare flow.'),
            { svg: figA1, alt: q('Hai chai keo: trái hở nắp bị đặc, phải đậy kín vẫn lỏng, hỏi nghi gì và kiểm sao.', 'Two glue bottles: left uncapped thick, right capped liquid, asking what to suspect and test.') }),
          mc('c8kd-a2', 'real-world',
            q('Giả sử xưởng muốn biết lớp keo dày hay mỏng ảnh hưởng thời gian cứng ra sao. Bày phép thử thế nào cho công bằng?',
              'Suppose a workshop wants to test how glue thickness affects setting time. How should they design a fair test?'),
            [
              [q('Thử lớp mỏng trên nhựa ở phòng ẩm, lớp dày trên gỗ ở phòng lạnh rồi so thời gian cứng của hai bên', 'Test the thin layer on plastic in a humid room and thick layer on wood in a cold room'),
                q('Đổi cùng lúc vật liệu, nhiệt độ và độ ẩm thì không biết thời gian thay đổi là do độ dày hay yếu tố khác.', 'Changing material, temperature and humidity together hides the effect of thickness.')],
              [q('Chỉ dán đúng một mối mỏng và một mối dày bằng tay ước lượng rồi đoán xem mối nào cứng trước', 'Glue just one thin and one thick joint by rough feel and guess which set first'),
                q('Ước lượng bằng tay thiếu chính xác về độ dày, và chỉ một mối dễ vướng sai số ngẫu nhiên.', 'Eyeballing thickness is inaccurate and a single joint easily suffers random error.')],
              [q('Dùng hai loại keo khác nhau cho hai mức độ dày và bôi diện tích mối dày lớn gấp ba lần mối mỏng', 'Use two different glues for the two thicknesses and coat triple the area on the thick joint'),
                q('Đổi cả loại keo lẫn diện tích tiếp xúc làm mất công bằng khi muốn đo riêng ảnh hưởng của độ dày.', 'Changing glue type and coated area spoils a fair test of thickness alone.')],
              [q('Cùng nhựa, keo, độ ẩm, nhiệt độ, diện tích; chỉ đổi độ dày bằng miếng chêm; nhiều mối mỗi mức; đo giây hết trượt', 'Same plastic, glue, humidity, warmth and area; vary only thickness with shims; time many joints each'),
                q('Giữ cố định mọi điều kiện, chỉ đổi độ dày bằng miếng chêm với nhiều mối mỗi mức giúp đo công bằng.', 'Holding all other factors fixed and varying only thickness with shims across repeated joints is fair.'), true]
            ],
            q('Phép thử công bằng giữ giống nhau loại nhựa, loại keo, độ ẩm, nhiệt độ và diện tích; chỉ đổi độ dày bằng miếng chêm; dán nhiều mối mỗi mức rồi bấm số giây tới khi hai mảnh không còn trượt.',
              'A fair test keeps plastic, glue, humidity, temperature and area identical, varies only thickness with shims across multiple joints per level, and times seconds until slippage stops.'),
            { svg: figA2, alt: q('Hai khung trung tính mẻ mối A và mẻ mối B, hỏi bày phép thử công bằng ảnh hưởng độ dày tới thời gian cứng.', 'Two neutral frames joint set A and joint set B, asking how to fairly test thickness effect on setting time.') }),
          {
            id: 'c8kd-a3', type: 'open', kind: 'explain',
            prompt: q(
              'Em nhỏ hỏi: "Keo dán sắt dính được đủ thứ, sao nó không dính cứng ngay trong chai của nó?". Con giải thích thế nào?',
              'A younger sibling asks: "Super glue sticks to almost everything—why doesn’t it stick solid inside its own bottle?" How do you explain?'
            ),
            figure: { svg: figA3, alt: q('Khung trung tính ghi câu hỏi sao keo không dính cứng trong chai, hỏi con giải thích sao.', 'Neutral frame quoting why glue does not set inside its bottle, asking how you explain.') },
            points: [
              q('Keo cần lớp hơi nước mỏng để khơi mào phản ứng nối các phân tử thành chuỗi rắn.', 'Glue needs a thin moisture film to trigger molecules linking into solid chains.'),
              q('Trong chai đóng kín được giữ thật khô nên không có hơi nước lọt vào khởi động.', 'The sealed bottle stays dry so no moisture enters to start the reaction.'),
              q('Nhà sản xuất còn thêm chút chất tính acid để kìm phản ứng nên keo giữ lỏng lâu.', 'Makers also add trace acid to hold back the reaction so glue stays liquid.')
            ],
            model: q(
              'Keo dán sắt chỉ cứng khi gặp lớp hơi nước mỏng giúp các phân tử nối thành chuỗi rắn. Bên trong chai đóng kín luôn được giữ thật khô, lại có thêm một chút chất tính acid kìm phản ứng nên các phân tử vẫn rời nhau và keo chảy lỏng.',
              'Super glue only hardens when surface moisture triggers molecules to link into solid chains. Inside the sealed bottle it is kept completely dry, plus a trace of acid holds back the reaction so molecules stay separate and liquid.'
            ),
            explain: q('Câu trả lời cần nêu đủ hai ý: thiếu hơi nước khơi mào nhờ giữ khô kín nắp, và có thêm chút chất tính acid kìm phản ứng nối chuỗi.',
              'A clear reply covers both: keeping the sealed bottle dry blocks the moisture trigger, and trace acid holds back chain linking.')
          }
        ],
        mission: q(
          'Nhiệm vụ ở nhà (không dùng keo dán sắt): nhỏ hai giọt keo sữa bằng nhau lên bìa, một giọt để dày, một giọt miết mỏng; cứ 10 phút chạm nhẹ bằng que tăm xem giọt nào khô trước; viết 2 câu nói keo sữa khô khác keo dán sắt ở chỗ nào.',
          'At-home task (do not use super glue): place two equal drops of white glue on cardboard, leaving one thick and spreading one thin; tap gently with a toothpick every 10 min to see which dries first; write 2 sentences on how white glue drying differs from super glue.'
        )
      },

      review: {
        cards: [
          { id: 'c8kd-r1', front: q('Vì sao keo dán sắt chảy lỏng trong chai nhưng ép giữa hai mảnh nhựa vài giây đã cứng?', 'Why is super glue liquid in the bottle yet sets in seconds between two plastic pieces?'),
            back: q('Trong chai phân tử keo rời nhau; gặp lớp hơi nước mỏng trên mặt nhựa, chúng nối thành chuỗi dài vướng chặt tạo chất mới rắn.', 'Bottled molecules stay separate; meeting thin surface moisture links them into tangled chains forming a new solid.') },
          { id: 'c8kd-r2', front: q('Nhà sản xuất giữ keo không bị cứng trong chai bằng cách nào?', 'How do makers keep super glue from hardening inside its bottle?'),
            back: q('Họ giữ bên trong chai thật khô, đóng kín tránh hơi ẩm và thêm một chút chất tính acid để kìm phản ứng nối chuỗi.', 'They keep the sealed bottle dry to block moisture and add a trace of acid to hold back chain linking.') },
          { id: 'c8kd-r3', front: q('Vì sao bôi lớp keo dán sắt thật dày lại không nhanh và không chắc hơn lớp mỏng?', 'Why is a thick super-glue layer neither faster nor stronger than a thin one?'),
            back: q('Khe mỏng dưới 0,2 mm giúp mọi phần keo sát hơi nước nên phản ứng lan nhanh; lớp quá dày cứng chậm và giòn yếu hơn.', 'Gaps under 0.2 mm keep all glue near moisture for fast curing; overly thick layers set slowly and turn brittle.') },
          { id: 'c8kd-r4', front: q('Keo dán sắt cứng lại khác keo sữa ở điểm cơ bản nào?', 'What is the key difference between how super glue and white glue harden?'),
            back: q('Keo sữa khô do nước bay hơi nên nhẹ đi, còn keo dán sắt cứng nhờ phản ứng nối phân tử sẵn có và toả nhiệt.', 'White glue dries by water evaporation and loses mass, while super glue hardens by exothermic chain linking.') },
          { id: 'c8kd-r5', front: q('Cần giữ quy tắc an toàn nào quanh keo dán sắt?', 'What safety rules matter around super glue?'),
            back: q('Keo dính da, mắt trong vài giây; chỉ người lớn dùng nơi thoáng, xa mặt; dính tay thì ngâm nước ấm xà phòng, đừng giật; dính mắt thì xả nước, không cạy, đi khám ngay; tránh vải bông.', 'Glue bonds skin and eyes in seconds; adults only in airy spaces away from face; soak stuck skin in warm soapy water, never yank; rinse eyes, never force them open, see a doctor now; avoid cotton.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
