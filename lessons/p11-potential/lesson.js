/* Lesson: p11-potential — Thế năng điện, điện thế (Vật lí 11, Chương III, Bài 19, 20). */
/* Kiến thức chuẩn của chương trình Vật lí 11; mọi số liệu, tên người, tình huống là giả sử, tự đặt. Không chép câu chữ hay bài tập của sách.
 * Không dùng câu sinh theo tham số (hình phải vẽ theo từng tình huống). Không dùng PhET. Hình vẽ từ số liệu, test đo lại từ SVG.
 * Video: tên và link lấy từ YouTube ngày 2026-12-27, chưa ai xem hết. */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card, M = KL.widgets['p11-potential/level-lab'].model, D = M.draw;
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
  var ball = M.ball, lines = M.lines;
  function bird(x, y, c) { return '<ellipse cx="' + x + '" cy="' + (y - 26) + '" rx="26" ry="15" fill="' + c + '" stroke="' + INK + '" stroke-width="2.5"/><circle cx="' + (x + 26) + '" cy="' + (y - 40) + '" r="10" fill="' + c + '" stroke="' + INK + '" stroke-width="2.5"/>' + path('M' + (x - 6) + ',' + (y - 11) + ' V' + y + ' M' + (x + 8) + ',' + (y - 11) + ' V' + y, INK, 3); }

  var figHook = card(path('M20,60 Q90,20 170,46 Q250,62 320,46 Q366,44 380,60 Q350,84 310,74 Q240,90 170,76 Q90,56 20,60 Z', '#4d7c0f', 4) + '<circle cx="356" cy="58" r="4" fill="#0f172a"/>' + [60, 90, 120, 150, 180, 210, 240, 270].map(function (x) { return path('M' + x + ',50 v18', '#ca8a04', 5); }).join('') + lab(104, 116, 'từng tế bào', 'each cell: tiny') + lab(326, 116, 'cả con: ?', 'whole eel: ?', RED), 152);

  /* learning part 1 */
  var figWork = card(lines(20, 220, [16, 62, 108]) + ball(50, 39, 13, 1) + go(68, 39, 120, 39, RED) + path('M50,86 H200 M50,78 v16 M200,78 v16', INK, 3.5) + big(146, 47, 'F', RED, 26) + big(218, 94, 'd', INK, 26) + tile(248, 34, 144, 54, '#fef9c3') + big(320, 71, 'A = qEd', INK, 26), 124);
  var figPath = card(lines(20, 360, [12, 124]) + path('M80,70 H320', BLUE, 4.5) + path('M80,70 Q130,2 200,70 Q270,138 320,70', RED, 4.5) + dot(80, 70, 9, INK) + dot(320, 70, 9, INK) + big(48, 80, 'M', INK, 27) + big(350, 80, 'N', INK, 27) + lab(200, 162, 'hai đường, một công', 'two paths, same work'), 198);
  var figEnergy = card(path('M30,24 H120 L250,104 H370', '#92400e', 6) + ball(90, 13, 9, 1) + go(140, 20, 214, 66, RED) + big(296, 32, 'A = W₁ − W₂', INK, 25) + lab(90, 62, 'nhiều', 'more', RED) + lab(310, 134, 'ít thế năng', 'less energy', BLUE), 170);

  /* learning part 2 */
  var figV = card(tile(20, 14, 170, 56, '#fef9c3') + big(105, 52, 'V = W/q', INK, 28) + tile(200, 14, 190, 56, '#dbeafe') + big(295, 51, '1 V = 1 J/C', BLUE, 24) + lab(200, 106, 'thế năng của mỗi culông', 'energy per coulomb'), 142);
  var figU = card(path('M40,120 V36 H130 M270,96 H360 V120', '#92400e', 6) + path('M30,120 H370', INK, 3) + big(86, 26, 'M', INK, 26) + big(316, 84, 'N', INK, 26) + path('M200,36 V96 M192,36 h16 M192,96 h16', RED, 4) + path('M134,36 H188 M212,96 H266', '#94a3b8', 2.5) + big(232, 74, 'U', RED, 28) + big(200, 152, 'U = V(M) − V(N) = A/q', INK, 25), 168);
  var figHill = card(lines(30, 340, [16]) + path('M30,44 L370,124', '#92400e', 6) + ball(110, 46, 13, 1) + go(130, 52, 184, 64, RED) + ball(310, 92, 13, -1) + go(290, 88, 236, 76, BLUE) + lab(118, 126, 'dương: xuôi dốc', 'plus: downhill', RED) + lab(300, 158, 'âm: ngược lên', 'minus: uphill', BLUE), 194);

  /* learning part 3 */
  var figScale = card([['pin', 'battery', '≈ 1 V', '', 10, '#bbf7d0'], ['ổ cắm', 'socket', '220 V', '220 V', 46, '#fde68a'], ['sét', 'lightning', '10⁸ V', '10⁸ V', 96, '#fca5a5']].map(function (r, i) { var x = 66 + i * 134; return tile(x - 36, 134 - r[4], 72, r[4], r[5]) + big(x, 122 - r[4], r[2], INK, 25) + lab(x, 160, r[0], r[1]); }).join(''), 196);
  var figEv = card('<rect x="60" y="8" width="14" height="80" rx="4" fill="#2563eb"/><rect x="326" y="8" width="14" height="80" rx="4" fill="#dc2626"/>' + ball(100, 48, 11, -1) + go(118, 48, 300, 48, BLUE) + big(210, 34, '1 V', INK, 26) + S.t(200, 122, '1 eV = 1,6·10⁻¹⁹ J', '1 eV = 1.6·10⁻¹⁹ J', { size: 24, weight: 800, fill: RED }), 158);

  /* questions */
  var figC1 = card(lines(30, 340, [14, 104]) + ball(200, 59, 15, -1) + big(140, 70, '?', INK, 32) + big(260, 70, '?', INK, 32), 120);
  var figC2 = card(path('M0,86 H400', INK, 6) + bird(110, 84, '#fde68a') + bird(270, 84, '#bfdbfe') + lab(200, 122, 'dây điện trần', 'a bare power line'), 158);
  var figP1 = card(path('M40,66 H360', INK, 3) + tile(90, 20, 60, 46, '#fca5a5') + tile(240, 66, 60, 46, '#93c5fd') + big(120, 142, 'N', INK, 26) + big(270, 142, 'M', INK, 26) + big(196, 50, '0 V', INK, 24), 156);
  var figP2 = card(path('M30,110 H370', INK, 3) + tile(60, 50, 40, 60, '#fca5a5') + tile(110, 80, 40, 30, '#93c5fd') + go(170, 80, 220, 80, INK) + tile(250, 24, 40, 86, '#fca5a5') + tile(300, 54, 40, 56, '#93c5fd') + big(106, 142, 'M  N', INK, 25) + big(296, 142, '+10 V', RED, 25), 156);
  var figP3 = card('<rect x="0" y="100" width="400" height="26" fill="#d6a36a"/>' + path('M60,0 Q70,60 90,100', INK, 6) + [30, 60, 90].map(function (k) { return path('M' + (90 + k) + ',100 v14', RED, 4); }).join('') + '<circle cx="270" cy="22" r="13" fill="#fde68a" stroke="' + INK + '" stroke-width="3"/>' + path('M270,36 V66 L236,98 M270,66 L304,98', INK, 6) + path('M236,112 H304', RED, 4) + lab(90, 150, 'dây đứt', 'a fallen wire', RED) + lab(280, 150, 'bước rộng', 'a long stride'), 186);
  var figP4 = card(ball(70, 44, 14, 1) + go(90, 44, 300, 44, INK) + dot(330, 44, 8, INK) + big(70, 92, '50 V', RED, 26) + big(330, 92, '10 V', BLUE, 26) + big(196, 28, '3 µC', INK, 26) + big(200, 92, 'A = ?', GREEN, 26), 108);
  var figP5 = card([['A', '−5 V'], ['B', '15 V'], ['C', '0 V'], ['D', '−20 V']].map(function (r, i) { return tile(8 + i * 97, 12, 93, 52, '#f8fafc') + big(54.5 + i * 97, 47, r[1], INK, 24) + big(54.5 + i * 97, 96, r[0], INK, 26); }).join(''), 112);
  var figP6 = card(tile(24, 16, 100, 56, '#fde68a') + big(74, 53, '60 J', INK, 28) + tile(150, 16, 100, 56, '#fca5a5') + big(200, 53, '5 C', INK, 28) + go(256, 44, 288, 44, INK) + big(344, 54, 'U = ?', RED, 26), 88);
  var figA1 = card(path('M0,30 H400', INK, 6) + '<circle cx="180" cy="62" r="14" fill="#cbd5e1" stroke="' + INK + '" stroke-width="3"/>' + path('M180,76 V112 M180,86 L214,60 M180,86 L152,100', '#475569', 7) + tile(130, 112, 100, 22, '#fde047') + path('M130,34 V112 M230,34 V112', '#94a3b8', 3) + lab(318, 78, 'áo lưới', 'a mesh suit') + big(80, 90, '?', RED, 34), 144);
  var figA2 = card(tile(30, 20, 60, 70, '#7dd3fc') + tile(130, 60, 60, 30, '#7dd3fc') + go(94, 78, 126, 78, BLUE) + ball(240, 30, 12, 1) + go(256, 38, 326, 72, RED) + path('M226,48 L356,98', '#92400e', 5) + lab(110, 128, 'nước', 'water', BLUE) + lab(286, 128, 'điện tích dương', 'positive charge', RED), 164);
  var figA3 = card(path('M20,110 L100,36 L180,110 Z', '#65a30d', 5) + go(120, 36, 172, 84, INK) + ball(290, 26, 12, 1) + ball(290, 96, 12, -1) + go(308, 26, 356, 50, RED) + go(308, 96, 356, 72, BLUE) + lab(100, 146, 'độ cao', 'height', GREEN) + lab(296, 146, 'điện thế', 'potential', INK), 182);
  var figSummary = card(path('M40,20 H130 L270,90 H360', '#92400e', 6) + lab(76, 56, 'thế cao', 'high', RED) + lab(320, 122, 'thế thấp', 'low', BLUE) + big(180, 130, 'U = A/q', INK, 28), 158);
  function mc(id, kind, prompt, options, explain, figure) {   // options: [text, feedback, true for the right one]
    var o = { id: id, type: 'mcq', kind: kind, prompt: prompt, options: options.map(function (x) { var r = { text: x[0], feedback: x[1] }; if (x[2]) r.correct = true; return r; }), explain: explain };
    if (figure) o.figure = figure;
    return o;
  }

  KL.registerLesson({
    id: 'p11-potential',
    version: 1,
    minutes: 40,
    summary: q('Con coi điện thế như độ cao: điện tích dương lăn xuống, điện tích âm leo lên, và chỉ chênh lệch mới đáng kể.', 'Think of potential as height: positive charges roll down, negative ones climb up, and only the difference matters.'),
    terms: [q('thế năng điện', 'electric potential energy'), q('điện thế', 'electric potential'), q('hiệu điện thế', 'potential difference'), q('vôn', 'volt')],
    videos: [
      { kind: 'video', lang: 'vi', source: 'Thầy Nguyễn Chí Sơn', verified: '2026-12-27', title: q('Vật lí 11, Bài 19: Thế năng điện', 'Grade 11 physics: electric potential energy (Vietnamese)'), url: 'https://www.youtube.com/watch?v=bwTI-ChRlag' },
      { kind: 'video', lang: 'en', source: 'Physics Made Easy', verified: '2026-12-27', title: q('Điện thế là gì? (tiếng Anh)', 'What is an Electric Potential?'), url: 'https://www.youtube.com/watch?v=j3GrOKre__0' }
    ],
    steps: {
      hook: {
        scenario: q('Lươn điện sống trong sông Amazon. Mỗi tế bào phát điện của nó chỉ tạo ra khoảng 0,15 V, còn yếu hơn viên pin cúc áo mười lần. Vậy mà cú phóng của nó tới 600 V.', 'Electric eels live in the Amazon. Each of their electric cells makes only about 0.15 V, ten times weaker than a button battery. Yet one strike reaches 600 V.'),
        prompt: q('Nó làm cách nào?', 'How does it do that?'),
        figure: { svg: figHook, alt: q('Lươn điện với dãy tế bào phát điện xếp dọc thân.', 'An electric eel with a row of electric cells along its body.') },
        options: [
          { text: q('Nó tích điện từ sấm sét', 'It stores charge from lightning') },
          { text: q('Nó xếp hàng nghìn tế bào nối đuôi nhau', 'It lines up thousands of cells end to end') },
          { text: q('Nó cọ mình vào đá', 'It rubs itself on rocks') }
        ],
        answer: 1,
        reveal: q('Mỗi tế bào nâng điện thế lên một bậc nhỏ. Bốn nghìn bậc nối tiếp thành một cầu thang cao 600 V từ đuôi tới đầu. Điện thế giống như độ cao: từng bậc thì thấp, cộng lại thì cao. Bài này học cách dùng độ cao ấy.', 'Each cell lifts the potential by one small step. Four thousand steps in a row make a staircase 600 V high from tail to head. Potential is like height: each step is low, but they add up. This lesson shows how to use that height.')
      },
      explore: {
        intro: q('Con đoán trước, kết quả hiện sau. Mỗi câu chỉ tính lần đoán đầu.', 'Guess first, then see the result. Only the first guess of each case counts.'),
        widget: 'p11-potential/level-lab',
        tasks: [
          { id: 'p11po-t1', auto: true, text: q('Mở Lực điện sinh công? Đoán đúng ngay lần đầu ở 4 câu.', 'Open What work is done? Get 4 cases right on the first guess.') },
          { id: 'p11po-t2', auto: true, text: q('Mở Điện thế nơi nào cao? Đoán đúng ngay lần đầu ở 4 câu.', 'Open Where is it higher? Get 4 cases right on the first guess.') },
          { id: 'p11po-t3', auto: false, text: q('Tự trả lời rồi đánh dấu: trong nhà con, vật nào ghi số vôn nhỏ nhất, lớn nhất?', 'Answer for yourself, then tick: at home, what has the smallest and the largest number of volts on it?') }
        ]
      },
      why: {
        blocks: [
          {
            type: 'chain',
            title: q('Công của lực điện', 'The work of the electric force'),
            items: [
              { svg: figWork, alt: q('Điện tích dịch đoạn d theo đường sức, A = qEd.', 'A charge moves d along the field, A = qEd.'), text: q('Trong điện trường đều, lực điện sinh công A = qEd. Ở đây d là đoạn dịch dọc theo đường sức.', 'In a uniform field the electric force does work A = qEd. Here d is the distance moved along the field lines.') },
              { svg: figPath, alt: q('Hai đường khác nhau từ M tới N có cùng công.', 'Two different paths from M to N take the same work.'), text: q('Đi thẳng hay đi vòng từ M tới N, công vẫn bằng nhau. Trọng lực cũng như vậy.', 'Straight or winding, going from M to N takes the same work. Gravity behaves the same way.') },
              { svg: figEnergy, alt: q('Điện tích đi từ nơi nhiều thế năng tới nơi ít thế năng.', 'A charge goes from more to less potential energy.'), text: q('Nhờ vậy ta gán được cho mỗi vị trí một **thế năng điện** W. Lực điện sinh công bao nhiêu, W giảm bấy nhiêu.', 'So each position can be given an **electric potential energy** W. As much work as the force does, W drops by that much.') }
            ]
          },
          { type: 'check', question: mc('p11po-c1', 'predict',
            q('Điện trường hướng sang phải. Thả nhẹ một electron. Nó sẽ làm gì?', 'The field points right. You gently let go of an electron. What will it do?'),
            [
              [q('Sang phải, thế năng giảm', 'Go right, losing potential energy'), q('Đường sức chỉ chiều lực lên điện tích dấu gì?', 'Field lines show the force on which sign of charge?')],
              [q('Sang trái, thế năng giảm', 'Go left, losing potential energy'), q('Vật được thả tự do luôn chạy về nơi thế năng thấp hơn.', 'Anything set free runs to lower potential energy.'), true],
              [q('Sang trái, thế năng tăng dần lên', 'Go left, gaining potential energy'), q('Nó đang nhanh dần. Động năng ấy lấy từ đâu?', 'It speeds up. Where does that energy come from?')],
              [q('Đứng yên tại chỗ', 'Stay where it is'), q('Electron có mang điện không?', 'Does an electron carry charge?')]
            ],
            q('Nó giống hòn bi thả trên dốc, chỉ có điều dốc của electron nghiêng ngược với dốc của proton.', 'It is like a marble on a slope, except that an electron’s slope tilts the other way from a proton’s.'),
            { svg: figC1, alt: q('Electron đứng giữa các đường sức hướng sang phải.', 'An electron among field lines pointing right.') }) },
          {
            type: 'chain',
            title: q('Điện thế: độ cao của điện', 'Potential: electrical height'),
            items: [
              { svg: figV, alt: q('V bằng W chia q; một vôn là một jun trên culông.', 'V is W over q; one volt is one joule per coulomb.'), text: q('Chia W cho q thì ra **điện thế** V của nơi đó, đơn vị là vôn. Một vôn là một jun trên mỗi culông.', 'Divide W by q and you get the **potential** V of that place, in volts. One volt is one joule per coulomb.') },
              { svg: figU, alt: q('U là chênh lệch điện thế giữa M và N.', 'U is the difference in potential between M and N.'), text: q('**Hiệu điện thế** U là chênh lệch điện thế giữa hai nơi. Nó cho biết mỗi culông đi qua nhận bao nhiêu jun.', 'The **potential difference** U is the gap between two places. It tells how many joules each coulomb gets on the way.') },
              { svg: figHill, alt: q('Điện tích dương xuôi dốc điện thế, điện tích âm ngược lên.', 'Positive charges go down the slope, negative ones up it.'), text: q('Đường sức luôn chỉ xuống phía điện thế thấp. Điện tích dương xuôi theo, điện tích âm đi ngược lên.', 'Field lines always point down to lower potential. Positive charges follow; negative ones go up against them.') }
            ]
          },
          { type: 'check', question: mc('p11po-c2', 'explain',
            q('Chim đậu trên dây điện trần hai mươi hai nghìn vôn mà không sao. Vì sao?', 'Birds sit on a bare wire at twenty-two thousand volts and are fine. Why?'),
            [
              [q('Vì chân chim có lớp vảy cách điện dày', 'Because birds have thick insulating scales on their feet'), q('Chim chạm cùng lúc hai dây thì chết ngay. Vảy có cứu nó không?', 'A bird that touches two wires dies at once. Do the scales save it?')],
              [q('Vì chim nhẹ hơn người nhiều nên dòng điện bỏ qua', 'Because birds are so light that the current ignores them'), q('Dòng điện có chọn vật nặng nhẹ không?', 'Does a current care about weight?')],
              [q('Vì hai chân chim ở gần như cùng điện thế', 'Because both feet are at nearly the same potential'), q('Không có chênh lệch thì gần như không có dòng qua thân chim.', 'With no difference, almost no current passes through.'), true],
              [q('Vì ban ngày trong dây không có điện', 'Because by day there is no power in the wire'), q('Nhà con ban ngày có dùng điện không?', 'Does your home use power by day?')]
            ],
            q('Người đứng dưới đất mà chạm dây thì khác hẳn: tay ở 22 kV, chân ở 0 V. Đừng bao giờ thử!', 'A person standing on the ground is another matter: hand at 22 kV, feet at 0 V. Never try it!'),
            { svg: figC2, alt: q('Hai con chim đậu trên dây điện trần.', 'Two birds on a bare power line.') }) },
          {
            type: 'chain',
            title: q('Vôn quanh ta', 'Volts around us'),
            items: [
              { svg: figScale, alt: q('Pin 1,5 V, ổ cắm 220 V, sét 10⁸ V.', 'A battery 1.5 V, a socket 220 V, lightning 10⁸ V.'), text: q('Pin tiểu 1,5 V, ổ cắm trong nhà 220 V, còn tia sét cỡ 10⁸ V.', 'A small battery is 1.5 V, a home socket 220 V, and lightning is around 10⁸ V.') },
              { svg: figEv, alt: q('Electron đi qua 1 V nhận 1 eV.', 'An electron crossing 1 V gains 1 eV.'), text: q('Một electron đi qua hiệu điện thế 1 V nhận năng lượng 1 eV, đơn vị quen dùng cho nguyên tử.', 'An electron crossing 1 V gains 1 eV of energy, a handy unit for atoms.') }
            ]
          },
          { type: 'callout', kind: 'myth', text: q('“Cứ điện thế cao là chết người.” Chưa đúng. Nguy hiểm là khi hai chỗ trên người chênh lệch điện thế.', '“High potential always kills.” Not quite. The danger is a difference in potential between two parts of your body.') }
        ]
      },
      summary: {
        figure: { svg: figSummary, alt: q('Dốc điện thế từ cao xuống thấp, U = A/q.', 'A potential slope from high to low, U = A/q.') },
        keyPoints: [
          { svg: figWork, alt: q('A = qEd.', 'A = qEd.'), text: q('A = qEd, không phụ thuộc đường đi.', 'A = qEd, whatever the path.') },
          { svg: figU, alt: q('U = A/q.', 'U = A/q.'), text: q('U là chênh lệch điện thế, bằng A/q.', 'U is the gap in potential, equal to A/q.') },
          { svg: figHill, alt: q('Dốc điện thế.', 'The potential slope.'), text: q('Đường sức chỉ về nơi điện thế thấp.', 'Field lines point to lower potential.') }
        ],
        links: [
          { lesson: 'p11-efield', note: q('Điện trường là độ dốc, điện thế là độ cao: E = U/d.', 'The field is the slope, potential is the height: E = U/d.') },
          { lesson: 'p10-energy', note: q('Thế năng điện dùng cùng ý tưởng với thế năng trọng trường.', 'Electric potential energy uses the same idea as gravitational energy.') }
        ]
      },
      practice: {
        questions: [
          mc('p11po-p1', 'find-error',
            q('Lâm đo được điện thế ở M là số âm và kết luận: “Điện tích dương đặt ở M thì không thể đi đâu được nữa.” Lâm sai ở đâu?', 'Lam finds a negative potential at M and concludes: “A positive charge at M cannot go anywhere any more.” Where is the mistake?'),
            [
              [q('Điện thế không bao giờ là số âm', 'Potential can never be negative'), q('Đáy giếng so với mặt sân có độ cao âm không?', 'Compared with the yard, is a well’s bottom at a negative height?')],
              [q('Điện tích dương chỉ chạy tới nơi có điện thế cao', 'Positive charges only run to higher potential'), q('Đường sức chỉ về phía điện thế cao hay thấp?', 'Do field lines point to high or low potential?')],
              [q('Số âm nghĩa là máy đo hỏng', 'A negative reading means a broken meter'), q('Nhiệt độ dưới không độ có phải nhiệt kế hỏng không?', 'Is a thermometer broken when it reads below zero?')],
              [q('Có thể còn nơi thấp hơn M', 'There may be somewhere lower than M'), q('Âm chỉ là thấp hơn mốc đã chọn.', 'Negative only means lower than the chosen zero.'), true]
            ],
            q('Người ta thường chọn mặt đất làm mốc không vôn, giống như lấy mực nước biển làm mốc độ cao.', 'The ground is usually taken as zero volts, just as sea level is taken as zero height.'),
            { svg: figP1, alt: q('N ở trên mốc 0 V, M ở dưới mốc.', 'N is above the 0 V mark, M below it.') }),
          mc('p11po-p2', 'what-if',
            q('Nâng điện thế ở mọi nơi trong mạch lên thêm mười vôn cùng lúc. Bóng đèn giữa hai điểm M và N sáng thế nào?', 'Raise the potential everywhere in a circuit by ten volts at once. How bright is the lamp between M and N now?'),
            [
              [q('Sáng hơn hẳn', 'Much brighter'), q('Chênh lệch giữa M và N có tăng không?', 'Has the gap between M and N grown?')],
              [q('Tắt', 'It goes out'), q('M và N có trở thành bằng nhau không?', 'Have M and N become equal?')],
              [q('Y như trước', 'Just as before'), q('Cả hai cùng cao thêm, chênh lệch giữ nguyên.', 'Both rise together, so the gap is the same.'), true],
              [q('Sáng rồi mờ dần', 'Bright, then slowly fading'), q('Có cái gì đang cạn đi không?', 'Is anything running out?')]
            ],
            q('Giống như bưng cả cầu trượt lên tầng hai: trượt xuống vẫn nhanh y vậy.', 'It is like carrying a whole slide up to the second floor: you slide down just as fast.'),
            { svg: figP2, alt: q('Hai cột điện thế M, N cùng được nâng lên 10 V.', 'Two potential columns, M and N, both raised by 10 V.') }),
          mc('p11po-p3', 'explain',
            q('Dây điện cao thế đứt rơi xuống đất gần chỗ con đứng. Người ta dặn phải đi ra bằng bước thật ngắn, hai chân sát nhau. Vì sao?', 'A high-voltage wire falls to the ground near you. You are told to leave with tiny steps, feet together. Why?'),
            [
              [q('Để chạy cho êm, dây không rung', 'To move softly so the wire does not shake'), q('Dây rung hay điện trong đất mới nguy hiểm?', 'Is it the shaking or the electricity in the ground?')],
              [q('Để điện thế ở hai chân ít chênh nhau', 'So that the feet differ little in potential'), q('Càng xa dây, điện thế mặt đất càng thấp. Bước rộng là chênh lớn.', 'Ground potential falls away from the wire; a long stride spans a big gap.'), true],
              [q('Để đế giày kịp nguội', 'To let your soles cool down'), q('Vấn đề ở đây là nhiệt hay là điện?', 'Is the problem heat, or electricity?')],
              [q('Để điện trong đất có thời gian tan hết trước mỗi bước chân', 'To give the electricity in the ground time to fade before each step'), q('Dây vẫn nối với nguồn. Điện có tự tan không?', 'The wire is still live. Does it fade by itself?')]
            ],
            q('Bò và trâu hay bị nạn hơn người vì chân trước cách chân sau rất xa.', 'Cattle are hurt more often than people because their front and back legs are far apart.'),
            { svg: figP3, alt: q('Dây điện đứt chạm đất, một người bước rộng gần đó.', 'A fallen wire touches the ground; a person takes a long stride.') }),
          {
            id: 'p11po-p4', type: 'numeric', kind: 'compute',
            prompt: q('Điện tích 3 µC đi từ M có điện thế 50 V tới N có điện thế 10 V. Lực điện sinh công bao nhiêu µJ?', 'A charge of 3 µC goes from M at 50 V to N at 10 V. How much work, in µJ, does the electric force do?'),
            figure: { svg: figP4, alt: q('Điện tích 3 µC đi từ 50 V tới 10 V.', 'A 3 µC charge goes from 50 V to 10 V.') },
            answer: 120, tolerance: 0, unit: q('µJ', 'µJ'),
            commonErrors: [
              { value: 180, feedback: q('Con cộng hai điện thế. Cái cần là chênh lệch.', 'You added the potentials. What you need is the gap.') },
              { value: -120, feedback: q('Con lấy ngược thứ tự. Điện tích dương đi xuôi thì công mang dấu gì?', 'You subtracted the other way. What sign is the work when a positive charge goes down?') }
            ],
            wrongFeedback: q('Tìm U từ M tới N trước, rồi nhân với q.', 'Find U from M to N first, then multiply by q.'),
            hint: q('A = q·(V(M) − V(N)).', 'A = q·(V(M) − V(N)).'),
            explain: q('U = 50 − 10 = 40 V, nên A = 3 × 40 = 120 µJ. Không cần biết hạt đi đường nào.', 'U = 50 − 10 = 40 V, so A = 3 × 40 = 120 µJ. The path does not matter.')
          },
          {
            id: 'p11po-p5', type: 'order', kind: 'predict',
            prompt: q('Đặt cùng một hạt dương lần lượt vào bốn điểm có điện thế ghi trên thẻ. Xếp từ nơi hạt có thế năng lớn nhất đến nhỏ nhất.', 'Put the same positive grain at four points in turn; the cards give their potentials. Order them from most potential energy to least.'),
            figure: { svg: figP5, alt: q('Điện thế: A −5 V, B 15 V, C 0 V, D −20 V.', 'Potentials: A −5 V, B 15 V, C 0 V, D −20 V.') },
            items: [
              { text: q('Điểm B', 'Point B') },
              { text: q('Điểm C', 'Point C') },
              { text: q('Điểm A', 'Point A') },
              { text: q('Điểm D', 'Point D') }
            ],
            wrongFeedback: q('Đặt bốn số lên trục số, nhớ dấu trừ.', 'Put the four numbers on a number line; mind the minus signs.'),
            hint: q('Với hạt dương, điện thế cao thì thế năng lớn.', 'For a positive grain, high potential means more energy.'),
            explain: q('Nếu thay bằng electron thì thứ tự đảo ngược hoàn toàn, vì q âm.', 'With an electron the order flips completely, because q is negative.')
          },
          mc('p11po-p6', 'compute',
            q('Pin đẩy 5 C đi hết một vòng mạch và cung cấp 60 J. Hiệu điện thế của pin là bao nhiêu?', 'A battery pushes 5 C round a circuit and supplies 60 J. What is its potential difference?'),
            [
              [q('12 V', '12 V'), q('Mỗi culông nhận 60 : 5 jun.', 'Each coulomb gets 60 ÷ 5 joules.'), true],
              [q('300 V', '300 V'), q('Con nhân. Vôn là jun trên mỗi culông.', 'You multiplied. A volt is a joule per coulomb.')],
              [q('55 V', '55 V'), q('Trừ jun cho culông có nghĩa không?', 'Does joules minus coulombs mean anything?')],
              [q('65 V', '65 V'), q('Cộng jun với culông có nghĩa không?', 'Does joules plus coulombs mean anything?')]
            ],
            q('Đó là ắc quy xe máy. Bên trong là sáu ngăn, mỗi ngăn chừng 2 V nối đuôi nhau.', 'That is a motorbike battery. Inside are six cells of about 2 V each, joined end to end.'),
            { svg: figP6, alt: q('60 J chia cho 5 C ra hiệu điện thế.', '60 J shared by 5 C gives the potential difference.') })
        ]
      },
      apply: {
        intro: q('Thợ điện cao thế, dòng nước, ngọn đồi: ở đâu cũng là chuyện chênh lệch.', 'Power-line workers, flowing water, a hill: it is always about the difference.'),
        questions: [
          mc('p11po-a1', 'real-world',
            q('Thợ sửa đường dây cao thế đang có điện ngồi trong giỏ cách điện, mặc áo lưới kim loại. Đến gần dây, việc đầu tiên họ làm là gì?', 'Workers repair live high-voltage lines from an insulated basket, in metal mesh suits. On reaching the wire, what do they do first?'),
            [
              [q('Nối áo vào dây ấy', 'Clip the suit to that wire'), q('Người lên cùng điện thế với dây, như con chim đậu.', 'Now they share the wire’s potential, like a perched bird.'), true],
              [q('Nối áo lưới xuống đất', 'Connect the suit to the ground'), q('Khi ấy người ở 0 V. Chạm dây thì chênh bao nhiêu?', 'Then they are at 0 V. How big is the gap on touching the wire?')],
              [q('Cởi áo lưới cho nhẹ', 'Take off the suit to be lighter'), q('Áo lưới che cho người như vỏ ô tô. Bỏ đi thì sao?', 'The mesh shields like a car body. What if it is gone?')],
              [q('Nắm cả hai dây cho vững', 'Hold two wires to stay steady'), q('Hai dây có cùng điện thế không?', 'Are two wires at the same potential?')]
            ],
            q('Đó là việc của thợ được huấn luyện kĩ. Con thì luôn đứng xa dây điện ít nhất vài mét.', 'This is work for highly trained people. You should always stay metres away from power lines.'),
            { svg: figA1, alt: q('Thợ mặc áo lưới ngồi trong giỏ cạnh dây điện.', 'A worker in a mesh suit in a basket by the wire.') }),
          mc('p11po-a2', 'connect',
            q('Hai bể nước nối ống ở đáy, nước chảy tới khi hai mặt nước bằng nhau. Nối hai quả cầu nhiễm điện bằng dây, điện tích chạy tới khi nào?', 'Two tanks joined at the bottom: water flows until the levels match. Join two charged balls with a wire: until when do charges flow?'),
            [
              [q('Tới khi hết sạch điện tích', 'Until there is no charge left'), q('Hai bể có cạn hết nước không?', 'Do the two tanks end up empty?')],
              [q('Tới khi hai quả có số điện tích bằng nhau', 'Until both hold equal amounts of charge'), q('Bể to, bể nhỏ, mặt nước bằng nhau: lượng nước có bằng nhau không?', 'A big tank and a small one with equal levels: equal water?')],
              [q('Mãi mãi, vì không có gì cản lại cả', 'For ever, because nothing at all stops them'), q('Nước có chảy mãi giữa hai bể không?', 'Does water flow between the tanks for ever?')],
              [q('Tới khi điện thế hai quả ngang nhau', 'Until their potentials are level'), q('Hết chênh lệch là hết chảy, giống mặt nước.', 'No gap, no flow, just like the water.'), true]
            ],
            q('Muốn dòng điện chạy mãi, phải có pin làm nhiệm vụ của máy bơm: giữ cho chênh lệch luôn còn.', 'To keep a current going you need a battery to act as a pump: it keeps the gap open.'),
            { svg: figA2, alt: q('Nước chảy từ bể cao, điện tích dương chạy xuống dốc.', 'Water flows from the high tank; a positive charge runs downhill.') }),
          {
            id: 'p11po-a3', type: 'open', kind: 'explain',
            prompt: q('Nhiều người nói: “Điện thế giống như độ cao.” Con viết xem nó giống ở đâu, và khác ở đâu.', 'People often say: “Potential is like height.” Write how it is alike, and how it is different.'),
            figure: { svg: figA3, alt: q('Một ngọn đồi và hai điện tích dương, âm trên dốc điện thế.', 'A hill, and a positive and a negative charge on a potential slope.') },
            points: [
              q('Giống: chỉ chênh lệch giữa hai nơi mới sinh công.', 'Alike: only the difference between two places does work.'),
              q('Giống: mốc không là do mình tự chọn.', 'Alike: you choose where zero is.'),
              q('Khác: vật nào cũng rơi xuống, còn điện tích âm lại đi lên.', 'Different: all objects fall down, but negative charges go up.')
            ],
            model: q('Giống ở chỗ công chỉ phụ thuộc chênh lệch giữa điểm đầu và điểm cuối, không phụ thuộc đường đi, và mốc 0 do mình chọn. Khác ở chỗ khối lượng chỉ có một loại nên vật nào cũng rơi xuống. Điện tích có hai loại: loại dương đi xuống, loại âm đi lên.', 'Alike: work depends only on the gap between start and end, not on the path, and you choose where 0 is. Different: there is just one kind of mass, so everything falls down. Charge has two kinds: positive goes down, negative goes up.'),
            explain: q('So sánh tốt thì phải biết cả chỗ nó gãy. Biết chỗ khác nhau mới dùng nó an toàn.', 'A good comparison comes with knowing where it breaks. Only then can you use it safely.')
          }
        ],
        mission: q('Cùng người lớn tìm số vôn ghi trên pin, củ sạc, ấm điện, xe đạp điện ở nhà. Xếp chúng thành một cầu thang từ thấp lên cao. Chỉ đọc nhãn, không mở máy.', 'With an adult, find the volts printed on batteries, chargers, a kettle, an e-bike at home. Arrange them as a staircase from low to high. Only read labels; open nothing.')
      },
      review: {
        cards: [
          { id: 'p11po-r1', front: q('Công của lực điện trong điện trường đều?', 'Work of the electric force in a uniform field?'), back: q('A = qEd, với d là đoạn dịch dọc theo đường sức. Không phụ thuộc đường đi.', 'A = qEd, where d is the distance moved along the field. The path does not matter.') },
          { id: 'p11po-r2', front: q('Điện thế là gì?', 'What is electric potential?'), back: q('Thế năng điện của mỗi đơn vị điện tích tại nơi đó: V = W/q.', 'Electric potential energy per unit charge at that place: V = W/q.') },
          { id: 'p11po-r3', front: q('Một vôn nghĩa là gì?', 'What does one volt mean?'), back: q('Một jun cho mỗi culông.', 'One joule for each coulomb.') },
          { id: 'p11po-r4', front: q('Electron tự do chạy về phía nào?', 'Which way does a free electron run?'), back: q('Về nơi điện thế cao hơn, ngược chiều đường sức.', 'To higher potential, against the field lines.') },
          { id: 'p11po-r5', front: q('Vì sao chim đậu dây điện không sao?', 'Why are birds safe on a power line?'), back: q('Hai chân gần như cùng điện thế nên gần như không có dòng điện qua thân chim.', 'Both feet are at nearly the same potential, so almost no current flows through.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
