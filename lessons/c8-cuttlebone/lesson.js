/* Lesson: c8-cuttlebone — Mai mực: sao người nuôi chim treo cục trắng này trong lồng? /
 * Cuttlebone: why hang this white piece in a bird cage?
 * Mở rộng KHTN 8 — Hoá học: Muối (phản ứng muối carbonate với acid, độ tan, tính theo phương trình).
 *
 * Nguồn tham khảo (đọc ngày 2026-12-31; các mục ghi [trích] chỉ đọc phần đã kiểm chứng;
 * các liên kết ngoài không thuộc YouTube được bỏ tiền tố https:// do bộ lọc URL của công cụ):
 * - Yang và cộng sự 2020, PNAS (pmc.ncbi.nlm.nih.gov/articles/PMC7519314/) [trích]:
 *   mai mực là vỏ trong thân mực nang, hơn 90% phần cứng là calcium carbonate, ~93% thể tích rỗng, ~9,8% chất hữu cơ.
 * - Burns 2021, Today's Veterinary Nurse (todaysveterinarynurse.com/wp-content/uploads/sites/3/2021/09/Burns_AvianNutrition_Fall2021.pdf) [trích]:
 *   calcium cần cho xương và vỏ trứng chim; mai mực là nguồn calcium, không chỉ đồ mài mỏ; treo mặt mềm quay vô chim.
 * - Péron và Grosset 2014 (onlinelibrary.wiley.com/doi/full/10.1111/jpn.12103) [trích]:
 *   hạt kê, bắp có rất ít calcium; có thể bổ sung mai mực vào khẩu phần hạt.
 * - AN TOÀN: Cơ quan quản lí thị trường Liễu Châu dẫn Khoa học phổ thông TQ (scjgj.liuzhou.gov.cn/wsbs/kpzs/202504/t20250415_3610766.shtml) [trích]:
 *   chất ăn da vô mắt không dụi, rửa nước sạch liên tục ít nhất 15 phút rồi đi cấp cứu.
 * - Video tham khảo (kiểm 2027-01-01):
 *   + Quangzoo, https://www.youtube.com/watch?v=8lonaUN09vY [đọc trọn lời thoại, tiếng Việt]
 *   + Cockatiel Companion and The Pheasantasiam, https://www.youtube.com/watch?v=tYQx6_4n64k [đọc lời thoại, tiếng Anh]
 *
 * Ghi chú: các tình huống thí nghiệm, số liệu trong câu hỏi (c1, c2, p4, p6, a1, a2) và trò 1 đều là giả sử phục vụ luyện tập.
 */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card, D = KL.widgets['c8-cuttlebone/lab'].model.draw;
  var path = D.path, rect = D.rect, dot = D.dot, cuttlebone = D.cuttlebone, bird = D.bird,
    cageBars = D.cageBars, cup = D.cup, bubbles = D.bubbles, crumbs = D.crumbs, calciumDots = D.calciumDots;

  var INK = '#0f172a', BLUE = '#1d4ed8', GREEN = '#15803d', RED = '#dc2626',
    AMBER = '#d97706', SLATE = '#64748b', LINE = '#334155',
    BONE = '#fefce8', VINEGAR = '#fef08a', CALC = '#f97316';

  function nbVi(s) {
    return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')
      .replace(/(\d) (g|ml|mL|phút|tuần|lần|lượt|câu|ly|muỗng|mol)(?![a-zà-ỹ²³])/g, '$1\u00a0$2');
  }
  function nbEn(s) {
    return s.replace(/(\d) (g|ml|mL|min|minutes?|weeks?|times?|trials?|runs?|cases?|cups?|mol)(?![a-z²³])/g, '$1\u00a0$2');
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
    cageBars(14, 18, 224, 146) +
    bird(90, 96) + cuttlebone(182, 92, 22, 46) +
    rect(252, 32, 132, 120, '#f8fafc', SLATE, 2, 12, ' stroke-dasharray="6 4"') +
    same(318, 104, '?', RED, 40) +
    lab(200, 206, 'sao treo mai mực trong lồng?', 'why hang cuttlebone inside?', BLUE),
    244
  );

  var figReact = card(
    rect(14, 14, 372, 142, '#f8fafc', SLATE, 2, 10) +
    cuttlebone(58, 86, 20, 42) + go(88, 86, 120, 86, BLUE, 3) +
    cup(128, 36, 92, 100, VINEGAR) + crumbs(158, 122, 4) + bubbles([[156, 86], [174, 72], [192, 84]]) +
    go(228, 86, 260, 86, GREEN, 3) +
    rect(268, 46, 104, 80, '#fff7ed', AMBER, 2, 10) +
    calciumDots([[296, 76], [320, 96], [344, 76]]) +
    lab(200, 192, 'acid đổi muối thành chất tan', 'acid turns salt soluble', GREEN),
    226
  );

  var figBirdUse = card(
    rect(14, 14, 178, 132, '#f8fafc', SLATE, 2, 10) + bird(96, 78) + calciumDots([[144, 62], [154, 86]]) +
    rect(206, 14, 180, 132, '#f0fdf4', GREEN, 2, 10) +
    lab(296, 48, 'tới xương', 'for bones', GREEN) +
    lab(296, 100, 'tới vỏ trứng', 'for eggshells', AMBER) +
    lab(200, 186, 'calcium đi vô máu con chim', 'calcium enters the bird’s blood', BLUE),
    222
  );

  var figRealNum = card(
    lab(200, 26, 'Hai số thật về mai mực', 'Two real cuttlebone facts', INK) +
    rect(4, 62, 392, 58, '#fff7ed', AMBER, 2, 10) +
    lab(200, 86, 'Trên 90 phần trăm là CaCO₃', 'Over 90 percent is CaCO₃', AMBER) +
    rect(4, 132, 392, 58, '#eff6ff', BLUE, 2, 10) +
    lab(200, 154, 'Chừng 93 phần trăm là rỗng', 'About 93 percent hollow', BLUE),
    208
  );

  var figSummary = card(
    cuttlebone(100, 72, 22, 46) + calciumDots([[60, 56], [140, 86]]) +
    cup(254, 24, 92, 96, VINEGAR) + bubbles([[282, 72], [302, 58], [318, 76]]) +
    path('M200,140 V266', '#cbd5e1', 2) +
    lab(102, 168, 'giàu CaCO₃', 'rich in CaCO₃', AMBER) +
    lab(298, 168, 'gặp acid tan', 'acid dissolves', BLUE) +
    lab(102, 228, 'xương, trứng', 'bones, shells', GREEN) +
    lab(298, 228, 'chỉ dùng giấm', 'vinegar only', RED),
    274
  );

  var figC1 = card(
    rect(16, 20, 214, 146, '#f8fafc', LINE, 2, 10) +
    cup(76, 40, 96, 106, VINEGAR) +
    path('M98,128 Q124,116 150,128', SLATE, 3, '#e2e8f0') +
    rect(246, 36, 136, 114, '#f8fafc', SLATE, 2, 12, ' stroke-dasharray="6 4"') +
    same(314, 106, '?', RED, 38) +
    lab(200, 206, 'sao giấm mới không sủi?', 'why no fizz with new vinegar?', BLUE),
    246
  );

  var figC2 = card(
    rect(16, 20, 102, 144, '#f8fafc', LINE, 2, 10) +
    cup(30, 52, 74, 92, VINEGAR) + crumbs(54, 132, 3) + bubbles([[56, 98], [76, 90]]) +
    rect(128, 20, 102, 144, '#f8fafc', LINE, 2, 10) +
    cup(142, 52, 74, 92, VINEGAR) +
    rect(246, 36, 136, 114, '#f8fafc', SLATE, 2, 12, ' stroke-dasharray="6 4"') +
    same(314, 106, '?', RED, 38) +
    lab(200, 206, 'thử cách nào chắc nhất?', 'which test is clearest?', BLUE),
    246
  );

  var figP1 = card(
    rect(16, 20, 214, 146, '#f8fafc', LINE, 2, 10) +
    cup(76, 40, 96, 106, VINEGAR) + crumbs(108, 134, 4) + bubbles([[106, 96], [124, 82], [142, 94]]) +
    rect(246, 36, 136, 114, '#f8fafc', SLATE, 2, 12, ' stroke-dasharray="6 4"') +
    same(314, 106, '?', RED, 38) +
    lab(200, 206, 'chuyện nào cùng kiểu?', 'which reaction matches?', BLUE),
    246
  );

  var figP2 = card(
    rect(16, 20, 214, 146, '#f8fafc', LINE, 2, 10) +
    cuttlebone(122, 92, 24, 48) +
    rect(246, 36, 136, 114, '#f8fafc', SLATE, 2, 12, ' stroke-dasharray="6 4"') +
    same(314, 106, '?', RED, 38) +
    lab(200, 206, 'bạn Phúc nhầm ở đâu?', 'where is Phuc wrong?', RED),
    246
  );

  var figP3 = card(
    rect(16, 20, 214, 146, '#f8fafc', LINE, 2, 10) +
    rect(78, 96, 88, 44, '#ffffff', SLATE, 2, 6) +
    go(122, 42, 122, 84, AMBER, 3) +
    rect(246, 36, 136, 114, '#f8fafc', SLATE, 2, 12, ' stroke-dasharray="6 4"') +
    same(314, 106, '?', RED, 38) +
    lab(200, 206, 'nhỏ giấm lên thạch cao sao?', 'vinegar on gypsum: what?', BLUE),
    246
  );

  var figP4 = card(
    rect(8, 14, 186, 64, '#fff7ed', AMBER, 2, 10, ' class="p4-tile"') +
    lab(101, 38, 'mai: 10 g', 'bone: 10 g', AMBER) +
    rect(206, 14, 186, 64, '#eff6ff', BLUE, 2, 10, ' class="p4-tile"') +
    lab(299, 38, '3,96 g CO₂', '3.96 g CO₂', BLUE) +
    rect(8, 88, 186, 64, '#f0fdf4', GREEN, 2, 10, ' class="p4-tile"') +
    lab(101, 112, '100 và 44', '100 & 44', GREEN) +
    rect(206, 88, 186, 64, '#f8fafc', SLATE, 2, 10, ' stroke-dasharray="6 4"') +
    same(299, 130, '?', RED, 30) +
    lab(200, 198, 'mấy phần trăm là CaCO₃?', 'what percent is CaCO₃?', RED),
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
      ['A', '60', '1', '1'],
      ['B', '90', '6', '6'],
      ['C', '85', '1,5', '1.5'],
      ['D', '75', '3', '3']
    ];
    var s = lab(52, 28, 'Cục', 'Block', INK) +
      lab(176, 28, 'CaCO₃ (%)', 'CaCO₃ %', GREEN) +
      lab(314, 28, 'Muối (%)', 'Salt (%)', RED) +
      path('M4,62 H396', SLATE, 2);
    rows.forEach(function (r, i) {
      var y0 = 68 + 68 * i;
      s += rect(4, y0, 392, 64, '#ffffff', '#94a3b8', 1.4, 6,
        ' class="trow" data-block="' + r[0] + '" data-ca="' + r[1] + '" data-salt="' + r[3] + '"') +
        same(52, y0 + 40, r[0], INK) +
        same(176, y0 + 40, r[1], INK) +
        (r[2] === r[3] ? same(314, y0 + 40, r[2], INK) : lab(314, y0 + 30, r[2], r[3], INK));
    });
    return card(s + lab(200, 364, 'trại chim nên chọn cục nào?', 'which block fits the farm?', BLUE), 404);
  })();

  var figA1 = card(
    cageBars(16, 20, 102, 144) + cuttlebone(67, 102, 14, 24) +
    cageBars(128, 20, 102, 144) + cuttlebone(179, 92, 20, 44) +
    rect(246, 36, 136, 114, '#f8fafc', SLATE, 2, 12, ' stroke-dasharray="6 4"') +
    same(314, 106, '?', RED, 38) +
    lab(200, 206, 'nghi gì và kiểm sao?', 'suspect what and test how?', BLUE),
    246
  );

  var figA2 = card(
    rect(16, 20, 102, 144, '#f8fafc', LINE, 2, 10) +
    cup(30, 52, 74, 92, VINEGAR) + crumbs(54, 132, 4) +
    rect(128, 20, 102, 144, '#f8fafc', LINE, 2, 10) +
    cup(142, 52, 74, 92, VINEGAR) + crumbs(166, 132, 4, '#cbd5e1') +
    rect(246, 36, 136, 114, '#f8fafc', SLATE, 2, 12, ' stroke-dasharray="6 4"') +
    same(314, 106, '?', RED, 38) +
    lab(200, 206, 'so mai mực và vỏ sò sao?', 'compare cuttlebone & shell?', BLUE),
    246
  );

  var figA3 = card(
    /* Không vẽ trẻ em cầm chai hoá chất, không vẽ chai tẩy rửa mở nắp */
    rect(16, 20, 214, 146, '#f8fafc', LINE, 2, 10) +
    cup(48, 48, 76, 94, VINEGAR) + bubbles([[76, 90], [92, 78]]) +
    rect(144, 58, 48, 84, '#e2e8f0', LINE, 2, 8) + rect(158, 42, 20, 16, SLATE, LINE, 1.6, 3) +
    rect(246, 36, 136, 114, '#f8fafc', SLATE, 2, 12, ' stroke-dasharray="6 4"') +
    same(314, 106, '?', RED, 38) +
    lab(200, 206, 'con nói gì và làm gì?', 'what do you say and do?', INK),
    246
  );

  var altReact = q('Mai mực trắng ngà nối mũi tên vào ly giấm vàng nhạt có bọt khí viền xanh dương, rồi sang khung chứa chấm cam calcium tan ra.',
    'Ivory cuttlebone arrow into pale-yellow vinegar cup with blue-rimmed bubbles, then arrow to orange dissolved calcium dots.');
  var altBird = q('Bên trái hình chim xanh lá kèm chấm cam calcium; bên phải ghi tới xương và tới vỏ trứng.',
    'Left shows a green bird with orange calcium dots; right notes going to bones and eggshells.');
  var altReal = q('Hai khung số thật về mai mực: trên 90 phần trăm phần cứng là CaCO₃ và chừng 93 phần trăm thể tích là rỗng.',
    'Two real-figure cards: over 90 percent of hard part is CaCO₃; about 93 percent of volume is hollow.');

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
    id: 'c8-cuttlebone',
    version: 1,
    minutes: 30,
    summary: q('Bài mở rộng Muối: ngoài chợ cá người ta bỏ mai mực nang, sao người nuôi chim lại treo miếng trắng đó trong lồng?',
      'A Salts extension: fish markets toss cuttlebone away, so why do bird keepers hang this white piece in the cage?'),
    terms: [
      q('muối', 'salt'),
      q('acid', 'acid'),
      q('phản ứng hoá học', 'chemical reaction'),
      q('chất tham gia', 'reactant'),
      q('sản phẩm', 'product'),
      q('tan', 'soluble'),
      q('không tan', 'insoluble'),
      q('mol', 'mole'),
      q('khối lượng mol', 'molar mass')
    ],
    videos: [
      { kind: 'video', lang: 'vi', source: 'Quangzoo', verified: '2027-01-01',
        title: q('Cắt và treo mai mực cho yến phụng', 'Cutting and hanging cuttlebone for budgies (in Vietnamese)'),
        url: 'https://www.youtube.com/watch?v=8lonaUN09vY' },
      { kind: 'video', lang: 'en', source: 'Cockatiel Companion and The Pheasantasiam', verified: '2027-01-01',
        title: q('Vì sao nên cho chim mai mực? (tiếng Anh)', 'Why you should give your birds cuttlebone'),
        url: 'https://www.youtube.com/watch?v=tYQx6_4n64k' }
    ],
    steps: {
      hook: {
        scenario: q('Nhà cậu nuôi cặp yến phụng. Trong lồng có treo một miếng trắng dẹp, nhẹ tênh, lấy móng tay cạo là ra bột. Con mái sắp đẻ cứ đứng mổ nó hoài, mổ lủng lỗ chỗ. Cậu nói: mai mực đó. Ra chợ cá, người ta mổ con mực nang xong là bỏ cái mai vô thùng rác.',
          'Your uncle keeps a pair of budgies. Hanging in their cage is a flat, feather-light white piece that scrapes into powder with a fingernail. The laying hen pecks holes in it constantly. Your uncle says it is cuttlebone—tossed out at the fish market.'),
        prompt: q('Vì sao người nuôi chim lại treo miếng mai mực trắng đó trong lồng cho chim mổ ăn?',
          'Why do bird keepers hang a white piece of cuttlebone inside the cage for birds to peck and eat?'),
        figure: { svg: figHook, alt: q('Lồng chim nan xám có con chim xanh lá đứng cạnh miếng mai mực trắng ngà treo trên thành lồng cạnh dấu hỏi.', 'Grey-barred cage with a green bird beside a hanging ivory cuttlebone next to a question mark.') },
        options: [
          { text: q('Chỉ để con chim cọ mỏ cho bớt dài, chứ vụn mai không có chất gì giúp ích cho thân chim', 'Only so the bird can file its beak shorter, with no useful nutrient inside the crumbs') },
          { text: q('Vì mai mực giàu muối CaCO₃, gặp acid dạ dày tạo muối tan cấp calcium cho xương và vỏ trứng', 'Because it is rich in CaCO₃, which stomach acid turns soluble to supply calcium for bones and eggshells') },
          { text: q('Vì mai mực tan ngay trong nước uống thành nước ngọt giúp con chim mau no bụng hơn hạt kê', 'Because it dissolves instantly in drinking water like sugar to fill the bird faster than millet') }
        ],
        answer: 1,
        reveal: q('Hạt kê, hạt lúa chim ăn hằng ngày có rất ít calcium. Mai mực chứa phần lớn muối calcium carbonate; khi chim nuốt vô, acid trong dạ dày phản ứng tạo muối tan đưa calcium vô máu tới xương và vỏ trứng.',
          'Everyday seeds like millet hold very little calcium. Cuttlebone is mostly calcium carbonate; stomach acid reacts with it to form a soluble salt that delivers calcium to bones and eggshells.')
      },
      explore: {
        intro: q('Mẫu giả sử ở trò 1: 2 g vụn mai mực cho vô 200 ml giấm dư, hết sủi thu 400 ml khí. Con đoán trước rồi mới xem kết quả. Mỗi câu chỉ tính lần đầu.',
          'Supposed sample in game 1: 2 g crumbs in 200 mL excess vinegar yields 400 mL gas. Guess first, then see the result. Only your first guess counts.'),
        widget: 'c8-cuttlebone/lab',
        tasks: [
          { id: 'c8mm-t1', auto: true, text: q('Mở Thu được bao nhiêu khí? Đoán đúng ngay lần đầu ở 4 câu.', 'Open How much gas? Get 4 cases right on the first guess.') },
          { id: 'c8mm-t2', auto: true, text: q('Mở Chất nào đây? Đoán đúng ngay lần đầu ở 4 câu.', 'Open Which substance? Get 4 cases right on the first guess.') },
          { id: 'c8mm-t3', auto: false, text: q('Tự trả lời rồi đánh dấu: ở trò 1, thay đổi nào làm tổng khí ít đi, nhiều lên hay vẫn thế?', 'Answer for yourself, then tick: in game 1, which changes give less, more, or the same gas?') }
        ]
      },
      why: {
        blocks: [
          {
            type: 'chain',
            title: q('Từ muối không tan trong mai tới calcium cho chim', 'From insoluble cuttlebone salt to calcium for birds'),
            items: [
              { svg: figReact, alt: altReact,
                text: q('Mai mực là vỏ trong thân mực nang, phần lớn là **muối** CaCO₃ hầu như **không tan** trong nước.', 'Cuttlebone is a cuttlefish’s inner shell, mostly CaCO₃ **salt**, largely **insoluble** in water.') },
              { svg: figReact, alt: altReact,
                text: q('Trong dạ dày chim có **acid** HCl; **phản ứng hoá học** xảy ra: CaCO₃ + 2HCl → CaCl₂ + H₂O + CO₂.', 'Stomach **acid** HCl starts a **chemical reaction**: CaCO₃ + 2HCl → CaCl₂ + H₂O + CO₂.') },
              { svg: figBirdUse, alt: altBird,
                text: q('Từ hai **chất tham gia**, **sản phẩm** CaCl₂ **tan** được nên calcium vô máu tới xương và vỏ trứng.', 'From those **reactant**s, the **product** CaCl₂ is **soluble**, carrying calcium to bones and eggshells.') }
            ]
          },
          { type: 'callout', kind: 'myth', text: q('Chim mổ mai mực chỉ để mài mỏ? Không: bác sĩ thú y coi nó là nguồn bổ sung calcium cho chim.', 'Is cuttlebone only for trimming beaks? No: avian vets treat it as a key calcium source.') },
          {
            type: 'check',
            question: mc('c8mm-c1', 'explain',
              q('Giả sử nhóm ngâm miếng mai mực trong thật nhiều giấm; hết sủi còn lớp màng mềm, rót giấm mới cũng không sủi. Vì sao?',
                'Suppose a group soaks cuttlebone in excess vinegar; after fizzing stops, a soft film remains and fresh vinegar will not fizz it. Why?'),
              [
                [q('Vì giấm mới rót từ chai yếu hơn hẳn giấm cũ đã ngâm suốt mấy ngày trong ly', 'Because fresh vinegar poured from the bottle is far weaker than old vinegar in the cup'),
                  q('Giấm vừa mở chai đã phản ứng với gì đâu mà yếu? Con coi lại thứ nằm trong ly.', 'Fresh vinegar has reacted with nothing yet, so why would it be weaker? Look again at what is in the cup.')],
                [q('Vì muối CaCO₃ đã phản ứng hết, lớp màng còn lại là chất khác không phản ứng với giấm', 'Because all the CaCO₃ already reacted, and the leftover film is another substance that ignores vinegar'),
                  q('Phần muối calcium carbonate đã phản ứng hết sạch; chất còn lại không phải carbonate nên không sủi với giấm.', 'All the calcium carbonate reacted away; the leftover film is not carbonate and does not react with vinegar.'), true],
                [q('Vì miếng mai mực đã ngấm no giấm từ hôm trước nên không thể hút thêm giọt giấm mới nào', 'Because the cuttlebone soaked completely full of vinegar earlier and cannot absorb fresh drops'),
                  q('Muốn sủi thì giấm phải ngấm vô trong, hay chỉ cần chạm vô mặt miếng mai?', 'To fizz, must vinegar soak in, or is touching the surface enough?')],
                [q('Vì bọt khí thoát ra ngoài hết rồi nên muối CaCO₃ tự biến thành một lớp màng mềm dẻo', 'Because once all gas bubbles escaped, calcium carbonate turned itself into a soft flexible film'),
                  q('Bọt khí bay đi có làm một chất tự biến thành chất khác được không?', 'Can bubbles leaving turn one substance into another by themselves?')]
              ],
              q('Toàn bộ muối calcium carbonate trong miếng mai đã phản ứng hết với giấm dư. Lớp màng mềm còn lại là phần chất khác không phản ứng với giấm.',
                'All the calcium carbonate reacted away in excess vinegar. The remaining soft film is a different substance that does not react with vinegar.'),
              { svg: figC1, alt: q('Ly giấm vàng nhạt không còn bọt khí, dưới đáy còn lớp màng mỏng màu xám nhạt cạnh dấu hỏi.', 'Pale-yellow vinegar cup with no bubbles and a thin soft film at the bottom beside a question mark.') })
          },
          {
            type: 'chain',
            title: q('Hai con số thật về cấu tạo miếng mai mực', 'Two real numbers about cuttlebone structure'),
            items: [
              { svg: figRealNum, alt: altReal,
                text: q('Nghiên cứu đo được hơn 90 phần trăm phần cứng của mai mực là muối calcium carbonate.', 'Measurements show over 90 percent of cuttlebone’s hard part is calcium carbonate.') },
              { svg: figRealNum, alt: altReal,
                text: q('Khoảng 93 phần trăm thể tích miếng mai là các ngăn rỗng li ti nên cầm lên rất nhẹ.', 'Roughly 93 percent of cuttlebone’s volume is tiny hollow chambers, making it very light.') }
            ]
          },
          { type: 'callout', kind: 'myth', text: q('CaCO₃ tan trong nước lã như muối ăn? Không: để trong nước nó nằm nguyên, gặp acid mới phản ứng.', 'Does CaCO₃ dissolve in plain water like table salt? No: it stays solid until acid reacts with it.') },
          {
            type: 'check',
            question: mc('c8mm-c2', 'real-world',
              q('Giả sử thầy cô ở phòng thí nghiệm muốn chứng minh khí thoát ra là carbon dioxide. Cách nào chắc nhất?',
                'Suppose teachers in the lab want to prove the released gas is carbon dioxide. Which test is clearest?'),
              [
                [q('Bỏ thêm một miếng mai nữa vô bình; thấy sủi mạnh hơn trước thì kết luận là carbon dioxide', 'Add one more piece of cuttlebone; if it fizzes harder than before, conclude it is carbon dioxide'),
                  q('Sủi mạnh hơn cho biết khí nhiều hay ít. Vậy có cho biết đó là khí gì không?', 'Harder fizzing tells how much gas there is. Does it tell which gas it is?')],
                [q('Đếm xem trong một phút có bao nhiêu bọt khí nổi lên trên mặt giấm để suy ra tên chất khí', 'Count how many bubbles rise to the vinegar surface in one minute to identify the gas'),
                  q('Nhiều chất khí khác cũng nổi bọt y vậy; đếm số bọt có phân biệt được CO₂ với khí khác không?', 'Many gases form identical bubbles—can counting bubbles tell CO₂ apart from another gas?')],
                [q('Chỉ làm một bình có mai mực với giấm rồi nhìn coi màu vàng nhạt của giấm có đổi không', 'Run only one flask with cuttlebone and vinegar and watch if the vinegar’s pale colour changes'),
                  q('Màu của giấm có cho biết gì về chất khí vừa bay ra không?', 'Does the colour of the vinegar say anything about the gas that left?')],
                [q('Dẫn khí từ bình giấm và mai mực qua nước vôi trong, kèm bình chỉ có giấm đối chứng, làm 3 lần', 'Bubble gas from vinegar plus cuttlebone into limewater, with a vinegar-only control, 3 trials'),
                  q('Dẫn khí qua nước vôi trong kèm bình chỉ có giấm đối chứng và lặp 3 lần xác nhận đúng CO₂.', 'Passing gas into limewater alongside a vinegar-only control across 3 trials confirms CO₂ cleanly.'), true]
              ],
              q('Thầy cô dẫn khí từ bình có giấm với mai mực qua nước vôi trong, kèm một bình đối chứng chỉ có giấm, lặp lại 3 lần để xác nhận chắc chắn khí CO₂.',
                'Teachers bubble gas from cuttlebone plus vinegar through limewater alongside a vinegar-only control, repeating 3 trials to confirm CO₂.'),
              { svg: figC2, alt: q('Hai ly thí nghiệm: ly trái có giấm và vụn trắng đang sủi bọt, ly phải chỉ có giấm, cạnh dấu hỏi.', 'Two lab cups: the left holds vinegar with fizzing white crumbs, the right holds vinegar only, beside a question mark.') })
          },
          { type: 'callout', kind: 'warning', text: q('Chỉ thử với giấm, có người lớn. Không đụng chai tẩy rửa. Văng vô mắt: rửa nước sạch 15 phút, gọi người lớn; đau nhiều: gọi 115 hoặc 113.',
            'Test only with vinegar and an adult. Never touch cleaners. Eye splash: rinse 15 min, call an adult; severe pain: call 115 or 113.') }
        ]
      },
      summary: {
        figure: { svg: figSummary, alt: q('Tóm tắt: mai mực giàu CaCO₃, gặp acid dạ dày tạo muối tan cấp calcium cho xương và vỏ trứng, ở nhà chỉ thử với giấm.', 'Summary: cuttlebone rich in CaCO₃, acid dissolves it for bones and shells, test only with vinegar.') },
        keyPoints: [
          { svg: figRealNum, alt: altReal, text: q('Hơn 90 phần trăm phần cứng mai mực là muối CaCO₃.', 'Over 90 percent of cuttlebone’s hard part is CaCO₃ salt.') },
          { svg: figReact, alt: altReact, text: q('Acid HCl dạ dày đổi CaCO₃ thành CaCl₂ tan và khí CO₂.', 'Stomach HCl turns CaCO₃ into soluble CaCl₂ and CO₂ gas.') },
          { svg: figBirdUse, alt: altBird, text: q('Calcium tan đi vô máu giúp tạo xương và vỏ trứng chim.', 'Dissolved calcium enters blood to build bones and eggshells.') },
          { svg: figRealNum, alt: altReal, text: q('Khoảng 93 phần trăm thể tích mai là rỗng nên rất nhẹ.', 'Roughly 93 percent of cuttlebone volume is hollow and light.') },
          { svg: figA3, alt: q('Chỉ thử với giấm có người lớn, không đụng chai tẩy rửa.', 'Test only with vinegar and an adult; never touch cleaners.'), text: q('Chỉ thử với giấm; văng mắt rửa nước sạch 15 phút.', 'Use vinegar only; rinse eye splashes 15 min with water.') }
        ],
        links: [
          { lesson: 'c8-salts', note: q('Nối bài Muối: phản ứng của muối carbonate với acid và xét muối tan hay không tan.', 'Links to Salts: carbonate-acid reactions and soluble vs insoluble salts.') },
          { lesson: 'c8-acids-bases', note: q('Nối bài Acid – Base: tính chất hoá học của acid khi tác dụng với muối.', 'Links to Acids and bases: chemical properties of acids reacting with salts.') }
        ]
      },
      practice: {
        questions: [
          mc('c8mm-p1', 'connect',
            q('Nối bài Muối: trong dạ dày chim, muối carbonate gặp acid sinh muối mới, nước và khí. Chuyện nào cùng kiểu phản ứng đó?',
              'Link to Salts: in a bird’s stomach, a carbonate salt meets acid to form new salt, water, and gas. Which event is the same reaction?'),
            [
              [q('Bậc thềm đá vôi bị giọt nước cốt chanh rớt trúng liền sủi các bọt khí li ti lên trên', 'Drops of lemon juice falling on a limestone step immediately fizz with tiny gas bubbles'),
                q('Đá vôi chứa CaCO₃ gặp acid trong nước chanh sinh muối mới, nước và khí CO₂ sủi bọt, cùng kiểu phản ứng.', 'Limestone (CaCO₃) reacts with lemon acid to make new salt, water, and fizzing CO₂ gas—the same reaction.'), true],
              [q('Viên đá lạnh thả vô li nước chanh một lúc thì tan chảy hết thành nước lỏng mát lạnh', 'An ice cube dropped into lemonade soon melts completely into cool liquid water'),
                q('Nước đá chảy lỏng chỉ là biến đổi vật lí chuyển thể, có tạo ra chất khí mới nào không?', 'Melting ice is only a physical change of state—does it form any new gas?')],
              [q('Muỗng đường trắng khuấy đều trong li nước chanh thì biến mất hẳn thành dung dịch ngọt', 'A spoon of white sugar stirred into lemonade disappears completely into a sweet solution'),
                q('Đường hoà tan trong nước là biến đổi vật lí, có phải muối carbonate phản ứng với acid không?', 'Dissolving sugar is a physical change—is it a carbonate reacting with acid?')],
              [q('Cây đinh sắt bỏ quên ngoài sân mưa nắng nhiều tuần phủ lớp gỉ nâu xốp quanh thân đinh', 'An iron nail left outside in rain and sun for weeks develops a flaky brown rust layer'),
                q('Lúc đinh gỉ, con có thấy khí nào sủi lên không?', 'When a nail rusts, do you see any gas fizzing off?')]
            ],
            q('Bậc thềm đá vôi chứa muối calcium carbonate; khi gặp acid trong nước cốt chanh sẽ xảy ra phản ứng hoá học sinh muối mới, nước và bọt khí CO₂.',
              'Limestone contains calcium carbonate; lemon juice acid reacts with it chemically to produce a new salt, water, and CO₂ bubbles.'),
            { svg: figP1, alt: q('Ly giấm vàng nhạt có vụn trắng sủi bọt khí viền xanh dương cạnh khung dấu hỏi.', 'Pale-yellow vinegar cup with white crumbs fizzing blue-rimmed bubbles beside a question mark.') }),
          mc('c8mm-p2', 'find-error',
            q('Bạn Phúc nói: “Tiếng Anh nó tên là cuttlebone, bone là xương, nên mai mực cùng chất với cục xương gà.” Bạn Phúc nhầm ở đâu?',
              'Phuc says: “In English it is called cuttlebone, and bone means bone, so it is the same substance as a chicken bone.” Where is Phuc wrong?'),
            [
              [q('Nhầm vì xương gà không có calcium, chỉ riêng mai mực mới có nhiều calcium như vậy thôi', 'Wrong because chicken bone has no calcium, and only cuttlebone holds that much calcium inside it'),
                q('Người ta uống sữa cho chắc xương là nhờ chất nào trong sữa?', 'Which substance in milk do people drink it for, to keep bones strong?')],
              [q('Nhầm vì miếng mai mực không hề chứa nguyên tố calcium nào nên không giống cục xương gà', 'Wrong because cuttlebone contains no calcium at all, so it differs from chicken bone'),
                q('Miếng mai sủi bọt với giấm là nhờ muối nào? Tên muối đó có nhắc calcium không?', 'Which salt makes cuttlebone fizz in vinegar? Does its name mention calcium?')],
              [q('Nhầm vì tên gọi không quyết định chất: xương gà chủ yếu calcium phosphate, mai mực là CaCO₃', 'Wrong because names miss chemistry: chicken bone is calcium phosphate, cuttlebone is CaCO₃'),
                q('Tên tiếng Anh chỉ là cách gọi quen; phần cứng xương gà chủ yếu là calcium phosphate, khác với calcium carbonate của mai mực.', 'Common names do not prove composition: chicken bone is mostly calcium phosphate, while cuttlebone is calcium carbonate.'), true],
              [q('Nhầm vì mai mực là tên gọi riêng của phần da ngoài con mực nang chứ không phải phần cứng', 'Wrong because cuttlebone is the name for a cuttlefish’s outer skin rather than a hard part'),
                q('Miếng cậu treo trong lồng là phần cứng hay phần da của con mực?', 'Is the piece hanging in the cage the hard part or the skin of the cuttlefish?')]
            ],
            q('Tên gọi thông thường không cho biết thành phần hoá học. Phần cứng xương gà chủ yếu là calcium phosphate, còn phần cứng mai mực chủ yếu là calcium carbonate.',
              'A common name does not determine chemical makeup. Chicken bone’s hard mineral is mostly calcium phosphate, whereas cuttlebone is mostly calcium carbonate.'),
            { svg: figP2, alt: q('Miếng mai mực trắng ngà đặt trong khung trung tính cạnh khung dấu hỏi.', 'Ivory cuttlebone inside a neutral frame beside a question mark.') }),
          mc('c8mm-p3', 'what-if',
            q('Giả sử có người treo nhầm cục thạch cao trắng y vậy (calcium sulfate). Thầy cô nhỏ giấm lên thì sao?',
              'Suppose someone hangs a white gypsum block (calcium sulfate) by mistake. What happens when teachers drip vinegar on it?'),
            [
              [q('Nó sủi bọt khí mạnh gấp đôi mai mực vì thạch cao cũng có màu trắng và chứa calcium', 'It fizzes twice as hard as cuttlebone because gypsum is also white and contains calcium'),
                q('Khí CO₂ sinh ra nhờ gốc carbonate hay chỉ cần có màu trắng và nguyên tố calcium?', 'Does CO₂ gas come from a carbonate group, or merely from being white and containing calcium?')],
              [q('Không sủi bọt: thạch cao là muối sulfate, gặp giấm không sinh ra khí carbon dioxide', 'No fizzing: gypsum is a sulfate salt and does not produce carbon dioxide with vinegar'),
                q('Thạch cao là calcium sulfate chứ không phải muối carbonate nên nhỏ giấm lên sẽ không sủi khí CO₂.', 'Gypsum is calcium sulfate, not a carbonate, so dripping vinegar produces no CO₂ bubbles.'), true],
              [q('Cục thạch cao lập tức tan sạch hoàn toàn trong vài giọt giấm không còn lại chút vụn nào', 'The gypsum block instantly dissolves completely in a few drops of vinegar leaving nothing'),
                q('Chỉ vài giọt mà hoà tan hết cả cục thì chất đó phải dễ tan cỡ nào?', 'For a few drops to dissolve a whole block, how soluble would it have to be?')],
              [q('Cục thạch cao lập tức đổi từ màu trắng sang màu xanh đậm ngay khi giọt giấm chạm vô', 'The gypsum block immediately turns dark blue the moment vinegar drops touch it'),
                q('Con nhìn tên calcium sulfate: có gì trong đó gặp giấm mà ra màu xanh không?', 'Look at the name calcium sulfate: is there anything in it that vinegar would turn blue?')]
            ],
            q('Thạch cao là muối calcium sulfate chứ không phải muối carbonate, nên khi thầy cô nhỏ giấm lên sẽ không sủi bọt khí carbon dioxide.',
              'Gypsum is calcium sulfate rather than a carbonate salt, so dripping vinegar on it produces no carbon dioxide fizzing.'),
            { svg: figP3, alt: q('Khối trắng chữ nhật đặt dưới mũi tên nhỏ giọt màu vàng cam cạnh khung dấu hỏi.', 'White rectangular block beneath an amber drop arrow beside a question mark.') }),
          {
            id: 'c8mm-p4', type: 'numeric', kind: 'compute',
            prompt: q('Giả sử cho 10 g mai mực khô vô acid dư, xong thu được 3,96 g CO₂. Mấy phần trăm khối lượng miếng mai là CaCO₃? (CaCO₃ = 100, CO₂ = 44 g/mol; 1 mol cho 1 mol)',
              'Suppose 10 g dry cuttlebone reacts in excess acid, yielding 3.96 g CO₂. What percent of its mass is CaCO₃? (CaCO₃ = 100, CO₂ = 44 g/mol; 1 mol yields 1 mol)'),
            figure: { svg: figP4, alt: q('Ba ô số liệu: mai 10 g; thu 3,96 g CO₂; khối lượng mol 100 và 44; và ô dấu hỏi phần trăm CaCO₃.', 'Three data tiles: 10 g bone; 3.96 g CO₂; molar masses 100 and 44; plus question mark for CaCO₃ percent.') },
            answer: 90, tolerance: 0, unit: q('%', '%'),
            commonErrors: [
              { value: 39.6, feedback: q('Con đang lấy khối lượng khí chia cho khối lượng miếng mai. Đề hỏi phần trăm của chất nào?', 'You divided the mass of gas by the mass of cuttlebone. Which substance does the question ask about?') },
              { value: 9, feedback: q('Đó mới là số gam của muối. Đề hỏi số gam hay phần trăm?', 'That is the salt in grams. Does the question ask for grams or a percentage?') },
              { value: 10, feedback: q('Con vừa tính phần nào của miếng mai: phần muối hay phần còn lại?', 'Which part of the cuttlebone did you just find: the salt or the rest?') }
            ],
            wrongFeedback: q('Từ khối lượng khí con tìm được số mol khí. Số mol đó cho biết gì về muối ban đầu?', 'The mass of gas gives you moles of gas. What does that tell you about the salt at the start?'),
            hint: q('Đi theo đường này: gam khí, mol khí, mol muối, gam muối. Rồi so với cả miếng mai thì sao?', 'Follow this path: grams of gas, moles of gas, moles of salt, grams of salt. Then compare with the whole piece?'),
            explain: q('Số mol CO₂ là 3,96 : 44 = 0,09 mol, nên có 0,09 mol CaCO₃ nặng 0,09 × 100 = 9 g. Phần trăm khối lượng là 9 : 10 × 100 = 90%.',
              'Moles of CO₂: 3.96 / 44 = 0.09 mol, giving 0.09 mol CaCO₃ = 0.09 × 100 = 9 g. Mass percent is 9 / 10 × 100 = 90%.')
          },
          {
            id: 'c8mm-p5', type: 'order', kind: 'explain',
            prompt: q('Sắp xếp 5 chặng đi của calcium từ miếng mai mực tới cơ thể con chim theo đúng thứ tự.',
              'Put these 5 stages of calcium moving from cuttlebone into the bird in the right order.'),
            figure: { svg: figP5, alt: q('Năm ô số trống đánh số 1, 2, 3, 4, 5 nối nhau bằng mũi tên.', 'Five empty numbered boxes 1, 2, 3, 4, 5 joined by arrows.') },
            items: [
              { text: q('Chim mổ vụn mai mực', 'The bird pecks cuttlebone crumbs') },
              { text: q('Vụn mai tới dạ dày', 'The crumbs reach the stomach') },
              { text: q('Acid phản ứng với calcium carbonate', 'Acid reacts with calcium carbonate') },
              { text: q('Calcium đi vô máu', 'Calcium enters the bloodstream') },
              { text: q('Calcium tới vỏ trứng và xương', 'Calcium reaches eggshells and bones') }
            ],
            wrongFeedback: q('Chưa đúng trình tự. Con tìm xem chặng nào phải xảy ra rồi thì chặng kia mới bắt đầu được?', 'Not the right order yet. Which stage must happen before another can begin?'),
            hint: q('Bắt đầu từ động tác của con chim ngoài lồng rồi theo đường thức ăn đi vô trong?', 'Start with the bird’s action at the cage and follow the crumbs inward?'),
            explain: q('Chim mổ vụn mai mực, vụn xuống dạ dày, acid phản ứng với CaCO₃ tạo muối tan để calcium đi vô máu rồi tới vỏ trứng và xương.',
              'The bird pecks crumbs, they reach the stomach, acid reacts with CaCO₃, dissolved calcium enters blood, and it builds eggshells and bones.')
          },
          mc('c8mm-p6', 'real-world',
            q('Bảng bốn cục khoáng giả sử (CaCO₃ 60 tới 90%, muối ăn 1 tới 6%): trại chim cần ít nhất 80% CaCO₃ và muối ăn tối đa 2%. Chọn cục nào?',
              'Four supposed mineral blocks (CaCO₃ 60 to 90%, table salt 1 to 6%): farm needs at least 80% CaCO₃ and at most 2% salt. Which block?'),
            [
              [q('Cục A, vì chỉ có 1% muối ăn là thấp nhất trong cả bốn cục ở bảng', 'Block A, because 1% table salt is the lowest salt level in the table'),
                q('Cục A ít muối ăn thật. Còn 60% CaCO₃ thì đã tới mức trại cần chưa?', 'Block A is low in table salt. But does 60% CaCO₃ reach what the farm needs?')],
              [q('Cục B, vì có tới 90% CaCO₃ là giàu calcium nhất trong cả bảng', 'Block B, because 90% CaCO₃ is the highest calcium share in the table'),
                q('Cục B giàu CaCO₃ thật. Còn 6% muối ăn thì có vượt mức cho phép không?', 'Block B is rich in CaCO₃. But does 6% table salt go over the limit?')],
              [q('Cục C, vì có 85% CaCO₃ và 1,5% muối ăn đều đạt cả hai yêu cầu', 'Block C, because 85% CaCO₃ and 1.5% salt both meet the two limits'),
                q('Đúng rồi: 85% là hơn mức 80%, còn 1,5% muối ăn thì dưới mức 2%.', 'Right: 85% is above the 80% needed, and 1.5% table salt is under the 2% limit.'), true],
              [q('Cục D, vì nhiều CaCO₃ hơn cục A và ít muối ăn hơn cục B một nửa', 'Block D, because it has more CaCO₃ than A and half as much salt as B'),
                q('Hơn cục này, kém cục kia chưa đủ. Con so 75% và 3% với hai mức trại đặt ra xem?', 'Beating other blocks is not enough. Compare 75% and 3% with the two limits the farm set?')]
            ],
            q('Cục A thiếu CaCO₃ (60 < 80%); cục B quá mặn (6 > 2%); cục D trượt cả hai (75%; 3%). Chỉ cục C (85% CaCO₃; 1,5% muối ăn) đạt cả hai yêu cầu.',
              'Block A lacks CaCO₃ (60 < 80%); Block B has too much salt (6 > 2%); Block D misses both (75%; 3%). Only Block C (85% CaCO₃; 1.5% salt) passes both.'),
            { svg: figP6, alt: q('Bảng bốn cục khoáng giả sử A, B, C, D với cột phần trăm CaCO₃ và phần trăm muối ăn.', 'Table of four supposed mineral blocks A, B, C, D showing CaCO₃ percent and table salt percent.') })
        ]
      },
      apply: {
        intro: q('Hai tình huống giả sử chăm sóc chim và thử nghiệm ở phòng học, cùng một tình huống an toàn ở nhà.',
          'Two supposed bird-care and lab-test cases, plus one real safety moment at home.'),
        questions: [
          mc('c8mm-a1', 'real-world',
            q('Giả sử hai lồng cùng giống, thức ăn và bao mai mực; sau 2 tuần miếng lồng trái mòn nửa, miếng lồng phải còn nguyên, mặt cứng quay vô trong. Nghi gì và kiểm sao?', 'Suppose two cages share breed, food and cuttlebone pack; after 2 weeks the left piece is half worn, the right piece is untouched, hard side facing in. What do you suspect and how do you test?'),
            [
              [q('Nghi chim không mổ nổi mặt cứng; xoay mặt mềm vô trong, giữ nguyên mọi thứ khác, cân miếng mai mỗi tuần', 'Suspect birds cannot peck the hard side; flip the soft side inward, keep all else equal, weigh weekly'),
                q('Xoay mặt mềm quay vô trong và giữ nguyên mọi điều kiện khác rồi cân mỗi tuần kiểm tra đúng giả thuyết.', 'Flipping the soft side inward while holding everything else constant and weighing weekly tests the cause cleanly.'), true],
              [q('Nghi chim ở lồng phải không cần chất calcium nữa; gỡ bỏ luôn miếng mai mực ra khỏi lồng phải không treo lại', 'Suspect birds in the right cage need no calcium; remove the cuttlebone completely and never hang it back'),
                q('Hai lồng cùng giống, cùng thức ăn. Sao chỉ một bên lại không cần calcium?', 'Both cages share breed and food. Why would only one side need no calcium?')],
              [q('Nghi miếng mai ở lồng phải bị mốc hỏng; thay loại hạt khác cho lồng phải, chờ thêm hai tuần rồi coi lại miếng mai', 'Suspect the right piece went mouldy; switch the right cage to other seeds, wait two more weeks, then look again'),
                q('Nếu miếng mai bị mốc thì đổi hạt có cho con biết điều đó không?', 'If the piece were mouldy, would changing the seeds tell you so?')],
              [q('Nghi lồng phải treo quá thấp; treo lồng lên cao, thay luôn miếng mai của bao khác rồi coi chim có chịu mổ không', 'Suspect the right cage hangs too low; hang it higher, also swap in a piece from another pack, then watch for pecking'),
                q('Đổi hai thứ cùng một lượt thì con biết chim mổ là nhờ thứ nào?', 'If you change two things at once, how do you know which one made the birds peck?')]
            ],
            q('Nghi chim không mổ nổi lớp mặt cứng của mai mực. Người nuôi xoay mặt mềm quay vô trong, giữ nguyên mọi thứ khác rồi cân miếng mai mỗi tuần để kiểm chứng.',
              'Suspect the birds could not peck through the hard backing. Flip the soft side inward, keep everything else identical, and weigh the piece each week.'),
            { svg: figA1, alt: q('Hai lồng chim: lồng trái miếng mai mực mòn còn một nửa, lồng phải miếng mai mực còn nguyên cạnh dấu hỏi.', 'Two cages: left cuttlebone half worn down, right cuttlebone still full size beside a question mark.') }),
          mc('c8mm-a2', 'real-world',
            q('Giả sử nhóm muốn biết mai mực hay vỏ sò phản ứng với giấm nhanh hơn. So sao cho công bằng?',
              'Suppose a group wants to test whether cuttlebone or seashell reacts faster with vinegar. How compare fairly?'),
            [
              [q('Lấy 5 g mai mực giã bột mịn thả giấm ấm, so với 5 g vỏ sò để nguyên miếng to thả vô giấm nguội', 'Test 5 g finely powdered cuttlebone in warm vinegar against 5 g whole seashell in cool vinegar'),
                q('Khác cả cỡ hạt lẫn nhiệt độ giấm thì sao biết phản ứng nhanh hơn là do chất liệu hay do bột mịn và ấm?', 'Changing both grain size and temperature mixes variables—is that a fair comparison?')],
              [q('Chỉ thả 5 g bột mai mực vô ly giấm ăn rồi sau 10 phút cân lại phần rắn còn thừa trong ly', 'Drop only 5 g cuttlebone powder into vinegar and weigh the leftover solid after 10 min'),
                q('Không có ly thử 5 g bột vỏ sò trong cùng điều kiện đối chứng thì lấy gì so sánh nhanh chậm?', 'Without a matching 5 g seashell trial as a control, what can you compare against?')],
              [q('Thả 1 miếng mai mực cỡ ngón tay vô 100 ml giấm và 1 cái vỏ sò to hơn vô 200 ml giấm, làm 1 lần', 'Drop 1 finger-sized cuttlebone in 100 mL vinegar and 1 larger shell in 200 mL vinegar, once'),
                q('Khác khối lượng, khác cỡ miếng, khác lượng giấm và chỉ thử 1 lần thì có công bằng không?', 'Different masses, sizes, vinegar amounts, and only 1 trial cannot compare reaction speed fairly.')],
              [q('Cùng khối lượng, nghiền cùng cỡ hạt, cùng lượng giấm và nhiệt độ; sau 10 phút cân phần còn lại, 5 lần', 'Same mass, ground to same grain size, equal vinegar and temperature; weigh leftover at 10 min, 5 trials'),
                q('Giữ cùng khối lượng, cỡ hạt, lượng giấm và nhiệt độ rồi lặp 5 lần mới so tốc độ phản ứng công bằng.', 'Matching mass, grain size, vinegar, and temperature across 5 trials isolates the material cleanly.'), true]
            ],
            q('Nhóm dùng cùng khối lượng, nghiền cùng cỡ hạt, cùng lượng giấm cùng loại và cùng nhiệt độ, sau 10 phút cân phần còn lại và lặp mỗi thứ 5 lần để so công bằng.',
              'Use equal mass, identical grain size, equal vinegar of the same brand and temperature, weigh the leftover after 10 min, and repeat 5 trials each.'),
            { svg: figA2, alt: q('Hai ly giấm: bên trái có vụn mai mực trắng ngà, bên phải có vụn vỏ sò xám nhạt cạnh dấu hỏi.', 'Two vinegar cups: left with ivory cuttlebone crumbs, right with pale-grey seashell crumbs beside a question mark.') }),
          {
            id: 'c8mm-a3', type: 'open', kind: 'explain',
            prompt: q('Em nhỏ coi mai mực sủi trong giấm thấy mê, tính vô nhà tắm lấy chai tẩy bồn cầu đổ thử cho sủi mạnh hơn. Con nói gì và làm gì?',
              'A young sibling loves watching cuttlebone fizz in vinegar and heads to the bathroom for toilet cleaner to make bigger bubbles. What do you say and do?'),
            figure: { svg: figA3, alt: q('Ly giấm sủi bọt đặt cạnh chai đóng kín nắp trên bàn trước khung dấu hỏi trung tính.', 'Fizzing vinegar cup beside a closed bottle on a table next to a neutral question mark.') },
            points: [
              q('Cản em lại liền, không cầm và không mở chai tẩy bồn cầu.', 'Stop them immediately—do not touch or open the toilet cleaner bottle.'),
              q('Giải thích chai tẩy có chất ăn da rất mạnh, văng trúng dễ hư mắt.', 'Explain toilet cleaner has strong corrosive chemicals that burn skin and eyes.'),
              q('Gọi người lớn tới cất chai tẩy cao kín, chỉ xem thử bằng giấm ăn.', 'Call an adult to store the cleaner safely and stick strictly to vinegar.')
            ],
            model: q('Khoan em ơi, dừng lại đừng cầm hay mở chai tẩy bồn cầu đó! Trong chai tẩy có chất ăn da rất mạnh, lỡ văng vô tay hay mắt là bỏng và hư mắt nguy hiểm lắm. Mình gọi người lớn cất chai đó đi, tụi mình chỉ xem thử với giấm ăn thôi nha.',
              'Wait—stop and do not touch or open that toilet cleaner! It contains strong corrosive chemicals that can burn skin and seriously injure eyes. Let us call an adult to put it away and only test with plain vinegar.'),
            explain: q('Câu trả lời tốt cản em ngay không cầm hay mở chai, giải thích chất tẩy ăn da và gây hại mắt, rồi gọi người lớn cất chai đi.',
              'A strong answer stops the child from touching or opening the bottle, explains the skin and eye burn danger, and calls an adult to store it away.')
          }
        ],
        mission: q('Nhiệm vụ ở nhà (làm với người lớn, đeo kính, chỉ dùng giấm ăn, KHÔNG đậy kín ly): hai ly trong, mỗi ly bỏ 1 muỗng cà phê vụn mai mực khô (không có thì dùng vỏ nghêu rửa sạch, người lớn giã vụn); ly 1 rót 50 ml nước lã, ly 2 rót 50 ml giấm ăn; nhìn ngang ly 1 phút, ghi ly nào có bọt; làm 3 lượt; kẻ bảng; viết 2 câu: ly nào sủi, và chuyện đó giống gì trong dạ dày con chim. Làm xong đổ bỏ, rửa tay, không nếm.',
          'At-home task (with an adult, wear goggles, use only vinegar, NEVER seal the cups): place 1 teaspoon dry cuttlebone crumbs (or clean clam shell crushed by an adult) into two clear cups; pour 50 mL plain water into cup 1 and 50 mL vinegar into cup 2; watch from the side for 1 min and note which fizzes; repeat 3 trials; make a table; write 2 sentences on which cup fizzes and how that matches a bird’s stomach. Pour out afterward, wash hands, never taste.')
      },
      review: {
        cards: [
          { id: 'c8mm-r1', front: q('Mai mực là bộ phận nào của con mực nang và chứa chất nào là chính?', 'What part of a cuttlefish is cuttlebone, and what is its main substance?'),
            back: q('Mai mực là miếng vỏ xốp nằm bên trong thân mực nang; hơn 90 phần trăm phần cứng là muối calcium carbonate (CaCO₃).', 'Cuttlebone is the porous internal shell of a cuttlefish; over 90 percent of its hard part is calcium carbonate (CaCO₃).') },
          { id: 'c8mm-r2', front: q('Chuyện gì xảy ra khi chim nuốt vụn mai mực vô dạ dày?', 'What happens when a bird swallows cuttlebone crumbs into its stomach?'),
            back: q('Hydrochloric acid (HCl) trong dạ dày phản ứng với CaCO₃ tạo CaCl₂ tan trong nước, nước và khí CO₂.', 'Stomach hydrochloric acid (HCl) reacts with CaCO₃ to form water-soluble CaCl₂, water, and CO₂ gas.') },
          { id: 'c8mm-r3', front: q('Vì sao con chim nuôi bằng hạt kê, hạt lúa lại cần thêm calcium từ mai mực?', 'Why do birds fed on millet and seeds need extra calcium from cuttlebone?'),
            back: q('Hạt kê, hạt lúa rất ít calcium; muối CaCl₂ tan đưa calcium vô máu giúp tạo xương và vỏ trứng.', 'Seeds hold very little calcium; soluble CaCl₂ delivers calcium into blood for bones and eggshells.') },
          { id: 'c8mm-r4', front: q('Vì sao cầm miếng mai mực lên thấy rất nhẹ dù phần lớn là muối cứng?', 'Why does a cuttlebone feel feather-light even though it is mostly hard salt?'),
            back: q('Vì khoảng 93 phần trăm thể tích miếng mai mực là vô số ngăn rỗng li ti bên trong.', 'Because roughly 93 percent of cuttlebone’s volume consists of tiny hollow chambers.') },
          { id: 'c8mm-r5', front: q('Cần nhớ quy tắc an toàn nào khi làm thí nghiệm với giấm và khi chất tẩy văng vô mắt?', 'What safety rule applies to vinegar tests and if cleaner splashes in the eye?'),
            back: q('Chỉ thử với giấm, có người lớn. Không đụng chai tẩy rửa. Văng vô mắt: rửa nước sạch 15 phút, gọi người lớn; đau nhiều: gọi 115 hoặc 113.', 'Test only with vinegar and an adult. Never touch cleaners. Eye splash: rinse 15 min, call an adult; severe pain: call 115 or 113.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
