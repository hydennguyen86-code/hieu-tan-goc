/* Lesson: p10-moment — Moment lực, quy tắc moment, ngẫu lực và hai điều kiện cân bằng (Vật lí 10, Chương III, Bài 21). */
/* Kiến thức chuẩn của chương trình Vật lí 10; mọi số liệu, tên người, tình huống là giả sử, tự đặt. Không chép câu chữ hay bài tập của sách.
 * Không dùng câu sinh theo tham số (hình phải vẽ theo từng tình huống). Không dùng PhET. Hình vẽ từ số liệu, test đo lại từ SVG.
 * Video: tên và link lấy từ YouTube ngày 2026-12-27, chưa ai xem hết. */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card, M = KL.widgets['p10-moment/turn-lab'].model, D = M.draw, num = M.num;
  var path = D.path, dot = D.dot, r1 = D.r1;
  var INK = '#0f172a', RED = '#dc2626', BLUE = '#1d4ed8', GREEN = '#15803d', ORANGE = '#b45309', GREY = '#94a3b8';
  function nb(s) { return s.replace(/(\d) (kN|N|km\/h|m\/s²|m\/s|km|cm|kg|m|s|giây|seconds?)(?![a-zà-ỹ\/])/g, '$1\u00a0$2'); }
  function q(vi, en) { return { vi: nb(vi), en: nb(en) }; }
  function lab(x, y, vi, en, fill, anchor) { return S.t(x, y, nb(vi), nb(en), { size: 22, weight: 700, fill: fill || INK, anchor: anchor }); }
  function same(x, y, s, fill, size) { return S.t(x, y, nb(s), nb(s), { size: size || 22, weight: 800, fill: fill || INK }); }
  function go(x1, y1, x2, y2, c, w) { return S.arrow(x1, y1, x2, y2, c || BLUE, w || 6); }
  function ground(y, c) { return path('M12,' + y + ' H388', c || GREY, 4); }
  function person(x, y, c) { return dot(x, y - 40, 8, '#f2c79b') + path('M' + x + ',' + (y - 30) + ' V' + (y - 14), c, 10, ' stroke-linecap="round"') + path('M' + (x - 6) + ',' + y + ' L' + x + ',' + (y - 13) + ' L' + (x + 6) + ',' + y, INK, 4, ' stroke-linejoin="round"'); }

  var DASH = ' stroke-dasharray="6 5"';
  function box(x, y, w, h, c) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="5" fill="' + (c || '#fdba74') + '" stroke="' + INK + '" stroke-width="2.5"/>'; }
  /** Forces on a rod, drawn by the widget; loads are [mark, newtons]. */
  function rodPic(fs) { return '<g class="rod" data-m="' + fs.reduce(function (t, f) { return t + f[0] * f[1]; }, 0) + '">' + M.rod(fs, 0) + M.pivot() + '</g>' + fs.map(function (f) { return same(200 + f[0] * M.STEP, 92 - f[1] * 1.1, f[1] + ' N', '#1d4ed8'); }).join(''); }
  function spanner(x, y, len) { return '<rect x="' + (x - 18) + '" y="' + (y - 16) + '" width="' + (len + 30) + '" height="32" rx="14" fill="#cbd5e1" stroke="' + INK + '" stroke-width="2.5"/>' + dot(x, y, 8, INK); }
  function door(y) { return box(60, y - 7, 270, 14, '#d6a26a') + dot(60, y, 10, INK); }
  function wheel(x, y, r) { return '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="none" stroke="' + INK + '" stroke-width="8"/>' + path('M' + (x - r) + ',' + y + ' H' + (x + r), INK, 5) + dot(x, y, 8, INK); }

  var figHook = card(door(110) + go(100, 40, 100, 98, RED) + go(310, 40, 310, 98, GREEN) + same(140, 60, '?', RED, 32) + lab(74, 146, 'bản lề', 'hinge') + lab(300, 146, 'tay nắm', 'handle'), 178);

  /* learning part 1: moment of one force */
  var figDoor = card(door(110) + go(110, 50, 110, 98, BLUE) + go(300, 50, 300, 98, BLUE) + lab(110, 22, 'khó quay', 'hard to turn', RED) + lab(300, 22, 'dễ quay', 'easy to turn', GREEN) + lab(66, 146, 'trục', 'axis'), 178);
  var figArm = card(spanner(70, 70, 220) + path('M290,70 L117,170', GREY, 2, DASH) + go(290, 70, 350, 35, BLUE) + same(356, 24, 'F', BLUE) + path('M70,70 L125,165', RED, 4) + same(84, 136, 'd', RED) + lab(290, 140, 'cánh tay đòn', 'lever arm', RED), 184);
  var figMoment = card(spanner(70, 110, 220) + go(290, 34, 290, 90, BLUE) + same(318, 60, 'F', BLUE) + path('M70,142 H290', RED, 4) + same(180, 168, 'd', RED) + same(150, 50, 'M = F·d', RED, 28), 184);

  /* learning part 2: turning effects add up */
  var figRule = card(rodPic([[-3, 10], [1, 30]]) + same(74, 170, '3×10', RED) + same(290, 170, '1×30', RED), 190);
  var figAdd = card(rodPic([[-4, 20], [1, 20], [3, 20]]) + same(74, 170, '80', RED) + same(310, 170, '20 + 60', RED), 190);
  var figCouple = card(wheel(200, 90, 62) + go(126, 100, 126, 36, BLUE) + go(274, 80, 274, 144, BLUE) + same(96, 70, 'F', BLUE) + same(304, 120, 'F', BLUE) + path('M138,176 H262', RED, 4) + same(200, 204, 'd', RED), 220);

  /* learning part 3: two conditions */
  function beam(extra, h) { return card(box(60, 90, 280, 14, '#d6a26a') + extra, h); }
  var figCond1 = beam(go(110, 30, 110, 84, BLUE) + go(290, 30, 290, 84, BLUE) + go(200, 176, 200, 112, GREEN) + lab(200, 34, 'hợp lực 0', 'resultant 0', RED), 192);
  var figCond2 = beam(dot(200, 97, 8, INK) + go(110, 30, 110, 84, BLUE) + go(290, 30, 290, 84, BLUE) + same(110, 136, 'M', RED) + same(200, 136, '=', RED, 28) + same(290, 136, 'M', RED), 152);
  var figG = beam(path('M200,20 V84', GREY, 2, DASH) + dot(200, 97, 7, RED) + go(200, 108, 200, 164, ORANGE) + lab(100, 38, 'trọng tâm', 'centre of mass', RED) + lab(288, 144, 'trọng lượng', 'weight', ORANGE), 180);

  /* questions */
  var figC1 = card(spanner(60, 100, 230) + go(290, 26, 290, 80, GREEN) + go(352, 48, 312, 88, RED) + same(258, 44, 'A', GREEN) + same(370, 44, 'B', RED), 134);
  var figC2 = card('<rect x="20" y="16" width="360" height="130" rx="14" fill="#e0f2fe"/>' + box(80, 74, 240, 16, '#d6a26a') + go(94, 134, 94, 98, BLUE) + go(306, 30, 306, 66, BLUE) + same(200, 56, '?', RED, 32), 160);
  var figP1 = card(spanner(60, 70, 220) + go(280, 70, 340, 35, BLUE) + same(340, 100, '40 N', BLUE) + path('M60,106 H280', INK, 2) + lab(170, 132, '0,3 m', '0.3 m'), 168);
  var figP2 = card(spanner(50, 100, 90) + '<rect x="120" y="86" width="200" height="28" rx="6" fill="#fbbf24" stroke="' + INK + '" stroke-width="2.5"/>' + go(140, 30, 140, 78, GREY) + go(310, 30, 310, 78, BLUE) + lab(224, 142, 'ống sắt', 'steel pipe'), 176);
  function barrow(load) { return path('M90,124 H350', INK, 6) + path('M270,126 V164', INK, 6) + '<path d="M104,72 H262 L236,120 H126 Z" fill="#94a3b8" stroke="' + INK + '" stroke-width="2.5" stroke-linejoin="round"/>' + '<circle cx="86" cy="140" r="24" fill="#fff" stroke="' + INK + '" stroke-width="7"/>' + dot(86, 140, 5, INK) + load; }
  var figP3 = card(ground(168) + barrow(box(112, 50, 34, 20, '#ef4444') + box(148, 50, 34, 20, '#ef4444') + box(130, 28, 34, 20, '#ef4444') + go(346, 112, 346, 60, BLUE)), 184);
  var figP4 = card(box(40, 110, 320, 12, '#d6a26a') + '<path d="M200,124 L176,164 H224 Z" fill="#94a3b8" stroke="' + INK + '" stroke-width="2.5"/>' + go(60, 50, 60, 102, BLUE) + go(256, 36, 256, 102, BLUE) + same(66, 38, '300 N', BLUE) + same(310, 56, '750 N', BLUE) + same(120, 98, '2 m') + same(232, 98, '?', RED, 28), 180);
  var figP5 = card(spanner(60, 80, 230) + [[110, 0], [200, 1], [290, 2]].map(function (k) { return go(k[0], 60 - 12 - 34 + k[1] * 12, k[0], 60, BLUE); }).join('') + go(306, 80, 370, 80, BLUE) + same(200, 134, '?', RED, 32), 150);
  var figP6 = card(box(40, 110, 320, 12, '#d6a26a') + '<path d="M200,124 L176,164 H224 Z" fill="#94a3b8" stroke="' + INK + '" stroke-width="2.5"/>' + go(80, 44, 80, 102, BLUE) + go(280, 70, 280, 102, BLUE) + go(340, 58, 340, 102, RED) + same(80, 34, '30 N', BLUE) + same(270, 58, '10 N', BLUE) + same(344, 46, '?', RED, 28) + lab(110, 148, '0,4 m', '0.4 m') + lab(262, 148, '0,3 m', '0.3 m') + lab(342, 148, '0,5 m', '0.5 m'), 184);
  var figA1 = card(ground(196) + path('M150,194 V50 M174,194 V50 M150,190 L174,160 L150,130 L174,100 L150,70 M40,50 H372', '#f59e0b', 6) + box(46, 58, 46, 40, '#94a3b8') + path('M330,52 V120', INK, 3) + box(304, 120, 52, 30, '#93c5fd') + same(70, 128, '?', RED, 30), 212);
  var figA2 = card(box(60, 90, 280, 14, '#d6a26a') + dot(60, 97, 11, INK) + go(330, 84, 330, 26, BLUE) + same(364, 56, '?', RED, 30) + go(200, 110, 200, 164, ORANGE) + same(244, 144, '7 kg', ORANGE) + path('M60,60 H318', INK, 2) + same(190, 50, '2 m') + lab(70, 134, 'bản lề', 'hinge'), 180);
  var figA3 = card(box(60, 14, 16, 160, '#cbd5e1') + ground(174) + path('M92,170 V108 H86 M92,108 L160,84 M160,88 V136 M92,170 H122', '#7c3aed', 9) + dot(176, 78, 14, '#fcd3a5') + dot(150, 168, 6, '#fbbf24') + go(132, 104, 132, 154, ORANGE) + lab(280, 116, 'trọng lượng', 'weight', ORANGE), 190);
  var figSummary = card(rodPic([[-3, 10], [1, 30]]) + lab(200, 206, 'moment bù nhau: nằm yên', 'moments cancel: at rest'), 240);

  function mc(id, kind, prompt, options, explain, figure) {   // options: [text, feedback, true for the right one]
    var o = { id: id, type: 'mcq', kind: kind, prompt: prompt, options: options.map(function (x) { var r = { text: x[0], feedback: x[1] }; if (x[2]) r.correct = true; return r; }), explain: explain };
    if (figure) o.figure = figure;
    return o;
  }

  KL.registerLesson({
    id: 'p10-moment',
    version: 1,
    minutes: 35,
    summary: q('Con tính được moment của một lực quanh trục quay và biết hai điều kiện để một vật đứng yên hẳn.', 'Work out the moment of a force about an axis, and know the two conditions for an object to stay at rest.'),
    terms: [q('moment lực', 'moment of a force'), q('cánh tay đòn', 'lever arm'), q('trục quay', 'axis'), q('ngẫu lực', 'couple'), q('trọng tâm', 'centre of mass'), q('vật rắn', 'rigid body')],
    videos: [
      { kind: 'video', lang: 'vi', source: 'Phạm Minh Khoa', verified: '2026-12-27', title: q('Moment lực, cân bằng của vật rắn, Vật lí 10', 'Moments and rigid-body balance, grade 10 (Vietnamese)'), url: 'https://www.youtube.com/watch?v=noGJLZxPUGM' },
      { kind: 'video', lang: 'en', source: 'FuseSchool - Global Education', verified: '2026-12-27', title: q('Moment lực (tiếng Anh)', 'Moments | Forces & Motion | Physics'), url: 'https://www.youtube.com/watch?v=22VGQM1jCn8' }
    ],
    steps: {
      hook: {
        scenario: q('Con thử đẩy cánh cửa ở tay nắm, rồi đẩy ở chỗ sát bản lề. Vẫn cánh cửa ấy mà lần sau phải gồng hết sức.', 'Push a door at its handle, then push it right beside the hinge. It is the same door, yet the second time you have to strain.'),
        prompt: q('Vì sao đẩy sát bản lề lại khó thế?', 'Why is it so hard beside the hinge?'),
        figure: { svg: figHook, alt: q('Cánh cửa nhìn từ trên: một mũi tên sát bản lề, một mũi tên ở tay nắm.', 'A door seen from above: one arrow beside the hinge, one at the handle.') },
        options: [
          { text: q('Phần cửa gần bản lề nặng hơn', 'The door is heavier near the hinge') },
          { text: q('Lực đặt gần trục thì làm quay yếu', 'A force close to the axis turns things weakly') },
          { text: q('Bản lề hút cánh cửa lại', 'The hinge pulls the door back') }
        ],
        answer: 1,
        reveal: q('Muốn làm vật quay, lực mạnh chưa đủ. Còn phải xem lực ở xa hay gần trục. Sát bản lề thì khoảng cách gần như bằng 0, nên đẩy mạnh mấy cửa cũng chỉ nhúc nhích.', 'To turn something, a strong force is not enough. Its distance from the axis counts too. Beside the hinge that distance is almost 0, so even a hard push barely moves the door.')
      },
      explore: {
        intro: q('Con đoán trước, kết quả hiện sau. Mỗi câu chỉ tính lần đoán đầu. Mọi con số là giả sử.', 'Guess first, then see the result. Only the first guess of each case counts. All numbers are made up.'),
        widget: 'p10-moment/turn-lab',
        tasks: [
          { id: 'p10mo-t1', auto: true, text: q('Mở Thanh nghiêng về đâu? Đoán đúng ngay lần đầu ở 4 câu.', 'Open Which way does it tip? Get 4 cases right on the first guess.') },
          { id: 'p10mo-t2', auto: true, text: q('Mở Quay mạnh cỡ nào? Đoán đúng ngay lần đầu ở 4 câu.', 'Open How strong is the turn? Get 4 cases right on the first guess.') },
          { id: 'p10mo-t3', auto: false, text: q('Tự trả lời rồi đánh dấu: vì sao kéo dọc theo cán cờ lê thì ốc không nhúc nhích?', 'Answer for yourself, then tick: why does pulling along a spanner’s handle not move the nut?') }
        ]
      },
      why: {
        blocks: [
          {
            type: 'chain',
            title: q('Cái gì làm vật quay mạnh hay yếu?', 'What makes a turn strong or weak?'),
            items: [
              { svg: figDoor, alt: q('Hai lực bằng nhau lên cửa, một gần trục, một xa trục.', 'Two equal forces on a door, one near the axis and one far from it.'), text: q('Hai lực bằng nhau. Lực ở xa trục làm cửa quay dễ hơn hẳn.', 'Two equal forces. The one far from the axis turns the door far more easily.') },
              { svg: figArm, alt: q('Lực xiên ở đầu cờ lê, đoạn d vuông góc từ trục tới đường kéo dài của lực.', 'A slanted force on a spanner; d runs at right angles from the axis to the line of the force.'), text: q('Kéo dài mũi tên lực thành một đường thẳng. Khoảng cách vuông góc từ trục tới đường ấy là **cánh tay đòn** d.', 'Extend the force arrow into a line. The perpendicular distance from the axis to that line is the **lever arm** d.') },
              { svg: figMoment, alt: q('Lực F vuông góc với cán, cánh tay đòn d, M = F·d.', 'Force F at right angles to the handle, lever arm d, M = F·d.'), text: q('Tác dụng làm quay gọi là **moment lực**: M = F·d, đơn vị N·m. Lực vuông góc với cán thì d dài nhất.', 'The turning effect is the **moment**: M = F·d, in N·m. A force at right angles to the handle has the longest d.') }
            ]
          },
          { type: 'check', question: mc('p10mo-c1', 'predict',
            q('Bạn ấn vào cùng một chỗ ở đầu cờ lê với cùng một lực. Lần A ấn vuông góc với cán, lần B ấn xiên. Moment lần B thế nào so với lần A?', 'You push the same spot at the end of a spanner with the same force. In A you push at right angles, in B at a slant. How does the moment in B compare with A?'),
            [
              [q('Như nhau, vì lực và cán không đổi', 'The same, as force and handle are unchanged'), q('Kéo dài đường của lực xiên xem nó đi gần trục hơn không.', 'Extend the slanted line. Does it pass closer to the axis?')],
              [q('Nhỏ hơn, vì cánh tay đòn ngắn lại', 'Smaller, as the lever arm gets shorter'), q('Đường của lực xiên đi gần trục hơn.', 'The slanted line passes closer to the axis.'), true],
              [q('Lớn hơn, vì có thêm phần lực đẩy dọc cán', 'Larger, as part of the push now runs along the handle'), q('Phần đẩy dọc theo cán đi thẳng vào trục. Nó có làm quay không?', 'The part along the handle goes straight to the axis. Does that turn anything?')],
              [q('Bằng 0, vì xiên thì không quay được', 'It is 0, as a slanted push cannot turn it'), q('Đường của lực có đi đúng qua trục không?', 'Does the line of the force run exactly through the axis?')]
            ],
            q('Vì vậy thợ luôn giữ tay vuông góc với cán: cùng sức mà được moment lớn nhất.', 'That is why mechanics keep their push at right angles: the same effort gives the largest moment.'),
            { svg: figC1, alt: q('Cờ lê với lực A vuông góc và lực B xiên.', 'A spanner with force A at right angles and force B slanted.') }) },
          {
            type: 'chain',
            title: q('Nhiều lực cùng lúc thì sao?', 'What if several forces act at once?'),
            items: [
              { svg: figRule, alt: q('Thanh có 10 N ở vạch 3 bên trái và 30 N ở vạch 1 bên phải.', 'A rod with 10 N at mark 3 on the left and 30 N at mark 1 on the right.'), text: q('Moment làm quay sang trái bằng moment làm quay sang phải thì thanh không quay. Đó là **quy tắc moment**.', 'When the moments turning left equal those turning right, the rod does not turn. That is the **principle of moments**.') },
              { svg: figAdd, alt: q('Bên trái một lực 20 N, bên phải hai lực 20 N ở vạch 1 và 3.', 'One 20 N force on the left; two 20 N forces on the right at marks 1 and 3.'), text: q('Cùng một phía có nhiều lực thì tính moment từng lực rồi cộng lại.', 'If several forces act on one side, find each moment and add them.') },
              { svg: figCouple, alt: q('Vô lăng với hai lực F ngược chiều ở hai bên, cách nhau d.', 'A steering wheel with two opposite forces F on either side, a distance d apart.'), text: q('Hai lực bằng nhau, ngược chiều, lệch nhau gọi là **ngẫu lực**. Hợp lực bằng 0 mà vô lăng vẫn quay: M = F·d.', 'Two equal, opposite, offset forces form a **couple**. The resultant is 0, yet the wheel turns: M = F·d.') }
            ]
          },
          { type: 'check', question: mc('p10mo-c2', 'explain',
            q('Thanh gỗ nằm im trên mặt băng rất trơn. Hai bạn đẩy hai đầu thanh, ngược chiều nhau, mạnh như nhau. Thanh sẽ thế nào?', 'A plank rests on very slippery ice. Two friends push its two ends in opposite directions, equally hard. What does the plank do?'),
            [
              [q('Nằm im, vì hai lực đã triệt tiêu nhau', 'It stays still, as the two forces cancel out'), q('Hợp lực bằng 0. Còn moment của hai lực thì có bù nhau không?', 'The resultant is 0. But do the two moments cancel?')],
              [q('Trượt về phía bạn đẩy yếu hơn một chút', 'It slides towards the friend who pushes less'), q('Đề bài cho hai lực mạnh thế nào với nhau?', 'What does the question say about the two pushes?')],
              [q('Xoay tròn, còn điểm giữa đứng yên', 'It spins while its middle stays put'), q('Hợp lực bằng 0 nên điểm giữa không đi đâu. Hai moment cùng chiều nên thanh xoay.', 'The resultant is 0, so the middle goes nowhere. Both moments act the same way, so it spins.'), true],
              [q('Vừa xoay vừa trượt đi mỗi lúc một xa', 'It spins and slides further and further away'), q('Muốn cả thanh trượt đi thì hợp lực phải thế nào?', 'For the whole plank to slide off, what must the resultant be?')]
            ],
            q('Hợp lực bằng 0 chỉ giữ vật khỏi bị đẩy đi. Muốn vật khỏi xoay còn cần thêm một điều nữa.', 'A zero resultant only stops an object from being pushed away. To stop it spinning, one more thing is needed.'),
            { svg: figC2, alt: q('Thanh gỗ trên băng, hai đầu bị đẩy ngược chiều nhau.', 'A plank on ice with its ends pushed in opposite directions.') }) },
          {
            type: 'chain',
            title: q('Muốn đứng yên hẳn cần gì?', 'What does it take to stay at rest?'),
            items: [
              { svg: figCond1, alt: q('Dầm bị ấn xuống ở hai đầu và được đỡ lên ở giữa.', 'A beam pushed down at both ends and held up in the middle.'), text: q('Điều kiện thứ nhất: hợp lực bằng 0. Nhờ đó vật không bị đẩy đi.', 'First condition: the resultant force is 0. So the object is not pushed away.') },
              { svg: figCond2, alt: q('Moment hai bên quanh một điểm bằng nhau.', 'Moments on both sides of a point are equal.'), text: q('Điều kiện thứ hai: tổng moment quanh một điểm bất kì bằng 0. Nhờ đó vật không xoay.', 'Second condition: the total moment about any point is 0. So the object does not spin.') },
              { svg: figG, alt: q('Thanh đều có trọng tâm ở chính giữa, trọng lượng đặt tại đó.', 'A uniform rod with its centre of mass in the middle, where its weight acts.'), text: q('Đừng quên trọng lượng của chính vật. Ta coi nó đặt ở **trọng tâm**. Thanh đều thì trọng tâm nằm chính giữa.', 'Do not forget the object’s own weight. Treat it as acting at the **centre of mass**. In a uniform rod that is the middle.') }
            ]
          },
          { type: 'callout', kind: 'myth', text: q('“Lực lớn hơn thì thắng” là chưa chắc. Lực nhỏ đặt đủ xa trục vẫn thắng được lực lớn đặt gần.', '“The larger force wins” is not always so. A small force far enough out can beat a large one close in.') }
        ]
      },
      summary: {
        figure: { svg: figSummary, alt: q('Thanh cân bằng với 10 N ở vạch 3 và 30 N ở vạch 1.', 'A balanced rod with 10 N at mark 3 and 30 N at mark 1.') },
        keyPoints: [
          { svg: figMoment, alt: q('M = F·d.', 'M = F·d.'), text: q('Moment lực M = F·d, đơn vị N·m.', 'The moment is M = F·d, in N·m.') },
          { svg: figArm, alt: q('Cánh tay đòn vuông góc với đường của lực.', 'The lever arm is at right angles to the line of the force.'), text: q('d đo vuông góc từ trục tới đường của lực.', 'Measure d at right angles from axis to line of force.') },
          { svg: figCond2, alt: q('Moment hai bên bằng nhau.', 'Equal moments on both sides.'), text: q('Đứng yên hẳn: hợp lực bằng 0 và tổng moment bằng 0.', 'At rest: zero resultant and zero total moment.') }
        ],
        links: [
          { lesson: 'p10-force-sum', note: q('Hợp lực bằng 0 là điều kiện thứ nhất của cân bằng.', 'A zero resultant is the first condition for balance.') },
          { lesson: 'p10-weight-tension', note: q('Trọng lượng P = m·g cũng tạo ra moment, đặt ở trọng tâm.', 'The weight P = m·g has a moment too, acting at the centre of mass.') }
        ]
      },
      practice: {
        questions: [
          mc('p10mo-p1', 'find-error',
            q('Cán cờ lê dài 0,3 m. Tú kéo đầu cán với lực 40 N, xiên một góc 30° so với cán. Tú tính M = 40 × 0,3. Tú sai ở đâu?', 'A spanner’s handle is 0.3 m long. Tu pulls its end with 40 N at 30° to the handle and writes M = 40 × 0.3. Where is the mistake?'),
            [
              [q('Phải chia lực cho chiều dài cán, vì cán dài thì nhẹ tay', 'He should divide by the length, since a long handle feels easier'), q('Cán dài gấp đôi thì tác dụng quay tăng hay giảm?', 'With twice the handle, does the turning effect grow or shrink?')],
              [q('Moment chỉ tính được khi biết khối lượng cờ lê', 'A moment needs the mass of the spanner'), q('Công thức M = F·d có khối lượng không?', 'Is there a mass in M = F·d?')],
              [q('Kéo xiên thì moment luôn bằng 0', 'A slanted pull always has a moment of 0'), q('Đường của lực có đi qua trục không?', 'Does the line of the force run through the axis?')],
              [q('Lấy cả chiều dài cán làm cánh tay đòn', 'He used the whole handle as the lever arm'), q('Lực xiên nên khoảng cách vuông góc ngắn hơn cán.', 'The pull is slanted, so the perpendicular distance is shorter than the handle.'), true]
            ],
            q('d = 0,3 × sin 30° = 0,15 m. Vậy M = 40 × 0,15 = 6 N·m, chỉ bằng nửa số Tú tính.', 'd = 0.3 × sin 30° = 0.15 m. So M = 40 × 0.15 = 6 N·m, half of what Tu found.'),
            { svg: figP1, alt: q('Cờ lê dài 0,3 m, lực 40 N kéo xiên.', 'A 0.3 m spanner with a slanted 40 N pull.') }),
          mc('p10mo-p2', 'what-if',
            q('Con ốc quá chặt. Thợ lồng ống sắt vào cán cờ lê để tay đặt xa ốc gấp ba lần, lực tay như cũ. Moment thay đổi thế nào?', 'A nut is stuck. The mechanic slips a pipe over the handle so the hand is three times as far from the nut, with the same force. How does the moment change?'),
            [
              [q('Không đổi, vì lực tay vẫn thế', 'No change, as the force is the same'), q('Moment có chỉ phụ thuộc lực không?', 'Does a moment depend on the force alone?')],
              [q('Giảm ba lần, vì lực phải đi xa hơn', 'A third as large, as the force has further to go'), q('Nhớ lại cánh cửa: đẩy xa bản lề dễ hay khó hơn?', 'Think of the door: is it easier or harder far from the hinge?')],
              [q('Tăng gấp ba', 'Three times as large'), q('M = F·d, d gấp ba thì M cũng gấp ba.', 'M = F·d, so three times d gives three times M.'), true],
              [q('Tăng gấp chín', 'Nine times as large'), q('Trong công thức, d xuất hiện mấy lần?', 'How many times does d appear in the formula?')]
            ],
            q('Mẹo này mạnh tới mức dễ làm gãy ốc. Vì thế thợ có loại cờ lê báo khi đủ moment.', 'The trick is strong enough to snap bolts. That is why mechanics have spanners that signal when the moment is enough.'),
            { svg: figP2, alt: q('Ống sắt nối dài cán cờ lê, tay đặt xa hơn.', 'A pipe lengthens the spanner and the hand moves further out.') }),
          mc('p10mo-p3', 'explain',
            q('Thợ xây dồn gạch trên xe rùa về phía bánh trước. Khi nhấc tay cầm, họ thấy nhẹ hơn hẳn. Vì sao?', 'A builder stacks the bricks in a wheelbarrow towards the front wheel. Lifting the handles then feels far easier. Why?'),
            [
              [q('Gạch ở gần bánh xe thì trọng lượng giảm đi', 'Bricks near the wheel weigh less'), q('Dời viên gạch đi nửa mét thì Trái Đất có hút nó yếu hơn không?', 'Does the Earth pull a brick less after moving it half a metre?')],
              [q('Moment của gạch quanh trục bánh nhỏ lại', 'The bricks’ moment about the axle shrinks'), q('Gạch gần trục hơn, nên tay chỉ cần moment nhỏ để bù.', 'The bricks are closer to the axle, so the hands need only a small moment to balance them.'), true],
              [q('Bánh xe đang lăn sẽ tự kéo gạch lên giúp tay', 'The rolling wheel lifts the bricks by itself'), q('Khi mới nhấc lên, bánh xe đã lăn chưa?', 'When you first lift, is the wheel rolling yet?')],
              [q('Tay cầm dài thêm khi gạch dồn về trước', 'The handles get longer as the bricks move forward'), q('Dời gạch có làm thanh sắt dài ra không?', 'Does moving bricks stretch a steel bar?')]
            ],
            q('Trục quay là trục bánh xe. Tay ở rất xa trục nên lực nhỏ cũng đủ moment.', 'The axis is the wheel’s axle. The hands are far from it, so a small force gives enough moment.'),
            { svg: figP3, alt: q('Xe rùa có gạch dồn gần bánh trước, tay nhấc phía sau.', 'A wheelbarrow with bricks near the front wheel, lifted at the back.') }),
          {
            id: 'p10mo-p4', type: 'numeric', kind: 'compute',
            prompt: q('Bé nặng 300 N ngồi cách trục bập bênh 2 m. Bố nặng 750 N phải ngồi cách trục bao nhiêu mét để bập bênh nằm ngang?', 'A child weighing 300 N sits 2 m from the axis of a seesaw. How many metres from the axis must a 750 N dad sit to level it?'),
            figure: { svg: figP4, alt: q('Bập bênh: bé 300 N cách trục 2 m, bố 750 N chưa biết khoảng cách.', 'A seesaw: a 300 N child 2 m out, a 750 N dad at an unknown distance.') },
            answer: 0.8, tolerance: 0.01, unit: q('m', 'm'),
            commonErrors: [
              { value: 5, feedback: q('Bố nặng hơn thì phải ngồi gần trục hơn hay xa hơn bé?', 'Dad is heavier. Should he sit closer in or further out than the child?') },
              { value: 2, feedback: q('Ngồi cách đều thì moment của bố có bằng của bé không?', 'At equal distances, would the two moments be equal?') }
            ],
            wrongFeedback: q('Tính moment của bé trước. Moment của bố phải bằng số ấy.', 'Find the child’s moment first. Dad’s moment must equal it.'),
            hint: q('300 × 2 = 750 × d.', '300 × 2 = 750 × d.'),
            explain: q('Moment của bé: 300 × 2 = 600 N·m. d = 600 : 750 = 0,8 m. Bố nặng hơn nên ngồi gần trục hơn.', 'The child’s moment: 300 × 2 = 600 N·m. d = 600 : 750 = 0.8 m. Dad is heavier, so he sits closer in.')
          },
          {
            id: 'p10mo-p5', type: 'order', kind: 'predict',
            prompt: q('Bốn lực lần lượt tác dụng lên một cờ lê. Xếp theo moment từ nhỏ tới lớn.', 'Four forces act on a spanner, one at a time. Put them in order of moment, smallest first.'),
            figure: { svg: figP5, alt: q('Cờ lê với ba lực vuông góc và một lực kéo dọc cán.', 'A spanner with three forces at right angles and one pulling along the handle.') },
            items: [
              { text: q('100 N, kéo dọc theo cán', '100 N, pulling along the handle') },
              { text: q('10 N, vuông góc, cách trục 0,5 m', '10 N, at right angles, 0.5 m from the axis') },
              { text: q('40 N, vuông góc, cách trục 0,2 m', '40 N, at right angles, 0.2 m from the axis') },
              { text: q('20 N, vuông góc, cách trục 0,6 m', '20 N, at right angles, 0.6 m from the axis') }
            ],
            wrongFeedback: q('Tính F·d cho từng lực. Lực kéo dọc cán có cánh tay đòn bằng bao nhiêu?', 'Work out F·d for each. What is the lever arm of a pull along the handle?'),
            hint: q('Lực kéo dọc cán đi qua trục nên d = 0.', 'A pull along the handle runs through the axis, so d = 0.'),
            explain: q('Lần lượt là 0; 5; 8 và 12 N·m. Lực lớn nhất lại không làm quay chút nào.', 'They are 0, 5, 8 and 12 N·m in turn. The largest force does not turn it at all.')
          },
          mc('p10mo-p6', 'compute',
            q('Thanh nhẹ có trục ở giữa. Bên trái: 30 N cách trục 0,4 m. Bên phải: 10 N cách trục 0,3 m và lực F cách trục 0,5 m. Thanh nằm yên. F bằng bao nhiêu?', 'A light rod has its axis in the middle. Left: 30 N at 0.4 m. Right: 10 N at 0.3 m and a force F at 0.5 m. The rod is at rest. What is F?'),
            [
              [q('18 N', '18 N'), q('Trái 12, phải đã có 3, còn thiếu 9. Chia 9 cho 0,5.', 'Left 12, right already has 3, so 9 is missing. Divide 9 by 0.5.'), true],
              [q('24 N', '24 N'), q('Con quên lực 10 N bên phải cũng góp moment.', 'You left out the 10 N on the right, which has a moment too.')],
              [q('20 N', '20 N'), q('Con cân bằng lực. Ở đây phải cân bằng moment.', 'You balanced the forces. Here the moments must balance.')],
              [q('14 N', '14 N'), q('Lực 10 N không ở cùng chỗ với F, nên không trừ thẳng được.', 'The 10 N is not at the same place as F, so you cannot just subtract it.')]
            ],
            q('30 × 0,4 = 10 × 0,3 + F × 0,5, tức là 12 = 3 + 0,5F.', '30 × 0.4 = 10 × 0.3 + F × 0.5, that is 12 = 3 + 0.5F.'),
            { svg: figP6, alt: q('Thanh có 30 N bên trái, 10 N và lực chưa biết bên phải.', 'A rod with 30 N on the left, 10 N and an unknown force on the right.') })
        ]
      },
      apply: {
        intro: q('Cần cẩu, bản lề, cả lúc con cúi người: chỗ nào cũng có moment.', 'Cranes, hinges, even bending over: moments are everywhere.'),
        questions: [
          mc('p10mo-a1', 'real-world',
            q('Cần cẩu tháp có tay dài móc hàng và tay ngắn đeo một khối bê tông rất nặng. Khối bê tông ấy để làm gì?', 'A tower crane has a long arm for the load and a short arm carrying a very heavy concrete block. What is the block for?'),
            [
              [q('Tạo moment ngược lại để cẩu không đổ', 'Its opposite moment keeps the crane from toppling'), q('Khối nặng ở gần bù cho hàng nhẹ hơn ở xa.', 'A heavy block close in makes up for a lighter load far out.'), true],
              [q('Giữ cho dây cáp treo hàng luôn thẳng đứng', 'It keeps the cable of the load hanging straight'), q('Cái gì kéo dây cáp thẳng xuống?', 'What pulls the cable straight down?')],
              [q('Giúp động cơ kéo hàng lên nhanh hơn', 'It helps the motor lift the load faster'), q('Khối bê tông có nối với dây kéo hàng không?', 'Is the block tied to the lifting cable?')],
              [q('Làm hàng treo ở tay dài nhẹ bớt đi', 'It makes the load on the long arm weigh less'), q('Trọng lượng của hàng có phụ thuộc khối bê tông không?', 'Does the weight of the load depend on the block?')]
            ],
            q('Hàng càng ra xa thì moment càng lớn. Vì thế mỗi cần cẩu có bảng ghi tải tối đa cho từng khoảng cách.', 'The further out the load, the larger its moment. So each crane has a chart of the largest load at each distance.'),
            { svg: figA1, alt: q('Cần cẩu tháp: tay dài móc hàng, tay ngắn đeo khối nặng.', 'A tower crane: the long arm holds a load, the short arm a heavy block.') }),
          mc('p10mo-a2', 'connect',
            q('Tấm ván đều 7 kg dài 2 m, một đầu gắn bản lề. Bạn nâng đầu kia thẳng đứng, giữ ván nằm ngang. Lấy g = 10 m/s². Lực nâng là bao nhiêu?', 'A uniform 7 kg plank, 2 m long, is hinged at one end. You lift the other end straight up to hold it level. Take g = 10 m/s². What force do you need?'),
            [
              [q('70 N', '70 N'), q('Đó là cả trọng lượng. Bản lề có đỡ giúp phần nào không?', 'That is the whole weight. Does the hinge carry any of it?')],
              [q('140 N', '140 N'), q('Tay ở xa bản lề hơn trọng tâm. Vậy cần lực lớn hay nhỏ hơn trọng lượng?', 'Your hand is further out than the centre of mass. Is the force larger or smaller than the weight?')],
              [q('17,5 N', '17.5 N'), q('Trọng tâm của ván đều cách bản lề bao nhiêu?', 'How far is a uniform plank’s centre of mass from the hinge?')],
              [q('35 N', '35 N'), q('Trọng lượng đặt cách bản lề 1 m, tay cách 2 m.', 'The weight acts 1 m from the hinge and your hand is 2 m away.'), true]
            ],
            q('P = 7 × 10 = 70 N, đặt ở giữa. F × 2 = 70 × 1. Bản lề đỡ nửa còn lại, nên hợp lực bằng 0.', 'P = 7 × 10 = 70 N, acting at the middle. F × 2 = 70 × 1. The hinge carries the other half, so the resultant is 0.'),
            { svg: figA2, alt: q('Tấm ván 7 kg dài 2 m, bản lề ở đầu trái, tay nâng đầu phải.', 'A 7 kg plank 2 m long, hinged on the left and lifted on the right.') }),
          {
            id: 'p10mo-a3', type: 'open', kind: 'explain',
            prompt: q('Con đứng áp lưng và gót chân sát tường, rồi cúi thẳng chân nhặt đồng xu trước mũi chân. Con sẽ chúi về trước. Đứng xa tường thì nhặt được. Vì sao?', 'Stand with your back and heels against a wall, then bend with straight legs to pick up a coin in front of your toes. You tip forwards. Away from the wall you can do it. Why?'),
            figure: { svg: figA3, alt: q('Một người sát tường cúi nhặt đồng xu.', 'A person against a wall bending for a coin.') },
            points: [
              q('Cúi xuống thì trọng tâm dời ra trước.', 'Bending moves the centre of mass forwards.'),
              q('Trọng tâm vượt mũi chân thì trọng lượng có moment làm chúi tới.', 'Once it is past the toes, the weight’s moment tips you forwards.'),
              q('Xa tường, mông lùi ra sau nên trọng tâm vẫn ở trên bàn chân.', 'Away from the wall, your hips move back and keep it over your feet.')
            ],
            model: q('Khi cúi, đầu và ngực đưa ra trước nên trọng tâm cũng ra trước. Trọng tâm vượt quá mũi chân thì trọng lượng tạo moment làm người chúi tới. Đứng xa tường, mông lùi ra sau, trọng tâm vẫn ở trên bàn chân. Có tường thì mông không lùi được.', 'As you bend, your head and chest go forwards, and so does your centre of mass. Once it passes the toes, the weight’s moment tips you over. Away from the wall your hips move back and keep it over your feet. The wall stops them.'),
            explain: q('Người gánh nặng sau lưng thì ngả về trước cũng vì lẽ ấy: đưa trọng tâm về trên bàn chân.', 'People with heavy backpacks lean forwards for the same reason: to bring the centre of mass back over their feet.')
          }
        ],
        mission: q('Con đặt thước kẻ nằm thăng bằng trên cây bút chì. Để hai đồng xu chồng nhau ở một bên, một đồng xu ở bên kia. Khoảng cách tới bút phải thế nào thì thước nằm ngang?', 'Balance a ruler across a pencil. Put two stacked coins on one side and one on the other. What distances from the pencil keep the ruler level?')
      },
      review: {
        cards: [
          { id: 'p10mo-r1', front: q('Moment lực tính thế nào?', 'How do you find a moment?'), back: q('M = F·d: lực nhân cánh tay đòn, đơn vị N·m.', 'M = F·d: force times lever arm, in N·m.') },
          { id: 'p10mo-r2', front: q('Cánh tay đòn là khoảng cách nào?', 'Which distance is the lever arm?'), back: q('Khoảng cách vuông góc từ trục tới đường thẳng mang lực.', 'The perpendicular distance from the axis to the line of the force.') },
          { id: 'p10mo-r3', front: q('Khi nào lực không làm quay chút nào?', 'When does a force not turn things at all?'), back: q('Khi đường của lực đi qua trục, vì d = 0.', 'When its line runs through the axis, since d = 0.') },
          { id: 'p10mo-r4', front: q('Ngẫu lực là gì?', 'What is a couple?'), back: q('Hai lực bằng nhau, ngược chiều, đặt lệch nhau: chỉ làm quay.', 'Two equal, opposite, offset forces: they only turn things.') },
          { id: 'p10mo-r5', front: q('Vật rắn đứng yên hẳn cần hai điều gì?', 'What two things keep a rigid body at rest?'), back: q('Hợp lực bằng 0 và tổng moment quanh một điểm bất kì bằng 0.', 'A zero resultant, and a zero total moment about any point.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
