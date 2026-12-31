/* Lesson: c8-dong-ho — Tranh Đông Hồ: màu từ đá, than, hoa, màu nào phai trước? /
 * Dong Ho prints: colours from stone, charcoal and flowers, which fades first?
 * Bài mở rộng phần Biến đổi vật lí và Biến đổi hoá học (KHTN 8).
 *
 * Kĩ năng đo:
 * - c8-dh-why: c8dh-c1 c8dh-p1 c8dh-p2 c8dh-p3 c8dh-a1
 * - c8-dh-act: c8dh-c2 c8dh-p4 c8dh-p5 c8dh-p6 c8dh-a2 c8dh-a3
 *
 * Nguồn tham khảo (đọc/xem ngày 2026-12-31; mục [trích] chỉ đọc đoạn trích đã kiểm chứng):
 * - Hồ sơ kiểm kê nghề làm tranh Đông Hồ nộp UNESCO 2024, https://ich.unesco.org/doc/download.php?versionID=81372 [trích]:
 *   giấy dó quét bột điệp; đen từ than lá tre, vàng từ hoa hoè hay dành dành, đỏ từ sỏi son có iron oxide, trắng từ vỏ điệp; trộn hồ nếp.
 * - Viện Văn hoá Nghệ thuật quốc gia, https://disan.vicast.org.vn/pages/di-san/0/124/Lang-nghe-truyen-thong-tranh-Dong-Ho.html [trích]:
 *   cách nghiền vỏ, trộn hồ, quét giấy; màu tự nhiên nay hiếm nên có nơi thay bằng nguyên liệu khác.
 * - Ishii và cộng sự 2006, https://doi.org/10.2150/jieij.90.281 [trích]:
 *   lụa nhuộm hoa hoè sau 15 000 lux·giờ (500 lux trong 30 giờ) đổi màu 2,3 đơn vị, mắt nhận ra từ 1,6; đèn ít tia tử ngoại làm mức phai còn 0,73 lần.
 * - CAMEO, Bảo tàng Mĩ thuật Boston, https://cameo.mfa.org/wiki/Rutin [trích]:
 *   chất vàng của nụ hoè tan trong nước nóng, đổi màu khi gặp ánh sáng.
 * - Tranh Đông Hồ, https://www.youtube.com/watch?v=rielqxmxFvM [xem]:
 *   nghệ nhân kể vỏ điệp mua ở Quảng Ninh, giã nhỏ, trộn hồ nếp; đỏ từ sỏi núi mài ra bột; vàng từ hoa hoè.
 * - SciShow, https://www.youtube.com/watch?v=9e__f8Ydu8Q [xem]:
 *   ánh sáng làm đứt liên kết trong chất màu nên đồ vật phai nắng.
 * - Kiến thức chung: thứ tự in màu trước nét đen sau, và độ bền của sỏi son và than.
 *
 * Quy ước số liệu: mọi con số trong câu hỏi (trừ số đo thật có nguồn ở trên) đều là giả sử (ghi rõ trên màn hình). */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card;

  var INK = '#0f172a', RED = '#dc2626', BLUE = '#1d4ed8', GREEN = '#15803d', LINE = '#334155',
    SLATE = '#64748b', CRIMSON = '#b91c1c', YELLOW = '#eab308', PALE_Y = '#fef08a',
    IVORY = '#fefce8', AMBER = '#f59e0b', BROWN = '#92400e';

  function nbVi(s) {
    return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')
      .replace(/(\d) (g|%|lux|giờ|năm|tuần|tờ|câu|lần|nghìn)(?![a-zà-ỹ²])/g, '$1\u00a0$2');
  }
  function nbEn(s) {
    return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')
      .replace(/(\d) (g|%|lux|h|hours?|years?|weeks?|sheets?|sentences?|times?|k)(?![a-z²])/g, '$1\u00a0$2');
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
  function go(x1, y1, x2, y2, c, w) { return S.arrow(x1, y1, x2, y2, c || BLUE, w || 3.4); }

  function folkPrint(x, y, w, h, opts) {
    opts = opts || {};
    var s = rect(x, y, w, h, '#f8fafc', LINE, 1.5, 8);
    var pw = Math.min(84, Math.round(w * 0.56)), ph = h - 26;
    var px = x + Math.round((w - pw) / 2), py = y + 13;
    s += rect(px, py, pw, ph, IVORY, LINE, 1.8, 3);
    /* sparkles */
    s += '<circle cx="' + (px + 12) + '" cy="' + (py + 14) + '" r="1.8" fill="' + AMBER + '"/>';
    s += '<circle cx="' + (px + pw - 12) + '" cy="' + (py + 18) + '" r="1.8" fill="' + AMBER + '"/>';
    s += '<circle cx="' + (px + 14) + '" cy="' + (py + ph - 14) + '" r="1.8" fill="' + AMBER + '"/>';
    /* rooster */
    var yCol = opts.faded ? PALE_Y : YELLOW;
    var cx = px + Math.round(pw * 0.5), cy = py + Math.round(ph * 0.58);
    s += '<ellipse cx="' + cx + '" cy="' + cy + '" rx="20" ry="14" fill="' + yCol + '" stroke="' + INK + '" stroke-width="2"/>';
    s += '<circle cx="' + (cx + 14) + '" cy="' + (cy - 16) + '" r="8" fill="' + yCol + '" stroke="' + INK + '" stroke-width="2"/>';
    s += '<circle cx="' + (cx + 14) + '" cy="' + (cy - 25) + '" r="3.6" fill="' + CRIMSON + '"/>';
    s += path('M' + (cx - 20) + ',' + (cy - 4) + ' Q' + (cx - 28) + ',' + (cy - 18) + ' ' + (cx - 20) + ',' + (cy - 24), CRIMSON, 3.8);
    s += path('M' + (cx - 6) + ',' + (cy + 14) + ' V' + (cy + 24) + ' M' + (cx + 6) + ',' + (cy + 14) + ' V' + (cy + 24), INK, 2);
    if (opts.sun) {
      s += '<circle cx="' + (x + 20) + '" cy="' + (y + 22) + '" r="9" fill="' + AMBER + '"/>';
      s += go(x + 28, y + 30, px + 10, py + 28, AMBER, 2.4);
    }
    if (opts.dust) {
      for (var i = 0; i < 6; i++) {
        s += '<circle cx="' + (px + 10 + i * 12) + '" cy="' + (py + ph + 5) + '" r="2.2" fill="#ffffff" stroke="' + LINE + '" stroke-width="0.9"/>';
      }
    }
    return s;
  }

  /* ===== FIGURES ===== */
  var figHook = card(
    folkPrint(14, 16, 174, 138, { sun: true }) +
    folkPrint(212, 16, 174, 138, { sun: true, faded: true }) +
    lab(101, 184, 'tranh mới', 'new print', GREEN, 22) +
    lab(299, 184, 'nhiều năm sau', 'years later', RED, 22) +
    same(200, 228, '?', RED, 26),
    244
  );

  var figLayers = card(
    rect(24, 18, 352, 128, '#f8fafc', LINE, 1.5, 8) +
    rect(48, 102, 304, 30, '#d6b28d', BROWN, 1.6, 3) +
    rect(48, 72, 304, 28, IVORY, LINE, 1.5, 3) +
    '<circle cx="110" cy="86" r="2.5" fill="' + AMBER + '"/><circle cx="200" cy="86" r="2.5" fill="' + AMBER + '"/><circle cx="290" cy="86" r="2.5" fill="' + AMBER + '"/>' +
    rect(72, 42, 76, 26, CRIMSON, INK, 1.4, 3) +
    rect(162, 42, 76, 26, YELLOW, INK, 1.4, 3) +
    rect(252, 42, 76, 26, INK, INK, 1.4, 3) +
    lab(200, 182, 'giấy dó → hồ điệp → màu', 'paper → shell → colour', BROWN, 22),
    220
  );

  var figFourCol = card(
    rect(14, 18, 86, 118, '#f8fafc', LINE, 1.5, 8) +
    '<path d="M36,96 Q57,46 78,96 Z" fill="' + IVORY + '" stroke="' + LINE + '" stroke-width="1.8"/>' +
    rect(109, 18, 86, 118, '#f8fafc', LINE, 1.5, 8) +
    '<ellipse cx="152" cy="78" rx="22" ry="16" fill="' + CRIMSON + '" stroke="' + INK + '" stroke-width="1.5"/>' +
    rect(204, 18, 86, 118, '#f8fafc', LINE, 1.5, 8) +
    '<circle cx="240" cy="78" r="12" fill="' + INK + '"/><circle cx="258" cy="84" r="9" fill="' + INK + '"/>' +
    rect(299, 18, 86, 118, '#f8fafc', LINE, 1.5, 8) +
    '<circle cx="334" cy="74" r="9" fill="' + YELLOW + '" stroke="' + GREEN + '" stroke-width="1.5"/><circle cx="350" cy="84" r="9" fill="' + YELLOW + '" stroke="' + GREEN + '" stroke-width="1.5"/>' +
    lab(57, 170, 'điệp', 'shell', SLATE, 22) +
    lab(152, 170, 'son', 'stone', CRIMSON, 22) +
    lab(247, 170, 'than', 'charcoal', INK, 22) +
    lab(342, 170, 'hoè', 'bud', BROWN, 22),
    208
  );

  var figLight = card(
    folkPrint(112, 14, 176, 134, { sun: true, faded: true }) +
    lab(200, 184, 'ánh sáng + oxygen → đổi chất', 'light + oxygen → change', RED, 22),
    222
  );

  var figRealNum = card(
    lab(200, 26, 'Số đo thật (lụa hoa hoè)', 'Real test (pagoda-bud silk)', INK, 22) +
    rect(10, 62, 380, 146, '#ffffff', BLUE, 1.8, 10) +
    lab(200, 102, '500 lux · 30 giờ: đã phai', '500 lux · 30 h: visible fade', BLUE, 22) +
    path('M24,134 H376', '#cbd5e1', 1.6) +
    lab(200, 174, 'lọc bớt UV: phai còn ~73%', 'less UV: fade ~73% as much', GREEN, 22),
    222
  );

  var figSummary = card(
    folkPrint(112, 12, 176, 124, { sun: true, faded: true }) +
    path('M200,150 V244', '#cbd5e1', 2) +
    lab(104, 176, 'vỏ điệp óng', 'shell glints', BROWN, 22) +
    lab(296, 176, 'bột không tan', 'grains stay', CRIMSON, 22) +
    lab(104, 220, 'hoè tan nước', 'bud dissolves', BLUE, 22) +
    lab(296, 220, 'bền tuỳ chất', 'depends on dye', GREEN, 22),
    258
  );

  var figC1 = card(
    folkPrint(112, 14, 176, 134, { sun: true, faded: true }) +
    lab(200, 186, 'vàng nhạt, đỏ đen rõ: sao?', 'yellow pale, red clear: why?', RED, 22),
    224
  );

  var figC2 = card(
    folkPrint(112, 14, 176, 134, {}) +
    lab(200, 186, 'trưng bảo tàng: giữ sao?', 'museum display: keep how?', RED, 22),
    224
  );

  var figP1 = card(
    rect(16, 18, 368, 166, '#f8fafc', LINE, 1.6, 10) +
    lab(200, 52, 'a. đun nụ hoa hoè', 'a. simmer the buds', INK, 22) +
    lab(200, 102, 'b. hồ nếp để quên, chua', 'b. old paste turns sour', INK, 22) +
    lab(200, 152, 'c. nền điệp khô lại', 'c. shell coating dries', INK, 22) +
    lab(200, 218, 'việc nào tạo chất mới?', 'which makes new matter?', RED, 22),
    256
  );

  var figP2 = card(
    rect(10, 18, 380, 136, '#ffffff', LINE, 1.8, 12) +
    lab(200, 58, 'Cất tranh vào chỗ tối,', 'Keep it in the dark,', INK, 22) +
    lab(200, 108, 'màu vàng sẽ đậm lại!', 'the yellow comes back!', INK, 22) +
    lab(200, 192, 'Ngân nhầm ở đâu?', 'Where is Ngan wrong?', RED, 22),
    234
  );

  var figP3 = card(
    folkPrint(112, 14, 176, 134, {}) +
    lab(200, 186, 'quên hồ nếp: giấy khô sao?', 'no paste: once dry, what?', RED, 22),
    224
  );

  var figP4 = card(
    rect(10, 18, 380, 136, '#f8fafc', LINE, 1.6, 10) +
    lab(200, 54, '400 tờ · 5 g/tờ · 60% điệp', '400 sheets · 5 g · 60% shell', BLUE, 22) +
    lab(200, 108, '100 g vỏ → 80 g bột', '100 g shell → 80 g powder', BROWN, 22) +
    lab(200, 192, 'cần bao nhiêu g vỏ điệp?', 'how many g of shells?', RED, 22),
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
      ['A', '3', '400'],
      ['B', '45', '40'],
      ['C', '8', '90'],
      ['D', '20', '150']
    ];
    var s = lab(56, 28, 'Màu', 'Dye', SLATE, 22) +
      lab(178, 28, 'Phai (%)', 'Fade (%)', SLATE, 22) +
      lab(318, 28, 'Giá (k đ)', 'Cost (k)', SLATE, 22);
    rows.forEach(function (r, i) {
      var y0 = 62 + i * 62;
      s += rect(16, y0, 368, 56, '#ffffff', '#94a3b8', 1.4, 8,
        ' class="trow" data-col="' + r[0] + '" data-fade="' + r[1] + '" data-price="' + r[2] + '"') +
        same(56, y0 + 36, r[0], INK, 22) +
        same(178, y0 + 36, r[1], INK, 22) +
        same(318, y0 + 36, r[2], INK, 22);
    });
    return card(s + lab(200, 326, '≤ 10% và ≤ 100k: ?', '≤ 10% & ≤ 100k: ?', RED, 22), 366);
  })();

  var figA1 = card(
    lab(104, 28, 'bức trái', 'left print', INK, 22) +
    lab(296, 28, 'bức phải', 'right print', INK, 22) +
    folkPrint(14, 58, 174, 122, { faded: true }) +
    folkPrint(212, 58, 174, 122, {}) +
    lab(200, 212, 'nghi gì và kiểm sao?', 'suspect & check?', RED, 22),
    250
  );

  var figA2 = card(
    folkPrint(14, 16, 174, 134, {}) +
    folkPrint(212, 16, 174, 134, {}) +
    lab(101, 176, 'kính A', 'glass A', INK, 22) +
    lab(299, 176, 'kính B', 'glass B', INK, 22) +
    lab(200, 232, 'thử công bằng sao?', 'fair test how?', RED, 22),
    266
  );

  var figA3 = card(
    rect(10, 18, 380, 134, '#ffffff', '#64748b', 1.8, 12) +
    lab(200, 56, 'Màu tự nhiên lúc nào cũng', 'Natural dye always lasts', INK, 22) +
    lab(200, 104, 'bền hơn công nghiệp?', 'longer than factory?', INK, 22) +
    lab(200, 186, 'Con trả lời bạn sao?', 'How do you reply?', '#334155', 22),
    224
  );

  var altLayers = q('Mặt cắt ba lớp tranh Đông Hồ: giấy dó ở dưới, lớp hồ nếp trộn bột vỏ điệp ở giữa, màu in trên cùng.', 'Cross-section of a Dong Ho print: paper below, paste with shell powder in the middle, printed colours on top.');
  var altFour = q('Bốn nguyên liệu màu: vỏ điệp trắng, sỏi son đỏ, than lá tre đen, nụ hoa hoè vàng.', 'Four colour sources: white scallop shell, red stone, black bamboo charcoal, yellow pagoda buds.');
  var altLight = q('Ánh nắng chiếu vào tranh Đông Hồ cùng oxygen trong không khí làm chất màu biến đổi.', 'Sunlight shining on a Dong Ho print along with oxygen in air changes the colouring substance.');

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
    id: 'c8-dong-ho',
    version: 1,
    minutes: 30,
    summary: q(
      'Mở rộng biến đổi vật lí và hoá học: tranh Đông Hồ từ đá, than, hoa — màu nào phai trước?',
      'Extension on physical and chemical change: Dong Ho prints use stone, charcoal and flowers — which fades first?'
    ),
    terms: [
      q('biến đổi vật lí', 'physical change'),
      q('biến đổi hoá học', 'chemical change'),
      q('chất mới', 'new substance'),
      q('chất tan', 'soluble substance'),
      q('không tan', 'insoluble'),
      q('hỗn hợp', 'mixture'),
      q('carbon', 'carbon'),
      q('calcium carbonate', 'calcium carbonate'),
      q('iron oxide', 'iron oxide')
    ],
    videos: [
      { kind: 'video', lang: 'vi', source: 'Tranh Đông Hồ', verified: '2026-12-31', title: q('Nghệ nhân kể các màu tranh Đông Hồ làm từ đâu', 'An artisan explains where Dong Ho colours come from (in Vietnamese)'), url: 'https://www.youtube.com/watch?v=rielqxmxFvM' },
      { kind: 'video', lang: 'en', source: 'SciShow', verified: '2026-12-31', title: q('Vì sao đồ vật phai màu ngoài nắng? (tiếng Anh)', 'Why do things fade in the sun?'), url: 'https://www.youtube.com/watch?v=9e__f8Ydu8Q' }
    ],
    steps: {
      hook: {
        scenario: q(
          'Giáp Tết, nhà treo bức gà mái Đông Hồ bên cửa sổ; nghiêng đầu nhìn, nền giấy óng ánh. Bức giống hệt ông bà mua lâu rồi, treo đúng chỗ ấy, giờ nhìn khác hẳn bức mới.',
          'Before Tet, a Dong Ho hen print hangs by the window; tilted in light, the paper shimmers. An identical old print hung in the exact same spot now looks quite different.'
        ),
        prompt: q(
          'Treo cùng một chỗ bên cửa sổ nhiều năm, vì sao màu trên bức tranh cũ đổi khác so với bức mới?',
          'Hung in the same window spot for years, why do colours on the old print change compared to the new one?'
        ),
        figure: {
          svg: figHook,
          alt: q('Trái: tranh gà mái Đông Hồ mới sáng màu. Phải: nhiều năm sau mảng vàng nhạt đi, kèm dấu hỏi.', 'Left: fresh Dong Ho hen print. Right: years later with paler yellow, with a question mark.')
        },
        options: [
          { text: q('Ánh nắng làm hạt màu trên giấy bay hơi hết vào không khí như nước cạn', 'Sunlight makes the colour grains evaporate into air just like drying water') },
          { text: q('Ánh sáng và oxygen lâu ngày làm một số chất màu biến thành chất khác nên nhạt màu', 'Light and oxygen over time turn some colouring substances into new, paler ones') },
          { text: q('Giấy dó hút ngược toàn bộ màu sắc xuống mặt sau nên mặt trước nhạt dần', 'The paper pulls all the colours to the back side so the front looks paler') }
        ],
        answer: 1,
        reveal: q(
          'Ánh sáng mang năng lượng. Khi gặp ánh sáng và oxygen lâu ngày, một số chất màu xảy ra biến đổi hoá học thành chất mới không còn màu cũ, trong khi có chất gần như không đổi.',
          'Light carries energy. Under light and oxygen over time, some colouring substances undergo chemical change into new substances that lose their colour, while others barely change.'
        )
      },

      explore: {
        intro: q(
          'Tranh mẫu giả sử in màu vàng hoa hoè, treo trong phòng sáng vừa, không có kính; các ca ở trò 1 đều là giả sử. Con đoán trước rồi xem kết quả.',
          'The supposed sample print uses pagoda-bud yellow in a medium-lit room with no glass; game 1 cases are supposed. Guess first, then see the result.'
        ),
        widget: 'c8-dong-ho/lab',
        tasks: [
          { id: 'c8dh-t1', auto: true, text: q('Mở Mảng vàng phai nhanh hơn hay chậm hơn? Đoán đúng ngay lần đầu ở 4 câu.', 'Open Does the yellow patch fade faster or slower? Get 4 cases right on the first guess.') },
          { id: 'c8dh-t2', auto: true, text: q('Mở Dấu này nói gì? Đoán đúng ngay lần đầu ở 4 câu.', 'Open What does this clue say? Get 4 cases right on the first guess.') },
          { id: 'c8dh-t3', auto: false, text: q('Tự trả lời rồi đánh dấu: vì sao đổi dây treo hay ghi bút chì mặt sau không đổi tốc độ phai, còn dời ra nắng lại đổi?', 'Answer for yourself, then tick: why do a cord swap or pencil back-note change nothing while sunlight does?') }
        ]
      },

      why: {
        blocks: [
          {
            type: 'chain',
            title: q('Nền giấy óng ánh và bốn nguồn màu truyền thống', 'Shimmering paper and four traditional colour sources'),
            items: [
              { svg: figLayers, alt: altLayers,
                text: q('Vỏ điệp nghiền mịn trộn hồ nếp thành **hỗn hợp** quét giấy dó; mảnh vỏ dẹt hắt sáng nên giấy óng ánh.', 'Ground scallop shell mixed with rice paste forms a **mixture** on paper; flat flakes reflect light and shimmer.') },
              { svg: figFourCol, alt: altFour,
                text: q('Vỏ điệp (**calcium carbonate**), sỏi son (**iron oxide**), than (**carbon**) đều **không tan**; màu hoa hoè là **chất tan**.', 'Shell (**calcium carbonate**), red stone (**iron oxide**), charcoal (**carbon**) are **insoluble**; bud dye is a **soluble substance**.') },
              { svg: figLight, alt: altLight,
                text: q('Chất vẫn cũ là **biến đổi vật lí**; sinh **chất mới** là **biến đổi hoá học**, như màu gặp nắng.', 'Same substance: **physical change**; **new substance** made: **chemical change**, like dye in sunlight.') }
            ]
          },
          { type: 'callout', kind: 'myth', text: q('Nền giấy óng ánh nhờ rắc kim tuyến? Không: đó là những mảnh vỏ điệp nghiền mịn, dẹt và bóng.', 'Is the shimmer made of glitter? No: it comes from finely ground scallop shell, flat and glossy.') },
          {
            type: 'check',
            question: mc('c8dh-c1', 'explain',
              q('Giả sử một bức tranh treo cạnh cửa sổ 5 năm; mảng vàng nhạt gần trắng, còn đỏ son và nét đen vẫn rõ. Vì sao?',
                'Suppose a print hangs by a window for 5 years; the yellow turns nearly white, while red stone and black lines stay clear. Why?'),
              [
                [q('Ba màu đều phai như nhau, chỉ vì màu vàng vốn nhạt nên mắt thấy rõ hơn', 'All three fade equally; yellow just looks paler because it started light'),
                  q('Nếu phai như nhau thì nét đen cũng phải thành xám. Trong tranh nét đen ra sao?', 'If all faded equally, black lines would turn grey. How do they look in this print?')],
                [q('Màu vàng in trước nên nằm dưới, bị hai màu in sau hút dần hết sang', 'Yellow was printed first, so the two later colours slowly soaked it up'),
                  q('Vậy mảng vàng nằm riêng, không chạm đỏ hay đen, có còn giữ được màu không?', 'Then would a yellow patch that touches neither red nor black keep its colour?')],
                [q('Màu hoa hoè dễ đổi dưới nắng, còn sỏi son và than bền lâu', 'Pagoda-bud dye changes under light, while stone and charcoal last'),
                  q('Chất màu từ hoa dễ bị ánh sáng làm biến thành chất khác, còn sỏi son và than gần như không đổi.', 'Plant-bud dye changes chemically under light, whereas red stone and charcoal barely change.'), true],
                [q('Nét đen và đỏ son hút hết ánh nắng nên mảng vàng bị thiếu sáng mà bạc màu', 'Black and red absorb all sunlight so yellow turns pale from lacking light'),
                  q('Ánh sáng giúp giữ màu vàng đậm hơn hay chính năng lượng ánh sáng làm chất màu thay đổi?', 'Does sunlight keep yellow brighter, or does light energy cause the dye to change?')]
              ],
              q('Màu vàng từ hoa hoè gặp ánh sáng và oxygen lâu ngày dễ xảy ra biến đổi hoá học thành chất không còn màu vàng; còn sỏi son (iron oxide) và than lá tre (carbon) rất bền.',
                'Pagoda-bud yellow easily undergoes chemical change in light and oxygen into a colourless substance, whereas red stone (iron oxide) and bamboo charcoal (carbon) stay stable.'),
              { svg: figC1, alt: q('Tranh gà mái Đông Hồ treo bên nắng: mảng vàng nhạt đi còn đỏ son và đen vẫn rõ, kèm dấu hỏi.', 'Dong Ho hen print in sunlight: yellow pale while red and black stay clear, with a question mark.') })
          },
          {
            type: 'chain',
            title: q('Số đo thật dưới ánh đèn và vai trò hồ nếp', 'Real light measurements and the role of rice paste'),
            items: [
              { svg: figRealNum, alt: q('Số đo thật trên lụa hoa hoè: 500 lux trong 30 giờ đã phai mắt nhận ra; lọc bớt UV mức phai còn khoảng 73 phần trăm.', 'Real data on pagoda-bud silk: 500 lux for 30 h fades visibly; filtering UV cuts fading to ~73 percent.'),
                text: q('Thử trên lụa hoa hoè: 500 lux sau 30 giờ đã phai rõ; lọc bớt tia tử ngoại, phai còn ~73%.', 'On pagoda-bud silk: 500 lux for 30 h fades visibly; less UV cuts fading to ~73%.') },
              { svg: figLayers, alt: altLayers,
                text: q('Hồ nếp giúp dính các hạt bột khoáng vào giấy dó; nay nhiều xưởng có cách pha màu riêng.', 'Rice paste binds mineral powder onto paper; today workshops vary in which colouring materials they use.') }
            ]
          },
          { type: 'callout', kind: 'myth', text: q('Màu tự nhiên nào cũng bền như nhau? Không: khoáng chất và than bền lâu, còn nhiều màu hoa quả phai nhanh.', 'Are all natural dyes equally lasting? No: mineral stone and charcoal last, while many plant dyes fade quickly.') },
          {
            type: 'check',
            question: mc('c8dh-c2', 'real-world',
              q('Giả sử một bảo tàng muốn trưng bức tranh Đông Hồ cổ mà mảng vàng giữ được lâu. Cách nào hợp nhất?',
                'Suppose a museum wants to display an old Dong Ho print while keeping its yellow lasting long. Which plan is best?'),
              [
                [q('Treo chỗ sáng dịu, có kính lọc tia tử ngoại và cho tranh nghỉ', 'Show in gentle light behind UV glass and rest it in storage'),
                  q('Giảm cường độ sáng, lọc bớt tia tử ngoại và giới hạn thời gian chiếu giúp màu vàng lâu phai.', 'Lower light, UV filtering, and rest periods cut total light energy so yellow lasts much longer.'), true],
                [q('Giữ đèn rọi sáng như cũ, chỉ cần lắp thêm kính lọc tia tử ngoại là đủ', 'Keep the spotlight just as bright; adding UV-filter glass alone is enough'),
                  q('Xem lại số đo: lọc bớt tia tử ngoại rồi, màu còn phai chừng bao nhiêu phần?', 'Look at the data again: with less UV, how much of the fading still happens?')],
                [q('Treo cạnh cửa sổ cho thoáng gió, vì hơi ẩm mới là thứ làm màu vàng nhạt đi', 'Hang it by an airy window, since damp is what makes the yellow turn pale'),
                  q('Cạnh cửa sổ thì thoáng thật, nhưng tranh nhận thêm thứ gì suốt cả ngày?', 'A window is airy, but what else reaches the print there all day long?')],
                [q('Quét thêm một lớp hồ nếp thật dày phủ kín lên toàn bộ mặt tranh cổ', 'Brush a thick fresh coat of rice paste over the whole antique print'),
                  q('Hồ nếp dính hạt bột chứ không chắn được ánh sáng, lại có thể làm hỏng mặt tranh cổ.', 'Rice paste binds powder rather than blocking light, and coating an old print can damage it.')]
              ],
              q('Giữ mảng vàng bền lâu cần giảm năng lượng ánh sáng chiếu vào tranh: treo chỗ ánh sáng dịu, dùng kính lọc tia tử ngoại và thỉnh thoảng cất vào kho tối cho tranh nghỉ.',
                'Keeping yellow lasting means cutting light energy: display in gentle light behind UV-filtering glass and periodically rest the print in dark storage.'),
              { svg: figC2, alt: q('Bức tranh Đông Hồ nguyên vẹn, kèm dấu hỏi cách trưng bày ở bảo tàng để giữ màu lâu.', 'Intact Dong Ho print, asking how a museum should display it to keep colours lasting.') })
          },
          { type: 'callout', kind: 'warning', text: q('Nghiền vỏ và đốt lá là việc của thợ; bụi mịn hại mắt và phổi; trẻ không tự đốt lá, không thổi bột.', 'Grinding shells and burning leaves are artisan jobs; fine dust harms eyes and lungs; never burn leaves or blow powder.') }
        ]
      },

      summary: {
        figure: { svg: figSummary, alt: q('Tóm tắt bốn ý: vỏ điệp óng ánh, bột không tan, màu hoa hoè tan nước, độ bền tuỳ chất màu.', 'Summary of four points: shimmering shell, insoluble powders, soluble bud dye, durability depends on substance.') },
        keyPoints: [
          { svg: figLayers, alt: altLayers, text: q('Mảnh vỏ điệp dẹt hắt ánh sáng làm nền giấy óng ánh.', 'Flat scallop-shell flakes reflect light to make paper shimmer.') },
          { svg: figFourCol, alt: altFour, text: q('Vỏ điệp, sỏi son, than không tan; màu hoa hoè tan nước.', 'Shell, red stone and charcoal are insoluble; bud dye dissolves.') },
          { svg: figLight, alt: altLight, text: q('Ánh sáng và oxygen làm vài chất màu biến thành chất mới.', 'Light and oxygen turn some dyes into new, paler substances.') },
          { svg: figRealNum, alt: q('Số đo thật: lọc bớt tia tử ngoại giảm mức phai của hoa hoè.', 'Real data: filtering UV cuts fading of pagoda-bud dye.'), text: q('Giảm ánh sáng và lọc tia tử ngoại giúp tranh bền màu hơn.', 'Dimmer light and UV filtering help colours last longer.') }
        ],
        links: [
          { lesson: 'c8-reactions', note: q('Nối bài Phản ứng hoá học: phân biệt nghiền nhỏ (vật lí) với đốt lá và phai màu (hoá học).', 'Links to Chemical reactions: distinguish grinding (physical) from burning leaves and fading (chemical).') },
          { lesson: 'c8-solutions', note: q('Nối bài Dung dịch: phân biệt bột khoáng không tan với chất màu hoa hoè tan trong nước nóng.', 'Links to Solutions: distinguish insoluble mineral powders from hot-water-soluble pagoda-bud dye.') }
        ]
      },

      practice: {
        questions: [
          mc('c8dh-p1', 'connect',
            q('Nối Phản ứng hoá học: (a) đun nụ hoa hoè lấy nước vàng; (b) hồ nếp để quên mấy ngày bị chua; (c) nền điệp quét xong khô lại. Việc nào tạo chất mới?', 'Link to Chemical reactions: (a) simmering buds for yellow water; (b) rice paste left for days turns sour; (c) the shell coating dries. Which makes a new substance?'),
            [
              [q('Chỉ việc b, vì vị chua là của chất mới sinh ra; ở a và c các chất vẫn như cũ', 'Only b, because the sour taste comes from a new substance; in a and c nothing new forms'),
                q('Hồ chua vì tinh bột bị biến thành chất khác có vị chua. Việc a chỉ là hoà tan, việc c chỉ là nước bay hơi.', 'Paste sours as its starch turns into other, sour substances. Step a is dissolving; step c is water evaporating.'), true],
              [q('Việc a và việc b, vì nước trong thành nước vàng thì hẳn đã có chất mới sinh ra', 'Both a and b, because clear water turning yellow must mean a new substance formed'),
                q('Pha nước đường cũng đổi vị nước. Chất màu vàng có sẵn trong nụ hoa từ trước chưa?', 'Sugar changes the taste of water too. Was the yellow dye already in the buds beforehand?')],
              [q('Việc b và việc c, vì lớp hồ điệp từ lỏng thành khô cứng là đã đổi sang chất khác', 'Both b and c, because a wet coating turning dry and firm has become another substance'),
                q('Thứ gì rời khỏi lớp hồ khi nó khô đi? Bột điệp còn lại có khác trước không?', 'What leaves the coating as it dries? Is the shell powder left behind any different?')],
              [q('Cả ba việc a, b và c, vì việc nào cũng làm thứ ban đầu trông khác hẳn đi', 'All of a, b and c, because each one makes the starting material look quite different'),
                q('Trông khác đi đã đủ để nói là có chất mới chưa? Thử nghĩ tới nước đá tan.', 'Is looking different enough to prove a new substance? Think of ice melting.')]
            ],
            q('Chỉ việc b là biến đổi hoá học: tinh bột trong hồ biến thành chất khác có vị chua. Việc a là hoà tan chất màu có sẵn, việc c là nước bay hơi, đều là biến đổi vật lí.', 'Only b is a chemical change: starch in the paste turns into other, sour substances. Step a dissolves a dye already there and step c is evaporation, both physical changes.'),
            { svg: figP1, alt: q('Khung liệt kê ba việc: đun nụ hoa hoè, hồ nếp để quên bị chua, nền điệp khô lại, kèm dấu hỏi.', 'Frame listing three steps: simmering buds, rice paste turned sour, shell coating drying, with a question mark.') }),
          mc('c8dh-p2', 'find-error',
            q('Bạn Ngân nói: "Mảng vàng lỡ nhạt rồi thì cất tranh vào chỗ tối một năm, màu sẽ đậm lại." Ngân nhầm ở đâu?', 'Ngan says: "The yellow has faded, so keep the print in the dark for a year and it will deepen again." Where is Ngan wrong?'),
            [
              [q('Màu vẫn đậm lại được trong tối, chỉ là phải chờ chừng mười năm chứ không phải một', 'It does deepen in the dark, but you must wait about ten years, not just one'),
                q('Chờ lâu thì chất mới có tự quay lại thành chất vàng cũ không? Than có tự thành lá lại không?', 'Would waiting turn the new substance back into the old dye? Does charcoal turn back into leaves?')],
              [q('Muốn màu đậm lại thì phải cất chỗ thật lạnh, còn tối hay sáng thì không quan trọng', 'To deepen it you need a very cold place; dark or bright makes no difference'),
                q('Lạnh chỉ làm mọi thứ biến đổi chậm hơn. Phần màu đã mất có nhờ vậy mà quay lại không?', 'Cold only slows changes down. Would that bring back colour that is already gone?')],
              [q('Cất chỗ tối thì mảng vàng còn phai nhanh hơn, vì thiếu ánh sáng nuôi chất màu', 'In the dark the yellow fades even faster, because the dye lacks light to feed on'),
                q('Ở trò 1, cất tranh vào hộp kín thì mảng vàng phai nhanh lên hay chậm đi?', 'In game 1, did the yellow fade faster or slower inside a closed box?')],
              [q('Phần đã phai thành chất khác rồi; cất tối chỉ giúp phần còn lại phai chậm hơn thôi', 'The faded part is already another substance; darkness only helps the rest last longer'),
                q('Phai là biến đổi hoá học. Bớt ánh sáng thì phần còn lại bền hơn, nhưng phần đã đổi không tự quay về.', 'Fading is a chemical change. Less light protects what is left, but the changed part does not come back.'), true]
            ],
            q('Khi phai, chất màu đã biến đổi hoá học thành chất không còn vàng, nên cất chỗ tối cũng không tự đậm lại. Chỗ tối chỉ giúp phần màu chưa phai giữ được lâu hơn.', 'Once faded, the dye has chemically changed into something no longer yellow, so darkness cannot bring it back. The dark only helps the remaining dye last longer.'),
            { svg: figP2, alt: q('Khung ghi câu nói của Ngân cất tranh vào chỗ tối thì màu đậm lại, kèm dấu hỏi.', 'Frame quoting Ngan that the colour deepens again in the dark, with a question mark.') }),
          mc('c8dh-p3', 'what-if',
            q('Giả sử thợ quên cho hồ nếp, chỉ khuấy bột điệp với nước rồi quét lên giấy dó. Khi giấy khô thì thế nào?',
              'Suppose an artisan forgets rice paste and only stirs shell powder with water to brush onto paper. What happens when dry?'),
            [
              [q('Bột điệp bám chặt hơn, vì không còn lớp hồ nếp chen vào giữa bột và giấy', 'The powder grips better, with no paste sitting between it and the paper'),
                q('Hồ nếp làm trơn mặt giấy hay đóng vai trò chất kết dính giữ hạt bột lại?', 'Does rice paste make paper slick, or act as the binder holding powder grains on?')],
              [q('Nước bay hơi hết, bột điệp khô rời ra dễ bong rụng khi chạm tay vào tờ giấy', 'Once water dries, loose shell powder easily rubs and flakes off when touched'),
                q('Thiếu hồ nếp kết dính, khi nước bay hơi hết các hạt bột không tan không bám chắc vào giấy.', 'Without rice paste to bind them, insoluble shell grains loosen and flake off once dry.'), true],
              [q('Bột điệp tan vào nước, thấm hết vào sợi giấy nên mặt giấy không óng ánh nữa', 'The powder dissolves and soaks into the fibres, so the paper no longer shimmers'),
                q('Bột vỏ điệp (calcium carbonate) có tan trong nước hay là chất không tan?', 'Does scallop-shell powder (calcium carbonate) dissolve in water, or is it insoluble?')],
              [q('Bột điệp vẫn bám chắc, vì khi khô nó tự cứng lại thành một lớp như vữa', 'The powder still holds firmly, as it sets into a hard layer when it dries'),
                q('Bột điệp chỉ là vụn vỏ nghiền nhỏ. Rắc bột phấn ướt lên bảng, khô rồi có thành vữa không?', 'It is only crushed shell. Does wet chalk powder on a board set like mortar when dry?')]
            ],
            q('Hồ nếp có nhiệm vụ dán chặt các hạt bột vỏ điệp vào sợi giấy dó. Nếu chỉ khuấy bột điệp với nước, khi nước bay hơi hết, lớp bột khô sẽ rời ra và dễ bong rụng.',
              'Rice paste binds shell powder grains onto the paper fibres. Mixed only with water, the insoluble powder loosens and easily rubs off once the water evaporates.'),
            { svg: figP3, alt: q('Tờ tranh Đông Hồ, kèm dấu hỏi chuyện gì xảy ra khi nền điệp quên cho hồ nếp.', 'A Dong Ho print, with a question mark about what happens when the paste is forgotten.') }),
          {
            id: 'c8dh-p4', type: 'numeric', kind: 'compute',
            prompt: q(
              'Giả sử cần quét 400 tờ giấy, mỗi tờ 5 g hỗn hợp khô có 60% bột điệp. Khi nghiền rây, 100 g vỏ chỉ được 80 g bột. Cần bao nhiêu gam vỏ điệp?',
              'Suppose 400 sheets each take 5 g dry mix containing 60% shell powder. Grinding yields 80 g usable powder per 100 g shells. How many grams of shells are needed?'
            ),
            figure: { svg: figP4, alt: q('Khung ghi 400 tờ giấy, 5 g mỗi tờ, 60 phần trăm bột điệp, 100 g vỏ được 80 g bột, hỏi số gam vỏ điệp.', 'Box showing 400 sheets, 5 g each, 60 percent shell, 100 g shell gives 80 g powder, asking grams of shells.') },
            answer: 1500, tolerance: 0, unit: q('g', 'g'),
            commonErrors: [
              { value: 1200, feedback: q('1 200 g mới là lượng bột điệp sau rây; con đã tính thêm phần hao khi 100 g vỏ chỉ ra 80 g bột chưa?', '1 200 g is the sieved powder; did you account for 100 g shells yielding only 80 g powder?') },
              { value: 960, feedback: q('Lượng vỏ ban đầu phải nhiều hơn 1 200 g bột chứ; con đang nhân 80% thay vì chia cho 80% rồi?', 'Raw shells must weigh more than 1 200 g of powder; did you multiply by 80% instead of dividing?') },
              { value: 2500, feedback: q('Con đang coi cả 2 000 g hỗn hợp đều là bột điệp; bột điệp chỉ chiếm 60% hỗn hợp thôi nhé?', 'You treated all 2 000 g of mix as shell powder; shell powder is only 60% of the mix?') }
            ],
            wrongFeedback: q('Kiểm lại ba bước: tổng gam hỗn hợp cho 400 tờ, 60% là lượng bột điệp cần, rồi chia cho tỉ lệ thu được từ vỏ?', 'Recheck three steps: total mix for 400 sheets, 60% for usable powder needed, then divide by the 80% yield?'),
            hint: q('Tính 400 × 5 ra gam hỗn hợp, nhân 60% ra gam bột điệp, rồi chia cho 80% (tức 0,8) để ra gam vỏ?', 'Compute 400 × 5 for mix, take 60% for powder needed, then divide by 80% (0.8) for raw shells?'),
            explain: q('Tổng hỗn hợp khô: 400 × 5 = 2 000 g. Lượng bột điệp cần: 2 000 × 60% = 1 200 g. Lượng vỏ điệp cần: 1 200 : 80% = 1 500 g.',
              'Total dry mix: 400 × 5 = 2 000 g. Shell powder needed: 2 000 × 60% = 1 200 g. Raw shells needed: 1 200 / 80% = 1 500 g.')
          },
          {
            id: 'c8dh-p5', type: 'order', kind: 'explain',
            prompt: q(
              'Con xếp đúng 5 chặng làm một bức tranh Đông Hồ từ lúc xử lí vỏ điệp tới khi hoàn chỉnh bức tranh.',
              'Put the 5 stages of making a Dong Ho print in order, from preparing scallop shells to the finished print.'
            ),
            figure: { svg: figP5, alt: q('Năm ô số trống 1, 2, 3, 4, 5 nối bằng mũi tên cho câu sắp xếp năm chặng.', 'Five empty numbered boxes 1 to 5 linked by arrows for ordering five stages.') },
            items: [
              { text: q('Nghiền vỏ điệp thành bột mịn', 'Grind scallop shells into fine powder') },
              { text: q('Khuấy bột điệp với hồ nếp', 'Stir shell powder with rice paste') },
              { text: q('Quét hỗn hợp lên giấy dó rồi để khô', 'Brush the mixture onto paper and let dry') },
              { text: q('In lần lượt các mảng màu', 'Print the flat colour blocks in turn') },
              { text: q('In ván nét đen sau cùng', 'Print the black outline block last') }
            ],
            wrongFeedback: q('Chưa đúng trình tự. Con tìm xem chặng nào phải xảy ra rồi thì chặng kia mới bắt đầu được?', 'Not the right order yet. Which stage must happen before another can begin?'),
            hint: q('Thử lấy từng cặp thẻ mà hỏi: việc này có cần việc kia xong trước không?', 'Take the cards in pairs and ask: does this step need the other one finished first?'),
            explain: q('Trước hết nghiền vỏ điệp thành bột mịn, khuấy với hồ nếp, quét lên giấy dó để khô làm nền; sau đó in lần lượt các mảng màu và in ván nét đen sau cùng.',
              'First grind shells to powder, stir with rice paste, and brush onto paper to dry; next print the colour blocks in turn, and print the black outline block last.')
          },
          mc('c8dh-p6', 'real-world',
            q('Bảng bốn thứ màu giả sử: xưởng cần màu phai không quá 10% sau 10 năm và giá không quá 100 nghìn đồng mỗi 100 g. Chọn thứ nào?',
              'Table of four supposed dyes: a workshop needs at most 10% fade after 10 years and price at most 100 thousand VND per 100 g. Which fits?'),
            [
              [q('Thứ A, vì mức phai chỉ 3% sau 10 năm, bền màu nhất trong cả bốn mẫu thử', 'Option A, fading only 3% in 10 years, the most lasting of all four'),
                q('Thứ A bền màu nhất thật, nhưng giá 400 nghìn đồng có đạt mốc không quá 100 nghìn không?', 'Option A lasts longest, yet does 400 thousand VND meet the 100 thousand budget?')],
              [q('Thứ B, vì giá chỉ 40 nghìn đồng mỗi 100 g, rẻ nhất trong cả bốn mẫu', 'Option B, costing just 40 thousand VND per 100 g, cheapest of all four'),
                q('Thứ B rẻ nhất thật, nhưng mức phai 45% có đạt mốc không quá 10% không?', 'Option B is cheapest, yet does 45% fading meet the 10% durability limit?')],
              [q('Thứ C, vì phai 8% và giá 90 nghìn đồng, đạt cả hai điều kiện đặt ra', 'Option C, fading 8% at 90 thousand VND, meeting both limits set'),
                q('Thứ C đạt cả hai điều kiện: phai 8% (≤ 10%) và giá 90 nghìn (≤ 100 nghìn).', 'Option C passes both limits: 8% fade (≤ 10%) and 90 thousand VND (≤ 100 thousand).'), true],
              [q('Thứ D, vì phai 20% và giá 150 nghìn đồng nằm ở mức giữa trong bảng', 'Option D, with 20% fade and 150 thousand VND sitting mid-table'),
                q('So 20% với mốc 10% và 150 nghìn với 100 nghìn xem thứ D có đạt điều kiện nào không?', 'Compare 20% with 10% and 150 with 100 — does Option D meet either limit?')]
            ],
            q('Chỉ thứ C đạt cả hai điều kiện: phai 8% (≤ 10%) và giá 90 nghìn đồng (≤ 100 nghìn đồng). A quá đắt (400 nghìn), B phai quá nhiều (45%), D trượt cả hai.',
              'Only Option C meets both targets: 8% fade (≤ 10%) and 90 thousand VND (≤ 100 thousand). A is too costly (400), B fades too much (45%), and D fails both.'),
            { svg: figP6, alt: q('Bảng bốn màu giả sử A, B, C, D: A 3 phần trăm và 400 nghìn; B 45 và 40; C 8 và 90; D 20 và 150.', 'Table of four supposed dyes: A 3%, 400k; B 45%, 40k; C 8%, 90k; D 20%, 150k.') })
        ]
      },

      apply: {
        intro: q(
          'Ba tình huống giả sử về bức tranh cửa hướng tây, phép thử kính lọc tia tử ngoại và nhận định về màu tự nhiên.',
          'Three supposed cases on a west-window print, a fair UV-glass test, and a claim about natural dyes.'
        ),
        questions: [
          mc('c8dh-a1', 'real-world',
            q('Giả sử hai bức in cùng ngày, cùng ván, cùng màu, treo cùng phòng khô. Bức trái đối diện cửa kính hướng tây phai vàng sau 1 năm; bức phải chưa. Nghi gì và kiểm sao?',
              'Suppose two identical prints hang in one dry room. The left facing a west glass window fades yellow in 1 year; the right does not. Suspect and check?'),
            [
              [q('Nghi bức trái được in ít màu vàng hơn; đo xem mảng vàng của hai bức rộng hẹp khác nhau ra sao', 'Suspect less yellow was printed on the left; measure how wide the yellow areas are on both'),
                q('Hai bức cùng ván, cùng màu, lúc mới in giống nhau. Từ hôm treo lên, chỗ treo khác nhau ở điểm nào?', 'Same block, same colour, alike when new. Since they were hung, how do their spots differ?')],
              [q('Nghi nắng chiều chiếu vào bức trái; ghi số giờ nắng mỗi bức một tuần, che giấy đen nửa mỗi bức vài tháng rồi so', 'Suspect afternoon sun hits the left print; log weekly sun hours and cover half each with black paper for months'),
                q('Cửa kính hướng tây đón nắng chiều mạnh; đo giờ nắng và che nửa mỗi bức giúp kiểm chứng rõ ràng.', 'West glass lets in strong afternoon sun; logging sun hours and shielding half each tests this cleanly.'), true],
              [q('Nghi tường bên trái ẩm hơn; đặt hai cốc nước như nhau cạnh hai bức tranh xem cốc nào cạn trước', 'Suspect the left wall is damper; put equal cups of water by each print and see which dries first'),
                q('Đề nói phòng khô, hai bức chung phòng. Bức trái đối diện với thứ gì mà bức phải không có?', 'The room is dry and shared. What does the left print face that the right one does not?')],
              [q('Nghi gió từ cửa thổi bay bột màu vàng; trải giấy trắng dưới hai bức xem bên nào hứng nhiều bụi màu hơn', 'Suspect a draught blows yellow powder off; lay white paper under both and compare the coloured dust'),
                q('Nếu gió thổi bay màu thì đỏ và đen cũng bay. Vì sao chỉ mảng vàng nhạt đi?', 'If wind blew colour away, red and black would go too. Why is only the yellow pale?')]
            ],
            q('Bức trái treo đối diện cửa kính hướng tây đón nắng chiều chiếu mạnh nên vàng phai nhanh. Kiểm bằng cách ghi số giờ nắng chiếu tới mỗi bức trong một tuần và che giấy đen nửa mỗi bức rồi so sau vài tháng.',
              'The left print faces a west window catching strong afternoon sun. Verify by logging weekly sun hours on each print and covering half of each with black paper to compare after a few months.'),
            { svg: figA1, alt: q('Bức trái mảng vàng nhạt, bức phải mảng vàng còn tươi, kèm dấu hỏi nghi gì và kiểm sao.', 'The left print has pale yellow, the right one is still bright, with a question about what to suspect and check.') }),
          mc('c8dh-a2', 'real-world',
            q('Giả sử nhóm thợ muốn biết kính lọc tia tử ngoại có giúp màu vàng bền hơn không. Bày thử thế nào cho công bằng?',
              'Suppose artisans test whether UV-filtering glass helps yellow last longer. How should they set up a fair test?'),
            [
              [q('Đặt mẩu có kính lọc trong phòng râm và mẩu không kính ngoài ban công nắng gắt rồi so sau một tuần', 'Place the filtered sample in a dim room and the bare sample on a sunny balcony for a week'),
                q('Đổi cả chỗ sáng lẫn loại kính thì sao biết kết quả khác nhau do kính lọc hay do bóng râm?', 'Changing both location brightness and glass type hides which factor caused the difference.')],
              [q('Dùng màu vàng hoa hoè dưới kính lọc và màu đỏ son dưới kính thường đặt cùng một khung cửa sổ', 'Put pagoda-bud yellow under UV glass and red stone under plain glass in the same window'),
                q('So hai chất màu vốn có độ bền khác nhau thì đâu thể đánh giá tác dụng của tấm kính lọc?', 'Comparing two completely different pigments cannot show the effect of the glass filter.')],
              [q('Chỉ cắt đúng hai mẩu giấy nhỏ, che bằng hai kính rồi nhìn bằng mắt sau đúng một buổi sáng nắng', 'Cut just two tiny strips under the two glasses and eyeball them after one sunny morning'),
                q('Chỉ hai mẩu trong một buổi sáng chưa đủ lâu để thấy rõ chênh lệch và dễ bị sai số ngẫu nhiên.', 'Just two strips for a single morning is too brief and too small a sample to be reliable.')],
              [q('Cắt nhiều mẩu từ cùng một tờ, cùng khung cửa cùng tuần; chỉ đổi loại kính, thêm mẩu cất trong tối', 'Cut several strips from one sheet in one window; vary only glass type, add dark control'),
                q('Giữ cùng tờ tranh, cùng nắng, cùng thời gian, lặp nhiều mẩu và có mẫu đối chứng trong tối mới công bằng.', 'Same sheet, same window and duration, multiple strips, and dark controls make the comparison fair.'), true]
            ],
            q('Phép thử công bằng cần cắt các mẩu từ cùng một tờ tranh, đặt cùng khung cửa và cùng số tuần; chỉ đổi loại kính (kính lọc, kính thường); có mẩu cất trong tối làm đối chứng; mỗi kiểu nhiều mẩu.',
              'A fair test cuts strips from one sheet, places them in the same window for equal weeks, varies only the glass type, keeps dark-stored controls, and repeats multiple strips per type.'),
            { svg: figA2, alt: q('Hai mẩu tranh đặt sau kính A và kính B trung tính, kèm dấu hỏi cách thử công bằng.', 'Two neutral prints behind glass A and glass B, asking how to set up a fair test.') }),
          {
            id: 'c8dh-a3', type: 'open', kind: 'explain',
            prompt: q(
              'Bạn con nói: "Màu tự nhiên thì lúc nào cũng bền hơn màu công nghiệp." Con trả lời bạn thế nào?',
              'A friend says: "Natural colours always last longer than factory-made colours." How do you reply?'
            ),
            figure: { svg: figA3, alt: q('Khung trung tính ghi câu nói Màu tự nhiên lúc nào cũng bền hơn công nghiệp kèm dấu hỏi.', 'Neutral frame quoting Natural dye always lasts longer than factory, with a question mark.') },
            points: [
              q('Độ bền tuỳ thuộc vào từng chất màu cụ thể, không cứ tự nhiên hay công nghiệp.', 'Durability depends on the specific substance, not whether it is natural or factory-made.'),
              q('Ngay trong màu tự nhiên, sỏi son và than bền lâu còn vàng hoa hoè dễ phai nắng.', 'Even among natural dyes, stone and charcoal last while pagoda-bud yellow fades fast.'),
              q('Mỗi xưởng chọn chất màu khác nhau tuỳ mục đích dùng và cách bảo quản.', 'Workshops choose different pigments depending on use and how prints are cared for.')
            ],
            model: q(
              'Không hẳn đâu bạn: màu bền hay không tuỳ vào bản chất từng chất, chứ không cứ tự nhiên hay công nghiệp. Ngay trong tranh Đông Hồ toàn màu tự nhiên, sỏi son và than rất bền, còn vàng hoa hoè lại dễ phai khi gặp nắng. Mỗi xưởng chọn loại màu hợp với cách làm và bảo quản.',
              'Not necessarily: lasting power depends on each substance, not natural versus factory-made. Even among natural Dong Ho colours, red stone and charcoal last well while pagoda-bud yellow fades in sunlight. Each workshop picks what fits its craft and care.'
            ),
            explain: q('Câu trả lời cần chỉ rõ độ bền phụ thuộc bản chất hoá học từng chất màu (ví dụ sỏi son, than bền hơn hoa hoè) chứ không thể gộp chung tự nhiên luôn bền hơn công nghiệp.',
              'A solid reply explains that durability depends on each colouring substance (e.g. stone and charcoal outlast pagoda-bud yellow) rather than natural always beating factory-made.')
          }
        ],
        mission: q(
          'Nhiệm vụ ở nhà: cắt hai mẩu giấy thủ công cùng màu, che một nửa mỗi mẩu bằng bìa cứng; dán một mẩu ở cửa sổ có nắng, cất một mẩu trong ngăn tủ tối; hai tuần sau mở bìa so bốn phần, lập bảng ghi lại và viết 2 câu nhận xét.',
          'At-home task: cut two craft-paper strips of the same colour and cover half of each with cardboard; tape one on a sunny window and store the other in a dark drawer; after two weeks remove the covers, compare all four halves in a table, and write 2 sentences.'
        )
      },

      review: {
        cards: [
          { id: 'c8dh-r1', front: q('Vì sao nền giấy điệp của tranh Đông Hồ lại óng ánh khi nghiêng dưới ánh đèn?', 'Why does the shell-coated paper of Dong Ho prints shimmer when tilted in light?'),
            back: q('Vì giấy được quét hỗn hợp hồ nếp với bột vỏ điệp nghiền mịn; các mảnh vỏ dẹt, bóng hắt ánh sáng tạo độ óng ánh.', 'It is brushed with rice paste and fine scallop-shell powder; flat, glossy shell flakes reflect light.') },
          { id: 'c8dh-r2', front: q('Trong bốn nguồn màu truyền thống Đông Hồ, những chất nào không tan và chất nào tan trong nước nóng?', 'Among the four traditional Dong Ho sources, which are insoluble and which dissolves in hot water?'),
            back: q('Vỏ điệp (calcium carbonate), sỏi son (iron oxide) và than lá tre (carbon) đều không tan; chỉ màu vàng nụ hoa hoè tan được trong nước nóng.', 'Scallop shell (calcium carbonate), red stone (iron oxide), and bamboo charcoal (carbon) are insoluble; pagoda-bud yellow dissolves in hot water.') },
          { id: 'c8dh-r3', front: q('Giữa nghiền vỏ điệp và đốt lá tre thành than, việc nào là biến đổi vật lí, việc nào là biến đổi hoá học?', 'Between grinding scallop shells and burning bamboo leaves to charcoal, which is physical and which is chemical?'),
            back: q('Nghiền vỏ điệp chỉ đổi kích thước hạt nên là biến đổi vật lí; đốt lá tre tạo chất mới là than (carbon) nên là biến đổi hoá học.', 'Grinding shells only changes particle size (physical change); burning leaves forms a new substance, carbon (chemical change).') },
          { id: 'c8dh-r4', front: q('Vì sao ánh sáng chiếu lâu ngày lại làm một số mảng màu trên tranh bị phai?', 'Why does long exposure to light cause some coloured patches on a print to fade?'),
            back: q('Ánh sáng mang năng lượng; gặp ánh sáng và oxygen lâu ngày, một số chất màu biến đổi hoá học thành chất mới không còn màu cũ.', 'Light carries energy; with oxygen over time, some colouring substances chemically turn into new substances without the old colour.') },
          { id: 'c8dh-r5', front: q('Cần giữ quy tắc an toàn nào khi tìm hiểu nghề làm giấy điệp và màu tự nhiên?', 'What safety rule matters when learning about shell powder and natural pigments?'),
            back: q('Nghiền vỏ và đốt lá là việc của thợ vì bụi mịn hại mắt và phổi; trẻ không tự đốt lá và không thổi bột.', 'Grinding shells and burning leaves are for artisans since fine dust harms eyes and lungs; never burn leaves or blow powder.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
