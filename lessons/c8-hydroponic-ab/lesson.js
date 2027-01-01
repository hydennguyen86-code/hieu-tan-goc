/* Lesson: c8-hydroponic-ab — Phân rau thuỷ canh: sao phải để riêng chai A với chai B? /
 * Hydroponic plant food: why keep bottle A and bottle B apart?
 * Mở rộng KHTN 8 — Hoá học: Muối & Phân bón (phản ứng trao đổi, muối ít tan, kết tủa, pH).
 *
 * Nguồn tham khảo (đọc ngày 2026-12-31; các mục ghi [trích] chỉ đọc phần đã kiểm chứng;
 * các liên kết ngoài không thuộc YouTube được bỏ tiền tố https:// do bộ lọc URL của công cụ):
 * - Đại học Cornell (hort.cornell.edu/greenhouse/crops/factsheets/hydroponic-recipes.pdf) [trích]:
 *   thùng A và thùng B phải pha riêng để khỏi kết tủa; calcium gặp phosphate và sulfate tạo chất không tan;
 *   pha loãng sẵn thì cho chung từng thứ một; 150 mg đạm và 90 mg calcium mỗi lít cho rau ăn lá.
 * - Đại học bang Pennsylvania (extension.psu.edu/hydroponics-systems-nutrient-solution-programs-and-recipes) [trích]:
 *   dung dịch đậm đặc gấp 50, 100 hay 200 lần; calcium để thùng khác với phosphate và sulfate; kết tủa làm nghẹt ống nhỏ giọt.
 * - Đại học Purdue (purdue.edu/hla/sites/cea/wp-content/uploads/sites/15/2018/10/PetrusLangenhoven9-5-18.pdf) [trích]:
 *   thùng A có calcium, thùng B có phosphate và sulfate; pH hợp cho rau là 5,5 tới 6,5.
 * - KÊNH VTC16, https://www.youtube.com/watch?v=k6ZYUMbDvaU [đọc lời thoại, tiếng Việt]:
 *   trang trại rau thuỷ canh ở Gia Lâm, rễ nhúng một phần trong dung dịch.
 * - Science Buddies, https://www.youtube.com/watch?v=mJCtvZskziI [đọc trọn lời thoại, tiếng Anh]:
 *   thí nghiệm trồng cây không đất, đối chứng giữa chai có dinh dưỡng và chai chỉ có nước.
 * - AN TOÀN: hoá chất văng vô mắt rửa nước sạch liên tục 15 phút; số gọi 115 hoặc 113 (QĐ 1166/QĐ-TTg, đang chuyển tiếp).
 *
 * Ghi chú: các tình huống thí nghiệm, số liệu câu hỏi (c1, c2, p4, p6, a1, a2) và trò 1 đều là giả sử phục vụ luyện tập.
 */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card, D = KL.widgets['c8-hydroponic-ab/lab'].model.draw;
  var path = D.path, rect = D.rect, circle = D.circle, bottle = D.bottle, beaker = D.beaker, hydroPlant = D.hydroPlant;

  var INK = '#0f172a', BLUE = '#2563eb', GREEN = '#15803d', RED = '#dc2626',
    AMBER = '#d97706', SLATE = '#64748b', LINE = '#334155',
    BOT_A = '#ea580c', BOT_B = '#7c3aed', SOL = '#dbeafe';

  function nbVi(s) {
    return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')
      .replace(/(\d) (g|mg|ml|lít|L|mol|°C|phút|tuần|lần|lượt|câu)(?![a-zà-ỹ²³])/g, '$1\u00a0$2');
  }
  function nbEn(s) {
    return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')
      .replace(/(\d) (g|mg|ml|L|mol|°C|min|weeks?|times?|trials?|cases?)(?![a-z²³])/g, '$1\u00a0$2');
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
    bottle(36, 40, 46, 98, 'A', BOT_A, 0.72) +
    bottle(100, 40, 46, 98, 'B', BOT_B, 0.72) +
    hydroPlant(192, 106) +
    rect(252, 32, 132, 120, '#f8fafc', SLATE, 2, 12, ' stroke-dasharray="6 4"') +
    same(318, 104, '?', RED, 40) +
    lab(200, 206, 'sao tách riêng chai A, B?', 'why keep A and B apart?', BLUE),
    244
  );

  var figMix = card(
    rect(14, 14, 372, 142, '#f8fafc', SLATE, 2, 10) +
    bottle(30, 36, 44, 96, 'A', BOT_A, 0.75) +
    same(90, 92, '+', INK, 24) +
    bottle(108, 36, 44, 96, 'B', BOT_B, 0.75) +
    go(166, 86, 206, 86, RED, 3.5) +
    beaker(220, 42, 74, 88, 22) +
    hydroPlant(338, 98) +
    lab(200, 190, 'đậm đặc gặp nhau tạo cặn', 'strong A+B forms sediment', RED),
    226
  );

  var figRealNum = card(
    lab(200, 26, 'Hai số thật về thuỷ canh', 'Two real hydroponic facts', INK) +
    rect(4, 62, 392, 58, '#eff6ff', BLUE, 2, 10) +
    lab(200, 86, 'Chai đặc gấp 50–200 lần', 'Bottles 50–200x strong', BLUE) +
    rect(4, 132, 392, 58, '#fff7ed', AMBER, 2, 10) +
    lab(200, 154, '150 mg đạm, 90 mg Ca / L', '150 mg N, 90 mg Ca / L', AMBER),
    208
  );

  var figSummary = card(
    bottle(34, 32, 40, 84, 'A', BOT_A, 0.7) + bottle(88, 32, 40, 84, 'B', BOT_B, 0.7) +
    beaker(230, 36, 62, 78, 18) + hydroPlant(332, 84) +
    path('M200,136 V266', '#cbd5e1', 2) +
    lab(102, 166, 'trao đổi muối', 'salt exchange', BLUE) +
    lab(298, 166, 'CaSO₄ ít tan', 'CaSO₄ settles', AMBER) +
    lab(102, 228, 'pha từng chai', 'add one by one', GREEN) +
    lab(298, 228, 'không tự trộn', 'never mix raw', RED),
    274
  );

  var figC1 = card(
    rect(16, 20, 214, 146, '#f8fafc', LINE, 2, 10) +
    beaker(46, 48, 152, 98, 0) +
    same(122, 102, '100 L', BLUE, 24) +
    rect(246, 36, 136, 114, '#f8fafc', SLATE, 2, 12, ' stroke-dasharray="6 4"') +
    same(314, 106, '?', RED, 38) +
    lab(200, 206, 'pha vô 100 L sao vẫn trong?', 'why still clear in 100 L?', BLUE),
    246
  );

  var figC2 = card(
    rect(16, 20, 102, 144, '#f8fafc', LINE, 2, 10) +
    beaker(36, 56, 62, 84, 0) +
    rect(128, 20, 102, 144, '#f8fafc', LINE, 2, 10) +
    beaker(148, 56, 62, 84, 0) +
    rect(246, 36, 136, 114, '#f8fafc', SLATE, 2, 12, ' stroke-dasharray="6 4"') +
    same(314, 106, '?', RED, 38) +
    lab(200, 206, 'kiểm chứng cách nào chắc?', 'which test is clearest?', BLUE),
    246
  );

  var figP1 = card(
    rect(16, 20, 214, 146, '#f8fafc', LINE, 2, 10) +
    beaker(32, 54, 52, 82, 0) +
    go(92, 94, 126, 94, BLUE, 3) +
    beaker(134, 54, 74, 82, 0) +
    rect(246, 36, 136, 114, '#f8fafc', SLATE, 2, 12, ' stroke-dasharray="6 4"') +
    same(314, 106, '?', RED, 38) +
    lab(200, 206, 'chuyện nào cùng kiểu?', 'which case matches this?', BLUE),
    246
  );

  var figP2 = card(
    rect(16, 20, 214, 146, '#f8fafc', LINE, 2, 10) +
    path('M74,46 L172,46 L136,96 L110,96 Z', LINE, 2, '#f8fafc') +
    rect(112, 84, 22, 10, '#ffffff', SLATE, 1.4, 3) +
    beaker(88, 102, 70, 52, 0) +
    rect(246, 36, 136, 114, '#f8fafc', SLATE, 2, 12, ' stroke-dasharray="6 4"') +
    same(314, 106, '?', RED, 38) +
    lab(200, 206, 'bạn Vy nhầm ở đâu?', 'where is Vy wrong?', RED),
    246
  );

  var figP3 = card(
    rect(16, 20, 214, 146, '#f8fafc', LINE, 2, 10) +
    bottle(36, 46, 44, 92, 'B', BOT_B, 0.75) +
    hydroPlant(156, 102) +
    rect(246, 36, 136, 114, '#f8fafc', SLATE, 2, 12, ' stroke-dasharray="6 4"') +
    same(314, 106, '?', RED, 38) +
    lab(200, 206, 'chỉ dùng chai B thì sao?', 'what if only bottle B?', AMBER),
    246
  );

  var figP4 = card(
    rect(8, 14, 186, 64, '#fff7ed', AMBER, 2, 10, ' class="p4-tile"') +
    lab(101, 38, '16,4 g (A)', '16.4 g (A)', AMBER) +
    rect(206, 14, 186, 64, '#eff6ff', BLUE, 2, 10, ' class="p4-tile"') +
    lab(299, 38, 'M: 164 g/mol', 'M = 164 g/mol', BLUE) +
    rect(8, 88, 186, 64, '#f0fdf4', GREEN, 2, 10, ' class="p4-tile"') +
    lab(101, 112, 'CaSO₄: 136', 'CaSO₄: 136', GREEN) +
    rect(206, 88, 186, 64, '#f8fafc', SLATE, 2, 10, ' stroke-dasharray="6 4"') +
    same(299, 130, '?', RED, 30) +
    lab(200, 198, 'sinh ra mấy gam CaSO₄?', 'how many g CaSO₄ form?', RED),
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
      ['A', '60', '6', '6'],
      ['B', '150', '8', '8'],
      ['C', '160', '6,2', '6.2'],
      ['D', '220', '7,5', '7.5']
    ];
    var s = lab(50, 28, 'Bình', 'Jug', INK) +
      lab(176, 28, 'Đạm (mg/L)', 'N (mg/L)', AMBER) +
      lab(314, 28, 'pH', 'pH', BLUE) +
      path('M4,62 H396', SLATE, 2);
    rows.forEach(function (r, i) {
      var y0 = 68 + 68 * i;
      s += rect(4, y0, 392, 64, '#ffffff', '#94a3b8', 1.4, 6,
        ' class="trow" data-jug="' + r[0] + '" data-n="' + r[1] + '" data-ph="' + r[3] + '"') +
        same(50, y0 + 40, r[0], INK) +
        same(176, y0 + 40, r[1], INK) +
        lab(314, y0 + 30, r[2], r[3], INK);
    });
    return card(s + lab(200, 364, 'chọn bình nào cho xà lách?', 'which jug fits lettuce?', BLUE), 404);
  })();

  var figA1 = card(
    rect(16, 20, 214, 146, '#f8fafc', LINE, 2, 10) +
    rect(30, 96, 186, 26, SOL, SLATE, 2, 6) +
    rect(112, 108, 66, 12, '#ffffff', SLATE, 1.5, 4) +
    hydroPlant(74, 96) + hydroPlant(168, 96) +
    rect(246, 36, 136, 114, '#f8fafc', SLATE, 2, 12, ' stroke-dasharray="6 4"') +
    same(314, 106, '?', RED, 38) +
    lab(200, 206, 'nghi gì và kiểm sao?', 'suspect what and test how?', BLUE),
    246
  );

  var figA2 = card(
    rect(16, 20, 102, 144, '#f8fafc', LINE, 2, 10) +
    beaker(36, 56, 62, 84, 0) + same(67, 108, '20°', BLUE, 22) +
    rect(128, 20, 102, 144, '#f8fafc', LINE, 2, 10) +
    beaker(148, 56, 62, 84, 0) + same(179, 108, '35°', RED, 22) +
    rect(246, 36, 136, 114, '#f8fafc', SLATE, 2, 12, ' stroke-dasharray="6 4"') +
    same(314, 106, '?', RED, 38) +
    lab(200, 206, 'so nước ấm nguội sao?', 'compare warm vs cool?', BLUE),
    246
  );

  var figA3 = card(
    /* Không vẽ trẻ em cầm hay rót phân bón */
    rect(16, 20, 214, 146, '#f8fafc', LINE, 2, 10) +
    bottle(58, 42, 46, 98, 'A', BOT_A, 0.78) +
    bottle(138, 42, 46, 98, 'B', BOT_B, 0.78) +
    rect(246, 36, 136, 114, '#f8fafc', SLATE, 2, 12, ' stroke-dasharray="6 4"') +
    same(314, 106, '?', RED, 38) +
    lab(200, 206, 'con nói gì và làm gì?', 'what do you say and do?', INK),
    246
  );

  var altMix = q('Chai A viền cam cộng chai B viền tím tạo mũi tên đỏ sang cốc dung dịch xanh nhạt có lớp cặn trắng dưới đáy cạnh máng rau xanh.',
    'Orange-rimmed bottle A plus purple-rimmed bottle B point to a pale-blue beaker with white bottom sediment beside a green lettuce trough.');
  var altReal = q('Hai khung số thật: chai phân đặc gấp 50 tới 200 lần dung dịch dùng; công thức Cornell có 150 mg đạm và 90 mg calcium mỗi lít.',
    'Two real-fact cards: stock bottles are 50–200x concentrated; Cornell lettuce recipe uses 150 mg N and 90 mg Ca per litre.');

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
    id: 'c8-hydroponic-ab',
    version: 1,
    minutes: 30,
    summary: q('Bài mở rộng Muối: hai chai phân rau thuỷ canh A và B trong veo như nhau, sao trên nhãn lại cấm rót thẳng vào nhau?',
      'A Salts extension: hydroponic bottles A and B both look crystal clear—why does the label warn against pouring them together?'),
    terms: [
      q('muối', 'salt'),
      q('dung dịch', 'solution'),
      q('chất tan', 'solute'),
      q('muối ít tan', 'sparingly soluble salt'),
      q('kết tủa', 'precipitate'),
      q('phản ứng trao đổi', 'exchange reaction'),
      q('nồng độ', 'concentration'),
      q('mol', 'mole'),
      q('khối lượng mol', 'molar mass'),
      q('pH', 'pH')
    ],
    videos: [
      { kind: 'video', lang: 'vi', source: 'KÊNH VTC16', verified: '2027-01-01',
        title: q('Trang trại rau thuỷ canh làm việc ra sao?', 'Inside a hydroponic farm (in Vietnamese)'),
        url: 'https://www.youtube.com/watch?v=k6ZYUMbDvaU' },
      { kind: 'video', lang: 'en', source: 'Science Buddies', verified: '2027-01-01',
        title: q('Trồng cây không cần đất (tiếng Anh)', 'Hydroponics: gardening without soil'),
        url: 'https://www.youtube.com/watch?v=mJCtvZskziI' }
    ],
    steps: {
      hook: {
        scenario: q('Chị Hai trồng xà lách trên sân thượng không có chút đất nào, rễ trắng tinh thòng xuống máng nước. Chị mua hai chai phân A và B trong veo như nhau. Trên nhãn in chữ đỏ: không rót A thẳng vô B. Con thắc mắc sao hãng không gộp luôn một chai cho tiện.',
          'Your older sister grows rooftop lettuce with no soil—white roots dangle in water troughs. She buys two crystal-clear nutrient bottles, A and B. Red letters warn: never pour A straight into B. Why not combine them into one bottle?'),
        prompt: q('Vì sao nhà sản xuất phải đóng phân thuỷ canh thành hai chai A và B riêng thay vì gộp chung một chai đậm đặc?',
          'Why must hydroponic fertiliser be sold in separate concentrated bottles A and B instead of one combined bottle?'),
        figure: { svg: figHook, alt: q('Chai A viền cam, chai B viền tím đứng cạnh máng rau xà lách xanh có rễ trắng và khung dấu hỏi.', 'Orange-rimmed bottle A and purple-rimmed bottle B beside green lettuce in a trough and a question mark.') },
        options: [
          { text: q('Để chia nhỏ trọng lượng thành hai chai cho người trồng dễ cầm bằng hai tay hơn', 'To split the weight into two bottles so growers can carry them more easily') },
          { text: q('Vì trộn đậm đặc hai muối sẽ trao đổi tạo cặn trắng ít tan, cây khó hút và nghẹt ống', 'Because mixing strong salts forms sparingly soluble white sediment that clogs pipes') },
          { text: q('Vì dung dịch hai chai đậm đặc trộn chung sẽ tự sôi bốc hơi hết nước trong vài giây', 'Because mixing both concentrated liquids makes all the water boil away in seconds') }
        ],
        answer: 1,
        reveal: q('Chai A chứa calcium nitrate Ca(NO₃)₂, chai B chứa magnesium sulfate MgSO₄. Gặp nhau ở nồng độ đậm đặc, hai muối trao đổi tạo calcium sulfate (CaSO₄) ít tan lắng thành cặn trắng.',
          'Bottle A holds calcium nitrate Ca(NO₃)₂ and bottle B holds magnesium sulfate MgSO₄. Mixed while concentrated, they exchange parts to form sparingly soluble calcium sulfate (CaSO₄) sediment.')
      },
      explore: {
        intro: q('Mẻ mẫu giả sử ở trò 1: thợ rót thẳng chai A vô chai B, lọc ra 14 g cặn khô. Con đoán trước rồi mới xem kết quả. Mỗi câu chỉ tính lần đầu.',
          'Supposed sample in game 1: pouring A straight into B yields 14 g dry sediment. Guess first, then see the result. Only your first guess counts.'),
        widget: 'c8-hydroponic-ab/lab',
        tasks: [
          { id: 'c8tc-t1', auto: true, text: q('Mở Cặn nhiều hay ít? Đoán đúng ngay lần đầu ở 4 câu.', 'Open More or less sediment? Get 4 cases right on the first guess.') },
          { id: 'c8tc-t2', auto: true, text: q('Mở Muối nào đây? Đoán đúng ngay lần đầu ở 4 câu.', 'Open Which salt is this? Get 4 cases right on the first guess.') },
          { id: 'c8tc-t3', auto: false, text: q('Tự trả lời rồi đánh dấu: ở trò 1, thay đổi nào làm cặn ít đi, nhiều lên hay vẫn thế?', 'Answer for yourself, then tick: in game 1, which changes leave less, more, or equal sediment?') }
        ]
      },
      why: {
        blocks: [
          {
            type: 'chain',
            title: q('Chuyện gì xảy ra khi chai A đậm đặc gặp chai B', 'What happens when strong A meets strong B'),
            items: [
              { svg: figMix, alt: altMix,
                text: q('Chai A có **muối** Ca(NO₃)₂, chai B có MgSO₄; cả hai đều là **chất tan** trong **dung dịch**.', 'Bottle A holds **salt** Ca(NO₃)₂ and B holds MgSO₄—both are dissolved **solute**s.') },
              { svg: figMix, alt: altMix,
                text: q('Gặp nhau ở **nồng độ** đặc, hai muối **phản ứng trao đổi**: Ca(NO₃)₂ + MgSO₄ → CaSO₄ + Mg(NO₃)₂.', 'At high **concentration**, an **exchange reaction** runs: Ca(NO₃)₂ + MgSO₄ → CaSO₄ + Mg(NO₃)₂.') },
              { svg: figMix, alt: altMix,
                text: q('CaSO₄ là **muối ít tan** nên lắng **kết tủa** trắng, rễ khó hút và dễ làm nghẹt ống.', 'CaSO₄ is a **sparingly soluble salt**, forming white **precipitate** that roots miss and clogs pipes.') }
            ]
          },
          { type: 'callout', kind: 'myth', text: q('Hai chai trong veo như nhau nên bên trong giống nhau? Không: mỗi chai chứa muối khác, nhìn mắt không biết được.', 'Both bottles look clear, so are they the same? No: each holds different salts you cannot tell apart by sight.') },
          {
            type: 'check',
            question: mc('c8tc-c1', 'explain',
              q('Giả sử kĩ sư rót một nắp chai A vô thùng 100 lít nước, khuấy đều, rồi rót một nắp chai B vô cùng thùng đó; nước vẫn trong veo, không thấy cặn. Vì sao?',
                'Suppose an engineer adds a cap of A to a 100 L tank, stirs well, then adds a cap of B; the water stays crystal clear with no sediment. Why?'),
              [
                [q('Vì khi cho vô 100 lít nước thật nhiều thì hai chất tan bên trong tự biến mất, không còn là muối nữa', 'Because pouring into 100 L of water destroys both solutes so they stop being salts'),
                  q('Nếm nước muối loãng vẫn thấy hơi mặn. Vậy chất tan có biến mất không?', 'Very dilute salt water still tastes a little salty. So does the solute disappear?')],
                [q('Vì muối ít tan vẫn tan được một ít; trong 100 lít nước lượng CaSO₄ nhỏ quá nên tan hết', 'Sparingly soluble salt still dissolves a little; in 100 L that tiny amount dissolves'),
                  q('Đúng rồi: ít tan nghĩa là vẫn tan được một chút. Nhiều nước quá thì chút đó tan hết.', 'Right: sparingly soluble still means a little dissolves. With so much water, that little bit all dissolves.'), true],
                [q('Vì lúc khuấy đều bằng cây khuấy thì toàn bộ cặn trắng bị nghiền nhỏ vụn tới mức mắt không thấy', 'Because stirring thoroughly grinds all the white precipitate into powder too fine to see'),
                  q('Nếu chỉ là bột mịn lơ lửng thì nước sẽ trong hay đục?', 'If it were only fine floating powder, would the water look clear or cloudy?')],
                [q('Vì chai B rót sau nên nằm ở lớp trên, chai A nằm lớp dưới, hai chất không chạm nhau', 'Because B goes in later and floats on top of A, so the two never touch'),
                  q('Kĩ sư đã khuấy đều. Vậy còn chia lớp trên, lớp dưới không?', 'The engineer stirred well. Would there still be a top layer and a bottom layer?')]
              ],
              q('Muối ít tan vẫn tan được một phần nhỏ trong nước; khi pha vô thùng 100 lít, lượng CaSO₄ rất nhỏ so với lượng nước nên tan hết, không lắng cặn.',
                'Sparingly soluble salts still dissolve slightly; in 100 L of water, the small amount of CaSO₄ dissolves completely, leaving the solution clear.'),
              { svg: figC1, alt: q('Thùng dung dịch lớn trong veo ghi 100 L không có cặn ở đáy cạnh khung dấu hỏi.', 'Large clear 100 L solution tank with no bottom sediment beside a question mark.') })
          },
          {
            type: 'chain',
            title: q('Hai con số thật trong trồng rau thuỷ canh', 'Two real numbers in hydroponic growing'),
            items: [
              { svg: figRealNum, alt: altReal,
                text: q('Phân thuỷ canh bán dạng đậm đặc thường đặc gấp 50, 100 hay 200 lần dung dịch rau dùng.', 'Stock hydroponic bottles are usually 50, 100, or 200 times stronger than plant-ready solution.') },
              { svg: figRealNum, alt: altReal,
                text: q('Một công thức rau ăn lá của đại học Cornell có chừng 150 mg đạm và 90 mg calcium mỗi lít.', 'A Cornell leafy-greens recipe uses about 150 mg nitrogen and 90 mg calcium per litre.') }
            ]
          },
          { type: 'callout', kind: 'myth', text: q('Cặn trắng là phân chưa khuấy kĩ? Không: đó là chất mới, calcium sulfate ít tan, khuấy hoài vẫn còn.', 'Is white sediment just unstirred fertiliser? No: it is a new sparingly soluble salt, CaSO₄, that stays even if stirred.') },
          {
            type: 'check',
            question: mc('c8tc-c2', 'real-world',
              q('Giả sử nhóm kĩ sư nghi calcium trong chai A là thứ tạo ra cặn trắng. Cách kiểm chứng nào chắc nhất?',
                'Suppose engineers suspect calcium in bottle A causes the white sediment. Which test is clearest?'),
              [
                [q('Hai cốc chai B như nhau: cốc 1 thêm calcium nitrate, cốc 2 cùng gam potassium nitrate, lặp 3 lần', 'Two equal bottle B cups: cup 1 adds calcium nitrate, cup 2 adds equal potassium nitrate, 3 trials'),
                  q('Giữ nguyên chai B và gốc nitrate, chỉ đổi calcium bằng potassium trong 3 lần thử kiểm tra rất chắc.', 'Keeping bottle B and nitrate identical while swapping only calcium for potassium across 3 trials isolates calcium cleanly.'), true],
                [q('Rót thẳng chai A vô chai B trong một cốc thuỷ tinh rồi quan sát thật kĩ màu sắc của lớp cặn đáy', 'Pour bottle A straight into bottle B in one glass beaker and inspect the colour of the sediment closely'),
                  q('Chai A có cả calcium lẫn nitrate. Nhìn cặn thì biết do chất nào không?', 'Bottle A has both calcium and nitrate. Can you tell which one did it by looking?')],
                [q('Rót một ít dung dịch chai A vô ly nước máy trong phòng rồi để yên xem dưới đáy có lắng cặn không', 'Pour a little bottle A into a glass of tap water and wait to see whether any sediment settles'),
                  q('Cặn mình đang hỏi có mặt chai B. Ly này có chai B chưa?', 'The sediment in question needs bottle B. Is there any bottle B in this glass?')],
                [q('Hỏi nhân viên cửa hàng vật tư nông nghiệp xem họ có nghe nói calcium trong chai A hay tạo cặn không', 'Ask a garden-shop clerk whether they have heard that calcium in bottle A tends to form sediment'),
                  q('Nghe nói thì có bằng chứng đo được chưa?', 'Is hearsay the same as measured evidence?')]
              ],
              q('Dùng hai cốc cùng lượng dung dịch chai B: cốc 1 thêm calcium nitrate, cốc 2 thêm cùng số gam potassium nitrate, cùng khuấy và lặp 3 lần để cô lập đúng vai trò calcium.',
                'Use two equal cups of bottle B: add calcium nitrate to cup 1 and equal grams of potassium nitrate to cup 2, stir identically, and repeat 3 times to isolate calcium.'),
              { svg: figC2, alt: q('Hai khung so sánh, mỗi khung có một cốc dung dịch trong, cạnh dấu hỏi.', 'Two comparison frames, each with a clear beaker, beside a question mark.') })
          },
          { type: 'callout', kind: 'warning', text: q('Không nếm, không tự trộn phân. Văng vô mắt: rửa nước sạch 15 phút, gọi người lớn. Lỡ uống, mệt, khó thở: gọi 115 hoặc 113.',
            'Never taste or mix fertiliser yourself. Eye splash: rinse 15 min, call an adult. Swallowed or unwell: call 115 or 113.') }
        ]
      },
      summary: {
        figure: { svg: figSummary, alt: q('Tóm tắt: A gặp B đặc trao đổi tạo CaSO₄ ít tan lắng cặn; pha từng chai vô thùng nước lớn; không nếm hay tự trộn phân.', 'Summary: concentrated A+B exchanges to form CaSO₄ sediment; dilute one bottle at a time; never taste or mix raw.') },
        keyPoints: [
          { svg: figMix, alt: altMix, text: q('Chai A có Ca(NO₃)₂, chai B có MgSO₄ cho rau đủ chất khoáng.', 'Bottle A holds Ca(NO₃)₂ and bottle B holds MgSO₄ for plant minerals.') },
          { svg: figMix, alt: altMix, text: q('Trộn đậm đặc tạo phản ứng trao đổi sinh CaSO₄ ít tan.', 'Mixing them concentrated runs an exchange reaction forming CaSO₄.') },
          { svg: figMix, alt: altMix, text: q('Cặn CaSO₄ làm rễ khó hút calcium và dễ nghẹt ống.', 'CaSO₄ sediment leaves less calcium for roots and clogs pipes.') },
          { svg: figRealNum, alt: altReal, text: q('Chai phân bán ra thường đặc gấp 50 tới 200 lần.', 'Stock nutrient bottles are usually 50 to 200 times concentrated.') },
          { svg: figA3, alt: q('Không nếm, không tự trộn phân bón; văng vô mắt rửa nước 15 phút.', 'Never taste or mix fertiliser; rinse eye splashes for 15 min.'), text: q('Không nếm, không tự trộn phân; sự cố gọi 115 hoặc 113.', 'Never taste or mix fertiliser; emergencies call 115 or 113.') }
        ],
        links: [
          { lesson: 'c8-salts', note: q('Nối bài Muối: phản ứng trao đổi giữa hai muối tan và nhận biết muối ít tan kết tủa.', 'Links to Salts: exchange reactions between two soluble salts and sparingly soluble precipitates.') },
          { lesson: 'c8-fertilizers', note: q('Nối bài Phân bón: vai trò của đạm, calcium, magnesium và dùng phân an toàn.', 'Links to Fertilizers: roles of nitrogen, calcium, magnesium, and safe handling.') }
        ]
      },
      practice: {
        questions: [
          mc('c8tc-p1', 'connect',
            q('Nối bài Muối: hai dung dịch trong gặp nhau sinh ra muối không tan lắng đục. Chuyện nào dưới đây cùng kiểu đó?',
              'Link to Salts: two clear solutions meet and form an insoluble salt precipitate. Which case below is the same?'),
            [
              [q('Thầy cô nhỏ dung dịch barium chloride vô dung dịch sodium sulfate thấy xuất hiện cặn đục trắng', 'Teacher drops barium chloride into sodium sulfate and white cloudiness forms'),
                q('Hai dung dịch muối trong gặp nhau trao đổi tạo barium sulfate kết tủa trắng, y như chai A gặp chai B.', 'Two clear salt solutions exchange parts to form white barium sulfate precipitate, just like A meeting B.'), true],
              [q('Bỏ một muỗng đường cát trắng vào ly nước trà nóng rồi khuấy đều cho tới khi ly trà trong lại', 'Stir a spoonful of white sugar into hot tea until the tea turns clear again'),
                q('Li trà trong lại. Vậy có chất nào lắng xuống không?', 'The tea turns clear. So did anything settle out?')],
              [q('Thả hai viên nước đá lạnh vào ly nước lọc để trên bàn một lúc thì đá tan chảy hết thành nước', 'Drop two ice cubes into plain water on a table and watch them melt completely into liquid'),
                q('Đá tan ra thành chất mới hay vẫn là nước?', 'Does melting ice make a new substance, or is it still water?')],
              [q('Xúc một ít đất sét khô cho vào xô nước rồi khuấy mạnh lên làm cả xô nước đục ngầu màu nâu', 'Stir dry clay into a bucket of water so the whole bucket turns cloudy brown'),
                q('Đất có sẵn từ trước hay mới sinh ra khi khuấy?', 'Was the clay there before, or was it made by stirring?')]
            ],
            q('Dung dịch barium chloride gặp dung dịch sodium sulfate xảy ra phản ứng trao đổi sinh kết tủa trắng barium sulfate, cùng kiểu phản ứng giữa chai A và chai B.',
              'Barium chloride and sodium sulfate solutions undergo an exchange reaction forming white barium sulfate precipitate, matching the reaction between A and B.'),
            { svg: figP1, alt: q('Hai cốc dung dịch trong, ở giữa có mũi tên, cạnh khung dấu hỏi.', 'Two clear beakers with an arrow between them, beside a question mark.') }),
          mc('c8tc-p2', 'find-error',
            q('Bạn Vy nói: “Lỡ trộn A với B ra cặn thì lọc bỏ cặn đi, phần nước trong vẫn đủ chất y như cũ.” Bạn Vy nhầm ở đâu?',
              'Vy says: “If mixing A and B makes sediment, just filter the sediment out and the clear liquid still has all its nutrients.” Where is Vy wrong?'),
            [
              [q('Nhầm vì giấy lọc giữ lại hết phân bón, phần nước chảy xuống chỉ còn là nước lã mà thôi', 'Wrong because the filter paper keeps all the fertiliser and only plain water runs through'),
                q('Muối đã tan thì có bị giấy lọc giữ lại không?', 'Can filter paper hold back a salt that is already dissolved?')],
              [q('Nhầm vì cặn sẽ tự sinh ra thêm hoài, có lọc bao nhiêu lần thì nước cũng không trong được', 'Wrong because more sediment keeps forming forever, so the water never turns clear at all'),
                q('Hai muối gặp nhau hết rồi thì còn gì để sinh thêm cặn không?', 'Once the two salts have finished reacting, what is left to make more sediment?')],
              [q('Nhầm vì calcium và sulfate đã nằm trong cặn, lọc bỏ đi là mất calcium nên rau sẽ bị thiếu chất', 'Wrong: calcium and sulfate sit inside the sediment, so filtering loses calcium the plants need'),
                q('Lớp cặn là CaSO₄ nên lọc bỏ cặn nghĩa là vứt mất lượng calcium cần thiết của cây rau.', 'The sediment is CaSO₄, so filtering it away strips out the calcium that the lettuce needs.'), true],
              [q('Nhầm vì lọc xong thì nước bị loãng đi, phải nấu cho cạn bớt thì mới đủ đậm để tưới rau', 'Wrong because filtering waters it down, so it must be boiled until strong enough for plants'),
                q('Lọc có thêm nước vô không? Thử nghĩ coi cặn được làm từ chất gì?', 'Does filtering add any water? What is the sediment made of?')]
            ],
            q('Lớp cặn trắng chính là CaSO₄ chứa calcium và sulfate; lọc bỏ cặn tức là bỏ mất phần calcium đó, nên phần nước trong không còn đủ chất như cũ.',
              'The white sediment is CaSO₄ holding calcium and sulfate; filtering it out removes that calcium, so the clear liquid is no longer complete.'),
            { svg: figP2, alt: q('Phễu lọc giữ lớp cặn trắng phía trên và cốc hứng nước trong phía dưới cạnh khung dấu hỏi.', 'Filter funnel holding white sediment above a clear beaker below beside a question mark.') }),
          mc('c8tc-p3', 'what-if',
            q('Giả sử người trồng chỉ dùng mỗi chai B suốt cả vụ rau cho đỡ phiền. Chuyện gì dễ xảy ra với rau xà lách?',
              'Suppose a grower uses only bottle B for the whole lettuce crop to keep things simple. What is likely to happen to the lettuce?'),
            [
              [q('Rau vẫn xanh tốt vì chai B đã có đủ hết chất khoáng, chai A chỉ làm cho nước trong hơn', 'Lettuce stays healthy because B already has every mineral and A only keeps the water clear'),
                q('Con coi lại: mỗi chai chứa muối nào? Có chất nào chỉ nằm ở chai A không?', 'Look again: which salt is in each bottle? Is anything found only in A?')],
              [q('Rễ rau lấy calcium từ không khí để bù vô nên rau vẫn lớn đều như khi dùng đủ hai chai', 'Roots take calcium from the air to make up for it, so the crop grows just as it would with both'),
                q('Không khí có những khí gì? Trong đó có calcium không?', 'Which gases make up air? Is calcium one of them?')],
              [q('Nước trong máng đục trắng dần vì chai B để một mình lâu ngày thì cũng tự sinh ra cặn', 'Water in the trough slowly turns milky because bottle B makes sediment on its own over time'),
                q('Cặn sinh ra khi mấy muối gặp nhau? Ở đây có mấy muối?', 'How many salts must meet to make sediment? How many are here?')],
              [q('Rau thiếu hẳn calcium nên lá non dễ bị xoăn và cháy mép lá dù trong máng vẫn có phân chai B', 'Lettuce lacks calcium completely, so young leaves curl and tip-burn even with bottle B present'),
                q('Thiếu chai A nghĩa là rau không có calcium; dù có phân chai B, lá non vẫn dễ xoăn và cháy mép.', 'Skipping bottle A leaves zero calcium, causing young leaves to curl and tip-burn despite bottle B.'), true]
            ],
            q('Chai B không có calcium; chỉ dùng chai B suốt vụ khiến rau thiếu calcium nên lá non xoăn, mép lá cháy dù trong nước vẫn còn các chất khác.',
              'Bottle B has no calcium; using only B starves the crop of calcium, causing curled young leaves and burnt tips even though other nutrients are present.'),
            { svg: figP3, alt: q('Chỉ có một chai B viền tím đứng bên cạnh máng rau xà lách xanh và khung dấu hỏi.', 'Only purple-rimmed bottle B standing beside a green lettuce trough and a question mark.') }),
          {
            id: 'c8tc-p4', type: 'numeric', kind: 'compute',
            prompt: q('Giả sử ở xưởng, thợ rót nhầm chai A chứa 16,4 g Ca(NO₃)₂ vô chai B dư MgSO₄. Có mấy gam CaSO₄ sinh ra? (Ca(NO₃)₂ = 164 g/mol, CaSO₄ = 136 g/mol; 1 mol cho 1 mol)',
              'Suppose a worker mixes bottle A holding 16.4 g Ca(NO₃)₂ into excess bottle B (MgSO₄). How many g of CaSO₄ form? (Ca(NO₃)₂ = 164 g/mol, CaSO₄ = 136 g/mol; 1 mol gives 1 mol)'),
            figure: { svg: figP4, alt: q('Ba ô số liệu: 16,4 g Ca(NO₃)₂; khối lượng mol 164 g/mol; khối lượng mol CaSO₄ là 136; và ô dấu hỏi số gam.', 'Three data tiles: 16.4 g Ca(NO₃)₂; molar mass 164 g/mol; CaSO₄ molar mass 136; plus question mark for grams.') },
            answer: 13.6, tolerance: 0, unit: q('g', 'g'),
            commonErrors: [
              { value: 16.4, feedback: q('Đây là số gam của chất nào? Đề hỏi chất nào?', 'Which substance is this mass for? Which one does the question ask about?') },
              { value: 0.1, feedback: q('Con đang có số mol hay số gam? Đề hỏi đơn vị gì?', 'Do you have moles or grams here? Which unit does the question want?') },
              { value: 136, feedback: q('Đó là của một mol. Ở đây có tới một mol không?', 'That is for one whole mole. Is there a whole mole here?') }
            ],
            wrongFeedback: q('Từ gam ra mol, rồi từ mol của chất này qua mol của chất kia, sau cùng mới ra gam. Con đang ở bước nào?', 'Grams to moles, then moles of one to moles of the other, then back to grams. Which step are you on?'),
            hint: q('Con tìm số mol của muối trong chai A trước, rồi coi một mol cho ra mấy mol cặn?', 'First find the moles of the salt from bottle A, then see how many moles of sediment one mole gives?'),
            explain: q('Số mol Ca(NO₃)₂ là 16,4 : 164 = 0,1 mol. Vì 1 mol cho 1 mol nên tạo 0,1 mol CaSO₄. Khối lượng CaSO₄ là 0,1 × 136 = 13,6 g.',
              'Moles of Ca(NO₃)₂: 16.4 / 164 = 0.1 mol. A 1:1 ratio yields 0.1 mol CaSO₄. Mass: 0.1 × 136 = 13.6 g.')
          },
          {
            id: 'c8tc-p5', type: 'order', kind: 'explain',
            prompt: q('Sắp xếp 5 chặng pha dung dịch phân thuỷ canh từ chai A và chai B theo đúng thứ tự an toàn.',
              'Put these 5 steps for mixing hydroponic solution from bottles A and B in the right order.'),
            figure: { svg: figP5, alt: q('Năm ô số trống đánh số 1, 2, 3, 4, 5 nối nhau bằng mũi tên.', 'Five empty numbered boxes 1, 2, 3, 4, 5 joined by arrows.') },
            items: [
              { text: q('Đong nước vô thùng', 'Measure water into the tank') },
              { text: q('Rót chai A vô thùng', 'Pour bottle A into the tank') },
              { text: q('Khuấy cho A tan đều', 'Stir until A mixes evenly') },
              { text: q('Rót chai B vô thùng', 'Pour bottle B into the tank') },
              { text: q('Khuấy lại rồi đo pH', 'Stir again and check pH') }
            ],
            wrongFeedback: q('Chưa đúng trình tự. Con tìm xem chặng nào phải xảy ra rồi thì chặng kia mới bắt đầu được?', 'Not the right order yet. Which stage must happen before another can begin?'),
            hint: q('Muốn hai chai không gặp nhau lúc còn đặc thì con cần gì trước nhất?', 'To keep the two from meeting while strong, what do you need first?'),
            explain: q('Đong nước vô thùng, rót chai A, khuấy cho A tan đều, rồi mới rót chai B, cuối cùng khuấy lại và đo pH.',
              'Fill the tank with water, add bottle A, stir A evenly, then add bottle B, and finally stir again and check pH.')
          },
          mc('c8tc-p6', 'real-world',
            q('Bảng bốn bình dung dịch giả sử (đạm 60 tới 220 mg/L, pH 6 tới 8): xà lách cần đạm từ 120 tới 180 mg/L và pH từ 5,5 tới 6,5. Chọn bình nào?',
              'Four supposed jugs (N 60 to 220 mg/L, pH 6 to 8): lettuce needs 120 to 180 mg/L nitrogen and pH 5.5 to 6.5. Which jug?'),
            [
              [q('Bình A, vì pH 6 nằm đẹp trong khoảng 5,5 tới 6,5', 'Jug A, because pH 6 sits nicely inside 5.5 to 6.5'),
                q('pH thì hợp. Còn 60 mg đạm mỗi lít thì đã đủ cho xà lách chưa?', 'The pH fits. But is 60 mg of nitrogen per litre enough for lettuce?')],
              [q('Bình B, vì đạm 150 mg/L nằm đúng giữa khoảng chuẩn', 'Jug B, because 150 mg/L nitrogen sits right in range'),
                q('Đạm thì hợp. Còn pH 8 thì có nằm trong khoảng xà lách cần không?', 'Nitrogen fits. But is pH 8 inside the range lettuce needs?')],
              [q('Bình C, vì đạm 160 mg/L và pH 6,2 đạt cả hai chuẩn', 'Jug C, as 160 mg/L N and pH 6.2 meet both limits'),
                q('Đúng rồi: đạm 160 nằm giữa 120 và 180, pH 6,2 nằm giữa 5,5 và 6,5.', 'Right: nitrogen 160 is between 120 and 180, and pH 6.2 is between 5.5 and 6.5.'), true],
              [q('Bình D, vì có lượng đạm 220 mg/L cao nhất cả bảng', 'Jug D, because 220 mg/L nitrogen is the highest listed'),
                q('Nhiều đạm nhất có phải là vừa đủ không? Con so cả 220 và 7,5 với hai khoảng đề ra xem?', 'Is the most nitrogen the right amount? Compare both 220 and 7.5 with the two ranges?')]
            ],
            q('Bình A thiếu đạm: 60 chưa tới 120. Bình B có pH 8, cao hơn 6,5. Bình D cao quá ở cả hai cột: 220 và 7,5. Chỉ bình C đạt cả hai.', 'Jug A is short of nitrogen: 60 does not reach 120. Jug B has pH 8, above 6.5. Jug D is too high in both: 220 and 7.5. Only jug C meets both.'),
            { svg: figP6, alt: q('Bảng bốn bình dung dịch giả sử A, B, C, D với cột đạm (mg/L) và cột pH.', 'Table of four supposed solution jugs A, B, C, D listing nitrogen (mg/L) and pH.') })
        ]
      },
      apply: {
        intro: q('Hai tình huống giả sử của thợ vườn và nhóm nghiên cứu, cùng một tình huống an toàn ở nhà.',
          'Two supposed grower and lab cases, plus one real safety moment at home.'),
        questions: [
          mc('c8tc-a1', 'real-world',
            q('Giả sử hai giàn rau cùng giống, phân, nắng; giàn phải cứ vài hôm lại nghẹt ống vì cặn trắng, thợ giàn phải hay rót A rồi B liền tay một chỗ chưa khuấy. Nghi gì và kiểm sao?',
              'Suppose two identical racks share lettuce, fertiliser, and sun; the right rack clogs with white sediment after the worker pours A and B back-to-back in one spot unstirred. Suspect what and test how?'),
            [
              [q('Nghi rễ rau bên phải nhả ra cặn; đổi qua giống rau khác, vẫn rót như cũ, 3 tuần sau coi lại ống', 'Suspect the roots on the right give off sediment; change the variety, pour as before, check the pipes after 3 weeks'),
                q('Hai giàn cùng giống rau. Vậy con thử tìm thứ nào khác nhau giữa hai bên?', 'Both racks grow the same variety. So what is different between the two sides?')],
              [q('Nghi hai phần đặc gặp nhau; khuấy A 5 phút rồi rót B, giữ nguyên hết, cân cặn 3 tuần', 'Suspect strong drops meet first; stir A 5 min before pouring B, keep all equal, weigh sediment 3 weeks'),
                q('Đúng rồi: chỉ đổi một thứ là cách rót, rồi đo bằng cân. Cặn ít đi thì biết đúng chỗ nghi.', 'Right: change one thing, the way of pouring, then weigh. Less sediment confirms the suspicion.'), true],
              [q('Nghi ống nhựa giàn phải quá hẹp; thay đường ống lớn gấp đôi nhưng giữ nguyên cách rót A và B liền tay', 'Suspect the right pipes are too narrow; install double-wide pipes while keeping the back-to-back pouring habit'),
                q('Ống lớn thì lâu nghẹt hơn. Còn cặn có hết sinh ra không?', 'A wide pipe clogs later. But does the sediment stop forming?')],
              [q('Nghi trời nắng làm kết tủa; che bạt kín giàn phải suốt 3 tuần không đổi cách pha', 'Suspect rooftop sunlight causes sediment; cover the right rack with a tarp for 3 weeks without changing mixing'),
                q('Giàn bên trái có được nắng như vậy không? Nó có nghẹt không?', 'Does the left rack get the same sun? Does it clog?')]
            ],
            q('Nghi hai luồng phân đậm đặc gặp nhau trước khi kịp loãng. Thợ đổi sang khuấy đều A trong 5 phút rồi mới rót B, giữ nguyên mọi thứ khác và cân cặn trong lưới lọc suốt 3 tuần.',
              'Suspect concentrated streams meet before diluting. Switch to stirring A thoroughly for 5 min before pouring B, keep everything else identical, and weigh filter sediment each week for 3 weeks.'),
            { svg: figA1, alt: q('Hai khay rau thuỷ canh đặt cạnh nhau, cạnh khung dấu hỏi.', 'Two hydroponic lettuce trays side by side, beside a question mark.') }),
          mc('c8tc-a2', 'real-world',
            q('Giả sử nhóm muốn biết nước ấm hay nước nguội làm phân bột tan nhanh hơn. So sao cho công bằng?',
              'Suppose a group wants to test whether warm or cool water dissolves powdered fertiliser faster. How compare fairly?'),
            [
              [q('Lấy 20 g phân bột bỏ vô nước 35 °C khuấy mạnh so với 40 g phân hạt bỏ vô nước 20 °C để yên', 'Stir 20 g powdered fertiliser hard in 35 °C water against 40 g granular fertiliser left still in 20 °C water'),
                q('Hai bên khác nhau mấy thứ? Vậy tan nhanh hơn là nhờ thứ nào?', 'How many things differ? So which one made it dissolve faster?')],
              [q('Chỉ pha 5 lần bằng nước ấm 35 °C rồi bấm giờ mà không thử mẻ nước nguội 20 °C', 'Run 5 timed trials using only warm 35 °C water without testing any cool 20 °C water'),
                q('Chỉ đo một bên thì con lấy gì để so?', 'If you time only one side, what would you compare it with?')],
              [q('Pha cùng 10 g phân bột nhưng bên nước 35 °C dùng 500 ml nước còn bên nước 20 °C chỉ dùng 100 ml', 'Use 10 g powder in both, but put 500 ml of 35 °C water against only 100 ml of 20 °C water'),
                q('Ngoài nhiệt độ, hai cốc còn khác thứ gì nữa?', 'Apart from temperature, what else differs between the cups?')],
              [q('Cùng số gam, loại phân, lượng nước, cách khuấy: bên 20 °C, bên 35 °C, bấm giờ 5 lần', 'Same grams, fertiliser type, water volume, and stirring: 20 °C vs 35 °C, timed across 5 trials each'),
                q('Giữ y hệt khối lượng, loại phân, lượng nước và cách khuấy, chỉ đổi 20 °C với 35 °C trong 5 lần đo là chuẩn.', 'Matching mass, fertiliser type, water volume, and stirring while varying only 20 °C vs 35 °C across 5 trials is fair.'), true]
            ],
            q('Giữ cùng số gam, cùng loại phân, cùng lượng nước và cách khuấy; một bên dùng nước 20 °C, bên kia 35 °C, bấm giờ tới khi tan hết, mỗi bên làm 5 lần.',
              'Keep grams, fertiliser type, water volume, and stirring identical; compare 20 °C against 35 °C, timing until fully dissolved for 5 trials each.'),
            { svg: figA2, alt: q('Hai khung so sánh: cốc nước nguội 20 độ bên trái và cốc nước ấm 35 độ bên phải cạnh dấu hỏi.', 'Two comparison frames: cool 20-degree beaker on left and warm 35-degree beaker on right beside a question mark.') }),
          {
            id: 'c8tc-a3', type: 'open', kind: 'explain',
            prompt: q('Em nhỏ thấy chai phân thuỷ canh màu đẹp giống nước ngọt, tính mở nắp uống thử. Con nói gì và làm gì?',
              'A young sibling sees a brightly coloured hydroponic fertiliser bottle that looks like soda and starts opening it to drink. What do you say and do?'),
            figure: { svg: figA3, alt: q('Chai A viền cam và chai B viền tím đậy nắp đặt cạnh khung dấu hỏi trung tính.', 'Closed orange-rimmed bottle A and purple-rimmed bottle B beside a neutral question mark.') },
            points: [
              q('Lấy ngay chai phân ra khỏi tay em, không cho mở nắp uống.', 'Take the bottle out of their hands right away—do not let them drink.'),
              q('Giải thích đây là phân bón cho cây, uống vô sẽ đau bụng, ngộ độc.', 'Explain it is plant fertiliser, not a drink, and causes poisoning.'),
              q('Gọi người lớn cất chai lên cao, xa tầm tay và dán nhãn rõ.', 'Call an adult to store it high out of reach with a clear label.')
            ],
            model: q('Khoan em ơi, đưa chai đây cho mình liền! Chai này là phân bón cho cây rau, không phải nước ngọt, uống vô sẽ ngộ độc nguy hiểm lắm. Em đứng tránh ra, mình gọi người lớn cất chai lên kệ cao và dán nhãn thật rõ nha.', 'Wait, hand me that bottle right now! This is fertiliser for the vegetables, not soda, and drinking it can poison you. Step back while I call an adult to put it on a high shelf and label it clearly.'),
            explain: q('Câu trả lời tốt lấy ngay chai ra khỏi tay em, nói rõ đây là phân bón gây đau bụng ngộ độc, rồi gọi người lớn cất lên cao và dán nhãn rõ.',
              'A strong answer takes the bottle away immediately, explains it is fertiliser that causes poisoning, and calls an adult to store it high up with a clear label.')
          }
        ],
        mission: q('Nhiệm vụ ở nhà (làm trên bàn, có người lớn, không dùng phân bón): lấy ba ly nước bằng nhau, mỗi ly 200 ml; ly 1 cho 1 muỗng cà phê muối ăn; ly 2 cho 1 muỗng cà phê vụn phấn viết bảng; ly 3 cho 1 nhúm vụn phấn nhỏ bằng hạt gạo; khuấy mỗi ly 1 phút, để yên 10 phút, ghi đáy ly nào còn cặn nhiều, ít hay không; làm 2 lượt; kẻ bảng; không uống, đổ đi rồi rửa tay; viết 2 câu: chất nào tan dễ hơn, và cặn đáy ly giống thứ gì khi rót chai A vô chai B.',
          'At-home task (at a table with an adult, no fertiliser): fill three identical cups with 200 ml water each; cup 1 gets 1 teaspoon table salt; cup 2 gets 1 teaspoon crushed chalk; cup 3 gets a rice-sized pinch of crushed chalk; stir each 1 min, wait 10 min, and record heavy, light, or no sediment; do 2 trials; make a table; never drink—pour out and wash hands; write 2 sentences on which dissolves better and what the chalk sediment matches when A meets B.')
      },
      review: {
        cards: [
          { id: 'c8tc-r1', front: q('Chai A và chai B của phân rau thuỷ canh chứa hai muối chính nào?', 'Which two main salts are kept in hydroponic bottles A and B?'),
            back: q('Chai A chứa calcium nitrate Ca(NO₃)₂, còn chai B chứa magnesium sulfate MgSO₄.', 'Bottle A holds calcium nitrate Ca(NO₃)₂, and bottle B holds magnesium sulfate MgSO₄.') },
          { id: 'c8tc-r2', front: q('Vì sao không được rót thẳng chai A đậm đặc vô chai B đậm đặc?', 'Why must concentrated bottle A never be poured straight into bottle B?'),
            back: q('Hai muối đậm đặc trao đổi tạo calcium sulfate CaSO₄ ít tan lắng cặn trắng, rễ khó hút và dễ nghẹt ống.', 'Concentrated salts exchange parts to form sparingly soluble CaSO₄ white sediment that roots miss and clogs pipes.') },
          { id: 'c8tc-r3', front: q('Cách pha đúng hai chai phân thuỷ canh A và B vào thùng nước là gì?', 'What is the right way to mix hydroponic bottles A and B into a water tank?'),
            back: q('Đong nước vô thùng lớn trước, rót chai A khuấy tan đều rồi mới rót chai B, khuấy lại và đo pH.', 'Fill the large tank with water first, add bottle A and stir evenly, then add bottle B, stir again, and check pH.') },
          { id: 'c8tc-r4', front: q('Cặn trắng khi trộn nhầm A và B có phải chỉ là phân chưa khuấy kĩ không?', 'Is the white sediment from mixing A and B just unstirred fertiliser?'),
            back: q('Không: đó là chất mới (calcium sulfate ít tan) sinh ra sau phản ứng trao đổi, khuấy hoài vẫn còn cặn.', 'No: it is a new sparingly soluble salt (calcium sulfate) from an exchange reaction, so stirring will not dissolve it.') },
          { id: 'c8tc-r5', front: q('Cần nhớ quy tắc an toàn nào trước các chai phân bón thuỷ canh?', 'What safety rule applies around hydroponic fertiliser bottles?'),
            back: q('Không nếm, không tự trộn phân. Văng vô mắt: rửa nước sạch 15 phút, gọi người lớn. Lỡ uống, mệt, khó thở: gọi 115 hoặc 113.', 'Never taste or mix fertiliser yourself. Eye splash: rinse 15 min, call an adult. Swallowed or unwell: call 115 or 113.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
