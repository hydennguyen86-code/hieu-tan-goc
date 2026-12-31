/* Lesson: p8-soft-tyre — Bánh xe non hơi: sao bẹt ra và đạp nặng? /
 * Soft bike tyre: why does it spread and feel heavy?
 * Bài mở rộng phần Áp suất (KHTN 8).
 *
 * Kĩ năng đo:
 * - p8-nt-why: p8nt-c1 p8nt-p1 p8nt-p2 p8nt-p3 p8nt-a1
 * - p8-nt-act: p8nt-c2 p8nt-p4 p8nt-p5 p8nt-p6 p8nt-a2 p8nt-a3
 *
 * Nguồn tham khảo (đọc/xem ngày 2026-12-31; mục [trích] chỉ đọc đoạn trích đã kiểm chứng):
 * - Dressel & Sadauckas (2020), Applied Sciences 10(9), 3156, https://www.mdpi.com/2076-3417/10/9/3156 [trích]:
 *   cơ chế biến dạng vỏ xe đạp khi lăn và tổn hao năng lượng.
 * - Grappe et al. (1999), Ergonomics, https://www.researchgate.net/publication/233116413_Influence_of_tyre_pressure_and_vertical_load_on_coefficient_of_rolling_resistance_and_simulated_cycling_performance [trích]:
 *   số đo thật: tăng áp suất 1,5 bar -> 6 bar làm hệ số cản lăn giảm 0,0101 -> 0,0050 (gần một nửa);
 *   tại 300 kPa là 0,0069; thêm 15 kg làm tăng 11,4%; 1 bar xấp xỉ 10 N/cm².
 * - Dijkman, TU Delft, https://resolver.tudelft.nl/7d45c36f-5df4-46bf-a526-b3f28a4a9fab [trích]:
 *   cơ học vỏ bánh xe đạp và diện tích tiếp xúc mặt đường.
 * - BreakingThingsDown, https://www.youtube.com/watch?v=YZm0a3S3iZU [xem, tiếng Anh]:
 *   vì sao bánh xe non hơi bẹt rộng và bẻ cong vỏ làm đạp nặng hơn.
 * - Video hướng dẫn kiểm tra áp suất bánh xe, https://www.youtube.com/watch?v=NXBywH_kNHo [xem, tiếng Việt]:
 *   cách đọc thông số áp suất trên hông vỏ và đo bằng đồng hồ.
 *
 * Quy ước số liệu: mọi số trong câu hỏi, bảng 4 bánh xe và Phòng thử (trừ số đo thật Grappe 1999) đều là giả sử (ghi rõ trên màn hình);
 * kiểu mòn vỏ ở trò 2 là kiến thức thợ sửa xe hay dùng, chưa có nguồn đo riêng. */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card;

  var INK = '#0f172a', RED = '#dc2626', BLUE = '#1d4ed8', GREEN = '#15803d',
    AMBER = '#ea580c', LINE = '#334155', SLATE = '#64748b',
    ROAD = '#a16207', ROAD_BG = '#fef3c7', AIR = '#2563eb', TYRE = '#1e293b';

  function nbVi(s) {
    return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')
      .replace(/(\d) (bar|kPa|cm²|mm|N|kg|vòng|câu|lần|tuần|nhát)(?![a-zà-ỹ²³])/g, '$1\u00a0$2');
  }
  function nbEn(s) {
    return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')
      .replace(/(\d) (bar|kPa|cm²|mm|N|kg|spins?|turns?|cases?|runs?|weeks?|strokes?)(?![a-z²³])/g, '$1\u00a0$2');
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
  function path(d, stroke, sw, fill, extra) {
    return '<path d="' + d + '" fill="' + (fill || 'none') + '" stroke="' + (stroke || LINE) + '" stroke-width="' + (sw || 2) + '"' + (extra || '') + '/>';
  }
  function circ(cx, cy, r, fill, stroke, sw) {
    return '<circle cx="' + cx + '" cy="' + cy + '" r="' + r + '" fill="' + fill + '"' +
      (stroke ? ' stroke="' + stroke + '" stroke-width="' + (sw || 1.6) + '"' : '') + '/>';
  }
  function go(x1, y1, x2, y2, c, w) { return S.arrow(x1, y1, x2, y2, c || BLUE, w || 3.4); }

  function wheel(cx, cy, r, flat, dots, soft) {
    var s = '';
    var spokes = [[0, -1], [0.86, -0.5], [0.86, 0.5], [0, 1], [-0.86, 0.5], [-0.86, -0.5]];
    spokes.forEach(function (v) {
      s += path('M' + cx + ',' + cy + ' L' + (cx + v[0] * (r - 11)).toFixed(1) + ',' + (cy + v[1] * (r - 11)).toFixed(1), '#94a3b8', 1.2);
    });
    s += circ(cx, cy, r - 10, 'none', SLATE, 2.8) + circ(cx, cy, 3.5, SLATE);
    if (soft) {
      s += path('M' + (cx - flat) + ',' + (cy + r - 3) +
        ' L' + (cx + flat) + ',' + (cy + r - 3) +
        ' A' + r + ',' + r + ' 0 1,0 ' + (cx - flat) + ',' + (cy + r - 3) + ' Z', TYRE, 6.5, 'none');
    } else {
      s += circ(cx, cy, r - 2, 'none', TYRE, 6.5);
    }
    for (var i = 0; i < dots; i++) {
      var a = (Math.PI * 2 * i) / dots;
      s += circ(cx + Math.cos(a) * (r - 6), cy + Math.sin(a) * (r - 6), 2, AIR);
    }
    s += path('M' + (cx - flat) + ',' + (cy + r - 1) + ' H' + (cx + flat), RED, 4.2);
    return s;
  }

  function gauge(cx, cy, r, angleDeg) {
    var rad = (angleDeg * Math.PI) / 180;
    var x2 = cx + Math.cos(rad) * (r - 5);
    var y2 = cy + Math.sin(rad) * (r - 5);
    return circ(cx, cy, r, '#ffffff', LINE, 2) +
      path('M' + cx + ',' + cy + ' L' + x2.toFixed(1) + ',' + y2.toFixed(1), RED, 2.4) +
      circ(cx, cy, 2.5, INK);
  }

  /* ===== FIGURES ===== */
  var figHook = card(
    rect(12, 14, 180, 108, '#f8fafc', '#cbd5e1', 1.4, 10) +
    rect(208, 14, 180, 108, '#f8fafc', '#cbd5e1', 1.4, 10) +
    path('M22,110 H182 M218,110 H378', ROAD, 3) +
    wheel(102, 76, 33, 24, 4, true) +
    wheel(298, 76, 33, 11, 12, false) +
    lab(200, 150, 'bánh non: sao đạp nặng?', 'soft tyre: why heavy?', RED, 22) +
    same(200, 196, '?', RED, 26),
    220
  );

  var figPatch = card(
    rect(12, 14, 180, 110, '#f8fafc', '#cbd5e1', 1.4, 10) +
    rect(208, 14, 180, 110, '#f8fafc', '#cbd5e1', 1.4, 10) +
    path('M22,112 H182 M218,112 H378', ROAD, 3) +
    wheel(102, 78, 33, 24, 4, true) +
    wheel(298, 78, 33, 11, 12, false) +
    go(102, 18, 102, 42, RED, 2.8) +
    go(298, 18, 298, 42, RED, 2.8) +
    lab(200, 154, 'áp suất thấp → bẹt rộng', 'low pressure → wider', RED, 22),
    194
  );

  var figFlex = card(
    rect(14, 14, 372, 108, '#f8fafc', '#cbd5e1', 1.4, 10) +
    path('M26,110 H374', ROAD, 3) +
    wheel(132, 76, 33, 24, 5, true) +
    go(186, 76, 232, 76, LINE, 3) +
    rect(252, 18, 114, 96, '#ffedd5', AMBER, 1.8, 10) +
    path('M286,42 Q280,34 286,26 M309,42 Q303,34 309,26 M332,42 Q326,34 332,26', AMBER, 2.2) +
    lab(309, 74, 'nhiệt', 'heat', AMBER, 22) +
    lab(200, 154, 'vỏ bẻ cong → ra nhiệt', 'flexing → loses heat', AMBER, 22),
    194
  );

  var figRealNum = card(
    lab(200, 26, 'Số đo thật (Grappe 1999)', 'Measured (Grappe 1999)', INK, 22) +
    rect(10, 62, 380, 58, '#ffffff', AMBER, 1.8, 10) +
    lab(200, 86, '1,5 bar → cản 0,0101', '1.5 bar → coeff 0.0101', AMBER, 22) +
    rect(10, 132, 380, 58, '#ffffff', BLUE, 1.8, 10) +
    lab(200, 154, '6 bar → cản 0,0050', '6 bar → coeff 0.0050', BLUE, 22),
    208
  );

  var figRear = card(
    rect(14, 14, 372, 108, '#f8fafc', '#cbd5e1', 1.4, 10) +
    path('M26,112 H374', ROAD, 3) +
    path('M130,78 L160,46 L232,46 L262,78 M160,46 L196,78 L232,46 M130,78 H196', SLATE, 4) +
    path('M146,38 H176', INK, 6) + path('M232,46 L228,32 H244', INK, 4) +
    wheel(130, 78, 33, 22, 6, true) +
    wheel(262, 78, 33, 11, 10, false) +
    go(90, 22, 90, 58, RED, 3.4) +
    lab(200, 154, 'bánh sau đỡ nặng hơn', 'rear wheel carries more', RED, 22),
    194
  );

  var figGauge = card(
    rect(14, 14, 372, 108, '#f8fafc', '#cbd5e1', 1.4, 10) +
    wheel(118, 68, 36, 11, 10, false) +
    path('M156,68 H212', SLATE, 3) +
    gauge(248, 68, 28, -40) +
    lab(332, 74, '3–4,5', '3–4.5', BLUE, 22) +
    lab(200, 154, 'đo van theo số hông vỏ', 'gauge vs sidewall', BLUE, 22),
    194
  );

  var figSummary = card(
    rect(14, 14, 372, 104, '#f8fafc', '#cbd5e1', 1.4, 10) +
    path('M24,106 H376', ROAD, 3) +
    wheel(114, 72, 33, 24, 4, true) +
    wheel(286, 72, 33, 11, 12, false) +
    path('M200,126 V226', '#cbd5e1', 2) +
    lab(104, 150, 'hơi đỡ xe', 'air holds up', BLUE, 22) +
    lab(296, 150, 'non: bẹt rộng', 'soft: wide', RED, 22) +
    lab(100, 200, 'sinh nhiệt', 'makes heat', AMBER, 22) +
    lab(296, 200, 'đo đúng mức', 'gauge right', INK, 22),
    240
  );

  var figC1 = card(
    rect(10, 16, 180, 92, '#ffffff', LINE, 1.5, 8) +
    rect(210, 16, 180, 92, '#ffffff', LINE, 1.5, 8) +
    path('M20,96 H180 M220,96 H380', ROAD, 2.6) +
    wheel(100, 66, 28, 22, 4, true) +
    wheel(300, 66, 28, 11, 10, false) +
    lab(100, 134, '2 bar · 20', '2 bar, 20', RED, 22) +
    lab(300, 134, '4 bar · 10', '4 bar, 10', BLUE, 22) +
    lab(200, 180, 'cùng 400 N, sao rộng đôi?', 'same 400 N, why 2×?', RED, 22),
    220
  );

  var figC2 = card(
    rect(10, 16, 180, 96, '#ffffff', LINE, 1.5, 8) +
    rect(210, 16, 180, 96, '#ffffff', LINE, 1.5, 8) +
    wheel(100, 64, 30, 12, 8, false) +
    wheel(300, 64, 30, 12, 8, false) +
    lab(200, 148, 'kiểm bánh có cần bơm', 'check if tyre needs air', BLUE, 22) +
    lab(200, 192, 'cách nào đáng tin nhất?', 'which check is best?', RED, 22),
    230
  );

  var figP1 = card(
    rect(10, 16, 180, 92, '#ffffff', LINE, 1.5, 8) +
    rect(210, 16, 180, 92, '#ffffff', LINE, 1.5, 8) +
    rect(20, 82, 160, 20, ROAD_BG, ROAD, 1.4, 4) +
    rect(220, 82, 160, 20, ROAD_BG, ROAD, 1.4, 4) +
    wheel(100, 56, 26, 10, 10, false) +
    wheel(300, 56, 26, 20, 5, true) +
    lab(100, 134, 'đầu: 4 bar', 'start: 4 bar', BLUE, 22) +
    lab(300, 134, 'xả: 2 bar', 'soft: 2 bar', AMBER, 22) +
    lab(200, 180, 'trên cát, sao ít lún hơn?', 'on sand, why less sink?', RED, 22),
    220
  );

  var figP2 = card(
    rect(10, 18, 380, 132, '#ffffff', LINE, 1.8, 12) +
    lab(200, 56, 'Bánh non đè đường nhẹ hơn,', 'Soft tyre presses lighter,', INK, 22) +
    lab(200, 104, 'chạy non cho đỡ hư đường!', 'ride soft to save roads!', INK, 22) +
    lab(200, 186, 'Bạn Tín sai ở chỗ nào?', 'Where is Tin wrong?', RED, 22),
    228
  );

  var figP3 = card(
    rect(10, 16, 180, 92, '#ffffff', LINE, 1.5, 8) +
    rect(210, 16, 180, 92, '#ffffff', LINE, 1.5, 8) +
    path('M20,96 H180 M220,96 H380', ROAD, 2.6) +
    wheel(100, 66, 28, 16, 8, false) +
    wheel(300, 66, 28, 12, 8, false) +
    circ(356, 36, 12, '#fde047', AMBER, 1.6) +
    lab(100, 134, 'sáng mát', 'cool AM', BLUE, 22) +
    lab(300, 134, 'trưa nắng', 'hot noon', AMBER, 22) +
    lab(200, 180, 'chỗ bẹt đổi ra sao?', 'how does patch change?', RED, 22),
    220
  );

  var figP4 = card(
    rect(8, 16, 384, 152, '#f8fafc', LINE, 1.6, 8) +
    lab(200, 54, 'đè 480 N · 4 bar', 'load 480 N · 4 bar', INK, 22) +
    lab(200, 112, '1 bar đỡ 10 N/cm²', '1 bar = 10 N/cm²', BLUE, 22) +
    lab(200, 196, 'chỗ bẹt bao nhiêu cm²?', 'how many cm²?', RED, 22),
    238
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
      ['A', '5,8', '5.8', '3,0', '3.0'],
      ['B', '3,6', '3.6', '0,5', '0.5'],
      ['C', '3,5', '3.5', '2,2', '2.2'],
      ['D', '1,8', '1.8', '0,7', '0.7']
    ];
    var s = lab(56, 28, 'Bánh', 'Tyre', SLATE, 22) +
      lab(180, 28, 'Áp suất', 'Bar', SLATE, 22) +
      lab(318, 28, 'Gai (mm)', 'Tread', SLATE, 22);
    rows.forEach(function (r, i) {
      var y0 = 62 + i * 68;
      s += rect(16, y0, 368, 56, '#ffffff', '#94a3b8', 1.4, 8, ' class="trow" data-tyre="' + r[0] + '"') +
        same(56, y0 + 24, r[0], INK, 22) +
        lab(180, y0 + 24, r[1], r[2], INK, 22) +
        lab(318, y0 + 24, r[3], r[4], INK, 22);
    });
    return card(s + lab(200, 352, '3–4,5 bar và gai ≥ 1,5: ?', '3–4.5 bar & ≥ 1.5 mm: ?', RED, 22), 392);
  })();

  var figA1 = card(
    rect(10, 16, 180, 92, '#ffffff', LINE, 1.5, 8) +
    rect(210, 16, 180, 92, '#ffffff', LINE, 1.5, 8) +
    wheel(100, 62, 28, 10, 10, false) +
    wheel(300, 62, 28, 10, 10, false) +
    lab(100, 134, 'trái: 4 bar', 'left: 4 bar', RED, 22) +
    lab(300, 134, 'phải: 4 bar', 'right: 4 bar', BLUE, 22) +
    lab(200, 180, 'nghi gì và kiểm sao?', 'suspect and test?', RED, 22),
    220
  );

  var figA2 = card(
    rect(14, 18, 372, 114, '#ffffff', LINE, 1.6, 8) +
    path('M32,48 L174,110 H364', ROAD, 3) +
    wheel(84, 44, 20, 8, 8, false) +
    go(188, 100, 344, 100, BLUE, 2.8) +
    lab(200, 178, 'bày thử sao công bằng?', 'how to test fairly?', RED, 22),
    222
  );

  var figA3 = card(
    rect(8, 18, 384, 134, '#ffffff', '#64748b', 1.8, 12) +
    lab(200, 56, 'Bơm cứng như đá luôn,', 'Pump it rock-hard,', INK, 22) +
    lab(200, 104, 'khỏi non hoài mắc công!', 'never pump again!', INK, 22) +
    lab(200, 186, 'Con khuyên anh ra sao?', 'How do you reply?', '#334155', 22),
    224
  );

  var altTyre = q('Bánh xe đạp vòng đen, vành xám, chấm không khí xanh dương và đoạn chỗ bẹt màu đỏ chạm mặt đường nâu.', 'Bicycle wheel with black tyre, grey rim, blue air dots, and red flat contact patch on brown road.');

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
    id: 'p8-soft-tyre',
    version: 1,
    minutes: 30,
    summary: q(
      'Mở rộng Áp suất: vì sao bánh xe đạp non hơi bẹt rộng dưới đáy, đạp mau mệt, và cách bơm đúng mức an toàn?',
      'Extension on Pressure: why does a soft bike tyre flatten wider at the bottom, feel heavy to pedal, and how do you inflate it safely?'
    ),
    terms: [
      q('áp suất', 'pressure'),
      q('áp lực', 'force'),
      q('diện tích bị ép', 'contact area'),
      q('trọng lượng', 'weight'),
      q('năng lượng', 'energy'),
      q('nhiệt', 'heat')
    ],
    videos: [
      { kind: 'video', lang: 'en', source: 'BreakingThingsDown', verified: '2026-12-31', title: q('Vì sao bánh xe đạp non hơi chạy nặng (tiếng Anh)', 'Why soft bicycle tyres roll harder'), url: 'https://www.youtube.com/watch?v=YZm0a3S3iZU' },
      { kind: 'video', lang: 'vi', source: 'Kênh hướng dẫn sửa xe', verified: '2026-12-31', title: q('Cách đọc thông số áp suất trên hông vỏ xe (tiếng Việt)', 'How to read tyre pressure on the sidewall (in Vietnamese)'), url: 'https://www.youtube.com/watch?v=NXBywH_kNHo' }
    ],
    steps: {
      hook: {
        scenario: q('Chiếc xe đạp dựng ngoài hiên cả tháng mưa. Bữa nay con dắt ra chạy vòng quanh sân, mới hai vòng đã nặng chân hẳn. Xuống nhìn thì đáy bánh sau bẹt ra một vệt dài. Con đâu có chở thêm gì lên xe đâu?', 'The bicycle stood on the porch through a whole rainy month. Today you ride it around the yard, and after two laps it already feels heavy. You look down: the rear tyre is squashed into a long flat patch. You added no load, did you?'),
        prompt: q(
          'Không hề chở thêm gì, vì sao bánh xe non hơi lại bẹt rộng và đạp nặng chân hẳn?',
          'With no extra load, why does a soft tyre flatten wider and feel much heavier to pedal?'
        ),
        figure: {
          svg: figHook,
          alt: q('Hai bánh xe đạp trên mặt đường nâu: bánh trái non hơi bẹt rộng, bánh phải đủ hơi gọn hơn, hỏi vì sao đạp nặng.', 'Two bicycle tyres on brown road: left soft tyre flattens wide, right firm tyre stays narrow, asking why it feels heavy.')
        },
        options: [
          { text: q('Vì thiếu hơi thì cả chiếc xe nặng thêm, trước đó hơi nâng bớt sức nặng', 'Because with less air the whole bike gets heavier, as air used to lift some weight') },
          { text: q('Vì vỏ xe bẹt rộng và bẻ cong nhiều, làm mất năng lượng thành nhiệt', 'Because the tyre flattens and flexes more, losing energy as heat') },
          { text: q('Vì vỏ cao su mềm ra nên dính chặt mặt đường, kéo bánh lại phía sau', 'Because the soft rubber sticks to the road and drags the wheel backward') }
        ],
        answer: 1,
        reveal: q(
          'Bánh non có áp suất thấp nên phải bẹt rộng để đỡ xe; mỗi vòng quay vỏ bẻ cong nhiều hơn, mất năng lượng thành nhiệt nên đạp mau mệt.',
          'Low air pressure forces a wider flat patch to hold the bike; deeper rubber flexing each turn loses energy as heat, tiring your legs.'
        )
      },

      explore: {
        intro: q(
          'Lần mẫu giả sử: bánh sau đỡ 400 N, áp suất 4 bar, chỗ bẹt 10 cm². Mọi ca trò 1 đều giả sử. Đoán trước rồi xem.',
          'Supposed baseline: rear tyre carries 400 N at 4 bar, patch 10 cm². Game 1 cases are supposed. Guess first.'
        ),
        widget: 'p8-soft-tyre/lab',
        tasks: [
          { id: 'p8nt-t1', auto: true, text: q('Mở Chỗ bẹt rộng ra hay hẹp lại? Đoán đúng ngay lần đầu ở 4 câu.', 'Open Does the flat patch widen or narrow? Get 4 cases right on the first guess.') },
          { id: 'p8nt-t2', auto: true, text: q('Mở Dấu này nói gì? Đoán đúng ngay lần đầu ở 4 câu.', 'Open What does this clue say? Get 4 cases right on the first guess.') },
          { id: 'p8nt-t3', auto: false, text: q('Tự trả lời rồi đánh dấu: ca nào trong trò 1 làm con đoán sai, và con đã đổi ý vì điều gì?', 'Answer for yourself, then tick: which case in game 1 did you guess wrong, and what changed your mind?') }
        ]
      },

      why: {
        blocks: [
          {
            type: 'chain',
            title: q('Vì sao bánh xe non hơi lại bẹt rộng dưới đáy?', 'Why does a soft tyre flatten wider at the bottom?'),
            items: [
              { svg: figPatch, alt: altTyre,
                text: q('Không khí nén tạo **áp suất** đẩy lên mặt trong vỏ xe, giúp đỡ **trọng lượng** xe và người.', 'Compressed air creates **pressure** pushing on the inner casing to support the **weight** of bike and rider.') },
              { svg: figPatch, alt: altTyre,
                text: q('Đáy bánh chạm đường tạo lực nâng bằng **áp lực** đè xuống, cỡ áp suất nhân **diện tích bị ép**.', 'The road patch balances downward **force**; lift roughly equals pressure times **contact area**.') },
              { svg: figPatch, alt: altTyre,
                text: q('Mỗi 1 bar áp suất đỡ khoảng 10 N trên mỗi cm² chỗ bẹt chạm mặt đường.', 'Each 1 bar of pressure supports roughly 10 N on every cm² of flat contact area.') },
              { svg: figPatch, alt: altTyre,
                text: q('Khi áp suất hơi giảm, diện tích chỗ bẹt phải nở rộng ra thì mới đỡ nổi cùng trọng lượng cũ.', 'When air pressure drops, the contact patch must widen to carry that same weight.') }
            ]
          },
          { type: 'callout', kind: 'myth', text: q('Lớp vỏ cao su cứng đỡ cả chiếc xe? Không: không khí nén bên trong mới chịu lực chính; xì hết hơi thì vỏ xẹp sát vành.', 'Does stiff rubber hold the bike up? No: compressed air carries the load; let air out and the tyre drops to the rim.') },
          {
            type: 'check',
            question: mc('p8nt-c1', 'explain',
              q('Giả sử hai bánh giống hệt nhau đều đỡ 400 N: bánh trái 2 bar để vết mực 20 cm², bánh phải 4 bar để vết 10 cm². Sao vết trái rộng đôi?',
                'Suppose two identical tyres each hold 400 N: left at 2 bar leaves 20 cm², right at 4 bar leaves 10 cm². Why is the left print twice as wide?'),
              [
                [q('Bánh trái bị đè nặng gấp đôi nên ép vết mực lan rộng ra gấp đôi', 'The left tyre carries twice the load so ink spreads twice as wide'),
                  q('Đề bài nêu rõ cả hai bánh đều đỡ cùng 400 N — yếu tố nào giữa hai bánh thật sự khác nhau?', 'The prompt states both tyres hold 400 N—which quantity actually differs between the two tyres?')],
                [q('Áp suất giảm một nửa nên cần diện tích gấp đôi để đỡ cùng 400 N', 'Half the air pressure needs double the area to hold the same 400 N'),
                  q('Áp suất từ 4 bar giảm nửa còn 2 bar nên chỗ bẹt tăng đôi từ 10 cm² lên 20 cm².', 'Pressure halves from 4 bar to 2 bar, so the patch doubles from 10 cm² to 20 cm².'), true],
                [q('Vỏ cao su bánh trái mềm hơn hẳn bánh phải nên tự ép bẹt ra', 'The left rubber casing is much softer so it flattens out wider'),
                  q('Hai bánh xe giống hệt nhau về vỏ — thứ gì bên trong bánh trái chỉ bằng một nửa bánh phải?', 'Both tyres have identical casings—what inside the left tyre is half that of the right?')],
                [q('Mực in bám vào bánh trái dày hơn nên in xuống đất một mảng rộng', 'Ink coats the left tyre thicker and prints a wider patch on paper'),
                  q('Vết mực chỉ đánh dấu đúng phần đáy bánh chạm đất — sao phần chạm đất của bánh trái lớn gấp đôi?', 'Ink only marks the contact patch—why does the left tyre touch twice as much ground?')]
              ],
              q('Cả hai bánh đều đỡ cùng trọng lượng 400 N. Khi áp suất hơi giảm một nửa (từ 4 bar xuống 2 bar), diện tích chỗ bẹt phải tăng gấp đôi (từ 10 cm² lên 20 cm²) để giữ đủ lực nâng.',
                'Both tyres support the same 400 N load. Halving air pressure (4 bar to 2 bar) requires doubling the contact patch (10 cm² to 20 cm²) to maintain the upward force.'),
              { svg: figC1, alt: q('Hai bánh xe chịu cùng 400 N: trái 2 bar rộng 20 cm², phải 4 bar rộng 10 cm², hỏi vì sao rộng gấp đôi.', 'Two tyres carrying 400 N: left 2 bar 20 cm², right 4 bar 10 cm², asking why left is twice as wide.') })
          },
          {
            type: 'chain',
            title: q('Vì sao bánh bẹt đạp nặng và số đo thật', 'Why a soft tyre feels heavy and measured figures'),
            items: [
              { svg: figFlex, alt: q('Bánh non bẹt sâu, mỗi vòng quay bẻ cong vỏ rồi sinh nhiệt.', 'Soft tyre flattens deeper, flexing rubber each turn and making heat.'),
                text: q('Mỗi vòng quay, vỏ qua đáy bị ép bẹt rồi bật tròn, làm một phần **năng lượng** mất thành **nhiệt**.', 'Each turn flattens and rebounds the rubber, turning part of your pedalling **energy** into **heat**.') },
              { svg: figFlex, alt: q('Bánh càng non vỏ bẻ cong càng nhiều nên người đạp càng mau mệt.', 'Softer tyres bend more rubber each turn so riders tire faster.'),
                text: q('Bánh càng non càng bẹt sâu và bẻ cong vỏ nhiều hơn, nên người đạp tốn thêm sức bù nhiệt mất.', 'A softer tyre flattens deeper and flexes more rubber, so your legs work harder to replace lost heat.') },
              { svg: figRealNum, alt: q('Số đo thật của Grappe 1999: 1,5 bar hệ số cản lăn 0,0101; 6 bar còn 0,0050.', 'Measured data by Grappe 1999: 1.5 bar coeff 0.0101; 6 bar drops to 0.0050.'),
                text: q('Grappe (1999): tăng 1,5 lên 6 bar làm mức cản lăn (hệ số cản lăn) giảm 0,0101 còn 0,0050.', 'Grappe (1999): raising 1.5 to 6 bar cut rolling resistance (how hard it rolls) from 0.0101 to 0.0050.') },
              { svg: figRear, alt: q('Xe đạp nhìn ngang: bánh sau nằm dưới yên bẹt rộng hơn bánh trước.', 'A bicycle from the side: the rear wheel under the saddle is flatter than the front one.'),
                text: q('Yên nằm gần bánh sau, nên bánh sau đỡ nhiều trọng lượng người hơn bánh trước.', 'The saddle sits near the rear wheel, so that wheel carries more of the rider than the front.') }
            ]
          },
          { type: 'callout', kind: 'myth', text: q('Đường nhẵn bóng thì bánh non hay căng lăn nhẹ như nhau? Không: trên đường nhẵn, bánh non bẻ cong vỏ nhiều hơn nên vẫn mất nhiều năng lượng.', 'Do soft and firm tyres roll alike on smooth roads? No: even on smooth roads, soft tyres flex more and waste more energy.') },
          {
            type: 'check',
            question: mc('p8nt-c2', 'real-world',
              q('Giả sử con muốn kiểm tra chắc chắn bánh xe đạp của mình có cần bơm thêm hơi không. Cách nào đáng tin nhất?',
                'Suppose you want to know for sure whether your bike tyre needs more air. Which check is most reliable?'),
              [
                [q('Nhờ người lớn gắn đồng hồ đo vào van rồi so với khoảng in trên hông vỏ', 'Ask an adult to check the valve with a gauge against the sidewall range'),
                  q('Đồng hồ đo cho số đo chính xác để so ngay với khoảng áp suất chuẩn in trên đúng vỏ xe đó.', 'A valve gauge gives an exact number to compare directly with the sidewall range.'), true],
                [q('Dùng hai ngón tay bóp thử hai bên hông vỏ xem thấy cứng hay mềm tay', 'Squeeze both sides of the rubber tyre with two fingers to judge firmness'),
                  q('Cảm giác bằng tay có dễ bị đánh lừa khi vỏ xe dày hoặc áp suất lệch vừa phải không?', 'Can hand feel easily fool you when the rubber is thick or pressure is moderately low?')],
                [q('Đứng nhìn bánh xe lúc dựng không ai ngồi xem vòng tròn có còn đều không', 'Look at the parked unloaded wheel to see if the circle still looks even'),
                  q('Khi chưa có trọng lượng người ngồi đè lên, bánh non hơi có lộ rõ chỗ bẹt ngay không?', 'Without a rider’s weight on the saddle, does a soft tyre show a clear flat patch?')],
                [q('Cứ đầu tháng bơm thêm đúng 20 nhát mà không cần kiểm tra mức hơi hiện tại', 'Pump exactly 20 strokes each month without ever checking current pressure'),
                  q('Nếu không đo mà bơm mù 20 nhát, bánh có nguy cơ vẫn non hoặc vượt quá mức an toàn không?', 'Without measuring, could blind pumping leave the tyre under-inflated or dangerously over-inflated?')]
              ],
              q('Cách đáng tin nhất là nhờ người lớn gắn đồng hồ đo vào van và đối chiếu số đo với dải áp suất in trên hông vỏ xe.',
                'The most reliable check is having an adult attach a pressure gauge to the valve and compare the reading with the range printed on the sidewall.'),
              { svg: figC2, alt: q('Hai bánh xe nhìn giống nhau, hỏi cách kiểm nào đáng tin nhất.', 'Two tyres that look alike, asking which check is most reliable.') })
          },
          { type: 'callout', kind: 'warning', text: q('An toàn: bơm bánh cùng người lớn, không vượt số in trên vỏ, không kê mặt sát bánh, không thò tay vào bánh đang quay, tập xe trong sân.', 'Safety: pump with an adult, stay under the sidewall max, keep faces back, keep hands off spinning wheels, and ride in a yard.') }
        ]
      },

      summary: {
        figure: { svg: figSummary, alt: q('Tóm tắt bốn ý: hơi đỡ xe, non thì bẹt rộng, bẻ cong sinh nhiệt, đo van bơm đúng mức.', 'Summary of four ideas: air holds bike, soft widens, flexing makes heat, gauge to right range.') },
        keyPoints: [
          { svg: figPatch, alt: altTyre,
            text: q('Không khí nén đỡ xe; áp suất thấp buộc bánh bẹt rộng hơn.', 'Compressed air holds the bike; low pressure widens the patch.') },
          { svg: figFlex, alt: q('Bánh bẹt bẻ cong vỏ nhiều mỗi vòng, mất năng lượng thành nhiệt.', 'A flatter tyre flexes rubber more each turn, losing energy as heat.'),
            text: q('Bánh bẹt bẻ cong vỏ nhiều mỗi vòng, mất năng lượng thành nhiệt.', 'A flatter tyre flexes more each turn, losing energy as heat.') },
          { svg: figRealNum, alt: q('Số đo thật: 1,5 bar lên 6 bar giảm hệ số cản lăn gần một nửa.', 'Measured data: 1.5 bar to 6 bar cuts rolling resistance nearly in half.'),
            text: q('Số đo thật: 1,5 lên 6 bar giảm cản lăn gần một nửa.', 'Measured: 1.5 to 6 bar cuts rolling resistance nearly in half.') },
          { svg: figGauge, alt: q('Đo van cùng người lớn và bơm đúng khoảng in trên hông vỏ.', 'Check valve with an adult and pump within the sidewall range.'),
            text: q('Đo van cùng người lớn, bơm đúng khoảng ghi trên hông vỏ.', 'Check valve with an adult, pump within the sidewall range.') }
        ],
        links: [
          { lesson: 'p8-pressure', note: q('Nối Áp suất: giữ nguyên lực đè mà tăng diện tích bị ép sẽ làm áp suất lên mặt đường giảm.', 'Links to Pressure: keeping force fixed while widening contact area lowers pressure on the surface.') },
          { lesson: 'p8-fluid-pressure', note: q('Nối Áp suất chất lỏng và chất khí: không khí nén đẩy đều lên mặt trong vỏ để đỡ xe.', 'Links to Fluid pressure: compressed air pushes evenly inside the tyre casing to support the bike.') }
        ]
      },

      practice: {
        questions: [
          mc('p8nt-p1', 'connect',
            q('Nối Áp suất: giả sử xe chở dừa chạy qua đoạn cát lún, tài xế xả 4 bánh từ 4 bar xuống 2 bar rồi qua cát bơm lại. Cùng sức nặng xe, vì sao ít lún hơn?',
              'Link to Pressure: suppose a coconut truck crosses soft sand, drops 4 tyres from 4 bar to 2 bar, and reinflates after. Same truck weight—why does it sink less?'),
            [
              [q('Xả bớt không khí làm tổng trọng lượng xe chở dừa nhẹ đi đáng kể trên cát', 'Releasing air makes the loaded coconut truck weigh far less on the sand'),
                q('Lượng không khí xả ra chỉ nặng vài chục gam — liệu có làm chiếc xe tải nhẹ đi đáng kể không?', 'The released air weighs only grams—does that meaningfully lighten a heavy truck?')],
              [q('Bánh mềm hơn giúp động cơ quay nhanh hơn nên bánh xe lướt qua cát êm hơn', 'Softer tyres help the engine spin faster so the wheels glide over sand'),
                q('Bánh mềm thật ra tốn sức lăn hơn; lợi ích trên cát đến từ thay đổi nào ở chỗ bánh chạm cát?', 'Softer tyres actually take more rolling effort—what changes where the tyre meets the sand?')],
              [q('Bánh bẹt rộng hơn, chia sức nặng lên diện tích lớn nên áp suất lên cát nhỏ hơn', 'Tyres flatten wider, spreading weight over more area so pressure on sand drops'),
                q('Giữ nguyên trọng lượng mà tăng diện tích bị ép giúp giảm áp suất đè xuống cát mềm nên xe đỡ bị lún.', 'Keeping weight fixed while widening contact area lowers pressure on soft sand, reducing sinking.'), true],
              [q('Áp suất trong bánh giảm làm lớp cát mềm bên dưới tự nén chặt và cứng lại', 'Lower tyre pressure makes the loose sand underneath harden on its own'),
                q('Hạt cát không tự cứng lại — điều gì của bánh xe đã thay đổi khi xả từ 4 bar xuống 2 bar?', 'Sand grains do not harden themselves—what changed at the bottom of the tyres at 2 bar?')]
            ],
            q('Khi xả từ 4 bar xuống 2 bar, đáy bánh bẹt rộng hơn. Trọng lượng xe không đổi nhưng dàn lên diện tích bị ép lớn hơn nên áp suất tác dụng lên cát giảm, giúp xe ít lún.',
              'Dropping from 4 bar to 2 bar widens the flat patch. With the same truck weight spread over a larger contact area, pressure on the sand drops so the wheels sink less.'),
            { svg: figP1, alt: q('Bánh xe trên cát ở 4 bar hẹp hơn và 2 bar bẹt rộng hơn, hỏi vì sao ít lún hơn.', 'Tyre on sand at 4 bar narrow vs 2 bar wider, asking why it sinks less.') }),
          mc('p8nt-p2', 'find-error',
            q('Bạn Tín nói: "Bánh non hơi thì xe đè xuống đường nhẹ hơn, tại hơi đỡ bớt đi rồi; vậy chạy bánh non cho đỡ hư đường." Câu của Tín sai ở đâu?',
              'Tin says: "A soft tyre presses lighter on the road because air takes some weight; so ride soft to save the road." Where is Tin wrong?'),
            [
              [q('Đường nhựa cứng hơn cát nên bánh xe đạp không hề tạo áp lực xuống đường', 'Asphalt is harder than sand so a bicycle tyre exerts no downward force on it'),
                q('Dù mặt đường cứng hay mềm, trọng lượng cả xe và người có biến mất không?', 'Whether the road is hard or soft, does the weight of bike and rider disappear?')],
              [q('Bánh non đè xuống đường nặng hơn hẳn, vì vỏ bẹt ra kéo cả xe chúi xuống', 'A soft tyre presses much harder, since the flattened rubber pulls the bike down'),
                q('Đặt cả xe lên bàn cân, lúc bánh non và lúc bánh căng, số cân có khác nhau không?', 'Put the whole bike on a scale, once with soft tyres and once with firm: do the readings differ?')],
              [q('Không khí bên trong bánh không có khối lượng nên không truyền được lực nào', 'Air inside the tyre has zero mass so it cannot transmit any downward force'),
                q('Không khí nén vẫn truyền lực xuống đất — lỗi chính của Tín là nhầm giữa lực đè tổng với điều gì?', 'Compressed air does transmit force—what is Tin confusing total downward weight with?')],
              [q('Tổng lực đè xuống đường vẫn bằng trọng lượng xe và người, chỉ trải rộng hơn', 'Downward force still equals bike-and-rider weight, just spread wider'),
                q('Hơi trong bánh truyền trọng lượng xuống đường chứ không giảm bớt lực đè; chạy bánh non còn đạp nặng và mau hư vỏ.', 'Air transfers weight to the road rather than erasing it; riding soft wastes energy and wears the tyre.'), true]
            ],
            q('Tín nhầm tổng lực đè với diện tích trải lực: tổng lực xe đè xuống đường vẫn bằng trọng lượng xe và người, bánh non chỉ làm chỗ chạm rộng hơn đồng thời khiến đạp nặng và mau hỏng vỏ.',
              'Tin confuses total downward force with contact area: total force on the road still equals the full bike-and-rider weight, while a soft tyre only spreads it wider and wastes pedalling energy.'),
            { svg: figP2, alt: q('Khung ghi lời bạn Tín nói bánh non đè đường nhẹ hơn, hỏi Tín sai ở đâu.', 'Frame quoting Tin saying a soft tyre presses lighter on the road, asking where Tin is wrong.') }),
          mc('p8nt-p3', 'what-if',
            q('Giả sử sáng mát bánh xe bơm đúng 4 bar. Trưa để xe ngoài sân nắng nóng (không bơm thêm, không xì), cùng người ngồi thì chỗ bẹt đổi ra sao?',
              'Suppose a tyre is pumped to 4 bar on a cool morning. By hot sunny noon (no pumping, no leak), the same rider sits on it. How does the patch change?'),
            [
              [q('Rộng hơn rõ rệt vì nắng nóng làm không khí bên trong bánh co rút lại', 'Clearly wider because hot sunshine makes air inside the tyre shrink'),
                q('Khi chất khí bị làm nóng lên ngoài nắng, áp suất khí bên trong tăng hay giảm?', 'When trapped gas warms up in the sun, does its pressure rise or fall?')],
              [q('Hẹp lại một chút vì không khí nóng lên làm áp suất trong bánh tăng', 'Slightly narrower because warming air raises pressure inside the tyre'),
                q('Nắng làm không khí trong ruột nóng lên, tăng áp suất nên cùng trọng lượng chỉ cần diện tích chỗ bẹt nhỏ hơn chút.', 'Heat warms the trapped air and raises pressure, so the same weight needs a slightly smaller patch.'), true],
              [q('Giữ nguyên y hệt vì không hề có thêm hơi mới nào được bơm vào bánh', 'Stays completely identical because no extra air was pumped into the tyre'),
                q('Lượng khí giữ nguyên nhưng nhiệt độ tăng thì áp suất khí trong bánh kín có giữ nguyên không?', 'With the same air mass inside a closed tube, does warming leave pressure unchanged?')],
              [q('Rộng hơn một chút vì vỏ cao su gặp nắng thì mềm ra nên dễ bẹt hơn', 'Slightly wider because rubber softens in the sun and so squashes more'),
                q('Vỏ cao su hay không khí nén bên trong mới là thứ chính đỡ xe? Thứ ấy đổi ra sao khi nóng?', 'Is it the rubber or the compressed air that mainly holds the bike? How does that change when hot?')]
            ],
            q('Để xe ngoài nắng nóng làm không khí trong bánh nóng lên và tăng áp suất. Với cùng trọng lượng người ngồi, áp suất cao hơn nên chỗ bẹt thu hẹp lại một chút.',
              'Hot noon sunshine warms the air inside the tyre and raises its pressure. Supporting the same rider weight at higher pressure makes the flat patch slightly narrower.'),
            { svg: figP3, alt: q('Bánh xe buổi sáng mát và buổi trưa nắng nóng, hỏi chỗ bẹt đổi ra sao.', 'Bike tyre in cool morning vs hot sunny noon, asking how the patch changes.') }),
          {
            id: 'p8nt-p4', type: 'numeric', kind: 'compute',
            prompt: q(
              'Giả sử bánh sau đỡ trọng lượng 480 N, áp suất hơi 4 bar, biết mỗi 1 bar đỡ 10 N trên mỗi cm². Diện tích chỗ bẹt bằng bao nhiêu cm²?',
              'Suppose a rear tyre supports 480 N at 4 bar, where each 1 bar supports 10 N per cm². What is the flat contact area in cm²?'
            ),
            figure: { svg: figP4, alt: q('Khung ghi 480 N, 4 bar và 1 bar bằng 10 N/cm², hỏi chỗ bẹt bao nhiêu cm².', 'Box showing 480 N, 4 bar, and 1 bar equals 10 N/cm², asking how many cm².') },
            answer: 12, tolerance: 0, unit: q('cm²', 'cm²'),
            commonErrors: [
              { value: 120, feedback: q('Con lấy 480 chia 4 mà quên đổi 4 bar sang N/cm²: mỗi 1 bar đỡ tới 10 N/cm² thì 4 bar đỡ bao nhiêu?', 'You divided 480 by 4 without converting 4 bar: if 1 bar holds 10 N/cm², how much does 4 bar hold?') },
              { value: 1920, feedback: q('Con đã nhân 480 với 4 rồi: muốn tìm diện tích phải lấy tổng lực đè chia cho áp suất nhé?', 'You multiplied 480 by 4—to find contact area, should you divide total load by pressure?') },
              { value: 48, feedback: q('Con mới chia cho 10 N/cm² của 1 bar, quên tính áp suất thực tế đang là 4 bar?', 'You only divided by 10 N/cm² for 1 bar and forgot the tyre pressure is 4 bar?') }
            ],
            wrongFeedback: q('Con đã đổi 4 bar ra N/cm² rồi mới lấy tổng lực đè chia cho số đó chưa?', 'Did you convert 4 bar into N/cm² first before dividing the total load by it?'),
            hint: q('Tính hai bước: 4 bar đỡ được mấy N/cm², rồi lấy 480 chia cho số vừa tìm ra mấy cm²?', 'Try two steps: how many N/cm² does 4 bar hold, then divide 480 by that number?'),
            explain: q('Áp suất 4 bar đỡ được: 4 × 10 = 40 N/cm². Diện tích chỗ bẹt: 480 ÷ 40 = 12 cm².',
              '4 bar supports: 4 × 10 = 40 N/cm². Flat contact area: 480 ÷ 40 = 12 cm².')
          },
          {
            id: 'p8nt-p5', type: 'order', kind: 'explain',
            prompt: q(
              'Con xếp đúng 5 chặng giải thích vì sao để xe lâu không bơm lại khiến người đạp mau mệt.',
              'Put the 5 stages in order to explain why leaving a bike unpumped makes pedalling tiring.'
            ),
            figure: { svg: figP5, alt: q('Năm ô số trống 1, 2, 3, 4, 5 nối bằng mũi tên cho câu sắp xếp năm chặng.', 'Five empty numbered boxes 1 to 5 joined by arrows for ordering five stages.') },
            items: [
              { text: q('Không khí rỉ dần qua ruột xe', 'Air slowly leaks out through the inner tube') },
              { text: q('Áp suất trong bánh xe giảm xuống', 'Air pressure inside the tyre drops') },
              { text: q('Người ngồi lên thì đáy bánh bẹt rộng ra', 'Rider weight flattens the tyre bottom wider') },
              { text: q('Mỗi vòng quay vỏ bị bẻ cong nhiều hơn', 'Each wheel turn flexes the rubber casing more') },
              { text: q('Năng lượng mất thành nhiệt nhiều hơn nên người đạp mau mệt', 'More energy turns to heat so the rider tires faster') }
            ],
            wrongFeedback: q('Chưa đúng. Với mỗi cặp chặng, con hỏi: chặng này có cần chặng kia xảy ra rồi không?', 'Not yet. For each pair of stages, ask: does this one need the other to have happened already?'),
            hint: q('Thử lấy từng cặp thẻ mà hỏi: việc nào là nguyên nhân, việc nào là kết quả?', 'Take the cards in pairs and ask: which one is the cause and which is the result?'),
            explain: q('Không khí rỉ dần -> áp suất giảm -> đáy bánh bẹt rộng -> mỗi vòng quay vỏ bẻ cong nhiều hơn -> mất nhiệt nhiều hơn nên mau mệt.',
              'Air leaks -> pressure drops -> bottom flattens wider -> casing flexes more each turn -> more heat lost so legs tire.')
          },
          mc('p8nt-p6', 'real-world',
            q('Bảng bốn bánh xe giả sử: xe cần áp suất từ 3 tới 4,5 bar và độ sâu rãnh gai ít nhất 1,5 mm. Nên chọn bánh nào để chạy?',
              'Table of four supposed tyres: the bike needs 3 to 4.5 bar and tread depth at least 1.5 mm. Which tyre should you choose?'),
            [
              [q('Bánh A, vì rãnh gai sâu 3,0 mm nhất và áp suất cao 5,8 bar', 'Tyre A, with the deepest 3.0 mm tread and high 5.8 bar pressure'),
                q('Bánh A có rãnh gai đạt nhưng 5,8 bar có nằm trong khoảng 3 tới 4,5 bar không?', 'Tyre A has enough tread, yet is 5.8 bar within the 3 to 4.5 bar range?')],
              [q('Bánh B, vì áp suất 3,6 bar nằm gọn giữa khoảng cho phép', 'Tyre B, because 3.6 bar sits right inside the allowed range'),
                q('Bánh B đạt áp suất 3,6 bar nhưng rãnh gai 0,5 mm có đạt ít nhất 1,5 mm không?', 'Tyre B fits 3.6 bar, yet does 0.5 mm tread meet the 1.5 mm minimum?')],
              [q('Bánh C, vì áp suất 3,5 bar và gai 2,2 mm đạt cả hai mức', 'Tyre C, with 3.5 bar pressure and 2.2 mm tread meeting both rules'),
                q('Bánh C đạt đồng thời cả hai chuẩn: 3,5 bar trong 3–4,5 bar và gai 2,2 mm (≥ 1,5 mm).', 'Tyre C satisfies both limits: 3.5 bar in 3–4.5 bar and 2.2 mm tread (≥ 1.5 mm).'), true],
              [q('Bánh D, vì áp suất 1,8 bar mềm êm và gai vẫn còn 0,7 mm', 'Tyre D, because 1.8 bar feels soft and 0.7 mm tread remains'),
                q('So cả 1,8 bar lẫn 0,7 mm của bánh D với hai mức chuẩn xem có đạt tiêu chí nào không?', 'Compare both 1.8 bar and 0.7 mm against the limits—does Tyre D pass either rule?')]
            ],
            q('Chỉ bánh C đạt cả hai chuẩn: 3,5 bar nằm trong 3–4,5 bar và rãnh gai 2,2 mm (≥ 1,5 mm). Bánh A quá căng (5,8 bar), bánh B mòn gai (0,5 mm), bánh D vừa non vừa mòn.',
              'Only Tyre C meets both rules: 3.5 bar within 3–4.5 bar and 2.2 mm tread (≥ 1.5 mm). Tyre A is over-inflated (5.8 bar), B is worn (0.5 mm), and D fails both.'),
            { svg: figP6, alt: q('Bảng bốn bánh xe giả sử: A 5,8 bar gai 3,0 mm; B 3,6 và 0,5; C 3,5 và 2,2; D 1,8 và 0,7.', 'Table of four supposed tyres: A 5.8 bar 3.0 mm; B 3.6 and 0.5; C 3.5 and 2.2; D 1.8 and 0.7.') })
        ]
      },

      apply: {
        intro: q(
          'Ba tình huống giả sử về xe đủ hơi vẫn đạp nặng, cách bày thử công bằng trên con dốc nhẹ và lời anh trai đòi bơm bánh cứng như đá.',
          'Three supposed cases on a firm tyre still feeling heavy, setting up a fair coasting test on a gentle slope, and an older brother wanting rock-hard tyres.'
        ),
        questions: [
          mc('p8nt-a1', 'real-world',
            q('Giả sử hai xe giống hệt nhau, cả bốn bánh đều 4 bar, chỗ bẹt bằng nhau, nhưng xe trái đạp nặng hơn; nhấc bánh sau quay thử dừng sau 2 vòng và kêu rẹt rẹt. Nghi gì, kiểm sao?',
              'Suppose two identical bikes have all four tyres at 4 bar with equal patches, yet the left feels heavier; lifting its rear wheel, it stops in 2 spins with a rubbing sound. Suspect and test?'),
            [
              [q('Nghi má thắng cạ vành; nhờ người lớn nới lỏng, quay lại đếm vòng so với xe phải', 'Suspect brake pad rubbing rim; adult loosens it, re-spin and compare spin count'),
                q('Áp suất đã giống nhau mà có tiếng cạ và dừng sớm; nới má thắng rồi đếm vòng quay so với xe phải sẽ kiểm chứng đúng lỗi.', 'Pressures match yet scraping stops it early; loosening the pad and recounting spins against the right bike tests the fault directly.'), true],
              [q('Nghi đồng hồ đo sai nên bánh trái vẫn non; mượn đồng hồ khác đo lại cả bốn bánh', 'Suspect the gauge is wrong and the left tyres are soft; borrow another and re-measure all four'),
                q('Bánh đang nhấc khỏi mặt đất thì non hay căng có làm nó quay mau dừng không? Tiếng rẹt rẹt từ đâu ra?', 'With the wheel off the ground, would a soft tyre make it stop sooner? Where does the scraping come from?')],
              [q('Nghi vỏ cao su bánh trái nặng hơn nên tháo đổi vỏ mới ngay mà không kiểm tra vành', 'Suspect the left rubber casing is heavier, so replace the tyre without checking the rim'),
                q('Vỏ bánh không chạm đất khi nhấc lên — bộ phận nào nằm sát vành bánh có thể gây tiếng rẹt rẹt?', 'The rubber touches nothing while lifted—what part near the rim could scrape and stop it?')],
              [q('Nghi mặt sân bên xe trái gồ ghề hơn; đổi chỗ hai xe cho nhau rồi đạp lại xem sao', 'Suspect the ground is rougher on the left side; swap the two bikes over and ride them again'),
                q('Nhấc bánh lên khỏi mặt sân mà vẫn kêu rẹt rẹt và dừng sau 2 vòng thì lỗi có phải do mặt sân không?', 'It scraped and stopped in 2 spins while lifted off the yard—can the ground be the cause?')]
            ],
            q('Áp suất và chỗ bẹt hai xe đã giống nhau, nhưng bánh sau xe trái kêu rẹt rẹt và dừng sau 2 vòng khi nhấc lên: nghi má thắng cạ vành. Nhờ người lớn chỉnh lỏng má thắng rồi quay đếm lại số vòng so với xe phải.',
              'Both bikes have matching pressure and contact patches, yet the lifted left rear wheel scrapes and stops in 2 spins: suspect a rubbing brake pad. Have an adult loosen it, then recount spins against the right bike.'),
            { svg: figA1, alt: q('Hai bánh sau cùng 4 bar, chỗ bẹt bằng nhau, hỏi nghi gì và kiểm sao.', 'Two rear wheels both at 4 bar with equal patches, asking what to suspect and test.') }),
          mc('p8nt-a2', 'real-world',
            q('Giả sử con muốn thử trong sân vắng cùng người lớn xem áp suất ảnh hưởng ra sao tới quãng đường xe tự trôi xuống dốc nhẹ. Bày thử sao công bằng?',
              'Suppose you test in an empty yard with an adult how tyre pressure affects coasting distance down a gentle slope. How to make it fair?'),
            [
              [q('Lấy hai chiếc xe khác cỡ, mỗi xe bơm một mức áp suất rồi thả xuống dốc cùng lúc', 'Take two different-sized bikes at different pressures and release them together'),
                q('Đổi luôn cỡ xe và khối lượng thì làm sao biết xe trôi xa hơn là do áp suất hay do xe?', 'Changing the bike mixes up variables—how would you know whether pressure or bike caused the difference?')],
              [q('Đạp lấy đà thật mạnh ở đầu dốc rồi đo mỗi mức áp suất đúng một lượt cho nhanh', 'Pedal hard at the top of the slope and measure each pressure just one time'),
                q('Sức đạp mỗi lượt khó giống nhau và đo một lượt dễ sai số — cần thả xe thế nào và mấy lần?', 'Pedalling force varies each run and one trial is noisy—how should you start and how many runs?')],
              [q('Thử bánh non buổi sáng mát, thử bánh căng buổi trưa có gió xuôi rồi so quãng đường', 'Test the soft tyre on a cool morning and the firm tyre in a noon tailwind'),
                q('Gió xuôi đẩy thêm xe ở lượt sau — các điều kiện bên ngoài có đang được giữ giống nhau không?', 'A tailwind pushes the bike on the second run—are external conditions being held equal?')],
              [q('Cùng xe, người ngồi, vạch thả không đạp; chỉ đổi áp suất, đo quãng trôi lặp nhiều lần', 'Same bike, rider, start line, no pedalling; vary only pressure, measure several runs'),
                q('Giữ cố định xe, người, vạch xuất phát không đạp và lặp nhiều lần mỗi mức áp suất giúp so sánh công bằng.', 'Holding bike, rider, and no-pedal start fixed across repeated runs isolates pressure fairly.'), true]
            ],
            q('Để thử công bằng trong sân vắng cùng người lớn: dùng cùng một xe, cùng người ngồi, thả trôi không đạp từ cùng một vạch trên dốc nhẹ; chỉ đổi áp suất bánh, đo quãng đường trôi và lặp vài lần mỗi mức.',
              'For a fair test in an empty yard with an adult: use the same bike, same rider, coast without pedalling from the same line; vary only tyre pressure and measure coasting distance over several runs per level.'),
            { svg: figA2, alt: q('Xe thả trôi từ cùng vạch xuất phát trên con dốc nhẹ, hỏi bày thử sao công bằng.', 'Bike coasting from the same line down a gentle slope, asking how to set up a fair test.') }),
          {
            id: 'p8nt-a3', type: 'open', kind: 'explain',
            prompt: q(
              'Anh của con nói: "Bơm cho cứng như đá luôn, khỏi non hoài mắc công!". Con trả lời anh thế nào?',
              'Your older brother says: "Pump it rock-hard so we never bother pumping again!" How do you reply?'
            ),
            figure: { svg: figA3, alt: q('Khung trung tính ghi lời anh trai đòi bơm bánh cứng như đá, hỏi con khuyên ra sao.', 'Neutral frame quoting an older brother wanting to pump the tyre rock-hard, asking how you reply.') },
            points: [
              q('Không bơm vượt mức áp suất tối đa in trên hông vỏ xe.', 'Do not pump past the maximum pressure printed on the sidewall.'),
              q('Quá căng làm xe dằn xóc mạnh trên đường gồ ghề và dễ nổ ruột xe.', 'Over-inflation causes harsh jolts on bumps and risks blowing out the tube.'),
              q('Nhờ người lớn đo bằng đồng hồ gắn van và bơm đúng khoảng ghi trên vỏ.', 'Ask an adult to measure with a valve gauge and pump within the sidewall range.')
            ],
            model: q(
              'Đừng bơm cứng như đá quá mức in trên hông vỏ anh ơi! Bánh quá căng chạy qua đá nhỏ sẽ dằn xóc mạnh, lại có nguy cơ nổ ruột xe rất nguy hiểm. Mình nhờ ba mẹ dùng đồng hồ gắn van đo rồi bơm đúng khoảng áp suất ghi trên vỏ là vừa nhẹ vừa an toàn.',
              'Don’t pump rock-hard past the sidewall limit! An over-inflated tyre jolts harshly over bumps and risks blowing out the inner tube dangerously. Let’s ask an adult to check with a valve gauge and pump within the printed sidewall range so it rolls easily and safely.'
            ),
            explain: q('Câu trả lời tốt ngăn việc bơm vượt số in trên vỏ, nêu hai tác hại (dằn xóc mạnh và nguy cơ nổ ruột) và đề xuất nhờ người lớn đo bằng đồng hồ gắn van theo đúng dải áp suất trên vỏ.',
              'A strong reply advises against exceeding the sidewall limit, gives two reasons (harsh ride and blowout risk), and recommends asking an adult to use a valve gauge within the printed range.')
          }
        ],
        mission: q(
          'Nhiệm vụ ở nhà: dựng yên xe đạp có chân chống, lót tờ giấy kẻ ô dưới đáy bánh, nhờ người lớn vịn xe, dùng bút chì tô quanh chỗ bánh chạm giấy; làm lúc không ai ngồi và lúc có một người lớn ngồi, mỗi lúc 2 lần; đếm số ô vuông trên giấy; viết 2 câu nói chỗ chạm đổi ra sao và vì sao.',
          'At-home task: park a bike on its kickstand, place squared paper under the tyre, have an adult steady the bike, and trace around the contact patch with a pencil; do this unloaded and with an adult seated, 2 times each; count the squares; write 2 sentences on how and why the patch changed.'
        )
      },

      review: {
        cards: [
          { id: 'p8nt-r1', front: q('Vì sao bánh xe non hơi lại bẹt rộng dưới đáy khi có người ngồi?', 'Why does a soft tyre flatten wider at the bottom under a rider?'),
            back: q('Áp suất không khí bên trong thấp nên cần diện tích chỗ bẹt lớn hơn để đỡ cùng trọng lượng xe và người.', 'Lower inner air pressure requires a larger flat contact area to support the same weight of bike and rider.') },
          { id: 'p8nt-r2', front: q('Vì sao đạp xe bánh non hơi lại nặng chân và mau mệt?', 'Why does pedalling a soft tyre feel heavy and tire you faster?'),
            back: q('Bánh bẹt sâu làm vỏ cao su bẻ cong nhiều hơn mỗi vòng quay, chuyển nhiều năng lượng đạp thành nhiệt.', 'A deeper flat patch flexes the rubber casing more each turn, turning more pedalling energy into heat.') },
          { id: 'p8nt-r3', front: q('Số đo thật của Grappe 1999 cho thấy áp suất ảnh hưởng thế nào tới cản lăn?', 'What did Grappe 1999 measure about pressure and rolling resistance?'),
            back: q('Tăng áp suất từ 1,5 bar lên 6 bar làm hệ số cản lăn giảm từ 0,0101 xuống 0,0050, giảm gần một nửa.', 'Raising pressure from 1.5 bar to 6 bar lowered the rolling resistance coefficient from 0.0101 to 0.0050, nearly half.') },
          { id: 'p8nt-r4', front: q('Cách kiểm tra và bơm bánh xe đạp nào vừa đúng vừa an toàn?', 'What is the accurate and safe way to check and inflate a bike tyre?'),
            back: q('Nhờ người lớn dùng đồng hồ đo ở van, bơm đúng khoảng in trên hông vỏ, không vượt mức tối đa và không kê mặt sát bánh.', 'Have an adult check the valve with a gauge, pump within the printed sidewall range, never exceed the max, and keep faces back.') },
          { id: 'p8nt-r5', front: q('Khi nào bánh bẹt rộng hơn lại có ích, và khi nào đạp nặng không phải do non hơi?', 'When does a wider patch help, and what else can make pedalling feel heavy?'),
            back: q('Trên cát mềm bánh bẹt rộng giảm áp suất giúp ít lún; nếu áp suất đã đủ mà vẫn nặng, cần kiểm tra má thắng có cạ vành không.', 'On soft sand a wider patch lowers pressure to sink less; if pressure is fine yet riding feels heavy, check for a rubbing brake pad.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
