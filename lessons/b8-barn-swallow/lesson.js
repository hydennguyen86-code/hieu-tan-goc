/* Lesson: b8-barn-swallow — Chim én hoang dã: sao cứ chọn mái nhà có người để nuôi con? /
 * The wild swallow: why raise chicks under a roof full of people?:
 * cảnh thật: đầu xuân con về quê ngoại; dưới mái hiên có cái tổ nhỏ như nửa cái chén dính trên
 * tường, hai con chim đuôi chẻ đôi bay ra bay vô suốt ngày mặc cho cả nhà đi lại bên dưới; chim
 * én (én nhà) ăn côn trùng bắt ngay lúc bay; xưa tổ tiên dùng vách đá, hốc đá có mái che; mái
 * hiên, gầm cầu, nhà kho giống vách đá có mái che sẵn, tường cao có mái trên giúp nhiều con săn
 * trứng khó leo tới; hai vợ chồng én tha từng viên bùn nhỏ bằng mỏ đắp tổ; chim non nở ra cha mẹ
 * tha mồi suốt khoảng ba tuần; số thật: 750 tới 1 400 viên bùn mỗi tổ (Birds of the World 2020),
 * trung bình ~385 chuyến mang mồi ban ngày lúc chim non ăn nhiều nhất (Kim và Oh 2017, Gwangju).
 * Mở rộng phần Môi trường, Nhân tố sinh thái và Hệ sinh thái (KHTN 8).
 *
 * Kĩ năng đo:
 * - b8-en-why: b8en-c1 b8en-p1 b8en-p2 b8en-p3 b8en-a1
 * - b8-en-act: b8en-c2 b8en-p4 b8en-p5 b8en-p6 b8en-a2 b8en-a3
 *
 * Nguồn tham khảo (đọc ngày 2026-12-31; các mục ghi [trích] chỉ đọc đoạn trích đã kiểm chứng):
 * - Birds of the World, mục sinh sản của én nhà, 2020,
 *   https://birdsoftheworld.org/bow/species/barswa/cur/breeding [trích]:
 *   tổ có 750 tới 1 400 viên bùn; bốn chặng: gờ bùn, vách chén, lót cỏ, lót lông; tổ dưới chỗ nhô ra che phía trên.
 * - Kim và Oh, tạp chí Môi trường và Sinh thái Hàn Quốc, 2017,
 *   http://www.envecojournal.org/journal/article.php?code=52224 [trích]:
 *   ở Gwangju, mang mồi 385,2 ± 66,9 chuyến mỗi tổ trong ban ngày (~32 chuyến/giờ); nuôi con trong tổ ~23 ngày.
 * - Teglhøj, Bird Study, 2018, https://www.tandfonline.com/doi/full/10.1080/00063657.2018.1516192 [trích]:
 *   chỗ lấy bùn càng xa thì xây càng lâu; đôi phải xây tổ mới đẻ trễ hơn khoảng 7 tới 9 ngày.
 * - Quan Sát Thế Giới, https://www.youtube.com/watch?v=c4hpSO3rHLE [đọc trọn lời thoại, VI, xác minh 2027-01-01]:
 *   mái hiên che mưa, bùn, én ăn côn trùng; không dùng phần điềm lành, nhà giàu hay số sai.
 * - Wondertainment World, https://www.youtube.com/watch?v=n6_hxmlylaY [đọc trọn lời thoại, EN, xác minh 2027-01-01]:
 *   các loài én dùng bùn, nhà và cầu như vách đá có sẵn; không dùng phần tiến hoá.
 *
 * Quy ước số liệu: xóm mẫu 60 chim non và 6 ca trò 1, 10 tổ mái rộng vs 10 tổ mái hẹp ở b8en-c2,
 * 30 chuyến/giờ × 12 giờ × 15 con ở b8en-p4, bảng 4 mái hiên A–D (50–900 m; 10–60 cm) ở b8en-p6,
 * hai xóm trái/phải ở b8en-a1 và 10 viên bùn trộn/không trộn rơm ở b8en-a2 đều là giả sử (ghi rõ trên màn hình). */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card, D = KL.widgets['b8-barn-swallow/lab'].model.draw;
  var path = D.path, rect = D.rect, dot = D.dot, poly = D.poly,
    eaveWall = D.eaveWall, swallow = D.swallow, insect = D.insect, chicks = D.chicks;

  var INK = '#0f172a', ROOF = '#92400e', ROOF_S = '#78350f', WALL = '#fef3c7', WALL_S = '#d97706',
    NEST = '#78350f', NEST_S = '#451a03', BIRD = '#1e3a8a', BEAK = '#facc15',
    BORDER = '#64748b', RED = '#dc2626', GREEN = '#15803d', AMBER = '#d97706',
    BLUE = '#1d4ed8', BG = '#f8fafc', LINE = '#334155', SKY = '#e0f2fe';

  function nbVi(s) {
    return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')
      .replace(/(\d) (cm|m|con|viên|chuyến|giờ|ngày|tuần|tổ|hạt|câu|lần)(?![a-zà-ỹ])/g, '$1\u00a0$2');
  }
  function nbEn(s) {
    return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')
      .replace(/(\d) (cm|m|insects?|pellets?|trips?|hours?|days?|weeks?|nests?|beans?|cases?|times?|chicks?)(?![a-z])/g, '$1\u00a0$2');
  }
  function q(vi, en) { return { vi: nbVi(vi), en: nbEn(en) }; }
  function lab(x, y, vi, en, fill, anchor) {
    return S.t(x, y, nbVi(vi), nbEn(en), { size: 22, weight: 700, fill: fill || INK, anchor: anchor });
  }
  function same(x, y, s, fill, size) {
    var v = nbVi(s);
    return S.t(x, y, v, v, { size: size || 22, weight: 800, fill: fill || INK });
  }
  function go(x1, y1, x2, y2, c, w) { return S.arrow(x1, y1, x2, y2, c || BORDER, w || 4); }

  /* ---------- hook figure: mud cup nest under eave + swallow + ? ---------- */
  var figHook = card(
    rect(16, 20, 178, 146, BG, BORDER, 1.8, 10) +
    eaveWall(28, 34, 146, 118, 126, true) +
    swallow(144, 96, -1) +
    go(198, 94, 224, 94, BORDER, 4) +
    rect(232, 28, 152, 130, BG, BORDER, 2, 12, ' stroke-dasharray="6 4"') +
    same(308, 108, '?', RED, 40) +
    lab(105, 202, 'dưới mái hiên', 'under eaves', ROOF) +
    lab(308, 202, 'sao ở đây?', 'why houses?', RED),
    242
  );

  /* ---------- learning part 1: cliff -> eave, mud pellets, feeding chicks ---------- */
  var figCliff = card(
    rect(16, 22, 168, 146, BG, BORDER, 1.8, 10) +
    poly('28,154 28,44 134,44 120,66 78,72 78,154', '#94a3b8', LINE, 1.8) +
    dot(90, 82, 8, NEST, NEST_S, 1.5) +
    path('M200,18 V172', '#cbd5e1', 2) +
    rect(216, 22, 168, 146, BG, BORDER, 1.8, 10) +
    eaveWall(228, 40, 140, 114, 116, true) +
    lab(100, 212, 'xưa: vách đá', 'old: cliffs', LINE) +
    lab(300, 212, 'nay: mái hiên', 'now: eaves', ROOF),
    252
  );

  var figMud = card(
    rect(16, 22, 368, 146, BG, BORDER, 1.8, 10) +
    eaveWall(40, 36, 150, 118, 116, true) +
    swallow(256, 86, -1) +
    dot(236, 86, 4.5, NEST, NEST_S, 1.2) +
    path('M180,82 Q204,70 226,82', BORDER, 2.4, ' stroke-dasharray="5 4"') +
    lab(200, 212, 'tha từng viên bùn đắp tổ', 'builds with mud pellets', NEST),
    252
  );

  var figFeed = card(
    rect(16, 22, 368, 146, BG, BORDER, 1.8, 10) +
    eaveWall(40, 36, 146, 118, 116, true) +
    chicks(94, 68) +
    swallow(254, 72, -1) +
    insect(320, 62) + insect(338, 78) +
    path('M184,72 Q212,62 234,72', BORDER, 2.4, ' stroke-dasharray="5 4"') +
    lab(200, 212, 'bắt côn trùng nuôi chim non', 'catches insects for chicks', BIRD),
    252
  );

  /* ---------- learning part 2: real numbers (750-1 400 pellets, ~385 trips/day) ---------- */
  /* figRealNum: box 1 y=62 h=58 text y=86; box 2 y=132 h=58 text y=154; height 208 */
  var figRealNum = card(
    lab(200, 32, 'Số đo ngoài đời', 'Real measurements', BLUE) +
    rect(14, 62, 372, 58, '#fef3c7', WALL_S, 2, 10) +
    lab(200, 86, 'Mỗi tổ: 750–1 400 viên bùn', 'One nest: 750–1 400 pellets', ROOF) +
    rect(14, 132, 372, 58, '#e0f2fe', '#0284c7', 2, 10) +
    lab(200, 154, 'Nuôi con: ~385 chuyến/ngày', 'Feeding: ~385 trips/day', BLUE),
    208
  );

  var figHigh = card(
    rect(16, 22, 368, 146, BG, BORDER, 1.8, 10) +
    eaveWall(44, 34, 170, 122, 138, true) +
    path('M240,38 V152 M232,38 H248 M232,152 H248', LINE, 2.2) +
    lab(314, 100, 'tường cao', 'high wall', ROOF) +
    lab(200, 212, 'cao và có mái che phía trên', 'high up under a roof', ROOF),
    252
  );

  /* ---------- summary map ---------- */
  var figSummary = card(
    rect(16, 18, 168, 108, BG, BORDER, 1.8, 10) +
    eaveWall(28, 30, 130, 86, 104, true) +
    rect(216, 18, 168, 108, BG, BORDER, 1.8, 10) +
    swallow(278, 72, 1) + insect(328, 60) + insect(344, 78) +
    path('M200,138 V264', '#cbd5e1', 2) +
    lab(100, 168, 'như vách đá', 'like cliffs', ROOF) +
    lab(300, 168, 'ăn côn trùng', 'eats insects', BIRD) +
    same(100, 228, '750–1 400', AMBER) +
    lab(300, 228, '~385 chuyến', '~385 trips', BLUE),
    274
  );

  /* ---------- question figures (NEUTRAL, ONE ? at end) ---------- */
  /* figC1: dry concrete yard under eave + swallow leaving + ? */
  var figC1 = card(
    rect(16, 22, 214, 144, BG, BORDER, 1.8, 10) +
    eaveWall(28, 36, 110, 96, 86, false) +
    rect(28, 132, 190, 22, '#cbd5e1', LINE, 1.6, 2) +
    swallow(168, 74, 1) +
    rect(246, 36, 136, 114, BG, BORDER, 2, 12, ' stroke-dasharray="6 4"') +
    same(314, 106, '?', RED, 38) +
    lab(200, 208, 'sao đôi én lại bỏ đi?', 'why did the pair leave?', BLUE),
    248
  );

  /* figC2: wide eave vs narrow eave + ? */
  var figC2 = card(
    rect(16, 22, 214, 106, BG, BORDER, 1.8, 10) +
    eaveWall(26, 34, 88, 84, 82, true) +
    eaveWall(128, 34, 88, 84, 48, true) +
    lab(70, 154, 'rộng', 'wide', BLUE) +
    lab(172, 154, 'hẹp', 'narrow', AMBER) +
    rect(246, 22, 136, 106, BG, BORDER, 2, 12, ' stroke-dasharray="6 4"') +
    same(314, 88, '?', RED, 38) +
    lab(200, 208, 'cách theo dõi nào chắc?', 'which study is best?', BLUE),
    248
  );

  /* figP1 (connect): nest with rain, wind, cat, flies + ? */
  var figP1 = card(
    rect(16, 22, 214, 144, BG, BORDER, 1.8, 10) +
    eaveWall(28, 34, 96, 86, 78, true) +
    path('M138,44 L130,60 M154,44 L146,60 M170,44 L162,60', '#0284c7', 2.4) +
    insect(192, 56) + insect(206, 68) +
    dot(176, 132, 11, '#cbd5e1', LINE, 1.6) +
    rect(246, 36, 136, 114, BG, BORDER, 2, 12, ' stroke-dasharray="6 4"') +
    same(314, 106, '?', RED, 38) +
    lab(200, 208, 'xếp nhóm nhân tố nào?', 'which grouping fits?', BLUE),
    248
  );

  /* figP2 (find-error): artificial nest under eave in empty sky + ? */
  var figP2 = card(
    rect(16, 22, 214, 144, BG, BORDER, 1.8, 10) +
    rect(28, 34, 190, 116, SKY, '#0284c7', 1.4, 4) +
    eaveWall(34, 42, 110, 96, 88, true) +
    rect(246, 36, 136, 114, BG, BORDER, 2, 12, ' stroke-dasharray="6 4"') +
    same(314, 106, '?', RED, 38) +
    lab(200, 208, 'treo tổ giả có đủ không?', 'are fake nests enough?', RED),
    248
  );

  /* figP3 (what-if): bare wall under eave where old nest was removed + ? */
  var figP3 = card(
    rect(16, 22, 214, 144, BG, BORDER, 1.8, 10) +
    eaveWall(32, 36, 110, 108, 92, false) +
    swallow(168, 86, -1) +
    rect(246, 36, 136, 114, BG, BORDER, 2, 12, ' stroke-dasharray="6 4"') +
    same(314, 106, '?', RED, 38) +
    lab(200, 208, 'đắp lại từ đầu thì sao?', 'rebuilding means what?', RED),
    248
  );

  /* figP4 (numeric): 30 trips/h, 12 h/day, 15 insects/trip -> ? insects, ZERO answers/intermediates */
  var figP4 = card(
    rect(8, 18, 120, 66, '#e0f2fe', '#0284c7', 2, 10) +
    lab(68, 46, '30/giờ', '30/hr', BLUE) +
    rect(140, 18, 120, 66, '#fef3c7', WALL_S, 2, 10) +
    lab(200, 46, '12 giờ', '12 hrs', AMBER) +
    rect(272, 18, 120, 66, '#dcfce7', GREEN, 2, 10) +
    lab(332, 46, '15 con', '15 each', GREEN) +
    rect(104, 100, 192, 64, BG, BORDER, 2, 10, ' stroke-dasharray="6 4"') +
    lab(200, 128, '? con', '? insects', RED) +
    lab(200, 204, 'một ngày ăn bao nhiêu con?', 'how many insects a day?', RED),
    242
  );

  /* figP5 (order): ONLY five empty numbered boxes joined by arrows */
  var figP5 = (function () {
    var xs = [44, 122, 200, 278, 356];
    var s = '';
    xs.forEach(function (cx, i) {
      s += rect(cx - 27, 74, 54, 62, '#dbeafe', BLUE, 2.5, 10) + same(cx, 114, String(i + 1), BLUE, 26);
      if (i < 4) s += go(cx + 30, 105, xs[i + 1] - 30, 105, LINE, 3.5);
    });
    return card(s, 176);
  })();

  /* figP6 (table): 4 supposed eaves A-D, ALL rows neutral white */
  var figP6 = (function () {
    var rows = [
      ['A', '50', '50 m', '10', '10 cm'],
      ['B', '900', '900 m', '60', '60 cm'],
      ['C', '120', '120 m', '50', '50 cm'],
      ['D', '700', '700 m', '15', '15 cm']
    ];
    var s = lab(52, 28, 'Mái', 'Eave', INK) +
      lab(176, 28, 'Cách bùn', 'To mud', BLUE) +
      lab(318, 28, 'Mái nhô', 'Overhang', ROOF) +
      path('M4,62 H396', BORDER, 2);
    rows.forEach(function (r, i) {
      var y0 = 66 + 64 * i;
      s += rect(4, y0, 392, 60, '#ffffff', '#94a3b8', 1.4, 6,
        ' class="trow" data-eave="' + r[0] + '" data-mud="' + r[1] + '" data-over="' + r[3] + '"') +
        same(52, y0 + 38, r[0], INK) +
        same(176, y0 + 38, r[2], INK) +
        same(318, y0 + 38, r[4], INK);
    });
    return card(s + lab(200, 350, 'mái hiên nào dễ có tổ?', 'which eave fits best?', BLUE), 390);
  })();

  /* figA1: left sprayed village vs right unsprayed village + ? */
  var figA1 = card(
    rect(16, 22, 214, 106, BG, BORDER, 1.8, 10) +
    eaveWall(26, 36, 86, 80, 72, false) +
    path('M76,78 L102,64 M76,84 L104,84 M76,90 L102,102', RED, 2) +
    eaveWall(128, 36, 86, 80, 72, true) +
    lab(70, 154, 'trái', 'left', RED) +
    lab(172, 154, 'phải', 'right', GREEN) +
    rect(246, 22, 136, 106, BG, BORDER, 2, 12, ' stroke-dasharray="6 4"') +
    same(314, 88, '?', RED, 38) +
    lab(200, 208, 'nghi gì và kiểm sao?', 'what to suspect and test?', BLUE),
    248
  );

  /* figA2: plain mud ball vs straw-mixed mud ball + ? */
  var figA2 = card(
    rect(16, 22, 214, 106, BG, BORDER, 1.8, 10) +
    dot(72, 74, 24, NEST, NEST_S, 2) +
    dot(172, 74, 24, NEST, NEST_S, 2) +
    path('M158,68 L184,78 M164,84 L182,64', BEAK, 2.5) +
    lab(68, 154, 'trơn', 'plain', NEST) +
    lab(176, 154, 'có rơm', 'straw', AMBER) +
    rect(246, 22, 136, 106, BG, BORDER, 2, 12, ' stroke-dasharray="6 4"') +
    same(314, 88, '?', RED, 38) +
    lab(200, 208, 'so hai loại viên sao đều?', 'how to test fairly?', BLUE),
    248
  );

  /* figA3 (open): STRICTLY NEUTRAL greys + red ? only */
  var figA3 = card(
    rect(20, 28, 208, 128, '#f8fafc', '#64748b', 2, 10) +
    rect(34, 40, 124, 14, '#94a3b8', '#475569', 1.8, 2) +
    rect(34, 54, 44, 88, '#e2e8f0', '#64748b', 1.8, 2) +
    dot(88, 76, 14, '#64748b', '#334155', 1.8) +
    path('M138,140 L176,72', '#475569', 3.5) +
    rect(246, 36, 136, 114, '#f8fafc', '#64748b', 2, 12, ' stroke-dasharray="6 4"') +
    same(314, 106, '?', '#dc2626', 38) +
    lab(200, 194, 'nên khuyên em nhỏ ra sao?', 'what should you tell them?', '#0f172a'),
    234
  );

  var altCliff = q('Bên trái là tổ bùn nhỏ bám trên vách đá có mái đá che; bên phải là tổ bùn tương tự bám trên tường vàng dưới mái hiên nâu.',
    'Left: small mud nest under a rocky cliff overhang; right: matching mud nest on a yellow wall under a brown house eave.');
  var altMud = q('Chim én xanh đen đuôi chẻ đôi đang ngậm viên bùn nhỏ bay theo nét đứt xám về tổ hình nửa cái chén dưới mái hiên.',
    'A dark-blue forked-tail swallow carrying a mud pellet along a grey dashed path toward its half-cup nest under an eave.');
  var altFeed = q('Chim én bay theo nét đứt xám đuổi bắt côn trùng để mang về cho chim non há mỏ vàng trong tổ dưới mái hiên.',
    'A swallow flying along a dashed path catching insects to feed chicks with open yellow beaks in the eave nest.');
  var altHigh = q('Tổ bùn bám cao trên tường dưới mái hiên nhô ra, thước đo bên cạnh ghi tường cao.',
    'A mud nest stuck high on a wall beneath an overhanging eave, with a height bracket beside it.');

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
    id: 'b8-barn-swallow',
    version: 1,
    minutes: 30,
    summary: q('Mở rộng bài Môi trường và Hệ sinh thái: chim én hoang dã, sao cứ chọn mái hiên nhà có người để nuôi con?',
      'Extension of Habitats & Ecosystems: barn swallows are wild, so why raise chicks right under our roofs?'),
    terms: [
      q('môi trường sống', 'habitat'),
      q('nhân tố vô sinh', 'abiotic factor'),
      q('nhân tố hữu sinh', 'biotic factor'),
      q('nhân tố con người', 'human factor'),
      q('chuỗi thức ăn', 'food chain'),
      q('quần thể', 'population'),
      q('hệ sinh thái', 'ecosystem')
    ],
    videos: [
      { kind: 'video', lang: 'vi', source: 'Quan Sát Thế Giới', verified: '2027-01-01', title: q('Vì sao chim én chọn nhà người để làm tổ', 'Why swallows choose our houses (in Vietnamese)'), url: 'https://www.youtube.com/watch?v=c4hpSO3rHLE' },
      { kind: 'video', lang: 'en', source: 'Wondertainment World', verified: '2027-01-01', title: q('Tổ bùn của các loài én (tiếng Anh)', 'Swallows and their mud nests'), url: 'https://www.youtube.com/watch?v=n6_hxmlylaY' }
    ],
    steps: {
      hook: {
        scenario: q('Đầu xuân con về quê ngoại. Dưới mái hiên có cái tổ nhỏ như nửa cái chén dính trên tường, hai con chim đuôi chẻ đôi bay ra bay vô suốt ngày, mặc cả nhà đi lại ngay bên dưới. Chim sẻ thấy người là bay mất, còn hai con này thì không.',
          'In early spring you visit your grandparents’ home. A half-cup mud nest clings high under the eave while two forked-tail birds fly in and out all day above the busy porch. Sparrows flee people, yet these stay.'),
        prompt: q('Chim én là chim hoang, sao không ở trong rừng mà cứ chọn mái nhà mình?',
          'Swallows are wild birds—why pick our house roof instead of the deep woods?'),
        figure: { svg: figHook, alt: q('Tổ bùn hình nửa cái chén bám trên tường vàng dưới mái hiên nâu, chim én xanh đen đuôi chẻ đôi bay về phía tổ, cạnh ô dấu hỏi.', 'A half-cup mud nest on a yellow wall under a brown eave with a forked-tail swallow approaching, beside a question mark.') },
        options: [
          { text: q('Vì chim én đã được người nuôi thả thuần hoá từ lâu nên quen sống trong sân nhà', 'Because barn swallows were tamed as pets long ago and grew used to living in yards') },
          { text: q('Vì mái hiên và tường cao giống vách đá có mái che, giúp kẻ săn trứng khó leo tới', 'Because high walls under eaves mimic sheltered cliffs, keeping egg predators away') },
          { text: q('Vì dưới mái hiên luôn có sẵn gạo và cơm rơi vãi để hai con khỏi phải bay đi xa kiếm ăn', 'Because there is always spilled rice under the eaves so the pair never has to hunt') }
        ],
        answer: 1,
        reveal: q('Ngày xưa khi chưa có nhà, tổ tiên chim én làm tổ trên vách đá và hốc đá có mái che. Mái hiên, gầm cầu, nhà kho với chúng giống như vách đá có mái che sẵn, cao và nhiều con săn trứng khó leo tới.',
          'Long before houses existed, wild swallows nested on sheltered cliffs and rock ledges. House eaves, bridges and barns act like ready-made sheltered cliffs high above many egg predators.')
      },
      explore: {
        intro: q('Xóm mẫu 60 chim non bay khỏi tổ mỗi mùa và 6 ca trò 1 đều là giả sử. Con chọn câu, đoán trước rồi mới thấy kết quả; mỗi câu chỉ tính lần đoán đầu.',
          'The 60-fledgling village model and all 6 cases in game 1 are supposed models. Pick a case, guess first, then see the result; only your first guess counts.'),
        widget: 'b8-barn-swallow/lab',
        tasks: [
          { id: 'b8en-t1', auto: true, text: q('Mở Nhiều chim non lớn hơn hay ít hơn? Đoán đúng ngay lần đầu ở 4 câu.', 'Open More fledglings or fewer? Get 4 cases right on the first guess.') },
          { id: 'b8en-t2', auto: true, text: q('Mở Dấu này nói gì? Đoán đúng ngay lần đầu ở 4 câu.', 'Open What does this clue say? Get 4 cases right on the first guess.') },
          { id: 'b8en-t3', auto: false, text: q('Tự trả lời rồi đánh dấu: ở trò 1, thay đổi nào làm số chim non nhiều hơn, ít hơn hay vẫn thế?', 'Answer for yourself, then tick: in game 1, which changes lead to more, fewer, or the same fledglings?') }
        ]
      },
      why: {
        blocks: [
          {
            type: 'chain',
            title: q('Vì sao chim én hoang dã lại chọn mái hiên nhà người?', 'Why do wild swallows pick eaves on people’s houses?'),
            items: [
              { svg: figCliff, alt: altCliff,
                text: q('Xưa tổ tiên chim én làm tổ ở vách đá có mái che; mái hiên, gầm cầu nay giống hệt vậy.', 'Long ago swallows nested on sheltered cliffs; house eaves and bridges match those ledges today.') },
              { svg: figHigh, alt: altHigh,
                text: q('Tổ bám tường cao và có mái phía trên nên nhiều loài săn trứng khó leo tới phá tổ.', 'High walls with an overhead roof make it hard for many egg-hunting animals to climb up.') },
              { svg: figMud, alt: altMud,
                text: q('Hai vợ chồng én tha từng viên bùn nhỏ bằng mỏ, đắp chồng thành nửa cái chén rồi để khô cứng.', 'Both parents carry mud pellets by beak, stacking a half-cup wall that dries rock hard.') },
              { svg: figFeed, alt: altFeed,
                text: q('Chim én ăn côn trùng bắt ngay lúc bay; khi chim non nở, cha mẹ tha mồi về suốt khoảng ba tuần.', 'Swallows catch flying insects on the wing and feed newly hatched chicks for about three weeks.') }
            ]
          },
          { type: 'callout', kind: 'myth', text: q('Tổ én dưới mái hiên là tổ yến? Không: tổ én đắp bằng bùn, còn chim yến là loài khác làm tổ bằng nước bọt.', 'Is an eave nest edible swiftlet nest? No: swallows build with mud, while swiftlets use saliva.') },
          { type: 'callout', kind: 'myth', text: q('Én về vì nhà giàu hay may mắn? Ông bà coi én về là chuyện vui, nhưng chim chọn chỗ cao, khuất và có mồi.', 'Do swallows pick lucky homes? Elders welcome them warmly, yet birds simply pick safe, high shelter.') },
          {
            type: 'check',
            question: mc('b8en-c1', 'explain',
              q('Giả sử năm nay nắng hạn cả tháng, sân quanh nhà tráng xi măng hết, ruộng ướt cách vài cây số; đôi én cũ bay quanh mái hiên rồi bỏ đi. Vì sao?',
                'Suppose a month-long drought hits, nearby yards are all concrete, and the nearest wet field is kilometres away; last year’s swallows circle the eave then leave. Why?'),
              [
                [q('Vì sân tráng xi măng phản chiếu ánh nắng mạnh làm chim én bị chói mắt không thấy đường bay', 'Because sunlit concrete yards glare so brightly that swallows cannot see where to fly'),
                  q('Én bay giữa trưa nắng vẫn bắt được mồi. Nhìn lại mặt đất quanh nhà: năm nay mất đi thứ gì?', 'Swallows hunt well at sunny noon. Look at the ground around the house: what has gone this year?')],
                [q('Vì đôi chim én không bao giờ quay lại làm tổ hai năm liên tiếp dưới cùng một mái hiên', 'Because swallows never return to raise chicks under the same house eave two years in a row'),
                  q('Đề nói đúng đôi én cũ đã bay về. Vậy chuyện gì mới xảy ra khiến hai con không ở lại?', 'The question says the same pair came back. So what new change made them leave?')],
                [q('Vì quanh đó không còn chỗ lấy bùn ướt ở gần để hai con tha từng viên về đắp tổ mới', 'Because no nearby wet mud is left for the pair to carry pellet by pellet to build a nest'),
                  q('Én cần hàng trăm viên bùn ướt để đắp tổ; hạn hán và sân xi măng khiến chỗ lấy bùn quá xa nên chúng bỏ đi.', 'Swallows need hundreds of mud pellets; drought and concrete put wet mud too far away to build.'), true]
              ],
              q('Để đắp tổ, chim én phải bay hàng trăm chuyến tha từng viên bùn ướt. Nắng hạn kéo dài kèm sân tráng xi măng làm hết nguồn bùn gần nhà nên đôi én bỏ đi tìm nơi khác.',
                'Building a nest takes hundreds of trips carrying wet mud pellets. Drought plus paved yards removed nearby wet mud, so the pair left for a better site.'),
              { svg: figC1, alt: q('Mái hiên trống trên nền sân xi măng xám và chim én bay rời đi, cạnh ô dấu hỏi bên phải.', 'An empty eave above a grey concrete yard with a swallow flying away, beside a question mark box.') })
          },
          {
            type: 'chain',
            title: q('Những con số thật đo được ở tổ chim én', 'Real measurements from barn-swallow nests'),
            items: [
              { svg: figRealNum, alt: q('Hai thẻ số đo thật: mỗi tổ cần 750 tới 1 400 viên bùn; nghiên cứu ở Gwangju năm 2013 ghi trung bình khoảng 385 chuyến mang mồi ban ngày.', 'Two real measurement tiles: 750 to 1 400 mud pellets per nest; a Gwangju study records ~385 daytime feeding trips.'),
                text: q('Một tổ én có 750–1 400 viên bùn; lúc chim non ăn mạnh, cha mẹ mang mồi về ~385 chuyến mỗi ngày.', 'One nest takes 750–1 400 mud pellets; at peak demand, parents make ~385 feeding trips a day.') },
              { svg: figCliff, alt: altCliff,
                text: q('Nhà cửa và cầu do **nhân tố con người** tạo ra đã mở rộng **môi trường sống** cho **quần thể** én.', 'Houses and bridges built by the **human factor** expanded the **habitat** for swallow **populations**.') },
              { svg: figFeed, alt: altFeed,
                text: q('Trong **hệ sinh thái** làng quê, én ăn côn trùng là một mắt xích quan trọng của **chuỗi thức ăn**.', 'In village **ecosystems**, insect-eating swallows form an active link in the **food chain**.') }
            ]
          },
          {
            type: 'check',
            question: mc('b8en-c2', 'real-world',
              q('Giả sử nhóm con muốn biết mái hiên nhô rộng có giữ tổ qua mùa mưa tốt hơn mái hẹp không. Cách thử nào chắc nhất?',
                'Suppose your group wants to test if wide eaves protect nests through the rainy season better than narrow eaves. Which test is most reliable?'),
              [
                [q('Theo dõi 10 tổ mái rộng và 10 tổ mái hẹp cùng xóm, hướng tường, loại tường mỗi tuần suốt mùa mưa', 'Track 10 wide-eave and 10 narrow-eave nests in one village, same wall type and direction, weekly all rainy season'),
                  q('Giữ cố định xóm, hướng tường và loại tường trên 10 tổ mỗi nhóm suốt mùa mưa giúp so công bằng tác dụng của mái nhô.', 'Holding village, wall type and direction fixed across 10 nests per group all rainy season cleanly tests overhang width.'), true],
                [q('Nhìn thấy đúng một cái tổ dưới mái hiên hẹp bị mưa làm rớt xuống sân là ghi kết luận chắc chắn ngay', 'Spot just one nest under a narrow eave knocked down by rain and write down a firm conclusion at once'),
                  q('Chỉ coi một tổ dưới mái hẹp mà không đối chiếu với nhóm tổ mái rộng thì đã chắc chắn chưa?', 'Can a single fallen nest under a narrow eave prove a general pattern without comparing both groups?')],
                [q('So 10 tổ mái rộng ở xóm mình với 10 tổ mái hẹp ở một tỉnh khác vốn có lượng mưa lớn hơn nhiều', 'Compare 10 wide-eave nests in your village with 10 narrow-eave nests in a much rainier province'),
                  q('Lượng mưa hai tỉnh khác nhau rất xa rồi. Rớt tổ nhiều hơn là do mái hẹp hay do mưa to hơn?', 'Rainfall differed hugely between provinces. How could you tell whether eave width or heavier rain caused it?')],
                [q('Đi hỏi vài người hàng xóm trong làng xem họ nhớ mái rộng hay mái hẹp thường giữ tổ én bền hơn', 'Ask several neighbours around the village whether they recall wide or narrow eaves keeping nests longer'),
                  q('Trí nhớ ước chừng của vài người có thay cho việc tự theo dõi đều đặn 20 tổ suốt mùa mưa không?', 'Do casual memories replace tracking 20 nests weekly through the rainy season?')]
              ],
              q('Cách chắc nhất là chọn 10 tổ dưới mái rộng và 10 tổ dưới mái hẹp trong cùng xóm, cùng hướng tường và loại tường, theo dõi mỗi tuần suốt mùa mưa rồi so số tổ còn nguyên.',
                'The most reliable test tracks 10 wide-eave and 10 narrow-eave nests in the same village on the same wall type and direction every week all rainy season.'),
              { svg: figC2, alt: q('Hai mái hiên có tổ bùn: bên trái ghi rộng, bên phải ghi hẹp; bên phải là ô dấu hỏi.', 'Two eaves with mud nests labelled wide on left and narrow on right, beside a question mark box.') })
          },
          { type: 'callout', kind: 'warning', text: q('Không trèo thang hay với sào lên coi tổ; không bắt chim non; muốn coi thì đứng xa dưới đất.', 'Never climb ladders or poke nests with poles; never catch chicks; watch quietly from the ground.') }
        ]
      },
      summary: {
        figure: { svg: figSummary, alt: q('Khung tóm tắt: mái hiên như vách đá, én ăn côn trùng, tổ 750–1 400 viên bùn và khoảng 385 chuyến mang mồi mỗi ngày.', 'Summary map: eaves like cliffs, eating insects, 750–1 400 mud pellets, and ~385 feeding trips a day.') },
        keyPoints: [
          { svg: figCliff, alt: altCliff, text: q('Mái hiên, gầm cầu giống vách đá có mái che sẵn.', 'House eaves and bridges act like sheltered cliffs.') },
          { svg: figHigh, alt: altHigh, text: q('Tổ bám tường cao nên kẻ săn trứng khó leo tới.', 'High walls keep many egg predators away from nests.') },
          { svg: figMud, alt: altMud, text: q('Đôi én tha 750–1 400 viên bùn đắp thành nửa cái chén.', 'Both parents build a half-cup from 750–1 400 mud pellets.') },
          { svg: figFeed, alt: altFeed, text: q('Én bắt côn trùng bay, mang về ~385 chuyến mỗi ngày.', 'Swallows catch insects on the wing, ~385 trips a day.') },
          { svg: figRealNum, alt: altHigh, text: q('Đứng xa dưới đất ngắm chim; không trèo thang hay bắt con.', 'Watch from the ground; never climb ladders or grab chicks.') }
        ],
        links: [
          { lesson: 'b8-ecological-factors', note: q('Nối với bài Nhân tố sinh thái: mái nhà, mưa gió và con người đều tác động tới chim én.', 'Links to Ecological factors: shelter, weather and people all affect swallows.') },
          { lesson: 'b8-ecosystem', note: q('Nối với bài Hệ sinh thái: én ăn côn trùng bay là một mắt xích quen thuộc trong lưới thức ăn.', 'Links to Ecosystems: insect-eating swallows are a familiar link in village food webs.') }
        ]
      },
      practice: {
        questions: [
          mc('b8en-p1', 'connect',
            q('Nối bài Nhân tố sinh thái. Giả sử ở một tổ én có bốn thứ tác động: mưa tạt, gió, con mèo và bầy ruồi quanh chuồng heo. Cách xếp nhóm nào đúng?',
              'Link to Ecological factors. Suppose four things act on a swallow nest: driving rain, wind, a cat, and flies near a pigpen. Which grouping is right?'),
            [
              [q('Mưa tạt, gió và bầy ruồi là nhân tố vô sinh; chỉ con mèo mới là nhân tố hữu sinh', 'Driving rain, wind and flies are abiotic factors; only the cat is a biotic factor'),
                q('Con thử hỏi từng thứ: nó có ăn, có lớn, có sinh con không? Bầy ruồi thì sao?', 'Ask of each thing: does it eat, grow and have young? What about the flies?')],
              [q('Mưa tạt và gió thuộc nhóm nhân tố vô sinh; con mèo và bầy ruồi là nhân tố hữu sinh', 'Driving rain and wind are abiotic factors; the cat and flies are biotic factors'),
                q('Mưa và gió là điều kiện không sống (vô sinh), còn con mèo và bầy ruồi đều là sinh vật sống (hữu sinh).', 'Rain and wind are non-living abiotic conditions, whereas cats and flies are living biotic factors.'), true],
              [q('Mưa tạt, gió và con mèo là nhân tố hữu sinh; chỉ bầy ruồi mới là nhân tố vô sinh', 'Driving rain, wind and the cat are biotic factors; only the flies are abiotic'),
                q('Mưa tạt và gió có phải là sinh vật sống không? Bầy ruồi thì sao?', 'Are rain and wind alive? What about the swarm of flies?')],
              [q('Cả bốn thứ đều là nhân tố vô sinh vì chúng đều ở ngoài tổ chim én bên ngoài trời', 'All four are abiotic factors because all of them stay outside the swallow nest'),
                q('Nhân tố vô sinh hay hữu sinh phân biệt dựa vào ở trong hay ngoài tổ, hay dựa vào có sống hay không?', 'Do abiotic and biotic depend on being outside the nest, or on whether something is alive?')]
            ],
            q('Nhân tố vô sinh là phần không sống (mưa tạt, gió), còn nhân tố hữu sinh gồm các sinh vật sống khác như kẻ săn mồi (con mèo) và nguồn thức ăn (bầy ruồi).',
              'Abiotic factors are non-living conditions (rain, wind), while biotic factors are living organisms such as predators (cat) and prey (flies).'),
            { svg: figP1, alt: q('Tổ én dưới mái hiên kèm hình mưa rơi, hai con ruồi và con mèo ngồi bên dưới; bên phải là ô dấu hỏi.', 'A swallow nest under an eave with rain, two flies, and a cat below, beside a question mark box.') }),
          mc('b8en-p2', 'find-error',
            q('Quanh xóm hầu như không còn côn trùng bay, nhưng bạn Vy nói: “Xóm vắng én chỉ vì nhà xây kiểu mới; treo thêm tổ giả dưới mái là én đông lại liền.” Bạn Vy nhầm ở đâu?',
              'Almost no flying insects remain around the village, yet Vy says: “Swallows left only because of modern houses; hang fake nests under roofs and they will crowd right back.” Where is Vy wrong?'),
            [
              [q('Nhà xây kiểu mới thường sơn màu sáng, mà én chỉ quen đậu ở tường tối màu thôi', 'New houses are often painted in bright colours, while swallows only like darker walls'),
                q('Giả sử sơn lại tường cho tối đi. Mỗi ngày đôi én còn cần gì nữa để nuôi con?', 'Suppose the walls were painted dark. What else does the pair need every day to raise chicks?')],
              [q('Tổ giả trông khác tổ bùn thật nên đôi én nào nhìn vô cũng biết và không chịu ở', 'Fake nests look unlike real mud ones, so every pair can tell and refuses to move in'),
                q('Giả sử tổ giả giống y tổ thật và én chịu vô ở. Nuôi chim non thì cha mẹ còn phải lo gì?', 'Suppose the fake nests look perfect and pairs move in. What must parents still find for chicks?')],
              [q('Xóm đông người đi lại quá nên én sợ, phải dời bớt người đi thì én mới dám về', 'The village has too many people walking by, so swallows are afraid until some move away'),
                q('Cảnh đầu bài có đôi én bay ngay trên đầu cả nhà. Đề nêu quanh xóm đang thiếu thứ gì?', 'The opening scene had a pair flying above the whole family. What does the question say is missing?')],
              [q('Có chỗ ở nhưng quanh xóm hầu như hết côn trùng làm mồi thì én vẫn không nuôi con được', 'Shelter alone is not enough—without flying insects as food, swallows cannot raise chicks'),
                q('Chim én cần hàng trăm chuyến côn trùng mỗi ngày để nuôi con; thiếu thức ăn thì treo thêm tổ giả cũng vô ích.', 'Swallows need hundreds of insect loads daily to raise chicks; without food, fake nests cannot bring them back.'), true]
            ],
            q('Nơi ở chỉ là một điều kiện; chim én cần lượng lớn côn trùng bay để sống và nuôi con. Khi quanh xóm gần như hết côn trùng, treo thêm tổ giả vẫn không kéo én đông lại được.',
              'Shelter is only one requirement; swallows need abundant flying insects to feed themselves and their chicks. Without insects, hanging fake nests will not restore them.'),
            { svg: figP2, alt: q('Mái hiên có gắn tổ dưới bầu trời xanh trống trơn không có côn trùng nào, cạnh ô dấu hỏi.', 'A nest under an eave facing an empty blue sky with no insects, beside a question mark box.') }),
          mc('b8en-p3', 'what-if',
            q('Giả sử đôi én quay về thì tổ cũ còn tốt đã bị gỡ mất, hai con phải đắp lại từ đầu. Mùa sinh sản năm đó dễ ra sao, vì sao?',
              'Suppose a returning pair finds its sturdy old nest removed and must rebuild from scratch. How is that breeding season likely to change, and why?'),
            [
              [q('Đẻ trứng trễ hơn vì hai con phải tốn thêm nhiều ngày và nhiều chuyến bay đắp tổ mới', 'Egg-laying is delayed because the pair spends extra days and flights rebuilding from scratch'),
                q('Đắp mới 750–1 400 viên bùn tốn nhiều ngày và nhiều công sức, nên chim mẹ phải đẻ trứng muộn hơn.', 'Building a fresh nest of 750–1 400 mud pellets takes many extra days and trips, delaying egg-laying.'), true],
              [q('Đẻ trứng sớm hơn hẳn vì tổ mới đắp bằng bùn tươi khô mau hơn tổ cũ từ năm ngoái', 'Egg-laying happens much earlier because fresh mud dries faster than last year’s old nest'),
                q('Tổ cũ còn tốt vốn đã khô sẵn rồi. Đắp lại hàng trăm viên bùn từ đầu nhanh hơn hay mất thêm ngày?', 'The sturdy old nest was already built and dry. Does hauling hundreds of fresh pellets save or cost days?')],
              [q('Không thay đổi ngày đẻ nào vì chim én chỉ cần đúng một buổi sáng là đắp xong cái tổ', 'Laying dates do not shift at all because swallows finish a full mud nest in one morning'),
                q('Một cái tổ gồm 750 tới 1 400 viên bùn nhỏ có thể tha và chờ khô xong trong một buổi sáng không?', 'Can a pair carry and dry 750 to 1 400 tiny mud pellets in a single morning?')],
              [q('Chim mẹ vẫn đẻ đúng ngày như mọi năm, trứng cứ để trong cái tổ mới đắp dở dang', 'The female lays on the same day as usual, leaving the eggs in the half-built new nest'),
                q('Tổ mới có một gờ bùn còn ướt thì trứng nằm ở đâu cho khỏi lăn xuống đất?', 'If the new nest is only a wet mud ledge, where could an egg sit without rolling off?')]
            ],
            q('Đắp mới một tổ cần khoảng 750–1 400 viên bùn và nhiều ngày bay đi về. Vì phải làm lại từ đầu thay vì dùng tổ cũ còn tốt, đôi én thường đẻ trứng trễ hơn.',
              'Building a new nest requires roughly 750–1 400 mud pellets and many days of flights. Rebuilding from scratch instead of reusing a sturdy nest delays egg-laying.'),
            { svg: figP3, alt: q('Bức tường vàng trống trơn dưới mái hiên không còn tổ cũ và con chim én bay về, cạnh ô dấu hỏi.', 'A bare yellow wall under an eave with the old nest gone and a returning swallow, beside a question mark.') }),
          {
            id: 'b8en-p4', type: 'numeric', kind: 'compute',
            prompt: q('Giả sử một tổ có cha mẹ mang mồi về 30 chuyến mỗi giờ, 12 giờ mỗi ngày, mỗi chuyến 15 con côn trùng. Một ngày tổ này ăn hết bao nhiêu con?',
              'Suppose parents bring food 30 trips per hour for 12 hours a day, with 15 insects per trip. How many insects does this nest eat in one day?'),
            figure: { svg: figP4, alt: q('Ba ô dữ kiện giả sử: 30 chuyến/giờ, 12 giờ, 15 con mỗi chuyến và ô dấu hỏi tổng số con trong một ngày.', 'Three supposed data tiles: 30 trips/hr, 12 hrs, 15 insects each, plus a question mark box for daily insects.') },
            answer: 5400, tolerance: 0, unit: q('con', 'insects'),
            commonErrors: [
              { value: 360, feedback: q('Con mới tính số chuyến trong một ngày (30 × 12). Mỗi chuyến mang mấy con côn trùng nữa?', 'That is the number of trips per day (30 × 12). How many insects come in each trip?') },
              { value: 450, feedback: q('Con mới tính số côn trùng trong một giờ (30 × 15). Một ngày cha mẹ đi săn mấy giờ?', 'That is only one hour of feeding (30 × 15). How many hours do parents hunt in a day?') },
              { value: 180, feedback: q('Con lấy 12 × 15 mà quên nhân với 30 chuyến trong mỗi giờ mất rồi?', 'You multiplied 12 × 15 and missed the 30 trips made during every hour?') }
            ],
            wrongFeedback: q('Một ngày cha mẹ bay tất cả bao nhiêu chuyến, rồi nhân với số côn trùng mỗi chuyến?', 'How many total trips do parents fly in a day, and what is that times insects per trip?'),
            hint: q('Tính tổng số chuyến trong 12 giờ trước, rồi nhân với số côn trùng mỗi chuyến nhé?', 'Find total trips across 12 hours first, then multiply by the insects carried per trip?'),
            explain: q('Một ngày cha mẹ bay 30 × 12 = 360 chuyến. Tổng số côn trùng tổ ăn trong ngày là 360 × 15 = 5 400 con.',
              'Parents make 30 × 12 = 360 trips a day. Total insects eaten in one day is 360 × 15 = 5 400 insects.')
          },
          {
            id: 'b8en-p5', type: 'order', kind: 'explain',
            prompt: q('Con xếp năm chặng dựng tổ của đôi chim én theo đúng thứ tự từ lúc bắt đầu tới khi đẻ trứng.',
              'Put these five nest-building stages of barn swallows in the right order, from start to egg-laying.'),
            figure: { svg: figP5, alt: q('Năm ô số trống đánh số 1, 2, 3, 4, 5 nối với nhau bằng mũi tên.', 'Five empty numbered boxes 1, 2, 3, 4, 5 joined by arrows.') },
            items: [
              { text: q('Đắp một gờ bùn hẹp bám trên tường', 'Press a narrow mud ledge onto the wall') },
              { text: q('Đắp vách cao dần thành hình nửa cái chén', 'Build the mud wall upward into a half-cup') },
              { text: q('Lót cọng cỏ khô vào trong', 'Tuck dry grass stems inside the cup') },
              { text: q('Lót thêm lông mềm', 'Line the inside with soft feathers') },
              { text: q('Chim mẹ đẻ trứng', 'The female lays her eggs') }
            ],
            wrongFeedback: q('Chưa đúng trình tự. Con tìm xem chặng nào phải xảy ra rồi thì chặng kia mới bắt đầu được?', 'Not the right order yet. Which stage must happen before another can begin?'),
            hint: q('Bắt đầu từ lớp bùn đầu tiên bám vô tường và kết thúc khi chim mẹ đẻ trứng vào ổ êm.', 'Start with the first mud clinging to the wall and end when eggs are laid on the soft lining.'),
            explain: q('Đôi én đắp gờ bùn bám tường trước, nâng vách thành nửa cái chén, lót cỏ khô rồi lót thêm lông mềm, sau cùng chim mẹ mới đẻ trứng.',
              'First a narrow mud ledge sticks to the wall, then the half-cup wall rises, dry grass and soft feathers line it, and finally the female lays eggs.')
          },
          mc('b8en-p6', 'real-world',
            q('Bảng bốn mái hiên giả sử (cách bùn 50 tới 900 m, mái nhô 10 tới 60 cm). Cần cách bùn tối đa 300 m và mái nhô ít nhất 40 cm. Chọn mái nào?',
              'The table lists four supposed eaves (50 to 900 m to mud, 10 to 60 cm overhang). Good nesting needs mud within 300 m and at least 40 cm overhang. Which eave fits?'),
            [
              [q('Mái A, vì gần chỗ lấy bùn ướt nhất chỉ cách có 50 m nên đỡ tốn công bay', 'Eave A, because 50 m is the shortest flight to wet mud for carrying pellets'),
                q('Mái A gần bùn rồi. Còn cột mái nhô của mái A thì sao?', 'Eave A is close to mud. What about its overhang column?')],
              [q('Mái B, vì mái hiên nhô ra rộng nhất tới 60 cm nên che nắng mưa rất kín', 'Eave B, because 60 cm is the widest overhang to shelter the nest well'),
                q('Mái B che rộng rồi. Còn cột cách chỗ bùn của mái B thì sao?', 'Eave B is wide enough. What about its distance to mud?')],
              [q('Mái C, vì cách chỗ bùn 120 m và mái hiên nhô ra đủ rộng tới 50 cm', 'Eave C, because wet mud is 120 m away and the eave overhangs 50 cm'),
                q('Mái C đạt cả hai điều kiện: cách bùn 120 m và mái nhô 50 cm.', 'Eave C meets both limits: 120 m to mud and a 50 cm overhang.'), true],
              [q('Mái D, vì cách chỗ bùn 700 m và mái nhô ra 15 cm khá gọn gàng trên tường', 'Eave D, with 700 m to mud and a compact 15 cm overhang on the wall'),
                q('Con so cả hai cột của mái D với hai điều kiện của đề. Cột nào đạt?', 'Check both columns for Eave D against the two limits. Does either one pass?')]
            ],
            q('Cần cách chỗ bùn không quá 300 m và mái nhô ít nhất 40 cm. Mái A quá hẹp (10 cm), mái B quá xa bùn (900 m), mái D thiếu cả hai; chỉ mái C (120 m; 50 cm) đạt đủ.', 'You need no more than 300 m to mud and at least 40 cm of overhang. Eave A is too narrow (10 cm), Eave B is too far (900 m), and Eave D misses both; only Eave C (120 m; 50 cm) fits.'),
            { svg: figP6, alt: q('Bảng bốn mái hiên giả sử: A 50 m, 10 cm; B 900 m, 60 cm; C 120 m, 50 cm; D 700 m, 15 cm.', 'Table of four supposed eaves: A 50 m, 10 cm; B 900 m, 60 cm; C 120 m, 50 cm; D 700 m, 15 cm.') })
        ]
      },
      apply: {
        intro: q('Ba tình huống giả sử về xóm phun thuốc diệt côn trùng dày, so độ bền viên bùn có rơm, và khuyên em nhỏ không chọc tổ chim non.',
          'Three supposed cases on heavy insecticide spraying, testing straw-mixed mud pellets, and protecting a nest with chicks.'),
        questions: [
          mc('b8en-a1', 'real-world',
            q('Giả sử hai xóm cạnh nhau cùng nhà, ruộng; xóm trái phun thuốc diệt côn trùng dày, xóm phải không phun; tổ én có chim non xóm trái giảm hẳn. Nghi gì, kiểm sao?',
              'Suppose two neighbouring villages share houses and fields; left sprays insecticide heavily, right does not; active swallow nests drop sharply on the left. Suspect and test?'),
            [
              [q('Nghi chim én xóm trái sợ mùi sơn tường; sơn lại nhà xóm trái rồi đếm tổ sau một tuần', 'Suspect swallows dislike wall paint; repaint houses on the left and recount nests in a week'),
                q('Đề nói hai xóm có nhà giống nhau. Vậy hai xóm khác nhau ở chuyện gì?', 'The houses match in both villages. So what is different between them?')],
              [q('Nghi tường xóm trái trơn quá không dính bùn; gắn thêm vài tấm gỗ nhám dưới mái là biết ngay', 'Suspect left walls are too smooth for mud; nail rough boards under eaves to find out at once'),
                q('Trước đây tường xóm trái vẫn dính được tổ. Chuyện gì mới xảy ra ở xóm đó?', 'Left-side walls held nests before. What new thing has happened in that village?')],
              [q('Nghi thiếu chỗ lấy bùn; đào thêm một vũng nước giữa sân xóm trái mà không cần đếm côn trùng', 'Suspect mud ran out; dig one puddle in a left yard without ever counting flying insects'),
                q('Ruộng hai xóm như nhau nên chỗ lấy bùn cũng vậy. Đề nêu điểm khác nào giữa hai xóm?', 'The fields match, so mud is just as easy to find. What difference does the question give?')],
              [q('Nghi thiếu mồi; đếm côn trùng bằng cùng bẫy đèn, đếm chuyến mồi ở hai xóm, ngưng phun một mùa kiểm lại', 'Suspect low food; count insects and feeding trips in both villages, pause spraying a season'),
                q('Đo đồng thời lượng côn trùng và số chuyến mang mồi ở hai xóm, rồi ngưng phun ở xóm trái một mùa để kiểm tra sự phục hồi.', 'Counting insects and feeding trips in both villages, then pausing spraying for a season to recheck, directly tests food loss.'), true]
            ],
            q('Phun thuốc dày làm côn trùng giảm mạnh nên én thiếu mồi nuôi con. Kiểm tra bằng cùng loại bẫy đèn, cùng giờ và đếm chuyến mang mồi ở cả hai xóm, rồi xóm trái ngưng phun một mùa và đếm lại.',
              'Heavy spraying slashes flying insects so swallows lack food for chicks. Compare both villages using identical light traps at the same hours plus feeding-trip counts, then pause spraying on the left for a season and recount.'),
            { svg: figA1, alt: q('Hai mái hiên cạnh nhau: bên trái ghi phun dày không có tổ, bên phải ghi không phun có tổ và côn trùng; ô dấu hỏi bên phải.', 'Two neighbouring eaves: left labelled sprayed with no nest, right labelled no spray with nest and insects; question mark box on right.') }),
          mc('b8en-a2', 'real-world',
            q('Giả sử nhóm con muốn biết bùn trộn cọng rơm có bền hơn bùn không trộn không. Cách so nào công bằng nhất?',
              'Suppose your group wants to test whether mud mixed with straw bits is tougher than plain mud. Which comparison is fairest?'),
            [
              [q('Nặn viên bùn có rơm thật to rồi phơi nắng ba ngày, còn viên bùn trơn nặn nhỏ và thử ngay khi còn ướt', 'Make big straw-mud balls dried three days in sun, and tiny plain mud balls tested while still wet'),
                q('Cỡ viên và độ khô đều khác nhau hết rồi. Nếu viên có rơm bền hơn thì do rơm hay do khô và to hơn?', 'Size and dryness both changed. How could you tell whether straw or drying caused the difference?')],
              [q('Nặn các viên cùng đất, khối lượng, phơi cùng chỗ và ngày, chỉ khác rơm, thả cùng độ cao 10 viên', 'Shape 10 balls each from the same clay, mass and size, dried equally, differing only in straw, dropped from one height'),
                q('Giữ cố định loại đất, khối lượng, cỡ, điều kiện phơi và độ cao thả trên 10 viên mỗi loại tách riêng tác dụng của rơm.', 'Holding clay, mass, size, drying and drop height constant across 10 balls per group isolates the effect of straw cleanly.'), true],
              [q('Thả viên bùn có rơm xuống thảm cỏ mềm, còn viên bùn không trộn thả xuống nền gạch xi măng cứng', 'Drop the straw-mud ball onto soft grass, and drop the plain mud ball onto hard concrete tiles'),
                q('Mặt tiếp xúc cứng hay mềm làm đổi lực va chạm rất mạnh. Muốn công bằng thì cả hai loại phải rơi xuống đâu?', 'Hard concrete hits far harder than soft grass. Shouldn’t both types drop onto the exact same surface?')],
              [q('Chỉ nặn đúng một viên có rơm thả thử từ ngang vai, thấy không vỡ là kết luận ngay bền hơn bùn trơn', 'Make just one straw-mud ball, drop it from shoulder height, see it survive, and conclude it beats plain mud'),
                q('Một viên rơi một lần đã nói chắc được chưa? Và con đang so nó với viên nào?', 'Is one ball dropped once enough to be sure? And which ball are you comparing it with?')]
            ],
            q('Để so công bằng, nặn các viên cùng loại đất, khối lượng và cỡ, phơi cùng chỗ cùng số ngày, chỉ khác có trộn rơm hay không, rồi thả từ cùng độ cao trên cùng nền, mỗi loại 10 viên.',
              'For a fair test, mould 10 balls of each type with the same soil, mass and size, dry them together equally, varying only straw, and drop all from the same height onto one surface.'),
            { svg: figA2, alt: q('Hai viên bùn tròn cùng cỡ: bên trái ghi chỉ bùn, bên phải có cọng vàng ghi có rơm; ô dấu hỏi bên phải.', 'Two equal-sized mud balls: left labelled mud only, right with yellow strands labelled with straw; question mark box on right.') }),
          {
            id: 'b8en-a3', type: 'open', kind: 'explain',
            prompt: q('Em nhỏ thấy dưới nền có phân chim, đòi lấy sào chọc bỏ cái tổ đang có chim non. Con sẽ trả lời em thế nào?',
              'Your younger sibling sees droppings on the porch floor and wants to knock down the nest full of chicks with a pole. What do you say?'),
            figure: { svg: figA3, alt: q('Khung trung tính màu xám vẽ cái tổ bám trên tường dưới mái hiên kèm cây sào hướng lên và ô dấu hỏi màu đỏ.', 'A neutral grey frame showing a wall nest under an eave with a pole aimed upward beside a red question mark.') },
            points: [
              q('Đừng chọc tổ: chim non chưa biết bay sẽ rớt xuống đất bị thương hoặc chết.', 'Do not knock it down: chicks cannot fly yet and will fall and get hurt.'),
              q('Nhờ người lớn gắn tấm ván hứng bên dưới hay trải giấy rồi người lớn dọn.', 'Ask an adult to place a catch board or paper underneath and clean it up.'),
              q('Đợi vài tuần cho chim non lớn và bay đi hết khỏi tổ rồi người lớn mới tính.', 'Wait a few weeks until the chicks fledge and leave the nest first.')
            ],
            model: q('Đừng lấy sào chọc tổ em ơi, chim non trong tổ chưa biết bay sẽ rớt xuống tội lắm. Nhà mình nhờ người lớn gắn tấm ván hứng bên dưới hoặc trải giấy rồi người lớn dọn cho sạch nền. Đợi vài tuần chim non lớn bay đi hết rồi hãy tính nhé.',
              'Don’t poke the nest down—the chicks inside can’t fly yet and would fall! Let’s ask an adult to put a small catch board or paper underneath and clean the floor. Wait a few weeks until the chicks fledge and fly off first.'),
            explain: q('Câu khuyên đủ ý gồm ba phần: không chọc vì chim non chưa bay được sẽ rớt; nhờ người lớn gắn tấm ván hứng hay trải giấy rồi người lớn dọn; đợi chim non bay hết rồi hãy tính.',
              'A complete reply covers three points: never knock down active nests (flightless chicks fall), ask an adult to add a catch board/paper and clean up, and wait until chicks fledge.')
          }
        ],
        mission: q('Nhiệm vụ ở nhà: lấy 40 hạt đậu làm viên bùn để ở đầu này căn phòng, cái chén làm tổ ở đầu kia; mỗi lần chỉ tha 1 hạt, bấm giờ xong 40 chuyến; tính ra 1 000 chuyến mất bao lâu; kẻ bảng; viết 2 câu nói vì sao đôi én phải làm nhiều ngày.',
          'At-home task: place 40 beans as mud pellets at one end of a room and a bowl as the nest at the other; carry 1 bean per trip and time all 40 trips; calculate how long 1 000 trips would take; make a table; write 2 sentences on why swallows need several days.')
      },
      review: {
        cards: [
          { id: 'b8en-r1', front: q('Vì sao chim én hoang dã thường chọn mái hiên, gầm cầu và nhà kho để làm tổ?', 'Why do wild barn swallows often pick house eaves, bridges and barns to nest?'),
            back: q('Những chỗ này giống vách đá có mái che sẵn như nơi tổ tiên chúng ở, lại cao nên nhiều loài săn trứng khó leo tới.', 'They mimic the sheltered cliffs their ancestors used, high up where many egg predators cannot easily climb.') },
          { id: 'b8en-r2', front: q('Đôi chim én xây tổ bằng cách nào và một cái tổ cần khoảng bao nhiêu viên bùn?', 'How do swallows build their nest and roughly how many mud pellets does one take?'),
            back: q('Hai vợ chồng én tha từng viên bùn nhỏ bằng mỏ đắp chồng lên nhau để khô cứng; mỗi tổ cần khoảng 750 tới 1 400 viên bùn.', 'Both parents carry tiny mud pellets by beak and stack them to dry hard; one nest takes roughly 750 to 1 400 pellets.') },
          { id: 'b8en-r3', front: q('Chim én ăn gì, bắt mồi ra sao và lúc nuôi con bận rộn tới mức nào?', 'What do swallows eat, how do they hunt, and how busy are parents raising chicks?'),
            back: q('Én bắt côn trùng ngay lúc đang bay; lúc chim non ăn mạnh nhất, cha mẹ mang mồi về trung bình khoảng 385 chuyến mỗi ngày.', 'They catch flying insects on the wing; at peak demand, parents average about 385 feeding trips in a day.') },
          { id: 'b8en-r4', front: q('Tổ chim én dưới mái hiên khác gì với tổ yến mà người ta hay nhắc tới?', 'How is a swallow’s mud nest under an eave different from an edible swiftlet nest?'),
            back: q('Tổ chim én đắp bằng từng viên bùn trộn cỏ và lót lông, còn chim yến là loài khác làm tổ bằng nước bọt.', 'Swallows build with mud pellets, grass and feathers, whereas swiftlets are a different bird that uses saliva.') },
          { id: 'b8en-r5', front: q('Cần nhớ quy tắc an toàn nào khi thấy tổ chim én dưới mái hiên?', 'What safety rules matter when you spot a swallow nest under an eave?'),
            back: q('Không trèo thang hay với sào lên coi tổ, không bắt chim non; muốn ngắm thì đứng yên và đứng xa dưới đất.', 'Never climb ladders or poke the nest with poles, never grab chicks; watch quietly from the ground.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
