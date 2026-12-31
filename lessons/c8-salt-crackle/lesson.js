/* Lesson: c8-salt-crackle — Muối hột nổ lách tách trong nồi: có phải muối đang cháy? /
 * Coarse salt crackling in the pot: is the salt burning?
 * Bài mở rộng phần Biến đổi vật lí và Biến đổi hoá học (KHTN 8).
 *
 * Kĩ năng đo:
 * - c8-mr-why: c8mr-c1 c8mr-p1 c8mr-p2 c8mr-p3 c8mr-a1
 * - c8-mr-act: c8mr-c2 c8mr-p4 c8mr-p5 c8mr-p6 c8mr-a2 c8mr-a3
 *
 * Nguồn tham khảo (đọc/xem ngày 2026-12-31; mục [trích] chỉ đọc đoạn trích đã kiểm chứng):
 * - Zimmermann và Moretto 1996, European Journal of Mineralogy, https://www.schweizerbart.de/papers/ejm/detail/8/83450/Release_of_water_and_gases_from_halite_crystals [trích]:
 *   tinh thể muối đục có 0,2–0,5% nước, nhiều gấp tới năm lần tinh thể trong; khoảng 90% nước thoát ra từ 280 tới 420 độ C lúc các giọt kín vỡ ra.
 * - Roedder 1984, American Mineralogist, http://www.minsocam.org/ammin/AM69/AM69_413.pdf [trích]:
 *   nóng nhanh thì áp suất trong giọt nước tăng làm muối nứt nổ, có khi từ 60 độ C; nóng rất chậm thì hạt chỉ phình ra.
 * - Speranza và cộng sự 2015, https://meetingorganizer.copernicus.org/EGU2015/EGU2015-5865.pdf [trích]:
 *   muối chưa từng nung bị nứt và thoát nước ở khoảng 300–450 độ C; muối đã nung rồi thì không còn hiện tượng này.
 * - QUOCPHANVLOG, https://www.youtube.com/watch?v=rrHnqJuhf_c [xem]:
 *   hầm muối trong nồi đất 1 tới 1,5 tiếng; hạt to nổ lách tách thành muối nhuyễn.
 * - Everyday Molecules, https://www.youtube.com/watch?v=KxL8-iSUZpQ [xem]:
 *   muối mỏ nổ lách tách khi nóng vì giọt nước mặn bị nhốt trong tinh thể hoá hơi; sau đó nung chảy muối ở nhiệt độ rất cao trong phòng thí nghiệm.
 * - Kiến thức chung: chuyện đậy nắp hở khe nhỏ, so với bắp rang và phép tính khối lượng nước bay hơi.
 *
 * Quy ước số liệu: mọi con số trong câu hỏi (trừ số đo thật có nguồn ở trên) đều là giả sử (ghi rõ trên màn hình). */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card;

  var INK = '#0f172a', RED = '#dc2626', BLUE = '#1d4ed8', GREEN = '#15803d', LINE = '#334155',
    SLATE = '#64748b', CLAY = '#c2410c', CLAY_DARK = '#7c2d12', WATER = '#3b82f6',
    SALT = '#e2e8f0', FINE = '#f8fafc', AMBER = '#f59e0b';

  function nbVi(s) {
    return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')
      .replace(/(\d) (g|mm|%|°C|phút|giờ|tiếng|lần|câu|ngày|cốc|hạt)(?![a-zà-ỹ])/g, '$1\u00a0$2');
  }
  function nbEn(s) {
    return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')
      .replace(/(\d) (g|mm|%|°C|min|hours?|times?|sentences?|days?|cups?|grains?)(?![a-z])/g, '$1\u00a0$2');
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
      (stroke ? ' stroke="' + stroke + '" stroke-width="' + (sw || 1.3) + '"' : '') + '/>';
  }
  function go(x1, y1, x2, y2, c, w) { return S.arrow(x1, y1, x2, y2, c || BLUE, w || 3.4); }

  function crystal(x, y, sz, drops, clear) {
    var fill = clear ? '#ffffff' : SALT;
    var s = rect(x, y, sz, sz, fill, INK, 1.8, 5);
    if (drops >= 1) s += dot(x + Math.round(sz * 0.34), y + Math.round(sz * 0.38), 3.4, WATER, null);
    if (drops >= 2) s += dot(x + Math.round(sz * 0.66), y + Math.round(sz * 0.62), 3.4, WATER, null);
    if (drops >= 3) s += dot(x + Math.round(sz * 0.56), y + Math.round(sz * 0.3), 2.8, WATER, null);
    return s;
  }

  function potBox(x, y, w, h, opts) {
    opts = opts || {};
    var s = rect(x, y, w, h, '#f8fafc', LINE, 1.6, 8);
    var cx = x + Math.round(w / 2);
    var potY = y + Math.round(h * 0.44), potW = Math.round(w * 0.56), potH = Math.round(h * 0.32);
    /* charcoal stove */
    s += rect(cx - Math.round(potW * 0.46), potY + potH, Math.round(potW * 0.92), 16, '#94a3b8', INK, 1.3, 3);
    s += dot(cx - 14, potY + potH + 8, 3.8, AMBER, RED, 1) + dot(cx, potY + potH + 8, 3.8, AMBER, RED, 1) + dot(cx + 14, potY + potH + 8, 3.8, AMBER, RED, 1);
    /* clay pot */
    s += rect(cx - Math.round(potW / 2), potY, potW, potH, CLAY, CLAY_DARK, 1.8, 10);
    /* salt grains */
    var sx = cx - Math.round(potW * 0.38);
    if (opts.fine) {
      for (var i = 0; i < 10; i++) s += rect(sx + 4 + (i % 5) * 14, potY + 5 + Math.floor(i / 5) * 8, 6, 6, FINE, LINE, 0.9, 1);
    } else {
      for (var j = 0; j < 3; j++) s += crystal(sx + 4 + j * 24, potY + 6, 17, opts.plain ? 0 : 2, false);
    }
    if (opts.mesh) {
      s += path('M' + (cx - Math.round(potW / 2)) + ',' + (potY - 3) + ' H' + (cx + Math.round(potW / 2)), INK, 2.2, ' stroke-dasharray="4 3"');
    }
    if (opts.steam) {
      s += path('M' + (cx - 14) + ',' + (potY - 4) + ' Q' + (cx - 18) + ',' + (y + 20) + ' ' + (cx - 10) + ',' + (y + 12), WATER, 2);
      s += path('M' + (cx + 12) + ',' + (potY - 4) + ' Q' + (cx + 8) + ',' + (y + 20) + ' ' + (cx + 16) + ',' + (y + 12), WATER, 2);
    }
    if (opts.fly) {
      s += rect(cx - 28, y + 18, 9, 9, SALT, INK, 1.2, 2) + rect(cx + 22, y + 22, 9, 9, SALT, INK, 1.2, 2);
    }
    return s;
  }

  /* ===== FIGURES ===== */
  var figHook = card(
    potBox(14, 16, 174, 144, { steam: true, fly: true }) +
    potBox(212, 16, 174, 144, { fine: true }) +
    lab(101, 192, 'lúc đầu: nổ', 'start: pops', RED, 22) +
    lab(299, 192, 'sau: nhuyễn', 'later: fine', BLUE, 22) +
    same(200, 238, '?', RED, 26),
    252
  );

  var figDrops = card(
    rect(18, 16, 364, 140, '#f8fafc', LINE, 1.6, 8) +
    crystal(154, 42, 92, 3, false) +
    lab(200, 192, 'giọt nước kín trong hạt', 'drops sealed inside', BLUE, 22),
    234
  );

  var figCrack = card(
    rect(18, 16, 364, 140, '#f8fafc', LINE, 1.6, 8) +
    rect(128, 66, 32, 28, SALT, INK, 1.6, 3) +
    rect(176, 52, 36, 30, SALT, INK, 1.6, 3) +
    rect(226, 72, 32, 28, SALT, INK, 1.6, 3) +
    rect(172, 96, 34, 26, SALT, INK, 1.6, 3) +
    path('M186,48 Q182,30 190,22', WATER, 2.4) +
    path('M204,48 Q208,30 200,22', WATER, 2.4) +
    lab(200, 192, 'hơi ép nứt · thoát lên', 'steam cracks · rises', RED, 22),
    234
  );

  var figPhysical = card(
    rect(18, 16, 364, 140, '#f8fafc', LINE, 1.6, 8) +
    crystal(64, 52, 62, 2, false) +
    go(148, 83, 246, 83, BLUE, 3.6) +
    rect(264, 62, 22, 22, SALT, INK, 1.4, 2) +
    rect(294, 58, 22, 22, SALT, INK, 1.4, 2) +
    rect(278, 88, 22, 22, SALT, INK, 1.4, 2) +
    lab(200, 192, 'vẫn là muối · không cháy', 'still salt · no burn', GREEN, 22),
    234
  );

  var figFineVsCoarse = card(
    rect(14, 16, 174, 140, '#f8fafc', LINE, 1.6, 8) +
    crystal(68, 52, 66, 3, false) +
    rect(212, 16, 174, 140, '#f8fafc', LINE, 1.6, 8) +
    rect(256, 60, 16, 16, '#ffffff', INK, 1.3, 2) +
    rect(284, 54, 16, 16, '#ffffff', INK, 1.3, 2) +
    rect(312, 64, 16, 16, '#ffffff', INK, 1.3, 2) +
    rect(270, 84, 16, 16, '#ffffff', INK, 1.3, 2) +
    rect(298, 88, 16, 16, '#ffffff', INK, 1.3, 2) +
    lab(101, 192, 'hột: có giọt', 'coarse: drops', BLUE, 22) +
    lab(299, 192, 'tinh: êm', 'fine: quiet', GREEN, 22),
    234
  );

  /* Exact prompt spec for figRealNum: box 1 y=62 text y=88; box 2 y=130 text y=156; height 206 */
  var figRealNum = card(
    lab(200, 32, 'Số đo thật ở muối mỏ', 'Real rock-salt data', INK, 22) +
    rect(16, 62, 368, 58, '#ffffff', BLUE, 1.8, 10) +
    lab(200, 86, 'muối đục: 0,2–0,5% nước', 'cloudy: 0.2–0.5% water', BLUE, 22) +
    rect(16, 132, 368, 58, '#ffffff', AMBER, 1.8, 10) +
    lab(200, 156, '280–420 °C: ~90% thoát', '280–420 °C: ~90% out', CLAY, 22),
    208
  );

  var figSummary = card(
    rect(18, 16, 364, 122, '#f8fafc', LINE, 1.6, 8) +
    crystal(52, 46, 56, 3, false) +
    go(130, 74, 240, 74, RED, 3.4) +
    rect(262, 58, 20, 20, SALT, INK, 1.4, 2) +
    rect(290, 54, 20, 20, SALT, INK, 1.4, 2) +
    rect(274, 82, 20, 20, SALT, INK, 1.4, 2) +
    path('M286,46 Q282,30 290,22', WATER, 2.2) +
    path('M200,152 V244', '#cbd5e1', 2) +
    lab(101, 176, 'giọt nước kín', 'trapped drops', BLUE, 22) +
    lab(299, 176, 'hoá hơi → nứt', 'steam → crack', RED, 22) +
    lab(101, 220, 'chỉ vật lí', 'physical only', GREEN, 22) +
    lab(299, 220, 'muối tinh: êm', 'fine: quiet', INK, 22),
    258
  );

  var figC1 = card(
    potBox(18, 16, 364, 138, { mesh: true, plain: true }) +
    lab(200, 194, '500 g → 485 g: mất 15 g?', '500 g → 485 g: 15 g?', RED, 22),
    236
  );

  var figC2 = card(
    potBox(18, 16, 364, 138, { steam: true, fly: true }) +
    lab(200, 194, 'ít văng hạt: làm sao?', 'fewer flying grains?', RED, 22),
    236
  );

  var figP1 = card(
    rect(22, 18, 160, 140, '#ffffff', LINE, 1.6, 10) +
    rect(48, 78, 108, 66, '#e0f2fe', BLUE, 1.4, 4) +
    crystal(76, 106, 20, 0, false) + crystal(104, 106, 20, 0, false) +
    lab(102, 42, '10 g hột', '10 g coarse', INK, 22) +
    rect(218, 18, 160, 140, '#ffffff', LINE, 1.6, 10) +
    rect(244, 78, 108, 66, '#e0f2fe', BLUE, 1.4, 4) +
    rect(268, 118, 8, 8, FINE, LINE, 1, 1) + rect(284, 118, 8, 8, FINE, LINE, 1, 1) +
    rect(300, 118, 8, 8, FINE, LINE, 1, 1) + rect(316, 118, 8, 8, FINE, LINE, 1, 1) +
    lab(298, 42, '10 g nhỏ', '10 g fine', INK, 22) +
    lab(200, 198, 'tan trước & độ mặn?', 'faster & saltier?', RED, 22),
    240
  );

  var figP2 = card(
    rect(20, 18, 360, 136, '#ffffff', LINE, 1.8, 12) +
    lab(200, 56, 'Hạt đục là muối dơ,', 'Cloudy means dirty,', INK, 22) +
    lab(200, 106, 'hạt trong mới sạch!', 'only clear is clean!', INK, 22) +
    lab(200, 192, 'Nhi nhầm ở đâu?', 'Where is Nhi wrong?', RED, 22),
    236
  );

  var figP3 = card(
    potBox(18, 16, 364, 138, { fine: true }) +
    lab(200, 194, 'rang lại lần hai: sao?', 'roast a second time?', RED, 22),
    236
  );

  var figP4 = card(
    rect(18, 18, 364, 138, '#f8fafc', LINE, 1.6, 8) +
    lab(200, 54, '2 000 g · 5% nước', '2 000 g · 5% water', BLUE, 22) +
    lab(200, 108, 'bay đi 80% lượng nước', '80% of water escapes', CLAY, 22) +
    lab(200, 194, 'còn bao nhiêu g?', 'how many g remain?', RED, 22),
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
      ['A', '0,3%', '0.3%', '0,4', '0.4'],
      ['B', '5%', '5%', '6', '6'],
      ['C', '0,8%', '0.8%', '3', '3'],
      ['D', '4%', '4%', '1', '1']
    ];
    var s = lab(56, 28, 'Loại', 'Type', SLATE, 22) +
      lab(178, 28, 'Nước (%)', 'Water', SLATE, 22) +
      lab(318, 28, 'Cỡ (mm)', 'Size mm', SLATE, 22);
    rows.forEach(function (r, i) {
      var y0 = 62 + i * 62;
      s += rect(16, y0, 368, 56, '#ffffff', '#94a3b8', 1.4, 8, ' class="salt-row" data-type="' + r[0] + '"') +
        same(56, y0 + 36, r[0], INK, 22) +
        (r[1] === r[2] ? same(178, y0 + 36, r[1], INK, 22) : lab(178, y0 + 24, r[1], r[2], INK, 22)) +
        (r[3] === r[4] ? same(318, y0 + 36, r[3], INK, 22) : lab(318, y0 + 24, r[3], r[4], INK, 22));
    });
    return card(s + lab(200, 326, '≤ 1% và ≥ 2 mm: ?', '≤ 1% & ≥ 2 mm: ?', RED, 22), 366);
  })();

  var figA1 = card(
    lab(101, 28, 'trái: nổ to', 'left: noisy', INK, 22) +
    lab(299, 28, 'phải: im ắng', 'right: quiet', INK, 22) +
    potBox(14, 60, 174, 120, { fly: true, plain: true }) +
    potBox(212, 60, 174, 120, { plain: true }) +
    lab(200, 212, 'khác nhau ở đâu?', 'what differs?', RED, 22),
    252
  );

  var figA2 = card(
    rect(24, 18, 156, 114, '#ffffff', LINE, 1.8, 10) +
    rect(220, 18, 156, 114, '#ffffff', LINE, 1.8, 10) +
    crystal(74, 48, 56, 2, false) +
    crystal(284, 62, 28, 1, false) +
    lab(102, 158, 'hạt to', 'large', INK, 22) +
    lab(298, 158, 'hạt nhỏ', 'small', INK, 22) +
    lab(200, 216, 'thử công bằng sao?', 'fair test how?', RED, 22),
    256
  );

  var figA3 = card(
    rect(20, 18, 360, 134, '#ffffff', '#64748b', 1.8, 12) +
    lab(200, 56, 'Hũ muối để trong bếp', 'Can the salt jar on', INK, 22) +
    lab(200, 104, 'có tự nổ không?', 'the shelf explode?', INK, 22) +
    lab(200, 186, 'Con giải thích sao?', 'How do you reply?', '#334155', 22),
    224
  );

  var altDrops = q('Một tinh thể muối hột hình vuông màu trắng đục, bên trong có ba giọt nước xanh nằm kín.', 'A cloudy white square coarse salt crystal with three tiny blue water drops sealed inside.');
  var altCrack = q('Hạt muối vỡ thành bốn mảnh có góc cạnh, phía trên có làn hơi nước mảnh bay lên.', 'A salt grain broken into four sharp-edged shards with thin vapour wisps rising above.');
  var altPhysical = q('Hạt muối to biến thành các vụn muối nhỏ hơn, không có lửa, nhãn vẫn là muối không cháy.', 'A large salt grain turns into smaller salt crumbs with no flame, labelled still salt and not burning.');
  var altFine = q('Trái: hạt muối hột to trắng đục có nhiều giọt nước kín. Phải: nhiều hạt muối tinh rất nhỏ, trong, không có giọt nước.', 'Left: large cloudy coarse grain with trapped drops. Right: tiny clear fine grains without drops.');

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
    id: 'c8-salt-crackle',
    version: 1,
    minutes: 30,
    summary: q(
      'Mở rộng biến đổi vật lí và hoá học: muối hột kêu lách tách trong nồi đất, có phải muối đang cháy?',
      'Extension on physical and chemical change: coarse salt crackles in a clay pot — is it burning?'
    ),
    terms: [
      q('biến đổi vật lí', 'physical change'),
      q('biến đổi hoá học', 'chemical change'),
      q('chất mới', 'new substance'),
      q('tinh thể', 'crystal'),
      q('hoá hơi', 'vaporisation'),
      q('khối lượng', 'mass'),
      q('dung dịch', 'solution')
    ],
    videos: [
      { kind: 'video', lang: 'vi', source: 'QUOCPHANVLOG', verified: '2026-12-31', title: q('Hầm muối trong nồi đất, nghe hạt muối nổ lách tách', 'Firing salt in a clay pot: listen to it crackle (in Vietnamese)'), url: 'https://www.youtube.com/watch?v=rrHnqJuhf_c' },
      { kind: 'video', lang: 'en', source: 'Everyday Molecules', verified: '2026-12-31', title: q('Nung nóng muối: vì sao nó nổ lách tách? (tiếng Anh, người lớn làm trong phòng thí nghiệm)', 'Heating salt: why does it crackle?'), url: 'https://www.youtube.com/watch?v=KxL8-iSUZpQ' }
    ],
    steps: {
      hook: {
        scenario: q(
          'Ở làng muối hầm Tuyết Diêm, nồi đất đầy muối hột đặt lên bếp than. Nồi nóng dần, bên trong kêu lách tách như mưa rơi mái tôn, có hạt văng ra ngoài. Hơn một tiếng sau, hạt to thành muối nhuyễn, trắng, khô và vẫn mặn.',
          'In Tuyet Diem salt village, a clay pot of coarse salt sits on charcoal. As it heats, it crackles like rain on tin and grains pop out. Over an hour later, coarse grains become fine, dry, salty powder.'
        ),
        prompt: q(
          'Vì sao hạt muối hột lại nổ lách tách dữ dội trong nồi nóng như vậy?',
          'Why do the coarse salt grains crackle so loudly inside the hot pot?'
        ),
        figure: {
          svg: figHook,
          alt: q('Trái: nồi đất trên bếp than lúc đầu hạt muối nổ văng và có hơi lên. Phải: sau đó thành muối nhuyễn êm, kèm dấu hỏi.', 'Left: clay pot on charcoal with popping salt grains and steam. Right: fine salt later, with a question mark.')
        },
        options: [
          { text: q('Muối hột gặp bếp than nóng nên bốc cháy từng hạt nhỏ và hoá thành chất bột khác', 'The coarse salt catches fire on the hot charcoal and turns into a different powder') },
          { text: q('Giọt nước mặn bị nhốt trong hạt hoá hơi ép mạnh làm hạt nứt toác', 'Trapped salty water drops vaporise inside and crack the grain open') },
          { text: q('Không khí dưới đáy nồi nóng nở ra mạnh đẩy mọi hạt muối đập vỡ vào thành nồi đất', 'Hot air expanding under the pot slams every salt grain against the clay pot wall') }
        ],
        answer: 1,
        reveal: q(
          'Muối không cháy. Khi kết tinh từ nước biển, hạt muối hột bọc kín vài giọt nước mặn rất nhỏ bên trong. Gặp nóng, giọt nước hoá hơi không có lối thoát, ép mạnh làm hạt nứt toác kêu lách tách.',
          'Salt does not burn. While crystallising from seawater, coarse grains seal tiny salty water drops inside. Heated up, those drops vaporise with no escape and burst the grain with a crackle.'
        )
      },

      explore: {
        intro: q(
          'Nồi mẫu giả sử có 500 g muối hột trắng đục, hạt vừa, lửa vừa; các ca ở trò 1 đều là giả sử. Con đoán trước rồi mới xem kết quả.',
          'The supposed baseline pot has 500 g cloudy coarse salt, medium grains and medium heat; game 1 cases are supposed. Guess first, then see the result.'
        ),
        widget: 'c8-salt-crackle/lab',
        tasks: [
          { id: 'c8mr-t1', auto: true, text: q('Mở Nồi muối nổ nhiều hơn hay ít hơn? Đoán đúng ngay lần đầu ở 4 câu.', 'Open Does the pot crackle more or less? Get 4 cases right on the first guess.') },
          { id: 'c8mr-t2', auto: true, text: q('Mở Dấu này nói gì? Đoán đúng ngay lần đầu ở 4 câu.', 'Open What does this clue say? Get 4 cases right on the first guess.') },
          { id: 'c8mr-t3', auto: false, text: q('Tự trả lời rồi đánh dấu: vì sao đổi màu nồi hay giờ rang không đổi tiếng nổ, còn đổi sang muối tinh lại đổi?', 'Answer for yourself, then tick: why do pot colour or time of day change nothing while fine salt does?') }
        ]
      },

      why: {
        blocks: [
          {
            type: 'chain',
            title: q('Bên trong hạt muối hột có gì khi gặp nóng?', 'What sits inside a coarse salt grain when heated?'),
            items: [
              { svg: figDrops, alt: altDrops,
                text: q('Muối hột là **tinh thể** từ nước biển nên bọc kín vài giọt nước mặn; hạt đục nhiều giọt hơn.', 'Coarse salt grows as a **crystal** from seawater, sealing tiny salty drops; cloudy grains hold more.') },
              { svg: figCrack, alt: altCrack,
                text: q('Khi nóng, giọt nước bị nhốt **hoá hơi** không lối thoát, ép mạnh làm hạt nứt kêu lách tách.', 'When heated, trapped drops **vaporise** with no exit, pushing until the grain cracks with a pop.') },
              { svg: figPhysical, alt: altPhysical,
                text: q('Đây là **biến đổi vật lí**: không có **chất mới**, muối không cháy; muối chỉ chảy lỏng quanh 800 °C.', 'This is a **physical change**: no **new substance** forms, salt does not burn, and it melts only near 800 °C.') }
            ]
          },
          { type: 'callout', kind: 'myth', text: q('Hạt muối nào cũng khô ran ở trong? Không: muối hột trắng đục giữ giọt nước kín, còn muối tinh hạt nhỏ gần như không có.', 'Is every salt grain bone-dry inside? No: cloudy coarse salt traps water drops, while tiny fine grains barely hold any.') },
          {
            type: 'check',
            question: mc('c8mr-c1', 'explain',
              q('Giả sử cân 500 g muối hột rồi rang trong nồi có lưới đậy nên không mất hạt nào; để nguội cân lại còn 485 g. Phần 15 g đã đi đâu?',
                'Suppose 500 g of coarse salt is roasted under a mesh lid so no grain escapes; cooled, it weighs 485 g. Where did the 15 g go?'),
              [
                [q('Một phần muối hột đã bị lửa đốt cháy biến thành khí bay lên trời', 'Part of the coarse salt burned on the fire and turned into gas rising away'),
                  q('Muối có cháy trên bếp than hay chỉ nước đổi từ lỏng sang hơi?', 'Does salt burn over charcoal, or does only water change from liquid to vapour?')],
                [q('Các hạt muối vỡ vụn thành mảnh nhỏ hơn nên tự nhiên có khối lượng nhẹ hơn trước', 'Breaking salt grains into smaller crumbs naturally reduces their total mass'),
                  q('Bẻ đôi một viên phấn thì tổng khối lượng hai nửa có nhẹ đi so với viên nguyên không?', 'If you snap a chalk stick in half, does the total mass of the two halves drop?')],
                [q('Nước bám ngoài vỏ và giọt nước kín trong hạt đã hoá hơi thoát ra khỏi nồi', 'Surface moisture and trapped water drops vaporised and escaped from the pot'),
                  q('Nước bay thành hơi qua mắt lưới mang theo 15 g, còn lại muối khô trong nồi.', 'Water vapour escaped through the mesh carrying 15 g, leaving drier salt behind.'), true],
                [q('Muối dính lại trên lưới và thành nồi nên không nằm trong phần đem cân', 'Salt stuck to the mesh and pot walls, so it was missing from the weighing'),
                  q('Giả sử cạo hết muối dính vào cân chung mà vẫn chỉ 485 g, vậy thứ gì đã rời khỏi nồi?', 'Suppose every stuck bit is scraped in and it still reads 485 g; what has left the pot?')]
              ],
              q('Không rơi hạt nào mà hụt 15 g vì cả nước bám ngoài hạt lẫn giọt nước kín trong hạt đã hoá hơi thoát ra qua lưới. Muối không bị cháy hay mất đi.',
                'With no grains lost, the missing 15 g is surface moisture plus trapped water drops that vaporised through the mesh. The salt itself did not burn.'),
              { svg: figC1, alt: q('Nồi đất đựng muối hột, có lưới đậy, đặt trên bếp than; nhãn 500 g xuống 485 g, hỏi 15 g đi đâu.', 'Clay pot of coarse salt with a mesh lid on charcoal; label 500 g to 485 g, asking where 15 g went.') })
          },
          {
            type: 'chain',
            title: q('So với bắp rang, muối tinh và số đo thật', 'Compared with popcorn, fine salt, and real data'),
            items: [
              { svg: figFineVsCoarse, alt: altFine,
                text: q('Muối tinh hạt nhỏ nên rang êm; bắp rang cũng nổ vì hơi nước nhưng còn chín, có **biến đổi hoá học**.', 'Fine salt has tiny grains and stays quiet; popcorn also pops from steam yet cooks too, a **chemical change**.') },
              { svg: figRealNum, alt: q('Hai khung số đo thật ở muối mỏ: tinh thể đục có 0,2 đến 0,5 phần trăm nước; từ 280 đến 420 độ C khoảng 90 phần trăm nước thoát ra.', 'Two real rock-salt data boxes: cloudy crystals hold 0.2 to 0.5 percent water; from 280 to 420 degrees C about 90 percent escapes.'),
                text: q('Số thật muối mỏ đục: 0,2–0,5% nước; khoảng 90% thoát ở 280–420 °C (muối biển có thể ướt hơn).', 'Real cloudy rock-salt data: 0.2–0.5% water; ~90% escapes at 280–420 °C (sea salt can be wetter).') }
            ]
          },
          { type: 'callout', kind: 'myth', text: q('Hạt muối cứ chạm 100 °C là nổ ngay? Không hẳn: giọt nước bị nhốt chặt có thể nóng cao hơn 100 °C mới đủ ép vỡ hạt.', 'Does salt pop right at 100 °C? Not necessarily: trapped drops can exceed 100 °C before pressure cracks the crystal.') },
          {
            type: 'check',
            question: mc('c8mr-c2', 'real-world',
              q('Giả sử cô thợ muốn nồi muối hột vẫn nổ nhuyễn nhưng ít văng hạt ra ngoài. Cách nào hợp nhất?',
                'Suppose the salt maker wants the coarse salt to crackle into fine salt with fewer grains flying out. Which method works best?'),
              [
                [q('Đậy nắp hở một khe nhỏ cho hơi nước thoát đều và tăng lửa từ từ lên', 'Cover the pot with a small gap for steam to escape and raise heat slowly'),
                  q('Nắp chắn hạt văng, khe hở cho hơi nước thoát an toàn và tăng lửa từ từ giảm nổ đột ngột.', 'The lid blocks flying grains, the gap vents steam safely, and gradual heat avoids violent bursts.'), true],
                [q('Cho lửa thật lớn ngay từ đầu để muối nổ nhanh cho mau xong', 'Blast the highest fire right from the start so the batch finishes faster'),
                  q('Nóng đột ngột làm giọt nước hoá hơi dồn dập khiến hạt văng mạnh hơn hay nhẹ hơn?', 'Does sudden fierce heat make grains pop more gently or shoot out more violently?')],
                [q('Rưới thêm chút nước vào lúc nồi đang nóng để hạt muối đỡ bay ra ngoài', 'Sprinkle extra water onto the hot pot so salt grains stop jumping out'),
                  q('Đổ nước vào nồi muối đang rất nóng sẽ làm hơi nước bùng lên bắn tung toé rất nguy hiểm.', 'Adding water to a very hot pot makes sudden steam that splatters hot grains dangerously.')],
                [q('Đậy nắp thật kín rồi chèn đá nặng lên trên cho nắp khỏi bị bật ra', 'Seal the lid tightly and weigh it down with a heavy stone so it cannot lift'),
                  q('Nếu bịt kín không cho hơi nước thoát ra khỏi nồi đang nóng thì áp suất trong nồi sẽ ra sao?', 'If trapped steam has no escape inside a hot sealed pot, what happens to inner pressure?')]
              ],
              q('Đậy nắp hở khe nhỏ vừa chắn hạt văng vừa cho hơi nước thoát ra đều; tăng lửa từ từ tránh nổ dồn dập. Không bịt kín nồi hay rưới nước vào nồi nóng.',
                'A lid left slightly ajar blocks flying grains while venting steam safely, and gradual heat avoids sudden bursts. Never seal the pot tight or splash water in.'),
              { svg: figC2, alt: q('Nồi đất trên bếp than có hạt muối văng lên và hơi nước, hỏi cách làm ít văng hạt.', 'Clay pot on charcoal with flying salt grains and steam, asking how to reduce flying grains.') })
          },
          { type: 'callout', kind: 'warning', text: q('Hạt muối nóng văng vào mắt, da rất nguy; trẻ không tự rang, đứng xa bếp; người lớn đeo kính, dùng lưới che.', 'Hot flying salt hurts eyes and skin; kids stay clear and never roast salt; adults wear goggles and use a mesh cover.') }
        ]
      },

      summary: {
        figure: { svg: figSummary, alt: q('Tóm tắt bốn ý: giọt nước kín trong hạt, gặp nóng hoá hơi làm nứt, biến đổi vật lí không cháy, muối tinh rang êm.', 'Summary of four points: trapped water drops, heating vaporises and cracks grain, physical change with no burning, fine salt stays quiet.') },
        keyPoints: [
          { svg: figDrops, alt: altDrops, text: q('Hạt muối hột trắng đục bọc kín vài giọt nước mặn bên trong.', 'Cloudy coarse salt seals tiny drops of salty water inside.') },
          { svg: figCrack, alt: altCrack, text: q('Gặp nóng, giọt nước hoá hơi ép mạnh làm hạt nứt toác.', 'Heated up, trapped water vaporises and cracks the grain open.') },
          { svg: figPhysical, alt: altPhysical, text: q('Đây là biến đổi vật lí: không chất mới, muối không cháy.', 'This is a physical change: no new substance, no burning.') },
          { svg: figFineVsCoarse, alt: altFine, text: q('Muối tinh hạt nhỏ ít giọt kín nên rang khá êm.', 'Fine salt has tiny grains with few drops, so it stays quiet.') }
        ],
        links: [
          { lesson: 'c8-reactions', note: q('Nối bài Phản ứng hoá học: phân biệt biến đổi vật lí (không chất mới) với biến đổi hoá học.', 'Links to Chemical reactions: distinguish physical change (no new substance) from chemical change.') },
          { lesson: 'c8-solutions', note: q('Nối bài Dung dịch: cỡ hạt ảnh hưởng tốc độ hoà tan, còn cùng lượng muối cho độ mặn như nhau.', 'Links to Solutions: grain size affects dissolving speed, while equal salt mass gives equal saltiness.') }
        ]
      },

      practice: {
        questions: [
          mc('c8mr-p1', 'connect',
            q('Nối bài Dung dịch: hai cốc nước giống nhau thả 10 g muối hột rất khô và 10 g muối rang nhuyễn, khuấy như nhau. Cốc nào tan trước, tan hết cốc nào mặn hơn?',
              'Link to Solutions: two identical cups of water receive 10 g very dry coarse salt and 10 g fine roasted salt, stirred equally. Which dissolves first, and once dissolved which is saltier?'),
            [
              [q('Cốc muối hột tan xong trước và khi tan hết cũng mặn hơn vì hạt to đậm vị hơn', 'The coarse salt cup dissolves first and tastes saltier because big grains hold stronger taste'),
                q('Hạt to hay hạt nhỏ có diện tích tiếp xúc với nước lớn hơn để tan nhanh hơn?', 'Do large grains or fine crumbs have more surface touching water to dissolve faster?')],
              [q('Cốc muối nhuyễn tan xong trước; khi tan hết cả hai cốc có độ mặn như nhau', 'The fine salt cup dissolves first; once dissolved both cups taste equally salty'),
                q('Muối nhuyễn có diện tích tiếp xúc lớn hơn nên tan nhanh hơn, còn hai cốc đều có 10 g muối.', 'Fine salt has more surface area so it dissolves faster, while both cups hold 10 g of the same salt.'), true],
              [q('Cốc muối nhuyễn tan trước nhưng kém mặn hơn vì muối đã mất chất', 'The fine salt cup dissolves first yet tastes less salty because roasting ruined the salt'),
                q('Muối sau khi rang có biến thành chất khác không, và khối lượng muối ở hai cốc là bao nhiêu?', 'Did roasting turn salt into a different substance, and how much dry salt went into each cup?')],
              [q('Cả hai cốc tan xong cùng lúc và có độ mặn như nhau vì đều là cùng 10 g muối', 'Both cups finish dissolving at the exact same time and taste equally salty with 10 g salt'),
                q('Cùng 10 g muối thì độ mặn như nhau thật, nhưng hạt nhỏ với hạt to có tan nhanh bằng nhau không?', 'Equal 10 g gives equal saltiness, yet do tiny crumbs and big crystals dissolve at the same speed?')]
            ],
            q('Cốc muối rang nhuyễn tan xong trước vì hạt nhỏ tiếp xúc nước nhiều hơn. Khi tan hết, cả hai cốc đều có 10 g muối như nhau (rang chỉ là biến đổi vật lí) nên mặn như nhau.',
              'Fine roasted salt dissolves first because smaller crumbs touch more water. Once dissolved, both cups hold 10 g of the same salt (roasting is physical), so both taste equally salty.'),
            { svg: figP1, alt: q('Hai cốc nước giống nhau: trái thả 10 g muối hột, phải thả 10 g muối nhuyễn, kèm dấu hỏi tan trước và độ mặn.', 'Two equal cups of water: left 10 g coarse salt, right 10 g fine salt, with a question mark on speed and saltiness.') }),
          mc('c8mr-p2', 'find-error',
            q('Bạn Nhi nói: "Hạt muối hột trắng đục là muối dơ, hạt trong veo mới là muối sạch." Nhi nhầm ở đâu?', 'Nhi says: "Cloudy white coarse grains are dirty salt; only the clear grains are clean." Where is Nhi wrong?'),
            [
              [q('Hạt đục là muối đã cháy dở một nửa nên mới trắng, chứ không phải muối dơ', 'Cloudy grains are half-burnt salt, which is why they look white, not dirty'),
                q('Hạt này lấy thẳng từ ruộng muối, chưa hề gặp lửa. Trong lòng hạt có gì?', 'These grains come straight from the salt field and never met fire. What is inside them?')],
              [q('Nhi nói đúng, vì nước biển có bùn nên hạt nào đục là hạt đã lẫn bùn bên trong', 'Nhi is right: seawater holds mud, so any cloudy grain must have mud inside'),
                q('Bùn có màu nâu xám, còn hạt này trắng đục. Soi kính lúp, con thấy gì trong lòng hạt?', 'Mud is grey-brown, yet these grains are white. Under a magnifier, what is inside?')],
              [q('Hạt trong veo mới là hạt lẫn nhiều nước, vì nước vốn trong nên hạt trong theo', 'Clear grains hold the most water, since water is clear and makes them clear'),
                q('Soi hạt trong veo thì không thấy giọt nước nào. Vậy giọt nước làm hạt trong hơn hay đục hơn?', 'A clear grain shows no drops. So do drops make a grain clearer or cloudier?')],
              [q('Hạt đục vì có nhiều giọt nước và bọt nhỏ kín bên trong, đục chưa chắc là dơ', 'Grains look cloudy from many sealed drops and bubbles; cloudy need not mean dirty'),
                q('Ánh sáng đi qua nhiều giọt và bọt nhỏ thì bị hắt lung tung, nên mắt thấy màu trắng đục.', 'Light crossing many tiny drops and bubbles scatters in all directions, so the grain looks white.'), true]
            ],
            q('Trắng đục là do nhiều giọt nước và bọt nhỏ kín làm ánh sáng bị hắt lung tung. Muốn biết muối có dơ không thì phải hoà vào nước xem có cặn không.', 'The cloudy white comes from many sealed drops and bubbles scattering light. To see whether salt is dirty, dissolve it and look for grit.'),
            { svg: figP2, alt: q('Khung ghi câu nói của bạn Nhi muối đục là muối dơ, muối trong mới sạch, kèm dấu hỏi.', 'Frame quoting Nhi that cloudy salt is dirty and only clear salt is clean, with a question mark.') }),
          mc('c8mr-p3', 'what-if',
            q('Giả sử lấy chính nồi muối vừa rang nhuyễn, để nguội trong hũ kín, hôm sau đổ vào nồi rang lại đúng mức lửa ấy. Tiếng lách tách sẽ thế nào?',
              'Suppose you take that same freshly roasted fine salt, cool it in a sealed jar, and roast it again the next day at the same heat. How will the crackling be?'),
            [
              [q('Tiếng nổ ít hơn hẳn vì phần lớn giọt nước kín đã thoát ra từ lần rang trước', 'Crackling is far less because most trapped water drops already escaped the first time'),
                q('Hũ kín giữ muối khô và hầu hết giọt nước kín đã vỡ thoát ở lần đầu nên lần sau ít nổ hơn hẳn.', 'The sealed jar keeps salt dry and most trapped drops already burst before, so crackling is far less.'), true],
              [q('Tiếng nổ rộn ràng y như lần đầu vì muối để qua đêm sẽ tự tạo lại giọt nước kín', 'Crackling is just as loud as before because resting overnight recreates trapped drops'),
                q('Đựng trong hũ kín thì muối có lấy đâu ra nước để tự bọc kín lại bên trong tinh thể không?', 'Inside a sealed jar, where could dry crumbs get water to seal back inside crystals?')],
              [q('Tiếng nổ dữ dội hơn lần đầu vì hạt muối đã nhỏ sẵn nên nóng nhanh hơn nhiều', 'Crackling is even louder because fine crumbs heat up much faster than coarse grains'),
                q('Hạt nhỏ nóng nhanh hơn thật, nhưng bên trong hạt vụn còn giọt nước bị nhốt để hoá hơi không?', 'Fine crumbs heat faster, yet do they still hold trapped water drops inside to vaporise?')],
              [q('Im phăng phắc, không một tiếng nào, vì rang một lần là muối hết sạch nước', 'Completely silent, not one pop, because a single roast removes all the water'),
                q('Lần rang đầu có chắc đã làm vỡ hết mọi giọt nước bé xíu trong từng hạt không?', 'Did the first roast surely burst every tiny drop in every grain?')]
            ],
            q('Tiếng lách tách ít hơn hẳn vì hầu hết giọt nước bị nhốt đã vỡ và bay hơi hết ở lần rang trước, còn hũ kín không cho muối hút ẩm thêm.',
              'Crackling is far less because most trapped water drops already escaped during the first roasting, and the sealed jar kept moisture out.'),
            { svg: figP3, alt: q('Nồi đất chứa muối đã rang nhuyễn đặt lại lên bếp than, kèm dấu hỏi tiếng nổ lần hai.', 'Clay pot holding already-roasted fine salt back on charcoal, with a question mark on second-time crackling.') }),
          {
            id: 'c8mr-p4', type: 'numeric', kind: 'compute',
            prompt: q(
              'Giả sử có 2 000 g muối hột, trong đó nước chiếm 5% khối lượng. Rang xong, 80% lượng nước ấy đã bay đi, không rơi hạt nào. Nồi muối còn bao nhiêu gam?',
              'Suppose there is 2 000 g of coarse salt containing 5% water by mass. After roasting, 80% of that water escapes and no grains spill. How many grams remain in the pot?'
            ),
            figure: { svg: figP4, alt: q('Khung ghi 2 000 g muối hột, 5 phần trăm nước, bay đi 80 phần trăm lượng nước, hỏi còn bao nhiêu g.', 'Box showing 2 000 g coarse salt, 5 percent water, 80 percent of water escapes, asking remaining grams.') },
            answer: 1920, tolerance: 0, unit: q('g', 'g'),
            commonErrors: [
              { value: 1900, feedback: q('Con mới trừ hết cả 5% nước rồi; đề nói chỉ 80% lượng nước ấy bay đi thôi nhé?', 'Did you subtract all 5% water? The prompt says only 80% of that water escaped?') },
              { value: 80, feedback: q('Đó là khối lượng nước đã bay đi; đề hỏi nồi muối còn lại bao nhiêu gam cơ mà?', 'That is the mass of water that escaped; does the prompt ask how much remains in the pot?') },
              { value: 400, feedback: q('80% ở đây là của lượng nước trong muối hay của cả 2 000 g nồi muối?', 'Is the 80% taken of the water inside the salt, or of the entire 2 000 g pot?') }
            ],
            wrongFeedback: q('Kiểm lại ba bước: tìm lượng nước ban đầu, tìm phần nước đã bay đi, rồi lấy khối lượng đầu trừ phần bay đi?', 'Recheck three steps: find the initial water mass, find how much water escaped, then subtract from the starting mass?'),
            hint: q('Tính 5% của 2 000 g trước, rồi lấy 80% của số vừa tìm và trừ khỏi khối lượng ban đầu nhé?', 'First find 5% of 2 000 g, then take 80% of that water mass and subtract it from the starting mass?'),
            explain: q('Lượng nước ban đầu là 2 000 · 5% = 100 g. Lượng nước bay đi là 100 · 80% = 80 g. Nồi muối còn lại 2 000 − 80 = 1 920 g.',
              'Initial water mass is 2 000 · 5% = 100 g. Escaped water is 100 · 80% = 80 g. Remaining salt mass is 2 000 − 80 = 1 920 g.')
          },
          {
            id: 'c8mr-p5', type: 'order', kind: 'explain',
            prompt: q(
              'Con xếp đúng 5 chặng từ lúc hạt muối hột lớn lên ngoài ruộng tới khi thành vụn muối khô trong nồi.',
              'Put the 5 stages in order from a coarse salt grain growing in the field to dry crumbs in the pot.'
            ),
            figure: { svg: figP5, alt: q('Năm ô số trống đánh số 1, 2, 3, 4, 5 nối bằng mũi tên cho câu sắp xếp năm chặng.', 'Five empty numbered boxes 1 to 5 linked by arrows for ordering five stages.') },
            items: [
              { text: q('Tinh thể muối lớn dần, bọc kín vài giọt nước mặn', 'Salt crystal grows and seals tiny salty water drops') },
              { text: q('Hạt muối nằm trong nồi, nóng dần lên', 'Salt grain sits in the pot and heats up') },
              { text: q('Giọt nước hoá hơi, ép ra thành hạt', 'Trapped water vaporises and pushes the grain walls') },
              { text: q('Hạt nứt toác, kêu lách tách', 'Grain cracks open with a crackling pop') },
              { text: q('Hơi nước bay đi, còn lại vụn muối khô', 'Water vapour escapes, leaving dry salt crumbs') }
            ],
            wrongFeedback: q('Chưa đúng trình tự. Con tìm xem chặng nào phải xảy ra rồi thì chặng kia mới bắt đầu được?', 'Not the right order yet. Which stage must happen before another can begin?'),
            hint: q('Thử lấy từng cặp thẻ mà hỏi: việc nào là nguyên nhân, việc nào là kết quả?', 'Take the cards in pairs and ask: which one is the cause and which is the result?'),
            explain: q('Tinh thể lớn lên bọc kín giọt nước mặn; vào nồi nóng dần lên; nước hoá hơi ép ra thành hạt; hạt nứt toác kêu lách tách; hơi nước bay đi để lại vụn muối khô.',
              'The growing crystal seals salty drops; it heats in the pot; water vaporises pushing the walls; the grain cracks with a pop; vapour escapes leaving dry crumbs.')
          },
          mc('c8mr-p6', 'real-world',
            q('Bảng bốn loại muối giả sử (cỡ 0,4 mm tới 6 mm): cô đầu bếp cần nước không quá 1% và cỡ hạt ít nhất 2 mm để ít nổ. Chọn loại nào?',
              'Table of four supposed salts (0.4 mm to 6 mm): a chef needs at most 1% water and at least 2 mm grains for little crackling. Which fits?'),
            [
              [q('Loại A, vì lượng nước 0,3% thấp nhất nên rang êm nhất trong cả bốn loại', 'Type A, with 0.3% water, the lowest moisture so it stays quietest'),
                q('Loại A rất ít nước thật, nhưng cỡ hạt 0,4 mm có đạt mốc ít nhất 2 mm không?', 'Type A has very little water, yet does a 0.4 mm grain size meet the 2 mm minimum?')],
              [q('Loại B, vì cỡ hạt 6 mm to rõ nhất, nhìn rất dễ thấy hạt muối trên món ăn', 'Type B, with 6 mm grains, the largest and easiest to see on a dish'),
                q('Loại B hạt to thật, nhưng lượng nước 5% có vượt quá mốc 1% không?', 'Type B has large grains, yet does 5% water exceed the 1% limit?')],
              [q('Loại C, vì nước 0,8% và cỡ hạt 3 mm, đạt cả hai yêu cầu đặt ra', 'Type C, with 0.8% water and 3 mm grains, meeting both requirements'),
                q('Loại C đạt cả hai mốc: nước 0,8% (≤ 1%) và cỡ hạt 3 mm (≥ 2 mm).', 'Type C passes both limits: 0.8% water (≤ 1%) and 3 mm size (≥ 2 mm).'), true],
              [q('Loại D, vì nước 4% và cỡ hạt 1 mm nằm ở khoảng giữa nên cân bằng nhất', 'Type D, with 4% water and 1 mm grains sitting in the middle'),
                q('So 4% với mốc 1% và 1 mm với mốc 2 mm xem loại D có đạt điều kiện nào không?', 'Compare 4% with 1% and 1 mm with 2 mm — does Type D pass either limit?')]
            ],
            q('Chỉ loại C đạt cả hai yêu cầu: nước 0,8% (≤ 1%) và cỡ hạt 3 mm (≥ 2 mm). A hạt quá nhỏ (0,4 mm), B quá nhiều nước (5%), D trượt cả hai.',
              'Only Type C meets both limits: 0.8% water (≤ 1%) and 3 mm size (≥ 2 mm). A is too fine (0.4 mm), B too wet (5%), and D fails both.'),
            { svg: figP6, alt: q('Bảng bốn loại muối giả sử A, B, C, D: A 0,3 phần trăm và 0,4 mm; B 5 phần trăm và 6 mm; C 0,8 phần trăm và 3 mm; D 4 phần trăm và 1 mm.', 'Table of four supposed salts: A 0.3% and 0.4 mm; B 5% and 6 mm; C 0.8% and 3 mm; D 4% and 1 mm.') })
        ]
      },

      apply: {
        intro: q(
          'Ba tình huống giả sử về hai bao muối cùng cỡ hạt, phép thử cỡ hạt và câu hỏi về hũ muối trong bếp.',
          'Three supposed cases on two salt bags of equal grain size, a grain-size fair test, and a kitchen salt jar.'
        ),
        questions: [
          mc('c8mr-a1', 'real-world',
            q('Giả sử hai nồi giống nhau, cùng khối lượng, cỡ hạt và lửa; muối từ hai bao đều khô tay. Nồi trái nổ lâu, nồi phải gần im. Nghi gì và kiểm sao?',
              'Suppose two identical pots have equal mass, grain size and heat; both bags feel dry. Left crackles long, right stays quiet. What to suspect and check?'),
            [
              [q('Nghi lửa bên trái mạnh hơn; để nguội, đổi chỗ hai nồi cho nhau rồi rang lại mà nghe', 'Suspect a hotter fire on the left; cool them, swap the pots, then roast and listen again'),
                q('Đề nói hai nồi cùng mức lửa. Thứ gì ở hai nồi không lấy từ cùng một chỗ?', 'The fires are said to be equal. What in the two pots did not come from the same place?')],
              [q('Nghi hạt bao trái còn ướt bên ngoài; phơi bao trái thêm một nắng thật to rồi rang lại', 'Suspect the left grains are wet outside; sun-dry the left bag another day, then roast again'),
                q('Sờ cả hai bao đều khô. Nước có thể nằm ở chỗ nào mà tay không sờ thấy?', 'Both bags feel dry. Where could water be that a hand cannot feel?')],
              [q('Nghi nồi trái bị nứt sẵn nên kêu; chờ hai nồi nguội hẳn rồi gõ thử xem tiếng có khác không', 'Suspect the left pot is cracked and noisy; once both are cold, tap them and compare the sound'),
                q('Nồi trái có cả hạt văng và vụn muối. Nồi nứt thì có làm hạt muối vỡ ra không?', 'The left pot has flying grains and salt crumbs. Would a cracked pot break the salt grains?')],
              [q('Nghi hạt bao trái có nhiều giọt nước kín; soi kính lúp và nhờ người lớn cân trước, sau khi rang', 'Suspect left grains trap more drops; check with a magnifier and weigh before and after'),
                q('Soi kính lúp thấy độ đục, giọt kín và cân trước sau khi rang cho thấy bao trái thoát nhiều nước hơn.', 'A magnifier shows cloudiness and trapped drops, and weighing before and after confirms higher water loss.'), true]
            ],
            q('Cùng cỡ hạt và cùng khô tay mà nổ khác hẳn thì nghi bao trái có nhiều giọt nước kín bên trong hơn. Kiểm bằng cách soi kính lúp vài hạt rồi nhờ người lớn cân mỗi loại trước và sau khi rang.',
              'With equal size and dry feel, suspect the left bag traps more water drops inside. Check with a magnifier and have an adult weigh each type before and after roasting.'),
            { svg: figA1, alt: q('Trái: nồi muối nổ nhiều, hạt văng lên; phải: nồi gần như im, kèm dấu hỏi khác nhau ở đâu.', 'Left: a noisy pot with grains flying up; right: a nearly silent pot, asking what differs.') }),
          mc('c8mr-a2', 'real-world',
            q('Giả sử một kĩ thuật viên muốn biết hạt to có nổ nhiều hơn hạt nhỏ không. Bày phép thử thế nào cho công bằng?',
              'Suppose a technician wants to test whether large salt grains crackle more than small grains. How should they set up a fair test?'),
            [
              [q('Mua hạt to ở làng này và hạt nhỏ ở tiệm khác rồi rang mỗi loại ở một bếp khác nhau', 'Buy large grains from one village and small ones from another shop, then roast on two stoves'),
                q('Đổi cả nguồn muối lẫn bếp lửa thì làm sao biết nổ khác nhau là do cỡ hạt hay do nguồn muối?', 'Changing both salt source and stove hides whether grain size or source caused the difference.')],
              [q('Lấy cùng bao muối, sàng hai cỡ; giữ cùng khối lượng, nồi, lửa; đếm tiếng nổ cùng phút, lặp lại', 'Sieve two sizes from one bag; keep mass, pot and heat equal; count pops over equal minutes, repeat'),
                q('Cùng một bao muối và giữ nguyên mọi điều kiện khác, lặp lại nhiều lần giúp so sánh cỡ hạt công bằng.', 'Using one bag and holding every other factor fixed across repeated trials makes a fair size test.'), true],
              [q('Rang hạt to trong 15 phút lửa lớn còn rang hạt nhỏ trong 5 phút lửa nhỏ rồi so số tiếng nổ', 'Roast large grains for 15 minutes on high heat and small ones for 5 minutes on low heat'),
                q('Khác cả thời gian lẫn mức lửa thì số tiếng nổ đếm được có còn so sánh công bằng hai cỡ hạt không?', 'With different times and heat levels, can pop counts fairly compare the two grain sizes?')],
              [q('Đổ 500 g hạt to vào nồi lớn và 200 g hạt nhỏ vào nồi nhỏ rồi nghe xem bên nào kêu to hơn', 'Put 500 g large grains in a big pot and 200 g small grains in a small pot to listen'),
                q('Khối lượng muối và cỡ nồi đều khác nhau thì sao kết luận riêng về ảnh hưởng của cỡ hạt?', 'When both salt mass and pot size differ, how can you isolate the effect of grain size?')]
            ],
            q('Phép thử công bằng lấy cùng một bao muối sàng ra hai cỡ; giữ cùng khối lượng, cùng nồi, cùng mức lửa; đếm số tiếng nổ trong cùng số phút và lặp lại nhiều lần.',
              'A fair test sieves two sizes from the same bag, holds mass, pot and heat identical, counts pops over equal minutes, and repeats several times.'),
            { svg: figA2, alt: q('Trái: hạt muối to; phải: hạt muối nhỏ, kèm dấu hỏi bày phép thử công bằng.', 'Left: large salt grain; right: small salt grain, with a question mark on setting up a fair test.') }),
          {
            id: 'c8mr-a3', type: 'open', kind: 'explain',
            prompt: q(
              'Em nhỏ sợ hãi hỏi con: "Muối nổ lách tách như vậy thì hũ muối để trong bếp nhà mình có tự nổ không?" Con giải thích thế nào cho em yên tâm?',
              'A younger child asks nervously: "Since salt crackles like that, could the salt jar on our kitchen shelf explode by itself?" How do you reassure them?'
            ),
            figure: { svg: figA3, alt: q('Khung trung tính ghi câu hỏi Hũ muối để trong bếp có tự nổ không kèm dấu hỏi.', 'Neutral frame quoting Can the salt jar on the shelf explode, with a question mark.') },
            points: [
              q('Hũ muối trong bếp không tự nổ.', 'The kitchen salt jar will not explode by itself.'),
              q('Muối chỉ nứt khi đun rất nóng để giọt nước kín hoá hơi ép mạnh.', 'Salt only cracks when heated very hot so trapped drops vaporise and push.'),
              q('Nhiệt độ thường trong bếp quá mát và muối ăn thường là muối tinh rất ít giọt kín.', 'Room temperature is far too cool, and table salt is mostly fine with few drops.')
            ],
            model: q(
              'Không đâu em yên tâm nhé! Hũ muối trong bếp không tự nổ được. Hạt muối hột chỉ nổ lách tách khi đun rất nóng trên bếp để giọt nước nhỏ bên trong hoá hơi ép vỡ hạt. Ở nhiệt độ mát trong bếp, nước không hoá hơi ép mạnh, mà muối ăn hàng ngày thường là muối tinh nữa.',
              'No, do not worry! The kitchen salt jar cannot explode on its own. Coarse salt only crackles when heated very hot so tiny trapped drops vaporise and burst the grain. A cool shelf cannot make steam push like that, and everyday table salt is usually fine salt anyway.'
            ),
            explain: q('Câu trả lời cần khẳng định hũ muối trong bếp không tự nổ, giải thích muối chỉ nứt khi đun rất nóng làm giọt nước kín hoá hơi, và chỉ ra bếp ở nhiệt độ thường quá mát (thêm ý muối ăn thường là muối tinh).',
              'A complete answer reassures that the jar cannot explode, explains that cracking requires intense heat to vaporise trapped drops, and notes a cool shelf cannot do that (plus table salt is usually fine).')
          }
        ],
        mission: q(
          'Nhiệm vụ ở nhà (không dùng lửa): khuấy muối vào nửa cốc nước ấm (người lớn rót) tới khi không tan thêm; rót lớp mỏng ra đĩa, để chỗ thoáng 3–5 ngày; soi kính lúp tìm hạt vuông, chỗ trong và chỗ đục; vẽ một hạt có giọt nước bị nhốt và viết 2 câu.',
          'At-home task (no fire): stir salt into half a cup of warm water (adult pours) until no more dissolves; pour a thin layer onto a saucer and leave in an airy spot for 3–5 days; inspect with a magnifier for square grains, clear and cloudy spots; draw one grain with a trapped drop and write 2 sentences.'
        )
      },

      review: {
        cards: [
          { id: 'c8mr-r1', front: q('Bên trong hạt muối hột trắng đục có gì đặc biệt khiến nó nổ lách tách khi gặp nóng?', 'What is special inside a cloudy coarse salt grain that makes it crackle when heated?'),
            back: q('Khi kết tinh từ nước biển, hạt muối hột bọc kín vài giọt nước mặn rất nhỏ; gặp nóng, giọt nước hoá hơi ép mạnh làm hạt nứt toác.', 'While crystallising from seawater, coarse salt traps tiny salty drops; when heated, they vaporise and push until the grain cracks.') },
          { id: 'c8mr-r2', front: q('Rang muối hột nổ thành muối nhuyễn là biến đổi vật lí hay biến đổi hoá học? Vì sao?', 'Is roasting coarse salt into fine crumbs a physical or chemical change? Why?'),
            back: q('Biến đổi vật lí vì không có chất mới: muối vẫn là muối (vẫn mặn, không cháy), nước chỉ chuyển từ thể lỏng sang thể hơi.', 'A physical change with no new substance: salt stays salt (still salty, not burning), and water only changes from liquid to vapour.') },
          { id: 'c8mr-r3', front: q('Rang muối giống và khác rang bắp ở điểm nào?', 'How is roasting salt similar to and different from popping corn?'),
            back: q('Giống nhau ở chỗ đều có nước bị nhốt hoá hơi làm vỡ hạt; khác ở chỗ hạt bắp còn chín tạo chất mới (biến đổi hoá học), còn muối thì không.', 'Both pop from trapped water vaporising; unlike salt, popcorn also cooks into new substances (a chemical change).') },
          { id: 'c8mr-r4', front: q('Vì sao muối tinh rang khá êm so với muối hột trắng đục?', 'Why does fine salt stay much quieter during roasting than cloudy coarse salt?'),
            back: q('Hạt muối tinh rất nhỏ và gần như không bọc giọt nước kín bên trong nên khi gặp nóng ít phát tiếng lách tách.', 'Fine salt grains are tiny and hold almost no trapped water drops, so they barely crackle when heated.') },
          { id: 'c8mr-r5', front: q('Khi người lớn rang muối hột trong bếp, cần nhớ quy tắc an toàn nào?', 'What safety rules matter when an adult roasts coarse salt in the kitchen?'),
            back: q('Hạt muối nóng văng vào mắt, da rất nguy; trẻ không tự rang và đứng xa bếp; người lớn đeo kính và dùng lưới che.', 'Hot flying salt can injure eyes and skin; children stay clear and never roast it; adults wear goggles and use a mesh cover.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
