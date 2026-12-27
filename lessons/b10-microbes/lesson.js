/* Lesson: b10-microbes — Sinh trưởng của vi sinh vật (Sinh học 10, Chương 6, Bài 20–21). */
/* Kiến thức chuẩn của chương trình Sinh học 10; mọi số liệu, tên người, tình huống là giả sử, tự đặt. Không chép câu chữ hay bài tập của sách.
 * Không dùng câu sinh theo tham số (hình phải vẽ theo từng tình huống). Không dùng PhET. Hình vẽ từ số liệu, test đo lại từ SVG.
 * Video: tên và link lấy từ YouTube ngày 2026-12-27, chưa ai xem hết. */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card, M = KL.widgets['b10-microbes/growth-lab'].model, D = M.draw;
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
  var germ = M.germ, curve = M.curve;
  function herd(x, y, cols, rows, k) { var s = '', i, j; for (i = 0; i < cols; i++) for (j = 0; j < rows; j++) s += germ(x + i * 34 * k, y + j * 20 * k, k); return s; }
  function bowl(x, y, c) { return '<path d="M' + (x - 52) + ',' + y + ' Q' + (x - 46) + ',' + (y + 48) + ' ' + x + ',' + (y + 48) + ' Q' + (x + 46) + ',' + (y + 48) + ' ' + (x + 52) + ',' + y + ' Z" fill="#bfdbfe" stroke="' + INK + '" stroke-width="3"/><ellipse cx="' + x + '" cy="' + y + '" rx="52" ry="15" fill="' + (c || '#fff') + '" stroke="' + INK + '" stroke-width="3"/>'; }
  function flask(x, y, c) { return '<path d="M' + (x - 12) + ',' + (y - 50) + ' v26 L' + (x - 44) + ',' + (y + 36) + ' H' + (x + 44) + ' L' + (x + 12) + ',' + (y - 24) + ' v-26" fill="' + (c || '#fef9c3') + '" stroke="' + INK + '" stroke-width="3"/>'; }

  var figHook = card(bowl(80, 56) + go(148, 74, 230, 74, INK) + big(188, 58, '6 h', RED, 26) + bowl(306, 56) + lab(80, 134, 'mới nấu', 'fresh rice') + lab(306, 134, 'trông y hệt', 'looks the same', RED), 170);

  /* learning part 1 */
  var figSmall = card('<rect x="30" y="24" width="96" height="96" rx="6" fill="#fecaca" stroke="' + INK + '" stroke-width="3"/>' + herd(226, 36, 4, 4, 0.9) + go(10, 72, 28, 72, BLUE) + [0, 1, 2, 3].map(function (i) { return go(182, 36 + i * 18, 206, 36 + i * 18, BLUE); }).join('') + lab(84, 144, 'to: chậm', 'big: slow') + lab(276, 144, 'nhỏ: nhanh', 'small: fast', GREEN), 180);
  var figDouble = card(germ(40, 70, 1) + go(62, 70, 88, 70, INK) + herd(112, 60, 1, 2, 1) + go(134, 70, 160, 70, INK) + herd(184, 60, 2, 2, 1) + go(242, 70, 268, 70, INK) + herd(294, 40, 2, 4, 1) + big(40, 130, '1', RED, 26) + big(112, 130, '2', RED, 26) + big(200, 130, '4', RED, 26) + big(310, 130, '8', RED, 26), 146);
  var figCurve = card(curve(40, 130, 320, 104, -1) + big(70, 104, '1', INK, 24) + big(134, 60, '2', INK, 24) + big(240, 62, '3', INK, 24) + big(352, 48, '4', INK, 24), 146);

  /* learning part 2 */
  function thermo(x, h, c) { return path('M' + x + ',22 V96', '#cbd5e1', 16) + path('M' + x + ',' + (96 - h) + ' V96', c, 9) + dot(x, 106, 15, c); }
  var figHeat = card(thermo(56, 14, BLUE) + thermo(190, 44, RED) + thermo(324, 72, '#7f1d1d') + germ(100, 70, 1) + herd(228, 44, 1, 4, 1) + big(364, 80, '×', RED, 38) + lab(70, 144, 'lạnh: ngủ', 'cold: rest', BLUE) + lab(204, 144, 'ấm: chia', 'warm: divide', RED) + lab(331, 144, 'sôi: chết', 'boil: die'), 180);
  var figDry = card(tile(24, 26, 100, 76, '#fde68a') + tile(150, 26, 100, 76, '#e0f2fe') + tile(276, 26, 100, 76, '#fef3c7') + dot(50, 50, 4, '#b45309') + dot(80, 70, 4, '#b45309') + dot(98, 46, 4, '#b45309') + [160, 184, 208, 232].map(function (x) { return dot(x + 4, 50, 5, '#fff') + dot(x + 8, 80, 5, '#fff'); }).join('') + big(326, 74, 'pH 3', INK, 25) + lab(74, 128, 'phơi khô', 'dry') + lab(200, 128, 'ướp muối', 'salt') + lab(326, 128, 'ngâm chua', 'sour'), 164);
  var figAir = card(tile(40, 20, 90, 100, '#fef9c3') + tile(270, 20, 90, 100, '#fef9c3') + herd(68, 34, 2, 1, 0.9) + herd(298, 106, 2, 1, 0.9) + big(204, 48, 'O₂', RED, 28) + go(170, 38, 138, 38, RED) + lab(85, 144, 'cần khí', 'needs air') + lab(315, 144, 'kị khí', 'hates air'), 180);

  /* learning part 3 */
  var figFlow = card(flask(200, 86, '#bbf7d0') + herd(182, 104, 2, 1, 0.8) + path('M60,24 H176 V44', BLUE, 6) + path('M244,108 H330 V130', ORANGE, 6) + lab(80, 60, 'thức ăn', 'food in', BLUE) + lab(322, 60, 'dịch cũ', 'old broth', ORANGE), 142);
  var RED2 = '#ef4444';
  function mixed(x, reds, greens) { var s = tile(x, 24, 96, 76, '#fff'), i; for (i = 0; i < greens + reds; i++) s += germ(x + 20 + (i % 3) * 28, 42 + (i / 3 | 0) * 20, 0.8).replace('#4ade80', i < reds ? RED2 : '#4ade80'); return s; }
  var figResist = card(mixed(14, 1, 8) + go(118, 62, 146, 62, INK) + mixed(152, 1, 0) + go(256, 62, 284, 62, INK) + mixed(290, 9, 0) + lab(200, 126, 'sau kháng sinh', 'after antibiotics', RED), 162);

  /* questions */
  var figC1 = card(flask(100, 70) + flask(300, 70) + germ(100, 90, 0.8) + herd(274, 86, 3, 1, 0.8) + herd(284, 74, 2, 1, 0.8) + big(100, 134, 'A', INK, 27) + big(300, 134, 'B', INK, 27) + big(200, 82, '=', INK, 34), 150);
  var figC2 = card(tile(40, 14, 130, 118, '#e0f2fe') + '<rect x="66" y="58" width="78" height="44" rx="16" fill="#fca5a5" stroke="' + INK + '" stroke-width="3"/>' + big(105, 44, '4 °C', BLUE, 25) + go(186, 74, 240, 74, INK) + '<rect x="262" y="52" width="90" height="50" rx="18" fill="#a3a36b" stroke="' + INK + '" stroke-width="3"/>' + lab(306, 130, 'một tuần', 'a week', RED), 166);
  var figP1 = card(bowl(76, 54) + go(140, 74, 178, 74, INK) + path('M196,110 q14,-30 6,-44 q26,16 22,44 Z', ORANGE, 6) + bowl(320, 54) + herd(302, 50, 2, 1, 0.7) + go(236, 74, 262, 74, INK) + lab(80, 130, 'qua đêm', 'overnight') + lab(320, 130, 'hâm nóng', 'reheated'), 166);
  var figP2 = card(tile(24, 30, 256, 66, '#e2e8f0') + [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13].map(function (i) { return dot(50 + (i % 7) * 34, i < 7 ? 48 : 78, 10, i < 5 ? '#fff' : '#f87171'); }).join('') + lab(150, 122, 'uống 5 trên 14', '5 days of 14') + big(330, 76, '?', RED, 44), 158);
  var figP3 = card(flask(90, 74, '#bbf7d0') + path('M20,16 H70 V34', BLUE, 6) + path('M134,96 H168', ORANGE, 6) + curve(216, 112, 150, 84, 1) + big(292, 142, '?', RED, 28), 152);
  var figP4 = card(herd(40, 40, 3, 4, 0.9) + big(82, 138, '50', INK, 28) + go(152, 70, 246, 70, INK) + S.t(200, 34, '2 giờ', '2 h', { size: 23, weight: 800, fill: RED }) + big(320, 82, '?', RED, 46), 152);
  var figP5 = card([['A', '4 °C'], ['B', '35 °C'], ['C', '15 °C'], ['D', '−18 °C']].map(function (r, i) { return tile(8 + i * 97, 24, 93, 92, '#f0f9ff') + big(54.5 + i * 97, 62, r[0], INK, 28) + big(54.5 + i * 97, 100, r[1].replace(' °C', '°'), RED, 24); }).join(''), 142);
  var figP6 = card(big(70, 76, '10', INK, 36) + go(112, 64, 270, 64, INK) + S.t(190, 30, '100 phút', '100 min', { size: 23, weight: 800, fill: RED }) + big(326, 76, '160', INK, 36), 116);
  var figA1 = card(tile(40, 40, 130, 70, '#fcd34d') + '<rect x="64" y="54" width="80" height="40" rx="14" fill="#f87171" stroke="' + INK + '" stroke-width="2.5"/>' + go(180, 75, 226, 75, INK) + tile(236, 40, 130, 70, '#fcd34d') + [262, 290, 318, 342].map(function (x) { return dot(x, 74, 14, '#86efac'); }).join('') + lab(105, 136, 'thịt sống', 'raw meat') + lab(300, 136, 'dưa ăn sống', 'raw cucumber'), 172);
  var figA2 = card(path('M40,120 V20 M40,120 H180', INK, 4) + path('M44,112 C110,108 150,80 168,24', GREEN, 6) + path('M230,120 V20 M230,120 H370', INK, 4) + path('M234,112 C300,108 340,80 358,24', RED, 6) + lab(84, 46, 'tiền', 'money', GREEN) + lab(284, 40, 'khuẩn', 'germs', RED), 136);
  var figA3 = card('<rect x="40" y="50" width="120" height="70" rx="10" fill="#94a3b8" stroke="' + INK + '" stroke-width="3"/><rect x="32" y="38" width="136" height="16" rx="6" fill="#cbd5e1" stroke="' + INK + '" stroke-width="3"/>' + big(100, 96, '30 °C', RED, 26) + go(182, 80, 226, 80, INK) + tile(240, 54, 60, 30, '#fca5a5') + tile(312, 54, 60, 30, '#fca5a5') + tile(240, 92, 60, 30, '#fca5a5') + tile(312, 92, 60, 30, '#fca5a5') + lab(300, 146, 'hộp nhỏ', 'small boxes', GREEN), 182);
  var figSummary = card(curve(36, 112, 170, 88, 1) + thermo(270, 44, RED) + herd(306, 40, 2, 4, 1) + lab(120, 146, 'tăng vọt', 'shooting up', RED) + lab(306, 146, 'ấm và ẩm', 'warm and wet'), 182);
  function mc(id, kind, prompt, options, explain, figure) {   // options: [text, feedback, true for the right one]
    var o = { id: id, type: 'mcq', kind: kind, prompt: prompt, options: options.map(function (x) { var r = { text: x[0], feedback: x[1] }; if (x[2]) r.correct = true; return r; }), explain: explain };
    if (figure) o.figure = figure;
    return o;
  }

  KL.registerLesson({
    id: 'b10-microbes',
    version: 1,
    minutes: 40,
    summary: q('Con tính được vi sinh vật tăng nhanh cỡ nào, đọc được đường cong bốn pha, và biết cách giữ thức ăn an toàn.', 'Work out how fast microbes multiply, read the four-part growth curve and learn to keep food safe.'),
    terms: [q('sinh trưởng quần thể', 'population growth'), q('thời gian thế hệ', 'generation time'), q('pha luỹ thừa', 'exponential phase'), q('kháng kháng sinh', 'antibiotic resistance')],
    videos: [
      { kind: 'video', lang: 'vi', source: 'Kênh chia sẻ kiến thức Sinh học THPT', verified: '2026-12-27', title: q('Sinh trưởng và sinh sản ở vi sinh vật, Sinh học 10', 'Growth and reproduction of microbes, grade 10 biology (Vietnamese)'), url: 'https://www.youtube.com/watch?v=bgTJqr08qZI' },
      { kind: 'video', lang: 'en', source: 'Amoeba Sisters', verified: '2026-12-27', title: q('Vi khuẩn (tiếng Anh)', 'Bacteria (Updated)'), url: 'https://www.youtube.com/watch?v=ORB866QSGv8' }
    ],
    steps: {
      hook: {
        scenario: q('Bát cơm để trên bàn 6 giờ giữa trưa hè. Màu vẫn trắng, mùi vẫn thơm. Vậy mà ăn vào có thể bị ngộ độc.', 'A bowl of rice sits on the table for 6 hours on a summer day. It is still white and smells good. Yet eating it could make you ill.'),
        prompt: q('Chuyện gì đã xảy ra trong bát cơm?', 'What has happened in the bowl?'),
        figure: { svg: figHook, alt: q('Bát cơm mới nấu và bát cơm sau 6 giờ trông giống nhau.', 'Fresh rice and rice after 6 hours look alike.') },
        options: [
          { text: q('Cơm tự biến thành chất độc', 'The rice turned itself into poison') },
          { text: q('Vi khuẩn đã đông lên hàng nghìn lần', 'Germs have multiplied thousands of times') },
          { text: q('Bụi rơi vào nhiều quá', 'Too much dust fell in') }
        ],
        answer: 1,
        reveal: q('Ở chỗ ấm, vi khuẩn trong cơm cứ chừng nửa giờ lại chia đôi. Sau 6 giờ là khoảng mười hai lần chia, một con thành hơn bốn nghìn con, kèm theo chất độc chúng thải ra. Mắt con không thấy gì cả. Muốn an toàn thì phải hiểu chúng lớn ra sao.', 'In the warmth, the germs in rice divide about every half hour. In 6 hours that is some twelve divisions, so one becomes over four thousand, plus the toxins they leave. Your eyes see nothing. To stay safe you need to know how they grow.')
      },
      explore: {
        intro: q('Con đoán trước, kết quả hiện sau. Mỗi câu chỉ tính lần đoán đầu.', 'Guess first, then see the result. Only the first guess of each case counts.'),
        widget: 'b10-microbes/growth-lab',
        tasks: [
          { id: 'b10mi-t1', auto: true, text: q('Mở Đĩa có bao nhiêu con? Đoán đúng ngay lần đầu ở 4 câu.', 'Open How many in the dish? Get 4 cases right on the first guess.') },
          { id: 'b10mi-t2', auto: true, text: q('Mở Đường cong đi đâu? Đoán đúng ngay lần đầu ở 4 câu.', 'Open Which way does the curve go? Get 4 cases right on the first guess.') },
          { id: 'b10mi-t3', auto: false, text: q('Tự trả lời rồi đánh dấu: vi khuẩn chia nhanh thế, vì sao chúng chưa phủ kín Trái Đất?', 'Answer for yourself, then tick: if germs divide so fast, why have they not covered the Earth?') }
        ]
      },
      why: {
        blocks: [
          {
            type: 'chain',
            title: q('Vì sao tăng nhanh thế?', 'Why so fast?'),
            items: [
              { svg: figSmall, alt: q('Một khối to ăn chậm; nhiều hạt nhỏ ăn nhanh.', 'One big block feeds slowly; many small ones feed fast.'), text: q('Vi sinh vật rất nhỏ nên bề mặt lớn so với thể tích. Thức ăn vào nhanh, chất thải ra nhanh, lớn cũng nhanh.', 'Microbes are tiny, so they have much surface for their volume. Food gets in and waste gets out quickly, so they grow quickly.') },
              { svg: figDouble, alt: q('Một thành hai, thành bốn, thành tám.', 'One becomes two, four, then eight.'), text: q('Mỗi con tách thành hai. Thời gian để gấp đôi gọi là **thời gian thế hệ**, có loài chỉ hai mươi phút.', 'Each cell splits in two. The time to double is the **generation time**; for some species it is just twenty minutes.') },
              { svg: figCurve, alt: q('Đường cong bốn phần đánh số 1 đến 4.', 'A curve in four parts numbered 1 to 4.'), text: q('Trong bình kín có bốn pha: 1 **tiềm phát** làm quen, 2 **luỹ thừa**, 3 **cân bằng**, 4 **suy vong**.', 'A closed flask has four phases: 1 **lag**, getting used to it, 2 **exponential**, 3 **stationary**, 4 **death**.') }
            ]
          },
          { type: 'check', question: mc('b10mi-c1', 'predict',
            q('Hai bình có lượng thức ăn bằng nhau. Bình A được cho ít vi khuẩn, bình B được cho nhiều gấp trăm lần. Lúc đông nhất, bình nào nhiều con hơn?', 'Two flasks hold equal food. A gets a few bacteria, B a hundred times as many. At their fullest, which has more?'),
            [
              [q('Bình B gấp trăm lần', 'B, by a hundred times'), q('Thức ăn trong B có gấp trăm lần không?', 'Has B a hundred times the food?')],
              [q('Gần như nhau, A chỉ tới chậm hơn', 'About equal, with A later'), q('Trần nhà do lượng thức ăn quyết định.', 'The ceiling is set by the amount of food.'), true],
              [q('Bình A, vì ít con thì con nào cũng khoẻ', 'A, as fewer cells are healthier'), q('Khoẻ hơn thì có tự làm ra thức ăn không?', 'Can healthy cells make food from nothing?')],
              [q('Bình nào cũng tăng mãi không dừng', 'Both rise for ever'), q('Nhìn lại pha 3 của đường cong.', 'Look again at phase 3 of the curve.')]
            ],
            q('Vì vậy bớt vi khuẩn lúc đầu chỉ mua thêm thời gian, không giữ được mãi.', 'So starting with fewer germs just buys time; it does not last for ever.'),
            { svg: figC1, alt: q('Bình A ít vi khuẩn, bình B nhiều; thức ăn bằng nhau.', 'Flask A has few bacteria, B many; the food is equal.') }) },
          {
            type: 'chain',
            title: q('Chúng sợ gì, thích gì?', 'What do they like and fear?'),
            items: [
              { svg: figHeat, alt: q('Lạnh thì ngủ, ấm thì chia, sôi thì chết.', 'Cold: asleep. Warm: dividing. Boiling: dead.'), text: q('**Nhiệt độ**: vi khuẩn gây bệnh thích ấm như cơ thể. Lạnh làm enzyme của chúng chậm lại, nóng già làm hỏng enzyme.', '**Temperature**: disease germs like body warmth. Cold slows their enzymes; great heat ruins them.') },
              { svg: figDry, alt: q('Ba cách giữ đồ ăn: phơi khô, ướp muối, ngâm chua.', 'Three ways to keep food: dry, salt, sour.'), text: q('**Nước và độ chua**: phơi khô, ướp muối thì chúng thiếu nước. Ngâm chua thì enzyme của chúng lệch dáng.', '**Water and acidity**: drying and salting leave them short of water. Pickling bends their enzymes out of shape.') },
              { svg: figAir, alt: q('Loài cần khí nổi lên trên; loài kị khí nằm dưới đáy.', 'Air-lovers sit at the top; air-haters at the bottom.'), text: q('**Oxygen**: có loài cần, có loài gặp là chết. Loài kị khí sinh độc rất mạnh trong đồ hộp đóng không kĩ.', '**Oxygen**: some need it, some die of it. Those that hate air can make strong poison in badly sealed cans.') }
            ]
          },
          { type: 'check', question: mc('b10mi-c2', 'explain',
            q('Miếng thịt cất trong ngăn mát tủ lạnh. Một tuần sau nó vẫn ôi. Tủ chạy tốt, cửa luôn đóng. Vì sao?', 'A piece of meat is kept in the fridge. After a week it has still gone bad. The fridge works and the door stays shut. Why?'),
            [
              [q('Vì vi khuẩn chui qua cửa tủ', 'Because germs crawled in through the door'), q('Trước khi cất, trên miếng thịt đã có vi khuẩn chưa?', 'Were there germs on the meat before it went in?')],
              [q('Vì thịt để lạnh thì tự hỏng, không liên quan tới vi khuẩn', 'Because cold meat spoils by itself without any germs'), q('Thịt vô trùng trong hộp để được bao lâu?', 'How long does sterile canned meat keep?')],
              [q('Vì lạnh chỉ làm chúng chia chậm lại', 'Because cold just makes them divide slowly'), q('Chậm mà vẫn đều thì một tuần cũng thành rất đông.', 'Slow but steady, a week is enough for a crowd.'), true],
              [q('Vì vi khuẩn thích lạnh hơn ấm', 'Because germs prefer cold to warmth'), q('Thế thì để thịt ngoài bàn phải tươi lâu hơn.', 'Then meat on the table would stay fresh longer.')]
            ],
            q('Ngăn đá mới làm chúng ngừng hẳn, nhưng rã đông là chúng dậy chia tiếp.', 'The freezer does stop them, but once thawed they wake and go on.'),
            { svg: figC2, alt: q('Thịt trong tủ 4 °C, một tuần sau đổi màu.', 'Meat at 4 °C changes colour after a week.') }) },
          {
            type: 'chain',
            title: q('Nuôi chúng và chống chúng', 'Farming them, fighting them'),
            items: [
              { svg: figFlow, alt: q('Bình nuôi có ống thêm thức ăn và ống rút dịch cũ.', 'A flask with a pipe for food in and one for old broth out.'), text: q('**Nuôi liên tục**: rót thức ăn mới, rút dịch cũ. Quần thể không già đi. Nhà máy làm thuốc, mì chính theo cách này.', '**Continuous culture**: fresh food in, old broth out. The population never ages. Factories make medicine and seasoning this way.') },
              { svg: figResist, alt: q('Một con đỏ sống sót rồi sinh ra cả đám đỏ.', 'One red cell survives and fills the box with red ones.'), text: q('Trong đám đông luôn có vài con **đột biến** chịu được thuốc. Thuốc diệt hết con khác, nhường chỗ cho chúng sinh sôi.', 'In a crowd a few **mutants** can stand the drug. It kills the rest and leaves them room to multiply.') }
            ]
          },
          { type: 'callout', kind: 'warning', text: q('Chỉ dùng kháng sinh khi bác sĩ kê, uống đủ liều đủ ngày. Đừng để dành, đừng chia cho người khác.', 'Take antibiotics just when a doctor says so, the full dose for the full time. Never save or share them.') }
        ]
      },
      summary: {
        figure: { svg: figSummary, alt: q('Đường cong tăng vọt; nhiệt kế ấm và đám vi khuẩn.', 'A shooting curve; a warm thermometer and a crowd of germs.') },
        keyPoints: [
          { svg: figDouble, alt: q('Gấp đôi mãi.', 'Doubling on.'), text: q('Mỗi thế hệ gấp đôi, nên tăng rất nhanh.', 'Each generation doubles: very fast growth.') },
          { svg: figCurve, alt: q('Bốn pha.', 'Four phases.'), text: q('Bình kín: làm quen, tăng, đứng, giảm.', 'Closed flask: lag, rise, level, fall.') },
          { svg: figHeat, alt: q('Lạnh, ấm, sôi.', 'Cold, warm, boiling.'), text: q('Lạnh làm chậm, đun sôi mới diệt.', 'Cold slows them; boiling kills.') }
        ],
        links: [
          { lesson: 'b10-respiration', note: q('Nhiều vi khuẩn lên men; acid chúng thải ra lại chặn chính chúng.', 'Many germs ferment, and their own acid then stops them.') },
          { lesson: 'b10-enzyme', note: q('Nhiệt độ và pH tác động lên vi khuẩn qua enzyme.', 'Heat and pH act on germs through their enzymes.') },
          { lesson: 'b6-bacteria', note: q('Lớp 6 con biết vi khuẩn là gì; nay con tính được chúng đông tới đâu.', 'In grade 6 you met bacteria; now you can count how many there will be.') }
        ]
      },
      practice: {
        questions: [
          mc('b10mi-p1', 'find-error',
            q('Cơm để ngoài qua đêm. Bình nói: “Hâm thật sôi là an toàn, vì vi khuẩn chết hết.” Bình sai ở đâu?', 'Rice was left out overnight. Binh says: “Heat it until it boils and it is safe, as all the germs die.” What is wrong?'),
            [
              [q('Vi khuẩn nào cũng sống được khi đun sôi', 'All germs survive boiling'), q('Vậy đun nước uống để làm gì?', 'Then why boil drinking water?')],
              [q('Cơm nấu chín không bao giờ có vi khuẩn', 'Cooked rice never has any germs'), q('Để hở cả đêm thì có gì rơi vào không?', 'Could something fall in overnight?')],
              [q('Hâm nóng làm cơm mất hết chất dinh dưỡng', 'Heating takes all the goodness out of rice'), q('Điều ấy có làm con đau bụng không?', 'Would that give you a stomach ache?')],
              [q('Chất độc chúng thải ra vẫn còn đó', 'The toxins they left are still there'), q('Có loại độc chịu được nước sôi. Có loài còn để lại bào tử.', 'Some toxins stand boiling, and some species leave spores.'), true]
            ],
            q('Cơm thừa nên cất tủ lạnh trong vòng một giờ và ăn hết trong ngày hôm sau.', 'Put leftover rice in the fridge within an hour and finish it the next day.'),
            { svg: figP1, alt: q('Cơm để qua đêm, đem hâm nóng.', 'Rice left overnight, then reheated.') }),
          mc('b10mi-p2', 'what-if',
            q('Bác sĩ kê kháng sinh hai tuần. Mới năm ngày bạn Khoa thấy khoẻ nên bỏ thuốc. Điều gì dễ xảy ra nhất?', 'A doctor prescribes antibiotics for two weeks. After five days Khoa feels well and stops. What is most likely?'),
            [
              [q('Không sao, hết triệu chứng là hết vi khuẩn', 'No harm: no symptoms means no germs'), q('Còn vài nghìn con thì con có thấy mệt không?', 'Would you feel ill with a few thousand left?')],
              [q('Thuốc còn trong người sẽ làm Khoa bị ngộ độc nặng', 'The drug left inside will poison Khoa badly'), q('Uống ít đi thì thuốc trong người nhiều hay ít?', 'Does taking less leave more in the body?')],
              [q('Những con khó diệt nhất sống sót và đông trở lại', 'The toughest germs survive and multiply again'), q('Lần sau dùng thuốc ấy có thể không ăn thua.', 'Next time the same drug may not work.'), true],
              [q('Vi khuẩn biến thành virus', 'The germs turn into viruses'), q('Virus có cấu tạo tế bào không?', 'Are viruses made of cells?')]
            ],
            q('Mỗi năm hơn một triệu người chết vì vi khuẩn kháng thuốc.', 'Over a million people a year die from drug-resistant germs.'),
            { svg: figP2, alt: q('Vỉ 14 viên, đã uống 5 viên.', 'A strip of 14 pills with 5 taken.') }),
          mc('b10mi-p3', 'explain',
            q('Nhà máy nuôi vi khuẩn để lấy insulin chữa tiểu đường. Họ rót thức ăn vào và rút dịch ra suốt ngày đêm. Làm vậy để làm gì?', 'A factory grows bacteria to get insulin for diabetes. It pours in food and draws off broth day and night. What for?'),
            [
              [q('Để vi khuẩn không sinh thêm con nào', 'So that the bacteria stop breeding'), q('Ít vi khuẩn thì insulin nhiều hay ít?', 'Do fewer bacteria make more insulin?')],
              [q('Để giữ chúng luôn ở lúc lớn nhanh nhất', 'To keep them at their fastest growth'), q('Không thiếu ăn, không ngập chất thải thì không sang pha 3.', 'With food and no waste, phase 3 never comes.'), true],
              [q('Để làm sạch bình, vì vi khuẩn sống ở nơi bẩn', 'To clean the flask, since bacteria live in dirt'), q('Rút dịch ra thì họ thu được gì trong đó?', 'What do they collect in the broth they draw off?')],
              [q('Để insulin không bị đông lại vì để quá lâu trong bình', 'To stop the insulin setting solid from standing too long'), q('Nếu chỉ vậy thì cần gì rót thêm thức ăn?', 'Then why pour in more food?')]
            ],
            q('Trước đây insulin phải lấy từ tuyến tuỵ của lợn và bò, rất ít và đắt.', 'Insulin once came from the pancreas of pigs and cows: scarce and costly.'),
            { svg: figP3, alt: q('Bình nuôi có ống vào, ống ra; đường cong đang đi lên.', 'A flask with pipes in and out; the curve is rising.') }),
          {
            id: 'b10mi-p4', type: 'numeric', kind: 'compute',
            prompt: q('Trên miếng thịt có 50 vi khuẩn. Trời nóng, cứ 20 phút chúng gấp đôi. Sau 2 giờ có bao nhiêu con?', 'A piece of meat has 50 bacteria. In the heat they double every 20 minutes. How many are there after 2 hours?'),
            figure: { svg: figP4, alt: q('50 con, sau 2 giờ chưa biết.', '50 cells; after 2 hours unknown.') },
            answer: 3200, tolerance: 0, unit: q('con', 'cells'),
            commonErrors: [
              { value: 300, feedback: q('Con nhân với số lần chia. Mỗi lần là gấp đôi, không phải cộng thêm 50.', 'You multiplied by the number of divisions. Each one doubles; it does not add 50.') },
              { value: 200, feedback: q('Con mới gấp đôi hai lần. 2 giờ có mấy lần 20 phút?', 'You doubled just twice. How many 20 minutes are in 2 hours?') }
            ],
            wrongFeedback: q('Đếm số lần chia trước, rồi gấp đôi từng ấy lần.', 'Count the divisions first, then double that many times.'),
            hint: q('2 giờ là 120 phút, tức 6 lần chia.', '2 hours is 120 minutes, so 6 divisions.'),
            explain: q('50 × 2⁶ = 50 × 64 = 3200. Thêm 2 giờ nữa là hơn hai trăm nghìn.', '50 × 2⁶ = 50 × 64 = 3200. In 2 more hours: over two hundred thousand.')
          },
          {
            id: 'b10mi-p5', type: 'order', kind: 'predict',
            prompt: q('Bốn hộp sữa giống nhau, đã mở nắp, để ở bốn nhiệt độ. Xếp theo thứ tự hỏng, hỏng sớm nhất trước.', 'Four opened cartons of the same milk are kept at four temperatures. Order them by when they spoil, soonest first.'),
            figure: { svg: figP5, alt: q('A: 4 °C. B: 35 °C. C: 15 °C. D: −18 °C.', 'A: 4 °C. B: 35 °C. C: 15 °C. D: −18 °C.') },
            items: [
              { text: q('Hộp B', 'Carton B') },
              { text: q('Hộp C', 'Carton C') },
              { text: q('Hộp A', 'Carton A') },
              { text: q('Hộp D', 'Carton D') }
            ],
            wrongFeedback: q('Vi khuẩn thích ấm gần bằng cơ thể. Hộp nào gần nhất?', 'Germs like body warmth. Which carton is closest?'),
            hint: q('Trong bốn hộp này, càng ấm thì càng hỏng sớm.', 'Among these four, the warmer, the sooner.'),
            explain: q('Từ khoảng 5 °C tới 60 °C gọi là vùng nguy hiểm của thức ăn.', 'From about 5 °C to 60 °C is called the danger zone for food.')
          },
          mc('b10mi-p6', 'compute',
            q('Lúc đầu đĩa có 10 vi khuẩn. Sau 100 phút đếm được 160 con, tăng đều theo kiểu gấp đôi. Mỗi lần gấp đôi mất bao lâu?', 'A dish starts with 10 bacteria. After 100 minutes there are 160, doubling steadily. How long does one doubling take?'),
            [
              [q('25 phút', '25 minutes'), q('10, 20, 40, 80, 160: bốn lần gấp đôi.', '10, 20, 40, 80, 160: four doublings.'), true],
              [q('16 phút', '16 minutes'), q('16 là số lần nhiều hơn. Gấp đôi mấy lần thì được 16?', '16 is how many times more. How many doublings make 16?')],
              [q('50 phút', '50 minutes'), q('Vậy chỉ có hai lần gấp đôi. Lúc ấy được bao nhiêu con?', 'That is just two doublings. How many cells would there be?')],
              [q('10 phút', '10 minutes'), q('Viết dãy số gấp đôi từ 10 rồi đếm số bước.', 'Write the doubling row from 10 and count the steps.')]
            ],
            q('Phòng xét nghiệm đo như vậy để biết một loài mọc nhanh hay chậm. Vi khuẩn lao mất tới gần một ngày.', 'Labs do this to see how fast a species grows. The TB germ takes nearly a day.'),
            { svg: figP6, alt: q('Từ 10 thành 160 trong 100 phút.', 'From 10 to 160 in 100 minutes.') })
        ]
      },
      apply: {
        intro: q('Cái thớt, sổ tiết kiệm, nồi thịt kho: con hiểu phép gấp đôi thì xử lí được cả ba.', 'A chopping board, a savings book, a pot of stew: once you know doubling, you can handle all three.'),
        questions: [
          mc('b10mi-a1', 'real-world',
            q('Mẹ thái thịt sống, lau qua thớt rồi cắt dưa leo để ăn sống. Thịt sau đó được nấu chín kĩ. Món nào dễ làm cả nhà đau bụng hơn?', 'Mum cuts raw meat, wipes the board and then slices cucumber to eat raw. The meat is then well cooked. Which dish is more likely to make you ill?'),
            [
              [q('Dưa leo: vi khuẩn bám sang, không bị đun', 'The cucumber: it has germs and no heating'), q('Nên dùng hai thớt riêng, hoặc cắt rau trước.', 'Use two boards, or cut the vegetables first.'), true],
              [q('Thịt, vì thịt lúc đầu có nhiều vi khuẩn nhất', 'The meat, as it had the most germs at the start'), q('Nấu chín kĩ rồi thì chúng còn sống không?', 'Are they alive after good cooking?')],
              [q('Cả hai như nhau', 'Both alike'), q('Món nào đi qua lửa?', 'Which of them goes over the fire?')],
              [q('Không món nào, vì thớt đã được lau qua rồi', 'Neither, because the board was wiped'), q('Lau khô có diệt được vi khuẩn trong khe thớt không?', 'Does wiping kill germs in the cracks?')]
            ],
            q('Rửa thớt bằng nước rửa chén và nước nóng, rồi dựng cho khô. Khô thì chúng không chia được.', 'Wash the board with soap and hot water, then stand it to dry. They cannot divide when dry.'),
            { svg: figA1, alt: q('Thịt sống trên thớt, sau đó dưa leo trên cùng thớt.', 'Raw meat on a board, then cucumber on the same board.') }),
          mc('b10mi-a2', 'connect',
            q('Tiền gửi có lãi nhập vào gốc mỗi năm, vi khuẩn gấp đôi mỗi 20 phút. Hai đường đồ thị có cùng một dáng cong vút. Điểm chung là gì?', 'Savings with interest added to them each year, and bacteria doubling every 20 minutes. Both graphs sweep upwards in the same shape. What do they share?'),
            [
              [q('Cả hai đều tăng thêm một lượng cố định', 'Both add a fixed amount'), q('Nếu cộng đều thì đồ thị là đường thẳng hay cong?', 'With equal steps, is the graph straight or curved?')],
              [q('Cả hai đều cần nhiệt độ ấm', 'Both need warmth'), q('Tiền trong ngân hàng có sợ lạnh không?', 'Does money in a bank mind the cold?')],
              [q('Cả hai đều tăng mãi mãi, không gì cản được', 'Both go on rising for ever and nothing can stop them'), q('Hết thức ăn thì vi khuẩn có tăng tiếp không?', 'Do bacteria go on when the food is gone?')],
              [q('Phần tăng thêm tỉ lệ với số đang có', 'The increase is in proportion to what is there'), q('Càng đông thì mỗi lượt càng thêm nhiều.', 'The more there is, the more each round adds.'), true]
            ],
            q('Toán gọi đó là hàm số mũ. Đầu một vụ dịch cũng đi theo đường này.', 'Maths calls it an exponential function. The start of an epidemic follows it too.'),
            { svg: figA2, alt: q('Hai đồ thị tiền và vi khuẩn cùng dáng cong đi lên.', 'Two graphs, money and germs, with the same rising curve.') }),
          {
            id: 'b10mi-a3', type: 'open', kind: 'explain',
            prompt: q('Bà nấu một nồi thịt kho lớn để ăn hai ngày. Tối bà đậy nắp, để nguyên trên bếp đã tắt. Con giải thích vì sao không an toàn và chỉ bà cách làm tốt hơn.', 'Grandma cooks a big pot of stew for two days. At night she puts the lid on and leaves it on the cold stove. Explain why this is unsafe and show her a better way.'),
            figure: { svg: figA3, alt: q('Nồi thịt còn 30 °C; bên cạnh là các hộp nhỏ.', 'A pot still at 30 °C; beside it, small boxes.') },
            points: [
              q('Nồi to nguội rất chậm, ấm nhiều giờ, vi khuẩn chia nhanh.', 'A big pot cools slowly and stays warm for hours, so germs divide fast.'),
              q('Chia ra hộp nhỏ cho mau nguội, cất tủ lạnh sớm.', 'Split it into small boxes to cool quickly and chill it soon.'),
              q('Khi ăn thì lấy vừa đủ và đun sôi lại.', 'At mealtime take just enough and boil it again.')
            ],
            model: q('Nồi to nguội rất chậm, cả đêm ở khoảng ấm nên vi khuẩn cứ gấp đôi mãi và thải chất độc. Bà nên chia thịt ra hộp nhỏ cho mau nguội, cất tủ lạnh trong vòng hai giờ. Khi ăn lấy vừa đủ rồi đun sôi lại.', 'A big pot cools slowly. It stays warm all night, so germs keep doubling and leave toxins. Split the stew into small boxes so it cools quickly, and put it in the fridge within two hours. Take out just enough for each meal and boil it again.'),
            explain: q('Không có tủ lạnh thì đun sôi lại trước khi ngủ, đậy kín, sáng ra đun sôi lần nữa.', 'With no fridge, boil it again before bed, keep the lid on, and boil it once more in the morning.')
          }
        ],
        mission: q('Cho hai mẩu bánh mì vào hai túi có khoá: một mẩu nhỏ vài giọt nước, một mẩu để khô. Khoá kín, để chỗ ấm 5 ngày, ngày nào cũng nhìn. Mẩu nào mốc trước? Đừng mở túi, xong thì vứt cả túi.', 'Put two bits of bread in two zip bags: one with a few drops of water, one dry. Seal them, keep them warm for 5 days and look daily. Which goes mouldy first? Do not open the bags; throw them away sealed.')
      },
      review: {
        cards: [
          { id: 'b10mi-r1', front: q('Thời gian thế hệ là gì?', 'What is generation time?'), back: q('Thời gian để số tế bào tăng gấp đôi.', 'The time it takes for the number of cells to double.') },
          { id: 'b10mi-r2', front: q('Kể bốn pha trong bình nuôi kín.', 'Name the four phases in a closed flask.'), back: q('Tiềm phát, luỹ thừa, cân bằng, suy vong.', 'Lag, exponential, stationary, death.') },
          { id: 'b10mi-r3', front: q('Vì sao có pha cân bằng?', 'Why is there a stationary phase?'), back: q('Thức ăn thiếu, chất thải nhiều, số sinh bằng số chết.', 'Food runs short, waste builds up, and births equal deaths.') },
          { id: 'b10mi-r4', front: q('Nuôi liên tục khác nuôi không liên tục ở đâu?', 'How does continuous culture differ from batch culture?'), back: q('Luôn thêm thức ăn và rút dịch cũ, nên không có suy vong.', 'Food is always added and broth removed, so there is no death phase.') },
          { id: 'b10mi-r5', front: q('Vì sao vi khuẩn trở nên kháng thuốc?', 'Why do germs become resistant?'), back: q('Thuốc diệt con yếu, con đột biến chịu thuốc sống sót và sinh sôi.', 'The drug kills the weak; resistant mutants survive and multiply.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
