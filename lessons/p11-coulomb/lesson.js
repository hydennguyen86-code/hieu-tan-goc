/* Lesson: p11-coulomb — Lực tương tác giữa các điện tích (Vật lí 11, Chương III, Bài 16). */
/* Kiến thức chuẩn của chương trình Vật lí 11; mọi số liệu, tên người, tình huống là giả sử, tự đặt. Không chép câu chữ hay bài tập của sách.
 * Không dùng câu sinh theo tham số (hình phải vẽ theo từng tình huống). Không dùng PhET. Hình vẽ từ số liệu, test đo lại từ SVG.
 * Video: tên và link lấy từ YouTube ngày 2026-12-27, chưa ai xem hết. */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card, M = KL.widgets['p11-coulomb/force-lab'].model, D = M.draw;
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
  var ball = M.ball, push = M.push;
  function span(x1, x2, y, c) { return path('M' + x1 + ',' + y + ' H' + x2 + ' M' + x1 + ',' + (y - 8) + ' v16 M' + x2 + ',' + (y - 8) + ' v16', c, 3.5); }

  var figHook = card(path('M200,0 V60', '#64748b', 3) + path('M120,60 H280', INK, 6) + ball(120, 60, 18, 1) + ball(64, 96, 18, 1) + path('M176,24 q24,16 48,0', RED, 4) + go(226, 24, 232, 14, RED) + lab(268, 118, 'dây xoắn đo lực', 'twist shows force', RED), 154);

  /* learning part 1 */
  var figMore = card(ball(120, 34, 18, 1) + ball(230, 34, 18, 1) + push(96, 254, 34, 36, BLUE) + ball(120, 100, 25, 1) + ball(230, 100, 18, 1) + push(90, 254, 100, 72, RED) + big(364, 44, 'F', BLUE, 27) + big(364, 110, '2F', RED, 27), 136);
  var figFar = card(ball(100, 34, 18, 1) + ball(170, 34, 18, 1) + push(76, 194, 34, 58, BLUE) + ball(70, 100, 18, 1) + ball(210, 100, 18, 1) + push(46, 234, 100, 18, RED) + big(330, 44, 'F', BLUE, 27) + big(330, 110, 'F/4', RED, 27), 136);
  var figLaw = card(ball(80, 46, 22, 1) + ball(320, 46, 22, -1) + go(108, 46, 158, 46, RED) + go(292, 46, 242, 46, RED) + big(80, 102, 'q₁', RED, 26) + big(320, 102, 'q₂', BLUE, 26) + span(80, 320, 122, INK) + big(200, 110, 'r', INK, 27) + tile(60, 140, 280, 52, '#fef9c3') + big(200, 175, 'F = k·|q₁q₂|/r²', INK, 27), 204);

  /* learning part 2 */
  var figBig = card(ball(70, 44, 20, 1) + ball(330, 44, 20, 1) + big(70, 100, '1 C', RED, 26) + big(330, 100, '1 C', RED, 26) + span(96, 304, 44, INK) + big(200, 32, '1 m', INK, 25) + big(200, 100, 'F = 9·10⁹ N', RED, 28), 118);
  var figWater = card(tile(20, 10, 170, 90, '#fff') + ball(70, 55, 15, 1) + ball(140, 55, 15, -1) + tile(210, 10, 170, 90, '#bae6fd') + ball(260, 55, 15, 1) + ball(330, 55, 15, -1) + [[284, 34], [306, 34], [284, 76], [306, 76], [295, 55]].map(function (p) { return '<ellipse cx="' + p[0] + '" cy="' + p[1] + '" rx="8" ry="5" fill="#0284c7"/>'; }).join('') + lab(105, 134, 'không khí: F', 'air: F') + lab(295, 134, 'nước: F/80', 'water: F/80', BLUE), 170);
  var figUnit = card(tile(20, 14, 164, 50, '#dbeafe') + big(102, 48, '1 µC', BLUE, 27) + big(204, 48, '=', INK, 28) + tile(222, 14, 164, 50, '#dbeafe') + big(304, 48, '10⁻⁶ C', BLUE, 27) + lab(200, 98, 'bóng cọ tóc: dưới 1 µC', 'a rubbed balloon: under 1 µC'), 134);

  /* learning part 3 */
  var figGrav = card(ball(60, 48, 18, 1) + ball(130, 48, 10, -1) + go(118, 86, 72, 86, RED) + lab(276, 34, 'lực điện thắng', 'electric force wins', RED) + big(270, 96, '≈ 10³⁹ ×', INK, 28), 110);
  var figAtom = card('<circle cx="90" cy="60" r="46" fill="none" stroke="#94a3b8" stroke-width="3" stroke-dasharray="7 6"/>' + ball(90, 60, 16, 1) + ball(136, 60, 10, -1) + tile(230, 74, 150, 20, '#d6a36a') + path('M250,58 q50,-34 110,0 v12 H250 Z', INK, 4) + lab(100, 138, 'giữ nguyên tử', 'holds atoms', RED) + lab(305, 138, 'đỡ bàn tay', 'holds you up', INK), 174);

  /* questions */
  var figC1 = card(ball(130, 50, 15, 1) + ball(260, 50, 34, 1) + big(130, 116, '+4', RED, 27) + big(260, 116, '+9', RED, 27) + big(60, 60, '?', INK, 32) + big(340, 60, '?', INK, 32), 130);
  function cup(x, c, w) { return '<path d="M' + (x - 50) + ',30 V110 H' + (x + 50) + ' V30 Z" fill="' + c + '"/>' + path('M' + (x - 50) + ',10 V110 H' + (x + 50) + ' V10', INK, 4) + w; }
  var figC2 = card(cup(110, '#bae6fd', ball(80, 52, 8, 1) + ball(134, 60, 8, -1) + ball(100, 88, 8, -1) + ball(142, 92, 8, 1)) + cup(290, '#fde68a', [0, 1, 2, 3].map(function (i) { return ball(266 + i * 16, 100, 8, i % 2 ? -1 : 1); }).join('')) + lab(110, 142, 'nước', 'water', BLUE) + lab(290, 142, 'dầu ăn', 'cooking oil', ORANGE), 178);
  var figP1 = card(ball(60, 40, 16, 1) + ball(130, 40, 16, 1) + span(60, 130, 74, INK) + big(95, 106, 'r', INK, 27) + ball(200, 40, 16, 1) + ball(360, 40, 16, 1) + span(200, 360, 74, INK) + big(280, 106, '3r', RED, 27), 120);
  var figP2 = card(ball(60, 48, 18, 1) + ball(130, 48, 18, -1) + go(166, 48, 224, 48, INK) + ball(270, 48, 18, -1) + ball(340, 48, 18, 1) + lab(95, 108, 'lúc đầu', 'before') + lab(305, 108, 'lúc sau', 'after'), 144);
  var figP3 = card('<rect x="270" y="4" width="70" height="124" fill="#e2e8f0" stroke="' + INK + '" stroke-width="3"/>' + '<ellipse cx="206" cy="62" rx="58" ry="46" fill="#f9a8d4" stroke="' + INK + '" stroke-width="3"/>' + [40, 62, 84].map(function (y) { return ball(242, y, 9, -1); }).join('') + big(305, 74, '?', INK, 34) + lab(118, 150, 'bóng nhiễm điện', 'charged balloon', RED) + lab(305, 150, 'tường', 'wall'), 186);
  var figP4 = card(ball(80, 44, 18, 1) + ball(320, 44, 18, 1) + big(80, 100, '5 µC', RED, 26) + big(320, 100, '6 µC', RED, 26) + span(104, 296, 44, INK) + big(200, 32, 'r', INK, 27) + big(200, 100, 'F = ?', GREEN, 27), 116);
  var figP5 = card([['A', 1, 1], ['B', 6, 1], ['C', 12, 2], ['D', 2, 1]].map(function (r, i) { var x = 8 + i * 97; return tile(x, 10, 93, 76, '#f8fafc') + big(x + 46.5, 40, r[1], RED, 28) + big(x + 46.5, 74, 'r = ' + r[2], INK, 24) + big(x + 46.5, 116, r[0], INK, 26); }).join(''), 130);
  var figP6 = card(ball(60, 40, 16, 1) + ball(110, 40, 16, 1) + big(84, 92, '36 N', RED, 27) + go(150, 40, 200, 40, INK) + ball(230, 40, 16, 1) + ball(376, 40, 16, 1) + big(303, 92, '? N', RED, 27), 108);
  var figA1 = card(tile(30, 24, 190, 62, '#e2e8f0') + tile(224, 40, 50, 46, '#fca5a5') + '<circle cx="80" cy="96" r="14" fill="#1e293b"/><circle cx="170" cy="96" r="14" fill="#1e293b"/><circle cx="250" cy="96" r="14" fill="#1e293b"/>' + ball(70, 44, 9, 1) + ball(110, 44, 9, 1) + ball(150, 44, 9, 1) + path('M274,64 H330 V112', '#ca8a04', 5) + path('M306,114 H354 M316,122 H344', INK, 4) + big(376, 80, '?', RED, 32), 134);
  var figA2 = card(tile(30, 20, 130, 60, '#e2e8f0') + [50, 74, 98, 122, 142].map(function (x, i) { return '<circle cx="' + x + '" cy="' + (i % 2 ? 44 : 58) + '" r="6" fill="#0f172a"/>'; }).join('') + path('M240,20 h26 v22 h-26 z M266,31 H290', INK, 4) + [[304, 24], [308, 38], [322, 18], [326, 32], [324, 48]].map(function (p) { return '<circle cx="' + p[0] + '" cy="' + p[1] + '" r="4" fill="#dc2626"/>'; }).join('') + path('M352,10 V82', '#475569', 10) + lab(102, 116, 'máy photocopy', 'photocopier') + lab(300, 116, 'phun sơn', 'spray paint', RED), 152);
  var figA3 = card(tile(60, 6, 70, 18, '#94a3b8') + path('M118,24 V40 Q120,74 176,128', '#0ea5e9', 9) + path('M118,46 V128', '#94a3b8', 3) + tile(216, 40, 130, 22, '#1e293b') + [226, 246, 266, 286, 306, 326].map(function (x) { return path('M' + x + ',62 V84', '#1e293b', 5); }).join('') + ball(240, 26, 8, -1) + ball(280, 26, 8, -1) + ball(320, 26, 8, -1) + lab(280, 116, 'lược chải tóc', 'a comb just used'), 152);
  var figSummary = card(ball(80, 50, 22, 1) + ball(200, 50, 22, -1) + go(106, 50, 134, 50, RED) + go(174, 50, 146, 50, RED) + big(304, 46, 'F ~ q₁q₂', RED, 26) + big(304, 84, 'F ~ 1/r²', BLUE, 26), 104);
  function mc(id, kind, prompt, options, explain, figure) {   // options: [text, feedback, true for the right one]
    var o = { id: id, type: 'mcq', kind: kind, prompt: prompt, options: options.map(function (x) { var r = { text: x[0], feedback: x[1] }; if (x[2]) r.correct = true; return r; }), explain: explain };
    if (figure) o.figure = figure;
    return o;
  }

  KL.registerLesson({
    id: 'p11-coulomb',
    version: 1,
    minutes: 40,
    summary: q('Con đoán lực giữa hai điện tích đổi thế nào khi đổi điện tích, khoảng cách, môi trường, rồi tính bằng định luật Coulomb.', 'Predict how the force between two charges changes with charge, distance and medium, then work it out with Coulomb’s law.'),
    terms: [q('điện tích điểm', 'point charge'), q('định luật Coulomb', 'Coulomb’s law'), q('hằng số điện môi', 'dielectric constant'), q('culông', 'coulomb')],
    videos: [
      { kind: 'video', lang: 'vi', source: 'Thầy Nguyễn Chí Sơn', verified: '2026-12-27', title: q('Vật lí 11, Bài 16: Lực tương tác giữa hai điện tích', 'Grade 11 physics: the force between two charges (Vietnamese)'), url: 'https://www.youtube.com/watch?v=FXgtqGWeXiE' },
      { kind: 'video', lang: 'en', source: 'uclaphysicsvideo', verified: '2026-12-27', title: q('Định luật Coulomb (tiếng Anh)', 'Coulomb’s Law'), url: 'https://www.youtube.com/watch?v=B5LVoU_a08c' }
    ],
    steps: {
      hook: {
        scenario: q('Năm 1785, Coulomb treo một que ngang bằng sợi dây rất mảnh, đầu que có quả cầu nhiễm điện. Đưa quả cùng dấu lại gần thì que quay, làm dây xoắn. Dây xoắn càng nhiều, lực càng lớn.', 'In 1785 Coulomb hung a rod on a very thin wire, with a charged ball at its end. Bring a like charge near and the rod turns, twisting the wire. The more twist, the greater the force.'),
        prompt: q('Đưa hai quả lại gần, chỉ còn một nửa khoảng cách. Lực đẩy thế nào?', 'Bring the balls to half the distance. What happens to the push?'),
        figure: { svg: figHook, alt: q('Que ngang treo bằng dây mảnh, hai quả cầu dương đẩy nhau.', 'A rod on a thin wire; two positive balls push apart.') },
        options: [
          { text: q('Mạnh gấp đôi', 'Twice as strong') },
          { text: q('Mạnh gấp bốn', 'Four times as strong') },
          { text: q('Không đổi', 'No change') }
        ],
        answer: 1,
        reveal: q('Dây xoắn gấp bốn chứ không phải gấp đôi. Coulomb thử nhiều lần và thấy lực đi theo bình phương khoảng cách, giống hệt lực hấp dẫn của Newton. Chỉ khác là lực điện vừa biết hút vừa biết đẩy, và mạnh hơn rất nhiều.', 'The twist is four times larger, not twice. Coulomb tried again and again and found that the force follows the square of the distance, just like Newton’s gravity. The difference: electric force can both pull and push, and it is far stronger.')
      },
      explore: {
        intro: q('Con đoán trước, kết quả hiện sau. Mỗi câu chỉ tính lần đoán đầu.', 'Guess first, then see the result. Only the first guess of each case counts.'),
        widget: 'p11-coulomb/force-lab',
        tasks: [
          { id: 'p11co-t1', auto: true, text: q('Mở Lực đổi thế nào? Đoán đúng ngay lần đầu ở 4 câu.', 'Open How does the force change? Get 4 cases right on the first guess.') },
          { id: 'p11co-t2', auto: true, text: q('Mở Hút hay đẩy? Đoán đúng ngay lần đầu ở 4 câu.', 'Open Pull or push? Get 4 cases right on the first guess.') },
          { id: 'p11co-t3', auto: false, text: q('Tự trả lời rồi đánh dấu: hôm nào trời hanh, con bị điện giật nhẹ ở đâu?', 'Answer for yourself, then tick: on dry days, where do you get small electric shocks?') }
        ]
      },
      why: {
        blocks: [
          {
            type: 'chain',
            title: q('Lực phụ thuộc vào gì?', 'What does the force depend on?'),
            items: [
              { svg: figMore, alt: q('Một điện tích gấp đôi thì lực gấp đôi.', 'Double one charge and the force doubles.'), text: q('Tăng một điện tích bao nhiêu lần, lực tăng bấy nhiêu lần. Vậy lực đi theo tích q₁·q₂.', 'Make one charge so many times larger and the force grows as many times. So force follows the product q₁·q₂.') },
              { svg: figFar, alt: q('Khoảng cách gấp đôi thì lực còn một phần tư.', 'Double the distance and a quarter of the force is left.'), text: q('Khoảng cách r thì khác: phải bình phương. Xa gấp đôi, lực chỉ còn một phần tư.', 'Distance r is different: it gets squared. Twice as far leaves only a quarter of the force.') },
              { svg: figLaw, alt: q('Công thức F = k·|q₁q₂|/r².', 'The formula F = k·|q₁q₂|/r².'), text: q('Gộp lại thành **định luật Coulomb**: F = k·|q₁q₂|/r². Nó đúng cho **điện tích điểm**, tức vật nhỏ so với r.', 'Together they make **Coulomb’s law**: F = k·|q₁q₂|/r². It holds for **point charges**, objects small compared with r.') }
            ]
          },
          { type: 'check', question: mc('p11co-c1', 'predict',
            q('Quả nhỏ mang điện tích +4, quả lớn mang +9, cùng đơn vị. Quả nào chịu lực đẩy lớn hơn?', 'A small ball carries +4 and a large ball +9, in the same unit. Which one feels the larger push?'),
            [
              [q('Quả nhỏ, vì nó yếu hơn', 'The small one, as it is weaker'), q('Tích q₁·q₂ có đổi khi con nhìn từ quả kia không?', 'Does q₁·q₂ change when you look from the other ball?')],
              [q('Hai quả chịu lực bằng nhau', 'Both feel the same push'), q('Một lực, hai phía: đó là định luật III Newton.', 'One push, two sides: that is Newton’s third law.'), true],
              [q('Quả lớn, vì nó có nhiều điện tích hơn', 'The large one, as it has more charge'), q('Trong công thức, hai điện tích có vai trò khác nhau không?', 'In the formula, do the two charges play different parts?')],
              [q('Không quả nào chịu lực cả', 'Neither feels any push'), q('Hai điện tích này cùng dấu hay trái dấu?', 'Are these charges alike or opposite?')]
            ],
            q('Lực bằng nhau, nhưng quả nhẹ hơn sẽ văng đi nhanh hơn.', 'The pushes are equal, but the lighter ball flies off faster.'),
            { svg: figC1, alt: q('Quả nhỏ mang +4 cạnh quả lớn mang +9.', 'A small ball of +4 beside a large one of +9.') }) },
          {
            type: 'chain',
            title: q('Điện tích lớn cỡ nào?', 'How big are real charges?'),
            items: [
              { svg: figBig, alt: q('Hai điện tích 1 C cách nhau 1 m đẩy nhau 9·10⁹ N.', 'Two charges of 1 C, 1 m apart, push with 9·10⁹ N.'), text: q('Trong chân không k = 9·10⁹ N·m²/C². Hai điện tích 1 C cách nhau 1 m đẩy nhau chín tỉ niutơn!', 'In a vacuum k = 9·10⁹ N·m²/C². Two charges of 1 C, 1 m apart, push with nine billion newtons!') },
              { svg: figUnit, alt: q('1 µC bằng 10⁻⁶ C.', '1 µC is 10⁻⁶ C.'), text: q('Vì **culông** quá lớn, người ta hay dùng µC, bằng một phần triệu. Quả bóng bay cọ tóc còn chưa tới 1 µC.', 'A **coulomb** is so big that people use µC, a millionth of it. A balloon rubbed on hair has less than 1 µC.') },
              { svg: figWater, alt: q('Trong nước lực yếu hơn 80 lần so với không khí.', 'In water the force is 80 times weaker than in air.'), text: q('Trong chất cách điện, lực yếu đi ε lần. Số ε là **hằng số điện môi**: không khí gần 1, nước khoảng 80.', 'Inside an insulator the force is ε times weaker. This ε is the **dielectric constant**: near 1 for air, about 80 for water.') }
            ]
          },
          { type: 'check', question: mc('p11co-c2', 'explain',
            q('Muối ăn gồm ion dương và ion âm hút nhau. Vì sao muối tan ngay trong nước mà nằm trơ trong dầu ăn?', 'Table salt is made of positive and negative ions pulling together. Why does it dissolve in water but just sit in cooking oil?'),
            [
              [q('Vì nước nặng hơn dầu nên ép vỡ hạt muối', 'Because water is heavier and crushes the grains'), q('Để hạt muối dưới đáy cốc dầu thật sâu thì có tan không?', 'Would a grain dissolve under very deep oil?')],
              [q('Vì dầu không thấm vào muối', 'Because oil cannot wet salt'), q('Dầu có làm ướt hạt muối không?', 'Does oil coat the grains?')],
              [q('Vì trong nước, các ion hút nhau rất yếu', 'Because in water the ions pull only weakly'), q('ε của nước lớn, của dầu chỉ khoảng ba.', 'Water has a large ε; oil has only about three.'), true],
              [q('Vì nước làm các ion mất hết điện tích của chúng', 'Because water takes away all the charge of the ions'), q('Nước muối dẫn điện được. Vậy ion còn điện tích không?', 'Salt water conducts. So do the ions still have charge?')]
            ],
            q('Nhờ vậy nước chở được muối khoáng đi khắp cơ thể con và khắp thân cây.', 'That is how water carries minerals all through your body and up through plants.'),
            { svg: figC2, alt: q('Ion tan rời trong nước, còn xếp khối trong dầu.', 'Ions spread out in water but stay packed in oil.') }) },
          {
            type: 'chain',
            title: q('Lực điện giữ thế giới lại', 'Electric force holds the world together'),
            items: [
              { svg: figGrav, alt: q('Lực điện giữa proton và electron lớn hơn lực hấp dẫn 10³⁹ lần.', 'Between proton and electron, electric force beats gravity 10³⁹ times.'), text: q('Giữa proton và electron, lực điện mạnh hơn lực hấp dẫn chừng 10³⁹ lần: số 1 kèm 39 số không.', 'Between a proton and an electron, electric force beats gravity some 10³⁹ times: a 1 followed by 39 zeros.') },
              { svg: figAtom, alt: q('Lực điện giữ electron quanh hạt nhân và đỡ bàn tay trên mặt bàn.', 'Electric force keeps electrons round the nucleus and a hand on a table.'), text: q('Nó giữ electron quanh hạt nhân. Nó cũng là thứ đỡ tay con khi chống xuống bàn.', 'It keeps electrons round the nucleus. It is also what holds your hand up when you lean on a table.') }
            ]
          },
          { type: 'callout', kind: 'tip', text: q('Trước khi thay số: đổi µC ra C, đổi cm ra m. Tính độ lớn trước, xét hút hay đẩy sau.', 'Before you put numbers in: turn µC into C and cm into m. Find the size first, then decide pull or push.') }
        ]
      },
      summary: {
        figure: { svg: figSummary, alt: q('Lực đi theo tích điện tích và nghịch với bình phương khoảng cách.', 'Force follows the product of charges and the inverse square of distance.') },
        keyPoints: [
          { svg: figLaw, alt: q('Định luật Coulomb.', 'Coulomb’s law.'), text: q('F = k·|q₁q₂|/r², với k = 9·10⁹.', 'F = k·|q₁q₂|/r², with k = 9·10⁹.') },
          { svg: figFar, alt: q('Xa gấp đôi, lực còn một phần tư.', 'Twice as far, a quarter of the force.'), text: q('Khoảng cách phải bình phương.', 'Distance must be squared.') },
          { svg: figWater, alt: q('Điện môi.', 'Dielectrics.'), text: q('Trong điện môi, lực yếu đi ε lần.', 'In a dielectric the force is ε times weaker.') }
        ],
        links: [
          { lesson: 'p8-charges', note: q('Cùng dấu đẩy, khác dấu hút: giờ con tính được lực ấy mạnh bao nhiêu.', 'Like charges push, unlike ones pull: now you can work out how hard.') },
          { lesson: 'p11-oscillation', note: q('Lực kéo về quyết định vật dao động ra sao; lực điện cũng tuân theo F = ma.', 'A restoring force shapes an oscillation; electric force obeys F = ma too.') }
        ]
      },
      practice: {
        questions: [
          mc('p11co-p1', 'find-error',
            q('Hoa viết: “Khoảng cách tăng ba lần nên lực giảm ba lần.” Hoa sai ở đâu?', 'Hoa writes: “The distance is three times larger, so the force is three times smaller.” Where is the mistake?'),
            [
              [q('Lực phải tăng ba lần', 'The force should be three times larger'), q('Ra xa nhau thì lực mạnh lên hay yếu đi?', 'Does moving apart make the force stronger or weaker?')],
              [q('Khoảng cách không liên quan', 'Distance has nothing to do with it'), q('Lược để cách giấy một mét có hút được không?', 'Can a comb pull paper from a metre away?')],
              [q('Phải biết hai điện tích cùng dấu hay khác dấu đã', 'You must know first whether the signs are alike'), q('Dấu quyết định độ lớn hay quyết định chiều của lực?', 'Do signs decide the size of the force or its direction?')],
              [q('Quên bình phương: phải giảm chín lần', 'The square is missing: it falls nine times'), q('Ba lần khoảng cách, bình phương lên thành chín.', 'Three times the distance, squared, gives nine.'), true]
            ],
            q('Ánh sáng đèn, tiếng nói và lực hấp dẫn cũng yếu dần theo bình phương khoảng cách.', 'Lamp light, a voice and gravity fade with the square of distance too.'),
            { svg: figP1, alt: q('Hai cặp điện tích: cách nhau r và 3r.', 'Two pairs of charges: r and 3r apart.') }),
          mc('p11co-p2', 'what-if',
            q('Một quả dương và một quả âm đang hút nhau. Đổi dấu cả hai quả cùng lúc, giữ nguyên độ lớn. Lực thế nào?', 'A positive and a negative ball pull together. Flip both signs at once and keep the sizes. What happens to the force?'),
            [
              [q('Chuyển thành đẩy', 'It turns into a push'), q('Sau khi đổi, hai dấu giống nhau hay khác nhau?', 'After the flip, are the signs alike or different?')],
              [q('Biến mất', 'It vanishes'), q('Hai quả có còn điện tích không?', 'Do the balls still have charge?')],
              [q('Vẫn hút, mạnh như trước', 'Still a pull, just as strong'), q('Vẫn một âm một dương, tích không đổi.', 'Still one negative and one positive; the product is the same.'), true],
              [q('Vẫn hút nhưng mạnh gấp đôi', 'Still a pull but twice as strong'), q('Độ lớn điện tích có tăng không?', 'Have the charges grown?')]
            ],
            q('Trong công thức có dấu giá trị tuyệt đối vì độ lớn của lực không quan tâm tới dấu.', 'The formula has absolute value bars because the size of the force ignores signs.'),
            { svg: figP2, alt: q('Cặp dương âm đổi thành cặp âm dương.', 'A plus-minus pair becomes a minus-plus pair.') }),
          mc('p11co-p3', 'explain',
            q('Cọ bóng bay vào áo len rồi áp lên tường, bóng dính lại. Tường không hề nhiễm điện. Vì sao bóng dính?', 'Rub a balloon on a sweater and press it to a wall: it sticks. The wall is not charged at all. Why does it stick?'),
            [
              [q('Vì bóng truyền điện làm tường nhiễm cùng dấu', 'Because the balloon gives the wall the same charge'), q('Nếu cùng dấu thì chúng hút hay đẩy?', 'With like charges, would they pull or push?')],
              [q('Vì điện tích trong tường xê dịch chút ít', 'Because charges in the wall shift slightly'), q('Phần trái dấu nhích lại gần, nên lực hút thắng lực đẩy.', 'The opposite ones move nearer, so the pull beats the push.'), true],
              [q('Vì cao su dính sẵn keo', 'Because the rubber is already sticky'), q('Bóng chưa cọ có dính tường không?', 'Does an unrubbed balloon stick?')],
              [q('Vì không khí ép bóng vào tường mạnh hơn khi bóng ấm lên', 'Because air presses harder on the balloon when it is warm'), q('Hơ ấm bóng mà không cọ thì có dính không?', 'Warm a balloon without rubbing. Does it stick?')]
            ],
            q('Trời ẩm thì bóng mau rơi: lớp nước mỏng trên mặt bóng dẫn điện tích đi mất.', 'On damp days it soon falls: a thin film of water leads the charge away.'),
            { svg: figP3, alt: q('Quả bóng nhiễm điện âm áp vào bức tường.', 'A negatively charged balloon pressed to a wall.') }),
          {
            id: 'p11co-p4', type: 'numeric', kind: 'compute',
            prompt: q('Trong không khí, hai điện tích q₁ = 5 µC và q₂ = 6 µC đặt cách nhau 0,3 m. Chúng đẩy nhau bao nhiêu niutơn?', 'In air, two charges q₁ = 5 µC and q₂ = 6 µC are placed 0.3 m apart. With how many newtons do they push?'),
            figure: { svg: figP4, alt: q('Hai điện tích 5 µC và 6 µC cách nhau 0,3 m.', 'Charges of 5 µC and 6 µC, 0.3 m apart.') },
            answer: 3, tolerance: 0, unit: q('N', 'N'),
            commonErrors: [
              { value: 0.9, feedback: q('Con chưa bình phương khoảng cách.', 'You did not square the distance.') },
              { value: 0.27, feedback: q('Con chưa chia cho r².', 'You did not divide by r².') }
            ],
            wrongFeedback: q('Đổi µC ra C trước: nhân với 10⁻⁶. Rồi dùng F = k·|q₁q₂|/r².', 'Turn µC into C first: multiply by 10⁻⁶. Then use F = k·|q₁q₂|/r².'),
            hint: q('q₁q₂ = 30·10⁻¹², còn r² = 0,09.', 'q₁q₂ = 30·10⁻¹², and r² = 0.09.'),
            explain: q('9·10⁹ × 30·10⁻¹² = 0,27. Chia cho 0,09 được 3 N, bằng sức nặng của ba quả táo.', '9·10⁹ × 30·10⁻¹² = 0.27. Divide by 0.09 to get 3 N, the weight of three apples.')
          },
          {
            id: 'p11co-p5', type: 'order', kind: 'predict',
            prompt: q('Mỗi thẻ ghi tích hai điện tích (số đỏ) và khoảng cách r, cùng đơn vị. Xếp từ lực yếu nhất đến mạnh nhất.', 'Each card gives the product of two charges (red) and their distance r, in the same units. Order them from weakest force to strongest.'),
            figure: { svg: figP5, alt: q('A: 1, r = 1. B: 6, r = 1. C: 12, r = 2. D: 2, r = 1.', 'A: 1, r = 1. B: 6, r = 1. C: 12, r = 2. D: 2, r = 1.') },
            items: [
              { text: q('Cặp A', 'Pair A') },
              { text: q('Cặp D', 'Pair D') },
              { text: q('Cặp C', 'Pair C') },
              { text: q('Cặp B', 'Pair B') }
            ],
            wrongFeedback: q('Lấy số đỏ chia cho bình phương của r ở từng thẻ.', 'On each card, divide the red number by r squared.'),
            hint: q('Thẻ C: chia cho hai lần hai.', 'Card C: divide by two times two.'),
            explain: q('Cặp C có tích lớn nhất, nhưng 12 chia 4 chỉ còn 3 nên vẫn thua cặp B.', 'Pair C has the largest product, but 12 divided by 4 is only 3, so it still loses to pair B.')
          },
          mc('p11co-p6', 'compute',
            q('Hai điện tích đang đẩy nhau 36 N. Kéo chúng ra xa gấp ba. Lực còn bao nhiêu?', 'Two charges push with 36 N. Pull them three times further apart. What force is left?'),
            [
              [q('4 N', '4 N'), q('36 chia cho 3².', '36 divided by 3².'), true],
              [q('12 N', '12 N'), q('Con chia một lần cho 3. Khoảng cách có mũ mấy?', 'You divided by 3 once. What power does distance have?')],
              [q('108 N', '108 N'), q('Ra xa thì lực có tăng được không?', 'Can the force grow as they move apart?')],
              [q('36 N', '36 N'), q('Khoảng cách đổi thì lực có đứng yên không?', 'Does the force stay when distance changes?')]
            ],
            q('Muốn lực trở lại 36 N ở khoảng cách mới, phải tăng tích hai điện tích lên chín lần.', 'To get 36 N back at the new distance, the product of charges must grow nine times.'),
            { svg: figP6, alt: q('Hai điện tích đẩy nhau 36 N, rồi được kéo ra xa.', 'Two charges push with 36 N, then are pulled apart.') })
        ]
      },
      apply: {
        intro: q('Máy photocopy, xe bồn chở xăng, vòi nước và chiếc lược: lực điện ở khắp nơi.', 'Photocopiers, fuel trucks, a tap and a comb: electric force is everywhere.'),
        questions: [
          mc('p11co-a1', 'real-world',
            q('Xe bồn chạy đường xa, xăng cọ vào thành bồn. Trước khi bơm xăng ra, thợ luôn kẹp một dây đồng từ bồn xuống cọc đất. Để làm gì?', 'A fuel truck drives far, with petrol rubbing on the tank. Before unloading, workers always clip a copper wire from tank to a ground rod. What for?'),
            [
              [q('Cho điện tích chảy hết xuống đất', 'To let the charge drain to earth'), q('Không còn điện tích thì không có tia lửa gây cháy.', 'No charge left, no spark to start a fire.'), true],
              [q('Giữ cho xe khỏi trôi khi đang bơm', 'To stop the truck rolling while it pumps'), q('Một sợi dây đồng mảnh có giữ được xe không?', 'Could a thin copper wire hold a truck?')],
              [q('Lấy điện để chạy máy bơm', 'To get power for the pump'), q('Đất có cấp điện cho máy bơm được không?', 'Can the ground power a pump?')],
              [q('Làm mát bồn xăng', 'To cool the tank'), q('Dây kẹp nhỏ thế thì truyền được bao nhiêu nhiệt?', 'How much heat can such a small clip carry?')]
            ],
            q('Ở trạm xăng, chạm tay vào kim loại của xe trước khi cầm vòi bơm cũng là để xả điện tích.', 'At a petrol station, touching bare metal on the car before taking the nozzle drains your charge too.'),
            { svg: figA1, alt: q('Xe bồn có điện tích, một dây nối xuống đất.', 'A charged fuel truck with a wire to the ground.') }),
          mc('p11co-a2', 'connect',
            q('Máy photocopy rải bột mực lên trống. Súng sơn tĩnh điện phun bụi sơn vào khung xe. Hai việc dùng chung ý tưởng nào?', 'A photocopier spreads ink powder on a drum. An electrostatic gun sprays paint dust at a car frame. What idea do they share?'),
            [
              [q('Bột rơi xuống nhờ sức nặng', 'The powder falls because of its weight'), q('Mặt dưới của khung xe có dính sơn không?', 'Does the underside of the frame get paint?')],
              [q('Bột được nam châm hút', 'Magnets pull the powder'), q('Bụi sơn có phải là sắt không?', 'Is paint dust made of iron?')],
              [q('Bột ướt nên bám vào bề mặt nào cũng dính được', 'The powder is wet, so it sticks to any surface'), q('Mực và sơn này là bột khô. Vậy cái gì kéo chúng?', 'This ink and paint are dry. So what pulls them?')],
              [q('Hạt nhiễm điện bị vật trái dấu hút', 'Opposite charges pull the grains in'), q('Hạt tự bay tới và bám đều, ít rơi vãi.', 'The grains fly over and coat evenly, with little waste.'), true]
            ],
            q('Các hạt sơn cùng dấu còn đẩy nhau, nên chúng toả đều chứ không vón cục.', 'The paint grains, being alike, also push each other apart, so they spread evenly and do not clump.'),
            { svg: figA2, alt: q('Bột mực trong máy photocopy và súng phun sơn vào tấm kim loại.', 'Ink powder in a photocopier and a gun spraying a metal sheet.') }),
          {
            id: 'p11co-a3', type: 'open', kind: 'explain',
            prompt: q('Đưa chiếc lược vừa chải tóc lại gần tia nước mảnh, tia nước cong về phía lược. Nước đâu có nhiễm điện! Con giải thích.', 'Hold a comb just used on dry hair near a thin stream of water, and the stream bends towards it. Yet the water is not charged! Explain.'),
            figure: { svg: figA3, alt: q('Tia nước cong về phía chiếc lược nhiễm điện âm.', 'A stream of water bends towards a negatively charged comb.') },
            points: [
              q('Lược nhiễm điện sau khi chải tóc khô.', 'The comb is charged after combing dry hair.'),
              q('Phân tử nước có một đầu dương, một đầu âm và quay theo lược.', 'Water molecules have a plus end and a minus end and turn to the comb.'),
              q('Đầu trái dấu ở gần hơn nên lực hút thắng lực đẩy.', 'The opposite end is nearer, so the pull beats the push.')
            ],
            model: q('Lược mang điện âm. Phân tử nước có một đầu hơi dương, một đầu hơi âm. Gần lược, chúng quay đầu dương về phía lược. Đầu dương ở gần nên bị hút mạnh, đầu âm ở xa nên bị đẩy yếu hơn. Cộng lại, tia nước bị kéo cong về phía lược.', 'The comb is negative. A water molecule has a slightly positive end and a slightly negative one. Near the comb it turns its positive end to it. That end is close, so it is pulled hard; the other is further, so it is pushed less. In sum the stream bends to the comb.'),
            explain: q('Đổi lược âm thành thanh thuỷ tinh dương, tia nước vẫn cong về phía thanh: phân tử chỉ việc quay đầu lại.', 'Use a positive glass rod instead and the stream still bends to it: the molecules just turn round.')
          }
        ],
        mission: q('Vặn vòi cho nước chảy thành tia mảnh như chiếc đũa. Chải tóc khô vài chục lần rồi đưa lược lại gần. Thử ở khoảng cách một, hai, ba đốt ngón tay và so độ cong.', 'Run a tap as thin as a chopstick. Comb dry hair a few dozen times and bring the comb near. Try one, two and three finger joints away and compare the bend.')
      },
      review: {
        cards: [
          { id: 'p11co-r1', front: q('Định luật Coulomb viết thế nào?', 'How is Coulomb’s law written?'), back: q('F = k·|q₁q₂|/r², với k = 9·10⁹ N·m²/C².', 'F = k·|q₁q₂|/r², with k = 9·10⁹ N·m²/C².') },
          { id: 'p11co-r2', front: q('Xa gấp ba thì lực đổi thế nào?', 'Three times as far: what happens to the force?'), back: q('Giảm chín lần, vì khoảng cách được bình phương.', 'It falls nine times, because distance is squared.') },
          { id: 'p11co-r3', front: q('Hằng số điện môi cho biết gì?', 'What does the dielectric constant tell you?'), back: q('Lực điện trong chất đó yếu hơn trong chân không bao nhiêu lần.', 'How many times weaker the electric force is there than in a vacuum.') },
          { id: 'p11co-r4', front: q('Vì sao vật trung hoà vẫn bị hút?', 'Why is a neutral object still pulled?'), back: q('Điện tích bên trong xê dịch, phần trái dấu nằm gần hơn nên bị hút mạnh hơn.', 'Its charges shift; the opposite ones lie nearer and are pulled harder.') },
          { id: 'p11co-r5', front: q('1 µC là bao nhiêu culông?', 'How many coulombs is 1 µC?'), back: q('10⁻⁶ C, một phần triệu culông.', '10⁻⁶ C, a millionth of a coulomb.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
