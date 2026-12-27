/* Lesson: b10-photosynthesis — Tổng hợp các chất và quang hợp (Sinh học 10, Chương 4, Bài 15). */
/* Kiến thức chuẩn của chương trình Sinh học 10; mọi số liệu, tên người, tình huống là giả sử, tự đặt. Không chép câu chữ hay bài tập của sách.
 * Không dùng câu sinh theo tham số (hình phải vẽ theo từng tình huống). Không dùng PhET. Hình vẽ từ số liệu, test đo lại từ SVG.
 * Video: tên và link lấy từ YouTube ngày 2026-12-27, chưa ai xem hết. */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card, M = KL.widgets['b10-photosynthesis/leaf-lab'].model, D = M.draw;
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
  function tile(x, y, w, h, c) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="8" fill="' + (c || '#fff') + '" stroke="' + INK + '" stroke-width="2.5"/>'; }
  var mol = M.mol, plastid = M.plastid, hexa = M.hexa;
  function sun(x, y, r) { var s = '', i, a; for (i = 0; i < 8; i++) { a = i * Math.PI / 4; s += path('M' + (x + r * 1.3 * Math.cos(a)).toFixed(1) + ',' + (y + r * 1.3 * Math.sin(a)).toFixed(1) + ' L' + (x + r * 1.7 * Math.cos(a)).toFixed(1) + ',' + (y + r * 1.7 * Math.sin(a)).toFixed(1), '#f59e0b', 4); } return s + '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="#fde047" stroke="#f59e0b" stroke-width="3"/>'; }
  function leaf(x, y, k, c) { return '<path d="M' + (x - 46 * k) + ',' + y + ' Q' + x + ',' + (y - 50 * k) + ' ' + (x + 46 * k) + ',' + y + ' Q' + x + ',' + (y + 50 * k) + ' ' + (x - 46 * k) + ',' + y + ' Z" fill="' + (c || '#4ade80') + '" stroke="#166534" stroke-width="3"/>' + path('M' + (x - 60 * k) + ',' + y + ' H' + (x + 34 * k), '#166534', 3); }
  function tag(x, y, s, c, w) { return '<rect x="' + (x - w / 2) + '" y="' + (y - 17) + '" width="' + w + '" height="34" rx="9" fill="' + c + '" stroke="' + INK + '" stroke-width="2.5"/>' + big(x, y + 8, s, INK, 22); }
  function flame(x, y) { return '<path d="M' + (x - 24) + ',' + y + ' q-8,-34 14,-54 q0,18 12,20 q2,-18 -4,-34 q34,26 26,68 Z" fill="#fb923c" stroke="#c2410c" stroke-width="3"/>'; }
  function disc(x, y, w) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="22" rx="11" fill="#22c55e" stroke="#14532d" stroke-width="3"/>'; }
  function tuber(x, y, k) { return '<path d="M' + (x - 34 * k) + ',' + y + ' q' + 34 * k + ',' + -34 * k + ' ' + 68 * k + ',0 q' + -34 * k + ',' + 34 * k + ' ' + -68 * k + ',0 Z" fill="#c084fc" stroke="' + INK + '" stroke-width="3"/>'; }

  var figHook = card(sun(56, 60, 22) + go(104, 60, 138, 60, INK) + path('M190,112 V70', '#92400e', 14) + '<circle cx="190" cy="50" r="34" fill="#4ade80" stroke="#166534" stroke-width="3"/>' + go(238, 60, 272, 60, INK) + flame(326, 92) + path('M292,102 h70', '#92400e', 13) + lab(56, 138, 'nắng', 'sunshine') + lab(326, 138, 'lửa củi', 'wood fire', RED), 174);

  /* learning part 1 */
  var figPlace = card(plastid(130, 78, 220, 128) + go(254, 44, 206, 62, INK) + go(262, 118, 176, 122, INK) + lab(328, 48, 'chồng đĩa', 'disc stack', GREEN) + lab(330, 118, 'chất nền', 'fluid', INK), 156);
  var figColour = card(leaf(200, 84, 1.3) + go(70, 22, 146, 58, '#dc2626') + go(44, 52, 134, 78, '#2563eb') + go(256, 56, 330, 20, GREEN) + lab(86, 134, 'hút đỏ, lam', 'red, blue in') + lab(318, 134, 'hắt lục', 'green out', GREEN), 170);
  var figLight = card(sun(44, 34, 15) + go(74, 46, 118, 66, '#f59e0b') + disc(104, 74, 190) + mol('H₂O', 60, 104) + go(84, 100, 112, 96, INK) + go(150, 72, 150, 44, INK) + mol('O₂', 150, 24) + go(296, 70, 316, 50, INK) + tag(352, 30, 'ATP', '#fde047', 66) + go(296, 98, 312, 108, INK) + tag(340, 126, 'NADPH', '#c4b5fd', 96) + big(60, 144, 'H₂O', BLUE, 24) + big(196, 32, 'O₂', RED, 24), 158);

  /* learning part 2 */
  function row(x, y, n, c) { var s = '', i; for (i = 0; i < n; i++) s += dot(x + i * 20, y, 9, c || '#475569'); return s; }
  var figFix = card(row(26, 56, 5) + big(134, 64, '+', INK, 30) + row(160, 56, 1, '#ef4444') + go(184, 56, 222, 56, INK) + row(244, 42, 3) + row(244, 72, 3) + big(66, 104, '5 C', INK, 24) + big(160, 104, 'CO₂', RED, 24) + big(264, 108, '2 × 3 C', INK, 24), 122);
  var figSpend = card(row(34, 60, 3) + go(98, 60, 236, 60, INK) + row(260, 60, 3, '#f59e0b') + tag(130, 26, 'ATP', '#fde047', 66) + tag(216, 26, 'NADPH', '#c4b5fd', 96) + lab(54, 98, 'nghèo', 'poor') + lab(290, 98, 'giàu năng lượng', 'rich in energy', ORANGE), 134);
  var figCycle = card(path('M136,22 A58,58 0 1 1 74,44', GREEN, 7) + '<path d="M62,56 l6,-26 l20,18 Z" fill="#15803d"/>' + go(200, 78, 256, 78, INK) + hexa(292, 78, 24) + lab(115, 72, 'quay', 'again', GREEN) + lab(290, 128, 'đường, tinh bột', 'sugar, starch', ORANGE), 164);

  /* learning part 3 */
  var figVent = card(path('M30,120 L70,60 H110 L150,120 Z', '#64748b', 6) + path('M82,54 q-10,-14 0,-26 M98,54 q10,-14 0,-26', '#94a3b8', 6) + [[180, 50], [206, 74], [176, 90], [214, 106]].map(function (p) { return '<rect x="' + p[0] + '" y="' + p[1] + '" width="26" height="13" rx="6" fill="#fbbf24" stroke="#92400e" stroke-width="2.5"/>'; }).join('') + go(246, 80, 288, 80, INK) + hexa(326, 80, 24) + big(326, 34, 'H₂S', '#92400e', 26) + lab(90, 146, 'đáy biển tối', 'dark sea floor'), 182);
  var figPair = card(hexa(200, 34, 22) + go(80, 92, 164, 44, GREEN) + go(236, 44, 320, 92, RED) + tag(200, 124, 'ATP', '#fde047', 70) + go(300, 112, 244, 122, RED) + lab(66, 42, 'ghép vào', 'build', GREEN) + lab(338, 42, 'tháo ra', 'break', RED) + mol('CO₂', 58, 112) + mol('CO₂', 340, 118), 152);

  /* questions */
  var figC1 = card(tile(140, 12, 120, 26, '#22c55e') + [160, 200, 240].map(function (x) { return go(x, 44, x, 72, '#22c55e'); }).join('') + leaf(200, 106, 0.9) + big(320, 100, '?', RED, 42), 160);
  var figC2 = card(leaf(90, 60, 0.9) + sun(40, 24, 9) + go(150, 60, 218, 60, INK) + tile(236, 14, 130, 92, '#334155') + leaf(306, 60, 0.9, '#64748b') + lab(90, 126, 'đang nắng', 'in the sun') + lab(301, 134, 'úp hộp kín', 'boxed in'), 170);
  var figP1 = card(tile(30, 16, 150, 96, '#1e293b') + '<path d="M112,36 a24,24 0 1 0 20,40 a28,28 0 0 1 -20,-40" fill="#fde68a"/>' + big(248, 78, '=', INK, 38) + big(326, 80, '?', RED, 44) + lab(105, 138, 'pha tối?', 'dark phase?'), 174);
  var figP2 = card(sun(42, 36, 14) + disc(80, 60, 160) + path('M100,46 q12,-16 24,0', BLUE, 4) + path('M144,50 l40,42 M184,50 l-40,42', RED, 8) + mol('CO₂', 326, 36) + mol('CO₂', 326, 68) + lab(160, 122, 'thuốc chặn electron', 'electrons blocked', RED), 158);
  var figP3 = card(tile(120, 34, 160, 88, '#bae6fd') + [[150, 92], [182, 104], [220, 94], [250, 104]].map(function (p) { return dot(p[0], p[1], 8, '#22c55e'); }).join('') + [[160, 62], [204, 50], [240, 64], [206, 16]].map(function (p) { return '<circle cx="' + p[0] + '" cy="' + p[1] + '" r="7" fill="#fff" stroke="' + RED + '" stroke-width="3"/>'; }).join('') + big(50, 86, '¹⁸O', RED, 28) + go(88, 76, 116, 76, INK) + big(340, 30, '¹⁸O', RED, 28) + go(222, 18, 276, 20, INK), 138);
  var figP4 = card(mol('CO₂', 46, 52) + big(126, 62, '× 40', INK, 26) + go(172, 52, 220, 52, INK) + tag(270, 52, 'ATP', '#fde047', 70) + big(344, 64, '?', RED, 42), 96);
  var figP5 = card([['A', hexa(54, 60, 24)], ['B', sun(151, 60, 16)], ['C', tuber(248, 62, 0.9)], ['D', tag(345, 60, 'ATP', '#fde047', 66)]].map(function (r, i) { return tile(8 + i * 97, 14, 93, 92, '#f8fafc') + r[1] + big(54.5 + i * 97, 134, r[0], INK, 26); }).join(''), 150);
  var figP6 = card(mol('CO₂', 70, 46) + big(70, 92, '150', INK, 30) + go(130, 56, 250, 56, INK) + hexa(310, 46, 24) + big(310, 104, '?', RED, 34), 122);
  var figA1 = card(leaf(56, 40, 0.6) + leaf(118, 30, 0.6) + leaf(130, 62, 0.6) + tuber(92, 108, 1.1) + leaf(300, 40, 0.5) + tuber(300, 108, 0.45) + path('M20,80 H380', '#a16207', 4) + big(200, 60, '→', INK, 36), 142);
  var figA2 = card('<path d="M36,96 L62,26 H172 L156,96 Z" fill="#1d4ed8" stroke="' + INK + '" stroke-width="3"/>' + path('M50,60 H164 M96,28 L80,94 M134,28 L120,94', '#93c5fd', 3) + leaf(300, 60, 1.2) + big(204, 72, '=', INK, 36) + lab(100, 126, 'pin mặt trời', 'solar panel') + lab(300, 126, 'lá cây', 'a leaf', GREEN), 162);
  var figA3 = card(sun(46, 34, 12) + '<path d="M90,48 q-4,-26 24,-26 q12,-18 34,-4 q28,-6 26,18 q10,18 -14,18 h-56 q-16,0 -14,-6 Z" fill="#64748b" stroke="' + INK + '" stroke-width="3"/>' + leaf(76, 108, 0.7, '#a3a36b') + go(124, 108, 160, 108, INK) + '<ellipse cx="206" cy="108" rx="32" ry="17" fill="#a7f3d0" stroke="' + INK + '" stroke-width="3"/>' + dot(242, 94, 9, '#a7f3d0') + go(260, 108, 290, 108, INK) + '<path d="M304,122 q4,-44 34,-44 h30 v14 h-20 q0,30 -16,30 Z" fill="#fca5a5" stroke="' + INK + '" stroke-width="3"/>' + big(332, 50, '?', RED, 34), 142);
  var figSummary = card(sun(40, 32, 13) + disc(84, 40, 110) + tag(140, 100, 'ATP', '#fde047', 66) + go(140, 64, 140, 82, INK) + go(178, 100, 224, 80, INK) + mol('CO₂', 236, 28) + go(244, 42, 256, 60, INK) + '<circle cx="270" cy="80" r="26" fill="none" stroke="#15803d" stroke-width="6"/>' + go(300, 80, 328, 80, INK) + hexa(358, 80, 20), 132);
  function mc(id, kind, prompt, options, explain, figure) {   // options: [text, feedback, true for the right one]
    var o = { id: id, type: 'mcq', kind: kind, prompt: prompt, options: options.map(function (x) { var r = { text: x[0], feedback: x[1] }; if (x[2]) r.correct = true; return r; }), explain: explain };
    if (figure) o.figure = figure;
    return o;
  }

  KL.registerLesson({
    id: 'b10-photosynthesis',
    version: 1,
    minutes: 40,
    summary: q('Con theo một tia nắng vào lục lạp, xem nó thành ATP rồi thành đường, và hiểu vì sao hai pha phải dựa vào nhau.', 'Follow a sunbeam into a chloroplast, see it become ATP and then sugar, and learn why the two stages need each other.'),
    terms: [q('pha sáng', 'light reactions'), q('chu trình Calvin', 'Calvin cycle'), q('diệp lục', 'chlorophyll'), q('hoá tổng hợp', 'chemosynthesis')],
    videos: [
      { kind: 'video', lang: 'vi', source: 'CoLearn - Nền tảng học tập kết nối', verified: '2026-12-27', title: q('Tổng hợp các chất và tích luỹ năng lượng, Sinh học 10', 'Building substances and storing energy, grade 10 biology (Vietnamese)'), url: 'https://www.youtube.com/watch?v=UYK4CBaHYRo' },
      { kind: 'video', lang: 'en', source: 'Amoeba Sisters', verified: '2026-12-27', title: q('Quang hợp (tiếng Anh)', 'Photosynthesis (UPDATED)'), url: 'https://www.youtube.com/watch?v=CMiPYHNNg28' }
    ],
    steps: {
      hook: {
        scenario: q('Nắng không cầm được, không bỏ túi được. Vậy mà châm lửa vào khúc củi khô, nắng của nhiều năm trước ùa ra thành ánh sáng và hơi ấm.', 'You cannot hold sunshine or put it in a pocket. Yet light a dry log, and sunshine from years ago pours out as light and warmth.'),
        prompt: q('Khúc củi đã giữ nắng ở đâu?', 'Where did the log keep the sunshine?'),
        figure: { svg: figHook, alt: q('Nắng chiếu vào cây; củi của cây cháy thành lửa.', 'Sun shines on a tree; its wood burns with a flame.') },
        options: [
          { text: q('Trong các lỗ nhỏ của gỗ', 'In the tiny holes of the wood') },
          { text: q('Trong những phân tử cây tự ghép lấy', 'In the molecules the tree put together') },
          { text: q('Trong chút nước còn đọng lại', 'In the little water left behind') }
        ],
        answer: 1,
        reveal: q('Lá dùng nắng để ghép nước và khí CO₂ thành đường, rồi thành gỗ. Ghép thì tốn năng lượng, và năng lượng ấy nằm lại trong gỗ. Khi cháy, gỗ trở về thành nước và CO₂, phần đã cất được trả ra. Bài này đi vào trong lá xem việc cất ấy làm thế nào.', 'A leaf uses sunlight to build water and CO₂ into sugar, then into wood. Building costs energy, and that energy stays in the wood. In a fire the wood turns back into water and CO₂, and the store is paid out. This lesson goes inside the leaf to see how the storing is done.')
      },
      explore: {
        intro: q('Con đoán trước, kết quả hiện sau. Mỗi câu chỉ tính lần đoán đầu.', 'Guess first, then see the result. Only the first guess of each case counts.'),
        widget: 'b10-photosynthesis/leaf-lab',
        tasks: [
          { id: 'b10ph-t1', auto: true, text: q('Mở Đổi được mấy? Đoán đúng ngay lần đầu ở 4 câu.', 'Open How many do you get? Get 4 cases right on the first guess.') },
          { id: 'b10ph-t2', auto: true, text: q('Mở Chuyện này ở đâu? Đoán đúng ngay lần đầu ở 4 câu.', 'Open Where does it happen? Get 4 cases right on the first guess.') },
          { id: 'b10ph-t3', auto: false, text: q('Tự trả lời rồi đánh dấu: vì sao lục lạp xếp màng thành chồng, không trải một lớp phẳng?', 'Answer for yourself, then tick: why does a chloroplast stack its membranes instead of having one flat sheet?') }
        ]
      },
      why: {
        blocks: [
          {
            type: 'chain',
            title: q('Pha sáng: bắt nắng', 'Stage one: catching light'),
            items: [
              { svg: figPlace, alt: q('Lục lạp có các chồng đĩa và chất nền xung quanh.', 'A chloroplast with stacks of discs and fluid around them.'), text: q('Lục lạp chia hai nơi làm việc: màng **thylakoid** xếp thành chồng, và chất nền **stroma** bao quanh.', 'A chloroplast has two workplaces: the stacked **thylakoid** membranes and the fluid **stroma** around them.') },
              { svg: figColour, alt: q('Lá hút ánh sáng đỏ và lam, hắt ánh sáng lục.', 'A leaf takes in red and blue light and throws back green.'), text: q('**Diệp lục** hút mạnh ánh sáng đỏ và lam. Phần lục bị hắt ra, nên mắt ta thấy lá xanh.', '**Chlorophyll** takes in red and blue light strongly. Green is thrown back, so leaves look green to us.') },
              { svg: figLight, alt: q('Trên màng: nước vào, oxygen ra, có thêm ATP và NADPH.', 'On the membrane: water in, oxygen out, ATP and NADPH made.'), text: q('Nắng làm electron bật khỏi diệp lục. Lá tách nước để bù electron, thả O₂, và nạp đầy **ATP** cùng **NADPH**.', 'Light knocks electrons out of chlorophyll. The leaf splits water to replace them, frees O₂ and charges up **ATP** and **NADPH**.') }
            ]
          },
          { type: 'check', question: mc('b10ph-c1', 'predict',
            q('Trong phòng tối chỉ có một bóng đèn màu lục, rất sáng. Chậu rau dưới đèn được tưới đủ. Sau vài tuần, rau ra sao?', 'A dark room has just one lamp, green and very bright. A plant under it is well watered. After a few weeks, how is it?'),
            [
              [q('Lớn nhanh nhất, vì màu lục hợp với lá', 'It grows fastest, since green suits leaves'), q('Lá giữ ánh sáng lục lại hay hắt đi?', 'Does a leaf keep green light or throw it back?')],
              [q('Còi cọc, vì phần lớn ánh sáng bị bỏ phí', 'It is stunted, as most light is wasted'), q('Đèn sáng mà lá hút được rất ít.', 'The lamp is bright, but the leaf takes in very little.'), true],
              [q('Lá đổi sang màu đỏ', 'Its leaves turn red'), q('Ánh đèn có thay được chất màu trong lá không?', 'Can a lamp swap the pigment in a leaf?')],
              [q('Vẫn như ngoài nắng, miễn là đèn đủ sáng', 'Just as in the sun, so long as it is bright'), q('Sáng với mắt ta có chắc là có ích với lá không?', 'Is what looks bright to us useful to a leaf?')]
            ],
            q('Vì vậy đèn trồng rau thường có màu tím hồng: trộn đỏ với lam.', 'That is why grow lamps often look pinkish purple: red mixed with blue.'),
            { svg: figC1, alt: q('Đèn màu lục chiếu xuống lá.', 'A green lamp shining on a leaf.') }) },
          {
            type: 'chain',
            title: q('Chu trình Calvin: ghép đường', 'The Calvin cycle: building sugar'),
            items: [
              { svg: figFix, alt: q('Đường 5 carbon thêm một carbon thành hai mẩu 3 carbon.', 'A 5-carbon sugar plus one carbon makes two 3-carbon pieces.'), text: q('Trong stroma, enzyme **Rubisco** gắn CO₂ vào một đường 5 carbon. Nó gãy ngay thành hai mẩu 3 carbon.', 'In the stroma the enzyme **Rubisco** joins CO₂ to a 5-carbon sugar. It snaps at once into two 3-carbon pieces.') },
              { svg: figSpend, alt: q('ATP và NADPH biến mẩu nghèo năng lượng thành mẩu giàu.', 'ATP and NADPH turn the poor pieces into rich ones.'), text: q('Mẩu ấy còn nghèo năng lượng. **ATP** và **NADPH** từ pha sáng nâng nó lên thành đường 3 carbon.', 'Those pieces are poor in energy. **ATP** and **NADPH** from stage one lift them into a 3-carbon sugar.') },
              { svg: figCycle, alt: q('Phần lớn quay vòng; một phần đi ra thành đường và tinh bột.', 'Most goes round again; some leaves as sugar and starch.'), text: q('Phần lớn đường quay lại để đón CO₂ tiếp. Phần dôi ra thành glucose, tinh bột, cellulose.', 'Most of that sugar goes back to catch more CO₂. What is left over becomes glucose, starch and cellulose.') }
            ]
          },
          { type: 'check', question: mc('b10ph-c2', 'explain',
            q('Lá đang ngoài nắng thì bị úp hộp kín sáng. Chu trình Calvin không cần ánh sáng chiếu vào. Vậy mà ít phút sau nó cũng ngừng. Vì sao?', 'A sunlit leaf is covered with a lightproof box. The Calvin cycle needs no light on it. Yet minutes later it stops too. Why?'),
            [
              [q('Vì trong hộp quá nóng nên enzyme hỏng hết', 'Because the box is so hot that the enzymes are ruined'), q('Che nắng thì lá nóng lên hay mát đi?', 'Does shade warm a leaf or cool it?')],
              [q('Vì lục lạp tan ra khi trời tối', 'Because chloroplasts dissolve in the dark'), q('Sáng mai lá có còn xanh không?', 'Will the leaf still be green tomorrow?')],
              [q('Vì ATP và NADPH cạn, không ai nạp', 'Because ATP and NADPH run out with no refill'), q('Pha sáng dừng thì kho chỉ còn đủ chốc lát.', 'With stage one stopped, the stock lasts just moments.'), true],
              [q('Vì nước trong lá biến thành O₂ hết', 'Because all the water in the leaf became O₂'), q('Không có nắng thì nước có bị tách nữa không?', 'Is water still split with no light?')]
            ],
            q('Chiều ngược lại cũng đúng: hết CO₂ thì ATP không ai tiêu, pha sáng cũng nghẽn.', 'It works the other way too: without CO₂ nobody spends the ATP, and stage one jams.'),
            { svg: figC2, alt: q('Lá ngoài nắng rồi bị úp trong hộp tối.', 'A leaf in the sun, then under a dark box.') }) },
          {
            type: 'chain',
            title: q('Không nắng cũng ghép được?', 'Can you build without sun?'),
            items: [
              { svg: figVent, alt: q('Miệng phun dưới đáy biển, vi khuẩn dùng H₂S làm ra đường.', 'A vent on the sea floor; bacteria use H₂S to make sugar.'), text: q('Vi khuẩn **hoá tổng hợp** không cần nắng. Chúng lấy năng lượng từ phản ứng của H₂S, ammonia, nuôi cả bầy tôm đáy biển.', '**Chemosynthetic** bacteria need no sun. They get energy by reacting H₂S or ammonia, and feed whole crowds of deep-sea animals.') },
              { svg: figPair, alt: q('CO₂ được ghép thành đường, đường được tháo ra cho ATP.', 'CO₂ is built into sugar; sugar is broken down for ATP.'), text: q('**Tổng hợp** ghép chất nhỏ thành lớn, cất năng lượng. **Phân giải** tháo ra để lấy ATP. Tế bào nào cũng làm cả hai.', '**Synthesis** builds small into large and stores energy. **Breakdown** takes it apart for ATP. Every cell does both.') }
            ]
          },
          { type: 'callout', kind: 'real', text: q('Khoảng một nửa O₂ mới sinh trên Trái Đất đến từ tảo và vi khuẩn lam ngoài biển, không phải từ rừng.', 'About half of the new O₂ on Earth comes from algae and cyanobacteria in the sea, not from forests.') }
        ]
      },
      summary: {
        figure: { svg: figSummary, alt: q('Nắng nạp ATP trên màng; ATP giúp vòng Calvin làm ra đường.', 'Sun charges ATP on the membrane; ATP drives the cycle that makes sugar.') },
        keyPoints: [
          { svg: figLight, alt: q('Pha sáng.', 'Light reactions.'), text: q('Pha sáng: tách nước, nạp ATP, NADPH.', 'Light: split water, charge ATP and NADPH.') },
          { svg: figSpend, alt: q('Chu trình Calvin.', 'The Calvin cycle.'), text: q('Calvin: tiêu chúng, ghép CO₂ thành đường.', 'Calvin: spend them, build sugar from CO₂.') },
          { svg: figPair, alt: q('Tổng hợp và phân giải.', 'Synthesis and breakdown.'), text: q('Tổng hợp cất vào, phân giải lấy ra.', 'Synthesis stores; breakdown pays out.') }
        ],
        links: [
          { lesson: 'b10-respiration', note: q('Hô hấp tháo đường ra lấy ATP; quang hợp đi chiều ngược lại.', 'Respiration takes sugar apart for ATP; photosynthesis goes the other way.') },
          { lesson: 'b10-enzyme', note: q('Rubisco là một enzyme, nên cũng sợ nóng.', 'Rubisco is an enzyme, so it too fears heat.') },
          { lesson: 'b7-photosynthesis', note: q('Lớp 7 con biết lá cần gì; nay biết từng thứ được dùng ở chỗ nào.', 'In grade 7 you met what a leaf needs; now you see where each thing is used.') }
        ]
      },
      practice: {
        questions: [
          mc('b10ph-p1', 'find-error',
            q('Chu trình Calvin còn được gọi là “pha tối”. Lan nói: “Vậy nó chỉ chạy vào ban đêm.” Lan sai ở đâu?', 'The Calvin cycle is also called the “dark phase”. Lan says: “So it runs just at night.” What is wrong?'),
            [
              [q('Ban đêm cây chết tạm thời', 'Plants are briefly dead at night'), q('Ban đêm cây có hô hấp không?', 'Do plants respire at night?')],
              [q('Nó cần bóng tối hoàn toàn nên phải nằm sâu dưới rễ', 'It needs full darkness, so it is deep in the roots'), q('Rễ có lục lạp không?', 'Have roots any chloroplasts?')],
              [q('Nó không có thật trong lá cây', 'It does not really exist in leaves'), q('Vậy đường trong lá do đâu mà có?', 'Then where does the sugar in a leaf come from?')],
              [q('Nó sống nhờ hàng mà ban ngày mới có', 'It lives on goods made just by day'), q('“Tối” chỉ có nghĩa là không dùng ánh sáng trực tiếp.', '“Dark” just means it does not use light directly.'), true]
            ],
            q('Ở hầu hết cây, nắng tắt không lâu thì cả hai pha cùng nghỉ.', 'In most plants both stages rest soon after sunset.'),
            { svg: figP1, alt: q('Đêm có trăng, dấu bằng và dấu hỏi.', 'A moonlit night, an equals sign and a question mark.') }),
          mc('b10ph-p2', 'what-if',
            q('Một loại thuốc diệt cỏ chặn dòng electron trên màng thylakoid. Trời vẫn nắng, đất ẩm, CO₂ đầy đủ. Trong lá cỏ sẽ thế nào?', 'A weedkiller blocks the flow of electrons on the thylakoid membrane. It is sunny, the soil is moist and there is plenty of CO₂. What happens in the weed’s leaves?'),
            [
              [q('Lá làm đường nhanh hơn vì đỡ tốn electron', 'Sugar is made faster, as electrons are saved'), q('Electron ấy dùng để nạp thứ gì?', 'What do those electrons charge up?')],
              [q('Lá chỉ thiếu nước, tưới thêm là khoẻ lại', 'They just lack water; more watering will cure them'), q('Đất đã ẩm sẵn rồi, vậy chỗ hỏng ở đâu?', 'The soil is moist already, so what is broken?')],
              [q('Không làm được đường, cỏ đói rồi chết', 'No sugar is made; the weed starves'), q('Mất ATP và NADPH thì CO₂ nhiều cũng vô ích.', 'Without ATP and NADPH, plenty of CO₂ is no help.'), true],
              [q('Lá chuyển sang lấy năng lượng từ đất', 'The leaves draw energy from the soil'), q('Đất cho cây khoáng chất. Nó có cho đường không?', 'Soil gives minerals. Does it give sugar?')]
            ],
            q('Người và chó không có thylakoid, nhưng thuốc vẫn có thể độc theo cách khác. Phun phải đeo găng, khẩu trang.', 'People and dogs have no thylakoids, but the spray may harm in other ways. Wear gloves and a mask to use it.'),
            { svg: figP2, alt: q('Dòng electron trên màng bị gạch chéo; CO₂ vẫn đủ.', 'The electron flow on the membrane is crossed out; CO₂ is plentiful.') }),
          mc('b10ph-p3', 'explain',
            q('Các nhà khoa học nuôi tảo trong nước chứa oxygen nặng ¹⁸O, còn CO₂ thì bình thường. Bọt khí tảo nhả ra toàn ¹⁸O. Điều này cho biết gì?', 'Scientists grow algae in water made with heavy oxygen, ¹⁸O, but ordinary CO₂. The bubbles given off are full of ¹⁸O. What does it show?'),
            [
              [q('Tảo biến CO₂ thành O₂', 'Algae turn CO₂ into O₂'), q('Nếu vậy bọt khí phải chứa oxygen nặng hay thường?', 'Then would the bubbles hold heavy or ordinary oxygen?')],
              [q('O₂ ấy vốn là một phần của nước', 'That O₂ was once part of the water'), q('Dấu ¹⁸O chỉ có trong nước, nên khí phải từ đó ra.', 'Just the water was marked ¹⁸O, so the gas came from it.'), true],
              [q('Oxygen nặng làm tảo nổi lên', 'Heavy oxygen makes algae float'), q('Câu hỏi là về khí bay ra, không phải về chỗ tảo nằm.', 'The question is about the gas, not where the algae sit.')],
              [q('Tảo không cần CO₂ để sống và lớn lên', 'Algae do not need CO₂ to live and grow'), q('Thí nghiệm có thử bỏ CO₂ đi không?', 'Did the experiment ever take CO₂ away?')]
            ],
            q('Đánh dấu nguyên tử rồi theo dõi nó là cách rất hay để biết chất gì đi đâu.', 'Marking an atom and tracking it is a clever way to learn what goes where.'),
            { svg: figP3, alt: q('Nước có ¹⁸O, bọt khí thoát ra cũng có ¹⁸O.', 'Water holds ¹⁸O and the bubbles hold ¹⁸O too.') }),
          {
            id: 'b10ph-p4', type: 'numeric', kind: 'compute',
            prompt: q('Gắn mỗi CO₂ tốn 3 ATP và 2 NADPH. Một lục lạp vừa gắn 40 CO₂. Nó đã tiêu bao nhiêu ATP?', 'Fixing each CO₂ costs 3 ATP and 2 NADPH. A chloroplast has just fixed 40 CO₂. How many ATP has it spent?'),
            figure: { svg: figP4, alt: q('CO₂ nhân 40, hỏi số ATP.', 'CO₂ times 40; how many ATP?') },
            answer: 120, tolerance: 0, unit: q('ATP', 'ATP'),
            commonErrors: [
              { value: 80, feedback: q('Đó là số NADPH. Câu hỏi về ATP.', 'That is the NADPH. The question asks for ATP.') },
              { value: 200, feedback: q('Con cộng cả ATP lẫn NADPH. Chỉ tính ATP thôi.', 'You added ATP and NADPH together. Count just the ATP.') }
            ],
            wrongFeedback: q('Mỗi CO₂ tốn mấy ATP? Có bao nhiêu CO₂?', 'How many ATP for each CO₂? How many CO₂ are there?'),
            hint: q('Lấy 40 nhân với phần ATP của một CO₂.', 'Multiply 40 by the ATP for one CO₂.'),
            explain: q('40 × 3 = 120. Pha sáng phải nạp lại ngần ấy ATP thì vòng mới quay tiếp.', '40 × 3 = 120. Stage one must refill all of it before the cycle can go on.')
          },
          {
            id: 'b10ph-p5', type: 'order', kind: 'predict',
            prompt: q('Theo dấu năng lượng từ Mặt Trời tới củ khoai lang. Xếp bốn hình theo đường nó đi.', 'Track energy from the Sun to a sweet potato. Put the four pictures in the order it travels.'),
            figure: { svg: figP5, alt: q('A: phân tử glucose. B: Mặt Trời. C: củ khoai. D: ATP.', 'A: a glucose molecule. B: the Sun. C: a sweet potato. D: ATP.') },
            items: [
              { text: q('Hình B', 'Picture B') },
              { text: q('Hình D', 'Picture D') },
              { text: q('Hình A', 'Picture A') },
              { text: q('Hình C', 'Picture C') }
            ],
            wrongFeedback: q('Thứ gì được nạp trên màng trước khi ghép đường?', 'What is charged on the membrane before sugar is built?'),
            hint: q('Bắt nắng, nạp, ghép, rồi mới cất đi.', 'Catch, charge, build, and just then store.'),
            explain: q('Cây không gửi ATP xuống củ. ATP dùng tại chỗ; thứ đi xa là đường.', 'A plant does not send ATP to its roots. ATP is used on the spot; sugar does the travelling.')
          },
          mc('b10ph-p6', 'compute',
            q('Một tế bào lá gắn được 150 CO₂. Nếu tất cả carbon ấy dùng để ghép glucose C₆H₁₂O₆ thì được bao nhiêu phân tử?', 'A leaf cell fixes 150 CO₂. If all that carbon goes into glucose, C₆H₁₂O₆, how many molecules are made?'),
            [
              [q('25 phân tử', '25 molecules'), q('Mỗi glucose cần 6 carbon: 150 : 6.', 'Each glucose needs 6 carbons: 150 : 6.'), true],
              [q('900 phân tử', '900 molecules'), q('Con đã nhân. Ghép nhiều cái nhỏ thành cái lớn thì số lượng tăng hay giảm?', 'You multiplied. Building small into large: more pieces or fewer?')],
              [q('150 phân tử', '150 molecules'), q('Một CO₂ có mấy carbon? Một glucose có mấy?', 'How many carbons in one CO₂? In one glucose?')],
              [q('75 phân tử', '75 molecules'), q('Chia đôi là cho chất có 2 carbon. Đọc lại công thức.', 'Halving suits a 2-carbon substance. Read the formula again.')]
            ],
            q('Hô hấp tháo 25 glucose ấy ra thì lại trả về đúng 150 CO₂.', 'When respiration takes those 25 glucose apart it gives back exactly 150 CO₂.'),
            { svg: figP6, alt: q('150 CO₂ ghép thành glucose.', '150 CO₂ built into glucose.') })
        ]
      },
      apply: {
        intro: q('Luống khoai, tấm pin trên mái nhà, ngày tận thế của khủng long: cả ba đều xoay quanh chiếc lá.', 'A potato bed, a panel on the roof, the last days of the dinosaurs: all three turn on a leaf.'),
        questions: [
          mc('b10ph-a1', 'real-world',
            q('Nhà bác Tư trồng khoai lang, hôm nào cũng hái thật nhiều lá non về luộc. Đất tốt, tưới đều, vậy mà đào lên củ bé tí. Vì sao?', 'Uncle Tu grows sweet potatoes and picks lots of young leaves to eat every day. The soil is good and well watered, yet the tubers are tiny. Why?'),
            [
              [q('Ít lá thì ít đường được gửi xuống củ', 'Fewer leaves send less sugar down'), q('Củ là kho; lá mới là nơi ghép ra thứ để cất.', 'The tuber is a store; leaves build what goes in it.'), true],
              [q('Củ khoai tự quang hợp nên không cần đến lá', 'The tuber photosynthesises, so leaves do not matter'), q('Dưới đất có ánh sáng không?', 'Is there light under the ground?')],
              [q('Hái lá làm đất hết nước', 'Picking leaves dries out the soil'), q('Đề bài nói đất được tưới thế nào?', 'What does the question say about watering?')],
              [q('Củ khoai lớn nhờ ăn đất, mà đất đã cạn', 'Tubers grow by eating soil, and it ran out'), q('Phần lớn chất trong củ là tinh bột. Carbon trong đó từ đâu ra?', 'A tuber is mostly starch. Where does its carbon come from?')]
            ],
            q('Muốn có cả rau lẫn củ thì hái thưa, mỗi dây chừa lại phần lớn lá già.', 'For both greens and tubers, pick lightly and leave most old leaves on each vine.'),
            { svg: figA1, alt: q('Cây nhiều lá có củ to; cây ít lá có củ bé.', 'A leafy plant has a big tuber; a bare one has a small tuber.') }),
          mc('b10ph-a2', 'connect',
            q('Tấm pin mặt trời làm bằng silicon, lá cây làm bằng tế bào. Vậy mà bước đầu tiên của chúng giống nhau. Giống ở điểm nào?', 'A solar panel is made of silicon and a leaf is made of cells. Yet their first step is alike. In what way?'),
            [
              [q('Cả hai đều nhả khí O₂', 'Both give off O₂'), q('Trên mái nhà lắp pin có bọt khí không?', 'Do panels on a roof bubble?')],
              [q('Cả hai đều làm ra đường', 'Both make sugar'), q('Dây điện từ tấm pin mang gì xuống nhà?', 'What do the wires bring down from the panel?')],
              [q('Cả hai đều phải tưới nước mỗi ngày mới chạy được', 'Both must be watered every day to work'), q('Pin chạy tốt trong mùa khô không?', 'Do panels work in the dry season?')],
              [q('Ánh sáng đẩy electron chạy thành dòng', 'Light sets electrons flowing'), q('Pin gửi dòng ấy ra dây; lá dùng nó nạp ATP và NADPH.', 'The panel sends the flow down a wire; the leaf charges ATP and NADPH.'), true]
            ],
            q('Người ta đang thử làm “lá nhân tạo”: dùng nắng tách nước lấy hydrogen làm nhiên liệu.', 'People are trying to make “artificial leaves” that split water with sunlight to get hydrogen fuel.'),
            { svg: figA2, alt: q('Tấm pin mặt trời và chiếc lá.', 'A solar panel and a leaf.') }),
          {
            id: 'b10ph-a3', type: 'open', kind: 'explain',
            prompt: q('Một thiên thạch rơi xuống làm bụi che kín trời nhiều tháng. Khủng long ăn thịt không ăn cây, vậy mà cũng chết đói. Con giải thích vì sao.', 'An asteroid hits and dust covers the sky for months. Meat-eating dinosaurs do not eat plants, yet they starve too. Explain why.'),
            figure: { svg: figA3, alt: q('Mây bụi che Mặt Trời; cây héo, thú ăn cỏ, rồi thú ăn thịt.', 'Dust hides the Sun; a wilted plant, a plant eater, then a meat eater.') },
            points: [
              q('Không có nắng thì pha sáng dừng, hết ATP và NADPH.', 'Without sunlight stage one stops: no ATP, no NADPH.'),
              q('Chu trình Calvin ngừng theo, cây không làm ra đường.', 'The Calvin cycle stops as well, so plants make no sugar.'),
              q('Thú ăn cỏ chết đói, rồi thú ăn thịt hết mồi.', 'Plant eaters starve, and then meat eaters have no prey.')
            ],
            model: q('Bụi che nắng thì pha sáng dừng, không có ATP và NADPH. Chu trình Calvin ngừng theo nên cây không làm được đường, rồi chết dần. Khủng long ăn cỏ hết thức ăn nên chết đói. Khủng long ăn thịt mất con mồi, nên cũng đói theo.', 'With dust over the Sun, stage one stops, so there is no ATP or NADPH. The Calvin cycle then stops, plants make no sugar and slowly die. Plant-eating dinosaurs run out of food and starve. The meat eaters lose their prey, so they go hungry too.'),
            explain: q('Con vật nhỏ ăn hạt, ăn xác hay ăn sâu trong gỗ mục thì cầm cự được. Tổ tiên của ta ở trong số đó.', 'Small animals living on seeds, dead matter or grubs in rotten wood could hold out. Our ancestors were among them.')
          }
        ],
        mission: q('Hái một lá có màu đỏ tía và một lá xanh. Giã riêng từng lá với chút cồn, nhỏ lên giấy thấm rồi nhúng mép giấy vào cồn. Màu nào chạy lên? Lá đỏ có giấu màu xanh không? Làm cùng người lớn, tránh lửa.', 'Pick a purple leaf and a green one. Crush each with a little rubbing alcohol, dab it on blotting paper and dip the edge in alcohol. Which colours climb? Does the purple leaf hide some green? Do it with an adult, away from flames.')
      },
      review: {
        cards: [
          { id: 'b10ph-r1', front: q('Pha sáng diễn ra ở đâu, làm ra gì?', 'Where are the light reactions and what do they make?'), back: q('Trên màng thylakoid; làm ra ATP, NADPH và O₂.', 'On the thylakoid membranes; they make ATP, NADPH and O₂.') },
          { id: 'b10ph-r2', front: q('Chu trình Calvin diễn ra ở đâu, làm ra gì?', 'Where is the Calvin cycle and what does it make?'), back: q('Trong stroma; ghép CO₂ thành đường.', 'In the stroma; it builds CO₂ into sugar.') },
          { id: 'b10ph-r3', front: q('O₂ của quang hợp lấy từ chất nào?', 'What does the O₂ of photosynthesis come from?'), back: q('Từ nước bị tách ở pha sáng.', 'From water split in the light reactions.') },
          { id: 'b10ph-r4', front: q('Vì sao lá có màu xanh lục?', 'Why are leaves green?'), back: q('Diệp lục hút đỏ và lam, hắt lại phần lục.', 'Chlorophyll takes in red and blue and throws back green.') },
          { id: 'b10ph-r5', front: q('Hoá tổng hợp khác quang hợp ở đâu?', 'How does chemosynthesis differ from photosynthesis?'), back: q('Năng lượng lấy từ phản ứng hoá học, không từ ánh sáng.', 'Its energy comes from chemical reactions, not light.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
