/* Lesson: b8-anemonefish — Cá hề ở trong hải quỳ: sao không bị tua chích? /
 * The anemonefish: why do the tentacles not sting it?
 * Mở rộng KHTN 8 — Sinh học: Sinh vật và môi trường (Hệ sinh thái, Quần thể và quần xã).
 *
 * Nguồn tham khảo (đọc ngày 2026-12-31; các mục ghi [trích] chỉ đọc đoạn trích đã kiểm chứng;
 * một số liên kết ngoài trong đề bị bộ lọc URL chặn nên chỉ ghi tên tài liệu):
 * - Australian Museum (Why don't anemonefishes get stung?) [trích]:
 *   da cá hề không dày hơn cá gần họ; lớp nhầy bảo vệ giúp túi chích không phóng;
 *   cá mới tới bơi làm quen mấy giờ để dính thêm chất nhầy của hải quỳ.
 * - Holbrook & Schmitt (2005) [trích]:
 *   thí nghiệm 3 năm: hải quỳ có cá hề lớn nhanh gần gấp 3 lần hải quỳ không có cá; cá đuổi cá bướm rỉa tua.
 * - Journal of Experimental Biology (2013, 216/6/970) [trích]:
 *   ban đêm cá hề quạt vây làm nước lưu thông đem thêm oxygen cho hải quỳ.
 * - PMC4039484 [trích]:
 *   thế giới có khoảng 26 loài cá hề sống ngoài tự nhiên, chỉ ở với 10 loài hải quỳ.
 * - Video tham khảo (kiểm 2027-01-01):
 *   + NTK Khám Phá, https://www.youtube.com/watch?v=IdyHJD4SbhI [đọc trọn lời thoại, tiếng Việt]
 *   + Nature Connection, https://www.youtube.com/watch?v=3cSwIem-hKc [đọc trọn lời thoại, tiếng Anh]
 *
 * Ghi chú: các tình huống thí nghiệm, số liệu trong câu hỏi (c1, c2, p3, p4, p6, a1, a2) và trò 1 đều là giả sử phục vụ luyện tập.
 */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card, D = KL.widgets['b8-anemonefish/lab'].model.draw;
  var path = D.path, rect = D.rect, dot = D.dot, oval = D.oval, clownfish = D.clownfish, butterflyfish = D.butterflyfish, anemone = D.anemone;

  var INK = '#0f172a', BLUE = '#1d4ed8', WATER = '#e0f2fe', MUCUS = '#38bdf8',
    GREEN = '#15803d', RED = '#dc2626', ORANGE = '#f97316', AMBER = '#d97706',
    PEDGE = '#9333ea', ROCK = '#94a3b8', SLATE = '#64748b', LINE = '#334155';

  function nbVi(s) {
    return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')
      .replace(/(\d) (con|cm²|m²|tháng|năm|phút|ngày|lượt|lần|loài|câu|°C|giọt|miếng)(?![a-zà-ỹ²³])/g, '$1\u00a0$2');
  }
  function nbEn(s) {
    return s.replace(/(\d) (fish|cm²|m²|months?|years?|min|days?|rounds?|times?|species|cases?|°C|drops?|cards?)(?![a-z²³])/g, '$1\u00a0$2');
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
    rect(14, 14, 218, 160, WATER, LINE, 2, 10) +
    anemone(122, 126, 1.15) + clownfish(122, 74, 0.9, false) +
    rect(246, 32, 138, 124, '#f8fafc', SLATE, 2, 12, ' stroke-dasharray="6 4"') +
    same(315, 106, '?', RED, 40) +
    lab(200, 210, 'sao cá hề không bị chích?', 'why no sting for clownfish?', BLUE),
    246
  );

  var figMucus = card(
    rect(14, 14, 372, 142, WATER, LINE, 2, 10) +
    anemone(112, 118, 0.95) + clownfish(266, 86, 1.15, true) +
    go(174, 86, 218, 86, MUCUS, 3.5) +
    lab(200, 192, 'lớp nhầy ngăn chích', 'mucus keeps stingers calm', BLUE),
    226
  );

  var figPartner = card(
    rect(14, 14, 372, 142, WATER, LINE, 2, 10) +
    anemone(92, 118, 0.9) + clownfish(192, 82, 0.95, true) + butterflyfish(320, 82, 0.95) +
    go(232, 82, 276, 82, ORANGE, 3.5) +
    lab(200, 192, 'cộng sinh cùng có lợi', 'mutual help in symbiosis', GREEN),
    226
  );

  var figRealNum = card(
    lab(200, 26, 'Hai con số thật', 'Two real numbers', INK) +
    rect(4, 62, 392, 58, '#f0fdf4', GREEN, 2, 10) +
    lab(200, 86, 'có cá: lớn nhanh gần gấp 3', 'with fish: ~3× faster growth', GREEN) +
    rect(4, 132, 392, 58, '#eff6ff', BLUE, 2, 10) +
    lab(200, 154, '~26 loài cá; 10 hải quỳ', '~26 fish; 10 anemone species', BLUE),
    208
  );

  var figSummary = card(
    rect(16, 18, 168, 108, WATER, LINE, 2, 10) +
    clownfish(100, 72, 1.0, true) +
    rect(216, 18, 168, 108, WATER, LINE, 2, 10) +
    anemone(300, 92, 0.78) +
    path('M200,140 V266', '#cbd5e1', 2) +
    lab(102, 168, 'lớp nhầy giữ', 'mucus shield', BLUE) +
    lab(298, 168, 'cùng có lợi', 'both benefit', GREEN) +
    lab(102, 228, 'đuổi kẻ rỉa', 'chases nippers', ORANGE) +
    lab(298, 228, 'chỉ nhìn', 'look, no touch', RED),
    274
  );

  var figC1 = card(
    rect(16, 20, 214, 146, WATER, LINE, 2, 10) +
    anemone(122, 126, 0.92) +
    clownfish(78, 72, 0.72, false) +
    oval(166, 72, 18, 10, '#64748b', INK, 1.5) + path('M148,72 L138,64 L138,80 Z', INK, 1.4, '#64748b') +
    rect(246, 36, 136, 114, '#f8fafc', SLATE, 2, 12, ' stroke-dasharray="6 4"') +
    same(314, 106, '?', RED, 38) +
    lab(200, 206, 'sao cá kia bị chích ngay?', 'why was other fish stung?', RED),
    246
  );

  var figC2 = card(
    rect(16, 20, 214, 146, WATER, LINE, 2, 10) +
    anemone(72, 116, 0.78) + clownfish(72, 72, 0.55, false) +
    path('M122,30 V156', '#cbd5e1', 2) +
    anemone(174, 116, 0.78) +
    rect(246, 36, 136, 114, '#f8fafc', SLATE, 2, 12, ' stroke-dasharray="6 4"') +
    same(314, 106, '?', RED, 38) +
    lab(200, 206, 'đo lớn nhanh sao cho chắc?', 'how test growth clearly?', BLUE),
    246
  );

  var figP1 = card(
    rect(16, 20, 214, 146, '#ffffff', LINE, 2, 10) +
    rect(40, 62, 66, 62, '#f8fafc', LINE, 1.8, 6) +
    rect(134, 62, 66, 62, '#f8fafc', LINE, 1.8, 6) +
    rect(246, 36, 136, 114, '#f8fafc', SLATE, 2, 12, ' stroke-dasharray="6 4"') +
    same(314, 106, '?', RED, 38) +
    lab(200, 206, 'cặp nào cũng cộng sinh?', 'which pair is symbiosis?', BLUE),
    246
  );

  var figP2 = card(
    rect(16, 20, 214, 146, WATER, LINE, 2, 10) +
    anemone(122, 124, 1.05) +
    rect(246, 36, 136, 114, '#f8fafc', SLATE, 2, 12, ' stroke-dasharray="6 4"') +
    same(314, 106, '?', RED, 38) +
    lab(200, 206, 'bạn Hà nhầm ở đâu?', 'where is Ha wrong?', RED),
    246
  );

  var figP3 = card(
    rect(16, 20, 214, 146, WATER, LINE, 2, 10) +
    anemone(86, 122, 0.88) + butterflyfish(176, 86, 0.82) +
    rect(246, 36, 136, 114, '#f8fafc', SLATE, 2, 12, ' stroke-dasharray="6 4"') +
    same(314, 106, '?', RED, 38) +
    lab(200, 206, 'mất hết cá hề thì sao?', 'no clownfish left: what next?', RED),
    246
  );

  var figP4 = card(
    rect(8, 14, 186, 64, '#f8fafc', LINE, 2, 10, ' class="p4-tile"') +
    lab(101, 38, 'đầu 120 cm²', 'start 120 cm²', INK) +
    rect(206, 14, 186, 64, '#e0f2fe', BLUE, 2, 10, ' class="p4-tile"') +
    lab(299, 38, '+9 cm²/tháng', '+9 cm²/mo', BLUE) +
    rect(8, 88, 186, 64, '#fef3c7', AMBER, 2, 10, ' class="p4-tile"') +
    lab(101, 112, '24 tháng', '24 months', AMBER) +
    rect(206, 88, 186, 64, '#dcfce7', GREEN, 2, 10, ' class="p4-tile"') +
    lab(299, 112, 'mấy cm²?', 'area (cm²)?', GREEN) +
    rect(156, 162, 88, 44, '#f8fafc', SLATE, 2, 10, ' stroke-dasharray="6 4"') +
    same(200, 194, '?', RED, 30) +
    lab(200, 236, 'sau 24 tháng rộng mấy cm²?', 'area after 24 months?', RED),
    274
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
      ['A', '33', '15'],
      ['B', '27', '2'],
      ['C', '29', '11'],
      ['D', '31', '6']
    ];
    var s = lab(52, 28, 'Rạn', 'Reef', INK) +
      lab(170, 28, 'Nước (°C)', 'Water (°C)', BLUE) +
      lab(314, 28, 'Hải quỳ', 'Anemones', PEDGE) +
      path('M4,62 H396', SLATE, 2);
    rows.forEach(function (r, i) {
      var y0 = 68 + 62 * i;
      s += rect(4, y0, 392, 58, '#ffffff', '#94a3b8', 1.4, 6,
        ' class="trow" data-reef="' + r[0] + '" data-temp="' + r[1] + '" data-count="' + r[2] + '"') +
        same(52, y0 + 37, r[0], INK) +
        same(170, y0 + 37, r[1], INK) +
        same(314, y0 + 37, r[2], INK);
    });
    return card(s + lab(200, 340, 'rạn nào đạt cả hai mức?', 'which reef meets both?', BLUE), 380);
  })();

  var figA1 = card(
    rect(16, 20, 214, 146, WATER, LINE, 2, 10) +
    anemone(68, 120, 0.72) + clownfish(68, 84, 0.55, false) +
    path('M122,30 V156', '#cbd5e1', 2) +
    rect(154, 114, 42, 16, ROCK, LINE, 1.4, 5) + oval(175, 108, 16, 10, '#c08484', LINE, 1.5) +
    clownfish(175, 62, 0.55, false) +
    rect(246, 36, 136, 114, '#f8fafc', SLATE, 2, 12, ' stroke-dasharray="6 4"') +
    same(314, 106, '?', RED, 38) +
    lab(200, 206, 'nghi gì và kiểm thế nào?', 'suspect what and test how?', BLUE),
    246
  );

  var figA2 = card(
    rect(16, 20, 214, 146, WATER, LINE, 2, 10) +
    anemone(66, 120, 0.76) + clownfish(122, 74, 0.65, false) +
    anemone(180, 126, 0.55) +
    rect(246, 36, 136, 114, '#f8fafc', SLATE, 2, 12, ' stroke-dasharray="6 4"') +
    same(314, 106, '?', RED, 38) +
    lab(200, 206, 'so tua dài, ngắn sao đều?', 'how test long vs short?', BLUE),
    246
  );

  var figA3 = card(
    rect(20, 24, 210, 138, '#f8fafc', LINE, 2, 10) +
    oval(124, 116, 78, 28, '#e2e8f0', LINE, 1.6) +
    rect(96, 102, 56, 18, '#cbd5e1', LINE, 1.6, 6) +
    rect(246, 36, 136, 114, '#f8fafc', SLATE, 2, 12, ' stroke-dasharray="6 4"') +
    same(314, 106, '?', RED, 38) +
    lab(200, 198, 'con nói gì và làm gì?', 'what do you say and do?', INK),
    238
  );

  var altMucus = q('Cá hề cam ba sọc trắng có lớp nhầy xanh nhạt bao quanh bơi gần tua tím hải quỳ mà túi chích không phóng.',
    'Orange three-striped anemonefish with a light-blue mucus halo swimming beside purple anemone tentacles unharmed.');
  var altPartner = q('Cá hề ở cạnh hải quỳ và bơi ra đuổi cá bướm vàng sọc đen khỏi rỉa tua.',
    'Anemonefish beside its sea anemone chasing away a yellow striped butterflyfish.');
  var altReal = q('Hai khung số thật: hải quỳ có cá lớn nhanh gần gấp 3 lần; thế giới có khoảng 26 loài cá hề và 10 loài hải quỳ.',
    'Two real-number boxes: ~3x faster anemone growth with fish, and ~26 anemonefish species with 10 anemone species.');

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
    id: 'b8-anemonefish',
    version: 1,
    minutes: 30,
    summary: q('Bài mở rộng Sinh vật và môi trường: tua hải quỳ làm tê liệt cá nhỏ, sao cá hề lại chui vô ngủ ngon lành?',
      'An Organisms & Environment extension: anemone tentacles paralyse small fish, so how do anemonefish live right inside?'),
    terms: [
      q('quần xã', 'community'),
      q('quan hệ giữa các loài', 'interspecific interaction'),
      q('cộng sinh', 'symbiosis'),
      q('thích nghi', 'adaptation'),
      q('môi trường sống', 'habitat'),
      q('chất dinh dưỡng', 'nutrients')
    ],
    videos: [
      { kind: 'video', lang: 'vi', source: 'NTK Khám Phá', verified: '2027-01-01',
        title: q('Sự cộng sinh giữa cá hề và hải quỳ', 'Clownfish and sea anemone partnership (in Vietnamese)'),
        url: 'https://www.youtube.com/watch?v=IdyHJD4SbhI' },
      { kind: 'video', lang: 'en', source: 'Nature Connection', verified: '2027-01-01',
        title: q('Cá hề và hải quỳ sống cộng sinh (tiếng Anh)', 'Symbiotic relation of clownfish and sea anemones'),
        url: 'https://www.youtube.com/watch?v=3cSwIem-hKc' }
    ],
    steps: {
      hook: {
        scenario: q('Nhà con đi thuỷ cung. Trong hồ kính có cụm tua mềm đung đưa theo nước, mấy con cá cam sọc trắng chui ra chui vô như nhà của mình. Bảng ghi: “Hải quỳ, tua có chất độc, làm tê liệt cá nhỏ.”',
          'At the aquarium, bright orange-and-white fish weave happily through swaying soft tentacles. The sign reads: “Sea anemone—stinging tentacles paralyse small fish.”'),
        prompt: q('Cá nhỏ đụng vô tua hải quỳ là bị chích tê liệt, sao cá hề nằm ngủ giữa đám tua đó được?',
          'Other small fish are paralysed on contact, so how can anemonefish sleep right among those tentacles?'),
        figure: { svg: figHook, alt: q('Cá hề cam ba sọc trắng bơi giữa cụm tua tím nhạt của hải quỳ cạnh khung dấu hỏi.', 'Orange white-striped anemonefish swimming among pale-purple sea anemone tentacles beside a question mark.') },
        options: [
          { text: q('Vảy và lớp da ngoài của cá hề dày cứng hơn nhiều nên chất độc không xuyên qua nổi', 'Anemonefish scales and outer skin are much thicker so tentacle venom cannot pierce them') },
          { text: q('Mình cá hề có lớp nhầy đặc biệt nên tua chạm vô mà túi chích không phóng ra', 'A special mucus coat covers anemonefish so tentacles touch them without firing stingers') },
          { text: q('Hải quỳ chỉ phóng chất độc vào ban đêm nên ban ngày cá hề cứ bơi vô chơi bình thường', 'Sea anemones only release venom at night, so anemonefish swim in safely all day long') }
        ],
        answer: 1,
        reveal: q('Mình cá hề phủ một lớp nhầy đặc biệt khiến túi chích trên tua hải quỳ không phóng ra khi chạm vô. Nhờ vậy cá hề ở an toàn giữa đám tua.',
          'Anemonefish have a special mucus coat that stops the anemone’s tiny stingers from firing on contact, letting them live safely among the tentacles.')
      },
      explore: {
        intro: q('Rạn mẫu đếm được 20 con cá hề ở trò 1 là tình huống giả sử. Con chọn một câu, đoán trước rồi mới thấy kết quả. Mỗi câu chỉ tính lần đoán đầu.',
          'The sample reef with 20 anemonefish in game 1 is a supposed model. Pick a case, guess first, then see the result. Only your first guess counts.'),
        widget: 'b8-anemonefish/lab',
        tasks: [
          { id: 'b8nk-t1', auto: true, text: q('Mở Cá hề ở nhiều hay ít? Đoán đúng ngay lần đầu ở 4 câu.', 'Open More or fewer anemonefish? Get 4 cases right on the first guess.') },
          { id: 'b8nk-t2', auto: true, text: q('Mở Ai được lợi từ việc này? Đoán đúng ngay lần đầu ở 4 câu.', 'Open Who benefits from this? Get 4 cases right on the first guess.') },
          { id: 'b8nk-t3', auto: false, text: q('Tự trả lời rồi đánh dấu: ở trò 1, thay đổi nào làm cá hề nhiều hơn, ít hơn hay gần như vẫn thế?', 'Answer for yourself, then tick: in game 1, which changes lead to more fish, fewer, or about the same?') }
        ]
      },
      why: {
        blocks: [
          {
            type: 'chain',
            title: q('Lớp nhầy bảo vệ và mối quan hệ hai chiều', 'Protective mucus and a two-way partnership'),
            items: [
              { svg: figMucus, alt: altMucus,
                text: q('Tua hải quỳ có túi chích bắt mồi; **thích nghi** lớp nhầy trên mình cá hề khiến túi chích không phóng.', 'Anemone tentacles carry stingers; the fish’s mucus **adaptation** keeps those stingers from firing.') },
              { svg: figPartner, alt: altPartner,
                text: q('Đó là **quan hệ giữa các loài** kiểu **cộng sinh** trong **quần xã**: cá có nhà, hải quỳ thêm **chất dinh dưỡng**.', 'This **interspecific interaction** is **symbiosis** in the **community**: fish get shelter, anemones gain **nutrients**.') }
            ]
          },
          { type: 'callout', kind: 'myth', text: q('Cá hề không bị chích vì da dày hơn cá khác? Không: da nó dày như cá gần họ, nhờ lớp nhầy bảo vệ.', 'Are anemonefish safe because of thick skin? No: their skin matches related fish; mucus protects them.') },
          {
            type: 'check',
            question: mc('b8nk-c1', 'explain',
              q('Giả sử một con cá nhỏ khác loài, cùng cỡ cá hề, bơi lạc vô giữa các tua và bị tê liệt ngay, còn cá hề bên cạnh vẫn bơi bình thường. Vì sao?',
                'Suppose another small fish of the same size swims into the tentacles and is paralysed right away, while the anemonefish beside it swims fine. Why?'),
              [
                [q('Con cá kia bơi chậm hơn nên đụng trúng nhiều tua chích cùng lúc hơn cá hề', 'The other fish swims slower so it bumps into far more stinging tentacles than the clownfish'),
                  q('Cá hề còn nằm ngủ yên trong đám tua cả đêm; vậy có phải nhờ bơi nhanh mà không bị chích không?', 'Anemonefish even sleep motionless inside tentacles—can swimming speed explain why they are safe?')],
                [q('Lớp nhầy trên mình con cá kia không ngăn được các túi chích trên tua phóng', 'The other fish’s mucus coat cannot stop the anemone’s tiny stingers from firing on contact'),
                  q('Túi chích phóng ngay khi chạm lớp nhầy thường của con cá kia, còn lớp nhầy cá hề ngăn nó phóng.', 'Normal fish mucus triggers stingers on contact, whereas anemonefish mucus keeps them from firing.'), true],
                [q('Hải quỳ nhận ra màu cam sọc trắng quen thuộc nên cố ý chừa riêng con cá hề ra', 'The sea anemone recognises orange-and-white stripes and chooses to spare only the clownfish'),
                  q('Hải quỳ có mắt để nhìn màu sọc không, hay tua chỉ phản ứng khi có gì chạm vô?', 'Does an anemone have eyes to see stripes, or do tentacles react only to touch?')],
                [q('Các túi chích chỉ phóng vô con mồi bơi vào lần đầu rồi cạn sạch nên hết chích cá hề', 'Stingers fire only at the first fish entering and run empty before touching the clownfish'),
                  q('Tua hải quỳ có vô số túi chích li ti; vậy chạm một con mồi có làm hết sạch túi chích không?', 'Tentacles carry countless stingers—would touching one fish use them all up?')]
              ],
              q('Lớp nhầy đặc biệt trên mình cá hề khiến túi chích không phóng khi chạm vô. Con cá khác loài không có lớp nhầy này nên vừa đụng tua là túi chích phóng độc ngay.',
                'Anemonefish carry a special mucus coat that prevents stingers from firing. The other fish lacks that coat, so stingers fire venom on contact.'),
              { svg: figC1, alt: q('Cá hề có lớp nhầy xanh bơi cạnh một con cá xám khác loài giữa tua hải quỳ bên khung dấu hỏi.', 'Mucus-coated anemonefish beside a grey fish of another species among anemone tentacles next to a question mark.') })
          },
          {
            type: 'chain',
            title: q('Hai con số thật về cá hề và hải quỳ', 'Two real numbers on anemonefish and anemones'),
            items: [
              { svg: figRealNum, alt: altReal,
                text: q('Holbrook và Schmitt theo dõi 3 năm: hải quỳ có cá hề ở cùng lớn nhanh gần gấp 3 lần.', 'Holbrook and Schmitt’s 3-year study: anemones with anemonefish grew nearly 3 times faster.') },
              { svg: figPartner, alt: altPartner,
                text: q('Thế giới có khoảng 26 loài cá hề ngoài tự nhiên, chỉ sống gắn với 10 loài hải quỳ.', 'Roughly 26 wild anemonefish species exist worldwide, partnering with only 10 sea anemone species.') }
            ]
          },
          { type: 'callout', kind: 'myth', text: q('Cá hề chỉ ở nhờ, hải quỳ chẳng được gì? Không: cá đuổi cá bướm, quạt nước ban đêm và cho dinh dưỡng.', 'Do fish only freeload? No: they chase nippers, fan water at night, and provide nutrients.') },
          {
            type: 'check',
            question: mc('b8nk-c2', 'real-world',
              q('Giả sử nhóm khoa học muốn biết cá hề ở cùng có làm hải quỳ lớn nhanh hơn không. Cách đo nào chắc nhất?',
                'Suppose scientists want to test whether hosting anemonefish makes anemones grow faster. Which test is clearest?'),
              [
                [q('So nhóm hải quỳ có cá ở rạn nông nhiều nắng với nhóm hải quỳ không có cá ở rạn sâu tối hơn', 'Compare anemones with fish on a bright shallow reef against anemones without fish on a deep reef'),
                  q('Khác cả độ sâu lẫn ánh sáng giữa hai rạn thì làm sao biết lớn nhanh là nhờ có cá hề?', 'Different depth and light between reefs mix two factors—how isolate the fish’s effect?')],
                [q('Chỉ chọn đo đúng 1 con hải quỳ có cá hề và 1 con không có cá hề rồi rút ngay kết luận', 'Measure just 1 single anemone with fish and 1 single anemone without fish and conclude at once'),
                  q('Chỉ đo có 1 con mỗi nhóm quá ít mẫu nên có chắc phản ánh đúng cho cả quần xã không?', 'Is 1 anemone per group enough to rule out chance differences between individuals?')],
                [q('Lặn xuống chụp ảnh rạn đúng 1 lần rồi thấy con hải quỳ nào to hơn thì coi là nó lớn nhanh hơn', 'Dive 1 time to photograph the reef and treat whichever anemone looks bigger as faster-growing'),
                  q('Nhìn một tấm hình, con có biết trước kia con nào nhỏ hơn không?', 'From one photo, can you tell which one used to be smaller?')],
                [q('Chọn 20 hải quỳ cùng loài, cùng cỡ, cùng rạn: 10 có cá, 10 không cá, đo diện tích mỗi tháng 1 năm', 'Track 20 same-size anemones on one reef—10 with fish, 10 without—measured monthly for 1 full year'),
                  q('Cùng loài, cùng cỡ, cùng rạn với 10 con mỗi nhóm và đo lặp mỗi tháng suốt 1 năm mới chắc chắn.', 'Matching species, starting size, and reef across 10 per group measured monthly for 1 year is solid.'), true]
              ],
              q('Chọn 20 hải quỳ cùng loài, cùng cỡ trên cùng rạn chia thành 10 con có cá hề và 10 con không có cá, đo diện tích mỗi tháng trong 1 năm giúp so sánh chắc chắn.',
                'Tracking 20 same-species, same-size anemones on one reef—10 with fish and 10 without—measured monthly for 1 year isolates the fish’s growth effect.'),
              { svg: figC2, alt: q('Hai ngăn cùng rạn: bên trái hải quỳ có cá hề, bên phải hải quỳ không có cá, cạnh khung dấu hỏi.', 'Two panels on the same reef: anemone with fish on left, without fish on right, beside a question mark.') })
          },
          { type: 'callout', kind: 'warning', text: q('Hải quỳ có thể chích người. Chỉ nhìn, không chạm hải quỳ hay san hô; ra bãi đá, xuống nước phải đi sát người lớn.',
            'Sea anemones can sting people. Look only—never touch anemones or coral; stay close to adults near rocks and water.') }
        ]
      },
      summary: {
        figure: { svg: figSummary, alt: q('Tóm tắt: lớp nhầy bảo vệ cá hề, hai bên cộng sinh cùng có lợi, cá đuổi kẻ rỉa, không chạm tay.', 'Summary: mucus shields fish, mutual benefit, chases nippers, look without touching.') },
        keyPoints: [
          { svg: figMucus, alt: altMucus, text: q('Lớp nhầy đặc biệt trên mình cá hề ngăn túi chích phóng ra.', 'A special mucus coat on anemonefish keeps stingers from firing.') },
          { svg: figPartner, alt: altPartner, text: q('Cộng sinh: cá có chỗ trốn; hải quỳ được bảo vệ, thêm dinh dưỡng.', 'Symbiosis: fish get shelter; anemones get defence and nutrients.') },
          { svg: figRealNum, alt: altReal, text: q('Hải quỳ có cá lớn gấp 3; ~26 loài cá ở 10 hải quỳ.', 'Anemones with fish grow ~3× faster; 26 fish use 10 anemone species.') },
          { svg: figHook, alt: q('Hải quỳ có thể chích người; chỉ nhìn, đi sát người lớn.', 'Sea anemones can sting people; look only and stay with adults.'), text: q('Chỉ nhìn, không chạm hải quỳ hay san hô; đi sát người lớn.', 'Look only, never touch anemones or coral; stay near adults.') }
        ],
        links: [
          { lesson: 'b8-ecosystem', note: q('Nối với bài Hệ sinh thái: cá hề và hải quỳ là một mắt xích quan trọng của rạn san hô.', 'Links to Ecosystems: anemonefish and sea anemones form a vital link on coral reefs.') },
          { lesson: 'b8-populations-communities', note: q('Nối với bài Quần thể và quần xã: cá hề và hải quỳ là ví dụ rõ nét về quan hệ cộng sinh.', 'Links to Populations & communities: anemonefish and sea anemones show clear mutual symbiosis.') }
        ]
      },
      practice: {
        questions: [
          mc('b8nk-p1', 'connect',
            q('Nối với bài Quần thể và quần xã: cặp sinh vật nào dưới đây cũng sống cộng sinh, cả hai bên cùng có lợi?',
              'Link to Populations & communities: which pair below also shares symbiosis where both sides benefit?'),
            [
              [q('Vi khuẩn nốt sần ở rễ cây đậu cố định đạm, nhận đường', 'Root-nodule bacteria in bean roots fixing nitrogen and receiving plant sugars'),
                q('Cả cây đậu và vi khuẩn nốt sần đều có lợi và sống gắn bó với nhau, giống cá hề và hải quỳ.', 'Both the bean plant and root bacteria gain benefits together, just like anemonefish and anemones.'), true],
              [q('Dây tơ hồng quấn chặt thân cây chủ rồi hút nhựa sống làm cây chủ còi cọc dần', 'Dodder vines wrapping tightly around a host plant and draining sap until it weakens'),
                q('Trong mối quan hệ này cây chủ có được lợi không hay bị mất nhựa sống?', 'Does the host plant benefit here, or does it lose sap and weaken?')],
              [q('Con mèo rình lặng lẽ ngoài vườn rồi vồ bắt con chuột làm thức ăn buổi tối', 'A cat stalking quietly in the yard and catching a mouse for its evening meal'),
                q('Sau bữa tối đó, con chuột được lợi gì?', 'After that dinner, what does the mouse gain?')],
              [q('Cây lúa và đám cỏ dại mọc chung ruộng giành nhau ánh sáng và muối khoáng', 'Rice plants and weeds growing in the same paddy competing for sunlight and minerals'),
                q('Lúa và cỏ dại cạnh tranh nhau nguồn sống thì cả hai bên có giúp nhau lớn mạnh không?', 'Rice and weeds compete for resources—do they help each other grow?')]
            ],
            q('Vi khuẩn nốt sần trong rễ cây đậu cung cấp đạm cho cây còn cây cho vi khuẩn chỗ ở và đường: cả hai cùng có lợi (cộng sinh). Ba cặp kia là kí sinh, ăn thịt và cạnh tranh.',
              'Root-nodule bacteria supply nitrogen while the bean plant gives shelter and sugars—true symbiosis. The other three are parasitism, predation, and competition.'),
            { svg: figP1, alt: q('Hai khung trung tính tượng trưng các cặp sinh vật khác nhau cạnh khung dấu hỏi.', 'Two neutral boxes representing different organism pairs beside a question mark box.') }),
          mc('b8nk-p2', 'find-error',
            q('Bạn Hà nói: “Hải quỳ bám yên một chỗ, tua xoè như cánh hoa, nên nó là loài cây tự làm ra thức ăn bằng ánh sáng.” Bạn Hà nhầm ở đâu?',
              'Ha says: “Sea anemones stay anchored with flower-like petals, so they are plants making food from sunlight.” Where is Ha wrong?'),
            [
              [q('Nhầm vì hải quỳ là loài cây nhưng không cần ánh sáng mà chỉ hút nước biển để sống', 'Wrong because sea anemones are plants that need no light and live on seawater alone'),
                q('Hải quỳ có phải là thực vật không, hay nó dùng tua chích để săn bắt con mồi?', 'Is a sea anemone actually a plant, or does it use stinging tentacles to hunt prey?')],
              [q('Nhầm vì hải quỳ thực ra là tảng đá san hô có rêu tím mọc dày xung quanh mép đá', 'Wrong because a sea anemone is really coral rock covered in thick purple moss'),
                q('Đá san hô có tự phóng túi chích làm tê liệt cá nhỏ rồi ăn con mồi được không?', 'Can a mossy rock fire stingers to paralyse and eat small fish?')],
              [q('Nhầm vì hải quỳ là loài động vật bám đá, dùng tua chích bắt cá, tôm nhỏ để ăn', 'Wrong: sea anemones are anchored animals using stingers to catch fish and shrimp'),
                q('Dù bám một chỗ và có tua mềm giống hoa, hải quỳ là động vật săn cá, tôm nhỏ bằng tua chích.', 'Though anchored and flower-shaped, sea anemones are animals hunting small fish and shrimp.'), true],
              [q('Nhầm vì hải quỳ là loài cá đặc biệt có nhiều vây dài xoè tròn ra xung quanh thân', 'Wrong because sea anemones are unusual fish whose long fins spread out in a ring'),
                q('Cá thì có xương sống và bơi được. Hải quỳ có hai điều đó không?', 'Fish have a backbone and can swim. Does an anemone have both?')]
            ],
            q('Hải quỳ có dáng xoè như bông hoa và bám trên đá, nhưng nó là động vật: nó dùng tua chứa túi chích để bắt cá, tôm nhỏ làm thức ăn.',
              'Sea anemones look flower-like and attach to rock, yet they are animals that use stinging tentacles to capture small fish and shrimp for food.'),
            { svg: figP2, alt: q('Hải quỳ bám trên đá san hô xám với tua tím nhạt xoè ra cạnh khung dấu hỏi.', 'A sea anemone anchored on grey coral rock with spreading pale-purple tentacles beside a question mark.') }),
          mc('b8nk-p3', 'what-if',
            q('Giả sử người ta bắt hết sạch cá hề ở một rạn san hô đem về bán làm cá cảnh. Các con hải quỳ ở rạn đó dễ ra sao?',
              'Suppose collectors remove every single anemonefish from a coral reef to sell as pets. What will likely happen to the anemones there?'),
            [
              [q('Lớn nhanh gấp đôi vì không còn cá hề bơi quẩn quanh làm phiền các tua của nó nữa', 'Grow twice as fast because no anemonefish swim around bothering their tentacles anymore'),
                q('Nghiên cứu 3 năm cho thấy hải quỳ có cá hề lớn nhanh hơn hay chậm hơn hải quỳ không có cá?', 'Did the 3-year study show anemones grow faster with anemonefish or without them?')],
              [q('Dễ bị cá bướm tới rỉa tua nhiều hơn, thiếu dinh dưỡng nên lớn chậm và dễ chết', 'Nipped more by butterflyfish, short on nutrients, growing slower and dying sooner'),
                q('Mất cá hề bảo vệ và cung cấp dinh dưỡng, hải quỳ dễ bị cá bướm rỉa tua, lớn chậm và dễ chết.', 'Without fish defending and feeding them, anemones suffer nipping, slow growth, and higher death rates.'), true],
              [q('Tự rút chân khỏi đá rồi bơi theo đàn cá hề sang hẳn một rạn san hô khác sống', 'Detach from the rock and swim right after the anemonefish to a brand-new coral reef'),
                q('Con nghĩ xem hải quỳ sống bám vô đâu, và đi xa được tới mức nào?', 'What does an anemone live fixed to, and how far could it travel?')],
              [q('Chuyển sang rụng hết toàn bộ tua chích vì không còn cần che chở cho đàn cá hề nữa', 'Drop all of their stinging tentacles because they no longer need to shelter anemonefish'),
                q('Hải quỳ dùng tua chích để làm gì hằng ngày: chỉ để che cá hề hay để tự bắt mồi ăn?', 'Do anemones use tentacles only for fish, or mainly to catch their own prey?')]
            ],
            q('Không còn cá hề đuổi cá bướm, quạt nước ban đêm và cung cấp chất dinh dưỡng, hải quỳ dễ bị rỉa tua nhiều hơn, lớn chậm lại và dễ chết hơn.',
              'Without anemonefish to chase butterflyfish, fan water, and supply nutrients, anemones face heavy tentacle nipping, slower growth, and higher mortality.'),
            { svg: figP3, alt: q('Hải quỳ đơn độc không có cá hề trong khi cá bướm vàng tiến tới gần cạnh khung dấu hỏi.', 'An unguarded sea anemone with no clownfish as a yellow butterflyfish approaches beside a question mark.') }),
          {
            id: 'b8nk-p4', type: 'numeric', kind: 'compute',
            prompt: q('Giả sử một con hải quỳ đang rộng 120 cm², có cá hề ở cùng nên mỗi tháng rộng thêm 9 cm². Sau 24 tháng nó rộng bao nhiêu cm²?',
              'Suppose a sea anemone starts at 120 cm² and grows by 9 cm² each month while hosting anemonefish. What is its area in cm² after 24 months?'),
            figure: { svg: figP4, alt: q('Bốn ô số liệu: đầu 120 cm², tăng 9 cm² mỗi tháng, 24 tháng, hỏi rộng mấy cm².', 'Four tiles: 120 cm² start, +9 cm²/month, 24 months, asking final area in cm².') },
            answer: 336, tolerance: 0, unit: q('cm²', 'cm²'),
            commonErrors: [
              { value: 216, feedback: q('Con số này là phần rộng thêm hay là cả con hải quỳ? Lúc đầu nó rộng bao nhiêu?', 'Is this the growth or the whole anemone? How wide was it at the start?') },
              { value: 129, feedback: q('Con đã tính mấy tháng rồi? Đề hỏi sau mấy tháng?', 'How many months have you counted? How many does the question ask for?') },
              { value: 2880, feedback: q('Mỗi tháng nó rộng thêm cả thân cũ, hay chỉ thêm một phần nhỏ?', 'Each month, does it add its whole old size or just a small part?') }
            ],
            wrongFeedback: q('Con tách làm hai phần: lúc đầu rộng bao nhiêu, và cả thời gian đó rộng thêm bao nhiêu?', 'Split it in two: how wide at the start, and how much was added over the whole time?'),
            hint: q('Con vẽ một ô cho lúc đầu, rồi thêm một phần bằng nhau cho mỗi tháng. Có bao nhiêu phần như vậy?', 'Draw one block for the start, then add an equal piece for every month. How many pieces are there?'),
            explain: q('Phần rộng thêm sau 24 tháng: 9 × 24 = 216 cm². Diện tích lúc sau: 120 + 216 = 336 cm².',
              'Area added over 24 months: 9 × 24 = 216 cm². Final area: 120 + 216 = 336 cm².')
          },
          {
            id: 'b8nk-p5', type: 'order', kind: 'explain',
            prompt: q('Sắp xếp 5 chặng một con cá hề con đi tìm nhà mới theo đúng thứ tự xảy ra.',
              'Put these 5 stages of a young anemonefish finding a home in the right order.'),
            figure: { svg: figP5, alt: q('Năm ô số trống đánh số 1, 2, 3, 4, 5 nối với nhau bằng mũi tên.', 'Five empty numbered boxes 1, 2, 3, 4, 5 joined by arrows.') },
            items: [
              { text: q('Trứng nở, cá con trôi theo dòng nước', 'Eggs hatch and baby fish drift in currents') },
              { text: q('Cá con gặp một cụm hải quỳ trên rạn', 'The young fish finds a sea anemone on the reef') },
              { text: q('Cá chạm nhẹ vô tua rồi lùi ra nhiều lần', 'It taps tentacles lightly and pulls back repeatedly') },
              { text: q('Lớp nhầy bảo vệ trên mình cá dày thêm', 'The protective mucus coat on its body thickens') },
              { text: q('Cá vô ở hẳn giữa các tua hải quỳ', 'The fish settles permanently among the tentacles') }
            ],
            wrongFeedback: q('Chưa đúng trình tự. Con tìm xem chặng nào phải xảy ra rồi thì chặng kia mới bắt đầu được?', 'Not the right order yet. Which stage must happen before another can begin?'),
            hint: q('Thử lấy từng cặp thẻ mà hỏi: việc nào là nguyên nhân, việc nào là kết quả?', 'Take the cards in pairs and ask: which one is the cause and which is the result?'),
            explain: q('Trứng nở, cá con trôi theo nước rồi gặp hải quỳ, chạm nhẹ lùi ra nhiều lần để lớp nhầy dày thêm, cuối cùng vô ở hẳn giữa các tua.',
              'Eggs hatch and young drift, find an anemone, tap tentacles gently so mucus thickens, and finally move in among the tentacles.')
          },
          mc('b8nk-p6', 'real-world',
            q('Bảng bốn rạn san hô giả sử: nước 27 tới 33 °C, hải quỳ 2 tới 15 con/100 m². Trạm cần chỗ nước không quá 30 °C và ít nhất 8 hải quỳ/100 m². Chọn rạn nào?',
              'Four supposed reefs: water 27 to 33 °C, 2 to 15 anemones/100 m². Conservationists need water at most 30 °C and at least 8 anemones/100 m². Which reef?'),
            [
              [q('Rạn A, vì có nhiều hải quỳ nhất bảng tới 15 con trên 100 m²', 'Reef A, because it has the most anemones at 15 per 100 m²'),
                q('Rạn A có 15 hải quỳ, nhưng nước 33 °C có đạt mức không quá 30 °C không?', 'Reef A has 15 anemones, yet does 33 °C stay at or below 30 °C?')],
              [q('Rạn B, vì nước mát nhất bảng chỉ 27 °C lúc nóng nhất', 'Reef B, because its peak water is coolest at 27 °C'),
                q('Rạn B nước mát 27 °C, nhưng chỉ có 2 hải quỳ thì có đạt ít nhất 8 con không?', 'Reef B is cool at 27 °C, yet do 2 anemones reach at least 8 per 100 m²?')],
              [q('Rạn C, vì nước nóng nhất 29 °C và 11 hải quỳ trên 100 m²', 'Reef C, because peak water is 29 °C with 11 anemones per 100 m²'),
                q('Cả hai yêu cầu đều đạt: nước chưa tới 30 °C và có hơn 8 hải quỳ.', 'Both needs are met: water stays under 30 °C and there are more than 8 anemones.'), true],
              [q('Rạn D, vì 31 °C và 6 hải quỳ đều gần mức yêu cầu của trạm', 'Reef D, since 31 °C and 6 anemones are both close to the targets'),
                q('So 31 với 30 °C và 6 với 8 hải quỳ: rạn D có đạt yêu cầu cột nào không?', 'Compare 31 against 30 °C and 6 against 8 anemones: does Reef D pass either?')]
            ],
            q('Rạn A nước quá nóng (33 °C), rạn B quá ít hải quỳ (2 con), rạn D trượt cả hai (31 °C; 6 con). Chỉ rạn C (29 °C; 11 con) đạt cả hai mức.',
              'Reef A is too hot (33 °C), Reef B has too few anemones (2), and Reef D misses both (31 °C, 6). Only Reef C (29 °C, 11) meets both.'),
            { svg: figP6, alt: q('Bảng bốn rạn san hô giả sử A, B, C, D với nhiệt độ nước nóng nhất và số hải quỳ trên 100 m².', 'Table of four supposed reefs A, B, C, D showing peak water temperature and anemones per 100 m².') })
        ]
      },
      apply: {
        intro: q('Hai tình huống giả sử về theo dõi cá hề ở thuỷ cung và một tình huống an toàn thực tế ngoài bãi đá.',
          'Two supposed aquarium study scenarios and one real-life coastal safety situation.'),
        questions: [
          mc('b8nk-a1', 'real-world',
            q('Giả sử thuỷ cung có hai hồ giống nhau; hồ trái cá hề chui vô hải quỳ, hồ phải hải quỳ co rúm, cá bơi ngoài, nước hồ phải ấm hơn 4 °C. Nghi gì và kiểm sao?',
              'Suppose two identical aquarium tanks differ: left fish nestle in their anemone; right anemone shrinks with fish outside, and water is 4 °C warmer. Suspect what and test how?'),
            [
              [q('Nghi nước ấm làm hải quỳ yếu; nhân viên hạ dần nước hồ phải bằng hồ trái, giữ nguyên đèn ăn, theo dõi 14 ngày', 'Suspect warm water; cool right tank to match left, keep light/food equal, watch 14 days'),
                q('Hạ dần nhiệt độ hồ phải cho bằng hồ trái, giữ nguyên đèn và thức ăn rồi theo dõi 14 ngày giúp kiểm rõ.', 'Cooling the right tank to match the left while keeping light and food constant over 14 days tests heat cleanly.'), true],
              [q('Nghi cá hề hồ phải chán hải quỳ; bắt thả thêm 10 con cá hề mới vô hồ phải rồi nhìn trong 14 ngày', 'Suspect the right fish are bored; add 10 brand-new anemonefish into the right tank and watch 14 days'),
                q('Thêm cá khi hải quỳ đang co rúm và nước vẫn ấm hơn 4 °C có kiểm chứng được nguyên nhân nhiệt độ không?', 'Adding fish while the anemone stays shrunk in 4 °C warmer water never tests temperature.')],
              [q('Nghi hồ phải thiếu thức ăn; đổ gấp đôi thức ăn vô hồ phải mà vẫn giữ nước ấm hơn 4 °C suốt 14 ngày', 'Suspect hunger; double the food in the right tank while leaving water 4 °C warmer for 14 days'),
                q('Nếu nước vẫn ấm như cũ thì con có biết nước ấm gây ra chuyện này không?', 'If the water stays just as warm, can you learn whether warmth is the cause?')],
              [q('Nghi đèn hồ phải quá sáng; tắt đèn cả hai hồ trong 14 ngày mà không chỉnh nhiệt độ nước hồ phải', 'Suspect bright lights; turn lights off in both tanks for 14 days without adjusting right tank water'),
                q('Đề đã cho hai hồ giống nhau ngoài nhiệt độ ấm hơn 4 °C; tắt đèn cả hai hồ có kiểm được nước ấm không?', 'Both tanks already matched except for the 4 °C difference—turning lights off misses the real variable.')]
            ],
            q('Nước hồ phải ấm hơn 4 °C dễ làm hải quỳ yếu và co rúm. Nhân viên hạ dần nhiệt độ hồ phải cho bằng hồ trái, giữ nguyên đèn và thức ăn, theo dõi 14 ngày để kiểm chứng.',
              'The 4 °C warmer water likely stressed the anemone. Staff gradually cool the right tank to match the left, keep lighting and feeding identical, and monitor for 14 days.'),
            { svg: figA1, alt: q('Hai hồ thuỷ cung: bên trái hải quỳ xoè tua có cá hề, bên phải hải quỳ co rúm cá bơi ngoài, cạnh dấu hỏi.', 'Two aquarium tanks: open anemone with fish on left, shrunken anemone with fish outside on right, beside a question mark.') }),
          mc('b8nk-a2', 'real-world',
            q('Giả sử thuỷ cung muốn biết cá hề thích ghé hải quỳ giả tua dài hay tua ngắn hơn. So sao cho công bằng?',
              'Suppose an aquarium wants to test if anemonefish visit fake anemones with long or short tentacles more. How test fairly?'),
            [
              [q('Đặt hải quỳ giả tua dài màu tím và tua ngắn màu xám ở giữa hồ rồi đếm số lần ghé trong 10 phút', 'Place a purple long-tentacle model and a grey short-tentacle model in the middle and count for 10 min'),
                q('Khác cả màu sắc lẫn độ dài tua và chỉ thử 1 lượt thì sao biết cá chọn nhờ chiều dài tua?', 'Different colours and just 1 trial mix colour with tentacle length—what must stay identical?')],
              [q('Đặt hải quỳ tua dài cỡ lớn sát góc cho ăn, còn tua ngắn cỡ nhỏ đặt góc tối rồi đếm 6 lượt', 'Put a large long-tentacle model by the feeding corner and a small short one in a dark corner for 6 rounds'),
                q('Một cái to nằm kế chỗ cho ăn, một cái nhỏ nằm góc tối: cá ghé vì điều nào?', 'One is big and near the food, one is small in a dark corner: which reason brings the fish?')],
              [q('Đặt hai hải quỳ giả cùng màu cố định một vị trí duy nhất rồi chỉ đếm đúng 1 lượt trong 10 phút', 'Place both same-colour models in fixed positions and count visits for just 1 round of 10 min'),
                q('Chỉ đếm 1 lượt mà không đổi chỗ hai cái thì lỡ cá vốn thích bơi góc hồ đó hơn thì sao?', 'Counting 1 round without swapping sides cannot rule out a favourite corner of the tank.')],
              [q('Hai cái cùng màu, cùng cỡ thân đặt hai đầu hồ, đếm ghé 10 phút, lặp 6 lượt, mỗi lượt đổi chỗ', 'Two same-colour, same-base models at opposite ends; count visits for 10 min across 6 rounds, swapping sides'),
                q('Giữ cùng màu, cùng cỡ thân, lặp 6 lượt mỗi lượt 10 phút và đổi chỗ hai đầu hồ giúp loại trừ thiên vị góc.', 'Matching colour and base size across 6 ten-minute rounds while swapping ends removes side bias.'), true]
            ],
            q('Dùng hai hải quỳ giả cùng màu, cùng cỡ thân đặt hai đầu hồ, đếm số lần cá ghé trong 10 phút, lặp 6 lượt và đổi chỗ mỗi lượt giúp so sánh công bằng.',
              'Using two same-colour, same-base models at opposite tank ends, counting 10 min visits over 6 rounds while swapping sides each round, ensures a fair test.'),
            { svg: figA2, alt: q('Cá hề ở giữa hai hải quỳ giả tua dài bên trái và tua ngắn bên phải cạnh khung dấu hỏi.', 'Anemonefish between a long-tentacle model on the left and a short-tentacle model on the right beside a question mark.') }),
          {
            id: 'b8nk-a3', type: 'open', kind: 'explain',
            prompt: q('Cả nhà ghé bãi đá cạn sau khi coi san hô; em nhỏ thấy hải quỳ trong vũng nước, tính thò tay vuốt vì “cá hề chui vô được mà”. Con nói gì và làm gì?',
              'At a shallow rocky shore, your little sibling spots a sea anemone in a tide pool and reaches to pet it, saying “clownfish go right in!” What do you say and do?'),
            figure: { svg: figA3, alt: q('Vũng nước nông màu xám nhạt trên bãi đá cạnh khung dấu hỏi.', 'A neutral-grey shallow tide pool on a rocky shore beside a question mark box.') },
            points: [
              q('Giữ tay em lại ngay, không cho thò tay chạm hải quỳ hay san hô.', 'Hold your sibling’s hand back; never touch sea anemones or coral.'),
              q('Giải thích tay người không có lớp nhầy như cá hề nên vẫn bị tua chích.', 'Explain human skin lacks clownfish mucus so tentacles still sting.'),
              q('Rủ em chỉ đứng nhìn và đi sát người lớn vì bãi đá ướt rất trơn.', 'Suggest looking only and staying close to adults on slippery rocks.')
            ],
            model: q('Em khoan đã, đừng thò tay vô nha! Cá hề ở trong đó được vì mình nó có lớp nhầy đặc biệt, còn tay mình không có nên đụng vô tua hải quỳ là bị chích đau đó. Tụi mình đứng sát ba mẹ vì đá ướt trơn lắm, chỉ nhìn từ trên xuống thôi nha.',
              'Hold on—do not touch it! Anemonefish have a special mucus coat, but our hands do not, so those tentacles can still sting us. Let us stay right beside our parents because these wet rocks are slippery, and just look from above.'),
            explain: q('Câu trả lời tốt giữ tay em kịp lúc, giải thích tay người không có lớp nhầy như cá hề nên vẫn bị chích, rồi rủ em chỉ nhìn và đứng sát người lớn vì đá trơn.',
              'A strong answer holds the sibling back, explains human skin lacks clownfish mucus so it can be stung, and advises looking only while staying close to adults on slippery rocks.')
          }
        ],
        mission: q('Nhiệm vụ ở nhà (làm trên bàn, có khăn lau): lấy 2 miếng bìa giấy bằng nhau, miếng 1 tô kín bằng sáp màu, miếng 2 để trơn; nhỏ lên mỗi miếng 5 giọt nước pha màu thực phẩm, chờ 2 phút rồi thấm khô; làm 3 lần, kẻ bảng ghi miếng nào bị thấm; viết 2 câu: lớp sáp đã làm gì, và nó giống lớp nhầy của cá hề ở chỗ nào, khác ở chỗ nào.',
          'At-home task (on a table with a cloth): take 2 equal card pieces, colour piece 1 completely with wax crayon and leave piece 2 plain; add 5 drops of food-coloured water to each, wait 2 min, then blot dry; repeat 3 times and record which soaked in a table; write 2 sentences: what the wax layer did, and how it is similar to and different from anemonefish mucus.')
      },
      review: {
        cards: [
          { id: 'b8nk-r1', front: q('Vì sao cá hề sống giữa các tua chích của hải quỳ mà không bị tê liệt?', 'Why do anemonefish live among stinging tentacles without being paralysed?'),
            back: q('Mình cá hề có lớp nhầy đặc biệt nên khi chạm vào tua, các túi chích của hải quỳ không phóng ra.', 'Anemonefish are coated in special mucus that stops the anemone’s stingers from firing on contact.') },
          { id: 'b8nk-r2', front: q('Trong quan hệ cộng sinh, cá hề và hải quỳ giúp nhau những gì?', 'In their symbiosis, how do anemonefish and sea anemones help each other?'),
            back: q('Cá hề có chỗ trốn kẻ thù và đẻ trứng; hải quỳ được đuổi cá bướm, thêm chất dinh dưỡng và nước lưu thông.', 'Fish get shelter and nesting space; anemones get defence from butterflyfish, nutrients, and water flow.') },
          { id: 'b8nk-r3', front: q('Cá hề con mới tìm thấy hải quỳ thường làm gì trước khi chui hẳn vô ở?', 'What does a young anemonefish do before moving permanently into an anemone?'),
            back: q('Cá bơi làm quen nhiều giờ, chạm nhẹ vô tua rồi lùi ra để lớp nhầy trên mình dày thêm.', 'It acclimates for hours, lightly tapping tentacles and pulling back so its protective mucus builds up.') },
          { id: 'b8nk-r4', front: q('Hai con số thật về cá hề và hải quỳ là gì?', 'What are two real numbers about anemonefish and sea anemones?'),
            back: q('Hải quỳ có cá hề lớn nhanh gần gấp 3 lần (nghiên cứu 3 năm); khoảng 26 loài cá hề chỉ ở với 10 loài hải quỳ.', 'Anemones with fish grow nearly 3× faster (3-year study); ~26 anemonefish species partner with only 10 anemone species.') },
          { id: 'b8nk-r5', front: q('Cần giữ nguyên tắc an toàn nào khi gặp hải quỳ ngoài bãi đá hay thuỷ cung?', 'What safety rule applies when seeing sea anemones at the shore?'),
            back: q('Hải quỳ có thể chích người; chỉ nhìn, không chạm hải quỳ hay san hô và luôn đi sát người lớn.', 'Sea anemones can sting people; look only, never touch anemones or coral, and stay close to adults.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
