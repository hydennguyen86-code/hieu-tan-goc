/* Lesson: b8-fighting-fish — Cá lia thia: sao hai con đực gặp nhau là phùng mang liền? /
 * Fighting fish: why do two males flare the moment they meet?
 * Mở rộng KHTN 8 — Sinh học: Sinh vật và môi trường (cạnh tranh cùng loài, nhân tố sinh thái, mật độ).
 *
 * Nguồn tham khảo (đọc ngày 2026-12-31; các mục ghi [trích] chỉ dùng phần đã kiểm chứng;
 * các liên kết ngoài không thuộc YouTube được bỏ tiền tố https:// do bộ lọc URL của công cụ):
 * - Jaroensutasinee và Jaroensutasinee, Journal of Fish Biology, 2001 (onlinelibrary.wiley.com/doi/10.1111/j.1095-8649.2001.tb02288.x) [trích]:
 *   ruộng lúa Thái Lan, nước cạn nhiều cỏ sát bờ, trung bình 1,7 con mỗi mét vuông; ổ bọt lớn theo cỡ cá.
 * - Đại học Florida (journals.flvc.org/edis/article/download/107912/117694) [trích]:
 *   chỗ cá làm ổ sâu trung bình 5 cm, nước 29,9 °C; con đực canh ổ rất dữ với con đực khác.
 * - Portugal, Current Biology, 2023 (cell.com/current-biology/fulltext/S0960-9822(23)00197-5) [trích]:
 *   phùng nắp mang làm cá nhìn to hơn, lúc đó cá gần như nín thở; con đực nhả bọt làm ổ, gom trứng vô ổ và canh.
 * - Bí Ẩn Loài Cá, https://www.youtube.com/watch?v=YgODktmkuos [đọc trọn lời thoại, tiếng Việt]:
 *   cá sống ở ruộng lúa, kênh rạch; ngoài tự nhiên con thua thường bơi đi; cá đực làm ổ bọt và canh trứng.
 * - Science Magazine, https://www.youtube.com/watch?v=MVqqlPyfya8 [đọc lời thoại, tiếng Anh]:
 *   cho cá coi đoạn phim con cá khác để nghiên cứu việc phùng mang mà không làm cá bị thương.
 * - AN TOÀN: rớt nước thì la to gọi người lớn, đưa cây hoặc ném phao, không nhảy xuống; số gọi 114 hoặc 113 (QĐ 1166/QĐ-TTg, đang chuyển tiếp).
 *
 * Ghi chú: các tình huống thí nghiệm, số liệu câu hỏi (c1, c2, p4, p6, a1, a2) và khoảnh ruộng mẫu trò 1 đều là giả sử phục vụ luyện tập.
 */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card, D = KL.widgets['b8-fighting-fish/lab'].model.draw;
  var path = D.path, rect = D.rect, circle = D.circle, ell = D.ell, fish = D.fish, bubbles = D.bubbles, paddy = D.paddy;

  var INK = '#0f172a', BLUE = '#2563eb', FISH_M = '#1d4ed8', FISH_R = '#b45309',
    WATER = '#dbeafe', WATER_LINE = '#38bdf8', GRASS = '#16a34a', GREEN = '#15803d',
    RED = '#dc2626', AMBER = '#d97706', SLATE = '#64748b', LINE = '#334155';

  function nbVi(s) {
    return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')
      .replace(/(\d) (cm|m|m²|°C|%|ổ|con|hồ|bể|ngày|tuần|lần|câu)(?![a-zà-ỹ²³])/g, '$1\u00a0$2');
  }
  function nbEn(s) {
    return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')
      .replace(/(\d) (cm|m|m²|°C|%|nests?|fish|tanks?|days?|weeks?|times?|cases?)(?![a-z²³])/g, '$1\u00a0$2');
  }
  function q(vi, en) { return { vi: nbVi(vi), en: nbEn(en) }; }
  function lab(x, y, vi, en, fill, size) {
    return S.t(x, y, nbVi(vi), nbEn(en), { size: size || 22, weight: 700, fill: fill || INK });
  }
  function same(x, y, s, fill, size) {
    var v = nbVi(s);
    return S.t(x, y, v, v, { size: size || 22, weight: 800, fill: fill || INK });
  }
  function go(x1, y1, x2, y2, c, w) { return S.arrow(x1, y1, x2, y2, c || BLUE, w || 4); }

  /* ===== Figures ===== */
  var figHook = card(
    rect(14, 18, 224, 146, '#f8fafc', SLATE, 2, 10) +
    paddy(24, 34, 204, 120, 86, 4) +
    bubbles(88, 84) +
    fish(90, 112, 1, FISH_M, true) +
    fish(178, 112, -1, FISH_R, false) +
    rect(252, 32, 132, 120, '#f8fafc', SLATE, 2, 12, ' stroke-dasharray="6 4"') +
    same(318, 104, '?', RED, 40) +
    lab(200, 206, 'sao gặp nhau là phùng mang?', 'why flare when they meet?', BLUE),
    244
  );

  var figWhy = card(
    rect(14, 14, 174, 142, '#f8fafc', SLATE, 2, 10) +
    paddy(22, 26, 158, 120, 84, 3) +
    bubbles(70, 82) + fish(72, 108, 1, FISH_M, true) + fish(142, 108, -1, FISH_R, false) +
    go(192, 85, 208, 85, BLUE, 3.5) +
    rect(212, 14, 174, 142, '#f0fdf4', GREEN, 2, 10) +
    paddy(220, 26, 158, 120, 84, 3) +
    bubbles(268, 82) + fish(270, 108, 1, FISH_M, false) + fish(346, 108, 1, FISH_R, false) +
    lab(200, 190, 'doạ để giữ ổ, khỏi cắn nhau', 'flare to guard, avoid fights', BLUE),
    226
  );

  var figRealNum = card(
    lab(200, 26, 'Hai số thật ở ruộng Thái', 'Two real Thai paddy facts', INK) +
    rect(4, 62, 392, 58, '#eff6ff', BLUE, 2, 10) +
    lab(200, 86, 'Mật độ ~1,7 con / m²', 'Density ~1.7 fish / m²', BLUE) +
    rect(4, 132, 392, 58, '#fff7ed', AMBER, 2, 10) +
    lab(200, 154, 'Ổ sâu ~5 cm, nước ~30 °C', 'Nest ~5 cm deep, ~30 °C', AMBER),
    208
  );

  var figSummary = card(
    paddy(24, 20, 156, 94, 66, 3) + bubbles(74, 64) + fish(74, 88, 1, FISH_M, true) +
    paddy(220, 20, 156, 94, 66, 3) + bubbles(272, 64) + fish(272, 88, 1, FISH_M, false) +
    path('M200,136 V266', '#cbd5e1', 2) +
    lab(100, 166, 'giành ổ bọt', 'guard nest', BLUE) +
    lab(300, 166, 'cạnh tranh', 'competition', AMBER) +
    lab(100, 228, 'doạ khỏi cắn', 'scare rival', GREEN) +
    lab(300, 228, 'gọi 114, 113', 'call 114, 113', RED),
    274
  );

  var figC1 = card(
    rect(16, 20, 102, 144, '#f8fafc', LINE, 2, 10) +
    paddy(24, 42, 86, 110, 86, 2) + fish(44, 114, 1, FISH_M, false, 0.5) + fish(90, 114, -1, FISH_R, false, 0.5) +
    rect(128, 20, 102, 144, '#f8fafc', LINE, 2, 10) +
    rect(152, 58, 54, 84, WATER, LINE, 2, 8) +
    fish(167, 104, 1, FISH_M, false, 0.45) + fish(192, 104, -1, FISH_R, false, 0.45) +
    rect(246, 36, 136, 114, '#f8fafc', SLATE, 2, 12, ' stroke-dasharray="6 4"') +
    same(314, 106, '?', RED, 38) +
    lab(200, 206, 'sao chung hũ bị thương?', 'why worse in a small jar?', BLUE),
    246
  );

  var figC2 = card(
    rect(16, 20, 102, 144, '#f8fafc', LINE, 2, 10) +
    rect(28, 58, 78, 74, WATER, LINE, 1.8, 6) + fish(67, 98, 1, FISH_M, true, 0.85) +
    rect(128, 20, 102, 144, '#f8fafc', LINE, 2, 10) +
    rect(140, 58, 78, 74, WATER, LINE, 1.8, 6) + circle(179, 98, 10, '#94a3b8', SLATE, 1.6) +
    rect(246, 36, 136, 114, '#f8fafc', SLATE, 2, 12, ' stroke-dasharray="6 4"') +
    same(314, 106, '?', RED, 38) +
    lab(200, 206, 'kiểm chứng cách nào chắc?', 'which test is clearest?', BLUE),
    246
  );

  var figP1 = card(
    rect(16, 20, 214, 146, '#f8fafc', LINE, 2, 10) +
    paddy(26, 36, 194, 118, 86, 4) +
    fish(84, 114, 1, FISH_M, true) + fish(164, 114, -1, FISH_R, true) +
    rect(246, 36, 136, 114, '#f8fafc', SLATE, 2, 12, ' stroke-dasharray="6 4"') +
    same(314, 106, '?', RED, 38) +
    lab(200, 206, 'chuyện nào cùng kiểu này?', 'which case matches this?', BLUE),
    246
  );

  var figP2 = card(
    rect(16, 20, 214, 146, '#f8fafc', LINE, 2, 10) +
    paddy(26, 36, 194, 118, 86, 3) +
    fish(122, 114, 1, FISH_M, true, 1.3) +
    rect(246, 36, 136, 114, '#f8fafc', SLATE, 2, 12, ' stroke-dasharray="6 4"') +
    same(314, 106, '?', RED, 38) +
    lab(200, 206, 'bạn Nhân nhầm ở đâu?', 'where is Nhan wrong?', RED),
    246
  );

  var figP3 = card(
    rect(16, 20, 214, 146, '#f8fafc', LINE, 2, 10) +
    rect(26, 94, 194, 60, WATER, WATER_LINE, 1.8, 4) +
    fish(120, 126, 1, FISH_M, false) +
    rect(246, 36, 136, 114, '#f8fafc', SLATE, 2, 12, ' stroke-dasharray="6 4"') +
    same(314, 106, '?', RED, 38) +
    lab(200, 206, 'dọn sạch cỏ rong thì sao?', 'clear all weeds—what next?', AMBER),
    246
  );

  var figP4 = card(
    rect(8, 14, 186, 64, '#eff6ff', BLUE, 2, 10, ' class="p4-tile"') +
    lab(101, 38, '40 m × 1,5 m', '40 m × 1.5 m', BLUE) +
    rect(206, 14, 186, 64, '#fff7ed', AMBER, 2, 10, ' class="p4-tile"') +
    lab(299, 38, '1,5 con/m²', '1.5 fish/m²', AMBER) +
    rect(8, 88, 186, 64, '#f0fdf4', GREEN, 2, 10, ' class="p4-tile"') +
    lab(101, 112, '40% cá đực', '40% males', GREEN) +
    rect(206, 88, 186, 64, '#f8fafc', SLATE, 2, 10, ' stroke-dasharray="6 4"') +
    same(299, 130, '?', RED, 30) +
    lab(200, 198, 'mương có mấy ổ bọt?', 'how many bubble nests?', RED),
    236
  );

  var figP5 = (function () {
    var xs = [44, 122, 200, 278, 356];
    var s = '';
    xs.forEach(function (cx, i) {
      s += rect(cx - 27, 74, 54, 62, '#dbeafe', BLUE, 2.5, 10) + same(cx, 114, String(i + 1), BLUE, 26);
      if (i < 4) s += go(cx + 30, 105, xs[i + 1] - 30, 105, LINE, 3.5);
    });
    return card(s, 176);
  })();

  var figP6 = (function () {
    var rows = [
      ['A', '32', '70'],
      ['B', '6', '10'],
      ['C', '7', '65'],
      ['D', '15', '45']
    ];
    var s = lab(50, 28, 'Khoảnh', 'Patch', INK) +
      lab(176, 28, 'Sâu (cm)', 'Depth (cm)', BLUE) +
      lab(314, 28, 'Cỏ che (%)', 'Weeds (%)', GREEN) +
      path('M4,62 H396', SLATE, 2);
    rows.forEach(function (r, i) {
      var y0 = 68 + 68 * i;
      s += rect(4, y0, 392, 64, '#ffffff', '#94a3b8', 1.4, 6,
        ' class="trow" data-patch="' + r[0] + '" data-depth="' + r[1] + '" data-weed="' + r[2] + '"') +
        same(50, y0 + 40, r[0], INK) +
        same(176, y0 + 40, r[1], INK) +
        same(314, y0 + 40, r[2], INK);
    });
    return card(s + lab(200, 364, 'chọn khoảnh nước nào?', 'which water patch fits?', BLUE), 404);
  })();

  var figA1 = card(
    rect(16, 20, 214, 146, '#f8fafc', LINE, 2, 10) +
    rect(26, 78, 194, 76, WATER, LINE, 1.8, 6) +
    fish(84, 118, 1, FISH_M, true) + fish(164, 118, -1, FISH_R, false) +
    rect(246, 36, 136, 114, '#f8fafc', SLATE, 2, 12, ' stroke-dasharray="6 4"') +
    same(314, 106, '?', RED, 38) +
    lab(200, 206, 'nghi gì và kiểm sao?', 'suspect what and test how?', BLUE),
    246
  );

  var figA2 = card(
    rect(16, 20, 102, 144, '#f8fafc', LINE, 2, 10) +
    rect(26, 62, 82, 84, WATER, LINE, 1.8, 6) + fish(67, 108, 1, FISH_M, false, 1.15) +
    rect(128, 20, 102, 144, '#f8fafc', LINE, 2, 10) +
    rect(138, 62, 82, 84, WATER, LINE, 1.8, 6) + fish(179, 108, 1, FISH_M, false, 0.72) +
    rect(246, 36, 136, 114, '#f8fafc', SLATE, 2, 12, ' stroke-dasharray="6 4"') +
    same(314, 106, '?', RED, 38) +
    lab(200, 206, 'so cá lớn với cá nhỏ sao?', 'compare big vs small males?', BLUE),
    246
  );

  var figA3 = card(
    /* Không vẽ cá bị thương, không vẽ máu; dùng màu trung tính */
    rect(16, 20, 214, 146, '#f8fafc', LINE, 2, 10) +
    rect(46, 54, 62, 88, '#e2e8f0', SLATE, 2, 8) +
    rect(134, 54, 62, 88, '#e2e8f0', SLATE, 2, 8) +
    ell(77, 102, 14, 6, '#64748b', LINE, 1.4) +
    ell(165, 102, 14, 6, '#64748b', LINE, 1.4) +
    rect(246, 36, 136, 114, '#f8fafc', SLATE, 2, 12, ' stroke-dasharray="6 4"') +
    same(314, 106, '?', RED, 38) +
    lab(200, 206, 'con nói gì và làm gì?', 'what do you say and do?', INK),
    246
  );

  var altWhy = q('Khung trái: cá lia thia đực xanh đậm phùng mang trước ổ bọt khi cá lạ nâu đỏ bơi tới; khung phải: cá lạ bơi đi, chủ ổ tiếp tục canh ổ.',
    'Left frame: dark-blue male flares under its bubble nest as a reddish-brown rival approaches; right frame: rival swims off and owner guards the nest.');
  var altReal = q('Hai khung số thật ở ruộng lúa Thái Lan: mật độ trung bình 1,7 con mỗi mét vuông; chỗ làm ổ sâu 5 cm và nước ấm 30 độ C.',
    'Two real Thai rice-paddy facts: average density 1.7 fish per square metre; nesting water about 5 cm deep and 30 °C.');

  function mc(id, kind, prompt, options, explain, figure) {
    var o = {
      id: id, type: 'mcq', kind: kind, prompt: prompt,
      options: options.map(function (x) { var r = { text: x[0], feedback: x[1] }; if (x[2]) r.correct = true; return r; }),
      explain: explain
    };
    if (figure) o.figure = figure;
    return o;
  }

  KL.registerLesson({
    id: 'b8-fighting-fish',
    version: 1,
    minutes: 30,
    summary: q('Bài mở rộng Sinh vật và môi trường: sao hai con cá lia thia đực gặp nhau là phùng mang?',
      'Organisms & Environment extension: why do two male fighting fish flare when they meet?'),
    terms: [
      q('môi trường sống', 'habitat'),
      q('nhân tố sinh thái', 'ecological factor'),
      q('nhân tố hữu sinh', 'biotic factor'),
      q('nhân tố vô sinh', 'abiotic factor'),
      q('cạnh tranh cùng loài', 'intraspecific competition'),
      q('quần thể', 'population'),
      q('mật độ', 'density'),
      q('vật ăn thịt', 'predator'),
      q('con mồi', 'prey')
    ],
    videos: [
      { kind: 'video', lang: 'vi', source: 'Bí Ẩn Loài Cá', verified: '2027-01-01',
        title: q('Cá lia thia và những bí mật nhỏ', 'Little secrets of the betta fish (in Vietnamese)'),
        url: 'https://www.youtube.com/watch?v=YgODktmkuos' },
      { kind: 'video', lang: 'en', source: 'Science Magazine', verified: '2027-01-01',
        title: q('Điều gì làm cá lia thia dữ vậy? (tiếng Anh)', 'What makes fighting fish so feisty?'),
        url: 'https://www.youtube.com/watch?v=MVqqlPyfya8' }
    ],
    steps: {
      hook: {
        scenario: q('Cậu Tư chỉ cho con coi một góc ruộng nước ngập ngang mắt cá chân. Dưới mấy cọng cỏ có chùm bọt trắng li ti, bên dưới là con cá lia thia xanh đen nhỏ bằng ngón tay. Một con đực khác lạng tới: con canh ổ liền xoè vây, phùng nắp mang ra, sậm màu lại; con kia quay đuôi bơi mất.',
          'Uncle Tu points to ankle-deep paddy water. Under grass blades sits a cluster of tiny white bubbles guarded by a finger-sized dark-blue fighting fish. Another male drifts in; the guard flares its gills and fins and darkens, and the intruder swims away.'),
        prompt: q('Vì sao con cá lia thia đực đang canh ổ bọt lại phùng mang, xoè vây ngay khi thấy con đực khác bơi tới?',
          'Why does a male fighting fish guarding a bubble nest flare its gills and fins when another male approaches?'),
        figure: { svg: figHook, alt: q('Cá lia thia đực xanh đậm phùng mang dưới ổ bọt cạnh mấy cọng cỏ xanh khi con cá lạ nâu đỏ bơi tới và dấu hỏi.', 'Dark-blue male flaring under a bubble nest by green grass as a reddish-brown male approaches beside a question mark.') },
        options: [
          { text: q('Vì nó đang bị bệnh sưng mang nên thấy cá lạ bơi qua thì nắp mang tự bật ra', 'Because it has swollen gill disease that pops open whenever another fish passes') },
          { text: q('Để trông to lớn hơn mà doạ đối thủ giành góc nước làm ổ, khỏi phải cắn nhau', 'To look bigger and warn a rival away from its nesting spot without having to fight') },
          { text: q('Để rủ con cá đực lạ bơi tới chung ổ bọt rồi chia nhau canh chừng trứng cá', 'To invite the rival male to share the bubble nest and guard the eggs together') }
        ],
        answer: 1,
        reveal: q('Chỗ nước cạn, lặng, có cỏ giữ ổ bọt không nhiều nên cá đực cạnh tranh cùng loài. Phùng mang, xoè vây làm cá trông to hơn để doạ đối thủ bỏ đi mà khỏi phải cắn nhau.',
          'Calm, shallow grassy spots for bubble nests are scarce, causing intraspecific competition. Flaring makes the owner look larger to chase rivals off without fighting.')
      },
      explore: {
        intro: q('Khoảnh ruộng mẫu giả sử ở trò 1 có 8 ổ bọt. Con đoán trước rồi mới xem kết quả. Mỗi câu chỉ tính lần đầu.',
          'Supposed paddy patch in game 1 has 8 bubble nests. Guess first, then see the result. Only your first guess counts.'),
        widget: 'b8-fighting-fish/lab',
        tasks: [
          { id: 'b8lt-t1', auto: true, text: q('Mở Ổ bọt nhiều hay ít? Đoán đúng ngay lần đầu ở 4 câu.', 'Open More or fewer bubble nests? Get 4 cases right on the first guess.') },
          { id: 'b8lt-t2', auto: true, text: q('Mở Chuyện này thuộc kiểu nào? Đoán đúng ngay lần đầu ở 4 câu.', 'Open Which interaction is this? Get 4 cases right on the first guess.') },
          { id: 'b8lt-t3', auto: false, text: q('Tự trả lời rồi đánh dấu: ở trò 1, thay đổi nào làm ổ bọt ít đi, nhiều lên hay vẫn thế?', 'Answer for yourself, then tick: in game 1, which changes leave fewer, more, or equal nests?') }
        ]
      },
      why: {
        blocks: [
          {
            type: 'chain',
            title: q('Vì sao hai con cá đực gặp nhau là phùng mang', 'Why two male fighting fish flare on sight'),
            items: [
              { svg: figWhy, alt: altWhy,
                text: q('Cá đực nhả bọt làm ổ sát mặt nước cạn, lặng, có cỏ trong **môi trường sống** để giữ trứng.', 'Males blow bubble nests in calm shallow grassy **habitat** water to hold eggs.') },
              { svg: figWhy, alt: altWhy,
                text: q('Chỗ đẹp không nhiều nên các con đực **cạnh tranh cùng loài**, một **nhân tố hữu sinh**.', 'Good spots are scarce, driving **intraspecific competition**, a key **biotic factor**.') },
              { svg: figWhy, alt: altWhy,
                text: q('Phùng mang, xoè vây làm cá nhìn to hơn để doạ đối thủ đi, mỗi con giữ một khoảnh riêng.', 'Flaring makes a male look larger to scare rivals off, keeping each nest spaced apart.') }
            ]
          },
          { type: 'callout', kind: 'myth', text: q('Cá phùng mang vì bệnh sưng mang? Không: nó tự mở nắp mang ra để doạ, xong thì khép lại bình thường.', 'Is flaring a swollen-gill disease? No: the fish opens its gill covers to warn rivals, then closes them.') },
          {
            type: 'check',
            question: mc('b8lt-c1', 'explain',
              q('Giả sử hai con cá đực cùng cỡ: gặp ngoài ruộng con thua ít bị thương, lỡ chung một hũ nhỏ lại bị thương nặng. Vì sao?',
                'Suppose two same-sized males meet: in a paddy the loser is rarely hurt, yet in one small jar it is badly injured. Why?'),
              [
                [q('Vì nước trong hũ nhỏ sạch hơn nước ngoài ruộng nhiều nên cá đực khoẻ mạnh và hung dữ hẳn lên', 'Because water in a small jar is much cleaner than paddy water, making the males stronger and fiercer'),
                  q('Nước sạch có biến con cá đang bỏ chạy thành bị thương nặng, hay sự khác nhau nằm ở không gian rút lui?', 'Does clean water cause heavy injuries, or is the real difference whether the loser has room to flee?')],
                [q('Vì trong hũ nhỏ con thua không có chỗ bơi đi tránh mặt, con thắng cứ gặp nó hoài nên rượt cắn mãi', 'Because in a small jar the loser has nowhere to swim away, so the winner keeps meeting and biting it'),
                  q('Ngoài ruộng con thua bơi đi là hết chuyện; trong hũ chật không còn lối thoát nên con thắng cứ gặp rồi rượt mãi.', 'In a paddy the loser swims away; trapped in a small jar with no escape, the winner keeps encountering and attacking it.'), true],
                [q('Vì khi bỏ chung vô hũ thuỷ tinh nhỏ thì con cá đực thắng tưởng nhầm con cá đực kia là thức ăn', 'Because inside a small glass jar the winning male mistakes the other male fighting fish for food'),
                  q('Hai con cá đực cùng cỡ mà; con cá kia đánh đuổi là để ăn thịt hay vì đối thủ không rời khỏi chỗ nó?', 'Both males are the same size—is it hunting food, or chasing a rival that cannot leave its space?')],
                [q('Vì nước ngoài ruộng cạn hơn nước trong hũ nên hai con bơi chậm lại và cắn nhau không được mạnh', 'Because paddy water is shallower than jar water, so the two fish swim slower and cannot bite as hard'),
                  q('Nước cạn có giữ con thua lại một chỗ không, hay nó vẫn còn đường bơi đi?', 'Does shallow water trap the loser in one place, or does it still have a way out?')]
              ],
              q('Ngoài ruộng con thua dễ dàng bơi đi khỏi khoảnh nước của con thắng; trong hũ nhỏ con thua không có lối bỏ đi nên con thắng cứ gặp nó hoài và rượt cắn.',
                'In a paddy the losing male simply swims out of the winner’s patch; in a tiny jar it has nowhere to flee, so the winner keeps encountering and attacking it.'),
              { svg: figC1, alt: q('Khung trái: góc ruộng có hai con cá; khung phải: hũ nhỏ có hai con cá; cạnh đó là dấu hỏi.', 'Left frame: a paddy corner with two fish; right frame: a small jar with two fish; beside them a question mark.') })
          },
          {
            type: 'chain',
            title: q('Hai con số thật về cá lia thia ở ruộng lúa', 'Two real numbers from rice paddies'),
            items: [
              { svg: figRealNum, alt: altReal,
                text: q('Đếm ở ruộng lúa Thái Lan thấy **mật độ** **quần thể** trung bình chừng 1,7 con mỗi mét vuông.', 'Counts in Thai rice paddies found an average **population** **density** of about 1.7 fish per m².') },
              { svg: figRealNum, alt: altReal,
                text: q('Chỗ cá làm ổ sâu chừng 5 cm, nước ấm 30 °C — các **nhân tố vô sinh**.', 'Nesting spots are ~5 cm deep and ~30 °C warm—favourable **abiotic factor**s.') }
            ]
          },
          { type: 'callout', kind: 'myth', text: q('Cá đực gặp nhau là phải cắn tới cùng? Không: ngoài ruộng thường một con chịu thua rồi bơi đi.', 'Must two males always fight to the end? No: in the wild one usually yields and swims away.') },
          {
            type: 'check',
            question: mc('b8lt-c2', 'real-world',
              q('Giả sử nhóm nghiên cứu muốn biết cá đực phùng mang có phải vì nhìn thấy con đực khác không. Cách kiểm nào chắc nhất?',
                'Suppose researchers want to test whether a male flares because it sees another male. Which test is clearest?'),
              [
                [q('20 con đực ở 20 bể riêng: lần lượt cho coi phim con đực khác rồi phim hòn đá cùng cỡ, đếm lần phùng mang', '20 males in separate tanks: show each a video of a male then a same-sized stone, count flares'),
                  q('Cùng 20 con cá trong bể riêng, đối chứng phim cá đực với phim hòn đá cùng cỡ kiểm chứng rất chắc và an toàn.', 'Showing the same 20 isolated males a male video versus a same-sized stone video isolates sight cleanly and safely.'), true],
                [q('Đặt màn hình sát bể cho 20 con cá đực coi đoạn phim con cá đực khác mà không cho coi thêm vật nào khác', 'Put a screen by 20 isolated males showing only a male-fish video without showing any other object'),
                  q('Không có đoạn phim đối chứng (như hòn đá cùng cỡ) thì sao chắc cá phùng vì thấy cá đực chứ không phải thấy màn hình sáng?', 'Without a control video like a same-sized stone, how do you know it is flaring at a male rather than a glowing screen?')],
                [q('Chia 10 con coi phim con cá đực trong bể lớn nhiều cỏ và 10 con coi phim hòn đá trong bể nhỏ trống trơn', 'Have 10 males watch a male video in big grassy tanks and 10 watch a stone video in small bare tanks'),
                  q('Hai nhóm khác cả cỡ bể lẫn cỏ thì làm sao biết sự khác nhau là do đoạn phim chứ không phải do bể?', 'Both groups differ in tank size and grass—how could you attribute the difference to the video alone?')],
                [q('Ra tiệm cá cảnh hỏi mấy người nuôi cá xem họ có nghĩ cá lia thia phùng mang vì nhìn thấy nhau không', 'Visit a pet shop and ask fish keepers whether they think fighting fish flare from seeing each other'),
                  q('Ý kiến truyền miệng ở tiệm cá có thay được thí nghiệm đối chứng đo đếm rõ ràng không?', 'Can pet-shop opinions replace a controlled experiment with counted observations?')]
              ],
              q('Nuôi 20 con đực ở bể riêng, lần lượt cho mỗi con coi đoạn phim con cá đực khác rồi đoạn phim hòn đá cùng cỡ và đếm số lần phùng mang để cô lập đúng yếu tố nhìn thấy đối thủ.',
                'Keep 20 males in separate tanks, show each a video of another male and a control video of a same-sized stone, and count flares to isolate visual recognition cleanly.'),
              { svg: figC2, alt: q('Hai khung so sánh bể cá: khung trái có hình cá đực, khung phải có hình hòn đá cùng cỡ cạnh dấu hỏi.', 'Two tank frames: left shows a male fish, right shows a same-sized stone beside a question mark.') })
          },
          { type: 'callout', kind: 'warning', text: q('Ra mương phải đi cùng người lớn. Có người rớt nước: la to, đưa cây hoặc ném phao, đừng nhảy xuống, gọi 114 hoặc 113.',
            'Go near canals only with an adult. Fall in water: shout, reach a pole or throw a float, never jump in, call 114 or 113.') }
        ]
      },
      summary: {
        figure: { svg: figSummary, alt: q('Tóm tắt: cá đực phùng mang doạ đối thủ để giữ ổ bọt, cạnh tranh cùng loài; ra mương đi cùng người lớn, gọi 114 hoặc 113.', 'Summary: males flare to guard bubble nests via intraspecific competition; canal safety call 114 or 113.') },
        keyPoints: [
          { svg: figWhy, alt: altWhy, text: q('Cá đực làm ổ bọt ở chỗ nước cạn, lặng, có cỏ.', 'Males build bubble nests in calm, shallow, grassy water.') },
          { svg: figWhy, alt: altWhy, text: q('Hai con đực giành chỗ làm ổ là cạnh tranh cùng loài.', 'Two males contesting a nesting spot is intraspecific competition.') },
          { svg: figWhy, alt: altWhy, text: q('Phùng mang, xoè vây giúp doạ đối thủ khỏi phải cắn nhau.', 'Flaring gills and fins warns rivals off without fighting.') },
          { svg: figRealNum, alt: altReal, text: q('Ruộng Thái Lan có mật độ ~1,7 con/m², nước sâu ~5 cm.', 'Thai paddies average ~1.7 fish/m² in ~5 cm shallow water.') },
          { svg: figA3, alt: q('Ra mương đi cùng người lớn; có người rớt nước gọi 114 hoặc 113.', 'Visit canals with an adult; water emergencies call 114 or 113.'), text: q('Ra mương đi với người lớn; rớt nước gọi 114 hoặc 113.', 'Visit canals with an adult; emergencies call 114 or 113.') }
        ],
        links: [
          { lesson: 'b8-ecological-factors', note: q('Nối bài Nhân tố sinh thái: nhân tố vô sinh (độ sâu, nhiệt độ) và nhân tố hữu sinh.', 'Links to Ecological Factors: abiotic depth/temperature and biotic competition.') },
          { lesson: 'b8-populations-communities', note: q('Nối bài Quần thể và quần xã: mật độ quần thể và cạnh tranh cùng loài.', 'Links to Populations & Communities: population density and intraspecific competition.') }
        ]
      },
      practice: {
        questions: [
          mc('b8lt-p1', 'connect',
            q('Nối bài Nhân tố sinh thái: hai cá lia thia đực giành chỗ làm ổ là cạnh tranh cùng loài. Chuyện nào cùng kiểu đó?',
              'Link to Ecological Factors: two male fighting fish contesting a nest spot is intraspecific competition. Which case below is the same?'),
            [
              [q('Hai con chim chích choè đực hót doạ và giành nhau một góc vườn nhiều sâu để làm tổ', 'Two male magpie-robins sing and compete for one insect-rich garden corner for building nests'),
                q('Hai con chim cùng loài tranh giành một góc vườn làm tổ là cạnh tranh cùng loài, y như hai con cá đực.', 'Two birds of the same species competing for one nesting corner is intraspecific competition, just like the two males.'), true],
              [q('Con cá lóc lớn núp sát đám cỏ rình bắt con cá lia thia nhỏ bơi ngang qua gần bờ ruộng', 'A large snakehead hides beside the grass stalking a small fighting fish near the bank'),
                q('Cá lóc với cá lia thia có cùng một loài không, hay đó là quan hệ vật ăn thịt và con mồi?', 'Are a snakehead and a fighting fish the same species, or is that predator and prey?')],
              [q('Đàn ong mật bay tới hút mật ngọt ở khóm hoa cải rồi vô tình mang hạt phấn sang bông khác', 'Honeybees sip nectar from mustard flowers and carry pollen grains over to other blossoms'),
                q('Ong và hoa khác loài, cả hai cùng có lợi; đó có phải là cạnh tranh cùng loài không?', 'Bees and flowers are different species helping each other—is that same-species competition?')],
              [q('Sợi dây tơ hồng vàng quấn chặt quanh cành cây bụi ngoài rào rồi hút chất dinh dưỡng từ cây', 'Yellow dodder vines wrap tightly around a hedge shrub and draw nutrients from the host'),
                q('Dây tơ hồng và cây bụi là hai loài khác nhau (kí sinh), có phải cạnh tranh cùng loài không?', 'Dodder and the shrub are different species (parasitism)—is that intraspecific competition?')]
            ],
            q('Hai con chim chích choè đực giành một góc vườn làm tổ là cạnh tranh cùng loài, cùng kiểu với hai con cá lia thia đực giữ ổ bọt.',
              'Two male magpie-robins competing for one garden nesting corner is intraspecific competition, matching two male fighting fish guarding bubble nests.'),
            { svg: figP1, alt: q('Hai con cá lia thia đực phùng mang đối mặt nhau dưới mặt nước ruộng có cỏ cạnh dấu hỏi.', 'Two male fighting fish flaring face to face in grassy paddy water beside a question mark.') }),
          mc('b8lt-p2', 'find-error',
            q('Bạn Nhân nói: “Phùng mang ra càng lâu thì cá càng thở được nhiều, nên phùng mang là để thở.” Bạn Nhân nhầm ở đâu?',
              'Nhan says: “The longer a fish flares its gills, the more it breathes, so flaring is for breathing.” Where is Nhan wrong?'),
            [
              [q('Nhầm vì cá lia thia chỉ đớp không khí trên mặt nước để thở, còn mang của nó không có việc gì để làm', 'Wrong because fighting fish breathe only by gulping air at the surface, and their gills have no job to do at all'),
                q('Cá lia thia có đớp không khí thật, nhưng mang của nó có thôi lấy oxygen trong nước không?', 'Fighting fish do gulp air, but do their gills stop taking oxygen from the water?')],
              [q('Nhầm vì phùng mang là để cá xả bớt hơi nóng trong mình ra nước sau khi bơi rượt con cá khác', 'Wrong because flaring lets the fish release body heat into the water after it has chased another fish'),
                q('Con cá phùng mang trước hay sau khi rượt nhau? Lúc đó trước mặt nó có gì?', 'Does the fish flare before or after a chase? What is in front of it at that moment?')],
              [q('Nhầm vì lúc phùng nắp mang, nước chảy qua mang ít đi, cá gần như nín thở; nó phùng để doạ đối thủ', 'Wrong: while flaring, less water flows across the gills so it nearly holds its breath; flaring is a threat'),
                q('Lúc phùng mang nước qua mang ít đi nên cá gần như nín thở; nó mở nắp mang để trông to hơn mà doạ đối thủ.', 'Flaring cuts water flow past the gills so the fish nearly holds its breath; it flares to look bigger and warn rivals.'), true],
              [q('Nhầm vì phùng mang là để cá hút thêm nhiều nước vô bụng cho mình nặng hơn và khó bị đẩy đi', 'Wrong because flaring lets the fish suck extra water into its belly to get heavier and harder to push'),
                q('Nước đi qua mang thì chảy ra ngoài hay chui vô bụng cá?', 'Does water passing the gills flow back out, or does it go into the belly?')]
            ],
            q('Lúc phùng nắp mang ra, dòng nước chảy qua mang giảm đi nên con cá gần như nín thở; nó phùng mang để trông to hơn mà doạ đối thủ chứ không phải để thở.',
              'While the gill covers flare open, water flow over the gills drops and the fish nearly holds its breath; flaring is a threat display, not for breathing.'),
            { svg: figP2, alt: q('Con cá lia thia đực xanh đậm đang phùng nắp mang trong góc nước cạnh khung dấu hỏi.', 'Dark-blue male fighting fish flaring its gill covers in the water beside a question mark.') }),
          mc('b8lt-p3', 'what-if',
            q('Giả sử người ta dọn sạch hết cỏ và rong ở góc ruộng đó. Chuyện gì dễ xảy ra với cá lia thia ở khoảnh nước này?',
              'Suppose people clear away all grass and weeds from that paddy corner. What is likely to happen to the fighting fish there?'),
            [
              [q('Cá lia thia đực xây được nhiều ổ bọt dày đặc hơn vì mặt nước trống trơn không còn cọng cỏ vướng víu', 'Male fighting fish build far more bubble nests because open bare water has no grass in the way'),
                q('Không còn cỏ và rong thì chùm bọt nhỏ trên mặt nước bám vào đâu để khỏi bị gió gợn sóng đánh tan?', 'With no grass or weeds left, what can anchor the tiny bubble nests against ripples and wind?')],
              [q('Số ổ bọt vẫn y như cũ vì ổ làm bằng bọt nổi trên mặt nước, đâu có làm bằng cỏ hay rong mà lo bị mất', 'The number of nests stays the same because nests are made of floating bubbles, not of grass or weeds'),
                q('Bọt nổi được thật, nhưng khi gió thổi mặt nước gợn sóng thì cái gì giữ chùm bọt lại?', 'Bubbles do float, but when wind ripples the water, what holds the cluster in place?')],
              [q('Cá lia thia kéo tới đông hơn vì nước trống trải giúp chúng thấy cá lóc từ xa và kịp bơi đi tránh', 'More fighting fish move in because open water lets them spot snakeheads from afar and swim away in time'),
                q('Nước trống trải thì cá lóc cũng thấy gì từ xa? Con cá nhỏ còn chỗ nào để núp?', 'In open water, what can the snakehead also see from afar? Where can a small fish hide?')],
              [q('Ổ bọt không có chỗ giữ nên dễ tan, cá mất chỗ núp khỏi vật ăn thịt và số ổ bọt giảm mạnh', 'Bubble nests have nothing to anchor to and break up, fish lose cover from predators, and nests drop'),
                q('Mất cỏ rong khiến ổ bọt dễ tan, cá không có chỗ núp nên số ổ bọt ở khoảnh nước đó giảm đi rõ rệt.', 'Without grass and weeds, bubble nests break apart and fish lose cover, causing nest numbers to drop.'), true]
            ],
            q('Cỏ và rong giúp giữ ổ bọt khỏi tan và che chắn cho cá tránh vật ăn thịt; dọn sạch hết cỏ rong làm ổ dễ tan, cá mất chỗ núp nên số ổ giảm.',
              'Grass and weeds anchor bubble nests and shelter fish from predators; clearing them all breaks up nests, removes cover, and lowers nest counts.'),
            { svg: figP3, alt: q('Khoảnh nước trống trơn không còn cọng cỏ hay rong nào với một con cá lia thia cạnh khung dấu hỏi.', 'Bare open water with no grass or weeds left and one fighting fish beside a question mark.') }),
          {
            id: 'b8lt-p4', type: 'numeric', kind: 'compute',
            prompt: q('Giả sử một con mương dài 40 m, rộng 1,5 m, mật độ cá lia thia lớn là 1,5 con/m², trong đó 40% là cá đực, mỗi con đực giữ một ổ bọt. Mương có mấy ổ bọt?',
              'Suppose a canal is 40 m long and 1.5 m wide, adult density is 1.5 fish/m², 40% are males, and each male guards one bubble nest. How many nests are in the canal?'),
            figure: { svg: figP4, alt: q('Ba ô số liệu: mương 40 m nhân 1,5 m; mật độ 1,5 con trên mét vuông; 40 phần trăm là cá đực; và ô dấu hỏi số ổ.', 'Three data tiles: 40 m by 1.5 m; 1.5 fish/m²; 40% males; plus a question mark for nests.') },
            answer: 36, tolerance: 0, unit: q('ổ', 'nests'),
            commonErrors: [
              { value: 90, feedback: q('Con đang đếm hết cá trong mương. Trong đó, con nào mới giữ ổ bọt?', 'You counted every fish in the canal. Which of them guard a nest?') },
              { value: 54, feedback: q('Con đang tính phần cá cái hay phần cá đực?', 'Did you work out the share of females or of males?') },
              { value: 24, feedback: q('Con đã dùng tới số cá trên mỗi mét vuông chưa?', 'Have you used the number of fish per square metre yet?') }
            ],
            wrongFeedback: q('Muốn biết cả mương có bao nhiêu cá thì con cần biết gì về mặt nước trước?', 'To know how many fish live in the canal, what must you find out about the water surface first?'),
            hint: q('Mỗi mét vuông có chừng ấy cá, vậy cả mương có bao nhiêu? Trong số đó phần nào là cá đực?', 'Each square metre holds that many fish, so how many are in the whole canal? What share are males?'),
            explain: q('Diện tích mương: 40 × 1,5 = 60 m². Tổng số cá: 60 × 1,5 = 90 con. Số ổ bọt: 90 × 40 : 100 = 36 ổ.',
              'Canal area: 40 × 1.5 = 60 m². Total fish: 60 × 1.5 = 90 fish. Bubble nests: 90 × 40 / 100 = 36 nests.')
          },
          {
            id: 'b8lt-p5', type: 'order', kind: 'explain',
            prompt: q('Sắp xếp 5 chặng diễn ra khi một con cá lia thia đực lạ bơi tới gần ổ bọt theo đúng thứ tự.',
              'Put these 5 stages when a strange male fighting fish swims near a bubble nest in the right order.'),
            figure: { svg: figP5, alt: q('Năm ô số trống đánh số 1, 2, 3, 4, 5 nối nhau bằng mũi tên.', 'Five empty numbered boxes 1, 2, 3, 4, 5 joined by arrows.') },
            items: [
              { text: q('Con đực lạ bơi tới gần ổ bọt', 'A strange male swims near the nest') },
              { text: q('Chủ ổ nhìn thấy nó', 'The nest owner spots it') },
              { text: q('Chủ ổ xoè vây, phùng mang', 'The owner spreads fins and flares') },
              { text: q('Con lạ xếp vây, bơi đi', 'The intruder folds fins and leaves') },
              { text: q('Chủ ổ quay về canh ổ', 'The owner returns to guard') }
            ],
            wrongFeedback: q('Chưa đúng trình tự. Con tìm xem chặng nào phải xảy ra rồi thì chặng kia mới bắt đầu được?', 'Not the right order yet. Which stage must happen before another can begin?'),
            hint: q('Thử lấy từng cặp thẻ mà hỏi: việc nào là nguyên nhân, việc nào là kết quả?', 'Take the cards in pairs and ask: which one is the cause and which is the result?'),
            explain: q('Con đực lạ bơi tới gần ổ bọt, chủ ổ nhìn thấy nó, chủ ổ xoè vây phùng mang, con lạ xếp vây bơi đi, rồi chủ ổ quay về canh ổ.',
              'The strange male approaches, the owner spots it, the owner flares, the intruder leaves, and the owner returns to guard.')
          },
          mc('b8lt-p6', 'real-world',
            q('Bảng bốn khoảnh nước giả sử (sâu 6 tới 32 cm, cỏ che 10 tới 70%): cá cần nước sâu không quá 10 cm và cỏ che ít nhất 50%. Chọn khoảnh nào?',
              'Four supposed water patches (depth 6 to 32 cm, weeds 10 to 70%): fish need depth at most 10 cm and weeds at least 50%. Which patch?'),
            [
              [q('Khoảnh A, vì có cỏ che 70% cao nhất trong cả bốn khoảnh', 'Patch A, because 70% weed cover is the highest of all four'),
                q('Khoảnh A đạt cỏ che 70%, nhưng sâu 32 cm có nằm trong mức tối đa 10 cm không?', 'Patch A passes 70% weed cover, yet is 32 cm depth within the 10 cm limit?')],
              [q('Khoảnh B, vì nước sâu 6 cm cạn nhất trong cả bảng số liệu', 'Patch B, because 6 cm water is the shallowest in the table'),
                q('Khoảnh B đạt độ sâu 6 cm, nhưng cỏ che chỉ 10% có đạt ít nhất 50% không?', 'Patch B passes 6 cm depth, yet does 10% weed cover meet the 50% minimum?')],
              [q('Khoảnh C, vì sâu 7 cm và cỏ che 65% đều đạt cả hai chuẩn', 'Patch C, as 7 cm depth and 65% weed cover meet both rules'),
                q('Khoảnh C đạt cả hai chuẩn: sâu 7 cm là không quá 10 cm, cỏ che 65% là hơn mức 50%.', 'Patch C meets both rules: 7 cm is within the 10 cm limit and 65% cover is above 50%.'), true],
              [q('Khoảnh D, vì hai con số 15 cm và 45% đều nằm ở mức giữa', 'Patch D, because 15 cm and 45% sit near the middle values'),
                q('Khoảnh D sâu 15 cm, cỏ che 45%. Con so từng số với chuẩn: có số nào đạt không?', 'Patch D is 15 cm deep with 45% cover. Check each number against its rule: does either pass?')]
            ],
            q('Khoảnh A sâu 32 cm là quá sâu; khoảnh B cỏ che 10% là quá ít; khoảnh D hỏng cả hai. Chỉ khoảnh C (7 cm; 65%) đạt cả hai chuẩn.', 'Patch A is too deep at 32 cm; patch B has too little cover at 10%; patch D fails both. Only patch C (7 cm; 65%) meets both rules.'),
            { svg: figP6, alt: q('Bảng bốn khoảnh nước giả sử A, B, C, D với cột độ sâu (cm) và cột cỏ che (%).', 'Table of four supposed water patches A, B, C, D listing depth (cm) and weed cover (%).') })
        ]
      },
      apply: {
        intro: q('Hai tình huống giả sử của trại cá và nhóm nghiên cứu, cùng một tình huống ứng xử với bạn bè.',
          'Two supposed fish-farm and research cases, plus one real decision with a friend.'),
        questions: [
          mc('b8lt-a1', 'real-world',
            q('Giả sử trại nuôi cá con chung hồ vẫn yên; từ bữa anh thợ vớt hết bèo cho sạch thì mấy con đực rượt nhau suốt, nhiều con rách vây. Nghi gì và kiểm sao?',
              'Suppose young fish in a farm pond stayed calm until a worker skimmed all duckweed off, after which males chased constantly and tore fins. Suspect what and test how?'),
            [
              [q('Nghi cá tới tuổi lớn nên dữ hơn; cứ để 10 hồ y vậy, đợi thêm 2 tuần rồi đếm lại số cá rách vây', 'Suspect the fish are simply growing up and getting fiercer; leave all 10 ponds as they are, wait 2 weeks, recount torn fins'),
                q('Hồ nào cũng y như nhau thì lấy gì so sánh để biết cá rượt nhau do tuổi hay do chuyện khác?', 'If every pond is the same, what can you compare to tell age apart from another cause?')],
              [q('Nghi mất bèo cá thấy nhau hoài; thả bèo lại 5 hồ, để trống 5 hồ giống hệt, 2 tuần đếm cá rách vây', 'Suspect no duckweed leaves constant sightlines; restore duckweed in 5 ponds, keep 5 bare, count torn fins in 2 weeks'),
                q('Thả bèo lại 5 hồ đối chứng với 5 hồ trống giống hệt, giữ nguyên số cá và đồ ăn sau 2 tuần kiểm tra rất chắc.', 'Restoring duckweed in 5 ponds against 5 identical bare ponds for 2 weeks while keeping fish and food equal isolates duckweed cleanly.'), true],
              [q('Nghi màu nước trong hồ đổi sắc; pha thêm màu thực phẩm vô 1 hồ rồi nhìn thử 1 bữa xem cá còn rượt không', 'Suspect pond water colour changed; add food dye to 1 pond and glance for 1 day to see if chasing stops'),
                q('Thử 1 hồ trong 1 bữa mà không đối chứng có bèo với không bèo thì có kết luận chắc được không?', 'Testing 1 pond for 1 day without comparing duckweed versus bare ponds cannot prove the cause.')],
              [q('Nghi cái vợt vớt bèo làm cá giật mình; đổi sang một cái vợt mới màu khác rồi vẫn để mặt hồ trống trơn', 'Suspect the skimming net startled the fish; switch to a different-coloured net while keeping ponds bare'),
                q('Vớt bèo xong đã nhiều bữa rồi cá vẫn rượt nhau; thay đổi thật sự còn lại trên mặt hồ là gì?', 'The net is long gone yet chasing continues—what lasting change remains on the pond surface?')]
            ],
            q('Nghi mất bèo làm cá mất chỗ khuất nên nhìn thấy nhau hoài. Thả bèo lại vô 5 hồ, để trống 5 hồ giống hệt, giữ nguyên số cá và đồ ăn, 2 tuần sau đếm số cá rách vây.',
              'Suspect losing duckweed removed visual cover so males constantly spot each other. Restore duckweed in 5 ponds against 5 identical bare ponds with equal fish and food, then count torn fins after 2 weeks.'),
            { svg: figA1, alt: q('Hồ nước không có bèo, trong hồ có hai con cá đực, cạnh đó là dấu hỏi.', 'A pond without duckweed holding two male fish, beside a question mark.') }),
          mc('b8lt-a2', 'real-world',
            q('Giả sử nhóm nghiên cứu muốn biết cá đực lớn có làm ổ bọt rộng hơn cá đực nhỏ không. So sao cho công bằng?',
              'Suppose researchers want to test whether larger males build wider bubble nests than smaller males. How compare fairly?'),
            [
              [q('Đo 10 con lớn trong bể rộng nước ấm 30 °C so với 10 con nhỏ trong bể chật nước lạnh 20 °C', 'Compare 10 big males in wide warm 30 °C tanks against 10 small males in cramped cool 20 °C tanks'),
                q('Khác cả cỡ bể lẫn nhiệt độ nước thì làm sao biết ổ rộng hơn là do cỡ cá chứ không phải do bể ấm?', 'Different tank sizes and water temperatures mix everything up—how can you isolate body size?')],
              [q('Chỉ nuôi 10 con cá đực lớn trong 10 bể riêng rồi đo bề ngang ổ sau 3 ngày mà không đo nhóm cá đực nhỏ', 'Keep only 10 big males in separate tanks and measure their nest widths after 3 days without testing small males'),
                q('Không đo đối chứng nhóm 10 con cá đực nhỏ trong điều kiện y hệt thì lấy gì so sánh?', 'Without measuring 10 small males under identical conditions, what can you compare against?')],
              [q('Thả chung cả 10 con lớn với 10 con nhỏ vào chung một bể lớn rồi sau 3 ngày đếm xem ổ bọt nào rộng hơn', 'Put all 10 big males and 10 small males into one big tank together and see which nests are wider in 3 days'),
                q('Thả chung nhiều con đực một bể thì chúng rượt nhau, làm vỡ ổ và không biết ổ nào của con nào.', 'Housing males together causes chasing, broken nests, and makes it impossible to tell whose nest is whose.')],
              [q('10 con lớn, 10 con nhỏ cùng tuổi: mỗi con một bể riêng cùng cỡ, nước, đồ ăn, 3 ngày đo bề ngang ổ', '10 big and 10 small same-age males: separate identical tanks, water, and food; measure nest width in 3 days'),
                q('Tách riêng từng bể giống hệt nhau về cỡ, nước, đồ ăn và tuổi cho 10 con lớn với 10 con nhỏ sau 3 ngày là chuẩn.', 'Separate identical tanks, water, food, and age for 10 big versus 10 small males measured after 3 days is fair.'), true]
            ],
            q('Chọn 10 con lớn và 10 con nhỏ cùng tuổi, mỗi con một bể riêng cùng cỡ, cùng nước, cùng đồ ăn, sau 3 ngày đo bề ngang ổ bọt của từng con.',
              'Use 10 big and 10 small same-age males, each in its own identical tank with the same water and food, and measure each bubble nest width after 3 days.'),
            { svg: figA2, alt: q('Hai bể riêng giống nhau: bể trái có con cá đực lớn hơn, bể phải có con cá đực nhỏ hơn cạnh dấu hỏi.', 'Two identical separate tanks: left holds a larger male fish, right holds a smaller male beside a question mark.') }),
          {
            id: 'b8lt-a3', type: 'open', kind: 'explain',
            prompt: q('Bạn rủ con bỏ hai con cá lia thia đực chung một hũ cho chúng đá nhau ăn bi. Con nói gì và làm gì?',
              'A friend invites you to put two male fighting fish into one jar to fight for marbles. What do you say and do?'),
            figure: { svg: figA3, alt: q('Hai hũ trung tính đứng tách riêng nhau, mỗi hũ có một con cá nhỏ cạnh khung dấu hỏi.', 'Two neutral jars kept separate, each holding one small fish beside a question mark.') },
            points: [
              q('Từ chối thẳng, không bỏ hai con cá đực chung hũ.', 'Say no firmly—do not put two male fish in one jar.'),
              q('Giải thích hũ chật cá không chạy được nên sẽ bị thương, chết.', 'Explain a small jar traps them so they get hurt or die.'),
              q('Rủ bạn để mỗi con một hũ riêng rồi quan sát cá nhả bọt.', 'Suggest keeping each in its own jar to watch bubble-nest building.')
            ],
            model: q('Mình không chơi đá cá đâu bạn ơi! Bỏ hai con đực chung một hũ chật là con thua không có chỗ chạy, tụi nó cắn nhau rách vây, bị thương nặng thậm chí chết đó. Thôi tụi mình để mỗi con một hũ riêng rồi coi cá nhả bọt làm ổ vui hơn nhiều.',
              'No, I will not make fish fight! Putting two males in one small jar leaves the loser no escape, so they tear fins, get badly hurt, or even die. Let us keep each fish in its own separate jar and watch them blow bubble nests instead.'),
            explain: q('Câu trả lời tốt từ chối thẳng, giải thích hũ chật khiến cá bị thương hoặc chết vì không bỏ đi được, và rủ bạn để mỗi con một hũ riêng coi cá nhả bọt.',
              'A strong answer refuses clearly, explains that a small jar causes injury or death with no escape, and suggests keeping them in separate jars to watch bubble nests.')
          }
        ],
        mission: q('Nhiệm vụ ở nhà (làm trên bàn, không ra mương, không cần cá thật): lấy một tờ giấy 30 cm × 40 cm làm khoảnh ruộng; cắt các hình tròn bằng giấy rộng 10 cm, mỗi hình là khoảnh nước của một con đực; xếp sao cho các hình không đè lên nhau, đếm coi được mấy hình; cắt lại hình rộng 6 cm rồi làm lần nữa; mỗi cỡ xếp 2 lần; kẻ bảng; viết 2 câu: mỗi con giữ chỗ rộng hơn thì khoảnh ruộng chứa được nhiều hay ít con đực hơn, và vì sao.',
          'At-home task (at a table, no canal, no live fish): use a 30 cm × 40 cm paper sheet as a paddy patch; cut 10 cm paper circles, each representing one male’s space; arrange them without overlapping and count how many fit; cut 6 cm circles and repeat; do 2 trials per size; make a table; write 2 sentences on whether wider territory per male lets the patch hold more or fewer males and why.')
      },
      review: {
        cards: [
          { id: 'b8lt-r1', front: q('Cá lia thia đực làm ổ bọt ở chỗ nước như thế nào?', 'What kind of water do male fighting fish pick for bubble nests?'),
            back: q('Chỗ nước cạn, lặng, ấm và có cỏ hoặc rong để giữ ổ bọt và che chắn.', 'Shallow, calm, warm water with grass or weeds to anchor nests and shelter them.') },
          { id: 'b8lt-r2', front: q('Hai con cá lia thia đực giành góc nước làm ổ là quan hệ gì?', 'What ecological interaction occurs when two males contest a nesting spot?'),
            back: q('Đó là cạnh tranh cùng loài, một nhân tố hữu sinh trong quần thể.', 'It is intraspecific competition, a biotic factor within the population.') },
          { id: 'b8lt-r3', front: q('Phùng nắp mang và xoè vây giúp ích gì cho cá lia thia đực?', 'How do flaring gills and spreading fins help a male fighting fish?'),
            back: q('Làm cá nhìn to hơn để doạ đối thủ bỏ đi, giữ được ổ mà khỏi phải cắn nhau.', 'They make the fish look larger to scare rivals away, guarding the nest without fighting.') },
          { id: 'b8lt-r4', front: q('Vì sao ngoài ruộng các ổ bọt cá lia thia thường nằm cách nhau ra?', 'Why are fighting-fish bubble nests spaced apart in a rice paddy?'),
            back: q('Vì mỗi con đực giữ một khoảnh nước riêng quanh ổ của mình và đuổi con đực khác.', 'Because each male guards its own patch of water around its nest and chases rivals off.') },
          { id: 'b8lt-r5', front: q('Cần nhớ quy tắc an toàn nào khi ra gần mương nước?', 'What safety rule applies near canals or ditches?'),
            back: q('Ra mương phải đi cùng người lớn. Có người rớt nước: la to, đưa cây hoặc ném phao, đừng nhảy xuống, gọi 114 hoặc 113.', 'Go near canals only with an adult. Fall in water: shout, reach a pole or throw a float, never jump in, call 114 or 113.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
