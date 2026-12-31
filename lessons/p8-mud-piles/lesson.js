/* Lesson: p8-mud-piles — Cừ tràm dưới móng: sao cọc nhỏ đỡ nổi cả căn nhà? /
 * Little wooden piles: how do they hold a house up on mud?
 * Bài mở rộng phần Áp suất (KHTN 8).
 *
 * Kĩ năng đo:
 * - p8-am-why: p8am-c1 p8am-p1 p8am-p2 p8am-p3 p8am-a1
 * - p8-am-act: p8am-c2 p8am-p4 p8am-p5 p8am-p6 p8am-a2 p8am-a3
 *
 * Nguồn tham khảo (đọc/xem ngày 2026-12-31; mục [trích] chỉ đọc đoạn trích đã kiểm chứng):
 * - Trần Quốc Huy, Châu Trường Linh 2018, Tạp chí Khoa học và Công nghệ Đại học Đà Nẵng,
 *   https://jst-ud.vn/jst-ud/article/download/256/256 [trích]:
 *   25 cây trên mỗi mét vuông, cây dài 4,5 m, đầu cừ nằm dưới mực nước ngầm;
 *   đè 10 tấn mỗi mét vuông lún 16,58 mm (khoảng 17 mm), đè 16 tấn lún 29,39 mm.
 * - Cu Ngoc Thang và cộng sự 2025, Geosciences, https://doi.org/10.3390/geosciences15090340 [trích]:
 *   kè bờ sông ở miền Tây đóng cừ tràm 25 cây mỗi mét vuông, dài 5 m; gỗ tràm lâu mục trong đất ngập nước.
 * - Hướng dẫn Xây dựng, https://www.youtube.com/watch?v=icBXbZU4_yY [xem]:
 *   cừ gốc 8–12 cm, dài 4–5 m; đóng vòng ngoài trước rồi vào trong theo hình trôn ốc để ép chặt đất; đầu cừ nằm dưới mực nước ngầm.
 * - Histotell, https://www.youtube.com/watch?v=V6XxoYAT_ms [xem]:
 *   Venice đứng trên cọc gỗ ngắn đóng sát nhau; nhiều cọc không chạm lớp đất cứng; gỗ dưới nước ít oxygen nên lâu mục nhưng vẫn yếu dần.
 *
 * Quy ước số liệu: bài giúp hiểu nguyên lí, không thay thiết kế kĩ sư; mọi con số trong câu hỏi (trừ số đo thật có nguồn ở trên) đều là giả sử (ghi rõ trên màn hình). */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card;

  var INK = '#0f172a', RED = '#dc2626', BLUE = '#1d4ed8', GREEN = '#15803d', LINE = '#334155',
    SLATE = '#64748b', MUD = '#8b7355', MUD_D = '#5c4b37', PILE = '#d97706', PILE_D = '#92400e',
    SAND = '#fde047', SLAB = '#cbd5e1', WATER = '#2563eb';

  function nbVi(s) {
    return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')
      .replace(/(\d) (m²|m|cm|mm|tấn|cây|triệu|nhát|câu|lần)(?![a-zà-ỹ²])/g, '$1\u00a0$2');
  }
  function nbEn(s) {
    return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')
      .replace(/(\d) (m²|m|cm|mm|t|piles?|million|blows?|sentences?|times?)(?![a-z²])/g, '$1\u00a0$2');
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
  function go(x1, y1, x2, y2, c, w) { return S.arrow(x1, y1, x2, y2, c || BLUE, w || 3.4); }

  function piles(x0, w, yTop, len, n) {
    var s = '', i, cx;
    for (i = 0; i < n; i++) {
      cx = Math.round(x0 + (w / (n + 1)) * (i + 1));
      s += '<polygon points="' + (cx - 3.5) + ',' + yTop + ' ' + (cx + 3.5) + ',' + yTop + ' ' + cx + ',' + (yTop + len) + '" fill="' + PILE + '" stroke="' + PILE_D + '" stroke-width="1"/>';
    }
    return s;
  }

  function houseSection(opts) {
    opts = opts || {};
    var s = rect(36, 56, 328, 72, MUD, MUD_D, 1.6, 6);
    var wy = opts.lowWater ? 94 : 66;
    s += path('M40,' + wy + ' H360', WATER, 1.8, 'none', ' stroke-dasharray="6,4"');
    if (opts.piles !== false) s += piles(114, 172, 72, 48, opts.count || 8);
    if (opts.sand !== false) s += rect(108, 66, 184, 6, SAND, PILE_D, 1);
    if (opts.slab !== false) s += rect(104, 54, 192, 12, SLAB, LINE, 1.6, 2);
    if (opts.house !== false) {
      s += rect(138, 28, 124, 26, '#ffffff', LINE, 1.6, 2) +
        path('M130,28 L200,10 L270,28 Z', RED, 1.6, '#fca5a5');
    }
    if (opts.arrows) {
      s += S.arrow(170, 38, 170, 52, RED, 2.4) + S.arrow(230, 38, 230, 52, RED, 2.4) +
        S.arrow(132, 108, 132, 86, BLUE, 2) + S.arrow(268, 108, 268, 86, BLUE, 2);
    }
    return s;
  }

  /* ===== FIGURES ===== */
  var figHook = card(
    houseSection({ arrows: true }) +
    lab(200, 158, 'cọc nhỏ đỡ nổi căn nhà?', 'small piles hold a house?', RED, 22) +
    same(200, 206, '?', RED, 26),
    230
  );

  var figMud = card(
    rect(46, 54, 308, 72, MUD, MUD_D, 1.6, 8) +
    '<circle cx="110" cy="84" r="6" fill="' + WATER + '"/><circle cx="180" cy="96" r="6" fill="' + WATER + '"/><circle cx="260" cy="82" r="6" fill="' + WATER + '"/>' +
    S.arrow(200, 18, 200, 50, RED, 3) +
    lab(200, 158, 'bùn nhiều nước -> đè là lún', 'wet mud sinks when pressed', BLUE, 22),
    200
  );

  var figPack = card(
    rect(46, 54, 308, 72, MUD, MUD_D, 1.6, 8) +
    piles(86, 228, 58, 58, 9) +
    S.arrow(176, 88, 150, 88, BLUE, 2.4) + S.arrow(224, 88, 250, 88, BLUE, 2.4) +
    lab(200, 158, 'ép đất dạt ra và ma sát giữ', 'packs soil and friction grips', GREEN, 22),
    200
  );

  var figCap = card(
    houseSection({ house: false }) +
    lab(200, 158, 'đầu cừ dưới nước, phủ cát', 'pile tops below water, sand', BLUE, 22),
    200
  );

  var figRealNum = card(
    lab(200, 26, 'Thử nền cừ tràm ở Trà Vinh', 'Melaleuca pile test in Tra Vinh', INK, 22) +
    rect(10, 62, 380, 58, '#ffffff', BLUE, 1.8, 10) +
    lab(200, 86, '25 cây/m², dài 4,5 m', '25 piles/m², 4.5 m long', BLUE, 22) +
    rect(10, 132, 380, 58, '#ffffff', GREEN, 1.8, 10) +
    lab(200, 154, 'đè 10 tấn/m² -> lún ~17 mm', 'load 10 t/m² -> ~17 mm', GREEN, 22),
    208
  );

  var figSummary = card(
    houseSection({ arrows: true }) +
    path('M200,132 V234', '#cbd5e1', 2) +
    lab(100, 160, 'ép chặt bùn', 'packs mud', BLUE, 22) +
    lab(300, 160, 'ma sát thân', 'side friction', GREEN, 22) +
    lab(100, 210, 'dưới mực nước', 'below water', BLUE, 22) +
    lab(300, 210, 'kĩ sư tính', 'engineer plan', RED, 22),
    248
  );

  var figC1 = card(
    rect(26, 46, 146, 76, MUD, MUD_D, 1.6, 8) + piles(78, 42, 48, 28, 1) +
    rect(228, 46, 146, 76, MUD, MUD_D, 1.6, 8) + piles(280, 42, 48, 60, 1) +
    lab(99, 150, 'dài 2 m', '2 m long', SLATE, 22) +
    lab(301, 150, 'dài 4 m', '4 m long', BLUE, 22) +
    lab(200, 202, 'sao cây 4 m đỡ gần gấp đôi?', 'why nearly twice the load?', RED, 22),
    242
  );

  var figC2 = card(
    rect(100, 22, 200, 104, MUD, MUD_D, 1.8, 8) +
    rect(116, 36, 168, 76, 'none', PILE, 2, 4, ' stroke-dasharray="5,4"') +
    lab(200, 158, 'đóng 25 cây trên 1 m² bùn', 'drive 25 piles in 1 m² mud', INK, 22) +
    lab(200, 206, 'chọn thứ tự đóng nào?', 'which driving order fits?', RED, 22),
    244
  );

  var figP1 = card(
    rect(36, 62, 328, 64, MUD, MUD_D, 1.6, 6) +
    piles(86, 228, 66, 50, 8) +
    rect(112, 26, 16, 40, SLAB, LINE, 1.6, 2) +
    rect(272, 26, 16, 40, SLAB, LINE, 1.6, 2) +
    S.arrow(120, 10, 120, 26, RED, 2.8) + S.arrow(280, 10, 280, 26, RED, 2.8) +
    lab(200, 156, 'cột đè lên vài cây', 'columns press few piles', BLUE, 22) +
    lab(200, 204, 'tấm móng làm thêm việc gì?', 'what does the slab add?', RED, 22),
    242
  );

  var figP2 = card(
    rect(12, 18, 376, 132, '#ffffff', LINE, 1.8, 12) +
    lab(200, 58, 'Cừ phải chạm đá cứng,', 'Piles must hit hard rock,', INK, 22) +
    lab(200, 106, 'lơ lửng trong bùn vô ích!', 'floating in mud is useless!', INK, 22) +
    lab(200, 188, 'Bạn Phú nhầm ở chỗ nào?', 'Where is Phu wrong?', RED, 22),
    230
  );

  var figP3 = card(
    houseSection({ lowWater: true }) +
    S.arrow(332, 62, 332, 92, BLUE, 2.8) +
    lab(200, 158, 'nước ngầm tụt dưới đầu cừ', 'water drops below pile tops', BLUE, 22) +
    lab(200, 206, 'móng ra sao sau vài năm?', 'what happens years later?', RED, 22),
    244
  );

  var figP4 = card(
    rect(10, 18, 380, 134, '#f8fafc', LINE, 1.6, 8) +
    lab(200, 56, 'nhà 90 tấn; 6 tấn/m²', 'house 90 t; 6 t/m²', INK, 22) +
    lab(200, 108, 'mỗi mét vuông đóng 25 cây', '25 piles per square metre', BLUE, 22) +
    lab(200, 192, 'cần ít nhất bao nhiêu cây?', 'minimum piles needed?', RED, 22),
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
      ['A', '8', '95'],
      ['B', '90', '12'],
      ['C', '18', '38'],
      ['D', '45', '55']
    ];
    var s = lab(56, 28, 'Cách', 'Plan', SLATE, 22) +
      lab(178, 28, 'Lún (mm)', 'Sink (mm)', SLATE, 22) +
      lab(314, 28, 'Tiền (tr)', 'Cost (M)', SLATE, 22);
    rows.forEach(function (r, i) {
      var y0 = 62 + i * 68;
      s += rect(16, y0, 368, 56, '#ffffff', '#94a3b8', 1.4, 8, ' class="trow" data-way="' + r[0] + '" data-mm="' + r[1] + '" data-cost="' + r[2] + '"') +
        same(56, y0 + 24, r[0], INK, 22) +
        same(178, y0 + 24, r[1], INK, 22) +
        same(314, y0 + 24, r[2], INK, 22);
    });
    return card(s + lab(200, 352, '≤ 25 mm và ≤ 50 triệu: ?', '≤ 25 mm & ≤ 50 million: ?', RED, 22), 392);
  })();

  var figA1 = card(
    rect(36, 66, 164, 58, '#6b5b47', MUD_D, 1.6, 4) +
    rect(200, 66, 164, 58, MUD, MUD_D, 1.6, 4) +
    piles(114, 172, 70, 44, 8) +
    '<g transform="rotate(-4 200 58)">' +
    rect(112, 54, 176, 12, SLAB, LINE, 1.6, 2) +
    rect(142, 28, 116, 26, '#ffffff', LINE, 1.6, 2) +
    path('M134,28 L200,10 L266,28 Z', RED, 1.6, '#fca5a5') +
    '</g>' +
    lab(106, 152, 'trái: mương cũ', 'left: old ditch', RED, 22) +
    lab(300, 152, 'phải: đất cũ', 'right: ground', BLUE, 22) +
    lab(200, 202, 'nghi gì và kiểm thế nào?', 'suspect and test how?', RED, 22),
    244
  );

  var figA2 = card(
    rect(24, 24, 156, 108, '#ffffff', LINE, 1.8, 8) +
    rect(220, 24, 156, 108, '#ffffff', LINE, 1.8, 8) +
    lab(102, 86, 'khay A', 'tray A', INK, 22) +
    lab(298, 86, 'khay B', 'tray B', INK, 22) +
    lab(200, 184, 'bày thử công bằng sao?', 'fair test how?', RED, 22),
    228
  );

  var figA3 = card(
    rect(20, 18, 360, 134, '#ffffff', '#64748b', 1.8, 12) +
    lab(200, 58, 'Nhà nặng tự ép đất rồi,', 'Heavy house packs soil,', INK, 22) +
    lab(200, 106, 'đóng cọc chi cho tốn!', 'why pay for piles!', INK, 22) +
    lab(200, 188, 'Con trả lời em sao?', 'How do you reply?', '#334155', 22),
    226
  );

  var altMud = q('Mặt cắt nền bùn nâu xám chứa nhiều giọt nước xanh, mũi tên đỏ đè xuống làm đất lún.', 'Cross-section soft brown-grey mud with blue water drops and red downward load arrow.');
  var altPack = q('Mặt cắt nền bùn có hàng cừ tràm vàng nâu đóng sát nhau, mũi tên xanh đẩy đất sang bên.', 'Cross-section mud with packed yellow-brown melaleuca piles and blue outward arrows.');
  var altCap = q('Mặt cắt đầu cừ tràm nằm dưới vạch mực nước ngầm xanh đứt đoạn, phủ lớp cát vàng và tấm bê tông xám.', 'Cross-section pile tops below dashed blue groundwater line, topped with yellow sand and grey concrete slab.');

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
    id: 'p8-mud-piles',
    version: 1,
    minutes: 30,
    summary: q(
      'Mở rộng áp suất: vì sao đóng dày cừ tràm nhỏ lại đỡ nổi căn nhà trên nền bùn?',
      'Extension on pressure: how do little wooden piles hold a house up on soft mud?'
    ),
    terms: [
      q('áp lực', 'normal force'),
      q('áp suất', 'pressure'),
      q('diện tích bị ép', 'pressed area'),
      q('lực ma sát', 'friction force'),
      q('khối lượng', 'mass'),
      q('trọng lượng', 'weight')
    ],
    videos: [
      { kind: 'video', lang: 'vi', source: 'Hướng dẫn Xây dựng', verified: '2026-12-31', title: q('Chọn và đóng cừ tràm trên nền đất yếu', 'Choosing and driving melaleuca piles in soft soil (in Vietnamese)'), url: 'https://www.youtube.com/watch?v=icBXbZU4_yY' },
      { kind: 'video', lang: 'en', source: 'Histotell', verified: '2026-12-31', title: q('Vì sao Venice đứng được trên cọc gỗ? (tiếng Anh)', 'Why Venice stands on wooden piles'), url: 'https://www.youtube.com/watch?v=V6XxoYAT_ms' }
    ],
    steps: {
      hook: {
        scenario: q(
          'Nhà bên cạnh cất nhà mới ở Bạc Liêu. Đào xuống chưa tới một mét đã gặp nước, đất nhão như bột bánh. Thợ chở về cả xe cây tràm bằng cổ tay, dài hơn bốn mét, rồi đóng từng cây xuống sát rạt nhau. Ba bữa sau không còn thấy cây nào, chỉ thấy tấm móng nằm phẳng phía trên.',
          'The neighbour in Bac Lieu is building a new house. Less than a metre down they hit water and soil as soft as dough. Workers haul in melaleuca poles as thick as a wrist and over four metres long, driving them tightly together. Three days later none are visible under the flat concrete base.'
        ),
        prompt: q(
          'Từng cây tràm chỉ to bằng cổ tay, vì sao đóng dày dưới nền bùn lại giúp đỡ nổi căn nhà?',
          'Each pole is only wrist-thick—how can driving many of them into mud help hold up a house?'
        ),
        figure: {
          svg: figHook,
          alt: q('Mặt cắt nhà tường trắng mái đỏ trên tấm móng xám, lớp cát vàng, hàng cừ tràm trong bùn dưới vạch nước ngầm xanh, kèm dấu hỏi.', 'Cross-section house on grey concrete slab, yellow sand, wooden piles in mud below dashed blue water line, with question mark.')
        },
        options: [
          { text: q('Mỗi cây tràm cắm tới lớp đá cứng ngay dưới bùn nên cả nhà đứng trên đá', 'Each pole reaches hard rock just under the mud, so the house stands on rock') },
          { text: q('Nhiều cây cừ ép chặt bùn quanh chúng và tạo lực ma sát dọc thân gỗ giữ móng', 'Many piles pack the surrounding mud tighter and grip it by side friction') },
          { text: q('Gỗ tràm nhẹ hơn nước nên cả bè cừ nổi trong bùn và nâng căn nhà như chiếc phao', 'Melaleuca wood is lighter than water, so the poles float in mud and lift the house') }
        ],
        answer: 1,
        reveal: q(
          'Mỗi cây cừ đóng xuống ép đất quanh nó đặc chặt hơn, còn mặt ngoài thân gỗ cọ sát với đất tạo lực ma sát chống tụt. Đóng nhiều cây sát nhau giúp nền bùn đỡ nổi móng nhà (nhà thật cần kĩ sư tính).',
          'Each driven pile packs surrounding mud tighter, while its rough wooden sides create friction against sinking. Many tight piles help soft mud carry the base (real houses require an engineer).'
        )
      },

      explore: {
        intro: q(
          'Móng mẫu giả sử: tấm móng 1 m² trên bùn, 25 cây cừ dài 4 m, đè 5 tấn; các ca trò 1 đều giả sử. Đoán trước rồi xem.',
          'Supposed baseline: 1 m² slab on mud, 25 piles 4 m long, 5 t load; game 1 cases are supposed. Guess first.'
        ),
        widget: 'p8-mud-piles/lab',
        tasks: [
          { id: 'p8am-t1', auto: true, text: q('Mở Móng lún ít hơn hay nhiều hơn? Đoán đúng ngay lần đầu ở 4 câu.', 'Open Does the base sink less or more? Get 4 cases right on the first guess.') },
          { id: 'p8am-t2', auto: true, text: q('Mở Dấu này nói gì? Đoán đúng ngay lần đầu ở 4 câu.', 'Open What does this clue say? Get 4 cases right on the first guess.') },
          { id: 'p8am-t3', auto: false, text: q('Tự trả lời rồi đánh dấu: trong sáu ca vừa đoán, những ca làm đổi độ lún có chung điều gì?', 'Answer for yourself, then tick: in the six cases, what do the ones that changed the sinking have in common?') }
        ]
      },

      why: {
        blocks: [
          {
            type: 'chain',
            title: q('Vì sao đất bùn dễ lún và cừ tràm giúp nền chắc hơn?', 'Why mud sinks easily and how wooden piles firm up the ground'),
            items: [
              { svg: figMud, alt: altMud,
                text: q('Đất bùn chứa nhiều nước, hạt đất nằm rời nhau nên khi có **áp lực** đè lên là lún.', 'Mud holds much water with loose grains, so it sinks easily under **normal force**.') },
              { svg: figPack, alt: altPack,
                text: q('Mỗi cây cừ xuống tới đâu thì ép đất quanh nó dạt ra tới đó, làm đất đặc hơn.', 'Each pile pushes soil aside as it enters, making the surrounding ground denser.') },
              { svg: figPack, alt: altPack,
                text: q('Mặt ngoài thân cừ cọ sát với đất tạo **lực ma sát** chống lại khi cây muốn tụt xuống.', 'The pile surface rubs against soil, creating **friction force** that resists sinking.') },
              { svg: figCap, alt: altCap,
                text: q('Thợ chừa đầu cừ nằm dưới mực nước ngầm, phủ cát rồi đổ tấm bê tông lên trên.', 'Workers keep pile tops below groundwater, add sand, and pour a concrete slab.') },
              { svg: figCap, alt: altCap,
                text: q('Bài này chỉ giúp hiểu nguyên lí; xây nhà thật luôn phải có kĩ sư tính toán.', 'This lesson explains the idea only; real houses always need an engineer’s calculation.') }
            ]
          },
          { type: 'callout', kind: 'myth', text: q('Cọc càng nhọn càng đỡ được nhiều? Không: mũi nhọn chỉ giúp đóng xuống dễ hơn, sức giữ vẫn dựa vào đất quanh thân cọc.', 'Sharper tips hold more weight? No: a pointed tip only eases driving, while support comes from soil gripping the shaft.') },
          {
            type: 'check',
            question: mc('p8am-c1', 'explain',
              q('Giả sử hai cây cừ cùng cỡ đóng vào cùng bãi bùn, đầu dưới lơ lửng trong bùn; cây dài bốn mét chịu sức đè gần gấp đôi cây dài hai mét. Vì sao?',
                'Suppose two equally thick piles sit mid-mud in the same soft ground; the four-metre pile carries nearly twice the load of the two-metre pile. Why?'),
              [
                [q('Cây dài 4 m nhọn đầu hơn nên mũi cừ tựa vào bùn chắc hơn cây ngắn thật nhiều', 'The 4 m pile has a sharper tip, so its point rests on mud far more firmly'),
                  q('Hai cây cùng cỡ thì mũi có khác nhau không? Vậy hai cây khác nhau ở điểm nào?', 'Same-sized piles have the same tip. So how do the two piles differ?')],
                [q('Cây dài 4 m có diện tích mặt thân tiếp xúc bùn lớn gấp đôi nên tổng lực ma sát giữ lớn hơn', 'The 4 m pile has twice the side surface touching mud, giving much greater total friction'),
                  q('Thân dài gấp đôi tiếp xúc với lớp bùn dài gấp đôi nên tổng lực ma sát chống tụt lớn gần gấp đôi.', 'Twice the length touches twice as much mud, producing nearly twice the upward friction grip.'), true],
                [q('Cây dài 4 m nặng hơn cây ngắn nên sức nặng của chính nó giữ cho nó khỏi tụt', 'The 4 m pile is heavier, so its own weight keeps it from sinking down'),
                  q('Sức nặng của cây cừ kéo nó lên trên hay kéo nó xuống dưới?', 'Does the weight of a pile pull it up or pull it down?')],
                [q('Cây dài 4 m xuống sâu hơn nên mũi cừ gặp lớp đá cứng ở dưới, còn cây dài 2 m thì chưa xuống tới đá', 'The 4 m pile goes deeper so its tip meets hard rock below, while the 2 m pile stops short of that rock'),
                  q('Đọc lại đề: đầu dưới của cả hai cây đang nằm ở đâu?', 'Read again: where are the lower ends of both piles?')]
              ],
              q('Cây dài 4 m có phần thân nằm trong bùn dài gấp đôi cây 2 m, nên diện tích mặt ngoài cọ sát với đất lớn gấp đôi; nhờ vậy tổng lực ma sát chống tụt lớn gần gấp đôi.',
                'The 4 m pile has twice as much shaft surface rubbing against mud as the 2 m pile, so the total friction force resisting downward slip is nearly doubled.'),
              { svg: figC1, alt: q('Trái: cừ dài 2 m; phải: cừ dài 4 m đều lơ lửng trong bùn, hỏi sao cây 4 m đỡ gần gấp đôi.', 'Left: 2 m pile; right: 4 m pile both mid-mud, asking why the 4 m pile bears nearly twice the load.') })
          },
          {
            type: 'chain',
            title: q('Số đo thật từ thử nghiệm cừ tràm ở Trà Vinh', 'Measured figures from a melaleuca pile test in Tra Vinh'),
            items: [
              { svg: figRealNum, alt: q('Thử nghiệm ở Trà Vinh đóng 25 cây tràm mỗi mét vuông, mỗi cây dài 4,5 m.', 'Tra Vinh test drove 25 melaleuca piles per square metre, each 4.5 m long.'),
                text: q('Thử nghiệm ở Trà Vinh đóng 25 cây tràm trên mỗi mét vuông, cây dài 4,5 m.', 'A Tra Vinh test drove 25 melaleuca piles per square metre, each 4.5 m long.') },
              { svg: figRealNum, alt: q('Khi đè 10 tấn mỗi mét vuông, nền đóng cừ tràm chỉ lún khoảng 17 mm.', 'Under a 10 tonne per square metre load, the piled ground sank only about 17 mm.'),
                text: q('Khi đè 10 tấn trên mỗi mét vuông, nền chỉ lún khoảng 17 mm.', 'Loaded with 10 tonnes per square metre, the ground sank only about 17 mm.') },
              { svg: figCap, alt: altCap,
                text: q('Gỗ ngâm dưới mực nước ngầm lâu mục hơn nhiều, nhưng vẫn yếu dần rất chậm.', 'Wood below groundwater lasts far longer, though it still weakens very slowly.') }
            ]
          },
          { type: 'callout', kind: 'myth', text: q('Nhà nhẹ thì chỗ nào xây cũng được? Không: trên nền bùn nhão, ngay cả nhà một tầng vẫn dễ lún lệch nếu không xử lí nền.', 'Light houses work anywhere? No: on soft mud, even a single-storey house can sink unevenly without ground treatment.') },
          {
            type: 'check',
            question: mc('p8am-c2', 'real-world',
              q('Giả sử nền nhà con cần đóng 25 cây cừ trên một mét vuông bùn. Thứ tự đóng nào hợp nhất?',
                'Suppose your house base needs 25 piles per square metre of mud. Which driving order works best?'),
              [
                [q('Đóng vòng ngoài trước rồi tiến dần vào chính giữa để ép đất dồn chặt đều', 'Drive the outer ring first and work inward to pack the mud evenly'),
                  q('Đóng vòng ngoài trước như thành bao giữ bùn không tràn ra, rồi các cây trong ép đất chặt đều.', 'Driving the outer ring first holds the mud in, so inner piles pack the soil evenly.'), true],
                [q('Đóng dồn hết 25 cây vào đúng chính giữa ô rồi bỏ trống bốn mép xung quanh', 'Pack all 25 piles into the exact centre and leave all four edges bare'),
                  q('Nếu bốn mép xung quanh để trống, đất và phần rìa tấm móng ở ngoài có được đỡ đều không?', 'If all four edges stay bare, will the outer rim of the slab be supported evenly?')],
                [q('Đóng xong hẳn một bên ô móng, còn bên kia để trống chờ vài tháng sau mới đóng', 'Finish driving one half of the base and wait several months before driving the other half'),
                  q('Chia làm hai đợt cách nhau vài tháng có giúp ép chặt đều cả ô nền cùng lúc không?', 'Waiting months between halves leaves one side loose—does that pack the base evenly?')],
                [q('Đóng cây nào thuận tay thì đóng, chỗ thưa chỗ dày tuỳ ý miễn đủ 25 cây', 'Drive piles wherever convenient, dense or sparse, as long as the count hits 25'),
                  q('Chỗ dày chỗ thưa sẽ làm nền cứng mềm khác nhau — tấm móng bên trên dễ bị sao?', 'Uneven spacing makes soft and firm patches—what could happen to the slab above?')]
              ],
              q('Đóng vòng ngoài trước rồi tiến dần vào giữa giúp giữ khối bùn không bị đẩy tràn ra ngoài và ép chặt đất đều khắp ô móng.',
                'Driving the outer ring first and working inward hems the mud in so it cannot squeeze outward, packing the ground evenly across the base.'),
              { svg: figC2, alt: q('Ô bùn 1 m² cần đóng 25 cây cừ, hỏi chọn thứ tự đóng nào hợp nhất.', '1 m² mud square needing 25 piles, asking which driving order fits best.') })
          },
          { type: 'callout', kind: 'warning', text: q('Không tới gần hố móng, máy đóng cọc hay thành đất mới đào; luôn đứng ngoài rào mà xem cùng người lớn.', 'Stay clear of foundation pits, pile drivers, and freshly dug soil walls; watch from outside the fence with an adult.') }
        ]
      },

      summary: {
        figure: { svg: figSummary, alt: q('Tóm tắt bốn ý: ép chặt bùn, ma sát thân, dưới mực nước, kĩ sư tính.', 'Summary of four points: packs mud, side friction, below water, engineer plan.') },
        keyPoints: [
          { svg: figMud, alt: altMud, text: q('Đất bùn chứa nhiều nước, hạt rời nhau nên đè lên dễ lún.', 'Mud holds much water and loose grains, so loads sink easily.') },
          { svg: figPack, alt: altPack, text: q('Đóng dày cừ tràm giúp ép chặt bùn và tạo ma sát giữ.', 'Tight wooden piles pack the mud and grip it with side friction.') },
          { svg: figCap, alt: altCap, text: q('Đầu cừ đặt dưới mực nước ngầm, phủ cát rồi đổ tấm móng.', 'Pile tops sit below groundwater under sand and a concrete slab.') },
          { svg: figRealNum, alt: q('Thử ở Trà Vinh: 25 cây/m², đè 10 tấn/m² chỉ lún khoảng 17 mm.', 'Tra Vinh test: 25 piles/m² under 10 t/m² sank only about 17 mm.'),
            text: q('Nhà thật trên nền yếu luôn phải có kĩ sư tính toán.', 'Real houses on soft ground always require an engineer’s design.') }
        ],
        links: [
          { lesson: 'p8-pressure', note: q('Nối Áp suất: mở rộng diện tích bị ép giúp giảm áp suất đè xuống nền bùn.', 'Links to Pressure: a larger pressed area reduces pressure on the soft mud.') },
          { lesson: 'p8-fluid-pressure', note: q('Nối Áp suất chất lỏng: nước ngầm trong đất bùn liên quan tới việc giữ gỗ lâu mục.', 'Links to Fluid pressure: groundwater in mud relates to keeping wooden piles submerged.') }
        ]
      },

      practice: {
        questions: [
          mc('p8am-p1', 'connect',
            q('Nối Áp suất: giả sử thợ bỏ tấm móng, đặt bốn cột nhà thẳng lên bốn cây cừ, các cây khác không chạm gì; bốn cây ấy tụt trước. Tấm móng làm được việc gì?',
              'Link to Pressure: suppose workers skip the slab and set four house columns directly on four piles while the rest touch nothing; those four sink first. What does a full concrete slab do?'),
            [
              [q('Tấm móng ngăn nước ngầm dâng lên, nhờ vậy bùn quanh cừ khô và cứng lại', 'The slab stops groundwater rising, so the mud around the piles dries and hardens'),
                q('Tấm móng nằm trên mặt bùn. Nước vốn có sẵn trong bùn có đi đâu không?', 'The slab sits on top of the mud. Does the water already in the mud go anywhere?')],
              [q('Tấm móng nặng thêm vào nên đè bốn cây cừ ấy xuống sâu tới chỗ đất cứng hơn', 'The heavy slab adds weight, pushing those four piles down to firmer soil'),
                q('Bốn cây ấy đã tụt vì chịu nặng. Đè thêm lên đúng bốn cây thì tốt hơn hay tệ hơn?', 'Those four sank from too much load. Is pressing them harder better or worse?')],
              [q('Tấm móng trải sức nặng lên diện tích rộng, chia áp lực đều xuống mọi cây cừ', 'The slab spreads weight over a wide area, sharing normal force across all piles'),
                q('Tấm móng tăng diện tích bị ép và truyền sức nặng đều xuống tất cả các cây cừ cùng đỡ.', 'The slab widens the pressed area and shares the load across every pile together.'), true],
              [q('Tấm móng giữ cho đầu cừ khỏi bị mưa nắng làm mục nên cừ chịu nặng khoẻ hơn', 'The slab shields pile tops from sun and rain rot, so each pile carries more'),
                q('Bốn cây tụt ngay khi chất nhà lên, gỗ đã kịp mục chưa? Nghĩ xem mỗi cây gánh bao nhiêu.', 'They sank at once, so had the wood time to rot? Think how much each pile carries.')]
            ],
            q('Không có tấm móng, toàn bộ trọng lượng dồn vào 4 cây cừ khiến áp suất rất lớn làm chúng tụt xuống. Tấm móng trải sức nặng ra diện tích rộng và chia đều áp lực xuống mọi cây cừ.',
              'Without the slab, all weight concentrates on 4 piles, creating huge pressure that drives them down. A full slab spreads the weight over a wide area and shares the load across every pile.'),
            { svg: figP1, alt: q('Hai chân cột đặt thẳng lên vài cây cừ trong bùn mà không có tấm móng, hỏi tấm móng làm thêm việc gì.', 'Two columns pressing directly on a few piles with no slab, asking what a concrete slab adds.') }),
          mc('p8am-p2', 'find-error',
            q('Bạn Phú nói: "Cừ tràm phải đóng chạm tới lớp đá cứng bên dưới thì mới đỡ được nhà, còn đầu dưới nằm lơ lửng trong bùn thì vô ích!". Bạn Phú nhầm ở chỗ nào?',
              'Phu says: "Wooden piles must reach hard rock below to hold a house; ending mid-mud is useless!" Where is Phu wrong?'),
            [
              [q('Cừ tràm luôn chạm đá cứng rồi, vì lớp đá ở vùng bùn miền Tây nằm rất nông', 'Piles always touch rock already, since rock lies very shallow under the delta mud'),
                q('Bùn miền Tây thường dày nhiều mét. Cừ dài 4–5 m có tới được đá không?', 'Delta mud is often many metres deep. Would 4–5 m piles reach rock?')],
              [q('Cừ tràm đỡ được nhà nhờ gỗ nhẹ, nổi trong bùn như chiếc phao, nên đâu cần chạm lớp đất nào', 'Piles hold houses because their light wood floats in the mud like a buoy, touching no firm soil at all'),
                q('Cây cừ đóng rồi rất khó nhổ lên. Nếu nó nổi như phao thì có khó nhổ vậy không?', 'A driven pile is very hard to pull out. Would a floating one be so hard to pull?')],
              [q('Cừ không cần chạm đá, chỉ cần vót đầu dưới thật nhọn là đủ sức đỡ cả căn nhà rồi', 'Piles need no rock; a really sharp lower tip is enough by itself to hold up the house'),
                q('Đầu nhọn làm cừ xuống dễ hơn hay khó hơn? Vậy nó có giúp chống tụt không?', 'Does a sharp tip make sinking easier or harder? So does it stop the pile slipping?')],
              [q('Dù không chạm đá cứng, nhiều cây cừ ép chặt bùn và lực ma sát dọc thân vẫn đỡ được', 'Even without hitting rock, packed mud and side friction along many piles still hold load'),
                q('Bùn bị ép chặt hơn và lực ma sát dọc hàng trăm thân cừ vẫn nâng đỡ nền nhà mà không cần chạm đá.', 'Compacted mud and friction along hundreds of pile sides hold the base without reaching rock.'), true]
            ],
            q('Phú nhầm khi nghĩ chỉ có mũi cọc chạm đá mới đỡ được nhà. Thực tế dù nằm trong bùn, nhiều cây cừ đóng sát nhau làm bùn đặc chặt hơn và lực ma sát dọc thân gỗ vẫn đủ đỡ móng nhà nhẹ.',
              'Phu assumed only rock beneath the tip can support a load. In fact, many tightly driven piles compact the mud and use side friction along their shafts to hold light buildings without touching rock.'),
            { svg: figP2, alt: q('Khung ghi lời bạn Phú nói cừ phải chạm đá cứng, lơ lửng trong bùn vô ích, hỏi Phú nhầm ở đâu.', 'Frame quoting Phu saying piles must hit hard rock or are useless, asking where Phu is wrong.') }),
          mc('p8am-p3', 'what-if',
            q('Giả sử nhiều nhà quanh đó bơm nước giếng mãi, mực nước ngầm hạ xuống thấp hơn đầu cừ suốt mấy năm. Móng nhà gặp chuyện gì, vì sao?',
              'Suppose nearby wells pump groundwater for years until the water table drops below the pile tops. What happens to the foundation, and why?'),
            [
              [q('Móng chắc hơn trước, vì gỗ khô thì cứng hơn gỗ ngâm nước nên đỡ khoẻ hơn', 'The base gets firmer, since dry wood is harder than soaked wood and holds better'),
                q('Gỗ dưới đất lúc này ẩm và có không khí lọt vào. Cọc rào chôn đất hay hỏng ở khúc nào?', 'The buried wood is now damp with air getting in. Where do fence posts usually fail?')],
              [q('Đầu cừ hở ra tiếp xúc không khí nên dễ mục nhanh hơn, làm sức đỡ móng yếu dần', 'Exposed pile tops meet air and rot much faster, steadily weakening the foundation'),
                q('Thiếu nước ngập che chắn, đầu gỗ tiếp xúc không khí dễ bị mục rữa, làm móng yếu và dễ lún.', 'Without groundwater sealing out air, exposed wooden tops decay faster and weaken the base.'), true],
              [q('Không có gì đổi, vì đất vẫn ôm quanh thân cừ y như lúc còn nước ngầm', 'Nothing changes, because soil still hugs the piles just as it did with groundwater'),
                q('Đất vẫn ôm thân cừ, nhưng quanh đầu cừ nay có thêm thứ gì mà trước không có?', 'Soil still hugs the piles, but what now reaches the tops that could not before?')],
              [q('Cừ nổi cao hơn và đẩy móng nhà lên, vì không còn nước ngầm nằm phía trên đè xuống nữa', 'Piles rise and push the base up, because no groundwater lies above to press them down'),
                q('Căn nhà nặng vẫn đè trên đầu cừ. Nước rút đi thì cừ có lí do gì để trồi lên không?', 'The heavy house still presses on the piles. Why would they rise when water leaves?')]
            ],
            q('Khi mực nước ngầm tụt xuống dưới đầu cừ suốt nhiều năm, phần gỗ hở ra tiếp xúc với không khí nên dễ mục nhanh hơn nhiều so với lúc ngập nước, khiến sức đỡ của móng giảm và nhà dễ lún lệch.',
              'When groundwater stays below the pile tops for years, the exposed wood meets air and rots much faster than when submerged, weakening the foundation and risking uneven settlement.'),
            { svg: figP3, alt: q('Mặt cắt mực nước ngầm tụt xuống thấp hơn đầu cừ tràm, hỏi móng gặp chuyện gì sau vài năm.', 'Cross-section with blue dashed water line dropped below pile tops, asking what happens after years.') }),
          {
            id: 'p8am-p4', type: 'numeric', kind: 'compute',
            prompt: q(
              'Giả sử căn nhà nặng 90 tấn; nền đóng cừ chỉ được đè tối đa 6 tấn trên mỗi mét vuông; mỗi mét vuông đóng 25 cây. Cần ít nhất bao nhiêu cây cừ?',
              'Suppose a house weighs 90 t; the piled ground can take at most 6 t per m²; each m² needs 25 piles. What is the minimum number of piles needed?'
            ),
            figure: { svg: figP4, alt: q('Khung ghi nhà 90 tấn, tối đa 6 tấn/m², mỗi mét vuông 25 cây, hỏi cần ít nhất bao nhiêu cây.', 'Box showing 90 t house, max 6 t/m², 25 piles/m², asking minimum piles needed.') },
            answer: 375, tolerance: 0, unit: q('cây', 'piles'),
            commonErrors: [
              { value: 15, feedback: q('Con mới tính được diện tích nền tối thiểu là 15 m² (90 : 6); mỗi mét vuông cần 25 cây cừ nữa nhé?', 'You found the minimum base area of 15 m² (90 ÷ 6); how many piles are needed at 25 per m²?') },
              { value: 2250, feedback: q('Con lấy 90 nhân 25 là nhân số tấn với số cây trên mỗi mét vuông; cần chia 90 cho 6 trước nhé?', 'You multiplied 90 by 25 directly; find the area in m² by dividing 90 by 6 first?') },
              { value: 540, feedback: q('Con lấy 90 nhân 6 thay vì chia 90 cho 6 để tìm diện tích tối thiểu rồi nhân 25 nhé?', 'You multiplied 90 by 6 instead of dividing 90 by 6 for the area, then multiplying by 25?') }
            ],
            wrongFeedback: q('Kiểm lại hai bước: lấy tổng trọng lượng chia sức chịu mỗi mét vuông để ra diện tích, rồi nhân số cây mỗi mét vuông nhé?', 'Recheck two steps: divide total load by max load per m² to get area, then multiply by piles per m²?'),
            hint: q('Nền nhà cần rộng ít nhất bao nhiêu mét vuông để mỗi mét vuông không quá 6 tấn? Nhân diện tích đó với 25 cây nhé?', 'How many m² of base are needed so each m² carries at most 6 t? Then multiply that area by 25 piles?'),
            explain: q('Diện tích nền tối thiểu là 90 : 6 = 15 m². Số cây cừ cần ít nhất là 15 × 25 = 375 cây.',
              'Minimum base area is 90 ÷ 6 = 15 m². Minimum number of piles is 15 × 25 = 375 piles.')
          },
          {
            id: 'p8am-p5', type: 'order', kind: 'explain',
            prompt: q(
              'Con xếp đúng 5 chặng làm nền móng cừ tràm cho một căn nhà trên đất yếu.',
              'Put the 5 stages of building a melaleuca-pile foundation on soft soil in order.'
            ),
            figure: { svg: figP5, alt: q('Năm ô số trống đánh số 1, 2, 3, 4, 5 nối bằng mũi tên cho câu sắp xếp năm chặng.', 'Five empty numbered boxes 1 to 5 linked by arrows for ordering five stages.') },
            items: [
              { text: q('Đào hố móng xuống tới dưới mực nước ngầm', 'Dig the foundation pit down below the groundwater level') },
              { text: q('Đóng các cây cừ tràm xuống nền bùn', 'Drive the melaleuca piles down into the mud') },
              { text: q('Phủ lớp cát lên đầu cừ cho bằng phẳng', 'Spread a layer of sand flat over the pile tops') },
              { text: q('Đổ tấm móng bê tông phủ kín mặt nền', 'Pour a concrete foundation slab covering the base') },
              { text: q('Dựng cột và xây tường nhà lên tấm móng', 'Erect the columns and build walls on the slab') }
            ],
            wrongFeedback: q('Chưa đúng trình tự. Con tìm xem chặng nào phải xảy ra rồi thì chặng kia mới bắt đầu được?', 'Not the right order yet. Which stage must happen before another can begin?'),
            hint: q('Thử lấy từng cặp thẻ mà hỏi: việc nào là nguyên nhân, việc nào là kết quả?', 'Take the cards in pairs and ask: which one is the cause and which is the result?'),
            explain: q('Đào hố móng dưới mực nước ngầm -> đóng cừ xuống bùn -> phủ cát phẳng đầu cừ -> đổ tấm móng bê tông -> dựng cột và xây tường.',
              'Dig pit below groundwater -> drive piles -> spread flat sand -> pour concrete slab -> build columns and walls.')
          },
          mc('p8am-p6', 'real-world',
            q('Bảng bốn cách làm nền giả sử: nhà con cần lún sau một năm không quá 25 mm và tiền làm nền không quá 50 triệu đồng. Chọn cách nào?',
              'Table of four supposed foundation plans: your house needs one-year sinking at most 25 mm and cost at most 50 million VND. Which plan fits?'),
            [
              [q('Cách A, vì độ lún chỉ 8 mm là ít nhất trong cả bảng bốn cách', 'Plan A, sinking only 8 mm, the smallest sinking in the table'),
                q('Cách A lún chỉ 8 mm nhưng tốn 95 triệu đồng có vượt quá mức 50 triệu không?', 'Plan A sinks only 8 mm, yet does 95 million exceed the 50 million budget?')],
              [q('Cách B, vì tiền làm nền chỉ 12 triệu đồng là rẻ nhất trong bảng', 'Plan B, costing only 12 million, the cheapest option in the table'),
                q('Cách B rẻ nhất (12 triệu) nhưng lún tới 90 mm có vượt quá mức 25 mm không?', 'Plan B is cheapest (12 million), yet does 90 mm exceed the 25 mm sinking limit?')],
              [q('Cách C, lún 18 mm và tốn 38 triệu đồng, đạt đồng thời cả hai điều kiện', 'Plan C, sinking 18 mm and costing 38 million, meeting both house limits'),
                q('Cách C đạt cả hai điều kiện: lún 18 mm (≤ 25 mm) và tốn 38 triệu (≤ 50 triệu).', 'Plan C meets both limits: 18 mm sinking (≤ 25 mm) and 38 million cost (≤ 50 million).'), true],
              [q('Cách D, lún 45 mm và tốn 55 triệu đồng ở mức trung bình trong bảng', 'Plan D, sinking 45 mm and costing 55 million in the middle range'),
                q('So 45 mm với mốc 25 mm và 55 triệu với mốc 50 triệu xem cách D có đạt mức nào không?', 'Compare 45 mm against 25 mm and 55 million against 50 million—does Plan D pass either?')]
            ],
            q('Chỉ cách C đạt cả hai điều kiện: lún 18 mm (≤ 25 mm) và tiền 38 triệu đồng (≤ 50 triệu). Cách A quá đắt (95 triệu), cách B lún quá nhiều (90 mm), cách D vượt cả hai.',
              'Only Plan C meets both limits: 18 mm sinking (≤ 25 mm) and 38 million cost (≤ 50 million). Plan A costs too much (95 million), B sinks too far (90 mm), and D fails both.'),
            { svg: figP6, alt: q('Bảng bốn cách làm nền giả sử: A 8 mm và 95 triệu; B 90 và 12; C 18 và 38; D 45 và 55.', 'Table of four supposed plans: A 8 mm and 95M; B 90 and 12; C 18 and 38; D 45 and 55.') })
        ]
      },

      apply: {
        intro: q(
          'Ba tình huống giả sử về ngôi nhà nghiêng bên trái, phép thử đũa tre và câu nói của em nhỏ.',
          'Three supposed cases on a tilting house, a chopstick-tray test, and a sibling’s remark.'
        ),
        questions: [
          mc('p8am-a1', 'real-world',
            q('Giả sử căn nhà đóng cừ đều nhau mà hai năm sau nghiêng sang trái; người già kể bên trái xưa là con mương lấp. Nghi gì trước và kiểm sao?',
              'Suppose a house with even piles tilts left after two years; elders say the left side was a filled ditch. What to suspect first and how to test?'),
            [
              [q('Nghi đất trái mềm hơn; đóng thử cừ giống nhau ở đất trống hai bên, cùng búa, đếm nhát xuống 2 m', 'Suspect softer left soil; drive matching piles on both open sides with equal drops, counting blows for 2 m'),
                q('Đo số nhát búa cùng lực ở hai bên giúp so trực tiếp độ mềm cứng của nền đất.', 'Counting equal hammer blows on both sides directly compares how soft each soil side is.'), true],
              [q('Nghi thợ chất gạch bên trái nhiều hơn; đếm lại số gạch xây ở hai bên nhà rồi kết luận ngay', 'Suspect more bricks on the left; count the bricks on both sides of the house and decide at once'),
                q('Đếm gạch cho biết sức đè. Lời kể của người già thì gợi ý về thứ gì ở dưới nhà?', 'Bricks tell you about load. What do the elders’ words hint at below the house?')],
              [q('Nghi gió thổi từ bên phải đẩy nhà nghiêng; dựng tấm chắn gió rồi chờ xem nhà có tự thẳng lại không', 'Suspect wind from the right pushing the house; put up a windbreak and wait to see if it straightens'),
                q('Nhà lún xuống ở một bên. Tấm chắn gió có cho con biết gì về phần dưới móng không?', 'One side sank. Does a windbreak tell you anything about what lies under the base?')],
              [q('Nghi thợ đóng cừ bên phải dài hơn; đào tung hết móng nhà đang ở lên để đo lại chiều dài từng cây cừ', 'Suspect longer piles on the right; dig up the entire live house foundation to measure every pile length'),
                q('Đề đã nói đóng cừ đều nhau. Đào móng nhà đang có người ở thì có an toàn không?', 'Piles were driven evenly. Is digging up the base of a lived-in house safe?')]
            ],
            q('Nên nghi nền đất mương cũ bên trái mềm hơn nền bên phải nên lún nhiều hơn. Kiểm bằng cách nhờ thợ đóng thử cây cừ giống nhau ở đất trống hai bên, cùng quả búa, cùng độ cao thả và đếm số nhát để cừ xuống 2 m.',
              'Suspect the old filled ditch on the left is softer and sank more. Have workers test-drive identical piles in open ground on both sides with the same hammer and drop height, counting blows to reach 2 m.'),
            { svg: figA1, alt: q('Nhà hơi nghiêng về bên trái nằm trên mương cũ, bên phải đất cũ, hỏi nghi gì và kiểm sao.', 'House slightly tilted left over old ditch, right on older ground, asking what to suspect and test.') }),
          mc('p8am-a2', 'real-world',
            q('Giả sử một nhóm muốn biết số cọc ảnh hưởng độ lún ra sao. Bày thử với khay đất sét nhão và đũa tre thế nào cho công bằng?',
              'Suppose a group wants to test how pile count affects sinking using trays of soft clay and bamboo chopsticks. How should they run a fair test?'),
            [
              [q('Khay nhiều đũa đặt vật nhẹ một chút, khay ít đũa đặt vật nặng gấp đôi để thấy độ lún rõ hơn', 'Put a lighter weight on the many-chopstick tray and twice the weight on the few-chopstick tray for clear sinking'),
                q('Đổi cả số đũa lẫn khối lượng vật nặng thì sao biết độ lún khác nhau do số đũa?', 'Changing both chopstick count and weight hides which factor changed the sinking.')],
              [q('Khay ít đũa dùng đất sét thật nhão nhiều nước, khay nhiều đũa dùng đất sét khô cứng hơn một chút', 'Use very wet clay for fewer chopsticks and drier stiff clay for more chopsticks so both stand upright'),
                q('Nếu độ ẩm đất sét khác nhau giữa hai khay thì phép so sánh số cọc có còn công bằng không?', 'If clay wetness differs between trays, is the comparison of pile count still fair?')],
              [q('Làm đúng một khay có đũa và một khay không đũa, đặt vật nặng rồi ước lượng bằng mắt không cần thước', 'Build just one tray with chopsticks and one without, add the weight, and estimate sinking by eye only'),
                q('Chỉ thử một khay mỗi mức và nhìn bằng mắt dễ sai lệch; cần mấy khay và đo độ lún ra sao?', 'One tray each and eyeballing is imprecise—how should you repeat and measure sinking?')],
              [q('Cùng đất sét, độ sâu, đũa, ván, vật nặng, thời gian; chỉ đổi số đũa; nhiều khay', 'Equal trays, soft clay, depth, chopsticks, board, weight and wait; vary only count; repeat trays'),
                q('Giữ cố định đất, độ sâu, cỡ đũa, miếng ván, vật nặng và thời gian chờ trên nhiều khay, chỉ đổi số đũa là công bằng.', 'Holding clay, depth, chopsticks, board, weight and wait fixed across repeated trays while varying only count is fair.'), true]
            ],
            q('Cách thử công bằng là dùng các khay cùng loại đất sét nhão và độ sâu, đũa tre cùng cỡ, cùng miếng ván và vật nặng, chờ cùng thời gian; chỉ đổi số chiếc đũa ở mỗi mức và lặp lại nhiều khay.',
              'A fair test uses equal trays of the same wet clay and depth, identical chopsticks, the same board, weight, and wait time, varying only the chopstick count across repeated trays.'),
            { svg: figA2, alt: q('Hai khung trung tính khay A và khay B, hỏi bày thử công bằng đo ảnh hưởng số cọc ra sao.', 'Two neutral frames tray A and tray B, asking how to run a fair pile-count test.') }),
          {
            id: 'p8am-a3', type: 'open', kind: 'explain',
            prompt: q(
              'Em nhỏ nói: "Nhà nặng thì tự ép chặt đất rồi, đóng cọc chi cho tốn!". Con trả lời em thế nào?',
              'A younger sibling says: "A heavy house already packs the soil by itself, so why spend money driving piles!" How do you reply?'
            ),
            figure: { svg: figA3, alt: q('Khung trung tính ghi lời em nhỏ nói nhà nặng tự ép đất rồi đóng cọc chi cho tốn, hỏi con trả lời sao.', 'Neutral frame quoting sibling saying a heavy house packs soil so why buy piles, asking how you reply.') },
            points: [
              q('Để nhà tự ép đất bùn thì nhà dễ lún sâu, lún lệch, nghiêng và nứt tường.', 'Letting the house pack the mud makes it likely to sink far, tilt and crack.'),
              q('Đóng cừ trước giúp ép chặt đất sẵn và tạo ma sát giữ nền ổn định.', 'Driving piles first packs the mud beforehand and adds friction support.'),
              q('Nhà thật trên nền yếu cần kĩ sư tính móng để giữ an toàn lâu dài.', 'Real houses on soft soil need an engineer’s design for lasting safety.')
            ],
            model: q(
              'Không được đâu em: nếu để căn nhà tự ép đất bùn thì đất lún không đều, nhà dễ nghiêng và nứt tường. Đóng cừ tràm trước giúp ép chặt nền bùn sẵn và tạo lực ma sát giữ móng ổn định, nhưng nhà thật vẫn cần kĩ sư tính cho an toàn.',
              'That won’t work: if the house packs the mud itself, the walls will tilt and crack as the ground sinks. Driving piles beforehand packs the mud and adds friction to keep the base steady, though real houses still need an engineer.'
            ),
            explain: q('Câu trả lời cần nêu rõ: để nhà tự ép đất sẽ làm nhà lún nghiêng nứt tường; đóng cừ trước để ép chặt đất sẵn và giữ nền ổn định (nhà thật cần kĩ sư tính).',
              'A clear reply notes that letting the house pack mud causes tilting and cracking, whereas driving piles first packs soil beforehand and stabilizes the base (with an engineer for real houses).')
          }
        ],
        mission: q(
          'Nhiệm vụ ở nhà: lấy một hộp nhựa đựng cát ướt nhão hoặc bột nhão, đặt miếng bìa cứng rồi để một lon nước lên, đo lún mấy mm; làm lại sau khi cắm 16 que tăm đứng sát nhau dưới miếng bìa; mỗi kiểu ba lần; viết 2 câu nói vì sao khác nhau.',
          'At-home task: fill a plastic box with wet sand or soft dough, place stiff cardboard and a drink can on top, measure sinking in mm; repeat after sticking 16 toothpicks upright close together under the cardboard; do each three times and write 2 sentences explaining why they differ.'
        )
      },

      review: {
        cards: [
          { id: 'p8am-r1', front: q('Vì sao đóng nhiều cây cừ tràm sát nhau giúp nền bùn đỡ nổi móng nhà?', 'Why do many closely driven melaleuca piles help soft mud carry a house base?'),
            back: q('Mỗi cây cừ ép đất bùn quanh nó đặc chặt hơn, còn mặt ngoài thân gỗ tạo lực ma sát chống tụt.', 'Each pile packs surrounding mud tighter while its wooden sides create friction against sinking.') },
          { id: 'p8am-r2', front: q('Vì sao cây cừ dài 4 m nằm trong bùn chịu sức đè gần gấp đôi cây dài 2 m?', 'Why does a 4 m pile in mud carry nearly twice the load of a 2 m pile?'),
            back: q('Thân dài gấp đôi có diện tích tiếp xúc bùn gấp đôi nên tổng lực ma sát chống tụt lớn gần gấp đôi.', 'Twice the length gives twice the side area touching mud, nearly doubling upward friction.') },
          { id: 'p8am-r3', front: q('Tấm móng bê tông phủ kín mọi đầu cừ làm được việc gì so với đặt cột thẳng lên vài cây?', 'What does a full concrete slab over all pile tops do compared to columns on a few piles?'),
            back: q('Tấm móng trải sức nặng ra diện tích rộng, giảm áp suất và chia đều áp lực xuống mọi cây cừ.', 'The slab spreads weight over a wide area, lowering pressure and sharing load across all piles.') },
          { id: 'p8am-r4', front: q('Vì sao thợ phải giữ đầu cừ tràm nằm dưới mực nước ngầm?', 'Why must workers keep melaleuca pile tops below the groundwater level?'),
            back: q('Gỗ ngập dưới nước ngầm ít tiếp xúc không khí nên lâu mục hơn nhiều; hở ra không khí gỗ mục nhanh.', 'Submerged wood meets little air so it decays far slower; exposed to air it rots much faster.') },
          { id: 'p8am-r5', front: q('Đóng cừ tràm có phải cách tự làm không cần thiết kế không, và cần nhớ quy tắc an toàn nào?', 'Can anyone build a piled base without design, and what safety rule applies near a pit?'),
            back: q('Không: nhà thật luôn cần kĩ sư tính; luôn đứng ngoài rào cùng người lớn, tránh xa hố móng và máy đóng cọc.', 'No: real houses need an engineer; always watch from outside the fence with an adult, away from pits and pile drivers.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
