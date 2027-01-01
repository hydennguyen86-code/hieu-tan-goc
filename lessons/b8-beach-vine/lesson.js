/* Lesson: b8-beach-vine — Rau muống biển: cát bỏng, gió mặn, sao dây vẫn bò xanh rì? /
 * The beach vine: how does it stay green on hot, salty sand?
 * Mở rộng KHTN 8 — Sinh học: Sinh vật và môi trường, Nhân tố sinh thái, Hệ sinh thái.
 *
 * Nguồn tham khảo (đọc ngày 2026-12-31; các mục ghi [trích] chỉ đọc đoạn trích đã kiểm chứng;
 * các liên kết ngoài không thuộc YouTube bị bộ lọc URL chặn nên chỉ ghi tên/miền tài liệu):
 * - University of Florida IFAS EP587 (ask.ifas.ufl.edu/publication/EP587/pdf) [trích]:
 *   dây bò hơn 100 feet (hơn 30 m); mắt cách nhau 3 tới 7 inch, hay mọc rễ ở mắt;
 *   chịu nắng gắt, gió muối; ngập nước mặn thì phần trên chết, ngập lâu có thể chết cả cây.
 * - Miryeganeh 2014 (pmc.ncbi.nlm.nih.gov/articles/PMC3995641/) [trích]:
 *   hạt nổi trên nước biển hơn 90 ngày; cây gặp ở khắp bờ biển nhiệt đới.
 * - AN TOÀN: Devall 1992 (journals.flvc.org/jcr/article/view/78723) [trích]:
 *   lá và hạt có chất độc giúp cây chống con vật ăn lá; cây phủ thành thảm giữ cát không trôi.
 * - Tuổi Trẻ (tuoitre.vn/quang-tri-trong-muong-bien-chong-bien-xam-thuc-582485.htm) [trích]:
 *   xã Triệu Lăng, Quảng Trị trồng muống biển dọc đê giữ cát; bò tới đâu rễ mọc tới đó; hạt trôi theo nước biển.
 * - Video tham khảo (kiểm 2027-01-01):
 *   + VTV Đà Nẵng, https://www.youtube.com/watch?v=WkMW3UALals [đọc trọn lời thoại, tiếng Việt]
 *   + UF Brevard County Extension, https://www.youtube.com/watch?v=B3SuA3YuVnY [đọc trọn lời thoại, tiếng Anh]
 *
 * Ghi chú: các tình huống thí nghiệm, số liệu trong câu hỏi (c1, c2, p3, p4, p6, a1, a2) và trò 1 đều là giả sử phục vụ luyện tập.
 */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card, D = KL.widgets['b8-beach-vine/lab'].model.draw;
  var path = D.path, rect = D.rect, dot = D.dot, oval = D.oval;
  var sandBand = D.sandBand, goatLeaf = D.goatLeaf, flower = D.flower;
  var roots = D.roots, vine = D.vine, wind = D.wind;

  var INK = '#0f172a', BLUE = '#1d4ed8', SEA = '#38bdf8', GREEN = '#15803d',
    VINE = '#16a34a', SAND = '#fde68a', SANDDK = '#d97706', BROWN = '#92400e',
    RED = '#dc2626', SLATE = '#64748b', LINE = '#334155';

  function nbVi(s) {
    return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')
      .replace(/(\d) (m|cm|giờ|ngày|tuần|tháng|mắt|ô|khúc|cái|lần|câu|khay)(?![a-zà-ỹ²³])/g, '$1\u00a0$2');
  }
  function nbEn(s) {
    return s.replace(/(\d) (m|cm|h|hours?|days?|weeks?|months?|nodes?|plots?|cuttings?|times?|cases?|trays?)(?![a-z²³])/g, '$1\u00a0$2');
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
    rect(14, 14, 218, 160, '#eff6ff', BLUE, 2, 10) +
    rect(22, 128, 74, 38, SEA, BLUE, 1.2, 4) +
    sandBand(84, 114, 140, 52) +
    dot(48, 44, 13, '#facc15', SANDDK, 1.8) + wind(84, 48, 84) +
    vine(102, 214, 116, { nodes: 3 }) +
    rect(246, 32, 138, 124, '#f8fafc', SLATE, 2, 12, ' stroke-dasharray="6 4"') +
    same(315, 106, '?', RED, 40) +
    lab(200, 210, 'sao dây vẫn bò xanh rì?', 'how does it stay green?', GREEN),
    246
  );

  var figAdapt = card(
    rect(14, 14, 372, 142, '#fefce8', SANDDK, 2, 10) +
    dot(52, 44, 12, '#facc15', SANDDK, 1.6) + wind(86, 42, 110) +
    sandBand(24, 110, 352, 38) + vine(44, 356, 110, { nodes: 5 }) +
    lab(200, 192, 'lá dày, thân sát cát, rễ mắt', 'thick leaf, low stem, roots', GREEN),
    226
  );

  var figDune = card(
    rect(14, 14, 372, 142, '#eff6ff', BLUE, 2, 10) +
    wind(38, 52, 92) +
    path('M24,146 L24,126 Q130,126 196,96 Q262,126 376,126 L376,146 Z', SANDDK, 1.8, SAND) +
    vine(108, 286, 106, { nodes: 4 }) +
    dot(76, 86, 2.6, SANDDK) + dot(96, 94, 2.6, SANDDK) + dot(116, 100, 2.6, SANDDK) +
    lab(200, 192, 'cản gió giữ cát thành gò', 'slows wind, builds sand dune', BROWN),
    226
  );

  var figRealNum = card(
    lab(200, 26, 'Hai con số thật', 'Two real numbers', INK) +
    rect(4, 62, 392, 58, '#f0fdf4', GREEN, 2, 10) +
    lab(200, 86, 'Một dây bò dài hơn 30 m', 'One runner exceeds 30 m', GREEN) +
    rect(4, 132, 392, 58, '#eff6ff', BLUE, 2, 10) +
    lab(200, 154, 'Hạt nổi biển hơn 90 ngày', 'Seeds float over 90 days', BLUE),
    208
  );

  var figSummary = card(
    rect(16, 18, 168, 108, '#fefce8', SANDDK, 2, 10) +
    sandBand(24, 92, 152, 26) + vine(36, 164, 92, { nodes: 3 }) +
    rect(216, 18, 168, 108, '#eff6ff', BLUE, 2, 10) +
    path('M224,118 L224,102 Q300,72 376,102 L376,118 Z', SANDDK, 1.5, SAND) +
    vine(248, 352, 92, { nodes: 3, noFlower: true }) +
    path('M200,140 V266', '#cbd5e1', 2) +
    lab(102, 168, 'lá dày bò sát', 'low vine mat', GREEN) +
    lab(298, 168, 'ôm cát tạo gò', 'traps sand', BROWN) +
    lab(102, 228, 'tiên phong', 'pioneer', BLUE) +
    lab(298, 228, 'không hái ăn', 'do not eat', RED),
    274
  );

  var figC1 = card(
    rect(16, 20, 214, 146, '#f8fafc', LINE, 2, 10) +
    sandBand(24, 118, 198, 40) +
    vine(34, 82, 118, { nodes: 1, noFlower: true }) +
    vine(100, 148, 118, { nodes: 1, noFlower: true }) +
    vine(166, 214, 118, { nodes: 1, noFlower: true }) +
    rect(246, 36, 136, 114, '#f8fafc', SLATE, 2, 12, ' stroke-dasharray="6 4"') +
    same(314, 106, '?', RED, 38) +
    lab(200, 206, 'sao cả 3 khúc đều sống?', 'why do all 3 pieces grow?', GREEN),
    246
  );

  var figC2 = card(
    rect(16, 20, 214, 146, '#f8fafc', LINE, 2, 10) +
    sandBand(24, 118, 198, 40) +
    /* 4 ô xen kẽ có dây và trống có cọc đo */
    rect(34, 82, 40, 36, '#dcfce7', GREEN, 1.4, 4) + path('M54,72 V118', BROWN, 2) +
    rect(82, 82, 40, 36, '#fef9c3', SANDDK, 1.4, 4) + path('M102,72 V118', BROWN, 2) +
    rect(130, 82, 40, 36, '#dcfce7', GREEN, 1.4, 4) + path('M150,72 V118', BROWN, 2) +
    rect(178, 82, 40, 36, '#fef9c3', SANDDK, 1.4, 4) + path('M198,72 V118', BROWN, 2) +
    rect(246, 36, 136, 114, '#f8fafc', SLATE, 2, 12, ' stroke-dasharray="6 4"') +
    same(314, 106, '?', RED, 38) +
    lab(200, 206, 'kiểm giữ cát sao chắc?', 'how test sand holding?', BLUE),
    246
  );

  var figP1 = card(
    rect(16, 20, 214, 146, '#ffffff', LINE, 2, 10) +
    rect(40, 56, 66, 72, '#f8fafc', LINE, 1.8, 6) +
    rect(134, 56, 66, 72, '#f8fafc', LINE, 1.8, 6) +
    rect(246, 36, 136, 114, '#f8fafc', SLATE, 2, 12, ' stroke-dasharray="6 4"') +
    same(314, 106, '?', RED, 38) +
    lab(200, 206, 'cây nào hợp nơi khô nóng?', 'which fits hot dry places?', BLUE),
    246
  );

  var figP2 = card(
    rect(16, 20, 214, 146, '#f8fafc', LINE, 2, 10) +
    sandBand(24, 118, 198, 40) + vine(40, 196, 118, { nodes: 3 }) +
    rect(100, 42, 42, 34, SEA, BLUE, 1.8, 6) + path('M114,80 L110,96 M128,80 L124,96', BLUE, 2.2) +
    rect(246, 36, 136, 114, '#f8fafc', SLATE, 2, 12, ' stroke-dasharray="6 4"') +
    same(314, 106, '?', RED, 38) +
    lab(200, 206, 'bạn Nam nhầm ở đâu?', 'where is Nam wrong?', RED),
    246
  );

  var figP3 = card(
    rect(16, 20, 214, 146, '#eff6ff', BLUE, 2, 10) +
    wind(38, 48, 120) + sandBand(24, 124, 198, 34) +
    /* Bãi cát trống không còn dây, chỉ có dù bãi biển */
    path('M162,124 V74 M134,74 Q162,56 190,74 Z', RED, 2, '#fecaca') +
    rect(246, 36, 136, 114, '#f8fafc', SLATE, 2, 12, ' stroke-dasharray="6 4"') +
    same(314, 106, '?', RED, 38) +
    lab(200, 206, 'cào sạch dây thì sao?', 'what if vines are cleared?', RED),
    246
  );

  var figP4 = card(
    rect(8, 14, 186, 64, '#f0fdf4', GREEN, 2, 10, ' class="p4-tile"') +
    lab(101, 38, 'dài 24 m', 'long 24 m', GREEN) +
    rect(206, 14, 186, 64, '#eff6ff', BLUE, 2, 10, ' class="p4-tile"') +
    lab(299, 38, '12 cm / mắt', '12 cm / node', BLUE) +
    rect(8, 88, 186, 64, '#fff7ed', BROWN, 2, 10, ' class="p4-tile"') +
    lab(101, 112, '75% ra rễ', '75% rooted', BROWN) +
    rect(206, 88, 186, 64, '#f8fafc', SLATE, 2, 10, ' stroke-dasharray="6 4"') +
    same(299, 130, '?', RED, 30) +
    lab(200, 198, 'mấy mắt đã mọc rễ?', 'how many rooted nodes?', RED),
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
      ['A', '9', '7'],
      ['B', '3', '0'],
      ['C', '8', '1'],
      ['D', '5', '4']
    ];
    var s = lab(48, 28, 'Chỗ', 'Site', INK) +
      lab(168, 28, 'Giờ nắng', 'Sun hrs', SANDDK) +
      lab(324, 28, 'Ngập mặn', 'Salt days', BLUE) +
      path('M4,62 H396', SLATE, 2);
    rows.forEach(function (r, i) {
      var y0 = 68 + 62 * i;
      s += rect(4, y0, 392, 58, '#ffffff', '#94a3b8', 1.4, 6,
        ' class="trow" data-site="' + r[0] + '" data-sun="' + r[1] + '" data-salt="' + r[2] + '"') +
        same(48, y0 + 37, r[0], INK) +
        same(168, y0 + 37, r[1], INK) +
        same(324, y0 + 37, r[2], INK);
    });
    return card(s + lab(200, 340, 'chỗ nào đạt cả hai chuẩn?', 'which site meets both?', BLUE), 380);
  })();

  var figA1 = card(
    rect(16, 20, 102, 146, '#f0fdf4', GREEN, 2, 10) + sandBand(22, 118, 90, 40) + vine(28, 106, 118, { nodes: 3 }) +
    rect(128, 20, 102, 146, '#f8fafc', LINE, 2, 10) + sandBand(134, 118, 90, 40) +
    path('M179,68 V152', '#94a3b8', 10) + vine(138, 166, 118, { nodes: 1, noFlower: true }) +
    rect(246, 36, 136, 114, '#f8fafc', SLATE, 2, 12, ' stroke-dasharray="6 4"') +
    same(314, 106, '?', RED, 38) +
    lab(200, 206, 'nghi gì và kiểm sao?', 'suspect what and test how?', BLUE),
    246
  );

  var figA2 = card(
    rect(16, 20, 102, 146, '#f8fafc', LINE, 2, 10) + sandBand(22, 108, 90, 50) +
    path('M36,122 H98', VINE, 3) + dot(56, 122, 3.5, GREEN) + dot(78, 122, 3.5, GREEN) +
    rect(128, 20, 102, 146, '#f8fafc', LINE, 2, 10) + sandBand(134, 118, 90, 40) +
    path('M148,116 H210', VINE, 3) + dot(168, 116, 3.5, GREEN) + dot(190, 116, 3.5, GREEN) +
    rect(246, 36, 136, 114, '#f8fafc', SLATE, 2, 12, ' stroke-dasharray="6 4"') +
    same(314, 106, '?', RED, 38) +
    lab(200, 206, 'so lấp cát với trên mặt?', 'buried vs surface: how fair?', BLUE),
    246
  );

  var figA3 = card(
    rect(20, 24, 210, 138, '#f8fafc', LINE, 2, 10) +
    /* Dải cát và dây muống trung tính hoàn toàn (không màu gợi đáp án) */
    rect(28, 112, 194, 42, '#e2e8f0', LINE, 1.6, 4) +
    path('M44,112 Q125,104 206,112', '#475569', 3) +
    dot(82, 110, 4, '#334155') + dot(126, 108, 4, '#334155') + dot(170, 110, 4, '#334155') +
    rect(246, 36, 136, 114, '#f8fafc', SLATE, 2, 12, ' stroke-dasharray="6 4"') +
    same(314, 106, '?', RED, 38) +
    lab(200, 198, 'con nói gì và làm gì?', 'what do you say and do?', INK),
    238
  );

  var altAdapt = q('Dây muống biển bò sát cát vàng dưới nắng và gió, có lá xanh hai thuỳ, hoa tím hồng và rễ nâu ở mắt.',
    'Beach vine creeps low on yellow sand under sun and wind, with two-lobed green leaves, purple-pink flower, and brown node roots.');
  var altDune = q('Gió thổi qua thảm dây muống biển làm hạt cát lắng xuống đọng thành gò cát cao dần.',
    'Wind slows over the beach vine mat, dropping sand grains that build up into a dune.');
  var altReal = q('Hai khung số thật: một dây muống biển bò dài hơn 30 m; hạt nổi trên nước biển hơn 90 ngày.',
    'Two real-number boxes: one beach vine runner exceeds 30 m; seeds float on seawater for over 90 days.');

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
    id: 'b8-beach-vine',
    version: 1,
    minutes: 30,
    summary: q('Bài mở rộng Sinh vật và môi trường: cát biển bỏng chân, gió mặn, sao dây muống biển vẫn bò xanh rì?',
      'An Ecology extension: on burning, salty beach sand, how does the beach vine creep along bright green?'),
    terms: [
      q('nhân tố sinh thái', 'ecological factor'),
      q('nhân tố vô sinh', 'abiotic factor'),
      q('nhân tố hữu sinh', 'biotic factor'),
      q('thích nghi', 'adaptation'),
      q('quần xã', 'community'),
      q('hệ sinh thái', 'ecosystem'),
      q('mắt (trên thân)', 'stem node'),
      q('rễ', 'root')
    ],
    videos: [
      { kind: 'video', lang: 'vi', source: 'VTV Đà Nẵng', verified: '2027-01-01',
        title: q('Trồng muống biển giữ bờ cát ở Phú Yên', 'Planting beach vines to hold the shore in Phu Yen (in Vietnamese)'),
        url: 'https://www.youtube.com/watch?v=WkMW3UALals' },
      { kind: 'video', lang: 'en', source: 'UF Brevard County Extension', verified: '2027-01-01',
        title: q('Cây giữ gò cát ven biển (tiếng Anh)', 'Coastal curiosities: dune plants'),
        url: 'https://www.youtube.com/watch?v=B3SuA3YuVnY' }
    ],
    steps: {
      hook: {
        scenario: q('Trưa nắng ra biển, cát nóng bỏng chân phải chạy nhanh. Vậy mà sát mép cát lại có đám dây xanh rì bò ngang dọc, hoa tím hồng như cái phễu. Chỗ có dây thì cát nhô thành gò, chỗ trống thì gió thổi cát bay rát chân.',
          'At midday on the beach, sand burns your feet, yet right near the edge bright green vines with purple-pink funnel flowers creep across. Where vines grow, sand piles into mounds; bare sand blows stinging against your ankles.'),
        prompt: q('Nắng gắt, cát nóng, gió mang bụi muối mà sao dây rau muống biển vẫn sống xanh rì trên bãi cát?',
          'In fierce sun, hot sand, and salty wind, how does the beach vine stay green across the beach?'),
        figure: { svg: figHook, alt: q('Bãi cát vàng cạnh biển xanh dưới nắng và gió, có dây muống biển xanh hoa tím hồng cạnh dấu hỏi.', 'Yellow sand beside blue sea under sun and wind, with green beach vine and purple flower beside a question mark.') },
        options: [
          { text: q('Rễ cây đâm thật sâu xuống tận lòng đất liền lấy nước ngọt ở khu dân cư xa bờ', 'Its roots tunnel deep underground all the way to inland freshwater wells') },
          { text: q('Lá dày ít mất nước, thân bò sát cát tránh gió, mỗi mắt mọc rễ bám chặt', 'Thick leaves save water, low stems resist wind, and node roots anchor in sand') },
          { text: q('Cát biển thực ra rất mát và giàu chất dinh dưỡng nên loài cây nào mọc cũng xanh tốt', 'Beach sand is actually cool and rich in nutrients so almost any plant thrives there') }
        ],
        answer: 1,
        reveal: q('Muống biển thích nghi rõ với bãi cát: lá dày mặt bóng ít mất nước và chịu bụi muối, thân bò sát cát tránh gió quật gãy, mỗi mắt mọc rễ bám chặt rồi cản gió giữ cát thành gò.',
          'Beach vines adapt well to sand: thick glossy leaves limit water loss and salt spray, low creeping stems resist wind, and rooted nodes anchor the runner and trap blowing sand.')
      },
      explore: {
        intro: q('Dây muống biển mẫu nhận 6 giờ nắng, mỗi tháng dài thêm 100 cm ở trò 1 là tình huống giả sử. Con chọn một câu, đoán trước rồi mới thấy kết quả. Mỗi câu chỉ tính lần đoán đầu.',
          'The sample beach vine getting 6 h of sun and growing 100 cm per month in game 1 is a supposed model. Pick a case, guess first, then see the result. Only your first guess counts.'),
        widget: 'b8-beach-vine/lab',
        tasks: [
          { id: 'b8vq-t1', auto: true, text: q('Mở Dây bò nhanh hay chậm? Đoán đúng ngay lần đầu ở 4 câu.', 'Open Faster or slower vine growth? Get 4 cases right on the first guess.') },
          { id: 'b8vq-t2', auto: true, text: q('Mở Phần nào làm việc này? Đoán đúng ngay lần đầu ở 4 câu.', 'Open Which part does this job? Get 4 cases right on the first guess.') },
          { id: 'b8vq-t3', auto: false, text: q('Tự trả lời rồi đánh dấu: ở trò 1, thay đổi nào làm dây bò nhanh hơn, chậm hơn hay vẫn thế?', 'Answer for yourself, then tick: in game 1, which changes grow faster, slower, or the same?') }
        ]
      },
      why: {
        blocks: [
          {
            type: 'chain',
            title: q('Cách muống biển thích nghi trên bãi cát', 'How the beach vine adapts to beach sand'),
            items: [
              { svg: figAdapt, alt: altAdapt,
                text: q('Bãi cát có nhiều **nhân tố vô sinh** khắc nghiệt: nắng gắt, cát nóng, ít nước ngọt và gió bụi muối.', 'Beach sand brings harsh **abiotic factors**: fierce sun, hot sand, scarce fresh water, and salt spray.') },
              { svg: figAdapt, alt: altAdapt,
                text: q('Muống biển **thích nghi** nhờ lá dày mặt bóng ít mất nước và chịu bụi muối biển.', 'The beach vine shows **adaptation** with thick glossy leaves that slow water loss and handle salt spray.') },
              { svg: figAdapt, alt: altAdapt,
                text: q('Thân bò sát mặt cát nên gió khó quật gãy; mỗi **mắt (trên thân)** có thể mọc ra **rễ** bám cát.', 'Creeping stems hug the sand against wind; each **stem node** can grow **roots** to anchor down.') }
            ]
          },
          { type: 'callout', kind: 'myth', text: q('Muống biển là rau muống ăn mọc lạc ra biển? Không: cùng họ nhưng là loài khác, không dùng làm rau ăn.', 'Is beach vine just wild edible water spinach? No: same family, different species, and not a food vegetable.') },
          {
            type: 'check',
            question: mc('b8vq-c1', 'explain',
              q('Giả sử sóng lớn đánh đứt một dây muống biển thành 3 khúc nằm rời nhau trên cát; 1 tháng sau cả 3 khúc đều ra lá non. Vì sao?',
                'Suppose heavy waves snap one beach vine into 3 separate pieces on the sand; 1 month later all 3 sprout fresh leaves. Why?'),
              [
                [q('Cả 3 khúc vẫn còn đường rễ nối ngầm với nhau ở sâu dưới lớp cát thông qua gốc chính ban đầu', 'All 3 pieces stay secretly linked deep below the sand to the original main rootstock'),
                  q('Sóng đã đánh đứt rời hẳn 3 khúc ra; chúng có còn nối với gốc chính không?', 'Waves snapped the 3 pieces completely apart—are they still linked to the main root?')],
                [q('Mỗi lần triều lên nước biển mặn tràn qua đem theo chất dinh dưỡng nuôi sống 3 khúc dây rời', 'Each high tide washes salty seawater over the 3 pieces and feeds them nutrients'),
                  q('Nước triều tràn qua cả bãi. Vậy riêng trên mỗi khúc dây có gì giúp nó sống tiếp?', 'The tide washes over the whole beach. So what does each piece itself have that keeps it alive?')],
                [q('Khúc nào cũng có mắt đã mọc rễ riêng nên tự hút nước nuôi mình được', 'Each broken piece already has rooted nodes of its own to take in water and grow leaves'),
                  q('Nhờ mỗi mắt trên dây tự mọc rễ bám cát nên từng khúc đứt rời vẫn tự hút nước nuôi mình được.', 'Because nodes along the stem grow their own roots, each separated piece can survive independently.'), true],
                [q('Bên trong mỗi khúc dây có sẵn nhiều hạt giống nên sau 1 tháng hạt tự nảy mầm thành cây mới', 'Each broken stem piece holds hidden seeds inside that sprout into new plants in 1 month'),
                  q('Hạt nằm ở quả sau khi ra hoa hay nằm sẵn bên trong từng khúc thân dây?', 'Do seeds form inside fruit after flowering, or sit inside every stem piece?')]
              ],
              q('Mỗi mắt trên thân muống biển đều có thể mọc rễ bám xuống cát. Khi dây đứt thành 3 khúc rời, khúc nào có mắt đã mọc rễ riêng đều tự lấy nước nuôi mình và ra lá non.',
                'Each node along the stem can sprout roots into sand. When waves break a runner into 3 pieces, every piece with rooted nodes takes in water on its own.'),
              { svg: figC1, alt: q('Ba khúc dây muống biển nằm rời nhau trên cát vàng, mỗi khúc có mắt, rễ và lá non cạnh dấu hỏi.', 'Three separated beach vine pieces on yellow sand, each with nodes, roots, and leaves beside a question mark.') })
          },
          {
            type: 'chain',
            title: q('Cây tiên phong giữ cát và hai con số thật', 'Pioneer sand-holder and two real numbers'),
            items: [
              { svg: figDune, alt: altDune,
                text: q('Thảm dây lá làm gió sát cát chậm lại, hạt cát rơi xuống đọng thành gò cao dần.', 'The vine mat slows wind near the ground so blowing sand settles into rising dunes.') },
              { svg: figDune, alt: altDune,
                text: q('Muống biển là cây tiên phong: nó tới giữ cát trước rồi cỏ, cây bụi và **quần xã** khác mọc theo.', 'As a pioneer plant, beach vine stabilizes sand first so grasses, shrubs, and a wider **community** follow.') },
              { svg: figRealNum, alt: altReal,
                text: q('Theo Đại học Florida, một dây muống biển có thể bò dài hơn 30 m.', 'According to the University of Florida, a single beach vine runner can exceed 30 m.') },
              { svg: figRealNum, alt: altReal,
                text: q('Hạt nhẹ, nổi trên nước biển hơn 90 ngày để trôi tới lập **hệ sinh thái** ở bãi khác.', 'Its buoyant seeds float on seawater over 90 days, reaching new beaches to start an **ecosystem**.') }
            ]
          },
          { type: 'callout', kind: 'myth', text: q('Cát biển nóng và mặn nên chẳng có gì sống được? Không: có cây tiên phong, rồi côn trùng, cua nhỏ và cây khác tới.', 'Can nothing live on hot salty beach sand? No: pioneer vines settle first, then insects, small crabs, and other plants follow.') },
          {
            type: 'check',
            question: mc('b8vq-c2', 'real-world',
              q('Giả sử nhóm khoa học muốn biết muống biển có giữ cát lại thật không. Cách đo nào chắc nhất?',
                'Suppose scientists want to check whether beach vines really hold sand in place. Which study is clearest?'),
              [
                [q('Cùng bãi, 5 ô có dây và 5 ô trống xen kẽ, cắm cọc thước đo độ cao cát mỗi tuần suốt 3 tháng', 'Same beach, 5 vine and 5 bare plots alternating, stake-measure sand height weekly for 3 months'),
                  q('Đo xen kẽ 5 ô có dây và 5 ô trống cùng cỡ trên cùng bãi mỗi tuần suốt 3 tháng mới chắc.', 'Comparing 5 vine and 5 bare plots side by side on the same beach weekly for 3 months isolates the vines.'), true],
                [q('Đo 1 ô có dây muống biển ở bãi biển tỉnh này rồi so với 1 ô cát trống ở bãi biển tỉnh khác', 'Measure 1 vine plot on one province’s beach and compare it with 1 bare plot on another beach'),
                  q('Hai bãi khác nhau có gió sóng và lượng cát khác nhau; sao biết giữ cát là nhờ dây muống biển?', 'Two different beaches have different wind and waves—does that isolate the beach vine?')],
                [q('Đi hỏi các cô chú bán hàng quanh bãi xem bãi nào thấy cát nhiều hơn rồi ghi lại thành kết quả', 'Ask local shopkeepers around the beach which spot looks sandier and record their impressions'),
                  q('Lời kể cảm tính có thay thế được số đo độ cao cát bằng thước theo thời gian không?', 'Can casual impressions replace repeated ruler measurements of sand height?')],
                [q('Chỉ cắm cọc đo 5 ô có dây muống biển đúng 1 lần trong một buổi sáng mà không đo ô cát trống', 'Stake and measure only 5 vine plots just 1 time in one morning without checking any bare plots'),
                  q('Không có ô cát trống để đối chiếu và chỉ đo 1 lần thì có thấy cát thay đổi theo gió không?', 'Without bare control plots or repeat checks over time, can you tell if vines held sand?')]
              ],
              q('Chọn 5 ô có dây và 5 ô trống cùng cỡ xen kẽ trên cùng một bãi, cắm cọc thước đo độ cao cát mỗi tuần suốt 3 tháng giúp loại trừ khác biệt gió sóng giữa các bãi.',
                'Alternating 5 vine and 5 bare plots of equal size on one beach and measuring sand height weekly for 3 months controls for beach-to-beach wind and wave differences.'),
              { svg: figC2, alt: q('Các ô có dây xanh và ô cát trống xen kẽ trên cùng bãi biển, mỗi ô cắm một cọc đo cạnh dấu hỏi.', 'Alternating green vine plots and bare sand plots on one beach, each with a measuring stake beside a question mark.') })
          },
          { type: 'callout', kind: 'warning', text: q('Không hái, không nếm muống biển: lá và hạt có chất độc. Cát trưa rất nóng, nhớ mang dép và đi biển cùng người lớn.',
            'Do not pick or taste beach vine: leaves and seeds contain toxins. Midday sand burns—wear sandals and stay with adults.') }
        ]
      },
      summary: {
        figure: { svg: figSummary, alt: q('Tóm tắt: lá dày thân bò, giữ cát thành gò, cây tiên phong, không hái ăn.', 'Summary: thick leaf stem, holds sand dune, pioneer plant, do not eat.') },
        keyPoints: [
          { svg: figAdapt, alt: altAdapt, text: q('Lá dày, thân bò sát cát, mắt mọc rễ giúp thích nghi.', 'Thick leaves, low stems, and node roots help it adapt.') },
          { svg: figDune, alt: altDune, text: q('Thảm dây cản gió, giữ cát thành gò cho cây khác tới.', 'Vine mats slow wind and build dunes for other plants.') },
          { svg: figRealNum, alt: altReal, text: q('Dây bò dài hơn 30 m; hạt nổi biển hơn 90 ngày.', 'Runners exceed 30 m; seeds float on sea over 90 days.') },
          { svg: figHook, alt: q('Không hái, không nếm muống biển vì có chất độc.', 'Never pick or taste beach vine because it is toxic.'), text: q('Không hái hay nếm muống biển; ra biển nhớ mang dép.', 'Never pick or taste beach vine; wear sandals on hot sand.') }
        ],
        links: [
          { lesson: 'b8-ecosystem', note: q('Nối với bài Hệ sinh thái: cây tiên phong mở đường cho quần xã bãi cát.', 'Links to Ecosystem: pioneer plants pave the way for a beach community.') },
          { lesson: 'b8-ecological-factors', note: q('Nối với bài Nhân tố sinh thái: nắng, gió mặn, cát nóng là nhân tố vô sinh.', 'Links to Ecological factors: sun, salty wind, and hot sand are abiotic factors.') }
        ]
      },
      practice: {
        questions: [
          mc('b8vq-p1', 'connect',
            q('Nối với bài Nhân tố sinh thái: đặc điểm nào dưới đây cũng giúp cây sống được ở nơi khô nóng?',
              'Link to Ecological factors: which trait below also helps a plant survive in a hot, dry place?'),
            [
              [q('Lá sen bản to, tròn và nổi trải rộng trên mặt nước ao hồ lặng sóng', 'Broad, round lotus leaves floating flat across calm pond water'),
                q('Lá bản to nổi trên mặt ao là thích nghi với môi trường nước hay nơi khô nóng?', 'Broad floating leaves suit watery ponds—do they save water in hot, dry places?')],
              [q('Thân xương rồng mọng nước trữ ẩm cùng lá biến thành gai nhỏ giúp giảm mất nước', 'Succulent cactus stems storing water with leaves shaped as spines'),
                q('Xương rồng trữ nước trong thân mọng và thu nhỏ lá thành gai để giảm thoát hơi nước giống muống biển giữ nước.', 'Cacti store water in fleshy stems and shrink leaves into spines to cut water loss in hot dry air.'), true],
              [q('Dây bầu có nhiều tua cuốn mảnh quấn chặt vào giàn tre để vươn lên cao', 'Gourd vines growing slender tendrils that wrap around bamboo trellises'),
                q('Tua cuốn leo giàn giúp cây vươn đón ánh sáng hay chống khô nóng thiếu nước?', 'Climbing tendrils help vines reach sunlight—do they prevent water loss in dry heat?')],
              [q('Hoa quỳnh cánh trắng lớn chỉ nở vào ban đêm và toả mùi thơm nhẹ', 'Large white night-blooming flowers that open after dark with a gentle scent'),
                q('Hoa nở ban đêm liên quan tới việc thụ phấn buổi tối hay giảm mất nước của lá thân?', 'Night blooming helps night pollination—does it store water or cut leaf water loss?')]
            ],
            q('Thân xương rồng mọng nước và lá biến thành gai giúp trữ nước và hạn chế thoát hơi nước ở nơi khô nóng, cùng nhóm thích nghi giữ nước với lá dày của muống biển.',
              'Succulent cactus stems and spine-like leaves store water and cut water loss in dry heat, matching the water-saving role of thick beach-vine leaves.'),
            { svg: figP1, alt: q('Hai khung trung tính tượng trưng các đặc điểm thích nghi khác nhau của thực vật cạnh dấu hỏi.', 'Two neutral boxes representing different plant adaptations beside a question mark.') }),
          mc('b8vq-p2', 'find-error',
            q('Bạn Nam nói: “Muống biển sống ngoài bãi là nhờ rễ uống nước biển, nên đem về nhà cứ tưới nước biển thật nhiều.” Bạn Nam nhầm ở đâu?',
              'Nam says: “Beach vines live on the shore by drinking seawater, so at home just water them with lots of seawater.” Where is Nam wrong?'),
            [
              [q('Nhầm vì muống biển hút nước qua mặt lá, nên phải phun nước biển lên lá, đừng tưới gốc', 'Wrong because it drinks through its leaves, so spray seawater there and not on the roots'),
                q('Lá dày mặt bóng là để hút nước vô hay để bớt mất nước?', 'Are thick glossy leaves for taking water in, or for losing less of it?')],
              [q('Nhầm vì rễ tự lọc hết muối, nên chỉ cần tưới ít nước biển mỗi ngày là đủ sống', 'Wrong because roots filter out all salt, so a little seawater daily is enough'),
                q('Ngoài nước biển, bãi cát còn nhận nước từ đâu nữa?', 'Besides the sea, where else does a sandy beach get water from?')],
              [q('Nhầm vì đất ở nhà không mặn, nên phải trộn thêm thật nhiều muối vô đất mới trồng được', 'Wrong because home soil is not salty, so lots of salt must be mixed in first'),
                q('Cây cần muối mới sống được, hay chỉ là chịu được muối?', 'Does the plant need salt to live, or does it only put up with it?')],
              [q('Nhầm vì cây chịu bụi muối nhưng cần nước mưa ngấm trong cát; ngập nước mặn lâu dây sẽ chết', 'Wrong: it tolerates salt spray yet needs rainwater in sand; long saltwater flooding kills it'),
                q('Muống biển chịu được bụi muối nhưng rễ vẫn hút nước ngọt từ mưa ngấm trong cát; tưới ngập nước mặn lâu dây sẽ chết.', 'It handles salt spray yet roots use rainwater in sand; soaking it in saltwater kills the vine.'), true]
            ],
            q('Muống biển chịu được bụi muối tạt từ gió nhưng vẫn cần nước mưa ngọt ngấm trong cát. Nếu tưới hoặc ngập nước mặn lâu ngày, phần trên rồi cả dây sẽ chết.',
              'Beach vines tolerate salty wind spray yet still rely on freshwater rain soaked into sand. Prolonged saltwater flooding kills the shoots and eventually the whole plant.'),
            { svg: figP2, alt: q('Dây muống biển trên cát dưới bình tưới nước biển xanh cạnh khung dấu hỏi.', 'Beach vine on sand beneath a blue container pouring seawater beside a question mark.') }),
          mc('b8vq-p3', 'what-if',
            q('Giả sử khu du lịch cào sạch hết muống biển để bãi trống trơn đặt ghế dù. Qua mấy mùa gió dễ thấy gì?',
              'Suppose a resort clears all beach vines to leave bare sand for beach chairs. After several windy seasons, what is likely to happen?'),
            [
              [q('Gió thổi cát bay mất nhiều hơn, gò cát thấp dần xuống và sóng lớn dễ tràn vô sâu hơn nữa', 'More sand blows away, dunes flatten lower, and big waves wash farther inland'),
                q('Mất thảm dây cản gió và rễ ôm cát thì cát dễ bị gió thổi bay, gò thấp xuống và sóng dễ tràn vô hơn.', 'Without vines slowing wind and roots binding sand, dunes erode lower and storm waves reach farther.'), true],
              [q('Gò cát tự đắp cao nhanh hơn nữa vì không còn dây và lá chắn bớt hướng gió biển thổi vô', 'Sand dunes pile even higher faster because vines and leaves no longer block incoming sea wind'),
                q('Gió thổi mạnh không bị cản thì làm hạt cát lắng đọng lại hay thổi bay cát đi?', 'Does unobstructed strong wind drop sand in place or blow it away?')],
              [q('Cỏ dại và cây bụi khác sẽ mọc dày đặc hơn hẳn trên mặt cát trống nhờ có nhiều chỗ nắng', 'Wild grasses and shrubs sprout far thicker on bare sand because they get more sunny space'),
                q('Cát trống cứ bị gió thổi dời chỗ thì hạt cỏ có dễ bám lại mà mọc không?', 'If bare sand keeps shifting in the wind, can grass seeds easily settle and grow?')],
              [q('Bãi cát vẫn y như cũ vì hạt cát nặng, gió biển không thổi đi được bao nhiêu', 'The beach stays the same because sand grains are too heavy for sea wind to move'),
                q('Trong cảnh đầu bài, ở chỗ không có dây thì gió làm gì với cát?', 'In the opening scene, what did the wind do to sand where no vines grew?')]
            ],
            q('Không còn thảm dây cản gió và mạng rễ ôm giữ hạt cát, gió mùa sẽ thổi mất nhiều cát hơn làm gò cát thấp dần, mất lá chắn tự nhiên nên sóng lớn dễ tràn sâu vô bờ.',
              'Without the vine mat slowing wind and roots binding sand, windy seasons blow sand away, flatten the dunes, and let large waves wash farther inland.'),
            { svg: figP3, alt: q('Bãi cát trống trơn chỉ có cây dù đỏ dưới làn gió xám thổi mạnh cạnh dấu hỏi.', 'Bare beach sand with only a red beach umbrella under strong grey wind beside a question mark.') }),
          {
            id: 'b8vq-p4', type: 'numeric', kind: 'compute',
            prompt: q('Giả sử một dây muống biển dài 24 m, cứ 12 cm có 1 mắt, và 75% số mắt đã mọc rễ. Dây có bao nhiêu mắt đã mọc rễ?',
              'Suppose a beach vine runner is 24 m long, has 1 node every 12 cm, and 75% of its nodes have roots. How many nodes have roots?'),
            figure: { svg: figP4, alt: q('Ba ô số liệu: dây dài 24 m, mỗi mắt cách 12 cm, 75% đã ra rễ và ô dấu hỏi số mắt mọc rễ.', 'Three tiles: length 24 m, 12 cm per node, 75% rooted, plus a question mark for rooted nodes.') },
            answer: 150, tolerance: 0, unit: q('mắt', 'nodes'),
            commonErrors: [
              { value: 200, feedback: q('Số này là số mắt của cả dây. Đề hỏi hết các mắt hay chỉ một phần?', 'That counts every node on the vine. Does the question ask for all of them or only some?') },
              { value: 50, feedback: q('Số này là các mắt chưa mọc rễ. Con đọc lại xem đề hỏi nhóm nào?', 'That is the nodes without roots. Read again: which group does the question ask about?') },
              { value: 1.5, feedback: q('Chiều dài dây và khoảng cách giữa hai mắt đang dùng cùng đơn vị chưa?', 'Are the vine length and the node spacing in the same unit yet?') }
            ],
            wrongFeedback: q('Chưa đúng. Hai số đo chiều dài trong đề đã cùng đơn vị chưa, và đề hỏi mọi mắt hay chỉ một phần?', 'Not yet. Are both lengths in the same unit, and does it ask for all nodes or only some?'),
            hint: q('Con thử tìm xem cả dây có mấy mắt trước. Rồi con số 75% dùng vô chỗ nào?', 'First find how many nodes the whole vine has. Then where does the 75% come in?'),
            explain: q('Đổi 24 m = 2 400 cm. Tổng số mắt: 2 400 : 12 = 200 mắt. Số mắt đã mọc rễ: 200 × 75% = 150 mắt.',
              'Convert 24 m = 2,400 cm. Total nodes: 2,400 / 12 = 200 nodes. Rooted nodes: 200 × 75% = 150 nodes.')
          },
          {
            id: 'b8vq-p5', type: 'order', kind: 'explain',
            prompt: q('Sắp xếp 5 chặng hình thành một gò cát có cây ven biển theo đúng thứ tự xảy ra.',
              'Put these 5 stages of a vegetated coastal sand dune in the right order.'),
            figure: { svg: figP5, alt: q('Năm ô số trống đánh số 1, 2, 3, 4, 5 nối với nhau bằng mũi tên.', 'Five empty numbered boxes 1, 2, 3, 4, 5 joined by arrows.') },
            items: [
              { text: q('Hạt theo sóng dạt lên bãi', 'Seeds wash ashore on the waves') },
              { text: q('Hạt nảy mầm trên cát ẩm', 'Seeds sprout on damp beach sand') },
              { text: q('Dây bò dài và mọc rễ ở các mắt', 'Runners creep out and root at nodes') },
              { text: q('Cát đọng quanh dây thành gò', 'Blowing sand settles into a dune') },
              { text: q('Cỏ và cây bụi khác tới mọc', 'Grasses and other shrubs move in') }
            ],
            wrongFeedback: q('Chưa đúng trình tự. Con tìm xem chặng nào phải xảy ra rồi thì chặng kia mới bắt đầu được?', 'Not the right order yet. Which stage must happen before another can begin?'),
            hint: q('Thử lấy từng cặp thẻ mà hỏi: việc nào là nguyên nhân, việc nào là kết quả?', 'Take the cards in pairs and ask: which one is the cause and which is the result?'),
            explain: q('Hạt theo sóng dạt lên bãi rồi nảy mầm trên cát ẩm; dây bò dài mọc rễ ở mắt giúp cát đọng thành gò, sau đó cỏ và cây bụi khác mới tới mọc.',
              'Seeds wash ashore and sprout on damp sand; creeping rooted runners trap sand into a dune, and then grasses and shrubs settle.')
          },
          mc('b8vq-p6', 'real-world',
            q('Bảng bốn chỗ trồng giả sử: nắng 3 tới 9 giờ, ngập 0 tới 7 ngày. Đội cần ít nhất 6 giờ nắng và ngập không quá 2 ngày mỗi tháng. Chọn chỗ nào?',
              'Four supposed sites: sun 3 to 9 h, saltwater flooding 0 to 7 days. Team needs at least 6 h sun and at most 2 flood days per month. Which site?'),
            [
              [q('Chỗ A, vì có tới 9 giờ nắng mỗi ngày là nhiều nắng nhất bảng cho dây bò', 'Site A, because 9 hours of daily sun is the brightest in the whole table'),
                q('Chỗ A nhiều nắng (9 giờ), nhưng ngập mặn 7 ngày mỗi tháng có đạt mức không quá 2 ngày không?', 'Site A has 9 h of sun, yet do 7 saltwater flood days stay at or below 2 days?')],
              [q('Chỗ B, vì có 0 ngày ngập nước mặn trong suốt cả tháng', 'Site B, because it has 0 days of saltwater flooding all month long'),
                q('Chỗ B không ngập mặn (0 ngày), nhưng chỉ 3 giờ nắng có đạt mức ít nhất 6 giờ không?', 'Site B has 0 flood days, yet do 3 h of sun reach at least 6 h?')],
              [q('Chỗ C, vì có 8 giờ nắng và chỉ ngập 1 ngày nên đạt cả hai mức', 'Site C, because 8 h of sun and 1 flood day meet both limits'),
                q('Chỗ C đạt cả hai mức: 8 giờ nắng là hơn 6 giờ, và ngập 1 ngày là chưa tới 2 ngày.', 'Site C meets both limits: 8 hours of sun is over 6, and 1 flood day is under 2.'), true],
              [q('Chỗ D, vì 5 giờ nắng và ngập 4 ngày nằm ở khoảng giữa của bảng', 'Site D, because 5 h of sun and 4 flood days sit in the middle'),
                q('So 5 với 6 giờ nắng và 4 với 2 ngày ngập: chỗ D có đạt yêu cầu cột nào không?', 'Compare 5 against 6 h and 4 against 2 days: does Site D pass either?')]
            ],
            q('Chỗ A ngập mặn quá nhiều (7 ngày), chỗ B quá thiếu nắng (3 giờ), chỗ D trượt cả hai (5 giờ; 4 ngày). Chỉ chỗ C (8 giờ; 1 ngày) đạt cả hai mức.',
              'Site A floods too often (7 days), Site B gets too little sun (3 h), and Site D misses both (5 h; 4 days). Only Site C (8 h; 1 day) passes both.'),
            { svg: figP6, alt: q('Bảng bốn chỗ trồng giả sử A, B, C, D với cột số giờ nắng mỗi ngày và số ngày ngập mặn mỗi tháng.', 'Table of four supposed planting sites A, B, C, D showing daily sun hours and monthly saltwater flood days.') })
        ]
      },
      apply: {
        intro: q('Hai tình huống giả sử về bảo vệ bãi muống biển và thí nghiệm giâm khúc dây ở trường, cùng một tình huống an toàn thực tế.',
          'Two supposed scenarios on protecting beach vines and a school stem-cutting test, plus one real-life safety moment.'),
        questions: [
          mc('b8vq-a1', 'real-world',
            q('Giả sử hai đoạn bãi trồng muống biển cùng ngày: đoạn trái phủ kín, đoạn phải trơ cát từng mảng, có lối đi xuống tắm chạy ngang. Nghi gì và kiểm sao?',
              'Suppose two beach stretches were planted the same day: left is lush, right has bare patches where a swim path crosses. Suspect what and test how?'),
            [
              [q('Nghi cát đoạn phải quá mặn; tưới thêm thật nhiều nước biển lên đoạn phải mỗi tuần trong 4 tháng rồi xem lại', 'Suspect salty sand on the right; pour extra seawater over the right stretch weekly for 4 months to check'),
                q('Hai đoạn bãi cùng gặp gió biển như nhau. Vậy chỗ khác nhau giữa hai đoạn là gì?', 'Both stretches get the same sea wind. So what is different between them?')],
              [q('Nghi giống cây đoạn phải yếu; nhổ hết cây ở đoạn trái đem trồng qua đoạn phải, 4 tháng sau coi lại', 'Suspect weak plants on the right; uproot vines from the left to replant right, then check after 4 months'),
                q('Hai đoạn trồng cùng ngày. Nhổ hết đoạn trái đi rồi thì còn gì để so nữa không?', 'Both were planted the same day. If you uproot the left stretch, what is left to compare with?')],
              [q('Nghi đoạn phải thiếu nắng; chỉ đứng chụp 1 tấm hình vào buổi trưa rồi kết luận mà không theo dõi thêm 4 tháng', 'Suspect shade on the right; take just 1 midday photo and decide without tracking over 4 months'),
                q('Hai đoạn nằm sát nhau thì nắng có khác nhiều không? Một tấm hình đã đủ chắc chưa?', 'Side by side, would their sunlight differ much? Is one photo enough to be sure?')],
              [q('Nghi bị giẫm đạp nhiều; rào nửa đoạn phải, giữ nửa kia như cũ, đo độ phủ cát mỗi tháng trong 4 tháng', 'Suspect trampling; fence half the right stretch, leave the other half open, measure cover monthly for 4 months'),
                q('Rào bảo vệ nửa đoạn phải và giữ nửa kia làm đối chứng rồi đo độ phủ 4 tháng giúp kiểm chứng rõ.', 'Fencing half the right stretch while leaving half open as a control over 4 months isolates trampling cleanly.'), true]
            ],
            q('Lối đi xuống tắm khiến dây bị giẫm đạp dập nát. Ban quản lí rào nửa đoạn phải, để nửa kia như cũ và đo phần cát được phủ mỗi tháng suốt 4 tháng sẽ thấy rõ tác động giẫm đạp.',
              'Foot traffic along the swim path crushes vines. Fencing half the right stretch while leaving the other half open and measuring cover monthly for 4 months tests trampling clearly.'),
            { svg: figA1, alt: q('Đoạn bãi trái phủ xanh dây muống biển, đoạn bãi phải có lối đi xám chạy ngang làm trơ cát cạnh dấu hỏi.', 'Left beach stretch lush with vines; right stretch crossed by a grey path with bare patches beside a question mark.') }),
          mc('b8vq-a2', 'real-world',
            q('Giả sử cô giáo muốn biết khúc dây bị cát lấp mỏng có ra nhiều rễ hơn khúc nằm trên mặt không. So sao cho công bằng?',
              'Suppose the teacher wants to test if lightly buried cuttings grow more roots than surface ones. How compare fairly?'),
            [
              [q('Chọn 10 khúc dài có 6 mắt đem lấp 2 cm cát ở chỗ nắng, còn 10 khúc ngắn có 2 mắt để trên mặt trong bóng mát rồi đếm rễ sau 4 tuần', 'Bury 10 long 6-node cuttings 2 cm deep in sun, leave 10 short 2-node cuttings on top in shade, count roots after 4 weeks'),
                q('Khác cả độ dài, số mắt lẫn ánh nắng thì sao biết ra nhiều rễ hơn là nhờ lớp cát lấp 2 cm?', 'Different lengths, node counts, and sunlight mix factors—what must stay identical?')],
              [q('20 khúc bằng nhau cùng số mắt: 10 khúc lấp 2 cm cát, 10 khúc để trên mặt, cùng khay, nắng, nước; 4 tuần đếm rễ', '20 equal cuttings with equal nodes: 10 buried 2 cm, 10 on surface, same tray, sun, water; count roots at 4 weeks'),
                q('Dùng 20 khúc bằng nhau cùng số mắt, giữ nguyên khay, nắng, nước và chỉ đổi lấp 2 cm cát hay để trên mặt mới công bằng.', 'Using 20 matched cuttings in the same tray, sun, and water—changing only 2 cm burial—keeps the test fair.'), true],
              [q('Chỉ lấy 1 khúc lấp 2 cm cát và 1 khúc để trên mặt rồi chờ 4 tuần nhìn qua xem bên nào có vẻ nhiều rễ hơn', 'Test just 1 cutting buried 2 cm and 1 on the surface, wait 4 weeks, and eyeball which looks rootier'),
                q('Mỗi bên chỉ 1 khúc lại không đếm rõ số rễ thì kết quả có dễ bị ngẫu nhiên làm lệch không?', 'With just 1 cutting each and no root count, could chance skew the result?')],
              [q('Lấp 2 cm cát cho 10 khúc rồi tưới nước ngọt, còn 10 khúc để trên mặt lại tưới nước muối suốt 4 tuần mới đếm rễ', 'Water the 10 buried cuttings (2 cm) with fresh water and the 10 surface ones with saltwater for 4 weeks'),
                q('Tưới hai loại nước khác nhau thì sao biết khác biệt số rễ là do lấp cát 2 cm hay do nước mặn?', 'Using fresh water on one side and saltwater on the other mixes two causes—what must stay equal?')]
            ],
            q('Dùng 20 khúc dây dài bằng nhau và cùng số mắt, chia 10 khúc lấp 2 cm cát và 10 khúc để trên mặt trong cùng khay, cùng nắng và cùng lượng nước, sau 4 tuần đếm rễ giúp so sánh công bằng.',
              'Splitting 20 equal cuttings with equal nodes—10 buried 2 cm, 10 on top—in the same tray with identical sun and water, then counting roots after 4 weeks, isolates burial fairly.'),
            { svg: figA2, alt: q('Bên trái khúc dây nằm dưới lớp cát mỏng, bên phải khúc dây nằm trên mặt cát cạnh dấu hỏi.', 'Left: vine cutting lightly buried in sand; right: cutting resting on top of sand beside a question mark.') }),
          {
            id: 'b8vq-a3', type: 'open', kind: 'explain',
            prompt: q('Em nhỏ nghe tên “rau muống biển” liền bứt một nắm, đòi đem về xào tỏi. Con nói gì và làm gì?',
              'Hearing the name “sea water spinach,” your younger sibling picks a handful to take home and stir-fry. What do you say and do?'),
            figure: { svg: figA3, alt: q('Dải cát và dây muống biển vẽ bằng màu xám trung tính cạnh khung dấu hỏi.', 'Neutral grey beach sand and creeping vine beside a question mark.') },
            points: [
              q('Kêu em ngừng bứt ngay: đây không phải rau muống ăn, lá và hạt có chất độc.', 'Stop your sibling at once: not edible water spinach; leaves and seeds are toxic.'),
              q('Giải thích bứt dây làm mất lớp giữ cát bảo vệ bãi biển.', 'Explain pulling vines removes the mat that holds beach sand in place.'),
              q('Đưa em đi rửa tay sạch và rủ em chụp hình hoa thay vì hái.', 'Take your sibling to wash hands and suggest taking photos instead of picking.')
            ],
            model: q('Em dừng tay lại ngay nha, đừng bứt nữa! Tuy gọi là rau muống biển nhưng đây không phải rau muống ăn đâu, trong lá và hạt có chất độc ăn vào sẽ nguy hiểm. Bứt dây cũng làm bãi mất chỗ giữ cát nữa. Mình đi rửa tay sạch rồi chụp hình hoa tím thôi nha.',
              'Stop right there—do not pick any more! Even with that name, it is not edible water spinach; its leaves and seeds contain toxins. Pulling vines also strips sand cover from the beach. Let us wash our hands and take photos of the flowers instead.'),
            explain: q('Câu trả lời tốt ngăn em bứt ngay, nói rõ đây không phải rau ăn vì lá và hạt có chất độc, nhắc dây giúp giữ cát, rồi đưa em rửa tay và chụp hình thay vì hái.',
              'A strong answer stops picking right away, clarifies it is toxic and inedible, notes vines hold sand, and has the sibling wash hands and take photos instead.')
          }
        ],
        mission: q('Nhiệm vụ ở nhà (làm trên bàn, lót báo): lấy 2 khay cát khô bằng nhau, khay 1 để trống, khay 2 đặt vài cọng dây hay que cây nằm ngang mặt cát; đeo kính, nhờ người lớn cầm miếng bìa quạt ngang 10 cái, cách khay 30 cm, mạnh như nhau; gom phần cát bay ra ngoài đong bằng muỗng; làm 3 lần, kẻ bảng; viết 2 câu: khay nào mất nhiều cát hơn, và que giống phần nào của muống biển.',
          'At-home task (on a desk lined with newspaper): fill 2 equal trays of dry sand—tray 1 bare, tray 2 with twigs or strings laid across; wear glasses while an adult fans each tray 10 times from 30 cm with equal force using cardboard; spoon-measure blown sand; do 3 trials in a table and write 2 sentences on which tray lost more sand and which beach-vine part the twigs match.')
      },
      review: {
        cards: [
          { id: 'b8vq-r1', front: q('Những đặc điểm nào giúp muống biển thích nghi với nắng gắt, cát nóng và gió mặn?', 'Which traits help the beach vine adapt to fierce sun, hot sand, and salty wind?'),
            back: q('Lá dày mặt bóng ít mất nước và chịu bụi muối; thân bò sát cát tránh gió quật gãy; mỗi mắt mọc rễ bám chặt.', 'Thick glossy leaves save water and resist salt spray; low stems avoid wind breakage; nodes sprout anchoring roots.') },
          { id: 'b8vq-r2', front: q('Vì sao rau muống biển được gọi là cây tiên phong trên bãi cát?', 'Why is the beach vine called a pioneer plant on sandy shores?'),
            back: q('Thảm dây cản gió giúp cát đọng thành gò ổn định trước, nhờ đó cỏ, cây bụi và nhiều loài khác mới tới sống theo.', 'Its vine mat slows wind and builds stable dunes first, allowing grasses, shrubs, and other species to follow.') },
          { id: 'b8vq-r3', front: q('Rau muống biển có phải là rau muống ăn mọc ngoài biển không?', 'Is the beach vine the same as edible water spinach growing by the sea?'),
            back: q('Không: cùng họ nhưng là loài khác, lá và hạt có chất độc nên không bao giờ hái hay nếm thử.', 'No: same family but a different species whose leaves and seeds contain toxins, so never pick or taste it.') },
          { id: 'b8vq-r4', front: q('Hai con số thật về dây và hạt rau muống biển là gì?', 'What are two real numbers about beach-vine runners and seeds?'),
            back: q('Theo Đại học Florida, một dây có thể bò dài hơn 30 m; hạt nhẹ nổi trên nước biển hơn 90 ngày.', 'University of Florida reports runners over 30 m long; buoyant seeds float on seawater for over 90 days.') },
          { id: 'b8vq-r5', front: q('Cần nhớ nguyên tắc an toàn nào khi gặp rau muống biển trên bãi cát?', 'What safety rules apply around beach vines on sunny shores?'),
            back: q('Không hái, không nếm vì lá và hạt có chất độc; cát trưa rất nóng nên mang dép và đi biển cùng người lớn.', 'Do not pick or taste toxic leaves and seeds; wear sandals on hot midday sand and stay with adults.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
