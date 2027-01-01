/* Lesson: c8-persimmon — Hồng giòn: trái vẫn cứng, sao hết chát? /
 * Crisp persimmons: how do they lose their mouth-drying taste?
 * Mở rộng KHTN 8 — Hoá học: Phản ứng hoá học, Dung dịch, Mol, Tốc độ phản ứng.
 *
 * Nguồn tham khảo (đọc ngày 2026-12-31; các mục ghi [trích] chỉ đọc đoạn trích đã kiểm chứng;
 * các liên kết ngoài không thuộc YouTube bị bộ lọc URL chặn nên chỉ ghi tên/miền tài liệu):
 * - University of Florida IFAS HS1483 (ask.ifas.ufl.edu/publication/HS1483/pdf) [trích]:
 *   tannin tan gây khô rít; acetaldehyde làm tannin kết lại thành khối không tan;
 *   ủ hơn 80% CO₂ trong 6 tới 24 giờ ở 20 tới 40 °C; để ngoài không khí chậm hơn nhiều.
 * - Min và cộng sự 2015 (pmc.ncbi.nlm.nih.gov/articles/PMC4307340) [trích]:
 *   ủ 95% CO₂, sau 1 ngày tannin tan giảm từ 0,917% xuống 0,229% khối lượng trái; có chấm giấy thử tannin.
 * - UC Davis Postharvest (postharvest.ucdavis.edu/produce-facts-sheets/persimmon) [trích]:
 *   80% CO₂ trong 24 giờ ở 20 °C làm hết chát mà trái vẫn cứng.
 * - AN TOÀN: CDC/Michigan FACE 08MI121 (stacks.cdc.gov/view/cdc/165257) và HSE (hse.gov.uk/confinedspace/introduction.htm) [trích]:
 *   phòng trữ trái cây kín có rất ít oxygen, vô là nguy hiểm tính mạng; không tự vô, kể cả để cứu người.
 * - Video tham khảo (kiểm 2027-01-01):
 *   + Du lịch và món ăn Đà Lạt, https://www.youtube.com/watch?v=FxLXsKYt77A [đọc trọn lời thoại, tiếng Việt]
 *   + My Exotic Food Plants, https://www.youtube.com/watch?v=ecl0vSzbI7o [đọc trọn lời thoại, tiếng Anh]
 *
 * Ghi chú: các tình huống thí nghiệm, số liệu trong câu hỏi (c1, c2, p3, p4, p6, a1, a2) và trò 1 đều là giả sử phục vụ luyện tập.
 */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card, D = KL.widgets['c8-persimmon/lab'].model.draw;
  var path = D.path, rect = D.rect, dot = D.dot, oval = D.oval;
  var persimmon = D.persimmon, bag = D.bag, tanninDots = D.tanninDots;
  var tanninClump = D.tanninClump, linker = D.linker, o2Pair = D.o2Pair;

  var INK = '#0f172a', BLUE = '#1d4ed8', GREEN = '#15803d', BROWN = '#92400e',
    PURPLE = '#7c3aed', RED = '#dc2626', AMBER = '#d97706', SLATE = '#64748b', LINE = '#334155';

  function nbVi(s) {
    return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')
      .replace(/(\d) (ngày|giờ|trái|lần|câu|cách|L|g|g\/mol|mol|°C|phần trăm)(?![a-zà-ỹ²³])/g, '$1\u00a0$2');
  }
  function nbEn(s) {
    return s.replace(/(\d) (days?|hours?|fruits?|times?|cases?|methods?|L|g|g\/mol|mol|°C)(?![a-z²³])/g, '$1\u00a0$2');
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
    rect(14, 14, 218, 160, '#fff7ed', AMBER, 2, 10) +
    persimmon(74, 106, 0.88) + persimmon(166, 114, 0.85) + bag(166, 102, 0.98) +
    rect(246, 32, 138, 124, '#f8fafc', SLATE, 2, 12, ' stroke-dasharray="6 4"') +
    same(315, 106, '?', RED, 40) +
    lab(200, 210, 'trái vẫn cứng sao hết chát?', 'still crisp, why not astringent?', BLUE),
    246
  );

  var figBreathe = card(
    rect(14, 14, 372, 142, '#f8fafc', LINE, 2, 10) +
    persimmon(110, 102, 0.84) + bag(110, 88, 0.98) + o2Pair(86, 62, 0.85) +
    go(176, 86, 224, 86, RED, 3.5) +
    persimmon(290, 102, 0.84) + bag(290, 88, 0.98) + linker(268, 66, 0.85) + linker(312, 66, 0.85) +
    lab(200, 192, 'hết oxygen nên sinh chất nối', 'low oxygen makes linker', PURPLE),
    226
  );

  var figClump = card(
    rect(14, 14, 372, 142, '#f8fafc', LINE, 2, 10) +
    tanninDots(104, 86, 1.15) + go(174, 86, 226, 86, PURPLE, 3.5) +
    tanninClump(296, 86, 1.45) +
    lab(200, 192, 'tannin thành khối không tan', 'soluble joins into clumps', BROWN),
    226
  );

  var figRealNum = card(
    lab(200, 26, 'Hai con số thật', 'Two real numbers', INK) +
    rect(4, 62, 392, 58, '#fff7ed', BROWN, 2, 10) +
    lab(200, 86, 'tannin tan: 0,917% → 0,229%', 'soluble tannin: 0.917% → 0.229%', BROWN) +
    rect(4, 132, 392, 58, '#eff6ff', BLUE, 2, 10) +
    lab(200, 154, 'ủ 6–24 giờ ở 20–40 °C', '6–24 h at 20–40 °C', BLUE),
    208
  );

  var figSummary = card(
    rect(16, 18, 168, 108, '#f8fafc', LINE, 2, 10) +
    tanninDots(62, 72, 0.72) + go(88, 72, 114, 72, PURPLE, 2.5) + tanninClump(144, 72, 0.95) +
    rect(216, 18, 168, 108, '#fff7ed', AMBER, 2, 10) +
    persimmon(300, 80, 0.76) + bag(300, 68, 0.88) +
    path('M200,140 V266', '#cbd5e1', 2) +
    lab(102, 168, 'đổi hoá học', 'chemical change', PURPLE) +
    lab(298, 168, 'hết tan', 'not soluble', BROWN) +
    lab(102, 228, 'trái vẫn giòn', 'stays crisp', GREEN) +
    lab(298, 228, 'đứng ngoài', 'stay outside', RED),
    274
  );

  var figC1 = card(
    rect(16, 20, 102, 146, '#f8fafc', LINE, 2, 10) + persimmon(67, 110, 0.72) + bag(67, 98, 0.85) +
    rect(128, 20, 102, 146, '#f8fafc', LINE, 2, 10) + persimmon(179, 110, 0.72) + bag(179, 98, 0.85) +
    dot(204, 110, 8, '#ffffff', RED, 2) +
    rect(246, 36, 136, 114, '#f8fafc', SLATE, 2, 12, ' stroke-dasharray="6 4"') +
    same(314, 106, '?', RED, 38) +
    lab(200, 206, 'sao bịch thủng vẫn chát?', 'why still astringent with hole?', RED),
    246
  );

  var figC2 = card(
    rect(16, 20, 102, 146, '#eff6ff', BLUE, 2, 10) + persimmon(67, 122, 0.66) + bag(67, 112, 0.76) + same(67, 44, '18 °C', BLUE) +
    rect(128, 20, 102, 146, '#fff7ed', AMBER, 2, 10) + persimmon(179, 122, 0.66) + bag(179, 112, 0.76) + same(179, 44, '28 °C', AMBER) +
    rect(246, 36, 136, 114, '#f8fafc', SLATE, 2, 12, ' stroke-dasharray="6 4"') +
    same(314, 106, '?', RED, 38) +
    lab(200, 206, 'thử phòng ấm sao chắc?', 'how test warm room?', BLUE),
    246
  );

  var figP1 = card(
    rect(16, 20, 214, 146, '#ffffff', LINE, 2, 10) +
    rect(40, 56, 66, 72, '#f8fafc', LINE, 1.8, 6) +
    rect(134, 56, 66, 72, '#f8fafc', LINE, 1.8, 6) +
    rect(246, 36, 136, 114, '#f8fafc', SLATE, 2, 12, ' stroke-dasharray="6 4"') +
    same(314, 106, '?', RED, 38) +
    lab(200, 206, 'cái nào tạo chất không tan?', 'which makes insoluble solid?', BLUE),
    246
  );

  var figP2 = card(
    rect(16, 20, 214, 146, '#f8fafc', LINE, 2, 10) +
    persimmon(122, 110, 0.82) + bag(122, 98, 1) +
    dot(86, 86, 3.5, '#38bdf8') + dot(158, 92, 3.5, '#38bdf8') + dot(152, 116, 3.5, '#38bdf8') +
    rect(246, 36, 136, 114, '#f8fafc', SLATE, 2, 12, ' stroke-dasharray="6 4"') +
    same(314, 106, '?', RED, 38) +
    lab(200, 206, 'bạn Vy nhầm ở đâu?', 'where is Vy wrong?', RED),
    246
  );

  var figP3 = card(
    rect(16, 20, 214, 146, '#f8fafc', LINE, 2, 10) +
    persimmon(122, 110, 0.9) + o2Pair(64, 62, 1) + o2Pair(178, 64, 1) +
    rect(246, 36, 136, 114, '#f8fafc', SLATE, 2, 12, ' stroke-dasharray="6 4"') +
    same(314, 106, '?', RED, 38) +
    lab(200, 206, 'để ngoài khí có chát lại?', 'does astringency return in air?', RED),
    246
  );

  var figP4 = card(
    rect(8, 14, 186, 64, '#f8fafc', LINE, 2, 10, ' class="p4-tile"') +
    lab(101, 38, 'khí 247,9 L', 'gas 247.9 L', INK) +
    rect(206, 14, 186, 64, '#eff6ff', BLUE, 2, 10, ' class="p4-tile"') +
    lab(299, 38, 'CO₂ 80%', '80% CO₂', BLUE) +
    rect(8, 88, 186, 64, '#fff7ed', AMBER, 2, 10, ' class="p4-tile"') +
    lab(101, 112, '24,79 L/mol', '24.79 L/mol', AMBER) +
    rect(206, 88, 186, 64, '#f8fafc', LINE, 2, 10, ' class="p4-tile"') +
    lab(299, 112, 'M: 44 g/mol', '44 g/mol', INK) +
    rect(156, 162, 88, 44, '#f8fafc', SLATE, 2, 10, ' stroke-dasharray="6 4"') +
    same(200, 194, '?', RED, 30) +
    lab(200, 236, 'khối lượng CO₂ (g)?', 'CO₂ mass (g)?', RED),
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
      ['A', '1', '40%'],
      ['B', '7', '90%'],
      ['C', '2', '80%'],
      ['D', '5', '60%']
    ];
    var s = lab(52, 28, 'Cách', 'Way', INK) +
      lab(170, 28, 'Ngày hết', 'Days', BLUE) +
      lab(314, 28, 'Độ cứng', 'Firmness', GREEN) +
      path('M4,62 H396', SLATE, 2);
    rows.forEach(function (r, i) {
      var y0 = 68 + 62 * i;
      s += rect(4, y0, 392, 58, '#ffffff', '#94a3b8', 1.4, 6,
        ' class="trow" data-way="' + r[0] + '" data-days="' + r[1] + '" data-firm="' + r[2] + '"') +
        same(52, y0 + 37, r[0], INK) +
        same(170, y0 + 37, r[1], INK) +
        same(314, y0 + 37, r[2], INK);
    });
    return card(s + lab(200, 340, 'cách nào đạt cả hai mức?', 'which way meets both?', BLUE), 380);
  })();

  var figA1 = card(
    rect(16, 20, 102, 146, '#f8fafc', LINE, 2, 10) + rect(32, 68, 70, 74, '#e2e8f0', LINE, 1.8, 6) + persimmon(67, 108, 0.56) +
    rect(128, 20, 102, 146, '#eff6ff', BLUE, 2, 10) + rect(144, 68, 70, 74, '#e2e8f0', LINE, 1.8, 6) + persimmon(179, 108, 0.56) +
    rect(216, 24, 10, 138, '#93c5fd', BLUE, 1.2, 2) +
    rect(246, 36, 136, 114, '#f8fafc', SLATE, 2, 12, ' stroke-dasharray="6 4"') +
    same(314, 106, '?', RED, 38) +
    lab(200, 206, 'nghi gì và kiểm sao?', 'suspect what and test how?', BLUE),
    246
  );

  var figA2 = card(
    rect(16, 20, 102, 146, '#f8fafc', LINE, 2, 10) + persimmon(67, 110, 0.72) + bag(67, 98, 0.85) +
    rect(128, 20, 102, 146, '#f8fafc', LINE, 2, 10) + rect(144, 72, 70, 72, '#bae6fd', BLUE, 1.8, 6) + persimmon(179, 112, 0.65) +
    rect(246, 36, 136, 114, '#f8fafc', SLATE, 2, 12, ' stroke-dasharray="6 4"') +
    same(314, 106, '?', RED, 38) +
    lab(200, 206, 'so bịch kín với ngâm nước?', 'bag vs water: how fair?', BLUE),
    246
  );

  var figA3 = card(
    rect(20, 24, 210, 138, '#f8fafc', LINE, 2, 10) +
    rect(56, 46, 138, 102, '#e2e8f0', LINE, 2.2, 8) +
    rect(108, 64, 34, 84, '#cbd5e1', LINE, 1.6, 3) + dot(134, 106, 3.5, INK) +
    rect(246, 36, 136, 114, '#f8fafc', SLATE, 2, 12, ' stroke-dasharray="6 4"') +
    same(314, 106, '?', RED, 38) +
    lab(200, 198, 'con nói gì và làm gì?', 'what do you say and do?', INK),
    238
  );

  var altBreathe = q('Trái hồng trong bịch kín lấy hết oxygen chấm đỏ rồi tự sinh ra que chất nối màu tím.',
    'Persimmon in a sealed bag uses up red oxygen pairs and forms purple linker bars.');
  var altClump = q('Các chấm nâu tannin tan rời rạc được chất nối tím gắn lại thành khối nâu không tan.',
    'Separate brown soluble tannin dots joined by purple linkers into insoluble brown clumps.');
  var altReal = q('Hai khung số thật: ủ 95% CO₂ giảm tannin từ 0,917% xuống 0,229%; thường ủ 6 tới 24 giờ ở 20 tới 40 °C.',
    'Two real-number boxes: 95% CO₂ cuts tannin from 0.917% to 0.229%; typical treatment 6–24 h at 20–40 °C.');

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
    id: 'c8-persimmon',
    version: 1,
    minutes: 30,
    summary: q('Bài mở rộng Phản ứng hoá học: cột kín mấy ngày, trái hồng vẫn cứng giòn mà vị chát biến đâu mất?',
      'A Chemical reactions extension: sealed for days, why does a crisp persimmon lose its astringency yet stay firm?'),
    terms: [
      q('phản ứng hoá học', 'chemical reaction'),
      q('chất mới', 'new substance'),
      q('biến đổi vật lí', 'physical change'),
      q('biến đổi hoá học', 'chemical change'),
      q('tan', 'soluble'),
      q('không tan', 'insoluble'),
      q('oxygen', 'oxygen'),
      q('carbon dioxide', 'carbon dioxide'),
      q('mol', 'mole'),
      q('thể tích mol khí', 'molar gas volume'),
      q('khối lượng mol', 'molar mass'),
      q('tốc độ phản ứng', 'reaction rate')
    ],
    videos: [
      { kind: 'video', lang: 'vi', source: 'Du lịch và món ăn Đà Lạt', verified: '2027-01-01',
        title: q('Hồng giòn Đà Lạt được khử chát thế nào', 'How Da Lat growers treat crisp persimmons (in Vietnamese)'),
        url: 'https://www.youtube.com/watch?v=FxLXsKYt77A' },
      { kind: 'video', lang: 'en', source: 'My Exotic Food Plants', verified: '2027-01-01',
        title: q('Ủ hồng bằng carbon dioxide (tiếng Anh, người lớn làm)', 'Treating persimmons with carbon dioxide (done by an adult)'),
        url: 'https://www.youtube.com/watch?v=ecl0vSzbI7o' }
    ],
    steps: {
      hook: {
        scenario: q('Mùa thu đi Đà Lạt, nhà con ghé vườn hồng. Trái vừa hái còn cứng, cắn thử một miếng nhỏ thì miệng khô rít; cô chủ vườn đưa trái khác cũng cứng y vậy mà ngọt giòn, nói đã cột kín trong bịch cả tuần.',
          'Visiting a Da Lat orchard in autumn, a freshly picked crisp persimmon dries your mouth at one bite, yet another equally firm fruit kept in a sealed bag for a week tastes sweet and crisp.'),
        prompt: q('Trái hồng ủ vẫn cứng giòn y như lúc mới hái, không hề chín mềm; sao vị chát lại biến mất?',
          'The bagged persimmon stays just as firm and crisp as a fresh one—how did its astringency vanish?'),
        figure: { svg: figHook, alt: q('Trái hồng cam vừa hái bên trái và trái hồng cột trong bịch kín bên phải cạnh dấu hỏi.', 'Fresh orange persimmon left and sealed bagged persimmon right beside a question mark.') },
        options: [
          { text: q('Trái để trong bịch suốt một tuần tự tiết thêm đường ngọt lấn át hết vị chát', 'Kept bagged for a week, the fruit produces extra sugar that masks the astringent taste') },
          { text: q('Thiếu oxygen làm trái sinh chất nối gắn chất chát thành khối không tan nữa', 'Low oxygen makes the fruit form a linker that clumps tannin insoluble') },
          { text: q('Chất chát bay hơi ra ngoài hết sạch theo lớp không khí ấm trong bịch kín', 'The astringent substance evaporates away completely into the warm air inside the bag') }
        ],
        answer: 1,
        reveal: q('Trong bịch kín gần hết oxygen, trái hồng sinh một ít chất nối làm các hạt tannin tan được dính thành khối không tan, không bám vào nước miếng nữa.',
          'Once oxygen runs low in the sealed bag, the fruit makes a linker that binds soluble tannin into insoluble clumps that no longer dry your mouth.')
      },
      explore: {
        intro: q('Bịch hồng mẫu cột kín ở 20 °C hết chát sau 6 ngày ở trò 1 là tình huống giả sử. Con chọn một câu, đoán trước rồi mới thấy kết quả. Mỗi câu chỉ tính lần đoán đầu.',
          'The sample sealed bag at 20 °C losing astringency in 6 days in game 1 is a supposed model. Pick a case, guess first, then see the result. Only your first guess counts.'),
        widget: 'c8-persimmon/lab',
        tasks: [
          { id: 'c8hn-t1', auto: true, text: q('Mở Hồng mau hay lâu hết chát? Đoán đúng ngay lần đầu ở 4 câu.', 'Open Faster or slower to lose astringency? Get 4 cases right on the first guess.') },
          { id: 'c8hn-t2', auto: true, text: q('Mở Ai làm việc này? Đoán đúng ngay lần đầu ở 4 câu.', 'Open Who does this job? Get 4 cases right on the first guess.') },
          { id: 'c8hn-t3', auto: false, text: q('Tự trả lời rồi đánh dấu: ở trò 1, thay đổi nào làm hồng hết chát mau hơn, lâu hơn hay vẫn thế?', 'Answer for yourself, then tick: in game 1, which changes work faster, slower, or the same?') }
        ]
      },
      why: {
        blocks: [
          {
            type: 'chain',
            title: q('Vì sao tannin hết làm miệng khô rít', 'Why tannin stops drying your mouth'),
            items: [
              { svg: figHook, alt: altBreathe,
                text: q('Thịt hồng mới hái có chất chát tannin **tan** được, bám chất trơn trong nước miếng nên miệng khô rít.', 'Fresh persimmon flesh holds **soluble** tannin that binds slippery molecules in saliva, drying your mouth.') },
              { svg: figBreathe, alt: altBreathe,
                text: q('Trái hái rồi vẫn thở: lấy **oxygen**, thải **carbon dioxide**; khi gần hết oxygen, trái sinh chất nối (acetaldehyde).', 'Picked fruit still breathes, using **oxygen** and releasing **carbon dioxide**; low oxygen makes a linker (acetaldehyde).') },
              { svg: figClump, alt: altClump,
                text: q('Chất nối gắn các hạt tannin thành khối lớn **không tan** nên lưỡi không còn thấy vị chát.', 'The linker joins tannin particles into **insoluble** clumps, so your tongue no longer tastes astringency.') },
              { svg: figClump, alt: altClump,
                text: q('Đây là **phản ứng hoá học** tạo **chất mới** (**biến đổi hoá học**); tannin vẫn ở trong trái.', 'This is a **chemical reaction** forming a **new substance** (**chemical change**); tannin stays inside.') }
            ]
          },
          { type: 'callout', kind: 'myth', text: q('Hồng hết chát là vì đã chín mềm? Không: trái ủ vẫn cứng giòn, chỉ chất chát đổi thành chất không tan.', 'Is astringency gone because the fruit ripened soft? No: it stays crisp while tannin turns insoluble.') },
          {
            type: 'check',
            question: mc('c8hn-c1', 'explain',
              q('Giả sử hai bịch hồng hái cùng lúc để cùng phòng 7 ngày: bịch A cột kín thì hết chát, bịch B có lỗ thủng to vẫn chát. Vì sao?',
                'Suppose two bags of freshly picked persimmons sit in the same room for 7 days: sealed bag A loses astringency, bag B with a big hole stays astringent. Why?'),
              [
                [q('Hơi nước thoát ra ngoài liên tục qua lỗ thủng làm trái hồng bị khô nên vị chát đậm hơn hẳn', 'Water vapour escapes steadily through the hole, drying the fruit out so it tastes far more astringent'),
                  q('Trái hơi khô đi thì chất chát trong thịt trái có bị biến thành chất khác không?', 'If the fruit dries a little, does its tannin turn into something else?')],
                [q('Bịch cột kín giữ nhiệt bên trong làm trái chín mềm hơn hẳn bịch thủng', 'The sealed bag traps heat inside, making the fruit ripen soft unlike the holed bag'),
                  q('Bịch A hết chát rồi, trái trong đó cứng hay mềm?', 'Bag A has lost its astringency: is its fruit hard or soft?')],
                [q('Không khí vô hoài qua lỗ thủng nên trái vẫn đủ oxygen, không sinh đủ chất nối', 'Air keeps entering through the hole, so oxygen stays high and little linker forms'),
                  q('Không khí lọt vô qua lỗ giữ oxygen không vơi đi, nên trái không sinh đủ chất nối gắn tannin.', 'Air entering the hole keeps oxygen high, so the fruit never forms enough linker to clump tannin.'), true],
                [q('Mùi thơm ngọt của trái hồng bay mất hết ra ngoài qua lỗ thủng nên không che nổi vị chát', 'The sweet aroma escapes out through the hole so it can no longer mask the astringent taste'),
                  q('Mùi thơm có làm miệng hết khô rít được không?', 'Can a nice smell stop your mouth from feeling dry and rough?')]
              ],
              q('Qua lỗ thủng to, không khí bên ngoài đi vô liên tục nên trái hồng vẫn có đủ oxygen để thở bình thường. Vì không thiếu oxygen, trái không sinh đủ chất nối để gắn tannin thành khối không tan.',
                'Air keeps entering through the hole, giving the fruit enough oxygen to breathe normally. Without low oxygen, it does not make enough linker to clump soluble tannin.'),
              { svg: figC1, alt: q('Bịch hồng cột kín bên trái và bịch có lỗ thủng viền đỏ bên phải cạnh khung dấu hỏi.', 'Sealed persimmon bag left and bag with a red-rimmed hole right beside a question mark.') })
          },
          {
            type: 'chain',
            title: q('Hai con số thật về ủ hồng', 'Two real numbers on treating persimmons'),
            items: [
              { svg: figRealNum, alt: altReal,
                text: q('Ủ hồng trong 95% carbon dioxide, sau 1 ngày tannin tan giảm từ 0,917% xuống 0,229% khối lượng trái.', 'In 95% carbon dioxide, soluble tannin dropped from 0.917% to 0.229% of fruit mass in 1 day.') },
              { svg: figRealNum, alt: altReal,
                text: q('Theo Đại học Florida, người ta thường ủ 6 tới 24 giờ ở 20 tới 40 °C với hơn 80% carbon dioxide.', 'University of Florida notes typical treatment takes 6 to 24 hours at 20 to 40 °C in over 80% CO₂.') },
              { svg: figBreathe, alt: altBreathe,
                text: q('Đổi lượng khí và điều kiện ủ làm thay đổi **tốc độ phản ứng** bên trong thịt trái.', 'Changing the gas mix and conditions changes the **reaction rate** inside the fruit.') },
              { svg: figClump, alt: altClump,
                text: q('Khác với **biến đổi vật lí**, chất chát đã chuyển thành khối không tan nên không bám nước miếng nữa.', 'Unlike a **physical change**, tannin turns into insoluble clumps that cannot bind saliva.') }
            ]
          },
          { type: 'callout', kind: 'myth', text: q('Hết chát là nhờ vị ngọt che mất vị chát? Không: lượng tannin tan được giảm hẳn và đo được.', 'Does sweetness merely mask the astringency? No: measurable soluble tannin drops sharply.') },
          {
            type: 'check',
            question: mc('c8hn-c2', 'real-world',
              q('Giả sử nhóm con muốn biết phòng ấm hơn có làm hồng mau hết chát không. Cách thử nào chắc nhất?',
                'Suppose your group wants to test whether a warmer room clears persimmon astringency faster. Which test is clearest?'),
              [
                [q('20 trái cùng cây cùng cỡ chia 2 bịch kín ở 18 °C và 28 °C, mỗi ngày cô chấm 1 lát lên giấy thử', '20 matched fruits in 2 sealed bags at 18 °C and 28 °C; teacher blots 1 slice each daily on test paper'),
                  q('Chia đều 20 trái cùng cỡ vô 2 bịch kín ở 18 °C và 28 °C rồi cô chấm giấy thử tannin mỗi ngày mới chắc.', 'Splitting 20 matched fruits in sealed bags at 18 °C and 28 °C with daily teacher paper tests isolates warmth.'), true],
                [q('Chia 20 trái cùng cỡ: bịch để phòng 28 °C cột thật kín còn bịch để phòng 18 °C mở miệng, cô chấm giấy thử', 'Split 20 matched fruits: seal the 28 °C bag tightly while leaving the 18 °C bag open, teacher tests daily'),
                  q('Hai bịch khác nhau mấy điều? Con biết điều nào gây ra kết quả không?', 'How many things differ between the bags? Could you tell which one caused the result?')],
                [q('Mỗi phòng 18 °C và 28 °C chỉ đặt đúng 1 trái trong bịch kín rồi nhờ cô chấm giấy thử', 'Put only 1 fruit in a sealed bag at 18 °C and 1 at 28 °C for the teacher to test'),
                  q('Mỗi phòng chỉ 1 trái thì kết quả có dễ bị lệch do riêng trái đó vốn ít hay nhiều chát hơn không?', 'With just 1 fruit per room, could one unusual fruit skew the comparison?')],
                [q('Chia 20 trái vô 2 bịch kín ở 18 °C và 28 °C rồi mỗi ngày chỉ bóp ngoài vỏ xem trái nào mềm trước', 'Split 20 fruits into 2 sealed bags at 18 °C and 28 °C and squeeze daily to see which softens first'),
                  q('Bóp thấy mềm có cho con biết trái còn chát bao nhiêu không?', 'Does a soft squeeze tell you how much astringency is left?')]
              ],
              q('Dùng 20 trái cùng cây cùng cỡ chia đều 2 bịch kín ở 18 °C và 28 °C, mỗi ngày cô chấm 1 lát mỗi bên lên giấy thử tannin giúp giữ mọi yếu tố khác giống nhau và đo trực tiếp tannin.',
                'Splitting 20 matched fruits between 2 sealed bags at 18 °C and 28 °C while the teacher blots 1 slice each daily on tannin test paper keeps all other factors equal.'),
              { svg: figC2, alt: q('Hai bịch hồng cột kín: bên trái khung xanh 18 °C, bên phải khung cam 28 °C, cạnh dấu hỏi.', 'Two sealed persimmon bags: cool blue 18 °C left and warm amber 28 °C right, beside a question mark.') })
          },
          { type: 'callout', kind: 'warning', text: q('Không mở, không chui vô thùng hay phòng ủ kín: rất ít oxygen để thở. Có người ngất trong đó: không vô cứu, gọi 114, 115 hoặc 113.',
            'Never open or enter a sealed curing bin or room: oxygen is dangerously low. If someone has collapsed inside: do not go in, call 114, 115 or 113.') }
        ]
      },
      summary: {
        figure: { svg: figSummary, alt: q('Tóm tắt: biến đổi hoá học, tannin không tan, trái vẫn giòn, không chui thùng kín.', 'Summary: chemical change, clumped tannin, stays crisp, stay outside sealed bins.') },
        keyPoints: [
          { svg: figBreathe, alt: altBreathe, text: q('Gần hết oxygen, trái hồng sinh chất nối (acetaldehyde).', 'When oxygen runs low, persimmons form a linker (acetaldehyde).') },
          { svg: figClump, alt: altClump, text: q('Chất nối gắn tannin thành khối không tan nên hết chát.', 'The linker clumps soluble tannin insoluble, ending astringency.') },
          { svg: figRealNum, alt: altReal, text: q('Ủ 95% CO₂: tannin giảm từ 0,917% xuống 0,229% sau 1 ngày.', 'In 95% CO₂, soluble tannin drops from 0.917% to 0.229% in 1 day.') },
          { svg: figHook, alt: q('Trái hồng trong bịch kín: không chui vô thùng ủ kín.', 'Bagged persimmon: never enter sealed curing bins.'), text: q('Không mở hay chui thùng ủ kín; dao gọt để người lớn cầm.', 'Never open or enter sealed bins; adults handle knives.') }
        ],
        links: [
          { lesson: 'c8-reactions', note: q('Nối với bài Phản ứng hoá học: tannin đổi thành khối không tan là biến đổi hoá học.', 'Links to Chemical reactions: tannin forming insoluble clumps is a chemical change.') },
          { lesson: 'c8-solutions', note: q('Nối với bài Dung dịch: hết tan vô nước miếng thì lưỡi không cảm nhận vị chát nữa.', 'Links to Solutions: once insoluble in saliva, tannin no longer tastes astringent.') }
        ]
      },
      practice: {
        questions: [
          mc('c8hn-p1', 'connect',
            q('Nối với bài Phản ứng hoá học: chuyện nào dưới đây cũng là từ chất tan được biến thành chất mới không tan?',
              'Link to Chemical reactions: which case below also turns a dissolved substance into a new insoluble solid?'),
            [
              [q('Khuấy từng muỗng đường cát vô ly nước lọc ấm tới khi hạt đường tan hết không còn thấy nữa', 'Stirring spoonfuls of granulated sugar into warm water until every crystal dissolves out of sight'),
                q('Nếm ly nước thấy ngọt: đường còn đó hay đã thành chất khác?', 'The water tastes sweet: is the sugar still there or has it become something else?')],
              [q('Cô dẫn khí carbon dioxide vô nước vôi trong thấy nước vẩn đục trắng dần lên', 'The teacher bubbles carbon dioxide into clear limewater and it turns cloudy white'),
                q('Khí carbon dioxide phản ứng với nước vôi trong tạo chất mới không tan màu trắng giống tannin kết khối.', 'Carbon dioxide reacts with clear limewater to form a new insoluble white solid, just like clumped tannin.'), true],
              [q('Thả cục nước đá lạnh vô ly nước lọc rồi chờ một lúc thấy đá tan chảy hết', 'Dropping a cold ice cube into a glass of water until it melts completely'),
                q('Đá tan ra rồi, trong ly là chất gì?', 'Once the ice has melted, what substance is in the glass?')],
              [q('Phơi đĩa nước muối ngoài nắng cho nước bay hơi cạn để lại lớp muối trắng', 'Drying saltwater in the sun until water evaporates and leaves white salt behind'),
                q('Trước khi phơi, trong đĩa nước đã có gì rồi?', 'What was already in the dish before it dried?')]
            ],
            q('Dẫn khí carbon dioxide vô nước vôi trong tạo ra chất mới không tan làm nước đục trắng, giống tannin tan đổi thành khối không tan. Ba chuyện kia đều là biến đổi vật lí.',
              'Bubbling carbon dioxide into limewater forms a new insoluble white solid, like soluble tannin clumping insoluble. The other three are physical changes.'),
            { svg: figP1, alt: q('Hai khung trung tính tượng trưng các biến đổi vật lí và hoá học khác nhau cạnh dấu hỏi.', 'Two neutral boxes representing different physical and chemical changes beside a question mark.') }),
          mc('c8hn-p2', 'find-error',
            q('Bạn Vy nói: “Cột bịch mấy ngày thì chất chát bay theo hơi nước ra khỏi trái, nên mặt trong bịch mới ướt.” Bạn Vy nhầm ở đâu?',
              'Vy says: “Bagging for days makes the astringent substance evaporate out with water vapour, wetting the bag inside.” Where is Vy wrong?'),
            [
              [q('Nhầm vì mặt trong bịch ướt là do nước mưa từ ngoài thấm xuyên qua lớp ni lông vô trong', 'Wrong because the inside gets wet from outside moisture seeping right through the plastic bag'),
                q('Bịch để trong nhà, cột kín: nước từ đâu tới được mặt trong?', 'The sealed bag stays indoors: where could the water inside come from?')],
              [q('Nhầm vì mặt trong bịch khô cong, trái hồng cột kín không bao giờ thoát hơi nước', 'Wrong because the inside stays bone-dry since sealed persimmons release no water vapour'),
                q('Con nhớ bịch rau để tủ lạnh coi: mặt trong khô hay đọng giọt?', 'Think of a bag of greens in the fridge: is the inside dry or beaded with drops?')],
              [q('Nhầm vì chất chát không bay lên mà chảy lỏng thành giọt màu cam đọng dưới đáy bịch', 'Wrong because tannin melts into orange liquid drops pooling at the bottom of the bag'),
                q('Nếu chất chát chảy hết ra ngoài thì đáy bịch phải có gì?', 'If all the tannin ran out, what should you find at the bottom of the bag?')],
              [q('Nhầm vì nước đọng chỉ là hơi nước từ trái; tannin vẫn ở trong trái, đã thành khối không tan', 'Wrong: the moisture is just water from the fruit; tannin stays inside as insoluble clumps'),
                q('Giọt nước trong bịch chỉ là hơi nước từ trái hồng, còn tannin ở nguyên trong trái dưới dạng không tan.', 'Bag moisture is just water vapour from the fruit; tannin remains inside as insoluble clumps.'), true]
            ],
            q('Lớp nước đọng mặt trong bịch chỉ là hơi nước thoát ra từ trái hồng. Tannin không bay ra khỏi trái mà vẫn nằm nguyên trong thịt trái, đã biến thành khối lớn không tan.',
              'Droplets inside the bag are just water vapour from the fruit. Tannin never leaves the persimmon; it stays inside after turning into insoluble clumps.'),
            { svg: figP2, alt: q('Trái hồng trong bịch kín có vài giọt nước xanh nhạt đọng mặt trong bịch cạnh dấu hỏi.', 'Persimmon in a sealed bag with pale-blue water droplets inside beside a question mark.') }),
          mc('c8hn-p3', 'what-if',
            q('Giả sử lấy trái hồng đã ủ hết chát ra khỏi bịch, để ngoài không khí trong phòng mát 1 ngày. Vị chát có trở lại không?',
              'Suppose you take a treated, non-astringent persimmon out of the bag into cool room air for 1 day. Does astringency return?'),
            [
              [q('Không: khối tannin không tan đã là chất mới, gặp oxygen lại cũng không tự tách ra', 'No: insoluble tannin clumps are a new substance and will not split apart in oxygen'),
                q('Phản ứng hoá học đã gắn tannin thành khối không tan bền vững nên để ngoài khí không chát lại.', 'Once chemically linked into insoluble clumps, fresh air does not break them back into soluble tannin.'), true],
              [q('Có: vừa chạm không khí giàu oxygen thì khối tannin tan ngay ra làm trái chát y như mới hái', 'Yes: touching oxygen-rich air instantly dissolves the clumps, making the fruit just as astringent as fresh'),
                q('Cây đinh rỉ rồi, đem để chỗ khô thì có tự sáng lại không?', 'Once a nail has rusted, does it turn shiny again by itself in a dry place?')],
              [q('Có: để ngoài không khí 1 ngày trái tự hút thêm tannin từ hơi ẩm trong phòng vào lại thịt', 'Yes: after 1 day in open air, the fruit absorbs fresh tannin from room humidity'),
                q('Trong không khí của phòng có chất chát không?', 'Is there any tannin in the air of a room?')],
              [q('Không: vì ra ngoài không khí 1 ngày trái sẽ đóng băng cứng lại nên lưỡi không nếm thấy vị gì', 'No: 1 day in room air freezes the fruit solid so your tongue cannot taste anything'),
                q('Phòng mát khoảng mấy độ? Nước đóng băng ở mấy độ?', 'How warm is a cool room? At what temperature does water freeze?')]
            ],
            q('Vị chát không trở lại. Phản ứng hoá học đã gắn các hạt tannin thành khối lớn không tan là chất mới nên dù có oxygen trở lại, chúng cũng không tự tách thành tannin tan.',
              'Astringency does not return. A chemical change turned soluble tannin into insoluble clumps, so fresh oxygen does not split them back apart.'),
            { svg: figP3, alt: q('Trái hồng đã ủ đặt ngoài không khí có các cặp chấm đỏ oxygen xung quanh cạnh dấu hỏi.', 'Treated persimmon in open air surrounded by red oxygen pairs beside a question mark.') }),
          {
            id: 'c8hn-p4', type: 'numeric', kind: 'compute',
            prompt: q('Giả sử thùng ủ chứa 247,9 L khí, trong đó carbon dioxide chiếm 80% thể tích. Biết 1 mol khí chiếm 24,79 L và khối lượng mol CO₂ là 44 g/mol. Trong thùng có mấy gam CO₂?',
              'Suppose a curing bin holds 247.9 L of gas that is 80% carbon dioxide by volume. Given 1 mol gas = 24.79 L and molar mass of CO₂ = 44 g/mol, how many grams of CO₂ are inside?'),
            figure: { svg: figP4, alt: q('Bốn ô số liệu: khí 247,9 L, CO₂ 80%, 24,79 L mỗi mol, M bằng 44 g/mol, hỏi khối lượng CO₂.', 'Four tiles: gas 247.9 L, 80% CO₂, 24.79 L/mol, M = 44 g/mol, asking CO₂ mass.') },
            answer: 352, tolerance: 0.5, unit: q('g', 'g'),
            commonErrors: [
              { value: 440, feedback: q('Cả thùng có phải toàn là carbon dioxide không?', 'Is the whole bin filled with carbon dioxide?') },
              { value: 8, feedback: q('Đề hỏi số mol hay hỏi số gam?', 'Does the question ask for moles or for grams?') },
              { value: 224, feedback: q('Con coi lại khối lượng mol đề cho: con đang dùng số của khí nào?', 'Check the molar mass given: which gas does your number belong to?') }
            ],
            wrongFeedback: q('Trong thùng có bao nhiêu lít CO₂, rồi chừng đó lít là mấy mol?', 'How many litres of CO₂ are in the bin, and how many moles is that?'),
            hint: q('Đi từ thể tích CO₂, qua số mol, rồi tới khối lượng: con đang ở bước nào?', 'Go from CO₂ volume, to moles, to mass: which step are you on?'),
            explain: q('Thể tích CO₂: 247,9 × 80% = 198,32 L. Số mol CO₂: 198,32 : 24,79 = 8 mol. Khối lượng CO₂: 8 × 44 = 352 g.',
              'CO₂ volume: 247.9 × 80% = 198.32 L. Moles: 198.32 / 24.79 = 8 mol. Mass: 8 × 44 = 352 g.')
          },
          {
            id: 'c8hn-p5', type: 'order', kind: 'explain',
            prompt: q('Sắp xếp 5 chặng biến đổi của trái hồng cứng trong bịch theo đúng thứ tự xảy ra.',
              'Put these 5 stages of a firm persimmon inside a bag in the right order.'),
            figure: { svg: figP5, alt: q('Năm ô số trống đánh số 1, 2, 3, 4, 5 nối với nhau bằng mũi tên.', 'Five empty numbered boxes 1, 2, 3, 4, 5 joined by arrows.') },
            items: [
              { text: q('Bịch hồng cứng được cột kín', 'The bag of firm persimmons is sealed tight') },
              { text: q('Trái thở, oxygen trong bịch vơi dần', 'Fruit breathes and oxygen in the bag runs low') },
              { text: q('Trái sinh ra một ít chất nối', 'The fruit produces a small amount of linker') },
              { text: q('Hạt tannin dính thành khối lớn không tan', 'Tannin particles join into insoluble clumps') },
              { text: q('Cắn vô miệng không còn khô rít', 'Biting the fruit no longer dries your mouth') }
            ],
            wrongFeedback: q('Chưa đúng trình tự. Con tìm xem chặng nào phải xảy ra rồi thì chặng kia mới bắt đầu được?', 'Not the right order yet. Which stage must happen before another can begin?'),
            hint: q('Thử lấy từng cặp thẻ mà hỏi: việc nào là nguyên nhân, việc nào là kết quả?', 'Take the cards in pairs and ask: which one is the cause and which is the result?'),
            explain: q('Bịch hồng cứng được cột kín, trái thở làm oxygen vơi dần, trái sinh chất nối gắn hạt tannin thành khối không tan nên cắn không còn khô rít.',
              'The bag is sealed, breathing lowers oxygen, the fruit forms linker, tannin clumps insoluble, and biting no longer feels astringent.')
          },
          mc('c8hn-p6', 'real-world',
            q('Bảng bốn cách ủ giả sử: 1 tới 7 ngày, độ cứng 40 tới 90%. Vựa cần hết chát không quá 3 ngày và độ cứng ít nhất 75%. Chọn cách nào?',
              'Four supposed curing methods: 1 to 7 days, firmness 40 to 90%. The packhouse needs at most 3 days and at least 75% firmness. Which method?'),
            [
              [q('Cách A, vì chỉ cần đúng 1 ngày là hết chát nhanh nhất bảng', 'Method A, because it takes only 1 day—the fastest in the table'),
                q('Cách A chỉ mất 1 ngày, nhưng độ cứng 40% có đạt mức ít nhất 75% không?', 'Method A takes 1 day, yet does 40% firmness reach at least 75%?')],
              [q('Cách B, vì giữ độ cứng cao nhất cả bảng lên tới 90% khi xong', 'Method B, because it keeps the highest firmness in the table at 90%'),
                q('Cách B cứng tới 90%, nhưng chờ 7 ngày có đạt mức không quá 3 ngày không?', 'Method B stays 90% firm, yet do 7 days stay at or below 3 days?')],
              [q('Cách C, vì chỉ mất 2 ngày và vẫn giữ độ cứng tới 80%', 'Method C, because it takes 2 days and keeps 80% firmness'),
                q('Cả hai yêu cầu đều đạt: xong trước 3 ngày và trái còn cứng hơn 75%.', 'Both needs are met: done within 3 days and still firmer than 75%.'), true],
              [q('Cách D, vì 5 ngày và 60% độ cứng nằm ở khoảng giữa của bảng', 'Method D, since 5 days and 60% firmness sit near the middle'),
                q('So 5 với 3 ngày và 60% với 75%: cách D có đạt yêu cầu cột nào không?', 'Compare 5 against 3 days and 60% against 75%: does Method D pass either?')]
            ],
            q('Cách A quá mềm (40%), cách B chờ quá lâu (7 ngày), cách D trượt cả hai (5 ngày; 60%). Chỉ cách C (2 ngày; 80%) đạt cả hai mức.',
              'Method A turns too soft (40%), Method B takes too long (7 days), and Method D misses both (5 days; 60%). Only Method C (2 days; 80%) meets both.'),
            { svg: figP6, alt: q('Bảng bốn cách ủ giả sử A, B, C, D với số ngày hết chát và phần trăm độ cứng còn lại.', 'Table of four supposed methods A, B, C, D showing days to clear astringency and remaining firmness.') })
        ]
      },
      apply: {
        intro: q('Hai tình huống giả sử về thùng ủ ở vựa và cách so ủ hồng, cùng một tình huống an toàn thực tế.',
          'Two supposed scenarios on curing bins and comparing methods, plus one real-life safety moment.'),
        questions: [
          mc('c8hn-a1', 'real-world',
            q('Giả sử vựa có hai thùng ủ kín như nhau, cùng lứa hồng: sau 5 ngày thùng trái hết chát, thùng phải đặt sát vách kho lạnh còn chát. Nghi gì và kiểm sao?',
              'Suppose two identical sealed bins hold the same batch: after 5 days left is non-astringent, right beside a cold-store wall stays astringent. Suspect what and test how?'),
            [
              [q('Nghi giống hồng thùng phải khác; lứa sau người lớn đổ chung hai thùng lại để 1 chỗ suốt 5 ngày', 'Suspect different fruit; next batch adults dump both bins together in 1 spot for 5 days'),
                q('Để chung một chỗ rồi, con còn so được hai chỗ đặt thùng không?', 'With everything in one spot, can you still compare the two places?')],
              [q('Nghi chỗ lạnh làm chậm phản ứng; người lớn đo nhiệt kế 2 chỗ, đổi chỗ 2 thùng lứa sau, 5 ngày chấm thử', 'Suspect cold slows reaction; adults log 2 thermometers, swap 2 bins next batch, test at 5 days'),
                q('Đặt nhiệt kế hai chỗ rồi đổi chỗ hai thùng ở lứa sau, giữ nguyên số trái và chấm giấy thử sau 5 ngày giúp kiểm chứng rõ.', 'Logging temperatures at both spots, swapping bins next batch, and paper-testing at 5 days isolates the cold wall cleanly.'), true],
              [q('Nghi thùng phải thiếu khí; người lớn mở hé nắp thùng phải suốt 5 ngày lứa sau rồi chấm giấy thử', 'Suspect low gas; adults leave the right lid cracked open for 5 days next batch then test'),
                q('Mở hé nắp thì trong thùng có còn kín như thùng trái không?', 'With the lid cracked open, is the bin still sealed like the left one?')],
              [q('Nghi thùng phải bẩn; chỉ rửa thùng phải rồi đặt nguyên sát vách kho lạnh thêm 5 ngày không đo nhiệt', 'Suspect dirty bin; wash only the right bin and leave it by the cold wall 5 days without thermometers'),
                q('Rửa xong mà thùng vẫn nằm chỗ cũ, con biết được lỗi do thùng hay do chỗ đặt không?', 'If the clean bin stays in the same place, can you tell whether bin or place is to blame?')]
            ],
            q('Vách kho lạnh làm thùng phải lạnh hơn nên phản ứng nối tannin chậm đi. Người lớn đặt nhiệt kế ở hai chỗ, lứa sau đổi chỗ hai thùng, giữ nguyên cách đóng và số trái rồi chấm giấy thử sau 5 ngày.',
              'The cold wall lowers temperature so the reaction slows down. Adults log temperatures at both spots, swap the bins next batch with equal fruit and sealing, and test after 5 days.'),
            { svg: figA1, alt: q('Hai thùng ủ kín: thùng trái xa vách, thùng phải sát vách xanh lạnh bên phải cạnh dấu hỏi.', 'Two sealed bins: left away from wall, right against a blue cold wall beside a question mark.') }),
          mc('c8hn-a2', 'real-world',
            q('Giả sử lớp con muốn biết cột bịch kín hay ngâm nước thì hồng mau hết chát hơn. So sao cho công bằng?',
              'Suppose your class wants to test whether sealed bagging or water soaking clears astringency faster. How compare fairly?'),
            [
              [q('Chọn 10 trái hồng nhỏ đem cột bịch ở phòng ấm và 10 trái lớn hơn ngâm nước ngoài hiên mát rồi chấm thử', 'Bag 10 small fruits in a warm room and soak 10 larger ones on a cool porch, then test'),
                q('Ngoài cách ủ, hai nhóm còn khác nhau những gì?', 'Besides the method, what else differs between the two groups?')],
              [q('Mỗi cách chỉ dùng đúng 1 trái hồng rồi để chung một phòng, chờ 5 ngày mới nhờ cô chấm giấy thử một lần', 'Use just 1 fruit per method in the same room and wait 5 days for the teacher to test once'),
                q('Chỉ 1 trái mỗi cách và chỉ chấm đúng 1 lần sau 5 ngày sao biết bên nào hết chát trước?', 'With 1 fruit each tested only once at day 5, you cannot tell which cleared sooner.')],
              [q('20 trái chia 2 cách rồi tự học sinh cầm dao cắt ăn thử mỗi ngày xem bên nào bớt chát', 'Split 20 fruits 2 ways and let students cut and taste them daily to see which tastes less astringent'),
                q('Dao gọt hồng để người lớn cầm, và chấm giấy thử khách quan hơn cảm giác nếm miệng.', 'Adults should handle knives, and tannin test paper is far more consistent than tasting.')],
              [q('20 trái cùng cây cùng cỡ chia 2 cách 10 trái cùng phòng; mỗi ngày cô cắt 1 trái mỗi bên chấm giấy thử', '20 matched fruits split 2 ways (10 each) in one room; daily teacher cuts 1 per side for test paper'),
                q('Dùng 20 trái cùng cây cùng cỡ chia đều 10 trái mỗi cách trong cùng phòng và cô chấm giấy thử mỗi ngày mới công bằng.', 'Splitting 20 matched fruits 10 per method in the same room with daily teacher paper tests is fair and safe.'), true]
            ],
            q('Dùng 20 trái cùng cây cùng cỡ chia mỗi cách 10 trái để chung một phòng; mỗi ngày cô cắt 1 trái mỗi bên chấm giấy thử (giấy càng đậm là còn càng nhiều tannin tan) giúp so công bằng và an toàn.',
              'Splitting 20 matched fruits 10 per method in one room while the teacher cuts 1 fruit per side daily for tannin test paper keeps the comparison fair and safe.'),
            { svg: figA2, alt: q('Trái hồng cột bịch kín bên trái và trái hồng ngâm chậu nước xanh bên phải cạnh dấu hỏi.', 'Bagged persimmon left and water-soaked persimmon right beside a question mark.') }),
          {
            id: 'c8hn-a3', type: 'open', kind: 'explain',
            prompt: q('Ở vựa hồng có thùng ủ lớn cửa đóng kín, em nhỏ rủ mở cửa chui vô chơi trốn tìm. Con nói gì và làm gì?',
              'At a persimmon packhouse, your younger sibling suggests opening a large closed curing bin to play hide-and-seek inside. What do you say and do?'),
            figure: { svg: figA3, alt: q('Thùng ủ lớn cửa đóng kín trên nền trung tính cạnh khung dấu hỏi.', 'A large closed curing bin on a neutral card beside a question mark.') },
            points: [
              q('Kêu em ngừng ngay: không được mở cửa, không được chui vô thùng.', 'Stop your sibling at once: never open or climb into the bin.'),
              q('Giải thích bên trong rất ít oxygen để thở dù mắt không thấy được.', 'Explain oxygen inside is dangerously low even though it is invisible.'),
              q('Đưa em ra chỗ thoáng ngay và báo người lớn ở vựa biết.', 'Lead your sibling to open air and tell an adult at the packhouse.')
            ],
            model: q('Em ngừng lại ngay, không được mở cửa hay chui vô thùng ủ đó nha! Bên trong thùng kín có rất ít oxygen để thở mà mắt mình không hề thấy được, vô đó cực kì nguy hiểm. Mình đi ra chỗ thoáng liền rồi báo cô chú ở vựa nha.',
              'Stop right now—never open or climb into that curing bin! Inside a sealed bin there is almost no oxygen to breathe even though you cannot see it, which is life-threatening. Let us step back into open air and tell an adult right away.'),
            explain: q('Câu trả lời tốt ngăn em mở hay chui vô thùng ngay lập tức, giải thích bên trong rất ít oxygen dù không nhìn thấy, và đưa em ra chỗ thoáng báo người lớn.',
              'A strong answer stops the sibling immediately, explains invisible low-oxygen danger inside sealed bins, and moves them to open air to alert an adult.')
          }
        ],
        mission: q('Nhiệm vụ ở nhà (làm cùng người lớn): tới mùa hồng, nhờ người lớn mua 4 trái hồng còn chát cùng cỡ; cột kín 2 trái trong 1 bịch ni lông, để 2 trái ngoài dĩa ngay kế bên; 6 ngày sau người lớn gọt, cả nhà nếm mỗi bên 1 miếng nhỏ, kẻ bảng ghi cứng hay mềm, chát hay không; viết 2 câu giải thích. Chưa tới mùa thì hỏi người bán trái cây 2 câu: hồng này ủ bằng cách nào, mấy ngày. Bịch ni lông xài xong cất xa tầm tay em nhỏ.',
          'At-home task (with an adult): in season, ask an adult to buy 4 same-sized astringent persimmons; seal 2 in 1 plastic bag and leave 2 on a plate right beside it; after 6 days an adult peels them and the family tastes 1 small slice of each, recording firm/soft and astringent/not in a table; write 2 sentences explaining why. Out of season, ask a fruit seller 2 questions: how were these treated, and for how many days? Keep used plastic bags away from young children.')
      },
      review: {
        cards: [
          { id: 'c8hn-r1', front: q('Vì sao trái hồng mới hái ăn vào thấy miệng khô rít?', 'Why does a freshly picked persimmon make your mouth feel dry?'),
            back: q('Thịt trái có chất chát tannin tan được; khi cắn, tannin tan vô nước miếng và bám lấy chất trơn trong miệng.', 'Its flesh holds soluble tannin that dissolves in saliva and binds slippery molecules in your mouth.') },
          { id: 'c8hn-r2', front: q('Cột kín trong bịch mấy ngày, chuyện gì làm trái hồng hết chát mà vẫn cứng giòn?', 'How does sealing a persimmon in a bag remove astringency while keeping it crisp?'),
            back: q('Trái thở làm oxygen vơi dần nên sinh chất nối gắn các hạt tannin thành khối lớn không tan trong nước miếng.', 'Breathing lowers oxygen so the fruit makes a linker that joins tannin into insoluble clumps.') },
          { id: 'c8hn-r3', front: q('Sau khi ủ hết chát, tannin có biến mất khỏi trái hồng không?', 'Once astringency is gone, has tannin left the persimmon?'),
            back: q('Không: tannin vẫn nằm nguyên trong thịt trái, chỉ biến đổi hoá học thành khối không tan.', 'No: tannin stays inside the fruit, chemically changed into insoluble clumps.') },
          { id: 'c8hn-r4', front: q('Hai con số thật về ủ hồng bằng carbon dioxide là gì?', 'What are two real numbers about treating persimmons with carbon dioxide?'),
            back: q('Ủ 95% CO₂ sau 1 ngày tannin tan giảm từ 0,917% xuống 0,229%; thường ủ 6–24 giờ ở 20–40 °C với hơn 80% CO₂.', 'In 95% CO₂, soluble tannin drops from 0.917% to 0.229% in 1 day; typical runs use >80% CO₂ for 6–24 h at 20–40 °C.') },
          { id: 'c8hn-r5', front: q('Cần nhớ nguyên tắc an toàn nào khi ở gần thùng hay phòng ủ trái cây kín?', 'What safety rule applies around sealed fruit curing bins or rooms?'),
            back: q('Không mở, không chui vô thùng hay phòng ủ kín vì rất ít oxygen để thở. Có người ngất trong đó: không vô cứu, gọi 114, 115 hoặc 113. Dao gọt để người lớn cầm.', 'Never open or enter sealed curing bins or rooms: oxygen is dangerously low. If someone has collapsed inside: do not go in, call 114, 115 or 113. Adults handle knives.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
