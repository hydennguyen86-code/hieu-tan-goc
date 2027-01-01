/* Lesson: p8-float-riceball — Bánh trôi nước: mới thả thì chìm, sao luộc một hồi lại nổi? /
 * The floating rice ball: why does it sink first and rise later?
 * Mở rộng KHTN 8 — Vật lí: Khối lượng riêng và lực đẩy Archimedes.
 *
 * Nguồn tham khảo (đọc ngày 2026-12-31; các mục ghi [trích] chỉ đọc phần đã kiểm chứng;
 * các liên kết ngoài không thuộc YouTube được bỏ tiền tố https:// do bộ lọc URL của công cụ):
 * - Science World, Vancouver (www.scienceworld.ca/stories/why-do-pierogies-float/) [trích]:
 *   bánh xếp trước và sau luộc: 29,5 g / 20 ml -> 32,6 g / 30 ml; 27,5 g / 19 ml -> 31,5 g / 34 ml;
 *   khối lượng riêng 1,4–1,5 xuống 0,9–1,1 g/ml; nước sôi 0,96 g/ml.
 * - New Scientist (www.newscientist.com/article/1873562-the-last-word-406/) [trích]:
 *   bọt khí trong bột nở khi nóng như bơm phao; thả vô nước lạnh bánh chìm lại vì khí co lại.
 * - Khoa Vật lí, Đại học Warszawa (zapytajfizyka.fuw.edu.pl/pytania/dlaczego-gotowane-pierogi-wyplywaja-na-powierzchnie/) [trích]:
 *   luộc làm thể tích tăng, khối lượng riêng giảm thấp hơn nước; bọt nước sôi chỉ góp thêm.
 * - Tạp chí Hoá học Đại học Bắc Kinh 2019 (www.dxhx.pku.edu.cn/article/2019/1000-8438/20190112.shtml) [trích]:
 *   thịt viên nổi sau chừng 2 phút mà giữa viên mới khoảng 45 °C, nên nổi chưa chắc chín giữa.
 * - AN TOÀN: NHS (www.nhs.uk/conditions/burns-and-scalds/) [trích]:
 *   bỏng nước sôi làm mát bằng nước mát đang chảy 20 phút; bỏng rộng đi cấp cứu.
 * - Video tham khảo (kiểm 2027-01-01):
 *   + Ẩm thực view Farm, https://www.youtube.com/watch?v=4uC6m-6bnpk [đọc lời thoại, tiếng Việt]
 *   + How Cooking Works, https://www.youtube.com/watch?v=a7fhZtpIBRs [đọc trọn lời thoại, tiếng Anh]
 *
 * Ghi chú: các tình huống thí nghiệm, số liệu trong câu hỏi (c1, c2, p4, p6, a1, a2) và trò 1 đều là giả sử phục vụ luyện tập.
 */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card, D = KL.widgets['p8-float-riceball/lab'].model.draw;
  var path = D.path, rect = D.rect, dot = D.dot, pot = D.pot, riceBall = D.riceBall,
    forceDown = D.forceDown, forceUp = D.forceUp, bowl = D.bowl;

  var INK = '#0f172a', BLUE = '#1d4ed8', GREEN = '#15803d', RED = '#dc2626',
    AMBER = '#d97706', SLATE = '#64748b', LINE = '#334155',
    WATER = '#bfdbfe', BUBBLE = '#f97316';

  function nbVi(s) {
    return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')
      .replace(/(\d) (phút|giây|g|cm³|ml|°C|viên|lần|lượt|câu)(?![a-zà-ỹ²³])/g, '$1\u00a0$2');
  }
  function nbEn(s) {
    return s.replace(/(\d) (min|minutes?|s|g|cm³|ml|°C|balls?|trials?|runs?|cases?)(?![a-z²³])/g, '$1\u00a0$2');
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
    pot(14, 18, 98, 146) + riceBall(63, 140, 14, 2) +
    go(118, 92, 146, 92, BLUE, 3.5) +
    pot(152, 18, 98, 146) + riceBall(201, 66, 20, 4) +
    rect(262, 32, 122, 120, '#f8fafc', SLATE, 2, 12, ' stroke-dasharray="6 4"') +
    same(323, 104, '?', RED, 40) +
    lab(200, 206, 'sao thả chìm, lát lại nổi?', 'sinks first, why rise?', BLUE),
    244
  );

  var figSink = card(
    pot(16, 14, 166, 140) + riceBall(99, 124, 15, 2) +
    forceDown(64, 96, 140) + forceUp(134, 134, 108) +
    rect(198, 28, 186, 114, '#f8fafc', SLATE, 2, 10) +
    lab(291, 58, 'D > nước', 'D > water', RED) +
    lab(291, 106, 'nặng thắng', 'weight wins', INK) +
    lab(200, 188, 'viên bánh sống đặc nằm đáy', 'dense raw ball sits at bottom', RED),
    224
  );

  var figRise = card(
    pot(16, 14, 166, 140) + riceBall(99, 64, 22, 5) +
    forceDown(60, 56, 86) + forceUp(138, 104, 52) +
    rect(198, 28, 186, 114, '#f0fdf4', GREEN, 2, 10) +
    lab(291, 58, 'D < nước', 'D < water', GREEN) +
    lab(291, 106, 'đẩy thắng', 'lift wins', BLUE) +
    lab(200, 188, 'thể tích tăng nên bánh nổi', 'larger volume makes it float', GREEN),
    224
  );

  var figRealNum = card(
    lab(200, 26, 'Số thật ở bảo tàng Canada', 'Canada museum real data', INK) +
    rect(4, 62, 392, 58, '#fff7ed', AMBER, 2, 10) +
    lab(200, 86, 'Trước luộc: 1,4–1,5 g/ml', 'Raw: 1.4–1.5 g/ml', AMBER) +
    rect(4, 132, 392, 58, '#f0fdf4', GREEN, 2, 10) +
    lab(200, 154, 'Chín: 0,9–1,1 (nước 0,96)', 'Cooked: 0.9–1.1 (water 0.96)', GREEN),
    208
  );

  var figSummary = card(
    pot(16, 18, 168, 108) + riceBall(100, 102, 13, 2) + forceDown(64, 80, 112) +
    pot(216, 18, 168, 108) + riceBall(300, 60, 19, 4) + forceUp(338, 96, 52) +
    path('M200,140 V266', '#cbd5e1', 2) +
    lab(102, 168, 'D > nước', 'D > water', RED) +
    lab(298, 168, 'D < nước', 'D < water', GREEN) +
    lab(102, 228, 'nở thể tích', 'grows bigger', AMBER) +
    lab(298, 228, 'xa nồi sôi', 'avoid pot', RED),
    274
  );

  var figC1 = card(
    rect(16, 20, 214, 146, '#f8fafc', LINE, 2, 10) +
    riceBall(70, 100, 15, 2) + go(94, 100, 124, 100, BLUE, 3) + riceBall(168, 86, 24, 4) +
    lab(168, 136, '+3 g', '+3 g', AMBER, 21) +
    rect(246, 36, 136, 114, '#f8fafc', SLATE, 2, 12, ' stroke-dasharray="6 4"') +
    same(314, 106, '?', RED, 38) +
    lab(200, 206, 'nặng thêm 3 g sao vẫn nổi?', 'heavier by 3 g, why float?', BLUE),
    246
  );

  var figC2 = card(
    pot(16, 20, 102, 144) + riceBall(67, 118, 16, 5) +
    pot(128, 20, 102, 144) + riceBall(179, 118, 16, 1) +
    rect(246, 36, 136, 114, '#f8fafc', SLATE, 2, 12, ' stroke-dasharray="6 4"') +
    same(314, 106, '?', RED, 38) +
    lab(200, 206, 'thử cách nào chắc nhất?', 'which test is clearest?', BLUE),
    246
  );

  var figP1 = card(
    pot(16, 20, 214, 146) + riceBall(76, 134, 14, 2) +
    go(100, 114, 132, 82, GREEN, 3.5) + riceBall(166, 68, 21, 4) +
    rect(246, 36, 136, 114, '#f8fafc', SLATE, 2, 12, ' stroke-dasharray="6 4"') +
    same(314, 106, '?', RED, 38) +
    lab(200, 206, 'chuyện nào nổi cùng kiểu?', 'which floats the same way?', BLUE),
    246
  );

  var figP2 = card(
    pot(16, 20, 214, 146) + riceBall(123, 66, 24, 4) +
    rect(246, 36, 136, 114, '#f8fafc', SLATE, 2, 12, ' stroke-dasharray="6 4"') +
    same(314, 106, '?', RED, 38) +
    lab(200, 206, 'bạn Khôi nhầm ở đâu?', 'where is Khoi wrong?', RED),
    246
  );

  var figP3 = card(
    pot(16, 20, 96, 144) + riceBall(64, 62, 20, 4) +
    go(118, 86, 142, 86, BLUE, 3) +
    bowl(146, 62, 86, 78, WATER) +
    rect(246, 36, 136, 114, '#f8fafc', SLATE, 2, 12, ' stroke-dasharray="6 4"') +
    same(314, 106, '?', RED, 38) +
    lab(200, 206, 'thả vô nước lạnh thì sao?', 'dropped in cold water: what?', BLUE),
    246
  );

  var figP4 = card(
    rect(8, 14, 186, 64, '#fff7ed', AMBER, 2, 10, ' class="p4-tile"') +
    lab(101, 38, 'sống 20 cm³', 'raw 20 cm³', AMBER) +
    rect(206, 14, 186, 64, '#eff6ff', BLUE, 2, 10, ' class="p4-tile"') +
    lab(299, 38, '24 g → 27 g', '24 g to 27 g', BLUE) +
    rect(8, 88, 186, 64, '#f0fdf4', GREEN, 2, 10, ' class="p4-tile"') +
    lab(101, 112, '0,9 g/cm³', '0.9 g/cm³', GREEN) +
    rect(206, 88, 186, 64, '#f8fafc', SLATE, 2, 10, ' stroke-dasharray="6 4"') +
    same(299, 130, '?', RED, 30) +
    lab(200, 198, 'nở thêm bao nhiêu cm³?', 'extra volume in cm³?', RED),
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
      ['A', '3', '6'],
      ['B', '8', '0'],
      ['C', '4', '1'],
      ['D', '6', '4']
    ];
    var s = lab(52, 28, 'Loại', 'Mix', INK) +
      lab(176, 28, 'Nổi (ph)', 'Rise (m)', BLUE) +
      lab(314, 28, 'Bể (/20)', 'Split (/20)', RED) +
      path('M4,62 H396', SLATE, 2);
    rows.forEach(function (r, i) {
      var y0 = 68 + 68 * i;
      s += rect(4, y0, 392, 64, '#ffffff', '#94a3b8', 1.4, 6,
        ' class="trow" data-mix="' + r[0] + '" data-min="' + r[1] + '" data-split="' + r[2] + '"') +
        same(52, y0 + 40, r[0], INK) +
        same(176, y0 + 40, r[1], INK) +
        same(314, y0 + 40, r[2], INK);
    });
    return card(s + lab(200, 364, 'quán chọn công thức nào?', 'which mix fits the shop?', BLUE), 404);
  })();

  var figA1 = card(
    pot(16, 48, 96, 114) + riceBall(64, 88, 17, 4) +
    pot(126, 20, 104, 142) + riceBall(178, 140, 13, 2) +
    rect(246, 36, 136, 114, '#f8fafc', SLATE, 2, 12, ' stroke-dasharray="6 4"') +
    same(314, 106, '?', RED, 38) +
    lab(200, 206, 'nghi gì và kiểm sao?', 'suspect what and test how?', BLUE),
    246
  );

  var figA2 = card(
    pot(16, 28, 96, 134) + rect(14, 20, 100, 10, LINE, INK, 1.5, 4) + riceBall(64, 124, 14, 2) +
    pot(128, 28, 96, 134) + riceBall(176, 124, 14, 2) +
    rect(246, 36, 136, 114, '#f8fafc', SLATE, 2, 12, ' stroke-dasharray="6 4"') +
    same(314, 106, '?', RED, 38) +
    lab(200, 206, 'so đậy nắp và mở nắp sao?', 'compare lid vs open how?', BLUE),
    246
  );

  var figA3 = card(
    /* Không vẽ trẻ em đứng cạnh nồi, không vẽ tay thò vô nồi, không vẽ lửa to */
    rect(16, 20, 214, 146, '#f8fafc', LINE, 2, 10) +
    pot(62, 40, 122, 104) + riceBall(106, 78, 15, 3) + riceBall(144, 84, 15, 3) +
    rect(246, 36, 136, 114, '#f8fafc', SLATE, 2, 12, ' stroke-dasharray="6 4"') +
    same(314, 106, '?', RED, 38) +
    lab(200, 206, 'con nói gì và làm gì?', 'what do you say and do?', INK),
    246
  );

  var altSink = q('Nồi xám đậm chứa nước xanh dương nhạt, viên bánh trắng nhỏ nằm đáy với mũi tên trọng lượng đỏ dài hơn mũi tên lực đẩy xanh lá.',
    'Dark grey pot with light blue water; small white rice ball at the bottom with red weight arrow longer than green buoyant arrow.');
  var altRise = q('Nồi xám đậm chứa nước xanh dương nhạt, viên bánh trắng to hơn có chấm cam bọt khí nổi lên mặt với mũi tên lực đẩy xanh lá dài hơn mũi tên trọng lượng đỏ.',
    'Dark grey pot with light blue water; larger white rice ball with orange bubbles rising to the top, green buoyant arrow longer than red weight arrow.');
  var altReal = q('Hai khung số thật từ bảo tàng khoa học ở Canada: trước luộc 1,4 đến 1,5 g/ml; luộc xong 0,9 đến 1,1 g/ml, nước sôi 0,96 g/ml.',
    'Two real-figure cards from a Canadian science museum: raw 1.4–1.5 g/ml; cooked 0.9–1.1 g/ml; boiling water 0.96 g/ml.');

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
    id: 'p8-float-riceball',
    version: 1,
    minutes: 30,
    summary: q('Bài mở rộng Khối lượng riêng và lực đẩy: viên bánh trôi mới thả chìm nghỉm, sao luộc một hồi lại tự nổi?',
      'A Density and buoyancy extension: a raw rice ball sinks straight down—why does it rise after boiling?'),
    terms: [
      q('khối lượng riêng', 'density'),
      q('khối lượng', 'mass'),
      q('thể tích', 'volume'),
      q('trọng lượng', 'weight'),
      q('lực đẩy Archimedes', 'Archimedes’ buoyant force'),
      q('nở vì nhiệt', 'thermal expansion'),
      q('truyền nhiệt', 'heat transfer')
    ],
    videos: [
      { kind: 'video', lang: 'vi', source: 'Ẩm thực view Farm', verified: '2027-01-01',
        title: q('Nặn và luộc bánh trôi: coi bánh nổi dần lên', 'Making and boiling floating rice balls (in Vietnamese)'),
        url: 'https://www.youtube.com/watch?v=4uC6m-6bnpk' },
      { kind: 'video', lang: 'en', source: 'How Cooking Works', verified: '2027-01-01',
        title: q('Vì sao bánh luộc nổi lên? (tiếng Anh)', 'Why dumplings float, and are they really done?'),
        url: 'https://www.youtube.com/watch?v=a7fhZtpIBRs' }
    ],
    steps: {
      hook: {
        scenario: q('Mùng ba tháng ba, cả nhà ngồi nặn bánh trôi. Ngoại thả từng viên trắng vô nồi nước sôi, viên nào cũng chìm nghỉm xuống đáy. Ngoại nói: chờ đi, lát nó tự lên. Vài phút sau, từng viên một rời đáy, lắc lư rồi nổi lềnh bềnh, đúng như câu thơ Hồ Xuân Hương: bảy nổi ba chìm với nước non.',
          'On the third day of the third lunar month, the family rolls rice balls. Grandma drops each white ball into boiling water and every one sinks. Minutes later, one by one they rise and bob at the top—just like Ho Xuan Huong’s verse of seven rising and three sinking.'),
        prompt: q('Không ai thêm gì vô nồi, vì sao viên bánh trôi lúc mới thả thì chìm mà luộc một hồi lại nổi lên?',
          'With nothing added to the pot, why does a rice ball sink at first and float after boiling for a while?'),
        figure: { svg: figHook, alt: q('Nồi bên trái có viên bánh trắng nhỏ nằm đáy; mũi tên sang nồi bên phải có viên bánh to hơn nổi trên mặt nước cạnh dấu hỏi.', 'Left pot shows a small white rice ball at the bottom; arrow points to right pot with a larger ball floating near the surface beside a question mark.') },
        options: [
          { text: q('Viên bánh gặp nước sôi bốc hơi mất nhiều bột nên nhẹ hẳn cân đi rồi nổi lên mặt nước', 'The ball loses flour into the boiling water, becoming much lighter so it floats to the top') },
          { text: q('Bánh nóng lên thì bột phồng và bọt khí bên trong nở ra, thể tích tăng nên lực đẩy thắng', 'Heat swells the dough and expands trapped air bubbles, increasing volume so buoyancy wins') },
          { text: q('Bọt nước sôi từ đáy nồi đẩy mạnh liên tục hất viên bánh dính lên trên mặt nước', 'Vigorous boiling bubbles from the pot bottom keep kicking and holding the ball at the top') }
        ],
        answer: 1,
        reveal: q('Nước sôi truyền nhiệt vô bánh làm hạt bột hút nước phồng lên và bọt khí kẹt trong bột nở ra. Viên bánh to lên, chiếm nhiều nước hơn nên lực đẩy Archimedes thắng trọng lượng.',
          'Boiling water heats the ball, swelling the dough and expanding trapped air bubbles. The larger volume displaces more water until Archimedes’ buoyant force beats weight.')
      },
      explore: {
        intro: q('Viên bánh mẫu giả sử ở trò 1 lấy từ ngăn mát, thả vô nước sôi 4 phút thì nổi. Con đoán trước rồi mới xem kết quả. Mỗi câu chỉ tính lần đầu.',
          'The supposed sample ball in game 1 starts chilled and floats in 4 min in boiling water. Guess first, then see the result. Only your first guess counts.'),
        widget: 'p8-float-riceball/lab',
        tasks: [
          { id: 'p8bg-t1', auto: true, text: q('Mở Mấy phút thì nổi? Đoán đúng ngay lần đầu ở 4 câu.', 'Open How many minutes to float? Get 4 cases right on the first guess.') },
          { id: 'p8bg-t2', auto: true, text: q('Mở Thứ nào đang làm việc? Đoán đúng ngay lần đầu ở 4 câu.', 'Open Which part is doing the job? Get 4 cases right on the first guess.') },
          { id: 'p8bg-t3', auto: false, text: q('Tự trả lời rồi đánh dấu: ở trò 1, thay đổi nào làm bánh nổi sớm hơn, lâu hơn hay vẫn thế?', 'Answer for yourself, then tick: in game 1, which changes make floating faster, slower, or unchanged?') }
        ]
      },
      why: {
        blocks: [
          {
            type: 'chain',
            title: q('So khối lượng riêng để biết chìm hay nổi', 'Compare density to tell sinking from floating'),
            items: [
              { svg: figSink, alt: altSink,
                text: q('So **khối lượng riêng** (D = m : V) với nước; viên sống đặc nên **trọng lượng** thắng.', 'Compare **density** (D = m / V) with water; a dense raw ball’s **weight** wins.') },
              { svg: figRise, alt: altRise,
                text: q('Nước sôi **truyền nhiệt** vô bánh: bột phồng lên và bọt khí **nở vì nhiệt** làm **thể tích** tăng.', 'Boiling water does **heat transfer**: dough swells and air shows **thermal expansion**, increasing **volume**.') },
              { svg: figRise, alt: altRise,
                text: q('Chiếm chỗ nhiều nước hơn nên **lực đẩy Archimedes** lớn lên; khi D bánh nhỏ hơn nước thì bánh nổi.', 'Displacing more water raises **Archimedes’ buoyant force**; once the ball’s D drops below water, it floats.') }
            ]
          },
          { type: 'callout', kind: 'myth', text: q('Bánh chín nhẹ cân đi nên nổi? Không: chìm nổi do so khối lượng riêng, không chỉ coi nặng nhẹ.', 'Do cooked balls float by losing weight? No: sinking or floating depends on density, not mass alone.') },
          {
            type: 'check',
            question: mc('p8bg-c1', 'explain',
              q('Giả sử con cân lại thấy viên bánh chín nặng hơn lúc sống 3 g vì hút thêm nước, vậy mà vẫn nổi. Vì sao?',
                'Suppose weighing shows a cooked rice ball is 3 g heavier than when raw from absorbing water, yet it still floats. Why?'),
              [
                [q('Vì phần nước viên bánh hút vô vốn nhẹ hơn nước đang sôi', 'Because the absorbed water is lighter than boiling water'),
                  q('Nước bánh hút vô lấy từ đâu ra? Đề nói bánh nặng thêm, vậy còn đại lượng nào trong D = m : V cũng đổi?', 'Where did the soaked-in water come from? Mass went up, so what else in D = m / V changed?')],
                [q('Vì thể tích tăng mạnh hơn khối lượng, nên khối lượng riêng vẫn giảm', 'Because volume grew far more than mass did, so density still dropped'),
                  q('Trong D = m : V, khi thể tích V tăng mạnh hơn khối lượng m thì khối lượng riêng D vẫn giảm xuống thấp hơn nước.', 'In D = m / V, when volume V rises far more than mass m, density D drops below water.'), true],
                [q('Vì chiếc cân điện tử bị nhảy sai số tăng thêm 3 g do viên bánh vừa vớt lên còn nóng', 'Because the kitchen scale misread an extra 3 g simply because the freshly lifted ball was hot'),
                  q('Đề nói bánh hút thêm nước nên nặng thêm thật. Con thử coi công thức D = m : V còn đại lượng nào?', 'The ball really gained water. What other quantity is in D = m / V?')],
                [q('Vì nước trong nồi sôi cạn bớt đi nên lực đẩy của phần nước còn lại tự tăng mạnh hơn', 'Because boiling reduced the water level in the pot, making the remaining water push harder'),
                  q('Nước cạn bớt thì 1 cm³ nước còn lại có nặng hơn không? Cái gì trong nồi đã đổi cỡ?', 'If some water boils off, does 1 cm³ of what is left weigh more? What in the pot changed size?')]
              ],
              q('Dù khối lượng tăng thêm 3 g, thể tích viên bánh tăng nhiều hơn hẳn nhờ bột phồng và bọt khí nở ra. Vì D = m : V nên khối lượng riêng vẫn giảm xuống thấp hơn nước.',
                'Even with 3 g more mass, volume grows far more as dough swells and air expands. Since D = m / V, overall density still falls below water.'),
              { svg: figC1, alt: q('Viên bánh sống nhỏ chuyển mũi tên sang viên bánh chín to hơn ghi cộng 3 g cạnh dấu hỏi.', 'Small raw rice ball with arrow to larger cooked ball labeled +3 g beside a question mark.') })
          },
          {
            type: 'chain',
            title: q('Hai số đo thật ở bảo tàng khoa học Canada', 'Two real figures from a Canadian science museum'),
            items: [
              { svg: figRealNum, alt: altReal,
                text: q('Bảo tàng khoa học ở Canada đo bánh xếp trước khi luộc có D chừng 1,4 tới 1,5 g mỗi ml.', 'A Canadian science museum measured raw dumplings at roughly 1.4 to 1.5 g per ml.') },
              { svg: figRealNum, alt: altReal,
                text: q('Luộc xong D giảm còn chừng 0,9 tới 1,1 g mỗi ml, trong khi nước sôi là 0,96 g mỗi ml.', 'After boiling, density fell to about 0.9 to 1.1 g per ml, compared to 0.96 for boiling water.') }
            ]
          },
          { type: 'callout', kind: 'myth', text: q('Nước sôi sùng sục hất viên bánh lên? Không: bọt nước chỉ giúp chút ít, hạ lửa êm rồi bánh vẫn nổi.', 'Do boiling bubbles kick the ball up? No: bubbles help only slightly; on a gentle simmer it still floats.') },
          {
            type: 'check',
            question: mc('p8bg-c2', 'real-world',
              q('Giả sử bếp thử nghiệm muốn biết bọt khí kẹt trong bột có làm bánh nổi sớm hơn không. Cách nào chắc nhất?',
                'Suppose a test kitchen wants to verify whether trapped air bubbles make rice balls float sooner. Which test is clearest?'),
              [
                [q('Luộc 10 viên bánh trôi bột nếp cùng lúc với 10 viên cá viên đông lạnh rồi bấm giờ xem bên nào nổi trước', 'Boil 10 glutinous rice balls alongside 10 frozen fish balls and time which group floats first'),
                  q('Khác hẳn nguyên liệu và độ lạnh giữa bánh trôi với cá viên thì sao tách riêng được vai trò bọt khí?', 'Comparing two totally different foods mixes ingredients and temperature—is that a fair test?')],
                [q('Chỉ luộc 10 viên bánh trôi nhào tay bình thường trong nồi nước sôi rồi bấm giờ từng viên lúc nổi lên', 'Boil only 10 hand-kneaded rice balls in boiling water and time each one until it floats'),
                  q('Không có nhóm đối chứng ít bọt khí hơn thì lấy gì so để biết bọt khí có giúp nổi sớm không?', 'Without a low-air comparison group, how can you tell whether trapped air speeds up floating?')],
                [q('Đi hỏi mười người bán chè trôi nước lâu năm xem họ có thấy nhào kĩ giúp bánh nổi sớm hơn không', 'Ask ten experienced dessert sellers whether thorough kneading makes rice balls float sooner'),
                  q('Kinh nghiệm truyền miệng có đo tách riêng lượng bọt khí bằng đồng hồ bấm giờ trong cùng nồi không?', 'Can informal opinions isolate trapped air as reliably as a timed controlled test?')],
                [q('Cùng mẻ bột và khối lượng: 10 viên nhào thường, 10 viên máy hút bớt khí; luộc cùng nồi, bấm giờ', 'Same dough and mass: 10 normal balls and 10 vacuum-degassed balls; boil in one pot, time each'),
                  q('Giữ cùng mẻ bột, cùng khối lượng và cùng nồi, chỉ đổi lượng bọt khí trên 10 viên mỗi nhóm mới so chuẩn.', 'Matching dough, mass, and pot across 10 normal vs 10 degassed balls isolates trapped air cleanly.'), true]
              ],
              q('Bếp thử nghiệm dùng cùng mẻ bột, cùng khối lượng mỗi viên: 10 viên nhào thường và 10 viên đã hút bớt khí, luộc chung một nồi và bấm giờ từng viên.',
                'The test kitchen uses one dough batch and equal mass per ball: 10 normal vs 10 degassed balls boiled in the same pot and timed individually.'),
              { svg: figC2, alt: q('Hai nồi thí nghiệm: bên trái viên bánh nhiều chấm cam bọt khí, bên phải viên bánh rất ít chấm cam cạnh dấu hỏi.', 'Two test pots: left ball with many orange air dots, right ball with one dot beside a question mark.') })
          },
          { type: 'callout', kind: 'warning', text: q('Để người lớn thả và vớt bánh, đứng xa nồi nước sôi. Bị bỏng: xả nước mát 20 phút, gọi người lớn. Bỏng rộng: gọi 115 hoặc 113.',
            'Let adults drop and scoop balls; stay back from boiling pots. Burns: run cool water 20 min, call an adult. Large burn: call 115 or 113.') }
        ]
      },
      summary: {
        figure: { svg: figSummary, alt: q('Tóm tắt: viên sống có D lớn hơn nước nên chìm, nở to có D nhỏ hơn nước nên nổi, luôn đứng xa nồi sôi.', 'Summary: raw ball has D > water and sinks; swollen ball has D < water and floats; stay clear of boiling pots.') },
        keyPoints: [
          { svg: figSink, alt: altSink, text: q('Viên bánh sống đặc, D lớn hơn nước nên chìm xuống đáy.', 'Raw rice balls are dense, with D above water, so they sink.') },
          { svg: figRise, alt: altRise, text: q('Nước sôi làm bột phồng, bọt khí nở nên thể tích tăng.', 'Boiling swells dough and expands trapped air, increasing ball volume.') },
          { svg: figRise, alt: altRise, text: q('Khi D bánh xuống thấp hơn nước, lực đẩy nâng bánh nổi.', 'Once ball density drops below water, buoyancy lifts it up.') },
          { svg: figRealNum, alt: altReal, text: q('Bánh xếp giảm từ 1,4–1,5 xuống 0,9–1,1 g/ml sau luộc.', 'Dumplings drop from 1.4–1.5 to 0.9–1.1 g/ml after boiling.') },
          { svg: figA3, alt: q('Đứng xa nồi nước sôi; bị bỏng xả nước mát 20 phút, bỏng rộng gọi 115 hoặc 113.', 'Stay clear of boiling pots; cool burns 20 min, large burns call 115 or 113.'), text: q('Đứng xa nồi sôi; bị bỏng xả nước mát 20 phút.', 'Stay clear of boiling pots; cool burns under water 20 min.') }
        ],
        links: [
          { lesson: 'p8-buoyancy', note: q('Nối bài Lực đẩy Archimedes: thể tích tăng làm lực đẩy lớn lên thắng trọng lượng.', 'Links to Buoyancy: larger volume increases buoyant force past weight.') },
          { lesson: 'p8-density', note: q('Nối bài Khối lượng riêng: tính D = m : V để xét vật chìm hay nổi.', 'Links to Density: compute D = m / V to check sinking or floating.') }
        ]
      },
      practice: {
        questions: [
          mc('p8bg-p1', 'connect',
            q('Nối bài Lực đẩy Archimedes: bánh nổi nhờ thể tích tăng mà khối lượng đổi ít. Chuyện nào cũng nổi theo cách đó?',
              'Link to Archimedes’ buoyant force: the ball floats as volume grows while mass barely changes. Which event floats the same way?'),
            [
              [q('Thợ lặn bơm khí từ bình vô túi áo lặn làm áo phồng và nâng người lên', 'A diver pumps air from a tank into a vest so it swells and lifts them'),
                q('Khối lượng cả người và bình không đổi, nhưng bơm khí làm tăng thể tích nên lực đẩy lớn lên nâng thợ lặn.', 'Total mass stays the same while inflating the vest increases volume, boosting buoyancy to lift the diver.'), true],
              [q('Chiếc ghe chở đầy lúa đang chìm sâu, bốc dỡ bớt nửa số bao lên bờ thì thân ghe nhô cao hơn', 'A loaded rice boat rides low, and unloading half its sacks onto the bank makes the hull rise'),
                q('Dỡ bớt hàng là giảm mạnh khối lượng của ghe, có giống kiểu tăng thể tích mà khối lượng đổi ít không?', 'Unloading cargo cuts the boat’s mass—is that the same as increasing volume with little mass change?')],
              [q('Quả trứng gà đang nằm dưới đáy ly nước lọc, khuấy thêm nhiều muối vô nước thì trứng nổi lên', 'A raw egg sits at the bottom of plain water, then floats after plenty of salt is stirred into the water'),
                q('Hoà thêm muối là tăng khối lượng riêng của chất lỏng bên ngoài, có phải tăng thể tích quả trứng không?', 'Adding salt raises the liquid’s density—did the egg’s own volume increase?')],
              [q('Khúc gỗ khô vốn có khối lượng riêng nhỏ hơn nước nên vừa thả xuống mặt sông là nổi liền', 'A dry log already has lower density than water, so it floats immediately upon hitting the river'),
                q('Khúc gỗ nổi sẵn từ đầu, đâu có chuyện đang chìm rồi tăng thể tích mới nổi lên?', 'A dry log floats from the start without swelling from sinking to floating, right?')]
            ],
            q('Khi thợ lặn bơm khí từ bình đeo lưng vô túi áo lặn, tổng khối lượng giữ nguyên còn thể tích tăng lên, làm lực đẩy Archimedes thắng trọng lượng giống viên bánh trôi.',
              'Pumping air from a worn tank into a buoyancy vest keeps total mass constant while increasing volume, so buoyant force wins just like in a rice ball.'),
            { svg: figP1, alt: q('Nồi nước có viên bánh nhỏ ở đáy nối mũi tên xanh lá tới viên bánh to hơn ở trên cạnh dấu hỏi.', 'Pot showing a small ball at the bottom with a green arrow up to a larger ball near the top beside a question mark.') }),
          mc('p8bg-p2', 'find-error',
            q('Bạn Khôi nói: “Viên bánh nào nổi lên mặt nồi là chín tới tận giữa rồi, vớt ra ăn liền.” Bạn Khôi nhầm ở đâu?',
              'Khoi says: “Any rice ball that floats to the surface is cooked right through to the centre—scoop and eat it.” Where is Khoi wrong?'),
            [
              [q('Nhầm vì viên bánh nào nổi lên là do bị vỡ nát vỏ bột bên ngoài nên nhân bên trong trôi mất rồi', 'Wrong because floating only happens when the outer dough cracks open and the filling leaks out'),
                q('Bánh còn nguyên vẹn có nổi được không? Vậy nổi lên cho ta biết điều gì về viên bánh?', 'Can an unbroken ball float too? So what does floating tell us about it?')],
              [q('Nhầm vì nước sôi chỉ làm chín phần nhân ở giữa trước rồi mới truyền nhiệt dần ra lớp vỏ ngoài', 'Wrong because boiling water cooks the inner centre first and only heats the outer dough later'),
                q('Nhiệt từ nước sôi truyền từ ngoài vô trong hay từ trong ra ngoài? Phần nào chín sau cùng?', 'Does heat travel from outside in or inside out—which part finishes cooking last?')],
              [q('Nhầm vì nổi chỉ báo D đã nhỏ hơn nước; nhiệt đi từ ngoài vô nên giữa viên to có thể còn sống', 'Wrong because floating only shows D is below water; heat moves inward so a large centre may stay raw'),
                q('Nổi chỉ cho biết khối lượng riêng cả viên đã thấp hơn nước, chưa chắc nhiệt đã thấm đủ để chín tận lõi.', 'Floating only proves average density dropped below water; heat moving inward may not have cooked a thick centre yet.'), true],
              [q('Nhầm vì bánh nổi lên là đã chín quá lâu, phải vớt ra sớm hơn từ lúc nó còn nằm dưới đáy nồi', 'Wrong because a floating ball is already overcooked and should be scooped out earlier, while still at the bottom'),
                q('Lúc còn nằm đáy, bánh đã nhận nhiều nhiệt hơn hay ít hơn lúc đã nổi?', 'While at the bottom, has the ball taken in more or less heat than when it floats?')]
            ],
            q('Nổi lên chỉ chứng tỏ khối lượng riêng trung bình của viên bánh đã nhỏ hơn nước. Nhiệt truyền từ ngoài vô trong nên giữa viên bánh to vẫn có thể chưa chín hẳn.',
              'Floating only shows average density is below water. Because heat conducts from outside in, the centre of a large ball can still be undercooked.'),
            { svg: figP2, alt: q('Viên bánh trắng nổi trên mặt nước cạnh khung dấu hỏi.', 'A white rice ball floating beside a question mark.') }),
          mc('p8bg-p3', 'what-if',
            q('Giả sử người lớn vớt viên bánh đang nổi lên rồi thả liền vô tô nước lạnh. Chuyện gì dễ xảy ra?',
              'Suppose an adult scoops out a floating rice ball and drops it straight into a bowl of cold water. What easily happens?'),
            [
              [q('Viên bánh nở to thêm nữa rồi nổi cao hơn, vì gặp nước lạnh thì bột hút thêm nước nhanh hơn trước', 'The ball swells more and floats higher, because cold water soaks into the dough faster than before'),
                q('Khí nóng thì nở, vậy gặp lạnh khí sẽ thế nào?', 'Hot air expands, so what does air do when it gets cold?')],
              [q('Bọt khí trong bánh nguội và co lại, thể tích giảm, khối lượng riêng tăng nên viên bánh dễ chìm lại', 'Air bubbles inside cool and shrink, reducing volume and raising density so the ball easily sinks again'),
                q('Gặp nước lạnh, khí trong bánh co lại làm giảm thể tích và tăng khối lượng riêng nên bánh dễ chìm xuống đáy tô.', 'In cold water, trapped air contracts, shrinking volume and raising density so the ball sinks back down.'), true],
              [q('Viên bánh vẫn nổi y như cũ, vì bánh đã chín rồi thì nước nóng hay nước lạnh cũng như nhau thôi', 'The ball floats just as before, because once it is cooked, hot or cold water makes no difference at all'),
                q('Chìm hay nổi tuỳ vô bánh chín hay sống, hay tuỳ vô khối lượng riêng? Nguội đi thì cỡ bánh có đổi không?', 'Does floating depend on being cooked, or on density? Does the ball’s size change as it cools?')],
              [q('Viên bánh nổi cao hơn hẳn, vì nước lạnh đẩy mạnh hơn nước sôi mà cỡ bánh thì giữ nguyên', 'The ball floats much higher, because cold water pushes harder while the ball keeps its size'),
                q('Nước lạnh có đẩy nhỉnh hơn một chút. Nhưng bọt khí bên trong gặp lạnh có giữ nguyên cỡ không?', 'Cold water does push slightly harder. But do the air bubbles inside keep their size in the cold?')]
            ],
            q('Trong tô nước lạnh, bọt khí bên trong viên bánh nguội đi và co lại. Thể tích giảm làm khối lượng riêng tăng lên, vượt nước lạnh nên viên bánh dễ chìm lại.',
              'In cold water, the trapped air bubbles cool and contract. Losing volume raises density above cold water, so the ball easily sinks again.'),
            { svg: figP3, alt: q('Nồi nước sôi có viên bánh nổi, mũi tên sang tô nước lạnh cạnh khung dấu hỏi.', 'A boiling pot with a floating ball and an arrow to a bowl of cold water beside a question mark.') }),
          {
            id: 'p8bg-p4', type: 'numeric', kind: 'compute',
            prompt: q('Giả sử viên bánh sống nặng 24 g, thể tích 20 cm³. Luộc xong nặng 27 g và có khối lượng riêng 0,9 g/cm³. Nó nở thêm mấy cm³?',
              'Suppose a raw rice ball has mass 24 g and volume 20 cm³. Boiled, it weighs 27 g with density 0.9 g/cm³. How many cm³ did it expand by?'),
            figure: { svg: figP4, alt: q('Ba ô số liệu: sống 24 g và 20 cm³; chín 27 g; D bằng 0,9 g/cm³; và ô dấu hỏi nở thêm bao nhiêu cm³.', 'Three data tiles: raw 24 g and 20 cm³; cooked 27 g; D = 0.9 g/cm³; plus question mark for extra cm³.') },
            answer: 10, tolerance: 0, unit: q('cm³', 'cm³'),
            commonErrors: [
              { value: 30, feedback: q('Con đã tìm đúng cỡ bánh lúc chín. Đề hỏi bánh nở thêm bao nhiêu, vậy còn phải so với số nào?', 'You found the cooked size. The question asks how much it grew, so which number do you compare it with?') },
              { value: 3, feedback: q('Con vừa so hai khối lượng. Đề hỏi cm³, vậy phải so hai đại lượng nào?', 'You compared two masses. The question asks for cm³, so which two quantities should you compare?') },
              { value: 4.3, feedback: q('Từ D = m : V, muốn tìm V thì lấy m chia hay nhân với D?', 'From D = m / V, do you divide or multiply m by D to get V?') }
            ],
            wrongFeedback: q('Chưa đúng. Lúc chín viên bánh chiếm bao nhiêu cm³, và lúc sống thì sao?', 'Not yet. How many cm³ does the cooked ball fill, and how many did the raw one fill?'),
            hint: q('Con dùng D = m : V cho viên bánh chín trước. Đề đã cho khối lượng và D lúc chín rồi, tìm được gì?', 'Use D = m / V for the cooked ball first. You know its mass and D, so what can you find?'),
            explain: q('Thể tích viên bánh sau luộc là V = 27 : 0,9 = 30 cm³. So với lúc sống 20 cm³, viên bánh nở thêm 30 − 20 = 10 cm³.',
              'Cooked volume is V = 27 / 0.9 = 30 cm³. Compared with the raw 20 cm³, the ball expanded by 30 − 20 = 10 cm³.')
          },
          {
            id: 'p8bg-p5', type: 'order', kind: 'explain',
            prompt: q('Sắp xếp 5 chặng làm viên bánh trôi từ chìm thành nổi theo đúng thứ tự.',
              'Put these 5 stages of a rice ball going from sinking to floating in the right order.'),
            figure: { svg: figP5, alt: q('Năm ô số trống đánh số 1, 2, 3, 4, 5 nối nhau bằng mũi tên.', 'Five empty numbered boxes 1, 2, 3, 4, 5 joined by arrows.') },
            items: [
              { text: q('Viên bánh chìm xuống đáy', 'The rice ball sinks to the bottom') },
              { text: q('Nhiệt từ nước sôi truyền vô viên bánh', 'Heat from boiling water enters the ball') },
              { text: q('Bột phồng, bọt khí nở ra', 'Dough swells and air bubbles expand') },
              { text: q('Khối lượng riêng xuống thấp hơn nước', 'Density drops below that of water') },
              { text: q('Viên bánh rời đáy nổi lên', 'The rice ball lifts off and floats') }
            ],
            wrongFeedback: q('Chưa đúng trình tự. Con tìm xem chặng nào phải xảy ra rồi thì chặng kia mới bắt đầu được?', 'Not the right order yet. Which stage must happen before another can begin?'),
            hint: q('Bánh muốn đổi cỡ thì trước đó phải nhận thứ gì? Đổi cỡ rồi thì đại lượng nào đổi theo?', 'What must the ball take in before it can change size? Once its size changes, what else changes?'),
            explain: q('Viên bánh chìm xuống đáy, nhận nhiệt từ nước sôi, bột phồng cùng bọt khí nở ra làm khối lượng riêng nhỏ hơn nước rồi bánh rời đáy nổi lên.',
              'The ball sinks, absorbs heat from boiling water, dough swells and air expands, density falls below water, and the ball rises to float.')
          },
          mc('p8bg-p6', 'real-world',
            q('Bảng bốn công thức bột giả sử (3 tới 8 phút, 0 tới 6 viên bể trong 20 viên): quán cần nổi tối đa 5 phút và bể không quá 2 viên. Chọn loại nào?',
              'Four supposed dough mixes (3 to 8 min, 0 to 6 split out of 20): a shop needs floating within 5 min and at most 2 split. Which mix?'),
            [
              [q('Loại A, vì chỉ cần 3 phút là nổi sớm nhất trong cả bốn công thức ở bảng', 'Mix A, because rising in 3 min is the fastest time among all four mixes'),
                q('Loại A nổi nhanh, nhưng bể 6 viên thì quán có chịu không?', 'Mix A floats fast, but is 6 split balls acceptable to the shop?')],
              [q('Loại B, vì không bể viên nào (0 viên) nên giữ trọn dáng đẹp nhất bảng', 'Mix B, because 0 split balls keeps the neatest shape of all four mixes'),
                q('Loại B không bể, nhưng chờ 8 phút thì có kịp mức quán cần không?', 'Mix B has no splits, but is 8 minutes within the shop’s limit?')],
              [q('Loại C, vì nổi trong 4 phút và chỉ bể 1 viên nên đạt đúng cả hai yêu cầu', 'Mix C, because 4 min to float and 1 split ball both meet the shop’s two limits'),
                q('Loại C đạt cả hai: 4 phút là dưới 5 phút, bể 1 viên là dưới 2 viên.', 'Mix C meets both: 4 min is under 5, and 1 split is under 2.'), true],
              [q('Loại D, vì nổi nhanh hơn loại B hai phút và bể ít hơn loại A hai viên', 'Mix D, because it floats two minutes faster than B and splits two fewer than A'),
                q('Con đem 6 phút và 4 viên bể so với hai mức quán cần coi sao?', 'Compare 6 minutes and 4 splits with the shop’s two limits. What do you find?')]
            ],
            q('Loại A bể quá nhiều (6 > 2); loại B nổi quá chậm (8 > 5); loại D trượt cả hai (6 phút; 4 viên). Chỉ loại C (4 phút; 1 viên bể) đạt cả hai yêu cầu.',
              'Mix A splits too many (6 > 2); Mix B is too slow (8 > 5); Mix D misses both (6 min; 4 split). Only Mix C (4 min; 1 split) passes both.'),
            { svg: figP6, alt: q('Bảng bốn công thức bột giả sử A, B, C, D với cột số phút tới lúc nổi và số viên bị bể trong 20 viên.', 'Table of four supposed mixes A, B, C, D showing minutes to float and split balls out of 20.') })
        ]
      },
      apply: {
        intro: q('Hai tình huống giả sử ở quán chè trôi nước, cùng một tình huống an toàn ngay trong bếp nhà mình.',
          'Two supposed dessert-shop cases, plus one real safety moment right in the kitchen.'),
        questions: [
          mc('p8bg-a1', 'real-world',
            q('Giả sử quán bật hai bếp cùng lúc, thả bánh cùng mẻ cùng lúc; nồi trái nổi sau 4 phút, nồi phải đầy gấp đôi nước thì 10 phút vẫn nằm đáy. Nghi gì và kiểm sao?',
              'Suppose a shop lights two stoves together and drops same-batch balls together; the left pot floats in 4 min, while the double-water right pot stays sunk at 10 min. Suspect what and test how?'),
            [
              [q('Nghi nước nồi phải chưa sôi lúc thả; đo nhiệt độ hai nồi, chờ sôi hẳn rồi thả 10 viên cùng mẻ bấm giờ', 'Suspect the right pot was not boiling; check both temps, wait for a full boil, retime 10 same-batch balls'),
                q('Đầy gấp đôi nước nên nồi phải nóng chậm hơn; đo nhiệt độ, chờ sôi hẳn rồi thử lại 10 viên cùng mẻ kiểm tra đúng nguyên nhân.', 'Double water heats slower; checking temperatures and retesting 10 same-batch balls at a full boil confirms the cause.'), true],
              [q('Nghi nồi phải có nước sâu quá làm áp suất đè bẹp bọt khí; cứ để yên bếp đó và chỉ thả thêm nhiều bột vô nồi', 'Suspect deeper water crushed the bubbles; leave the stove as is and simply drop more flour into the pot'),
                q('Nồi đầy gấp đôi nước sâu hơn có vài xăng-ti-mét; sao hai nồi bật cùng lúc lại nóng khác nhau?', 'A few centimetres of extra depth cannot crush bubbles—why did two pots lit together heat differently?')],
              [q('Nghi mẻ bột bên nồi phải bị hư hoàn toàn; đổ bỏ hết mẻ bánh mà không đo nhiệt độ nước hai nồi', 'Suspect the dough batch in the right pot was spoiled; throw away the whole batch without checking water temperatures'),
                q('Đề đã cho biết hai nồi thả bánh từ cùng một mẻ; khác biệt nằm ở lượng nước hay ở mẻ bột?', 'Both pots received balls from the same batch—was the difference in the dough or in the water heating?')],
              [q('Nghi cái nồi bên phải bị lỗi vật liệu; thay ngay bếp khác mà không kiểm tra nước trong nồi đã sôi chưa', 'Suspect the right pot’s metal is faulty; swap stoves immediately without checking if the water boiled'),
                q('Nồi phải đựng gấp đôi lượng nước nên cần lâu hơn để sôi; bước kiểm tra đơn giản nhất là đo cái gì?', 'Holding twice as much water takes longer to boil—what simple check verifies that first?')]
            ],
            q('Nồi phải đầy gấp đôi nước nên bật bếp cùng lúc có thể chưa kịp sôi lúc thả bánh. Chủ quán đo nhiệt độ hai nồi, chờ nồi phải sôi hẳn rồi thả 10 viên cùng mẻ và bấm giờ lại.',
              'Holding twice as much water means the right pot may not have boiled yet when balls went in. Measure both temperatures, wait for a full boil, drop 10 same-batch balls, and retime.'),
            { svg: figA1, alt: q('Hai nồi đặt cạnh nhau: nồi trái ít nước có bánh nổi, nồi phải đầy gấp đôi nước có bánh nằm đáy cạnh dấu hỏi.', 'Two pots side by side: left pot with less water and floating ball, right pot with double water and sunken ball beside a question mark.') }),
          mc('p8bg-a2', 'real-world',
            q('Giả sử quán muốn biết luộc đậy nắp hay mở nắp thì bánh nổi sớm hơn. So sao cho công bằng?',
              'Suppose a shop wants to know whether boiling with a lid on or off makes rice balls float sooner. How compare fairly?'),
            [
              [q('Nồi đậy nắp luộc 10 viên bánh nhỏ trong nước sôi, nồi mở nắp luộc 10 viên bánh to gấp đôi rồi bấm giờ', 'Boil 10 small balls in a lidded pot and 10 double-sized balls in an open pot, then compare times'),
                q('Vừa đổi đậy nắp với mở nắp vừa đổi cỡ viên bánh thì sao biết nhanh chậm là do cái nắp?', 'Changing both the lid and the ball size mixes two variables—is that a fair comparison?')],
              [q('Chỉ luộc 10 viên trong nồi đậy nắp một lượt rồi ghi lại số phút trung bình tới lúc bánh nổi lên', 'Boil only 10 balls in a lidded pot for one run and record the average minutes until they float'),
                q('Không có lượt luộc mở nắp trong cùng điều kiện đối chứng thì lấy gì so sánh để kết luận?', 'Without matching open-pot trials as a control, what can you compare against?')],
              [q('Dùng hai bếp khác công suất lửa, mỗi bên chỉ thả thử đúng 1 viên bánh trôi rồi coi bên nào nổi trước', 'Use two stoves on different heat levels, drop just 1 rice ball into each, and see which floats first'),
                q('Khác công suất bếp và mỗi kiểu chỉ thử 1 viên thì có công bằng và đáng tin cậy không?', 'Different stove heat and only 1 ball per side cannot isolate the lid’s effect reliably.')],
              [q('Cùng nồi, cùng lượng nước sôi, cùng mẻ bánh; mỗi kiểu 10 viên, làm 3 lượt, bấm giờ', 'Same pot, equal boiling water, same dough batch; 10 balls per method, 3 trials each, timed'),
                q('Giữ cùng nồi, cùng lượng nước sôi và cùng mẻ bánh, lặp 3 lượt mỗi kiểu 10 viên mới tách riêng ảnh hưởng nắp nồi.', 'Matching pot, boiling water, and dough across 3 trials of 10 balls per method isolates the lid cleanly.'), true]
            ],
            q('Quán giữ cùng nồi, cùng lượng nước sôi và cùng mẻ bánh; mỗi kiểu đậy nắp và mở nắp thử 10 viên, lặp lại 3 lượt và bấm giờ để so công bằng.',
              'Use the same pot, equal boiling water, and same dough batch; test 10 balls with lid on and 10 with lid off across 3 timed trials each.'),
            { svg: figA2, alt: q('Hai nồi bánh: bên trái có nắp đậy, bên phải mở nắp cạnh khung dấu hỏi.', 'Two pots: left with a lid on, right open without a lid beside a question mark.') }),
          {
            id: 'p8bg-a3', type: 'open', kind: 'explain',
            prompt: q('Em nhỏ kê ghế đứng sát nồi nước đang sôi, cầm vá đòi tự vớt bánh trôi. Con nói gì và làm gì?',
              'A young sibling pulls a chair close to a boiling pot with a ladle, wanting to scoop out the rice balls. What do you say and do?'),
            figure: { svg: figA3, alt: q('Nồi nước sôi có hai viên bánh trắng đang nổi đặt cạnh khung dấu hỏi trung tính.', 'Boiling pot with two floating white rice balls beside a neutral question mark.') },
            points: [
              q('Kêu em bước xuống ghế và lùi ra xa nồi nước sôi ngay.', 'Tell them to step off the chair and move far back from the boiling pot.'),
              q('Giải thích hơi nóng và nước sôi văng trúng là bị bỏng rất nặng.', 'Explain hot steam and splashing boiling water cause serious burns.'),
              q('Gọi người lớn ra vớt bánh, rủ em ra bàn nặn bánh hoặc rắc mè.', 'Call an adult to scoop the balls and invite them to roll dough or sprinkle sesame.')
            ],
            model: q('Khoan em ơi, bước xuống ghế lùi ra xa ngay! Nồi nước đang sôi rất nóng, hơi phà lên hay nước văng trúng là bỏng nặng lắm. Để mình gọi ngoại ra vớt bánh, hai đứa mình ra bàn nặn thêm bánh hoặc rắc mè nha.',
              'Wait—step off the chair and back away right now! That boiling water and steam can cause serious burns if it splashes. Let us call Grandma to scoop them out while we roll more dough or sprinkle sesame at the table.'),
            explain: q('Câu trả lời tốt giúp em bước xuống lùi ra xa ngay, nói rõ nguy cơ bỏng từ hơi và nước sôi, rồi gọi người lớn vớt bánh và rủ em làm việc an toàn ngoài bàn.',
              'A strong answer gets the child down and back immediately, explains the burn risk from steam and boiling water, and calls an adult while offering a safe table activity.')
          }
        ],
        mission: q('Nhiệm vụ ở nhà (làm trên bàn với nước nguội, KHÔNG dùng bếp): cân hoặc ước ba cục đất nặn không thấm nước bằng nhau; cục 1 vo đặc; cục 2 bọc quanh một viên xốp nhỏ; cục 3 bọc quanh một viên xốp to hơn; miết kín; thả từng cục vô tô nước, ghi chìm hay nổi; mỗi cục 3 lần, kẻ bảng; viết 2 câu: cục nào nổi, và viên xốp giống thứ gì trong viên bánh trôi.',
          'At-home task (on a table with cool water, NO stove): measure or estimate three equal lumps of waterproof clay; roll lump 1 solid; wrap lump 2 around a small foam bit; wrap lump 3 around a larger foam bit; seal tight; drop each into a bowl of water and record sink or float; run 3 trials each and make a table; write 2 sentences on which lump floats and what the foam bit matches inside a rice ball.')
      },
      review: {
        cards: [
          { id: 'p8bg-r1', front: q('Vì sao viên bánh trôi sống mới thả vô nồi nước sôi lại chìm xuống đáy?', 'Why does a raw rice ball sink to the bottom when first dropped into boiling water?'),
            back: q('Viên bánh sống đặc, có khối lượng riêng lớn hơn nước nên trọng lượng thắng lực đẩy Archimedes.', 'A raw ball is dense, with higher density than water, so its weight beats Archimedes’ buoyant force.') },
          { id: 'p8bg-r2', front: q('Nước sôi làm thay đổi những gì bên trong viên bánh trôi để nó phồng to ra?', 'What changes inside a rice ball in boiling water to make it swell larger?'),
            back: q('Nước sôi truyền nhiệt vô bánh làm hạt bột hút nước phồng lên và các bọt khí kẹt trong bột nở vì nhiệt.', 'Heat from boiling water swells the dough with absorbed water and expands the trapped air bubbles.') },
          { id: 'p8bg-r3', front: q('Khi viên bánh nở to hơn, vì sao lực đẩy Archimedes lại nâng được nó nổi lên?', 'When the rice ball swells larger, why can Archimedes’ buoyant force lift it up?'),
            back: q('Viên bánh chiếm chỗ nhiều nước hơn nên lực đẩy lớn lên; khi khối lượng riêng nhỏ hơn nước thì nó nổi.', 'It displaces more water so buoyant force grows; once its density drops below water, it rises.') },
          { id: 'p8bg-r4', front: q('Bảo tàng khoa học ở Canada đo khối lượng riêng bánh xếp trước và sau khi luộc là bao nhiêu?', 'What raw and cooked dumpling densities did the Canadian science museum measure?'),
            back: q('Trước luộc chừng 1,4 tới 1,5 g/ml; luộc xong còn chừng 0,9 tới 1,1 g/ml, trong khi nước sôi là 0,96 g/ml.', 'About 1.4 to 1.5 g/ml raw, dropping to roughly 0.9 to 1.1 g/ml cooked, while boiling water is 0.96 g/ml.') },
          { id: 'p8bg-r5', front: q('Cần nhớ quy tắc an toàn nào khi nhà luộc bánh trôi và khi lỡ bị bỏng nước sôi?', 'What safety rule applies around boiling pots and if someone gets scalded?'),
            back: q('Để người lớn thả và vớt bánh, đứng xa nồi nước sôi. Bị bỏng: xả nước mát 20 phút, gọi người lớn. Bỏng rộng: gọi 115 hoặc 113.', 'Let adults drop and scoop balls; stay back from boiling pots. Burns: run cool water 20 min, call an adult. Large burn: call 115 or 113.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
