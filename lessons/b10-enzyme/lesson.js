/* Lesson: b10-enzyme — ATP và enzyme (Sinh học 10, Chương 4, Bài 13). */
/* Kiến thức chuẩn của chương trình Sinh học 10; mọi số liệu, tên người, tình huống là giả sử, tự đặt. Không chép câu chữ hay bài tập của sách.
 * Không dùng câu sinh theo tham số (hình phải vẽ theo từng tình huống). Không dùng PhET. Hình vẽ từ số liệu, test đo lại từ SVG.
 * Video: tên và link lấy từ YouTube ngày 2026-12-27, chưa ai xem hết. */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card, M = KL.widgets['b10-enzyme/slot-lab'].model, D = M.draw;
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
  var enzyme = M.enzyme, sub = M.sub, thread = M.thread;
  function axes(x, y, w, h) { return path('M' + x + ',' + (y - h) + ' V' + y + ' H' + (x + w), INK, 4); }
  function halves(x, y, k) { return '<path d="M' + x + ',' + y + ' l' + -15 * k + ',' + -24 * k + ' h' + 13 * k + ' Z M' + (x + 10) + ',' + y + ' l' + 15 * k + ',' + -24 * k + ' h' + -13 * k + ' Z" fill="#fdba74" stroke="' + INK + '" stroke-width="2.5"/>'; }
  function pine(x) { return '<ellipse cx="' + x + '" cy="84" rx="32" ry="40" fill="#fbbf24" stroke="' + INK + '" stroke-width="3"/>' + path('M' + (x - 22) + ',62 L' + (x + 24) + ',104 M' + (x + 22) + ',62 L' + (x - 24) + ',104 M' + (x - 30) + ',84 L' + (x + 4) + ',122 M' + (x + 30) + ',84 L' + (x - 4) + ',122', '#b45309', 2) + path('M' + x + ',46 V14 M' + x + ',46 L' + (x - 18) + ',18 M' + x + ',46 L' + (x + 18) + ',18', '#15803d', 6); }

  var figHook = card(pine(96) + pine(300) + path('M270,136 q10,-10 20,0 q10,10 20,0 q10,-10 20,0', RED, 4) + lab(96, 160, 'tươi: rát', 'fresh: stings', RED) + lab(300, 160, 'nấu: hết rát', 'cooked: mild', GREEN), 196);

  /* learning part 1 */
  var figAtp = card(dot(86, 62, 24, '#fde68a') + dot(130, 62, 13, '#fca5a5') + dot(160, 62, 13, '#fca5a5') + dot(190, 62, 13, '#fca5a5') + path('M99,62 H117 M143,62 H147 M173,62 H177', INK, 3) + path('M175,34 V92', RED, 4) + go(212, 62, 244, 62, RED) + lab(322, 58, 'năng lượng', 'energy', RED) + big(130, 122, 'ATP', INK, 28), 140);
  var figHill = card(path('M30,110 h40 C110,110 110,24 146,24 C184,24 184,134 222,134 h50', ORANGE, 5) + path('M30,110 h40 C110,110 112,76 146,76 C182,76 184,134 222,134', GREEN, 5) + lab(290, 34, 'không enzyme', 'no enzyme', ORANGE) + lab(320, 98, 'có enzyme', 'with enzyme', GREEN), 156);
  var figSlot = card(enzyme(70, 90, 1.2) + sub(70, 60, 1.2) + go(122, 80, 154, 80, INK) + enzyme(204, 90, 1.2) + sub(204, 97, 1.2) + go(256, 80, 288, 80, INK) + enzyme(338, 90, 1.2) + halves(333, 58, 1.2) + lab(204, 146, 'khớp rồi cắt', 'fit, then cut'), 182);

  /* learning part 2: conditions */
  var figTemp = card(axes(50, 128, 300, 110) + path('M56,120 C150,114 190,30 222,28 C250,28 254,122 284,124 H340', RED, 5) + big(222, 154, '37 °C', INK, 22) + lab(108, 40, 'nhanh', 'faster') + lab(326, 74, 'hỏng', 'ruined', RED), 170);
  var figPh = card(axes(40, 116, 320, 100) + path('M50,112 C70,110 74,26 92,26 C110,26 116,110 140,112', BLUE, 5) + path('M224,112 C250,110 262,26 284,26 C306,26 316,110 344,112', GREEN, 5) + big(92, 142, 'pH 2', BLUE, 22) + big(284, 142, 'pH 8', GREEN, 22) + lab(186, 50, 'dạ dày', 'stomach', BLUE) + lab(356, 50, 'ruột', 'gut', GREEN), 158);
  var figFull = card(axes(50, 122, 300, 104) + path('M52,120 C90,52 130,36 200,34 H344', RED, 5) + lab(268, 64, 'enzyme kín việc', 'all enzymes busy', RED) + lab(200, 148, 'thêm cơ chất', 'more substrate'), 184);

  /* learning part 3: control */
  var figBlock = card(enzyme(90, 86, 1.4) + sub(90, 94, 1.4, '#94a3b8') + sub(172, 50, 1.4) + '<path d="M250,60 L272,60 L296,72 L300,60 L340,60 Q350,122 296,122 Q242,122 250,60 Z" fill="#93c5fd" stroke="' + INK + '" stroke-width="2.5"/>' + dot(338, 106, 13, '#94a3b8') + sub(296, 48, 1.4) + lab(100, 148, 'chiếm khe', 'slot taken') + lab(300, 148, 'làm méo khe', 'slot bent'), 184);
  var figLoop = card([0, 1, 2, 3].map(function (i) { return dot(50 + i * 96, 86, 21, ['#fdba74', '#fde68a', '#bef264', '#f9a8d4'][i]) + big(50 + i * 96, 95, 'ABCD'[i], INK, 24) + (i < 3 ? go(76 + i * 96, 86, 118 + i * 96, 86, INK) : ''); }).join('') + path('M338,58 C330,8 110,8 98,56', RED, 5) + path('M84,58 H112', RED, 7) + lab(200, 142, 'D nhiều thì khoá lại', 'much D shuts it off', RED), 178);

  /* questions */
  function cup(x, c) { return tile(x - 34, 50, 68, 74, c) + path('M' + (x - 34) + ',28 V124 H' + (x + 34) + ' V28', INK, 4); }
  var figC1 = card(cup(80, '#fff') + go(130, 86, 170, 86, INK) + cup(216, '#fff') + go(300, 30, 256, 46, BLUE) + enzyme(80, 90, 0.7) + enzyme(216, 90, 0.7) + sub(66, 72, 0.5) + sub(94, 72, 0.5) + lab(84, 146, 'cắt hết', 'all cut') + lab(322, 72, 'sữa mới', 'fresh milk', BLUE), 182);
  var figC2 = card(axes(50, 124, 310, 106) + path('M56,116 C120,108 176,30 214,28 C248,28 256,118 292,120 H350', RED, 5) + big(120, 152, '20 °C', INK, 22) + big(214, 152, '40 °C', INK, 22) + big(308, 152, '60 °C', RED, 22), 168);
  function tube(x, c) { return '<path d="M' + (x - 16) + ',20 V104 a16,16 0 0 0 32,0 V20" fill="' + c + '" stroke="' + INK + '" stroke-width="3"/>'; }
  var figP1 = card(tube(90, '#bfdbfe') + tube(300, '#fecaca') + big(147, 78, '4 °C', BLUE, 24) + big(230, 78, '100 °C', RED, 24), 142);
  var figP2 = card([0, 1, 2, 3].map(function (i) { return dot(50 + i * 96, 96, 21, ['#fdba74', '#fde68a', '#bef264', '#f9a8d4'][i]) + big(50 + i * 96, 105, 'ABCD'[i], INK, 24) + (i < 3 ? go(76 + i * 96, 96, 118 + i * 96, 96, INK) : ''); }).join('') + [[270, 40], [300, 26], [330, 38], [360, 26]].map(function (p) { return dot(p[0], p[1], 11, '#f9a8d4'); }).join('') + lab(130, 36, 'cho sẵn nhiều D', 'plenty of D is given', RED), 134);
  var figP3 = card('<ellipse cx="200" cy="88" rx="84" ry="36" fill="#fef3c7" stroke="' + INK + '" stroke-width="3"/>' + dot(306, 60, 28, '#fef3c7') + '<path d="M284,42 l2,-26 l18,16 Z M328,42 l-2,-26 l-18,16 Z M134,112 h16 v32 h-16 Z M170,118 h16 v26 h-16 Z M226,118 h16 v26 h-16 Z M260,108 h16 v36 h-16 Z" fill="#44403c"/>' + path('M118,84 q-50,-6 -56,-54', '#44403c', 12) + dot(298, 58, 3, INK) + dot(316, 58, 3, INK), 158);
  var figP4 = card([0, 1, 2, 3, 4].map(function (i) { return enzyme(70 + i * 65, 66, 0.8) + sub(70 + i * 65, 70, 0.8); }).join('') + lab(200, 116, '600 mỗi giây, trong 2 phút', '600 a second, for 2 minutes', RED), 152);
  var figP5 = card([['A', '37 °C'], ['B', '5 °C'], ['C', '95 °C'], ['D', '20 °C']].map(function (r, i) { return tile(14 + i * 95, 24, 86, 92, '#f0f9ff') + big(57 + i * 95, 62, r[0], INK, 28) + big(57 + i * 95, 100, r[1], RED, 22); }).join(''), 142);
  var figP6 = card([0, 1, 2, 3].map(function (i) { return enzyme(86 + i * 76, 110, 0.9) + sub(86 + i * 76, 115, 0.9); }).join('') + [0, 1, 2, 3, 4, 5, 6, 7, 8].map(function (i) { return sub(40 + i * 40, 52, 0.8); }).join(''), 150);
  function apple(x, c, m) { return '<path d="M' + x + ',36 q-46,-22 -52,24 q0,52 40,62 q12,-6 24,0 q40,-10 40,-62 q-6,-46 -52,-24 Z" fill="' + c + '" stroke="#b91c1c" stroke-width="5"/>' + path('M' + x + ',36 v-18', '#78350f', 5) + (m || ''); }
  var figA1 = card(apple(100, '#c08457') + apple(300, '#fef9c3') + dot(222, 60, 14, '#fde047') + go(232, 70, 254, 84, '#ca8a04') + lab(100, 148, 'thâm nâu', 'brown', '#92400e') + lab(300, 148, 'có chanh', 'with lemon', GREEN), 184);
  var figA2 = card(tile(40, 24, 110, 110, '#dbeafe') + big(95, 66, '40 °C', RED, 26) + enzyme(95, 104, 0.7) + '<path d="M250,40 l30,-14 q20,14 40,0 l30,14 l-12,30 l-14,-6 v64 h-48 v-64 l-14,6 Z" fill="#fde68a" stroke="' + INK + '" stroke-width="3"/>' + path('M240,130 L362,24', RED, 7) + lab(300, 152, 'len, lụa', 'wool, silk'), 188);
  var figA3 = card(path('M70,24 V96', '#cbd5e1', 18) + path('M70,52 V96', RED, 10) + dot(70, 112, 20, RED) + big(140, 62, '41 °C', RED, 28) + enzyme(230, 76, 1.1) + go(276, 76, 306, 76, RED) + thread(352, 80, 0.8) + lab(230, 140, 'khe méo dần', 'the slot warps'), 176);
  var figSummary = card(enzyme(90, 84, 1.4) + sub(90, 92, 1.4) + axes(200, 118, 170, 96) + path('M204,112 C250,106 276,34 296,32 C318,32 322,112 346,114', RED, 5) + lab(90, 144, 'đúng khe', 'right slot') + lab(286, 144, 'đúng nhiệt độ', 'right warmth'), 180);

  function mc(id, kind, prompt, options, explain, figure) {   // options: [text, feedback, true for the right one]
    var o = { id: id, type: 'mcq', kind: kind, prompt: prompt, options: options.map(function (x) { var r = { text: x[0], feedback: x[1] }; if (x[2]) r.correct = true; return r; }), explain: explain };
    if (figure) o.figure = figure;
    return o;
  }

  KL.registerLesson({
    id: 'b10-enzyme',
    version: 1,
    minutes: 40,
    summary: q('Con hiểu enzyme làm phản ứng nhanh lên bằng cách nào, khi nào nó chậm, khi nào hỏng, và cơ thể khoá mở nó ra sao.', 'See how enzymes speed reactions up, when they slow or fail, and how the body switches them on and off.'),
    terms: [q('enzyme', 'enzyme'), q('trung tâm hoạt động', 'active site'), q('cơ chất', 'substrate'), q('chất ức chế', 'inhibitor')],
    videos: [
      { kind: 'video', lang: 'vi', source: 'Thầy Hiếu dạy Sinh', verified: '2026-12-27', title: q('Khái quát về chuyển hoá vật chất và năng lượng, Sinh học 10', 'Metabolism and energy in cells, grade 10 biology (Vietnamese)'), url: 'https://www.youtube.com/watch?v=MKZs-7FWpuc' },
      { kind: 'video', lang: 'en', source: 'Amoeba Sisters', verified: '2026-12-27', title: q('Enzyme (tiếng Anh)', 'Enzymes (Updated)'), url: 'https://www.youtube.com/watch?v=qgVFkRn8f10' }
    ],
    steps: {
      hook: {
        scenario: q('Ăn nhiều dứa tươi thì rát lưỡi. Dứa ấy nấu canh chua, ăn bao nhiêu cũng không rát, dù vẫn chua.', 'Eat a lot of fresh pineapple and your tongue stings. Cook the same fruit in soup and it never stings, though it is just as sour.'),
        prompt: q('Thứ gì trong dứa làm rát lưỡi?', 'What in the pineapple stings?'),
        figure: { svg: figHook, alt: q('Dứa tươi làm rát lưỡi; dứa nấu thì không.', 'Fresh pineapple stings; cooked pineapple does not.') },
        options: [
          { text: q('Vị chua của dứa', 'Its sour acid') },
          { text: q('Một chất đang cắt da lưỡi, sợ nóng', 'Something that cuts your tongue and hates heat') },
          { text: q('Gai dứa còn sót', 'Bits of prickly skin') }
        ],
        answer: 1,
        reveal: q('Trong dứa có bromelain, một enzyme chuyên cắt protein. Con ăn dứa thì dứa cũng “ăn” lưỡi con một chút. Nấu lên, enzyme mất dáng nên hết cắt. Tế bào của con có hàng nghìn loại enzyme như thế, mỗi loại lo một việc.', 'Pineapple holds bromelain, an enzyme that cuts protein. While you eat the pineapple, it nibbles your tongue a little. Cooking ruins its shape and it stops. Your cells have thousands of kinds of enzyme like this, each with one job.')
      },
      explore: {
        intro: q('Con đoán trước, kết quả hiện sau. Mỗi câu chỉ tính lần đoán đầu.', 'Guess first, then see the result. Only the first guess of each case counts.'),
        widget: 'b10-enzyme/slot-lab',
        tasks: [
          { id: 'b10en-t1', auto: true, text: q('Mở Đội thợ có kịp không? Đoán đúng ngay lần đầu ở 4 câu.', 'Open Can the team keep up? Get 4 cases right on the first guess.') },
          { id: 'b10en-t2', auto: true, text: q('Mở Enzyme ra sao? Đoán đúng ngay lần đầu ở 4 câu.', 'Open How is the enzyme? Get 4 cases right on the first guess.') },
          { id: 'b10en-t3', auto: false, text: q('Tự trả lời rồi đánh dấu: nhai cơm thật lâu thì thấy ngọt, enzyme nào đang làm việc?', 'Answer for yourself, then tick: rice tastes sweet if you chew it long; which enzyme is at work?') }
        ]
      },
      why: {
        blocks: [
          {
            type: 'chain',
            title: q('Tiền năng lượng và người thợ', 'Energy money and the worker'),
            items: [
              { svg: figAtp, alt: q('ATP có ba nhóm phosphate, cắt nhóm cuối thì có năng lượng.', 'ATP has three phosphate groups; cutting the last gives energy.'), text: q('Tế bào trả công bằng **ATP**. Cắt rời nhóm phosphate cuối thì có năng lượng để dùng; thức ăn giúp gắn nó trở lại.', 'Cells pay with **ATP**. Cutting off its last phosphate releases usable energy; food helps to put it back on.') },
              { svg: figHill, alt: q('Đồi năng lượng có enzyme thấp hơn.', 'The energy hill is lower with an enzyme.'), text: q('**Enzyme** là protein xúc tác: nó hạ ngọn đồi năng lượng hoạt hoá, nên phản ứng chạy nhanh ngay ở nhiệt độ cơ thể.', 'An **enzyme** is a protein catalyst: it lowers the activation energy hill, so reactions run fast at body temperature.') },
              { svg: figSlot, alt: q('Cơ chất vào khe, bị cắt đôi, rồi rời đi.', 'The substrate enters the slot, is cut in two and leaves.'), text: q('Mỗi enzyme có một khe gọi là **trung tâm hoạt động**, chỉ vừa với **cơ chất** của nó. Vì vậy mỗi enzyme một việc.', 'Each enzyme has a slot, the **active site**, that fits just its own **substrate**. So each enzyme has one job.') }
            ]
          },
          { type: 'check', question: mc('b10en-c1', 'predict',
            q('Nhỏ một giọt enzyme lactase vào ly sữa. Hôm sau lactose trong sữa đã bị cắt hết. Rót thêm sữa mới vào ly ấy thì sao?', 'Put a drop of the enzyme lactase in a glass of milk. Next day all its lactose has been cut. Pour more fresh milk into the glass. What happens?'),
            [
              [q('Không gì cả, enzyme đã dùng hết', 'Nothing, as the enzyme is used up'), q('Trong hình, enzyme sau khi cắt xong có còn nguyên không?', 'In the picture, is the enzyme still whole after a cut?')],
              [q('Lactose mới cũng bị cắt tiếp', 'The new lactose is cut as well'), q('Enzyme làm xong một việc thì quay lại làm việc kế.', 'After one job the enzyme turns to the next.'), true],
              [q('Sữa cũ biến trở lại thành lactose', 'The old milk turns back into lactose'), q('Enzyme này nối hay cắt?', 'Does this enzyme join or cut?')],
              [q('Enzyme biến thành đường', 'The enzyme turns into sugar'), q('Enzyme làm từ amino acid. Nó thành đường được không?', 'It is made of amino acids. Can it become sugar?')]
            ],
            q('Sữa không lactose ở siêu thị được làm như vậy, nên uống hơi ngọt hơn sữa thường.', 'Lactose-free milk is made just so, which is why it tastes a little sweeter.'),
            { svg: figC1, alt: q('Ly hết lactose vẫn còn enzyme; rót thêm sữa mới.', 'The glass has no lactose but still has enzyme; fresh milk is poured in.') }) },
          {
            type: 'chain',
            title: q('Khi nào nhanh, khi nào chậm?', 'When is it fast, when slow?'),
            items: [
              { svg: figTemp, alt: q('Tốc độ tăng dần tới 37 °C rồi rớt nhanh.', 'The rate climbs to 37 °C, then drops fast.'), text: q('**Nhiệt độ**: ấm lên thì nhanh dần, tới một mức rồi rớt thẳng. Enzyme người hợp nhất khoảng 37 °C.', '**Temperature**: warmth speeds it up to a point, then the rate crashes. Human enzymes do best near 37 °C.') },
              { svg: figPh, alt: q('Hai đỉnh: pH 2 trong dạ dày, pH 8 trong ruột.', 'Two peaks: pH 2 in the stomach, pH 8 in the gut.'), text: q('**pH**: mỗi enzyme có độ chua ưa thích. Enzyme dạ dày thích pH 2, enzyme ruột non thích pH 8.', '**pH**: each enzyme has a favourite acidity. The stomach’s likes pH 2, the small intestine’s likes pH 8.') },
              { svg: figFull, alt: q('Đường tốc độ tăng rồi nằm ngang.', 'The rate rises and then stays level.'), text: q('**Lượng cơ chất**: thêm thì nhanh hơn, cho tới khi mọi khe đều kín. Lúc đó chỉ thêm enzyme mới có ích.', '**Substrate**: adding more helps until every slot is full. After that, just more enzyme will help.') }
            ]
          },
          { type: 'check', question: mc('b10en-c2', 'explain',
            q('Từ 20 °C lên 40 °C enzyme chạy nhanh dần. Lên 60 °C, các phân tử còn chuyển động nhanh hơn nữa, vậy mà tốc độ gần bằng 0. Vì sao?', 'From 20 °C to 40 °C an enzyme speeds up. At 60 °C molecules move faster still, yet the rate is close to 0. Why?'),
            [
              [q('Vì cơ chất đã bay hơi hết khỏi dung dịch', 'Because the substrate has all boiled off'), q('60 °C đã đủ làm nước sôi chưa?', 'Is 60 °C hot enough to boil water?')],
              [q('Vì ngọn đồi năng lượng cao lên theo nhiệt độ', 'Because the energy hill grows with temperature'), q('Nhiệt độ có làm đồi cao lên không, hay làm hỏng người thợ?', 'Does heat raise the hill, or harm the worker?')],
              [q('Vì khe đã méo, cơ chất không khớp nữa', 'Because the slot is bent and nothing fits'), q('Nóng làm đứt các lực yếu giữ khối gấp của protein.', 'Heat breaks the weak forces that hold the protein’s fold.'), true],
              [q('Vì phân tử chạy nhanh quá nên không gặp nhau', 'Because molecules move too fast to meet'), q('Chạy nhanh hơn thì gặp nhau nhiều hơn hay ít hơn?', 'Do faster molecules meet more or less often?')]
            ],
            q('Hai chuyện giằng co: nóng thì va chạm nhiều hơn, nhưng quá nóng thì thợ hỏng.', 'Two effects compete: heat brings more hits, but too much ruins the worker.'),
            { svg: figC2, alt: q('Đường tốc độ lên tới 40 °C rồi rớt ở 60 °C.', 'The rate climbs to 40 °C and crashes by 60 °C.') }) },
          {
            type: 'chain',
            title: q('Tế bào khoá enzyme thế nào?', 'How do cells switch enzymes off?'),
            items: [
              { svg: figBlock, alt: q('Một chất chiếm khe; một chất khác bám bên cạnh làm khe méo.', 'One substance fills the slot; another sticks to the side and bends it.'), text: q('**Chất ức chế** hoặc chui vào chiếm khe, hoặc bám ở chỗ khác làm khe đổi dáng. Nhiều loại thuốc hoạt động như vậy.', 'An **inhibitor** either fills the slot or sticks elsewhere and bends it. Many medicines work this way.') },
              { svg: figLoop, alt: q('A thành B, C, D; D quay lại khoá bước đầu.', 'A becomes B, C, D; D goes back to lock the first step.'), text: q('Dây chuyền A → B → C → D: khi D dư, chính D quay lại khoá enzyme đầu: **ức chế ngược**.', 'In the line A → B → C → D, extra D goes back and locks the first enzyme: **feedback inhibition**.') }
            ]
          },
          { type: 'callout', kind: 'tip', text: q('Tên enzyme thường có đuôi “-ase” gắn vào tên cơ chất: lactose thì có lactase, protein thì có protease.', 'Enzyme names often add “-ase” to the substrate: lactase for lactose, protease for protein.') }
        ]
      },
      summary: {
        figure: { svg: figSummary, alt: q('Cơ chất khớp khe; đường tốc độ có một đỉnh.', 'A substrate fits the slot; the rate has one peak.') },
        keyPoints: [
          { svg: figSlot, alt: q('Khớp khe rồi cắt.', 'Fit, then cut.'), text: q('Mỗi enzyme có khe riêng, làm một việc.', 'Each enzyme has its own slot and one job.') },
          { svg: figTemp, alt: q('Đỉnh ở 37 °C.', 'A peak at 37 °C.'), text: q('Quá nóng hay sai pH thì khe méo.', 'Too hot or the wrong pH bends the slot.') },
          { svg: figLoop, alt: q('D khoá bước đầu.', 'D locks the first step.'), text: q('Sản phẩm dư quay lại khoá dây chuyền.', 'Extra product locks its own line.') }
        ],
        links: [
          { lesson: 'b10-biomolecules', note: q('Enzyme là protein, nên mất dáng gấp là mất việc.', 'Enzymes are proteins: lose the fold and the job is lost.') },
          { lesson: 'c10-rate', note: q('Hạ Eₐ là việc của mọi chất xúc tác; enzyme là loại khéo nhất.', 'Every catalyst lowers Eₐ; enzymes are the most skilful kind.') }
        ]
      },
      practice: {
        questions: [
          mc('b10en-p1', 'find-error',
            q('Tuấn nói: “Để enzyme ở 4 °C thì nó ngừng chạy, giống như khi đun 100 °C. Vậy cả hai đều làm nó hỏng.” Tuấn sai ở đâu?', 'Tuan says: “At 4 °C an enzyme hardly works, just as after boiling at 100 °C. So both ruin it.” What is wrong?'),
            [
              [q('Ở 4 °C enzyme chạy nhanh nhất', 'At 4 °C an enzyme runs fastest'), q('Sữa trong tủ lạnh chua nhanh hay chậm?', 'Does milk go sour quickly in the fridge?')],
              [q('Đun 100 °C không hại gì enzyme', 'Boiling at 100 °C does no harm at all'), q('Dứa nấu canh rồi có còn rát lưỡi không?', 'Does cooked pineapple still sting?')],
              [q('Lạnh mới làm hỏng, còn nóng thì chỉ làm chậm lại', 'It is cold that ruins it, while heat just slows it down'), q('Con thử đổi chỗ hai chữ ấy xem.', 'Try swapping those two.')],
              [q('Lạnh chỉ làm nó chậm, ấm lên lại chạy', 'Cold just slows it; warmed, it runs again'), q('Ở lạnh, khe vẫn nguyên dáng, chỉ là ít va chạm.', 'In the cold the slot keeps its shape; there are just fewer hits.'), true]
            ],
            q('Vì vậy phòng xét nghiệm cất enzyme trong tủ lạnh, không bao giờ cất trong tủ ấm.', 'That is why labs store enzymes in the fridge, never somewhere warm.'),
            { svg: figP1, alt: q('Một ống ở 4 °C, một ống ở 100 °C.', 'One tube at 4 °C and one at 100 °C.') }),
          mc('b10en-p2', 'what-if',
            q('Một vi khuẩn tự làm amino acid D theo dây chuyền A → B → C → D. Người ta cho sẵn thật nhiều D vào môi trường. Điều gì xảy ra?', 'A bacterium makes amino acid D along the line A → B → C → D. Plenty of D is added to its food. What happens?'),
            [
              [q('Nó làm D nhanh hơn nữa vì đã quen với việc có nhiều D', 'It makes D even faster, being used to having a lot'), q('D bám vào enzyme đầu tiên thì enzyme ấy mở hay khoá?', 'When D sticks to the first enzyme, does it open or lock?')],
              [q('Nó chuyển sang ăn B', 'It starts eating B'), q('B được làm từ đâu, khi bước đầu đã đổi?', 'Where does B come from, once the first step changes?')],
              [q('Nó ngừng tự làm D, để dành A', 'It stops making D and saves its A'), q('Có sẵn thì không làm, đỡ tốn nguyên liệu và ATP.', 'Why make what is given? It saves materials and ATP.'), true],
              [q('Mọi enzyme của nó tan ra', 'All its enzymes dissolve'), q('Chất ức chế khoá một enzyme hay phá mọi enzyme?', 'Does an inhibitor lock one enzyme or wreck them all?')]
            ],
            q('Khi D cạn, ổ khoá tự mở và dây chuyền chạy lại. Giống phao tự ngắt nước ở bồn chứa.', 'When D runs out the lock opens and the line restarts, like the float valve in a water tank.'),
            { svg: figP2, alt: q('Dây chuyền A, B, C, D; có nhiều D được cho thêm.', 'The line A, B, C, D with extra D added.') }),
          mc('b10en-p3', 'explain',
            q('Mèo Xiêm có thân màu kem, còn tai, chân và đuôi màu sẫm. Enzyme làm sắc tố của mèo này chỉ chạy ở dưới khoảng 33 °C. Vì sao màu sẫm hiện đúng ở những chỗ đó?', 'A Siamese cat has a cream body with dark ears, legs and tail. Its pigment enzyme runs just below about 33 °C. Why does the dark colour show in those very places?'),
            [
              [q('Vì tế bào ở tai và chân có bộ gene khác', 'Because ear and leg cells have different genes'), q('Mọi tế bào của mèo đều từ một trứng đã thụ tinh mà.', 'All the cat’s cells come from one fertilised egg.')],
              [q('Vì tai, chân, đuôi mát hơn thân', 'Because those parts are cooler than the body'), q('Thân khoảng 38 °C thì enzyme nghỉ, đầu mút mát thì chạy.', 'At 38 °C in the body it rests; at the cool tips it works.'), true],
              [q('Vì những chỗ đó bẩn hơn nên trông sẫm màu', 'Because those parts get dirty and so look dark'), q('Tắm cho mèo xong thì tai có trắng ra không?', 'Do its ears turn white after a bath?')],
              [q('Vì nắng làm cháy lông ở đó', 'Because the sun burns the fur there'), q('Mèo sống trong nhà suốt đời vẫn có màu ấy.', 'Cats that never go out have it too.')]
            ],
            q('Mèo con sinh ra trắng tinh, vì trong bụng mẹ chỗ nào cũng ấm.', 'The kittens are born all white, because every part was warm inside the mother.'),
            { svg: figP3, alt: q('Mèo thân màu kem, tai, chân, đuôi sẫm.', 'A cream cat with dark ears, legs and tail.') }),
          {
            id: 'b10en-p4', type: 'numeric', kind: 'compute',
            prompt: q('Mỗi phân tử enzyme cắt 600 cơ chất mỗi giây. Có 5 phân tử, cơ chất luôn dư. Trong 2 phút, chúng cắt được bao nhiêu cơ chất?', 'Each enzyme molecule cuts 600 substrates a second. There are 5 molecules, with substrate to spare. How many do they cut in 2 minutes?'),
            figure: { svg: figP4, alt: q('Năm enzyme đều bận, 600 mỗi giây, trong 2 phút.', 'Five busy enzymes, 600 a second, for 2 minutes.') },
            answer: 360000, tolerance: 0, unit: q('cơ chất', 'substrates'),
            commonErrors: [
              { value: 6000, feedback: q('Con đã nhân với số phút. Tốc độ tính theo giây mà.', 'You multiplied by minutes, but the rate is per second.') },
              { value: 72000, feedback: q('Đó mới là phần việc của một enzyme.', 'That is the work of one enzyme.') }
            ],
            wrongFeedback: q('Đổi phút ra giây trước, rồi tính cả nhóm.', 'Change minutes to seconds first, then count the whole team.'),
            hint: q('2 phút là 120 giây.', '2 minutes is 120 seconds.'),
            explain: q('600 × 5 × 120 = 360\u00a0000. Có enzyme còn nhanh hơn nhiều: catalase cắt hàng triệu phân tử mỗi giây.', '600 × 5 × 120 = 360,000. Some are far faster: catalase handles millions of molecules a second.')
          },
          {
            id: 'b10en-p5', type: 'order', kind: 'predict',
            prompt: q('Bốn ống có cùng lượng tinh bột và amylase của người, để ở bốn nhiệt độ trong 5 phút. Xếp các ống theo lượng đường tạo ra, nhiều nhất trước.', 'Four tubes hold equal starch and human amylase, kept at four temperatures for 5 minutes. Order them by sugar made, most first.'),
            figure: { svg: figP5, alt: q('A: 37 °C. B: 5 °C. C: 95 °C. D: 20 °C.', 'A: 37 °C. B: 5 °C. C: 95 °C. D: 20 °C.') },
            items: [
              { text: q('Ống A', 'Tube A') },
              { text: q('Ống D', 'Tube D') },
              { text: q('Ống B', 'Tube B') },
              { text: q('Ống C', 'Tube C') }
            ],
            wrongFeedback: q('Ống nào hợp với cơ thể người? Ống nào làm enzyme mất dáng?', 'Which tube suits a human body? Which one ruins the enzyme’s shape?'),
            hint: q('Lạnh thì chậm nhưng vẫn có đường. Quá nóng thì gần như không.', 'Cold is slow but still makes some sugar. Too hot makes hardly any.'),
            explain: q('Nóng nhất lại đứng chót, vì enzyme đã biến tính ngay từ đầu.', 'The hottest comes last, as its enzyme was ruined at the start.')
          },
          mc('b10en-p6', 'compute',
            q('Có 4 phân tử enzyme, mỗi phân tử cắt 50 cơ chất mỗi giây, cơ chất đang dư nhiều. Đổ thêm cơ chất cho đặc gấp đôi. Bây giờ cả nhóm cắt bao nhiêu mỗi giây?', 'There are 4 enzyme molecules, each cutting 50 substrates a second, with plenty to spare. The substrate is then made twice as concentrated. How many does the team now cut a second?'),
            [
              [q('200', '200'), q('Mọi khe đã kín từ trước, thêm cơ chất chỉ dài thêm hàng chờ.', 'Every slot was already full; more substrate just makes a longer queue.'), true],
              [q('400', '400'), q('Ai sẽ cắt phần thêm ấy, khi mọi enzyme đều bận?', 'Who would cut the extra when every enzyme is busy?')],
              [q('100', '100'), q('Tính lại cho cả 4 phân tử nhé.', 'Work it out again for all 4 molecules.')],
              [q('54', '54'), q('4 người thợ, mỗi người 50: cộng hay nhân?', '4 workers at 50 each: add or multiply?')]
            ],
            q('Giống quán có 4 đầu bếp: khách xếp hàng dài hơn thì món cũng không ra nhanh hơn.', 'Like a kitchen with 4 cooks: a longer queue does not make the food come faster.'),
            { svg: figP6, alt: q('Bốn enzyme đều có cơ chất trong khe, chín cơ chất đang chờ.', 'Four enzymes with full slots and nine substrates waiting.') })
        ]
      },
      apply: {
        intro: q('Táo bị thâm, bột giặt, cơn sốt cao: đằng sau đều có enzyme đang chạy hoặc đang hỏng.', 'Browning apples, washing powder, a high fever: behind each are enzymes at work or failing.'),
        questions: [
          mc('b10en-a1', 'real-world',
            q('Táo cắt ra để một lúc thì thâm nâu. Xát chanh lên mặt cắt thì gần như không thâm. Chanh giúp bằng cách nào?', 'A cut apple soon turns brown. Rub lemon on the cut side and it hardly browns. How does the lemon help?'),
            [
              [q('pH thấp làm enzyme gây thâm ngừng việc', 'Low pH stops the browning enzyme'), q('Vitamin C trong chanh cũng giúp thêm một tay.', 'The vitamin C in lemon lends a hand too.'), true],
              [q('Chanh sơn một lớp màu trắng lên táo', 'Lemon paints the apple with a white coat'), q('Nước chanh có màu trắng không?', 'Is lemon juice white?')],
              [q('Chanh giết hết vi khuẩn làm thâm táo', 'Lemon kills the germs that brown the apple'), q('Táo thâm chỉ sau vài phút. Vi khuẩn có mọc kịp không?', 'It browns within minutes. Could germs grow so fast?')],
              [q('Chanh làm quả táo lạnh đi', 'Lemon makes the apple cold'), q('Chanh để ngoài bàn có lạnh hơn táo không?', 'Is a lemon on the table colder than the apple?')]
            ],
            q('Chần rau qua nước sôi trước khi cấp đông cũng để phá enzyme, giữ màu xanh.', 'Blanching vegetables before freezing also ruins such enzymes and keeps them green.'),
            { svg: figA1, alt: q('Táo để không thì thâm; táo có chanh vẫn trắng.', 'Plain apple goes brown; apple with lemon stays white.') }),
          mc('b10en-a2', 'connect',
            q('Bột giặt sinh học chứa protease để cắt vết máu và vết trứng. Trên hộp ghi: giặt ở 40 °C, không dùng cho len và lụa. Vì sao kiêng len và lụa?', 'Biological washing powder has protease to cut blood and egg stains. The box says: wash at 40 °C, not for wool or silk. Why not wool or silk?'),
            [
              [q('Vì len và lụa tan trong nước 40 °C', 'Because wool and silk dissolve in water at 40 °C'), q('Áo len gặp mưa ấm có tan không?', 'Does a jumper dissolve in warm rain?')],
              [q('Vì len và lụa đắt tiền nên nhà sản xuất không muốn đền', 'Because they are costly and the maker fears paying for damage'), q('Vậy vì sao áo cotton đắt tiền lại giặt được?', 'Then why is costly cotton fine?')],
              [q('Vì len và lụa không bao giờ dính máu', 'Because they never get blood on them'), q('Áo nào mà chẳng có thể dính bẩn.', 'Any shirt can get dirty.')],
              [q('Vì chính sợi len, sợi lụa cũng là protein', 'Because those fibres are protein too'), q('Enzyme không biết đâu là vết bẩn, đâu là áo.', 'The enzyme cannot tell a stain from a shirt.'), true]
            ],
            q('Cotton là cellulose, protease không khớp nên không sao. Nhìn vải là chọn được bột giặt.', 'Cotton is cellulose, which protease does not fit, so it is safe. Know your cloth and you know your powder.'),
            { svg: figA2, alt: q('Hộp bột giặt có enzyme, 40 °C; áo len, lụa bị gạch chéo.', 'Washing powder with enzymes, 40 °C; a wool or silk shirt crossed out.') }),
          {
            id: 'b10en-a3', type: 'open', kind: 'explain',
            prompt: q('Sốt nhẹ giúp cơ thể chống bệnh. Nhưng sốt trên 41 °C thì phải cấp cứu ngay. Dùng hiểu biết về enzyme, con giải thích vì sao chỉ hơn vài độ mà nguy hiểm vậy.', 'A mild fever helps the body fight illness. But above 41 °C it is an emergency. Use enzymes to explain why just a few degrees more is so dangerous.'),
            figure: { svg: figA3, alt: q('Nhiệt kế chỉ 41 °C; khe của enzyme méo dần rồi bung ra.', 'A thermometer at 41 °C; the slot of an enzyme warps and opens up.') },
            points: [
              q('Enzyme người chạy tốt nhất quanh 37 °C.', 'Human enzymes work best near 37 °C.'),
              q('Nóng quá thì khối gấp lỏng ra, khe méo, cơ chất không khớp.', 'Too hot, the fold loosens, the slot bends and nothing fits.'),
              q('Hàng nghìn phản ứng cùng chậm lại, não và tim bị trước.', 'Thousands of reactions slow at once; brain and heart suffer first.')
            ],
            model: q('Enzyme người hợp với khoảng 37 °C. Ấm hơn chút thì phản ứng nhanh hơn, có lợi. Nhưng trên 41 °C, protein bắt đầu mất dáng, khe méo, nên hàng nghìn phản ứng cùng hỏng. Não và tim bị ảnh hưởng trước, vì vậy phải cấp cứu.', 'Human enzymes suit about 37 °C. A little warmer and reactions speed up, which helps. But above 41 °C proteins start to lose their shape and slots bend, so thousands of reactions fail together. The brain and heart suffer first, so it is an emergency.'),
            explain: q('Khi sốt cao: báo người lớn, lau người bằng nước ấm, uống nước và đi khám.', 'With a high fever: tell an adult, sponge with lukewarm water, drink, and see a doctor.')
          }
        ],
        mission: q('Nhờ người lớn nhỏ oxy già 3% lên một lát khoai sống và một lát khoai đã luộc, để nguội. Lát nào sủi bọt? Bọt là oxygen do enzyme catalase tạo ra. Xong thì bỏ khoai đi.', 'Ask an adult to drip 3% hydrogen peroxide on a raw potato slice and on a boiled, cooled one. Which one fizzes? The bubbles are oxygen made by the enzyme catalase. Throw the potato away after.')
      },
      review: {
        cards: [
          { id: 'b10en-r1', front: q('Trung tâm hoạt động là gì?', 'What is the active site?'), back: q('Khe của enzyme, nơi cơ chất khớp vào.', 'The slot of an enzyme where the substrate fits.') },
          { id: 'b10en-r2', front: q('Enzyme có bị dùng hết sau phản ứng không?', 'Is an enzyme used up in the reaction?'), back: q('Không. Xong việc này nó làm việc kế.', 'No. After one job it does the next.') },
          { id: 'b10en-r3', front: q('Lạnh và nóng quá khác nhau thế nào với enzyme?', 'How do cold and great heat differ for an enzyme?'), back: q('Lạnh làm chậm, hồi được. Nóng quá làm mất dáng, không hồi.', 'Cold slows it, and it recovers. Great heat ruins its shape for good.') },
          { id: 'b10en-r4', front: q('Vì sao thêm cơ chất mãi mà tốc độ không tăng?', 'Why does more substrate stop helping?'), back: q('Mọi khe đã kín; phải thêm enzyme.', 'Every slot is full; you need more enzyme.') },
          { id: 'b10en-r5', front: q('Ức chế ngược là gì?', 'What is feedback inhibition?'), back: q('Sản phẩm cuối dư thì khoá enzyme đầu dây chuyền.', 'Too much end product locks the first enzyme of the line.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
