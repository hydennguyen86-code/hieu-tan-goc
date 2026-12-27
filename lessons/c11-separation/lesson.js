/* Lesson: c11-separation — Phương pháp tách biệt và tinh chế hợp chất hữu cơ (Hoá học 11, Chương 3, Bài 11). */
/* Kiến thức chuẩn của chương trình Hoá học 11; mọi số liệu, tên người, tình huống là giả sử, tự đặt. Không chép câu chữ hay bài tập của sách.
 * Không dùng câu sinh theo tham số (hình phải vẽ theo từng tình huống). Không dùng PhET. Hình vẽ từ số liệu, test đo lại từ SVG.
 * Video: tên và link lấy từ YouTube ngày 2026-12-27, chưa ai xem hết. */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card, M = KL.widgets['c11-separation/separation-lab'].model, D = M.draw;
  var path = D.path, dot = D.dot, r1 = D.r1;
  var INK = '#0f172a', RED = '#dc2626', BLUE = '#1d4ed8', GREEN = '#15803d', ORANGE = '#b45309', GREY = '#94a3b8';
  function nb(s) { return s.replace(/(\d) (kN|N|km\/h|m\/s²|m\/s|km|cm|kg|m|s|giây|seconds?)(?![a-zà-ỹ\/])/g, '$1\u00a0$2'); }
  function q(vi, en) { return { vi: nb(vi), en: nb(en) }; }
  function lab(x, y, vi, en, fill, anchor) { return S.t(x, y, nb(vi), nb(en), { size: 22, weight: 700, fill: fill || INK, anchor: anchor }); }
  function same(x, y, s, fill, size) { return S.t(x, y, nb(s), nb(s), { size: size || 22, weight: 800, fill: fill || INK }); }
  function go(x1, y1, x2, y2, c, w) { return S.arrow(x1, y1, x2, y2, c || BLUE, w || 6); }
  function ground(y, c) { return path('M12,' + y + ' H388', c || GREY, 4); }
  function person(x, y, c) { return dot(x, y - 40, 8, '#f2c79b') + path('M' + x + ',' + (y - 30) + ' V' + (y - 14), c, 10, ' stroke-linecap="round"') + path('M' + (x - 6) + ',' + y + ' L' + x + ',' + (y - 13) + ' L' + (x + 6) + ',' + y, INK, 4, ' stroke-linejoin="round"'); }

  function big(x, y, s, fill, size) { return S.t(x, y, s, s, { size: size || 26, weight: 800, fill: fill || INK }); }
  function two(x, y, v, e, fill, size) { return S.t(x, y, v, e, { size: size || 24, weight: 800, fill: fill || INK }); }
  function tile(x, y, w, h, c) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="8" fill="' + (c || '#fff') + '" stroke="' + INK + '" stroke-width="2.5"/>'; }
  function flask(x, y, c) { return '<circle cx="' + x + '" cy="' + y + '" r="28" fill="' + c + '" stroke="' + INK + '" stroke-width="3"/>' + path('M' + (x - 8) + ',' + (y - 27) + ' v-22 M' + (x + 8) + ',' + (y - 27) + ' v-22', INK, 3); }
  function funnel(x, y, c1, c2) { return '<path d="M' + (x - 38) + ',' + y + ' H' + (x + 38) + ' V' + (y + 46) + ' L' + (x + 6) + ',' + (y + 78) + ' V' + (y + 96) + ' H' + (x - 6) + ' V' + (y + 78) + ' L' + (x - 38) + ',' + (y + 46) + ' Z" fill="#fff" stroke="' + INK + '" stroke-width="3"/><rect x="' + (x - 36) + '" y="' + (y + 12) + '" width="72" height="16" fill="' + c1 + '"/><rect x="' + (x - 36) + '" y="' + (y + 28) + '" width="72" height="17" fill="' + c2 + '"/>'; }
  function crystal(x, y, k) { return '<path d="M' + x + ',' + y + ' l' + 10 * k + ',' + 14 * k + ' l' + -10 * k + ',' + 24 * k + ' l' + -10 * k + ',' + -24 * k + ' Z" fill="#fff" stroke="#0284c7" stroke-width="3"/>'; }
  function flame(x, y) { return '<path d="M' + x + ',' + y + ' Q' + (x - 26) + ',' + (y - 18) + ' ' + (x - 4) + ',' + (y - 46) + ' Q' + (x + 26) + ',' + (y - 22) + ' ' + x + ',' + y + ' Z" fill="#f97316" stroke="#b91c1c" stroke-width="3"/>'; }
  var paper = M.paper;

  var figHook = card(paper(60, 8, 90, 120, [[0.5, 0, '#111827']]) + go(172, 66, 226, 66, INK) + paper(250, 8, 90, 120, [[0.5, 0.25, '#facc15'], [0.5, 0.55, '#a855f7'], [0.5, 0.9, '#2563eb']]), 138);

  /* learning part 1 */
  var figBoil = card(flask(80, 80, '#fde68a') + [66, 80, 94].map(function (x, i) { return dot(x, 20 - (i % 2) * 6, 6, RED); }).join('') + big(210, 56, '78 °C', RED, 32) + big(210, 100, '100 °C', BLUE, 32), 118);
  var figCool = card(path('M30,24 H90 L290,92', '#64748b', 16) + path('M30,24 H90 L290,92', '#fff', 8) + dot(310, 106, 7, RED) + '<rect x="292" y="120" width="46" height="24" fill="#fecaca" stroke="' + INK + '" stroke-width="3"/>' + lab(120, 110, 'nước lạnh', 'cold water', BLUE), 152);
  var figSteam = card(tile(20, 50, 110, 60, '#bbf7d0') + path('M46,64 l14,30 M74,62 l10,34 M100,64 l-8,32', '#15803d', 5) + go(74, 148, 74, 118, BLUE) + go(146, 60, 206, 60, INK) + '<rect x="230" y="20" width="110" height="92" fill="#fff" stroke="' + INK + '" stroke-width="3"/><rect x="232" y="34" width="106" height="20" fill="#facc15"/><rect x="232" y="54" width="106" height="56" fill="#93c5fd"/>', 156);

  /* learning part 2 */
  var figLiq = card(funnel(80, 12, '#f97316', '#93c5fd') + big(200, 50, '88%', '#c2410c', 32) + big(200, 100, '12%', BLUE, 32), 122);
  var figSolid = card('<path d="M50,16 H130 V30 L142,46 V116 H38 V46 L50,30 Z" fill="#fde68a" stroke="' + INK + '" stroke-width="3"/>' + path('M66,108 l10,-38 M90,108 l4,-44 M114,108 l-8,-36', '#92400e', 7) + go(164, 70, 212, 70, INK) + two(300, 66, 'tan ra', 'dissolves', '#92400e', 24), 128);
  var figCrys = card(tile(20, 30, 100, 76, '#fecaca') + big(70, 78, '55 g', INK, 30) + go(138, 68, 196, 68, BLUE) + tile(214, 30, 166, 76, '#dbeafe') + crystal(244, 48, 1.1) + crystal(274, 52, 1.1) + big(332, 78, '5 g', INK, 30), 118);

  /* learning part 3 */
  var figRace = card(paper(40, 8, 100, 124, [[0.3, 0.2, RED], [0.7, 0.8, BLUE]]) + go(170, 116, 170, 24, '#0284c7') + lab(284, 44, 'theo nước', 'with the water', BLUE) + lab(284, 98, 'bám giấy', 'clings to paper', RED), 142);
  var figRf = card(paper(40, 8, 90, 134, [[0.5, 0.5, RED]]) + path('M150,120 V75 M143,120 h14 M143,75 h14', RED, 4) + path('M180,120 V30 M173,120 h14 M173,30 h14', '#0284c7', 4) + big(286, 90, 'a : b', INK, 34) + big(150, 56, 'a', RED, 25) + big(206, 62, 'b', '#0284c7', 25), 152);

  /* questions */
  var figC1 = card(flask(80, 80, '#fde68a') + path('M170,110 V30', '#94a3b8', 14) + path('M170,110 V70', RED, 8) + big(262, 82, '78 °C', RED, 34), 122);
  var figC2 = card(tile(24, 34, 110, 60, '#fed7aa') + big(79, 74, '100', INK, 30) + tile(200, 34, 80, 60, '#fed7aa') + big(240, 74, '50', INK, 30) + big(300, 74, '+', INK, 30) + tile(318, 34, 72, 60, '#fed7aa') + big(354, 74, '50', INK, 30) + big(166, 76, '<', RED, 40), 118);
  var figP1 = card('<rect x="40" y="20" width="120" height="92" fill="#e0f2fe" stroke="' + INK + '" stroke-width="3"/>' + [70, 100, 130].map(function (x) { return '<ellipse cx="' + x + '" cy="94" rx="13" ry="11" fill="#dc2626" stroke="' + INK + '" stroke-width="2"/>'; }).join('') + big(270, 78, 'H₂O', BLUE, 40), 124);
  var figP2 = card(tile(30, 24, 130, 84, '#dbeafe') + [[60, 44], [104, 40], [134, 60], [70, 78], [110, 76]].map(function (p) { return '<rect x="' + p[0] + '" y="' + p[1] + '" width="20" height="16" rx="3" fill="#fff" stroke="#0284c7" stroke-width="2.5"/>'; }).join('') + go(180, 66, 236, 66, INK) + big(306, 82, '?', RED, 46), 120);
  var figP3 = card(tile(20, 30, 140, 66, '#bfdbfe') + big(90, 74, '100 °C', INK, 30) + tile(230, 30, 140, 66, '#fecaca') + big(300, 74, '200 °C', RED, 30), 112);
  var figP4 = card(tile(16, 26, 100, 62, '#fed7aa') + big(66, 67, '64', INK, 32) + go(130, 57, 176, 57, INK) + big(204, 67, '¾', BLUE, 34) + go(230, 57, 276, 57, INK) + big(306, 67, '¾', BLUE, 34) + big(362, 70, '?', RED, 40), 108);
  var figP5 = card(tile(24, 16, 100, 76, '#fecaca') + flame(74, 136) + go(142, 54, 194, 54, INK) + '<path d="M212,20 H288 L256,64 V98 H244 V64 Z" fill="#fff" stroke="' + INK + '" stroke-width="3"/>' + crystal(330, 36, 1.2) + crystal(362, 36, 1.2), 146);
  var figP6 = card(paper(30, 8, 90, 144, [[0.5, 0.6, '#7c3aed']]) + path('M140,130 V70 M133,130 h14 M133,70 h14', '#7c3aed', 4) + path('M280,130 V30 M273,130 h14 M273,30 h14', '#0284c7', 4) + two(204, 96, '4,5 cm', '4.5 cm', '#7c3aed', 24) + two(340, 80, '7,5 cm', '7.5 cm', '#0284c7', 24), 162);
  var figA1 = card('<path d="M50,24 H120 V112 H50 Z" fill="#fbbf24" stroke="' + INK + '" stroke-width="3"/><path d="M50,24 Q85,4 120,24 V36 H50 Z" fill="#fff" stroke="' + INK + '" stroke-width="3"/>' + path('M122,46 h20 v40 h-20', INK, 5) + big(240, 60, '35 °C', RED, 34) + big(240, 104, '0%', BLUE, 34), 122);
  var figA2 = card(path('M14,96 H386', '#94a3b8', 6) + [90, 180, 270].map(function (x) { return '<path d="M' + (x - 24) + ',40 H' + (x + 24) + ' L' + (x + 30) + ',56 H' + (x - 30) + ' Z" fill="#f87171" stroke="' + INK + '" stroke-width="2.5"/>' + path('M' + (x - 20) + ',58 V92 M' + (x + 20) + ',58 V92', INK, 4); }).join('') + dot(110, 116, 9, RED) + dot(350, 116, 9, BLUE), 134);
  var figA3 = card(paper(120, 8, 160, 124, [[0.2, 0.35, '#facc15'], [0.5, 0, '#111827'], [0.8, 0.8, '#f97316']]) + big(152, 158, '1', INK, 24) + big(200, 158, '?', RED, 26) + big(248, 158, '2', INK, 24), 170);
  var figSummary = card(big(70, 62, '°C', RED, 36) + funnel(160, 8, '#f97316', '#93c5fd') + crystal(236, 30, 1.6) + paper(300, 8, 70, 104, [[0.3, 0.3, RED], [0.7, 0.8, BLUE]]), 120);
  function mc(id, kind, prompt, options, explain, figure) {   // options: [text, feedback, true for the right one]
    var o = { id: id, type: 'mcq', kind: kind, prompt: prompt, options: options.map(function (x) { var r = { text: x[0], feedback: x[1] }; if (x[2]) r.correct = true; return r; }), explain: explain };
    if (figure) o.figure = figure;
    return o;
  }

  KL.registerLesson({
    id: 'c11-separation',
    version: 1,
    minutes: 40,
    summary: q('Chưng cất, chiết, kết tinh lại, sắc kí: bốn cách tách, cùng một ý. Tìm xem hai chất khác nhau ở đâu, rồi dùng đúng chỗ khác ấy.', 'Distil, extract, recrystallise, run on paper: four methods, one idea. Find where two substances differ, then use that difference.'),
    terms: [q('chưng cất', 'distillation'), q('chiết', 'extraction'), q('kết tinh lại', 'recrystallisation'), q('sắc kí', 'chromatography')],
    videos: [
      { kind: 'video', lang: 'vi', source: 'VietJack THPT Official', verified: '2026-12-27', title: q('Hoá 11, Bài 11: Tách biệt và tinh chế hợp chất hữu cơ', 'Grade 11 chemistry: separating and purifying (Vietnamese)'), url: 'https://www.youtube.com/watch?v=fQcDkujbfrI' },
      { kind: 'video', lang: 'en', source: 'Cognito', verified: '2026-12-27', title: q('Sắc kí giấy (tiếng Anh)', 'Paper chromatography'), url: 'https://www.youtube.com/watch?v=TdJ57SQ6GAQ' }
    ],
    steps: {
      hook: {
        scenario: q('Chấm một chấm bút lông đen lên giấy lọc rồi nhúng mép giấy vào nước. Nước bò lên, chấm đen loang thành vệt vàng, tím và xanh.', 'Put a dot of black felt-tip on filter paper and dip the edge in water. As the water climbs, the dot spreads into yellow, purple and blue.'),
        prompt: q('Các màu ấy từ đâu ra?', 'Where do those colours come from?'),
        figure: { svg: figHook, alt: q('Chấm đen tách thành ba màu trên giấy.', 'A black dot splits into three colours on paper.') },
        options: [
          { text: q('Nước làm mực đổi màu', 'Water changes the ink') },
          { text: q('Giấy lọc có sẵn màu', 'The paper already had colour') },
          { text: q('Mực đen vốn là nhiều màu trộn lại', 'Black ink is several colours mixed') }
        ],
        answer: 2,
        reveal: q('Nhà sản xuất trộn vài màu để ra đen. Khi nước kéo đi, màu bám giấy yếu chạy trước, màu bám chặt ở lại sau, nên chúng tự tách ra. Không có chất mới nào sinh ra cả.', 'The maker mixes a few dyes to get black. As water pulls them, those that cling weakly run ahead and those that cling hard lag, so they part. Nothing new is made.')
      },
      explore: {
        intro: q('Con đoán trước, kết quả hiện sau. Mỗi câu chỉ tính lần đoán đầu.', 'Guess first, then see the result. Only the first guess of each case counts.'),
        widget: 'c11-separation/separation-lab',
        tasks: [
          { id: 'c11se-t1', auto: true, text: q('Mở Chọn cách tách. Đoán đúng ngay lần đầu ở 4 câu.', 'Open Pick the method. Get 4 cases right on the first guess.') },
          { id: 'c11se-t2', auto: true, text: q('Mở Đua trên giấy. Đoán đúng ngay lần đầu ở 4 câu.', 'Open Race on paper. Get 4 cases right on the first guess.') },
          { id: 'c11se-t3', auto: false, text: q('Tự trả lời rồi đánh dấu: mỗi cách tách dựa vào điều khác nhau nào giữa hai chất?', 'Answer for yourself, then tick: which difference between two substances does each method use?') }
        ]
      },
      why: {
        blocks: [
          {
            type: 'chain',
            title: q('Khác nhiệt độ sôi', 'Different boiling points'),
            items: [
              { svg: figBoil, alt: q('Chất sôi ở 78 °C bay lên trước.', 'What boils at 78 °C rises first.'), text: q('**Chưng cất**: đun hỗn hợp, chất sôi ở nhiệt độ thấp hơn bay hơi nhiều hơn.', '**Distillation**: heat the mixture, and what boils lower goes into vapour more.') },
              { svg: figCool, alt: q('Hơi qua ống lạnh ngưng thành giọt.', 'Vapour in a cold tube turns to drops.'), text: q('Hơi đi qua ống có nước lạnh bao quanh, ngưng lại thành giọt và chảy ra bình hứng.', 'The vapour passes through a tube cooled by water, turns back to drops and runs into a flask.') },
              { svg: figSteam, alt: q('Hơi nước qua lá, ra lớp tinh dầu nổi trên nước.', 'Steam through leaves gives oil floating on water.'), text: q('Tinh dầu sả, bưởi được hơi nước kéo ra khỏi lá, vỏ. Nguội lại, dầu nổi thành lớp trên mặt nước.', 'Steam carries the oil out of lemongrass or pomelo peel. Once cool, it floats as a layer on the water.') }
            ]
          },
          { type: 'check', question: mc('c11se-c1', 'predict',
            q('Đang chưng cất cồn pha nước. Lúc đầu nhiệt kế ở cổ bình chỉ gần 78 °C. Khi cồn trong bình cạn dần, nhiệt kế thế nào?', 'You are distilling ethanol from water. At first the thermometer at the neck reads near 78 °C. As the ethanol runs low, what does it do?'),
            [
              [q('Đứng mãi ở số ấy', 'It stays at that number for good'), q('Khi hết cồn, hơi bay lên là hơi gì?', 'With no ethanol left, what vapour rises?')],
              [q('Tăng dần về phía 100 °C', 'It climbs towards 100 °C'), q('Hơi nước ngày càng nhiều trong phần bay lên.', 'More and more of the vapour is steam.'), true],
              [q('Tụt dần về nhiệt độ phòng', 'It drops to room temperature'), q('Bếp vẫn đang đun mà?', 'Is the heat not still on?')],
              [q('Vọt lên trên 150 °C', 'It shoots past 150 °C'), q('Trong bình còn nước. Nước sôi ở bao nhiêu độ?', 'There is still water. Where does water boil?')]
            ],
            q('Người chưng cất nhìn nhiệt kế để biết lúc nào phải đổi bình hứng.', 'Distillers watch the thermometer to know when to switch flasks.'),
            { svg: figC1, alt: q('Bình chưng cất và nhiệt kế chỉ 78 °C.', 'A distilling flask and a thermometer at 78 °C.') }) },
          {
            type: 'chain',
            title: q('Khác độ tan', 'Different solubility'),
            items: [
              { svg: figLiq, alt: q('Phễu có hai lớp: 88% ở dung môi, 12% ở nước.', 'A funnel with two layers: 88% in solvent, 12% in water.'), text: q('**Chiết**: thêm một dung môi không tan vào nước. Chất cần lấy chạy sang lớp nào nó tan tốt hơn.', '**Extraction**: add a solvent that does not mix with water. The substance moves to the layer it prefers.') },
              { svg: figSolid, alt: q('Rễ cây ngâm trong bình, chất tan ra.', 'Roots soaking in a jar; substances dissolve out.'), text: q('Ngâm rễ thuốc trong rượu hay pha trà cũng là chiết: chất lỏng kéo chất tan ra khỏi phần rắn.', 'Soaking herbs in spirit or brewing tea is extraction too: liquid pulls substances out of a solid.') },
              { svg: figCrys, alt: q('Nóng tan 55 g, nguội chỉ tan 5 g, có tinh thể.', '55 g dissolves hot, 5 g cold, and crystals form.'), text: q('**Kết tinh lại**: hoà chất rắn lúc nóng, để nguội cho tinh thể sạch tách ra. Phần bẩn ít nên ở lại trong nước.', '**Recrystallisation**: dissolve hot, cool, and clean crystals come out. The little dirt stays in the water.') }
            ]
          },
          { type: 'check', question: mc('c11se-c2', 'explain',
            q('Có 100 mL dung môi để chiết. Chia làm hai lần, mỗi lần 50 mL, lấy được nhiều hơn dùng hết một lần. Vì sao?', 'You have 100 mL of solvent for an extraction. Two goes of 50 mL get out more than one big go. Why?'),
            [
              [q('Vì hai lần thì tổng dung môi nhiều hơn', 'Because two goes use more solvent in total'), q('Cộng thử 50 với 50 xem?', 'What is 50 plus 50?')],
              [q('Vì lắc hai lần thì dung môi nóng lên', 'Because shaking twice warms the solvent'), q('Lắc một lần thật lâu có thay được không?', 'Would one long shake do the same?')],
              [q('Vì lần hai có dung môi mới kéo tiếp phần sót', 'Because fresh solvent pulls out more the second time'), q('Mỗi lần đều chia lại phần còn sót theo tỉ lệ cũ.', 'Each go shares out what is left in the same ratio.'), true],
              [q('Vì dung môi ít thì tan được nhiều hơn', 'Because less solvent dissolves more'), q('Nếu vậy thì dùng 1 mL có tốt nhất không?', 'Would 1 mL then be best of all?')]
            ],
            q('Giặt đồ cũng thế: xả hai lần nước ít sạch hơn một lần nước nhiều.', 'Rinsing clothes is the same: two small rinses beat one big one.'),
            { svg: figC2, alt: q('Một lần 100 kém hai lần 50.', 'One go of 100 is less than two of 50.') }) },
          {
            type: 'chain',
            title: q('Khác sức bám', 'Different grip'),
            items: [
              { svg: figRace, alt: q('Chất theo nước lên cao, chất bám giấy ở thấp.', 'One goes up with the water; one clings low.'), text: q('**Sắc kí**: dung môi kéo đi, giấy giữ lại. Mỗi chất có tỉ lệ kéo và giữ riêng nên dừng ở chỗ riêng.', '**Chromatography**: the solvent pulls, the paper holds. Each substance has its own balance, so its own stopping place.') },
              { svg: figRf, alt: q('a là quãng đường của vệt, b là của dung môi.', 'a is how far the spot went, b the solvent.'), text: q('Lấy đường đi của vệt chia cho đường đi của dung môi, ta được số Rf. Cùng điều kiện thì mỗi chất một số.', 'Divide the spot’s distance by the solvent’s and you get Rf. In the same conditions each substance has its own.') }
            ]
          },
          { type: 'callout', kind: 'model', text: q('Không cách nào sạch hẳn trong một lần. Muốn tinh khiết, người ta lặp lại hoặc ghép vài cách.', 'No method is perfect in one go. For purity, people repeat it or combine several.') }
        ]
      },
      summary: {
        figure: { svg: figSummary, alt: q('Bốn cách: nhiệt độ sôi, phễu chiết, tinh thể, giấy sắc kí.', 'Four methods: boiling, funnel, crystals, paper.') },
        keyPoints: [
          { svg: figBoil, alt: q('Chưng cất.', 'Distillation.'), text: q('Chưng cất dựa vào nhiệt độ sôi khác nhau.', 'Distillation uses different boiling points.') },
          { svg: figLiq, alt: q('Chiết.', 'Extraction.'), text: q('Chiết và kết tinh lại dựa vào độ tan khác nhau.', 'Extraction and recrystallisation use solubility.') },
          { svg: figRace, alt: q('Sắc kí.', 'Chromatography.'), text: q('Sắc kí dựa vào sức bám khác nhau.', 'Chromatography uses different grip.') }
        ],
        links: [
          { lesson: 'c6-separation', note: q('Lớp 6 con lọc và cô cạn. Giờ con tách được cả những chất đã tan vào nhau.', 'In grade 6 you filtered and evaporated. Now you can part things that are fully mixed.') },
          { lesson: 'c9-ethanol', note: q('Rượu gạo được chưng cất đúng theo cách này.', 'Rice spirit is distilled in just this way.') }
        ]
      },
      practice: {
        questions: [
          mc('c11se-p1', 'find-error',
            q('Nam ngâm ruột gấc vào nước nóng ba lần, nước vẫn gần như trong. Nam viết: “Gấc không có chất màu.” Nam sai ở đâu?', 'Nam soaks gac pulp in hot water three times and the water stays nearly clear. Nam writes: “Gac has no colour in it.” What is wrong?'),
            [
              [q('Nước chưa đủ nóng, phải đun sôi thật lâu', 'The water was not hot enough; it needs long boiling'), q('Xôi gấc hấp rất lâu, nước dưới nồi có đỏ không?', 'Gac rice steams for ages. Is the water below red?')],
              [q('Phải ngâm đủ mười lần', 'It takes ten soaks'), q('Mỗi lần lấy được gần 0 thì mười lần được bao nhiêu?', 'If each soak gets nearly 0, what do ten get?')],
              [q('Màu gấc đã bay hơi', 'The colour evaporated'), q('Ruột gấc trong bát còn đỏ không?', 'Is the pulp still red?')],
              [q('Chọn sai dung môi: màu ấy ưa dầu', 'Wrong solvent: that colour prefers oil'), q('Đổi sang dầu ăn là thấy đỏ ngay.', 'Switch to cooking oil and it turns red at once.'), true]
            ],
            q('Vì vậy xôi gấc cho thêm chút mỡ hoặc dầu thì đẹp màu hơn, và cơ thể cũng hấp thu tốt hơn.', 'That is why a little fat makes gac rice redder, and helps the body take the colour in.'),
            { svg: figP1, alt: q('Gấc ngâm trong nước, nước không đổi màu.', 'Gac in water; the water keeps its colour.') }),
          mc('c11se-p2', 'what-if',
            q('Khi kết tinh lại, bạn con sốt ruột nên nhúng cốc nóng vào nước đá thay vì để nguội từ từ. Tinh thể thu được thế nào?', 'Recrystallising, a friend gets impatient and plunges the hot beaker into ice instead of letting it cool slowly. What are the crystals like?'),
            [
              [q('To và trong hơn', 'Bigger and clearer'), q('Tinh thể lớn cần thời gian để xếp hay cần vội?', 'Do big crystals need time or haste?')],
              [q('Không có tinh thể nào', 'There are none'), q('Nguội rồi thì nước còn giữ được hết chất tan không?', 'Can cold water hold it all?')],
              [q('Nhỏ li ti và lẫn nhiều bẩn hơn', 'Tiny, with more dirt trapped'), q('Lớn vội nên chúng nhốt cả nước bẩn vào trong.', 'Growing in a rush, they lock dirty water inside.'), true],
              [q('Giống hệt như khi để nguội từ từ', 'Just like those cooled slowly'), q('Đường phèn và đường cát có cỡ hạt giống nhau không?', 'Are rock sugar and table sugar the same size?')]
            ],
            q('Đường phèn được làm bằng cách để yên nhiều ngày. Kem mịn thì ngược lại, phải làm lạnh thật nhanh.', 'Rock sugar is left still for days. Smooth ice cream is the opposite: it must be chilled fast.'),
            { svg: figP2, alt: q('Cốc ngâm trong đá, tinh thể chưa biết.', 'A beaker on ice; the crystals are unknown.') }),
          mc('c11se-p3', 'explain',
            q('Tinh dầu sả sôi ở hơn 200 °C. Người ta không đun khô lá sả tới 200 °C mà cho hơi nước đi qua. Vì sao?', 'Lemongrass oil boils above 200 °C. Instead of heating dry leaves to 200 °C, people pass steam through. Why?'),
            [
              [q('Vì hơi nước rẻ hơn lửa', 'Because steam is cheaper than fire'), q('Muốn có hơi nước thì phải đun bằng gì?', 'What do you need to make steam?')],
              [q('Vì ở gần 100 °C mùi thơm chưa bị phân huỷ', 'Because near 100 °C the scent does not break down'), q('Có hơi nước đi kèm, dầu bay ra sớm hơn nhiều.', 'With steam alongside, the oil comes off much earlier.'), true],
              [q('Vì tinh dầu tan tốt trong nước', 'Because the oil dissolves well in water'), q('Vậy sao cuối cùng dầu lại nổi thành lớp?', 'Then why does it end up as a layer on top?')],
              [q('Vì nước biến thành tinh dầu', 'Because the water turns into oil'), q('Nước chỉ có H và O. Dầu cần thêm gì?', 'Water has only H and O. What else does oil need?')]
            ],
            q('Hai chất không tan vào nhau, đun chung, sẽ sôi ở nhiệt độ thấp hơn cả hai.', 'Two liquids that do not mix, heated together, boil lower than either alone.'),
            { svg: figP3, alt: q('Hơi nước 100 °C so với đun khô 200 °C.', 'Steam at 100 °C against dry heat at 200 °C.') }),
          {
            id: 'c11se-p4', type: 'numeric', kind: 'compute',
            prompt: q('Nước trà có 64 mg caffeine. Mỗi lần chiết lấy được 3/4 lượng caffeine còn trong nước. Sau hai lần chiết, lấy được tất cả bao nhiêu mg?', 'Some tea holds 64 mg of caffeine. Each extraction takes 3/4 of what is still in the water. How many mg come out in two extractions altogether?'),
            figure: { svg: figP4, alt: q('64 mg qua hai lần chiết, mỗi lần lấy 3/4.', '64 mg through two extractions, each taking 3/4.') },
            answer: 60, tolerance: 0, unit: q('mg', 'mg'),
            commonErrors: [
              { value: 96, feedback: q('Lấy ra có thể nhiều hơn lượng ban đầu không?', 'Can you take out more than there was?') },
              { value: 48, feedback: q('Đó mới là lần đầu.', 'That is only the first go.') }
            ],
            wrongFeedback: q('Lần hai chỉ làm việc với phần còn sót.', 'The second go works only on what is left.'),
            hint: q('Tính phần còn lại trong nước sau mỗi lần.', 'Work out what stays in the water after each go.'),
            explain: q('Lần đầu lấy 48, còn 16. Lần hai lấy 12, còn 4. Tổng 60. Lần ba chỉ thêm được 3, nên người ta dừng ở đâu đó cho đỡ tốn.', 'The first go takes 48 and leaves 16; the second takes 12 and leaves 4. That is 60. A third adds only 3, so people stop somewhere.')
          },
          {
            id: 'c11se-p5', type: 'order', kind: 'predict',
            prompt: q('Một chất rắn lẫn cát và chút phẩm màu. Xếp các bước làm sạch bằng kết tinh lại.', 'A solid has sand and a little dye in it. Order the steps of cleaning it by recrystallising.'),
            figure: { svg: figP5, alt: q('Cốc đun nóng, phễu lọc, tinh thể.', 'A heated beaker, a filter funnel and crystals.') },
            items: [
              { text: q('Hoà vào nước nóng vừa đủ', 'Dissolve in just enough hot water') },
              { text: q('Lọc nóng để bỏ cát', 'Filter while hot to remove sand') },
              { text: q('Để yên cho nguội dần', 'Leave it to cool gently') },
              { text: q('Lọc lấy tinh thể rồi làm khô', 'Filter off the crystals and dry them') }
            ],
            wrongFeedback: q('Có hai lần lọc. Lần nào giữ thứ trên giấy, lần nào bỏ đi?', 'There are two filterings. Which keeps what is on the paper?'),
            hint: q('Cát không tan lúc nào cả, nên bỏ nó khi chất cần lấy còn đang tan.', 'Sand never dissolves, so remove it while the rest is still dissolved.'),
            explain: q('Lọc lần đầu bỏ cát, lọc lần hai bỏ phẩm màu theo nước. Nếu lọc lần đầu khi đã nguội thì mất luôn chất cần lấy.', 'The first filter removes sand, the second lets the dye go with the water. Filter cold the first time and you lose what you wanted.')
          },
          mc('c11se-p6', 'compute',
            q('Trên giấy sắc kí, vệt tím đi được 4,5 cm, còn dung môi đi được 7,5 cm. Số Rf của chất tím là bao nhiêu?', 'On a chromatography paper the purple spot moved 4.5 cm and the solvent 7.5 cm. What is the Rf of the purple substance?'),
            [
              [q('0,6', '0.6'), q('4,5 chia 7,5. Số này không có đơn vị.', '4.5 over 7.5. It has no unit.'), true],
              [q('3', '3'), q('Con đã trừ. Rf là một tỉ số.', 'You subtracted. Rf is a ratio.')],
              [q('1,67', '1.67'), q('Vệt có đi xa hơn dung môi được không?', 'Can a spot outrun the solvent?')],
              [q('0,4', '0.4'), q('Đó là phần đường vệt chưa đi tới.', 'That is the share it did not cover.')]
            ],
            q('Rf luôn nằm từ 0 đến 1. Ra số lớn hơn 1 là biết chia ngược.', 'Rf is always from 0 to 1. Above 1 means you divided upside down.'),
            { svg: figP6, alt: q('Vệt tím 4,5 cm, dung môi 7,5 cm.', 'Purple spot 4.5 cm, solvent 7.5 cm.') })
        ]
      },
      apply: {
        intro: q('Lon bia không cồn, con phố hàng quà, hũ mứt đầu ngõ: đều là chuyện tách chất.', 'Alcohol-free beer, a street of snack stalls, a jar of jam: all are about separating.'),
        questions: [
          mc('c11se-a1', 'real-world',
            q('Để làm bia không cồn, nhà máy hút bớt không khí cho áp suất thật thấp rồi chỉ đun bia ở khoảng 35 °C. Làm vậy để làm gì?', 'To make alcohol-free beer, a factory pumps out air to a very low pressure and warms the beer to only about 35 °C. What is that for?'),
            [
              [q('Cho cồn bay đi mà mùi vị không bị nấu hỏng', 'So the alcohol leaves without cooking the flavour'), q('Áp suất thấp thì cồn sôi ở nhiệt độ thấp.', 'At low pressure, alcohol boils at a low temperature.'), true],
              [q('Cho bia có nhiều bọt hơn', 'To make it foamier'), q('Hút bớt khí thì ga trong bia còn hay mất?', 'With the air pumped out, does the fizz stay or go?')],
              [q('Để diệt hết vi khuẩn trong bia mà không cần đun sôi', 'To kill every microbe in the beer without boiling'), q('35 °C gần bằng thân nhiệt. Vi khuẩn có sợ không?', '35 °C is close to body heat. Do microbes mind?')],
              [q('Để cồn biến thành đường', 'To turn the alcohol into sugar'), q('Đây là tách chất hay tạo chất mới?', 'Is this separating or making something new?')]
            ],
            q('Sữa đặc và nước ép cô đặc cũng được đun ở áp suất thấp như thế để giữ mùi.', 'Condensed milk and juice concentrate are heated at low pressure too, to keep their flavour.'),
            { svg: figA1, alt: q('Cốc bia, 35 °C, còn 0% cồn.', 'A beer, 35 °C, 0% alcohol.') }),
          mc('c11se-a2', 'connect',
            q('Cả lớp đi qua phố hàng quà. Bạn nào hay ghé hàng thì tới cuối phố sau cùng. So với sắc kí giấy, các “hàng quà” giống gì?', 'A class walks down a street of snack stalls. Those who keep stopping reach the end last. Compared with paper chromatography, what are the “stalls”?'),
            [
              [q('Dòng nước bò lên', 'The climbing water'), q('Đó là thứ đưa mọi người đi, giống nhịp bước của lớp.', 'That is what carries everyone, like the pace of the class.')],
              [q('Các chất màu', 'The dyes'), q('Chúng giống các bạn học sinh hơn.', 'They are more like the pupils.')],
              [q('Vạch xuất phát', 'The starting line'), q('Chỗ ấy chỉ là đầu phố.', 'That is just the top of the street.')],
              [q('Tờ giấy lọc', 'The filter paper'), q('Càng ưa giấy thì càng đi chậm.', 'The more it likes paper, the slower it goes.'), true]
            ],
            q('Ví dụ này gãy ở một điểm: học sinh tự chọn ghé hay không, còn phân tử thì bám và nhả hoàn toàn ngẫu nhiên, hàng triệu lần.', 'The picture breaks at one point: pupils choose to stop, but molecules stick and let go at random, millions of times.'),
            { svg: figA2, alt: q('Phố có ba hàng quà, một chấm đi chậm, một chấm đi xa.', 'A street with three stalls; one dot lags, one is far ahead.') }),
          {
            id: 'c11se-a3', type: 'open', kind: 'explain',
            prompt: q('Người bán nói mứt chỉ dùng màu nghệ. Con có giấy sắc kí, một chút nghệ thật (1) và một chút phẩm màu công nghiệp (2). Con kiểm tra thế nào?', 'A seller says the jam is coloured only with turmeric. You have chromatography paper, some real turmeric (1) and some industrial dye (2). How do you check?'),
            figure: { svg: figA3, alt: q('Giấy có vệt 1, chấm mứt chưa chạy và vệt 2.', 'Paper with spot 1, the jam dot not yet run, and spot 2.') },
            points: [
              q('Chấm ba mẫu cạnh nhau trên cùng một tờ giấy.', 'Dot all three side by side on one sheet.'),
              q('Nhúng mép giấy cho dung môi kéo cả ba cùng chạy.', 'Dip the edge so the solvent runs all three together.'),
              q('So độ cao và màu vệt của mứt với hai mẫu biết trước.', 'Compare the height and colour of the jam’s spot with the known two.')
            ],
            model: q('Con chấm ba mẫu cạnh nhau trên cùng một tờ giấy rồi nhúng mép giấy cho dung môi kéo lên. Khi xong, con so độ cao và màu vệt của mứt với hai mẫu biết trước. Có thêm vệt ngang với mẫu 2 thì mứt có phẩm màu.', 'Dot all three side by side on one sheet and dip the edge so the solvent climbs. Then compare the height and colour of the jam’s spots with the two known ones. An extra spot level with sample 2 means the jam holds industrial dye.'),
            explain: q('Phải chạy chung một tờ thì mới so được, vì giấy và dung môi khác là Rf đổi. Nghệ không tan trong nước nên cần dung môi có cồn.', 'They must share one sheet, since other paper or solvent changes Rf. Turmeric does not dissolve in water, so the solvent needs alcohol.')
          }
        ],
        mission: q('Chấm bút lông đen, nâu, xanh lá lên khăn giấy trắng, cách mép 2 cm. Nhúng mép vào chút nước và chờ. Mực nào là nhiều màu trộn lại?', 'Dot black, brown and green felt-tip on a white paper towel, 2 cm from the edge. Dip the edge in a little water and wait. Which inks are mixtures?')
      },
      review: {
        cards: [
          { id: 'c11se-r1', front: q('Chưng cất dựa vào điều gì?', 'What does distillation rely on?'), back: q('Hai chất có nhiệt độ sôi khác nhau.', 'Two substances boil at different temperatures.') },
          { id: 'c11se-r2', front: q('Chiết là gì?', 'What is extraction?'), back: q('Dùng dung môi kéo một chất ra vì nó tan ở đó tốt hơn.', 'Using a solvent to pull out a substance that prefers it.') },
          { id: 'c11se-r3', front: q('Khi nào dùng kết tinh lại?', 'When do you recrystallise?'), back: q('Khi chất rắn tan nhiều lúc nóng, ít lúc nguội.', 'When a solid dissolves well hot and poorly cold.') },
          { id: 'c11se-r4', front: q('Vì sao các chất tách nhau trên giấy sắc kí?', 'Why do substances part on chromatography paper?'), back: q('Mỗi chất bị giấy giữ và dung môi kéo khác nhau.', 'Paper holds and solvent pulls each one differently.') },
          { id: 'c11se-r5', front: q('Rf tính thế nào?', 'How is Rf worked out?'), back: q('Đường đi của vệt chia cho đường đi của dung môi.', 'Distance of the spot over distance of the solvent.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
