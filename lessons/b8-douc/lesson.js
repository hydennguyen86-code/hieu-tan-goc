/* Lesson: b8-douc — Voọc chà vá ở Sơn Trà: sao chỉ ăn lá mà sống khoẻ? /
 * The douc of Son Tra: how does it live well on leaves?
 * Mở rộng KHTN 8 — Sinh học: Sinh vật và môi trường (Hệ sinh thái, Quần thể và quần xã).
 *
 * Nguồn tham khảo (đọc ngày 2026-12-31; các mục ghi [trích] chỉ đọc đoạn trích đã kiểm chứng;
 * một số liên kết ngoài trong đề bị bộ lọc URL chặn nên chỉ ghi tên tài liệu):
 * - Trung tâm Bảo tồn đa dạng sinh học Nước Việt Xanh (GreenViet, công bố 2017) [trích]:
 *   hơn 1 300 con voọc chà vá chân nâu ở bán đảo Sơn Trà; nguy cơ xe cộ và mất môi trường sống; đề nghị làm hành lang xanh.
 * - Tạp chí Scientific Reports (2018, PMC6057944) [trích]:
 *   voọc hoang dã ăn 57 loài cây, khoảng 65,5% bữa ăn là lá, 17,8% trái chưa chín; lên men ở phần trước dạ dày.
 * - Thư viện Sở thú San Diego (Douc Langur Factsheet) [trích]:
 *   dạ dày nhiều ngăn, vi khuẩn lên men cellulose; thích lá non vì ít xơ; trái chín có thể gây khó chịu bụng.
 * - Sách đỏ IUCN (Pygathrix nemaeus) [trích]:
 *   xếp mức cực kì nguy cấp; ăn chủ yếu là lá, nhiều nhất là lá non.
 * - Video tham khảo (kiểm 2027-01-01):
 *   + NATURE FILM, https://www.youtube.com/watch?v=mB_3J5ONl3U [đọc lời thoại, tiếng Việt]
 *   + Vietnam Today, https://www.youtube.com/watch?v=YwAAyEznWaM [đọc trọn lời thoại, tiếng Anh]
 *
 * Ghi chú: các tình huống thí nghiệm, số liệu trong câu hỏi (c1, c2, p3, p4, p6, a1, a2) và trò 1 đều là giả sử phục vụ luyện tập.
 */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card, D = KL.widgets['b8-douc/lab'].model.draw;
  var path = D.path, rect = D.rect, dot = D.dot, oval = D.oval, douc = D.douc, leaf = D.leaf, stomach = D.stomach;

  var INK = '#0f172a', BLUE = '#1d4ed8', GREEN = '#15803d', RED = '#dc2626',
    AMBER = '#d97706', SLATE = '#64748b', LINE = '#334155',
    YOUNG = '#86efac', OLD = '#15803d', CANOPY = '#22c55e',
    BACT = '#7e22ce', ROAD = '#94a3b8', BARK = '#78350f';

  function nbVi(s) {
    return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')
      .replace(/(\d) (con|km²|m|lần|ngày|tuần|phút|câu|chỗ|cầu|lá|loài|cây)(?![a-zà-ỹ²³])/g, '$1\u00a0$2');
  }
  function nbEn(s) {
    return s.replace(/(\d) (doucs?|km²|m|times?|days?|weeks?|min|cases?|sites?|bridges?|leaves?|species|trees?)(?![a-z²³])/g, '$1\u00a0$2');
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
    rect(14, 14, 218, 160, '#f0fdf4', LINE, 2, 10) +
    douc(122, 92, 1.05) + leaf(66, 74, true, 1) + leaf(180, 74, false, 1) +
    rect(246, 32, 138, 124, '#f8fafc', SLATE, 2, 12, ' stroke-dasharray="6 4"') +
    same(315, 106, '?', RED, 40) +
    lab(200, 210, 'ăn lá sao vẫn sống khoẻ?', 'how live well on leaves?', BLUE),
    246
  );

  var figStomach = card(
    rect(14, 14, 372, 142, '#fdf2f8', LINE, 2, 10) +
    leaf(64, 86, true, 1.1) + go(92, 86, 136, 86, GREEN, 3.5) +
    stomach(204, 86) + go(268, 86, 312, 86, BACT, 3.5) +
    dot(342, 86, 16, '#dcfce7', GREEN, 2) +
    lab(200, 192, 'vi khuẩn lên men chất xơ', 'bacteria ferment leaf fibre', BACT),
    226
  );

  var figForest = card(
    rect(14, 14, 372, 142, '#f0fdf4', LINE, 2, 10) +
    oval(96, 78, 56, 38, CANOPY, GREEN, 2) + rect(88, 112, 16, 36, BARK, LINE, 1.5, 2) +
    oval(202, 72, 62, 42, YOUNG, GREEN, 2) + rect(194, 110, 16, 38, BARK, LINE, 1.5, 2) +
    oval(308, 78, 54, 38, CANOPY, GREEN, 2) + rect(300, 112, 16, 36, BARK, LINE, 1.5, 2) +
    lab(200, 192, 'cần rừng rộng nhiều loài cây', 'needs wide diverse forest', GREEN),
    226
  );

  var figRealNum = card(
    lab(200, 26, 'Hai con số thật', 'Two real numbers', INK) +
    rect(4, 62, 392, 58, '#f0fdf4', GREEN, 2, 10) +
    lab(200, 86, '> 1 300 con ở Sơn Trà', '> 1,300 doucs at Son Tra', GREEN) +
    rect(4, 132, 392, 58, '#eff6ff', BLUE, 2, 10) +
    lab(200, 154, '57 loài cây; 65,5% là lá', '57 plant species; 65.5% leaves', BLUE),
    208
  );

  var figSummary = card(
    rect(16, 18, 168, 108, '#fdf2f8', LINE, 2, 10) +
    stomach(100, 74) +
    rect(216, 18, 168, 108, '#f0fdf4', LINE, 2, 10) +
    douc(300, 62, 0.72) +
    path('M200,140 V266', '#cbd5e1', 2) +
    lab(102, 168, 'lên men lá', 'ferment fibre', BACT) +
    lab(298, 168, 'cộng sinh', 'mutual help', GREEN) +
    lab(100, 228, 'cần rừng rộng', 'wide forest', BLUE) +
    lab(298, 228, 'ngắm từ xa', 'watch afar', RED),
    274
  );

  var figC1 = card(
    rect(16, 20, 214, 146, '#f8fafc', LINE, 2, 10) +
    stomach(122, 74) +
    oval(96, 132, 18, 8, '#fde047', AMBER, 1.8) + oval(146, 132, 18, 8, '#fde047', AMBER, 1.8) +
    rect(246, 36, 136, 114, '#f8fafc', SLATE, 2, 12, ' stroke-dasharray="6 4"') +
    same(314, 106, '?', RED, 38) +
    lab(200, 206, 'sao ăn chuối chướng bụng?', 'why did bananas bloat it?', RED),
    246
  );

  var figC2 = card(
    rect(16, 20, 214, 146, '#f8fafc', LINE, 2, 10) +
    leaf(74, 78, true, 1.4) + leaf(74, 122, true, 1.4) +
    leaf(168, 78, false, 1.4) + leaf(168, 122, false, 1.4) +
    rect(246, 36, 136, 114, '#f8fafc', SLATE, 2, 12, ' stroke-dasharray="6 4"') +
    same(314, 106, '?', RED, 38) +
    lab(200, 206, 'đếm lá non, già sao chắc?', 'how count young vs old?', BLUE),
    246
  );

  var figP1 = card(
    rect(16, 20, 214, 146, '#ffffff', LINE, 2, 10) +
    rect(40, 62, 66, 62, '#f8fafc', LINE, 1.8, 6) +
    rect(134, 62, 66, 62, '#f8fafc', LINE, 1.8, 6) +
    rect(246, 36, 136, 114, '#f8fafc', SLATE, 2, 12, ' stroke-dasharray="6 4"') +
    same(314, 106, '?', RED, 38) +
    lab(200, 206, 'loài nào cũng nhờ vi khuẩn?', 'which also uses bacteria?', BLUE),
    246
  );

  var figP2 = card(
    rect(16, 20, 214, 146, '#ffffff', LINE, 2, 10) +
    douc(122, 92, 0.95) +
    rect(246, 36, 136, 114, '#f8fafc', SLATE, 2, 12, ' stroke-dasharray="6 4"') +
    same(314, 106, '?', RED, 38) +
    lab(200, 206, 'bạn Long nhầm ở đâu?', 'where is Long wrong?', RED),
    246
  );

  var figP3 = card(
    rect(16, 20, 214, 146, '#ffffff', LINE, 2, 10) +
    oval(58, 76, 32, 28, CANOPY, GREEN, 1.8) + rect(52, 100, 12, 46, BARK, LINE, 1.4, 2) +
    rect(100, 32, 46, 122, ROAD, LINE, 1.6, 2) + path('M123,44 V144', '#ffffff', 2.4, 'none', ' stroke-dasharray="8 6"') +
    oval(188, 76, 32, 28, CANOPY, GREEN, 1.8) + rect(182, 100, 12, 46, BARK, LINE, 1.4, 2) +
    rect(246, 36, 136, 114, '#f8fafc', SLATE, 2, 12, ' stroke-dasharray="6 4"') +
    same(314, 106, '?', RED, 38) +
    lab(200, 206, 'đường cắt đôi rừng thì sao?', 'road splits forest: what next?', RED),
    246
  );

  var figP4 = card(
    rect(8, 14, 186, 64, '#f8fafc', LINE, 2, 10, ' class="p4-tile"') +
    lab(101, 38, '52 con', '52 doucs', INK) +
    rect(206, 14, 186, 64, '#e0f2fe', BLUE, 2, 10, ' class="p4-tile"') +
    lab(299, 38, 'mẫu 2 km²', 'plot 2 km²', BLUE) +
    rect(8, 88, 186, 64, '#fef3c7', AMBER, 2, 10, ' class="p4-tile"') +
    lab(101, 112, 'rừng 40 km²', 'area 40 km²', AMBER) +
    rect(206, 88, 186, 64, '#dcfce7', GREEN, 2, 10, ' class="p4-tile"') +
    lab(299, 112, 'mấy con?', 'how many?', GREEN) +
    rect(156, 162, 88, 44, '#f8fafc', SLATE, 2, 10, ' stroke-dasharray="6 4"') +
    same(200, 194, '?', RED, 30) +
    lab(200, 236, 'ước lượng cả khu có mấy con?', 'how many doucs in total?', RED),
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
      ['A', '60', '45'],
      ['B', '5', '8'],
      ['C', '40', '15'],
      ['D', '20', '25']
    ];
    var s = lab(52, 28, 'Chỗ', 'Site', INK) +
      lab(174, 28, 'Lần/tháng', 'Cross/mo', BLUE) +
      lab(318, 28, 'Hở (m)', 'Gap (m)', GREEN) +
      path('M4,62 H396', SLATE, 2);
    rows.forEach(function (r, i) {
      var y0 = 68 + 62 * i;
      s += rect(4, y0, 392, 58, '#ffffff', '#94a3b8', 1.4, 6,
        ' class="trow" data-site="' + r[0] + '" data-cross="' + r[1] + '" data-gap="' + r[2] + '"') +
        same(52, y0 + 37, r[0], INK) +
        same(174, y0 + 37, r[1], INK) +
        same(318, y0 + 37, r[2], INK);
    });
    return card(s + lab(200, 340, 'chỗ nào đạt cả hai mức?', 'which site meets both?', BLUE), 380);
  })();

  var figA1 = card(
    rect(16, 20, 214, 146, '#f8fafc', LINE, 2, 10) +
    oval(68, 86, 38, 30, CANOPY, GREEN, 1.8) + douc(68, 100, 0.52) +
    path('M122,30 V156', '#cbd5e1', 2) +
    oval(176, 86, 38, 30, CANOPY, GREEN, 1.8) + rect(166, 128, 22, 24, SLATE, INK, 1.6, 3) +
    rect(246, 36, 136, 114, '#f8fafc', SLATE, 2, 12, ' stroke-dasharray="6 4"') +
    same(314, 106, '?', RED, 38) +
    lab(200, 206, 'sao sườn phải vắng voọc?', 'why is right slope empty?', BLUE),
    246
  );

  var figA2 = card(
    rect(16, 20, 214, 146, '#f8fafc', LINE, 2, 10) +
    oval(46, 88, 22, 32, CANOPY, GREEN, 1.6) + oval(200, 88, 22, 32, CANOPY, GREEN, 1.6) +
    path('M66,76 H180', BARK, 4) +
    rect(66, 102, 114, 18, '#fef3c7', BARK, 1.6, 2) +
    path('M86,102 V120 M106,102 V120 M126,102 V120 M146,102 V120 M166,102 V120', BARK, 1.2) +
    rect(246, 36, 136, 114, '#f8fafc', SLATE, 2, 12, ' stroke-dasharray="6 4"') +
    same(314, 106, '?', RED, 38) +
    lab(200, 206, 'so hai cầu sao công bằng?', 'how compare both bridges?', BLUE),
    246
  );

  var figA3 = card(
    rect(20, 24, 210, 138, '#f8fafc', LINE, 2, 10) +
    oval(124, 72, 66, 32, '#cbd5e1', LINE, 1.6) + rect(116, 100, 16, 46, '#94a3b8', LINE, 1.6, 2) +
    path('M28,148 H222', '#64748b', 3) +
    rect(246, 36, 136, 114, '#f8fafc', SLATE, 2, 12, ' stroke-dasharray="6 4"') +
    same(314, 106, '?', RED, 38) +
    lab(200, 198, 'con nói gì và làm gì?', 'what do you say and do?', INK),
    238
  );

  var altStomach = q('Sơ đồ lá xanh non đi vào dạ dày nhiều ngăn màu hồng nhạt có chấm vi khuẩn tím lên men chất xơ.',
    'Diagram of young green leaves entering a light-pink multi-chamber stomach with purple bacteria fermenting fibre.');
  var altForest = q('Ba tán cây rừng xanh rộng khác loài nối liền nhau trên bán đảo Sơn Trà.',
    'Three wide green tree canopies of different species linked together on Son Tra Peninsula.');
  var altReal = q('Hai khung số thật: hơn 1 300 con ở Sơn Trà và ăn 57 loài cây với 65,5% bữa ăn là lá.',
    'Two real-number boxes: over 1,300 doucs at Son Tra and 57 plant species with 65.5% leaves.');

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
    id: 'b8-douc',
    version: 1,
    minutes: 30,
    summary: q('Bài mở rộng Sinh vật và môi trường: sao voọc chà vá ở Sơn Trà ăn toàn lá mà vẫn sống khoẻ?',
      'An Organisms & Environment extension: how does the Son Tra douc thrive on a diet of leaves?'),
    terms: [
      q('hệ sinh thái', 'ecosystem'),
      q('quần thể', 'population'),
      q('môi trường sống', 'habitat'),
      q('thích nghi', 'adaptation'),
      q('cộng sinh', 'symbiosis'),
      q('vi khuẩn', 'bacteria'),
      q('chất xơ', 'fibre'),
      q('hấp thụ', 'absorption')
    ],
    videos: [
      { kind: 'video', lang: 'vi', source: 'NATURE FILM', verified: '2027-01-01',
        title: q('Bảo tồn voọc chà vá chân nâu ở Sơn Trà', 'Protecting red-shanked doucs at Son Tra (in Vietnamese)'),
        url: 'https://www.youtube.com/watch?v=mB_3J5ONl3U' },
      { kind: 'video', lang: 'en', source: 'Vietnam Today', verified: '2027-01-01',
        title: q('Bảo tồn voọc ở bán đảo Sơn Trà (tiếng Anh)', 'Son Tra Peninsula douc langur conservation'),
        url: 'https://www.youtube.com/watch?v=YwAAyEznWaM' }
    ],
    steps: {
      hook: {
        scenario: q('Nhà con đi Đà Nẵng, chạy lên bán đảo Sơn Trà. Trên ngọn cây có bầy voọc chà vá chân nâu lông xám, ống chân nâu đỏ, mặt vàng, đuôi trắng dài cứ ngồi bứt lá nhai hoài.',
          'Your family drives up Son Tra Peninsula in Da Nang. In the treetops, grey red-shanked doucs with yellow faces and long white tails sit munching leaves.'),
        prompt: q('Mình ăn rau không thì mau đói, sao voọc ăn chủ yếu là lá cây mà sống khoẻ được?',
          'People get hungry quickly eating only greens, so how do doucs live well mainly on leaves?'),
        figure: { svg: figHook, alt: q('Con voọc chà vá lông xám, mặt vàng, chân nâu đỏ, đuôi trắng ngồi trên cành bên lá non, lá già và dấu hỏi.', 'Grey douc with yellow face, red-brown legs, and white tail perched by young and old leaves beside a question mark.') },
        options: [
          { text: q('Răng voọc rất cứng nên tự nghiền biến hết chất xơ lá thành thịt và mỡ', 'Douc teeth are so hard they crush all leaf fibre straight into fat') },
          { text: q('Dạ dày nhiều ngăn có vi khuẩn cộng sinh lên men chất xơ trong lá', 'A multi-chamber stomach hosts bacteria that ferment leaf fibre') },
          { text: q('Lá cây trên bán đảo Sơn Trà chứa sẵn rất nhiều đường và mỡ như thịt cá', 'Son Tra tree leaves naturally hold as much sugar and fat as meat') }
        ],
        answer: 1,
        reveal: q('Dịch tiêu hoá thú không tự phân giải chất xơ cellulose. Dạ dày voọc có nhiều ngăn chứa rất nhiều vi khuẩn lên men lá thành chất dinh dưỡng để cơ thể hấp thụ.',
          'Mammal juices cannot break down cellulose alone. A douc’s multi-chamber stomach hosts bacteria that ferment leaves into nutrients the body can absorb.')
      },
      explore: {
        intro: q('Tuyến đường mẫu mỗi sáng đếm 20 con ở trò 1 là tình huống giả sử. Con chọn một câu, đoán trước rồi mới thấy kết quả. Mỗi câu chỉ tính lần đoán đầu.',
          'The 20 doucs per morning trail in game 1 is a supposed model. Pick a case, guess first, then see the result. Only your first guess counts.'),
        widget: 'b8-douc/lab',
        tasks: [
          { id: 'b8sv-t1', auto: true, text: q('Mở Gặp voọc nhiều hay ít? Đoán đúng ngay lần đầu ở 4 câu.', 'Open See more doucs or fewer? Get 4 cases right on the first guess.') },
          { id: 'b8sv-t2', auto: true, text: q('Mở Ai đang làm việc này? Đoán đúng ngay lần đầu ở 4 câu.', 'Open Who is doing this job? Get 4 cases right on the first guess.') },
          { id: 'b8sv-t3', auto: false, text: q('Tự trả lời rồi đánh dấu: ở trò 1, thay đổi nào làm gặp voọc nhiều hơn, ít hơn hay gần như vẫn thế?', 'Answer for yourself, then tick: in game 1, which changes lead to more doucs, fewer, or about the same?') }
        ]
      },
      why: {
        blocks: [
          {
            type: 'chain',
            title: q('Bí quyết lấy dinh dưỡng từ lá cây của voọc', 'How doucs get nutrients from tree leaves'),
            items: [
              { svg: figStomach, alt: altStomach,
                text: q('Dạ dày voọc chia nhiều ngăn; **vi khuẩn** ở ngăn đầu lên men **chất xơ** lá để cơ thể **hấp thụ**.', 'A douc’s multi-chamber stomach holds **bacteria** that ferment leaf **fibre** for body **absorption**.') },
              { svg: figForest, alt: altForest,
                text: q('Đó là quan hệ **cộng sinh** cùng có lợi; voọc thích lá non và cần **môi trường sống** rừng rộng.', 'This is mutually helpful **symbiosis**; doucs prefer young leaves and need a wide forest **habitat**.') }
            ]
          },
          { type: 'callout', kind: 'myth', text: q('Voọc tự tiêu hoá lá nhờ răng khoẻ? Không: nhai chỉ làm lá nhỏ ra, vi khuẩn mới phân giải chất xơ.', 'Do strong teeth digest leaves alone? No: chewing only chops leaves; bacteria break down the fibre.') },
          {
            type: 'check',
            question: mc('b8sv-c1', 'explain',
              q('Giả sử trạm cứu hộ hết lá tươi, cho voọc ăn toàn chuối chín ngọt hai ngày. Voọc bị chướng bụng, còn khỉ vàng chuồng bên ăn y vậy lại không sao. Vì sao?',
                'Suppose a rescue centre runs out of leaves and feeds sweet ripe bananas for two days. The douc bloats while a macaque next door stays fine. Why?'),
              [
                [q('Chuối chín chứa chất độc mạnh mà loài khỉ vàng đã quen từ lâu còn voọc chưa quen', 'Ripe bananas hold a strong toxin that macaques grew used to while doucs never did'),
                  q('Nếu chuối chín có độc thì mình ăn vô có sao không?', 'If ripe bananas were toxic, what would happen when we eat them?')],
                [q('Răng voọc chỉ hợp với lá nên không nhai nát được miếng chuối chín mềm nhũn', 'Douc teeth only suit leaves so they cannot chew soft ripe banana pieces at all'),
                  q('Chuối chín mềm hơn lá cây rất nhiều; liệu voọc có gặp khó khăn khi nhai chuối không?', 'Ripe bananas are far softer than leaves; would chewing soft fruit be the real problem?')],
                [q('Vi khuẩn dạ dày voọc gặp quá nhiều đường lên men rất mau, sinh nhiều khí hơn khỉ vàng', 'Douc stomach bacteria ferment heavy sugar too fast, making excess gas unlike macaques'),
                  q('Dạ dày nhiều ngăn chứa vi khuẩn gặp nhiều đường sẽ lên men nhanh sinh khí làm chướng bụng.', 'Stomach bacteria ferment heavy sugar rapidly into gas, causing bloating that macaques avoid.'), true],
                [q('Chuối chín trơn tuột nên trôi thẳng xuống ruột, không dừng lại trong dạ dày để tiêu hoá như lá', 'Ripe bananas are slippery, so they slide straight to the gut without stopping in the stomach like leaves'),
                  q('Nếu chuối trôi thẳng qua dạ dày thì khí làm chướng bụng từ đâu ra?', 'If bananas slid straight past the stomach, where would the bloating gas come from?')]
              ],
              q('Dạ dày nhiều ngăn của voọc có rất nhiều vi khuẩn lên men. Gặp quá nhiều đường từ chuối chín, vi khuẩn lên men quá nhanh sinh nhiều khí gây chướng bụng, còn khỉ vàng không có ngăn này.',
                'A douc’s multi-chamber stomach holds fermenting bacteria. Heavy banana sugar ferments too fast into gas and causes bloating, whereas macaques lack that chamber.'),
              { svg: figC1, alt: q('Dạ dày nhiều ngăn màu hồng phía trên hai quả chuối vàng cạnh khung dấu hỏi.', 'Multi-chamber pink stomach above two yellow bananas beside a question mark box.') })
          },
          {
            type: 'chain',
            title: q('Hai con số thật về quần thể voọc ở Sơn Trà', 'Two real numbers on the Son Tra douc population'),
            items: [
              { svg: figRealNum, alt: altReal,
                text: q('Trung tâm GreenViet (2017): bán đảo Sơn Trà có hơn 1 300 con voọc; Sách đỏ IUCN xếp cực kì nguy cấp.', 'GreenViet (2017): Son Tra holds over 1,300 doucs; IUCN lists the species as Critically Endangered.') },
              { svg: figForest, alt: altForest,
                text: q('Scientific Reports (2018): voọc Sơn Trà ăn 57 loài cây, khoảng 65,5% bữa ăn là lá cây.', 'Scientific Reports (2018): Son Tra doucs eat 57 plant species, with about 65.5% leaves.') }
            ]
          },
          { type: 'callout', kind: 'myth', text: q('Vi khuẩn nào trong bụng cũng gây bệnh? Không: nhiều loài vi khuẩn giúp con vật lấy chất dinh dưỡng từ thức ăn.', 'Do all gut bacteria cause disease? No: many helpful species let animals unlock nutrients from food.') },
          {
            type: 'check',
            question: mc('b8sv-c2', 'real-world',
              q('Giả sử nhóm khoa học muốn biết voọc có chọn lá non nhiều hơn lá già không. Cách đếm nào chắc nhất?',
                'Suppose scientists want to know if doucs pick young leaves more than old leaves. Which count is clearest?'),
              [
                [q('Theo 10 con trên cây đủ lá non và lá già, mỗi con đếm 50 lần bứt lá, ghi non hay già', 'Follow 10 doucs on trees with both leaf types, count 50 picks each, log young or old'),
                  q('Quan sát 10 con trên cây có đủ cả hai loại lá và đếm 50 lần mỗi con giúp kiểm chứng chắc chắn.', 'Observing 10 doucs where both leaf types exist for 50 picks each gives reliable evidence.'), true],
                [q('Chọn những cây chỉ đang mọc toàn lá non rồi đứng đếm xem bầy voọc bứt bao nhiêu lá', 'Pick trees holding only young leaves and count how many leaves the doucs pick there'),
                  q('Trên cây chỉ có lá non, voọc không có lá già để chọn thì làm sao biết nó thích loại nào hơn?', 'If trees only have young leaves, how can you tell if doucs prefer them over old leaves?')],
                [q('Đếm số lá non và lá già rụng sẵn dưới gốc cây vào buổi chiều rồi đoán bầy voọc đã ăn gì', 'Count fallen young and old leaves beneath the tree trunk to guess what doucs ate'),
                  q('Lá rụng dưới gốc có thể do gió thổi hay lá tự già rụng chứ đâu chắc là voọc đã chọn ăn.', 'Fallen leaves under a tree may drop from wind or age rather than douc feeding choices.')],
                [q('Chỉ đứng theo dõi đúng 1 con voọc trong 5 phút buổi sáng rồi ghi ngay kết luận cho cả đàn', 'Watch just 1 single douc for 5 minutes one morning and draw conclusions for the troop'),
                  q('Theo dõi có 1 con trong 5 phút quá ít mẫu nên có đại diện cho thói quen của cả đàn không?', 'Is watching 1 douc for 5 minutes enough to represent the whole troop’s feeding habits?')]
              ],
              q('Muốn biết voọc thích lá non hay lá già, cần theo dõi nhiều con (10 con) trên cây có sẵn cả hai loại lá và ghi nhận lặp lại (50 lần mỗi con) mới chắc chắn.',
                'Testing preference fairly requires watching multiple doucs (10) on trees offering both leaf types and recording repeated picks (50 per douc).'),
              { svg: figC2, alt: q('Hai lá xanh non bên trái và hai lá xanh sẫm bên phải cạnh khung dấu hỏi.', 'Two pale-green young leaves on the left and two dark-green old leaves on the right beside a question mark.') })
          },
          { type: 'callout', kind: 'warning', text: q('Ngắm voọc thì đứng xa, nói nhỏ, đi với người lớn. Không cho ăn, không hú, không lắc cây, không đứng dưới lòng đường.',
            'Watch doucs from afar, speak softly, stay with adults. Never feed, shout, shake trees, or stand in the road.') }
        ]
      },
      summary: {
        figure: { svg: figSummary, alt: q('Tóm tắt: vi khuẩn lên men, cộng sinh có lợi, cần rừng rộng và ngắm từ xa nói nhỏ.', 'Summary: bacteria ferment, mutual help, wide forest needed, watch quietly.') },
        keyPoints: [
          { svg: figStomach, alt: altStomach, text: q('Dạ dày nhiều ngăn có vi khuẩn cộng sinh lên men chất xơ lá.', 'Multi-chamber stomach hosts symbiotic bacteria fermenting leaf fibre.') },
          { svg: figForest, alt: altForest, text: q('Voọc sống trên cây, ăn nhiều loài lá nên cần khu rừng rộng.', 'Doucs live in trees on diverse leaves, needing wide forests.') },
          { svg: figRealNum, alt: altReal, text: q('Sơn Trà có hơn 1 300 con; ăn 57 loài cây, 65,5% là lá.', 'Son Tra holds over 1,300 doucs eating 57 species, 65.5% leaves.') },
          { svg: figHook, alt: q('Đứng xa, nói nhỏ, đi cùng người lớn, không hú hay lắc cây.', 'Watch afar, speak softly with adults, never shout or shake trees.'), text: q('Ngắm voọc đứng xa, nói nhỏ, không cho ăn hay lắc cây.', 'Watch doucs afar, speak softly, never feed or shake trees.') }
        ],
        links: [
          { lesson: 'b8-ecosystem', note: q('Nối với bài Hệ sinh thái: voọc là sinh vật tiêu thụ lá cây và cần tán rừng liền mạch.', 'Links to Ecosystems: doucs are leaf-eating consumers depending on connected forest canopy.') },
          { lesson: 'b8-populations-communities', note: q('Nối với bài Quần thể và quần xã: voọc và vi khuẩn dạ dày có quan hệ cộng sinh cùng có lợi.', 'Links to Populations & communities: doucs and gut bacteria share a mutually helpful symbiosis.') }
        ]
      },
      practice: {
        questions: [
          mc('b8sv-p1', 'connect',
            q('Nối với bài Quần thể và quần xã: con vật nào dưới đây cũng nhờ vi khuẩn trong dạ dày giúp phân giải chất xơ?',
              'Link to Populations & communities: which animal below also relies on stomach bacteria to break down plant fibre?'),
            [
              [q('Con mèo nhà ăn cá và thịt chín mềm trong chén mỗi buổi tối', 'A house cat eating fish and soft cooked meat from a bowl each evening'),
                q('Cá và thịt có nhiều chất xơ thực vật cellulose như lá cỏ không?', 'Do fish and meat contain tough plant cellulose fibre like leaves and grass?')],
              [q('Con bò ngoài đồng gặm cỏ tươi nhiều chất xơ suốt cả buổi sáng', 'A cow in a pasture grazing fresh fibre-rich grass all morning'),
                q('Giống voọc, bò ăn cỏ nhiều chất xơ và nhờ vi khuẩn trong dạ dày nhiều ngăn lên men giúp tiêu hoá.', 'Like doucs, cows eat fibrous grass and rely on stomach bacteria to ferment cellulose.'), true],
              [q('Con rắn nước săn bắt rồi nuốt trọn cả con ếch ngoài bờ ruộng', 'A water snake hunting and swallowing a whole frog by the paddy bank'),
                q('Rắn là loài ăn thịt động vật; thức ăn của nó có cần vi khuẩn phân giải chất xơ lá không?', 'Snakes eat animal prey; does their diet require bacteria to ferment leaf fibre?')],
              [q('Con chim sâu nhảy chuyền cành tìm bắt sâu nhỏ trong vườn nhà', 'A tailorbird hopping through branches catching small insects in the garden'),
                q('Thức ăn chính của chim sâu là gì? Thứ đó có nhiều chất xơ không?', 'What does a tailorbird mostly eat? Is that food high in fibre?')]
            ],
            q('Con bò ăn cỏ nhiều chất xơ cellulose nên cũng có dạ dày nhiều ngăn chứa vi khuẩn cộng sinh giúp lên men phân giải chất xơ như voọc chà vá.',
              'Cows graze fibrous grass and also rely on symbiotic bacteria inside a multi-chamber stomach to ferment cellulose, just like doucs.'),
            { svg: figP1, alt: q('Hai khung trung tính tượng trưng các loài động vật cạnh khung dấu hỏi.', 'Two neutral boxes representing different animals beside a question mark box.') }),
          mc('b8sv-p2', 'find-error',
            q('Giả sử bạn Long thấy ảnh voọc rồi nói: “Bụng con voọc to tròn là do nó mập, dư mỡ vì ngồi ăn cả ngày.” Bạn Long nhầm ở đâu?',
              'Suppose Long sees a douc photo and says: “Its big round belly is fat from eating all day.” Where is Long wrong?'),
            [
              [q('Nhầm vì bụng voọc chỉ phồng to khi nó hít đầy không khí để chuyền xa giữa các cành', 'Wrong because doucs puff their bellies with air to leap farther between branches'),
                q('Lúc ngồi yên không chuyền cành thì bụng voọc có xẹp xuống không?', 'When a douc sits still without leaping, does its belly go flat?')],
              [q('Nhầm vì voọc uống rất nhiều nước suối dưới đất nên bụng lúc nào cũng căng tròn đầy nước', 'Wrong because doucs drink tons of stream water on the ground, keeping bellies full'),
                q('Voọc ít khi xuống đất. Vậy nó lấy nước chủ yếu từ đâu, có nhiều tới mức đó không?', 'Doucs rarely come down. Where does their water come from, and is there that much?')],
              [q('Nhầm vì voọc ăn no căng một bữa rồi nhịn mấy ngày, lúc chụp hình nó vừa ăn xong', 'Wrong because doucs stuff one big meal then fast for days, and this one had just eaten'),
                q('Nếu vậy thì mấy ngày nhịn ăn bụng voọc phải ra sao? Bạn Long nói voọc ăn vào lúc nào?', 'Then how should the belly look on fasting days? When does Long say doucs eat?')],
              [q('Nhầm vì bụng to do dạ dày nhiều ngăn chứa rất nhiều lá đang được vi khuẩn lên men chậm', 'Wrong: the belly is large because its multi-chamber stomach holds lots of fermenting leaves'),
                q('Lá ít dinh dưỡng và lên men lâu nên voọc ăn nhiều lá, khiến dạ dày nhiều ngăn luôn đầy lá.', 'Leaves are low-nutrient and ferment slowly, so the multi-chamber stomach stays packed with leaves.'), true]
            ],
            q('Bụng voọc to tròn không phải do mập dư mỡ mà vì dạ dày nhiều ngăn của nó luôn chứa một lượng lớn lá cây đang được vi khuẩn lên men từ từ.',
              'A douc’s round belly is not excess fat—its multi-chamber stomach stays full of large amounts of tree leaves slowly fermenting with bacteria.'),
            { svg: figP2, alt: q('Con voọc chà vá ngồi trên cành cây bên cạnh khung dấu hỏi.', 'A red-shanked douc perched on a tree branch beside a question mark box.') }),
          mc('b8sv-p3', 'what-if',
            q('Giả sử người ta mở một con đường rộng cắt đôi khu rừng, tán cây hai bên không còn chạm nhau. Bầy voọc dễ gặp chuyện gì?',
              'Suppose a wide road cuts a forest in half so tree canopies on both sides no longer touch. What will likely happen to the douc troop?'),
            [
              [q('Khó qua lại, mất bớt chỗ kiếm lá; con nào xuống đất băng đường thì dễ bị xe đụng', 'Harder to cross, fewer food trees; any douc crossing on the ground risks road traffic'),
                q('Voọc sống trên tán cây; tán rừng bị đứt đoạn làm thu hẹp chỗ kiếm lá và tăng nguy cơ tai nạn.', 'Doucs travel through canopy; breaking the canopy shrinks food range and raises traffic danger.'), true],
              [q('Kiếm ăn dễ hơn, vì đường trống nên voọc nhìn thấy cây nhiều lá từ xa rồi chạy thẳng qua', 'Feeding gets easier: doucs spot leafy trees across the road and run over'),
                q('Voọc quen đi lại ở đâu: trên tán cây hay dưới mặt đường có xe?', 'Where do doucs usually travel: in the canopy or on a road with traffic?')],
              [q('Bầy voọc chuyển ngay xuống ven đường ăn cỏ và ở luôn trên bãi đất trống không cần cây', 'The troop moves down beside the road to graze grass on bare ground without needing trees'),
                q('Voọc ăn lá của nhiều loài cây cao và sống cả đời trên cây; nó có bỏ rừng xuống bãi đất không?', 'Doucs live in tall trees eating dozens of tree species; would they switch to bare roadside ground?')],
              [q('Ăn no hơn trước, vì ven đường nhiều nắng nên cây ra lá non nhiều, khỏi phải đi đâu xa', 'Eating better than before, because sunny roadsides grow more young leaves, so no need to travel'),
                q('Voọc ăn lá của rất nhiều loài cây. Cây ven một bên đường có đủ các loài đó không?', 'Doucs eat leaves of many tree species. Would one roadside have them all?')]
            ],
            q('Voọc di chuyển chủ yếu trên tán cây để kiếm lá nhiều loài cây. Đường rộng cắt đứt tán rừng làm thu hẹp chỗ kiếm ăn và buộc voọc xuống đất dễ bị xe đụng.',
              'Doucs move across connected treetops to find diverse leaves. A wide road breaks the canopy, shrinks foraging space, and puts ground-crossing doucs in traffic danger.'),
            { svg: figP3, alt: q('Dải đường xám cắt ngang giữa hai vòm tán cây rừng xanh cạnh khung dấu hỏi.', 'A grey road cutting between two green forest canopies beside a question mark box.') }),
          {
            id: 'b8sv-p4', type: 'numeric', kind: 'compute',
            prompt: q('Giả sử nhóm khảo sát đếm được 52 con voọc trong một khoảnh rừng 2 km². Cả khu rừng rộng 40 km² và voọc phân bố đều. Ước lượng cả khu có bao nhiêu con?',
              'Suppose surveyors count 52 doucs in a 2 km² forest plot. The whole forest is 40 km² with even spread. About how many doucs live in the whole forest?'),
            figure: { svg: figP4, alt: q('Bốn ô số liệu: 52 con, mẫu 2 km², rừng 40 km², hỏi tổng số voọc cả khu.', 'Four tiles: 52 doucs, 2 km² plot, 40 km² forest, asking for total doucs.') },
            answer: 1040, tolerance: 0, unit: q('con', 'doucs'),
            commonErrors: [
              { value: 2080, feedback: q('Trong phép tính này, con coi 52 con ở trong mấy km²? Đề cho mấy km²?', 'In this calculation, how many km² hold the 52 doucs? What does the question say?') },
              { value: 26, feedback: q('Con số này là cho 1 km² hay cho cả khu rừng?', 'Is this number for 1 km² or for the whole forest?') },
              { value: 104, feedback: q('Con vừa nhân số con với diện tích khoảnh đã đếm. Tích đó có nghĩa gì không?', 'You multiplied the count by the area already surveyed. Does that product mean anything?') }
            ],
            wrongFeedback: q('Khoảnh đã đếm chỉ là một phần nhỏ của rừng. Mỗi km² có chừng mấy con?', 'The surveyed patch is only a small part. About how many doucs live in each km²?'),
            hint: q('Con thử vẽ khu rừng thành nhiều khoảnh giống khoảnh đã đếm: có tất cả mấy khoảnh?', 'Draw the forest as many patches like the one surveyed: how many patches are there?'),
            explain: q('Mật độ trung bình: 52 ÷ 2 = 26 con mỗi km². Ước lượng cả khu rừng 40 km² có 26 × 40 = 1 040 con voọc.',
              'Average density: 52 ÷ 2 = 26 doucs per km². Across 40 km², the estimate is 26 × 40 = 1,040 doucs.')
          },
          {
            id: 'b8sv-p5', type: 'order', kind: 'explain',
            prompt: q('Sắp xếp 5 chặng lấy chất dinh dưỡng từ lá cây của voọc theo đúng thứ tự xảy ra.',
              'Put these 5 stages of how a douc gets nutrients from leaves in the right order.'),
            figure: { svg: figP5, alt: q('Năm ô số trống đánh số 1, 2, 3, 4, 5 nối với nhau bằng mũi tên.', 'Five empty numbered boxes 1, 2, 3, 4, 5 joined by arrows.') },
            items: [
              { text: q('Voọc bứt lá non trên cành cây', 'The douc picks young leaves off the branch') },
              { text: q('Răng nhai lá thành nhiều miếng nhỏ', 'Teeth chew the leaves into small pieces') },
              { text: q('Lá xuống ngăn đầu của dạ dày', 'Leaves enter the first stomach chamber') },
              { text: q('Vi khuẩn lên men chất xơ trong lá', 'Bacteria ferment the leaf fibre') },
              { text: q('Ruột non hấp thụ chất dinh dưỡng', 'The small intestine absorbs the nutrients') }
            ],
            wrongFeedback: q('Chưa đúng trình tự. Con tìm xem chặng nào phải xảy ra rồi thì chặng kia mới bắt đầu được?', 'Not the right order yet. Which stage must happen before another can begin?'),
            hint: q('Thử lấy từng cặp thẻ mà hỏi: việc nào là nguyên nhân, việc nào là kết quả?', 'Take the cards in pairs and ask: which one is the cause and which is the result?'),
            explain: q('Voọc bứt lá non, răng nhai nhỏ rồi lá xuống ngăn đầu dạ dày để vi khuẩn lên men chất xơ, cuối cùng ruột non hấp thụ chất dinh dưỡng.',
              'The douc picks young leaves, teeth chew them, leaves reach the first stomach chamber where bacteria ferment fibre, and the small intestine absorbs nutrients.')
          },
          mc('b8sv-p6', 'real-world',
            q('Bốn chỗ giả sử trên đường núi: qua 5 tới 60 lần/tháng, hở 8 tới 45 m. Đội cần cầu dài nhiều nhất 20 m ở chỗ qua ít nhất 30 lần. Chọn chỗ nào?',
              'Four supposed road sites: 5 to 60 crossings/month, canopy gaps 8 to 45 m. Team can span at most 20 m where doucs cross at least 30 times. Which site?'),
            [
              [q('Chỗ A, vì voọc băng qua nhiều nhất bảng tới 60 lần mỗi tháng', 'Site A, because doucs cross most often in the table at 60 times'),
                q('Chỗ A có 60 lần băng qua, nhưng khoảng hở 45 m có vừa sợi dây dài nhiều nhất 20 m không?', 'Site A has 60 crossings, yet does a 45 m gap fit a 20 m maximum rope bridge?')],
              [q('Chỗ B, vì khoảng hở giữa hai tán cây ngắn nhất bảng chỉ 8 m', 'Site B, because the canopy gap is shortest in the table at 8 m'),
                q('Chỗ B chỉ hở 8 m, nhưng 5 lần băng qua mỗi tháng có đạt ít nhất 30 lần không?', 'Site B has an 8 m gap, yet do 5 monthly crossings reach at least 30?')],
              [q('Chỗ C, vì voọc băng qua 40 lần mỗi tháng và khoảng hở là 15 m', 'Site C, with 40 monthly crossings and a 15 m canopy gap'),
                q('Cả hai yêu cầu đều đạt: voọc qua hơn 30 lần và khoảng hở chưa tới 20 m.', 'Both needs are met: more than 30 crossings and a gap shorter than 20 m.'), true],
              [q('Chỗ D, vì cả 20 lần băng qua và khoảng hở 25 m đều nằm ở giữa bảng', 'Site D, because both 20 crossings and 25 m gap sit in the middle'),
                q('So 20 với 30 lần và 25 với 20 m: chỗ D có đạt yêu cầu cột nào không?', 'Compare 20 against 30 crossings and 25 against 20 m: does Site D pass either?')]
            ],
            q('Chỗ A hở quá rộng (45 m), chỗ B quá ít lượt (5 lần), chỗ D trượt cả hai (20 lần; 25 m). Chỉ chỗ C (40 lần; 15 m) đạt cả hai mức.',
              'Site A is too wide (45 m), Site B has too few crossings (5), and Site D misses both (20 crossings, 25 m). Only Site C (40 crossings, 15 m) meets both.'),
            { svg: figP6, alt: q('Bảng bốn chỗ giả sử A, B, C, D với số lần băng qua mỗi tháng và khoảng hở tán cây.', 'Table of four supposed road sites A, B, C, D with monthly crossings and canopy gaps.') })
        ]
      },
      apply: {
        intro: q('Hai tình huống giả sử về khảo sát bảo tồn voọc và một tình huống ứng xử thực tế khi ngắm voọc.',
          'Two supposed douc conservation survey scenarios and one real-life wildlife-watching situation.'),
        questions: [
          mc('b8sv-a1', 'real-world',
            q('Giả sử hai sườn núi có cây giống nhau; sườn trái ngày nào cũng gặp voọc, sườn phải vắng hẳn từ hôm có quán mở loa lớn cả ngày. Nghi gì và kiểm sao?',
              'Suppose two identical forested slopes differ: doucs appear daily on the left, but vanished on the right since a cafe played loud speakers all day. Suspect what and test how?'),
            [
              [q('Nghi sườn phải hết lá non vì nắng gắt; đứng dưới chân núi chụp 1 tấm ảnh tán cây rồi kết luận luôn', 'Suspect the right slope ran out of young leaves; snap 1 photo from the road and conclude at once'),
                q('Cây hai sườn có khác nhau không? Một tấm ảnh có cho biết vì sao mới vắng gần đây không?', 'Do the trees differ between slopes? Can one photo show why doucs left only recently?')],
              [q('Nghi voọc sườn phải dời qua sườn trái vì bên đó đông bạn hơn; đếm thêm một buổi ở sườn trái rồi kết luận', 'Suspect doucs moved left to join more friends; count the left slope for one more morning and conclude'),
                q('Sao trước đây chúng không dời, mà đúng lúc này mới dời? Chuyện gì vừa đổi?', 'Why did they not move earlier, but only now? What has just changed?')],
              [q('Nghi sườn phải thiếu nước uống; đặt xô nước ngọt sát lề đường để dụ bầy voọc xuống uống rồi đếm', 'Suspect the right slope lacks water; leave sweet drinks by the roadside to lure doucs down to count'),
                q('Đặt nước sát lề đường thì voọc có an toàn không? Trước đây sườn phải có thiếu nước không?', 'Is water by the roadside safe for doucs? Was the right slope short of water before?')],
              [q('Nghi tiếng loa làm voọc tránh đi; ban quản lí cho quán tắt loa 4 tuần rồi mở lại 4 tuần, đếm cùng giờ', 'Suspect speaker noise drove doucs off; managers pause speakers 4 weeks then resume 4 weeks, counting at set times'),
                q('So sánh số voọc khi tắt loa 4 tuần và mở lại 4 tuần cùng giờ, cùng người đếm sẽ kiểm rõ nguyên nhân.', 'Comparing counts across 4 quiet weeks and 4 loud weeks at the same hours tests noise clearly.'), true]
            ],
            q('Tiếng loa lớn cả ngày dễ làm bầy voọc hoảng và tránh đi. Ban quản lí cho quán tắt loa 4 tuần rồi mở lại 4 tuần, đếm voọc cùng giờ và cùng người đếm để kiểm chứng.',
              'Loud all-day speakers likely drove doucs away. Managers turn speakers off for 4 weeks then back on for 4 weeks, counting at the same times with the same observer.'),
            { svg: figA1, alt: q('Hai sườn cây giống nhau: bên trái có voọc, bên phải có thùng loa xám vắng bóng voọc, kèm dấu hỏi.', 'Two identical tree slopes: douc on the left, grey loudspeaker with no doucs on the right, beside a question mark.') }),
          mc('b8sv-a2', 'real-world',
            q('Giả sử đội bảo tồn muốn biết voọc thích cầu dây thừng hay cầu lưới hơn. So sao cho công bằng?',
              'Suppose conservationists want to know whether doucs prefer rope bridges or net bridges. How test fairly?'),
            [
              [q('Bắc cầu dây thừng ở chỗ voọc hay qua và bắc cầu lưới ở góc rừng vắng rồi đếm trong 1 tuần', 'Hang the rope bridge at a busy crossing and the net bridge at a quiet corner, counting for 1 week'),
                q('Hai vị trí có lượng voọc qua lại vốn khác hẳn nhau thì so hai loại cầu có công bằng không?', 'Putting the two bridges at busy versus quiet spots mixes location with bridge preference.')],
              [q('Chọn 5 chỗ, mỗi chỗ bắc 1 cầu thừng cạnh 1 cầu lưới, cùng dài, cùng cao; máy ảnh tự chụp đếm 60 ngày', 'At 5 sites, hang 1 rope beside 1 net bridge, same length and height; camera traps count for 60 days'),
                q('Đặt cặp cầu cùng dài, cùng cao cạnh nhau ở 5 chỗ và đếm bằng máy ảnh tự chụp trong 60 ngày mới công bằng.', 'Pairing same-length, same-height bridges at 5 sites with camera traps for 60 days is fair.'), true],
              [q('Bắc 1 cầu dây thừng cao 15 m và 1 cầu lưới sát mặt đường cao 4 m rồi đứng nhìn 1 buổi sáng', 'Hang 1 rope bridge 15 m high and 1 net bridge 4 m low near the road, watching one morning'),
                q('Hai cầu khác nhau mấy thứ? Nhìn một buổi sáng đã đủ chưa?', 'In how many ways do the two bridges differ? Is one morning enough?')],
              [q('Treo trái chuối trên cầu lưới để dụ voọc đi qua trước, còn cầu dây thừng để trống rồi đếm số lượt', 'Hang bananas on the net bridge to attract doucs while leaving the rope bridge bare, then count'),
                q('Voọc chọn cầu lưới vì cái cầu hay vì trái chuối? Có nên cho voọc hoang dã ăn không?', 'Would doucs choose the net for the bridge or for the banana? Should wild doucs be fed?')]
            ],
            q('Đặt cặp 1 cầu dây thừng cạnh 1 cầu lưới cùng dài, cùng cao tại 5 chỗ và dùng máy ảnh tự chụp đếm trong 60 ngày giúp giữ giống mọi điều kiện ngoài kiểu cầu.',
              'Pairing 1 rope bridge beside 1 net bridge of identical length and height across 5 sites using camera traps for 60 days isolates bridge type fairly.'),
            { svg: figA2, alt: q('Hai tán cây nối bởi một dây thừng phía trên và một cầu lưới phía dưới cạnh khung dấu hỏi.', 'Two tree canopies joined by a rope bridge above and a net bridge below beside a question mark box.') }),
          {
            id: 'b8sv-a3', type: 'open', kind: 'explain',
            prompt: q('Cả nhà dừng xe ngắm voọc ở Sơn Trà, em nhỏ tính hú thật to và lắc cây cho bầy voọc chạy để quay phim. Con nói gì và làm gì?',
              'Your family stops to watch doucs at Son Tra; your little sibling wants to shout loudly and shake the tree so they run for a video. What do you say and do?'),
            figure: { svg: figA3, alt: q('Tán cây trung tính màu xám bên lề đường cạnh khung dấu hỏi.', 'A neutral-grey tree canopy beside a road edge next to a question mark box.') },
            points: [
              q('Giữ tay em lại ngay và nhắc em nói nhỏ, không hú, không lắc cây.', 'Hold your sibling’s hand back right away; whisper, no shouting or shaking.'),
              q('Nói voọc hoảng dễ rớt con non hoặc chạy xuống lòng đường nguy hiểm.', 'Explain scared doucs may drop babies or flee onto the dangerous road.'),
              q('Rủ em đứng sát người lớn bên lề an toàn, dùng ống nhòm ngắm từ xa.', 'Stay close to adults on the safe shoulder and watch calmly with binoculars.')
            ],
            model: q('Em khoan đã, nói nhỏ thôi, đừng hú cũng đừng lắc cây nha! Mình làm ồn là bầy voọc hoảng loạn, có thể làm rớt voọc con hoặc chạy xuống đường xe rất nguy hiểm. Tụi mình đứng sát ba mẹ bên lề an toàn, dùng ống nhòm ngắm tụi nó ăn lá tự nhiên còn đẹp hơn.',
              'Hold on—whisper, do not shout or shake the tree! Loud noise panics the doucs; they could drop their babies or bolt onto the busy road. Let us stay right beside our parents on the safe shoulder and use binoculars to watch them eat leaves calmly.'),
            explain: q('Câu trả lời tốt giữ em lại kịp lúc, nêu nguy cơ voọc hoảng rớt con non hoặc chạy xuống đường, rồi rủ em đứng sát người lớn bên lề an toàn ngắm bằng ống nhòm.',
              'A strong answer stops the sibling gently, explains panic risks to babies and road safety, and suggests staying with adults on the safe shoulder using binoculars.')
          }
        ],
        mission: q('Nhiệm vụ ở nhà: chọn một cây trong sân hay công viên, đi cùng người lớn; chỉ nhìn, không bứt lá trên cây; lượm 5 lá non và 5 lá già đã rụng (hoặc xin 2 lá rau non, 2 lá rau già trong bếp); xé đôi từng lá, ghi lá nào dai, lá nào thấy nhiều sợi; kẻ bảng; viết 2 câu: lá non khác lá già chỗ nào, và vì sao voọc chọn lá non; xong rửa tay bằng xà bông.',
          'At-home task: pick a tree in a yard or park with an adult; look only, never pick live leaves; gather 5 fallen young and 5 fallen old leaves (or ask for 2 young and 2 old kitchen greens); tear each in half, noting which feels tougher or more fibrous in a table; write 2 sentences: how young and old leaves differ, and why doucs pick young leaves; wash hands with soap after.')
      },
      review: {
        cards: [
          { id: 'b8sv-r1', front: q('Vì sao voọc chà vá ăn chủ yếu là lá cây mà vẫn lấy được chất dinh dưỡng?', 'How do red-shanked doucs get nutrients from a mostly leaf diet?'),
            back: q('Dạ dày voọc chia nhiều ngăn có rất nhiều vi khuẩn lên men chất xơ cellulose thành chất cơ thể hấp thụ được.', 'Their multi-chamber stomach hosts bacteria that ferment tough cellulose into absorbable nutrients.') },
          { id: 'b8sv-r2', front: q('Quan hệ giữa voọc chà vá và vi khuẩn trong dạ dày gọi là gì?', 'What is the relationship between doucs and their stomach bacteria called?'),
            back: q('Quan hệ cộng sinh: voọc cho vi khuẩn chỗ ở và lá, vi khuẩn giúp voọc phân giải chất xơ lấy dinh dưỡng.', 'Symbiosis: the douc provides shelter and leaves, while bacteria break down fibre into nutrients.') },
          { id: 'b8sv-r3', front: q('Vì sao voọc cần một khu rừng rộng, nhiều loài cây và hay chọn lá non?', 'Why do doucs need wide diverse forests and prefer young leaves?'),
            back: q('Lá non mềm và ít chất xơ hơn; voọc ăn lá của nhiều loài cây khác nhau và sống gần như cả đời trên cây.', 'Young leaves are softer with less fibre; doucs live in trees and eat leaves from dozens of tree species.') },
          { id: 'b8sv-r4', front: q('Hai con số thật về quần thể voọc ở Sơn Trà là gì?', 'What are two real numbers on Son Tra doucs?'),
            back: q('GreenViet (2017): hơn 1 300 con ở Sơn Trà; Scientific Reports (2018): ăn 57 loài cây, khoảng 65,5% là lá.', 'GreenViet (2017): over 1,300 doucs at Son Tra; Scientific Reports (2018): 57 plant species, ~65.5% leaves.') },
          { id: 'b8sv-r5', front: q('Cần giữ nguyên tắc an toàn và bảo tồn nào khi ngắm voọc ngoài tự nhiên?', 'What safety and conservation rule applies when watching doucs?'),
            back: q('Đứng xa, nói nhỏ, đi với người lớn; không cho ăn, không hú, không lắc cây và không đứng dưới lòng đường.', 'Stay afar, speak softly with adults; never feed, shout, shake trees, or stand in the roadway.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
