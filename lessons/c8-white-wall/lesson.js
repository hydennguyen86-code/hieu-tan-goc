/* Lesson: c8-white-wall — Tường gạch nổi bột trắng: muối ở đâu chui ra vậy? /
 * White powder on a brick wall: where does the salt come from?
 * Mở rộng KHTN 8 — Hoá học: Dung dịch và nồng độ (dung dịch, chất tan, dung môi, kết tinh, bay hơi, biến đổi vật lí).
 *
 * Nguồn tham khảo (đọc ngày 2026-12-31; các mục ghi [trích] chỉ đọc phần đã kiểm chứng;
 * các liên kết ngoài không thuộc YouTube được bỏ tiền tố https:// do bộ lọc URL của công cụ):
 * - Hiệp hội gạch ở Mỹ (Brick Industry Association), Technical Note 23A (gobrick.com/media/file/23a-tn23a.pdf) [trích]:
 *   cần đủ ba thứ: muối tan, nước, lỗ cho nước muối thấm ra; muối hay gặp là sulfate và carbonate; tường mới dưới một năm hay nổi rồi tự bớt; chải khô tốt hơn rửa nước; sơn phủ kín dễ làm muối kết tinh bên trong gây tróc; nước biển làm vữa nhiễm muối.
 * - Mason Contractors Association of America (masoncontractors.org/Default.aspx?pageID=12007) [trích]:
 *   chỉ vài phần mười phần trăm muối tan là đủ nổi trắng; nắng, gió, độ ẩm đều ảnh hưởng.
 * - Historic England (historicengland.org.uk/images-books/publications/assessing-damp-historic-buildings/heag311-assessing-damp-historic-buildings/) [trích]:
 *   nước mang muối qua vật liệu xốp, bỏ muối lại chỗ bay hơi; gạch đất sét có nhiều sodium sulfate; tường khô chải đi, rửa nước thì muối lại ra.
 * - AN TOÀN: điện giật là ca cấp cứu, không chạm vô người đang dính điện, người lớn ngắt điện rồi gọi 115 hoặc 113 (QĐ 1166/QĐ-TTg, đang chuyển tiếp);
 *   St John Ambulance (sja.org.uk/first-aid-advice/electrocution/) [trích]: không chạm người còn dính điện, ngắt điện trước.
 * - Video tham khảo (kiểm 2027-01-01):
 *   + Nông nghiệp sinh tồn, https://www.youtube.com/watch?v=726VkOCMC7M [đọc lời thoại, tiếng Việt]
 *   + Skill Builder, https://www.youtube.com/watch?v=Nw3yO4D-2s8 [đọc trọn lời thoại, tiếng Anh]
 *
 * Ghi chú: các tình huống thí nghiệm, số liệu trong câu hỏi (c1, c2, p4, p6, a1, a2) và trò 1 đều là giả sử phục vụ luyện tập.
 */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card, D = KL.widgets['c8-white-wall/lab'].model.draw;
  var path = D.path, rect = D.rect, circle = D.circle, brickWall = D.brickWall,
    pores = D.pores, saltDots = D.saltDots, powderPatch = D.powderPatch,
    waterDrop = D.waterDrop, vaporWaves = D.vaporWaves;

  var INK = '#0f172a', BLUE = '#1d4ed8', GREEN = '#15803d', RED = '#dc2626',
    AMBER = '#d97706', SLATE = '#64748b', LINE = '#334155',
    BRICK = '#ea580c', BRICK_S = '#9a3412', WATER = '#3b82f6';

  function nbVi(s) {
    return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')
      .replace(/(\d) (g|mol|tuần|ngày|viên|lần|lượt|câu|phút|tháng|năm)(?![a-zà-ỹ²³])/g, '$1\u00a0$2');
  }
  function nbEn(s) {
    return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')
      .replace(/(\d) (g|mol|weeks?|days?|bricks?|times?|trials?|cases?|min|months?|years?)(?![a-z²³])/g, '$1\u00a0$2');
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
    brickWall(32, 46, 4, 4, 46, 24) +
    powderPatch(74, 72, 92, 44) +
    rect(252, 32, 132, 120, '#f8fafc', SLATE, 2, 12, ' stroke-dasharray="6 4"') +
    same(318, 104, '?', RED, 40) +
    lab(200, 206, 'bột trắng trên tường từ đâu?', 'where is the white powder from?', BLUE),
    244
  );

  var figSeep = card(
    rect(14, 14, 372, 142, '#f8fafc', SLATE, 2, 10) +
    waterDrop(48, 86) + go(68, 86, 104, 86, BLUE, 3) +
    brickWall(114, 48, 3, 3, 44, 24) +
    pores([[130, 60], [174, 84], [218, 64], [156, 108]]) +
    saltDots([[144, 84], [186, 62], [204, 106]]) +
    go(254, 86, 290, 86, BLUE, 3) +
    powderPatch(298, 56, 66, 60) + vaporWaves(312, 26, 3) +
    lab(200, 190, 'nước chở muối ra rồi bay hơi', 'water carries salt, then dries', BLUE),
    226
  );

  var figRealNum = card(
    lab(200, 26, 'Hai sự thật về tường trắng', 'Two real white-wall facts', INK) +
    rect(4, 62, 392, 58, '#eff6ff', BLUE, 2, 10) +
    lab(200, 86, 'Tường mới <1 năm dễ nổi', 'New walls <1 yr often show', BLUE) +
    rect(4, 132, 392, 58, '#fff7ed', AMBER, 2, 10) +
    lab(200, 154, 'Vài phần mười % muối là đủ', 'Tenths of 1% salt is enough', AMBER),
    208
  );

  var figSummary = card(
    brickWall(26, 32, 3, 3, 46, 24) + pores([[46, 46], [90, 68]]) + saltDots([[70, 46], [122, 68]]) +
    brickWall(220, 32, 3, 3, 46, 24) + powderPatch(248, 52, 82, 36) + vaporWaves(270, 16, 3) +
    path('M200,136 V266', '#cbd5e1', 2) +
    lab(102, 166, 'nước + muối', 'water + salt', BLUE) +
    lab(298, 166, 'khô, muối ở', 'salt stays', AMBER) +
    lab(102, 228, 'đổi vật lí', 'physical', GREEN) +
    lab(298, 228, 'không nếm', 'no tasting', RED),
    274
  );

  var figC1 = card(
    rect(16, 20, 214, 146, '#f8fafc', LINE, 2, 10) +
    brickWall(46, 46, 3, 3, 48, 26) +
    waterDrop(64, 34) + waterDrop(122, 34) + powderPatch(86, 74, 68, 34) +
    rect(246, 36, 136, 114, '#f8fafc', SLATE, 2, 12, ' stroke-dasharray="6 4"') +
    same(314, 106, '?', RED, 38) +
    lab(200, 206, 'rửa nước, sao mai nổi lại?', 'washed off, why back?', BLUE),
    246
  );

  var figC2 = card(
    rect(16, 20, 102, 144, '#f8fafc', LINE, 2, 10) +
    rect(26, 124, 82, 24, '#bae6fd', BLUE, 1.6, 4) + rect(44, 64, 46, 70, BRICK, BRICK_S, 2, 4) +
    rect(128, 20, 102, 144, '#f8fafc', LINE, 2, 10) +
    rect(156, 64, 46, 70, BRICK, BRICK_S, 2, 4) +
    rect(246, 36, 136, 114, '#f8fafc', SLATE, 2, 12, ' stroke-dasharray="6 4"') +
    same(314, 106, '?', RED, 38) +
    lab(200, 206, 'thử cách nào chắc nhất?', 'which test is clearest?', BLUE),
    246
  );

  var figP1 = card(
    rect(16, 20, 214, 146, '#f8fafc', LINE, 2, 10) +
    rect(56, 86, 134, 52, '#eff6ff', BLUE, 2, 8) +
    saltDots([[94, 122], [122, 124], [150, 122]]) + vaporWaves(104, 40, 3) +
    rect(246, 36, 136, 114, '#f8fafc', SLATE, 2, 12, ' stroke-dasharray="6 4"') +
    same(314, 106, '?', RED, 38) +
    lab(200, 206, 'chuyện nào cùng kiểu?', 'which event matches this?', BLUE),
    246
  );

  var figP2 = card(
    rect(16, 20, 214, 146, '#f8fafc', LINE, 2, 10) +
    brickWall(46, 48, 3, 3, 46, 26) +
    rect(184, 48, 12, 78, '#fde047', AMBER, 1.8, 3) +
    waterDrop(90, 86) + saltDots([[164, 86]]) +
    rect(246, 36, 136, 114, '#f8fafc', SLATE, 2, 12, ' stroke-dasharray="6 4"') +
    same(314, 106, '?', RED, 38) +
    lab(200, 206, 'bạn Tín nhầm ở đâu?', 'where is Tin wrong?', RED),
    246
  );

  var figP3 = card(
    rect(16, 20, 214, 146, '#f8fafc', LINE, 2, 10) +
    brickWall(46, 52, 3, 3, 48, 26) +
    saltDots([[64, 74], [92, 98], [122, 74], [150, 98], [108, 116]]) +
    rect(246, 36, 136, 114, '#f8fafc', SLATE, 2, 12, ' stroke-dasharray="6 4"') +
    same(314, 106, '?', RED, 38) +
    lab(200, 206, 'trộn vữa nước lợ thì sao?', 'mortar with brackish water?', BLUE),
    246
  );

  var figP4 = card(
    rect(8, 14, 186, 64, '#fff7ed', AMBER, 2, 10, ' class="p4-tile"') +
    lab(101, 38, 'dd: 710 g', 'sol: 710 g', AMBER) +
    rect(206, 14, 186, 64, '#eff6ff', BLUE, 2, 10, ' class="p4-tile"') +
    lab(299, 38, 'nồng độ 4%', '4% strength', BLUE) +
    rect(8, 88, 186, 64, '#f0fdf4', GREEN, 2, 10, ' class="p4-tile"') +
    lab(101, 112, 'Na23 S32 O16', '23, 32, 16', GREEN) +
    rect(206, 88, 186, 64, '#f8fafc', SLATE, 2, 10, ' stroke-dasharray="6 4"') +
    same(299, 130, '?', RED, 30) +
    lab(200, 198, 'còn lại mấy mol Na₂SO₄?', 'how many mol Na₂SO₄ left?', RED),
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
      ['A', '0,1', '0.1', '24'],
      ['B', '0,9', '0.9', '8'],
      ['C', '0,3', '0.3', '12'],
      ['D', '0,6', '0.6', '15']
    ];
    var s = lab(50, 28, 'Gạch', 'Brick', INK) +
      lab(176, 28, 'Muối (g)', 'Salt (g)', AMBER) +
      lab(314, 28, 'Nước (g)', 'Water (g)', BLUE) +
      path('M4,62 H396', SLATE, 2);
    rows.forEach(function (r, i) {
      var y0 = 68 + 68 * i;
      s += rect(4, y0, 392, 64, '#ffffff', '#94a3b8', 1.4, 6,
        ' class="trow" data-brick="' + r[0] + '" data-salt="' + r[2] + '" data-water="' + r[3] + '"') +
        same(50, y0 + 40, r[0], INK) +
        lab(176, y0 + 30, r[1], r[2], INK) +
        same(314, y0 + 40, r[3], INK);
    });
    return card(s + lab(200, 364, 'nên chọn loại gạch nào?', 'which brick type fits?', BLUE), 404);
  })();

  var figA1 = card(
    rect(16, 20, 214, 146, '#f8fafc', LINE, 2, 10) +
    brickWall(32, 42, 4, 4, 46, 26) +
    powderPatch(42, 114, 152, 28) +
    rect(246, 36, 136, 114, '#f8fafc', SLATE, 2, 12, ' stroke-dasharray="6 4"') +
    same(314, 106, '?', RED, 38) +
    lab(200, 206, 'nghi gì và kiểm sao?', 'suspect what and test how?', BLUE),
    246
  );

  var figA2 = card(
    rect(16, 20, 102, 144, '#f8fafc', LINE, 2, 10) +
    rect(38, 66, 58, 54, '#f97316', BRICK_S, 2, 4) +
    rect(128, 20, 102, 144, '#f8fafc', LINE, 2, 10) +
    rect(150, 66, 58, 54, '#c2410c', '#7c2d12', 2, 4) +
    rect(246, 36, 136, 114, '#f8fafc', SLATE, 2, 12, ' stroke-dasharray="6 4"') +
    same(314, 106, '?', RED, 38) +
    lab(200, 206, 'so gạch nung 1, 2 ngày sao?', 'compare 1-day & 2-day kiln?', BLUE),
    246
  );

  var figA3 = card(
    /* Không vẽ trẻ em sờ tường ẩm hay ổ điện */
    rect(16, 20, 214, 146, '#f8fafc', LINE, 2, 10) +
    brickWall(46, 48, 3, 3, 48, 26) +
    powderPatch(86, 76, 68, 32) +
    rect(246, 36, 136, 114, '#f8fafc', SLATE, 2, 12, ' stroke-dasharray="6 4"') +
    same(314, 106, '?', RED, 38) +
    lab(200, 206, 'con nói gì và làm gì?', 'what do you say and do?', INK),
    246
  );

  var altSeep = q('Giọt nước xanh dương nối mũi tên vào tường gạch đỏ cam có lỗ nâu sẫm và chấm muối viền xanh, rồi ra lớp bột trắng cùng đường bay hơi xanh nhạt.',
    'Blue water drop arrows into orange-red brick with dark pores and blue-rimmed salt dots, leading to white powder and pale-blue vapor waves.');
  var altReal = q('Hai khung sự thật: tường mới dưới 1 năm dễ nổi trắng rồi bớt khi khô; chỉ cần vài phần mười phần trăm muối tan là đủ.',
    'Two real-fact cards: new walls under 1 year often show white salt then fade; tenths of 1% soluble salt is enough.');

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
    id: 'c8-white-wall',
    version: 1,
    minutes: 30,
    summary: q('Bài mở rộng Dung dịch: mưa dầm xong nắng lên, cả mảng tường gạch đỏ bỗng trắng xoá như ai quét phấn; muối ở đâu ra?',
      'A Solutions extension: after steady rain and two sunny days, a red brick wall turns chalky white—where did the salt come from?'),
    terms: [
      q('dung dịch', 'solution'),
      q('chất tan', 'solute'),
      q('dung môi', 'solvent'),
      q('nồng độ phần trăm', 'mass percentage'),
      q('mol', 'mole'),
      q('khối lượng mol', 'molar mass'),
      q('muối', 'salt'),
      q('kết tinh', 'crystallize'),
      q('bay hơi', 'evaporate'),
      q('biến đổi vật lí', 'physical change')
    ],
    videos: [
      { kind: 'video', lang: 'vi', source: 'Nông nghiệp sinh tồn', verified: '2027-01-01',
        title: q('Lớp váng trắng trên chậu cây: muối hay mốc?', 'White crust on plant pots: salt or mould? (in Vietnamese)'),
        url: 'https://www.youtube.com/watch?v=726VkOCMC7M' },
      { kind: 'video', lang: 'en', source: 'Skill Builder', verified: '2027-01-01',
        title: q('Gạch mới nổi trắng: vì sao đừng rửa nước? (tiếng Anh)', 'New bricks going white? Why washing them is wrong'),
        url: 'https://www.youtube.com/watch?v=Nw3yO4D-2s8' }
    ],
    steps: {
      hook: {
        scenario: q('Nhà cậu Út xây dở thì gặp mưa dầm cả tuần. Mưa tạnh, nắng lên hai ngày, cả mảng tường gạch đỏ bỗng trắng xoá như ai quét vôi. Cậu quệt tay thử thấy lớp bột khô, nhám như phấn. Không ai rắc gì lên đó. Hàng xóm người nói mốc, người nói vôi.',
          'Uncle Ut’s new brick wall sat through a week of rain. Two sunny days later, the red wall turned white as if chalked. A finger swipe lifts dry, gritty powder. Nobody dusted it—neighbours guess mould or lime.'),
        prompt: q('Lớp bột trắng khô nhám tự nổi lên trên mảng tường gạch đỏ đó thật ra từ đâu mà có?',
          'Where does that dry, gritty white powder appearing on the red brick wall actually come from?'),
        figure: { svg: figHook, alt: q('Mảng tường gạch đỏ cam mạch vữa xám có đám bột trắng xốp nổi ở giữa cạnh khung dấu hỏi.', 'Orange-red brick wall with grey mortar showing a white powdery patch beside a question mark.') },
        options: [
          { text: q('Do nắng gắt đốt nóng mặt gạch đỏ làm đất sét tự đổi màu hoá thành lớp phấn trắng bên ngoài', 'Because hot sun bakes the red brick surface, turning clay itself into a white chalk layer') },
          { text: q('Do nước mưa hoà tan muối có sẵn trong gạch, thấm ra ngoài rồi bay hơi để muối kết tinh lại', 'Because rainwater dissolves salt inside bricks, seeps out, and evaporates leaving salt crystals') },
          { text: q('Do nấm mốc xanh trắng từ không khí bám lên mặt gạch khô nắng rồi nở thành lớp bột cứng', 'Because airborne mould settles on hot dry bricks and blooms into a gritty dry powder') }
        ],
        answer: 1,
        reveal: q('Trong gạch và vữa có sẵn ít muối tan như sodium sulfate (Na₂SO₄). Nước mưa ngấm vô lỗ nhỏ hoà tan muối thành dung dịch, thấm ra mặt tường rồi bay hơi, bỏ lại muối kết tinh thành bột trắng.',
          'Bricks and mortar hold soluble salts like sodium sulfate (Na₂SO₄). Rainwater soaks tiny pores, dissolves the salt, carries it to the surface, and evaporates—leaving white salt crystals behind.')
      },
      explore: {
        intro: q('Mảng tường mẫu giả sử ở trò 1: sau 1 tuần nắng cạo được 10 g bột trắng. Con đoán trước rồi mới xem kết quả. Mỗi câu chỉ tính lần đầu.',
          'Supposed sample wall in game 1: after 1 sunny week, 10 g of white powder scrapes off. Guess first, then see the result. Only your first guess counts.'),
        widget: 'c8-white-wall/lab',
        tasks: [
          { id: 'c8tu-t1', auto: true, text: q('Mở Nổi trắng nhiều hay ít? Đoán đúng ngay lần đầu ở 4 câu.', 'Open More or less salt? Get 4 cases right on the first guess.') },
          { id: 'c8tu-t2', auto: true, text: q('Mở Thứ nào lo việc này? Đoán đúng ngay lần đầu ở 4 câu.', 'Open Which one does this? Get 4 cases right on the first guess.') },
          { id: 'c8tu-t3', auto: false, text: q('Tự trả lời rồi đánh dấu: ở trò 1, thay đổi nào làm bột trắng ít đi, nhiều lên hay vẫn thế?', 'Answer for yourself, then tick: in game 1, which changes leave less, more, or equal salt?') }
        ]
      },
      why: {
        blocks: [
          {
            type: 'chain',
            title: q('Ba thứ làm tường gạch tự nổi bột trắng', 'Three things behind white powder on brick'),
            items: [
              { svg: figSeep, alt: altSeep,
                text: q('Gạch, vữa có sẵn **muối** tan (như Na₂SO₄) và lỗ nhỏ; nước ngấm vô tạo **dung dịch**.', 'Bricks and mortar hold soluble **salt** (like Na₂SO₄) and pores; water forms a **solution**.') },
              { svg: figSeep, alt: altSeep,
                text: q('**Dung môi** nước chở **chất tan** muối thấm qua lỗ nhỏ ra mặt tường rồi **bay hơi**.', 'Water (**solvent**) carries **solute** salt through tiny pores to the surface and **evaporate**s.') },
              { svg: figSeep, alt: altSeep,
                text: q('Muối ở lại **kết tinh** thành bột trắng; không sinh chất mới nên là **biến đổi vật lí**.', 'Salt **crystallize**s into white powder; no new substance forms, so it is a **physical change**.') }
            ]
          },
          { type: 'callout', kind: 'myth', text: q('Bột trắng là mốc? Không: mốc mềm, xốp như bông và ưa chỗ ẩm; bột này khô, nhám, gặp nước thì tan.', 'Is white powder mould? No: mould is soft, fuzzy, and likes damp spots; this powder is dry, gritty, and dissolves.') },
          {
            type: 'check',
            question: mc('c8tu-c1', 'explain',
              q('Giả sử thợ xịt vòi nước rửa sạch trơn mảng tường trắng; chiều nắng gắt, sáng hôm sau bột trắng nổi lại gần như cũ. Vì sao?',
                'Suppose a worker hoses the white wall spotless; after hot afternoon sun, white powder returns by morning. Why?'),
              [
                [q('Vì nước máy xịt lên tường vốn có sẵn rất nhiều muối, nên khi khô đi thì để lại lớp trắng dày y như cũ', 'Because tap water holds huge amounts of salt, leaving a thick white layer behind once it dries'),
                  q('Nước máy sinh hoạt có mặn tới mức xịt một lần phủ trắng cả mảng tường gạch không?', 'Is household tap water salty enough for one rinse to coat an entire brick wall white?')],
                [q('Vì ánh nắng gắt buổi chiều làm đất sét trong gạch phản ứng hoá học sinh ra muối trắng mới', 'Because hot afternoon sun triggers a chemical reaction in brick clay to make new white salt'),
                  q('Nắng làm đất sét thành chất mới được không? Gạch đã nung ở lò nóng hơn nắng nhiều mà?', 'Can sunshine turn clay into something new? The brick was already fired in a kiln far hotter than the sun?')],
                [q('Vì nước xịt hoà tan muối rồi ngấm ngược vô gạch; nắng lên nước thấm ra, bay hơi và bỏ muối lại', 'Because rinse water dissolves the salt and soaks into the brick; in the sun it seeps out and dries'),
                  q('Nước xịt hoà tan muối và đẩy ngược vô lỗ gạch; trời nắng nước thấm ra bay hơi, để muối kết tinh lại.', 'Hose water dissolves salt back into the pores; sunlight evaporates it at the surface, leaving crystals again.'), true],
                [q('Vì xịt nước làm mặt tường ẩm ướt nên nấm mốc mọc bùng lên nhanh hơn chỉ sau một buổi chiều', 'Because hosing wets the wall so mould blooms back thick across the bricks in one afternoon'),
                  q('Bột này khô, nhám. Mốc thì sờ vô ra sao, và ưa chỗ nắng gắt không?', 'This powder is dry and gritty. What does mould feel like, and does it like strong sun?')]
              ],
              q('Nước xịt hoà tan lớp muối rồi ngấm ngược vô lỗ gạch; khi nắng lên, nước muối lại thấm ra mặt tường, bay hơi và để muối kết tinh lại như cũ.',
                'Hose water dissolves the salt back into brick pores; when sun hits, the solution seeps back out, evaporates, and recrystallizes on the wall.'),
              { svg: figC1, alt: q('Tường gạch đỏ có giọt nước xanh xịt lên rồi lớp bột trắng lại nổi trên mặt tường cạnh dấu hỏi.', 'Red brick wall with blue water drops and white powder reappearing on its surface beside a question mark.') })
          },
          {
            type: 'chain',
            title: q('Hai sự thật về tường gạch nổi trắng', 'Two real facts about white brick walls'),
            items: [
              { svg: figRealNum, alt: altReal,
                text: q('Hiệp hội gạch ở Mỹ ghi tường mới xây dưới 1 năm hay nổi lớp trắng này rồi tự bớt khi khô.', 'The Brick Industry Association notes new walls under 1 year often show white salt, fading as they dry.') },
              { svg: figRealNum, alt: altReal,
                text: q('Chỉ cần vài phần mười của một phần trăm muối tan trong gạch là đủ làm mặt tường nổi trắng.', 'Just a few tenths of one percent soluble salt inside bricks is enough to turn a wall white.') }
            ]
          },
          { type: 'callout', kind: 'myth', text: q('Nước bay hơi thì mang muối bay theo? Không: chỉ có nước bay đi vô không khí, còn muối ở lại.', 'Does evaporating water carry salt into the air? No: only water evaporates, while salt stays behind.') },
          {
            type: 'check',
            question: mc('c8tu-c2', 'real-world',
              q('Giả sử nhóm muốn biết có đúng phải có nước thì gạch mới nổi trắng không. Cách kiểm chứng nào chắc nhất?',
                'Suppose a group wants to test whether water is truly needed for bricks to turn white. Which test is clearest?'),
              [
                [q('10 viên cùng lò phơi cùng chỗ nắng: 5 viên đứng chân trong nước cất, 5 viên khô, 2 tuần cạo cân', '10 bricks from one kiln in sun: 5 standing in distilled water, 5 kept dry; weigh at 2 weeks'),
                  q('Giữ cùng lò gạch và chỗ phơi, chỉ khác có nước cất hay để khô trên 5 viên mỗi nhóm rồi cân mới chắc.', 'Keeping kiln batch and sun identical across 5 wet vs 5 dry bricks and weighing residue tests water cleanly.'), true],
                [q('Lấy gạch lò này đem ngâm nước so với gạch lò khác để khô rồi nhìn bằng mắt xem bên nào trắng', 'Soak bricks from one kiln in water and leave bricks from another kiln dry, then judge by eye'),
                  q('Hai lò dùng đất giống nhau không? Nhìn mắt thì biết được hơn kém mấy gam không?', 'Do two kilns use the same clay? Can your eyes tell a difference of a few grams?')],
                [q('Chỉ lấy 10 viên gạch cùng lò đặt đứng chân trong nước cất ngoài nắng 2 tuần rồi cạo bột cân', 'Stand only 10 bricks from one kiln in distilled water in the sun for 2 weeks and weigh powder'),
                  q('Mười viên này nổi trắng thì con lấy gì để so?', 'If these ten turn white, what would you compare them with?')],
                [q('Hỏi các bác thợ hồ lâu năm xem theo kinh nghiệm có phải cứ gặp mưa thì tường gạch mới nổi trắng', 'Ask experienced bricklayers whether they think rain is always what makes brick walls turn white'),
                  q('Nghe kể lại thì có số liệu nào để so không?', 'Does hearing stories give you any numbers to compare?')]
              ],
              q('Nhóm dùng 10 viên gạch cùng lò phơi cùng chỗ nắng, 5 viên đứng chân trong nước cất và 5 viên để khô, sau 2 tuần cạo bột đem cân để so công bằng.',
                'Use 10 bricks from one kiln in the same sun—5 standing in distilled water and 5 kept dry—then scrape and weigh the powder after 2 weeks.'),
              { svg: figC2, alt: q('Hai khung so sánh: bên trái viên gạch đứng chân trong khay nước xanh, bên phải viên gạch để khô cạnh dấu hỏi.', 'Two comparison frames: left brick standing in blue water, right brick kept dry beside a question mark.') })
          },
          { type: 'callout', kind: 'warning', text: q('Không nếm bột trắng, không đụng tường ướt gần ổ điện. Có người bị điện giật: đừng chạm vô, kêu người lớn ngắt điện, gọi 115 hoặc 113.',
            'Never taste white powder or touch wet walls near outlets. Electric shock: do not touch, get an adult to cut power, call 115 or 113.') }
        ]
      },
      summary: {
        figure: { svg: figSummary, alt: q('Tóm tắt: cần đủ nước, muối tan và lỗ nhỏ; nước bay hơi để muối kết tinh là biến đổi vật lí; không nếm bột, tránh tường ẩm gần điện.', 'Summary: needs water, soluble salt, and pores; drying leaves crystals (physical change); never taste or touch wet walls near power.') },
        keyPoints: [
          { svg: figSeep, alt: altSeep, text: q('Nổi bột trắng cần đủ ba thứ: muối tan, nước và lỗ nhỏ.', 'White salt needs three things: soluble salt, water, and pores.') },
          { svg: figSeep, alt: altSeep, text: q('Nước chở muối thấm ra mặt tường rồi bay hơi, muối ở lại.', 'Water carries salt to the surface and evaporates, leaving salt.') },
          { svg: figSeep, alt: altSeep, text: q('Không có chất mới sinh ra nên đây là biến đổi vật lí.', 'No new substance forms, making this a physical change.') },
          { svg: figRealNum, alt: altReal, text: q('Chỉ vài phần mười phần trăm muối tan là đủ nổi trắng.', 'Just tenths of one percent soluble salt can whiten a wall.') },
          { svg: figA3, alt: q('Không nếm bột trắng và không đụng tường ướt gần ổ điện.', 'Never taste white powder or touch wet walls near outlets.'), text: q('Không nếm bột trắng; tránh tường ướt gần ổ điện.', 'Never taste white powder; stay clear of wet walls near power.') }
        ],
        links: [
          { lesson: 'c8-solutions', note: q('Nối bài Dung dịch và nồng độ: chất tan, dung môi, nồng độ phần trăm và kết tinh khi bay hơi.', 'Links to Solutions: solute, solvent, mass percentage, and crystallization.') },
          { lesson: 'c8-salts', note: q('Nối bài Muối: độ tan của các muối như sodium sulfate trong nước.', 'Links to Salts: water solubility of salts such as sodium sulfate.') }
        ]
      },
      practice: {
        questions: [
          mc('c8tu-p1', 'connect',
            q('Nối bài Dung dịch: nước bay hơi, chất tan ở lại. Chuyện nào trong đời sống cũng giống hệt vậy?',
              'Link to Solutions: water evaporates while the solute stays behind. Which everyday event is the same?'),
            [
              [q('Cục nước đá lạnh lấy từ tủ đông đặt ngoài mặt bàn một lúc thì chảy loang thành vũng nước', 'An ice cube from the freezer left on a table soon melts into a puddle of liquid water'),
                q('Nước đá tan chảy chỉ là đổi thể rắn sang lỏng, có dung dịch nào bay hơi để lại chất tan không?', 'Melting ice is just solid turning liquid—is any dissolved solute left behind by evaporation?')],
              [q('Chiếc áo ướt mồ hôi đem phơi khô ngoài nắng gió thì để lại mấy vệt trắng nhạt trên vải', 'A sweat-soaked shirt dried outdoors in sun and breeze leaves white salt streaks on it'),
                q('Mồ hôi là dung dịch có muối tan; khi nước bay hơi hết ngoài nắng gió, muối ở lại tạo vệt trắng trên áo.', 'Sweat is a salt solution; when water evaporates on the line, salt stays behind as white streaks.'), true],
              [q('Thanh sắt bỏ ngoài sân mưa nắng nhiều tháng dần phủ một lớp gỉ màu nâu đỏ dễ bong tróc', 'An iron bar left outdoors in rain and sun for months grows a flaky reddish-brown rust coat'),
                q('Sắt bị gỉ là phản ứng hoá học tạo chất mới, có phải nước bay hơi bỏ lại chất tan sẵn không?', 'Rusting is a chemical reaction forming a new substance—not water evaporating to leave a solute, right?')],
              [q('Tờ giấy khô đốt cháy rụi trong đĩa sứ thì chỉ còn lại một nhúm tro màu xám đen nhẹ tênh', 'A dry sheet of paper burned in a porcelain dish leaves only a pinch of light grey-black ash'),
                q('Đốt giấy là biến đổi hoá học tạo chất mới, có giống nước bay hơi bỏ lại chất tan không?', 'Burning paper is a chemical change—does that match a solvent evaporating and leaving a solute?')]
            ],
            q('Mồ hôi chứa nước và muối tan; khi phơi áo, nước bay hơi vô không khí còn muối ở lại kết tinh thành vệt trắng, y như muối nổi trên tường gạch.',
              'Sweat holds water and dissolved salt; drying evaporates the water and leaves salt streaks on cloth, just like salt on brick.'),
            { svg: figP1, alt: q('Khung dung dịch xanh nhạt có chấm muối bên dưới và các đường bay hơi xanh nhạt bốc lên cạnh dấu hỏi.', 'Pale-blue solution frame with salt dots below and pale-blue vapor waves rising beside a question mark.') }),
          mc('c8tu-p2', 'find-error',
            q('Bạn Tín nói: “Tường còn ướt, cứ sơn lớp sơn bóng thật kín đè lên là hết nổi trắng.” Bạn Tín nhầm ở đâu?',
              'Tin says: “While the wall is still damp, just paint a thick glossy seal over it and the white powder will stop.” Where is Tin wrong?'),
            [
              [q('Nhầm vì một lớp sơn bóng còn mỏng quá; phải sơn hai ba lớp chồng lên nhau thì mới đủ dày để che hết bột trắng', 'Wrong because one coat is too thin; it takes two or three coats to hide all the white powder'),
                q('Sơn dày hơn thì nước với muối trong gạch có mất đi không?', 'Does thicker paint make the water and salt in the brick go away?')],
              [q('Nhầm vì lớp sơn bóng sẽ hút thêm muối từ không khí bên ngoài bám dày hơn lên mặt tường', 'Wrong because glossy paint pulls extra salt out of the outside air onto the wall'),
                q('Không khí trong nhà có nhiều muối tới mức đó không?', 'Is there really that much salt in the air at home?')],
              [q('Nhầm vì trong sơn bóng có sẵn muối; sơn khô rồi thì muối đó nổi ra làm tường trắng thêm', 'Wrong because glossy paint has salt in it, and that salt comes out to whiten the wall once it dries'),
                q('Trước khi sơn thì tường đã trắng rồi. Vậy muối đó từ đâu ra?', 'The wall was white before any paint. So where did that salt come from?')],
              [q('Nhầm vì nước bị nhốt bên trong, muối kết tinh sau lớp sơn làm phồng tróc; phải xử lí ngấm và chờ khô', 'Wrong because trapped water lets salt form behind the paint and blister it; fix the damp first'),
                q('Sơn kín nhốt nước bên trong khiến muối kết tinh đẩy phồng sơn và tróc gạch; cần xử lí ngấm rồi chờ khô.', 'Sealing traps moisture so salt crystallizes behind the paint and blisters it; fix the damp and let it dry first.'), true]
            ],
            q('Sơn kín lên tường còn ướt sẽ nhốt nước bên trong; muối vẫn kết tinh ngay sau lớp sơn làm sơn phồng và gạch tróc. Phải xử lí chỗ nước ngấm trước và chờ tường khô.',
              'Sealing a damp wall traps moisture inside; salt crystallizes behind the paint, blistering it and flaking brick. Fix the water source and let it dry first.'),
            { svg: figP2, alt: q('Tường gạch đỏ có lớp sơn vàng ở mép bên phải, trong gạch có giọt nước và chấm trắng, cạnh dấu hỏi.', 'Red brick wall with a yellow paint layer on its right edge, a water drop and white dots in the brick, beside a question mark.') }),
          mc('c8tu-p3', 'what-if',
            q('Giả sử nhà ở gần biển trộn vữa xây tường bằng nước lợ. Chuyện gì dễ xảy ra với mặt tường sau này?',
              'Suppose a coastal house mixes its mortar using brackish water. What is likely to happen to the wall surface later?'),
            [
              [q('Tường có thêm nhiều muối tan nên về sau nổi bột trắng nhiều hơn và dai dẳng hơn hẳn', 'The wall holds far more soluble salt, so white powder appears much heavier and lasts far longer later'),
                q('Nước lợ đưa thêm nhiều muối tan vô vữa, nên hễ có ẩm là tường nổi trắng dày và dai hơn.', 'Brackish water adds extra soluble salt to mortar, causing heavier, longer-lasting white deposits.'), true],
              [q('Nước lợ có muối nên tự khoá kín mọi lỗ nhỏ trong gạch, giúp tường không bao giờ nổi trắng', 'Salty brackish water seals every brick pore shut so white powder can never appear'),
                q('Nước lợ mang thêm thứ gì vô vữa? Thứ đó gặp mưa thì sao?', 'What does brackish water add to the mortar? What happens to it in the rain?')],
              [q('Nước lợ bay hơi nhanh gấp đôi nước ngọt nên kéo toàn bộ muối bay theo lên không khí mất sạch', 'Brackish water evaporates twice as fast and carries all its salt away into the air'),
                q('Nước bay hơi có mang muối bay theo lên không khí không, hay muối vẫn nằm lại trong tường?', 'Does evaporating water lift salt into the air, or does salt stay behind on the wall?')],
              [q('Tường xây bằng nước lợ hoàn toàn giống tường xây nước ngọt vì muối tự biến mất khi vữa khô', 'A brackish-water wall looks identical to a freshwater one because salt vanishes as mortar cures'),
                q('Muối trong nước lợ có tự biến mất khi vữa khô hay vẫn nằm sẵn ở đó chờ nước kéo ra mặt tường?', 'Does salt from brackish water vanish as mortar dries, or remain ready to seep out?')]
            ],
            q('Nước lợ chứa nhiều muối tan; dùng nó trộn vữa sẽ nạp thêm lượng lớn muối vào tường, khiến mặt tường nổi trắng nhiều hơn và dai hơn.',
              'Brackish water carries abundant soluble salt; mixing it into mortar loads extra salt into the wall, causing heavier, longer-lasting white powder.'),
            { svg: figP3, alt: q('Mảng tường gạch đỏ cam có mấy chấm trắng viền xanh dương, cạnh khung dấu hỏi.', 'Orange-red brick wall with a few white dots rimmed in blue, beside a question mark.') }),
          {
            id: 'c8tu-p4', type: 'numeric', kind: 'compute',
            prompt: q('Giả sử 710 g dung dịch Na₂SO₄ nồng độ 4% thấm ra mặt tường rồi nước bay hơi hết. Trên tường còn lại mấy mol muối? (Na = 23, S = 32, O = 16)',
              'Suppose 710 g of 4% Na₂SO₄ solution seeps onto a wall and all water evaporates. How many mol of salt remain? (Na = 23, S = 32, O = 16)'),
            figure: { svg: figP4, alt: q('Ba ô số liệu: dung dịch 710 g; nồng độ 4%; nguyên tử khối Na 23, S 32, O 16; và ô dấu hỏi số mol.', 'Three data tiles: 710 g solution; 4% strength; atomic masses 23, 32, 16; plus question mark for moles.') },
            answer: 0.2, tolerance: 0, unit: q('mol', 'mol'),
            commonErrors: [
              { value: 28.4, feedback: q('Con số này đang tính bằng gam hay bằng mol? Đề hỏi đơn vị nào?', 'Is this number in grams or in moles? Which one is asked for?') },
              { value: 5, feedback: q('Trong dung dịch có phải cái gì cũng là muối không?', 'Is everything in the solution salt?') },
              { value: 20, feedback: q('Muối mà nặng hơn cả dung dịch thì có hợp lí không? Con coi lại bước tính phần trăm?', 'Could the salt weigh more than the solution itself? Check the percent step?') }
            ],
            wrongFeedback: q('Con tìm coi có mấy gam muối trước. Rồi một mol Na₂SO₄ nặng mấy gam?', 'First find how many grams of salt there are. Then how heavy is one mole of Na₂SO₄?'),
            hint: q('Tính gam Na₂SO₄ từ 4% của 710 g, rồi chia cho khối lượng mol của Na₂SO₄?', 'Find grams of Na₂SO₄ from 4% of 710 g, then divide by the molar mass of Na₂SO₄?'),
            explain: q('Khối lượng muối là 710 × 4 : 100 = 28,4 g. Khối lượng mol Na₂SO₄ là 23 × 2 + 32 + 16 × 4 = 142 g/mol. Số mol muối là 28,4 : 142 = 0,2 mol.',
              'Salt mass is 710 × 4 / 100 = 28.4 g. Molar mass of Na₂SO₄ is 23 × 2 + 32 + 16 × 4 = 142 g/mol. Moles of salt: 28.4 / 142 = 0.2 mol.')
          },
          {
            id: 'c8tu-p5', type: 'order', kind: 'explain',
            prompt: q('Sắp xếp 5 chặng làm tường gạch nổi lớp bột trắng theo đúng thứ tự xảy ra.',
              'Put these 5 stages of white salt powder forming on a brick wall in the right order.'),
            figure: { svg: figP5, alt: q('Năm ô số trống đánh số 1, 2, 3, 4, 5 nối nhau bằng mũi tên.', 'Five empty numbered boxes 1, 2, 3, 4, 5 joined by arrows.') },
            items: [
              { text: q('Mưa ngấm vô tường', 'Rain soaks into the wall') },
              { text: q('Muối trong gạch tan vô nước', 'Salt in bricks dissolves in water') },
              { text: q('Nước muối thấm ra mặt tường', 'Salt water seeps to the surface') },
              { text: q('Nước bay hơi', 'Water evaporates') },
              { text: q('Muối kết tinh thành bột trắng', 'Salt crystallizes into white powder') }
            ],
            wrongFeedback: q('Chưa đúng trình tự. Con tìm xem chặng nào phải xảy ra rồi thì chặng kia mới bắt đầu được?', 'Not the right order yet. Which stage must happen before another can begin?'),
            hint: q('Bắt đầu từ nguồn nước bên ngoài đi vô tường trước khi muối có thể hoà tan?', 'Start with outside water entering the wall before any salt can dissolve?'),
            explain: q('Mưa ngấm vô tường, muối trong gạch tan vô nước, nước muối thấm ra mặt tường, nước bay hơi và muối kết tinh thành bột trắng.',
              'Rain soaks in, brick salt dissolves, salt water seeps to the surface, water evaporates, and salt crystallizes as white powder.')
          },
          mc('c8tu-p6', 'real-world',
            q('Bảng bốn loại gạch giả sử (0,1 tới 0,9 g muối tan, hút 8 tới 24 g nước trong 100 g gạch): cần gạch có không quá 0,4 g muối và hút không quá 14 g nước. Chọn loại nào?',
              'Four supposed brick types (0.1 to 0.9 g salt, 8 to 24 g water absorbed per 100 g brick): need at most 0.4 g salt and at most 14 g water. Which type?'),
            [
              [q('Gạch A, vì chỉ có 0,1 g muối tan là ít muối nhất trong cả bốn loại', 'Brick A, because 0.1 g soluble salt is the lowest salt in the table'),
                q('Gạch A ít muối thật. Còn hút tới 24 g nước thì có quá mức cho phép không?', 'Brick A is low in salt. But does taking in 24 g of water go over the limit?')],
              [q('Gạch B, vì chỉ hút 8 g nước là ít hút nước nhất trong cả bảng', 'Brick B, because absorbing 8 g water is the lowest in the table'),
                q('Gạch B hút ít nước thật. Còn 0,9 g muối thì có quá mức cho phép không?', 'Brick B takes in little water. But does 0.9 g of salt go over the limit?')],
              [q('Gạch C, vì có 0,3 g muối tan và hút 12 g nước đều đạt cả hai chuẩn', 'Brick C, because 0.3 g salt and 12 g water both meet the two limits'),
                q('Đúng rồi: 0,3 g muối dưới mức 0,4 g, còn 12 g nước dưới mức 14 g.', 'Right: 0.3 g of salt is under the 0.4 g limit, and 12 g of water is under the 14 g limit.'), true],
              [q('Gạch D, vì ít muối hơn gạch B và hút ít nước hơn gạch A nhiều', 'Brick D, because it has less salt than B and takes less water than A'),
                q('Hơn loại này, kém loại kia chưa đủ. Con so 0,6 g muối và 15 g nước với hai mức đề ra xem?', 'Beating other bricks is not enough. Compare 0.6 g of salt and 15 g of water with the two limits?')]
            ],
            q('Gạch A hút 24 g nước, quá mức 14 g. Gạch B có 0,9 g muối, quá mức 0,4 g. Gạch D quá cả hai mức. Chỉ gạch C đạt cả hai.', 'Brick A takes in 24 g of water, over the 14 g limit. Brick B has 0.9 g of salt, over the 0.4 g limit. Brick D is over both. Only brick C meets both.'),
            { svg: figP6, alt: q('Bảng bốn loại gạch giả sử A, B, C, D với cột số gam muối tan và số gam nước hút được trong 100 g gạch.', 'Table of four supposed brick types A, B, C, D showing soluble salt (g) and water absorbed (g) per 100 g.') })
        ]
      },
      apply: {
        intro: q('Hai tình huống giả sử của thợ xây và lò gạch, cùng một tình huống an toàn ở nhà.',
          'Two supposed building and brick-kiln cases, plus one real safety moment at home.'),
        questions: [
          mc('c8tu-a1', 'real-world',
            q('Giả sử cả nhà cùng một loại gạch mà chỉ khoảng tường thấp sát phòng tắm nổi trắng, nắng cả tháng vẫn nổi. Nghi gì và kiểm sao?',
              'Suppose the whole house shares one brick type, yet only the low wall by the bathroom turns white even after a sunny month. Suspect what and test how?'),
            [
              [q('Nghi khoảng tường đó xây trúng mẻ gạch nhiều muối; đục hết gạch cũ, xây gạch mới rồi 4 tuần sau coi lại', 'Suspect that patch got a salty batch of bricks; knock them out, build new ones, look again in 4 weeks'),
                q('Con đọc lại đề: gạch chỗ đó khác gạch mấy chỗ kia không?', 'Read the question again: are those bricks different from the rest?')],
              [q('Nghi ống nước trong tường rỉ; thợ khoá hết vòi coi đồng hồ, sửa rỉ, chờ khô, chải bột, 4 tuần sau coi lại', 'Suspect leaking wall pipe: shut taps, check meter, fix leak, dry, brush, recheck in 4 weeks'),
                q('Khoá vòi coi đồng hồ nước, sửa chỗ rỉ, chờ tường khô rồi chải bột theo dõi 4 tuần kiểm tra đúng nguyên nhân.', 'Checking the meter with taps shut, fixing the leak, drying, brushing, and rechecking at 4 weeks verifies the cause.'), true],
              [q('Nghi không khí trong nhà ẩm quá; mở hết cửa cho thoáng gió suốt 4 tuần rồi đếm lại mấy chỗ nổi trắng', 'Suspect the air indoors is too damp; open every window for 4 weeks, then count the white spots again'),
                q('Không khí trong nhà chỗ nào cũng có. Sao mấy khoảng tường khác không nổi trắng?', 'Air is everywhere in the house. Why are the other walls not white?')],
              [q('Nghi nắng chiếu vô khoảng đó gắt quá; treo rèm che nắng rồi 4 tuần sau coi bột trắng còn nổi không', 'Suspect the sun hits that patch too hard; hang a curtain, then see in 4 weeks if powder still forms'),
                q('Chỗ đó ở thấp, sát phòng tắm. Nắng có chiếu vô đó nhiều hơn chỗ khác không?', 'That patch is low down by the bathroom. Does it get more sun than the rest?')]
            ],
            q('Nghi ống nước trong tường phòng tắm bị rỉ. Thợ khoá hết vòi coi đồng hồ nước có quay không, sửa chỗ rỉ, chờ tường khô, chải bột rồi 4 tuần sau kiểm lại.',
              'Suspect a leaking pipe inside the bathroom wall. A plumber shuts all taps to check the meter, fixes the leak, lets it dry, brushes off powder, and rechecks in 4 weeks.'),
            { svg: figA1, alt: q('Tường gạch đỏ có dải bột trắng nổi dày sát chân tường bên dưới cạnh khung dấu hỏi.', 'Red brick wall with a thick white powder band along the lower base beside a question mark.') }),
          mc('c8tu-a2', 'real-world',
            q('Giả sử lò gạch muốn biết gạch nung lâu hơn có ít nổi trắng hơn không. So sao cho công bằng?',
              'Suppose a brick kiln wants to test whether longer firing reduces white powder. How compare fairly?'),
            [
              [q('Lấy gạch nung 1 ngày đem phơi ngoài mưa dầm, còn gạch nung 2 ngày thì cất kĩ trong nhà kho khô ráo', 'Leave the 1-day bricks out in steady rain, and keep the 2-day bricks inside a dry storage shed'),
                q('Hai nhóm này khác nhau mấy thứ? Vậy khác biệt là do thứ nào?', 'How many things differ between the two groups? So which one caused the difference?')],
              [q('Chỉ lấy 10 viên gạch nung 2 ngày đặt đứng chân trong nước cất 2 tuần rồi cạo bột đem cân', 'Stand only 10 bricks fired for 2 days in distilled water for 2 weeks, then scrape and weigh'),
                q('Chỉ có một loại thì con lấy gì để so?', 'With only one kind, what would you compare it with?')],
              [q('Lấy 5 viên gạch nung 1 ngày từ mẻ đất A so với 5 viên gạch nung 2 ngày từ mẻ đất B khác hẳn', 'Compare 5 bricks fired 1 day from clay batch A against 5 fired 2 days from clay batch B'),
                q('Ngoài thời gian nung, hai nhóm này còn khác thứ gì nữa?', 'Besides firing time, what else differs between these groups?')],
              [q('20 viên cùng mẻ đất, cỡ: 10 viên nung 1 ngày, 10 viên 2 ngày; cùng đứng nước cất, nắng, 2 tuần cạo cân', 'Use 20 same-clay bricks, 10 fired 1 day and 10 fired 2 days, in pure water; weigh at 2 weeks'),
                q('Giữ cùng mẻ đất, kích cỡ, nước cất và chỗ nắng trên 10 viên mỗi nhóm rồi cân sau 2 tuần mới công bằng.', 'Matching clay, size, distilled water, and sun across 10 bricks per group and weighing at 2 weeks is fair.'), true]
            ],
            q('Lò gạch dùng 20 viên cùng mẻ đất và cỡ (10 viên nung 1 ngày, 10 viên nung 2 ngày), cùng đứng chân trong nước cất ở một chỗ nắng, 2 tuần sau cạo bột đem cân.',
              'Use 20 same-clay, same-size bricks (10 fired 1 day, 10 fired 2 days), all standing in distilled water in the same sun, then scrape and weigh powder at 2 weeks.'),
            { svg: figA2, alt: q('Hai khung so sánh: bên trái viên gạch cam sáng nung 1 ngày, bên phải viên gạch cam sẫm nung 2 ngày cạnh dấu hỏi.', 'Two comparison frames: lighter orange 1-day brick on left, darker 2-day brick on right beside a question mark.') }),
          {
            id: 'c8tu-a3', type: 'open', kind: 'explain',
            prompt: q('Em nhỏ nghe nói bột trắng trên tường là muối, quệt một cái tính đưa lên miệng nếm. Con nói gì và làm gì?',
              'A young sibling hears the white powder on the wall is salt, swipes some, and lifts a finger to taste it. What do you say and do?'),
            figure: { svg: figA3, alt: q('Mảng tường gạch đỏ cam có lớp bột trắng trên mặt cạnh khung dấu hỏi trung tính.', 'Orange-red brick wall with white powder on its face beside a neutral question mark.') },
            points: [
              q('Giữ tay em lại liền, không cho đưa bột lên miệng nếm.', 'Stop their hand immediately—do not let them taste the powder.'),
              q('Giải thích đây không phải muối ăn, còn lẫn bụi vữa bẩn.', 'Explain it is not table salt and mixes with dirty mortar dust.'),
              q('Dắt em đi rửa tay sạch và báo người lớn chỗ tường nổi trắng.', 'Take them to wash hands and tell an adult about the white wall.')
            ],
            model: q('Khoan em ơi, hạ tay xuống đừng nếm! Bột trắng trên tường không phải muối ăn đâu, nó là muối trong gạch lại còn lẫn bụi vữa bẩn, nếm vô đau bụng đó. Mình đi rửa tay cho sạch rồi báo người lớn chỗ tường nổi trắng nha.',
              'Wait—put your hand down and do not taste that! That white powder is not table salt; it comes from bricks mixed with dirty mortar dust and is unsafe to eat. Let us wash your hands right now and tell an adult about the wall.'),
            explain: q('Câu trả lời tốt giữ tay em lại ngay, giải thích bột không phải muối ăn và lẫn bụi vữa, rồi dắt em đi rửa tay và báo người lớn.',
              'A strong answer stops the child immediately, explains it is not table salt and contains mortar dust, takes them to wash hands, and notifies an adult.')
          }
        ],
        mission: q('Nhiệm vụ ở nhà (làm trên bàn xa ổ điện, lót khăn, có người lớn ngồi cùng): lấy hai ly nước ấm vừa tay bằng nhau; ly 1 khuấy tan 2 muỗng canh muối ăn, ly 2 để nước lọc; mỗi ly gác một dải giấy lau bếp, một đầu nhúng nước, đầu kia vắt ra cái dĩa khô; để chỗ thoáng 3 ngày, mỗi ngày ghi đầu giấy khô có bột trắng không; kẻ bảng; không uống, đổ đi rồi rửa tay; viết 2 câu: dải nào nổi trắng, và dải giấy giống phần nào của bức tường.',
          'At-home task (on a towel-lined table far from outlets with an adult): fill two cups equally with warm water; stir 2 tablespoons table salt into cup 1, keep plain water in cup 2; drape a paper-towel strip from each cup onto a dry plate; leave in an airy spot for 3 days, recording daily whether white powder appears on the dry end; make a table; never drink—pour out and wash hands; write 2 sentences on which strip turns white and which wall part the paper matches.')
      },
      review: {
        cards: [
          { id: 'c8tu-r1', front: q('Muốn tường gạch tự nổi lớp bột trắng cần đủ ba yếu tố nào?', 'What three things are needed for white salt powder to appear on a brick wall?'),
            back: q('Cần đủ ba thứ: có muối tan trong gạch hoặc vữa, có nước ngấm vô, và có lỗ nhỏ cho nước muối thấm ra mặt tường.', 'Three things: soluble salt inside brick or mortar, water soaking in, and tiny pores for salt water to seep out.') },
          { id: 'c8tu-r2', front: q('Trong quá trình tường nổi trắng, nước và muối đóng vai trò gì trong dung dịch?', 'When white powder forms on brick, what roles do water and salt play in the solution?'),
            back: q('Nước là dung môi hoà tan rồi chở chất tan là muối ra mặt tường; gặp nắng nước bay hơi còn muối kết tinh lại.', 'Water is the solvent carrying the solute salt outward; in sun, water evaporates while salt crystallizes behind.') },
          { id: 'c8tu-r3', front: q('Tường gạch nổi bột trắng là biến đổi vật lí hay biến đổi hoá học? Vì sao?', 'Is white powder forming on a brick wall a physical or chemical change? Why?'),
            back: q('Là biến đổi vật lí vì muối chỉ đổi chỗ từ trong gạch ra ngoài rồi kết tinh, không có chất mới nào sinh ra.', 'A physical change: salt only moves from inside the brick to the surface and crystallizes, with no new substance formed.') },
          { id: 'c8tu-r4', front: q('Làm sao phân biệt nhanh bột trắng do muối với nấm mốc trên tường?', 'How can you quickly tell white salt powder apart from mould on a wall?'),
            back: q('Mốc mềm, xốp như bông và ưa chỗ ẩm; còn bột muối khô, nhám như phấn và gặp nước thì tan ra.', 'Mould is soft, fuzzy, and likes damp places; salt powder feels dry and gritty like chalk and dissolves in water.') },
          { id: 'c8tu-r5', front: q('Cần nhớ quy tắc an toàn nào trước bột trắng trên tường và tường ướt gần ổ điện?', 'What safety rule applies to white wall powder and wet walls near outlets?'),
            back: q('Không nếm bột trắng, không đụng tường ướt gần ổ điện. Có người bị điện giật: đừng chạm vô, kêu người lớn ngắt điện, gọi 115 hoặc 113.', 'Never taste white powder or touch wet walls near outlets. Electric shock: do not touch, get an adult to cut power, call 115 or 113.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
