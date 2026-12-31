/* Lesson: c8-oxygen-sachet — Gói nhỏ trong hộp bánh: bột sắt giữ bánh lâu mốc? /
 * The little packet in the cake box: iron that keeps mould away?
 * Bài mở rộng phần Phản ứng hoá học và Tốc độ phản ứng (KHTN 8).
 *
 * Kĩ năng đo:
 * - c8-ho-why: c8ho-c1 c8ho-p1 c8ho-p2 c8ho-p3 c8ho-a1
 * - c8-ho-act: c8ho-c2 c8ho-p4 c8ho-p5 c8ho-p6 c8ho-a2 c8ho-a3
 *
 * Nguồn tham khảo (đọc/xem ngày 2026-12-31; mục [trích] chỉ đọc đoạn trích đã kiểm chứng):
 * - Cruz và cộng sự 2012, IntechOpen, https://www.intechopen.com/chapters/38354 [trích]:
 *   gói bột sắt hạ oxygen xuống dưới 0,01%; 1 g sắt phản ứng với khoảng 300 mL oxygen; không khí càng ẩm, càng ấm thì hút càng nhanh.
 * - Feng và cộng sự 2013, International Journal of Food Science and Technology, https://doi.org/10.1111/ijfs.12100 [trích]:
 *   gói cần hơi ẩm mới chạy, loại có 0,25 g bột sắt hút trung bình 3,82 mL ở độ ẩm 43%, 43,40 mL ở độ ẩm 75%.
 * - Đại học bang Utah 2011, https://digitalcommons.usu.edu/extension_curall/180 [trích]:
 *   gói gồm bột sắt và muối; hơi ẩm làm sắt gỉ nên bớt oxygen; phần khí còn lại chủ yếu là nitrogen; đồ quá ẩm mà thiếu oxygen vẫn có thể nguy hiểm.
 * - Cichello 2014, https://pmc.ncbi.nlm.nih.gov/articles/PMC4375217/ [trích]:
 *   gói mới bột đen rời cầm hơi ấm; gói cũ nâu đỏ và cứng; không được ăn.
 * - SKY PAK, https://www.youtube.com/watch?v=B9ArMTE6vx4 [xem]:
 *   bên trong gói có bột sắt, than hoạt tính, muối (chỉ lấy cấu tạo, không lấy lời quảng cáo).
 * - Hum & Wire, https://www.youtube.com/watch?v=bOSnqVo8ENo [xem]:
 *   túi sưởi tay là bột sắt gỉ nhanh; gói KHÔNG ĐƯỢC ĂN trong bếp cũng là bột sắt.
 *
 * Quy ước số liệu: mọi con số trong câu hỏi (trừ số đo thật có nguồn ở trên) đều là giả sử (ghi rõ trên màn hình). */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card;

  var INK = '#0f172a', RED = '#dc2626', BLUE = '#1d4ed8', GREEN = '#15803d', LINE = '#334155',
    SLATE = '#64748b', CAKE_F = '#f59e0b', CAKE_S = '#b45309', O2 = '#2563eb', N2 = '#94a3b8',
    RUST = '#9a3412', WATER = '#38bdf8', MOULD = '#65a30d';

  function nbVi(s) {
    return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')
      .replace(/(\d) (mL|g|giờ|°C|gói|túi|câu|lần)(?![a-zà-ỹ²])/g, '$1\u00a0$2');
  }
  function nbEn(s) {
    return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')
      .replace(/(\d) (mL|g|h|°C|packets?|bags?|sentences?|times?)(?![a-z²])/g, '$1\u00a0$2');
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
  function go(x1, y1, x2, y2, c, w) { return S.arrow(x1, y1, x2, y2, c || BLUE, w || 3.4); }
  function pair(x, y, col) {
    return '<circle cx="' + x + '" cy="' + y + '" r="2.6" fill="' + col + '"/>' +
      '<circle cx="' + (x + 4.4) + '" cy="' + y + '" r="2.6" fill="' + col + '"/>';
  }
  function drop(x, y) { return '<circle cx="' + x + '" cy="' + y + '" r="2.2" fill="' + WATER + '"/>'; }
  function sachet(x, y, rusted, withFe) {
    var s = rect(x, y, 46, 46, '#ffffff', LINE, 1.6, 5);
    if (withFe) {
      s += same(x + 23, y + 30, 'Fe', rusted ? RUST : INK, 22);
    } else {
      var col = rusted ? RUST : LINE, i;
      for (i = 0; i < 6; i++) {
        s += '<circle cx="' + (x + 10 + (i % 3) * 11) + '" cy="' + (y + 13 + Math.floor(i / 3) * 15) + '" r="2.3" fill="' + col + '"/>';
      }
    }
    return s;
  }
  function cake(cx, cy, r, mouldy) {
    var s = '<circle cx="' + cx + '" cy="' + cy + '" r="' + r + '" fill="' + CAKE_F + '" stroke="' + CAKE_S + '" stroke-width="2"/>' +
      '<circle cx="' + cx + '" cy="' + cy + '" r="' + Math.round(r * 0.65) + '" fill="none" stroke="' + CAKE_S + '" stroke-width="1.2"/>';
    if (mouldy) {
      s += '<circle cx="' + (cx - 10) + '" cy="' + (cy - 8) + '" r="3.4" fill="' + MOULD + '"/>' +
        '<circle cx="' + (cx + 8) + '" cy="' + (cy + 6) + '" r="3" fill="' + MOULD + '"/>' +
        '<circle cx="' + (cx - 4) + '" cy="' + (cy + 10) + '" r="2.5" fill="' + MOULD + '"/>';
    }
    return s;
  }

  /* ===== FIGURES ===== */
  var figHook = card(
    rect(96, 22, 208, 102, '#f8fafc', SLATE, 2, 16) +
    cake(160, 74, 30, false) + sachet(224, 52, true, true) +
    lab(200, 158, 'gói bột sắt giữ bánh lâu mốc', 'iron packet keeps cake fresh', RED, 22) +
    same(200, 208, '?', RED, 26),
    232
  );

  var figAir = card(
    rect(92, 24, 216, 98, '#f8fafc', SLATE, 2, 14) +
    pair(118, 52, O2) + pair(162, 48, N2) + pair(208, 52, N2) + pair(256, 48, N2) + pair(278, 76, N2) +
    pair(140, 88, O2) + pair(184, 92, N2) + pair(232, 88, N2) + pair(116, 104, N2) + pair(260, 104, N2) +
    lab(200, 158, '~1/5 oxygen, ~4/5 nitrogen', '~1/5 O2, ~4/5 N2', BLUE, 22),
    202
  );

  var figSachet = card(
    rect(128, 22, 144, 98, '#ffffff', LINE, 1.8, 10, ' stroke-dasharray="6,4"') +
    sachet(177, 48, false, false) +
    drop(152, 62) + drop(246, 82) +
    S.arrow(82, 70, 122, 70, O2, 2.8) + pair(62, 70, O2) +
    lab(200, 158, 'vỏ lỗ li ti, có bột sắt', 'tiny pores, iron inside', INK, 22),
    202
  );

  var figReact = card(
    sachet(68, 44, false, false) + pair(128, 64, O2) + drop(148, 64) +
    S.arrow(172, 64, 222, 64, RED, 3) +
    sachet(244, 44, true, false) +
    lab(200, 156, 'bột sắt + oxygen -> gỉ sắt', 'iron + oxygen -> rust', RUST, 22),
    200
  );

  var figRealNum = card(
    lab(200, 26, 'Số đo thật của gói bột sắt', 'Measured iron-packet figures', INK, 22) +
    rect(10, 62, 380, 58, '#ffffff', BLUE, 1.8, 10) +
    lab(200, 86, '1 g sắt <-> ~300 mL oxygen', '1 g iron <-> ~300 mL O2', BLUE, 22) +
    rect(10, 132, 380, 58, '#ffffff', RED, 1.8, 10) +
    lab(200, 154, 'Ẩm: ~43 mL | Khô: ~4 mL', 'Humid ~43 mL | Dry ~4 mL', RED, 22),
    208
  );

  var figSummary = card(
    rect(106, 18, 188, 92, '#f8fafc', SLATE, 2, 14) + cake(164, 64, 26, false) + sachet(222, 42, true, true) +
    path('M200,122 V232', '#cbd5e1', 2) +
    lab(100, 154, 'bột sắt ẩm', 'moist iron', BLUE, 22) +
    lab(300, 154, 'hút oxygen', 'uses O2', RED, 22) +
    lab(100, 206, 'sinh gỉ sắt', 'forms rust', RUST, 22) +
    lab(300, 206, 'mốc khó mọc', 'mould slows', GREEN, 22),
    248
  );

  var figC1 = card(
    rect(26, 36, 140, 74, '#f8fafc', BLUE, 2, 14) + sachet(75, 52, true, true) +
    rect(226, 26, 148, 92, '#f8fafc', SLATE, 2, 14) + sachet(279, 52, true, true) +
    lab(96, 148, 'túi 1: xẹp', 'bag 1: shrank', BLUE, 22) +
    lab(300, 148, 'túi 2: giữ y', 'bag 2: same', SLATE, 22) +
    lab(200, 202, 'vì sao hai túi khác nhau?', 'why do the two bags differ?', RED, 22),
    242
  );

  var figC2 = card(
    rect(82, 26, 128, 92, '#f8fafc', LINE, 1.8, 10) +
    sachet(94, 48, false, true) + sachet(144, 48, false, true) +
    S.arrow(220, 72, 258, 72, BLUE, 3) +
    sachet(270, 50, false, true) +
    lab(200, 156, 'bao 100 gói, mỗi buổi 10 gói', '100-pack, need 10 per shift', INK, 22) +
    lab(200, 206, 'cất thế nào hợp nhất?', 'which storage fits best?', RED, 22),
    244
  );

  var figP1 = card(
    rect(30, 28, 146, 86, '#f8fafc', SLATE, 1.8, 12) + cake(76, 72, 22, false) + sachet(116, 50, false, true) +
    S.arrow(184, 72, 214, 72, LINE, 2.8) +
    rect(224, 28, 146, 86, '#f8fafc', SLATE, 1.8, 12) + cake(270, 72, 22, false) + sachet(310, 50, true, true) +
    lab(103, 148, 'túi: 210,0 g', 'bag: 210.0 g', INK, 22) +
    lab(297, 148, 'gói: +0,2 g', 'pack: +0.2 g', BLUE, 22) +
    lab(200, 202, 'phần nặng thêm từ đâu?', 'where did extra mass come from?', RED, 22),
    242
  );

  var figP2 = card(
    rect(12, 18, 376, 132, '#ffffff', LINE, 1.8, 12) +
    lab(200, 58, 'Phơi nắng cho khô là', 'Dry it in the sun to', INK, 22) +
    lab(200, 106, 'dùng lại được ngay!', 'reuse it again!', INK, 22) +
    lab(200, 188, 'Bạn Vy nhầm ở đâu?', 'Where is Vy wrong?', RED, 22),
    230
  );

  var figP3 = card(
    sachet(74, 42, false, false) +
    S.arrow(152, 64, 224, 64, LINE, 3) +
    rect(244, 46, 80, 34, '#64748b', LINE, 1.8, 4) +
    lab(95, 142, '2 g bột sắt', '2 g powder', BLUE, 22) +
    lab(284, 142, '2 g sắt lá', '2 g sheet', SLATE, 22) +
    lab(200, 198, 'mười ngày đầu còn tốt không?', 'still good in ten days?', RED, 22),
    238
  );

  var figP4 = card(
    rect(10, 18, 380, 134, '#f8fafc', LINE, 1.6, 8) +
    lab(200, 56, 'khí: 2 400 mL (1/5 oxygen)', 'air: 2,400 mL (1/5 O2)', INK, 22) +
    lab(200, 108, '1 g sắt <-> 300 mL oxygen', '1 g iron <-> 300 mL O2', BLUE, 22) +
    lab(200, 192, 'cần ít nhất mấy gam sắt?', 'at least how many g iron?', RED, 22),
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
      ['A', '900', '70'],
      ['B', '150', '6'],
      ['C', '450', '20'],
      ['D', '300', '40']
    ];
    var s = lab(56, 28, 'Loại', 'Type', SLATE, 22) +
      lab(178, 28, 'Hút (mL)', 'O2 (mL)', SLATE, 22) +
      lab(320, 28, 'Giờ (h)', 'Time (h)', SLATE, 22);
    rows.forEach(function (r, i) {
      var y0 = 62 + i * 68;
      s += rect(16, y0, 368, 56, '#ffffff', '#94a3b8', 1.4, 8, ' class="trow" data-type="' + r[0] + '" data-ml="' + r[1] + '" data-h="' + r[2] + '"') +
        same(56, y0 + 36, r[0], INK, 22) +
        same(178, y0 + 36, r[1], INK, 22) +
        same(320, y0 + 36, r[2], INK, 22);
    });
    return card(s + lab(200, 352, '≥ 400 mL và ≤ 24 giờ: ?', '≥ 400 mL & ≤ 24 h: ?', RED, 22), 392);
  })();

  var figA1 = card(
    rect(26, 28, 146, 86, '#f8fafc', RED, 1.8, 10) + cake(76, 76, 22, true) + sachet(114, 54, true, true) +
    rect(238, 40, 134, 68, '#f8fafc', BLUE, 1.8, 10) + cake(278, 76, 22, false) + sachet(316, 54, true, true) +
    lab(99, 148, 'phồng: mốc', 'puffy: mould', RED, 22) +
    lab(301, 148, 'xẹp: tốt', 'snug: fresh', BLUE, 22) +
    lab(200, 202, 'nghi gì và kiểm sao?', 'suspect and test?', RED, 22),
    244
  );

  var figA2 = card(
    rect(24, 24, 156, 108, '#ffffff', LINE, 1.8, 8) +
    rect(220, 24, 156, 108, '#ffffff', LINE, 1.8, 8) +
    lab(102, 86, 'hũ A', 'jar A', INK, 22) +
    lab(298, 86, 'hũ B', 'jar B', INK, 22) +
    lab(200, 184, 'bày thử công bằng sao?', 'fair test how?', RED, 22),
    228
  );

  var figA3 = card(
    rect(20, 18, 360, 134, '#ffffff', '#64748b', 1.8, 12) +
    lab(200, 58, 'Mỗi ngày mở ăn một miếng,', 'Open daily for one slice,', INK, 22) +
    lab(200, 106, 'bánh vẫn để cả tháng!', 'cake lasts a month!', INK, 22) +
    lab(200, 188, 'Con trả lời em sao?', 'How do you reply?', '#334155', 22),
    226
  );

  var altAir = q('Túi không khí vẽ tỉ lệ một cặp chấm xanh dương oxygen và bốn cặp chấm xám nhạt nitrogen.', 'Air bag showing roughly one blue oxygen pair for every four grey nitrogen pairs.');
  var altSachet = q('Gói vỏ đục lỗ li ti cho cặp chấm oxygen xanh đi vào gặp bột sắt chấm xám đen và giọt hơi nước.', 'Packet with tiny pores letting blue oxygen pairs enter to meet dark grey iron dots and moisture.');
  var altReact = q('Bột sắt chấm xám đen gặp oxygen và hơi nước phản ứng thành chấm nâu đỏ gỉ sắt.', 'Dark grey iron powder reacting with oxygen and moisture to form reddish-brown rust.');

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
    id: 'c8-oxygen-sachet',
    version: 1,
    minutes: 30,
    summary: q(
      'Mở rộng phản ứng hoá học: vì sao gói bột sắt nhỏ trong hộp bánh lại giúp bánh lâu mốc?',
      'Extension on chemical reactions: how does a tiny iron-powder packet keep cake mould-free longer?'
    ),
    terms: [
      q('phản ứng hoá học', 'chemical reaction'),
      q('chất phản ứng', 'reactant'),
      q('chất sản phẩm', 'product'),
      q('tốc độ phản ứng', 'reaction rate'),
      q('khối lượng', 'mass'),
      q('toả nhiệt', 'exothermic')
    ],
    videos: [
      { kind: 'video', lang: 'vi', source: 'SKY PAK', verified: '2026-12-31', title: q('Bên trong gói hút oxygen có gì?', 'What is inside an oxygen absorber packet? (in Vietnamese)'), url: 'https://www.youtube.com/watch?v=B9ArMTE6vx4' },
      { kind: 'video', lang: 'en', source: 'Hum & Wire', verified: '2026-12-31', title: q('Túi sưởi tay và người anh em trong bếp: bột sắt đang gỉ (tiếng Anh)', 'Hand warmers and their cousin in your kitchen: iron, rusting'), url: 'https://www.youtube.com/watch?v=bOSnqVo8ENo' }
    ],
    steps: {
      hook: {
        scenario: q(
          'Trung thu, con mở hộp bánh nướng. Túi ni lông ôm sát cái bánh, bên trong có một gói giấy vuông nhỏ ghi KHÔNG ĐƯỢC ĂN. Bánh nướng ở nhà chưa tới tuần đã lốm đốm mốc, còn bánh này cả tháng vẫn thơm; bóp ngoài túi thấy cái gói cứng ngắc như cục đất.',
          'At Mid-Autumn Festival, you open a mooncake box. The plastic pouch hugs the cake, holding a small square paper packet marked DO NOT EAT. Homemade cake moulds within a week, yet this one stays fresh a month; through the pouch, the packet feels hard as clay.'
        ),
        prompt: q(
          'Bên trong gói chỉ có bột sắt, chút muối, nước và than xốp — sao nó lại giúp bánh lâu mốc đến vậy?',
          'Inside is iron powder, a pinch of salt, moisture and porous carbon—how does that keep mould away?'
        ),
        figure: {
          svg: figHook,
          alt: q('Túi bánh kín có bánh tròn vàng nâu và gói nhỏ chữ Fe, hỏi vì sao gói bột sắt giúp bánh lâu mốc.', 'Sealed bag with golden round cake and small Fe packet, asking why iron powder keeps cake fresh.')
        },
        options: [
          { text: q('Gói toả ra hơi thuốc diệt sạch mọi bào tử nấm mốc có sẵn trên mặt bánh nướng', 'The packet releases fumes that kill every mould spore sitting on the cake') },
          { text: q('Bột sắt phản ứng với oxygen trong túi kín nên nấm mốc thiếu oxygen và khó mọc', 'Iron powder reacts with oxygen inside the sealed bag, starving mould of oxygen') },
          { text: q('Bột sắt hút hết dầu mỡ trong bánh nướng ra ngoài nên bánh khô lại không thể mốc', 'Iron powder pulls all the oil out of the cake so the dry cake cannot grow mould') }
        ],
        answer: 1,
        reveal: q(
          'Bột sắt gặp oxygen và hơi nước trong túi kín thì phản ứng tạo thành gỉ sắt. Lượng oxygen trong túi tụt xuống rất thấp, nên phần lớn nấm mốc khó mọc và dầu trong bánh cũng lâu bị hôi.',
          'Iron powder reacts with oxygen and moisture inside the sealed bag to form rust. Oxygen drops very low, so most moulds struggle to grow and oils in the cake take longer to turn rancid.'
        )
      },

      explore: {
        intro: q(
          'Túi mẫu giả sử: kín 500 mL không khí ẩm vừa, một gói mới có 2 g bột sắt, 25 °C; các ca trò 1 đều giả sử. Đoán trước rồi xem.',
          'Supposed baseline bag: sealed 500 mL humid air, one fresh 2 g iron packet, 25 °C; game 1 cases are supposed. Guess first.'
        ),
        widget: 'c8-oxygen-sachet/lab',
        tasks: [
          { id: 'c8ho-t1', auto: true, text: q('Mở Oxygen cạn nhanh hơn hay chậm hơn? Đoán đúng ngay lần đầu ở 4 câu.', 'Open Does oxygen run out faster or slower? Get 4 cases right on the first guess.') },
          { id: 'c8ho-t2', auto: true, text: q('Mở Dấu này nói gì? Đoán đúng ngay lần đầu ở 4 câu.', 'Open What does this clue say? Get 4 cases right on the first guess.') },
          { id: 'c8ho-t3', auto: false, text: q('Tự trả lời rồi đánh dấu: trong sáu ca vừa đoán, những ca làm đổi tốc độ có chung điều gì?', 'Answer for yourself, then tick: in the six cases, what do the ones that changed the speed have in common?') }
        ]
      },

      why: {
        blocks: [
          {
            type: 'chain',
            title: q('Trong gói giấy vuông nhỏ có gì và nó chạy ra sao?', 'What is inside the little packet and how does it work?'),
            items: [
              { svg: figAir, alt: altAir,
                text: q('Không khí có khoảng một phần năm là oxygen, gần bốn phần năm là nitrogen.', 'Air is about one-fifth oxygen and nearly four-fifths nitrogen.') },
              { svg: figAir, alt: altAir,
                text: q('Phần lớn nấm mốc cần oxygen mới mọc; dầu gặp oxygen lâu ngày cũng có mùi hôi.', 'Most moulds need oxygen to grow; oils exposed to oxygen also turn rancid.') },
              { svg: figSachet, alt: altSachet,
                text: q('Trong gói có bột sắt, chút muối, nước và than xốp; vỏ có lỗ li ti cho khí đi qua.', 'Inside are iron powder, salt, moisture and porous carbon; tiny pores let gas through.') },
              { svg: figReact, alt: altReact,
                text: q('Sắt gặp oxygen và hơi nước thì xảy ra **phản ứng hoá học**, sinh gỉ sắt và **toả nhiệt** nhẹ.', 'Iron meets oxygen and moisture in a **chemical reaction**, making rust and gentle **exothermic** heat.') },
              { svg: figReact, alt: altReact,
                text: q('Sắt và oxygen là **chất phản ứng**, gỉ sắt là **chất sản phẩm**; muối giúp phản ứng chạy nhanh.', 'Iron and oxygen are **reactants**, rust is the **product**; salt helps speed the reaction.') }
            ]
          },
          { type: 'callout', kind: 'myth', text: q('Phản ứng hoá học thì phải có khói hay sủi bọt? Không: sắt hoá gỉ lặng lẽ trong gói mà vẫn là phản ứng hoá học.', 'Must a chemical reaction smoke or fizz? No: iron rusts quietly inside the packet, and that is still a chemical reaction.') },
          {
            type: 'check',
            question: mc('c8ho-c1', 'explain',
              q('Giả sử hai túi kín 500 mL khí ẩm: túi 1 gói mới, túi 2 gói để ngoài một tuần; hôm sau túi 1 xẹp ~100 mL, túi 2 không đổi. Vì sao?',
                'Suppose two sealed bags hold 500 mL humid air: bag 1 has a fresh packet, bag 2 has a week-old open one; next day bag 1 shrinks ~100 mL, bag 2 stays unchanged. Why?'),
              [
                [q('Gói để ngoài trời một tuần bị khô hết hơi nước nên bột sắt không phản ứng được nữa', 'A week outdoors dried out all the moisture, so the iron powder can no longer react'),
                  q('Túi 2 đã có sẵn không khí ẩm bên trong; sau một tuần ngoài trời, bột sắt bên trong ra sao?', 'Bag 2 already holds humid air—after a week in open air, what happened to the iron powder?')],
                [q('Gói để ngoài trời đã gặp oxygen và phản ứng thành gỉ sắt hết rồi nên không hút nữa', 'The open packet already rusted in air, leaving no fresh iron left to absorb air'),
                  q('Bột sắt đã phản ứng hết khi để ngoài trời nên không còn sắt để lấy oxygen trong túi 2.', 'All the iron already rusted in open air, leaving none to take oxygen from bag 2.'), true],
                [q('Gói để ngoài trời một tuần đã hút đầy khí nitrogen nên không còn chỗ chứa oxygen', 'The week-old packet filled up with nitrogen outside and ran out of room for oxygen'),
                  q('Sắt trong gói có phản ứng với nitrogen trong không khí không?', 'Does iron powder react with nitrogen gas in air?')],
                [q('Vỏ giấy của gói để ngoài trời bị cứng lại khiến lỗ li ti khép kín hoàn toàn', 'The paper wrapper stiffened outside and sealed all its tiny pores shut completely'),
                  q('Gói trở nên cứng là do vỏ giấy hay do chất bên trong đã biến đổi sau một tuần?', 'Does the packet turn hard because of the paper or because the iron inside reacted?')]
              ],
              q('Gói để ngoài trời một tuần đã tiếp xúc với oxygen và hơi nước nên bột sắt phản ứng hết thành gỉ sắt. Khi bỏ vào túi 2, không còn sắt mới để phản ứng nên thể tích khí không đổi.',
                'Left in open air for a week, the iron powder already reacted with oxygen and moisture into rust. Placed in bag 2, no unreacted iron remains to remove oxygen.'),
              { svg: figC1, alt: q('Trái: túi 1 xẹp bớt; phải: túi 2 giữ nguyên, hỏi vì sao hai túi khác nhau.', 'Left: bag 1 shrank; right: bag 2 unchanged, asking why the two bags differ.') })
          },
          {
            type: 'chain',
            title: q('Con số đo thật ở gói bột sắt hút oxygen', 'Measured figures from iron oxygen-absorber packets'),
            items: [
              { svg: figRealNum, alt: q('Một gam sắt phản ứng hết với khoảng 300 mL oxygen, hạ oxygen xuống dưới 0,01 phần trăm.', 'One gram of iron reacts with about 300 mL of oxygen, dropping oxygen below 0.01 percent.'),
                text: q('Cứ 1 g sắt phản ứng hết với khoảng 300 mL oxygen, hạ oxygen xuống dưới 0,01%.', 'Each 1 g of iron reacts with about 300 mL of oxygen, lowering oxygen below 0.01%.') },
              { svg: figRealNum, alt: q('Có loại gói hút được khoảng 43 mL oxygen trong khí ẩm mà chỉ gần 4 mL trong khí khô.', 'One tested packet absorbed about 43 mL oxygen in humid air yet nearly 4 mL in dry air.'),
                text: q('Có loại gói hút được 43 mL oxygen trong khí ẩm mà chỉ gần 4 mL trong khí khô.', 'One packet type absorbed 43 mL oxygen in humid air versus nearly 4 mL in dry air.') },
              { svg: figReact, alt: altReact,
                text: q('Vẫn có vi khuẩn sống khi thiếu oxygen, nên luôn theo hạn dùng ghi trên hộp.', 'Some bacteria still live without oxygen, so always follow the box expiry date.') }
            ]
          },
          { type: 'callout', kind: 'myth', text: q('Trong gói là thuốc diệt mốc? Không: bên trong là bột sắt, chỉ lấy bớt oxygen trong túi chứ không phun thuốc lên bánh.', 'Is it mould poison inside? No: it holds iron powder that removes oxygen rather than spraying chemicals onto the cake.') },
          {
            type: 'check',
            question: mc('c8ho-c2', 'real-world',
              q('Giả sử tiệm bánh mua bao 100 gói hút oxygen, mỗi buổi chỉ cần dùng 10 gói. Cách nào hợp nhất?',
                'Suppose a bakery buys a 100-packet pouch and needs only 10 packets per shift. Which routine works best?'),
              [
                [q('Lấy đúng 10 gói ra dùng, ép bớt khí rồi hàn kín miệng bao 90 gói còn lại ngay', 'Take out 10 packets, press air out, and reseal the remaining 90-packet pouch right away'),
                  q('Ép khí và đóng kín ngay giúp 90 gói còn lại tránh gặp oxygen ngoài trời trước khi dùng.', 'Squeezing air out and sealing right away keeps the leftover 90 packets from reacting early.'), true],
                [q('Mở sẵn miệng bao 100 gói để trên bàn từ sáng tới chiều cho thợ lấy nhanh tay hơn', 'Leave the 100-packet pouch wide open on the table all day so bakers grab them faster'),
                  q('Để miệng bao mở suốt cả ngày thì oxygen ngoài trời sẽ làm gì với 90 gói còn lại?', 'Leaving the pouch open all day exposes the leftover packets to air—what happens to them?')],
                [q('Đổ cả 100 gói ra cái rổ thưa đặt chỗ thoáng gió cho vỏ giấy luôn khô ráo sạch sẽ', 'Pour all 100 packets into an open basket in a breezy spot to keep the paper wrappers dry'),
                  q('Đổ ra rổ thoáng gió nghĩa là cả trăm gói đều gặp không khí liên tục — chúng còn tác dụng không?', 'Spreading packets in open air exposes every single one to oxygen—will they still work later?')],
                [q('Bỏ hẳn 10 gói vào mỗi túi bánh cho hết sạch bao 100 gói ngay trong buổi sáng', 'Drop 10 packets into every single cake bag to finish all 100 packets in one morning'),
                  q('Bỏ dư gấp mười lần vừa tốn kém vừa có giúp giữ bánh khi gói thừa chẳng còn oxygen để hút?', 'Using ten packets per cake wastes packets once oxygen runs out—is there a smarter way?')]
              ],
              q('Lấy đủ 10 gói rồi ép bớt khí và đóng kín bao còn lại ngay giúp ngăn không khí tiếp xúc với các gói chưa dùng, giữ bột sắt còn mới cho buổi sau.',
                'Taking only 10 packets and resealing the pouch tightly right away stops outside oxygen from reaching the unused packets so they stay active for later shifts.'),
              { svg: figC2, alt: q('Bao lớn có nhiều gói nhỏ chữ Fe, mũi tên lấy ra một ít, hỏi cất sao hợp nhất.', 'Large pouch with Fe packets and arrow taking a few out, asking the best storage method.') })
          },
          { type: 'callout', kind: 'warning', text: q('Không ăn, không xé, không nhúng nước, không bỏ gói vào lò vi sóng; gói rách dính bánh thì bỏ phần bánh ấy; lỡ nuốt báo người lớn ngay.', 'Do not eat, tear, wet, or microwave the packet; discard any cake touched by spilled powder; tell an adult right away if swallowed.') }
        ]
      },

      summary: {
        figure: { svg: figSummary, alt: q('Tóm tắt bốn ý: bột sắt ẩm, hút oxygen, sinh gỉ sắt, mốc khó mọc.', 'Summary of four points: moist iron, uses oxygen, forms rust, mould slows.') },
        keyPoints: [
          { svg: figAir, alt: altAir, text: q('Không khí gồm một phần năm oxygen, phần lớn mốc cần oxygen.', 'Air is one-fifth oxygen, and most moulds need oxygen to grow.') },
          { svg: figSachet, alt: altSachet, text: q('Gói chứa bột sắt, muối, hơi ẩm; vỏ có lỗ li ti.', 'The packet holds iron powder, salt and moisture inside porous paper.') },
          { svg: figReact, alt: altReact, text: q('Sắt phản ứng với oxygen tạo gỉ sắt và toả nhiệt nhẹ.', 'Iron reacts with oxygen to form rust and gentle heat.') },
          { svg: figRealNum, alt: q('Cần độ ẩm và nhiệt vừa để phản ứng chạy nhanh; vẫn xem hạn dùng.', 'Moisture and warmth speed the reaction; always check expiry dates.'),
            text: q('Oxygen giảm mạnh làm mốc khó mọc; vẫn xem hạn trên hộp.', 'Low oxygen slows mould; always follow the box expiry date.') }
        ],
        links: [
          { lesson: 'c8-reactions', note: q('Nối Phản ứng hoá học: sắt và oxygen biến thành chất sản phẩm là gỉ sắt.', 'Links to Chemical reactions: iron and oxygen react to form a new product, rust.') },
          { lesson: 'c8-reaction-rate', note: q('Nối Tốc độ phản ứng: nhiệt độ, lượng bột và độ ẩm đổi tốc độ hút oxygen.', 'Links to Reaction rate: temperature, iron amount and moisture alter oxygen removal speed.') }
        ]
      },

      practice: {
        questions: [
          mc('c8ho-p1', 'connect',
            q('Nối Bảo toàn khối lượng: giả sử túi bánh kín nặng 210,0 g, hai ngày sau vẫn 210,0 g; nhưng cân riêng gói thấy nặng thêm 0,2 g. Phần nặng thêm từ đâu tới?',
              'Link to Conservation of mass: suppose a sealed cake bag weighs 210.0 g and still 210.0 g two days later, yet the packet alone gained 0.2 g. Where did that extra mass come from?'),
            [
              [q('Từ hơi dầu mỡ trong bánh thấm qua lớp giấy vào giữ chặt bên trong gói sắt', 'From oil vapours in the cake soaking through the paper into the iron packet'),
                q('Gói bột sắt phản ứng với chất khí nào có sẵn trong túi kín để tạo gỉ sắt?', 'Which gas already inside the sealed bag reacts with iron powder to make rust?')],
              [q('Từ không khí bên ngoài tự thấm xuyên qua túi ni lông kín vào bám lên bột sắt', 'From outside air sneaking through the sealed plastic bag onto the iron powder'),
                q('Nếu có thêm chất từ ngoài vào thì tổng khối lượng cả túi kín có còn giữ nguyên 210,0 g không?', 'If outside matter entered, would the sealed bag still weigh exactly 210.0 g?')],
              [q('Bột sắt tự sinh thêm khối lượng khi biến thành gỉ sắt mà không cần lấy thêm chất nào', 'Iron powder created extra mass on its own while rusting without taking any substance'),
                q('Theo định luật bảo toàn khối lượng, một chất có tự sinh thêm khối lượng từ hư không không?', 'By conservation of mass, can a substance gain mass out of nothing?')],
              [q('Từ oxygen có sẵn trong túi kết hợp với sắt tạo gỉ sắt, nên tổng cả túi vẫn 210,0 g', 'From oxygen inside the bag joining iron to form rust, keeping the bag at 210.0 g'),
                q('Oxygen từ khoảng không trong túi gắn vào sắt làm gói nặng thêm 0,2 g, còn tổng cả túi kín không đổi.', 'Oxygen from inside the bag bonded with iron, adding 0.2 g to the packet while bag mass stayed constant.'), true]
            ],
            q('Tổng khối lượng cả túi kín giữ nguyên 210,0 g chứng tỏ không có chất từ ngoài vào. Gói nặng thêm 0,2 g là do oxygen sẵn trong túi đã kết hợp với sắt tạo thành gỉ sắt.',
              'The sealed bag staying at 210.0 g shows nothing entered from outside. The packet gained 0.2 g because oxygen already inside the bag combined with iron to form rust.'),
            { svg: figP1, alt: q('Túi bánh kín nặng 210,0 g trước và sau, gói riêng tăng 0,2 g, hỏi phần nặng thêm từ đâu.', 'Sealed bag stays 210.0 g while packet gains 0.2 g, asking where the extra mass came from.') }),
          mc('c8ho-p2', 'find-error',
            q('Bạn Vy nói: "Gói trong hộp bánh cũng như gói hạt hút ẩm trong hộp giày, đem phơi nắng cho khô là dùng lại được!". Bạn Vy nhầm ở chỗ nào?',
              'Vy says: "The cake-box packet works just like the moisture-bead packet in shoeboxes—dry it in the sun to reuse it!" Where is Vy wrong?'),
            [
              [q('Gói trong hộp bánh chỉ cần rửa sạch bằng nước lạnh là dùng lại được, không cần phơi', 'The cake-box packet only needs a cold water rinse to reuse, not sunlight'),
                q('Rửa gói bột sắt bằng nước có biến gỉ sắt ngược trở lại thành sắt mới không?', 'Does rinsing rust with water turn rust back into fresh unreacted iron?')],
              [q('Nắng làm chảy lớp vỏ giấy của gói chứ bột sắt bên trong vẫn y nguyên như lúc mới', 'Sunlight melts the paper wrapper while the iron powder inside stays brand new'),
                q('Bột sắt bên trong gói cũ đã trải qua phản ứng hoá học thành chất gì rồi?', 'What new substance did the iron powder inside the used packet already turn into?')],
              [q('Bột sắt đã phản ứng hoá học thành gỉ sắt nên phơi nắng không biến lại thành sắt mới', 'Iron chemically turned into rust, so sun drying cannot turn it back to iron'),
                q('Hạt hút ẩm chỉ giữ nước nên sấy khô được; còn sắt đã thành gỉ sắt thì phơi nắng không hoàn nguyên.', 'Moisture beads just trap water, whereas iron chemically became rust and drying will not undo it.'), true],
              [q('Gói hạt hút ẩm trong hộp giày cũng là bột sắt gỉ nên cả hai loại đều không phơi được', 'Shoebox moisture beads are also rusted iron powder, so neither type can be dried'),
                q('Gói hạt hút ẩm ở hộp giày có chứa bột sắt bị nam châm hút không?', 'Do ordinary shoebox moisture beads contain iron powder?')]
            ],
            q('Gói hút ẩm chỉ giữ hơi nước nên sấy khô có thể nhả nước ra. Gói trong hộp bánh dùng phản ứng hoá học biến sắt thành gỉ sắt; phơi nắng không biến gỉ sắt trở lại thành bột sắt mới.',
              'Moisture beads only hold water and can be dried. The cake packet relies on a chemical reaction turning iron into rust; sunlight cannot turn rust back into fresh iron powder.'),
            { svg: figP2, alt: q('Khung ghi lời bạn Vy nói phơi nắng cho khô là dùng lại được, hỏi bạn Vy nhầm ở đâu.', 'Frame quoting Vy claiming sun-drying reuses the packet, asking where Vy is wrong.') }),
          mc('c8ho-p3', 'what-if',
            q('Giả sử nhà máy thay 2 g bột sắt mịn trong gói bằng một miếng sắt lá cũng nặng 2 g. Mười ngày đầu bánh có được giữ tốt như trước không, vì sao?',
              'Suppose a factory replaces 2 g of fine iron powder with one flat iron sheet also weighing 2 g. Will the cake stay as fresh in the first ten days, and why?'),
            [
              [q('Vẫn tốt hệt như trước, vì khối lượng sắt là 2 g giống nhau nên tốc độ hút như nhau', 'Just as fresh as before, because 2 g of iron reacts at the exact same speed either way'),
                q('Cùng 2 g sắt nhưng bột mịn và một miếng sắt lá khác nhau ở diện tích tiếp xúc với khí ra sao?', 'Same 2 g of iron—how do fine powder and one solid sheet differ in surface area touching air?')],
              [q('Kém hơn, vì miếng sắt lá có diện tích tiếp xúc nhỏ nên hút oxygen chậm, mốc kịp mọc', 'Worse, as one iron sheet has less surface area and removes oxygen too slowly'),
                q('Bột sắt mịn có tổng diện tích tiếp xúc rất lớn nên hút oxygen nhanh hơn hẳn miếng sắt lá.', 'Fine powder exposes huge surface area, removing oxygen far faster than a single sheet.'), true],
              [q('Tốt hơn hẳn, vì miếng sắt lá dày hơn nên chứa nhiều hạt sắt hơn 2 g bột sắt mịn', 'Much better, because a solid iron sheet holds more iron particles than 2 g of powder'),
                q('Cả hai đều nặng đúng 2 g sắt — miếng lá có chứa nhiều sắt hơn bột không?', 'Both weigh exactly 2 g of iron—can the sheet contain more iron than the powder?')],
              [q('Hoàn toàn không phản ứng chút nào, vì sắt dạng miếng phẳng không bao giờ bị gỉ', 'Zero reaction at all, because flat iron sheets can never rust in humid air'),
                q('Sắt dạng tấm phẳng để ngoài không khí ẩm vẫn gỉ, chỉ khác nhau về tốc độ nhanh hay chậm thôi.', 'Flat iron still rusts in moist air; the difference is how fast it reacts.')]
            ],
            q('Bánh sẽ kém bền hơn trong mười ngày đầu. Cùng 2 g nhưng miếng sắt lá có diện tích tiếp xúc với oxygen nhỏ hơn nhiều so với bột sắt mịn, nên phản ứng chậm và oxygen không cạn kịp trước khi mốc mọc.',
              'The cake will not stay as fresh in the first ten days. For the same 2 g, a single sheet has far less surface area than fine powder, so oxygen drops too slowly before mould starts growing.'),
            { svg: figP3, alt: q('Trái: 2 g bột sắt mịn; phải: 2 g miếng sắt lá, hỏi mười ngày đầu bánh còn tốt không.', 'Left: 2 g fine iron powder; right: 2 g iron sheet, asking if cake stays fresh in ten days.') }),
          {
            id: 'c8ho-p4', type: 'numeric', kind: 'compute',
            prompt: q(
              'Giả sử túi bánh hàn kín còn 2 400 mL không khí, oxygen chiếm một phần năm; cứ 1 g sắt phản ứng hết với 300 mL oxygen. Cần ít nhất bao nhiêu gam sắt?',
              'Suppose a sealed cake bag holds 2,400 mL of air, one-fifth of which is oxygen; 1 g of iron reacts with 300 mL of oxygen. At least how many grams of iron are needed?'
            ),
            figure: { svg: figP4, alt: q('Khung ghi 2 400 mL không khí có một phần năm oxygen, 1 g sắt phản ứng 300 mL oxygen, hỏi mấy gam sắt.', 'Box showing 2,400 mL air with one-fifth oxygen and 1 g iron per 300 mL, asking grams of iron.') },
            answer: 1.6, tolerance: 0, unit: q('g', 'g'),
            commonErrors: [
              { value: 8, feedback: q('Con lấy cả 2 400 mL không khí chia cho 300 rồi; oxygen chỉ chiếm một phần năm lượng không khí đó nhé?', 'You divided all 2,400 mL of air by 300; remember oxygen is only one-fifth of that air?') },
              { value: 480, feedback: q('Đó mới là số mL oxygen trong túi; đề hỏi cần ít nhất bao nhiêu gam sắt (1 g sắt ứng 300 mL) nhé?', 'That is the oxygen volume in mL; how many grams of iron match 300 mL per gram?') },
              { value: 0.625, feedback: q('Con chia ngược 300 cho thể tích oxygen rồi; muốn tìm số gam sắt thì lấy thể tích oxygen chia cho 300 nhé?', 'You divided 300 by the oxygen volume upside down; divide oxygen volume by 300 instead?') }
            ],
            wrongFeedback: q('Kiểm lại hai bước: tìm lượng oxygen (bằng một phần năm của 2 400 mL) rồi chia cho 300 mL để ra số gam sắt nhé?', 'Recheck two steps: find oxygen volume (one-fifth of 2,400 mL), then divide by 300 mL per gram of iron?'),
            hint: q('Trong 2 400 mL không khí có bao nhiêu mL oxygen? Lấy số đó chia cho 300 mL sẽ ra số gam sắt nhé?', 'How many mL of oxygen are in 2,400 mL of air? Divide that by 300 mL to get grams of iron?'),
            explain: q('Lượng oxygen trong túi là 2 400 : 5 = 480 mL. Số gam sắt cần dùng ít nhất là 480 : 300 = 1,6 g.',
              'Oxygen volume in the bag is 2,400 : 5 = 480 mL. Minimum iron mass needed is 480 : 300 = 1.6 g.')
          },
          {
            id: 'c8ho-p5', type: 'order', kind: 'explain',
            prompt: q(
              'Con xếp đúng 5 chặng từ lúc bỏ gói vào túi bánh tới khi nấm mốc khó mọc.',
              'Put the 5 stages from placing the packet in the cake bag to mould struggling to grow in order.'
            ),
            figure: { svg: figP5, alt: q('Năm ô số trống đánh số 1, 2, 3, 4, 5 nối bằng mũi tên cho câu sắp xếp năm chặng.', 'Five empty numbered boxes 1 to 5 linked by arrows for ordering five stages.') },
            items: [
              { text: q('Bỏ gói mới vào túi bánh rồi hàn kín miệng túi', 'Place a fresh packet into the cake bag and seal it shut') },
              { text: q('Oxygen trong túi lọt qua lỗ li ti của vỏ gói', 'Oxygen inside the bag passes through the wrapper’s tiny pores') },
              { text: q('Oxygen gặp bột sắt ẩm bên trong và xảy ra phản ứng', 'Oxygen meets moist iron powder inside and reacts') },
              { text: q('Lượng oxygen còn lại trong túi bánh cạn dần', 'The remaining oxygen level inside the bag drops low') },
              { text: q('Nấm mốc thiếu oxygen nên rất khó mọc trên bánh', 'Mould lacks oxygen and struggles to grow on the cake') }
            ],
            wrongFeedback: q('Chưa đúng trình tự. Con tìm xem chặng nào phải xảy ra rồi thì chặng kia mới bắt đầu được?', 'Not the right order yet. Which stage must happen before another can begin?'),
            hint: q('Thử lấy từng cặp thẻ mà hỏi: việc nào là nguyên nhân, việc nào là kết quả?', 'Take the cards in pairs and ask: which one is the cause and which is the result?'),
            explain: q('Bỏ gói và hàn kín túi -> oxygen lọt qua lỗ li ti của vỏ gói -> gặp bột sắt ẩm và phản ứng -> oxygen trong túi cạn dần -> nấm mốc thiếu oxygen nên khó mọc.',
              'Seal fresh packet in bag -> oxygen enters tiny pores -> reacts with moist iron -> oxygen drops low -> mould lacks oxygen and slows.')
          },
          mc('c8ho-p6', 'real-world',
            q('Bảng bốn loại gói giả sử: tiệm cần gói hút được ít nhất 400 mL oxygen và hút xong trong không quá 24 giờ. Chọn loại nào?',
              'Table of four supposed packet types: the bakery needs at least 400 mL oxygen absorbed within 24 h. Which type fits?'),
            [
              [q('Loại A, vì hút được tới 900 mL oxygen là nhiều nhất trong cả bảng', 'Type A, absorbing 900 mL of oxygen, the highest amount shown'),
                q('Loại A hút được 900 mL nhưng mất tới 70 giờ có đạt yêu cầu không quá 24 giờ không?', 'Type A absorbs 900 mL, yet does 70 h meet the 24 h time limit?')],
              [q('Loại B, vì hút xong chỉ trong 6 giờ là nhanh nhất trong cả bốn loại', 'Type B, finishing in just 6 h, the fastest time in the table'),
                q('Loại B xong trong 6 giờ nhưng chỉ hút được 150 mL có đạt mức ít nhất 400 mL không?', 'Type B finishes in 6 h, yet does 150 mL meet the 400 mL minimum?')],
              [q('Loại C, hút được 450 mL và xong trong 20 giờ, đạt cả hai yêu cầu', 'Type C, absorbing 450 mL in 20 h, meeting both bakery limits'),
                q('Loại C đạt đồng thời hai điều kiện: 450 mL (≥ 400 mL) và 20 giờ (≤ 24 giờ).', 'Type C passes both: 450 mL (≥ 400 mL) and 20 h (≤ 24 h).'), true],
              [q('Loại D, hút được 300 mL trong 40 giờ ở mức trung bình của bảng', 'Type D, absorbing 300 mL in 40 h near the middle of the table'),
                q('So 300 mL với mốc 400 mL và 40 giờ với mốc 24 giờ xem loại D có đạt điều kiện nào không?', 'Compare 300 mL against 400 mL and 40 h against 24 h—does Type D meet either limit?')]
            ],
            q('Chỉ loại C đạt cả hai điều kiện: hút được 450 mL (≥ 400 mL) và xong trong 20 giờ (≤ 24 giờ). Loại A quá chậm (70 giờ), loại B hút quá ít (150 mL), loại D trượt cả hai.',
              'Only Type C meets both limits: 450 mL (≥ 400 mL) and 20 h (≤ 24 h). A is too slow (70 h), B absorbs too little (150 mL), and D fails both.'),
            { svg: figP6, alt: q('Bảng bốn loại gói giả sử: A 900 mL và 70 giờ; B 150 và 6; C 450 và 20; D 300 và 40.', 'Table of four supposed packet types: A 900 mL and 70 h; B 150 and 6; C 450 and 20; D 300 and 40.') })
        ]
      },

      apply: {
        intro: q(
          'Ba tình huống giả sử về mép hàn túi bánh, phép thử độ ẩm và câu nói của em nhỏ.',
          'Three supposed cases on bag seals, a humidity test, and a sibling’s remark.'
        ),
        questions: [
          mc('c8ho-a1', 'real-world',
            q('Giả sử hai túi bánh cùng mẻ, cùng loại gói; mười ngày sau túi phải ôm sát bánh, còn tốt; túi trái vẫn phồng, bánh mốc, dù gói bên trong đã cứng ngắc. Nghi gì trước và kiểm sao?', 'Suppose two bags hold cakes from one batch with the same packets; ten days later the right hugs its good cake, the left is still puffy and mouldy though its packet is rock-hard. What to suspect and test?'),
            [
              [q('Nghi mép hàn hở làm khí lọt vào; hàn túi rỗng nhúng nước ép xem bọt, rồi đóng nhiều túi bánh so', 'Suspect a leaky seal letting air in; dip sealed empty bags in water for bubbles, then compare batches'),
                q('Gói đã cứng mà túi vẫn phồng thì khí phải lọt vào thêm; xem bọt dưới nước rồi so nhiều túi sẽ rõ.', 'The packet is used up yet the bag stays puffy, so more air got in; bubbles under water and many bags will tell.'), true],
              [q('Nghi bánh túi trái nướng ít đường hơn; ăn thử một miếng rồi đổi công thức bột bánh cho cả mẻ sau', 'Suspect the left cake had less sugar; taste one piece and then change the recipe for the whole next batch'),
                q('Hai bánh cùng một mẻ nên đường như nhau. Bánh ít đường có làm cái túi phồng lên không?', 'Both cakes came from one batch, so sugar matches. Would less sugar keep a bag puffy?')],
              [q('Nghi gói bột sắt túi trái chưa chạy; chỉ cần tăng gấp đôi số gói trong mỗi túi bánh của mẻ sau là xong', 'Suspect the left packet never worked; simply put twice as many packets in every bag of the next batch'),
                q('Gói trái đã cứng ngắc, vậy nó đã phản ứng hay chưa? Thêm gói thì có tìm ra nguyên nhân không?', 'The left packet is rock-hard, so did it react or not? Would adding packets reveal the cause?')],
              [q('Nghi túi trái đặt gần cửa sổ nên sáng hơn; đổi chỗ đặt cho một cái bánh, chờ một ngày rồi kết luận ngay', 'Suspect the left bag got more window light; move one single cake, wait one day and decide right away'),
                q('Thử một cái bánh trong một ngày có đủ tin không? Ánh sáng có làm gói cứng mà túi vẫn phồng không?', 'Is one cake for one day enough? Would light leave a hard packet inside a puffy bag?')]
            ],
            q('Gói đã cứng, tức là đã phản ứng, mà túi vẫn phồng: nên nghi mép hàn hở, khí ngoài cứ lọt vào. Hàn vài túi rỗng, nhúng chậu nước ép nhẹ xem bọt, rồi đóng nhiều túi bánh cùng mẻ để so.', 'The packet is hard, so it reacted, yet the bag is puffy: suspect a leaky seal letting outside air in. Seal some empty bags, press them under water to look for bubbles, then pack many bags from one batch to compare.'),
            { svg: figA1, alt: q('Trái: túi phồng, bánh có đốm mốc; phải: túi ôm sát, bánh còn tốt; hỏi nghi gì và kiểm sao.', 'Left: puffy bag, mouldy cake; right: snug bag, good cake; asking what to suspect and how to test.') }),
          mc('c8ho-a2', 'real-world',
            q('Giả sử nhóm muốn biết không khí ẩm hay khô làm gói hút oxygen nhanh chậm ra sao. Bày thử sao cho công bằng?',
              'Suppose a group wants to test how humid versus dry air affects how fast a packet removes oxygen. How should they run a fair test?'),
            [
              [q('Đặt hũ ẩm ở chỗ nắng ấm ngoài sân và đặt hũ khô trong ngăn mát tủ lạnh rồi đo oxygen sau một ngày', 'Place the humid jar in warm sun and the dry jar in a cold fridge, then measure oxygen next day'),
                q('Đổi cả nhiệt độ lẫn độ ẩm cùng lúc thì làm sao biết tốc độ thay đổi do yếu tố nào?', 'Varying temperature and humidity together hides which factor changed the reaction rate.')],
              [q('Bỏ hai gói mới vào hũ ẩm lớn và bỏ một gói cũ vào hũ khô nhỏ rồi so lượng oxygen còn lại sau cùng giờ', 'Put two fresh packets in a big humid jar and one old packet in a small dry jar, then compare'),
                q('Đổi cùng lúc cỡ hũ, số gói và gói mới/cũ thì phép thử độ ẩm có còn công bằng không?', 'Changing jar size, packet count and packet age together ruins the humidity comparison.')],
              [q('Làm đúng một hũ ẩm và một hũ khô rồi ước lượng bằng cách bóp xem gói nào cứng hơn mà khỏi đo khí', 'Make just one humid jar and one dry jar, then guess by squeezing the packets instead of measuring'),
                q('Mỗi mức chỉ làm một hũ và đoán bằng tay dễ sai lệch; cần mấy hũ và đo trực tiếp thứ gì?', 'One jar per level and hand-squeezing is inaccurate—how many jars and what measurement work?')],
              [q('Gói mới cùng loại, hũ kín cùng cỡ, cùng nhiệt độ; chỉ đổi độ ẩm; mỗi mức nhiều hũ; cùng giờ đo oxygen', 'Same fresh packet type, equal sealed jars, same temperature; vary only humidity; repeat jars; measure oxygen'),
                q('Giữ cố định gói, cỡ hũ, nhiệt độ và thời điểm đo, chỉ đổi độ ẩm với nhiều hũ là công bằng.', 'Holding packet, jar size, temperature and timing fixed while measuring repeated jars is fair.'), true]
            ],
            q('Cách thử công bằng là dùng gói mới cùng loại, hũ kín cùng cỡ ở cùng nhiệt độ; chỉ đổi độ ẩm trong hũ; mỗi mức lặp lại nhiều hũ và đo lượng oxygen còn lại vào cùng thời điểm.',
              'A fair test uses the same fresh packet type, equal sealed jars at the same temperature, varies only humidity, repeats multiple jars per level, and measures remaining oxygen at the same time.'),
            { svg: figA2, alt: q('Hai khung trung tính hũ A và hũ B, hỏi bày thử công bằng ảnh hưởng độ ẩm ra sao.', 'Two neutral frames jar A and jar B, asking how to run a fair test on humidity.') }),
          {
            id: 'c8ho-a3', type: 'open', kind: 'explain',
            prompt: q(
              'Em nhỏ nói: "Có gói đó rồi thì mỗi ngày mở túi ăn một miếng, bánh vẫn để được cả tháng!". Con trả lời em thế nào?',
              'A younger sibling says: "With that packet inside, we can open the bag for a slice each day and the cake still lasts a month!" How do you reply?'
            ),
            figure: { svg: figA3, alt: q('Khung trung tính ghi lời em nhỏ nói mỗi ngày mở ăn một miếng bánh vẫn để cả tháng, hỏi con trả lời sao.', 'Neutral frame quoting sibling saying opening daily still lasts a month, asking how you reply.') },
            points: [
              q('Mỗi lần mở túi, không khí giàu oxygen bên ngoài lại tràn vào đầy túi.', 'Each time you open the bag, oxygen-rich outside air rushes right back in.'),
              q('Bột sắt trong gói có hạn, phản ứng hết thành gỉ sắt thì không hút thêm được nữa.', 'Iron powder in the packet is limited; once rusted, it cannot remove more oxygen.'),
              q('Mở túi rồi thì bánh vẫn cần ăn sớm hoặc bảo quản lạnh, không để cả tháng được.', 'Once opened, eat the cake soon or refrigerate it—it will not last a month.')
            ],
            model: q(
              'Không được đâu em: gói bột sắt chỉ giữ bánh lâu khi túi còn hàn kín. Hễ mỗi ngày mình mở túi ra thì không khí nhiều oxygen lại tràn vào, bột sắt có ít nên gỉ hết rất nhanh và không hút nữa; bánh đã mở nên ăn sớm hoặc cất tủ lạnh theo hướng dẫn.',
              'Not quite: the iron packet only protects cake while the bag stays sealed. Opening it daily lets fresh oxygen rush back in, and the small amount of iron soon rusts completely and stops working; once opened, eat the cake soon or chill it.'
            ),
            explain: q('Câu trả lời cần nêu rõ: mở túi làm oxygen ngoài trời tràn vào liên tục; lượng bột sắt có hạn sẽ phản ứng hết và không giữ bánh cả tháng được.',
              'A clear reply notes that opening lets outside oxygen back in, the limited iron soon reacts completely, and opened cake must be eaten soon or chilled.')
          }
        ],
        mission: q(
          'Nhiệm vụ ở nhà (không mở hay xé gói): cùng ba mẹ tìm các gói nhỏ trong hộp bánh, hộp rong biển, hộp giày; đọc chữ ngoài vỏ, xếp thành hai nhóm hút ẩm và hút oxygen; viết 2 câu nói hai nhóm khác nhau ở chỗ nào.',
          'At-home task (never tear or open packets): with a parent, find small packets in cake boxes, seaweed packs, or shoeboxes; read their wrappers, sort them into moisture vs. oxygen absorbers, and write 2 sentences on how the two groups differ.'
        )
      },

      review: {
        cards: [
          { id: 'c8ho-r1', front: q('Gói nhỏ trong hộp bánh nướng chứa gì và làm gì để bánh lâu mốc?', 'What is inside the cake-box packet and how does it keep mould away?'),
            back: q('Bên trong có bột sắt, muối, hơi ẩm và than xốp; sắt phản ứng với oxygen trong túi kín thành gỉ sắt, khiến mốc thiếu oxygen.', 'It holds iron powder, salt, moisture and porous carbon; iron reacts with oxygen inside the sealed bag into rust, starving mould.') },
          { id: 'c8ho-r2', front: q('Vì sao túi bánh hàn kín có gói bột sắt thường xẹp bớt khoảng một phần năm rồi dừng?', 'Why does a sealed cake bag with an iron packet shrink by about one-fifth and stop?'),
            back: q('Vì không khí chỉ có khoảng một phần năm là oxygen phản ứng với sắt; gần bốn phần năm còn lại là nitrogen không phản ứng.', 'Because air is about one-fifth oxygen that reacts with iron, while nearly four-fifths is unreactive nitrogen.') },
          { id: 'c8ho-r3', front: q('Vì sao gói bột sắt đã dùng trong hộp bánh không thể phơi nắng để dùng lại như hạt hút ẩm?', 'Why can’t a used iron packet be sun-dried and reused like moisture beads?'),
            back: q('Vì bột sắt đã xảy ra phản ứng hoá học biến thành gỉ sắt; phơi nắng không biến gỉ sắt trở lại thành sắt mới.', 'Because iron chemically reacted into rust; drying in the sun cannot turn rust back into fresh iron.') },
          { id: 'c8ho-r4', front: q('Những yếu tố nào làm gói bột sắt hút oxygen nhanh hơn hoặc chậm hơn?', 'Which factors make an iron packet remove oxygen faster or slower?'),
            back: q('Không khí ấm hơn, ẩm hơn, nhiều bột sắt mịn hơn làm phản ứng nhanh hơn; trời lạnh, khô hoặc sắt dạng miếng làm chậm lại.', 'Warmer, moister air and more fine iron powder speed it up; cold, dry air or solid sheets slow it down.') },
          { id: 'c8ho-r5', front: q('Cần nhớ quy tắc an toàn nào với gói hút oxygen trong hộp bánh?', 'What safety rules apply to oxygen-absorber packets in cake boxes?'),
            back: q('Không ăn, không xé, không nhúng nước, không cho vào lò vi sóng; gói rách dính bánh thì bỏ phần bánh ấy và luôn xem hạn dùng.', 'Never eat, tear, wet, or microwave it; discard cake touched by spilled powder and always follow the box expiry date.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
