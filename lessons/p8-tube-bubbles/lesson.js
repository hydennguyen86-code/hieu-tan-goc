/* Lesson: p8-tube-bubbles — Dìm ruột xe vào nước: sao bọt khí chỉ được chỗ thủng? /
 * Dunking an inner tube: why do bubbles show the hole?
 * Bài mở rộng phần Áp suất (KHTN 8).
 *
 * Kĩ năng đo:
 * - p8-vr-why: p8vr-c1 p8vr-p1 p8vr-p2 p8vr-p3 p8vr-a1
 * - p8-vr-act: p8vr-c2 p8vr-p4 p8vr-p5 p8vr-p6 p8vr-a2 p8vr-a3
 *
 * Nguồn tham khảo (đọc/xem ngày 2026-12-31; mục [trích] chỉ đọc đoạn trích đã kiểm chứng):
 * - Park Tool, https://www.parktool.com/en-us/blog/repair-help/inner-tube-repair [trích]:
 *   bơm ruột ít nhất gấp đôi bề ngang bình thường; tìm chỗ xì bằng tai và môi; không thấy thì dìm nước xem bọt ở lỗ; đánh dấu quanh lỗ.
 * - Park Tool, https://www.parktool.com/en-us/blog/repair-help/tire-and-tube-removal-and-installation [trích]:
 *   hai vết rách song song là do ruột bị kẹp với vành; lỗ ở mặt trong là do vành hay đầu căm; van lỏng cũng làm xì chậm.
 * - Sheldon Brown, https://sheldonbrown.com/flats.html [trích]:
 *   ruột mất hơi trong vài tuần là chuyện thường; bơm phồng thì lỗ cũng giãn to, dễ tìm; quệt nước lên miệng van xem có phồng bong bóng không.
 * - THUAN THAI, https://www.youtube.com/watch?v=vPjjTiWfvbE [xem]:
 *   bơm ruột, ngâm vào thau nước, chỗ nào lên bong bóng là chỗ lủng; đánh dấu, lau khô, mài rồi dán.
 * - How to.. Garden, Garage and House Channel, https://www.youtube.com/watch?v=fIo7mHj_YE0 [xem]:
 *   bơm chút hơi, rà ruột trong chậu nước tới khi thấy bọt, đánh dấu bằng phấn, dìm lại để soát.
 *
 * Quy ước số liệu: mọi số trong câu hỏi đều là giả sử (ghi rõ trên màn hình);
 * chuyện bọt giảm khi dìm sâu với ruột bơm nhẹ (p1) và bọt men theo thành ống (p3) suy ra từ áp suất chất lỏng và lực đẩy Archimedes, không có nguồn đo riêng. */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card;

  var INK = '#0f172a', RED = '#dc2626', BLUE = '#1d4ed8', GREEN = '#15803d', LINE = '#334155',
    SLATE = '#64748b', WATER = '#e0f2fe', WATER_LINE = '#0284c7', TUBE = '#334155',
    ORANGE = '#ea580c', PATCH = '#f97316', BRASS = '#b45309';

  function nbVi(s) {
    return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')
      .replace(/(\d) (Pa|N|cm²|m²|cm|mm|g|ngày|giây|câu|lần|bọt)(?![a-zà-ỹ²³])/g, '$1\u00a0$2');
  }
  function nbEn(s) {
    return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')
      .replace(/(\d) (Pa|N|cm²|m²|cm|mm|g|days?|s|sentences?|times?|bubbles?)(?![a-z²³])/g, '$1\u00a0$2');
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
  function dot(x, y, r, fill, stroke) {
    return '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + fill + '"' +
      (stroke ? ' stroke="' + stroke + '" stroke-width="1.5"' : '') + '/>';
  }
  function go(x1, y1, x2, y2, c, w) { return S.arrow(x1, y1, x2, y2, c || BLUE, w || 3.4); }

  function tub(x, y, w, h) {
    var inset = Math.round(w * 0.08);
    var wy = y + Math.round(h * 0.24);
    return path('M' + x + ',' + y + ' L' + (x + inset) + ',' + (y + h) + ' H' + (x + w - inset) + ' L' + (x + w) + ',' + y + ' Z', WATER_LINE, 2, '#f8fafc') +
      path('M' + (x + Math.round(inset * 0.3)) + ',' + wy + ' L' + (x + inset + 2) + ',' + (y + h - 3) + ' H' + (x + w - inset - 2) + ' L' + (x + w - Math.round(inset * 0.3)) + ',' + wy + ' Z', WATER_LINE, 1.3, WATER);
  }
  function tubeSeg(x, y, w, h, hasValve) {
    var s = rect(x, y, w, h, TUBE, INK, 1.6, Math.round(h / 2));
    if (hasValve) s += rect(x + w - 22, y - 12, 6, 12, BRASS, INK, 1.1, 2);
    return s;
  }
  function bubbles(cx, yStart, count) {
    var s = '';
    for (var i = 0; i < count; i++) {
      s += dot(cx + (i % 2 ? 4 : -3), yStart - i * 14, 4.5, '#ffffff', BLUE);
    }
    return s;
  }

  /* ===== FIGURES ===== */
  var figHook = card(
    tub(52, 20, 296, 112) +
    tubeSeg(108, 90, 184, 28, true) +
    dot(196, 90, 4, RED) +
    bubbles(196, 78, 3) +
    lab(200, 160, 'vì sao bọt chỉ đúng lỗ?', 'why do bubbles pinpoint it?', RED, 22) +
    same(200, 206, '?', RED, 26),
    230
  );

  var figCompressed = card(
    tubeSeg(76, 54, 248, 44, true) +
    go(130, 76, 130, 38, ORANGE, 3) +
    go(200, 76, 200, 38, ORANGE, 3) +
    go(270, 76, 270, 114, ORANGE, 3) +
    go(130, 76, 130, 114, ORANGE, 3) +
    lab(200, 158, 'khí nén đẩy ra mọi phía', 'air pushes outward all ways', ORANGE, 22),
    198
  );

  var figWaterPress = card(
    tub(68, 22, 264, 108) +
    tubeSeg(116, 82, 168, 28, false) +
    go(150, 52, 150, 78, BLUE, 3) +
    go(250, 52, 250, 78, BLUE, 3) +
    go(200, 124, 200, 112, BLUE, 3) +
    lab(200, 160, 'nước ép vào mọi mặt ống', 'water pushes all sides', BLUE, 22),
    200
  );

  var figBuoyant = card(
    tub(68, 22, 264, 108) +
    tubeSeg(116, 94, 168, 24, false) +
    dot(198, 94, 4, RED) +
    bubbles(198, 82, 3) +
    go(232, 86, 232, 46, BLUE, 3.2) +
    lab(200, 160, 'lực đẩy nâng bọt đi lên', 'buoyancy lifts bubbles up', BLUE, 22),
    200
  );

  var figListen = card(
    tubeSeg(80, 46, 240, 36, true) +
    dot(198, 46, 4, RED) +
    path('M198,38 Q186,26 198,18 M206,40 Q218,28 210,18', BLUE, 2) +
    lab(200, 154, 'nghe tiếng xì hoặc rà gần má', 'listen or feel near cheek', INK, 22),
    196
  );

  var figRealNum = card(
    lab(200, 26, 'Hướng dẫn từ Park Tool', 'Park Tool repair guidance', INK, 22) +
    rect(10, 62, 380, 58, '#ffffff', BLUE, 1.8, 10) +
    lab(200, 86, 'Bơm phồng ≥ 2 lần bề ngang', 'Pump ≥ 2× normal width', BLUE, 22) +
    rect(10, 132, 380, 58, '#ffffff', RED, 1.8, 10) +
    lab(200, 154, 'Nghe, rà trước; dìm sau', 'Listen first; dunk if needed', RED, 22),
    208
  );

  var figSummary = card(
    tub(96, 16, 208, 94) +
    tubeSeg(128, 74, 144, 22, true) +
    dot(198, 74, 3.5, RED) +
    bubbles(198, 64, 2) +
    path('M200,122 V232', '#cbd5e1', 2) +
    lab(100, 154, 'khí đẩy ra', 'air pushes out', ORANGE, 22) +
    lab(300, 154, 'nước ép vào', 'water pushes in', BLUE, 22) +
    lab(100, 206, 'bọt nổi lên', 'bubbles rise', BLUE, 22) +
    lab(300, 206, 'bơm đúng mức', 'safe pressure', RED, 22),
    248
  );

  var figC1 = card(
    tub(16, 22, 174, 102) +
    tubeSeg(42, 74, 122, 34, false) +
    dot(102, 74, 3.5, RED) +
    bubbles(102, 62, 3) +
    tub(210, 22, 174, 102) +
    tubeSeg(236, 86, 122, 18, false) +
    dot(296, 86, 3.5, RED) +
    lab(103, 150, 'trái: căng', 'left: firm', ORANGE, 22) +
    lab(297, 150, 'phải: mềm', 'right: soft', SLATE, 22) +
    lab(200, 204, 'vì sao chỉ bên trái ra bọt?', 'why bubbles only on left?', RED, 22),
    242
  );

  var figC2 = card(
    tub(68, 22, 264, 104) +
    tubeSeg(114, 82, 172, 24, true) +
    dot(200, 82, 2.5, RED) +
    lab(200, 154, 'lỗ rất nhỏ, chưa thấy bọt', 'tiny hole, unseen at first', INK, 22) +
    lab(200, 204, 'chọn cách tìm nào dễ nhất?', 'which search works best?', RED, 22),
    242
  );

  var figP1 = card(
    tub(16, 22, 174, 108) +
    tubeSeg(46, 56, 114, 22, false) +
    dot(102, 56, 3.5, RED) +
    bubbles(102, 46, 2) +
    tub(210, 22, 174, 108) +
    tubeSeg(240, 102, 114, 22, false) +
    dot(296, 102, 3.5, RED) +
    lab(103, 154, '5 cm: có bọt', '5 cm: bubbles', BLUE, 22) +
    lab(297, 154, '60 cm: hết', '60 cm: none', SLATE, 22) +
    lab(200, 206, 'vì sao đưa sâu lại hết bọt?', 'why stop deeper down?', RED, 22),
    244
  );

  var figP2 = card(
    rect(12, 18, 376, 132, '#ffffff', LINE, 1.8, 12) +
    lab(200, 58, 'Bọt là khí sẵn trong nước,', 'Bubbles are air in water,', INK, 22) +
    lab(200, 106, 'dìm vật nào cũng ra vậy!', 'anything dunked bubbles!', INK, 22) +
    lab(200, 188, 'Bạn Khoa nhầm ở chỗ nào?', 'Where is Khoa wrong?', RED, 22),
    230
  );

  var figP3 = card(
    tub(54, 22, 292, 106) +
    tubeSeg(108, 76, 184, 30, false) +
    dot(200, 106, 4, RED) +
    lab(200, 154, 'lỗ ở mặt dưới khúc ruột', 'hole on bottom of tube', INK, 22) +
    lab(200, 204, 'bọt nổi từ đâu, làm gì?', 'where do bubbles rise?', RED, 22),
    242
  );

  var figP4 = card(
    rect(10, 16, 380, 152, '#f8fafc', LINE, 1.6, 8) +
    rect(170, 24, 60, 24, PATCH, '#c2410c', 1.6, 6) +
    lab(200, 72, '300 000 Pa / 100 000 Pa', '300 000 vs 100 000 Pa', INK, 22) +
    lab(200, 128, 'miếng vá rộng 6 cm²', 'patch area 6 cm²', BLUE, 22) +
    lab(200, 198, 'lực đẩy ra bao nhiêu N?', 'net outward force (N)?', RED, 22),
    242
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
      ['A', '40', '260'],
      ['B', '5', '90'],
      ['C', '21', '140'],
      ['D', '10', '190']
    ];
    var s = lab(56, 28, 'Loại', 'Type', SLATE, 22) +
      lab(176, 28, 'Số ngày', 'Days', SLATE, 22) +
      lab(314, 28, 'Nặng (g)', 'Mass (g)', SLATE, 22);
    rows.forEach(function (r, i) {
      var y0 = 62 + i * 68;
      s += rect(16, y0, 368, 56, '#ffffff', '#94a3b8', 1.4, 8, ' class="trow" data-type="' + r[0] + '" data-days="' + r[1] + '" data-mass="' + r[2] + '"') +
        same(56, y0 + 24, r[0], INK, 22) +
        same(176, y0 + 24, r[1], INK, 22) +
        same(314, y0 + 24, r[2], INK, 22);
    });
    return card(s + lab(200, 352, '≥ 14 ngày và ≤ 150 g: ?', '≥ 14 days & ≤ 150 g: ?', RED, 22), 392);
  })();

  var figA1 = card(
    rect(12, 24, 176, 100, '#ffffff', LINE, 1.6, 8) +
    rect(212, 24, 176, 100, '#ffffff', LINE, 1.6, 8) +
    rect(96, 36, 8, 22, BRASS, INK, 1.2, 2) +
    rect(296, 36, 8, 22, BRASS, INK, 1.2, 2) +
    lab(100, 82, 'trái: mềm', 'left: soft', RED, 22) +
    lab(300, 82, 'phải: căng', 'right: firm', BLUE, 22) +
    lab(200, 154, 'ruột không bọt; van dính cát', 'no tube bubbles; sandy valve', INK, 22) +
    lab(200, 204, 'nghi gì và kiểm thế nào?', 'suspect and test how?', RED, 22),
    242
  );

  var figA2 = card(
    rect(24, 24, 156, 108, '#ffffff', LINE, 1.8, 8) +
    rect(220, 24, 156, 108, '#ffffff', LINE, 1.8, 8) +
    lab(102, 86, 'nhóm A', 'group A', INK, 22) +
    lab(298, 86, 'nhóm B', 'group B', INK, 22) +
    lab(200, 184, 'bày thử công bằng sao?', 'fair test how?', RED, 22),
    228
  );

  var figA3 = card(
    rect(20, 18, 360, 134, '#ffffff', '#64748b', 1.8, 12) +
    lab(200, 58, 'Lỗ chút xíu, kệ nó,', 'Tiny hole, leave it,', INK, 22) +
    lab(200, 106, 'sáng nào bơm là được!', 'just pump every day!', INK, 22) +
    lab(200, 188, 'Con trả lời em sao?', 'How do you reply?', '#334155', 22),
    226
  );

  var altCompressed = q('Khúc ruột xe màu đen xám có chân van đồng và bốn mũi tên cam chỉ khí nén đẩy ra mọi phía.', 'Dark gray inner tube segment with brass valve and four orange arrows showing air pushing outward.');
  var altWater = q('Khúc ruột xe dìm trong chậu nước xanh nhạt với các mũi tên xanh dương chỉ nước ép vào mọi mặt.', 'Tube segment submerged in light blue water with blue arrows showing water pushing all sides.');
  var altBuoyant = q('Hàng bọt khí viền xanh dương nổi lên từ chấm đỏ trên ruột xe kèm mũi tên xanh dương chỉ lên.', 'Line of blue-outlined bubbles rising from a red puncture dot with an upward blue arrow.');
  var altListen = q('Khúc ruột xe với chấm đỏ và nét sóng nhỏ biểu thị luồng khí xì ra để nghe hoặc cảm nhận gần má.', 'Tube segment with red hole and small lines showing an escaping air stream to hear or feel.');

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
    id: 'p8-tube-bubbles',
    version: 1,
    minutes: 30,
    summary: q(
      'Mở rộng phần Áp suất: dìm ruột xe xuống nước, vì sao hàng bọt khí chỉ đúng lỗ thủng?',
      'Extension on Pressure: why do bubbles under water pinpoint a bike tube puncture?'
    ),
    terms: [
      q('áp suất', 'pressure'),
      q('áp lực', 'normal force'),
      q('áp suất khí quyển', 'atmospheric pressure'),
      q('áp suất chất lỏng', 'liquid pressure'),
      q('lực đẩy Archimedes', 'buoyant force'),
      q('diện tích bị ép', 'pressed area')
    ],
    videos: [
      { kind: 'video', lang: 'vi', source: 'THUAN THAI', verified: '2026-12-31', title: q('Tìm chỗ thủng và vá ruột xe đạp', 'Finding the hole and patching a bicycle tube (in Vietnamese)'), url: 'https://www.youtube.com/watch?v=vPjjTiWfvbE' },
      { kind: 'video', lang: 'en', source: 'How to.. Garden, Garage and House Channel', verified: '2026-12-31', title: q('Tìm lỗ thủng trên ruột xe đạp bằng chậu nước (tiếng Anh)', 'How to find a hole in a bike tube'), url: 'https://www.youtube.com/watch?v=fIo7mHj_YE0' }
    ],
    steps: {
      hook: {
        scenario: q(
          'Đang đạp xe đi học thì bánh sau xẹp lép. Chú vá xe đầu hẻm móc cái ruột ra, bơm vài hơi, rồi nhấn từng khúc vô thau nước đục ngầu. Con ngồi chồm hổm ngó, chưa thấy gì, rồi "ọc ọc ọc", một hàng bọt li ti chạy lên. Chú bấm ngón tay đúng chỗ đó, cười: "Bắt được mày rồi".',
          'Cycling to school, your rear tire goes flat. The corner mechanic pulls out the inner tube, pumps some air, and dunks each section into a tub of water. You watch closely—nothing, then a stream of tiny bubbles rises. He presses that exact spot and grins: "Gotcha."'
        ),
        prompt: q(
          'Vì sao vừa nhấn khúc ruột vào thau nước thì hàng bọt khí lại chỉ ra đúng chỗ thủng?',
          'Why does dunking the inflated tube into water make a stream of bubbles pinpoint the hole?'
        ),
        figure: {
          svg: figHook,
          alt: q('Khúc ruột xe màu đen xám dìm trong thau nước xanh nhạt có chấm đỏ và hàng bọt khí đi lên kèm dấu hỏi.', 'Inner tube dunked in a light blue water tub with a red hole, rising bubbles, and a question mark.')
        },
        options: [
          { text: q('Không khí tan sẵn trong nước gom lại ở mép lỗ thủng gồ ghề rồi tách ra thành từng bọt nổi lên', 'Air already dissolved in the water gathers on the rough edge of the hole and breaks away as bubbles') },
          { text: q('Khí bị nén trong ruột đẩy nước ra qua lỗ thành bọt rồi nổi lên ngay tại đúng chỗ thủng', 'Compressed air inside pushes water aside through the hole, forming bubbles rising from that spot') },
          { text: q('Nước trong thau chảy mạnh vào lỗ thủng rồi bật ngược lên mặt nước tạo thành từng chuỗi bọt khí', 'Water rushes into the puncture and bounces straight back up to the surface as a chain of bubbles') }
        ],
        answer: 1,
        reveal: q(
          'Khí bơm vào ruột bị nén và đẩy ra mọi phía. Khi nhấn ruột xuống nước, khí thoát qua lỗ thủng, đẩy nước thành bọt nhẹ hơn nước nên nổi lên ngay tại chỗ đó.',
          'Pumped air is compressed inside and pushes outward. Under water, air escapes through the hole, forming bubbles much lighter than water that rise from the puncture.'
        )
      },

      explore: {
        intro: q(
          'Ruột mẫu giả sử: bơm phồng vừa, một lỗ 1 mm, sâu 10 cm, 20 bọt trong 10 giây. Mọi ca trò 1 đều giả sử. Đoán trước.',
          'Supposed baseline tube: moderate air, 1 mm hole, 10 cm deep, 20 bubbles in 10 s. Game 1 cases are supposed. Guess first.'
        ),
        widget: 'p8-tube-bubbles/lab',
        tasks: [
          { id: 'p8vr-t1', auto: true, text: q('Mở Bọt ra nhiều hơn hay ít hơn? Đoán đúng ngay lần đầu ở 4 câu.', 'Open More bubbles or fewer? Get 4 cases right on the first guess.') },
          { id: 'p8vr-t2', auto: true, text: q('Mở Dấu này nói gì? Đoán đúng ngay lần đầu ở 4 câu.', 'Open What does this clue say? Get 4 cases right on the first guess.') },
          { id: 'p8vr-t3', auto: false, text: q('Tự trả lời rồi đánh dấu: trong sáu ca vừa đoán, những ca làm đổi số bọt có chung điều gì?', 'Answer for yourself, then tick: in the six cases, what do the ones that changed the bubble count have in common?') }
        ]
      },

      why: {
        blocks: [
          {
            type: 'chain',
            title: q('Bên trong và bên ngoài khúc ruột dưới nước có những lực nào?', 'What forces act inside and outside a submerged tube?'),
            items: [
              { svg: figCompressed, alt: altCompressed,
                text: q('Ruột xe là ống cao su kín; khi bơm, khí bị nén và đẩy ra mọi phía.', 'An inner tube is a sealed rubber ring; pumped air pushes outward in all directions.') },
              { svg: figCompressed, alt: altCompressed,
                text: q('**Áp suất** cho biết **áp lực** tác dụng lên mỗi đơn vị **diện tích bị ép** mạnh cỡ nào.', '**Pressure** tells how strongly **normal force** pushes on each unit of **pressed area**.') },
              { svg: figCompressed, alt: altCompressed,
                text: q('Không khí quanh ta cũng tạo **áp suất khí quyển** ép lên mọi vật.', 'Surrounding air also creates **atmospheric pressure** pressing on every object.') },
              { svg: figWaterPress, alt: altWater,
                text: q('Nước trong chậu cũng tạo **áp suất chất lỏng**, ép vào mọi mặt khúc ruột đang dìm.', 'Water in the tub also creates **liquid pressure**, pushing inward on every submerged surface.') },
              { svg: figBuoyant, alt: altBuoyant,
                text: q('Khí nhẹ hơn nước rất nhiều nên **lực đẩy Archimedes** nâng từng bọt đi lên.', 'Air is far lighter than water, so **buoyant force** lifts each bubble upward.') }
            ]
          },
          { type: 'callout', kind: 'myth', text: q('Bơm càng căng càng tốt? Không: bơm quá mức ghi trên vỏ xe có thể làm ruột nổ.', 'Is pumping harder always better? No: exceeding the tire’s rated limit can burst the tube.') },
          {
            type: 'check',
            question: mc('p8vr-c1', 'explain',
              q('Giả sử hai ruột có lỗ nhỏ y hệt nhau, dìm sâu bằng nhau; ruột trái bơm căng bọt ra liên tục, ruột phải mềm xìu gần như không có bọt. Vì sao?',
                'Suppose two tubes have identical tiny holes at the same depth; the firm left tube streams bubbles while the soft right tube barely does. Why?'),
              [
                [q('Ruột căng chiếm nhiều chỗ nên đẩy nhiều nước hơn, nước bị đẩy sủi thành bọt', 'A firm tube takes up more room, pushes more water aside and makes that water froth'),
                  q('Thả một cái chai kín thật to vào chậu, nước bị đẩy ra rất nhiều; có hàng bọt nào không?', 'Push a big sealed bottle into the tub and lots of water moves. Do you see a line of bubbles?')],
                [q('Áp suất khí trong ruột trái lớn hơn áp suất nước ngoài lỗ; ruột phải gần bằng nhau', 'Air pressure inside the left tube far exceeds water pressure; on the right both are nearly equal'),
                  q('Khí chỉ đẩy nước ra thành bọt mạnh khi áp suất bên trong vượt hẳn áp suất nước ép ngoài lỗ.', 'Air pushes water aside strongly only when inside air pressure clearly beats outside water pressure.'), true],
                [q('Ruột mềm thì lỗ bị dúm lại nhỏ hơn, bọt ra nhỏ li ti tới mức mắt không thấy được', 'In a soft tube the hole puckers smaller, so its bubbles are too tiny for the eye to see'),
                  q('Đề nói hai lỗ thế nào với nhau? Vậy còn thứ gì khác giữa hai ruột?', 'What does the question say about the two holes? So what else differs between the tubes?')],
                [q('Ruột mềm chìm nặng hơn nên bọt bị giữ lại phía dưới, không nổi lên mặt nước được', 'The soft tube sits heavier in water, so its bubbles are held below and cannot rise'),
                  q('Lỗ của ruột phải nằm ở mặt trên. Có gì chặn bọt nổi lên không?', 'The hole on the right is on top. Is anything there to stop bubbles from rising?')]
              ],
              q('Ở ruột trái bơm căng, áp suất khí bên trong lớn hơn hẳn áp suất nước bên ngoài nên khí đẩy nước ra liên tục tạo bọt. Ở ruột phải mềm xìu, áp suất hai bên gần bằng nhau nên khí khó thoát ra.',
                'In the firm left tube, inside air pressure far exceeds outside water pressure, driving steady bubbles. In the soft right tube, both pressures are nearly equal, so air barely escapes.'),
              { svg: figC1, alt: q('Hai chậu nước cùng độ sâu: ruột trái căng ra nhiều bọt, ruột phải mềm không thấy bọt, hỏi vì sao.', 'Two tubs at equal depth: firm left tube streams bubbles, soft right tube has none, asking why.') })
          },
          {
            type: 'chain',
            title: q('Thợ sửa xe còn tìm lỗ thế nào ngoài dìm nước?', 'How else do mechanics locate leaks besides water?'),
            items: [
              { svg: figListen, alt: altListen,
                text: q('Trước khi dìm nước, thợ hay lắng nghe tiếng xì hoặc đưa ruột gần môi, gần má.', 'Before dunking, mechanics often listen for hissing or pass the tube near lips or cheek.') },
              { svg: figRealNum, alt: q('Hướng dẫn từ Park Tool: bơm ruột phồng ít nhất gấp đôi bề ngang rồi mới tìm lỗ.', 'Park Tool advice: inflate the tube to at least twice its normal width before searching.'),
                text: q('Hãng Park Tool dặn bơm ruột phồng ít nhất gấp đôi bề ngang rồi mới tìm lỗ.', 'Park Tool advises inflating the tube to at least twice its normal width before checking.') },
              { svg: figRealNum, alt: q('Nghe và cảm nhận trước, chưa thấy mới dìm nước; ruột không thủng cũng mất hơi theo tuần.', 'Listen and feel first, then dunk if needed; even unpunctured tubes lose air over weeks.'),
                text: q('Nghe và cảm nhận trước, chưa thấy thì dìm nước; ruột lành cũng mất hơi trong vài tuần.', 'Listen and feel first, then dunk; even intact tubes slowly lose air over several weeks.') }
            ]
          },
          { type: 'callout', kind: 'myth', text: q('Ruột nào xẹp cũng do cán đinh? Không: ruột không thủng vẫn mất hơi dần sau vài tuần.', 'Does every soft tire mean a nail? No: even intact tubes gradually lose air over weeks.') },
          {
            type: 'check',
            question: mc('p8vr-c2', 'real-world',
              q('Giả sử lỗ rất nhỏ, mới dìm sơ thì chưa thấy gì. Cách nào sau đây dễ tìm ra lỗ nhất?',
                'Suppose the puncture is very tiny and a quick dunk shows nothing. Which method finds it most easily?'),
              [
                [q('Bơm ruột phồng hơn bình thường, nhấn chìm từng khúc rồi xoay thật chậm để soi bọt', 'Inflate fuller than normal, submerge one section at a time, and turn slowly'),
                  q('Bơm phồng làm tăng áp suất và giãn nhẹ lỗ; nhấn chìm từng khúc và xoay chậm giúp thấy bọt li ti.', 'Extra inflation raises pressure and opens the hole slightly; turning each dunked section slowly reveals tiny bubbles.'), true],
                [q('Xả bớt hơi cho ruột thật mềm để dễ gập gọn và dìm một lần hết cả vòng ruột', 'Let air out and dunk the whole tube at once'),
                  q('Nhìn lại câu trước: ruột mềm xìu thì bọt ra thế nào?', 'Look back at the last question: how did the soft tube bubble?')],
                [q('Thả cho cả vòng ruột nổi tự do trên mặt nước trong chậu rồi ngồi chờ bọt xuất hiện', 'Let the whole tube float freely on top of the water and wait for bubbles to appear'),
                  q('Nếu phần có lỗ đang nổi trên không khí chứ không ngập nước thì có tạo được bọt nước không?', 'If the punctured side sits above the water surface, can it form underwater bubbles?')],
                [q('Dùng tay khuấy nước trong chậu thật mạnh cho nước chảy xiết để bọt mau hiện ra hơn', 'Stir the tub water hard with your hand so fast currents make tiny bubbles show sooner'),
                  q('Khuấy nước tung toé sẽ tạo thêm đầy bọt nhiễu làm dễ nhìn hay khó nhìn lỗ nhỏ hơn?', 'Stirring creates lots of stray bubbles—does that help or hide a tiny leak?')]
              ],
              q('Bơm ruột phồng hơn bình thường làm khí đẩy mạnh hơn và lỗ giãn nhẹ ra; nhấn chìm từng khúc rồi xoay thật chậm giúp mắt kịp thấy hàng bọt nhỏ.',
                'Inflating fuller boosts air pressure and slightly widens the pinhole; dunking one section at a time and turning slowly lets you spot faint bubbles.'),
              { svg: figC2, alt: q('Khúc ruột có lỗ rất nhỏ trong chậu nước chưa thấy bọt, hỏi chọn cách tìm nào dễ nhất.', 'Tube with a tiny unseen hole in a water tub, asking which search method works best.') })
          },
          { type: 'callout', kind: 'warning', text: q('Tháo bánh, cạy vỏ, mài và dán keo là việc của người lớn; keo vá mùi gắt, làm chỗ thoáng, xa lửa; không bơm quá mức ghi trên vỏ xe.', 'Adults handle wheel removal, levers, sanding, and glue; glue fumes need fresh air away from fire; never pump past the tire limit.') }
        ]
      },

      summary: {
        figure: { svg: figSummary, alt: q('Tóm tắt bốn ý: khí nén đẩy ra, nước ép vào, bọt nổi lên, bơm đúng mức an toàn.', 'Summary of four points: compressed air pushes out, water pushes in, bubbles rise, safe pressure.') },
        keyPoints: [
          { svg: figCompressed, alt: altCompressed, text: q('Khí bơm vào ruột bị nén và tạo áp suất đẩy ra mọi phía.', 'Pumped air is compressed and pushes outward on every wall.') },
          { svg: figWaterPress, alt: altWater, text: q('Nước trong chậu cũng ép vào mọi mặt khúc ruột đang dìm.', 'Tub water also presses inward on every submerged surface.') },
          { svg: figBuoyant, alt: altBuoyant, text: q('Khí nhẹ hơn nước nên lực đẩy Archimedes nâng bọt nổi lên.', 'Lighter than water, escaping air rises as buoyant bubbles.') },
          { svg: figListen, alt: altListen, text: q('Có thể nghe xì, rà gần má, dìm nước; không bơm quá mức.', 'Listen, feel near cheek, or dunk; never exceed rated pressure.') }
        ],
        links: [
          { lesson: 'p8-pressure', note: q('Nối Áp suất: áp lực khí đẩy lên miếng vá phụ thuộc hiệu áp suất và diện tích.', 'Links to Pressure: net force on a patch depends on pressure difference and area.') },
          { lesson: 'p8-fluid-pressure', note: q('Nối Áp suất chất lỏng: nước ép vào ruột càng mạnh khi dìm càng sâu.', 'Links to Liquid pressure: water presses harder on the tube at greater depth.') }
        ]
      },

      practice: {
        questions: [
          mc('p8vr-p1', 'connect',
            q('Nối Áp suất chất lỏng: giả sử một cái ruột bơm rất nhẹ tay, có một lỗ; đặt lỗ sâu 5 cm thì bọt ra lác đác, đưa xuống sâu 60 cm thì hết bọt. Vì sao?',
              'Link to Liquid pressure: suppose a very lightly inflated tube has one hole; at 5 cm depth sparse bubbles appear, at 60 cm they stop. Why?'),
            [
              [q('Nước ở sâu lạnh hơn nên khí trong ruột co lại, không còn đủ khí để chui ra lỗ', 'Deeper water is colder, so the air shrinks and too little is left to come out'),
                q('Trong một thùng nước, chỗ sâu 5 cm và 60 cm lạnh khác nhau nhiều không? Thứ gì khác hẳn?', 'In one tank, is water at 60 cm much colder than at 5 cm? What is clearly different?')],
              [q('Đường từ lỗ lên mặt nước dài hơn nên bọt tan hết vào nước trước khi nổi tới nơi', 'The way up is longer, so the bubbles dissolve completely before they reach the top'),
                q('Nhìn ngay tại lỗ ở độ sâu 60 cm thì có bọt nào chui ra không? Đề nói gì?', 'Look right at the hole at 60 cm: does any bubble come out? What does the question say?')],
              [q('Xuống sâu 60 cm áp suất nước vượt quá áp suất khí trong ruột nên hết bọt', 'At 60 cm water pressure rises past inside air pressure, so bubbles stop'),
                q('Áp suất chất lỏng tăng theo độ sâu; xuống 60 cm áp suất nước thắng áp suất khí bơm nhẹ nên hết bọt.', 'Liquid pressure increases with depth; at 60 cm water pressure beats the light air pressure inside.'), true],
              [q('Càng xuống sâu lực đẩy Archimedes càng yếu nên bọt không nổi được', 'Deeper down the buoyant force is weaker, so bubbles cannot rise'),
                q('Lực đẩy Archimedes phụ thuộc độ sâu hay phụ thuộc phần nước bị chiếm chỗ?', 'Does buoyant force depend on depth, or on how much water is pushed aside?')]
            ],
            q('Áp suất chất lỏng tăng theo độ sâu. Vì ruột bơm rất nhẹ tay, khi đưa lỗ xuống sâu 60 cm thì áp suất nước ép vào vượt quá áp suất khí đẩy ra nên bọt không thoát ra được nữa.',
              'Liquid pressure increases with depth. Because the tube is very lightly inflated, water pressure at 60 cm exceeds inside air pressure, stopping bubbles from forming.'),
            { svg: figP1, alt: q('Hai chậu nước: lỗ sâu 5 cm có bọt lác đác, lỗ sâu 60 cm không có bọt, hỏi vì sao.', 'Two tubs: hole at 5 cm has sparse bubbles, hole at 60 cm has none, asking why.') }),
          mc('p8vr-p2', 'find-error',
            q('Bạn Khoa nói: "Bọt là không khí nằm sẵn trong nước, dìm cái gì vô cũng ra bọt như vậy thôi!". Vì sao bạn Khoa nhầm?',
              'Khoa says: "Bubbles are just air already in water—dunking anything makes bubbles like that!" Why is Khoa wrong?'),
            [
              [q('Khí có sẵn trong nước thật, nhưng chỉ ra khi nước bị khuấy mạnh', 'There is air in water, but it only comes out when stirred hard'),
                q('Chú sửa xe có khuấy nước đâu, vậy hàng bọt ấy lấy khí từ chỗ nào?', 'The mechanic did not stir the water, so where does that line of bubbles get its air?')],
              [q('Bọt là không khí bám ngoài mặt cao su, dìm lâu thì bong ra dần tới khi hết', 'The bubbles are air clinging to the rubber, slowly coming off until none is left'),
                q('Khí bám thì bám khắp mặt ruột. Sao bọt cứ chạy hoài từ một điểm?', 'Clinging air covers the whole surface. Why do bubbles keep coming from one point?')],
              [q('Bọt là khí sẵn trong nước, nhưng chỉ vật mềm như cao su mới ép được khí ấy ra ngoài', 'The bubbles are air in the water, but only soft things such as rubber can press it out'),
                q('Dìm một cái ruột lành cũng mềm y như vậy thì có hàng bọt nào chạy lên không?', 'Dunk a sound tube that is just as soft: does a line of bubbles run up?')],
              [q('Bọt chỉ chạy liên tục từ đúng chỗ thủng vì khí nén trong ruột thoát ra', 'Steady bubbles stream from one puncture as compressed air escapes inside'),
                q('Nếu là khí sẵn trong nước thì mọi điểm trên ruột đều giống nhau; hàng bọt liên tục ở một điểm là khí từ trong ruột.', 'If bubbles came from water, every spot would match; a continuous stream from one point is air escaping the tube.'), true]
            ],
            q('Khi mới dìm có thể vài bọt nhỏ bám trên mặt vật rồi thôi, nhưng ở ruột thủng thì hàng bọt chạy liên tục từ đúng một điểm. Đó là khí bị nén trong ruột thoát qua lỗ thủng.',
              'A few stray bubbles may cling at first, yet a punctured tube streams bubbles steadily from one exact spot because compressed air inside escapes through the hole.'),
            { svg: figP2, alt: q('Khung ghi lời bạn Khoa nói bọt là khí sẵn trong nước, dìm vật nào cũng ra vậy, hỏi bạn Khoa nhầm ở đâu.', 'Frame quoting Khoa saying bubbles are air in water from anything dunked, asking where Khoa is wrong.') }),
          mc('p8vr-p3', 'what-if',
            q('Giả sử lỗ nằm ở mặt dưới của khúc ruột đang nằm ngang dưới nước. Con thấy bọt nổi lên từ đâu và muốn biết đúng lỗ thì làm gì?',
              'Suppose the hole is on the underside of a horizontal submerged tube. Where do bubbles rise, and how do you find the exact hole?'),
            [
              [q('Bọt nổi ngay trên lỗ; chỗ nào có bọt trên mặt nước thì bấm tay thẳng xuống', 'Bubbles rise right above the hole; press straight down below where they surface'),
                q('Phía trên cái lỗ ấy là gì: nước trống hay thân ruột?', 'What lies right above that hole: open water or the tube itself?')],
              [q('Bọt men theo thành ống lên mép rồi nổi; xoay ruột cho chỗ ấy lên trên', 'Bubbles slide around the tube wall to the sides and rise; roll it face-up'),
                q('Thân ống chặn phía trên nên bọt trượt vòng lên mép rồi nổi; xoay ruột lên trên sẽ nhìn rõ đúng lỗ.', 'The tube blocks straight rise so bubbles slide around the sides; rolling that spot upward reveals the hole.'), true],
              [q('Bọt không ra được vì lỗ úp xuống; muốn tìm thì phải bơm thật căng rồi thả cho ruột nổi', 'No bubbles come out as the hole faces down; pump it very firm and let the tube float to find it'),
                q('Khí nén đẩy ra mọi phía. Lỗ nằm dưới thì khí có ra được không?', 'Compressed air pushes every way. Can it leave through a hole on the underside?')],
              [q('Bọt gom lại dưới bụng ruột rồi ra ở hai đầu khúc ruột; lỗ nằm ở gần đầu nào nhiều bọt hơn', 'Bubbles gather below and come out at the two ends; the hole is near the end with more bubbles'),
                q('Thân ruột tròn chứ không phẳng. Bọt ở dưới bụng sẽ trượt về phía nào ngắn nhất để lên?', 'The tube is round, not flat. Which is the shortest way up for a bubble under it?')]
            ],
            q('Vì bị thân ống chặn phía trên, bọt khí trượt men theo mặt ngoài thành ống lên hai bên mép rồi mới nổi thẳng lên. Khi thấy bọt từ bên hông, chỉ cần xoay khúc ruột cho mặt dưới lên trên là thấy đúng lỗ.',
              'Blocked above by the tube, bubbles slide around the curved wall to the sides before rising. When you see side bubbles, roll the tube so the underside faces up to spot the exact hole.'),
            { svg: figP3, alt: q('Khúc ruột nằm ngang dưới nước có chấm đỏ ở mặt dưới, hỏi bọt nổi từ đâu và làm gì.', 'Horizontal submerged tube with a red dot on the underside, asking where bubbles rise and what to do.') }),
          {
            id: 'p8vr-p4', type: 'numeric', kind: 'compute',
            prompt: q(
              'Giả sử khí trong ruột ép ra 300 000 Pa, không khí ngoài ép vào 100 000 Pa; miếng vá rộng 6 cm². Lực tổng cộng đẩy miếng vá ra ngoài bằng mấy niuton?',
              'Suppose air inside pushes out at 300 000 Pa, outside air pushes in at 100 000 Pa, and a 6 cm² patch covers the hole. What net force in newtons pushes the patch outward?'
            ),
            figure: { svg: figP4, alt: q('Miếng vá cam rộng 6 cm², bên trong 300 000 Pa, bên ngoài 100 000 Pa, hỏi lực đẩy ra bao nhiêu N.', 'Orange 6 cm² patch with 300 000 Pa inside and 100 000 Pa outside, asking net outward force in N.') },
            answer: 120, tolerance: 0, unit: q('N', 'N'),
            commonErrors: [
              { value: 180, feedback: q('Con chỉ tính lực khí bên trong mà quên trừ phần không khí 100 000 Pa đang ép vào từ bên ngoài rồi?', 'You found only the inward air push and forgot to subtract the 100 000 Pa outside air pushing back?') },
              { value: 60, feedback: q('Con đang tính lực của không khí bên ngoài ép vào chứ chưa phải lực chênh lệch đẩy miếng vá ra nhé?', 'That is only the outside air force pushing in, not the net outward force on the patch?') },
              { value: 1200000, feedback: q('Con nhân thẳng với 6 cm² mà quên đổi 6 cm² ra mét vuông trước khi nhân với Pa rồi?', 'You multiplied straight by 6 cm² instead of converting 6 cm² to square metres before multiplying by Pa?') }
            ],
            wrongFeedback: q('Kiểm lại ba bước: tìm hiệu áp suất trong trừ ngoài, đổi 6 cm² ra m², rồi lấy hiệu áp suất nhân diện tích nhé?', 'Recheck three steps: subtract outside pressure from inside, convert 6 cm² to m², then multiply pressure difference by area?'),
            hint: q('Hiệu áp suất đẩy ra là mấy Pa? 1 m² bằng mấy cm² nên 6 cm² bằng mấy m²? Nhân hai số lại được mấy N?', 'What is the net pressure in Pa? How many cm² in 1 m², so what is 6 cm² in m²? Multiply them for N?'),
            explain: q('Hiệu áp suất đẩy miếng vá ra là 300 000 − 100 000 = 200 000 Pa. Đổi 6 cm² = 0,0006 m². Lực đẩy ra là 200 000 × 0,0006 = 120 N; nhờ vỏ xe ôm bên ngoài nên miếng vá không bị bung.',
              'Net outward pressure is 300 000 − 100 000 = 200 000 Pa. Converting 6 cm² = 0.0006 m², the net force is 200 000 × 0.0006 = 120 N; the outer tire holds the patch from popping off.')
          },
          {
            id: 'p8vr-p5', type: 'order', kind: 'explain',
            prompt: q(
              'Con xếp đúng 5 chặng tìm chỗ thủng của ruột xe bằng chậu nước.',
              'Put the 5 steps of finding a bicycle tube puncture in a water tub in order.'
            ),
            figure: { svg: figP5, alt: q('Năm ô số trống đánh số 1, 2, 3, 4, 5 nối bằng mũi tên cho câu sắp xếp năm chặng.', 'Five empty numbered boxes 1 to 5 linked by arrows for ordering five steps.') },
            items: [
              { text: q('Bơm hơi cho ruột xe phồng lên rõ rệt', 'Pump air so the inner tube inflates clearly') },
              { text: q('Nhấn một khúc ruột chìm hẳn trong chậu nước', 'Press one tube section completely under water') },
              { text: q('Khí chui qua lỗ, đẩy nước ra thành bọt', 'Air escapes the hole, pushing water into bubbles') },
              { text: q('Bọt tách khỏi thành ống rồi nổi lên mặt nước', 'Bubbles detach from the wall and rise to the top') },
              { text: q('Bấm tay giữ đúng chỗ ấy và đánh dấu lại', 'Hold that exact spot with a finger and mark it') }
            ],
            wrongFeedback: q('Chưa đúng trình tự. Con tìm xem chặng nào phải xảy ra rồi thì chặng kia mới bắt đầu được?', 'Not the right order yet. Which stage must happen before another can begin?'),
            hint: q('Thử lấy từng cặp thẻ mà hỏi: việc nào là nguyên nhân, việc nào là kết quả?', 'Take the cards in pairs and ask: which one is the cause and which is the result?'),
            explain: q('Bơm hơi cho ruột phồng -> nhấn chìm một khúc trong chậu -> khí chui qua lỗ tạo bọt -> bọt tách khỏi thành ống nổi lên mặt nước -> bấm tay giữ và đánh dấu.',
              'Inflate the tube -> dunk a section -> air forms bubbles at the hole -> bubbles detach and rise -> hold and mark the spot.')
          },
          mc('p8vr-p6', 'real-world',
            q('Bảng bốn loại ruột xe giả sử: con cần loại ít nhất 14 ngày mới phải bơm lại và nặng không quá 150 g. Chọn loại nào?',
              'Table of four supposed tube types: you need at least 14 days between pumps and mass at most 150 g. Which type fits?'),
            [
              [q('Loại A, vì giữ hơi được tới 40 ngày là lâu nhất trong bảng', 'Type A, holding air for 40 days, the longest in the table'),
                q('Loại A giữ hơi 40 ngày nhưng nặng tới 260 g có đạt mức không quá 150 g không?', 'Type A lasts 40 days, yet is 260 g within the 150 g mass limit?')],
              [q('Loại B, vì chỉ nặng 90 g là nhẹ nhất trong cả bốn loại', 'Type B, weighing only 90 g, the lightest of all four'),
                q('Loại B nhẹ 90 g nhưng chỉ 5 ngày phải bơm lại có đạt ít nhất 14 ngày không?', 'Type B is 90 g, yet does 5 days meet the 14-day minimum?')],
              [q('Loại C, giữ hơi 21 ngày và nặng 140 g, đạt cả hai mức', 'Type C: lasts 21 days and weighs 140 g, meets both limits'),
                q('Loại C đạt đồng thời hai điều kiện: 21 ngày (≥ 14 ngày) và 140 g (≤ 150 g).', 'Type C passes both limits: 21 days (≥ 14 days) and 140 g (≤ 150 g).'), true],
              [q('Loại D, giữ hơi 10 ngày và nặng 190 g, nằm ở khoảng giữa', 'Type D, lasting 10 days and weighing 190 g in the middle'),
                q('So 10 ngày với mốc 14 ngày và 190 g với mốc 150 g xem loại D có đạt mức nào không?', 'Compare 10 days with 14 days and 190 g with 150 g—does Type D pass either?')]
            ],
            q('Chỉ loại C đạt cả hai điều kiện: 21 ngày mới phải bơm lại (≥ 14 ngày) và nặng 140 g (≤ 150 g). Loại A quá nặng (260 g), loại B quá mau mềm (5 ngày), loại D trượt cả hai.',
              'Only Type C meets both requirements: 21 days (≥ 14 days) and 140 g (≤ 150 g). A is too heavy (260 g), B loses air too fast (5 days), and D fails both.'),
            { svg: figP6, alt: q('Bảng bốn loại ruột xe giả sử: A 40 ngày 260 g; B 5 và 90; C 21 và 140; D 10 và 190.', 'Table of four supposed tubes: A 40 days 260 g; B 5 and 90; C 21 and 140; D 10 and 190.') })
        ]
      },

      apply: {
        intro: q(
          'Ba tình huống giả sử về bánh trái mềm mỗi sáng, phép thử độ sâu dìm ruột và lời em nhỏ về lỗ thủng nhỏ.',
          'Three supposed cases on a rear tire going soft daily, a fair depth test, and a sibling’s view on tiny holes.'
        ),
        questions: [
          mc('p8vr-a1', 'real-world',
            q('Giả sử hai bánh thay ruột mới cùng ngày; bánh trái mềm mỗi sáng, bánh phải vẫn căng; dìm thân ruột trái không bọt; van trái mất nắp, dính cát. Nghi gì và kiểm sao?',
              'Suppose two wheels get new tubes the same day; left goes soft daily while right stays firm; dunking the left tube body shows no bubbles; left valve cap is missing and sandy. Suspect and test?'),
            [
              [q('Nghi van đóng không kín; bơm hai bánh như nhau, nhỏ nước rửa chén pha loãng lên miệng van trái và phải để so bong bóng', 'Suspect a leaky valve; pump both alike, put diluted dish soap on both valves to compare bubbles'),
                q('Nhỏ nước xà phòng loãng lên cả hai miệng van sau khi bơm như nhau kiểm trực tiếp xem van trái có xì không.', 'Putting soapy water on both equally pumped valves directly checks whether the left valve is leaking.'), true],
              [q('Nghi vỏ bánh trái mỏng hơn nên giữ hơi kém; đổi hai vỏ xe cho nhau rồi đạp thử một tuần xem bánh nào mềm trước', 'Suspect a thinner left tyre; swap the two tyres and ride for a week to see which wheel softens first'),
                q('Bộ phận nào giữ hơi: vỏ xe hay ruột và van? Dìm nước đã cho biết gì về ruột?', 'Which part holds the air: the tyre, or the tube and valve? What did the dunk test show?')],
              [q('Nghi ruột trái có lỗ quá bé nên không thấy bọt; thay luôn ruột mới và nắp van mới cùng một lúc rồi chờ xem', 'Suspect a hole too small to see; fit a new tube and a new valve cap at the same time and wait'),
                q('Thay hai thứ cùng lúc, nếu hết xì thì con biết lỗi nằm ở thứ nào?', 'If you change two things at once and it stops leaking, which one was at fault?')],
              [q('Nghi bánh trái chở nặng hơn nên hơi bị ép ra; bớt đồ trên xe, sáng mai bóp thử bánh trái rồi kết luận', 'Suspect a heavier load squeezed air out; carry less, press the left tyre next morning and decide'),
                q('Nếu do nặng thì hơi bị ép ra bằng đường nào, khi thân ruột không có lỗ?', 'If weight were the cause, which way did the air get out when the tube has no hole?')]
            ],
            q('Thân ruột không có bọt còn đầu van mất nắp, dính cát nên nghi van đóng không kín trước. Bơm hai bánh như nhau rồi nhỏ nước rửa chén pha loãng lên miệng cả hai van để so xem van trái có phồng bong bóng không.',
              'With no bubbles on the tube body and a sandy uncapped valve, suspect a leaky valve first. Pump both equally and apply diluted dish soap to both valve mouths to see if the left forms a bubble.'),
            { svg: figA1, alt: q('Hai khung so sánh bánh trái mềm van dính cát và bánh phải căng, hỏi nghi gì và kiểm thế nào.', 'Two frames comparing soft left wheel with sandy valve and firm right wheel, asking what to suspect and test.') }),
          mc('p8vr-a2', 'real-world',
            q('Giả sử một nhóm muốn biết dìm sâu hơn có làm bọt ra ít hơn không với ruột bơm rất nhẹ tay. Bày thử sao cho công bằng?',
              'Suppose a group tests whether dunking deeper gives fewer bubbles using a very lightly inflated tube. How to run a fair test?'),
            [
              [q('Dùng hai cái ruột khác cỡ ở hai chậu khác nhau: ruột nhỏ dìm nông ở chậu nhựa, ruột to dìm sâu ở xô nước lớn', 'Use two different tube sizes in two containers: dunk the small tube shallow and the big tube deep'),
                q('Khác cỡ ruột và khác lỗ thì làm sao biết số bọt đổi là do độ sâu chứ không phải do lỗ khác nhau?', 'Different tubes and holes hide whether depth or tube differences caused the bubble count to change.')],
              [q('Dìm nông trước đếm 10 giây rồi giữ nguyên không bơm thêm, đưa xuống sâu đếm tiếp 10 giây sau khi khí đã thoát bớt', 'Dunk shallow for 10 s, then without re-pumping dunk deep for 10 s after air has already escaped'),
                q('Lần sau ruột đã bị xì bớt hơi rồi thì áp suất trong ruột còn giống lần trước không?', 'After air already escaped in the first trial, is inside pressure still equal in the deeper trial?')],
              [q('Đếm bọt trong 5 giây lúc dìm nông rồi so với số bọt đếm trong 20 giây lúc dìm sâu ở cùng một cái xô', 'Count bubbles for 5 s at shallow depth and compare with 20 s at deep depth in the same bucket'),
                q('Thời gian đếm khác nhau (5 giây và 20 giây) thì so trực tiếp số bọt có công bằng không?', 'Counting for 5 s versus 20 s makes a direct bubble comparison unfair.')],
              [q('Cùng ruột bơm rất nhẹ tay, cùng lỗ, trước mỗi lần bơm lại đúng số lần, đếm trong 10 giây; chỉ đổi độ sâu và lặp nhiều lần', 'Same lightly inflated tube and hole, same pump strokes each time, count 10 s; vary only depth and repeat'),
                q('Giữ nguyên ruột, lỗ, số lần bơm và thời gian 10 giây, chỉ đổi độ sâu và lặp lại nhiều lần là phép thử công bằng.', 'Keeping tube, hole, pump strokes, and 10 s constant while varying only depth across repeats is fair.'), true]
            ],
            q('Phép thử công bằng giữ nguyên một ruột bơm rất nhẹ tay, cùng một lỗ, trước mỗi lần đo bơm lại đúng số lần bơm và đếm bọt trong cùng 10 giây; chỉ thay đổi độ sâu của lỗ và làm lặp nhiều lần.',
              'A fair test keeps one lightly inflated tube and hole, resets with the same pump strokes before each trial, and counts for 10 s, changing only hole depth across repeated trials.'),
            { svg: figA2, alt: q('Hai khung trung tính nhóm A và nhóm B, hỏi bày thử công bằng kiểm tra độ sâu và số bọt.', 'Two neutral frames group A and group B, asking how to set up a fair depth-vs-bubbles test.') }),
          {
            id: 'p8vr-a3', type: 'open', kind: 'explain',
            prompt: q(
              'Em nhỏ nói: "Lỗ có chút xíu, kệ nó, sáng nào cũng bơm là được!". Con trả lời em thế nào?',
              'A younger sibling says: "The hole is tiny—leave it and just pump every morning!" How do you reply?'
            ),
            figure: { svg: figA3, alt: q('Khung trung tính ghi lời em nhỏ nói lỗ chút xíu kệ nó sáng nào cũng bơm, hỏi con trả lời sao.', 'Neutral frame quoting sibling saying leave the tiny hole and pump daily, asking how you reply.') },
            points: [
              q('Lỗ nhỏ vẫn làm mất hơi dần, đạp giữa đường dễ xẹp bánh phải dắt bộ.', 'A tiny hole keeps leaking air, risking a flat tire mid-ride.'),
              q('Bánh non hơi dễ làm ruột bị kẹp với vành khi qua ổ gà, gây rách nặng hơn.', 'Under-inflated tires easily pinch the tube against the rim over bumps.'),
              q('Nhờ người lớn tìm đúng lỗ và vá sớm vừa đỡ tốn công bơm vừa đi học an toàn.', 'Having an adult find and patch it early saves daily pumping and keeps rides safe.')
            ],
            model: q(
              'Đừng kệ em ơi! Lỗ nhỏ nhưng khí nén vẫn xì dần, đạp đi học giữa đường dễ xẹp lép phải dắt bộ. Bánh non hơi đi qua gờ đá còn dễ làm ruột bị kẹp vào vành gây rách thêm. Mình nhờ người lớn dìm nước tìm đúng lỗ rồi vá gọn một lần là đi êm và an toàn hơn hẳn.',
              'Don’t leave it! Compressed air keeps leaking out, so the tire can go flat mid-ride. Riding soft over bumps also pinches the tube against the rim and makes worse tears. Asking an adult to find and patch the hole once saves daily pumping and keeps rides safe.'
            ),
            explain: q('Câu trả lời cần nêu rủi ro xẹp bánh giữa đường, nguy cơ bánh non hơi bị kẹp ruột với vành gây rách nặng hơn, và lợi ích của việc nhờ người lớn vá sớm để đi lại an toàn.',
              'A strong reply notes going flat mid-ride, pinching the tube against the rim when soft, and asking an adult to patch it early for safe rides.')
          }
        ],
        mission: q(
          'Nhiệm vụ ở nhà: nhờ người lớn chọc một lỗ nhỏ xíu trên thân chai nhựa mềm rỗng có nắp; con dìm chai vào chậu nước, bóp nhẹ rồi bóp mạnh, đếm bọt trong 5 giây mỗi kiểu, làm 3 lần; viết 2 câu nói vì sao khác nhau.',
          'At-home task: ask an adult to poke one tiny hole in an empty soft plastic bottle with its cap on; submerge it in a water tub, squeeze gently then firmly, count bubbles for 5 s each across 3 trials; write 2 sentences explaining the difference.'
        )
      },

      review: {
        cards: [
          { id: 'p8vr-r1', front: q('Khi bơm hơi vào ruột xe, khí bên trong tác dụng lên thành ống ra sao?', 'When you pump air into an inner tube, how does the air act on the walls?'),
            back: q('Khí bị nén lại và tạo áp suất đẩy ra mọi phía của thành ruột xe.', 'The air is compressed and creates pressure pushing outward on every wall.') },
          { id: 'p8vr-r2', front: q('Vì sao bọt khí thoát ra từ lỗ thủng dưới nước lại nổi lên mặt nước?', 'Why do air bubbles escaping a submerged puncture rise to the surface?'),
            back: q('Vì khí nhẹ hơn nước rất nhiều nên lực đẩy Archimedes nâng các bọt khí đi lên.', 'Because air is much lighter than water, buoyant force lifts the bubbles upward.') },
          { id: 'p8vr-r3', front: q('Ngoài dìm nước, thợ sửa xe còn dùng cách nào để tìm chỗ thủng trước?', 'Besides dunking in water, how else do mechanics check for leaks first?'),
            back: q('Thợ bơm ruột phồng rồi lắng nghe tiếng xì hoặc đưa ruột lướt gần môi, gần má.', 'They inflate the tube and listen for hissing or feel for air near lips or cheek.') },
          { id: 'p8vr-r4', front: q('Ruột xe mới không thủng để yên vài tuần có bị mềm đi không, vì sao?', 'Does a new unpunctured tube go soft over a few weeks, and why?'),
            back: q('Có, vì khí vẫn lọt ra rất chậm qua lớp cao su theo thời gian.', 'Yes, because air seeps very slowly through rubber over weeks.') },
          { id: 'p8vr-r5', front: q('Cần nhớ quy tắc an toàn nào khi sửa và bơm ruột xe đạp?', 'What safety rules matter when repairing and pumping a bike tube?'),
            back: q('Để người lớn tháo bánh, mài và dán keo ở chỗ thoáng xa lửa; không bơm quá mức ghi trên vỏ xe.', 'Let adults remove wheels, sand, and glue in fresh air away from fire; never pump past the tire limit.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
