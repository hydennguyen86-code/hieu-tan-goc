/* Lesson: p10-momentum — Động lượng và xung lượng của lực (Vật lí 10, Chương V, Bài 28). */
/* Kiến thức chuẩn của chương trình Vật lí 10; mọi số liệu, tên người, tình huống là giả sử, tự đặt. Không chép câu chữ hay bài tập của sách.
 * Không dùng câu sinh theo tham số (hình phải vẽ theo từng tình huống). Không dùng PhET. Hình vẽ từ số liệu, test đo lại từ SVG.
 * Video: tên và link lấy từ YouTube ngày 2026-12-27, chưa ai xem hết. */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card, M = KL.widgets['p10-momentum/hit-lab'].model, D = M.draw, num = M.num;
  var path = D.path, dot = D.dot, r1 = D.r1;
  var INK = '#0f172a', RED = '#dc2626', BLUE = '#1d4ed8', GREEN = '#15803d', ORANGE = '#b45309', GREY = '#94a3b8';
  function nb(s) { return s.replace(/(\d) (kg·m\/s|kN|N|J|km\/h|m\/s²|m\/s|km|cm|kg|m|s|giây|seconds?)(?![a-zà-ỹ\/])/g, '$1\u00a0$2'); }
  function q(vi, en) { return { vi: nb(vi), en: nb(en) }; }
  function lab(x, y, vi, en, fill, anchor) { return S.t(x, y, nb(vi), nb(en), { size: 22, weight: 700, fill: fill || INK, anchor: anchor }); }
  function same(x, y, s, fill, size) { return S.t(x, y, nb(s), nb(s), { size: size || 22, weight: 800, fill: fill || INK }); }
  function go(x1, y1, x2, y2, c, w) { return S.arrow(x1, y1, x2, y2, c || BLUE, w || 6); }
  function ground(y, c) { return path('M12,' + y + ' H388', c || GREY, 4); }
  function person(x, y, c) { return dot(x, y - 40, 8, '#f2c79b') + path('M' + x + ',' + (y - 30) + ' V' + (y - 14), c, 10, ' stroke-linecap="round"') + path('M' + (x - 6) + ',' + y + ' L' + x + ',' + (y - 13) + ' L' + (x + 6) + ',' + y, INK, 4, ' stroke-linejoin="round"'); }

  var DASH = ' stroke-dasharray="6 5"', cart = M.cart, block = M.block;
  function box(x, y, w, h, c) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="5" fill="' + (c || '#fdba74') + '" stroke="' + INK + '" stroke-width="2.5"/>'; }
  function road(y) { return path('M20,' + y + ' H380', GREY, 4); }
  function ball(x, y, c) { return dot(x, y, 15, c || '#f97316'); }
  function man(x, y, bent) { return dot(x, y - (bent ? 82 : 104), 13, '#fcd3a5') + (bent ? path('M' + x + ',' + (y - 68) + ' L' + (x - 12) + ',' + (y - 34) + ' L' + (x + 16) + ',' + (y - 22) + ' L' + x + ',' + (y - 3), '#7c3aed', 9) : path('M' + x + ',' + (y - 90) + ' V' + (y - 3), '#7c3aed', 9)); }
  function bar(x, y, k) { return '<rect class="ke" data-k="' + k + '" x="' + x + '" y="' + y + '" width="' + k * 4.6 + '" height="20" fill="#93c5fd" stroke="' + INK + '" stroke-width="2"/>'; }
  /** Axes for a force-time picture. */
  function axes(x, y) { return path('M' + x + ',20 V' + y + ' H384', INK, 3) + same(x - 16, 34, 'F') + same(372, y + 26, 't'); }

  var figHook = card(road(150) + man(110, 148, false) + man(280, 148, true) + go(60, 40, 60, 120, GREEN) + go(230, 40, 230, 120, GREEN) + same(195, 90, '?', RED, 34), 168);

  /* learning part 1: momentum */
  var figP = card(road(130) + cart(110, 128, 6, 3) + same(110, 74, 'm') + same(184, 94, 'v', GREEN) + same(300, 76, 'p = m·v', RED, 28), 148);
  var figSign = card(road(120) + cart(90, 118, 3, 3) + cart(310, 118, 3, -3) + same(90, 66, 'p > 0', RED) + same(310, 66, 'p < 0', RED) + go(130, 152, 270, 152, INK) + same(292, 160, '+'), 172);
  var figBack = card(path('M360,20 V130', INK, 9) + ball(200, 44) + go(222, 44, 300, 44, GREEN) + ball(200, 108) + go(178, 108, 100, 108, GREEN) + same(150, 52, '+p', GREEN) + same(250, 116, '−p', GREEN) + same(200, 164, 'Δp = −p − p = −2p', RED), 180);

  /* learning part 2: impulse */
  var figNewton = card(road(130) + cart(80, 128, 4, 1) + cart(280, 128, 4, 4) + go(130, 60, 240, 60, BLUE) + same(184, 48, 'F·Δt', BLUE) + same(80, 164, 'p', GREEN) + same(290, 164, 'p + Δp', GREEN), 178);
  var figArea = card(axes(60, 160) + block(80, 160, 1, 40, 60, 3, '#fca5a5') + block(200, 160, 3, 40 / 3, 50, 3, '#93c5fd') + lab(256, 74, 'cùng diện tích', 'equal areas', RED), 196);
  var figSoft = card(axes(60, 160) + block(80, 160, 1, 40, 60, 3, '#fca5a5') + block(200, 160, 3, 40 / 3, 50, 3, '#93c5fd') + lab(200, 60, 'cứng', 'hard', RED) + lab(330, 92, 'mềm', 'soft', BLUE), 196);
  var figLong = card(road(150) + ball(70, 134) + ball(170, 134) + path('M40,60 L66,116 M140,60 L166,116', '#7c3aed', 9) + go(90, 90, 150, 90, BLUE) + go(192, 134, 340, 134, GREEN) + lab(268, 50, 'theo bóng thật lâu', 'stay with the ball', BLUE), 168);

  var figVersus = card(path('M20,76 H230 M20,166 H230', GREY, 4) + cart(80, 74, 10, 1) + bar(250, 34, 5) + cart(80, 164, 2, 5) + bar(250, 124, 25) + same(196, 44, 'p', GREEN) + same(196, 134, 'p', GREEN) + lab(312, 80, 'động năng', 'kinetic energy', BLUE), 186);

  /* questions */
  var figC1 = card(path('M170,20 V120 M370,20 V120', INK, 9) + ball(146, 50) + go(40, 50, 120, 50, GREEN) + go(120, 96, 50, 96, GREEN) + ball(346, 70) + go(240, 70, 320, 70, GREEN) + lab(110, 148, 'bật lại', 'bounces back') + lab(296, 148, 'dính tường', 'sticks to it'), 180);
  var figC2 = card(ball(110, 70) + go(30, 70, 86, 70, GREEN) + '<path d="M150,36 Q190,30 196,70 Q190,110 150,104 Q168,70 150,36 Z" fill="#92400e" stroke="' + INK + '" stroke-width="2.5"/>' + go(214, 70, 300, 70, BLUE) + lab(276, 112, 'tay rụt về', 'hand moves back', BLUE), 150);
  var figP1 = card(path('M330,20 V130', INK, 9) + ball(200, 44) + go(222, 44, 290, 44, GREEN) + ball(200, 108) + go(178, 108, 110, 108, GREEN) + same(130, 50, '6 m/s', GREEN) + same(260, 114, '6 m/s', GREEN) + lab(62, 78, '0,5 kg', '0.5 kg'), 146);
  var figP2 = card(box(30, 130, 140, 16, '#93c5fd') + box(230, 98, 140, 48, '#93c5fd') + go(100, 30, 100, 116, GREEN) + go(300, 30, 300, 86, GREEN) + same(100, 176, 't') + same(300, 176, '3t') + same(200, 90, '?', RED, 32), 190);
  var figP3 = card('<path d="M40,70 H300 L330,70 L306,118 H64 Z" fill="#94a3b8" stroke="' + INK + '" stroke-width="2.5" stroke-linejoin="round"/>' + box(60, 34, 44, 34, '#f8fafc') + path('M10,126 H390', '#0ea5e9', 5) + go(150, 50, 240, 50, GREEN) + same(260, 58, 'v', GREEN) + same(360, 60, '?', RED, 32), 144);
  var figP4 = card(ball(200, 80) + go(60, 60, 170, 60, GREEN) + go(170, 104, 40, 104, BLUE) + same(110, 44, '15 m/s', GREEN) + same(110, 138, '20 m/s', BLUE) + lab(280, 80, '0,4 kg', '0.4 kg'), 156);
  var figP5 = card([[60, 1, 6], [160, 3, 3], [260, 7, 2]].map(function (k) { return '<g transform="translate(' + k[0] + ' 90) scale(0.7)">' + cart(0, 0, k[1], k[2] * 0.8) + '</g>'; }).join('') + dot(352, 50, 9, '#fcd3a5') + path('M352,60 V76 L344,90 M352,76 L360,90', '#7c3aed', 5) + road(92) + same(200, 130, '?', RED, 30), 148);
  var figP6 = card(box(150, 24, 70, 36, '#94a3b8') + path('M220,42 H330', '#92400e', 10) + go(120, 24, 120, 76, GREEN) + same(76, 56, '5 m/s', GREEN) + path('M185,84 V130 M173,84 H197', INK, 5) + box(110, 112, 150, 40, '#d6a26a') + lab(330, 90, '0,6 kg', '0.6 kg') + lab(330, 142, '0,02 s', '0.02 s'), 176);
  var figA1 = card(dot(130, 66, 22, '#fcd3a5') + path('M130,90 V150 M130,108 L176,120', '#7c3aed', 10) + dot(214, 84, 42, '#e2e8f0') + path('M270,40 L300,150', INK, 6) + go(60, 66, 100, 66, GREEN) + lab(338, 60, 'túi khí', 'airbag') + same(214, 92, '?', RED, 30), 168);
  var figA2 = card(road(170) + ball(130, 26) + go(130, 50, 130, 140, GREEN) + lab(66, 90, '3,2 m', '3.2 m') + lab(210, 90, '0,5 kg', '0.5 kg') + lab(320, 90, '0,1 s', '0.1 s') + same(320, 40, 'F = ?', RED), 186);
  var figA3 = card(path('M40,120 H170', '#dc2626', 14) + path('M170,120 L210,112 V128 Z', INK, 6) + path('M216,120 Q300,96 380,130 M216,116 Q300,80 380,96', '#38bdf8', 5) + dot(100, 58, 13, '#fcd3a5') + path('M100,72 V118 L84,160 M100,118 L116,160', '#7c3aed', 8) + go(150, 84, 90, 84, RED) + go(250, 60, 320, 60, GREEN) + same(180, 92, '?', RED), 176);
  var figSummary = card(same(200, 44, 'p = m·v', RED, 28) + same(200, 88, 'F·Δt = Δp', BLUE, 28) + ball(110, 130) + go(132, 130, 190, 130, GREEN) + ball(230, 130) + go(252, 130, 340, 130, GREEN), 162);

  function mc(id, kind, prompt, options, explain, figure) {   // options: [text, feedback, true for the right one]
    var o = { id: id, type: 'mcq', kind: kind, prompt: prompt, options: options.map(function (x) { var r = { text: x[0], feedback: x[1] }; if (x[2]) r.correct = true; return r; }), explain: explain };
    if (figure) o.figure = figure;
    return o;
  }

  KL.registerLesson({
    id: 'p10-momentum',
    version: 1,
    minutes: 35,
    summary: q('Con tính được động lượng, biết nó có hướng, và hiểu vì sao kéo dài thời gian va chạm thì lực nhỏ đi.', 'Find momentum, know that it has a direction, and see why a longer hit means a smaller force.'),
    terms: [q('động lượng', 'momentum'), q('xung lượng của lực', 'impulse'), q('độ biến thiên', 'change'), q('lực trung bình', 'average force')],
    videos: [
      { kind: 'video', lang: 'vi', source: 'Phạm Minh Khoa', verified: '2026-12-27', title: q('Động lượng, Vật lí 10', 'Momentum, grade 10 (Vietnamese)'), url: 'https://www.youtube.com/watch?v=pPtxtIGoB5Y' },
      { kind: 'video', lang: 'en', source: 'Jonathan Robinson', verified: '2026-12-27', title: q('Động lượng và xung lượng trong va chạm (tiếng Anh)', 'Conservation of Momentum and Impulse in Collisions | A Level Maths Mechanics'), url: 'https://www.youtube.com/watch?v=iWj-FGCF2Mo' }
    ],
    steps: {
      hook: {
        scenario: q('Con nhảy từ bậc thềm xuống đất. Co gối thì êm ru. Để thẳng chân thì điếng cả người, dù nhảy từ đúng chỗ ấy.', 'You jump off a step. Bend your knees and the landing is soft. Keep your legs straight and it really jars, from the very same step.'),
        prompt: q('Co gối giúp được gì?', 'What do bent knees do?'),
        figure: { svg: figHook, alt: q('Hai người đáp đất: một người thẳng chân, một người co gối.', 'Two people landing: one with straight legs, one with bent knees.') },
        options: [
          { text: q('Người nhẹ đi khi co gối', 'You get lighter when you bend') },
          { text: q('Người dừng lại từ từ, nên lực nhỏ hơn', 'You stop more gradually, so the force is smaller') },
          { text: q('Người rơi chậm hơn từ trên xuống', 'You fall more slowly on the way down') }
        ],
        answer: 1,
        reveal: q('Lúc chạm đất, hai lần đều rơi nhanh như nhau và đều phải dừng hẳn. Co gối kéo dài lúc dừng ấy ra. Cùng một việc phải làm, có nhiều thời gian hơn thì chỉ cần lực nhỏ.', 'Both times you reach the ground equally fast and must stop. Bending your knees stretches that stop out. It is the same job, and with more time a small force is enough.')
      },
      explore: {
        intro: q('Con đoán trước, kết quả hiện sau. Mỗi câu chỉ tính lần đoán đầu. Mọi con số là giả sử.', 'Guess first, then see the result. Only the first guess of each case counts. All numbers are made up.'),
        widget: 'p10-momentum/hit-lab',
        tasks: [
          { id: 'p10mm-t1', auto: true, text: q('Mở Xe nào khó dừng hơn? Đoán đúng ngay lần đầu ở 4 câu.', 'Open Which is harder to stop? Get 4 cases right on the first guess.') },
          { id: 'p10mm-t2', auto: true, text: q('Mở Cú va chạm. Đoán đúng ngay lần đầu ở 4 câu.', 'Open The hit. Get 4 cases right on the first guess.') },
          { id: 'p10mm-t3', auto: false, text: q('Tự trả lời rồi đánh dấu: con đã từng rụt tay lại khi bắt vật gì chưa?', 'Answer for yourself, then tick: have you ever drawn your hands back while catching something?') }
        ]
      },
      why: {
        blocks: [
          {
            type: 'chain',
            title: q('Động lượng là gì?', 'What is momentum?'),
            items: [
              { svg: figP, alt: q('Xe khối lượng m chạy với vận tốc v.', 'A cart of mass m moving at velocity v.'), text: q('Vật càng nặng, càng nhanh thì càng khó dừng. **Động lượng** đo điều đó: p = m·v, đơn vị kg·m/s.', 'The heavier and faster, the harder to stop. **Momentum** measures that: p = m·v, in kg·m/s.') },
              { svg: figSign, alt: q('Xe chạy sang phải có p dương, sang trái có p âm.', 'A cart going right has positive p, going left negative p.'), text: q('Động lượng có hướng, cùng hướng với vận tốc. Chọn một chiều dương, chạy ngược lại thì p mang dấu trừ.', 'Momentum has a direction, that of the velocity. Pick a positive way; moving the other way gives a minus sign.') },
              { svg: figBack, alt: q('Bóng đập tường bật ngược lại, động lượng từ cộng p thành trừ p.', 'A ball bounces off a wall; its momentum goes from plus p to minus p.'), text: q('Bóng bật ngược lại với tốc độ cũ: p đổi dấu. Phần thay đổi lớn gấp hai lần p.', 'A ball bouncing back at the same speed: p changes sign. The change is twice as large as p.') }
            ]
          },
          { type: 'check', question: mc('p10mm-c1', 'predict',
            q('Hai quả bóng giống nhau bay tới tường nhanh như nhau. Một quả bật ngược lại, một quả là đất nặn nên dính luôn. Quả nào có động lượng thay đổi nhiều hơn?', 'Two equal balls hit a wall at the same speed. One bounces straight back; the other is clay and sticks. Whose momentum changes more?'),
            [
              [q('Quả dính, vì nó mất hết vận tốc', 'The clay one, as it loses all its speed'), q('Quả kia cũng phải dừng lại đã. Rồi sau đó thì sao?', 'The other must stop first as well. And then what?')],
              [q('Quả bật lại, vì vận tốc còn đổi cả chiều', 'The bouncing one, as its velocity also reverses'), q('Nó phải dừng, rồi còn phải tăng tốc về phía ngược lại.', 'It has to stop and then speed up the other way.'), true],
              [q('Bằng nhau, vì cùng khối lượng và tốc độ lúc đầu', 'Equal, as mass and starting speed are the same'), q('Lúc đầu như nhau. Còn lúc sau có như nhau không?', 'They start alike. Do they end alike?')],
              [q('Quả bật lại không đổi, vì vẫn nhanh như cũ', 'The bouncing one has none, as its speed is unchanged'), q('Tốc độ như cũ, nhưng hướng có như cũ không?', 'The speed is the same, but is the direction?')]
            ],
            q('Vì vậy cú bật lại đẩy tường mạnh hơn cú dính.', 'That is why a bounce pushes the wall harder than a splat.'),
            { svg: figC1, alt: q('Một quả bóng bật lại, một quả dính vào tường.', 'One ball bounces back, one sticks to the wall.') }) },
          {
            type: 'chain',
            title: q('Cái gì làm động lượng thay đổi?', 'What changes momentum?'),
            items: [
              { svg: figNewton, alt: q('Lực F tác dụng trong thời gian Δt làm động lượng tăng thêm Δp.', 'Force F acting for a time Δt adds Δp of momentum.'), text: q('Từ F = m·a suy ra **F·Δt = Δp**. Tích F·Δt gọi là **xung lượng** của lực.', 'From F = m·a comes **F·Δt = Δp**. The product F·Δt is called the **impulse**.') },
              { svg: figArea, alt: q('Hai hình chữ nhật cùng diện tích: một cao và hẹp, một thấp và rộng.', 'Two rectangles of equal area: one tall and narrow, one low and wide.'), text: q('Trên đồ thị lực theo thời gian, xung lượng là diện tích. Cao mà hẹp có thể bằng thấp mà rộng.', 'On a force–time graph the impulse is the area. Tall and narrow can equal low and wide.') },
              { svg: figSoft, alt: q('Va chạm cứng: lực lớn, thời gian ngắn. Va chạm mềm: lực nhỏ, thời gian dài.', 'A hard hit: large force, short time. A soft hit: small force, long time.'), text: q('Phải dừng cùng một động lượng thì kéo dài thời gian sẽ hạ lực xuống.', 'To stop the same momentum, stretching the time brings the force down.') }
            ]
          },
          { type: 'check', question: mc('p10mm-c2', 'explain',
            q('Người bắt bóng giỏi thường rụt tay về theo quả bóng khi bắt. Làm vậy đỡ đau tay hơn nhiều. Vì sao?', 'Good catchers draw their hands back with the ball as they catch it. It hurts far less. Why?'),
            [
              [q('Rụt tay làm cho quả bóng nhẹ đi', 'Drawing back makes the ball lighter'), q('Khối lượng quả bóng có đổi trong lúc bắt không?', 'Does the ball’s mass change during the catch?')],
              [q('Động lượng của bóng cần triệt tiêu sẽ ít đi', 'There is less momentum to take away'), q('Trước khi chạm tay, bóng bay nhanh hay chậm có do tay không?', 'Before it touches the hand, does the hand decide its speed?')],
              [q('Bóng dừng lâu hơn nên lực lên tay nhỏ lại', 'The ball takes longer to stop, so the force is smaller'), q('Cùng Δp, Δt dài ra thì F giảm.', 'Same Δp, longer Δt, smaller F.'), true],
              [q('Bóng bật ra khỏi tay nên không kịp gây đau', 'The ball bounces off before it can hurt'), q('Bắt dính bóng thì bóng có bật ra không?', 'In a clean catch, does the ball bounce off?')]
            ],
            q('Găng tay bắt bóng dày và mềm cũng làm đúng việc ấy.', 'A thick, soft glove does the very same job.'),
            { svg: figC2, alt: q('Bóng bay vào găng, tay rụt về phía sau.', 'A ball flies into a glove while the hand moves back.') }) },
          {
            type: 'chain',
            title: q('Tăng động lượng, và so với động năng', 'Building momentum, and kinetic energy'),
            items: [
              { svg: figLong, alt: q('Chân đi theo bóng một đoạn dài, bóng bay nhanh.', 'The foot stays with the ball for longer and the ball flies fast.'), text: q('Đã đá hết sức mà muốn bóng nhanh hơn, hãy đưa chân theo bóng lâu hơn. Δt dài thêm thì Δp lớn thêm.', 'Already kicking your hardest? Follow through with the ball for longer. More Δt gives more Δp.') },
              { svg: figVersus, alt: q('Xe nặng chậm và xe nhẹ nhanh có cùng động lượng, nhưng xe nhanh có nhiều động năng hơn.', 'A heavy slow cart and a light fast one share the same momentum, but the fast one has more kinetic energy.'), text: q('Hai xe cùng động lượng chưa chắc cùng động năng. Xe nhẹ mà nhanh có động năng lớn hơn.', 'Equal momentum need not mean equal kinetic energy. The light, fast cart has more.') }
            ]
          },
          { type: 'callout', kind: 'myth', text: q('Động lượng không phải động năng. Động lượng có hướng và đi theo v. Động năng không có hướng và đi theo v².', 'Momentum is not kinetic energy. Momentum has a direction and goes with v. Kinetic energy has none and goes with v².') }
        ]
      },
      summary: {
        figure: { svg: figSummary, alt: q('p = m·v và F·Δt = Δp.', 'p = m·v and F·Δt = Δp.') },
        keyPoints: [
          { svg: figP, alt: q('p = m·v.', 'p = m·v.'), text: q('Động lượng p = m·v, cùng hướng với vận tốc.', 'Momentum p = m·v points along the velocity.') },
          { svg: figNewton, alt: q('F·Δt = Δp.', 'F·Δt = Δp.'), text: q('Lực nhân thời gian bằng phần động lượng thay đổi.', 'Force times time equals the change in momentum.') },
          { svg: figSoft, alt: q('Mềm: lực nhỏ, lâu.', 'Soft: small force, long time.'), text: q('Cùng Δp: thời gian dài hơn thì lực nhỏ hơn.', 'Same Δp: a longer time means a smaller force.') }
        ],
        links: [
          { lesson: 'p10-newton-laws', note: q('F·Δt = Δp là F = m·a viết theo cách khác.', 'F·Δt = Δp is F = m·a written another way.') },
          { lesson: 'p10-action-reaction', note: q('Bóng đẩy tường mạnh bao nhiêu, tường đẩy bóng mạnh bấy nhiêu.', 'The wall pushes the ball as hard as the ball pushes the wall.') }
        ]
      },
      practice: {
        questions: [
          mc('p10mm-p1', 'find-error',
            q('Bóng 0,5 kg bay tới tường với 6 m/s rồi bật ngược lại 6 m/s. Tú viết: “Trước và sau đều 3 kg·m/s, vậy động lượng không đổi.” Tú sai ở đâu?', 'A 0.5 kg ball hits a wall at 6 m/s and bounces straight back at 6 m/s. Tu writes: “3 kg·m/s before and after, so the momentum has not changed.” Where is the mistake?'),
            [
              [q('Tú phải bình phương vận tốc rồi mới nhân với khối lượng', 'He must square the speed before multiplying by the mass'), q('Bình phương là của động năng. Còn p thì sao?', 'Squaring belongs to kinetic energy. What about p?')],
              [q('Bật lại thì bóng nhẹ đi nên p phải nhỏ hơn', 'After bouncing the ball is lighter, so p must be smaller'), q('Bóng có rơi mất miếng nào không?', 'Did the ball lose a piece?')],
              [q('0,5 × 6 không phải bằng 3', '0.5 × 6 is not 3'), q('Một nửa của 6 là mấy?', 'What is half of 6?')],
              [q('Tú quên chiều: sau khi bật, p là −3', 'He forgot direction: after the bounce p is −3'), q('Từ +3 sang −3, phần thay đổi có độ lớn 6 kg·m/s.', 'From +3 to −3 the change has size 6 kg·m/s.'), true]
            ],
            q('Tường đã phải đẩy bóng thì bóng mới quay đầu. Có lực đẩy thì động lượng không thể giữ nguyên.', 'The wall had to push the ball to turn it round. With a push, momentum cannot stay the same.'),
            { svg: figP1, alt: q('Bóng 0,5 kg bay tới và bật lại, đều 6 m/s.', 'A 0.5 kg ball flying in and bouncing back, both at 6 m/s.') }),
          mc('p10mm-p2', 'what-if',
            q('Vận động viên rơi xuống nệm và dừng hẳn. Thay nệm dày hơn, thời gian dừng dài gấp ba. Lực trung bình làm dừng thay đổi thế nào?', 'An athlete drops onto a mat and stops. A thicker mat makes the stop last three times as long. How does the average stopping force change?'),
            [
              [q('Không đổi, vì người vẫn nặng như thế', 'No change, as the athlete weighs the same'), q('Δp như cũ, nhưng Δt thì sao?', 'Δp is the same, but what about Δt?')],
              [q('Gấp ba, vì nệm dày gấp ba', 'Three times, as the mat is thicker'), q('Nệm dày thì êm hơn hay đau hơn?', 'Does a thicker mat feel softer or harder?')],
              [q('Còn một phần ba', 'A third'), q('F = Δp : Δt, mẫu số gấp ba.', 'F = Δp : Δt, with three times the denominator.'), true],
              [q('Còn một phần chín', 'A ninth'), q('Trong F·Δt = Δp, thời gian có bình phương không?', 'Is the time squared in F·Δt = Δp?')]
            ],
            q('Vì vậy nệm nhảy cao dày tới cả mét.', 'That is why high-jump mats are close to a metre thick.'),
            { svg: figP2, alt: q('Nệm mỏng dừng trong thời gian t, nệm dày dừng trong 3t.', 'A thin mat stops in time t, a thick one in 3t.') }),
          mc('p10mm-p3', 'explain',
            q('Tàu chở dầu chạy khá chậm, vậy mà phải tắt máy từ cách bến nhiều kilômét. Vì sao?', 'An oil tanker moves quite slowly, yet it must cut its engines many kilometres before port. Why?'),
            [
              [q('Dầu trong tàu sánh qua sánh lại đẩy tàu đi tiếp', 'The oil sloshing inside pushes the ship on'), q('Nếu chở quặng sắt thay cho dầu, tàu có dừng nhanh hơn không?', 'With iron ore instead of oil, would it stop sooner?')],
              [q('Khối lượng khổng lồ nên động lượng rất lớn', 'Its huge mass gives it enormous momentum'), q('Lực cản của nước có hạn nên cần thời gian rất dài.', 'The water’s drag is limited, so it takes a very long time.'), true],
              [q('Nước ở gần bến không cản được tàu', 'Water near a port cannot slow a ship'), q('Nước gần bến có khác gì nước ngoài khơi không?', 'Is water near port any different from water offshore?')],
              [q('Tàu chạy chậm thì động lượng luôn nhỏ', 'A slow ship always has little momentum'), q('p = m·v. Con thử nghĩ m lớn cỡ nào.', 'p = m·v. Think how large m is.')]
            ],
            q('Tàu lớn nặng tới vài trăm nghìn tấn. Chân vịt quay ngược hết cỡ cũng phải mất hơn chục phút.', 'A big one has a mass of a few hundred thousand tonnes. Even with the propeller in full reverse it takes over ten minutes.'),
            { svg: figP3, alt: q('Tàu chở dầu lớn đang chạy chậm.', 'A large oil tanker moving slowly.') }),
          {
            id: 'p10mm-p4', type: 'numeric', kind: 'compute',
            prompt: q('Bóng 0,4 kg đang bay tới với 15 m/s thì bị sút ngược trở lại với 20 m/s. Động lượng của bóng thay đổi một lượng có độ lớn bao nhiêu?', 'A 0.4 kg ball flies in at 15 m/s and is kicked straight back at 20 m/s. How large is the change in its momentum?'),
            figure: { svg: figP4, alt: q('Bóng 0,4 kg bay tới 15 m/s, bay ngược lại 20 m/s.', 'A 0.4 kg ball coming in at 15 m/s and going back at 20 m/s.') },
            answer: 14, tolerance: 0.05, unit: q('kg·m/s', 'kg·m/s'),
            commonErrors: [
              { value: 2, feedback: q('Con trừ hai tốc độ. Hai vận tốc ấy ngược chiều nhau mà.', 'You subtracted the speeds. But those two velocities point opposite ways.') },
              { value: 8, feedback: q('Đó là động lượng lúc sau. Còn lúc trước nữa.', 'That is the momentum afterwards. There was some before, too.') }
            ],
            wrongFeedback: q('Chọn chiều dương, viết vận tốc trước và sau kèm dấu, rồi lấy sau trừ trước.', 'Choose a positive way, write both velocities with signs, then take after minus before.'),
            hint: q('Trước: +15 m/s. Sau: −20 m/s.', 'Before: +15 m/s. After: −20 m/s.'),
            explain: q('Δp = 0,4 × (−20) − 0,4 × 15 = −8 − 6 = −14. Độ lớn 14 kg·m/s, dấu trừ là chiều sút.', 'Δp = 0.4 × (−20) − 0.4 × 15 = −8 − 6 = −14. The size is 14 kg·m/s; the minus sign is the way of the kick.')
          },
          {
            id: 'p10mm-p5', type: 'order', kind: 'predict',
            prompt: q('Xếp theo động lượng từ nhỏ tới lớn.', 'Put these in order of momentum, smallest first.'),
            figure: { svg: figP5, alt: q('Ba xe to nhỏ khác nhau và một em bé đi bộ.', 'Three carts of different sizes and a child walking.') },
            items: [
              { text: q('Bóng 0,5 kg bay 8 m/s', 'A 0.5 kg ball at 8 m/s') },
              { text: q('Xe 3 kg chạy 3 m/s', 'A 3 kg cart at 3 m/s') },
              { text: q('Xe 7 kg chạy 2 m/s', 'A 7 kg cart at 2 m/s') },
              { text: q('Bé 40 kg đi 0,5 m/s', 'A 40 kg child at 0.5 m/s') }
            ],
            wrongFeedback: q('Nhân khối lượng với vận tốc của từng vật.', 'Multiply mass by speed for each.'),
            hint: q('Nặng mà chậm vẫn có thể có động lượng lớn.', 'Something heavy and slow can still have a lot of momentum.'),
            explain: q('Lần lượt 4; 9; 14 và 20 kg·m/s. Vật chậm nhất lại có động lượng lớn nhất.', 'They are 4, 9, 14 and 20 kg·m/s in turn. The slowest has the most momentum.')
          },
          mc('p10mm-p6', 'compute',
            q('Đầu búa 0,6 kg đập vào đinh với 5 m/s rồi dừng hẳn sau 0,02 s. Lực trung bình giữa búa và đinh là bao nhiêu?', 'A 0.6 kg hammer head hits a nail at 5 m/s and stops in 0.02 s. What is the average force between hammer and nail?'),
            [
              [q('150 N', '150 N'), q('Δp = 3 kg·m/s, chia cho 0,02 s.', 'Δp = 3 kg·m/s, divided by 0.02 s.'), true],
              [q('250 N', '250 N'), q('Con chia vận tốc cho thời gian. Còn thiếu khối lượng.', 'You divided speed by time. The mass is missing.')],
              [q('3 N', '3 N'), q('Đó mới là động lượng của búa.', 'That is just the hammer’s momentum.')],
              [q('0,06 N', '0.06 N'), q('Con nhân với thời gian. F·Δt = Δp thì F bằng gì?', 'You multiplied by the time. If F·Δt = Δp, what is F?')]
            ],
            q('Tay chỉ cầm cây búa nhẹ, vậy mà đinh chịu lực như bị một vật 15 kg đè lên. Bí quyết là thời gian rất ngắn.', 'The hammer is light, yet the nail feels a force like the weight of 15 kg. The secret is the very short time.'),
            { svg: figP6, alt: q('Búa 0,6 kg đập đinh với 5 m/s, dừng trong 0,02 s.', 'A 0.6 kg hammer hits a nail at 5 m/s and stops in 0.02 s.') })
        ]
      },
      apply: {
        intro: q('Túi khí, mũ bảo hiểm, vòi cứu hoả: tất cả đều là chuyện động lượng và thời gian.', 'Airbags, helmets, fire hoses: all of them are about momentum and time.'),
        questions: [
          mc('p10mm-a1', 'real-world',
            q('Khi xe đâm mạnh, đầu người đang lao tới và phải dừng lại. Có túi khí thì động lượng mà đầu phải mất có ít đi không?', 'In a crash a head is moving forwards and has to stop. With an airbag, does the head have less momentum to lose?'),
            [
              [q('Không ít đi, nhưng mất từ từ nên lực nhỏ', 'No, but it is lost gradually, so the force is small'), q('Lực còn trải ra trên một mặt rộng nữa.', 'The force is also spread over a wide area.'), true],
              [q('Có, nên đầu dừng mà không cần lực nào', 'Yes, so the head stops with no force at all'), q('Không có lực thì động lượng có đổi được không?', 'Without a force, can momentum change?')],
              [q('Có, vì túi khí làm đầu nhẹ bớt đi nhiều', 'Yes, as the airbag makes the head much lighter'), q('Khối lượng của đầu có đổi khi túi bung ra không?', 'Does the mass of the head change when the bag opens?')],
              [q('Không, túi khí chỉ giúp xe dừng lại sớm hơn', 'No, the airbag only helps the car to stop sooner'), q('Túi khí nằm giữa đầu và vô lăng. Nó đỡ xe hay đỡ người?', 'The bag sits between head and wheel. Does it hold the car or the person?')]
            ],
            q('Dây an toàn cũng giãn ra một chút vì lí do ấy. Phải thắt dây thì túi khí mới giúp đúng cách.', 'Seat belts stretch a little for the same reason. An airbag only works properly with the belt on.'),
            { svg: figA1, alt: q('Đầu người lao vào túi khí.', 'A head moving into an airbag.') }),
          mc('p10mm-a2', 'connect',
            q('Quả bóng 0,5 kg rơi từ độ cao 3,2 m xuống cát rồi dừng hẳn trong 0,1 s. Lấy g = 10 m/s². Hợp lực trung bình làm bóng dừng là bao nhiêu?', 'A 0.5 kg ball falls 3.2 m onto sand and stops in 0.1 s. Take g = 10 m/s². What average resultant force stops it?'),
            [
              [q('5 N', '5 N'), q('Đó chỉ là trọng lượng của bóng.', 'That is just the weight of the ball.')],
              [q('16 N', '16 N'), q('0,5 × 10 × 3,2 ra năng lượng, đơn vị jun, không phải lực.', '0.5 × 10 × 3.2 is an energy, in joules, not a force.')],
              [q('160 N', '160 N'), q('Con chia năng lượng cho thời gian. Phải chia động lượng.', 'You divided energy by time. Divide momentum instead.')],
              [q('40 N', '40 N'), q('Vận tốc chạm cát 8 m/s, động lượng 4 kg·m/s, chia cho 0,1 s.', 'It hits at 8 m/s with momentum 4 kg·m/s; divide by 0.1 s.'), true]
            ],
            q('v² = 2 × 10 × 3,2 = 64 nên v = 8 m/s. F = 0,5 × 8 : 0,1.', 'v² = 2 × 10 × 3.2 = 64, so v = 8 m/s. F = 0.5 × 8 : 0.1.'),
            { svg: figA2, alt: q('Bóng 0,5 kg rơi 3,2 m, dừng trong 0,1 s.', 'A 0.5 kg ball falls 3.2 m and stops in 0.1 s.') }),
          {
            id: 'p10mm-a3', type: 'open', kind: 'explain',
            prompt: q('Vòi cứu hoả đang phun mạnh phải có hai ba người ghì giữ, nếu không vòi giật lùi và quật lung tung. Vì sao vòi bị đẩy về phía sau?', 'A fire hose at full blast needs two or three people to hold it, or it kicks back and whips about. Why is the hose pushed backwards?'),
            figure: { svg: figA3, alt: q('Người giữ vòi cứu hoả, nước phun về phía trước.', 'A person holding a fire hose that sprays water forwards.') },
            points: [
              q('Nước ra khỏi vòi nhanh hơn, nên động lượng của nước tăng.', 'Water leaves the nozzle faster, so its momentum grows.'),
              q('Muốn vậy vòi phải đẩy nước tới trước bằng một lực.', 'For that the hose must push the water forwards with a force.'),
              q('Nước đẩy lại vòi về phía sau, mạnh y như thế.', 'The water pushes the hose back just as hard.')
            ],
            model: q('Mỗi giây có rất nhiều nước được phóng nhanh ra trước, tức là động lượng của nước tăng. Vòi phải đẩy nước tới trước để làm việc ấy. Theo định luật 3 Newton, nước đẩy lại vòi về phía sau bằng một lực y như thế. Vì vậy phải ghì vòi thật chặt.', 'Each second a lot of water is thrown forwards fast, so its momentum grows. To do that, the hose pushes the water forwards. By Newton’s third law the water pushes the hose back just as hard. So the hose must be held firmly.'),
            explain: q('Tên lửa bay lên cũng nhờ vậy: phun khí xuống thật nhanh, khí đẩy lại nó lên.', 'Rockets rise the same way: they throw gas down very fast, and the gas pushes them up.')
          }
        ],
        mission: q('Con với bố mẹ ra sân ném cho nhau quả bóng nước. Thử bắt bằng tay để cứng, rồi thử rụt tay về theo bóng. Cách nào giữ được bóng khỏi vỡ?', 'Go outside with a parent and toss a water balloon. Catch with stiff hands, then draw your hands back with it. Which way keeps it from bursting?')
      },
      review: {
        cards: [
          { id: 'p10mm-r1', front: q('Động lượng tính thế nào, có hướng không?', 'How do you find momentum, and has it a direction?'), back: q('p = m·v, cùng hướng với vận tốc, đơn vị kg·m/s.', 'p = m·v, along the velocity, in kg·m/s.') },
          { id: 'p10mm-r2', front: q('Xung lượng của lực là gì?', 'What is an impulse?'), back: q('Tích F·Δt. Nó bằng đúng phần động lượng thay đổi.', 'The product F·Δt. It equals the change in momentum.') },
          { id: 'p10mm-r3', front: q('Bóng bật ngược lại với tốc độ cũ, động lượng đổi bao nhiêu?', 'A ball bounces back at the same speed. How much does its momentum change?'), back: q('Hai lần m·v, vì từ cộng sang trừ.', 'Twice m·v, as it goes from plus to minus.') },
          { id: 'p10mm-r4', front: q('Vì sao nệm, túi khí, co gối đều giúp đỡ đau?', 'Why do mats, airbags and bent knees all help?'), back: q('Chúng kéo dài thời gian dừng, nên lực nhỏ lại.', 'They stretch the stopping time, so the force is smaller.') },
          { id: 'p10mm-r5', front: q('Động lượng khác động năng chỗ nào?', 'How does momentum differ from kinetic energy?'), back: q('Động lượng có hướng, đi theo v. Động năng không có hướng, đi theo v².', 'Momentum has a direction and goes with v. Kinetic energy has none and goes with v².') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
