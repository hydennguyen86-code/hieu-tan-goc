/* Lesson p8-fuel-nozzle v1: Vòi bơm xăng: sao bình đầy là nó tự ngắt?
 * Bài mở rộng phần Áp suất (KHTN 8). Tiền tố câu: p8vx.
 *
 * Nguồn tham khảo (đọc ngày 2026-12-31):
 * - EPA, 28/6/2004, https://www.epa.gov/archive/epapages/newsroom_archive/newsreleases/714cf2672631269e852570d60070fe91.html [trích]:
 *   gần đầu vòi có lỗ cảm nhận, xăng che lỗ thì vòi ngắt; bóp thêm sau khi ngắt thì xăng dễ tràn.
 * - eCFR 40 CFR 1090.1550, https://www.ecfr.gov/current/title-40/chapter-I/subchapter-U/part-1090/subpart-P/subject-group-ECFR0a7cbbba33f1366/section-1090.1550 [trích]:
 *   vòi bơm xăng cho xe không chảy quá 10 gallon mỗi phút (37,85 lít, khoảng 38 lít mỗi phút);
 *   đường kính ngoài đầu ống vòi không quá 21,3 mm.
 * - OPW, https://www.opwglobal.com/docs/libraries/retail-fueling/retail-fueling/above-ground/7h_and_7hb_how-to-use_instructions_-_english_h15893pae.pdf [trích]:
 *   vòi đã tự ngắt thì không bơm thêm.
 * - GIẢI MÃ QUANH TA, https://www.youtube.com/watch?v=Y58M69Sfcgg [đọc trọn lời thoại, tiếng Việt]:
 *   lỗ nhỏ, màng mỏng, chốt, vì sao có lúc vòi ngắt sớm.
 * - Inside Everyday Items, https://www.youtube.com/watch?v=yJeSoXabSgo [đọc trọn lời thoại, tiếng Anh]:
 *   cắt đôi cái vòi bơm xăng bằng hình 3D.
 *
 * Mọi con số trong trò chơi và đề câu hỏi đều là số giả sử để minh hoạ và luyện tập,
 * ngoại trừ hai số thật có nguồn ghi trên. Mọi hình SVG, câu hỏi và trò chơi đều tự viết, tự vẽ. */
