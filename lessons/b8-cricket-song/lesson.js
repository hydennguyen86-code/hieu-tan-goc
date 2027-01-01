/* Lesson: b8-cricket-song — Đếm tiếng dế gáy: sao đoán được trời ấm hay mát? /
 * Counting cricket chirps: how can they tell the temperature?
 * Bài mở rộng phần Nhân tố sinh thái (KHTN 8).
 *
 * Kĩ năng đo:
 * - b8-dy-why: b8dy-c1 b8dy-p1 b8dy-p2 b8dy-p3 b8dy-a1
 * - b8-dy-act: b8dy-c2 b8dy-p4 b8dy-p5 b8dy-p6 b8dy-a2 b8dy-a3
 *
 * Nguồn tham khảo (đọc/xem ngày 2026-12-31; mục [trích] chỉ đọc đoạn trích đã kiểm chứng):
 * - Block 1966, Annals of the Entomological Society of America, https://doi.org/10.1093/aesa/59.1.56 [trích]:
 *   758 lần đếm ở một loài dế cây hoang tại Mỹ năm 1955: 46 tiếng mỗi phút ở 9,5 độ C, 144 ở 23,5 độ C; từng con có thể lệch 3–32% so với trung bình.
 * - Dolbear 1897, The American Naturalist, https://doi.org/10.1086/276739 [trích]:
 *   bài đầu tiên cho cách tính nhiệt độ từ tiếng dế; trời quá lạnh thì dế gần như không gáy.
 * - Walker 1962, Evolution, https://doi.org/10.1111/j.1558-5646.1962.tb03234.x [trích]:
 *   dế trống gáy để gọi dế cái; tiếng phát ra khi hai cánh khép lại, một cánh có hàng gờ; dế ấm gáy nhịp nhanh hơn dế mát, thử trên 20 loài.
 * - Sự thật Và Bóng Tối, https://www.youtube.com/watch?v=MeOOai0KDp8 [xem]:
 *   dế cọ hai cánh trước; ấm thì cơ chạy nhanh; dế gáy để gọi bạn, giữ chỗ.
 * - Buzzly, https://www.youtube.com/watch?v=9DJmr8Sdoyw [xem]:
 *   đếm tiếng dế đoán nhiệt độ; số đo năm 1955; dế chỉ cho biết nhiệt độ ngay chỗ nó ngồi.
 *
 * Quy ước số liệu: mọi con số trong câu hỏi (trừ số đo thật ở loài dế cây bên Mỹ có nguồn ở trên) đều là giả sử (ghi rõ trên màn hình). */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card;

  var INK = '#0f172a', RED = '#dc2626', BLUE = '#1d4ed8', GREEN = '#15803d', LINE = '#334155',
    SLATE = '#64748b', NIGHT = '#1e293b', MOON = '#fef08a', BODY = '#5c3a21', WING = '#92400e',
    CHIRP = '#eab308', GRASS = '#22c55e', BRICK = '#9a3412', WARM = '#f97316';

  function nbVi(s) {
    return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')
      .replace(/(\d) (°C|độ C|%|phút|giây|tiếng|lần|con|câu)(?![a-zà-ỹ²])/g, '$1\u00a0$2');
  }
  function nbEn(s) {
    return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')
      .replace(/(\d) (°C|%|min|s|chirps?|times?|crickets?|sentences?)(?![a-z²])/g, '$1\u00a0$2');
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

  function nightBox(x, y, w, h) {
    return rect(x, y, w, h, NIGHT, LINE, 1.6, 8) +
      path('M' + (x + w - 22) + ',' + (y + 10) + ' A9,9 0 1,0 ' + (x + w - 13) + ',' + (y + 23) + ' A7,7 0 1,1 ' + (x + w - 22) + ',' + (y + 10) + ' Z', MOON, 1, MOON);
  }

  function cricket(cx, cy, sc) {
    var k = sc || 1;
    return '<ellipse cx="' + cx + '" cy="' + cy + '" rx="' + (22 * k) + '" ry="' + (8 * k) + '" fill="' + BODY + '" stroke="#0f172a" stroke-width="1.3"/>' +
      '<circle cx="' + (cx - 21 * k) + '" cy="' + (cy - 2 * k) + '" r="' + (6 * k) + '" fill="' + BODY + '"/>' +
      path('M' + (cx - 12 * k) + ',' + (cy - 4 * k) + ' Q' + (cx + 2 * k) + ',' + (cy - 20 * k) + ' ' + (cx + 18 * k) + ',' + (cy - 8 * k) + ' Z', '#fef3c7', 1.2, WING) +
      path('M' + (cx - 26 * k) + ',' + (cy - 5 * k) + ' Q' + (cx - 42 * k) + ',' + (cy - 20 * k) + ' ' + (cx - 52 * k) + ',' + (cy - 14 * k), '#d6d3d1', 1.2) +
      path('M' + (cx - 26 * k) + ',' + (cy - 2 * k) + ' Q' + (cx - 40 * k) + ',' + (cy - 12 * k) + ' ' + (cx - 48 * k) + ',' + (cy - 6 * k), '#d6d3d1', 1.2) +
      path('M' + (cx + 6 * k) + ',' + (cy + 2 * k) + ' L' + (cx + 18 * k) + ',' + (cy - 12 * k) + ' L' + (cx + 28 * k) + ',' + (cy + 14 * k), '#78350f', 2.4) +
      path('M' + (cx - 8 * k) + ',' + (cy + 5 * k) + ' L' + (cx - 14 * k) + ',' + (cy + 14 * k) + ' M' + (cx + 2 * k) + ',' + (cy + 5 * k) + ' L' + (cx + 6 * k) + ',' + (cy + 14 * k), '#78350f', 1.6);
  }

  function chirps(cx, cy, n, gap) {
    var s = '', i;
    for (i = 0; i < n; i++) {
      var r = 9 + i * (gap || 6);
      s += path('M' + (cx - r * 0.7) + ',' + (cy - r * 0.6) + ' A' + r + ',' + r + ' 0 0,1 ' + (cx + r * 0.7) + ',' + (cy - r * 0.6), CHIRP, 2.2);
    }
    return s;
  }

  function thermo(x, y, h, level) {
    var fillH = Math.round(h * level);
    return rect(x - 5, y, 10, h, '#f8fafc', LINE, 1.4, 5) +
      rect(x - 2.5, y + h - fillH, 5, fillH, RED, null, 0, 2) +
      '<circle cx="' + x + '" cy="' + (y + h + 4) + '" r="8" fill="' + RED + '" stroke="' + LINE + '" stroke-width="1.3"/>';
  }

  function grass(x1, x2, y) {
    var s = '', x;
    for (x = x1; x <= x2; x += 14) {
      s += path('M' + x + ',' + y + ' L' + (x - 3) + ',' + (y - 12) + ' M' + (x + 5) + ',' + y + ' L' + (x + 8) + ',' + (y - 10), GRASS, 1.6);
    }
    return s;
  }

  /* ===== FIGURES ===== */
  var figHook = card(
    nightBox(16, 20, 174, 104) + grass(26, 176, 122) + cricket(88, 96, 0.8) + chirps(92, 76, 4, 5) + thermo(146, 34, 62, 0.84) +
    nightBox(210, 20, 174, 104) + grass(220, 370, 122) + cricket(282, 96, 0.8) + chirps(286, 76, 2, 10) + thermo(340, 34, 62, 0.34) +
    lab(200, 162, 'ấm gáy ran, mát gáy thưa', 'warm fast, cool slow', RED, 22) +
    same(200, 212, '?', RED, 26),
    236
  );

  var figWing = card(
    nightBox(72, 24, 256, 102) + cricket(200, 96, 1.05) + chirps(204, 68, 3, 7) +
    lab(200, 164, 'cọ hai cánh trước ra tiếng', 'rubs two forewings', WING, 22),
    206
  );

  var figBody = card(
    nightBox(18, 22, 172, 98) + cricket(86, 94, 0.8) + thermo(144, 34, 58, 0.84) +
    nightBox(210, 22, 172, 98) + cricket(278, 94, 0.8) + thermo(336, 34, 58, 0.32) +
    lab(200, 162, 'thân dế ấm mát theo khí', 'body follows air temp', BLUE, 22),
    206
  );

  var figMuscle = card(
    nightBox(18, 22, 172, 98) + cricket(96, 92, 0.85) + chirps(100, 70, 4, 5) +
    nightBox(210, 22, 172, 98) + cricket(288, 92, 0.85) + chirps(292, 70, 2, 10) +
    lab(104, 152, 'ấm: cơ nhanh', 'warm: fast', RED, 22) +
    lab(296, 152, 'mát: cơ chậm', 'cool: slow', BLUE, 22),
    198
  );

  var figRealNum = card(
    lab(200, 26, 'Dế cây Mỹ (758 lần đếm)', 'US tree cricket (758 counts)', INK, 22) +
    rect(10, 62, 380, 58, '#ffffff', BLUE, 1.8, 10) +
    lab(200, 86, '9,5 °C: ~46 tiếng/phút', '9.5 °C: ~46 chirps/min', BLUE, 22) +
    rect(10, 132, 380, 58, '#ffffff', RED, 1.8, 10) +
    lab(200, 154, '23,5 °C: ~144 tiếng/phút', '23.5 °C: ~144 chirps/min', RED, 22),
    208
  );

  var figSummary = card(
    nightBox(72, 16, 256, 94) + cricket(186, 84, 0.9) + chirps(190, 62, 3, 6) + thermo(270, 28, 56, 0.78) +
    path('M200,126 V236', '#cbd5e1', 2) +
    lab(100, 156, 'cọ hai cánh', 'wings rub', WING, 22) +
    lab(300, 156, 'thân theo khí', 'body = air', BLUE, 22) +
    lab(100, 208, 'ấm -> nhanh', 'warm -> fast', RED, 22) +
    lab(300, 208, 'mát -> chậm', 'cool -> slow', SLATE, 22),
    252
  );

  var figC1 = card(
    nightBox(18, 22, 172, 96) + cricket(104, 90, 0.8) + chirps(108, 68, 4, 5) +
    nightBox(210, 22, 172, 96) + cricket(296, 90, 0.8) + chirps(300, 68, 2, 10) +
    lab(104, 150, '7 tối: 140', '7 pm: 140', RED, 22) +
    lab(296, 150, '4 giờ: 85', '4 am: 85', BLUE, 22) +
    lab(200, 204, 'sao gần sáng gáy chậm?', 'why slower at dawn?', RED, 22),
    244
  );

  var figC2 = card(
    nightBox(72, 24, 256, 96) + grass(84, 316, 118) + cricket(200, 96, 0.95) + chirps(204, 72, 3, 6) +
    lab(200, 160, 'đếm sao cho gần đúng?', 'how to count best?', RED, 22),
    206
  );

  var figP1 = card(
    nightBox(18, 22, 172, 96) + cricket(96, 92, 0.8) + thermo(146, 34, 56, 0.18) +
    rect(210, 22, 172, 96, '#fef3c7', WARM, 1.6, 8) + cricket(288, 92, 0.8) + chirps(292, 70, 3, 6) +
    lab(104, 150, '8 °C: im, bò', '8 °C: quiet', BLUE, 22) +
    lab(296, 150, 'ấm: gáy lại', 'warm: chirps', RED, 22) +
    lab(200, 204, '8 °C nằm ở đâu?', 'where is 8 °C?', RED, 22),
    244
  );

  var figP2 = card(
    rect(12, 18, 376, 132, '#ffffff', LINE, 1.8, 12) +
    lab(200, 58, 'Đếm tiếng mèo kêu', 'Count cat meows', INK, 22) +
    lab(200, 106, 'cũng đoán được nhiệt độ?', 'to tell temperature?', INK, 22) +
    lab(200, 188, 'Lâm nhầm ở đâu?', 'Where is Lam wrong?', RED, 22),
    230
  );

  var figP3 = card(
    nightBox(18, 24, 150, 94) + cricket(82, 92, 0.75) + thermo(124, 36, 54, 0.42) +
    go(174, 70, 226, 70, WARM, 3.2) +
    rect(232, 24, 150, 94, '#ffedd5', WARM, 1.8, 8) + cricket(296, 92, 0.75) + thermo(358, 36, 54, 0.84) +
    lab(94, 150, 'sân 19 °C', 'yard 19 °C', BLUE, 22) +
    lab(306, 150, 'phòng 27 °C', 'room 27 °C', RED, 22) +
    lab(200, 204, 'phút đầu và nửa giờ sau?', 'first min vs 30 min?', RED, 22),
    244
  );

  var figP4 = card(
    rect(10, 18, 380, 134, '#f8fafc', LINE, 1.6, 8) +
    lab(200, 56, '20 °C: 60; +1 °C -> +4', '20 °C: 60; +1 °C -> +4', INK, 22) +
    lab(200, 108, 'đếm 23 tiếng trong 15 giây', '23 chirps in 15 seconds', BLUE, 22) +
    lab(200, 192, 'chỗ dế bao nhiêu độ C?', 'what temperature is it?', RED, 22),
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
      ['A', '0,5', '9'],
      ['B', '4,0', '1'],
      ['C', '0,8', '2'],
      ['D', '2,5', '5']
    ];
    var s = lab(56, 28, 'Chỗ', 'Spot', SLATE, 22) +
      lab(178, 28, 'Lệch (°C)', 'Diff (°C)', SLATE, 22) +
      lab(320, 28, 'Số con', 'Crickets', SLATE, 22);
    rows.forEach(function (r, i) {
      var y0 = 62 + i * 68;
      s += rect(16, y0, 368, 62, '#ffffff', '#94a3b8', 1.4, 8, ' class="trow" data-spot="' + r[0] + '" data-diff="' + r[1] + '" data-num="' + r[2] + '"') +
        same(56, y0 + 38, r[0], INK, 22) +
        lab(178, y0 + 24, r[1], r[1].replace(',', '.'), INK, 22) +
        same(320, y0 + 38, r[2], INK, 22);
    });
    return card(s + lab(200, 354, '≤ 1,2 °C và ≤ 3 con: ?', '≤ 1.2 °C & ≤ 3 crickets: ?', RED, 22), 394);
  })();

  var figA1 = card(
    nightBox(18, 24, 172, 96) + rect(24, 96, 160, 20, '#38bdf8', null, 0, 3) + cricket(104, 88, 0.8) +
    nightBox(210, 24, 172, 96) + rect(294, 34, 78, 80, BRICK, LINE, 1.4, 3) + cricket(262, 92, 0.8) +
    lab(104, 152, 'bờ ao: 96', 'pond: 96', BLUE, 22) +
    lab(296, 152, 'khe tường: 132', 'wall: 132', RED, 22) +
    lab(200, 206, 'nghi gì và kiểm sao?', 'suspect and test?', RED, 22),
    246
  );

  var figA2 = card(
    rect(24, 24, 156, 108, '#ffffff', LINE, 1.8, 8) + cricket(102, 84, 0.85) +
    rect(220, 24, 156, 108, '#ffffff', LINE, 1.8, 8) + cricket(298, 84, 0.85) +
    lab(102, 160, 'mức A', 'level A', INK, 22) +
    lab(298, 160, 'mức B', 'level B', INK, 22) +
    lab(200, 218, 'bày thử công bằng sao?', 'fair test how?', RED, 22),
    258
  );

  var figA3 = card(
    rect(20, 18, 360, 134, '#ffffff', '#64748b', 1.8, 12) +
    lab(200, 58, 'Dế gáy là để báo', 'Crickets chirp to tell', INK, 22) +
    lab(200, 106, 'cho mình biết trời nóng?', 'us it is warm?', INK, 22) +
    lab(200, 188, 'Con giải thích sao?', 'How do you explain?', '#334155', 22),
    226
  );

  var altWing = q('Dế trống thân nâu đen nhìn ngang, dựng hai cánh trước màu nâu trên lưng kèm các vòng cung tiếng gáy màu vàng.', 'Side-view brown male cricket raising brown forewings with yellow chirp arcs.');
  var altBody = q('Hai cảnh đêm: bên trái nhiệt kế cột đỏ cao, bên phải cột đỏ thấp, đều có con dế bên cạnh.', 'Two night scenes: left high red thermometer, right low red thermometer, each beside a cricket.');
  var altMuscle = q('Trái: đêm ấm nhiều vòng cung tiếng gáy sát nhau; phải: đêm mát ít vòng cung cách xa.', 'Left: warm night with many close yellow arcs; right: cool night with few spaced arcs.');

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
    id: 'b8-cricket-song',
    version: 1,
    minutes: 30,
    summary: q(
      'Mở rộng nhân tố sinh thái: nghe tiếng dế ngoài sân, sao ông ngoại đoán được đêm ấm hay mát?',
      'Extension on ecological factors: listening to yard crickets, how can chirps tell warm from cool nights?'
    ),
    terms: [
      q('môi trường', 'environment'),
      q('nhân tố sinh thái', 'ecological factor'),
      q('nhân tố vô sinh', 'abiotic factor'),
      q('giới hạn sinh thái', 'ecological limit'),
      q('nhiệt độ', 'temperature'),
      q('cơ', 'muscle'),
      q('phản ứng hoá học', 'chemical reaction'),
      q('loài', 'species')
    ],
    videos: [
      { kind: 'video', lang: 'vi', source: 'Sự thật Và Bóng Tối', verified: '2026-12-31', title: q('Vì sao tiếng dế kêu có thể báo nhiệt độ?', 'Why can cricket song tell the temperature? (in Vietnamese)'), url: 'https://www.youtube.com/watch?v=MeOOai0KDp8' },
      { kind: 'video', lang: 'en', source: 'Buzzly', verified: '2026-12-31', title: q('Sao trời ấm dế gáy nhanh hơn? (tiếng Anh)', 'Why do crickets chirp faster when it gets warmer?'), url: 'https://www.youtube.com/watch?v=9DJmr8Sdoyw' }
    ],
    steps: {
      hook: {
        scenario: q(
          'Đêm hè ở quê, dế ngoài sân gáy ran, reng reng liền tù tì. Qua tháng mười một, cũng góc sân ấy, tiếng gáy chậm hẳn, nghe đếm được từng tiếng. Ông ngoại nói: nghe dế là biết đêm nay lạnh cỡ nào.',
          'On a summer night in the countryside, yard crickets chirp in a fast stream. By November in the same corner, chirps slow down so you can count each beat. Grandpa says listening tells you how cool the night is.'
        ),
        prompt: q(
          'Vì sao đêm ấm tiếng dế gáy dồn dập, còn đêm mát tiếng gáy lại chậm hẳn?',
          'Why do crickets chirp rapidly on warm nights and much more slowly on cool nights?'
        ),
        figure: {
          svg: figHook,
          alt: q('Hai cảnh sân đêm nền xanh đậm có trăng: trái nhiệt kế cao nhiều vòng gáy sát nhau; phải nhiệt kế thấp ít vòng gáy.', 'Two dark-blue night yard scenes with moon: left tall thermometer and close arcs; right low thermometer and spaced arcs.')
        },
        options: [
          { text: q('Đêm mát có sương dày đè nặng lên cỏ nên tiếng dế vang đi chậm hơn', 'Cool nights bring heavy dew on grass that makes cricket chirps travel slower') },
          { text: q('Thân dế ấm mát theo không khí nên trời ấm cơ cánh chạy nhanh hơn', 'A cricket’s body follows air warmth, so wing muscles move faster when warm') },
          { text: q('Đêm mùa hè có nhiều dế hơn nên mỗi con cố gáy to để lấn tiếng con khác', 'Summer nights have more crickets so each one chirps louder to beat the others') }
        ],
        answer: 1,
        reveal: q(
          'Dế không tự giữ thân ấm đều như người mà ấm hay mát theo không khí quanh nó. Khi thân ấm lên trong khoảng chịu được, phản ứng trong cơ kéo cánh chạy nhanh hơn nên tiếng gáy dồn dập hơn.',
          'Crickets cannot hold steady body warmth like people; their bodies follow the air. When warmer within their livable range, muscle reactions run faster, so wing strokes and chirps speed up.'
        )
      },

      explore: {
        intro: q(
          'Cảnh mẫu giả sử: một dế trống trong lồng ở hiên, đêm 24 °C; các ca trò 1 đều là giả sử. Đoán trước rồi xem.',
          'Supposed baseline: one male cricket in a porch cage at 24 °C; game 1 cases are supposed. Guess first, then see.'
        ),
        widget: 'b8-cricket-song/lab',
        tasks: [
          { id: 'b8dy-t1', auto: true, text: q('Mở Dế gáy nhanh hơn hay chậm hơn? Đoán đúng ngay lần đầu ở 4 câu.', 'Open Faster chirps or slower? Get 4 cases right on the first guess.') },
          { id: 'b8dy-t2', auto: true, text: q('Mở Dấu này nói gì? Đoán đúng ngay lần đầu ở 4 câu.', 'Open What does this clue say? Get 4 cases right on the first guess.') },
          { id: 'b8dy-t3', auto: false, text: q('Tự trả lời rồi đánh dấu: vì sao sơn lại nan lồng không đổi nhịp gáy, còn mưa làm mát không khí lại làm dế gáy chậm?', 'Answer for yourself, then tick: why does repainting cage bars leave chirp rate unchanged while rain cooling the air slows it down?') }
        ]
      },

      why: {
        blocks: [
          {
            type: 'chain',
            title: q('Tiếng gáy sinh ra và đổi nhịp thế nào?', 'How are chirps made and why does the pace change?'),
            items: [
              { svg: figWing, alt: altWing,
                text: q('Chỉ dế trống gáy bằng cách dựng hai cánh trước có hàng gờ cọ vào nhau.', 'Only male crickets chirp, rubbing two raised forewings with tiny ridges.') },
              { svg: figBody, alt: altBody,
                text: q('Kéo cánh là việc của **cơ**, chạy nhờ các **phản ứng hoá học** trong thân dế.', 'Moving wings takes **muscle** work powered by **chemical reactions** inside the cricket.') },
              { svg: figBody, alt: altBody,
                text: q('Dế không tự giữ thân ấm đều; thân nó ấm hay mát theo **nhiệt độ** không khí.', 'Crickets do not hold steady warmth; their bodies follow air **temperature**.') },
              { svg: figMuscle, alt: altMuscle,
                text: q('**Nhiệt độ** là một **nhân tố vô sinh** của **môi trường**, làm nhịp cơ nhanh hay chậm.', '**Temperature** is an **abiotic factor** of the **environment** that speeds or slows muscle pace.') },
              { svg: figMuscle, alt: altMuscle,
                text: q('Khi thân ấm trong khoảng chịu được, cơ kéo cánh nhanh nên tiếng gáy dồn dập hơn.', 'When warm within its livable range, wing muscles work faster so chirps come rapidly.') }
            ]
          },
          { type: 'callout', kind: 'myth', text: q('Dế gáy bằng miệng và con nào cũng gáy? Không: chỉ dế trống gáy nhờ cọ đôi cánh trước có hàng gờ.', 'Do all crickets chirp with their mouths? No: only males chirp by rubbing ridged forewings.') },
          {
            type: 'check',
            question: mc('b8dy-c1', 'explain',
              q('Giả sử dế trong lồng ngoài hiên: 7 giờ tối gáy 140 tiếng/phút, 4 giờ sáng còn 85. Đêm khác ở phòng ấm, nó gáy 140 tới sáng. Vì sao ngoài hiên chậm dần?', 'Suppose a caged cricket on the porch chirps 140/min at 7 pm but 85 at 4 am. Another night, in a warm room, it keeps 140 till dawn. Why slow outside?'),
              [
                [q('Tới 4 giờ sáng con dế đã gáy suốt cả đêm nên mỏi cánh không cọ nhanh được nữa', 'By 4 am the cricket has chirped all night so its wings are too tired to rub fast'),
                  q('Trong phòng nó cũng gáy suốt đêm. Vậy vì sao ở đó nó không chậm lại?', 'In the room it also chirped all night. So why did it not slow down there?')],
                [q('Gần sáng không khí ngoài hiên mát đi làm thân dế nguội theo nên cơ kéo cánh chậm lại', 'Near dawn porch air cools down, cooling the cricket so its wing muscles move slower'),
                  q('Không khí gần sáng hạ nhiệt làm thân dế mát theo, kéo nhịp co cơ cánh giảm xuống.', 'Cooler pre-dawn air lowers the cricket’s body temperature, slowing its wing muscle pace.'), true],
                [q('Gần sáng ánh trăng ngoài sân tối hơn lúc 7 giờ tối nên con dế tự giảm bớt số tiếng gáy', 'Moonlight near dawn is dimmer than at 7 pm so the cricket lowers its chirp rate'),
                  q('Ngoài ánh trăng, còn thứ gì quanh con dế đổi dần từ tối tới sáng?', 'Besides moonlight, what else around the cricket changes slowly from evening to dawn?')],
                [q('Con dế nghe tiếng gà gáy lúc 4 giờ sáng nên cố tình gáy chậm lại để khỏi bị chú ý', 'The cricket hears roosters at 4 am and slows its chirps on purpose to stay unnoticed'),
                  q('Nằm trong phòng nó cũng nghe được tiếng gà gáy, sao nó vẫn gáy đều?', 'In the room it could hear the rooster too, so why did it keep its pace?')]
              ],
              q('Lúc 4 giờ sáng không khí ngoài hiên mát hơn lúc 7 giờ tối. Vì thân dế mát theo không khí, phản ứng trong cơ cánh chạy chậm lại nên nhịp gáy giảm từ 140 xuống 85 tiếng mỗi phút.',
                'Porch air is cooler at 4 am than at 7 pm. As the cricket’s body cools with the air, wing muscle reactions slow, dropping chirps from 140 to 85 per minute.'),
              { svg: figC1, alt: q('Trái: 7 giờ tối 140 tiếng với nhiều vòng gáy; phải: 4 giờ sáng 85 tiếng với ít vòng gáy, hỏi vì sao gần sáng chậm.', 'Left: 7 pm 140 chirps with close arcs; right: 4 am 85 chirps with spaced arcs, asking why slower at dawn.') })
          },
          {
            type: 'chain',
            title: q('Con số đo thật ở loài dế cây bên Mỹ', 'Measured figures from a US tree cricket'),
            items: [
              { svg: figRealNum, alt: q('Số đo thật 758 lần ở một loài dế cây Mỹ: 9,5 độ C chừng 46 tiếng/phút, 23,5 độ C chừng 144 tiếng/phút.', '758 counts on a US tree cricket: ~46 chirps/min at 9.5 °C and ~144 chirps/min at 23.5 °C.'),
                text: q('Đo 758 lần ở một **loài** dế cây Mỹ: 9,5 °C chừng 46 tiếng/phút, 23,5 °C chừng 144 tiếng/phút.', 'Across 758 counts on a US tree cricket **species**: ~46 chirps/min at 9.5 °C, ~144 at 23.5 °C.') },
              { svg: figRealNum, alt: q('Dế ở nhà mình có nhịp khác loài dế cây Mỹ nên chỉ đoán được gần đúng.', 'Local crickets differ from US tree crickets, so chirps only give rough estimates.'),
                text: q('Dế nhà mình có nhịp khác loài dế cây Mỹ nên chỉ đoán được gần đúng.', 'Local crickets differ from US tree crickets, so chirps only give rough estimates.') },
              { svg: figWing, alt: altWing,
                text: q('Mỗi loài dế có nhịp gáy riêng; nóng quá sức chịu thì dế cũng yếu đi.', 'Each cricket species has its own pace; heat beyond its limit weakens it too.') }
            ]
          },
          { type: 'callout', kind: 'myth', text: q('Dế gáy là để gọi mưa? Không: nhịp gáy thay đổi chủ yếu theo nhiệt độ quanh nó, không dự báo mưa.', 'Do crickets chirp to call rain? No: their pace mainly follows nearby temperature rather than predicting rain.') },
          {
            type: 'check',
            question: mc('b8dy-c2', 'real-world',
              q('Giả sử nhóm con muốn dùng tiếng dế để đoán nhiệt độ góc vườn. Cách đếm nào hợp nhất?',
                'Suppose your group wants to use cricket chirps to estimate the temperature in a garden corner. Which counting plan fits best?'),
              [
                [q('Chọn một con dế gáy đều, đếm vài lần, mỗi lần một phút, rồi lấy số trung bình', 'Pick one steady cricket, count several full-minute trials, then take the average'),
                  q('Đếm một con trong trọn một phút và lặp lại nhiều lần giúp giảm sai số và tránh lẫn loài khác.', 'Counting one cricket for full minutes across several trials cuts error and avoids mixing species.'), true],
                [q('Đếm chung tiếng gáy của mọi con dế trong vườn cùng một lúc để có được nhiều tiếng hơn', 'Count every cricket chirping across the whole garden at once to get more chirps'),
                  q('Đếm gộp nhiều con cùng lúc thì số đếm phụ thuộc nhiệt độ hay phụ thuộc số lượng dế?', 'If you count many crickets together, does the total show temperature or how many crickets there are?')],
                [q('Chỉ đếm đúng năm giây một lần duy nhất rồi nhân lên cho thật nhanh gọn', 'Count for just five seconds once and multiply up to finish as fast as possible'),
                  q('Đếm có năm giây mà lệch một tiếng thôi thì khi nhân lên một phút sai số lớn cỡ nào?', 'In a five-second count, being off by just one chirp multiplies into how big an error per minute?')],
                [q('Mỗi bạn trong nhóm chọn đếm một loài dế khác nhau ngoài vườn rồi cộng lại', 'Have each teammate count a different cricket species in the garden and add them'),
                  q('Mỗi loài dế có nhịp gáy riêng — gộp nhiều loài khác nhau có ra con số đáng tin không?', 'Each species has its own chirp rate—can combining different species give a reliable estimate?')]
              ],
              q('Cần theo dõi một con dế gáy đều (cùng một loài), đếm đủ một phút trong nhiều lần rồi lấy trung bình để giảm sai số ngẫu nhiên.',
                'Follow one steady cricket (one species), count full minutes across several trials, and average them to reduce random counting error.'),
              { svg: figC2, alt: q('Sân đêm có một con dế đang gáy trên cỏ, hỏi cách đếm nào cho kết quả gần đúng nhất.', 'Night yard with one cricket chirping on grass, asking which counting plan is most accurate.') })
          },
          { type: 'callout', kind: 'warning', text: q('Đêm không tự ra bụi rậm hay lật gạch đá tìm dế vì có thể gặp rắn, rết; ngồi ở hiên hay sân sáng cùng người lớn mà nghe.', 'Never enter bushes or lift stones at night due to snakes or centipedes; listen from a lit porch with an adult.') }
        ]
      },

      summary: {
        figure: { svg: figSummary, alt: q('Tóm tắt bốn ý: cọ hai cánh, thân theo khí, ấm thì nhanh, mát thì chậm.', 'Summary of four points: wings rub, body follows air, warm fast, cool slow.') },
        keyPoints: [
          { svg: figWing, alt: altWing, text: q('Chỉ dế trống gáy bằng cách cọ hai cánh trước có hàng gờ.', 'Only male crickets chirp by rubbing two ridged forewings together.') },
          { svg: figBody, alt: altBody, text: q('Thân dế không tự giữ ấm đều mà đổi theo nhiệt độ khí.', 'A cricket’s body temperature follows the surrounding air.') },
          { svg: figMuscle, alt: altMuscle, text: q('Trong khoảng chịu được, trời ấm làm cơ cánh kéo nhanh hơn.', 'Within its livable range, warmer air speeds wing muscles up.') },
          { svg: figRealNum, alt: q('Số đo ở loài dế cây Mỹ: 9,5 độ C chừng 46, 23,5 độ C chừng 144 tiếng/phút.', 'US tree cricket: ~46 chirps/min at 9.5 °C, ~144 at 23.5 °C.'), text: q('Mỗi loài dế có nhịp riêng nên chỉ đoán được gần đúng.', 'Each species has its own rate, giving only an estimate.') }
        ],
        links: [
          { lesson: 'b8-ecological-factors', note: q('Nối Nhân tố sinh thái: nhiệt độ là nhân tố vô sinh có giới hạn chịu đựng.', 'Links to Ecological factors: temperature is an abiotic factor with tolerance limits.') },
          { lesson: 'b8-environment', note: q('Nối Môi trường sống: điều kiện nơi ở tác động trực tiếp tới hoạt động sinh vật.', 'Links to Environment: habitat conditions directly shape animal activity.') }
        ]
      },

      practice: {
        questions: [
          mc('b8dy-p1', 'connect',
            q('Nối Nhân tố sinh thái: giả sử đêm 8 °C dế trong lồng im hẳn nhưng vẫn bò, trưa sau ấm lên lại gáy. Điều đó nói gì về mốc 8 °C?',
              'Link to Ecological factors: suppose at 8 °C a caged cricket goes quiet yet still crawls, then chirps again when noon warms up. What does this say about 8 °C?'),
            [
              [q('Mốc 8 °C đã nằm ngoài giới hạn sinh thái, vì con dế im hẳn không gáy nữa', '8 °C is already outside its ecological limits, since the cricket falls silent'),
                q('Ngoài giới hạn sinh thái thì sinh vật không sống nổi. Đêm 8 °C con dế ra sao?', 'Outside its limits a living thing cannot survive. How was the cricket on the 8 °C night?')],
              [q('Mốc 8 °C là khoảng thuận lợi nhất nên con dế giữ sức để chờ tới trưa mới gáy', '8 °C is its most favourable range so it saves energy until noon to chirp'),
                q('Nếu là khoảng thuận lợi nhất để hoạt động thì dế có phải im bặt không gáy nổi không?', 'If 8 °C were its most favourable range, would it stop chirping altogether?')],
              [q('Nhiệt độ không phải nhân tố sinh thái ảnh hưởng tới việc gáy của con dế này', 'Temperature is not an ecological factor affecting this cricket’s chirping'),
                q('Vì sao lạnh 8 °C thì nó im hẳn còn trưa ấm lên nó lại gáy trở lại?', 'Why did it stop at 8 °C and start again once midday warmed up?')],
              [q('Mốc 8 °C còn trong giới hạn sống nhưng đã ra khỏi khoảng thuận lợi để gáy', '8 °C is still within its survival limit yet outside its chirping range'),
                q('Dế vẫn sống và bò được ở 8 °C, nhưng lạnh quá mức thuận lợi để co cơ gáy.', 'It survives and crawls at 8 °C, yet that is too cool for its chirping range.'), true]
            ],
            q('Ở 8 °C dế vẫn bò và trưa ấm lại gáy, chứng tỏ 8 °C vẫn nằm trong giới hạn sinh thái (giới hạn sống) của nó, nhưng đã ra khỏi khoảng nhiệt độ thuận lợi cho việc gáy.',
              'Crawling at 8 °C and chirping again at noon shows 8 °C stays inside its survival limit, yet falls outside the favourable temperature range for chirping.'),
            { svg: figP1, alt: q('Trái: đêm 8 độ C dế im nhưng bò; phải: trưa ấm dế gáy lại, hỏi mốc 8 độ C nằm ở đâu.', 'Left: 8 °C quiet yet crawling; right: warm noon chirping again, asking where 8 °C lies.') }),
          mc('b8dy-p2', 'find-error',
            q('Bạn Lâm nói: "Vậy tối nay mình đếm tiếng mèo nhà mình kêu là cũng đoán được nhiệt độ phòng!". Lâm nhầm ở chỗ nào?',
              'Lam says: "Then tonight I can count my pet cat’s meows to tell the room temperature!" Where is Lam wrong?'),
            [
              [q('Tiếng mèo kêu quá nhỏ nên người ngồi trong phòng không thể đếm đủ từng tiếng', 'A cat’s meows are too quiet for anyone in the room to count accurately'),
                q('Mèo kêu đâu có nhỏ — điểm khác căn bản giữa thân nhiệt mèo với thân nhiệt dế là gì?', 'Cats are loud enough—what is the key body-temperature difference between a cat and a cricket?')],
              [q('Mèo chỉ kêu vào ban ngày chứ không bao giờ kêu vào ban đêm như loài dế', 'Cats only meow during daytime and never make sounds at night like crickets'),
                q('Mèo vẫn kêu ban đêm; vì sao nhịp kêu của mèo không tăng giảm đều theo nhiệt độ phòng?', 'Cats can meow at night—why doesn’t a cat’s meow rate track room temperature?')],
              [q('Mèo tự giữ thân ấm ổn định nên nhịp kêu không đổi đều theo nhiệt độ quanh phòng', 'Cats keep a steady warm body temperature, so meows do not track room heat'),
                q('Thân mèo tự giữ ấm đều, không ấm mát theo không khí như dế, nên tiếng kêu không báo nhiệt độ.', 'A cat keeps steady body warmth instead of following room air, so meows cannot gauge temperature.'), true],
              [q('Tiếng mèo dài ngắn khác nhau, nên phải đo độ dài chứ đừng đếm số tiếng', 'Meows vary in length, so time how long each one lasts instead of counting'),
                q('Đo độ dài thì con số ấy có đổi theo nhiệt độ phòng không? Vì sao?', 'Would that length change with room temperature? Why or why not?')]
            ],
            q('Mèo là thú có khả năng tự giữ nhiệt độ cơ thể ổn định, không ấm mát theo không khí như dế. Ngoài ra mèo kêu theo nhu cầu (đói, gọi chủ) chứ không đều theo nhiệt độ phòng.',
              'Cats regulate a steady body temperature instead of warming and cooling with room air like crickets, and they meow for needs rather than at a temperature-driven pace.'),
            { svg: figP2, alt: q('Khung ghi lời bạn Lâm nói đếm tiếng mèo kêu đoán nhiệt độ, hỏi Lâm nhầm ở đâu.', 'Frame quoting Lam saying counting cat meows tells temperature, asking where Lam is wrong.') }),
          mc('b8dy-p3', 'what-if',
            q('Giả sử bưng lồng dế từ sân 19 °C vào phòng 27 °C. Phút đầu tiên và nửa giờ sau, số tiếng gáy thế nào, vì sao?',
              'Suppose you carry a cricket cage from a 19 °C yard into a 27 °C room. How does its chirp count look in the first minute versus half an hour later, and why?'),
            [
              [q('Ngay phút đầu đã tăng vọt tối đa rồi nửa giờ sau lại tụt xuống như ngoài sân', 'It jumps to maximum in the first minute and then drops back to the yard rate'),
                q('Thân dế có kịp ấm lên ngay lập tức trong phút đầu không, và ở phòng 27 °C sao lại tụt xuống?', 'Can the cricket warm up instantly in minute one, and why would it drop in a 27 °C room?')],
              [q('Phút đầu còn chậm như ngoài sân, nửa giờ sau nhanh hẳn vì thân dế cần thời gian ấm', 'Near yard pace in minute one, much faster half an hour later as it warms up'),
                q('Thân dế cần thời gian mới ấm lên theo phòng 27 °C, nên nửa giờ sau nhịp gáy mới tăng rõ.', 'The cricket’s body takes time to warm to 27 °C, so chirps speed up half an hour later.'), true],
              [q('Cả phút đầu lẫn nửa giờ sau đều giữ nguyên nhịp ngoài sân vì con dế đã quen với mức 19 °C', 'Both minute one and half an hour later stay at the yard rate because it is used to 19 °C'),
                q('Để lâu nửa giờ trong phòng 27 °C thì nhiệt độ thân con dế có giữ mãi ở 19 °C không?', 'After half an hour in a 27 °C room, will the cricket’s body stay at 19 °C?')],
              [q('Phút đầu gáy rất nhanh rồi nửa giờ sau im hẳn vì phòng 27 °C đã quá nóng với dế', 'It chirps very fast at first, then goes silent by half an hour as 27 °C is too hot'),
                q('Đêm hè ngoài sân cũng có lúc 27 °C. Lúc ấy dế gáy ran hay im?', 'Summer nights outside can reach 27 °C too. Are crickets loud or silent then?')]
            ],
            q('Phút đầu thân dế chưa kịp ấm lên nên nhịp gáy vẫn chậm gần như ngoài sân 19 °C. Sau nửa giờ, thân dế đã ấm theo phòng 27 °C nên cơ cánh chạy nhanh hơn và tiếng gáy tăng rõ.',
              'In minute one its body has not yet warmed up, so chirps stay near the 19 °C pace. Half an hour later its body has warmed to 27 °C, speeding up wing muscles and chirps.'),
            { svg: figP3, alt: q('Mũi tên từ sân đêm 19 độ C sang phòng ấm 27 độ C, hỏi phút đầu và nửa giờ sau ra sao.', 'Arrow from 19 °C night yard to 27 °C warm room, asking about minute one versus 30 min later.') }),
          {
            id: 'b8dy-p4', type: 'numeric', kind: 'compute',
            prompt: q(
              'Giả sử một loài dế ở 20 °C gáy 60 tiếng mỗi phút, cứ ấm thêm 1 °C thì thêm 4 tiếng. Con đếm được 23 tiếng trong 15 giây. Không khí chỗ nó bao nhiêu độ C?',
              'Suppose a cricket species chirps 60 times/min at 20 °C and adds 4 chirps/min for each extra 1 °C. You count 23 chirps in 15 seconds. What is the air temperature there in °C?'
            ),
            figure: { svg: figP4, alt: q('Khung ghi 20 độ C là 60 tiếng/phút, tăng 1 độ C thêm 4 tiếng; đếm 23 tiếng trong 15 giây, hỏi nhiệt độ.', 'Box showing 60 chirps/min at 20 °C, +4 per °C, 23 chirps in 15 s, asking temperature.') },
            answer: 28, tolerance: 0, unit: q('độ C', '°C'),
            commonErrors: [
              { value: 8, feedback: q('Đó mới là số độ C ấm thêm so với mốc 20 °C; con đã cộng vào 20 °C chưa?', 'That is only the extra degrees above 20 °C—have you added it to 20 °C?') },
              { value: 52, feedback: q('Con lấy 32 cộng thẳng với 20 rồi; mỗi 1 °C thêm 4 tiếng nên phải chia 32 cho 4 trước nhé?', 'You added 32 straight to 20; since each 1 °C adds 4 chirps, divide 32 by 4 first?') },
              { value: 43, feedback: q('23 là số tiếng trong 15 giây chứ không phải độ C; con đổi sang 1 phút rồi trừ 60 trước nhé?', '23 is chirps in 15 s, not degrees; convert to 1 minute and subtract 60 first?') }
            ],
            wrongFeedback: q('Kiểm lại từng bước: đổi 23 tiếng trong 15 giây sang 1 phút -> trừ mốc 60 -> chia cho 4 -> cộng vào 20 °C nhé?', 'Recheck step by step: convert 23 chirps in 15 s to 1 minute -> subtract 60 -> divide by 4 -> add to 20 °C?'),
            hint: q('Một phút gấp mấy lần 15 giây? Từ số tiếng mỗi phút, tìm phần vượt 60 rồi chia cho 4 để ra số độ ấm thêm nhé?', 'How many 15 s intervals make 1 minute? Subtract 60 from the per-minute count and divide by 4 for extra degrees?'),
            explain: q('Trong 1 phút dế gáy 23 × 4 = 92 tiếng, nhiều hơn mốc 20 °C là 92 − 60 = 32 tiếng. Vì mỗi 1 °C thêm 4 tiếng nên ấm thêm 32 : 4 = 8 °C; nhiệt độ là 20 + 8 = 28 °C.',
              'Per minute it chirps 23 × 4 = 92 times, which is 92 − 60 = 32 above 20 °C. At 4 chirps per °C that is 32 : 4 = 8 °C warmer, giving 20 + 8 = 28 °C.')
          },
          {
            id: 'b8dy-p5', type: 'order', kind: 'explain',
            prompt: q(
              'Con xếp đúng 5 chặng từ lúc không khí quanh dế ấm lên tới khi người nghe đếm được nhiều tiếng hơn.',
              'Put the 5 stages from the air warming up to a listener counting more chirps in order.'
            ),
            figure: { svg: figP5, alt: q('Năm ô số trống đánh số 1, 2, 3, 4, 5 nối bằng mũi tên cho câu sắp xếp năm chặng.', 'Five empty numbered boxes 1 to 5 linked by arrows for ordering five stages.') },
            items: [
              { text: q('Không khí quanh con dế ấm lên', 'The air around the cricket warms up') },
              { text: q('Thân con dế ấm dần lên theo không khí', 'The cricket’s body warms up with the air') },
              { text: q('Phản ứng hoá học trong cơ chạy nhanh hơn', 'Chemical reactions inside its muscles run faster') },
              { text: q('Hai cánh trước cọ vào nhau nhanh hơn', 'Its two forewings rub together faster') },
              { text: q('Người ngồi nghe đếm được nhiều tiếng hơn', 'The listener counts more chirps per minute') }
            ],
            wrongFeedback: q('Chưa đúng trình tự. Con tìm xem chặng nào phải xảy ra rồi thì chặng kia mới bắt đầu được?', 'Not the right order yet. Which stage must happen before another can begin?'),
            hint: q('Thử lấy từng cặp thẻ mà hỏi: việc nào là nguyên nhân, việc nào là kết quả?', 'Take the cards in pairs and ask: which one is the cause and which is the result?') ,
            explain: q('Không khí ấm lên -> thân dế ấm theo -> phản ứng trong cơ chạy nhanh hơn -> hai cánh cọ nhanh hơn -> người nghe đếm được nhiều tiếng hơn.',
              'Air warms -> body warms -> muscle reactions speed up -> forewings rub faster -> listener counts more chirps.')
          },
          mc('b8dy-p6', 'real-world',
            q('Bảng bốn chỗ ngồi nghe giả sử: nhóm cần lệch nhiệt kế không quá 1,2 °C và không quá 3 con gáy chen nhau. Chọn chỗ nào?',
              'Table of four supposed listening spots: the group needs thermometer difference at most 1.2 °C and at most 3 crickets overlapping. Which spot fits?'),
            [
              [q('Chỗ A, vì nhiệt kế chỉ lệch 0,5 °C là nhỏ nhất bảng', 'Spot A, with a 0.5 °C difference, the smallest shown'),
                q('Chỗ A lệch 0,5 °C rất nhỏ, nhưng có tới 9 con gáy chen nhau có đạt mức không quá 3 con không?', 'Spot A is only 0.5 °C off, yet do 9 overlapping crickets stay at or under 3?')],
              [q('Chỗ B, vì chỉ có đúng 1 con gáy rất dễ đếm riêng', 'Spot B, with only 1 cricket, easiest to count alone'),
                q('Chỗ B chỉ có 1 con dễ nghe, nhưng nhiệt kế lệch tới 4,0 °C có đạt mức không quá 1,2 °C không?', 'Spot B has 1 cricket, yet does a 4.0 °C difference stay at or under 1.2 °C?')],
              [q('Chỗ C, lệch 0,8 °C và có 2 con gáy, đạt cả hai mức', 'Spot C, 0.8 °C off with 2 crickets, meeting both limits'),
                q('Chỗ C đạt đồng thời hai điều kiện: lệch 0,8 °C (≤ 1,2 °C) và 2 con gáy (≤ 3).', 'Spot C meets both limits: 0.8 °C off (≤ 1.2 °C) and 2 crickets (≤ 3).'), true],
              [q('Chỗ D, lệch 2,5 °C và có 5 con gáy ở mức trung bình', 'Spot D, 2.5 °C off with 5 crickets in the middle range'),
                q('So 2,5 °C với mốc 1,2 °C và 5 con với mốc 3 con xem chỗ D có đạt điều kiện nào không?', 'Compare 2.5 °C against 1.2 °C and 5 against 3—does Spot D meet either limit?')]
            ],
            q('Chỉ chỗ C đạt cả hai điều kiện: lệch 0,8 °C (≤ 1,2 °C) và 2 con gáy (≤ 3). Chỗ A quá nhiều con (9), chỗ B lệch nhiệt quá lớn (4,0 °C), chỗ D trượt cả hai.',
              'Only Spot C meets both limits: 0.8 °C (≤ 1.2 °C) and 2 crickets (≤ 3). A has too many crickets (9), B has too large a temperature gap (4.0 °C), and D fails both.'),
            { svg: figP6, alt: q('Bảng bốn chỗ ngồi nghe giả sử: A 0,5 và 9; B 4,0 và 1; C 0,8 và 2; D 2,5 và 5.', 'Table of four supposed spots: A 0.5 and 9; B 4.0 and 1; C 0.8 and 2; D 2.5 and 5.') })
        ]
      },

      apply: {
        intro: q(
          'Ba tình huống giả sử về hai chỗ ngồi nghe, phép thử nhiệt độ phòng và câu nói của em nhỏ.',
          'Three supposed cases on two listening spots, a room-temperature test, and a sibling’s remark.'
        ),
        questions: [
          mc('b8dy-a1', 'real-world',
            q('Giả sử cùng tối, cùng loài, Tí đếm ở bờ ao được 96 tiếng/phút, Na đếm ở khe tường gạch phơi nắng cả ngày được 132. Nghi gì trước và kiểm sao?',
              'Suppose on the same night for one species, Ti counts 96 chirps/min by a pond while Na counts 132 in a sun-baked brick wall crevice. What to suspect and test?'),
            [
              [q('Nghi hai chỗ ấm khác nhau chứ không do người đếm; đặt nhiệt kế sát hai chỗ rồi đổi chỗ đếm lại', 'Suspect the two spots differ in warmth rather than counters; put thermometers at both and swap spots'),
                q('Đo nhiệt độ sát chỗ dế nằm và đổi người đếm giúp kiểm đúng nguyên nhân là nhiệt độ vi khí hậu.', 'Measuring right at each spot and swapping counters cleanly tests the local temperature difference.'), true],
              [q('Nghi Na đếm nhanh hơn Tí; hai bạn cùng ngồi ở khe tường đếm lại một lượt, thấy số gần nhau là xong', 'Suspect Na counts faster than Ti; both recount together at the wall and stop once their numbers agree'),
                q('Hai bạn đếm khớp nhau ở khe tường rồi, vậy vì sao bờ ao vẫn ít tiếng hơn?', 'They now agree at the wall, so why does the pond spot still give fewer chirps?')],
              [q('Nghi con dế bờ ao già nên gáy thưa; tối mai tìm một con khác cũng ở bờ ao mà đếm lại', 'Suspect the pond cricket is old and slow; tomorrow find another one by the pond and count again'),
                q('Con mới vẫn nằm ở bờ ao. Nó cũng gáy thưa thì con biết thêm được gì?', 'The new one still sits by the pond. If it is slow too, what have you learned?')],
              [q('Nghi mặt ao làm tiếng nhỏ đi; đặt máy ghi âm gần con dế bờ ao rồi đếm lại trên bản ghi', 'Suspect the pond softens the sound; put a recorder near that cricket and count again'),
                q('Nghe nhỏ đi thì số tiếng trong một phút có bớt đi không?', 'If a sound is softer, are there fewer chirps in a minute?')]
            ],
            q('Nên nghi chỗ hai con dế nằm ấm khác nhau (khe tường gạch phơi nắng toả nhiệt ấm hơn bờ ao) chứ không phải do người đếm. Kiểm bằng cách đặt nhiệt kế sát hai chỗ rồi hai bạn đổi chỗ đếm lại.',
              'Suspect the two micro-spots differ in warmth (sun-baked brick stays warmer than a pond edge) rather than counting error. Place thermometers right at both spots and swap counters.'),
            { svg: figA1, alt: q('Trái: dế ở bờ ao 96; phải: dế ở khe tường gạch đỏ nâu 132, hỏi nghi gì và kiểm sao.', 'Left: pond cricket 96; right: brick-wall cricket 132, asking what to suspect and test.') }),
          mc('b8dy-a2', 'real-world',
            q('Giả sử nhóm muốn biết nhiệt độ ảnh hưởng số tiếng gáy ra sao. Bày thử sao cho công bằng?',
              'Suppose a group wants to test how temperature affects cricket chirp rate. How should they run a fair test?'),
            [
              [q('Đo một con dế ngoài sân lúc trời mát rồi đo một loài dế khác trong phòng ấm rồi so sánh', 'Count one cricket outdoors when cool, then count a different species in a warm room'),
                q('Đổi cùng lúc cả loài dế lẫn chỗ đo thì không biết nhịp gáy khác nhau do loài hay do nhiệt độ.', 'Changing species and location together hides whether species or temperature caused the difference.')],
              [q('Mỗi mức nhiệt độ dùng đúng một con dế, đếm một lần trong mười giây cho khỏi mất thời gian', 'Use just one cricket at each temperature and count once for ten seconds to save time'),
                q('Chỉ một con, mười giây: lỡ con ấy gáy khác thường hay đếm lệch một tiếng thì sao?', 'One cricket, ten seconds: what if it is an odd one, or you miss a chirp?')],
              [q('Đổi nhiệt độ phòng rồi đếm ngay lập tức trong giây đầu tiên mà không chờ thân dế ổn định', 'Change the room temperature and count in the very first second without waiting to settle'),
                q('Thân dế cần thời gian ấm hoặc mát theo phòng; đếm ngay lập tức có phản ánh đúng mức nhiệt mới không?', 'A cricket’s body needs time to match the room; counting immediately misses the new temperature.')],
              [q('Dế trống cùng loài, cùng lồng, cùng giờ, chờ như nhau; chỉ đổi nhiệt độ vừa sức dế; nhiều con, đếm nhiều lần', 'Males of one species, same cage, hour and wait; vary only temperature, within safe limits; many crickets'),
                q('Giữ cố định loài, lồng, giờ và thời gian chờ, chỉ đổi nhiệt trong giới hạn chịu được trên nhiều con là công bằng.', 'Holding species, cage, hour and wait fixed while testing safe temperatures on many crickets is fair.'), true]
            ],
            q('Cách thử công bằng là dùng dế trống cùng loài, cùng loại lồng, cùng giờ tối và chờ ổn định như nhau; chỉ đổi nhiệt độ phòng trong khoảng dế chịu được; mỗi mức thử nhiều con và đếm nhiều lần.',
              'A fair test uses male crickets of one species, identical cages, same evening hour and settling time, varies only safe room temperatures, and counts multiple crickets repeatedly.'),
            { svg: figA2, alt: q('Hai khung trung tính mức A và mức B đều có con dế bên trong, hỏi bày thử công bằng sao.', 'Two neutral frames level A and level B each with a cricket inside, asking how to test fairly.') }),
          {
            id: 'b8dy-a3', type: 'open', kind: 'explain',
            prompt: q(
              'Em nhỏ nói: "Con dế gáy là để báo cho mình biết trời đang nóng hay lạnh!". Con giải thích lại cho em thế nào?',
              'A younger sibling says: "Crickets chirp to let us know whether the weather is hot or cold!" How do you explain?'
            ),
            figure: { svg: figA3, alt: q('Khung trung tính ghi lời em nhỏ nói dế gáy để báo trời nóng, hỏi con giải thích sao.', 'Neutral frame quoting sibling saying crickets chirp to tell us it is warm, asking how you explain.') },
            points: [
              q('Dế trống gáy là để gọi dế cái và giữ chỗ, không phải để báo thời tiết cho người.', 'Male crickets chirp to call mates and hold territory, not to report weather to us.'),
              q('Thân dế ấm hay mát theo không khí xung quanh nên nhịp cơ kéo cánh tự nhanh hay chậm.', 'Its body follows air temperature, so wing muscles automatically speed up or slow down.'),
              q('Người nghe chỉ dựa vào sự thay đổi nhịp đó để ước lượng nhiệt độ gần đúng.', 'Listeners simply use that pace change to estimate the nearby temperature roughly.')
            ],
            model: q(
              'Dế trống gáy là để gọi dế cái và giữ chỗ ở chứ không phải để báo thời tiết cho mình đâu. Chỉ vì thân dế ấm hay mát theo không khí nên cơ kéo cánh tự chạy nhanh khi ấm và chậm khi mát; mình nghe nhịp đó rồi đoán gần đúng nhiệt độ thôi.',
              'Male crickets chirp to call females and claim a spot, not to report weather to us. Because their bodies warm and cool with the air, their wing muscles simply run faster when warm and slower when cool, letting us estimate the temperature.'
            ),
            explain: q('Câu trả lời cần nêu rõ: mục đích dế gáy là gọi bạn và giữ chỗ; nhịp nhanh chậm chỉ là hệ quả tự nhiên do thân dế ấm hay mát theo không khí.',
              'A clear answer notes that chirping attracts mates and defends a spot, while faster or slower pacing is just a natural result of body temperature following the air.')
          }
        ],
        mission: q(
          'Nhiệm vụ ở nhà: tối nay ngồi ở hiên sáng cùng người lớn nghe dế (hoặc mở một đoạn ghi âm tiếng dế), đếm một phút, làm ba lần; ghi cùng nhiệt độ trong bản tin thời tiết; viết 2 câu nói vì sao đêm khác số tiếng có thể khác.',
          'At-home task: tonight sit on a lit porch with an adult to hear crickets (or play a cricket recording), count one full minute three times, record the weather report temperature, and write 2 sentences on why another night’s count could differ.'
        )
      },

      review: {
        cards: [
          { id: 'b8dy-r1', front: q('Con dế nào gáy và nó tạo ra tiếng gáy bằng bộ phận nào?', 'Which crickets chirp and which body part makes the sound?'),
            back: q('Chỉ dế trống gáy; nó dựng hai cánh trước lên rồi cọ hàng gờ nhỏ trên cánh vào nhau để phát ra tiếng.', 'Only male crickets chirp, raising their two forewings and rubbing a comb-like ridge against the other wing.') },
          { id: 'b8dy-r2', front: q('Vì sao trời ấm dế gáy nhanh hơn trời mát trong khoảng chịu được?', 'Why do crickets chirp faster in warm air than cool air within their livable range?'),
            back: q('Thân dế ấm hay mát theo không khí; khi ấm hơn, các phản ứng hoá học trong cơ chạy nhanh hơn nên hai cánh cọ nhanh hơn.', 'Their body temperature follows the air; warmer air speeds up chemical reactions in wing muscles, making wings rub faster.') },
          { id: 'b8dy-r3', front: q('Vì sao không thể dùng cùng một công thức đếm tiếng dế cho mọi loài dế để biết chính xác nhiệt độ?', 'Why can’t one single chirp formula give exact temperatures for every cricket species?'),
            back: q('Mỗi loài dế có nhịp gáy riêng và từng cá thể cũng lệch nhau, nên tiếng dế chỉ giúp đoán gần đúng nhiệt độ ngay chỗ nó ngồi.', 'Each species has its own chirp rate and individuals vary, so chirps only give an approximate local temperature.') },
          { id: 'b8dy-r4', front: q('Muốn đếm tiếng dế ngoài vườn cho đáng tin thì cần làm thế nào?', 'How should you count garden cricket chirps to get a reliable estimate?'),
            back: q('Chọn một con dế gáy đều (một loài), đếm đủ một phút trong vài lần rồi lấy số trung bình ở chỗ không quá nhiều con chen nhau.', 'Pick one steady cricket (one species), count full minutes across several trials, and average them where few others overlap.') },
          { id: 'b8dy-r5', front: q('Cần giữ quy tắc an toàn nào khi nghe dế vào buổi tối?', 'What safety rule should you follow when listening to crickets at night?'),
            back: q('Không tự ra bụi rậm hay lật gạch đá tìm dế vì có thể gặp rắn, rết; chỉ ngồi ở hiên hoặc sân sáng cùng người lớn mà nghe.', 'Never enter bushes or lift stones at night due to snakes or centipedes; listen from a lit porch or yard with an adult.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
