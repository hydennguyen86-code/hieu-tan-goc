/* Lesson: p10-work — Công cơ học: A = F·s·cos α, dấu của công, công của trọng lực (Vật lí 10, Chương IV, Bài 23). */
/* Kiến thức chuẩn của chương trình Vật lí 10; mọi số liệu, tên người, tình huống là giả sử, tự đặt. Không chép câu chữ hay bài tập của sách.
 * Không dùng câu sinh theo tham số (hình phải vẽ theo từng tình huống). Không dùng PhET. Hình vẽ từ số liệu, test đo lại từ SVG.
 * Video: tên và link lấy từ YouTube ngày 2026-12-27, chưa ai xem hết. */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card, M = KL.widgets['p10-work/work-lab'].model, D = M.draw, num = M.num;
  var path = D.path, dot = D.dot, r1 = D.r1;
  var INK = '#0f172a', RED = '#dc2626', BLUE = '#1d4ed8', GREEN = '#15803d', ORANGE = '#b45309', GREY = '#94a3b8';
  function nb(s) { return s.replace(/(\d) (kN|N|J|km\/h|m\/s²|m\/s|km|cm|kg|m|s|giây|seconds?)(?![a-zà-ỹ\/])/g, '$1\u00a0$2'); }
  function q(vi, en) { return { vi: nb(vi), en: nb(en) }; }
  function lab(x, y, vi, en, fill, anchor) { return S.t(x, y, nb(vi), nb(en), { size: 22, weight: 700, fill: fill || INK, anchor: anchor }); }
  function same(x, y, s, fill, size) { return S.t(x, y, nb(s), nb(s), { size: size || 22, weight: 800, fill: fill || INK }); }
  function go(x1, y1, x2, y2, c, w) { return S.arrow(x1, y1, x2, y2, c || BLUE, w || 6); }
  function ground(y, c) { return path('M12,' + y + ' H388', c || GREY, 4); }
  function person(x, y, c) { return dot(x, y - 40, 8, '#f2c79b') + path('M' + x + ',' + (y - 30) + ' V' + (y - 14), c, 10, ' stroke-linecap="round"') + path('M' + (x - 6) + ',' + y + ' L' + x + ',' + (y - 13) + ' L' + (x + 6) + ',' + y, INK, 4, ' stroke-linejoin="round"'); }

  var DASH = ' stroke-dasharray="6 5"', crate = M.crate, slant = M.slant;
  function road(y) { return path('M24,' + y + ' H376', GREY, 4); }
  function walker(x, y) { return dot(x, y - 92, 14, '#fcd3a5') + path('M' + x + ',' + (y - 76) + ' V' + (y - 36) + ' L' + (x - 16) + ',' + (y - 2) + ' M' + x + ',' + (y - 36) + ' L' + (x + 16) + ',' + (y - 2) + ' M' + x + ',' + (y - 68) + ' L' + (x + 22) + ',' + (y - 44), '#7c3aed', 8); }
  function bag(x, y) { return crate(x, y, 50, 36, '#93c5fd') + path('M' + (x + 13) + ',' + (y - 2) + ' V' + (y - 14) + ' H' + (x + 37) + ' V' + (y - 2), INK, 4); }
  function car(x, y, c) { return '<path d="M' + x + ',' + (y - 14) + ' V' + (y - 34) + ' H' + (x + 26) + ' L' + (x + 44) + ',' + (y - 58) + ' H' + (x + 88) + ' L' + (x + 104) + ',' + (y - 34) + ' H' + (x + 124) + ' V' + (y - 14) + ' Z" fill="' + (c || '#93c5fd') + '" stroke="' + INK + '" stroke-width="2.5" stroke-linejoin="round"/>' + dot(x + 28, y - 13, 13, INK) + dot(x + 96, y - 13, 13, INK); }
  /** Force F at angle a on a crate that moves right; keeps the picture and the numbers together. */
  function tug(a, len) { return '<g class="tug" data-a="' + a + '">' + road(150) + crate(170, 90, 60, 60) + slant(200, 116, len, a, 44) + '</g>' + go(160, 176, 240, 176, GREEN) + same(262, 184, 's', GREEN); }

  var figHook = card(road(170) + walker(150, 168) + bag(150, 128) + go(256, 120, 256, 60, BLUE) + go(280, 150, 350, 150, GREEN) + same(282, 76, 'F', BLUE) + same(314, 136, 's', GREEN) + same(80, 70, '?', RED, 34), 188);

  /* learning part 1: what work is */
  var figGive = card(road(160) + walker(80, 158) + crate(108, 100, 58, 58) + go(176, 124, 236, 124, BLUE) + path('M250,158 V100 H308 V158', GREY, 2.5, DASH) + lab(200, 34, 'năng lượng truyền sang', 'energy passed on', RED), 178);
  var figStraight = card(tug(0, 90) + same(306, 104, 'F', BLUE) + same(90, 60, 'A = F·s', RED, 26), 196);
  var figSlant = card(tug(60, 90) + same(262, 40, 'F', BLUE) + go(200, 116, 245, 116, RED) + same(268, 92, 'α', RED) + path('M245,38 V116', GREY, 2, DASH) + same(312, 138, 'F·cos α', RED) + same(97, 50, 'A = F·s·cos α', RED, 21), 196);

  /* learning part 2: the sign of work */
  var figPos = card(tug(40, 90) + same(286, 54, 'F', BLUE) + same(90, 60, 'A > 0', RED, 28), 196);
  var figZero = card(tug(90, 84) + same(224, 46, 'F', BLUE) + same(90, 60, 'A = 0', RED, 28), 196);
  var figNeg = card(tug(140, 90) + same(116, 50, 'F', BLUE) + same(320, 60, 'A < 0', RED, 28), 196);

  /* learning part 3: gravity and several forces */
  var figSum = card(road(140) + crate(170, 80, 60, 60) + go(234, 100, 320, 100, BLUE) + go(166, 128, 116, 128, RED) + same(336, 92, 'F', BLUE) + lab(70, 94, 'ma sát', 'friction', RED) + go(160, 166, 240, 166, GREEN) + same(262, 174, 's', GREEN), 190);
  var figPaths = card(path('M40,30 V160 H330 Z', INK, 3) + dot(40, 30, 11, '#f97316') + go(24, 40, 24, 150, ORANGE) + path('M60,24 Q190,30 340,150', GREY, 3, DASH) + same(66, 104, 'h', ORANGE) + same(280, 50, 'A = P·h', RED, 26), 184);
  var figLift = card(crate(170, 116, 60, 50) + path('M170,60 V30 H230 V60', GREY, 2, DASH) + go(200, 112, 200, 60, BLUE) + go(200, 172, 200, 214, ORANGE) + go(290, 160, 290, 64, GREEN) + same(312, 116, 'h', GREEN) + same(224, 92, 'F', BLUE) + same(224, 204, 'P', ORANGE), 228);

  /* questions */
  var figC1 = card(road(150) + crate(40, 100, 50, 50) + slant(76, 116, 70, 25, 34) + crate(230, 100, 50, 50) + slant(266, 116, 70, 65, 34) + same(66, 178, 'A') + same(256, 178, 'B'), 192);
  var figC2 = card(road(140) + car(120, 138) + go(110, 128, 50, 128, RED) + go(256, 90, 320, 90, GREEN) + same(290, 74, 's', GREEN) + lab(66, 66, 'ma sát', 'friction', RED), 160);
  var figP1 = card(road(160) + walker(150, 158) + crate(184, 40, 40, 118, '#cbd5e1') + go(236, 100, 296, 100, BLUE) + same(320, 108, 'F', BLUE) + same(80, 80, '?', RED, 32), 178);
  var figP2 = card(road(150) + crate(60, 100, 50, 50) + slant(96, 116, 74, 75, 30) + go(190, 80, 230, 80, GREY) + crate(260, 100, 50, 50) + go(312, 124, 376, 124, BLUE) + same(210, 60, '?', RED, 28), 170);
  var figP3 = card('<path d="M200,16 L350,170 H50 Z" fill="#bbf7d0" stroke="' + INK + '" stroke-width="2.5" stroke-linejoin="round"/>' + path('M90,166 L270,140 L130,112 L244,86 L164,62 L206,36', '#64748b', 7) + go(366, 166, 366, 26, ORANGE) + same(340, 60, 'h', ORANGE), 186);
  var figP4 = card(road(150) + '<path d="M130,144 H236 Q250,144 250,130" fill="none" stroke="' + INK + '" stroke-width="6"/>' + crate(140, 104, 80, 30, '#fca5a5') + slant(220, 112, 90, 60, 40) + same(312, 50, '60 N', BLUE) + same(286, 96, '60°', RED) + go(130, 176, 250, 176, GREEN) + same(290, 184, '12 m', GREEN), 198);
  var figP5 = card([[0, 0], [1, 90], [2, 180]].map(function (k) { var x = 76 + k[0] * 124; return crate(x - 22, 70, 44, 44) + slant(x, 92, 46, k[1], 1); }).join('') + road(116) + same(200, 148, '?', RED, 30), 160);
  var figP6 = card(road(140) + crate(170, 80, 60, 60) + go(234, 100, 320, 100, BLUE) + go(166, 128, 112, 128, RED) + same(300, 84, '50 N', BLUE) + same(80, 112, '32 N', RED) + go(160, 164, 240, 164, GREEN) + same(276, 172, '4 m', GREEN), 184);
  var figA1 = card(path('M20,50 L380,150', GREY, 5) + '<g transform="rotate(15.5 200 100)">' + car(130, 98, '#86efac') + '</g>' + path('M300,60 h-14 l10,-26 h-20 l-12,34 h14 l-8,26 Z', '#f59e0b', 3) + same(330, 50, '?', RED, 32), 166);
  var figA2 = card(road(130) + crate(90, 76, 70, 54, '#93c5fd') + go(164, 102, 230, 102, BLUE) + same(125, 60, '9 kg') + same(254, 110, 'F', BLUE) + same(312, 60, '2 m/s²', GREEN) + same(200, 164, '4 s'), 180);
  var figA3 = card('<circle cx="200" cy="120" r="92" fill="none" stroke="#94a3b8" stroke-width="2.5" stroke-dasharray="6 5"/>' + dot(200, 120, 34, '#38bdf8') + lab(200, 176, 'Trái Đất', 'Earth') + crate(280, 108, 24, 24, '#cbd5e1') + go(278, 120, 240, 120, ORANGE) + go(292, 104, 292, 44, GREEN) + same(316, 66, 'v', GREEN) + same(258, 104, 'P', ORANGE), 226);
  var figSummary = card(tug(60, 90) + same(262, 40, 'F', BLUE) + same(268, 92, 'α', RED) + same(97, 50, 'A = F·s·cos α', RED, 21), 196);

  function mc(id, kind, prompt, options, explain, figure) {   // options: [text, feedback, true for the right one]
    var o = { id: id, type: 'mcq', kind: kind, prompt: prompt, options: options.map(function (x) { var r = { text: x[0], feedback: x[1] }; if (x[2]) r.correct = true; return r; }), explain: explain };
    if (figure) o.figure = figure;
    return o;
  }

  KL.registerLesson({
    id: 'p10-work',
    version: 1,
    minutes: 35,
    summary: q('Con tính được công của một lực, kể cả khi lực xiên, và hiểu khi nào công dương, âm hay bằng 0.', 'Find the work done by a force, even a slanted one, and know when work is positive, negative or 0.'),
    terms: [q('công cơ học', 'mechanical work'), q('năng lượng', 'energy'), q('jun', 'joule'), q('công dương', 'positive work'), q('công âm', 'negative work')],
    videos: [
      { kind: 'video', lang: 'vi', source: 'Tuyensinh247 - Học trực tuyến', verified: '2026-12-27', title: q('Năng lượng, công cơ học, Vật lí 10', 'Energy and mechanical work, grade 10 (Vietnamese)'), url: 'https://www.youtube.com/watch?v=a8TwGW4vEII' },
      { kind: 'video', lang: 'en', source: 'Ramesh Dhungana, PhD', verified: '2026-12-27', title: q('Công của một lực không đổi (tiếng Anh)', 'Work Done by a Constant Force | W = Fd cosθ'), url: 'https://www.youtube.com/watch?v=9BG8O8bvN18' }
    ],
    steps: {
      hook: {
        scenario: q('Bác Tư xách vali đi 200 m trên đường phẳng, mỏi nhừ tay. Thế mà vật lí bảo: lực nâng của tay bác không sinh chút công nào lên vali.', 'Mr Tu carries a suitcase 200 m along a flat road and his arm aches. Yet physics says his lifting force did no work on the suitcase.'),
        prompt: q('Vì sao lại như vậy?', 'How can that be?'),
        figure: { svg: figHook, alt: q('Người xách vali đi sang phải, lực nâng F hướng lên.', 'A person carries a suitcase to the right; the lifting force F points up.') },
        options: [
          { text: q('Vì đường phẳng nên vali không còn trọng lượng', 'On a flat road the suitcase has no weight') },
          { text: q('Vì lực hướng lên, còn vali đi ngang', 'The force points up while the suitcase goes sideways') },
          { text: q('Vì bác đi quá chậm', 'He walks too slowly') }
        ],
        answer: 1,
        reveal: q('Công đo năng lượng mà lực truyền cho vật khi vật đi theo hướng của lực. Vali không lên cao thêm, cũng không nhanh hơn, nên nó chẳng nhận thêm năng lượng. Bác mỏi vì cơ bắp phải co liên tục.', 'Work measures the energy a force passes to an object as it moves along the force. The suitcase gets no higher and no faster, so it gains no energy. His arm aches because the muscles must keep contracting.')
      },
      explore: {
        intro: q('Con đoán trước, kết quả hiện sau. Mỗi câu chỉ tính lần đoán đầu. Mọi con số là giả sử.', 'Guess first, then see the result. Only the first guess of each case counts. All numbers are made up.'),
        widget: 'p10-work/work-lab',
        tasks: [
          { id: 'p10wk-t1', auto: true, text: q('Mở Lực có sinh công không? Đoán đúng ngay lần đầu ở 4 câu.', 'Open Does the force do work? Get 4 cases right on the first guess.') },
          { id: 'p10wk-t2', auto: true, text: q('Mở Bao nhiêu jun? Đoán đúng ngay lần đầu ở 4 câu.', 'Open How many joules? Get 4 cases right on the first guess.') },
          { id: 'p10wk-t3', auto: false, text: q('Tự trả lời rồi đánh dấu: hôm nay con làm việc gì mà tay sinh công lên đồ vật?', 'Answer for yourself, then tick: what did you do today where your hand did work on something?') }
        ]
      },
      why: {
        blocks: [
          {
            type: 'chain',
            title: q('Công là gì?', 'What is work?'),
            items: [
              { svg: figGive, alt: q('Người đẩy thùng đi một đoạn, năng lượng truyền sang thùng.', 'A person pushes a crate along; energy passes to the crate.'), text: q('Lực làm vật dịch chuyển thì truyền năng lượng cho vật. Phần năng lượng ấy là **công**.', 'A force that moves an object passes energy to it. That amount of energy is **work**.') },
              { svg: figStraight, alt: q('Lực F cùng hướng quãng đường s, A = F·s.', 'Force F along the path s, A = F·s.'), text: q('Lực cùng hướng đường đi: A = F·s. Lực 1 N đẩy vật đi 1 m thì sinh công 1 J (jun).', 'Force along the path: A = F·s. A force of 1 N over 1 m does 1 J (joule) of work.') },
              { svg: figSlant, alt: q('Lực xiên góc α, chỉ phần F·cos α nằm dọc đường đi.', 'A force slanted at α; only F·cos α lies along the path.'), text: q('Lực xiên thì chỉ phần nằm dọc đường đi, F·cos α, mới sinh công. Vậy **A = F·s·cos α**.', 'With a slanted force, only the part along the path, F·cos α, does work. So **A = F·s·cos α**.') }
            ]
          },
          { type: 'check', question: mc('p10wk-c1', 'predict',
            q('Hai thùng đi cùng quãng đường, lực kéo mạnh như nhau. Dây B dựng đứng hơn dây A. Công của lực kéo B so với A thế nào?', 'Two crates move the same distance with equal pulls. Rope B is steeper than rope A. How does the work of pull B compare with A?'),
            [
              [q('Bằng nhau, vì lực và quãng đường như nhau', 'Equal, as force and distance are equal'), q('Hai lực có hướng như nhau không?', 'Do the two forces point the same way?')],
              [q('Nhỏ hơn, vì ít phần lực nằm dọc đường đi', 'Smaller, as less of it lies along the path'), q('Góc càng lớn thì cos α càng nhỏ.', 'The larger the angle, the smaller cos α.'), true],
              [q('Lớn hơn, vì kéo dựng lên thì tốn sức hơn', 'Larger, as pulling upwards takes more effort'), q('Công tính theo sức mình thấy hay theo phần lực dọc đường đi?', 'Does work count effort, or the part of the force along the path?')],
              [q('Bằng 0, vì dây bị xiên', 'It is 0, as the rope is not level'), q('Dây xiên có còn kéo thùng tới trước chút nào không?', 'Does a slanted rope still pull forwards at all?')]
            ],
            q('Bù lại, dây dựng đứng nhấc bớt thùng lên nên ma sát nhỏ đi. Kéo đồ nặng, người ta chọn góc vừa phải.', 'On the other hand, a steep rope lifts the crate a little and cuts friction. For heavy loads people pick a middling angle.'),
            { svg: figC1, alt: q('Dây A hơi xiên, dây B dựng đứng hơn.', 'Rope A slants a little, rope B is steeper.') }) },
          {
            type: 'chain',
            title: q('Công có thể âm sao?', 'Can work be negative?'),
            items: [
              { svg: figPos, alt: q('Lực ngả về phía trước, A lớn hơn 0.', 'The force leans forwards, A is above 0.'), text: q('Lực ngả về phía trước, góc nhỏ hơn 90°: công **dương**. Lực giúp vật đi tới.', 'The force leans forwards, under 90°: **positive** work. It helps the object along.') },
              { svg: figZero, alt: q('Lực vuông góc với đường đi, A bằng 0.', 'The force is at right angles to the path, A is 0.'), text: q('Lực vuông góc với đường đi: cos 90° = 0 nên công bằng 0.', 'The force is at right angles to the path: cos 90° = 0, so the work is 0.') },
              { svg: figNeg, alt: q('Lực ngả về phía sau, A nhỏ hơn 0.', 'The force leans backwards, A is below 0.'), text: q('Lực ngả về phía sau, góc lớn hơn 90°: công **âm**. Lực cản lại, lấy bớt năng lượng.', 'The force leans backwards, over 90°: **negative** work. It holds the object back and takes energy away.') }
            ]
          },
          { type: 'check', question: mc('p10wk-c2', 'explain',
            q('Ô tô phanh, bánh trượt một đoạn rồi dừng. Ma sát của mặt đường sinh công thế nào lên xe, và năng lượng chuyển động của xe đi đâu?', 'A car brakes, skids and stops. What work does the road’s friction do on the car, and where does the energy of motion go?'),
            [
              [q('Công dương, năng lượng vào động cơ', 'Positive work; energy enters the engine'), q('Ma sát hướng về đâu so với hướng xe đi?', 'Which way does friction point compared with the motion?')],
              [q('Bằng 0, vì ma sát chỉ nằm trên mặt đường', 'It is 0, as friction stays on the road surface'), q('Xe có đi thêm một đoạn trong lúc bị ma sát cản không?', 'Did the car travel while friction held it back?')],
              [q('Công âm, năng lượng biến thành nhiệt', 'Negative work; the energy turns into heat'), q('Lốp và mặt đường nóng lên, có khi bốc khói.', 'Tyres and road heat up, sometimes until they smoke.'), true],
              [q('Công âm, năng lượng mất hẳn không còn gì', 'Negative work; the energy vanishes for good'), q('Năng lượng có tự mất đi được không? Sờ thử lốp xe xem.', 'Can energy just vanish? Think of touching the tyre.')]
            ],
            q('“Lấy bớt” không phải là làm mất. Năng lượng chỉ chuyển sang dạng khác.', '“Taking energy away” does not destroy it. The energy just changes form.'),
            { svg: figC2, alt: q('Ô tô trượt sang phải, ma sát hướng sang trái.', 'A car skids right while friction points left.') }) },
          {
            type: 'chain',
            title: q('Nhiều lực, và công của trọng lực', 'Several forces, and the work of gravity'),
            items: [
              { svg: figSum, alt: q('Thùng chịu lực kéo tới trước và ma sát về sau.', 'A crate with a pull forwards and friction backwards.'), text: q('Nhiều lực cùng tác dụng: tính công từng lực, kể cả dấu, rồi cộng lại.', 'Several forces at once: find the work of each, sign included, and add.') },
              { svg: figPaths, alt: q('Rơi thẳng hay trượt dốc từ độ cao h, công trọng lực đều là P·h.', 'Straight down or along a slope from height h, gravity does P·h.'), text: q('Vật xuống thấp h thì trọng lực sinh công P·h. Rơi thẳng hay trượt dốc đều như nhau.', 'When an object comes down by h, gravity does work P·h, whether it drops straight or slides.') },
              { svg: figLift, alt: q('Nâng thùng lên đều một đoạn h.', 'Lifting a crate steadily by h.'), text: q('Nâng đều lên cao h: tay sinh công P·h, trọng lực sinh công −P·h. Tổng bằng 0 nên vật không nhanh lên.', 'Lifting steadily by h, the hand does P·h and gravity −P·h. The total is 0, so it does not speed up.') }
            ]
          },
          { type: 'callout', kind: 'real', text: q('Một bát cơm cho chừng 800 nghìn jun. Nâng xô nước 10 lít từ đất lên bàn chỉ cần chưa tới một trăm jun.', 'A bowl of rice gives about 800 thousand joules. Lifting a 10-litre bucket onto a table takes under a hundred.') }
        ]
      },
      summary: {
        figure: { svg: figSummary, alt: q('Lực xiên góc α, A = F·s·cos α.', 'A force slanted at α, A = F·s·cos α.') },
        keyPoints: [
          { svg: figSlant, alt: q('Phần lực dọc đường đi.', 'The part of the force along the path.'), text: q('A = F·s·cos α, đơn vị jun (J).', 'A = F·s·cos α, in joules (J).') },
          { svg: figNeg, alt: q('Lực ngả về sau.', 'The force leans backwards.'), text: q('Lực cản sinh công âm, lực vuông góc không sinh công.', 'A resisting force does negative work, a perpendicular one none.') },
          { svg: figPaths, alt: q('Công trọng lực theo h.', 'Gravity’s work depends on h.'), text: q('Công của trọng lực chỉ tuỳ độ cao, không tuỳ đường đi.', 'Gravity’s work depends on height, not on the path.') }
        ],
        links: [
          { lesson: 'p10-force-sum', note: q('F·cos α là một phần của lực khi phân tích theo đường đi.', 'F·cos α is one component of the force, along the path.') },
          { lesson: 'p10-newton-laws', note: q('Biết F = m·a thì tính được công làm xe tăng tốc.', 'With F = m·a you can find the work that speeds a cart up.') }
        ]
      },
      practice: {
        questions: [
          mc('p10wk-p1', 'find-error',
            q('Tú gồng hết sức đẩy bức tường suốt 10 phút, mồ hôi nhễ nhại. Tú bảo: “Lực lớn, lại đẩy lâu, nên mình sinh công rất lớn lên tường.” Tú sai ở đâu?', 'Tu pushes a wall with all his might for 10 minutes, dripping with sweat. He says: “A large force for a long time, so I did a lot of work on the wall.” Where is the mistake?'),
            [
              [q('Tú quên nhân lực với thời gian rồi đổi ra giây', 'He forgot to multiply force by time and convert to seconds'), q('Trong A = F·s·cos α có thời gian không?', 'Is there a time in A = F·s·cos α?')],
              [q('Tường quá cứng nên không có lực', 'The wall is hard, so he exerts no force on it'), q('Tay Tú có thấy tường đẩy lại không?', 'Does he feel the wall push back?')],
              [q('Tường đẩy lại nên công của Tú là số âm', 'The wall pushes back, so his work is negative'), q('Muốn có công âm thì vật có phải dịch chuyển không?', 'For negative work, must the object move?')],
              [q('Tường không đi đâu cả, nên s = 0', 'The wall goes nowhere, so s = 0'), q('Lực lớn mấy mà nhân với 0 cũng bằng 0.', 'However large the force, times 0 it is 0.'), true]
            ],
            q('Cơ thể Tú vẫn tốn năng lượng: nó thành nhiệt, nên mới đổ mồ hôi. Nhưng tường không nhận được gì.', 'Tu’s body does use energy: it becomes heat, hence the sweat. But the wall receives none.'),
            { svg: figP1, alt: q('Tú đẩy bức tường đứng yên.', 'Tu pushes a wall that stays still.') }),
          mc('p10wk-p2', 'what-if',
            q('Bạn kéo thùng bằng dây rất dốc, cos α chỉ bằng 0,25. Giờ bạn hạ dây xuống nằm ngang, lực kéo và quãng đường như cũ. Công của lực kéo đổi thế nào?', 'You drag a crate with a very steep rope, so cos α is only 0.25. Now you lower it until it is level, with the same pull and distance. How does the work of the pull change?'),
            [
              [q('Không đổi, vì lực vẫn thế', 'No change, as the pull is the same'), q('Phần lực nằm dọc đường đi có như cũ không?', 'Is the part along the path the same as before?')],
              [q('Còn một phần tư', 'It falls to a quarter'), q('Hạ dây xuống thì lực kéo tới trước nhiều hơn hay ít hơn?', 'With the rope lowered, is there more or less forward pull?')],
              [q('Tăng gấp bốn', 'It becomes four times as large'), q('cos α tăng từ 0,25 lên 1.', 'cos α goes from 0.25 up to 1.'), true],
              [q('Tăng gấp mười sáu', 'It becomes sixteen times as large'), q('Trong công thức, cos α xuất hiện mấy lần?', 'How many times does cos α appear in the formula?')]
            ],
            q('Cả lực giờ nằm dọc đường đi, không phí phần nào để nhấc thùng.', 'Now the whole pull lies along the path; none is spent lifting the crate.'),
            { svg: figP2, alt: q('Dây dốc được hạ xuống nằm ngang.', 'A steep rope is lowered until it is level.') }),
          mc('p10wk-p3', 'explain',
            q('Đường lên núi làm ngoằn ngoèo chứ không đi thẳng. So với đường thẳng, công để thắng trọng lực có ít hơn không? Vì sao người ta vẫn làm thế?', 'Mountain roads wind instead of going straight up. Compared with a straight road, is the work against gravity smaller? Why build them this way?'),
            [
              [q('Ít hơn, vì đường dài thì trọng lực yếu đi', 'Smaller, as gravity weakens on a long road'), q('Trọng lượng của xe có phụ thuộc chiều dài đường không?', 'Does the weight of a car depend on the length of the road?')],
              [q('Bằng nhau, nhưng đường dài thì cần lực nhỏ hơn', 'The same, but a longer road needs a smaller force'), q('Cùng độ cao thì cùng công. Quãng đường dài ra thì lực nhỏ lại.', 'Same height, same work. A longer path means a smaller force.'), true],
              [q('Ít hơn, vì xe chạy chậm lại ở những khúc cua', 'Smaller, as cars slow down at the many bends'), q('Công của trọng lực có phụ thuộc xe nhanh hay chậm không?', 'Does the work of gravity depend on speed?')],
              [q('Nhiều hơn, vì quãng đường xe phải đi dài hơn', 'Larger, as the car has to travel further'), q('Công của trọng lực tuỳ quãng đường hay tuỳ độ cao?', 'Does gravity’s work depend on distance or on height?')]
            ],
            q('Dốc đứng quá thì động cơ không đủ lực để leo. Đường vòng đổi quãng đường dài lấy lực nhỏ.', 'On too steep a slope the engine lacks the force to climb. A winding road trades extra distance for a smaller force.'),
            { svg: figP3, alt: q('Ngọn núi với con đường ngoằn ngoèo lên độ cao h.', 'A mountain with a winding road up to height h.') }),
          {
            id: 'p10wk-p4', type: 'numeric', kind: 'compute',
            prompt: q('Bố kéo xe trượt cỏ bằng lực 60 N, dây xiên 60° so với mặt đất. Xe đi được 12 m. Công của lực kéo là bao nhiêu? (cos 60° = 0,5)', 'Dad pulls a grass sled with 60 N, the rope at 60° to the ground. The sled moves 12 m. How much work does the pull do? (cos 60° = 0.5)'),
            figure: { svg: figP4, alt: q('Xe trượt, lực kéo 60 N xiên 60°, quãng đường 12 m.', 'A sled, a 60 N pull at 60°, a path of 12 m.') },
            answer: 360, tolerance: 0.5, unit: q('J', 'J'),
            commonErrors: [
              { value: 720, feedback: q('Cả 60 N có nằm dọc đường đi không? Dây đang xiên mà.', 'Does the whole 60 N lie along the path? The rope is slanted.') },
              { value: 30, feedback: q('Đó mới là phần lực dọc đường đi. Còn quãng đường nữa.', 'That is only the part of the force along the path. The distance is still missing.') }
            ],
            wrongFeedback: q('Tìm phần lực dọc đường đi trước, rồi nhân với quãng đường.', 'First find the part of the force along the path, then multiply by the distance.'),
            hint: q('A = 60 × 12 × 0,5.', 'A = 60 × 12 × 0.5.'),
            explain: q('Phần lực dọc đường đi: 60 × 0,5 = 30 N. Công: 30 × 12 = 360 J.', 'The part along the path: 60 × 0.5 = 30 N. Work: 30 × 12 = 360 J.')
          },
          {
            id: 'p10wk-p5', type: 'order', kind: 'predict',
            prompt: q('Xếp công của bốn lực từ nhỏ tới lớn. Công âm nhỏ hơn 0.', 'Put the work of these four forces in order, smallest first. Negative work is below 0.'),
            figure: { svg: figP5, alt: q('Ba thùng với lực hướng tới trước, hướng lên và hướng về sau.', 'Three crates with a force forwards, upwards and backwards.') },
            items: [
              { text: q('Ma sát 20 N, vật trượt 6 m', 'Friction of 20 N, sliding 6 m') },
              { text: q('Trọng lực 200 N, vật đi ngang 3 m', 'Gravity of 200 N, moving 3 m sideways') },
              { text: q('Kéo 25 N dọc đường, đi 2 m', 'A 25 N pull along a 2 m path') },
              { text: q('Kéo 10 N dọc đường, đi 8 m', 'A 10 N pull along an 8 m path') }
            ],
            wrongFeedback: q('Lực nào ngược hướng đi? Lực nào vuông góc với hướng đi?', 'Which force points against the motion? Which is at right angles to it?'),
            hint: q('Ma sát ngược hướng nên công âm. Trọng lực vuông góc với đường ngang.', 'Friction points back, so its work is negative. Gravity is at right angles to a level path.'),
            explain: q('Lần lượt là −120; 0; 50 và 80 J. Lực lớn nhất, 200 N, lại không sinh công.', 'They are −120, 0, 50 and 80 J in turn. The largest force, 200 N, does no work.')
          },
          mc('p10wk-p6', 'compute',
            q('Thùng hàng bị kéo ngang với lực 50 N, ma sát cản 32 N. Thùng đi được 4 m. Tổng công của các lực lên thùng là bao nhiêu?', 'A crate is pulled level with 50 N while friction holds back with 32 N. It moves 4 m. What is the total work done on the crate?'),
            [
              [q('72 J', '72 J'), q('Lực kéo: 200 J. Ma sát: −128 J. Cộng lại.', 'The pull: 200 J. Friction: −128 J. Add them.'), true],
              [q('200 J', '200 J'), q('Đó là công của riêng lực kéo.', 'That is the work of the pull alone.')],
              [q('328 J', '328 J'), q('Công của ma sát mang dấu gì?', 'What sign does friction’s work have?')],
              [q('128 J', '128 J'), q('Con mới tính phần ma sát lấy đi.', 'You found only what friction takes away.')]
            ],
            q('Trọng lực và lực đỡ của sàn vuông góc với đường đi nên không góp gì. Còn lại (50 − 32) × 4.', 'Gravity and the floor’s support are at right angles to the path and add nothing. That leaves (50 − 32) × 4.'),
            { svg: figP6, alt: q('Thùng bị kéo 50 N tới trước, ma sát 32 N về sau, đi 4 m.', 'A crate with 50 N forwards, 32 N of friction backwards, moving 4 m.') })
        ]
      },
      apply: {
        intro: q('Xe điện, xe đẩy hàng, vệ tinh: cứ hỏi lực hướng nào, vật đi hướng nào.', 'Electric cars, trolleys, satellites: just ask which way the force points and which way things move.'),
        questions: [
          mc('p10wk-a1', 'real-world',
            q('Xe điện xuống dốc dài mà không cần đạp phanh: động cơ quay ngược vai trò thành máy phát điện, hãm xe lại. Lực hãm sinh công âm. Năng lượng lấy từ xe đi đâu?', 'Going down a long hill, an electric car holds itself back: its motor works as a generator. That braking force does negative work. Where does the energy taken from the car go?'),
            [
              [q('Phần lớn được nạp trở lại vào pin', 'Most of it is stored back in the battery'), q('Vì thế xuống dốc, phần trăm pin có khi tăng lên.', 'So on the way down, the battery level may even rise.'), true],
              [q('Mất hẳn, không còn gì cả', 'It is lost, gone for good'), q('Dấu trừ nói năng lượng rời khỏi xe. Nó có biến mất không?', 'The minus sign says energy leaves the car. Does it vanish?')],
              [q('Làm trọng lực mạnh thêm nên xe xuống nhanh hơn', 'It makes gravity stronger, so the car goes down faster'), q('Lực hãm làm xe nhanh lên hay giữ xe lại?', 'Does a braking force speed the car up or hold it back?')],
              [q('Biến thành khối lượng làm xe nặng hơn lúc đầu', 'It becomes extra mass, making the car heavier'), q('Xuống hết dốc, xe có thêm hàng hoá gì không?', 'Has the car picked up any cargo on the way down?')]
            ],
            q('Phanh đĩa thường thì biến năng lượng ấy thành nhiệt, nên xuống đèo lâu phanh dễ cháy.', 'Ordinary disc brakes turn that energy into heat, which is why brakes can burn out on long descents.'),
            { svg: figA1, alt: q('Xe điện xuống dốc, dấu hiệu điện bên cạnh.', 'An electric car going downhill with a lightning sign.') }),
          mc('p10wk-a2', 'connect',
            q('Xe đẩy 9 kg đang đứng yên trên sàn rất trơn. Một lực ngang làm xe nhanh dần đều 2 m/s² trong 4 s. Lực ấy sinh công bao nhiêu?', 'A 9 kg cart stands on a very smooth floor. A level force speeds it up steadily at 2 m/s² for 4 s. How much work does the force do?'),
            [
              [q('72 J', '72 J'), q('Con nhân lực với thời gian. Công cần quãng đường.', 'You multiplied force by time. Work needs a distance.')],
              [q('144 J', '144 J'), q('Con lấy vận tốc cuối làm quãng đường.', 'You used the final velocity as the distance.')],
              [q('576 J', '576 J'), q('Tính quãng đường khi nhanh dần từ đứng yên, có hệ số nào phía trước a·t²?', 'For the distance from rest, what factor stands in front of a·t²?')],
              [q('288 J', '288 J'), q('F = 18 N, xe đi được 16 m.', 'F = 18 N and the cart covers 16 m.'), true]
            ],
            q('F = m·a = 9 × 2 = 18 N. s = ½·a·t² = ½ × 2 × 16 = 16 m. A = 18 × 16.', 'F = m·a = 9 × 2 = 18 N. s = ½·a·t² = ½ × 2 × 16 = 16 m. A = 18 × 16.'),
            { svg: figA2, alt: q('Xe đẩy 9 kg, gia tốc 2 m/s², thời gian 4 s.', 'A 9 kg cart, acceleration 2 m/s², time 4 s.') }),
          {
            id: 'p10wk-a3', type: 'open', kind: 'explain',
            prompt: q('Vệ tinh bay theo vòng tròn quanh Trái Đất. Trọng lực kéo nó suốt ngày đêm, vậy mà nó không nhanh lên cũng không chậm đi. Vì sao?', 'A satellite flies in a circle around the Earth. Gravity pulls it day and night, yet it neither speeds up nor slows down. Why?'),
            figure: { svg: figA3, alt: q('Vệ tinh trên quỹ đạo tròn, trọng lực hướng vào tâm, vận tốc dọc theo vòng tròn.', 'A satellite on a circular orbit: gravity points to the centre, velocity along the circle.') },
            points: [
              q('Trọng lực luôn hướng về tâm Trái Đất.', 'Gravity always points to the centre of the Earth.'),
              q('Vệ tinh đi dọc vòng tròn, nên trọng lực vuông góc với hướng đi.', 'The satellite moves along the circle, so gravity is at right angles to its motion.'),
              q('Vậy trọng lực không sinh công, vệ tinh không được thêm hay mất năng lượng.', 'So gravity does no work, and the satellite gains and loses no energy.')
            ],
            model: q('Trọng lực kéo vệ tinh về phía tâm Trái Đất, còn vệ tinh đi dọc theo vòng tròn. Hai hướng ấy luôn vuông góc nên trọng lực không sinh công. Không nhận thêm, không mất bớt năng lượng, vệ tinh giữ nguyên tốc độ. Trọng lực chỉ bẻ cong đường đi.', 'Gravity pulls the satellite towards the centre of the Earth, while it moves along the circle. The two are always at right angles, so gravity does no work. With no energy gained or lost, the speed stays the same. Gravity only bends the path.'),
            explain: q('Nếu quỹ đạo hình bầu dục, có lúc vệ tinh đi gần lại Trái Đất. Lúc ấy trọng lực sinh công dương và nó nhanh lên.', 'On an oval orbit the satellite sometimes moves closer to the Earth. Then gravity does positive work and it speeds up.')
          }
        ],
        mission: q('Con buộc dây vào hộp sách rồi kéo đi trên sàn: một lần dây gần nằm ngang, một lần dây dựng đứng hơn. Lần nào hộp dễ đi tới hơn? Con giải thích cho bố mẹ nghe.', 'Tie a string to a box of books and drag it over the floor: once with the string nearly level, once much steeper. Which moves it forwards more easily? Explain it to your parents.')
      },
      review: {
        cards: [
          { id: 'p10wk-r1', front: q('Công của một lực tính thế nào?', 'How do you find the work of a force?'), back: q('A = F·s·cos α, với α là góc giữa lực và hướng đi. Đơn vị jun.', 'A = F·s·cos α, where α is the angle between force and motion. In joules.') },
          { id: 'p10wk-r2', front: q('Khi nào có lực mà không có công?', 'When is there a force but no work?'), back: q('Khi vật không dịch chuyển, hoặc lực vuông góc với hướng đi.', 'When nothing moves, or the force is at right angles to the motion.') },
          { id: 'p10wk-r3', front: q('Công âm nghĩa là gì?', 'What does negative work mean?'), back: q('Lực cản lại chuyển động và lấy bớt năng lượng của vật.', 'The force opposes the motion and takes energy from the object.') },
          { id: 'p10wk-r4', front: q('Vật xuống thấp h, trọng lực sinh công bao nhiêu?', 'An object comes down by h. How much work does gravity do?'), back: q('P·h, dù rơi thẳng hay trượt theo dốc.', 'P·h, whether it falls straight or slides down a slope.') },
          { id: 'p10wk-r5', front: q('Nhiều lực cùng tác dụng thì tính tổng công thế nào?', 'How do you find the total work of several forces?'), back: q('Tính công từng lực, giữ đúng dấu, rồi cộng lại.', 'Find the work of each, keep the signs, and add them.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