(function (root) {
  'use strict';
  var KL = root.KL;
  if (!KL || !KL.registerLesson) return;

  function nbVi(s) {
    return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')
      .replace(/(\d) (mm|cm|mL|L|lít|giây|phút|gallon|câu|lần)(?![a-zà-ỹ²³])/g, '$1\u00a0$2');
  }
  function nbEn(s) {
    return s.replace(/(\d) (mm|cm|mL|L|s|min|gallons|sentences|times)(?![a-z²³])/g, '$1\u00a0$2');
  }
  function q(vi, en) { return { vi: nbVi(vi), en: nbEn(en) }; }

  var W = KL.widgets && KL.widgets['p8-fuel-nozzle/lab'] && KL.widgets['p8-fuel-nozzle/lab'].model.draw;
  var rect = W.rect, path = W.path, shape = W.shape, dot = W.dot, zigzag = W.zigzag,
    tank = W.tank, nozzle = W.nozzle;

  var INK = '#0f172a', LINE = '#334155', GREY = '#64748b', SILVER = '#cbd5e1',
    HANDLE = '#1e3a8a', FUEL = '#fde68a', FUEL_EDGE = '#d97706',
    AIR = '#38bdf8', AIR_DARK = '#0284c7', MEMB = '#ea580c', LATCH = '#dc2626',
    BLUE = '#1d4ed8', GREEN = '#15803d', RED = '#dc2626';

  function wrapSvg(body, h) {
    return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 ' + (h || 230) + '">' +
      '<rect width="400" height="' + (h || 230) + '" rx="16" fill="#f1f5f9"/>' + body + '</svg>';
  }
  function lab(x, y, vi, en, opts) {
    opts = opts || {};
    return KL.svg.t(x, y, nbVi(vi), nbEn(en), {
      size: opts.size || 22, weight: opts.weight || 700, fill: opts.fill || INK, anchor: opts.anchor || 'middle'
    });
  }
  function same(x, y, txt, opts) {
    opts = opts || {};
    return KL.svg.t(x, y, txt, txt, {
      size: opts.size || 22, weight: opts.weight || 700, fill: opts.fill || INK, anchor: opts.anchor || 'middle'
    });
  }

  /* ---------- Figures ---------- */
  function figHook() {
    var s = tank(160, 114, 128, 76, 0.88);
    s += nozzle(114, 48, { scale: 0.96, flow: 0, released: true, clicked: true });
    s += same(334, 116, '?', { size: 38, weight: 800, fill: RED });
    s += lab(200, 214, 'Nghe tạch là ngưng', 'Click and it stops', { fill: BLUE });
    return wrapSvg(s, 252);
  }

  function figHoleTube() {
    var s = nozzle(86, 46, { scale: 1.24, flow: 2, airIn: true });
    /* Thin tube running inside spout back toward handle */
    s += path('M140,74 L178,74 Q192,74 196,86 L204,110', AIR_DARK, 2.4, ' stroke-dasharray="4 3"');
    s += dot(205, 110, 12, 'none', RED, ' stroke-width="2" stroke-dasharray="4 3"');
    s += lab(106, 178, 'Ống mảnh', 'Thin tube', { fill: AIR_DARK });
    s += lab(296, 178, 'Lỗ nhỏ', 'Small hole', { fill: RED });
    return wrapSvg(s, 218);
  }

  function figAirPush() {
    var s = rect(46, 68, 308, 92, '#ffffff', HANDLE, 2.4, 12);
    /* Narrow throat inside handle */
    s += shape('M48,86 L142,86 L168,100 L220,100 L246,86 L352,86 V142 L246,142 L220,128 L168,128 L142,142 L48,142 Z', FUEL, FUEL_EDGE, 1.8);
    s += KL.svg.arrow(78, 114, 136, 114, FUEL_EDGE, 3.6);
    s += KL.svg.arrow(168, 114, 224, 114, FUEL_EDGE, 4.2);
    /* Thin tube joining narrow throat from below */
    s += rect(184, 128, 16, 52, '#e0f2fe', AIR_DARK, 1.8, 3);
    s += KL.svg.arrow(192, 178, 192, 138, AIR, 3.4);
    s += lab(200, 26, 'Chỗ hẹp: áp suất thấp', 'Narrow spot: low pressure', { fill: BLUE });
    s += lab(200, 206, 'Khí bị đẩy vô', 'Air pushed in', { fill: AIR_DARK });
    return wrapSvg(s, 244);
  }

  function figMembraneOpen() {
    var s = rect(56, 46, 176, 110, '#ffffff', HANDLE, 2.4, 12);
    s += rect(74, 62, 140, 38, '#e0f2fe', AIR_DARK, 1.8, 6);
    /* Flat orange membrane */
    s += path('M74,100 H214', MEMB, 3.8, ' stroke-linecap="round"');
    /* Red latch holding valve open + zigzag spring */
    s += rect(248, 86, 18, 36, LATCH, INK, 1.8, 3);
    s += zigzag(272, 104, 336, 104, 5, 8, LINE);
    s += KL.svg.arrow(144, 142, 144, 110, AIR, 3.2);
    s += lab(106, 186, 'Màng yên', 'Membrane still', { fill: MEMB });
    s += lab(306, 186, 'Chốt giữ', 'Latch holds', { fill: RED });
    return wrapSvg(s, 228);
  }

  function figMembraneTrip() {
    var s = tank(46, 104, 102, 68, 0.88);
    s += nozzle(24, 46, { scale: 0.8, flow: 0, released: true, clicked: true });
    s += rect(182, 46, 182, 112, '#ffffff', HANDLE, 2.4, 12);
    s += rect(198, 62, 114, 38, '#dbeafe', AIR_DARK, 1.8, 6);
    /* Bent orange membrane */
    s += path('M198,100 Q255,78 312,100', MEMB, 4, ' stroke-linecap="round"');
    s += KL.svg.arrow(255, 138, 255, 102, AIR, 3.6);
    /* Released red latch + spring */
    s += rect(322, 68, 16, 26, LATCH, INK, 1.8, 3);
    s += zigzag(322, 114, 354, 114, 3, 7, LINE);
    s += lab(100, 198, 'Lỗ bị che', 'Hole covered', { fill: RED });
    s += lab(280, 198, 'Màng lệch, ngắt', 'Bends, shuts', { fill: MEMB });
    return wrapSvg(s, 238);
  }

  function figRealNum() {
    var s = lab(200, 24, 'Quy định thật (nước Mĩ)', 'Real US limits', { fill: BLUE });
    s += rect(16, 62, 368, 58, '#ffffff', BLUE, 2, 10);
    s += lab(200, 86, 'Tối đa ~38 lít mỗi phút', 'At most ~38 L/min', { fill: INK });
    s += rect(16, 132, 368, 58, '#ffffff', GREY, 2, 10);
    s += lab(200, 154, 'Đầu vòi to nhất 21,3 mm', 'Spout at most 21.3 mm', { fill: INK });
    return wrapSvg(s, 208);
  }

  function figSummaryMap() {
    var s = lab(200, 24, 'Chuỗi tự ngắt của vòi xăng', 'How the fuel nozzle shuts off', { fill: BLUE });
    s += rect(16, 62, 176, 68, '#ffffff', AIR_DARK, 2, 10);
    s += lab(104, 92, 'Khí vô lỗ', 'Air enters', { fill: AIR_DARK });
    s += rect(208, 62, 176, 68, '#ffffff', FUEL_EDGE, 2, 10);
    s += lab(296, 92, 'Xăng che lỗ', 'Fuel blocks', { fill: FUEL_EDGE });
    s += rect(16, 146, 176, 68, '#ffffff', MEMB, 2, 10);
    s += lab(104, 176, 'Màng lệch', 'Sheet bends', { fill: MEMB });
    s += rect(208, 146, 176, 68, '#ffffff', RED, 2, 10);
    s += lab(296, 176, 'Lò xo đóng', 'Spring shuts', { fill: RED });
    return wrapSvg(s, 232);
  }

  function figC1() {
    var s = tank(92, 106, 120, 74, 0.5);
    s += nozzle(48, 42, { scale: 0.94, flow: 2, clicked: true });
    s += same(310, 118, '?', { size: 38, weight: 800, fill: RED });
    s += lab(200, 208, 'Mới nửa bình đã ngắt?', 'Stops at half full?', { fill: BLUE });
    return wrapSvg(s, 248);
  }

  function figC2() {
    var s = tank(48, 102, 102, 74, 0.65, { water: true, markFrac: 0.65 });
    s += nozzle(24, 44, { scale: 0.78, flow: 2, water: true });
    s += tank(214, 102, 102, 74, 0.65, { water: true, markFrac: 0.65 });
    s += nozzle(190, 44, { scale: 0.78, flow: 2, water: true });
    s += same(358, 128, '?', { size: 36, weight: 800, fill: RED });
    s += lab(100, 206, 'Vòi cũ', 'Old nozzle', { fill: INK });
    s += lab(266, 206, 'Vòi mới', 'New nozzle', { fill: INK });
    return wrapSvg(s, 246);
  }

  function figP1() {
    /* Connect: 4 neutral small icons (straw, table, magnet, stone) */
    var s = rect(24, 40, 164, 72, '#ffffff', GREY, 2, 10);
    s += rect(74, 62, 30, 36, '#bae6fd', AIR_DARK, 1.8, 4);
    s += path('M94,50 L86,88', RED, 3, ' stroke-linecap="round"');
    s += rect(212, 40, 164, 72, '#ffffff', GREY, 2, 10);
    s += rect(266, 62, 56, 12, '#cbd5e1', LINE, 1.8, 2);
    s += path('M274,74 V96 M314,74 V96', LINE, 3);
    s += rect(24, 126, 164, 72, '#ffffff', GREY, 2, 10);
    s += path('M82,146 V172 Q82,184 96,184 Q110,184 110,172 V146', RED, 5, ' stroke-linecap="round"');
    s += rect(212, 126, 164, 72, '#ffffff', GREY, 2, 10);
    s += dot(294, 158, 13, '#94a3b8', LINE);
    s += KL.svg.arrow(294, 174, 294, 192, LINE, 2.4);
    s += lab(200, 224, 'Việc nào giống cơ chế vòi?', 'Which uses air pressure?', { fill: BLUE });
    return wrapSvg(s, 264);
  }

  function figP2() {
    var s = tank(108, 106, 118, 74, 0.92);
    s += nozzle(66, 44, { scale: 0.92, flow: 0, clicked: true });
    s += same(306, 118, '?', { size: 38, weight: 800, fill: RED });
    s += lab(200, 208, 'Bóp thêm sau tiếng tạch?', 'Squeeze again after click?', { fill: BLUE });
    return wrapSvg(s, 248);
  }

  function figP3() {
    var s = tank(108, 110, 118, 70, 0.08);
    s += nozzle(66, 46, { scale: 0.92, flow: 0, clogged: true });
    s += dot(154, 93, 10, 'none', RED, ' stroke-width="2" stroke-dasharray="3 2"');
    s += same(308, 120, '?', { size: 38, weight: 800, fill: RED });
    s += lab(200, 208, 'Bùn khô bít kín lỗ nhỏ?', 'Dry mud blocks the hole?', { fill: BLUE });
    return wrapSvg(s, 248);
  }

  function figP4() {
    var s = tank(108, 108, 118, 72, 0.35);
    s += nozzle(66, 46, { scale: 0.92, flow: 2 });
    s += same(312, 118, '?', { size: 38, weight: 800, fill: RED });
    s += lab(98, 208, 'Thiếu 24 lít', '24 L left', { fill: INK });
    s += lab(298, 208, '30 lít/phút', '30 L/min', { fill: BLUE });
    return wrapSvg(s, 248);
  }

  function figP5() {
    var s = lab(200, 38, 'Sắp năm chặng theo thứ tự', 'Put five stages in order', { fill: BLUE });
    for (var i = 0; i < 5; i++) {
      var bx = 24 + i * 74;
      s += rect(bx, 74, 56, 56, '#ffffff', GREY, 2, 10);
      s += same(bx + 28, 110, String(i + 1), { size: 24, weight: 800, fill: INK });
      if (i < 4) s += KL.svg.arrow(bx + 60, 102, bx + 72, 102, LINE, 2.6);
    }
    return wrapSvg(s, 162);
  }

  function figP6() {
    var rows = [
      { id: 'A', rate: 36, drip: 8 },
      { id: 'B', rate: 14, drip: 1 },
      { id: 'C', rate: 34, drip: 2 },
      { id: 'D', rate: 20, drip: 6 }
    ];
    var s = rect(16, 14, 368, 52, '#e2e8f0', GREY, 1.8, 8);
    s += lab(64, 36, 'Vòi', 'Nozzle', { fill: INK });
    s += lab(180, 36, 'Lít/phút', 'L/min', { fill: INK });
    s += lab(316, 36, 'Giọt mL', 'Drip mL', { fill: INK });
    rows.forEach(function (r, idx) {
      var y = 74 + idx * 42;
      s += rect(16, y, 368, 34, '#ffffff', '#94a3b8', 1.8, 6,
        ' class="trow" data-nozzle="' + r.id + '" data-rate="' + r.rate + '" data-drip="' + r.drip + '"');
      s += same(64, y + 23, r.id, { fill: INK });
      s += same(180, y + 23, String(r.rate), { fill: INK });
      s += same(316, y + 23, String(r.drip), { fill: INK });
    });
    return wrapSvg(s, 256);
  }

  function figA1() {
    var s = tank(48, 102, 102, 74, 0.65, { water: true, markFrac: 0.65 });
    s += nozzle(24, 44, { scale: 0.78, flow: 0, water: true, clicked: true });
    s += tank(214, 102, 102, 74, 0.92, { water: true, markFrac: 0.65 });
    s += nozzle(190, 44, { scale: 0.78, flow: 2, water: true });
    s += same(358, 128, '?', { size: 36, weight: 800, fill: RED });
    s += lab(98, 206, 'Trái: đúng', 'Left: ok', { fill: INK });
    s += lab(278, 206, 'Phải: tràn', 'Right: over', { fill: RED });
    return wrapSvg(s, 246);
  }

  function figA2() {
    var s = tank(48, 104, 102, 72, 0.6, { water: true });
    s += nozzle(24, 34, { scale: 0.78, flow: 2, water: true });
    s += tank(214, 104, 102, 72, 0.6, { water: true });
    s += nozzle(190, 56, { scale: 0.78, flow: 2, water: true });
    s += same(358, 128, '?', { size: 36, weight: 800, fill: RED });
    s += lab(100, 206, 'Cắm 5 cm', '5 cm deep', { fill: INK });
    s += lab(266, 206, 'Cắm 10 cm', '10 cm deep', { fill: INK });
    return wrapSvg(s, 246);
  }

  function figA3() {
    /* Strictly neutral colours only (no green, blue, purple, orange, brown) */
    var s = rect(64, 96, 124, 78, '#ffffff', GREY, 2.2, 10);
    s += rect(68, 126, 116, 44, '#e2e8f0', GREY, 1.5, 4);
    /* Neutral nozzle silhouette */
    s += rect(138, 44, 44, 20, '#94a3b8', LINE, 2, 5);
    s += shape('M138,50 L114,50 Q104,50 100,62 L92,98 L102,100 L110,66 Q112,60 118,60 L138,60 Z', '#cbd5e1', GREY, 1.8);
    /* Simple neutral child icon standing on right */
    s += dot(252, 92, 16, '#e2e8f0', LINE);
    s += rect(238, 112, 28, 50, '#cbd5e1', LINE, 2, 8);
    s += same(332, 118, '?', { size: 38, weight: 800, fill: LINE });
    s += lab(200, 206, 'Con nói gì với em?', 'What do you tell them?', { fill: INK });
    return wrapSvg(s, 246);
  }

  /* ---------- Lesson ---------- */
  KL.registerLesson({
    id: 'p8-fuel-nozzle',
    version: 1,
    subject: 'physics',
    grade: 8,
    title: q('Vòi bơm xăng: sao bình đầy là nó tự ngắt?', 'Fuel nozzles: how do they stop when the tank is full?'),
    summary: q('Bài mở rộng Áp suất: không có mắt điện tử, sao vòi bơm xăng vẫn tự ngắt đúng lúc bình đầy?',
      'Pressure extension: with no electronic eye, how does a fuel nozzle stop right when full?'),
    terms: [
      q('áp suất', 'pressure'),
      q('áp suất không khí', 'air pressure'),
      q('chênh lệch áp suất', 'pressure difference'),
      q('màng mỏng', 'thin membrane')
    ],
    steps: {
      hook: {
        scenario: q('Ba chở con ghé cây xăng. Chú bơm xăng cắm vòi vô bình xe hơi, gài cần bóp rồi quay qua tính tiền. Một lát nghe tiếng "tạch", xăng ngưng chảy và bình vừa đầy. Chú đâu có nhìn vô bình. Con hỏi: cái vòi có mắt hay sao ba?',
          'Dad stops at a fuel station. The attendant puts the nozzle in the car tank, latches the lever, and turns to take payment. Soon there is a crisp click: the fuel stops right as the tank is full. Without looking inside, does the nozzle have an eye?'),
        figure: {
          svg: figHook(),
          alt: q('Vòi bơm xăng cắm trong miệng bình đã gần đầy, phát tiếng tạch và có dấu hỏi.',
            'A fuel nozzle in a nearly full tank clicks off, with a question mark beside it.')
        },
        prompt: q('Theo con, thứ gì trong vòi giúp nó biết lúc nào cần tự ngắt?', 'What do you think helps the nozzle know when to shut off?'),
        options: [
          {
            text: q('Một con mắt điện tử soi xuống bình để nhìn thấy mực xăng dâng', 'An electronic eye looking down into the tank to watch fuel rise'),
            correct: false,
            feedback: q('Tháo cái vòi rời ra sẽ không thấy dây điện hay mắt điện tử nào cả.', 'Take a detached nozzle apart and you will find no wires or electronic eye.')
          },
          {
            text: q('Một lỗ nhỏ, màng mỏng và lò xo phản ứng theo áp suất', 'A small hole, thin membrane and spring using pressure'),
            correct: true,
            feedback: q('Chuỗi cơ học dùng chênh lệch áp suất không khí và lò xo giúp vòi tự ngắt đúng lúc.', 'A mechanical chain using air pressure difference and a spring trips the nozzle right on time.')
          },
          {
            text: q('Bộ đếm số lít gắn trên trụ bơm tự nhớ dung tích của mọi chiếc xe', 'A litre counter on the pump that remembers every car tank size'),
            correct: false,
            feedback: q('Trụ bơm đâu biết trước bình xe con còn bao nhiêu xăng hay xe lớn cỡ nào.', 'The pump cannot know how much fuel was left or how big each car tank is.')
          }
        ],
        reveal: q('Cái vòi không có mắt điện tử và cũng không đếm số lít. Gần đầu ống vòi có một lỗ nhỏ nối lên tay cầm. Khi xăng dâng lên che lỗ đó, chênh lệch áp suất không khí làm lệch một màng mỏng, nhả chốt để lò xo đóng van lại.',
          'The nozzle has no electronic eye and does not count litres. Near the spout tip sits a small hole linked to the handle. When rising fuel covers it, an air pressure difference bends a thin membrane, releases a latch, and lets a spring shut the valve.')
      },
      explore: {
        intro: q('Hai trò nhỏ dùng các ca giả sử để con đoán trước khi xem hình kết quả. Con làm hết từng trò để nắm chắc nguyên lí cái vòi nhé.',
          'Two short games use assumed cases so you predict before seeing the result. Try both to see how the nozzle reacts.'),
        widget: 'p8-fuel-nozzle/lab',
        tasks: [
          { id: 'p8vx-t1', auto: true, text: q('Trò Ngắt trễ hơn hay sớm hơn?: đoán đúng ngay lần đầu ở 4 câu.', 'Game Stops earlier or later?: get 4 cases right on the first try.') },
          { id: 'p8vx-t2', auto: true, text: q('Trò Dấu này nói gì?: đoán đúng ngay lần đầu ở 4 câu.', 'Game What does this clue tell?: get 4 cases right on the first try.') }
        ]
      },
      why: {
        blocks: [
          {
            type: 'chain',
            items: [
              {
                text: q('Gần đầu ống vòi có một lỗ nhỏ nối với một ống mảnh chạy ngược lên tay cầm.',
                  'Near the spout tip is a small hole joined to a thin tube running up into the handle.'),
                svg: figHoleTube(),
                alt: q('Cận cảnh ống vòi bạc có lỗ nhỏ đen gần đầu ống và đường ống mảnh chạy ngược lên tay cầm.',
                  'Close-up of the silver spout showing the small black hole near the tip and thin tube up to the handle.')
              },
              {
                text: q('Xăng chảy nhanh qua chỗ hẹp trong tay cầm làm áp suất ở đó thấp hơn áp suất không khí bên ngoài.',
                  'Fuel rushing through a narrow spot in the handle makes pressure there lower than outside air pressure.'),
                svg: figAirPush(),
                alt: q('Xăng màu vàng chảy qua chỗ hẹp trong tay cầm; không khí màu xanh nhạt bị đẩy vô ống mảnh từ dưới lên.',
                  'Yellow fuel flows through a narrow spot in the handle while light-blue air is pushed up the thin tube.')
              },
              {
                text: q('Không khí bên ngoài bị đẩy vô lỗ nhỏ rồi đi theo ống mảnh lên khoang kín trong tay cầm.',
                  'Outside air is pushed into the small hole and travels up the thin tube to a closed chamber.'),
                svg: figHoleTube(),
                alt: q('Không khí ngoài đi vô lỗ nhỏ gần đầu ống vòi và chạy ngược theo ống mảnh lên tay cầm.',
                  'Outside air enters the small hole near the spout tip and travels up the thin tube to the handle.')
              }
            ]
          },
          {
            type: 'chain',
            items: [
              {
                text: q('Trong khoang kín có một màng mỏng. Còn không khí đi vô đều thì màng nằm yên, chốt giữ van mở.',
                  'Inside the chamber is a thin membrane. While air enters steadily, it stays still and the latch holds the valve open.'),
                svg: figMembraneOpen(),
                alt: q('Khoang kín trong tay cầm với màng mỏng màu cam nằm phẳng, chốt đỏ giữ van và lò xo gấp khúc.',
                  'Closed handle chamber with a flat orange membrane, red holding latch and zigzag spring.')
              },
              {
                text: q('Khi xăng dâng lên che lỗ nhỏ, không khí hết đường vô nên áp suất trong khoang giảm nhanh.',
                  'When rising fuel covers the small hole, air can no longer enter, so chamber pressure drops fast.'),
                svg: figMembraneTrip(),
                alt: q('Xăng dâng lên che lỗ nhỏ làm không khí hết đường vô, áp suất trong khoang giảm nhanh.',
                  'Rising fuel covers the small hole so air cannot enter and chamber pressure drops fast.')
              },
              {
                text: q('Áp suất không khí bên kia đẩy màng lệch đi, kéo chốt nhả ra và lò xo đóng van nghe tiếng tạch.',
                  'Outside air pushes the membrane aside, pulling the latch so the spring snaps the valve shut with a click.'),
                svg: figMembraneTrip(),
                alt: q('Màng cam cong lệch lên, chốt đỏ nhả ra và lò xo đóng van nghe tiếng tạch.',
                  'The orange membrane bends, the red latch releases and the spring closes the valve with a click.')
              }
            ]
          },
          {
            type: 'figure',
            svg: figRealNum(),
            alt: q('Hai khung số thật theo quy định nước Mĩ: vòi chảy tối đa 10 gallon mỗi phút khoảng 38 lít, đầu ống vòi rộng tối đa 21,3 mm.',
              'Two real US regulation figures: flow at most 10 gallons per minute or about 38 L, spout outer width at most 21.3 mm.')
          },
          {
            type: 'callout',
            kind: 'myth',
            text: q('Hay nhầm: trụ bơm biết trước bình xe chứa mấy lít. Không phải: vòi chỉ phản ứng đúng lúc lỗ nhỏ ở đầu ống bị che.',
              'Myth: the pump knows each car tank size in advance. No: the nozzle only reacts when the small spout hole is covered.')
          },
          {
            type: 'callout',
            kind: 'myth',
            text: q('Hay nhầm: đầu vòi có camera hay mắt điện tử nhìn mực xăng. Không phải: chỉ có lỗ nhỏ, màng mỏng, chốt và lò xo.',
              'Myth: the spout tip hides a camera or electronic eye. No: it only uses a small hole, thin membrane, latch and spring.')
          },
          {
            type: 'callout',
            kind: 'warning',
            text: q('Trẻ em không tự bơm xăng hay chạm vòi; đứng xa, tránh lửa: hơi xăng độc, dễ cháy. Xăng dính da, mắt: rửa nước sạch 15 phút, gọi người lớn.', 'Children never pump fuel or touch the nozzle; stand well back, away from flames: fuel vapour is toxic and flammable. Fuel on skin or in eyes: rinse with clean water for 15 minutes, call an adult.')
          },
          {
            type: 'check',
            question: {
              id: 'p8vx-c1',
              type: 'mcq',
              kind: 'explain',
              prompt: q('Giả sử xe cô Tư mới được nửa bình mà vòi cứ tạch ngắt hoài; chú bơm xăng xoay vòi nghiêng chút thì chảy êm. Vì sao?',
                'Suppose Aunt Tu’s tank is only half full yet the nozzle keeps clicking off; tilting the spout slightly lets it flow smoothly. Why?'),
              figure: {
                svg: figC1(),
                alt: q('Bình xăng mới đầy một nửa nhưng vòi đã phát tiếng tạch, kèm dấu hỏi.',
                  'A tank is only half full yet the nozzle clicks off, with a question mark.')
              },
              options: [
                {
                  text: q('Do bình xe cô Tư có nắp khoá tự động đẩy cần bóp nhả ra giữa chừng', 'The car tank has an automatic lock pushing the trigger off halfway'),
                  correct: false,
                  feedback: q('Nếu nắp xe tự đẩy cần thì xoay nghiêng đầu vòi một chút có hết bị đẩy không?', 'If the tank pushed the trigger itself, would tilting the spout slightly stop it?')
                },
                {
                  text: q('Do xăng dội ngược hoặc bọt xăng bắn lên che lỗ nhỏ trong chốc lát', 'Splashing fuel or foam briefly covers the small sensing hole'),
                  correct: true,
                  feedback: q('Chỉ cần bọt hay tia xăng dội che kín lỗ nhỏ một thoáng là vòi đã tưởng bình đầy và ngắt.', 'Even a brief splash or foam over the small hole makes the nozzle shut off as if full.')
                },
                {
                  text: q('Do tay cầm vòi bị nóng lên nhanh nên lò xo bên trong tự bung ra nghỉ', 'The handle heats up quickly so the inside spring pops open to rest'),
                  correct: false,
                  feedback: q('Xoay nghiêng đầu vòi không làm tay cầm nguội đi ngay; con xem đầu ống vòi đang chạm gì.', 'Tilting the spout does not cool the handle right away; what is hitting the spout tip?')
                },
                {
                  text: q('Do trụ bơm đặt sẵn hạn mức chỉ cho mỗi xe bơm tối đa nửa bình xăng', 'The station pump sets a limit allowing only half a tank per car'),
                  correct: false,
                  feedback: q('Nếu trụ bơm giới hạn nửa bình thì sao xoay nghiêng đầu vòi lại bơm tiếp được?', 'If the pump capped the fill at half a tank, how could tilting the spout keep pumping?')
                }
              ],
              explain: q('Khi đầu vòi tì sát thành ống nạp, xăng dội ngược hoặc nổi bọt bắn lên che lỗ nhỏ nên không khí bị chặn trong chốc lát và vòi ngắt sớm. Xoay nghiêng giúp dòng xăng chảy xuôi xuống bình.',
                'When the spout aims straight at the filler wall, splashing fuel or foam briefly blocks the small hole and trips the shut-off early. Tilting it lets fuel run cleanly down.')
            }
          },
          {
            type: 'check',
            question: {
              id: 'p8vx-c2',
              type: 'mcq',
              kind: 'real-world',
              prompt: q('Giả sử ở xưởng, thợ thử vòi cũ và vòi mới bằng nước trong thùng trong suốt có vạch để xem có ngắt đúng mức không. Cách nào chắc nhất?',
                'Suppose a mechanic tests an old nozzle against a new one using water in a marked clear tub to check shut-off level. Which test is fairest?'),
              figure: {
                svg: figC2(),
                alt: q('Hai thùng nhựa trong suốt có vạch mức nước, một cắm vòi cũ và một cắm vòi mới, kèm dấu hỏi.',
                  'Two clear marked tubs of water with an old nozzle and a new nozzle, plus a question mark.')
              },
              options: [
                {
                  text: q('Dùng cùng thùng, cùng độ sâu cắm, cùng tốc độ chảy, ghi mực ngắt 5 lần mỗi vòi', 'Use the same tub, spout depth and flow speed, recording shut-off level 5 times each'),
                  correct: true,
                  feedback: q('Giữ nguyên mọi yếu tố khác và lặp lại 5 lần giúp so chính xác hai cái vòi.', 'Keeping all other conditions equal and repeating 5 times compares the two nozzles fairly.')
                },
                {
                  text: q('Cắm vòi cũ sâu xuống đáy thùng còn vòi mới cắm cạn trên miệng cho dễ nhìn vạch', 'Insert the old nozzle deep down and keep the new one shallow so the mark is easy to see'),
                  correct: false,
                  feedback: q('Nếu hai vòi cắm ở hai độ sâu khác nhau thì mực nước chạm lỗ nhỏ có còn giống nhau không?', 'If the two nozzles sit at different depths, will water reach their holes at the same level?')
                },
                {
                  text: q('Thử mỗi cái vòi đúng một lần duy nhất rồi kết luận ngay xem cái nào ngắt chuẩn hơn', 'Test each nozzle just once and decide right away which one shuts off better'),
                  correct: false,
                  feedback: q('Chỉ thử một lần, lỡ có bọt nước bắn lên làm ngắt sớm thì kết luận có chắc không?', 'With only one try, what if a random splash trips the nozzle early?')
                },
                {
                  text: q('Chỉ đứng nghe tiếng tạch của hai cái vòi rồi chọn cái nào phát tiếng kêu to hơn', 'Just listen to the click of both nozzles and pick whichever sounds louder'),
                  correct: false,
                  feedback: q('Tiếng tạch kêu to hơn có cho biết mực nước trong thùng đã dừng đúng vạch hay chưa?', 'Does a louder click tell you whether the water level stopped at the right mark?')
                }
              ],
              explain: q('Để so công bằng, cần giữ giống nhau thùng chứa, độ sâu cắm vòi và tốc độ chảy, đồng thời lặp lại 5 lần cho mỗi vòi để tránh sai lệch do bọt bắn ngẫu nhiên.',
                'A fair test keeps the tub, spout depth and flow speed identical and repeats 5 trials per nozzle to rule out random splashes.')
            }
          }
        ]
      },
      summary: {
        figure: {
          svg: figSummaryMap(),
          alt: q('Bốn ô tóm tắt chuỗi tự ngắt: khí vô lỗ nhỏ, xăng che lỗ, màng lệch đi, lò xo đóng van.',
            'Four-box summary: air enters hole, fuel blocks hole, membrane bends, spring shuts valve.')
        },
        keyPoints: [
          {
            text: q('Xăng chảy nhanh làm áp suất tay cầm thấp, khí bị đẩy vô lỗ.',
              'Fast fuel lowers handle pressure, pushing outside air into the hole.'),
            svg: figAirPush(),
            alt: q('Sơ đồ không khí bị đẩy vô lỗ nhỏ.', 'Diagram of air pushed into the small hole.')
          },
          {
            text: q('Xăng dâng che lỗ nhỏ làm áp suất khoang kín giảm nhanh.',
              'Rising fuel covers the small hole, dropping chamber pressure fast.'),
            svg: figHoleTube(),
            alt: q('Sơ đồ lỗ nhỏ ở đầu ống vòi.', 'Diagram of the small hole near the spout tip.')
          },
          {
            text: q('Không khí ngoài đẩy màng lệch, nhả chốt để lò xo đóng van.',
              'Outside air bends the membrane, releasing the latch so the spring shuts the valve.'),
            svg: figMembraneTrip(),
            alt: q('Sơ đồ màng mỏng lệch và lò xo đóng van.', 'Diagram of membrane bending and spring shutting valve.')
          },
          {
            text: q('Vòi tự ngắt bằng áp suất và lò xo, không dùng mắt điện tử.',
              'The nozzle shuts off by pressure and a spring, without electronic eyes.'),
            svg: figRealNum(),
            alt: q('Hai con số thật về vòi bơm xăng.', 'Two real figures about fuel nozzles.')
          }
        ],
        links: [
          { lesson: 'p8-pressure', note: q('Áp suất cho biết độ lớn áp lực trên mỗi đơn vị diện tích.', 'Pressure tells the pressing force on each unit of area.') },
          { lesson: 'p8-fluid-pressure', note: q('Không khí xung quanh luôn ép theo mọi phương và đẩy chất khí về nơi áp suất thấp.', 'Surrounding air presses in all directions and pushes air toward lower pressure.') }
        ]
      },
      practice: {
        questions: [
          {
            id: 'p8vx-p1',
            type: 'mcq',
            kind: 'connect',
            prompt: q('Liên hệ bài Áp suất: việc nào dưới đây cũng xảy ra nhờ chênh lệch áp suất không khí như trong cái vòi bơm xăng?',
              'Connecting to Pressure: which action below also works because of an air pressure difference like the fuel nozzle?'),
            figure: {
              svg: figP1(),
              alt: q('Bốn hình nhỏ: cốc nước có ống hút, cái bàn gỗ, nam châm chữ U và viên đá đang rơi.',
                'Four small icons: a cup with a straw, a table, a horseshoe magnet, and a falling stone.')
            },
            options: [
              {
                text: q('Kéo một cái bàn gỗ trượt ngang trên mặt sàn lớp học', 'Pulling a wooden table sideways across a classroom floor'),
                correct: false,
                feedback: q('Khi kéo bàn trên sàn, lực nào từ tay con làm bàn chuyển động?', 'When you pull a table across the floor, what force from your hand moves it?')
              },
              {
                text: q('Đưa nam châm lại gần để hút một cây đinh sắt nhỏ', 'Holding a magnet close to pull a small iron nail'),
                correct: false,
                feedback: q('Nam châm hút cây đinh sắt nhờ lực gì, có cần không khí đẩy không?', 'What force pulls the iron nail to a magnet—does it need air pushing?')
              },
              {
                text: q('Uống nước từ trong ly bằng một chiếc ống hút nhựa', 'Drinking water from a glass using a plastic straw'),
                correct: true,
                feedback: q('Khi áp suất trong ống hút giảm, áp suất không khí bên ngoài đẩy nước lên miệng.', 'Lowering pressure inside the straw lets outside air pressure push water up.')
              },
              {
                text: q('Thả một viên đá nhỏ từ trên tay cho rơi xuống mặt đất', 'Dropping a small stone from your hand down to the ground'),
                correct: false,
                feedback: q('Viên đá rơi xuống đất do lực hút nào, có phải do không khí đẩy không?', 'Which force pulls a dropped stone downward—is it air pressure?')
              }
            ],
            explain: q('Khi uống bằng ống hút, áp suất không khí trong ống giảm thấp hơn bên ngoài nên không khí ngoài đẩy nước dâng lên, giống cách chênh lệch áp suất không khí hoạt động ở vòi bơm xăng.',
              'Sipping lowers air pressure inside the straw below outside air pressure, so outside air pushes water up—just like the air pressure difference in a fuel nozzle.')
          },
          {
            id: 'p8vx-p2',
            type: 'mcq',
            kind: 'find-error',
            prompt: q('Giả sử bạn Khoa nói: "Nghe vòi tạch rồi cứ bóp thêm vài cái cho chẵn tiền thì bình chứa thêm được, không hại gì." Khoa sai ở đâu?',
              'Suppose Khoa says: "After the click, squeezing a few more times to round off the total fits extra fuel with no harm." Where is Khoa wrong?'),
            figure: {
              svg: figP2(),
              alt: q('Bình xăng đã đầy sát đầu vòi vừa ngắt, kèm dấu hỏi.',
                'A fuel tank already filled up to the clicked-off spout, with a question mark.')
            },
            options: [
              {
                text: q('Bóp thêm sẽ làm xăng chảy ngược lên trụ bơm và làm tắt luôn máy bơm điện', 'Squeezing again sends fuel back up the pump and switches off its motor'),
                correct: false,
                feedback: q('Bơm ở trụ vẫn đẩy xăng xuống bình; con nghĩ xem bình đã đầy sát miệng thì xăng mới chảy đi đâu.', 'The pump still pushes fuel down; if the tank is full to the spout, where will extra fuel go?')
              },
              {
                text: q('Bóp thêm làm lò xo trong tay cầm gãy ngay sau lần bóp thứ hai', 'Squeezing again breaks the inside handle spring on the second pull'),
                correct: false,
                feedback: q('Lò xo chịu được hàng nghìn lần bóp; vấn đề nằm ở lượng xăng và khoảng trống trong bình.', 'The spring handles thousands of clicks; think about the fuel and space inside the tank.')
              },
              {
                text: q('Bóp thêm không ra giọt xăng nào vì vòi đã khoá cứng suốt cả ngày', 'Squeezing again releases zero fuel because the nozzle stays locked all day'),
                correct: false,
                feedback: q('Người lớn bóp lại cần thì van vẫn mở được một chút; khi xăng đã sát đầu vòi thì chuyện gì dễ xảy ra?', 'Pulling the lever again can still open the valve briefly; with fuel right at the spout, what happens?')
              },
              {
                text: q('Xăng đã tới đầu vòi, bóp thêm làm mất khoảng trống hơi xăng và dễ trào', 'Fuel is already at the spout; adding more crowds vapour space and risks spills'),
                correct: true,
                feedback: q('Bình cần chừa khoảng trống cho hơi xăng nở ra; cố bơm thêm rất dễ làm xăng trào ra ngoài.', 'The tank needs room for fuel vapour to expand; topping off easily causes fuel to spill out.')
              }
            ],
            explain: q('Khi vòi vừa ngắt, xăng đã dâng lên tới đầu vòi. Cố bóp thêm sẽ lấp mất khoảng trống dành cho hơi xăng nở ra và dễ làm xăng trào ra ngoài gây nguy hiểm.',
              'At the first click, fuel has already reached the spout. Topping off removes expansion space for fuel vapour and risks dangerous spills.')
          },
          {
            id: 'p8vx-p3',
            type: 'mcq',
            kind: 'what-if',
            prompt: q('Giả sử lỗ nhỏ ở đầu vòi bị bùn khô bít kín từ trước. Khi người lớn bóp cần bơm vào bình còn trống, chuyện gì xảy ra và vì sao?',
              'Suppose dry mud completely plugs the small hole at the spout tip beforehand. When an adult squeezes the lever into an empty tank, what happens and why?'),
            figure: {
              svg: figP3(),
              alt: q('Bình xăng còn trống, lỗ nhỏ ở đầu ống vòi bị cục bùn nâu bít kín, kèm dấu hỏi.',
                'An empty tank with dry mud blocking the small spout hole, plus a question mark.')
            },
            options: [
              {
                text: q('Xăng chảy mãi không ngắt và tràn hết ra ngoài vì lỗ nhỏ không thấy mực xăng', 'Fuel flows non-stop and overflows because the plugged hole cannot see the level'),
                correct: false,
                feedback: q('Lỗ nhỏ chỉ cần bị che là áp suất trong khoang giảm ngay; bùn bít lỗ có khác gì xăng che lỗ không?', 'Blocking the hole drops chamber pressure at once; is mud blocking the hole any different from fuel covering it?')
              },
              {
                text: q('Vòi ngắt gần như ngay dù bình trống, vì không khí không vô được như lúc bị che', 'The nozzle clicks off almost at once even though empty, as air cannot enter'),
                correct: true,
                feedback: q('Bùn bít lỗ chặn đường không khí ngay từ đầu nên áp suất khoang giảm và chốt nhả tức thì.', 'Mud blocks the airflow from the start, dropping chamber pressure so the latch trips right away.')
              },
              {
                text: q('Xăng phun ra yếu hơn một nửa nhưng vẫn bơm đều tới khi bình đầy sát miệng', 'Fuel flows at half speed yet keeps filling steadily until the tank reaches the top'),
                correct: false,
                feedback: q('Xăng chảy qua ống chính lớn chứ không qua lỗ nhỏ; nhưng nếu không khí không vô được lỗ nhỏ thì màng mỏng sẽ sao?', 'Fuel flows through the main spout, not the tiny hole; what happens to the membrane if no air enters?')
              },
              {
                text: q('Cần bóp bị kẹt cứng không ấn xuống được vì bùn làm dính chặt lò xo tay cầm', 'The trigger jams solid and cannot be pressed because mud glues the handle spring'),
                correct: false,
                feedback: q('Bùn chỉ nằm ở lỗ nhỏ ngoài đầu ống vòi, không hề chạm tới tay cầm hay lò xo.', 'The mud sits only at the tiny tip hole and never touches the handle or spring.')
              }
            ],
            explain: q('Lỗ nhỏ bị bùn bít kín chặn đường không khí đi vô y hệt khi xăng dâng che lỗ. Áp suất trong khoang giảm ngay khi xăng vừa chảy, đẩy màng lệch và làm vòi ngắt tức thì.',
              'Mud seals off the air path just like rising fuel does. As soon as fuel starts moving, chamber pressure drops, bends the membrane and trips the shut-off immediately.')
          },
          {
            id: 'p8vx-p4',
            type: 'numeric',
            kind: 'compute',
            prompt: q('Giả sử vòi chảy đều 30 lít mỗi phút và bình xe còn thiếu 24 lít. Bao nhiêu giây thì vòi ngắt?',
              'Suppose a nozzle flows steadily at 30 L per minute and the tank needs 24 L. How many seconds until it shuts off?'),
            figure: {
              svg: figP4(),
              alt: q('Bình xăng còn thiếu 24 lít, vòi đang chảy đều 30 lít mỗi phút, kèm dấu hỏi.',
                'A tank needing 24 L with a nozzle flowing steadily at 30 L per minute, plus a question mark.')
            },
            answer: 48,
            tolerance: 0,
            unit: q('giây', 's'),
            commonErrors: [
              { value: 0.8, feedback: q('Con mới tính ra số phút. Đề hỏi bao nhiêu giây nên con cần đổi phút ra giây nữa.', 'That is the time in minutes. The question asks for seconds, so convert minutes to seconds.') },
              { value: 80, feedback: q('Một phút có 60 giây chứ không phải 100 giây; con nhân lại phần phút với 60 nhé.', 'One minute has 60 seconds, not 100; multiply the minutes by 60 instead.') },
              { value: 75, feedback: q('Con vừa lấy tốc độ chảy chia cho lượng xăng thiếu rồi. Hãy lấy lượng xăng thiếu chia cho tốc độ chảy.', 'You divided flow rate by the missing volume. Divide the missing volume by the flow rate instead.') }
            ],
            hint: q('Con tìm xem cần mấy phút để bơm đủ lượng xăng thiếu, rồi đổi số phút đó ra giây.',
              'First find how many minutes it takes to fill the missing volume, then convert minutes into seconds.'),
            wrongFeedback: q('Con kiểm tra lại: lấy lượng xăng thiếu chia cho số lít mỗi phút, sau đó nhớ đổi sang giây.',
              'Check again: divide the missing volume by the litres per minute, then remember to convert to seconds.'),
            explain: q('Thời gian bơm tính theo phút: 24 : 30 = 0,8 phút. Đổi sang giây: 0,8 × 60 = 48 giây.',
              'Time in minutes: 24 / 30 = 0.8 min. Convert to seconds: 0.8 × 60 = 48 s.')
          },
          {
            id: 'p8vx-p5',
            type: 'order',
            kind: 'explain',
            prompt: q('Xếp năm chặng dưới đây theo đúng thứ tự từ lúc bắt đầu bơm tới khi vòi tự ngắt.',
              'Put these five stages in order from starting the fill to the nozzle shutting off.'),
            figure: {
              svg: figP5(),
              alt: q('Năm ô số trống từ 1 đến 5 nối nhau bằng mũi tên.', 'Five blank numbered boxes from 1 to 5 linked by arrows.')
            },
            items: [
              { text: q('Người lớn bóp cần, xăng chảy vô bình', 'An adult squeezes the lever and fuel flows into the tank') },
              { text: q('Không khí đi vô lỗ nhỏ ở đầu vòi', 'Outside air enters the small hole at the spout tip') },
              { text: q('Xăng dâng lên che lỗ nhỏ', 'Rising fuel covers the small hole') },
              { text: q('Áp suất trong khoang giảm, màng bị đẩy lệch', 'Chamber pressure drops and the membrane bends aside') },
              { text: q('Chốt nhả, lò xo đóng van', 'The latch releases and the spring shuts the valve') }
            ],
            hint: q('Con lần theo đường đi của xăng và không khí: cái gì xảy ra trước khi bình đầy và cái gì xảy ra sau khi lỗ nhỏ bị che?',
              'Follow the fuel and air: what happens before the tank fills, and what happens after the small hole is covered?'),
            wrongFeedback: q('Chưa đúng trình tự. Con tìm xem chặng nào phải xảy ra rồi thì chặng kia mới bắt đầu được?', 'Not the right order yet. Which stage must happen before another can begin?'),
            explain: q('Bắt đầu bóp cần cho xăng chảy, không khí đi vô lỗ nhỏ giữ màng yên; khi xăng dâng che lỗ thì áp suất khoang giảm làm màng lệch, cuối cùng chốt nhả để lò xo đóng van.',
              'Squeezing starts fuel flow while air enters the hole; when rising fuel covers it, chamber pressure drops, bending the membrane so the latch trips and the spring closes the valve.')
          },
          {
            id: 'p8vx-p6',
            type: 'mcq',
            kind: 'real-world',
            prompt: q('Giả sử bảng bốn vòi chảy 14 tới 36 lít mỗi phút, nhỏ giọt 1 tới 8 mL. Trạm cần chảy ít nhất 30 lít mỗi phút, nhỏ giọt không quá 3 mL. Chọn vòi nào?',
              'Suppose the table lists four nozzles flowing 14 to 36 L/min and dripping 1 to 8 mL. The station needs at least 30 L/min and at most 3 mL drip. Which fits?'),
            figure: {
              svg: figP6(),
              alt: q('Bảng bốn hàng vòi A, B, C, D với hai cột tốc độ chảy và lượng nhỏ giọt sau ngắt.',
                'Table of four nozzles A, B, C, D with flow rate and post-shut-off drip columns.')
            },
            options: [
              {
                text: q('Chọn vòi A vì tốc độ chảy nhanh nhất trong cả bốn vòi ở bảng', 'Pick nozzle A because it has the fastest flow rate in the table'),
                correct: false,
                feedback: q('Vòi A chảy nhanh, nhưng lượng xăng nhỏ giọt sau khi ngắt có đạt yêu cầu không?', 'Nozzle A flows fast, but does its drip after shut-off meet the limit?')
              },
              {
                text: q('Chọn vòi B vì lượng nhỏ giọt sau khi ngắt ít nhất trong bốn vòi', 'Pick nozzle B because it drips the least after shut-off'),
                correct: false,
                feedback: q('Vòi B nhỏ giọt rất ít, nhưng con kiểm tra xem tốc độ chảy có đủ nhanh chưa.', 'Nozzle B drips very little, but check whether its flow rate is fast enough.')
              },
              {
                text: q('Chọn vòi C vì vừa đạt tốc độ chảy yêu cầu vừa nhỏ giọt thấp', 'Pick nozzle C because it meets both the flow and drip limits'),
                correct: true,
                feedback: q('Vòi C chảy 34 lít mỗi phút và chỉ nhỏ giọt 2 mL, đạt cả hai yêu cầu của trạm.', 'Nozzle C flows at 34 L/min with only 2 mL drip, meeting both requirements.')
              },
              {
                text: q('Chọn vòi D vì cả hai con số đều nằm ở khoảng giữa của bảng', 'Pick nozzle D because both of its numbers sit near the middle'),
                correct: false,
                feedback: q('Nằm ở khoảng giữa chưa chắc đạt chuẩn; con đối chiếu từng cột của vòi D với hai mức yêu cầu.', 'Being in the middle is not enough; compare both columns for D against the two limits.')
              }
            ],
            explain: q('Vòi A nhỏ giọt 8 mL (vượt 3 mL), vòi B và D chảy dưới 30 lít mỗi phút. Chỉ vòi C (34 lít mỗi phút, nhỏ giọt 2 mL) đạt cả hai điều kiện.',
              'Nozzle A drips 8 mL (over 3 mL), while B and D flow below 30 L/min. Only nozzle C (34 L/min, 2 mL drip) meets both conditions.')
          }
        ]
      },
      apply: {
        intro: q('Vận dụng nguyên lí cái vòi bơm xăng vào các tình huống giả sử ở xưởng kiểm tra và ngoài cây xăng thật.',
          'Apply how the fuel nozzle works to assumed workshop tests and a real station moment.'),
        questions: [
          {
            id: 'p8vx-a1',
            type: 'mcq',
            kind: 'real-world',
            prompt: q('Giả sử hai vòi cùng loại thử bằng nước: vòi trái ngắt đúng vạch, vòi phải vừa thay ống mảnh bên trong thì nước tràn qua vạch mới ngắt. Nghi gì và kiểm sao?',
              'Suppose two identical nozzles are tested with water: the left stops at the mark, while the right overflows after its inner thin tube was replaced. What to suspect and check?'),
            figure: {
              svg: figA1(),
              alt: q('Thùng trái nước dừng đúng vạch đỏ, thùng phải nước tràn cao qua vạch đỏ, kèm dấu hỏi.',
                'Left tub stops on the red mark, right tub rises above the red mark, with a question mark.')
            },
            options: [
              {
                text: q('Nghi ống mảnh mới bị hở làm không khí lọt vô chỗ khác; thay ống khác, giữ nguyên mọi thứ, thử lại 5 lần', 'Suspect the new thin tube leaks air elsewhere; fit another tube, keep all else equal, retest 5 times'),
                correct: true,
                feedback: q('Khí lọt qua chỗ hở làm áp suất khoang không giảm dù lỗ nhỏ đã bị nước che; thay ống và thử lại sẽ rõ.', 'Air leaking in keeps chamber pressure from dropping when the tip hole is covered; swapping the tube checks it.')
              },
              {
                text: q('Nghi nước trong thùng bên phải nặng hơn thùng trái nên cần thay nước khác rồi thử một lần', 'Suspect water in the right tub is heavier, so swap the water and run one trial'),
                correct: false,
                feedback: q('Cả hai thùng đều dùng nước sạch; sự cố chỉ mới xuất hiện sau khi thợ thay bộ phận nào?', 'Both tubs use water; the fault started right after replacing which part?')
              },
              {
                text: q('Nghi vỏ tay cầm vòi phải trơn hơn vòi trái nên quấn thêm băng keo ngoài tay cầm rồi thử lại', 'Suspect the right handle cover is slipperier, so wrap tape outside the handle and retest'),
                correct: false,
                feedback: q('Quấn băng keo bên ngoài tay cầm có đổi được đường đi của không khí bên trong ống mảnh không?', 'Does tape on the outside handle change how air moves through the inner thin tube?')
              },
              {
                text: q('Nghi lỗ nhỏ ở vòi phải bị bít kín từ trước nên lấy kim chọc cho rộng gấp đôi rồi thử tiếp', 'Suspect the right tip hole was plugged, so widen it twice as large with a pin and retest'),
                correct: false,
                feedback: q('Nếu lỗ nhỏ bị bít từ trước thì vòi sẽ ngắt rất sớm hay tràn qua vạch?', 'If the small hole were blocked beforehand, would the nozzle shut off early or overflow?')
              }
            ],
            explain: q('Ống mảnh mới bị hở khiến không khí vẫn lọt vô khoang kín dù nước đã che lỗ nhỏ, nên màng không lệch kịp. Thay ống mảnh khác, giữ nguyên thùng, độ sâu và tốc độ chảy rồi thử 5 lần để xác nhận.',
              'A leaky thin tube lets air keep entering the chamber even after water covers the tip hole, delaying shut-off. Swapping the tube and retesting 5 times under identical conditions confirms it.')
          },
          {
            id: 'p8vx-a2',
            type: 'mcq',
            kind: 'real-world',
            prompt: q('Giả sử thợ muốn biết cắm vòi sâu hay cạn có làm đổi mực nước lúc ngắt không. Cách so nào công bằng nhất?',
              'Suppose a mechanic wants to test whether inserting the spout deeper or shallower changes the shut-off water level. Which test is fairest?'),
            figure: {
              svg: figA2(),
              alt: q('Hai thùng nước cùng vạch, bên trái cắm vòi cạn 5 cm và bên phải cắm vòi sâu 10 cm, kèm dấu hỏi.',
                'Two tubs of water: nozzle inserted 5 cm deep on the left and 10 cm deep on the right, with a question mark.')
            },
            options: [
              {
                text: q('Dùng vòi lớn cắm 10 cm vào thùng to, dùng vòi nhỏ cắm 5 cm vào thùng nhỏ rồi so mực nước', 'Put a large nozzle 10 cm into a big tub and a small nozzle 5 cm into a small tub to compare'),
                correct: false,
                feedback: q('Vừa đổi cỡ vòi vừa đổi cỡ thùng thì sao biết sự khác nhau là do độ sâu cắm?', 'If both nozzle size and tub size change, how can you tell depth caused the difference?')
              },
              {
                text: q('Cắm vòi sâu 10 cm với dòng chảy mạnh, còn cắm cạn 5 cm với dòng chảy thật chậm cho ít bọt', 'Test 10 cm depth at high flow and 5 cm depth at very slow flow to avoid splashes'),
                correct: false,
                feedback: q('Đổi thêm tốc độ chảy sẽ làm thêm một yếu tố khác xen vào phép so sánh.', 'Changing the flow speed adds a second difference into the comparison.')
              },
              {
                text: q('Chỉ cắm một lần ở độ sâu 5 cm rồi ước lượng bằng mắt xem cắm 10 cm sẽ dừng ở đâu', 'Test once at 5 cm depth and guess by eye where 10 cm depth would stop'),
                correct: false,
                feedback: q('Ước lượng bằng mắt không phải phép đo thật; con cần thử cả hai mức sâu và lặp lại.', 'Guessing by eye is not a real measurement; test both depths and repeat.')
              },
              {
                text: q('Dùng cùng một vòi, cùng thùng, cùng tốc độ chảy, chỉ đổi độ sâu 5 cm và 10 cm, mỗi mức 5 lần', 'Use the same nozzle, tub and flow speed, changing only depth between 5 cm and 10 cm, 5 times each'),
                correct: true,
                feedback: q('Chỉ thay đổi đúng độ sâu cắm và lặp 5 lần mỗi mức giúp kết quả đo mực nước đáng tin cậy.', 'Changing only spout depth and repeating 5 times per depth gives reliable shut-off readings.')
              }
            ],
            explain: q('Phép thử công bằng chỉ thay đổi đúng một biến là độ sâu cắm vòi (5 cm và 10 cm), giữ nguyên vòi, thùng và tốc độ chảy, đo lặp lại 5 lần ở mỗi mức.',
              'A fair test varies only spout depth (5 cm vs 10 cm) while keeping the same nozzle, tub and flow speed, repeating 5 trials at each depth.')
          },
          {
            id: 'p8vx-a3',
            type: 'open',
            kind: 'explain',
            prompt: q('Ở cây xăng, em nhỏ đòi ghé mặt sát miệng bình xe để nhìn cho rõ cái lỗ nhỏ trên vòi. Con nói với em thế nào?',
              'At a fuel station, a younger child wants to lean their face right next to the tank opening to see the small nozzle hole. What do you say?'),
            figure: {
              svg: figA3(),
              alt: q('Hình trung tính gồm miệng bình, vòi bơm xăng và một bạn nhỏ đứng gần đó, kèm dấu hỏi.',
                'Neutral drawing of a tank opening, fuel nozzle and a small child standing nearby, with a question mark.')
            },
            points: [
              q('Bảo em đừng lại gần vì hơi xăng độc và rất dễ cháy', 'Tell them not to go close because fuel vapour is toxic and flammable'),
              q('Kéo em đứng lùi ra xa cùng người lớn, không chạm vào vòi', 'Have them stand well back with an adult and never touch the nozzle'),
              q('Hẹn về nhà xem hình cắt lớp hay video giải thích cho an toàn', 'Suggest watching a cutaway diagram or video safely at home instead')
            ],
            model: q('Đừng ghé sát miệng bình em ơi, hơi xăng bay ra rất độc và dễ cháy. Tụi mình lùi ra xa đứng cạnh ba, không đụng vô vòi nha. Về nhà mình mở hình vẽ cắt đôi cái vòi với video cho em coi rõ cái lỗ nhỏ, vừa rõ vừa an toàn.',
              'Do not lean near the tank, fuel vapour is toxic and catches fire easily. Let us step far back next to Dad and not touch the nozzle. At home I will show you a cutaway drawing and a video of the small hole—much clearer and safe.'),
            explain: q('Ở cây xăng phải giữ khoảng cách an toàn, tránh hít hơi xăng độc và tránh nguy cơ cháy nổ; muốn xem cấu tạo lỗ nhỏ thì xem qua hình vẽ hoặc video ở nhà.',
              'Keep a safe distance at fuel stations to avoid toxic vapour and fire risk; look at diagrams or videos safely at home to study the small hole.')
          }
        ],
        mission: q('Ở nhà chỉ dùng nước, không đụng xăng: lấy ly nước và ống hút; hút nước lên nửa ống rồi lấy ngón tay bịt đầu trên, nhấc ống ra khỏi nước coi nước có rơi không; thả ngón tay ra coi nước thế nào; làm 5 lần, kẻ bảng; viết 2 câu: không khí đẩy ở đâu, và chuyện mở hay bịt một cái lỗ nhỏ làm thay đổi điều gì.',
          'At home using water only (never fuel): take a glass of water and a straw; draw water halfway up, seal the top with a finger, lift it out and see if water falls; release your finger and watch; repeat 5 times in a table; write 2 sentences on where air pushes and what opening or blocking a small hole changes.')
      },
      review: {
        cards: [
          {
            id: 'p8vx-r1',
            front: q('Lỗ nhỏ gần đầu ống vòi bơm xăng dùng để làm gì?', 'What is the small hole near the fuel nozzle tip for?'),
            back: q('Dẫn không khí từ bên ngoài đi theo ống mảnh lên khoang kín trong tay cầm khi xăng đang chảy.',
              'It lets outside air travel up the thin tube to the handle chamber while fuel is flowing.')
          },
          {
            id: 'p8vx-r2',
            front: q('Vì sao không khí ngoài lại đi vô lỗ nhỏ khi xăng đang chảy?', 'Why does outside air enter the small hole while fuel flows?'),
            back: q('Xăng chảy nhanh qua chỗ hẹp trong tay cầm làm áp suất ở đó thấp hơn bên ngoài, nên không khí bị đẩy vô.',
              'Fuel rushing past a narrow spot lowers pressure below outside air, so air is pushed in.')
          },
          {
            id: 'p8vx-r3',
            front: q('Điều gì xảy ra ngay khi mực xăng dâng lên che kín lỗ nhỏ?', 'What happens as soon as rising fuel covers the small hole?'),
            back: q('Không khí hết đường vô, áp suất trong khoang giảm nhanh, không khí bên ngoài đẩy màng mỏng lệch đi.',
              'Air can no longer enter, chamber pressure drops fast, and outside air pushes the thin membrane aside.')
          },
          {
            id: 'p8vx-r4',
            front: q('Tiếng "tạch" trong tay cầm báo hiệu bộ phận nào vừa hoạt động?', 'What does the click inside the handle signal?'),
            back: q('Màng mỏng vừa kéo chốt nhả ra để lò xo đẩy van đóng lại, cắt dòng xăng tức thì.',
              'The membrane just pulled the latch free so the spring snapped the valve shut, stopping fuel.')
          },
          {
            id: 'p8vx-r5',
            front: q('Theo quy định nước Mĩ, tốc độ chảy và bề rộng đầu vòi bị giới hạn mức nào?', 'Under US rules, what are the limits on nozzle flow rate and spout width?'),
            back: q('Chảy không quá 10 gallon mỗi phút (khoảng 38 lít) và đường kính ngoài đầu vòi không quá 21,3 mm.',
              'Flow at most 10 gallons per minute (about 38 L) and spout outer diameter at most 21.3 mm.')
          }
        ]
      }
    },
    videos: [
      {
        kind: 'video',
        lang: 'vi',
        source: 'GIẢI MÃ QUANH TA',
        verified: '2027-01-01',
        title: q('Vì sao vòi bơm xăng tự ngắt?', 'Why does a fuel nozzle stop by itself? (in Vietnamese)'),
        url: 'https://www.youtube.com/watch?v=Y58M69Sfcgg'
      },
      {
        kind: 'video',
        lang: 'en',
        source: 'Inside Everyday Items',
        verified: '2027-01-01',
        title: q('Cắt đôi cái vòi bơm xăng (tiếng Anh)', 'How a gas pump nozzle shuts off by itself'),
        url: 'https://www.youtube.com/watch?v=yJeSoXabSgo'
      }
    ]
  });
})(typeof window !== 'undefined' ? window : globalThis);
