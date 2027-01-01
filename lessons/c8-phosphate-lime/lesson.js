/* Lesson: c8-phosphate-lime — Phân lân và vôi: sao không rải chung một lượt? /
 * Phosphate and lime: why not spread them together?
 * Bài mở rộng phần Muối và Phân bón hoá học (KHTN 8).
 *
 * Kĩ năng đo:
 * - c8-lv-why: c8lv-c1 c8lv-p1 c8lv-p2 c8lv-p3 c8lv-a1
 * - c8-lv-act: c8lv-c2 c8lv-p4 c8lv-p5 c8lv-p6 c8lv-a2 c8lv-a3
 *
 * Nguồn tham khảo (đọc/xem ngày 2026-12-31; mục [trích] chỉ đọc đoạn trích đã kiểm chứng;
 * liên kết web đầy đủ nằm trong PROMPT-NC-NEON-KHTN8-172.md):
 * - Đại học Texas A&M (Fraps) [trích]: vôi làm phần lân tan của supe lân đổi thành dạng không tan;
 *   vôi tôi tác dụng mạnh hơn đá vôi nghiền; cần vôi cho đất thì rải riêng, khác lúc với phân.
 * - James 1917 [trích]: 475 g supe lân trộn 25 g vôi (5%): lân tan 21,37% lúc đầu, 20,18% sau 5 ngày, 19,12% sau 20 ngày.
 * - Đại học bang Michigan (E-471) [trích]: không pha phân có lân chung với vôi.
 * - AgroCarta [trích]: supe lân không trộn trực tiếp với vôi hay tro; nên cách nhau 7 tới 14 ngày.
 * - Thư Viện Nông Nghiệp (YouTube, id -NE0wzFe_EE) [xem 5 phút đầu, tiếng Việt]
 * - Sound Agriculture (YouTube, id j1HIClkuLnw) [xem, tiếng Anh]
 *
 * Quy ước số liệu & lưu ý: số ngày chờ tuỳ loại đất và lượng vôi (nói khoảng nửa tháng);
 * phương trình viết gọn cho phản ứng tới cùng, ngoài thật chỉ một phần lân đổi đi;
 * mọi số liệu trong tình huống câu hỏi và Phòng thử ghi rõ giả sử. */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card;

  var INK = '#0f172a', RED = '#dc2626', BLUE = '#1d4ed8', GREEN = '#15803d',
    AMBER = '#ea580c', LINE = '#334155', SLATE = '#64748b',
    BAG = '#e7cfa6', BAG_ST = '#92400e', SOIL = '#78350f', WATER = '#dbeafe',
    INSOL = '#64748b';

  function nbVi(s) {
    return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')
      .replace(/(\d) (kg|g|ngày|câu|lần|chậu|giọt)(?![a-zà-ỹ])/g, '$1\u00a0$2');
  }
  function nbEn(s) {
    return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')
      .replace(/(\d) (kg|g|days?|sentences?|times?|pots?|drops?)(?![a-z])/g, '$1\u00a0$2');
  }
  function q(vi, en) { return { vi: nbVi(vi), en: nbEn(en) }; }
  function lab(x, y, vi, en, fill, size) {
    return S.t(x, y, nbVi(vi), nbEn(en), { size: size || 22, weight: 700, fill: fill || INK });
  }
  function same(x, y, s, fill, size) {
    var v = nbVi(s);
    return S.t(x, y, v, v, { size: size || 22, weight: 800, fill: fill || INK });
  }
  function rect(x, y, w, h0, fill, stroke, sw, rx, extra) {
    return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h0 + '"' +
      (rx ? ' rx="' + rx + '"' : '') + ' fill="' + fill + '"' +
      (stroke ? ' stroke="' + stroke + '" stroke-width="' + (sw || 1.6) + '"' : '') + (extra || '') + '/>';
  }
  function path(d, stroke, sw, fill) {
    return '<path d="' + d + '" fill="' + (fill || 'none') + '" stroke="' + (stroke || LINE) + '" stroke-width="' + (sw || 2) + '"/>';
  }
  function go(x1, y1, x2, y2, c, w) { return S.arrow(x1, y1, x2, y2, c || AMBER, w || 3.2); }

  function pBag(x, y, w, h0) {
    return rect(x, y, w, h0, BAG, BAG_ST, 2, 6) +
      S.t(x + w / 2, y + Math.round(h0 / 2) - 4, 'LÂN', 'P', { size: 22, weight: 800, fill: BAG_ST });
  }
  function limeTrap(cx, yTop, wTop, wBot, h0) {
    var cap = 8, bh = Math.max(58, h0 - cap), bw = Math.max(92, wBot);
    var pts = (cx - wTop / 2) + ',' + yTop + ' ' + (cx + wTop / 2) + ',' + yTop + ' ' +
      (cx + bw / 2) + ',' + (yTop + cap) + ' ' + (cx - bw / 2) + ',' + (yTop + cap);
    return '<polygon points="' + pts + '" fill="#ffffff" stroke="' + SLATE + '" stroke-width="2"/>' +
      rect(cx - bw / 2, yTop + cap, bw, bh, '#ffffff', SLATE, 2, 2) +
      S.t(cx, yTop + cap + 24, 'VÔI', 'LIME', { size: 22, weight: 800, fill: SLATE });
  }
  function beaker(x, y, w, h0, opts) {
    var o = opts || {}, s = rect(x, y, w, h0, '#ffffff', LINE, 2, 4) +
      rect(x + 2, y + Math.round(h0 * 0.25), w - 4, h0 - Math.round(h0 * 0.25) - 2, WATER);
    if (o.blueDots) {
      s += '<circle cx="' + (x + 18) + '" cy="' + (y + 34) + '" r="4" fill="' + BLUE + '"/>' +
        '<circle cx="' + (x + w - 18) + '" cy="' + (y + 42) + '" r="4" fill="' + BLUE + '"/>' +
        '<circle cx="' + (x + w / 2) + '" cy="' + (y + 52) + '" r="4" fill="' + BLUE + '"/>';
    }
    if (o.solid) {
      s += '<circle cx="' + (x + 18) + '" cy="' + (y + h0 - 9) + '" r="5" fill="' + INSOL + '"/>' +
        '<circle cx="' + (x + w / 2) + '" cy="' + (y + h0 - 8) + '" r="5" fill="' + INSOL + '"/>' +
        '<circle cx="' + (x + w - 18) + '" cy="' + (y + h0 - 9) + '" r="5" fill="' + INSOL + '"/>';
    }
    return s;
  }
  function rootLines(cx, yTop) {
    return path('M' + cx + ',' + yTop + ' L' + cx + ',' + (yTop + 36) +
      ' M' + cx + ',' + (yTop + 12) + ' L' + (cx - 24) + ',' + (yTop + 32) +
      ' M' + cx + ',' + (yTop + 16) + ' L' + (cx + 24) + ',' + (yTop + 34), BAG_ST, 2.6);
  }

  /* ===== FIGURES ===== */
  var figHook = card(
    pBag(76, 36, 84, 76) +
    same(200, 74, '+', AMBER, 26) +
    limeTrap(284, 42, 60, 82, 68) +
    lab(200, 148, 'sao không rải chung?', 'why not mix both?', RED, 22) +
    same(200, 196, '?', RED, 26),
    220
  );

  var figDissolve = card(
    rect(46, 34, 118, 76, WATER, BLUE, 1.8, 8) +
    rootLines(105, 34) +
    '<circle cx="72" cy="76" r="4" fill="' + BLUE + '"/><circle cx="136" cy="82" r="4" fill="' + BLUE + '"/>' +
    go(176, 72, 224, 72, AMBER, 3) +
    beaker(240, 34, 112, 76, { solid: true }) +
    lab(104, 148, 'lân tan: hút', 'soluble: in', BLUE, 22) +
    lab(296, 148, 'kết tủa: lắng', 'solid: settles', SLATE, 22),
    186
  );

  var figRealNum = card(
    lab(200, 26, 'Trộn 95 lân + 5 vôi (James)', '95 phosphate + 5 lime (James)', INK, 22) +
    rect(10, 62, 380, 58, '#ffffff', BLUE, 1.8, 10) +
    lab(200, 86, 'Lúc đầu: 21,4% lân tan', 'Start: 21.4% soluble', BLUE, 22) +
    rect(10, 132, 380, 58, '#ffffff', AMBER, 1.8, 10) +
    lab(200, 154, 'Sau 20 ngày: còn 19,1%', 'After 20 days: 19.1%', AMBER, 22),
    208
  );

  var figWait = card(
    rect(34, 76, 128, 30, SOIL, BAG_ST, 1.8, 6) + limeTrap(98, 10, 58, 92, 66) +
    go(172, 72, 228, 72, GREEN, 3) +
    rect(238, 76, 128, 30, SOIL, BAG_ST, 1.8, 6) + pBag(264, 14, 76, 62) +
    lab(100, 148, '1. rải vôi', '1. lime first', SLATE, 22) +
    lab(294, 148, '2. bón lân sau', '2. add P later', GREEN, 22),
    186
  );

  var figSummary = card(
    pBag(28, 28, 72, 62) + limeTrap(164, 24, 58, 92, 66) +
    go(218, 60, 256, 60, AMBER, 3) +
    beaker(268, 28, 72, 62, { solid: true }) +
    path('M200,114 V224', '#cbd5e1', 2) +
    lab(100, 148, 'hút lân tan', 'roots take P', BLUE, 22) +
    lab(298, 148, 'vôi: kết tủa', 'lime makes solid', RED, 22) +
    lab(100, 198, 'vôi: mất lân', 'lime cuts P', AMBER, 22) +
    lab(300, 198, 'rải cách nhau', 'space apart', GREEN, 22),
    236
  );

  var figC1 = card(
    beaker(62, 26, 86, 68, { blueDots: true }) +
    '<polygon points="236,26 322,26 286,74 272,74" fill="#ffffff" stroke="' + SLATE + '" stroke-width="2"/>' +
    '<circle cx="272" cy="52" r="5" fill="' + INSOL + '"/><circle cx="286" cy="52" r="5" fill="' + INSOL + '"/>' +
    rect(246, 76, 66, 28, WATER, BLUE, 1.4, 4) +
    lab(100, 142, 'cốc A: đậm', 'cup A: dark', BLUE, 22) +
    lab(300, 142, 'cốc B: bột', 'cup B: solid', AMBER, 22) +
    lab(200, 194, 'vì sao hai cốc khác nhau?', 'why do the cups differ?', RED, 22),
    228
  );

  var figC2 = card(
    beaker(76, 30, 82, 68, { blueDots: true }) +
    beaker(242, 30, 82, 68, { solid: true }) +
    lab(116, 142, 'supe lân', 'phosphate', BLUE, 22) +
    lab(284, 142, 'thêm tro bếp', 'plus wood ash', AMBER, 22) +
    lab(200, 194, 'cách kiểm nào chắc nhất?', 'which test is best?', RED, 22),
    228
  );

  var figP1 = card(
    pBag(64, 34, 78, 68) + same(166, 68, '+', BLUE, 24) +
    rect(188, 36, 72, 64, '#e0f2fe', BLUE, 2, 6) + same(224, 68, 'KCl', BLUE, 22) +
    go(268, 68, 298, 68, BLUE, 3) +
    beaker(304, 34, 68, 68, { blueDots: true }) +
    lab(200, 142, 'trộn KCl: lân tan còn nguyên', 'with KCl: soluble stays', BLUE, 22) +
    lab(200, 194, 'vì sao khác lúc trộn vôi?', 'why unlike mixing lime?', RED, 22),
    228
  );

  var figP2 = card(
    rect(12, 18, 376, 130, '#ffffff', LINE, 1.8, 12) +
    lab(200, 56, 'Vôi ăn mất hết lân rồi,', 'Lime ate the phosphate,', INK, 22) +
    lab(200, 102, 'đem cân bao sẽ nhẹ đi!', 'so the mixed bag weighs less!', BLUE, 22) +
    lab(200, 184, 'Bạn Hân sai ở đâu?', 'Where is Han wrong?', RED, 22),
    224
  );

  var figP3 = card(
    beaker(152, 28, 96, 78, { solid: true }) +
    go(268, 44, 248, 68, BLUE, 3) +
    lab(200, 142, 'thêm nước, khuấy lại cả buổi', 'add water and stir for hours', BLUE, 22) +
    lab(200, 194, 'lân có tan lại được không?', 'will it dissolve again?', RED, 22),
    228
  );

  var figP4 = card(
    rect(10, 16, 380, 148, '#f8fafc', LINE, 1.6, 8) +
    lab(200, 54, 'Bao 50 kg · 16% lân tan', '50 kg bag · 16% soluble', INK, 22) +
    lab(200, 110, 'Mất 25% phần lân tan', '25% of soluble lost', BLUE, 22) +
    lab(200, 194, 'còn mấy kg lân tan?', 'how many kg left?', RED, 22),
    236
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
      ['A', '3', '6,2'],
      ['B', '25', '4,3'],
      ['C', '20', '6,0'],
      ['D', '6', '4,5']
    ];
    var s = lab(52, 28, 'Luống', 'Bed', SLATE, 22) +
      lab(182, 28, 'Số ngày', 'Days', SLATE, 22) +
      lab(320, 28, 'pH đất', 'Soil pH', SLATE, 22);
    rows.forEach(function (r, i) {
      var y0 = 62 + i * 68;
      s += rect(16, y0, 368, 56, '#ffffff', '#94a3b8', 1.4, 8, ' class="trow" data-bed="' + r[0] + '"') +
        same(52, y0 + 24, r[0], INK, 22) +
        same(182, y0 + 24, r[1], INK, 22) +
        S.t(320, y0 + 24, r[2], r[2].replace(',', '.'), { size: 22, weight: 800, fill: INK });
    });
    return card(s + lab(200, 352, '≥ 15 ngày · pH 5,5–6,5?', '≥ 15 days · pH 5.5–6.5?', RED, 22), 392);
  })();

  var figA1 = card(
    rect(46, 72, 118, 36, SOIL, BAG_ST, 1.6, 4) +
    path('M105,72 L105,34 M105,54 L86,42 M105,54 L124,42', GREEN, 3) +
    rect(236, 72, 118, 36, SOIL, BAG_ST, 1.6, 4) +
    path('M295,72 L295,38 M295,56 L276,46 M295,56 L314,46', '#7e22ce', 3) +
    lab(104, 142, 'trái: xanh', 'left: green', GREEN, 22) +
    lab(294, 142, 'phải: tím', 'right: purple', '#7e22ce', 22) +
    lab(200, 194, 'nghi gì và kiểm sao?', 'suspect and test?', RED, 22),
    228
  );

  var figA2 = card(
    rect(54, 48, 102, 58, SOIL, BAG_ST, 1.8, 8) + same(105, 76, '5', '#ffffff', 24) +
    rect(244, 48, 102, 58, SOIL, BAG_ST, 1.8, 8) + same(295, 76, '15', '#ffffff', 24) +
    lab(105, 142, 'chờ 5 ngày', 'wait 5 days', AMBER, 22) +
    lab(295, 142, 'chờ 15 ngày', 'wait 15 days', BLUE, 22) +
    lab(200, 194, 'so sao cho công bằng?', 'how to compare fairly?', RED, 22),
    228
  );

  var figA3 = card(
    rect(10, 18, 380, 132, '#ffffff', '#64748b', 1.8, 12) +
    lab(200, 56, 'Trộn một xe rải cho lẹ,', 'Mix both in one cart fast,', INK, 22) +
    lab(200, 104, 'thứ nào cũng tốt mà!', 'both help the soil!', INK, 22) +
    lab(200, 186, 'Con trả lời cậu Út sao?', 'How do you reply?', '#334155', 22),
    224
  );

  var altMix = q('Minh hoạ rễ cây nâu hút chấm xanh lân tan trong nước và hạt xám kết tủa không tan nằm đáy cốc.', 'Illustration of brown roots taking blue soluble phosphate dots vs grey insoluble solid at the bottom.');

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
    id: 'c8-phosphate-lime',
    version: 1,
    minutes: 30,
    summary: q(
      'Mở rộng Muối & Phân bón: vôi và supe lân đều tốt cho đất, sao rải chung một lượt lại hư phân?',
      'Salts & Fertilizers extension: lime and superphosphate both help soil—why does mixing them spoil the feed?'
    ),
    terms: [
      q('muối', 'salt'),
      q('base', 'base'),
      q('phản ứng hoá học', 'chemical reaction'),
      q('tan', 'soluble'),
      q('không tan', 'insoluble'),
      q('kết tủa', 'precipitate'),
      q('phân lân', 'phosphate fertilizer'),
      q('đất chua', 'acidic soil'),
      q('pH', 'pH'),
      q('bảo toàn khối lượng', 'conservation of mass')
    ],
    videos: [
      { kind: 'video', lang: 'vi', source: 'Thư Viện Nông Nghiệp', verified: '2026-12-31', title: q('Bón vôi chung với lân: sai ở đâu? (xem 5 phút đầu)', 'Mixing lime with phosphate: what goes wrong? (in Vietnamese)'), url: 'https://www.youtube.com/watch?v=-NE0wzFe_EE' },
      { kind: 'video', lang: 'en', source: 'Sound Agriculture', verified: '2026-12-31', title: q('Lân ở trong đất ra sao? (tiếng Anh)', 'How phosphorus behaves in the soil'), url: 'https://www.youtube.com/watch?v=j1HIClkuLnw' }
    ],
    steps: {
      hook: {
        scenario: q(
          'Cuối năm, ông nội sửa soạn liếp trồng bắp. Sân có một bao vôi bột và một bao supe lân. Cậu Út tính trộn hai thứ vào một xe rải một lượt cho đỡ công. Ông xua tay: rải vôi bữa nay, nửa tháng nữa mới bón lân.',
          'At year end, Grandpa prepares a corn bed. In the yard sit a bag of powdered lime and a bag of superphosphate. Uncle Ut wants to mix both in one cart to save work. Grandpa waves no: spread lime today, wait half a month for phosphate.'
        ),
        prompt: q(
          'Hai thứ đều tốt cho đất, sao gặp nhau lại hư?',
          'Both help the soil—why does mixing them ruin the fertilizer?'
        ),
        figure: { svg: figHook, alt: q('Bao phân lân nâu nhạt và hình thang vôi trắng có dấu cộng, hỏi sao không rải chung.', 'Light brown phosphate bag plus white lime trapezoid, asking why not spread together.') },
        options: [
          { text: q('Vôi bột rất nóng sẽ đốt cháy hết bao supe lân thành tro đen ngay trên sân nhà', 'Powdered lime gets so hot that it burns the superphosphate into black ash right in the yard') },
          { text: q('Vôi tác dụng với lân tan trong supe lân tạo chất mới không tan, rễ khó hút', 'Lime reacts with soluble phosphate to form an insoluble solid roots cannot absorb') },
          { text: q('Trộn chung thì vôi làm toàn bộ hạt phân lân bay hơi lên trời sạch như nước sôi', 'Mixing them makes all the phosphate granules evaporate into the air like boiling water') }
        ],
        answer: 1,
        reveal: q(
          'Rễ cây chỉ hút được lân đã tan trong nước. Khi supe lân gặp vôi tôi ở chỗ ẩm, hai chất phản ứng hoá học tạo thành chất mới không tan, khiến cây không hút được mau.',
          'Roots only take up dissolved phosphorus. When superphosphate meets slaked lime in moisture, a chemical reaction turns it into an insoluble solid that roots cannot absorb quickly.'
        )
      },

      explore: {
        intro: q(
          'Mẻ mẫu giả sử: 1 kg supe lân ẩm lẫn 100 g vôi tôi, để 5 ngày, phần lân tan còn 60%. Đoán trước rồi xem.',
          'Supposed baseline: 1 kg damp superphosphate mixed with 100 g slaked lime for 5 days leaves 60% soluble phosphate. Guess first.'
        ),
        widget: 'c8-phosphate-lime/lab',
        tasks: [
          { id: 'c8lv-t1', auto: true, text: q('Mở Lân tan còn nhiều hơn hay ít hơn? Đoán đúng ngay lần đầu ở 4 câu.', 'Open More or less soluble phosphate left? Get 4 cases right on the first guess.') },
          { id: 'c8lv-t2', auto: true, text: q('Mở Dấu này nói gì? Đoán đúng ngay lần đầu ở 4 câu.', 'Open What does this clue say? Get 4 cases right on the first guess.') },
          { id: 'c8lv-t3', auto: false, text: q('Tự trả lời rồi đánh dấu: trong trò 1, hai ca nào lân tan còn nhiều hơn mẻ mẫu, và vì sao?', 'Answer, then tick: in game 1, which two cases keep more soluble phosphate than the sample, and why?') }
        ]
      },

      why: {
        blocks: [
          {
            type: 'chain',
            title: q('Supe lân gặp vôi: tạo chất mới không tan', 'Superphosphate meets lime: an insoluble solid forms'),
            items: [
              { svg: figDissolve, alt: altMix,
                text: q('Rễ cây chỉ hút được phần **phân lân** đã **tan** trong nước.', 'Plant roots can only absorb **phosphate fertilizer** that is **soluble** in water.') },
              { svg: figDissolve, alt: altMix,
                text: q('Supe lân chứa **muối** Ca(H₂PO₄)₂ tan tốt nên cây dùng được mau.', 'Superphosphate contains the soluble **salt** Ca(H₂PO₄)₂, so crops use it quickly.') },
              { svg: figDissolve, alt: altMix,
                text: q('Vôi tôi Ca(OH)₂ là **base**; gặp muối ấy chỗ ẩm thì có **phản ứng hoá học**.', 'Slaked lime Ca(OH)₂ is a **base**; in moisture it undergoes a **chemical reaction**.') },
              { svg: figDissolve, alt: altMix,
                text: q('Ca(H₂PO₄)₂ + 2Ca(OH)₂ → Ca₃(PO₄)₂ + 4H₂O; Ca₃(PO₄)₂ **không tan** (**kết tủa**).', 'Ca(H₂PO₄)₂ + 2Ca(OH)₂ → Ca₃(PO₄)₂ + 4H₂O; Ca₃(PO₄)₂ is **insoluble** (**precipitate**).') }
            ]
          },
          { type: 'callout', kind: 'myth', text: q('Hai thứ tốt trộn lại thì tốt gấp đôi? Không: hai chất có thể phản ứng hoá học với nhau làm mất phần tan.', 'Do two helpful inputs mixed together work twice as well? No: they can react and turn soluble nutrients insoluble.') },
          {
            type: 'check',
            question: mc('c8lv-c1', 'explain',
              q('Giả sử cô pha hai cốc cùng supe lân: cốc A chỉ nước, cốc B thêm vôi tôi; lọc thử lân: nước A đậm màu, nước B nhạt, giấy B lắm bột trắng. Vì sao?',
                'Suppose a teacher prepares two equal superphosphate cups: A with water, B with slaked lime; after filtering, A tests dark, B pale, with white powder on B’s filter. Why?'),
              [
                [q('Vôi tôi ở cốc B đã hút sạch hết nước nên que thử không còn dung dịch để lên màu đậm', 'Slaked lime in cup B soaked up all the water so the test strip had no liquid left to colour'),
                  q('Cốc B vẫn có nước lọc chảy qua. Vậy bột trắng trên giấy từ đâu mà có?', 'Water still filtered through cup B. So where did the white powder on the paper come from?')],
                [q('Lân tan ở cốc B đã phản ứng thành chất mới không tan nên bị giữ lại trên giấy lọc', 'Soluble phosphate in cup B reacted into a new insoluble solid that stayed trapped on the filter paper'),
                  q('Vôi tôi chuyển lân tan thành chất không tan lắng lại trên giấy lọc, nên nước lọc còn rất ít lân.', 'Slaked lime turned soluble phosphate into an insoluble solid caught by the filter, leaving little in the water.'), true],
                [q('Giấy lọc của cốc B bị rách lỗ nhỏ nên toàn bộ phần lân tan đã lọt hết xuống bên dưới', 'The filter paper in cup B had tiny tears so all the soluble phosphate slipped straight through'),
                  q('Nếu lân tan lọt hết xuống nước lọc thì que thử nước cốc B sẽ lên màu đậm hay nhạt?', 'If soluble phosphate slipped through into the water, would cup B’s water test dark or pale?')],
                [q('Supe lân ở cốc B chưa kịp khuấy tan trong nước nên que thử không phát hiện ra màu', 'Superphosphate in cup B was not stirred enough to dissolve, so the strip missed it'),
                  q('Nếu chỉ do chưa khuấy thì cốc A có đậm màu không? Hai cốc khác nhau ở điểm nào?', 'If poor stirring were the cause, would cup A turn dark? What differs between the two cups?')]
              ],
              q('Vôi tôi tác dụng với phần lân tan trong supe lân tạo thành chất mới không tan. Khi lọc, chất không tan này bị giữ lại thành bột trắng trên giấy lọc nên nước lọc gần như hết lân.',
                'Slaked lime reacts with soluble phosphate to form an insoluble solid. Filtering traps that white solid on the paper, leaving the filtered water nearly free of dissolved phosphate.'),
              { svg: figC1, alt: q('Cốc A nước xanh có chấm lân đậm, phễu lọc cốc B giữ hạt xám kết tủa, hỏi vì sao khác nhau.', 'Cup A with blue soluble dots vs cup B filter funnel trapping grey solid, asking why they differ.') })
          },
          {
            type: 'chain',
            title: q('Lẫn càng nhiều vôi, mất càng nhiều — nên rải cách nhau', 'More lime means more loss—space them apart'),
            items: [
              { svg: figRealNum, alt: q('Thử nghiệm James: trộn 95 phần supe lân với 5 phần vôi, lân tan giảm từ 21,4% xuống 19,1% sau 20 ngày.', 'James test: mixing 95 parts superphosphate with 5 parts lime cut soluble phosphate from 21.4% to 19.1% in 20 days.'),
                text: q('Trộn 95 phần supe lân với 5 phần vôi: lân tan giảm từ 21,4% xuống 19,1% sau 20 ngày.', 'Mixing 95 parts superphosphate with 5 parts lime cuts soluble phosphate from 21.4% to 19.1% in 20 days.') },
              { svg: figRealNum, alt: altMix,
                text: q('Lẫn càng nhiều vôi thì lượng lân tan hoá thành không tan càng nhiều.', 'The more lime gets mixed in, the more soluble phosphate turns insoluble.') },
              { svg: figWait, alt: q('Hai bước trên nền đất nâu: rải vôi trước, mũi tên chờ rồi mới bón bao phân lân.', 'Two steps on brown soil: spread lime first, wait, then apply phosphate bag.'),
                text: q('Ông rải vôi trước trị **đất chua**, chờ khoảng nửa tháng cho **pH** ổn rồi mới bón lân.', 'Grandpa limes **acidic soil** first, waits about half a month for **pH** to settle, then adds phosphate.') },
              { svg: figWait, alt: altMix,
                text: q('Vôi tác dụng xong với đất rồi mới bón supe lân để rễ hút được nhiều.', 'Once lime finishes reacting with soil, adding superphosphate lets roots take up more.') }
            ]
          },
          { type: 'callout', kind: 'myth', text: q('Vôi chỉ là bột trắng vô hại? Không: vôi tôi là base mạnh, làm rát da và hại mắt nếu chạm phải.', 'Is powdered lime just harmless white dust? No: slaked lime is a caustic base that burns skin and eyes.') },
          {
            type: 'check',
            question: mc('c8lv-c2', 'real-world',
              q('Giả sử nhóm con muốn biết tro bếp có làm supe lân bớt tan như vôi không. Cách kiểm nào chắc nhất?',
                'Suppose your group wants to test whether wood ash lowers superphosphate solubility like lime. Which test is best?'),
              [
                [q('Hai cốc cùng supe lân, cùng nước, chỉ một cốc thêm tro; lọc rồi thử lân tan cả hai cốc', 'Two cups with equal superphosphate and water, only one with ash; filter and test both cups'),
                  q('Chỉ khác mỗi việc thêm tro bếp và thử lân tan ở cả hai cốc đối chứng mới kết luận được.', 'Changing only the wood ash while keeping everything else matched tests the effect clearly.'), true],
                [q('Rải supe lân trộn tro bếp lên đúng một luống rồi chờ tới cuối vụ coi bắp có tốt không', 'Spread superphosphate mixed with wood ash on one bed and wait till harvest to see how corn grows'),
                  q('Chỉ có một luống, không có luống đối chứng thì sao biết cây tốt hay xấu là do tro bếp?', 'With just one bed and no control bed, how can you tell whether wood ash caused any change?')],
                [q('Cốc có tro bếp cho gấp đôi lượng supe lân so với cốc kia để que thử lên màu dễ thấy', 'Put twice as much superphosphate in the ash cup so the test strip shows colour more clearly'),
                  q('Thay đổi cả lượng supe lân ban đầu giữa hai cốc thì kết quả thử màu có còn công bằng không?', 'Changing the starting amount of superphosphate ruins a fair comparison between the two cups.')],
                [q('Đổ tro bếp vào supe lân khô rồi nhìn bằng mắt thường xem bột có đổi sang màu khác không', 'Pour dry wood ash onto dry superphosphate and just look to see if the powder changes colour'),
                  q('Nhìn màu bột khô có đo được phần lân tan trong nước còn lại nhiều hay ít không?', 'Does looking at dry powder measure how much soluble phosphate remains in water?')]
              ],
              q('Dùng hai cốc cùng lượng supe lân và cùng lượng nước, chỉ một cốc thêm tro bếp, rồi lọc và thử lượng lân tan ở cả hai cốc để so sánh trực tiếp.',
                'Prepare two cups with equal superphosphate and water, add wood ash to only one, then filter and test dissolved phosphate in both for a direct comparison.'),
              { svg: figC2, alt: q('Hai cốc: cốc trái supe lân, cốc phải supe lân thêm tro bếp, hỏi cách kiểm nào chắc nhất.', 'Two cups: superphosphate alone vs with wood ash, asking which test is best.') })
          },
          { type: 'callout', kind: 'warning', text: q('Vôi và phân để người lớn cân rải, đeo găng, khẩu trang, kính; con không trộn, không nếm; dính da hay mắt xả thật nhiều nước, gọi người lớn.', 'Adults weigh and spread lime and fertilizer wearing gloves, mask, and goggles; never mix or taste; flush skin or eyes with plenty of water and call an adult.') }
        ]
      },

      summary: {
        figure: { svg: figSummary, alt: q('Tóm tắt bốn ý: rễ hút lân tan, vôi tạo kết tủa, lẫn nhiều mất nhiều, rải cách khoảng nửa tháng.', 'Summary of four points: roots take soluble P, lime makes precipitate, more lime loses more, space half a month.') },
        keyPoints: [
          { svg: figDissolve, alt: altMix,
            text: q('Rễ cây chỉ hút được phần phân lân đã tan trong nước.', 'Roots only absorb phosphate fertilizer that dissolves in water.') },
          { svg: figDissolve, alt: altMix,
            text: q('Vôi tôi là base, gặp supe lân ẩm tạo chất mới không tan.', 'Slaked lime is a base that turns damp superphosphate insoluble.') },
          { svg: figRealNum, alt: altMix,
            text: q('Lẫn càng nhiều vôi và để càng lâu thì mất càng nhiều lân tan.', 'More lime and longer contact convert more soluble phosphate.') },
          { svg: figWait, alt: altMix,
            text: q('Rải vôi khử đất chua trước, chờ khoảng nửa tháng rồi bón lân.', 'Lime acidic soil first, wait about half a month, then add phosphate.') }
        ],
        links: [
          { lesson: 'c8-fertilizers', note: q('Nối Phân bón hoá học: biết vai trò của lân, cách đọc nhãn và quy tắc 4 đúng.', 'Links to Chemical fertilizers: roles of phosphate, reading labels, and the 4 Rights.') },
          { lesson: 'c8-salts', note: q('Nối Muối: nhận biết muối tan, muối không tan và phản ứng tạo kết tủa.', 'Links to Salts: telling soluble from insoluble salts and precipitation reactions.') }
        ]
      },

      practice: {
        questions: [
          mc('c8lv-p1', 'connect',
            q('Nối bài Muối: giả sử trộn supe lân với phân kali KCl rồi lọc, thử thì lân tan gần như còn nguyên, khác lúc trộn vôi. Vì sao?',
              'Link to Salts: suppose superphosphate is mixed with potassium fertilizer KCl, filtered, and tested—soluble phosphate stays intact, unlike with lime. Why?'),
            [
              [q('Phân kali KCl là chất không tan trong nước nên nằm riêng một góc không chạm vào supe lân', 'Potassium fertilizer KCl is insoluble in water so it sits apart without touching superphosphate'),
                q('Trong bài Muối, các muối của potassium (K) tan tốt hay không tan trong nước?', 'In the Salts lesson, are potassium (K) salts soluble or insoluble in water?')],
              [q('Phân kali KCl làm tăng thêm lượng nước trong cốc nên hoà tan luôn cả phần bột không tan', 'Potassium fertilizer KCl adds extra water to the cup and dissolves even insoluble solids'),
                q('Muối khô có tự sinh ra nước không? Hãy so KCl với vôi tôi: mỗi chất thuộc loại nào?', 'Can a dry salt make water? Compare KCl with slaked lime: which type of substance is each?')],
              [q('KCl là muối trung tính tan tốt, không phải base nên không phản ứng tạo chất lân không tan', 'KCl is a soluble neutral salt rather than a base, so it does not form insoluble phosphate'),
                q('KCl là muối trung tính tan tốt, không có tính base như vôi tôi nên không kết tủa lân tan.', 'KCl is a soluble neutral salt without lime’s basic reaction, so soluble phosphate stays dissolved.'), true],
              [q('Phân kali KCl là một acid mạnh hơn vôi nên đẩy hết lân ra khỏi mặt giấy lọc xuống nước', 'Potassium fertilizer KCl is a stronger acid than lime so it pushes all phosphate through the filter'),
                q('Nhìn công thức KCl: phân tử này có nguyên tử hydrogen như các acid con đã học không?', 'Look at the formula KCl: does it contain hydrogen like the acids you have learned?')]
            ],
            q('KCl là muối trung tính tan trong nước, không phải base như vôi tôi Ca(OH)₂ nên không phản ứng tạo kết tủa Ca₃(PO₄)₂ làm mất lân tan.',
              'KCl is a soluble neutral salt, not a base like Ca(OH)₂, so it does not react to precipitate insoluble Ca₃(PO₄)₂.'),
            { svg: figP1, alt: q('Bao phân lân cộng KCl cho cốc nước có chấm xanh lân tan còn nguyên, hỏi vì sao khác lúc trộn vôi.', 'Phosphate bag plus KCl giving blue soluble phosphate dots, asking why unlike mixing lime.') }),
          mc('c8lv-p2', 'find-error',
            q('Bạn Hân nói: "Vôi ăn mất hết lân rồi, đem cân thì bao trộn vôi với supe lân phải nhẹ đi." Hân sai ở đâu?',
              'Han says: "Lime ate all the phosphate, so weighing the mixed bag of lime and superphosphate must show less mass." Where is Han wrong?'),
            [
              [q('Bao trộn chỉ nhẹ đi một nửa chứ không nhẹ hết vì vôi chỉ ăn một phần phân lân thôi', 'The mixed bag loses only half its mass because lime eats only part of the phosphate'),
                q('Nếu bao nhẹ đi thì phần mất ấy phải bay hay chảy ra ngoài. Con có thấy gì thoát ra không?', 'If the bag got lighter, something must have escaped. Do you see anything leaving it?')],
              [q('Bao trộn phải nặng gấp đôi lên vì phản ứng hoá học tự sinh thêm nhiều nguyên tử mới', 'The mixed bag must double in mass because chemical reactions create brand-new atoms'),
                q('Theo định luật bảo toàn khối lượng, phản ứng hoá học có tự sinh thêm hay làm mất nguyên tử nào không?', 'By conservation of mass, can a chemical reaction create or destroy atoms?')],
              [q('Vôi không phản ứng gì với supe lân cả nên đem cân vẫn giữ nguyên khối lượng lúc đầu', 'Lime does not react with superphosphate at all, so the mass stays the same on the scale'),
                q('Vôi có phản ứng với supe lân không? Và dù có phản ứng thì tổng khối lượng các chất trong bao đổi thế nào?', 'Does lime react with superphosphate? Even when it reacts, what happens to total mass inside the bag?')],
              [q('Khối lượng vẫn bảo toàn; lân không biến mất mà đổi thành chất không tan nằm trong bao', 'Mass is conserved; phosphorus does not vanish but becomes an insoluble solid still inside'),
                q('Không có chất khí bay ra: tổng khối lượng trong bao không đổi, lân chỉ đổi sang dạng không tan.', 'No gas escapes: total mass stays the same, and phosphorus merely turns into an insoluble solid.'), true]
            ],
            q('Theo định luật bảo toàn khối lượng, không nguyên tử nào mất đi và phản ứng không tạo khí bay ra. Lân vẫn nằm trong bao, chỉ đổi từ dạng tan sang chất rắn không tan.',
              'By conservation of mass, no atoms vanish and no gas escapes. The phosphorus stays in the bag, simply converted from a soluble salt to an insoluble solid.'),
            { svg: figP2, alt: q('Khung ghi lời bạn Hân nói vôi ăn mất lân nên bao trộn nhẹ đi, hỏi Hân sai ở đâu.', 'Box quoting Han saying lime ate phosphate so the bag weighs less, asking where Han is wrong.') }),
          mc('c8lv-p3', 'what-if',
            q('Giả sử cậu Út lỡ trộn vôi với supe lân từ tuần trước, nay đổ thêm thật nhiều nước rồi khuấy cả buổi cho lân tan lại. Có được không, vì sao?',
              'Suppose Uncle Ut mixed lime with superphosphate last week and now adds lots of water and stirs for hours to redissolve it. Will that work, and why?'),
            [
              [q('Không: đã tạo chất mới không tan, thêm nước hay khuấy không đổi nó lại được', 'No: a new insoluble substance formed, so adding extra water and stirring cannot reverse it'),
                q('Ca₃(PO₄)₂ là chất mới không tan trong nước, nên khuấy hay đổ thêm nước vẫn không biến lại thành muối tan.', 'Ca₃(PO₄)₂ is a new insoluble substance, so adding water or stirring cannot turn it back.'), true],
              [q('Được, vì chất nào gặp thật nhiều nước và khuấy thật lâu cũng sẽ tan hết trở lại', 'Yes, because any solid given enough water and hours of stirring will eventually dissolve again'),
                q('Cát ngâm trong thật nhiều nước, khuấy cả buổi, có tan không? Vậy điều gì quyết định?', 'Does sand dissolve if you stir it in lots of water all day? So what really decides it?')],
              [q('Được, vì nước sẽ rửa trôi hết vôi đi để phần supe lân ban đầu tự hiện nguyên vẹn lại', 'Yes, because water washes away all the lime and reveals the original superphosphate intact'),
                q('Rửa trôi vôi còn dư thì phần lân đã đổi thành chất khác có tự đổi ngược lại không?', 'If leftover lime is washed away, does the changed phosphate turn back by itself?')],
              [q('Không, vì đổ thêm nước sẽ làm bao phân bốc cháy nóng rực ngay lập tức trên sân', 'No, because adding extra water makes the fertilizer pile burst into flames in the yard'),
                q('Con đã thấy phân lân ướt mà bốc cháy bao giờ chưa? Tìm lí do nằm ở chính chất vừa tạo ra?', 'Have you ever seen wet phosphate catch fire? Can you find a reason in the new substance itself?')]
            ],
            q('Không được. Phản ứng hoá học đã tạo thành chất mới Ca₃(PO₄)₂ không tan trong nước; đổ thêm nước hay khuấy lâu không thể biến chất mới đó trở lại thành muối tan ban đầu.',
              'No. The reaction already formed insoluble Ca₃(PO₄)₂; adding water or stirring cannot reverse the chemical reaction back into the original soluble salt.'),
            { svg: figP3, alt: q('Cốc nước có hạt xám kết tủa dưới đáy cùng mũi tên thêm nước khuấy, hỏi lân có tan lại không.', 'Beaker with grey insoluble solid at bottom and arrow adding water, asking if it redissolves.') }),
          {
            id: 'c8lv-p4', type: 'numeric', kind: 'compute',
            prompt: q(
              'Giả sử bao 50 kg supe lân có 16% là lân tan (tính theo P₂O₅); lỡ lẫn vôi nên 25% phần lân tan ấy hoá thành không tan. Còn mấy kilôgam lân tan?',
              'Suppose a 50 kg bag of superphosphate has 16% soluble phosphate (as P₂O₅); lime accidentally turns 25% of that soluble share insoluble. How many kilograms of soluble phosphate remain?'
            ),
            figure: { svg: figP4, alt: q('Khung ghi bao 50 kg, 16% lân tan, mất 25% phần lân tan, hỏi còn mấy kg lân tan.', 'Box showing 50 kg bag, 16% soluble, 25% of soluble lost, asking how many kg remain.') },
            answer: 6, tolerance: 0, unit: q('kg', 'kg'),
            commonErrors: [
              { value: 2, feedback: q('2 kg là phần lân tan đã bị mất đi — đề hỏi còn lại bao nhiêu kilôgam lân tan?', '2 kg is the soluble share that was lost—how many kilograms of soluble phosphate remain?') },
              { value: 8, feedback: q('8 kg là lượng lân tan lúc đầu trước khi lẫn vôi — con đã trừ phần 25% bị mất chưa?', '8 kg is the starting soluble amount before lime—did you subtract the 25% lost?') },
              { value: 37.5, feedback: q('Con đang lấy 25% của cả bao 50 kg — trước hết cả bao chỉ có 16% là lân tan, tìm lượng lân tan ban đầu trước nhé?', 'You took 25% of the whole 50 kg bag—only 16% is soluble phosphate, so find that amount first?') }
            ],
            wrongFeedback: q('Chưa khớp. Con viết ra: trong bao lúc đầu có bao nhiêu kilôgam lân tan? 25% là của phần nào?', 'Not matching yet. Write down: how many kg were soluble at first? What is the 25% taken from?'),
            hint: q('Vẽ một thanh dài là cả bao, tô phần lân tan. Phần bị mất nằm trong đoạn nào của thanh?', 'Draw a bar for the whole bag and shade the soluble part. Which piece of the bar gets lost?'),
            explain: q('Lân tan ban đầu: 50 × 16% = 8 kg. Phần hoá không tan: 8 × 25% = 2 kg. Còn lại: 8 − 2 = 6 kg.',
              'Starting soluble phosphate: 50 × 16% = 8 kg. Lost to lime: 8 × 25% = 2 kg. Remaining: 8 − 2 = 6 kg.')
          },
          {
            id: 'c8lv-p5', type: 'order', kind: 'explain',
            prompt: q(
              'Con xếp đúng 5 chặng ông nội làm một liếp đất chua trước khi bón phân.',
              'Put Grandpa’s 5 stages for preparing an acidic soil bed in the right order.'
            ),
            figure: { svg: figP5, alt: q('Năm ô số trống 1, 2, 3, 4, 5 nối bằng mũi tên cho câu sắp xếp năm chặng.', 'Five empty numbered boxes 1 to 5 joined by arrows for ordering five stages.') },
            items: [
              { text: q('Đo pH của đất trên liếp', 'Measure the soil pH of the bed') },
              { text: q('Rải vôi rồi trộn vào đất', 'Spread lime and mix it into the soil') },
              { text: q('Tưới ẩm và chờ nửa tháng', 'Water to keep moist and wait half a month') },
              { text: q('Đo pH lại sau thời gian chờ', 'Measure the soil pH again after waiting') },
              { text: q('Bón supe lân gần rễ cây', 'Apply superphosphate near the roots') }
            ],
            wrongFeedback: q('Chưa đúng trình tự. Với mỗi chặng, con hỏi: ông cần biết hay cần làm xong điều gì trước đã?', 'Not the right order yet. For each stage, ask: what must Grandpa know or finish beforehand?'),
            hint: q('Thử lấy từng cặp thẻ mà hỏi: việc nào là nguyên nhân, việc nào là kết quả?', 'Take the cards in pairs and ask: which one is the cause and which is the result?'),
            explain: q('Đo pH của đất -> rải vôi trộn vào đất -> tưới ẩm chờ nửa tháng -> đo pH lại -> bón supe lân gần rễ.',
              'Measure soil pH -> spread and mix lime -> keep moist and wait half a month -> recheck pH -> apply superphosphate near roots.')
          },
          mc('c8lv-p6', 'real-world',
            q('Bảng bốn luống định bón supe lân bữa nay (giả sử): cần đã rải vôi ít nhất 15 ngày và pH đất từ 5,5 tới 6,5. Chọn luống nào?',
              'Table of four supposed beds for superphosphate today: need at least 15 days since liming and soil pH from 5.5 to 6.5. Which bed?'),
            [
              [q('Luống A, vì pH đất vừa đo đạt 6,2 nằm gọn trong khoảng yêu cầu', 'Bed A, because its measured soil pH of 6.2 sits neatly inside the target range'),
                q('Luống A có pH 6,2 đạt, nhưng mới rải vôi 3 ngày có đạt mức ít nhất 15 ngày không?', 'Bed A passes the pH rule, yet does 3 days since liming meet at least 15 days?')],
              [q('Luống B, vì đã rải vôi được 25 ngày là lâu nhất trong cả bảng', 'Bed B, because 25 days since liming is the longest waiting time in the table'),
                q('Luống B chờ 25 ngày đạt, nhưng pH 4,3 có nằm trong khoảng từ 5,5 tới 6,5 không?', 'Bed B passes the 15-day rule, yet does pH 4.3 fall between 5.5 and 6.5?')],
              [q('Luống C, vì đã rải vôi 20 ngày và pH đất vừa đo đạt 6,0', 'Bed C, because it was limed 20 days ago and has soil pH 6.0'),
                q('Luống C đạt cả hai điều kiện: chờ 20 ngày (≥ 15 ngày) và pH 6,0 (trong 5,5–6,5).', 'Bed C meets both rules: 20 days waited (≥ 15 days) and pH 6.0 (within 5.5–6.5).'), true],
              [q('Luống D, vì mới rải vôi 6 ngày và pH đất còn ở mức 4,5', 'Bed D, because it was limed 6 days ago and has soil pH 4.5'),
                q('So cả 6 ngày và pH 4,5 của Luống D với điều kiện ≥ 15 ngày và pH 5,5–6,5 xem đạt mục nào?', 'Check 6 days and pH 4.5 for Bed D against ≥ 15 days and pH 5.5–6.5—does either pass?')]
            ],
            q('Chỉ Luống C đạt cả hai điều kiện: đã rải vôi 20 ngày (≥ 15 ngày) và pH đất 6,0 (trong 5,5–6,5). Luống A mới rải 3 ngày, Luống B còn chua (4,3), Luống D không đạt cả hai.',
              'Only Bed C meets both rules: 20 days since liming (≥ 15) and pH 6.0 (within 5.5–6.5). Bed A is too recent (3 days), B is still acidic (4.3), and D fails both.'),
            { svg: figP6, alt: q('Bảng bốn luống giả sử: A 3 ngày pH 6,2; B 25 ngày pH 4,3; C 20 ngày pH 6,0; D 6 ngày pH 4,5.', 'Table of four supposed beds: A 3 days pH 6.2; B 25 days pH 4.3; C 20 days pH 6.0; D 6 days pH 4.5.') })
        ]
      },

      apply: {
        intro: q(
          'Ba tình huống giả sử ngoài vườn bắp: liếp có lá già viền tím, thử so thời gian chờ sau rải vôi và lời cậu Út đòi trộn chung một xe.',
          'Three supposed corn-bed cases: purple-edged old leaves, comparing wait times after liming, and Uncle Ut wanting to mix both in one cart.'
        ),
        questions: [
          mc('c8lv-a1', 'real-world',
            q('Giả sử hai liếp bắp cùng giống, bón cùng lượng supe lân cùng ngày; liếp phải lá già viền tím và mới rải vôi hôm trước. Nghi gì, kiểm sao?',
              'Suppose two identical corn beds got equal superphosphate the same day; the right bed has purple-edged old leaves and was limed the day before. Suspect and test?'),
            [
              [q('Nghi giống bắp bên liếp phải bị đổi hạt; nhổ hết cây lên trồng giống khác mà khỏi kiểm đất', 'Suspect the right bed used a different corn seed; pull all plants out without testing the soil'),
                q('Đề đã cho hai liếp trồng cùng giống. Vậy trong sổ ghi còn điểm nào khác nhau?', 'Both beds grow the same variety. So what else differs in the notes?')],
              [q('Nghi vôi mới làm lân tan hoá không tan; lấy đất hai liếp cùng độ sâu đem thử lân tan', 'Suspect fresh lime turned soluble phosphate insoluble; sample both beds at equal depth and test'),
                q('Vôi mới rải hôm trước dễ làm mất lân tan; lấy mẫu đất cùng độ sâu ở hai liếp thử lân tan sẽ rõ.', 'Fresh lime likely converted soluble phosphate; testing soil samples from the same depth checks it directly.'), true],
              [q('Nghi liếp phải thiếu ánh nắng mặt trời; chặt bớt cây xung quanh rồi bón thêm vôi bột vào', 'Suspect the right bed lacks sunlight; trim nearby trees and spread even more powdered lime'),
                q('Đề có nói gì về nắng không? Đổi hai thứ cùng lúc thì có biết nguyên nhân nào đúng không?', 'Does the question mention sunlight? If you change two things at once, can you tell the cause?')],
              [q('Nghi liếp phải tưới dư nước quá nhiều; cắt nước cả tuần rồi chờ xem lá có hết viền tím không', 'Suspect the right bed was overwatered; stop watering for a week to see if purple edges fade'),
                q('Bỏ khô đất có giúp kiểm chứng được lượng lân tan trong đất hai liếp khác nhau ra sao không?', 'Does drying out the soil test whether soluble phosphate differs between the two beds?')]
            ],
            q('Nghi vôi mới rải hôm trước đã phản ứng làm phần lân tan hoá thành không tan nên cây thiếu lân (lá già viền tím). Kiểm bằng cách lấy mẫu đất hai liếp ở cùng độ sâu đem thử lân tan để so sánh.',
              'Suspect fresh lime from the day before turned soluble phosphate insoluble, causing low-phosphorus signs. Test by sampling both beds at the same depth and comparing soluble phosphate.'),
            { svg: figA1, alt: q('Liếp trái cây xanh, liếp phải cây lá viền tím, hỏi nghi gì và kiểm sao.', 'Left bed with green plants vs right bed with purple-edged leaves, asking what to suspect and test.') }),
          mc('c8lv-a2', 'real-world',
            q('Giả sử nhóm con muốn biết chờ 5 ngày hay 15 ngày sau khi rải vôi thì lân tan còn nhiều hơn. So sao cho công bằng?',
              'Suppose your group wants to test whether waiting 5 days or 15 days after liming leaves more soluble phosphate. How do you compare fairly?'),
            [
              [q('Nhóm chờ 5 ngày dùng đất cát, nhóm chờ 15 ngày dùng đất thịt rồi bón gấp đôi phân lân', 'Use sandy soil for the 5-day wait and loam soil with double phosphate for the 15-day wait'),
                q('Đổi luôn cả loại đất và lượng phân lân thì sao biết kết quả khác nhau là do số ngày chờ?', 'Changing both soil type and phosphate dose mixes their effects with the waiting time.')],
              [q('Chỉ làm đúng một chậu chờ 15 ngày, thấy que thử lên màu đậm là kết luận chờ lâu tốt hơn', 'Run only one pot waiting 15 days, and if the strip turns dark conclude that waiting longer is better'),
                q('Không có nhóm chờ 5 ngày để đối chiếu và chỉ làm 1 chậu thì đã đủ cơ sở so sánh chưa?', 'Without a 5-day comparison group and repeated pots, can you compare the two waits fairly?')],
              [q('Cho hai nhóm chờ 5 ngày và 15 ngày nhưng tự các bạn nhỏ cân trộn vôi và lân cho quen tay', 'Set up 5-day and 15-day pots, but let children weigh and mix the lime and fertilizer themselves'),
                q('Vôi và phân bón có an toàn để học sinh tự cân trộn không, và cần giữ những yếu tố nào giống nhau?', 'Should children handle lime and fertilizer themselves, and what variables must stay identical?')],
              [q('Cùng loại đất, lượng vôi, lượng lân, độ ẩm; chỉ khác ngày chờ, mỗi cách 3 chậu, người lớn trộn', 'Same soil, lime, phosphate, and moisture; change only wait days, 3 pots each, adults handle it'),
                q('Giữ nguyên đất, lượng vôi, lượng lân, độ ẩm, chỉ đổi 5 hay 15 ngày, lặp 3 chậu và người lớn thao tác.', 'Matching soil, lime, phosphate, and moisture with 3 pots per wait handled by adults is fair and safe.'), true]
            ],
            q('Giữ giống loại đất, lượng vôi, lượng supe lân và độ ẩm; chỉ thay đổi thời gian chờ (5 ngày so với 15 ngày), làm mỗi cách 3 chậu và để người lớn cân trộn an toàn.',
              'Keep soil type, lime dose, superphosphate dose, and moisture identical; vary only the wait (5 vs 15 days), run 3 pots each, and let adults weigh and mix safely.'),
            { svg: figA2, alt: q('Chậu trái chờ 5 ngày và chậu phải chờ 15 ngày trên nền đất nâu, hỏi so sao cho công bằng.', 'Left pot waiting 5 days vs right pot waiting 15 days in brown soil, asking how to compare fairly.') }),
          {
            id: 'c8lv-a3', type: 'open', kind: 'explain',
            prompt: q(
              'Cậu Út nói: "Trộn hết một xe rải cho lẹ, thứ nào cũng tốt mà!" Con trả lời cậu Út thế nào?',
              'Uncle Ut says: "Mix everything in one cart to finish fast—both are good!" How do you reply?'
            ),
            figure: { svg: figA3, alt: q('Khung trung tính ghi lời cậu Út đòi trộn vôi và phân lân một xe, hỏi con trả lời sao.', 'Neutral frame quoting Uncle Ut wanting to mix lime and phosphate in one cart, asking how you reply.') },
            points: [
              q('Gặp vôi thì lân tan hoá không tan, cây không hút được.', 'Mixed with lime, soluble phosphate turns insoluble so roots cannot absorb it.'),
              q('Nên rải vôi trước, chờ đất bớt chua rồi mới bón phân lân sau.', 'Spread lime first, wait for it to settle in soil, then apply phosphate later.'),
              q('Vôi và phân bón để người lớn cân rải, con không tự trộn.', 'Let adults weigh and spread lime and fertilizer; children do not mix them.')
            ],
            model: q(
              'Khoan đã cậu Út ơi! Tuy hai thứ đều tốt nhưng trộn chung thì vôi làm lân tan biến thành chất không tan, tốn phân mà bắp không hút được. Mình rải vôi trước, chờ khoảng nửa tháng rồi hãy bón lân; việc cân rải vôi phân để người lớn làm, con phụ việc nhẹ thôi nhé.',
              'Hold on, Uncle Ut! Both help soil, yet mixing them turns soluble phosphate into an insoluble solid, wasting fertilizer the corn cannot absorb. Spread lime first, wait about half a month, then add phosphate; adults should handle lime and fertilizer while I help safely.'
            ),
            explain: q('Câu trả lời tốt nêu đủ ba ý: trộn chung làm lân tan hoá không tan khiến cây khó hút; rải vôi trước rồi chờ mới bón lân; con không tự trộn phân và vôi.',
              'A strong reply covers three points: mixing makes soluble phosphate insoluble, lime goes first followed by waiting before phosphate, and children do not mix lime or fertilizer.')
          }
        ],
        mission: q(
          'Nhiệm vụ ở nhà (không dùng vôi, không dùng phân): lấy hai li nước, một li khuấy muỗng muối ăn, một li khuấy muỗng bột vỏ trứng giã mịn; lọc mỗi li qua giấy lọc cà phê; ghi li nào có bột nằm lại trên giấy, để vài giọt nước lọc khô trên đĩa sẫm màu coi còn vệt trắng không; viết 2 câu nói li nào giống lân tan, li nào giống lân đã gặp vôi.',
          'At-home task (no lime, no fertilizer): take two glasses of water, stir a spoon of table salt in one and finely crushed eggshell powder in the other; filter each through a coffee filter; note which leaves powder on the paper, let a few filtered drops dry on a dark plate to check for a white mark; write 2 sentences linking each glass to soluble phosphate and lime-mixed phosphate.'
        )
      },

      review: {
        cards: [
          { id: 'c8lv-r1', front: q('Vì sao không nên trộn supe lân với vôi bột để rải chung một lượt?', 'Why should superphosphate not be mixed with powdered lime to spread together?'),
            back: q('Vôi tôi là base phản ứng với muối tan Ca(H₂PO₄)₂ trong supe lân tạo thành Ca₃(PO₄)₂ không tan, khiến rễ cây không hút được mau.', 'Slaked lime is a base that reacts with soluble Ca(H₂PO₄)₂ in superphosphate to form insoluble Ca₃(PO₄)₂ that roots cannot absorb quickly.') },
          { id: 'c8lv-r2', front: q('Viết phương trình phản ứng gọn khi supe lân gặp vôi tôi ở chỗ ẩm.', 'Write the simplified reaction when superphosphate meets slaked lime in moisture.'),
            back: q('Ca(H₂PO₄)₂ + 2Ca(OH)₂ → Ca₃(PO₄)₂ + 4H₂O (chất mới Ca₃(PO₄)₂ không tan, kết tủa).', 'Ca(H₂PO₄)₂ + 2Ca(OH)₂ → Ca₃(PO₄)₂ + 4H₂O (the new solid Ca₃(PO₄)₂ is an insoluble precipitate).') },
          { id: 'c8lv-r3', front: q('Lượng vôi lẫn và thời gian để chung ảnh hưởng thế nào tới phần lân tan?', 'How do the amount of lime and contact time affect soluble phosphate?'),
            back: q('Lẫn càng nhiều vôi và để chung càng lâu thì phần lân tan hoá thành không tan càng nhiều.', 'The more lime gets mixed in and the longer they sit together, the more soluble phosphate turns insoluble.') },
          { id: 'c8lv-r4', front: q('Khi đất vừa chua vừa cần bón supe lân, nên làm theo trình tự nào?', 'When acidic soil needs both lime and superphosphate, what order should be used?'),
            back: q('Rải vôi trước để giảm chua, tưới ẩm chờ khoảng nửa tháng cho vôi phản ứng xong với đất rồi mới bón supe lân.', 'Spread lime first to reduce acidity, keep moist and wait about half a month for lime to react with soil, then apply superphosphate.') },
          { id: 'c8lv-r5', front: q('Cần nhớ quy tắc an toàn nào khi nhà có bao vôi bột và phân bón?', 'What safety rules apply around powdered lime and fertilizer bags?'),
            back: q('Người lớn cân rải và đeo găng, khẩu trang, kính; trẻ em không trộn, không nếm; dính da hay mắt xả thật nhiều nước sạch và gọi người lớn ngay.', 'Adults weigh and spread wearing gloves, mask, and goggles; children never mix or taste; flush skin or eyes with plenty of clean water and call an adult at once.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
