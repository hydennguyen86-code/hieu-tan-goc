/* Lesson: p11-efield — Khái niệm điện trường, điện trường đều (Vật lí 11, Chương III, Bài 17, 18). */
/* Kiến thức chuẩn của chương trình Vật lí 11; mọi số liệu, tên người, tình huống là giả sử, tự đặt. Không chép câu chữ hay bài tập của sách.
 * Không dùng câu sinh theo tham số (hình phải vẽ theo từng tình huống). Không dùng PhET. Hình vẽ từ số liệu, test đo lại từ SVG.
 * Video: tên và link lấy từ YouTube ngày 2026-12-27, chưa ai xem hết. */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card, M = KL.widgets['p11-efield/field-lab'].model, D = M.draw;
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
  var ball = M.ball, plate = M.plate, track = M.track, r1 = M.draw.r1;
  /** Straight field lines round one charge, pointing out (+) or in (−). */
  function star(x, y, a, b, s, c) { var o = '', i, t; for (i = 0; i < 8; i++) { t = i * Math.PI / 4; o += s > 0 ? go(r1(x + a * Math.cos(t)), r1(y + a * Math.sin(t)), r1(x + b * Math.cos(t)), r1(y + b * Math.sin(t)), c) : go(r1(x + b * Math.cos(t)), r1(y + b * Math.sin(t)), r1(x + a * Math.cos(t)), r1(y + a * Math.sin(t)), c); } return o; }

  var figHook = card('<rect x="0" y="92" width="400" height="44" fill="#fcd34d"/>' + path('M40,52 Q110,14 200,46 L236,26 L230,56 L240,78 L204,60 Q110,84 40,52 Z', INK, 3) + '<circle cx="74" cy="48" r="4" fill="#0f172a"/><ellipse cx="90" cy="116" rx="34" ry="10" fill="#94a3b8" stroke="' + INK + '" stroke-width="2.5"/>' + path('M60,98 Q90,68 120,98 M48,98 Q90,50 132,98', ORANGE, 3) + lab(310, 48, 'cá mập', 'a shark') + lab(250, 160, 'cá nằm dưới cát', 'a fish under sand', ORANGE), 196);

  /* learning part 1 */
  var figAround = card('<circle cx="110" cy="64" r="58" fill="#fee2e2"/><circle cx="110" cy="64" r="38" fill="#fecaca"/>' + ball(110, 64, 16, 1) + ball(290, 64, 10, 1) + go(306, 64, 356, 64, RED) + path('M172,64 H270', '#94a3b8', 2.5) + lab(124, 152, 'vùng điện trường', 'the field around it', RED) + lab(306, 108, 'bị đẩy', 'gets pushed', INK), 188);
  var figE = card(ball(70, 42, 14, 1) + go(88, 42, 158, 42, RED) + big(120, 26, 'F', RED, 26) + big(70, 92, 'q', INK, 26) + tile(200, 14, 170, 56, '#fef9c3') + big(285, 52, 'E = F/q', INK, 29) + lab(278, 104, 'lực mỗi culông', 'force per coulomb', INK), 140);
  var figPoint = card(star(90, 74, 24, 64, 1, RED) + ball(90, 74, 17, 1) + star(310, 74, 24, 64, -1, BLUE) + ball(310, 74, 17, -1) + lab(90, 172, 'hướng ra', 'outwards', RED) + lab(310, 172, 'hướng vào', 'inwards', BLUE), 208);

  /* learning part 2 */
  var figLines = card(ball(100, 70, 18, 1) + ball(300, 70, 18, -1) + go(124, 70, 274, 70, INK) + path('M116,56 Q200,6 284,56 M116,84 Q200,134 284,84', INK, 3.5) + go(196, 31, 212, 31, INK) + go(196, 109, 212, 109, INK) + lab(100, 142, 'đi ra từ +', 'out of plus', RED) + lab(300, 142, 'đi vào −', 'into minus', BLUE), 178);
  var figDense = card([0, 1, 2, 3, 4].map(function (i) { return path('M40,' + (20 + i * 22) + ' Q180,' + (42 + i * 11) + ' 360,' + (46 + i * 9), INK, 3.5); }).join('') + lab(90, 150, 'thưa: yếu', 'sparse: weak', BLUE) + lab(310, 150, 'sít: mạnh', 'dense: strong', RED), 186);
  var figUniform = card(plate(60, 8, 200, 1) + plate(60, 108, 200, -1) + [90, 130, 170, 210, 240].map(function (x) { return go(x, 38, x, 100, INK); }).join('') + path('M284,34 V106 M276,34 h16 M276,106 h16', RED, 3.5) + big(312, 80, 'd', RED, 28) + big(362, 80, 'U', GREEN, 28) + big(160, 170, 'E = U/d', INK, 28), 184);

  /* learning part 3 */
  var figProj = card(plate(70, 6, 230, 1) + plate(70, 126, 230, -1) + ball(30, 72, 12, -1) + go(46, 72, 74, 72, '#475569') + track(80, 72, 220, 36, 1, RED) + lab(200, 180, 'cong như ném ngang', 'bent like a level throw', RED), 216);
  var figUse = card(tile(20, 20, 60, 30, '#1e293b') + go(84, 35, 116, 35, '#475569') + plate(120, 2, 70, 1) + plate(120, 60, 70, -1) + path('M124,35 Q170,34 300,20 M124,35 H300', '#2563eb', 3.5) + dot(300, 20, 6, BLUE) + dot(300, 35, 6, BLUE) + path('M312,4 V88', INK, 7) + lab(80, 118, 'phun hạt', 'shoot grains') + lab(300, 118, 'trúng đích', 'right on target', BLUE), 154);

  /* questions */
  var figC1 = card(ball(70, 48, 22, 1) + ball(330, 48, 22, -1) + path('M96,48 H304', '#94a3b8', 2.5) + dot(200, 48, 8, INK) + big(200, 28, 'M', INK, 27) + big(200, 96, 'E = ?', RED, 28), 112);
  var figC2 = card(path('M40,20 Q180,40 360,120 M40,120 Q180,100 360,20', INK, 4) + dot(235, 70, 8, RED) + big(235, 40, '?', RED, 32), 136);
  var figP1 = card(tile(40, 14, 130, 70, '#dbeafe') + big(105, 58, 'q', BLUE, 32) + big(200, 60, '→', INK, 32) + tile(230, 14, 130, 70, '#dbeafe') + big(295, 58, '3q', BLUE, 32) + lab(200, 118, 'cùng một điểm M', 'the same point M'), 154);
  var figP2 = card(plate(20, 20, 140, 1) + plate(20, 70, 140, -1) + go(172, 57, 218, 57, INK) + plate(232, 8, 140, 1) + plate(232, 108, 140, -1) + lab(90, 134, 'gần', 'close') + lab(302, 162, 'xa gấp đôi', 'twice as far', RED), 198);
  var figP3 = card(path('M40,40 q-6,-30 34,-26 q18,-18 52,-4 q44,-8 40,30 Z', '#475569', 4) + ball(80, 34, 8, -1) + ball(110, 34, 8, -1) + ball(140, 34, 8, -1) + '<circle cx="290" cy="76" r="24" fill="#fde68a" stroke="' + INK + '" stroke-width="3"/>' + path('M272,58 L262,20 M282,54 L277,14 M292,52 V12 M302,54 L308,14 M310,60 L322,22', INK, 3.5) + lab(110, 98, 'mây giông', 'a storm cloud') + lab(290, 132, 'tóc dựng đứng', 'hair on end', RED), 168);
  var figP4 = card(plate(70, 8, 180, 1) + plate(70, 96, 180, -1) + path('M274,32 V96 M266,32 h16 M266,96 h16', RED, 3.5) + big(320, 72, '4 cm', RED, 26) + big(160, 74, '200 V', GREEN, 27), 132);
  var figP5 = card([['A', 4], ['B', 2], ['C', 6], ['D', 3]].map(function (r, i) { var x = 8 + i * 97, o = tile(x, 10, 93, 76, '#f8fafc'), k; for (k = 0; k < r[1]; k++) o += path('M' + r1(x + 93 * (k + 0.5) / r[1]) + ',14 V82', INK, 4); return o + big(x + 46.5, 116, r[0], INK, 26); }).join(''), 130);
  var figP6 = card(ball(50, 50, 20, 1) + path('M74,50 H360', '#94a3b8', 2.5) + dot(200, 50, 7, RED) + dot(350, 50, 7, BLUE) + big(200, 32, '? V/m', RED, 26) + big(340, 32, '90 V/m', BLUE, 26) + big(200, 92, 'r/2', RED, 26) + big(350, 92, 'r', BLUE, 26), 110);
  var figA1 = card(path('M190,2 L172,34 L190,32 L176,60', '#ca8a04', 5) + tile(96, 62, 170, 46, '#93c5fd') + path('M116,62 L136,40 H226 L246,62', INK, 4) + '<circle cx="132" cy="112" r="14" fill="#1e293b"/><circle cx="230" cy="112" r="14" fill="#1e293b"/>' + path('M330,130 V80', '#92400e', 9) + '<circle cx="330" cy="58" r="30" fill="#22c55e"/>', 134);
  var figA2 = card(go(30, 22, 74, 22, '#475569') + path('M80,22 Q136,24 170,92', BLUE, 5) + dot(80, 22, 9, ORANGE) + go(140, 26, 140, 62, INK) + plate(230, 0, 140, 1) + plate(230, 90, 140, -1) + track(234, 64, 130, 34, 1, RED) + go(270, 62, 270, 32, INK) + lab(100, 130, 'ném ngang', 'a level throw', BLUE) + lab(300, 144, 'electron', 'an electron', RED), 180);
  var figA3 = card(path('M70,130 V10 M190,130 V10', '#dc2626', 9) + path('M130,130 V10', '#2563eb', 5) + [[100, 100], [160, 90], [88, 60], [172, 50]].map(function (p) { return '<circle cx="' + p[0] + '" cy="' + p[1] + '" r="6" fill="#475569"/>'; }).join('') + go(100, 122, 100, 112, INK) + go(160, 122, 160, 104, INK) + lab(300, 50, 'dây âm ở giữa', 'negative wire', BLUE) + lab(300, 106, 'thành dương', 'positive wall', RED), 146);
  var figSummary = card(star(80, 70, 22, 60, 1, RED) + ball(80, 70, 16, 1) + plate(210, 10, 160, 1) + plate(210, 106, 160, -1) + [240, 275, 310, 345].map(function (x) { return go(x, 40, x, 98, INK); }).join('') + lab(98, 164, 'một điện tích', 'one charge', RED) + lab(290, 164, 'trường đều', 'uniform field'), 200);
  function mc(id, kind, prompt, options, explain, figure) {   // options: [text, feedback, true for the right one]
    var o = { id: id, type: 'mcq', kind: kind, prompt: prompt, options: options.map(function (x) { var r = { text: x[0], feedback: x[1] }; if (x[2]) r.correct = true; return r; }), explain: explain };
    if (figure) o.figure = figure;
    return o;
  }

  KL.registerLesson({
    id: 'p11-efield',
    version: 1,
    minutes: 40,
    summary: q('Con xem quanh điện tích có gì, đọc đường sức, và đoán electron bay cong thế nào giữa hai tấm kim loại.', 'See what surrounds a charge, read field lines, and predict how an electron bends between two metal plates.'),
    terms: [q('điện trường', 'electric field'), q('cường độ điện trường', 'field strength'), q('đường sức điện', 'field line'), q('điện trường đều', 'uniform field')],
    videos: [
      { kind: 'video', lang: 'vi', source: 'Thầy Nguyễn Chí Sơn', verified: '2026-12-27', title: q('Vật lí 11, Bài 17: Khái niệm điện trường', 'Grade 11 physics: the electric field (Vietnamese)'), url: 'https://www.youtube.com/watch?v=nON11I6QkwI' },
      { kind: 'video', lang: 'en', source: 'Lascells Science', verified: '2026-12-27', title: q('Làm sao nhìn thấy điện trường? (tiếng Anh)', 'How do you SEE Electric Fields?'), url: 'https://www.youtube.com/watch?v=2BvCqXEvdvI' }
    ],
    steps: {
      hook: {
        scenario: q('Một con cá nhỏ vùi mình dưới cát, nằm im thin thít. Nước đục, không có mùi. Cá mập bơi ngang phía trên, bỗng quay lại và đớp đúng chỗ.', 'A small fish lies buried in the sand, perfectly still. The water is murky and there is no smell. A shark swims over, suddenly turns back and bites exactly there.'),
        prompt: q('Cá mập biết nhờ đâu?', 'How did the shark know?'),
        figure: { svg: figHook, alt: q('Cá mập bơi trên lớp cát có cá nằm bên dưới.', 'A shark swims above sand with a fish beneath.') },
        options: [
          { text: q('Nó nhìn xuyên qua cát', 'It sees through sand') },
          { text: q('Nó cảm được điện trường của con cá', 'It senses the electric field of the fish') },
          { text: q('Nó đớp bừa và gặp may', 'It bit at random and was lucky') }
        ],
        answer: 1,
        reveal: q('Cơ và thần kinh của con cá luôn có điện tích xê dịch, nên quanh nó có một điện trường rất yếu lan ra ngoài lớp cát. Mõm cá mập có hàng trăm lỗ nhỏ chứa chất keo, nhận ra được điện trường ấy. Điện trường không nhìn thấy, nhưng nó có thật.', 'Charges are always shifting in a fish’s muscles and nerves, so a very weak electric field spreads from it through the sand. A shark’s snout has hundreds of small jelly-filled pores that pick it up. You cannot see an electric field, but it is real.')
      },
      explore: {
        intro: q('Con đoán trước, kết quả hiện sau. Mỗi câu chỉ tính lần đoán đầu.', 'Guess first, then see the result. Only the first guess of each case counts.'),
        widget: 'p11-efield/field-lab',
        tasks: [
          { id: 'p11ef-t1', auto: true, text: q('Mở Lực hướng về đâu? Đoán đúng ngay lần đầu ở 4 câu.', 'Open Which way? Get 4 cases right on the first guess.') },
          { id: 'p11ef-t2', auto: true, text: q('Mở Bay cong hay thẳng? Đoán đúng ngay lần đầu ở 4 câu.', 'Open Bent or straight? Get 4 cases right on the first guess.') },
          { id: 'p11ef-t3', auto: false, text: q('Tự trả lời rồi đánh dấu: con từng thấy vật nào bị kéo hay đẩy mà không ai chạm vào?', 'Answer for yourself, then tick: what have you seen pulled or pushed without being touched?') }
        ]
      },
      why: {
        blocks: [
          {
            type: 'chain',
            title: q('Vùng không gian đặc biệt', 'A special region of space'),
            items: [
              { svg: figAround, alt: q('Quanh điện tích dương có điện trường, điện tích khác vào đó bị đẩy.', 'Round a positive charge there is a field; another charge in it is pushed.'), text: q('Quanh mỗi điện tích có một **điện trường**. Điện tích nào lọt vào đó thì chịu lực ngay, không cần chạm.', 'Round every charge there is an **electric field**. Any charge that enters it feels a force at once, with no touching.') },
              { svg: figE, alt: q('E bằng F chia q.', 'E equals F over q.'), text: q('Lấy lực chia cho điện tích đặt vào: E = F/q. Đó là **cường độ điện trường**, đơn vị V/m.', 'Divide the force by the charge you put there: E = F/q. This is the **field strength**, in V/m.') },
              { svg: figPoint, alt: q('Quanh điện tích dương, E hướng ra; quanh điện tích âm, E hướng vào.', 'E points out from a positive charge and in to a negative one.'), text: q('Cách điện tích điểm Q một đoạn r, E = k·|Q|/r². Nó hướng ra xa Q dương và hướng vào Q âm.', 'At distance r from a point charge Q, E = k·|Q|/r². It points away from a positive Q and towards a negative one.') }
            ]
          },
          { type: 'check', question: mc('p11ef-c1', 'predict',
            q('Bên trái là điện tích dương, bên phải là điện tích âm, độ lớn bằng nhau. Ở điểm M chính giữa, điện trường thế nào?', 'A positive charge is on the left, an equal negative one on the right. What is the field like at M, midway?'),
            [
              [q('Bằng không, vì dương và âm bù nhau', 'Zero, because plus and minus cancel'), q('Đặt một hạt dương vào M: hai bên làm gì nó?', 'Put a positive grain at M. What does each side do to it?')],
              [q('Khác không, hướng sang phải', 'Not zero, pointing right'), q('Bên trái đẩy, bên phải kéo, cộng dồn lại.', 'The left pushes and the right pulls: they add up.'), true],
              [q('Khác không, hướng sang trái', 'Not zero, pointing left'), q('Hạt dương có chạy về phía điện tích dương không?', 'Would a positive grain run to a positive charge?')],
              [q('Khác không, hướng thẳng lên phía trên', 'Not zero, pointing straight upwards'), q('Có điện tích nào nằm ở phía trên hay dưới không?', 'Is there any charge above or below?')]
            ],
            q('Điện trường có hướng, nên phải cộng như vectơ chứ không cộng như số.', 'A field has direction, so you add it as vectors, not as plain numbers.'),
            { svg: figC1, alt: q('Điểm M nằm giữa một điện tích dương và một điện tích âm.', 'Point M between a positive and a negative charge.') }) },
          {
            type: 'chain',
            title: q('Vẽ thứ không nhìn thấy', 'Drawing the invisible'),
            items: [
              { svg: figLines, alt: q('Đường sức đi từ điện tích dương sang điện tích âm.', 'Field lines run from the positive charge to the negative one.'), text: q('**Đường sức điện** đi ra từ điện tích dương, đi vào điện tích âm. Tiếp tuyến của nó chỉ hướng của E.', '**Field lines** leave positive charges and enter negative ones. The tangent shows the direction of E.') },
              { svg: figDense, alt: q('Đường sức sít thì trường mạnh, thưa thì yếu.', 'Dense lines mean a strong field, sparse ones a weak field.'), text: q('Chỗ nào đường sức sít nhau, điện trường mạnh. Chỗ nào thưa, điện trường yếu.', 'Where the lines crowd together the field is strong. Where they thin out it is weak.') },
              { svg: figUniform, alt: q('Giữa hai tấm song song, đường sức thẳng và cách đều.', 'Between parallel plates the lines are straight and evenly spaced.'), text: q('Giữa hai tấm kim loại song song có **điện trường đều**: đường sức thẳng, cách đều. Khi ấy E = U/d.', 'Between two parallel plates there is a **uniform field**: straight, evenly spaced lines. There, E = U/d.') }
            ]
          },
          { type: 'check', question: mc('p11ef-c2', 'explain',
            q('Bạn Khoa vẽ hai đường sức cắt nhau tại một điểm. Vì sao hình ấy không thể có thật?', 'Khoa draws two field lines crossing at a point. Why can that picture never be real?'),
            [
              [q('Vì đường sức nào cũng phải thẳng', 'Because every field line must be straight'), q('Giữa một điện tích dương và một điện tích âm, chúng có thẳng hết không?', 'Between a plus and a minus, are they all straight?')],
              [q('Vì các đường sức đẩy nhau', 'Because field lines push each other'), q('Đường sức là vật thật hay là hình ta vẽ?', 'Are field lines real things, or something we draw?')],
              [q('Vì ở một điểm, lực chỉ theo một hướng', 'Because at one point the force has one direction'), q('Chỗ cắt nhau sẽ có hai tiếp tuyến, tức hai hướng.', 'A crossing would have two tangents, that is two directions.'), true],
              [q('Vì hai đường cắt nhau thì điện trường ở đó thành vô cùng lớn', 'Because the field would become infinitely large where they cross'), q('Độ lớn của E liên quan tới độ sít hay tới chỗ cắt?', 'Is the size of E about density, or about crossing?')]
            ],
            q('Hai điện tích cùng tác dụng thì E của chúng cộng lại thành một vectơ duy nhất.', 'When two charges act together, their fields add up to one single vector.'),
            { svg: figC2, alt: q('Hai đường cong cắt nhau tại một điểm.', 'Two curves crossing at a point.') }) },
          {
            type: 'chain',
            title: q('Hạt bay qua điện trường đều', 'Flying through a uniform field'),
            items: [
              { svg: figProj, alt: q('Electron bay vào giữa hai tấm và cong về phía tấm dương.', 'An electron flies between plates and bends to the positive one.'), text: q('Hạt trôi đều theo phương ngang, còn lực điện kéo nó nhanh dần sang một tấm. Đường bay là một parabol.', 'The particle coasts sideways at a steady speed, while the field pulls it faster and faster to one plate. Its track is a parabola.') },
              { svg: figUse, alt: q('Giọt mực nhiễm điện được hai tấm lái tới đúng chỗ.', 'Charged ink drops are steered by two plates to the right spot.'), text: q('Đổi U là đổi độ cong. Máy in phun công nghiệp lái từng giọt mực nhiễm điện tới đúng chỗ như vậy.', 'Change U and the bend changes. Industrial ink-jet printers steer each charged drop to its place this way.') }
            ]
          },
          { type: 'callout', kind: 'myth', text: q('“Không đặt điện tích vào thì không có điện trường.” Sai. Điện trường do nguồn tạo ra, có sẵn ở đó rồi.', '“With no charge placed there, there is no field.” False. The source makes the field; it is there already.') }
        ]
      },
      summary: {
        figure: { svg: figSummary, alt: q('Điện trường của điện tích điểm và điện trường đều.', 'The field of a point charge and a uniform field.') },
        keyPoints: [
          { svg: figE, alt: q('E = F/q.', 'E = F/q.'), text: q('E = F/q, đơn vị V/m.', 'E = F/q, in V/m.') },
          { svg: figPoint, alt: q('Hướng của E.', 'The direction of E.'), text: q('Quanh Q: E = k·|Q|/r², ra khỏi +, vào −.', 'Round Q: E = k·|Q|/r², out of +, into −.') },
          { svg: figUniform, alt: q('Điện trường đều.', 'A uniform field.'), text: q('Giữa hai tấm song song: E = U/d.', 'Between parallel plates: E = U/d.') }
        ],
        links: [
          { lesson: 'p11-coulomb', note: q('Chia lực Coulomb cho điện tích thử là ra cường độ điện trường.', 'Divide the Coulomb force by the test charge and you get field strength.') },
          { lesson: 'p10-projectile', note: q('Electron giữa hai tấm bay giống quả bóng ném ngang.', 'An electron between plates flies like a ball thrown level.') }
        ]
      },
      practice: {
        questions: [
          mc('p11ef-p1', 'find-error',
            q('Sơn nói: “E = F/q, nên thay q bằng 3q thì E tại M còn một phần ba.” Sơn sai ở đâu?', 'Son says: “E = F/q, so if I put 3q instead of q, E at M becomes one third.” Where is the mistake?'),
            [
              [q('E phải tăng gấp ba mới đúng', 'E should become three times larger'), q('Điện trường tại M do ai tạo ra: nguồn hay điện tích đặt vào?', 'Who makes the field at M: the source or the charge you put in?')],
              [q('Công thức E = F/q viết ngược', 'The formula E = F/q is upside down'), q('Đơn vị V/m cũng là N/C. Vậy lấy gì chia cho gì?', 'V/m is the same as N/C. So what is divided by what?')],
              [q('Tại M không có điện trường', 'There is no field at M'), q('Nếu vậy thì q có chịu lực không?', 'If so, would q feel a force?')],
              [q('Quên rằng F cũng tăng gấp ba', 'Son forgot that F is three times larger too'), q('Cả tử và mẫu cùng gấp ba nên E giữ nguyên.', 'Top and bottom both triple, so E stays the same.'), true]
            ],
            q('Giống như giá một cân cam: mua nhiều thì trả nhiều, nhưng giá mỗi cân vẫn vậy.', 'It is like the price of oranges per kilo: buy more, pay more, but the price per kilo is the same.'),
            { svg: figP1, alt: q('Tại cùng một điểm M, thay điện tích q bằng 3q.', 'At the same point M, charge q is replaced by 3q.') }),
          mc('p11ef-p2', 'what-if',
            q('Hai tấm kim loại luôn nối với một viên pin. Kéo chúng ra xa nhau gấp đôi. Điện trường ở giữa thế nào?', 'Two metal plates stay connected to a battery. Pull them twice as far apart. What happens to the field between them?'),
            [
              [q('Như cũ, vì pin không đổi', 'The same, as the battery is the same'), q('Pin giữ yên U hay giữ yên E?', 'Does the battery keep U or E fixed?')],
              [q('Mạnh gấp đôi', 'Twice as strong'), q('Trong E = U/d, d nằm ở trên hay ở dưới?', 'In E = U/d, is d on top or below?')],
              [q('Yếu đi, còn một nửa', 'Weaker, down to a half'), q('U giữ nguyên, d gấp đôi.', 'U is fixed and d has doubled.'), true],
              [q('Bằng không', 'It becomes zero'), q('Hai tấm còn nối với pin không?', 'Are the plates still connected?')]
            ],
            q('Vì vậy muốn điện trường mạnh mà không cần nguồn lớn, người ta đặt hai tấm thật sát nhau.', 'So to get a strong field from a modest supply, engineers put the plates very close together.'),
            { svg: figP2, alt: q('Hai tấm kim loại ở gần, rồi xa gấp đôi.', 'Two plates close together, then twice as far apart.') }),
          mc('p11ef-p3', 'explain',
            q('Một nhóm leo núi lúc trời sắp giông, bỗng thấy tóc ai cũng dựng đứng. Hướng dẫn viên hét mọi người chạy xuống ngay. Vì sao?', 'Hikers on a peak before a storm notice everyone’s hair standing up. The guide shouts to run down at once. Why?'),
            [
              [q('Vì gió sắp thổi rất mạnh', 'Because a very strong wind is coming'), q('Gió làm tóc bay về một phía hay làm từng sợi dựng lên?', 'Does wind blow hair one way or make each strand stand?')],
              [q('Vì điện trường ở đó đã rất mạnh', 'Because the field there is already very strong'), q('Sét có thể đánh trong vài giây tới.', 'Lightning may strike within seconds.'), true],
              [q('Vì trời lạnh đột ngột', 'Because it has suddenly become cold'), q('Lạnh làm nổi da gà. Tóc dài có dựng lên không?', 'Cold gives goose bumps. Does long hair stand up?')],
              [q('Vì không khí trên cao loãng nên tóc nhẹ hẳn đi và bay lên', 'Because thin air up high makes hair light enough to float'), q('Lúc trời quang, ở cùng chỗ đó tóc có dựng không?', 'On a clear day in the same place, does hair stand?')]
            ],
            q('Không kịp chạy thì ngồi xổm, chụm hai chân, tránh xa cây cao và đồ kim loại.', 'If there is no time to run, squat with feet together, far from tall trees and metal.'),
            { svg: figP3, alt: q('Đám mây giông mang điện, tóc người leo núi dựng đứng.', 'A charged storm cloud and a hiker with hair on end.') }),
          {
            id: 'p11ef-p4', type: 'numeric', kind: 'compute',
            prompt: q('Hai tấm kim loại song song cách nhau 4 cm, nối với nguồn 200 V. Điện trường ở giữa là bao nhiêu V/m?', 'Two parallel plates 4 cm apart are connected to a 200 V supply. What is the field between them, in V/m?'),
            figure: { svg: figP4, alt: q('Hai tấm cách nhau 4 cm, hiệu điện thế 200 V.', 'Plates 4 cm apart with 200 V between them.') },
            answer: 5000, tolerance: 0, unit: q('V/m', 'V/m'),
            commonErrors: [
              { value: 50, feedback: q('Con để nguyên xen-ti-mét. Đơn vị là vôn trên mét.', 'You left centimetres in. The unit is volts per metre.') },
              { value: 8, feedback: q('Con nhân U với d. Ở đây phải chia.', 'You multiplied U by d. Here you divide.') }
            ],
            wrongFeedback: q('Đổi khoảng cách ra mét, rồi dùng E = U/d.', 'Turn the distance into metres, then use E = U/d.'),
            hint: q('4 cm = 0,04 m.', '4 cm = 0.04 m.'),
            explain: q('200 : 0,04 = 5000 V/m. Không khí chịu được chừng ba triệu V/m, quá mức ấy thì phóng tia lửa.', '200 ÷ 0.04 = 5000 V/m. Air can stand about three million V/m; beyond that it sparks.')
          },
          {
            id: 'p11ef-p5', type: 'order', kind: 'predict',
            prompt: q('Bốn ô cùng cỡ chụp đường sức ở bốn nơi, vẽ theo cùng một quy ước. Xếp từ nơi điện trường yếu nhất đến mạnh nhất.', 'Four equal windows show field lines at four places, drawn to the same rule. Order them from weakest field to strongest.'),
            figure: { svg: figP5, alt: q('Số đường sức: A bốn, B hai, C sáu, D ba.', 'Numbers of lines: A four, B two, C six, D three.') },
            items: [
              { text: q('Ô B', 'Window B') },
              { text: q('Ô D', 'Window D') },
              { text: q('Ô A', 'Window A') },
              { text: q('Ô C', 'Window C') }
            ],
            wrongFeedback: q('Nhìn xem các đường nằm sít nhau tới đâu.', 'Look at how close together the lines are.'),
            hint: q('Đếm số đường trong mỗi ô.', 'Count the lines in each window.'),
            explain: q('Bản đồ gió, bản đồ độ cao cũng đọc như thế: đường càng sít thì thay đổi càng gắt.', 'Wind maps and height maps read the same way: the closer the lines, the sharper the change.')
          },
          mc('p11ef-p6', 'compute',
            q('Cách một điện tích điểm đoạn r, điện trường là 90 V/m. Lại gần, chỉ còn cách một nửa. Điện trường ở đó là bao nhiêu?', 'At distance r from a point charge the field is 90 V/m. Move in to half that distance. What is the field there?'),
            [
              [q('360 V/m', '360 V/m'), q('Gần gấp đôi thì mạnh gấp bốn: 90 × 4.', 'Twice as near is four times as strong: 90 × 4.'), true],
              [q('180 V/m', '180 V/m'), q('Con nhân hai. Trong công thức, r có mũ mấy?', 'You doubled it. What power does r have in the formula?')],
              [q('45 V/m', '45 V/m'), q('Lại gần nguồn thì mạnh lên hay yếu đi?', 'Does it get stronger or weaker near the source?')],
              [q('90 V/m', '90 V/m'), q('Đây có phải điện trường đều không?', 'Is this a uniform field?')]
            ],
            q('Cột thu lôi có đầu nhọn vì sát mũi nhọn, điện trường mạnh hơn hẳn chỗ phẳng.', 'Lightning rods are pointed because right next to a tip the field is far stronger than by a flat surface.'),
            { svg: figP6, alt: q('Ở khoảng cách r là 90 V/m, ở r/2 chưa biết.', 'At r it is 90 V/m; at r/2 it is unknown.') })
        ]
      },
      apply: {
        intro: q('Trú sét, lọc khói bụi, lái electron: hiểu điện trường là hiểu được cả ba.', 'Sheltering from lightning, cleaning smoke, steering electrons: the electric field explains all three.'),
        questions: [
          mc('p11ef-a1', 'real-world',
            q('Đang đi chơi ngoài đồng trống thì sấm sét ập tới, gần đó không có nhà. Con nên trú ở đâu?', 'You are out in open fields when lightning comes, and there is no house nearby. Where should you shelter?'),
            [
              [q('Trong ô tô, đóng kín cửa', 'In a car with its doors shut'), q('Vỏ kim loại kín chắn điện trường, bên trong gần như không có.', 'A closed metal shell blocks the field; inside there is almost none.'), true],
              [q('Dưới tán cây to nhất', 'Under the largest tree'), q('Sét hay đánh vào vật thấp hay vật cao?', 'Does lightning tend to hit low things or tall ones?')],
              [q('Dưới một chiếc ô có cán kim loại', 'Under an umbrella with a metal pole'), q('Giơ kim loại nhọn lên cao giữa đồng trống thì giống cái gì?', 'What is a pointed metal pole held up in a field like?')],
              [q('Nằm dài trong vũng nước', 'Lying down in a puddle'), q('Nước mưa bẩn có dẫn điện không?', 'Does dirty rain water conduct?')]
            ],
            q('Đó là lồng Faraday. Thang máy kín hay làm mất sóng điện thoại cũng vì vỏ kim loại chắn sóng.', 'This is a Faraday cage. Phones often lose signal in a closed lift because its metal shell blocks waves too.'),
            { svg: figA1, alt: q('Tia sét, một ô tô và một cái cây giữa đồng.', 'Lightning, a car and a tree in a field.') }),
          mc('p11ef-a2', 'connect',
            q('Hòn đá ném ngang rơi theo parabol. Electron bay ngang giữa hai tấm kim loại cũng vẽ parabol. Vì sao giống nhau?', 'A stone thrown level falls along a parabola. An electron flying level between plates draws a parabola too. Why are they alike?'),
            [
              [q('Vì cả hai đều bị Trái Đất hút là chính', 'Because Earth’s pull does most of the work in both'), q('Electron có thể cong lên trên. Trái Đất có kéo lên không?', 'The electron can bend upwards. Does Earth pull upwards?')],
              [q('Vì cả hai đều nặng như nhau', 'Because both weigh the same'), q('Hòn đá nặng gấp electron bao nhiêu lần?', 'How many times heavier is the stone?')],
              [q('Vì cả hai đều mang điện âm', 'Because both carry negative charge'), q('Hòn đá có cần nhiễm điện mới rơi không?', 'Must a stone be charged to fall?')],
              [q('Vì lực trên mỗi vật luôn không đổi', 'Because the force on each stays constant'), q('Một phương trôi đều, phương kia nhanh dần đều.', 'Steady along one line, evenly speeding up along the other.'), true]
            ],
            q('Nhờ vậy con dùng lại được mọi công thức ném ngang, chỉ thay g bằng qE/m.', 'So you can reuse every formula for a level throw; just put qE/m in place of g.'),
            { svg: figA2, alt: q('Hòn đá ném ngang và electron giữa hai tấm.', 'A stone thrown level and an electron between plates.') }),
          {
            id: 'p11ef-a3', type: 'open', kind: 'explain',
            prompt: q('Ống khói nhà máy điện có bộ lọc bụi tĩnh điện: dây âm ở giữa, thành ống dương. Khói đi vào đen, đi ra gần như sạch. Con giải thích vì sao.', 'Power station chimneys have electrostatic filters: a negative wire in the middle and positive walls. Black smoke goes in and comes out almost clean. Explain why.'),
            figure: { svg: figA3, alt: q('Ống khói có dây âm ở giữa và thành dương, hạt bụi bay lên.', 'A chimney with a negative wire, positive walls and dust rising.') },
            points: [
              q('Gần dây, bụi nhận thêm electron nên nhiễm điện âm.', 'Near the wire the dust picks up electrons and turns negative.'),
              q('Điện trường đẩy bụi âm về phía thành ống dương.', 'The field pushes the negative dust to the positive wall.'),
              q('Bụi bám vào thành rồi được gõ rơi xuống, khí sạch thoát ra.', 'Dust sticks to the wall and is knocked down; clean gas escapes.')
            ],
            model: q('Sát dây âm, điện trường rất mạnh nên không khí bị ion hoá, electron bám vào hạt bụi. Bụi thành hạt âm, bị đẩy ra xa dây và kéo về thành ống dương. Nó bám lại đó, lâu lâu người ta gõ cho rơi xuống thùng. Khí không nhiễm điện nên cứ bay lên.', 'Next to the negative wire the field is so strong that the air is ionised and electrons stick to the dust. The dust turns negative, is pushed from the wire and pulled to the positive wall. It clings there until it is knocked into a bin. The gas is not charged, so it just goes up.'),
            explain: q('Bộ lọc kiểu này giữ lại được hơn 99% bụi, và tro thu được còn dùng làm gạch, xi măng.', 'Such filters catch over 99% of the dust, and the ash is used in bricks and cement.')
          }
        ],
        mission: q('Bọc kín điện thoại bằng giấy bạc nhà bếp rồi nhờ người gọi tới. Mở hé một góc, gọi lại. Ghi xem lúc nào chuông reo và nghĩ xem vì sao.', 'Wrap a phone completely in kitchen foil and have someone call it. Open one corner and call again. Note when it rings and think why.')
      },
      review: {
        cards: [
          { id: 'p11ef-r1', front: q('Cường độ điện trường là gì?', 'What is field strength?'), back: q('Lực điện trên mỗi đơn vị điện tích: E = F/q, đơn vị V/m.', 'Electric force per unit charge: E = F/q, in V/m.') },
          { id: 'p11ef-r2', front: q('Đường sức điện đi từ đâu tới đâu?', 'Where do field lines start and end?'), back: q('Đi ra từ điện tích dương, đi vào điện tích âm, không bao giờ cắt nhau.', 'They leave positive charges, enter negative ones, and never cross.') },
          { id: 'p11ef-r3', front: q('E có phụ thuộc điện tích thử không?', 'Does E depend on the test charge?'), back: q('Không. Điện tích thử tăng bao nhiêu lần thì lực tăng bấy nhiêu.', 'No. As many times larger the test charge, as many times larger the force.') },
          { id: 'p11ef-r4', front: q('Tính E giữa hai tấm song song thế nào?', 'How do you find E between parallel plates?'), back: q('E = U/d, nhớ đổi d ra mét.', 'E = U/d; remember to turn d into metres.') },
          { id: 'p11ef-r5', front: q('Vì sao ô tô kín che được sét?', 'Why does a closed car shield you from lightning?'), back: q('Vỏ kim loại chắn điện trường, bên trong gần như bằng không.', 'Its metal shell blocks the field, so inside it is almost zero.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
