/* Lesson: c8-forge-scale — Lò rèn: sao mỗi nhát búa lại rơi ra vảy đen? /
 * At the forge: why do black flakes fall with every blow?
 * Bài mở rộng phần Phản ứng hoá học và Oxide (KHTN 8).
 *
 * Kĩ năng đo:
 * - c8-vx-why: c8vx-c1 c8vx-p1 c8vx-p2 c8vx-p3 c8vx-a1
 * - c8-vx-act: c8vx-c2 c8vx-p4 c8vx-p5 c8vx-p6 c8vx-a2 c8vx-a3
 *
 * Nguồn tham khảo (đọc/xem ngày 2026-12-31; mục [trích] chỉ đọc đoạn trích đã kiểm chứng):
 * - Murphy và Jominy 1931, Đại học Michigan, https://doi.org/10.3998/mpub.12948022 [trích]:
 *   thép nung ở 2 300 độ F (khoảng 1 260 độ C) trong không khí khô: 5 phút hao 1,08%, 10 phút 2,39%, 20 phút 3,45%, 40 phút 4,67%;
 *   cùng 40 phút, 1 093 độ C hao 2,58%, 1 316 độ C hao 6,37%.
 * - Behrens và cộng sự 2018, Metals, https://www.mdpi.com/2075-4701/8/2/140 [trích]:
 *   rèn nóng hao tới 3% khối lượng; vảy gồm ba loại iron oxide.
 * - Abuluwefa 1992, https://doi.org/10.82308/33968 [trích]:
 *   vảy nhiều hay ít tuỳ lượng oxygen trong lò, thời gian và nhiệt độ; bớt không khí thừa thì bớt được tới 35% lượng vảy.
 * - TINH HOA VIỆT, https://www.youtube.com/watch?v=IGu-POYxW1Q [xem một phần]:
 *   nghệ nhân làng Đa Sỹ làm dao từ nhíp ô tô; lò trên 1 000 độ C; nung và dập nhiều lần.
 * - Rutherford Forge, https://www.youtube.com/watch?v=A2Tg8HAbNeI [xem]:
 *   vảy là iron oxide, bắt đầu từ khoảng 600 độ C; giòn nên vỡ khi đập; để lâu trong lò thì hao nhiều.
 *
 * Quy ước số liệu: mọi con số trong câu hỏi (trừ số đo thật có nguồn ở trên) đều là giả sử (ghi rõ trên màn hình). */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card;

  var INK = '#0f172a', RED = '#dc2626', BLUE = '#1d4ed8', GREEN = '#15803d', LINE = '#334155',
    SLATE = '#64748b', HOT = '#ea580c', SCALE = '#1e293b', BRICK = '#92400e', WOOD = '#b45309';

  function nbVi(s) {
    return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')
      .replace(/(\d) (°C|%|g|phút|lần|câu|con)(?![a-zà-ỹ²])/g, '$1\u00a0$2');
  }
  function nbEn(s) {
    return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')
      .replace(/(\d) (°C|%|g|min|times?|sentences?|knives?)(?![a-z²])/g, '$1\u00a0$2');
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

  function hotBar(x, y, w, h, thickScale) {
    return rect(x, y, w, h, HOT, SCALE, thickScale ? 4.2 : 2, 4);
  }

  function anvil(cx, y) {
    return path('M' + (cx - 56) + ',' + y + ' H' + (cx + 56) + ' L' + (cx + 42) + ',' + (y + 18) + ' H' + (cx + 22) + ' V' + (y + 34) + ' H' + (cx + 38) + ' V' + (y + 42) + ' H' + (cx - 38) + ' V' + (y + 34) + ' H' + (cx - 22) + ' V' + (y + 18) + ' H' + (cx - 42) + ' Z', LINE, 1.6, '#475569');
  }

  function hammer(cx, cy) {
    return rect(cx - 4, cy + 4, 8, 36, WOOD, LINE, 1.3, 2) +
      rect(cx - 22, cy - 10, 44, 16, '#94a3b8', LINE, 1.6, 3);
  }

  function o2(cx, cy) {
    return '<circle cx="' + (cx - 5) + '" cy="' + cy + '" r="5" fill="#3b82f6" stroke="' + BLUE + '" stroke-width="1"/>' +
      '<circle cx="' + (cx + 5) + '" cy="' + cy + '" r="5" fill="#3b82f6" stroke="' + BLUE + '" stroke-width="1"/>';
  }

  function forge(x, y, w, h) {
    return rect(x, y, w, h, '#fed7aa', BRICK, 2, 6) +
      rect(x + 10, y + h - 20, w - 20, 14, '#f97316', RED, 1.2, 4);
  }

  function flakes(pts) {
    return pts.map(function (p) {
      return path('M' + p[0] + ',' + (p[1] - 4) + ' L' + (p[0] + 6) + ',' + (p[1] + 2) + ' L' + (p[0] - 4) + ',' + (p[1] + 5) + ' Z', SCALE, 1, SCALE);
    }).join('');
  }

  /* ===== FIGURES ===== */
  var figHook = card(
    anvil(200, 88) + hotBar(148, 72, 104, 14, true) + hammer(200, 34) +
    flakes([[116, 106], [134, 122], [268, 104], [284, 122]]) +
    lab(200, 168, 'đập búa -> vảy đen văng ra', 'blow -> black flakes fly', RED, 22) +
    same(200, 218, '?', RED, 26),
    240
  );

  var figIron = card(
    rect(88, 66, 224, 34, '#94a3b8', LINE, 1.8, 5) +
    lab(200, 164, 'thép làm dao phần lớn là sắt', 'blade steel is mostly iron', SLATE, 22),
    206
  );

  var figAir = card(
    forge(94, 34, 212, 86) + hotBar(132, 66, 136, 18, false) +
    o2(64, 52) + o2(336, 52) + o2(200, 22) +
    lab(200, 164, 'quanh lò luôn có oxygen', 'oxygen surrounds the forge', BLUE, 22),
    206
  );

  var figHotReact = card(
    rect(36, 62, 124, 26, '#94a3b8', LINE, 1.6, 4) +
    hotBar(228, 62, 134, 26, true) + o2(295, 36) +
    lab(98, 126, 'nguội: ít đổi', 'cool: steady', SLATE, 22) +
    lab(295, 126, 'nóng: phản ứng', 'hot: reacts', HOT, 22) +
    lab(200, 184, 'nóng đỏ phản ứng rất nhanh', 'red-hot reacts rapidly', RED, 22),
    224
  );

  var figCrack = card(
    anvil(200, 88) + hotBar(138, 72, 124, 14, true) +
    path('M172,70 L176,88 M228,70 L224,88', '#ffffff', 2) +
    flakes([[116, 114], [284, 114]]) +
    lab(200, 168, 'lõi dẻo bẹt, vỏ giòn vỡ', 'soft core flattens, shell cracks', SCALE, 22),
    210
  );

  var figRealNum = card(
    lab(200, 26, 'Thép ~1 260 °C (khí khô)', 'Steel ~1,260 °C (dry air)', INK, 22) +
    rect(10, 62, 380, 58, '#ffffff', BLUE, 1.8, 10) +
    lab(200, 86, 'Sau 5 phút: hao ~1,1%', 'After 5 min: ~1.1% lost', BLUE, 22) +
    rect(10, 132, 380, 58, '#ffffff', RED, 1.8, 10) +
    lab(200, 154, 'Sau 20 phút: hao ~3,5%', 'After 20 min: ~3.5% lost', RED, 22),
    208
  );

  var figSummary = card(
    anvil(200, 74) + hotBar(148, 58, 104, 14, true) + flakes([[122, 98], [278, 98]]) +
    path('M200,130 V238', '#cbd5e1', 2) +
    lab(100, 160, 'sắt + oxygen', 'iron + oxygen', BLUE, 22) +
    lab(300, 160, 'vảy oxide', 'oxide scale', SCALE, 22) +
    lab(100, 212, 'đập -> vỡ vảy', 'blow -> flakes', HOT, 22) +
    lab(300, 212, 'nóng -> nhanh', 'hot -> faster', RED, 22),
    254
  );

  var figC1 = card(
    rect(24, 52, 156, 36, '#d6d3d1', BRICK, 2.2, 6) + rect(44, 60, 116, 20, HOT, LINE, 1.2, 3) +
    hotBar(220, 60, 156, 22, true) +
    lab(102, 130, 'bọc đất: ít', 'clay: clean', BRICK, 22) +
    lab(298, 130, 'để trần: vảy', 'bare: scaly', SCALE, 22) +
    lab(200, 186, 'vì sao hai thanh khác hẳn?', 'why do the two bars differ?', RED, 22),
    228
  );

  var figC2 = card(
    forge(104, 32, 192, 86) + hotBar(142, 66, 116, 18, false) +
    lab(200, 162, 'muốn mỗi dao hao ít sắt', 'lose least iron per knife', INK, 22) +
    lab(200, 220, 'chọn cách nào?', 'which way fits?', RED, 22),
    258
  );

  var figP1 = card(
    rect(12, 18, 376, 128, '#f8fafc', LINE, 1.6, 8) +
    lab(200, 56, 'ban đầu: 1 000 g sắt', 'start: 1,000 g iron', INK, 22) +
    lab(200, 106, '980 g + 28 g = 1 008 g', '980 g + 28 g = 1,008 g', BLUE, 22) +
    lab(200, 188, 'sao thành 1 008 g?', 'why 1,008 g total?', RED, 22),
    230
  );

  var figP2 = card(
    rect(12, 18, 376, 132, '#ffffff', LINE, 1.8, 12) +
    lab(200, 58, 'Bụi than bám ngoài,', 'Just coal soot stuck,', INK, 22) +
    lab(200, 106, 'rửa là sắt y như cũ?', 'wash and iron is same?', INK, 22) +
    lab(200, 188, 'Bin nhầm ở chỗ nào?', 'Where is Bin wrong?', RED, 22),
    230
  );

  var figP3 = card(
    rect(72, 32, 256, 90, '#f1f5f9', LINE, 2, 10) +
    hotBar(126, 68, 148, 20, false) +
    lab(200, 164, 'lò kín chỉ có khí nitrogen', 'sealed nitrogen-only oven', BLUE, 22) +
    lab(200, 222, 'vảy đen nhiều hay ít?', 'much scale or very little?', RED, 22),
    260
  );

  var figP4 = card(
    rect(10, 18, 380, 134, '#f8fafc', LINE, 1.6, 8) +
    lab(200, 56, '25 dao -> 450 g vảy đen', '25 knives -> 450 g scale', INK, 22) +
    lab(200, 108, 'cứ 9 g vảy có 7 g sắt', 'each 9 g scale has 7 g iron', BLUE, 22) +
    lab(200, 192, 'mỗi dao hao bao nhiêu g sắt?', 'how many g iron per knife?', RED, 22),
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
      ['A', '1,3', '15'],
      ['B', '5,4', '3'],
      ['C', '1,6', '6'],
      ['D', '3,4', '11']
    ];
    var s = lab(56, 28, 'Cách', 'Way', SLATE, 22) +
      lab(178, 28, 'Hao (%)', 'Loss (%)', SLATE, 22) +
      lab(320, 28, 'Nung lại', 'Reheats', SLATE, 22);
    rows.forEach(function (r, i) {
      var y0 = 62 + i * 68;
      s += rect(16, y0, 368, 62, '#ffffff', '#94a3b8', 1.4, 8, ' class="trow" data-way="' + r[0] + '" data-loss="' + r[1] + '" data-reheat="' + r[2] + '"') +
        same(56, y0 + 38, r[0], INK, 22) +
        lab(178, y0 + 24, r[1], r[1].replace(',', '.'), INK, 22) +
        same(320, y0 + 38, r[2], INK, 22);
    });
    return card(s + lab(200, 354, '≤ 2,5% và ≤ 8 lần: ?', '≤ 2.5% & ≤ 8 reheats: ?', RED, 22), 394);
  })();

  var figA1 = card(
    forge(24, 34, 156, 84) + hotBar(48, 66, 108, 16, true) +
    forge(220, 34, 156, 84) + hotBar(244, 66, 108, 16, false) +
    lab(102, 156, 'chờ: −15 g', 'waits: −15 g', RED, 22) +
    lab(298, 156, 'lấy ra ngay', 'pulled promptly', SLATE, 22) +
    lab(200, 214, 'nghi gì và kiểm sao?', 'suspect and test?', RED, 22),
    254
  );

  var figA2 = card(
    rect(24, 24, 156, 108, '#ffffff', LINE, 1.8, 8) +
    rect(220, 24, 156, 108, '#ffffff', LINE, 1.8, 8) +
    hotBar(52, 70, 100, 20, false) +
    hotBar(248, 70, 100, 20, false) +
    lab(102, 162, 'mức A', 'level A', INK, 22) +
    lab(298, 162, 'mức B', 'level B', INK, 22) +
    lab(200, 220, 'bày thử công bằng sao?', 'fair test how?', RED, 22),
    260
  );

  var figA3 = card(
    rect(20, 18, 360, 134, '#ffffff', '#64748b', 1.8, 12) +
    lab(200, 58, 'Chỉ là búa đập vỡ sắt,', 'Just hammer smashing,', INK, 22) +
    lab(200, 106, 'đâu có gì hoá học?', 'no chemistry at all?', INK, 22) +
    lab(200, 188, 'Con giải thích sao?', 'How do you explain?', '#334155', 22),
    226
  );

  var altIron = q('Thanh thép màu xám nằm ngang, minh hoạ thép làm dao phần lớn là sắt.', 'Horizontal grey steel bar showing blade steel is mostly iron.');
  var altAir = q('Lò gạch nâu có thanh sắt nóng đỏ bên trong và các cặp chấm xanh dương oxygen trong không khí xung quanh.', 'Brick forge with glowing bar inside and blue oxygen pairs in surrounding air.');
  var altHotReact = q('Trái: thanh sắt nguội màu xám ít đổi; phải: thanh sắt nóng đỏ bọc lớp vảy đen gặp oxygen.', 'Left: cool grey iron bar steady; right: red-hot bar with dark scale meeting oxygen.');
  var altCrack = q('Thanh sắt nóng màu cam đỏ trên đe, lớp vỏ đen bên ngoài nứt vỡ rơi mảnh nhỏ xuống quanh đe.', 'Red-hot bar on anvil with thin black outer shell cracking into angular flakes.');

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
    id: 'c8-forge-scale',
    version: 1,
    minutes: 30,
    summary: q(
      'Mở rộng phản ứng hoá học: thanh thép nung đỏ bị búa đập lại văng vảy đen giòn, chúng từ đâu ra?',
      'Extension on reactions: hammering red-hot steel sheds brittle black flakes—where do they come from?'
    ),
    terms: [
      q('phản ứng hoá học', 'chemical reaction'),
      q('chất phản ứng', 'reactant'),
      q('chất sản phẩm', 'product'),
      q('oxygen', 'oxygen'),
      q('oxide', 'oxide'),
      q('iron', 'iron'),
      q('tốc độ phản ứng', 'reaction rate'),
      q('nhiệt độ', 'temperature'),
      q('khối lượng', 'mass')
    ],
    videos: [
      { kind: 'video', lang: 'vi', source: 'TINH HOA VIỆT', verified: '2026-12-31', title: q('Nghệ nhân làng Đa Sỹ rèn dao từ nhíp ô tô', 'A Da Sy master forges knives from car springs (in Vietnamese)'), url: 'https://www.youtube.com/watch?v=IGu-POYxW1Q' },
      { kind: 'video', lang: 'en', source: 'Rutherford Forge', verified: '2026-12-31', title: q('Vảy đen ở lò rèn là gì? (tiếng Anh)', 'What is forge scale?'), url: 'https://www.youtube.com/watch?v=A2Tg8HAbNeI' }
    ],
    steps: {
      hook: {
        scenario: q(
          'Ở làng rèn Đa Sỹ, Hà Nội, thanh thép từ lò ra đỏ rực; búa máy đập xuống, từng mảnh đen văng ra quanh đe. Cuối ngày chủ xưởng quét được cả xô mảnh đen; con bóp thử một mảnh đã nguội thấy mỏng, giòn, chẳng giống sắt chút nào.',
          'At Da Sy forging village in Hanoi, a red-hot steel bar meets the power hammer and black flakes fly off onto the anvil. At day’s end a whole bucket is swept up; a cool flake crumbles thinly in your hand, nothing like tough iron.'
        ),
        prompt: q(
          'Vì sao mỗi lần búa đập lên thanh thép nóng đỏ lại có những mảnh đen giòn rơi ra?',
          'Why do brittle black flakes fall off every time the hammer strikes red-hot steel?'
        ),
        figure: {
          svg: figHook,
          alt: q('Thanh sắt nóng đỏ trên đe bị búa đập làm vảy đen góc cạnh văng ra hai bên, kèm dấu hỏi.', 'Red-hot iron bar on anvil struck by hammer shedding angular black flakes, plus question mark.')
        },
        options: [
          { text: q('Lớp sơn đen phủ sẵn ngoài thanh thép từ nhà máy bị nhiệt làm bong ra từng mảng', 'Black factory paint on the steel bar peels off in pieces from the heat') },
          { text: q('Mặt sắt nóng đỏ tạo lớp chất mới giòn, bị đập không bẹt theo nên vỡ rơi', 'Red-hot iron forms a brittle shell that cracks off when struck') },
          { text: q('Nước mưa thấm sâu trong thanh thép sôi lên và đẩy từng mảnh sắt nhỏ bung ra', 'Rainwater trapped inside the steel boils and pops tiny iron chips outward') }
        ],
        answer: 1,
        reveal: q(
          'Khi nung nóng đỏ trong không khí, sắt trên mặt thanh thép phản ứng nhanh tạo lớp iron oxide cứng giòn. Lúc búa đập, lõi sắt nóng bên dưới dẻo bẹt ra, còn lớp vỏ giòn không bẹt theo được nên nứt vỡ rơi xuống.',
          'At red heat in air, iron on the surface reacts rapidly to form a hard, brittle iron oxide shell. Under the hammer, the soft hot iron core flattens while the brittle shell cracks and sheds off.'
        )
      },

      explore: {
        intro: q(
          'Thanh sắt mẫu giả sử: để trần, nung 10 phút ở 1 100 °C; các ca trò 1 đều là giả sử. Đoán trước rồi xem kết quả.',
          'Supposed baseline bar: bare iron heated 10 min at 1,100 °C; game 1 cases are supposed. Guess first, then see.'
        ),
        widget: 'c8-forge-scale/lab',
        tasks: [
          { id: 'c8vx-t1', auto: true, text: q('Mở Vảy nhiều hơn hay ít hơn? Đoán đúng ngay lần đầu ở 4 câu.', 'Open More forge scale or less? Get 4 cases right on the first guess.') },
          { id: 'c8vx-t2', auto: true, text: q('Mở Dấu này nói gì? Đoán đúng ngay lần đầu ở 4 câu.', 'Open What does this clue say? Get 4 cases right on the first guess.') },
          { id: 'c8vx-t3', auto: false, text: q('Tự trả lời rồi đánh dấu: vì sao đổi gỗ cán búa không đổi lượng vảy, còn cắt thanh sắt thành nhiều lá mỏng lại tăng vảy?', 'Answer for yourself, then tick: why does changing handle wood leave scale unchanged while cutting the bar into thin strips increases scale?') }
        ]
      },

      why: {
        blocks: [
          {
            type: 'chain',
            title: q('Trên mặt thanh sắt nóng đỏ chuyện gì xảy ra?', 'What happens on the red-hot iron surface?'),
            items: [
              { svg: figIron, alt: altIron,
                text: q('Thép làm dao phần lớn là **iron** (sắt), một kim loại dẻo khi nung nóng.', 'Blade steel is mostly **iron**, a metal that becomes soft and malleable when heated.') },
              { svg: figAir, alt: altAir,
                text: q('Quanh lò lúc nào cũng có không khí, trong đó khoảng một phần năm là **oxygen**.', 'Air surrounds the forge continuously, and roughly one fifth of it is **oxygen**.') },
              { svg: figHotReact, alt: altHotReact,
                text: q('Sắt để ngoài không khí khô nguội gần như không đổi; nung đỏ thì **phản ứng hoá học** chạy rất nhanh.', 'Cool iron in dry air barely changes, yet at red heat the **chemical reaction** runs rapidly.') },
              { svg: figHotReact, alt: altHotReact,
                text: q('**Chất phản ứng** là sắt và **oxygen**; **chất sản phẩm** là lớp **oxide** của sắt (iron oxide) mỏng, đen.', 'The **reactants** are **iron** and **oxygen**; the **product** is a thin dark iron **oxide** layer.') },
              { svg: figCrack, alt: altCrack,
                text: q('Lớp mới cứng giòn, còn lõi sắt nóng dẻo; bị đập, sắt bẹt ra khiến lớp giòn vỡ rơi.', 'The new shell is brittle while hot iron is soft; hammering flattens iron and cracks the shell.') }
            ]
          },
          { type: 'callout', kind: 'myth', text: q('Sắt chỉ biến đổi khi có nước nên lò khô sắt không đổi? Không: ở nhiệt độ cao, sắt phản ứng trực tiếp với oxygen dù không có nước.', 'Does iron only change in water? No: at high temperature, iron reacts directly with dry oxygen even without water.') },
          {
            type: 'check',
            question: mc('c8vx-c1', 'explain',
              q('Giả sử hai thanh sắt giống nhau nung chung lò, cùng đỏ rực: thanh một trát kín đất sét, thanh hai để trần. Thanh một không có vảy, cân không hụt. Vì sao?', 'Suppose two equal iron bars heat in one forge, both red-hot: bar one sealed in clay, bar two bare. Bar one has no scale and loses no mass. Why?'),
              [
                [q('Lớp đất sét cản nhiệt, nên thanh một chỉ hơi ấm, chưa đủ nóng để mặt sắt tạo ra vảy', 'The clay holds back heat, so bar one is only warm and not hot enough for scale to form'),
                  q('Đọc lại đề: khi nung, thanh một có đỏ rực như thanh hai không?', 'Read the question again: did bar one glow red like bar two?')],
                [q('Lớp đất sét bọc kín ngăn oxygen chạm mặt sắt nóng nên phản ứng tạo vảy bị chặn', 'The sealed clay blocks oxygen from reaching the hot iron, preventing the scale reaction'),
                  q('Không có oxygen chạm vào mặt sắt nóng thì phản ứng tạo lớp iron oxide gần như không xảy ra.', 'Blocking oxygen from the hot iron surface stops the iron oxide scale from forming.'), true],
                [q('Thanh một cũng có nhiều vảy, nhưng vảy dính hết vào đất sét nên không nhìn thấy', 'Bar one made plenty of scale too, but it all stuck to the clay so nobody can see it'),
                  q('Nếu sắt đã thành vảy rồi dính vào đất sét thì cân thanh một sẽ ra sao?', 'If iron had turned to scale and stuck to the clay, what would the scales show for bar one?')],
                [q('Đất sét ép chặt mặt sắt, nên vảy vừa sinh ra đã bị nén trở lại thành sắt', 'The clay presses on the iron, so new scale is squeezed straight back into iron'),
                  q('Ép mạnh có làm một chất mới trở lại thành chất cũ được không?', 'Can pressing hard turn a new substance back into the old one?')]
              ],
              q('Lớp đất sét trát kín ngăn khí oxygen trong lò tiếp xúc trực tiếp với mặt sắt nóng đỏ. Thiếu một chất phản ứng là oxygen nên lớp iron oxide hầu như không hình thành.',
                'The sealed clay keeps furnace oxygen away from the red-hot iron surface. Without oxygen contacting the metal, iron oxide scale barely forms.'),
              { svg: figC1, alt: q('Trái: thanh sắt trát kín đất sét sạch vảy; phải: thanh để trần gặp oxygen đầy vảy đen, hỏi vì sao khác.', 'Left: clay-coated bar clean; right: bare bar meeting oxygen with scale, asking why they differ.') })
          },
          {
            type: 'chain',
            title: q('Con số đo thật trong lò nung thép', 'Measured figures from steel heating'),
            items: [
              { svg: figRealNum, alt: q('Thép nung ở khoảng 1 260 độ C trong không khí khô: sau 5 phút hao gần 1,1% khối lượng.', 'Steel heated near 1,260 °C in dry air loses about 1.1% mass after 5 min.'),
                text: q('Thép nung ở khoảng 1 260 °C trong khí khô: 5 phút hao gần 1,1% **khối lượng**.', 'Steel heated near 1,260 °C in dry air loses roughly 1.1% **mass** in 5 min.') },
              { svg: figRealNum, alt: q('Cũng ở 1 260 độ C, sau 20 phút thanh thép hao gần 3,5% khối lượng.', 'At 1,260 °C for 20 min, the steel bar loses roughly 3.5% mass.'),
                text: q('Cũng ở **nhiệt độ** đó, 20 phút hao gần 3,5%; nhiệt cao hơn làm **tốc độ phản ứng** tăng.', 'At that **temperature**, 20 min loses nearly 3.5%; hotter heat boosts **reaction rate**.') },
              { svg: figCrack, alt: altCrack,
                text: q('Vảy lò là iron **oxide** sinh ra khi nung đỏ, khác với gỉ nâu do nước và không khí.', 'Forge scale is iron **oxide** formed at red heat, unlike brown rust from water and air.') }
            ]
          },
          { type: 'callout', kind: 'myth', text: q('Vảy đen lò rèn giống hệt lớp gỉ nâu ngoài mưa? Không: vảy là iron oxide sinh ra ở nhiệt độ cao trong lò khô, cứng và vỡ thành mảnh.', 'Is forge scale identical to outdoor rust? No: scale is iron oxide formed at high heat in dry air, hard and flaking off.') },
          {
            type: 'check',
            question: mc('c8vx-c2', 'real-world',
              q('Giả sử chủ xưởng muốn mỗi con dao hao ít sắt nhất mà vẫn đủ mềm để rèn được. Cách nào hợp nhất?',
                'Suppose a smith wants to lose the least iron per knife while still keeping steel soft enough to forge. Which method fits best?'),
              [
                [q('Nung phôi vừa đủ đỏ rồi lấy ra rèn ngay, không để nằm chờ lâu trong lò', 'Heat each blank just to forging red, then pull it out to hammer right away'),
                  q('Giảm thời gian phôi nằm ở nhiệt độ cao giúp giảm rõ rệt lượng sắt biến thành vảy hao phí.', 'Cutting time spent at red heat directly cuts how much iron turns into wasted scale.'), true],
                [q('Xếp cả mẻ phôi dao nằm sẵn trong lò đỏ từ sáng tới trưa cho tiện tay lấy', 'Leave the whole batch sitting in the hot forge from morning to noon for convenience'),
                  q('Để phôi nằm chờ hàng giờ ở nhiệt độ cao thì lượng vảy tạo ra ít đi hay tăng mạnh?', 'Leaving blanks soaking in red heat for hours—does scale drop or pile up?')],
                [q('Nung phôi thật lâu ở nhiệt độ cực cao một lần để khỏi phải đưa vào nung lại', 'Soak each blank far longer at extreme heat once so you never reheat it'),
                  q('Nhiệt độ quá cao và thời gian nung dài đều làm sắt hao thành vảy nhiều hơn hay ít hơn?', 'Do extreme heat and long soaking reduce or increase iron lost as scale?')],
                [q('Bật quạt thổi thêm thật nhiều không khí thẳng vào thanh sắt đang nóng đỏ', 'Blow extra air straight onto the glowing iron bar with a stronger fan'),
                  q('Thổi thêm nhiều không khí chứa oxygen thẳng vào sắt nóng sẽ giảm hay tăng vảy?', 'Blowing extra oxygen-rich air onto red-hot iron—will that reduce or increase scale?')]
              ],
              q('Nung phôi vừa đủ nhiệt độ rèn rồi lấy ra đập ngay, tránh nằm chờ trong lò giúp giảm thời gian và nhiệt dư, nhờ đó giảm lượng sắt hao thành vảy đen.',
                'Heating blanks just enough and forging right away avoids excess soak time and heat, minimizing how much iron is lost as scale.'),
              { svg: figC2, alt: q('Lò gạch có thanh sắt nóng đỏ bên trong, hỏi chọn cách nào để mỗi dao hao ít sắt nhất.', 'Brick forge with glowing bar inside, asking which method loses the least iron per knife.') })
          },
          { type: 'callout', kind: 'warning', text: q('Sắt thôi đỏ vẫn gây bỏng nặng, vảy nóng văng vào mắt; chỉ xem từ xa cùng người lớn sau vạch xưởng; không tự nung kim loại trên bếp.', 'Steel that stopped glowing still burns badly and hot flakes hit eyes; watch afar with an adult behind the line, and never heat metal on a stove.') }
        ]
      },

      summary: {
        figure: { svg: figSummary, alt: q('Tóm tắt bốn ý: sắt cộng oxygen, vảy oxide giòn, đập vỡ vảy, nóng thì nhanh.', 'Summary of four points: iron plus oxygen, brittle oxide, blow flakes, hot faster.') },
        keyPoints: [
          { svg: figAir, alt: altAir, text: q('Sắt nung đỏ phản ứng nhanh với oxygen trong không khí quanh lò.', 'Red-hot iron reacts rapidly with oxygen in air around the forge.') },
          { svg: figHotReact, alt: altHotReact, text: q('Sản phẩm là lớp iron oxide mỏng, đen, cứng và giòn ở mặt ngoài.', 'The product is a thin, dark, hard, brittle iron oxide shell.') },
          { svg: figCrack, alt: altCrack, text: q('Búa đập làm lõi sắt dẻo bẹt khiến lớp vỏ giòn nứt rơi.', 'Hammering flattens the soft iron core so the brittle shell cracks off.') },
          { svg: figRealNum, alt: q('Ở 1 260 độ C khí khô: 5 phút hao 1,1%, 20 phút hao 3,5%.', 'At 1,260 °C dry air: 5 min loses 1.1%, 20 min loses 3.5%.'), text: q('Nhiệt độ càng cao và nung càng lâu, sắt càng hao nhiều vảy.', 'Higher heat and longer time lose more iron to forge scale.') }
        ],
        links: [
          { lesson: 'c8-reactions', note: q('Nối Phản ứng hoá học: chất mới sinh ra có tính chất khác hẳn chất đầu.', 'Links to Chemical reactions: new products have properties unlike reactants.') },
          { lesson: 'c8-oxides', note: q('Nối Oxide: hợp chất tạo bởi oxygen với một nguyên tố khác như sắt.', 'Links to Oxides: compounds formed by oxygen with another element like iron.') }
        ]
      },

      practice: {
        questions: [
          mc('c8vx-p1', 'connect',
            q('Nối Bảo toàn khối lượng: giả sử thanh sắt 1 000 g nung rồi đập còn 980 g; gom hết vảy cân được 28 g. Vì sao cộng lại thành 1 008 g chứ không phải 1 000 g?',
              'Link to Conservation of mass: suppose a 1,000 g iron bar leaves 980 g after forging plus 28 g of flakes. Why is the total 1,008 g instead of 1,000 g?'),
            [
              [q('Chiếc cân bị sai số vì mảnh vảy sắt nóng luôn đè nặng hơn sắt nguội 8 g', 'The scale is off because hot iron flakes always press down 8 g heavier than cold iron'),
                q('Hai lần cân đều đúng. Trong lò, quanh thanh sắt còn có thứ gì có thể góp thêm khối lượng?', 'Both weighings are right. What else around the bar in the forge could have added mass?')],
              [q('Nhát búa đập mạnh truyền thêm năng lượng làm khối lượng sắt tự sinh thêm 8 g', 'Hard hammer blows add energy that creates 8 g of brand-new iron mass'),
                q('Đập búa chỉ làm đổi hình dạng thanh sắt — khối lượng chất có tự sinh ra từ nhát đập không?', 'Hammering reshapes iron—can striking a bar create 8 g of extra matter from nothing?')],
              [q('Sắt nóng nở to ra khi gặp lửa nên khối lượng của nó tăng vọt thêm đúng 8 g', 'Hot iron expands in the fire so its mass increases by exactly 8 g'),
                q('Vật nở ra vì nhiệt thì thể tích tăng còn khối lượng của chính nó có tăng không?', 'When metal expands with heat, its volume grows—does its own mass increase?')],
              [q('Có thêm 8 g oxygen từ không khí đã kết hợp với 20 g sắt để tạo thành 28 g vảy', 'Another 8 g of oxygen from air combined with 20 g of iron to form 28 g of scale'),
                q('Theo bảo toàn khối lượng, 20 g sắt mất đi đã cộng thêm 8 g oxygen từ không khí tạo thành 28 g vảy.', 'By mass conservation, 20 g of lost iron combined with 8 g of air oxygen to make 28 g of scale.'), true]
            ],
            q('Thanh sắt hao đi 1 000 − 980 = 20 g sắt, nhưng vảy nặng 28 g vì 20 g sắt đó đã kết hợp thêm 8 g oxygen từ không khí để tạo thành iron oxide. Tổng 980 + 28 = 1 008 g gồm cả sắt ban đầu và 8 g oxygen.',
              'The bar lost 1,000 − 980 = 20 g of iron, yet the flakes weigh 28 g because 8 g of oxygen from air joined that iron to make iron oxide. Total mass 1,008 g equals original iron plus 8 g oxygen.'),
            { svg: figP1, alt: q('Khung ghi ban đầu 1 000 g sắt, sau đập 980 g cộng 28 g thành 1 008 g, hỏi sao thành 1 008 g.', 'Box showing 1,000 g start, 980 g plus 28 g equals 1,008 g after forging, asking why 1,008 g.') }),
          mc('c8vx-p2', 'find-error',
            q('Bạn Bin nói: "Mảnh đen rơi quanh đe chỉ là bụi than trong lò bám vào, rửa sạch đi là thanh sắt còn nguyên y như cũ!". Bin nhầm ở đâu?',
              'Bin says: "Those black flakes by the anvil are just coal soot stuck on; wash them off and the iron bar is completely intact!" Where is Bin wrong?'),
            [
              [q('Bụi than bám trên sắt không thể rửa bằng nước mà chỉ dùng chổi quét mới sạch', 'Coal soot on iron cannot wash off with water and only comes off with a broom'),
                q('Vấn đề của Bin là cách rửa hay là bản chất mảnh đen có phải bụi than hay không?', 'Is Bin wrong about washing, or about whether the flakes are coal soot at all?')],
              [q('Mảnh đen là than đã ngấm vào mặt thép, nên phải rửa thật lâu thì mới sạch hết', 'The black bits are coal soaked into the steel, so only long washing removes them'),
                q('Nung bằng lò điện không có than vẫn ra mảnh đen. Vậy mảnh ấy lấy từ đâu?', 'An electric furnace with no coal still gives black bits. So where do they come from?')],
              [q('Vảy là iron oxide sinh ra từ chính sắt mặt ngoài, nên mỗi lần bong là sắt hao đi', 'Scale is iron oxide made from the outer iron itself, so every flake means iron was lost'),
                q('Vảy lấy chính phần sắt ở mặt thanh thép phản ứng với oxygen, nên không thể rửa để sắt nguyên như cũ.', 'Scale consumes surface iron reacting with oxygen, so washing cannot restore the lost metal.'), true],
              [q('Mảnh đen vẫn là sắt nguyên chất bị búa đập vụn, chỉ đổi sang màu đen vì nung quá nóng', 'The black bits are still pure iron, just smashed small and darkened by heat'),
                q('Sắt nguội bẻ khó gãy, còn mảnh đen bóp là vụn. Hai thứ ấy có phải cùng một chất không?', 'Cold iron is hard to snap, but the black bits crumble. Are they the same substance?')]
            ],
            q('Vảy đen không phải bụi than bám ngoài mà là lớp iron oxide tạo thành từ chính lớp sắt ngoài cùng phản ứng với oxygen. Khi vảy vỡ rụng, thanh sắt thật sự bị hao khối lượng.',
              'The black flakes are not stuck soot; they are iron oxide formed from the bar’s own outer iron reacting with oxygen. Each shed layer genuinely reduces the bar’s iron mass.'),
            { svg: figP2, alt: q('Khung ghi lời bạn Bin nói bụi than bám ngoài rửa là sắt y như cũ, hỏi Bin nhầm ở đâu.', 'Frame quoting Bin claiming coal soot washes off leaving iron intact, asking where Bin is wrong.') }),
          mc('c8vx-p3', 'what-if',
            q('Giả sử nung thanh sắt đỏ rực trong một lò điện kín chỉ chứa khí nitrogen, rồi chờ nguội hẳn trong lò mới lấy ra. Vảy đen nhiều hay ít, vì sao?',
              'Suppose an iron bar is heated red-hot in a sealed electric oven filled only with nitrogen gas and cooled inside before opening. Is there much scale or very little, and why?'),
            [
              [q('Rất nhiều, vì lò điện kín giữ nhiệt cao hơn lò than nên sắt tự biến thành vảy đen', 'Very much, because a sealed electric oven stays hotter so iron turns to scale on its own'),
                q('Sắt nóng chỉ cần nhiệt độ cao hay cần gặp chất khí nào để tạo ra iron oxide?', 'Does hot iron form iron oxide from heat alone, or does it need a specific gas?')],
              [q('Rất ít hoặc hầu như không có, vì không có oxygen trong lò để phản ứng với sắt nóng', 'Very little or almost none, because no oxygen is present to react with hot iron'),
                q('Không có oxygen thì phản ứng tạo iron oxide không thể chạy, nên thanh sắt hầu như sạch vảy.', 'Without oxygen inside the sealed oven, iron oxide cannot form so the bar stays nearly clean.'), true],
              [q('Vẫn nhiều y như trong lò thường, vì khí nitrogen phản ứng mạnh với sắt nóng tạo vảy đen', 'Just as much as usual, because nitrogen reacts strongly with hot iron to form black scale'),
                q('Chất khí chiếm một phần năm không khí phản ứng với sắt tạo iron oxide là nitrogen hay oxygen?', 'Which air gas combines with hot iron to form iron oxide—nitrogen or oxygen?')],
              [q('Chỉ có vảy ở hai đầu thanh sắt vì dòng điện đi vào hai đầu làm bong lớp sắt ngoài', 'Scale forms only at both ends where electric current enters and peels iron off'),
                q('Lò điện làm nóng đều cả buồng lò; muốn tạo iron oxide thì cần chất phản ứng nào?', 'An electric oven heats the chamber evenly—which reactant is missing inside?')]
            ],
            q('Thanh sắt hầu như không có vảy đen. Trong lò kín chỉ có khí nitrogen thì thiếu chất phản ứng là oxygen, nên dù sắt rất nóng vẫn không tạo được lớp iron oxide.',
              'Almost no black scale forms. A sealed nitrogen-only oven lacks oxygen, so even red-hot iron cannot form an iron oxide layer.'),
            { svg: figP3, alt: q('Lò điện kín màu xám nhạt chứa khí nitrogen với thanh sắt nóng đỏ bên trong, hỏi vảy đen nhiều hay ít.', 'Sealed light-grey electric oven with nitrogen gas and hot bar inside, asking if scale is much or little.') }),
          {
            id: 'c8vx-p4', type: 'numeric', kind: 'compute',
            prompt: q(
              'Giả sử rèn xong 25 con dao thì quét được 450 g vảy đen; cứ 9 g vảy thì có 7 g là sắt. Trung bình mỗi con dao hao bao nhiêu gam sắt?',
              'Suppose forging 25 knives leaves 450 g of black scale; every 9 g of scale contains 7 g of iron. On average, how many grams of iron does each knife lose?'
            ),
            figure: { svg: figP4, alt: q('Khung ghi 25 dao ra 450 g vảy, cứ 9 g vảy có 7 g sắt, hỏi mỗi dao hao bao nhiêu gam sắt.', 'Box showing 25 knives give 450 g scale, 7 g iron per 9 g scale, asking grams of iron lost per knife.') },
            answer: 14, tolerance: 0, unit: q('g', 'g'),
            commonErrors: [
              { value: 18, feedback: q('Đó là tổng gam vảy mỗi con dao (450 : 25); trong vảy còn có oxygen, con đã tính riêng phần sắt chưa?', 'That is total scale per knife (450 : 25); scale also contains oxygen—have you found just the iron share?') },
              { value: 350, feedback: q('Đó là tổng số gam sắt hao của cả 25 con dao; đề hỏi trung bình mỗi con dao hao bao nhiêu gam sắt nhé?', 'That is total iron lost across all 25 knives; how many grams per single knife?') },
              { value: 4, feedback: q('Con đang tính phần oxygen trong mỗi con dao rồi; trong 9 g vảy thì phần sắt là 7 g nhé?', 'You found the oxygen share per knife; in 9 g of scale, iron is 7 g—recheck?') }
            ],
            wrongFeedback: q('Kiểm lại từng bước: trong 450 g vảy có mấy phần 9 g -> tổng gam sắt hao -> chia cho 25 con dao nhé?', 'Recheck step by step: how many 9 g lots in 450 g -> total iron lost -> divide by 25 knives?'),
            hint: q('Chia 450 cho 9 rồi nhân 7 để ra tổng gam sắt hao của cả 25 con dao, sau đó chia cho 25 nhé?', 'Divide 450 by 9 and multiply by 7 for total iron lost across 25 knives, then divide by 25?'),
            explain: q('Trong 450 g vảy có 450 : 9 = 50 phần, nên tổng sắt hao là 50 × 7 = 350 g. Trung bình mỗi con dao hao 350 : 25 = 14 g sắt.',
              'In 450 g of scale there are 450 : 9 = 50 lots, so total iron lost is 50 × 7 = 350 g. Each knife loses 350 : 25 = 14 g of iron on average.')
          },
          {
            id: 'c8vx-p5', type: 'order', kind: 'explain',
            prompt: q(
              'Con xếp đúng 5 chặng từ lúc đưa thanh sắt vào lò tới khi mặt sắt mới lộ ra.',
              'Put the 5 stages from placing the iron bar into the forge to exposing fresh iron in order.'
            ),
            figure: { svg: figP5, alt: q('Năm ô số trống đánh số 1, 2, 3, 4, 5 nối bằng mũi tên cho câu sắp xếp năm chặng.', 'Five empty numbered boxes 1 to 5 linked by arrows for ordering five stages.') },
            items: [
              { text: q('Đưa thanh sắt vào lò than đang cháy', 'Place the iron bar into the burning forge') },
              { text: q('Mặt sắt nóng đỏ gặp khí oxygen xung quanh', 'The red-hot iron surface meets surrounding oxygen') },
              { text: q('Lớp iron oxide giòn hình thành và dày lên', 'A brittle iron oxide layer forms and thickens') },
              { text: q('Búa đập làm sắt bẹt ra còn lớp giòn vỡ rơi', 'Hammering flattens iron while the brittle shell cracks off') },
              { text: q('Mặt sắt mới bên dưới lộ ra ngoài không khí', 'Fresh iron underneath is exposed to the air') }
            ],
            wrongFeedback: q('Chưa đúng trình tự. Con tìm xem chặng nào phải xảy ra rồi thì chặng kia mới bắt đầu được?', 'Not the right order yet. Which stage must happen before another can begin?'),
            hint: q('Thử lấy từng cặp thẻ mà hỏi: việc nào là nguyên nhân, việc nào là kết quả?', 'Take the cards in pairs and ask: which one is the cause and which is the result?'),
            explain: q('Đưa thanh sắt vào lò; mặt sắt nóng đỏ gặp oxygen; lớp iron oxide giòn dày lên; búa đập khiến sắt bẹt ra còn lớp giòn vỡ; mặt sắt mới lộ ra.',
              'Bar enters forge; red-hot surface meets oxygen; brittle iron oxide thickens; hammer flattens iron and cracks the shell; fresh iron is exposed.')
          },
          mc('c8vx-p6', 'real-world',
            q('Bảng bốn cách nung giả sử: xưởng cần hao sắt không quá 2,5% và số lần nung lại không quá 8 lần. Chọn cách nào?',
              'Table of four supposed heating plans: the shop needs iron loss at most 2.5% and at most 8 reheats. Which plan fits?'),
            [
              [q('Cách A, vì lượng sắt hao chỉ 1,3% là thấp nhất trong cả bốn cách', 'Plan A, with 1.3% iron loss, the lowest loss in the table'),
                q('Cách A hao 1,3% thấp thật, nhưng phải nung lại tới 15 lần có đạt mức không quá 8 lần không?', 'Plan A loses only 1.3%, yet do 15 reheats stay at or under 8?')],
              [q('Cách B, vì chỉ phải nung lại 3 lần là nhanh gọn nhất bảng', 'Plan B, needing only 3 reheats, the quickest option shown'),
                q('Cách B chỉ nung lại 3 lần, nhưng hao tới 5,4% sắt có đạt mức không quá 2,5% không?', 'Plan B takes 3 reheats, yet does 5.4% loss stay at or under 2.5%?')],
              [q('Cách C, với mức hao 1,6% và nung lại 6 lần, đạt cả hai yêu cầu', 'Plan C, with 1.6% iron loss and 6 reheats, meeting both limits'),
                q('Cách C đạt đồng thời hai điều kiện: hao 1,6% (≤ 2,5%) và 6 lần nung lại (≤ 8).', 'Plan C passes both: 1.6% loss (≤ 2.5%) and 6 reheats (≤ 8).'), true],
              [q('Cách D, với mức hao 3,4% và nung lại 11 lần nằm ở khoảng giữa', 'Plan D, with 3.4% iron loss and 11 reheats in the middle range'),
                q('So 3,4% với mốc 2,5% và 11 lần với mốc 8 lần xem cách D có đạt điều kiện nào không?', 'Compare 3.4% against 2.5% and 11 against 8—does Plan D meet either limit?')]
            ],
            q('Chỉ cách C đạt cả hai điều kiện: hao 1,6% (≤ 2,5%) và 6 lần nung lại (≤ 8). Cách A nung lại quá nhiều (15), cách B hao quá nhiều (5,4%), cách D trượt cả hai.',
              'Only Plan C meets both limits: 1.6% loss (≤ 2.5%) and 6 reheats (≤ 8). A has too many reheats (15), B loses too much iron (5.4%), and D fails both.'),
            { svg: figP6, alt: q('Bảng bốn cách nung giả sử: A 1,3% và 15 lần; B 5,4% và 3; C 1,6% và 6; D 3,4% và 11.', 'Table of four supposed plans: A 1.3% and 15; B 5.4% and 3; C 1.6% and 6; D 3.4% and 11.') })
        ]
      },

      apply: {
        intro: q(
          'Ba tình huống giả sử về hai thợ rèn, phép thử nhiệt độ lò và câu nói của em nhỏ.',
          'Three supposed cases on two smiths, a furnace-heat test, and a sibling’s remark.'
        ),
        questions: [
          mc('c8vx-a1', 'real-world',
            q('Giả sử hai thợ rèn cùng kiểu dao từ phôi giống nhau, cùng lò; dao thợ trái luôn nhẹ hơn 15 g. Thợ trái hay để phôi chờ trong lò, thợ phải lấy ra ngay. Nghi gì, kiểm sao?', 'Suppose two smiths forge the same knife from equal blanks in one forge; the left one’s knives are always 15 g lighter. That smith leaves blanks waiting; the other pulls them promptly. Suspect what, test how?'),
            [
              [q('Nghi nằm lâu trong lò làm hao; một thợ rèn nhiều phôi, nửa lấy ngay, nửa chờ thêm mười phút, cạo vảy cân', 'Suspect extra soak loses iron; one smith makes equal blanks, half prompt, half ten extra min, weigh'),
                q('Để cùng một thợ làm nhiều phôi giống nhau và chỉ đổi thời gian nằm lò giúp tách riêng nguyên nhân.', 'Using one smith and identical blanks while varying only soak time cleanly isolates the cause.'), true],
              [q('Nghi búa thợ trái nặng hơn làm văng mất sắt; cho hai thợ đổi búa, mỗi người rèn một con rồi cân', 'Suspect the left hammer is heavier and knocks iron off; swap hammers, forge one knife each and weigh'),
                q('Mỗi người một con, thói quen của hai thợ vẫn khác nhau. Vậy đã biết do búa chưa?', 'One knife each, and the two smiths still work differently. Does that show it was the hammer?')],
              [q('Nghi phôi của thợ trái nhỏ hơn sẵn; phát cho thợ trái phôi to hơn 15 g, thấy dao hai bên nặng bằng nhau là xong', 'Suspect the left blanks start smaller; hand out blanks 15 g heavier and stop once both knives weigh the same'),
                q('Dao nặng bằng nhau rồi, nhưng đã biết 15 g kia mất đi ở chặng nào chưa?', 'The knives now match, but do you know at which stage the 15 g was lost?')],
              [q('Nghi thợ trái mài dao kĩ hơn; cho thợ trái làm thêm một tuần y như cũ rồi cân lại cả mẻ', 'Suspect the left smith grinds more; let the work go on unchanged for a week and weigh the batch'),
                q('Mọi việc vẫn làm y như cũ thì lần cân sau cho con biết thêm điều gì mới?', 'If everything stays the same, what new thing would the next weighing tell you?')]
            ],
            q('Nên nghi việc để phôi nằm chờ thêm mười phút trong lò đỏ làm sắt phản ứng nhiều hơn và hao khối lượng. Kiểm bằng cách cho cùng một thợ làm nhiều phôi giống nhau: nửa lấy ra ngay, nửa chờ thêm mười phút, cạo sạch vảy rồi cân so sánh.',
              'Suspect the extra ten minutes at red heat loses more iron to scale. Have one smith make many identical blanks—half pulled promptly, half soaked ten extra minutes—scrape scale clean, and weigh.'),
            { svg: figA1, alt: q('Trái: lò có phôi chờ thêm, dao nhẹ hơn 15 g; phải: phôi lấy ra ngay, hỏi nghi gì và kiểm sao.', 'Left: forge with extra soak, knife 15 g lighter; right: pulled promptly, asking what to suspect and test.') }),
          mc('c8vx-a2', 'real-world',
            q('Giả sử phòng thí nghiệm muốn biết nhiệt độ lò ảnh hưởng lượng vảy đen thế nào. Bày thử sao cho công bằng?',
              'Suppose a lab wants to test how furnace temperature affects the amount of black scale formed. How should they run a fair test?'),
            [
              [q('Nung thanh thép dày ở mức thấp trong 5 phút, thanh thép mỏng ở mức cao trong 20 phút rồi so cân nặng', 'Heat a thick bar at low heat for 5 min and a thin bar at high heat for 20 min, then compare'),
                q('Đổi cùng lúc cỡ thanh, thời gian và nhiệt độ thì không biết lượng vảy khác nhau do yếu tố nào.', 'Changing bar size, time and temperature together hides what caused the difference.')],
              [q('Cho một thanh vào lò kín khí nitrogen ở mức thấp, một thanh vào lò hở không khí ở mức cao rồi so sánh', 'Put one bar in sealed nitrogen at low heat and another in open air at high heat to compare'),
                q('Một lò không có oxygen và một lò có không khí thì phép thử nhiệt độ có còn công bằng không?', 'Comparing nitrogen-only with open air mixes oxygen supply into the temperature test.')],
              [q('Nung mỗi mức nhiệt độ đúng một thanh thép rồi chỉ nhìn mắt thường xem vảy dày hay mỏng để kết luận', 'Heat just one bar per temperature and judge scale thickness by eye alone without weighing'),
                q('Nhìn mắt thường một thanh dễ sai lệch; cần bao nhiêu thanh và đo bằng dụng cụ gì cho chính xác?', 'Eyeballing a single bar is unreliable—how many bars and what measurement make it accurate?')],
              [q('Cùng loại thép, cỡ thanh, số phút, luồng khí; chỉ đổi nhiệt độ; mỗi mức nhiều thanh; cân trước và sau khi cạo vảy', 'Same steel, size, time, airflow; vary only heat; several bars each; weigh before and after'),
                q('Giữ cố định thép, cỡ, thời gian, luồng khí, chỉ đổi nhiệt độ và cân nhiều thanh trước sau cạo vảy là công bằng.', 'Holding steel, size, time and airflow fixed while weighing multiple scraped bars per temperature is fair.'), true]
            ],
            q('Cách thử công bằng là dùng các thanh cùng loại thép, cùng kích cỡ, nung cùng số phút và cùng luồng không khí; chỉ đổi nhiệt độ lò; làm nhiều thanh ở mỗi mức, cân trước và sau khi cạo sạch vảy.',
              'A fair lab test uses identical steel bars, equal time and airflow, varies only furnace temperature, repeats multiple bars per level, and weighs each before and after scraping scale clean.'),
            { svg: figA2, alt: q('Hai khung trung tính mức A và mức B nung hai thanh thép, hỏi bày thử công bằng sao.', 'Two neutral frames level A and level B heating steel bars, asking how to test fairly.') }),
          {
            id: 'c8vx-a3', type: 'open', kind: 'explain',
            prompt: q(
              'Em nhỏ nói: "Vảy đen rơi ra là do búa đập vỡ sắt thôi, đâu có gì là hoá học!". Con giải thích lại cho em thế nào?',
              'A younger sibling says: "Those black flakes are just the hammer breaking iron apart—nothing chemical!" How do you explain?'
            ),
            figure: { svg: figA3, alt: q('Khung trung tính ghi lời em nhỏ nói chỉ là búa đập vỡ sắt, hỏi con giải thích sao.', 'Neutral frame quoting sibling saying it is just hammer breaking iron, asking how you explain.') },
            points: [
              q('Sắt nóng đỏ dẻo, búa đập chỉ làm bẹt chứ không làm sắt tự vỡ vụn.', 'Red-hot iron is malleable; hammering flattens it rather than shattering it.'),
              q('Mặt sắt nóng phản ứng với oxygen tạo chất mới là lớp iron oxide cứng giòn.', 'Hot surface iron reacts with oxygen to form a new, brittle iron oxide layer.'),
              q('Búa đập làm lõi sắt bẹt ra khiến lớp chất mới giòn ấy nứt vỡ rơi xuống.', 'Hammering flattens the soft iron core so the brittle new oxide shell cracks off.')
            ],
            model: q(
              'Sắt nung đỏ rất dẻo, búa đập chỉ làm nó bẹt ra chứ không vỡ vụn. Thật ra mặt sắt nóng đã phản ứng với oxygen trong không khí tạo ra chất mới là lớp iron oxide đen và giòn. Khi búa đập, lõi sắt bẹt ra còn lớp giòn không bẹt theo nên vỡ rơi xuống.',
              'Red-hot iron is soft and flattens under a hammer rather than crumbling. Its hot surface actually reacted with oxygen in air to form a new, brittle black iron oxide layer. When struck, the soft iron stretches while the brittle new shell cracks off.'
            ),
            explain: q('Câu trả lời cần nêu rõ: sắt nóng dẻo không tự vỡ vụn; phản ứng hoá học với oxygen tạo ra chất mới (iron oxide) giòn hơn sắt nên bị búa đập làm nứt rơi.',
              'A clear reply explains that hot iron is ductile, whereas reacting with oxygen creates a brittle new substance (iron oxide) that cracks off when hammered.')
          }
        ],
        mission: q(
          'Nhiệm vụ ở nhà (không dùng lửa): phết một lớp hồ bột mỏng lên miếng cao su hoặc dây thun bản to, chờ khô hẳn rồi kéo giãn nhẹ; nhìn lớp hồ nứt vỡ và viết 2 câu so sánh lớp hồ, dây thun với lớp vảy, thanh sắt nóng.',
          'At-home task (no fire): spread a thin coat of starch paste onto a wide rubber band, let it dry fully, then stretch gently; watch the dry coat crack and write 2 sentences comparing paste and rubber with scale and hot iron.'
        )
      },

      review: {
        cards: [
          { id: 'c8vx-r1', front: q('Vảy đen rơi quanh đe ở lò rèn thực chất là chất gì và sinh ra từ đâu?', 'What are the black flakes around a forge anvil and where do they come from?'),
            back: q('Đó là lớp iron oxide sinh ra từ phản ứng hoá học giữa sắt nung nóng đỏ với khí oxygen trong không khí.', 'They are iron oxide formed by a chemical reaction between red-hot iron and oxygen in the air.') },
          { id: 'c8vx-r2', front: q('Vì sao khi búa đập thì lớp vảy đen lại bong vỡ rơi xuống còn thanh sắt bên trong không vỡ?', 'Why does hammering crack the black scale off while the inner iron bar stays intact?'),
            back: q('Lõi sắt nóng bên trong dẻo nên bẹt ra theo nhát búa, còn lớp iron oxide bên ngoài cứng và giòn nên nứt vỡ rơi xuống.', 'The hot iron core is ductile and flattens under the blow, while the outer iron oxide shell is brittle and cracks off.') },
          { id: 'c8vx-r3', front: q('Vì sao tổng khối lượng thanh sắt còn lại cộng với vảy đen lại lớn hơn thanh sắt lúc đầu?', 'Why is the remaining bar plus all its black flakes heavier than the starting iron bar?'),
            back: q('Vì một phần sắt đã kết hợp thêm với oxygen từ không khí để tạo thành vảy iron oxide, nên tổng khối lượng tăng thêm đúng phần oxygen.', 'Because surface iron combined with oxygen from air to form iron oxide scale, adding oxygen’s mass to the total.') },
          { id: 'c8vx-r4', front: q('Chủ xưởng làm cách nào để mỗi con dao rèn ra bị hao ít sắt thành vảy nhất?', 'How can a smith lose the least iron to forge scale while making each knife?'),
            back: q('Nung phôi vừa đủ nhiệt độ rèn rồi lấy ra đập ngay, tránh để phôi nằm chờ lâu trong lò hoặc thổi quá nhiều khí thừa.', 'Heat blanks just to forging temperature and hammer promptly, avoiding long soaking or excess air blast.') },
          { id: 'c8vx-r5', front: q('Cần giữ quy tắc an toàn nào khi quan sát xưởng rèn và khi làm thí nghiệm ở nhà?', 'What safety rules matter when visiting a forge or experimenting at home?'),
            back: q('Sắt thôi đỏ vẫn gây bỏng nặng, vảy nóng văng vào mắt; chỉ xem từ xa cùng người lớn sau vạch xưởng và không tự nung kim loại trên bếp.', 'Dark hot iron still burns severely and hot flakes hit eyes; watch afar with an adult behind the safety line and never heat metal on a stove.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
