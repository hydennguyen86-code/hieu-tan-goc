/* Lesson: b8-winged-fruit — Trái dầu xoay tít giữa phố: hai cái cánh dài đó giúp gì cho cây? /
 * Spinning dau fruits: what do those two long wings do for the tree?
 * Mở rộng KHTN 8 — Sinh học: Nhân tố sinh thái & Quần thể (nhân tố vô sinh, cạnh tranh, mật độ).
 *
 * Nguồn tham khảo (đọc ngày 2026-12-31; các mục ghi [trích] chỉ đọc phần đã kiểm chứng;
 * các liên kết ngoài không thuộc YouTube được bỏ tiền tố https:// do bộ lọc URL của công cụ):
 * - Smith và cộng sự 2015 (pmc.ncbi.nlm.nih.gov/articles/PMC4485961/) [trích]:
 *   thả trái của 13 loài cây họ dầu từ đài cao 30 m trong rừng; 90% đáp xuống trong 10,5 m; cánh rộng so với khối lượng và gió mạnh thì đi xa hơn.
 * - Sasaki 2008 (pmc.ncbi.nlm.nih.gov/articles/PMC2805504/) [trích]:
 *   cánh mọc từ đài hoa; chi Dầu có hai cánh; trái chín xoay trong không khí; trái lớn và nặng nên phần nhiều rớt quanh cây mẹ.
 * - Jøker và Nguyễn Đức Tố Lưu 2002, Đại học Copenhagen (researchprofiles.ku.dk/da/publications/628c6a20-84e9-11df-928f-000ea68e967b) [trích]:
 *   cánh dài 11 tới 14 cm; 1 kg có chừng 260 trái; hạt nảy mầm sau chừng 4 ngày trong vườn ươm.
 * - GẤU BÉO GM, https://www.youtube.com/watch?v=uxF1hsJRIv4 [đọc trọn lời thoại, tiếng Việt]:
 *   trái cây họ dầu có cánh từ đài hoa, hạt chúc xuống, cánh xoay làm rơi chậm, nhờ gió rời cây mẹ.
 * - Dodge Nature Center, https://www.youtube.com/watch?v=NM3BJr4XGtY [đọc trọn lời thoại, tiếng Anh]:
 *   hạt cây phong xoay khi rơi; không phải hạt nào cũng thành cây.
 * - AN TOÀN: tai nạn xe hay cành cây đè là ca cấp cứu, gọi 115 hoặc 113 (QĐ 1166/QĐ-TTg, đang chuyển tiếp).
 *
 * Ghi chú: các tình huống thí nghiệm, số liệu câu hỏi (c1, c2, p4, p6, a1, a2) và trò 1 đều là giả sử phục vụ luyện tập.
 */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card, D = KL.widgets['b8-winged-fruit/lab'].model.draw;
  var path = D.path, rect = D.rect, circle = D.circle, tallTree = D.tallTree,
    wingedFruit = D.wingedFruit, windArrows = D.windArrows, sprout = D.sprout, ground = D.ground;

  var INK = '#0f172a', BLUE = '#2563eb', GREEN = '#15803d', RED = '#dc2626',
    AMBER = '#d97706', SLATE = '#64748b', LINE = '#334155',
    NUT = '#78350f', SUN = '#eab308', SOIL = '#713f12';

  function nbVi(s) {
    return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')
      .replace(/(\d) (m|cm|kg|m²|giờ|ngày|lần|lượt|trái|cây|câu|dải)(?![a-zà-ỹ²³])/g, '$1\u00a0$2');
  }
  function nbEn(s) {
    return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')
      .replace(/(\d) (m|cm|kg|m²|h|hours?|days?|times?|trials?|fruits?|trees?|seedlings?|strips?|cases?)(?![a-z²³])/g, '$1\u00a0$2');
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
    ground(24, 140, 204) + tallTree(58, 140, 102) +
    wingedFruit(126, 86, 1.0, true) + wingedFruit(178, 114, 0.9, true) +
    rect(252, 32, 132, 120, '#f8fafc', SLATE, 2, 12, ' stroke-dasharray="6 4"') +
    same(318, 104, '?', RED, 40) +
    lab(200, 206, 'hai cánh giúp gì cho cây?', 'what do two wings do?', BLUE),
    244
  );

  var figDrift = card(
    rect(14, 14, 372, 142, '#f8fafc', SLATE, 2, 10) +
    ground(24, 134, 352) + tallTree(60, 134, 96) +
    windArrows(102, 60, 56, 2) +
    wingedFruit(202, 86, 1.0, true) +
    circle(324, 42, 14, SUN, AMBER, 1.6) +
    sprout(308, 134) + sprout(340, 134) +
    lab(200, 190, 'xoay rơi chậm, gió đẩy xa', 'spins slow, wind drifts far', BLUE),
    226
  );

  var figRealNum = card(
    lab(200, 26, 'Hai số thật về trái dầu', 'Two real fruit facts', INK) +
    rect(4, 62, 392, 58, '#eff6ff', BLUE, 2, 10) +
    lab(200, 86, 'Thả 30 m: 9/10 trong 10 m', '30 m drop: 9/10 in 10 m', BLUE) +
    rect(4, 132, 392, 58, '#fff7ed', AMBER, 2, 10) +
    lab(200, 154, 'Cánh 11–14 cm; 260 trái/kg', 'Wings 11–14 cm; 260/kg', AMBER),
    208
  );

  var figSummary = card(
    tallTree(64, 120, 74) + wingedFruit(132, 86, 0.9, true) +
    windArrows(220, 72, 48, 2) + sprout(316, 120) +
    path('M200,136 V266', '#cbd5e1', 2) +
    lab(102, 166, 'xoay chậm', 'spins slow', BLUE) +
    lab(298, 166, 'gió: vô sinh', 'wind: abiotic', AMBER) +
    lab(102, 228, 'ít chen chúc', 'less crowded', GREEN) +
    lab(298, 228, 'đứng trên lề', 'stay off road', RED),
    274
  );

  var figC1 = card(
    rect(16, 20, 214, 146, '#f8fafc', LINE, 2, 10) +
    ground(26, 142, 194) + tallTree(62, 142, 96) +
    circle(86, 132, 7, NUT, '#451a03', 1.6) +
    wingedFruit(172, 104, 0.95, true) +
    rect(246, 36, 136, 114, '#f8fafc', SLATE, 2, 12, ' stroke-dasharray="6 4"') +
    same(314, 106, '?', RED, 38) +
    lab(200, 206, 'trái cụt cánh sao rớt gần?', 'why did wingless drop close?', RED),
    246
  );

  var figC2 = card(
    rect(16, 20, 102, 144, '#f8fafc', LINE, 2, 10) +
    wingedFruit(67, 108, 1.15, true) +
    rect(128, 20, 102, 144, '#f8fafc', LINE, 2, 10) +
    circle(179, 108, 10, NUT, '#451a03', 1.6) +
    rect(246, 36, 136, 114, '#f8fafc', SLATE, 2, 12, ' stroke-dasharray="6 4"') +
    same(314, 106, '?', RED, 38) +
    lab(200, 206, 'thử cách nào chắc nhất?', 'which test is clearest?', BLUE),
    246
  );

  var figP1 = card(
    rect(16, 20, 214, 146, '#f8fafc', LINE, 2, 10) +
    ground(26, 142, 194) + wingedFruit(92, 96, 1.0, true) +
    go(120, 88, 184, 88, BLUE, 3.5) +
    rect(246, 36, 136, 114, '#f8fafc', SLATE, 2, 12, ' stroke-dasharray="6 4"') +
    same(314, 106, '?', RED, 38) +
    lab(200, 206, 'chuyện nào cùng kiểu?', 'which case matches this?', BLUE),
    246
  );

  var figP2 = card(
    rect(16, 20, 214, 146, '#f8fafc', LINE, 2, 10) +
    ground(26, 142, 194) + tallTree(62, 142, 86) +
    wingedFruit(190, 130, 0.9, false) +
    rect(246, 36, 136, 114, '#f8fafc', SLATE, 2, 12, ' stroke-dasharray="6 4"') +
    same(314, 106, '?', RED, 38) +
    lab(200, 206, 'bạn Tú nhầm ở đâu?', 'where is Tu wrong?', RED),
    246
  );

  var figP3 = card(
    rect(16, 20, 214, 146, '#f8fafc', LINE, 2, 10) +
    ground(26, 142, 194) + tallTree(122, 142, 94) +
    rect(246, 36, 136, 114, '#f8fafc', SLATE, 2, 12, ' stroke-dasharray="6 4"') +
    same(314, 106, '?', RED, 38) +
    lab(200, 206, 'mùa lặng gió thì sao?', 'what if the season is calm?', AMBER),
    246
  );

  var figP4 = card(
    rect(8, 14, 186, 64, '#fff7ed', AMBER, 2, 10, ' class="p4-tile"') +
    lab(101, 38, '20 000 trái', '20 000 fruits', AMBER) +
    rect(206, 14, 186, 64, '#eff6ff', BLUE, 2, 10, ' class="p4-tile"') +
    lab(299, 38, '90% gần gốc', '90% near base', BLUE) +
    rect(8, 88, 186, 64, '#f0fdf4', GREEN, 2, 10, ' class="p4-tile"') +
    lab(101, 112, '4% mọc cây', '4% sprout', GREEN) +
    rect(206, 88, 186, 64, '#f8fafc', SLATE, 2, 10, ' stroke-dasharray="6 4"') +
    same(299, 130, '?', RED, 30) +
    lab(200, 198, 'mọc được mấy cây con?', 'how many seedlings grow?', RED),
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
      ['A', '2', '1'],
      ['B', '8', '12'],
      ['C', '6', '3'],
      ['D', '4', '7']
    ];
    var s = lab(50, 28, 'Ô đất', 'Patch', INK) +
      lab(176, 28, 'Nắng (giờ)', 'Sun (h)', AMBER) +
      lab(314, 28, 'Cây/m²', 'Per m²', BLUE) +
      path('M4,62 H396', SLATE, 2);
    rows.forEach(function (r, i) {
      var y0 = 68 + 68 * i;
      s += rect(4, y0, 392, 64, '#ffffff', '#94a3b8', 1.4, 6,
        ' class="trow" data-patch="' + r[0] + '" data-sun="' + r[1] + '" data-crowd="' + r[2] + '"') +
        same(50, y0 + 40, r[0], INK) +
        same(176, y0 + 40, r[1], INK) +
        same(314, y0 + 40, r[2], INK);
    });
    return card(s + lab(200, 364, 'chọn khoảng đất nào hợp?', 'which ground patch fits?', BLUE), 404);
  })();

  var figA1 = card(
    rect(16, 20, 214, 146, '#f8fafc', LINE, 2, 10) +
    ground(26, 142, 194) + tallTree(64, 142, 86) +
    rect(112, 42, 44, 100, '#cbd5e1', LINE, 2, 4) +
    tallTree(186, 142, 86) +
    rect(246, 36, 136, 114, '#f8fafc', SLATE, 2, 12, ' stroke-dasharray="6 4"') +
    same(314, 106, '?', RED, 38) +
    lab(200, 206, 'nghi gì và kiểm sao?', 'suspect what and test how?', BLUE),
    246
  );

  var figA2 = card(
    rect(16, 20, 102, 144, '#f8fafc', LINE, 2, 10) +
    wingedFruit(67, 108, 1.0, false) +
    rect(128, 20, 102, 144, '#f8fafc', LINE, 2, 10) +
    wingedFruit(179, 112, 1.25, false) +
    rect(246, 36, 136, 114, '#f8fafc', SLATE, 2, 12, ' stroke-dasharray="6 4"') +
    same(314, 106, '?', RED, 38) +
    lab(200, 206, 'so trái nặng nhẹ sao?', 'compare light vs heavy?', BLUE),
    246
  );

  var figA3 = card(
    /* Không vẽ trẻ em dưới lòng đường */
    rect(16, 20, 214, 146, '#f8fafc', LINE, 2, 10) +
    rect(26, 118, 194, 34, '#64748b', INK, 1.8, 4) +
    path('M42,135 H82 M104,135 H144 M166,135 H206', '#f8fafc', 3) +
    wingedFruit(122, 88, 1.0, true) +
    rect(246, 36, 136, 114, '#f8fafc', SLATE, 2, 12, ' stroke-dasharray="6 4"') +
    same(314, 106, '?', RED, 38) +
    lab(200, 206, 'con nói gì và làm gì?', 'what do you say and do?', INK),
    246
  );

  var altDrift = q('Cây dầu thân nâu cao thẳng tán xanh lá, gió mũi tên xanh dương đẩy trái dầu hai cánh cam đỏ xoay rơi chậm tới đất trống có nắng vàng và cây con xanh.',
    'Tall brown tree with green canopy; blue wind arrows push a spinning two-winged orange-red fruit toward sunny open soil with green seedlings.');
  var altReal = q('Hai khung số thật: thả trái từ đài 30 m có 9 trên 10 trái rơi trong ~10 m; cánh dài 11 tới 14 cm, chừng 260 trái mỗi kí.',
    'Two real-fact cards: dropped from 30 m, 9 of 10 fruits land within ~10 m; wings measure 11–14 cm with ~260 fruits per kg.');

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
    id: 'b8-winged-fruit',
    version: 1,
    minutes: 30,
    summary: q('Bài mở rộng Nhân tố sinh thái: cuối mùa nắng, trăm trái dầu xoay tít như chong chóng trên phố; hai cánh dài đó giúp gì cho cây?',
      'An Ecological Factors extension: late in the dry season, winged fruits spin like tiny helicopters down the street—how do two wings help?'),
    terms: [
      q('môi trường sống', 'habitat'),
      q('nhân tố sinh thái', 'ecological factor'),
      q('nhân tố vô sinh', 'abiotic factor'),
      q('nhân tố hữu sinh', 'biotic factor'),
      q('ánh sáng', 'light'),
      q('cạnh tranh', 'competition'),
      q('quần thể', 'population'),
      q('mật độ', 'density'),
      q('trọng lượng', 'weight'),
      q('lực cản của không khí', 'air resistance')
    ],
    videos: [
      { kind: 'video', lang: 'vi', source: 'GẤU BÉO GM', verified: '2027-01-01',
        title: q('Những hạt giống biết bay', 'Seeds that can fly (in Vietnamese)'),
        url: 'https://www.youtube.com/watch?v=uxF1hsJRIv4' },
      { kind: 'video', lang: 'en', source: 'Dodge Nature Center', verified: '2027-01-01',
        title: q('Hạt cây phong xoay như chong chóng (tiếng Anh)', 'Maple seeds: nature’s helicopters'),
        url: 'https://www.youtube.com/watch?v=NM3BJr4XGtY' }
    ],
    steps: {
      hook: {
        scenario: q('Cuối mùa nắng, con đứng chờ đèn đỏ trên con đường có hàng dầu cổ thụ. Một cơn gió thổi qua, cả trăm trái màu nâu đỏ rời ngọn cây, xoay tít như chong chóng rồi từ từ đáp xuống lề đường. Con lượm một trái lên coi: một hột tròn bằng viên bi lớn, trên đầu mọc hai cái cánh dài hơn gang tay con nít.',
          'Late in the dry season, you wait at a traffic light beneath tall street trees. A breeze sends hundreds of reddish-brown fruits spinning like helicopters onto the pavement. Picking one up, you see a marble-sized seed topped with two long wings.'),
        prompt: q('Hai cái cánh dài trên đầu trái dầu có ích lợi chính là gì đối với cây dầu con?',
          'What is the main benefit of those two long wings on the fruit for the young tree?'),
        figure: { svg: figHook, alt: q('Cây dầu thân nâu tán xanh trên đất nâu, hai trái dầu có cánh cam đỏ xoay rơi xuống cạnh dấu hỏi.', 'Tall brown tree with green canopy above soil, two spinning orange-red winged fruits falling beside a question mark.') },
        options: [
          { text: q('Giúp trái bay ngược lên cao như chim để tìm các cành cây cao khác đậu vào', 'To lift the fruit upward like a bird so it can perch on higher tree branches') },
          { text: q('Làm trái xoay và rơi chậm lại để gió đẩy ra xa gốc mẹ, bớt phải cạnh tranh', 'To make the fruit spin and fall slowly so wind carries it away from crowding') },
          { text: q('Làm trái nặng thêm để cắm thẳng thật sâu xuống ngay dưới gốc cây mẹ mát rượi', 'To weigh the fruit down so it drills straight into the shady soil by the trunk') }
        ],
        answer: 1,
        reveal: q('Hai cánh mọc từ đài hoa giúp trái xoay tròn và rơi chậm nhờ lực cản của không khí. Rơi càng lâu, gió càng đẩy trái dạt ra xa bóng râm và rễ cây mẹ.',
          'Two wings grown from the flower calyx make the fruit spin and slow down through air resistance. Falling longer lets wind carry it away from the parent tree’s shade and roots.')
      },
      explore: {
        intro: q('Trái mẫu giả sử ở trò 1: đáp xuống cách gốc 8 m. Con đoán trước rồi mới xem kết quả. Mỗi câu chỉ tính lần đầu.',
          'Supposed sample fruit in game 1: lands 8 m from the trunk. Guess first, then see the result. Only your first guess counts.'),
        widget: 'b8-winged-fruit/lab',
        tasks: [
          { id: 'b8xc-t1', auto: true, text: q('Mở Rớt gần hay xa? Đoán đúng ngay lần đầu ở 4 câu.', 'Open Closer or farther? Get 4 cases right on the first guess.') },
          { id: 'b8xc-t2', auto: true, text: q('Mở Thứ nào lo việc này? Đoán đúng ngay lần đầu ở 4 câu.', 'Open Which one does this? Get 4 cases right on the first guess.') },
          { id: 'b8xc-t3', auto: false, text: q('Tự trả lời rồi đánh dấu: ở trò 1, thay đổi nào làm trái rớt gần hơn, xa hơn hay vẫn thế?', 'Answer for yourself, then tick: in game 1, which changes make the fruit land closer, farther, or the same?') }
        ]
      },
      why: {
        blocks: [
          {
            type: 'chain',
            title: q('Vì sao hai cánh giúp hạt dầu tìm chỗ sống mới', 'Why two wings help seeds reach open ground'),
            items: [
              { svg: figDrift, alt: altDrift,
                text: q('Hột nặng chúc xuống, hai cánh xoè làm trái xoay; **lực cản của không khí** giúp rơi chậm.', 'The heavy seed points down, wings spin, and **air resistance** slows the fall.') },
              { svg: figDrift, alt: altDrift,
                text: q('Rơi lâu hơn nên gió (**nhân tố vô sinh**) có thì giờ đẩy trái dạt ra xa gốc cây mẹ.', 'Falling longer gives wind (an **abiotic factor**) time to push the fruit farther away.') },
              { svg: figDrift, alt: altDrift,
                text: q('Dưới gốc mẹ thiếu **ánh sáng** và **mật độ** cao; xa gốc ít **cạnh tranh**, dễ lớn hơn.', 'Under the trunk, **light** is dim and **density** is high; open soil means less **competition**.') }
            ]
          },
          { type: 'callout', kind: 'myth', text: q('Cánh giúp trái bay lên cao như chim? Không: trái luôn rơi xuống, cánh chỉ làm nó rơi chậm lại.', 'Do wings lift the fruit like a bird? No: it always falls downward; wings only slow the drop.') },
          {
            type: 'check',
            question: mc('b8xc-c1', 'explain',
              q('Giả sử một trái dầu bị sâu cắn cụt mất hai cánh, rời cùng cành, cùng lúc, cùng cơn gió với một trái lành; trái cụt rớt ngay sát gốc. Vì sao?',
                'Suppose insects chew both wings off a fruit, and it drops from the same branch in the same gust as a whole fruit, landing right by the trunk. Why?'),
              [
                [q('Vì khi mất hai cái cánh đi thì trọng lượng của trái dầu bỗng tăng nặng hơn trước nhiều', 'Because losing both wings suddenly makes the fruit weigh much more than before'),
                  q('Bị cắn mất cánh thì trái nặng thêm hay nhẹ bớt?', 'Does losing its wings make the fruit heavier or lighter?')],
                [q('Vì cơn gió trên cao chỉ thổi lùa trúng những trái còn lành chứ không chạm vào trái cụt', 'Because the breeze up high only blows against intact fruits and misses wingless ones'),
                  q('Hai trái rời cùng cành, cùng lúc. Gió có chừa riêng trái nào không?', 'Both left the same branch at the same time. Would the wind skip one of them?')],
                [q('Vì trái cụt không xoay được nên rơi vèo xuống, gió chưa kịp đẩy sang bên thì đã chạm đất', 'Because it cannot spin, it drops fast and lands before the wind can push it aside'),
                  q('Không có cánh tạo lực cản, trái rơi vèo xuống đất nên gió không kịp đẩy dạt ra xa.', 'Without wings slowing its fall, the fruit drops straight down before wind can push it sideways.'), true],
                [q('Vì trái cụt cánh bị cành cây mẹ giữ chặt lại gần thân cho tới khi cơn gió hoàn toàn lắng xuống', 'Because the parent tree holds wingless fruits close to the trunk until the wind dies down'),
                  q('Con đọc lại đề: trái cụt còn dính trên cành hay đã rời cành?', 'Read the question again: is the wingless fruit still on the branch or has it let go?')]
              ],
              q('Mất hai cánh nên trái không xoay được, lực cản nhỏ khiến nó rơi rất nhanh; gió chưa kịp đẩy sang bên thì trái đã chạm đất sát gốc.',
                'Without wings the fruit cannot spin, so low air resistance makes it fall fast before wind has time to push it sideways.'),
              { svg: figC1, alt: q('Cây dầu thân nâu tán xanh: hạt tròn nâu không cánh rớt ngay sát gốc, còn trái lành hai cánh đang xoay xa hơn cạnh dấu hỏi.', 'Tall tree: a wingless brown seed drops right by the trunk while a winged fruit spins farther out beside a question mark.') })
          },
          {
            type: 'chain',
            title: q('Hai con số thật về trái cây họ dầu', 'Two real facts about winged tree fruits'),
            items: [
              { svg: figRealNum, alt: altReal,
                text: q('Thả trái 13 loài họ dầu từ đài cao 30 m: cứ 10 trái thì 9 trái đáp trong chừng 10 m.', 'Dropped from a 30 m tower across 13 species, 9 of 10 fruits land within ~10 m.') },
              { svg: figRealNum, alt: altReal,
                text: q('Cánh trái dầu dài chừng 11 tới 14 cm, và một kí trái có chừng 260 trái.', 'Each fruit wing measures about 11 to 14 cm, and 1 kg holds roughly 260 fruits.') }
            ]
          },
          { type: 'callout', kind: 'myth', text: q('Đó là cánh hoa dầu? Không: đó là trái, hai cánh mọc từ đài hoa, trong hột có mầm cây con.', 'Are those flower petals? No: it is a fruit; the wings grow from the calyx, and the seed holds a sprout.') },
          {
            type: 'check',
            question: mc('b8xc-c2', 'real-world',
              q('Giả sử nhóm muốn biết có đúng nhờ cánh mà trái dầu dạt xa hơn không. Cách kiểm chứng nào chắc nhất?',
                'Suppose a group wants to test whether the wings truly carry fruits farther. Which test is clearest?'),
              [
                [q('20 trái cùng cỡ, người lớn thả cùng ban công, cùng quạt ngang: 10 nguyên, 10 cắt cánh dán vô thân', '20 same-size fruits dropped by an adult from one balcony in same fan: 10 intact, 10 wings cut and taped to seed'),
                  q('Giữ cùng cỡ, khối lượng (dán mẩu cánh vô thân), độ cao và quạt gió cho 10 trái mỗi nhóm mới chắc.', 'Matching size, total mass (taping cut wings onto the seed), drop height, and fan across 10 each tests wings cleanly.'), true],
                [q('Thả một nắm trái dầu còn đủ hai cánh so với một nắm trái me nặng hơn nhiều rồi đo chỗ rớt', 'Drop a handful of intact winged fruits alongside much heavier tamarind pods and measure where they land'),
                  q('Hai loại trái này khác nhau mấy thứ? Vậy khác biệt là do thứ nào?', 'How many things differ between these fruits? So which one caused the difference?')],
                [q('Chỉ nhờ người lớn thả 20 trái dầu còn nguyên hai cánh từ ban công rồi ghi lại nơi từng trái đáp', 'Have an adult drop only 20 intact winged fruits from the balcony and record where each one lands'),
                  q('Đo xong chỗ rớt rồi thì con so với nhóm nào?', 'Once you know where they land, which group would you compare them with?')],
                [q('Sau cơn giông lớn ra công viên đếm xem có bao nhiêu trái dầu nằm rải rác trên bãi cỏ dưới đất', 'Walk through the park after a big storm and count how many winged fruits lie scattered on the grass'),
                  q('Trái nằm trên cỏ thì có biết nó rời từ cành nào, lúc gió ra sao không?', 'Can a fruit on the grass tell you which branch it left, or how the wind blew?')]
              ],
              q('Người lớn thả 20 trái cùng cỡ từ cùng ban công với cùng quạt ngang: 10 trái nguyên và 10 trái cắt cánh dán mẩu cánh lên thân để giữ nguyên khối lượng, rồi đo chỗ rớt.',
                'An adult drops 20 same-size fruits from one balcony in the same fan: 10 intact and 10 with cut wings taped to the seed to keep mass equal, then measures landing distances.'),
              { svg: figC2, alt: q('Hai khung so sánh: bên trái trái dầu đủ hai cánh cam đỏ, bên phải hạt tròn nâu không cánh cạnh dấu hỏi.', 'Two comparison frames: intact two-winged fruit on left, wingless seed nut on right beside a question mark.') })
          },
          { type: 'callout', kind: 'warning', text: q('Không chạy xuống đường nhặt trái, không đứng dưới cây lúc giông. Có người bị xe tông, cành đè: la to gọi người lớn, gọi 115 hoặc 113.',
            'Never run into traffic for fruit or stand under trees in storms. Crash or fallen branch: shout for an adult, call 115 or 113.') }
        ]
      },
      summary: {
        figure: { svg: figSummary, alt: q('Tóm tắt: hai cánh giúp xoay rơi chậm, gió vô sinh đẩy xa giảm cạnh tranh; không chạy xuống lòng đường nhặt trái.', 'Summary: wings slow the fall, abiotic wind pushes far to reduce crowding; never run into traffic.') },
        keyPoints: [
          { svg: figDrift, alt: altDrift, text: q('Hai cánh mọc từ đài hoa giúp trái xoay và rơi chậm lại.', 'Two calyx wings make the fruit spin and fall more slowly.') },
          { svg: figDrift, alt: altDrift, text: q('Gió là nhân tố vô sinh đẩy trái đang rơi dạt ra xa.', 'Wind is an abiotic factor pushing falling fruits sideways away.') },
          { svg: figDrift, alt: altDrift, text: q('Xa gốc mẹ có thêm ánh sáng và giảm cạnh tranh mật độ.', 'Away from the trunk means more light and less density competition.') },
          { svg: figRealNum, alt: altReal, text: q('Thả từ 30 m, 9 trên 10 trái vẫn đáp trong vòng 10 m.', 'Dropped from 30 m, 9 of 10 fruits still land within 10 m.') },
          { svg: figA3, alt: q('Không chạy xuống đường nhặt trái hay đứng dưới cây lúc giông.', 'Never run into traffic for fruit or stand under trees in storms.'), text: q('Không chạy xuống đường nhặt trái hay đứng dưới cây lúc giông.', 'Never run into traffic or stand under trees during storms.') }
        ],
        links: [
          { lesson: 'b8-ecological-factors', note: q('Nối bài Nhân tố sinh thái: phân biệt nhân tố vô sinh (gió, ánh sáng) và hữu sinh.', 'Links to Ecological Factors: distinguishing abiotic (wind, light) and biotic factors.') },
          { lesson: 'b8-populations-communities', note: q('Nối bài Quần thể và quần xã: mật độ quần thể và cạnh tranh cùng loài ở cây con.', 'Links to Populations and Communities: population density and competition among seedlings.') }
        ]
      },
      practice: {
        questions: [
          mc('b8xc-p1', 'connect',
            q('Nối bài Nhân tố sinh thái: hạt dầu nhờ gió (nhân tố vô sinh) mang đi. Chuyện nào dưới đây cũng nhờ nhân tố vô sinh?',
              'Link to Ecological Factors: winged fruits ride wind (an abiotic factor). Which case below also uses an abiotic factor?'),
            [
              [q('Trái bần rớt xuống rạch rồi trôi theo con nước ròng, tấp vô một bãi bùn ở xa', 'A mangrove apple drops in a canal, drifts off on the tide to a far mudbank'),
                q('Dòng nước là nhân tố vô sinh của môi trường, giống như gió đưa trái dầu đi xa.', 'Flowing water is an abiotic factor of the environment, just like wind carrying winged fruits.'), true],
              [q('Bông cỏ may có gai nhỏ dính chặt vào ống quần người đi làm ruộng qua bờ cỏ', 'Barbed burrs of lovegrass cling tightly to the trousers of a farmer walking past'),
                q('Thứ gì mang hạt cỏ đi? Thứ đó có phải sinh vật sống không?', 'What carries the grass seeds? Is it a living thing?')],
              [q('Con sóc rừng nhặt hạt cây đem tha đi giấu rải rác dưới mấy gốc đất xa tổ', 'A forest squirrel gathers tree nuts and buries them under soil far from its nest'),
                q('Thứ gì mang hạt cây đi? Nó thuộc phần sống hay phần không sống của môi trường?', 'What carries the nuts? Is it a living or a non-living part of the environment?')],
              [q('Con chim ăn trái chín ngọt trên cành cao rồi bay xa thả hột xuống bãi đất khác', 'A bird eats sweet ripe fruit in the treetops and drops the seeds across another field'),
                q('Hột này đi xa nhờ ai? Gió với con chim có cùng một nhóm nhân tố không?', 'Who takes this seed far away? Are wind and a bird the same kind of factor?')]
            ],
            q('Nước chảy cũng là nhân tố vô sinh (phần không sống của môi trường), còn người, sóc và chim đều là nhân tố hữu sinh.',
              'Flowing water is an abiotic (non-living) factor, whereas people, squirrels, and birds are all biotic factors.'),
            { svg: figP1, alt: q('Trái dầu hai cánh đang rơi, bên cạnh có mũi tên xanh dương chỉ sang phải, cạnh khung dấu hỏi.', 'A falling two-winged fruit with a blue arrow pointing right, beside a question mark.') }),
          mc('b8xc-p2', 'find-error',
            q('Bạn Tú nói: “Trái dầu nào bay xa gốc nhất thì chắc chắn sẽ lớn thành cây to.” Bạn Tú nhầm ở đâu?',
              'Tu says: “Whichever winged fruit drifts farthest from the trunk is guaranteed to grow into a big tree.” Where is Tu wrong?'),
            [
              [q('Nhầm vì trái càng bay xa thì càng khô, tới lúc đáp xuống là mầm trong hột chết hết rồi', 'Wrong because the farther it flies the more it dries, so the sprout inside is dead on landing'),
                q('Một trái rơi chừng mấy giây thì chạm đất? Chừng đó có đủ làm khô hột không?', 'How many seconds does a fruit take to land? Is that long enough to dry out a seed?')],
              [q('Nhầm vì cây dầu con chỉ mọc được khi đứng thật sát trong bóng râm tối dưới gốc mẹ', 'Wrong because young oil trees can only sprout inside deep shade right under the parent trunk'),
                q('Dưới gốc cây mẹ thì nắng nhiều hay ít? Cây con cần gì để lớn?', 'Is there much sun under the parent tree? What does a seedling need to grow?')],
              [q('Nhầm vì trái bay xa là trái có cánh to, mà cánh to thì hột bên trong luôn nhỏ xíu, yếu hơn', 'Wrong because fruits that fly far have big wings, and big wings always mean a tiny weak seed'),
                q('Đề có nói gì về cỡ hột không? Con thử hỏi: chỗ trái đáp xuống là chỗ nào?', 'Does the question say anything about seed size? Try asking: what kind of place did it land on?')],
              [q('Nhầm vì xa gốc chỉ bớt chen chúc; rớt lên mái tôn, xi măng thiếu đất nước vẫn hỏng', 'Wrong: distance only cuts crowding; on a tin roof with no soil or water it fails'),
                q('Xa gốc chỉ giảm cạnh tranh; muốn thành cây còn phải đáp trúng chỗ có đất ẩm, nước và ánh sáng hợp.', 'Distance only reduces competition; a seedling still needs moist soil, water, and suitable light to grow.'), true]
            ],
            q('Rơi xa gốc chỉ giúp bớt bị cây mẹ che nắng và tranh nước; nếu rớt lên mái tôn, lề xi măng hoặc nơi thiếu đất, nước, ánh sáng thì hạt vẫn không thành cây.',
              'Landing far away only reduces competition; if it falls on a tin roof, concrete, or dry barren ground without soil, water, and light, it still cannot grow.'),
            { svg: figP2, alt: q('Cây dầu đứng một bên, một trái dầu hai cánh nằm trên đất ở xa, cạnh khung dấu hỏi.', 'A tall tree on one side and a two-winged fruit lying far away on the ground, beside a question mark.') }),
          mc('b8xc-p3', 'what-if',
            q('Giả sử cả mùa trái dầu rụng năm đó trời hoàn toàn lặng gió. Chuyện gì dễ xảy ra với lứa cây con?',
              'Suppose the entire fruit-fall season that year stays completely windless. What is likely to happen to the new seedlings?'),
            [
              [q('Hai cánh tự vỗ mạnh để đưa toàn bộ số trái bay đi xa gốc y hệt như khi có gió lớn', 'The two wings flap on their own to carry every fruit just as far as in a strong breeze'),
                q('Cánh trái dầu có cử động được như cánh chim không?', 'Can these wings move by themselves the way bird wings do?')],
              [q('Đa số rơi sát gốc mẹ, mật độ cây con cao, cạnh tranh ánh sáng và nước gắt nên nhiều cây chết', 'Most land by the trunk, raising density and competition for light and water so weak ones die'),
                q('Lặng gió khiến trái rơi dồn quanh gốc mẹ, mật độ dày và cạnh tranh ánh sáng, nước làm nhiều cây con chết.', 'Without wind, fruits pile up by the trunk, causing high density and fierce competition that kills many seedlings.'), true],
              [q('Tất cả hạt đều nằm im không bao giờ nảy mầm cho tới khi nào có cơn bão thổi qua vào năm sau', 'Every seed stays frozen and refuses to sprout until a storm finally blows through next year'),
                q('Hột cần thứ gì mới nảy mầm? Trong đó có gió không?', 'What does a seed need in order to sprout? Is wind on that list?')],
              [q('Cây con mọc sát gốc mẹ càng đông thì càng che nắng cho nhau nên cả lứa đều lớn vọt nhanh hơn', 'Crowding tightly under the parent tree shades seedlings better so the whole batch grows much taller'),
                q('Mười cây con chung một chỗ thì mỗi cây được nhiều hay ít nước, nắng hơn?', 'If ten seedlings share one spot, does each get more or less water and sun?')]
            ],
            q('Trời lặng gió nên đa số trái rớt dồn sát gốc mẹ; mật độ cây con quá cao, cạnh tranh ánh sáng, nước và chất khoáng gay gắt khiến nhiều cây yếu rồi chết.',
              'With no wind, most fruits drop close to the trunk; high seedling density drives fierce competition for light, water, and minerals, so many weak ones die.'),
            { svg: figP3, alt: q('Cây dầu thân nâu tán xanh đứng trên dải đất nâu, cạnh dấu hỏi.', 'Tall brown tree with a green canopy standing on brown soil, beside a question mark.') }),
          {
            id: 'b8xc-p4', type: 'numeric', kind: 'compute',
            prompt: q('Giả sử một cây dầu rụng 20 000 trái; 90% đáp xuống gần gốc và không cây con nào lớn nổi. Trong số trái còn lại, 4% mọc thành cây con. Có mấy cây con?',
              'Suppose one tree drops 20 000 fruits; 90% land near the trunk and none survive. Of the remaining fruits, 4% grow into seedlings. How many seedlings?'),
            figure: { svg: figP4, alt: q('Ba ô số liệu: 20 000 trái; 90% đáp gần gốc; 4% số còn lại mọc thành cây con; cùng ô dấu hỏi.', 'Three data tiles: 20 000 fruits; 90% near base; 4% of the rest sprout; plus question mark.') },
            answer: 80, tolerance: 0, unit: q('cây', 'seedlings'),
            commonErrors: [
              { value: 800, feedback: q('4% này là của phần nào? Con đọc lại chữ "còn lại"?', '4% of which part? Read the words "the rest" again?') },
              { value: 720, feedback: q('Con đang tính trên nhóm trái nào? Nhóm đó có cây nào lớn nổi không?', 'Which group of fruits are you working with? Does anything in that group grow up?') },
              { value: 2000, feedback: q('Đây là số trái hay số cây con? Còn một bước nữa không?', 'Is this a number of fruits or of seedlings? Is there one more step?') }
            ],
            wrongFeedback: q('Con chia trái làm hai nhóm: gần gốc và còn lại. Nhóm nào mới mọc được cây con?', 'Split the fruits into two groups: near the trunk, and the rest. Which group can grow?'),
            hint: q('Tìm coi nhóm còn lại có mấy trái trước, rồi mới tính tiếp phần mọc được?', 'First find how many fruits are in the remaining group, then how many of those sprout?'),
            explain: q('Số trái rớt xa gốc là 20 000 × 10 : 100 = 2 000 trái. Số cây con mọc được là 2 000 × 4 : 100 = 80 cây.',
              'Far-landing fruits: 20 000 × 10 / 100 = 2 000. Surviving seedlings: 2 000 × 4 / 100 = 80 seedlings.')
          },
          {
            id: 'b8xc-p5', type: 'order', kind: 'explain',
            prompt: q('Sắp xếp 5 chặng hành trình của trái dầu từ trên cành tới khi mọc thành cây con theo đúng thứ tự.',
              'Put these 5 stages of a winged fruit’s journey from branch to sprouting seedling in the right order.'),
            figure: { svg: figP5, alt: q('Năm ô số trống đánh số 1, 2, 3, 4, 5 nối nhau bằng mũi tên.', 'Five empty numbered boxes 1, 2, 3, 4, 5 joined by arrows.') },
            items: [
              { text: q('Trái chín rời cành', 'Ripe fruit leaves the branch') },
              { text: q('Hột chúc xuống, hai cánh xoè phía trên', 'Seed tilts down, two wings spread above') },
              { text: q('Trái xoay và rơi chậm lại', 'Fruit spins and slows its fall') },
              { text: q('Gió đẩy trái dạt sang bên', 'Wind pushes the fruit sideways') },
              { text: q('Trái đáp xuống đất trống, mầm mọc rễ', 'Fruit lands on open soil and roots sprout') }
            ],
            wrongFeedback: q('Chưa đúng trình tự. Con tìm xem chặng nào phải xảy ra rồi thì chặng kia mới bắt đầu được?', 'Not the right order yet. Which stage must happen before another can begin?'),
            hint: q('Bắt đầu từ khoảnh khắc trái vừa tách khỏi cành cây trước khi vào không khí?', 'Start with the moment the ripe fruit detaches from the branch before falling?'),
            explain: q('Trái chín rời cành, hột chúc xuống và hai cánh xoè phía trên, trái xoay rơi chậm lại, gió đẩy dạt sang bên rồi đáp xuống đất trống mọc rễ.',
              'The ripe fruit leaves the branch, seed points down with wings above, spins slowly, drifts with wind, and lands on open soil to root.')
          },
          mc('b8xc-p6', 'real-world',
            q('Bảng bốn khoảng đất giả sử (nắng 2 tới 8 giờ, 1 tới 12 cây con trên 1 m²): đội trồng rừng cần ít nhất 5 giờ nắng và không quá 4 cây con khác trên 1 m². Chọn ô nào?',
              'Four supposed ground patches (sun 2 to 8 h, 1 to 12 seedlings per 1 m²): foresters need at least 5 h sun and at most 4 other seedlings per 1 m². Which patch?'),
            [
              [q('Ô A, vì chỉ có 1 cây con khác trên 1 m² là thưa nhất', 'Patch A, because 1 other seedling per 1 m² is least crowded'),
                q('Ô A thưa cây thật. Còn 2 giờ nắng thì đã tới mức cần chưa?', 'Patch A is uncrowded. But do 2 hours of sun reach what is needed?')],
              [q('Ô B, vì nhận tới 8 giờ nắng mỗi ngày là nhiều nắng nhất', 'Patch B, because 8 h of sun daily is the brightest spot'),
                q('Ô B nhiều nắng thật. Còn 12 cây con thì có quá mức cho phép không?', 'Patch B is sunny. But do 12 seedlings go over the limit?')],
              [q('Ô C, vì có 6 giờ nắng và 3 cây con trên 1 m² đều đạt chuẩn', 'Patch C, because 6 h sun and 3 seedlings per 1 m² pass both'),
                q('Đúng rồi: 6 giờ nắng là hơn mức 5 giờ, còn 3 cây con thì dưới mức 4 cây.', 'Right: 6 hours of sun is above the 5 needed, and 3 seedlings is under the limit of 4.'), true],
              [q('Ô D, vì có 4 giờ nắng gần đủ và thưa hơn ô B nhiều', 'Patch D, because 4 h sun is close and it is less crowded than B'),
                q('Hơn ô này, kém ô kia chưa đủ. Con so 4 giờ nắng và 7 cây con với hai mức đề ra xem?', 'Beating other patches is not enough. Compare 4 hours of sun and 7 seedlings with the two limits?')]
            ],
            q('Ô A chỉ có 2 giờ nắng, chưa tới 5 giờ. Ô B có 12 cây con, quá mức 4 cây. Ô D không đạt mức nào. Chỉ ô C đạt cả hai.', 'Patch A has only 2 hours of sun, below the 5 needed. Patch B has 12 seedlings, over the limit of 4. Patch D meets neither. Only patch C meets both.'),
            { svg: figP6, alt: q('Bảng bốn khoảng đất giả sử A, B, C, D với cột số giờ nắng mỗi ngày và số cây con khác trên 1 m².', 'Table of four supposed ground patches A, B, C, D showing daily sun hours and other seedlings per 1 m².') })
        ]
      },
      apply: {
        intro: q('Hai tình huống giả sử ngoài phố và trong nhóm nghiên cứu, cùng một tình huống an toàn trên đường.',
          'Two supposed street and study cases, plus one real road-safety moment.'),
        questions: [
          mc('b8xc-a1', 'real-world',
            q('Giả sử hai hàng dầu hai bên đường cùng tuổi, cùng cao; từ hôm bên phải xây xong toà nhà lớn, trái bên phải toàn rớt sát gốc, bên trái vẫn dạt xa. Nghi gì và kiểm sao?',
              'Suppose two same-age, same-height tree rows line a street; after a tall building rises on the right, right-side fruits land by the trunk while left ones drift far. Suspect what and test how?'),
            [
              [q('Nghi hàng cây bên phải bị sâu cắn cánh trái; lượm 20 trái mỗi bên, đếm coi có mấy trái cụt cánh', 'Suspect insects bite the wings on the right side; pick up 20 fruits from each side and count broken wings'),
                q('Kiểm vậy cũng được một ý. Mà đề nói chuyện đổi từ bữa nào?', 'That checks one idea. But on which day does the question say things changed?')],
              [q('Nghi toà nhà chắn gió; đo gió hai bên cùng giờ, người lớn thả 20 trái giống nhau cùng cao độ 3 ngày', 'Suspect building blocks wind; measure wind both sides, adult drops 20 matching fruits over 3 days'),
                q('Đo tốc độ gió hai bên cùng giờ và nhờ người lớn thả 20 trái giống nhau từ cùng độ cao trong 3 ngày kiểm tra rất chắc.', 'Measuring wind on both sides at the same hour and having an adult drop 20 matching fruits over 3 days tests this cleanly.'), true],
              [q('Nghi đất bên phải khô hơn; tưới thêm nước cho hàng bên phải 3 ngày liền rồi đo coi trái rớt cách gốc mấy mét', 'Suspect soil on the right is drier; water that row for 3 days, then see where the fruits land'),
                q('Trái đã rời cành rồi thì nước dưới gốc có đẩy nó đi được không?', 'Once a fruit has left the branch, can water at the roots push it along?')],
              [q('Nghi năm nay trái bên phải nặng hơn; cân 20 trái bên phải rồi chờ mùa sau cân lại lần nữa', 'Suspect this year fruits on the right are heavier; weigh 20 of them, then weigh again next season'),
                q('Chỉ cân một bên thì con biết nặng hơn bên kia không?', 'If you weigh only one side, can you tell it is heavier than the other?')]
            ],
            q('Nghi toà nhà lớn chắn mất luồng gió. Nhóm đo tốc độ gió hai bên cùng giờ, người lớn thả 20 trái giống nhau từ cùng độ cao mỗi bên, đo chỗ rớt trong 3 ngày.',
              'Suspect the tall building blocks wind. Measure wind speed on both sides at the same hour, have an adult drop 20 matching fruits from the same height on each side, and measure over 3 days.'),
            { svg: figA1, alt: q('Hai cây dầu, ở giữa có một khối nhà cao màu xám trên dải đất nâu, cạnh khung dấu hỏi.', 'Two tall trees with a tall grey building between them on brown soil, beside a question mark.') }),
          mc('b8xc-a2', 'real-world',
            q('Giả sử nhóm muốn biết trái dầu nặng hay trái nhẹ dạt xa hơn trong gió. So sao cho công bằng?',
              'Suppose a group wants to test whether heavier or lighter winged fruits drift farther in wind. How compare fairly?'),
            [
              [q('Lấy trái dầu nặng còn đủ hai cánh so với trái dầu nhẹ đã cắt cụt cánh rồi thả trước quạt gió', 'Compare heavy fruits with full wings against light fruits whose wings were cut off before a fan'),
                q('Hai nhóm này khác nhau mấy thứ? Vậy khác biệt là do thứ nào?', 'How many things differ between the two groups? So which one caused the difference?')],
              [q('Thả nhóm trái nhẹ từ tầng 3 lúc gió mạnh, còn nhóm trái nặng thả từ tầng 1 lúc trời lặng gió', 'Drop light fruits from floor 3 in strong wind and heavy fruits from floor 1 in calm air'),
                q('Một bên được thả cao hơn, gió cũng mạnh hơn. Vậy so còn công bằng không?', 'One side is dropped higher and in stronger wind. Is that still fair?')],
              [q('Chỉ chọn 10 trái dầu nhẹ thả cùng độ cao trước quạt đo chỗ rớt mà không thả nhóm trái nặng', 'Drop only 10 light fruits from one height in front of a fan without testing any heavy fruits'),
                q('Chỉ có một loại thì con lấy gì để so?', 'With only one kind, what would you compare it with?')],
              [q('Hai nhóm trái cùng cỡ cánh, chỉ khác khối lượng, người lớn thả cùng độ cao, cùng quạt 10 lượt', 'Two same-wing groups differing in mass, adult drops from same height in same fan, 10 trials each'),
                q('Giữ cùng cỡ cánh, độ cao và quạt gió, chỉ khác khối lượng trong 10 lượt mỗi nhóm mới công bằng.', 'Keeping wing size, drop height, and fan identical while varying only mass across 10 trials each is fair.'), true]
            ],
            q('Chọn hai nhóm trái cùng cỡ cánh, chỉ khác khối lượng; người lớn thả từ cùng độ cao, cùng chiếc quạt thổi ngang, mỗi nhóm 10 lượt rồi đo chỗ rớt.',
              'Pick two groups with the same wing size differing only in mass; an adult drops them from the same height in front of the same fan for 10 trials each.'),
            { svg: figA2, alt: q('Hai khung so sánh: bên trái trái dầu nhỏ nhẹ hơn, bên phải trái dầu lớn nặng hơn có cùng kiểu cánh cạnh dấu hỏi.', 'Two comparison frames: smaller lighter winged fruit on left, larger heavier winged fruit on right beside a question mark.') }),
          {
            id: 'b8xc-a3', type: 'open', kind: 'explain',
            prompt: q('Gió thổi, trái dầu xoay tít đáp xuống giữa lòng đường, em nhỏ tính chạy theo chụp. Con nói gì và làm gì?',
              'A breeze spins a winged fruit down onto the roadway, and a young sibling starts to run after it. What do you say and do?'),
            figure: { svg: figA3, alt: q('Lòng đường xám có vạch trắng và một trái dầu đang xoay đáp xuống cạnh khung dấu hỏi trung tính.', 'Grey roadway with white lane dashes and a spinning winged fruit descending beside a neutral question mark.') },
            points: [
              q('Giữ tay em lại ngay trên lề đường, không cho bước xuống lòng đường.', 'Hold their hand back on the pavement—do not let them step into traffic.'),
              q('Giải thích xe đang chạy rất nhanh, tài xế không thắng kịp, rất nguy hiểm.', 'Explain moving vehicles cannot brake in time, making the road dangerous.'),
              q('Rủ em lượm trái nằm sẵn trên lề hoặc trong sân khi có người lớn.', 'Invite them to pick up fruits already on the pavement or yard with an adult.')
            ],
            model: q('Khoan em ơi, đứng lại trên lề nha! Đừng chạy xuống lòng đường chụp trái dầu, xe đang chạy nhanh tài xế thắng không kịp nguy hiểm lắm. Mình đứng yên trên vỉa hè hoặc lát có người lớn đi cùng mình lượm mấy trái nằm sẵn trong sân chơi vui hơn nè.',
              'Wait—stay right here on the pavement! Never run into the road after a fruit because fast traffic cannot stop in time. Let us stay safe on the footpath and pick up the fruits already lying in the yard with an adult instead.'),
            explain: q('Câu trả lời tốt giữ tay em lại trên lề ngay, nói rõ xe chạy không thắng kịp, rồi rủ em lượm trái nằm sẵn trên lề hoặc sân cùng người lớn.',
              'A strong answer holds the child back on the pavement immediately, explains traffic cannot stop in time, and suggests picking up fruits already on the footpath or yard with an adult.')
          }
        ],
        mission: q('Nhiệm vụ ở nhà (làm trong nhà, chân đứng trên sàn, không leo ghế, không ra ban công): cắt hai dải giấy giống nhau 3 × 15 cm; mỗi dải chẻ đôi một đầu dài 8 cm, đầu kia kẹp một kẹp giấy; dải 1 bẻ hai nhánh ra hai bên làm cánh, dải 2 để hai nhánh ép sát nhau; giơ tay thả cùng độ cao; người kia bấm giờ; mỗi dải 5 lượt; kẻ bảng; viết 2 câu: dải nào rơi lâu hơn, và hai nhánh giấy giống phần nào của trái dầu.',
          'At-home task (indoors, feet on floor, no climbing chairs or balconies): cut two identical 3 × 15 cm paper strips; split one end of each 8 cm down the middle and clip a paperclip to the other end; fold strip 1’s two flaps apart as wings, keep strip 2’s flaps flat together; drop from the same hand height while someone times; do 5 trials each; make a table; write 2 sentences on which strip fell longer and which fruit part the flaps match.')
      },
      review: {
        cards: [
          { id: 'b8xc-r1', front: q('Hai cái cánh dài trên trái dầu mọc từ đâu và giúp gì khi trái rơi?', 'Where do the two long wings grow from, and how do they help during the fall?'),
            back: q('Hai cánh mọc từ đài hoa, làm trái xoay tròn và tăng lực cản của không khí để trái rơi chậm lại.', 'They grow from the flower calyx, making the fruit spin so air resistance slows its fall.') },
          { id: 'b8xc-r2', front: q('Vì sao rơi chậm lại giúp trái dầu đi được xa gốc cây mẹ hơn?', 'Why does falling more slowly help a winged fruit land farther from the parent tree?'),
            back: q('Trái ở trong không khí càng lâu thì gió (nhân tố vô sinh) càng có nhiều thì giờ đẩy nó dạt sang bên.', 'The longer the fruit stays in the air, the more time wind (an abiotic factor) has to push it sideways.') },
          { id: 'b8xc-r3', front: q('Vì sao cây dầu con khó lớn nếu rớt ngay sát dưới gốc cây mẹ?', 'Why do young seedlings struggle if they land right under the parent tree?'),
            back: q('Dưới gốc cây mẹ thiếu ánh sáng, rễ cây mẹ giành nước và chất khoáng, lại có mật độ cây con cao dễ cạnh tranh.', 'Under the trunk there is little light, parent roots take water and minerals, and high density increases competition.') },
          { id: 'b8xc-r4', front: q('Hai cánh có giúp trái dầu bay ngược lên cao như chim không?', 'Do the two wings lift the fruit upward like a bird?'),
            back: q('Không: trái luôn rơi xuống vì trọng lượng; hai cánh chỉ làm nó xoay và rơi chậm lại trong không khí.', 'No: weight always pulls it downward; the two wings only make it spin and fall more slowly.') },
          { id: 'b8xc-r5', front: q('Cần nhớ quy tắc an toàn nào khi thấy trái dầu rơi gần đường hay lúc trời giông?', 'What safety rule applies when winged fruits fall near roads or during storms?'),
            back: q('Không chạy xuống đường nhặt trái, không đứng dưới cây lúc giông. Có người bị xe tông, cành đè: la to gọi người lớn, gọi 115 hoặc 113.', 'Never run into traffic for fruit or stand under trees in storms. Crash or fallen branch: shout for an adult, call 115 or 113.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
