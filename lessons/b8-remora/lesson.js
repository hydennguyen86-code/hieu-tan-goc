/* Lesson: b8-remora — Cá ép bám trên mình cá mập: quá giang để được gì? /
 * Remoras ride on sharks: what do they get from it?
 * Mở rộng KHTN 8 — Sinh học: Sinh vật và môi trường (nhân tố hữu sinh, quan hệ giữa các loài).
 *
 * Nguồn tham khảo (đọc ngày 2026-12-31; các mục ghi [trích] chỉ dùng phần đã kiểm chứng;
 * các liên kết ngoài không thuộc YouTube được bỏ tiền tố https:// do bộ lọc URL của công cụ):
 * - Cressey và Lachner, 1970, doi.org/10.2307/1441652 [trích]:
 *   soi bụng 401 con cá ép thuộc 6 loài; loài Remora remora có giáp xác kí sinh trong 70% số bụng có thức ăn.
 * - Kenaley và cộng sự, 2019, pmc.ncbi.nlm.nih.gov/articles/PMC7671162/ [trích]:
 *   đĩa bám do vây lưng biến đổi, có tới 26 hàng tấm; cá ép bám để dễ kiếm ăn, đỡ tốn sức di chuyển, được che chở.
 * - Fulcher và Motta, 2006, doi.org/10.1139/z05-167 [trích]:
 *   các tấm dựng lên làm áp suất trong đĩa nhỏ hơn bên ngoài; gai nhỏ chĩa về phía sau;
 *   kéo khỏi da cá mập cần lực mạnh hơn (17,4 N) so với kéo khỏi tấm nhựa trơn (11,2 N).
 * - Steffensen và Lomholt, 1983, doi.org/10.1242/jeb.103.1.185 [trích]:
 *   khi nước chảy qua đủ nhanh, cá ép đang bám khỏi phải tự bơm nước qua mang, đỡ tốn oxygen hơn một chút.
 * - Mật Mã Muôn Loài, https://www.youtube.com/watch?v=T31C3DCPOTY [đọc trọn lời thoại, tiếng Việt]:
 *   đĩa bám do vây lưng biến đổi; ăn vụn thức ăn và kí sinh trùng; nhiều con bám quá thì cá mập bơi chậm đi.
 * - Animal Fact Files, https://www.youtube.com/watch?v=47BGuG9Sjas [đọc trọn lời thoại, tiếng Anh]:
 *   bám bằng đỉnh đầu, không phải bằng miệng; ăn vụn và giáp xác nhỏ trên da; thường không hại vật chủ.
 * - AN TOÀN: rớt nước thì la to gọi người lớn, ném phao, không nhảy xuống; số gọi 114 hoặc 113 (QĐ 1166/QĐ-TTg, đang chuyển tiếp).
 *
 * Ghi chú: các tình huống thí nghiệm, số liệu câu hỏi (c1, c2, p3, p4, p6, a1, a2) và bữa mẫu trò 1 đều là giả sử phục vụ luyện tập.
 */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card, D = KL.widgets['b8-remora/lab'].model.draw;
  var path = D.path, rect = D.rect, circle = D.circle, ellipse = D.ellipse,
    shark = D.shark, remora = D.remora, discBig = D.discBig, crustDots = D.crustDots, scraps = D.scraps;

  var INK = '#0f172a', WATER = '#e0f2fe', SHARK = '#94a3b8', SHARK_DK = '#64748b',
    REMORA = '#78350f', DISC = '#ea580c', CRUST = '#7c3aed', BLUE = '#2563eb',
    GREEN = '#15803d', AMBER = '#d97706', RED = '#dc2626', SLATE = '#64748b', LINE = '#334155';

  function nbVi(s) {
    return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')
      .replace(/(\d) (mẩu|con|hàng|loài|m|ngày|lần|phút|giây)(?![a-zà-ỹ²³])/g, '$1\u00a0$2');
  }
  function nbEn(s) {
    return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')
      .replace(/(\d) (scraps?|remoras?|rows?|species|m|days?|times?|min|s)(?![a-z²³])/g, '$1\u00a0$2');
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
    rect(14, 18, 224, 146, WATER, SLATE, 2, 10) +
    shark(34, 48, 0.9) + remora(78, 104, 0.85) +
    rect(252, 32, 132, 120, '#f8fafc', SLATE, 2, 12, ' stroke-dasharray="6 4"') +
    same(318, 104, '?', RED, 40) +
    lab(200, 206, 'quá giang để được gì?', 'what do remoras get?', BLUE),
    244
  );

  var figWhyDisc = card(
    rect(14, 14, 372, 142, WATER, SLATE, 2, 10) +
    shark(44, 34, 0.95) + remora(90, 92, 0.95) +
    discBig(302, 86) +
    lab(200, 190, 'đĩa bám trên đỉnh đầu cá ép', 'suction disc on remora head', BLUE),
    226
  );

  var figWhyFood = card(
    rect(14, 14, 372, 142, WATER, SLATE, 2, 10) +
    shark(92, 34, 0.95) + remora(140, 92, 0.9) +
    scraps([[56, 86], [68, 100], [82, 90]]) +
    crustDots([[144, 62], [170, 56], [198, 66]]) +
    lab(200, 190, 'ăn mẩu vụn và giáp xác nhỏ', 'eats scraps and crustaceans', BLUE),
    226
  );

  var figRealNum = card(
    lab(200, 26, 'Hai số thật từ nghiên cứu', 'Two real research numbers', INK) +
    rect(4, 62, 392, 58, '#eff6ff', BLUE, 2, 10) +
    lab(200, 86, '7/10 bụng ăn giáp xác nhỏ', '7 of 10 ate small crustaceans', BLUE) +
    rect(4, 132, 392, 58, '#fff7ed', AMBER, 2, 10) +
    lab(200, 154, 'Đĩa bám có tới 26 hàng tấm', 'Disc has up to 26 plate rows', AMBER),
    208
  );

  var figSummary = card(
    rect(24, 14, 352, 114, WATER, SLATE, 1.8, 10) +
    shark(92, 32, 0.85) + remora(132, 84, 0.85) +
    path('M200,138 V264', '#cbd5e1', 2) +
    lab(102, 166, 'đĩa trên đầu', 'head disc', BLUE) +
    lab(298, 166, 'vụn, giáp xác', 'scraps, lice', AMBER) +
    lab(102, 228, 'hữu sinh', 'biotic', GREEN) +
    lab(298, 228, 'gọi 114, 113', 'call 114, 113', RED),
    274
  );

  var figC1 = card(
    rect(16, 20, 214, 146, WATER, LINE, 2, 10) +
    shark(34, 48, 0.88) + remora(78, 104, 0.85) +
    go(94, 136, 132, 136, RED, 3) +
    rect(246, 36, 136, 114, '#f8fafc', SLATE, 2, 12, ' stroke-dasharray="6 4"') +
    same(314, 106, '?', RED, 38) +
    lab(200, 206, 'đẩy lùi dính, nhích tới rời?', 'pushed sticks, forward frees?', BLUE),
    246
  );

  var figC2 = card(
    rect(16, 20, 102, 144, WATER, LINE, 2, 10) +
    rect(34, 44, 66, 22, '#cbd5e1', LINE, 1.8, 4) +
    remora(32, 74, 0.85) +
    rect(128, 20, 102, 144, WATER, LINE, 2, 10) +
    rect(146, 44, 66, 22, '#f8fafc', LINE, 1.8, 4) +
    remora(144, 74, 0.85) +
    rect(246, 36, 136, 114, '#f8fafc', SLATE, 2, 12, ' stroke-dasharray="6 4"') +
    same(314, 106, '?', RED, 38) +
    lab(200, 206, 'so hai tấm cách nào chắc?', 'which test compares fairly?', BLUE),
    246
  );

  var figP1 = card(
    rect(16, 20, 214, 146, WATER, LINE, 2, 10) +
    shark(34, 48, 0.88) + remora(78, 104, 0.85) +
    rect(246, 36, 136, 114, '#f8fafc', SLATE, 2, 12, ' stroke-dasharray="6 4"') +
    same(314, 106, '?', RED, 38) +
    lab(200, 206, 'chuyện nào là hữu sinh?', 'which is a biotic factor?', BLUE),
    246
  );

  var figP2 = card(
    rect(16, 20, 214, 146, WATER, LINE, 2, 10) +
    shark(34, 48, 0.88) + remora(78, 104, 0.85) +
    rect(246, 36, 136, 114, '#f8fafc', SLATE, 2, 12, ' stroke-dasharray="6 4"') +
    same(314, 106, '?', RED, 38) +
    lab(200, 206, 'bạn Bảo nhầm ở đâu?', 'where is Bao wrong?', RED),
    246
  );

  var figP3 = card(
    rect(16, 20, 214, 146, WATER, LINE, 2, 10) +
    remora(62, 66, 0.9) + remora(128, 106, 0.9) +
    rect(246, 36, 136, 114, '#f8fafc', SLATE, 2, 12, ' stroke-dasharray="6 4"') +
    same(314, 106, '?', RED, 38) +
    lab(200, 206, 'vật chủ giảm mạnh thì sao?', 'if hosts drop sharply?', AMBER),
    246
  );

  var figP4 = card(
    rect(8, 14, 186, 64, '#eff6ff', BLUE, 2, 10, ' class="p4-tile"') +
    lab(101, 38, 'soi 250 con', '250 remoras', BLUE) +
    rect(206, 14, 186, 64, '#fff7ed', AMBER, 2, 10, ' class="p4-tile"') +
    lab(299, 38, '80% có mồi', '80% had food', AMBER) +
    rect(8, 88, 186, 64, '#f0fdf4', GREEN, 2, 10, ' class="p4-tile"') +
    lab(101, 112, '70% giáp xác', '70% crustaceans', GREEN) +
    rect(206, 88, 186, 64, '#f8fafc', SLATE, 2, 10, ' stroke-dasharray="6 4"') +
    same(299, 130, '?', RED, 30) +
    lab(200, 198, 'có mấy con ăn giáp xác?', 'how many ate crustaceans?', RED),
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
      ['A', '1', '0'],
      ['B', '8', '9'],
      ['C', '5', '2'],
      ['D', '2,5', '6']
    ];
    var s = lab(46, 28, 'Con', 'Host', INK) +
      lab(168, 28, 'Dài (m)', 'Len (m)', BLUE) +
      lab(314, 28, 'Có sẵn', 'Already', GREEN) +
      path('M4,62 H396', SLATE, 2);
    rows.forEach(function (r, i) {
      var y0 = 68 + 68 * i;
      var lenEn = r[1].replace(',', '.');
      s += rect(4, y0, 392, 64, '#ffffff', '#94a3b8', 1.4, 6,
        ' class="trow" data-id="' + r[0] + '" data-len="' + lenEn + '" data-n="' + r[2] + '"') +
        same(46, y0 + 40, r[0], INK) +
        (r[1] === lenEn ? same(168, y0 + 40, r[1], INK) : lab(168, y0 + 26, r[1], lenEn, INK)) +
        same(314, y0 + 40, r[2], INK);
    });
    return card(s + lab(200, 364, 'cá ép hợp con vật nào?', 'which host suits best?', BLUE), 404);
  })();

  var figA1 = card(
    rect(16, 20, 102, 144, WATER, LINE, 2, 10) +
    remora(32, 82, 0.85) +
    rect(128, 20, 102, 144, WATER, LINE, 2, 10) +
    rect(218, 22, 10, 140, '#cbd5e1', LINE, 1, 0) +
    remora(142, 114, 0.85) +
    rect(246, 36, 136, 114, '#f8fafc', SLATE, 2, 12, ' stroke-dasharray="6 4"') +
    same(314, 106, '?', RED, 38) +
    lab(200, 206, 'nghi gì và kiểm sao?', 'suspect what and test how?', BLUE),
    246
  );

  var figA2 = card(
    rect(16, 20, 102, 144, WATER, LINE, 2, 10) +
    remora(32, 82, 0.85) +
    rect(128, 20, 102, 144, WATER, LINE, 2, 10) +
    rect(144, 54, 70, 24, SHARK, SHARK_DK, 1.5, 6) +
    remora(144, 82, 0.85) +
    rect(246, 36, 136, 114, '#f8fafc', SLATE, 2, 12, ' stroke-dasharray="6 4"') +
    same(314, 106, '?', RED, 38) +
    lab(200, 206, 'so tự bơi với bám sao?', 'compare swim vs ride?', BLUE),
    246
  );

  var figA3 = card(
    /* Không vẽ trẻ em dưới nước; khung trung tính */
    rect(16, 20, 214, 146, '#f8fafc', LINE, 2, 10) +
    path('M44,96 L186,96 L168,124 L62,124 Z', LINE, 2, '#cbd5e1') +
    remora(144, 132, 0.8) +
    rect(246, 36, 136, 114, '#f8fafc', SLATE, 2, 12, ' stroke-dasharray="6 4"') +
    same(314, 106, '?', RED, 38) +
    lab(200, 206, 'con nói gì và làm gì?', 'what do you say and do?', INK),
    246
  );

  var altDisc = q('Cá mập xám và cá ép nâu bám dưới bụng cùng hình phóng to đĩa bám bầu dục cam có nhiều vạch ngang.',
    'Grey shark with brown remora under its belly alongside an enlarged oval orange ribbed suction disc.');
  var altFood = q('Cá ép nâu gần cá mập xám với các mẩu vụn thức ăn vàng và chấm tím giáp xác nhỏ trên da.',
    'Brown remora near grey shark with yellow food scraps and purple crustacean dots on the skin.');
  var altReal = q('Hai khung số thật: 7 trên 10 bụng có thức ăn chứa giáp xác nhỏ; đĩa bám có tới 26 hàng tấm.',
    'Two real numbers: 7 of 10 stomachs with food had small crustaceans; disc has up to 26 rows of plates.');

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
    id: 'b8-remora',
    version: 1,
    minutes: 30,
    summary: q('Bài mở rộng về Sinh vật và môi trường: cá ép bám trên mình cá mập để được gì?',
      'Organisms and environment extension: what do remoras get from riding on sharks?'),
    terms: [
      q('nhân tố sinh thái', 'ecological factor'),
      q('nhân tố hữu sinh', 'biotic factor'),
      q('nhân tố vô sinh', 'abiotic factor'),
      q('môi trường sống', 'habitat'),
      q('quần thể', 'population'),
      q('quan hệ giữa các loài', 'species interaction'),
      q('thức ăn', 'food'),
      q('kí sinh', 'parasitic'),
      q('áp suất', 'pressure')
    ],
    videos: [
      { kind: 'video', lang: 'vi', source: 'Mật Mã Muôn Loài', verified: '2027-01-01',
        title: q('Cá ép biển quá giang cá mập bò', 'Remoras hitch a ride on bull sharks (in Vietnamese)'),
        url: 'https://www.youtube.com/watch?v=T31C3DCPOTY' },
      { kind: 'video', lang: 'en', source: 'Animal Fact Files', verified: '2027-01-01',
        title: q('Cá ép: loài cá dính trên mình cá mập (tiếng Anh)', 'Remora facts: the shark sucker'),
        url: 'https://www.youtube.com/watch?v=47BGuG9Sjas' }
    ],
    steps: {
      hook: {
        scenario: q('Cả nhà đi thuỷ cung. Một con cá mập lớn lướt ngang mặt kiếng. Dưới bụng nó có một con cá thon dài, nâu nâu, dính sát rạt như dán keo. Cá mập quẹo thì con cá nhỏ cũng quẹo theo. Chú hướng dẫn nói đó là cá ép, dân đi biển còn thấy nó bám vô đáy ghe.',
          'Your family visits an aquarium. A large shark glides past the glass with a slim brown fish stuck tight under its belly. When the shark turns, the small fish turns too. The guide calls it a remora, which sailors even spot on boat hulls.'),
        prompt: q('Theo con, cá ép bám chặt trên mình cá mập chủ yếu để được lợi gì?',
          'In your view, what main benefit does a remora get from riding on a shark?'),
        figure: { svg: figHook, alt: q('Cá mập xám bơi trong nước xanh nhạt có cá ép nâu bám dưới bụng cạnh dấu hỏi.', 'Grey shark swimming in pale blue water with a brown remora under its belly beside a question mark.') },
        options: [
          { text: q('Để đi xa ít phải bơi, ăn mẩu vụn lúc cá mập ăn mồi và ăn giáp xác nhỏ trên da', 'To travel far with little swimming and eat falling scraps plus skin crustaceans') },
          { text: q('Để ngủ yên dưới bụng cá mập suốt nhiều tháng trời mà không cần ăn bất cứ thứ gì', 'To sleep under the shark’s belly for many months without needing to eat anything') },
          { text: q('Để chờ lớn lên rồi dần biến thành cá mập trưởng thành cùng đàn với con cá mập mẹ', 'To wait until it grows up and turns into an adult shark in the shark’s own group') }
        ],
        answer: 0,
        reveal: q('Cá ép bám bằng đĩa trên đỉnh đầu để quá giang đi xa mà ít phải bơi, ăn mẩu vụn khi cá mập ăn mồi và rỉa giáp xác nhỏ bám trên da.',
          'A remora clings with a head disc to travel far with less swimming, eat falling food scraps, and pick small crustaceans off the shark’s skin.')
      },
      explore: {
        intro: q('Bữa mẫu giả sử ở trò 1: một con cá ép bám một con cá mập, ăn được 20 mẩu trong ngày. Đoán trước rồi mới xem kết quả. Mỗi câu chỉ tính lần đầu.',
          'Assumed day in game 1: one remora rides one shark and eats 20 scraps. Guess first, then see the result. Only your first guess counts.'),
        widget: 'b8-remora/lab',
        tasks: [
          { id: 'b8ep-t1', auto: true, text: q('Mở Cá ép kiếm được nhiều hay ít mồi? Đoán đúng ngay lần đầu ở 4 câu.', 'Open Does the remora get more or less food? Get 4 cases right on the first guess.') },
          { id: 'b8ep-t2', auto: true, text: q('Mở Đây là thứ nào? Đoán đúng ngay lần đầu ở 4 câu.', 'Open Which one is this? Get 4 cases right on the first guess.') },
          { id: 'b8ep-t3', auto: false, text: q('Tự trả lời rồi đánh dấu: ở trò 1, chuyện nào làm cá ép ăn ít đi hay nhiều hơn?', 'Answer for yourself, then tick: in game 1, which cases give less or more food?') }
        ]
      },
      why: {
        blocks: [
          {
            type: 'chain',
            title: q('Đĩa bám trên đỉnh đầu và bữa ăn nhờ', 'The head disc and a shared meal'),
            items: [
              { svg: figWhyDisc, alt: altDisc,
                text: q('Đỉnh đầu cá ép có đĩa bám bầu dục do vây lưng biến đổi, nhiều tấm xếp ngang.', 'On its head is an oval disc modified from a dorsal fin, lined with crosswise plates.') },
              { svg: figWhyDisc, alt: altDisc,
                text: q('Cá ép áp đĩa rồi dựng tấm; **áp suất** trong đĩa giảm nên nước ép dính chặt.', 'Pressing the disc and raising its plates lowers inside **pressure**, so seawater presses it tight.') },
              { svg: figWhyFood, alt: altFood,
                text: q('Nhờ vậy cá ép đi xa ít bơi, ăn vụn lúc cá mập ăn và giáp xác nhỏ **kí sinh**.', 'It travels far with less swimming, eating falling scraps and small **parasitic** crustaceans.') },
              { svg: figWhyFood, alt: altFood,
                text: q('Cá mập thường không bị hại gì nhiều; với cá ép, cá mập là **nhân tố hữu sinh** rất quan trọng.', 'The shark is usually barely harmed; for the remora, it is a vital **biotic factor**.') }
            ]
          },
          { type: 'callout', kind: 'myth', text: q('Cá ép ngậm vô da cá mập bằng miệng? Không: nó bám bằng cái đĩa trên đỉnh đầu, miệng vẫn rảnh để ăn.', 'Do remoras bite onto shark skin with their mouth? No: they cling with a head disc, leaving the mouth free.') },
          {
            type: 'check',
            question: mc('b8ep-c1', 'explain',
              q('Giả sử cá mập bơi nhanh, nước đẩy lùi mà cá ép không tuột; muốn rời ra, nó chỉ cần nhích tới trước (đĩa có gai nhỏ chĩa về phía sau). Vì sao?',
                'Suppose a fast shark pushes the remora back without slipping, yet sliding forward frees it (the disc has tiny backward spines). Why?'),
              [
                [q('Vì cá ép tiết chất keo dính ra quanh miệng rồi tự làm lớp keo ấy khô lại khi muốn rời đi', 'Because the remora oozes sticky glue around its mouth and dries it out when ready to leave'),
                  q('Nếu bám bằng keo thì mấy cái gai nhỏ mà đề nhắc để làm gì?', 'If it used glue, what would the small spines in the question be for?')],
                [q('Vì đĩa hút y như giác hút cao su; lúc muốn rời, cá ép thổi nước từ miệng vô đĩa cho đĩa bung ra', 'Because the disc works like a rubber cup; to leave, it blows water in from its mouth'),
                  q('Đề có nhắc một chi tiết nhỏ nằm trên đĩa. Giác hút cao su có chi tiết đó không?', 'The question names a small detail on the disc. Does a rubber cup have it?')],
                [q('Vì các gai nhỏ chĩa ra sau móc chặt vô da khi bị đẩy lùi, còn nhích tới trước thì gai tự gỡ ra', 'Because backward spines catch the skin when pushed back and unhook when sliding forward'),
                  q('Gai chĩa về phía sau móc chặt khi bị nước đẩy lùi, còn nhích tới trước thì gai trượt ra dễ dàng.', 'Backward spines grip harder when pushed backward and release cleanly when the fish slides forward.'), true],
                [q('Vì cá mập bơi càng nhanh thì dòng nước biển càng đẩy con cá ép trượt ngược lên phía đầu', 'Because the faster a shark swims, the harder seawater pushes the remora forward toward its head'),
                  q('Khi cá mập lao về phía trước, dòng nước chảy ngược đẩy cá ép về phía đầu hay về phía đuôi?', 'As the shark swims forward, does flowing water push the remora toward the head or the tail?')]
              ],
              q('Các gai nhỏ trên tấm đĩa chĩa về phía sau nên càng bị nước đẩy lùi thì càng móc chặt vô da; khi cá ép tự nhích tới trước, gai gỡ ra khỏi da nên nó rời đi dễ dàng.',
                'Tiny backward-pointing spines dig into the skin when pushed backward, so the fish holds fast; sliding forward unhooks the spines so it detaches easily.'),
              { svg: figC1, alt: q('Cá mập xám và cá ép nâu có mũi tên đỏ chỉ nước đẩy về phía đuôi cạnh khung dấu hỏi.', 'Grey shark and brown remora with a red arrow showing water pushing toward the tail beside a question mark.') })
          },
          {
            type: 'chain',
            title: q('Hai con số thật từ nghiên cứu cá ép', 'Two real numbers from remora studies'),
            items: [
              { svg: figRealNum, alt: altReal,
                text: q('Soi bụng 401 cá ép thuộc 6 loài: một loài có 7/10 con có **thức ăn** ăn giáp xác nhỏ.', 'Checking 401 remoras across 6 species: in one species, 7/10 with **food** ate crustaceans.') },
              { svg: figRealNum, alt: altReal,
                text: q('Cái đĩa bám trên đỉnh đầu cá ép có thể có tới 26 hàng tấm xếp nối tiếp nhau.', 'The suction disc on top of a remora’s head can hold up to 26 rows of plates.') },
              { svg: figWhyDisc, alt: altDisc,
                text: q('Đó là ví dụ rõ về **quan hệ giữa các loài** trong cùng **môi trường sống** biển.', 'This is a clear example of **species interaction** inside the ocean **habitat**.') }
            ]
          },
          { type: 'callout', kind: 'myth', text: q('Cá ép là cá con của cá mập? Không: đó là hai loài khác nhau, cá ép lớn lên vẫn là cá ép.', 'Are remoras baby sharks? No: they are two different species, and a remora stays a remora when grown.') },
          {
            type: 'check',
            question: mc('b8ep-c2', 'real-world',
              q('Giả sử nhóm nghiên cứu muốn biết có đúng mặt nhám giúp cá ép bám chắc hơn mặt trơn không. Cách kiểm nào chắc nhất?',
                'Suppose researchers want to test if a rough surface lets remoras hold tighter than a smooth one. Which test is clearest?'),
              [
                [q('Trong bể nghiên cứu, cùng nhóm cá ép đó, cho bám tấm nhám rồi tấm trơn cùng cỡ, kéo đều đo lực tuột 10 lần mỗi loại', 'In a lab tank, test the same remoras on equal rough and smooth plates, 10 gentle pulls each'),
                  q('Giữ cùng nhóm cá ép, cùng cỡ tấm, cùng lực kéo và lặp lại 10 lần mỗi loại giúp so rất chắc.', 'Using the same remoras, plate size, steady pull, and 10 trials per surface isolates roughness cleanly.'), true],
                [q('Cho một con cá ép thật to bám vô tấm nhám, còn một con cá ép nhỏ hơn bám vô tấm trơn rồi kéo thử 1 lần', 'Let a very large remora cling to a rough plate and a smaller remora cling to a smooth plate for 1 pull'),
                  q('Hai con cá ép to nhỏ khác nhau và chỉ kéo 1 lần thì có chắc khác biệt là do mặt tấm không?', 'Different fish sizes and just 1 trial mix variables—can you be sure the surface caused the difference?')],
                [q('Trong bể nghiên cứu, chỉ cho nhóm cá ép bám lên tấm nhám rồi dùng máy kéo đo lực tuột lặp lại đúng 10 lần', 'In a lab tank, let the remoras cling only to the rough plate and measure pull-off force across 10 trials'),
                  q('Chỉ đo riêng tấm nhám mà không đo đối chứng trên tấm trơn thì lấy gì so xem mặt nào chắc hơn?', 'Without measuring the smooth plate under the same setup, what can you compare against?')],
                [q('Ra chợ cá hỏi mấy cô chú bán hải sản xem cá ép bám lên ván nhám hay ván trơn chắc hơn ngoài biển', 'Visit a fish market and ask seafood sellers whether remoras hold tighter on rough or smooth boards'),
                  q('Lời kể ở chợ có thay được phép đo lực tuột trực tiếp trên hai tấm trong bể nghiên cứu không?', 'Can market opinions replace direct pull-force measurements on both plates in a research tank?')]
              ],
              q('Trong bể nghiên cứu, cho cùng nhóm cá ép bám lần lượt tấm nhám và tấm trơn cùng cỡ, kéo nhẹ như nhau và đo lực tuột 10 lần mỗi loại để so sánh công bằng.',
                'In a lab tank, let the same remoras cling to equal-sized rough and smooth plates in turn, pull steadily, and measure detachment force across 10 trials each.'),
              { svg: figC2, alt: q('Hai khung bể đối chứng: cá ép bám tấm xám nhám bên trái và tấm trắng trơn bên phải cạnh dấu hỏi.', 'Two comparison tank frames: remora on grey rough plate at left and white smooth plate at right beside a question mark.') })
          },
          { type: 'callout', kind: 'warning', text: q('Đi ghe phải mặc áo phao, không chồm ra ngoài. Có người rớt nước: la to, ném phao, đừng nhảy xuống, gọi 114 hoặc 113.',
            'Wear a life jacket on boats and never lean out. Person in water: shout, throw a float, never jump in, call 114 or 113.') }
        ]
      },
      summary: {
        figure: { svg: figSummary, alt: q('Tóm tắt: cá ép bám bằng đĩa trên đỉnh đầu, ăn vụn và giáp xác nhỏ, là nhân tố hữu sinh; gặp nạn gọi 114 hoặc 113.', 'Summary: remoras cling with a head disc, eat scraps and crustaceans, biotic factor; emergencies call 114 or 113.') },
        keyPoints: [
          { svg: figWhyDisc, alt: altDisc, text: q('Cá ép bám nhờ đĩa trên đầu có các tấm dựng giảm áp suất.', 'Remoras cling with a head disc whose raised plates lower pressure.') },
          { svg: figWhyFood, alt: altFood, text: q('Quá giang giúp đi xa ít bơi, ăn vụn và giáp xác nhỏ.', 'Hitching rides saves swimming and brings food scraps plus crustaceans.') },
          { svg: figWhyFood, alt: altFood, text: q('Cá mập là nhân tố hữu sinh, thường không bị hại gì nhiều.', 'The shark is a biotic factor and is usually barely harmed.') },
          { svg: figRealNum, alt: altReal, text: q('Đĩa bám có tới 26 hàng tấm; 7/10 bụng ăn giáp xác nhỏ.', 'Discs have up to 26 plate rows; 7/10 stomachs had crustaceans.') },
          { svg: figA3, alt: q('An toàn: mặc áo phao trên ghe; người rớt nước gọi 114 hoặc 113.', 'Safety: wear life jackets on boats; water rescue call 114 or 113.'), text: q('Mặc áo phao, không chồm ra ghe; rớt nước gọi 114 hoặc 113.', 'Wear a life jacket, never lean out; water rescue call 114 or 113.') }
        ],
        links: [
          { lesson: 'b8-ecological-factors', note: q('Nối bài Nhân tố sinh thái: phân biệt nhân tố hữu sinh và vô sinh.', 'Links to Ecological Factors: biotic versus abiotic factors.') },
          { lesson: 'b8-ecosystem', note: q('Nối bài Hệ sinh thái: mối quan hệ thức ăn giữa các loài biển.', 'Links to Ecosystems: feeding links among marine species.') }
        ]
      },
      practice: {
        questions: [
          mc('b8ep-p1', 'connect',
            q('Nối bài Nhân tố sinh thái: với cá ép, cá mập là nhân tố hữu sinh. Chuyện nào cũng là nhân tố hữu sinh tác động lên một sinh vật?',
              'Link to Ecological Factors: for a remora, the shark is a biotic factor. Which case also shows a biotic factor acting on an organism?'),
            [
              [q('Nước biển ấm dần lên vào mùa hè làm nhiều đàn cá phải bơi xuống tầng nước sâu mát hơn', 'Warming summer seawater makes many schools of fish swim down into deeper, cooler layers'),
                q('Nhiệt độ nước biển là yếu tố không sống (vô sinh) hay là một sinh vật sống?', 'Is seawater temperature a non-living abiotic factor or a living organism?')],
              [q('Cây phong lan rừng đứng nhờ trên cành cây cổ thụ cao để hứng được nhiều ánh nắng hơn', 'A wild orchid perches on a tall forest tree branch to reach much better sunlight'),
                q('Cây cổ thụ là sinh vật sống tác động tới cây phong lan, đúng là nhân tố hữu sinh.', 'The tall tree is a living organism affecting the orchid—a clear biotic factor.'), true],
              [q('Những trận mưa lớn kéo dài nhiều ngày làm nước vùng cửa sông bớt mặn đi hẳn so với trước', 'Heavy rain lasting several days makes estuary water much less salty than before'),
                q('Mưa lớn và độ mặn của nước thuộc nhân tố vô sinh hay nhân tố hữu sinh?', 'Do heavy rainfall and water salinity belong to abiotic or biotic factors?')],
              [q('Những cơn gió mạnh thổi suốt đêm làm gãy rụng nhiều nhánh cây lớn ở rừng ven bờ biển', 'Strong wind blowing all night snaps many large tree branches along the coastal forest'),
                q('Gió thổi là yếu tố không sống trong tự nhiên; câu nào có một sinh vật khác tác động lên sinh vật?', 'Wind is a non-living condition—which option shows another living thing acting on an organism?')]
            ],
            q('Cây cổ thụ là sinh vật sống giúp cây phong lan có chỗ đứng cao đón nắng, nên đó là nhân tố hữu sinh; còn nhiệt độ nước, mưa và gió đều là nhân tố vô sinh.',
              'The tall tree is a living organism supporting the orchid, making it a biotic factor; seawater warmth, rain, and wind are all abiotic factors.'),
            { svg: figP1, alt: q('Cá mập xám và cá ép nâu trong nước xanh nhạt cạnh khung dấu hỏi.', 'Grey shark and brown remora in pale blue water beside a question mark.') }),
          mc('b8ep-p2', 'find-error',
            q('Bạn Bảo nói: “Cá ép dính trên mình cá mập là để hút máu cá mập.” Bạn Bảo nhầm ở đâu?',
              'Bao says: “Remoras stick to sharks in order to suck the shark’s blood.” Where is Bao wrong?'),
            [
              [q('Nhầm vì cá ép thật ra ngậm miệng hút lớp nhớt ngoài da cá mập chứ không phải hút máu', 'Wrong because the remora actually uses its mouth to suck skin mucus instead of blood'),
                q('Cá ép bám bằng miệng hay bằng cái đĩa trên đỉnh đầu, và nó ăn những thứ gì?', 'Does the remora cling with its mouth or its head disc, and what does it actually eat?')],
              [q('Nhầm vì cá ép là cá con của cá mập nên chỉ bám dưới bụng để được cá mập mẹ nuôi lớn', 'Wrong because remoras are baby sharks that cling underneath to be fed by their mother'),
                q('Cá ép có phải cá con của cá mập không, hay đó là hai loài khác hẳn nhau?', 'Are remoras baby sharks, or are they two completely different species?')],
              [q('Nhầm vì cá ép chỉ ăn da chết của cá mập, rỉa tới đâu thì da lành tới đó, không ăn món nào khác nữa', 'Wrong because remoras eat only dead shark skin, healing it wherever they nibble, and nothing else at all'),
                q('Lúc cá mập xé mồi, cá ép đang bám gần đó sẽ làm gì?', 'When the shark tears its prey, what does a remora riding nearby do?')],
              [q('Nhầm vì đĩa bám chỉ để bám quá giang, không hút máu; cá ép ăn mẩu vụn và giáp xác nhỏ', 'Wrong: the disc only clings for rides, never sucks blood; remoras eat scraps and crustaceans'),
                q('Đĩa trên đầu chỉ dùng để bám quá giang; cá ép ăn mẩu vụn thức ăn và giáp xác nhỏ trên da.', 'The head disc only holds on for rides; remoras feed on scraps and small skin crustaceans.'), true]
            ],
            q('Cái đĩa trên đỉnh đầu cá ép chỉ để bám quá giang, không dùng để hút máu; cá ép rời ra ăn mẩu vụn khi cá mập ăn mồi và ăn giáp xác nhỏ bám trên da.',
              'The head disc is strictly for clinging, not sucking blood; remoras eat falling food scraps and small crustaceans on the shark’s skin.'),
            { svg: figP2, alt: q('Cá mập xám có cá ép nâu bám dưới bụng cạnh khung dấu hỏi.', 'Grey shark with brown remora attached underneath beside a question mark.') }),
          mc('b8ep-p3', 'what-if',
            q('Giả sử ở một vùng biển, cá mập, cá đuối và rùa biển bị đánh bắt gần hết. Chuyện gì dễ xảy ra với quần thể cá ép ở đó?',
              'Suppose sharks, rays, and sea turtles are nearly fished out in one sea area. What is likely to happen to the remora population there?'),
            [
              [q('Ít chỗ bám, cá ép phải tự bơi nhiều và khó kiếm thức ăn hơn nên số lượng cá ép dễ giảm', 'With few hosts left, remoras must swim harder and find less food, so numbers likely fall'),
                q('Mất phần lớn vật chủ lớn khiến cá ép vừa tốn sức tự bơi vừa ít mẩu vụn và giáp xác để ăn.', 'Losing most large hosts forces remoras to swim harder with less food, so their population drops.'), true],
              [q('Số lượng cá ép tăng vọt lên nhanh chóng vì không còn cá mập bơi chung tranh chỗ ở nữa', 'Remora numbers surge rapidly because no sharks remain nearby to compete for living space'),
                q('Cá mập có phải đối thủ tranh chỗ của cá ép không, hay là vật chủ giúp cá ép đi xa và kiếm ăn?', 'Do sharks compete with remoras for space, or do they carry remoras and help them feed?')],
              [q('Số lượng cá ép giữ nguyên vì chúng đổi sang bám nhau thành từng chuỗi dài để đi kiếm ăn', 'Remora numbers stay the same because they switch to clinging to each other in long chains to find food'),
                q('Bám vô nhau thì có con nào chở giùm và làm rơi mẩu vụn không?', 'If they cling to each other, who does the carrying and drops the scraps?')],
              [q('Cá ép sẽ đẻ nhiều trứng hơn để bù lại, nên vài năm sau vẫn đông y như hồi trước', 'Remoras will lay more eggs to make up for it, so numbers soon match the old ones'),
                q('Lúc kiếm ăn khó hơn thì cá có dư sức để đẻ nhiều hơn không?', 'When food is harder to find, do fish have spare energy to lay more eggs?')]
            ],
            q('Khi cá mập, cá đuối và rùa biển gần hết, cá ép mất chỗ bám, phải tự bơi nhiều hơn và khó kiếm thức ăn hơn, nên số lượng quần thể cá ép dễ giảm.',
              'With sharks, rays, and turtles nearly gone, remoras lose rides and food sources and must swim more, so their population is likely to decline.'),
            { svg: figP3, alt: q('Hai con cá ép nâu bơi lẻ loi không có cá mập cạnh khung dấu hỏi.', 'Two brown remoras swimming alone without a shark beside a question mark.') }),
          {
            id: 'b8ep-p4', type: 'numeric', kind: 'compute',
            prompt: q('Giả sử nhóm nghiên cứu soi bụng 250 con cá ép; 80% số con có thức ăn trong bụng; trong số có thức ăn đó, 70% đã ăn giáp xác nhỏ. Có mấy con đã ăn giáp xác nhỏ?',
              'Suppose researchers examine 250 remoras; 80% have food in their stomachs; of those with food, 70% ate small crustaceans. How many remoras ate small crustaceans?'),
            figure: { svg: figP4, alt: q('Ba ô dữ kiện: soi 250 con; 80% có thức ăn; 70% trong số đó ăn giáp xác nhỏ; cùng ô dấu hỏi.', 'Three data tiles: 250 remoras; 80% had food; 70% of those ate crustaceans; plus a question mark.') },
            answer: 140, tolerance: 0, unit: q('con', 'remoras'),
            commonErrors: [
              { value: 175, feedback: q('Con đang lấy phần trăm của nhóm nào? Đề nói phần trăm thứ hai tính trong nhóm nào?', 'Which group did you take the percentage of? Which group does the second percentage refer to?') },
              { value: 200, feedback: q('Con đã dùng hết hai phần trăm trong đề chưa?', 'Have you used both percentages in the question?') },
              { value: 60, feedback: q('Đề hỏi nhóm đã ăn hay nhóm chưa ăn giáp xác nhỏ?', 'Does the question ask for those that ate crustaceans or those that did not?') }
            ],
            wrongFeedback: q('Nhóm nào phải tìm ra trước? Phần trăm còn lại tính trên nhóm đó hay trên tất cả?', 'Which group must you find first? Is the other percentage of that group or of all the fish?'),
            hint: q('Có mấy con còn thức ăn trong bụng? Từ nhóm đó, con tính tiếp bước nào?', 'How many had food inside? Starting from that group, what is the next step?'),
            explain: q('Số con có thức ăn: 250 × 80% = 200 con. Số con đã ăn giáp xác nhỏ: 200 × 70% = 140 con.',
              'Fish with food: 250 × 80% = 200 remoras. Fish that ate small crustaceans: 200 × 70% = 140 remoras.')
          },
          {
            id: 'b8ep-p5', type: 'order', kind: 'explain',
            prompt: q('Sắp xếp 5 chặng diễn ra khi cá ép quá giang cá mập để kiếm mẩu vụn thức ăn theo đúng thứ tự.',
              'Put these 5 stages of a remora hitching a ride on a shark to get food scraps in the right order.'),
            figure: { svg: figP5, alt: q('Năm ô số trống đánh số 1, 2, 3, 4, 5 nối nhau bằng mũi tên.', 'Five empty numbered boxes 1, 2, 3, 4, 5 joined by arrows.') },
            items: [
              { text: q('Cá ép bơi tới sát mình cá mập', 'The remora swims close to the shark') },
              { text: q('Áp đĩa bám trên đỉnh đầu vô da cá mập', 'It presses its head disc onto the shark’s skin') },
              { text: q('Các tấm trong đĩa dựng lên làm đĩa dính chặt', 'The disc plates rise so the disc holds tight') },
              { text: q('Đi theo tới chỗ cá mập ăn mồi', 'It rides along to where the shark feeds') },
              { text: q('Rời ra ăn mẩu vụn thức ăn', 'It detaches to eat falling food scraps') }
            ],
            wrongFeedback: q('Chưa đúng trình tự. Con tìm xem chặng nào phải xảy ra rồi thì chặng kia mới bắt đầu được?', 'Not the right order yet. Which stage must happen before another can begin?'),
            hint: q('Thử lấy từng cặp thẻ mà hỏi: việc nào là nguyên nhân, việc nào là kết quả?', 'Take the cards in pairs and ask: which one is the cause and which is the result?'),
            explain: q('Cá ép bơi tới sát cá mập, áp đĩa trên đỉnh đầu vô da, dựng các tấm làm đĩa dính chặt, đi theo tới chỗ cá mập ăn mồi, rồi rời ra ăn mẩu vụn.',
              'The remora swims close, presses its head disc onto the skin, raises the plates to stick tight, rides to where the shark eats, and detaches for scraps.')
          },
          mc('b8ep-p6', 'real-world',
            q('Bảng bốn con vật lớn giả sử (dài 1 tới 8 m, có sẵn 0 tới 9 con): cá ép hợp con dài từ 3 m trở lên, tối đa 3 con bám. Chọn con nào?',
              'Four supposed large hosts (length 1 to 8 m, 0 to 9 remoras): a remora fits a host at least 3 m long with at most 3 remoras. Which one?'),
            [
              [q('Con A, vì chưa có con cá ép nào đang bám sẵn (0 con)', 'Host A, because 0 remoras are currently riding on it'),
                q('Con A chưa có cá ép nào bám, nhưng chiều dài của nó có đủ 3 m không?', 'Host A has no remoras yet, but does its length reach 3 m?')],
              [q('Con B, vì là con vật dài nhất cả bảng tới 8 m', 'Host B, because it is the longest host at 8 m'),
                q('Con B đủ dài, nhưng số cá ép đang bám sẵn có vượt mức cho phép không?', 'Host B is long enough, but does the number already attached go over the limit?')],
              [q('Con C, vì dài 5 m và mới có sẵn 2 con cá ép đang bám', 'Host C, as 5 m length and 2 remoras fit both rules'),
                q('Con C đạt cả hai điều kiện: dài 5 m, và mới có 2 con đang bám.', 'Host C meets both conditions: 5 m long, with only 2 remoras attached.'), true],
              [q('Con D, vì dài 2,5 m khá gọn và đang có sẵn 6 con bám', 'Host D, with 2.5 m length and 6 remoras already on it'),
                q('Con D có đạt được điều kiện nào trong hai điều kiện không?', 'Does host D meet either of the two conditions?')]
            ],
            q('Con A quá ngắn, chỉ 1 m; con B quá đông, tới 9 con bám; con D vừa ngắn vừa đông. Chỉ con C (dài 5 m; có sẵn 2 con) đạt cả hai điều kiện.', 'Host A is too short at 1 m; host B too crowded with 9; host D is both short and crowded. Only host C (5 m; 2 attached) meets both conditions.'),
            { svg: figP6, alt: q('Bảng bốn con vật lớn giả sử A, B, C, D với cột chiều dài (m) và số cá ép đang bám sẵn.', 'Table of four supposed large hosts A, B, C, D listing length (m) and remoras already attached.') })
        ]
      },
      apply: {
        intro: q('Hai tình huống giả sử ở thuỷ cung và phòng nghiên cứu, cùng một tình huống khi nhà mình đi ghe ra đảo.',
          'Two supposed aquarium and research-lab cases, plus one boat-trip situation with your family.'),
        questions: [
          mc('b8ep-a1', 'real-world',
            q('Giả sử thuỷ cung có hai bể cá ép cùng loài, nước và thức ăn; từ bữa vách bể phải phủ lớp chống rêu mới, cá bám chút là tuột. Nghi gì và nhân viên kiểm sao?',
              'Suppose an aquarium has two identical remora tanks; after coating the right tank wall with anti-algae paint, remoras keep slipping off. Suspect what and how check?'),
            [
              [q('Nghi cá bể phải bị đói nên yếu sức; nhân viên cho bể phải ăn gấp đôi trong 5 ngày rồi đếm số phút cá bám', 'Suspect the right-tank fish are hungry and weak; staff double their food for 5 days, then count minutes attached'),
                q('Hai bể vốn được cho ăn giống nhau; vậy thứ gì mới đổi ở bể phải?', 'Both tanks were fed the same; so what has changed in the right one?')],
              [q('Nghi nước bể phải lạnh hơn bể trái; nhân viên làm ấm nước bể phải rồi đếm số phút cá bám trong 5 ngày', 'Suspect the right tank is colder; staff warm its water, then count how many minutes the fish stick over 5 days'),
                q('Đề cho biết nước hai bể ra sao? Con đọc lại coi thứ gì khác nhau.', 'What does the question say about the water in both tanks? Reread to find what differs.')],
              [q('Nghi cá bể phải già hơn nên đĩa bám yếu; nhân viên bắt mấy con hay tuột qua bể rùa biển rồi theo dõi', 'Suspect the right-tank fish are older with weak discs; staff move those that slip into the sea-turtle tank and watch'),
                q('Trước bữa đó cá bể phải bám được bình thường; có phải tự nhiên chúng già đi không?', 'The right-tank fish held on fine before that day; did they suddenly grow old?')],
              [q('Nghi lớp phủ mới làm khó bám; treo mỗi bể 1 tấm có phủ và 1 tấm không phủ cùng cỡ, đếm 5 ngày', 'New coating hinders grip; hang 1 coated and 1 uncoated equal plate per tank for 5 days'),
                q('Treo cả tấm phủ mới lẫn tấm không phủ cùng cỡ trong từng bể và đếm số phút bám suốt 5 ngày kiểm rất chắc.', 'Hanging equal coated and uncoated plates in each tank and timing attachment over 5 days tests the coating cleanly.'), true]
            ],
            q('Nghi lớp phủ chống rêu mới làm cá khó bám. Nhân viên treo vô mỗi bể 1 tấm có lớp phủ mới và 1 tấm không phủ cùng cỡ, rồi đếm số phút cá bám trên mỗi tấm trong 5 ngày.',
              'Suspect the new anti-algae coating hinders grip. Staff hang 1 coated and 1 uncoated equal-sized plate in each tank and count attachment minutes over 5 days.'),
            { svg: figA1, alt: q('Hai khung bể cá ép: bể trái cá bám vách, bể phải có dải xám lớp phủ mới cá trượt xuống cạnh dấu hỏi.', 'Two remora tank frames: left fish sticking, right tank with grey new coating strip and fish slipping beside a question mark.') }),
          mc('b8ep-a2', 'real-world',
            q('Giả sử nhóm nghiên cứu muốn biết cá ép đang bám có đỡ tốn sức hơn lúc tự bơi không. So sao cho công bằng?',
              'Suppose researchers want to check whether a riding remora uses less effort than a free-swimming one. How compare fairly?'),
            [
              [q('Đo một con cá ép đang bám trong nước ấm rồi đo một con khác tự bơi trong nước lạnh, mỗi kiểu 1 lần', 'Measure one attached remora in warm water and a different swimming remora in cold water, 1 trial each'),
                q('Khác con cá, khác nhiệt độ nước và chỉ đo 1 lần thì làm sao biết khác biệt là do bám hay tự bơi?', 'Different fish, water temperatures, and just 1 trial mix variables—how can you isolate riding vs swimming?')],
              [q('Cùng nhóm cá ép đó, cùng nước ấm và tốc độ nước chảy như nhau, đo lượng oxygen cá dùng trong 10 phút, mỗi kiểu 5 lần', 'Use the same remoras, water warmth, and flow speed; measure oxygen used in 10 min across 5 trials each way'),
                q('Giữ nguyên cùng nhóm cá, nhiệt độ, tốc độ dòng chảy và đo oxygen 10 phút lặp 5 lần mỗi kiểu là phép so công bằng.', 'Keeping fish, temperature, and flow speed identical while measuring 10-min oxygen use 5 times each way is fair.'), true],
              [q('Chỉ đo lượng oxygen nhóm cá ép dùng trong 10 phút lúc chúng đang bám yên, lặp lại đúng 5 lần liên tiếp', 'Measure only how much oxygen the remoras use during 10 min while attached, repeated across 5 trials'),
                q('Không đo đối chứng lúc chúng tự bơi trong cùng dòng nước thì lấy gì so xem kiểu nào đỡ tốn sức hơn?', 'Without measuring the same fish while free-swimming in the same flow, what can you compare against?')],
              [q('Nhìn qua thành bể trong 10 phút xem cá ép đang bám hay đang bơi trông có vẻ mệt hơn rồi ghi kết luận', 'Watch through the tank glass for 10 min to judge whether attached or swimming fish look more tired'),
                q('Nhìn bằng mắt thường có đo chính xác được lượng sức cá ép tiêu tốn như đo lượng oxygen dùng không?', 'Can eyeballing how tired a fish looks measure energy use as reliably as measuring oxygen consumption?')]
            ],
            q('Dùng cùng những con cá ép đó, cùng nhiệt độ nước và cùng tốc độ nước chảy, đo lượng oxygen cá dùng trong 10 phút cho cả lúc bám và lúc tự bơi, lặp lại mỗi kiểu 5 lần.',
              'Use the same remoras at the same water temperature and flow speed, measuring oxygen consumed over 10 min both attached and free-swimming across 5 trials each.'),
            { svg: figA2, alt: q('Hai khung bể đối chứng: trái cá ép tự bơi, phải cá ép bám lên tấm xám cạnh dấu hỏi.', 'Two comparison tank frames: left remora swimming free, right remora attached to a grey plate beside a question mark.') }),
          {
            id: 'b8ep-a3', type: 'open', kind: 'explain',
            prompt: q('Nhà mình ngồi ghe ra đảo, em nhỏ thấy con cá ép lội sát mạn ghe, chồm người ra tính chụp. Con nói gì và làm gì?',
              'Your family rides a boat to an island; a younger sibling sees a remora near the side and leans out to grab it. What do you say and do?'),
            figure: { svg: figA3, alt: q('Khung trung tính vẽ thân ghe đơn giản và con cá ép nâu cạnh mạn ghe cùng dấu hỏi.', 'Neutral frame with a simple boat hull and a brown remora near the side beside a question mark.') },
            points: [
              q('Kéo em ngồi xuống giữa ghe, kiểm tra áo phao đang mặc chắc.', 'Pull your sibling to sit in the middle of the boat, life jacket on.'),
              q('Nói rõ chồm ra mạn ghe rất dễ rớt xuống biển.', 'Explain clearly that leaning over the side risks falling into the sea.'),
              q('Rủ em ngồi yên coi cá từ trong ghe và chỉ cho người lớn xem.', 'Invite them to watch safely from inside and point it out to adults.')
            ],
            model: q('Em ơi, ngồi xuống giữa ghe đi, chồm ra mạn ghe dễ rớt xuống biển lắm! Mình kéo em ngồi vô trong, chỉnh lại áo phao cho chắc rồi rủ em ngồi yên nhìn con cá ép và chỉ cho ba mẹ coi cùng.',
              'Sit down in the middle of the boat—leaning over the side can make you fall into the sea! I pull my sibling back inside, check their life jacket, and invite them to watch safely and show our parents.'),
            explain: q('Câu trả lời tốt kéo em ngồi xuống giữa ghe có mặc áo phao, giải thích chồm ra dễ rớt nước, rồi rủ em ngồi yên xem và chỉ cho người lớn.',
              'A strong answer pulls the child to the middle with a life jacket on, warns of falling overboard, and suggests watching safely with adults.')
          }
        ],
        mission: q('Nhiệm vụ ở nhà (làm trên bàn, KHÔNG cần cá thật): lấy một món đồ chơi có giác hút bằng cao su (không có thì nhờ người lớn đưa cái móc hút trong bếp, KHÔNG dùng móc đang treo đồ); ấn vô 3 mặt: kiếng cửa sổ, mặt bàn gỗ, bìa cứng; đếm coi dính được mấy giây, tối đa 60 giây; mỗi mặt làm 3 lần; kẻ bảng; viết 2 câu: mặt nào dính lâu nhất, và cái đĩa của cá ép giống, khác cái giác hút đó ở điểm nào.',
          'At-home task (on a table, NO real fish needed): take a rubber suction-cup toy (or ask an adult for a spare kitchen suction hook, NOT one holding anything); press it onto 3 surfaces: window glass, wooden table, cardboard; count how many seconds it sticks (up to 60 s), 3 times each; make a table; write 2 sentences on which surface held longest and how a remora’s disc is similar to and different from that suction cup.')
      },
      review: {
        cards: [
          { id: 'b8ep-r1', front: q('Cá ép bám lên mình cá mập bằng bộ phận nào, nằm ở đâu?', 'Which body part does a remora use to cling to a shark, and where is it?'),
            back: q('Bằng cái đĩa bám hình bầu dục do vây lưng biến đổi, nằm ngay trên đỉnh đầu cá ép.', 'An oval suction disc modified from its dorsal fin, sitting right on top of its head.') },
          { id: 'b8ep-r2', front: q('Vì sao cái đĩa bám của cá ép dính chặt được vô da cá mập?', 'Why does a remora’s suction disc hold tightly onto shark skin?'),
            back: q('Cá ép áp đĩa vô da rồi dựng các tấm xếp ngang lên làm áp suất trong đĩa nhỏ hơn bên ngoài nên nước ép chặt.', 'Pressing the disc and raising its crosswise plates lowers inside pressure so seawater presses it tight.') },
          { id: 'b8ep-r3', front: q('Cá ép được lợi gì khi quá giang trên mình cá mập?', 'What benefits does a remora get from riding on a shark?'),
            back: q('Đi xa mà ít phải bơi, ăn mẩu vụn khi cá mập ăn mồi và ăn giáp xác nhỏ kí sinh trên da.', 'Travels far with less swimming, eats falling scraps when the shark feeds, and eats skin crustaceans.') },
          { id: 'b8ep-r4', front: q('Nghiên cứu tìm thấy hai con số thật nào ở cá ép?', 'What two real numbers did scientists report about remoras?'),
            back: q('Trong 401 con thuộc 6 loài, ở một loài có 7 trên 10 bụng có thức ăn chứa giáp xác nhỏ; đĩa bám có tới 26 hàng tấm.', 'Across 401 fish of 6 species, in one species 7 of 10 fed stomachs held crustaceans; discs have up to 26 plate rows.') },
          { id: 'b8ep-r5', front: q('Cần nhớ quy tắc an toàn nào khi đi ghe và khi có người rớt nước?', 'What safety rule applies on boats and if someone falls into the water?'),
            back: q('Đi ghe phải mặc áo phao, không chồm ra ngoài. Có người rớt nước: la to, ném phao, đừng nhảy xuống, gọi 114 hoặc 113.', 'Wear a life jacket on boats and never lean out. Person in water: shout, throw a float, never jump in, call 114 or 113.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
