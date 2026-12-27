/* Lesson: p10-newton-laws — Định luật 1 và định luật 2 Newton: quán tính, a = F : m (Vật lí 10, Chương III, Bài 14–15). */
/* Kiến thức chuẩn của chương trình Vật lí 10; mọi số liệu, tên người, tình huống là giả sử, tự đặt. Không chép câu chữ hay bài tập của sách.
 * Không dùng câu sinh theo tham số (hình phải vẽ theo từng tình huống). Không dùng PhET. Hình vẽ từ số liệu, test đo lại từ SVG.
 * Video: tên và link lấy từ YouTube ngày 2026-12-27, chưa ai xem hết. */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card, M = KL.widgets['p10-newton-laws/push-lab'].model, D = M.draw, num = M.num;
  var path = D.path, dot = D.dot, r1 = D.r1;
  var INK = '#0f172a', RED = '#dc2626', BLUE = '#1d4ed8', GREEN = '#15803d', ORANGE = '#b45309', GREY = '#94a3b8';
  function nb(s) { return s.replace(/(\d) (kN|N|km\/h|m\/s²|m\/s|km|cm|kg|m|s|giây|seconds?)(?![a-zà-ỹ\/])/g, '$1\u00a0$2'); }
  function q(vi, en) { return { vi: nb(vi), en: nb(en) }; }
  function lab(x, y, vi, en, fill, anchor) { return S.t(x, y, nb(vi), nb(en), { size: 22, weight: 700, fill: fill || INK, anchor: anchor }); }
  function same(x, y, s, fill, size) { return S.t(x, y, nb(s), nb(s), { size: size || 22, weight: 800, fill: fill || INK }); }
  function go(x1, y1, x2, y2, c, w) { return S.arrow(x1, y1, x2, y2, c || BLUE, w || 6); }
  function ground(y, c) { return path('M12,' + y + ' H388', c || GREY, 4); }
  function person(x, y, c) { return dot(x, y - 40, 8, '#f2c79b') + path('M' + x + ',' + (y - 30) + ' V' + (y - 14), c, 10, ' stroke-linecap="round"') + path('M' + (x - 6) + ',' + y + ' L' + x + ',' + (y - 13) + ' L' + (x + 6) + ',' + y, INK, 4, ' stroke-linejoin="round"'); }

  var DASH = ' stroke-dasharray="6 5"', cart = M.cart;
  function box(x, y, w, h, c) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="5" fill="' + (c || '#fdba74') + '" stroke="' + INK + '" stroke-width="2.5"/>'; }
  /** A row: a box pushed once, sliding d px before it stops; fade shows where it was. */
  function slide(y, d, c) { return ground(y, c) + '<rect x="30" y="' + (y - 28) + '" width="34" height="26" rx="4" fill="#fed7aa" stroke="#94a3b8" stroke-width="2" stroke-dasharray="5 4"/>' + path('M70,' + (y - 14) + ' H' + (30 + d - 8), GREY, 3, DASH) + box(30 + d, y - 28, 34, 26); }

  var figHook = card(box(30, 30, 330, 136, '#fef3c7') + dot(90, 178, 17, '#475569') + dot(300, 178, 17, '#475569') + '<rect x="50" y="46" width="60" height="42" rx="5" fill="#bae6fd"/><rect x="280" y="46" width="60" height="42" rx="5" fill="#bae6fd"/><g transform="rotate(20 190 160)">' + person(190, 160, '#7c3aed') + '</g>' + go(210, 100, 262, 100, GREEN) + ground(197), 212);

  /* learning part 1: no resultant */
  var figRough = card(slide(56, 90, '#92400e') + lab(290, 24, 'sàn nhám', 'rough floor') + slide(136, 240, '#38bdf8') + lab(160, 92, 'mặt băng', 'ice'), 152);
  var figIdeal = card(ground(110, '#38bdf8') + [0, 1, 2, 3].map(function (i) { return box(30 + 90 * i, 82, 34, 26, i ? '#fed7aa' : '#fdba74') + go(47 + 90 * i, 64, 87 + 90 * i, 64, GREEN, 5); }).join('') + same(200, 150, 'F = 0', RED, 26) + same(60, 40, 'v', GREEN, 24), 170);
  var figBus = card(ground(120) + box(40, 40, 120, 62, '#fef3c7') + dot(66, 108, 11, '#475569') + dot(134, 108, 11, '#475569') + person(100, 100, '#7c3aed') + go(166, 70, 204, 70, GREEN) + box(230, 40, 120, 62, '#fef3c7') + dot(256, 108, 11, '#475569') + dot(324, 108, 11, '#475569') + '<g transform="rotate(28 290 100)">' + person(290, 100, '#7c3aed') + '</g>' + go(226, 88, 190, 88, ORANGE) + lab(100, 150, 'đang chạy', 'moving') + lab(290, 150, 'phanh gấp', 'braking'), 182);

  /* learning part 2: a = F / m */
  function row(y, m, f) { return ground(y) + cart(70, y, m, m > 2 ? '#fb923c' : '#fdba74') + go(108, y - 38, 108 + f * 13, y - 38, BLUE) + num(108 + f * 6.5, y - 50, f, 'N', BLUE) + '<g class="acc" data-a="' + f / m + '">' + go(260, y - 14, 260 + f / m * 13, y - 14, RED) + '</g>' + num(310, y - 30, f / m, 'm/s²', RED); }
  var figForce = card(row(92, 2, 4) + row(192, 2, 8), 206);
  var figMass = card(row(92, 2, 8) + row(192, 4, 8), 206);
  var figLaw = card(same(200, 56, 'a = F : m', RED, 40) + lab(74, 110, 'gia tốc', 'acceleration') + lab(199, 110, 'hợp lực', 'resultant') + lab(323, 110, 'khối lượng', 'mass'), 142);
  var figNewton = card(ground(140) + cart(110, 140, 1) + go(148, 102, 210, 102, BLUE) + num(180, 86, 1, 'N', BLUE) + go(260, 126, 322, 126, RED) + num(294, 108, 1, 'm/s²', RED), 156);

  /* learning part 3: mass as inertia */
  var figInertia = card(ground(150) + cart(80, 150, 8) + go(118, 112, 158, 112, BLUE) + '<g transform="translate(270 0)">' + box(-46, 40, 116, 96, '#fb923c') + dot(-20, 143, 7, '#475569') + dot(44, 143, 7, '#475569') + num(12, 96, 1000, 'kg') + '</g>' + go(180, 112, 220, 112, BLUE), 166);
  var figFall = card(dot(110, 50, 14, '#cbd5e1') + go(110, 66, 110, 106, ORANGE) + num(166, 60, 1, 'kg') + num(166, 104, 10, 'N', ORANGE) + dot(270, 50, 26, '#94a3b8') + go(270, 78, 270, 168, ORANGE) + num(336, 60, 3, 'kg') + num(326, 134, 30, 'N', ORANGE), 184);

  /* questions */
  var figC1 = card('<path d="M90,70 H200 L240,92 L200,114 H90 Z" fill="#e0e7ff" stroke="' + INK + '" stroke-width="2.5" stroke-linejoin="round"/><path d="M90,70 L66,54 V130 L90,114 Z" fill="#a5b4fc" stroke="' + INK + '" stroke-width="2.5" stroke-linejoin="round"/>' + go(256, 92, 330, 92, GREEN) + same(350, 60, '?', RED, 34) + [[40, 30], [140, 26], [300, 150], [190, 160], [60, 170], [370, 120]].map(function (p) { return dot(p[0], p[1], 3, '#fcd34d', '#b45309'); }).join(''), 190);
  var figC2 = card(ground(150) + box(150, 70, 90, 60, '#fdba74') + dot(172, 140, 8, '#475569') + dot(218, 140, 8, '#475569') + person(90, 148, '#0d9488') + go(244, 100, 310, 100, BLUE) + same(290, 82, '30 N', BLUE) + go(190, 46, 236, 46, GREEN) + same(170, 54, 'v', GREEN) + same(352, 60, 'F = ?', RED), 166);
  var figP1 = card(ground(150, '#65a30d') + person(60, 148, '#0d9488') + dot(210, 136, 13, '#fff') + go(230, 136, 290, 136, GREEN) + same(210, 100, '?', RED, 34), 166);
  function truck(x, load) { return box(x, 66, 96, 50, load ? '#fb923c' : '#e2e8f0') + box(x + 98, 80, 34, 36, '#93c5fd') + dot(x + 22, 122, 10, '#475569') + dot(x + 112, 122, 10, '#475569'); }
  var figP2 = card(ground(134) + truck(24, false) + truck(232, true) + lab(90, 32, '4 tấn', '4 tonnes') + lab(298, 32, '12 tấn', '12 tonnes'), 150);
  var figP3 = card(ground(150) + box(150, 104, 90, 14, '#94a3b8') + box(142, 50, 14, 66, '#94a3b8') + dot(192, 44, 13, '#f2c79b') + path('M190,60 V100 H232 V146', '#7c3aed', 16, ' stroke-linecap="round" stroke-linejoin="round"') + path('M160,56 L200,100', INK, 5) + go(300, 70, 340, 70, GREEN) + same(320, 50, 'v', GREEN), 166);
  var figP4 = card(ground(150) + '<path d="M120,130 V104 H156 L180,78 H240 L264,104 H296 V130 Z" fill="#fca5a5" stroke="' + INK + '" stroke-width="2.5" stroke-linejoin="round"/>' + dot(160, 134, 13, '#475569') + dot(256, 134, 13, '#475569') + lab(200, 176, '1 200 kg', '1,200 kg') + go(300, 116, 360, 116, BLUE) + same(340, 98, 'F = ?', RED) + same(200, 40, '0 → 20 m/s · 8 s', GREEN), 206);
  var ROWS = [['A', 2, 8], ['B', 5, 10], ['C', 1, 7], ['D', 6, 6]];
  var figP5 = card(lab(170, 32, 'khối lượng', 'mass') + lab(300, 32, 'hợp lực', 'resultant') + ROWS.map(function (r, i) { var y = 92 + 42 * i; return path('M20,' + (y - 28) + ' H380', '#cbd5e1', 2) + same(56, y, r[0], BLUE, 26) + num(170, y, r[1], 'kg') + num(300, y, r[2], 'N'); }).join(''), 236);
  var figP6 = card(ground(150) + box(150, 92, 100, 56) + same(200, 128, '20 kg') + go(252, 120, 352, 120, BLUE) + same(310, 102, '210 N', BLUE) + go(148, 136, 112, 136, ORANGE) + same(104, 118, '30 N', ORANGE), 166);
  var figA1 = card(ground(176) + path('M200,50 V170', '#92400e', 14) + box(150, 70, 100, 36, '#94a3b8') + go(110, 110, 110, 164, GREEN) + go(290, 74, 290, 128, RED) + same(330, 110, '?', RED, 34), 192);
  var figA2 = card(ground(120) + '<path d="M30,100 V80 H56 L74,58 H116 L134,80 H156 V100 Z" fill="#fca5a5" stroke="' + INK + '" stroke-width="2.5" stroke-linejoin="round"/>' + dot(58, 106, 11, '#475569') + dot(130, 106, 11, '#475569') + go(160, 78, 224, 78, GREEN) + same(196, 58, '20 m/s', GREEN) + path('M92,132 V142 H350 V132', RED, 3) + same(220, 172, '?', RED, 30) + path('M350,60 V118', INK, 4), 186);
  var figA3 = card(ground(170) + box(40, 90, 70, 78, '#cbd5e1') + person(75, 88, '#7c3aed') + path('M120,60 Q180,40 210,110', GREY, 3, DASH) + dot(230, 106, 9, '#f2c79b') + path('M230,116 V136', '#7c3aed', 11, ' stroke-linecap="round"') + path('M230,140 L248,152 L232,168', INK, 5, ' stroke-linejoin="round"') + go(320, 164, 320, 100, RED) + same(350, 130, 'F', RED, 26), 186);
  var figSummary = card(ground(120) + cart(110, 120, 2) + go(148, 82, 252, 82, BLUE) + num(200, 64, 8, 'N', BLUE) + lab(200, 156, 'F = 0: giữ nguyên v', 'F = 0: v stays', GREEN) + same(322, 50, 'a = F : m', RED, 24), 190);

  function mc(id, kind, prompt, options, explain, figure) {   // options: [text, feedback, true for the right one]
    var o = { id: id, type: 'mcq', kind: kind, prompt: prompt, options: options.map(function (x) { var r = { text: x[0], feedback: x[1] }; if (x[2]) r.correct = true; return r; }), explain: explain };
    if (figure) o.figure = figure;
    return o;
  }

  KL.registerLesson({
    id: 'p10-newton-laws',
    version: 1,
    minutes: 40,
    summary: q('Con biết chuyện gì xảy ra khi hợp lực bằng 0, khi hợp lực khác 0, và tính được gia tốc từ lực với khối lượng.', 'Know what happens when the resultant is 0, what happens when it is not, and find acceleration from force and mass.'),
    terms: [q('định luật 1 Newton', 'Newton’s first law'), q('định luật 2 Newton', 'Newton’s second law'), q('quán tính', 'inertia'), q('khối lượng', 'mass'), q('hợp lực', 'resultant force')],
    videos: [
      { kind: 'video', lang: 'vi', source: 'Phạm Minh Khoa', verified: '2026-12-27', title: q('Định luật 2 Newton, Vật lí 10', 'Newton’s second law, grade 10 (Vietnamese)'), url: 'https://www.youtube.com/watch?v=qrU1Lj8a9ac' },
      { kind: 'video', lang: 'en', source: 'Professor Dave Explains', verified: '2026-12-27', title: q('Định luật 2 Newton: F = ma (tiếng Anh)', 'Newton’s Second Law of Motion: F = ma'), url: 'https://www.youtube.com/watch?v=xzA6IBWUEDE' }
    ],
    steps: {
      hook: {
        scenario: q('Con đứng trên xe buýt mà quên vịn. Xe đang chạy bỗng phanh gấp, con chúi về phía trước.', 'You stand on a bus without holding on. The moving bus brakes hard and you lurch forwards.'),
        prompt: q('Cái gì đẩy con về phía trước?', 'What pushes you forwards?'),
        figure: { svg: figHook, alt: q('Một bạn đứng trong xe buýt chúi người về phía trước.', 'A pupil standing in a bus leans forwards.') },
        options: [
          { text: q('Một lực từ phía sau xe', 'A force from the back of the bus') },
          { text: q('Không gì đẩy, con chỉ đi tiếp', 'Nothing pushes, you just keep going') },
          { text: q('Không khí trong xe dồn tới', 'The air in the bus rushing up') }
        ],
        answer: 1,
        reveal: q('Không có gì đẩy con cả. Xe bị phanh nên chậm lại, còn thân con vẫn giữ vận tốc cũ. Chân con dính sàn nên chậm theo xe, phần trên thì chưa. Bài này nói về thói quen giữ nguyên vận tốc ấy và cái giá để thay đổi nó.', 'Nothing pushes you. The brakes slow the bus while your body keeps its old velocity. Your feet slow with the floor, but your upper half does not yet. This lesson is about that habit of keeping velocity and what it takes to change it.')
      },
      explore: {
        intro: q('Con đoán trước, vết chạy của xe hiện sau. Mỗi câu chỉ tính lần đoán đầu. Mọi con số là giả sử.', 'Guess first, then see the cart’s trail. Only the first guess of each case counts. All numbers are made up.'),
        widget: 'p10-newton-laws/push-lab',
        tasks: [
          { id: 'p10nl-t1', auto: true, text: q('Mở Xe sẽ ra sao? Đoán đúng ngay lần đầu ở 4 câu.', 'Open What will the cart do? Get 4 cases right on the first guess.') },
          { id: 'p10nl-t2', auto: true, text: q('Mở Gia tốc bao nhiêu? Đoán đúng ngay lần đầu ở 4 câu.', 'Open What acceleration? Get 4 cases right on the first guess.') },
          { id: 'p10nl-t3', auto: false, text: q('Tự trả lời rồi đánh dấu: xe chạy đều có cần hợp lực đẩy tới không?', 'Answer for yourself, then tick: does a steadily moving cart need a resultant pushing it on?') }
        ]
      },
      why: {
        blocks: [
          {
            type: 'chain',
            title: q('Không có lực thì sao?', 'What if there is no force?'),
            items: [
              { svg: figRough, alt: q('Cùng cú đẩy, hộp trên sàn nhám dừng sớm, hộp trên băng trượt xa.', 'The same shove: the box on a rough floor stops soon, the one on ice slides far.'), text: q('Đẩy hai cái hộp như nhau rồi buông. Sàn càng nhẵn, hộp trượt càng xa mới dừng.', 'Shove two boxes alike and let go. The smoother the floor, the further the box slides.') },
              { svg: figIdeal, alt: q('Không ma sát: hộp cách đều nhau, mũi tên vận tốc như nhau, F = 0.', 'No friction: evenly spaced boxes, equal velocity arrows, F = 0.'), text: q('Vậy nếu không có gì cản, hộp sẽ trượt mãi, thẳng và đều. Chính ma sát làm nó dừng.', 'So with nothing to hold it, the box would slide on for ever, straight and steady. Friction stops it.') },
              { svg: figBus, alt: q('Xe buýt chạy, người đứng thẳng. Xe phanh, người chúi tới.', 'The bus moves and the person stands upright. It brakes and the person tips forwards.'), text: q('**Định luật 1 Newton**: hợp lực bằng 0 thì vật đứng yên hoặc chuyển động thẳng đều mãi. Đó là **quán tính**.', '**Newton’s first law**: with no resultant, an object stays at rest or moves straight and steadily. This is **inertia**.') }
            ]
          },
          { type: 'callout', kind: 'myth', text: q('“Muốn chuyển động phải luôn có lực đẩy” là sai. Lực chỉ cần để thay đổi vận tốc, không cần để giữ nó.', '“Motion always needs a push” is wrong. Force is needed to change a velocity, not to keep it.') },
          { type: 'check', question: mc('p10nl-c1', 'predict',
            q('Tàu vũ trụ ở rất xa mọi ngôi sao, đang bay 5 km/s thì tắt động cơ. Sau đó tàu thế nào?', 'A spacecraft far from every star flies at 5 km/s and turns its engine off. What does it do next?'),
            [
              [q('Chậm dần rồi dừng hẳn vì hết lực đẩy', 'It slows and stops, as nothing pushes it'), q('Muốn chậm lại cũng phải có lực. Ở đó có gì cản tàu?', 'Slowing down needs a force too. What is there to hold it back?')],
              [q('Bay tiếp 5 km/s theo đường thẳng', 'It flies on at 5 km/s in a straight line'), q('Không có lực nào đổi được độ lớn hay hướng của vận tốc.', 'No force is there to change the size or direction of its velocity.'), true],
              [q('Rơi xuống phía dưới', 'It falls downwards'), q('Xa mọi ngôi sao thì hướng nào là phía dưới?', 'Far from every star, which way is down?')],
              [q('Bay nhanh dần vì không có không khí', 'It speeds up, as there is no air'), q('Không bị cản khác với được đẩy thêm. Cái gì đẩy tàu?', 'Not being held back is not being pushed. What pushes it?')]
            ],
            q('Hai tàu Voyager đã bay như thế nhiều chục năm, gần như không cần đốt nhiên liệu để giữ vận tốc.', 'The two Voyager craft have coasted like this for decades with almost no fuel spent on keeping speed.'),
            { svg: figC1, alt: q('Tàu vũ trụ tắt động cơ giữa khoảng không, mũi tên vận tốc hướng tới.', 'A spacecraft with its engine off in empty space, a velocity arrow ahead.') }) },
          {
            type: 'chain',
            title: q('Có hợp lực thì sao?', 'What does a resultant do?'),
            items: [
              { svg: figForce, alt: q('Xe 2 kg: lực 4 N cho 2 m/s², lực 8 N cho 4 m/s².', 'A 2 kg cart: 4 N gives 2 m/s², 8 N gives 4 m/s².'), text: q('Cùng một xe, lực gấp đôi thì gia tốc gấp đôi.', 'Same cart, twice the force: twice the acceleration.') },
              { svg: figMass, alt: q('Lực 8 N: xe 2 kg được 4 m/s², xe 4 kg được 2 m/s².', 'A force of 8 N: a 2 kg cart gets 4 m/s², a 4 kg cart gets 2 m/s².'), text: q('Cùng một lực, khối lượng gấp đôi thì gia tốc còn một nửa.', 'Same force, twice the mass: half the acceleration.') },
              { svg: figLaw, alt: q('Công thức a = F : m với gia tốc, hợp lực và khối lượng.', 'The formula a = F : m with acceleration, resultant and mass.'), text: q('**Định luật 2 Newton**: gia tốc bằng hợp lực chia cho khối lượng, và cùng hướng với hợp lực.', '**Newton’s second law**: acceleration is the resultant divided by the mass, in the resultant’s direction.') },
              { svg: figNewton, alt: q('Lực 1 N làm vật 1 kg có gia tốc 1 m/s².', 'A force of 1 N gives a 1 kg object 1 m/s².'), text: q('Đơn vị lực sinh ra từ đây: 1 N là lực làm vật 1 kg có gia tốc 1 m/s².', 'The unit of force comes from here: 1 N gives a 1 kg object an acceleration of 1 m/s².') }
            ]
          },
          { type: 'check', question: mc('p10nl-c2', 'explain',
            q('Con đẩy xe hàng trong siêu thị bằng lực 30 N không đổi, xe chạy thẳng đều. Hợp lực tác dụng lên xe bằng bao nhiêu?', 'You push a shopping trolley with a steady 30 N and it moves straight at a constant speed. What is the resultant on it?'),
            [
              [q('30 N, vì con đang đẩy 30 N', '30 N, as that is your push'), q('Đó mới là lực của con. Còn lực nào khác theo phương ngang?', 'That is just your force. What else acts along the floor?')],
              [q('Hơn 30 N, vì phải thắng ma sát', 'Over 30 N, to beat friction'), q('Nếu lực đẩy thắng ma sát thì vận tốc có đứng yên một mức không?', 'If the push beat friction, would the speed stay put?')],
              [q('0 N, vì vận tốc không đổi', '0 N, as the velocity is constant'), q('Vận tốc không đổi thì gia tốc bằng 0, nên hợp lực bằng 0.', 'Constant velocity means zero acceleration, so zero resultant.'), true],
              [q('Dưới 30 N một chút nhưng khác 0', 'Slightly under 30 N but not 0'), q('Còn dư lực thì xe phải nhanh dần. Đề nói xe chạy thế nào?', 'Any force left over would speed it up. How does it move here?')]
            ],
            q('Ma sát cản lại đúng 30 N. Con phải đẩy để bù cho ma sát, không phải để giữ vận tốc.', 'Friction holds back with exactly 30 N. You push to cancel friction, not to keep the velocity.'),
            { svg: figC2, alt: q('Một bạn đẩy xe hàng bằng lực 30 N, xe có vận tốc v, hợp lực chưa biết.', 'A pupil pushes a trolley with 30 N; it moves at v and the resultant is unknown.') }) },
          {
            type: 'chain',
            title: q('Khối lượng cho biết gì?', 'What does mass tell us?'),
            items: [
              { svg: figInertia, alt: q('Xe nhỏ 8 kg và khối lớn 1000 kg cùng bị đẩy một lực.', 'An 8 kg cart and a 1000 kg block get the same push.'), text: q('Khối lượng càng lớn, vận tốc càng khó thay đổi: khó cho chạy, mà đang chạy thì cũng khó dừng.', 'The larger the mass, the harder its velocity is to change: hard to start and hard to stop.') },
              { svg: figFall, alt: q('Vật 1 kg bị kéo 10 N, vật 3 kg bị kéo 30 N.', 'A 1 kg object is pulled with 10 N, a 3 kg one with 30 N.'), text: q('Vật nặng gấp ba bị kéo mạnh gấp ba, nhưng cũng ì gấp ba. Chia ra, vật nào cũng rơi với gia tốc g.', 'Three times the mass is pulled three times as hard, but resists three times as much. So everything falls at g.') }
            ]
          },
          { type: 'callout', kind: 'warning', text: q('F trong công thức là hợp lực. Con phải gộp mọi lực, cả ma sát, rồi mới chia cho khối lượng.', 'F in the formula is the resultant. Combine every force, friction too, before dividing by the mass.') }
        ]
      },
      summary: {
        figure: { svg: figSummary, alt: q('Xe 2 kg chịu lực 8 N, công thức a = F : m; F = 0 thì giữ nguyên v.', 'A 2 kg cart under 8 N, the formula a = F : m; with F = 0 the velocity stays.') },
        keyPoints: [
          { svg: figIdeal, alt: q('Chuyển động thẳng đều.', 'Steady straight motion.'), text: q('Hợp lực bằng 0 thì vận tốc giữ nguyên.', 'No resultant, no change in velocity.') },
          { svg: figLaw, alt: q('a = F : m.', 'a = F : m.'), text: q('Hợp lực khác 0 thì có gia tốc a = F : m.', 'A resultant gives an acceleration a = F : m.') },
          { svg: figInertia, alt: q('Vật nặng khó đẩy.', 'A heavy object is hard to push.'), text: q('Khối lượng đo mức khó thay đổi vận tốc.', 'Mass measures how hard velocity is to change.') }
        ],
        links: [
          { lesson: 'p10-force-sum', note: q('Trước khi dùng a = F : m, con phải tìm hợp lực như ở bài ấy.', 'Before using a = F : m, find the resultant as in that lesson.') },
          { lesson: 'p10-free-fall', note: q('Định luật 2 giải thích vì sao vật nặng và vật nhẹ rơi cùng gia tốc.', 'The second law explains why heavy and light objects fall with one acceleration.') }
        ]
      },
      practice: {
        questions: [
          mc('p10nl-p1', 'find-error',
            q('Tú nói: “Bóng lăn trên cỏ được là nhờ lực đá còn theo nó. Lực ấy cạn thì bóng dừng.” Tú sai ở đâu?', 'Tu says: “A ball rolls on grass because the force of the kick stays with it. When that runs out, it stops.” Where is the mistake?'),
            [
              [q('Lực đá cạn chậm hơn Tú nghĩ', 'The kick’s force runs out more slowly'), q('Bóng có cất giữ lực trong mình được không?', 'Can a ball store a force inside itself?')],
              [q('Bóng tự sinh lực mới khi lăn', 'The ball makes new force as it rolls'), q('Lực luôn do vật khác tác dụng. Vật nào đang đẩy bóng tới?', 'Forces come from other objects. Which one pushes the ball on?')],
              [q('Trọng lực mới là lực đẩy bóng tới', 'Gravity is what pushes it on'), q('Trên sân phẳng, trọng lực hướng về đâu?', 'On a level field, which way does gravity point?')],
              [q('Rời chân là hết lực đá, cỏ cản nên bóng dừng', 'The kick ends at the foot; the grass stops the ball'), q('Bóng lăn tiếp nhờ quán tính, còn cỏ làm nó chậm lại.', 'The ball rolls on by inertia and the grass slows it.'), true]
            ],
            q('Lực là tác dụng giữa hai vật đang chạm nhau hoặc hút nhau, không phải thứ bóng mang theo.', 'A force is an action between two objects that touch or attract. A ball cannot carry it along.'),
            { svg: figP1, alt: q('Bóng lăn trên cỏ sau khi rời chân một bạn, kèm dấu hỏi.', 'A ball rolls on grass after leaving a pupil’s foot, with a question mark.') }),
          mc('p10nl-p2', 'what-if',
            q('Xe tải rỗng nặng 4 tấn cần 10 s để đạt 36 km/h. Chở đầy, cả xe nặng 12 tấn. Động cơ kéo mạnh như cũ, bỏ qua lực cản. Bây giờ cần bao lâu?', 'An empty 4-tonne truck needs 10 s to reach 36 km/h. Fully loaded it is 12 tonnes. The engine pulls as before; ignore drag. How long does it take now?'),
            [
              [q('10 s', '10 s'), q('Cùng lực, nhưng lực ấy phải chia cho mấy tấn?', 'The same force, but shared over how many tonnes?')],
              [q('18 s', '18 s'), q('Con cộng thêm số tấn vào số giây. Gia tốc giảm mấy lần?', 'You added tonnes to seconds. By what factor does the acceleration fall?')],
              [q('30 s', '30 s'), q('Khối lượng gấp ba, gia tốc còn một phần ba, nên cần thời gian gấp ba.', 'Three times the mass, a third of the acceleration, so three times the time.'), true],
              [q('90 s', '90 s'), q('Con tính ảnh hưởng của khối lượng hai lần rồi.', 'You counted the effect of the mass twice.')]
            ],
            q('a = F : m nên m gấp ba thì a còn một phần ba. Mà v = a·t, muốn cùng v thì t phải gấp ba.', 'a = F : m, so three times m gives a third of a. Since v = a·t, the same v needs three times t.'),
            { svg: figP2, alt: q('Xe tải rỗng 4 tấn, xe tải đầy 12 tấn.', 'An empty 4-tonne truck and a loaded 12-tonne one.') }),
          mc('p10nl-p3', 'explain',
            q('Ô tô đâm vào vật cản và dừng đột ngột. Dây an toàn giúp gì cho người ngồi trong xe?', 'A car hits something and stops suddenly. What does the seat belt do for the person inside?'),
            [
              [q('Làm mất quán tính của người', 'It removes the person’s inertia'), q('Quán tính gắn với khối lượng. Dây có làm người nhẹ đi không?', 'Inertia goes with mass. Does the belt make you lighter?')],
              [q('Kéo người chậm lại cùng với xe', 'It slows the person along with the car'), q('Phải có một lực mới đổi được vận tốc của người, và dây tạo ra lực ấy.', 'Changing your velocity takes a force, and the belt supplies it.'), true],
              [q('Chặn lực đẩy người về trước', 'It blocks the force pushing you ahead'), q('Lúc xe dừng, có vật nào đẩy người tới không?', 'When the car stops, does anything push you on?')],
              [q('Giữ cho xe khỏi trượt tiếp', 'It keeps the car from sliding on'), q('Dây buộc người vào ghế. Nó có chạm mặt đường không?', 'The belt ties you to the seat. Does it touch the road?')]
            ],
            q('Không có dây, người bay tiếp với vận tốc cũ cho tới khi đập vào kính. Lúc ấy lực lớn hơn nhiều.', 'Without a belt you fly on at the old speed until you hit the windscreen, with a far larger force.'),
            { svg: figP3, alt: q('Người ngồi trên ghế xe có dây an toàn chéo qua ngực.', 'A person in a car seat with a belt across the chest.') }),
          {
            id: 'p10nl-p4', type: 'numeric', kind: 'compute',
            prompt: q('Ô tô 1 200 kg tăng tốc đều từ lúc đứng yên tới 20 m/s trong 8 s. Hợp lực tác dụng lên xe bằng bao nhiêu niutơn?', 'A 1,200 kg car speeds up evenly from rest to 20 m/s in 8 s. What resultant acts on it, in newtons?'),
            figure: { svg: figP4, alt: q('Ô tô 1 200 kg, từ 0 tới 20 m/s trong 8 s, hợp lực chưa biết.', 'A 1,200 kg car, from 0 to 20 m/s in 8 s, resultant unknown.') },
            answer: 3000, tolerance: 0.5, unit: q('N', 'N'),
            commonErrors: [
              { value: 24000, feedback: q('Con nhân khối lượng với vận tốc. Phải nhân với gia tốc.', 'You multiplied mass by velocity. It should be acceleration.') },
              { value: 480, feedback: q('Con chia khối lượng cho gia tốc. Viết lại a = F : m rồi suy ra F.', 'You divided mass by acceleration. Write a = F : m and solve for F.') }
            ],
            wrongFeedback: q('Tìm gia tốc trước: mỗi giây xe nhanh thêm bao nhiêu?', 'Find the acceleration first: how much faster does it get each second?'),
            hint: q('Từ a = F : m suy ra F = m·a.', 'From a = F : m you get F = m·a.'),
            explain: q('a = 20 : 8 = 2,5 m/s². F = 1 200 × 2,5 = 3 000 N.', 'a = 20 : 8 = 2.5 m/s². F = 1,200 × 2.5 = 3,000 N.')
          },
          {
            id: 'p10nl-p5', type: 'order', kind: 'predict',
            prompt: q('Bốn vật có khối lượng và hợp lực như trong bảng. Xếp theo gia tốc, từ nhỏ tới lớn.', 'Four objects have the masses and resultants in the table. Order them by acceleration, smallest first.'),
            figure: { svg: figP5, alt: q('A 2 kg, 8 N. B 5 kg, 10 N. C 1 kg, 7 N. D 6 kg, 6 N.', 'A: 2 kg, 8 N. B: 5 kg, 10 N. C: 1 kg, 7 N. D: 6 kg, 6 N.') },
            items: [
              { text: q('Vật D', 'Object D') },
              { text: q('Vật B', 'Object B') },
              { text: q('Vật A', 'Object A') },
              { text: q('Vật C', 'Object C') }
            ],
            wrongFeedback: q('Lực lớn nhất chưa chắc cho gia tốc lớn nhất. Mỗi kg được mấy niutơn?', 'The largest force need not give the largest acceleration. How many newtons per kg?'),
            hint: q('Con chia lực cho khối lượng ở từng dòng.', 'Divide force by mass in each row.'),
            explain: q('D: 1. B: 2. A: 4. C: 7 (m/s²). Vật B chịu lực lớn nhất mà gia tốc chỉ đứng thứ hai từ dưới lên.', 'D: 1. B: 2. A: 4. C: 7 (m/s²). B has the largest force but only the second smallest acceleration.')
          },
          mc('p10nl-p6', 'compute',
            q('Thùng 20 kg được kéo ngang bằng lực 210 N, ma sát 30 N. Gia tốc của thùng bằng bao nhiêu?', 'A 20 kg crate is pulled along the floor with 210 N against 30 N of friction. What is its acceleration?'),
            [
              [q('9 m/s²', '9 m/s²'), q('Hợp lực 180 N chia cho 20 kg.', 'The resultant 180 N divided by 20 kg.'), true],
              [q('10,5 m/s²', '10.5 m/s²'), q('Con bỏ quên một lực rồi.', 'You left out one of the forces.')],
              [q('12 m/s²', '12 m/s²'), q('Hai lực này cùng chiều hay ngược chiều?', 'Do these forces point the same way?')],
              [q('180 m/s²', '180 m/s²'), q('Đó là hợp lực, tính bằng niutơn. Còn một bước nữa.', 'That is the resultant, in newtons. One step to go.')]
            ],
            q('Tìm hợp lực trước: 210 − 30 = 180 N. Rồi a = 180 : 20.', 'Resultant first: 210 − 30 = 180 N. Then a = 180 : 20.'),
            { svg: figP6, alt: q('Thùng 20 kg, lực kéo 210 N sang phải, ma sát 30 N sang trái.', 'A 20 kg crate, a pull of 210 N right and friction of 30 N left.') })
        ]
      },
      apply: {
        intro: q('Cây búa, chiếc xe, cú nhảy: hợp lực và quán tính có mặt ở khắp nơi.', 'A hammer, a car, a jump: resultants and inertia are everywhere.'),
        questions: [
          mc('p10nl-a1', 'real-world',
            q('Đầu búa bị lỏng. Bác thợ cầm búa dựng đứng, gõ mạnh đuôi cán xuống nền thì đầu búa chặt lại. Vì sao?', 'A hammer head is loose. A carpenter holds the hammer upright and bangs the end of the handle on the floor, and the head tightens. Why?'),
            [
              [q('Cán dừng lại, còn đầu búa nặng đi tiếp xuống', 'The handle stops while the heavy head keeps moving down'), q('Đầu búa có quán tính lớn nên lún thêm vào cán.', 'The head has a lot of inertia, so it sinks further onto the handle.'), true],
              [q('Nền nhà hút đầu búa xuống phía dưới', 'The floor pulls the hammer head down towards it'), q('Nền chỉ chạm vào đuôi cán thôi.', 'The floor touches just the end of the handle.')],
              [q('Cú gõ làm đầu búa nặng thêm trong chốc lát', 'The bang makes the head heavier for a moment'), q('Lượng sắt trong đầu búa có đổi không?', 'Does the amount of iron in the head change?')],
              [q('Cán gỗ nở to ra khi bị gõ mạnh', 'The wooden handle swells when it is hit hard'), q('Nếu cán nở thì đầu búa có tụt xuống thêm không?', 'If it swelled, would the head slide further down?')]
            ],
            q('Giũ áo cho sạch bụi cũng thế: áo dừng đột ngột, bụi đi tiếp và văng ra.', 'Shaking dust from a jacket works the same way: the jacket stops, the dust flies on.'),
            { svg: figA1, alt: q('Búa dựng đứng, đuôi cán gõ xuống nền, đầu búa có mũi tên hướng xuống.', 'An upright hammer, handle end hitting the floor, a downward arrow by the head.') }),
          mc('p10nl-a2', 'connect',
            q('Ô tô 1 000 kg đang chạy 20 m/s thì phanh. Tổng lực cản là 5 000 N. Xe còn đi bao xa mới dừng?', 'A 1,000 kg car at 20 m/s brakes. The total braking force is 5,000 N. How far does it go before it stops?'),
            [
              [q('4 m', '4 m'), q('Đó là số giây để dừng, không phải số mét.', 'That is the number of seconds to stop, not metres.')],
              [q('80 m', '80 m'), q('Con coi xe chạy đều 20 m/s suốt lúc phanh.', 'You treated the car as moving at 20 m/s all through the braking.')],
              [q('20 m', '20 m'), q('Con thử tìm gia tốc rồi thời gian phanh trước.', 'Try the acceleration first, then the braking time.')],
              [q('40 m', '40 m'), q('Phanh 4 s, vận tốc trung bình 10 m/s.', 'It brakes for 4 s at an average of 10 m/s.'), true]
            ],
            q('a = 5 000 : 1 000 = 5 m/s², nên xe dừng sau 20 : 5 = 4 s. Vận tốc trung bình 10 m/s, quãng đường 40 m.', 'a = 5,000 : 1,000 = 5 m/s², so it stops after 20 : 5 = 4 s. At an average of 10 m/s that is 40 m.'),
            { svg: figA2, alt: q('Ô tô chạy 20 m/s bắt đầu phanh, quãng đường tới lúc dừng có dấu hỏi.', 'A car at 20 m/s starts braking; the distance to its stop has a question mark.') }),
          {
            id: 'p10nl-a3', type: 'open', kind: 'explain',
            prompt: q('Nhảy từ bậc cao xuống, ai cũng tự nhiên gập gối. Dùng a = F : m, con giải thích vì sao gập gối thì đỡ đau chân?', 'Jumping off a high step, everyone naturally bends their knees. Use a = F : m to explain why that hurts less.'),
            figure: { svg: figA3, alt: q('Một bạn nhảy từ bậc cao xuống, gập gối khi chạm đất, mặt đất đẩy lên lực F.', 'A pupil jumps off a high step and bends the knees on landing; the ground pushes up with F.') },
            points: [
              q('Lúc chạm đất, vận tốc phải giảm về 0.', 'On landing, the velocity must drop to 0.'),
              q('Gập gối làm việc dừng lại kéo dài hơn, nên gia tốc nhỏ hơn.', 'Bending the knees makes stopping take longer, so the acceleration is smaller.'),
              q('Khối lượng như cũ, gia tốc nhỏ thì lực lên chân nhỏ.', 'Same mass, smaller acceleration: a smaller force on the legs.')
            ],
            model: q('Khi chạm đất, vận tốc của con phải về 0. Gập gối thì thân người hạ dần, dừng lại lâu hơn, nên gia tốc nhỏ hơn. Khối lượng không đổi, theo F = m·a thì lực cần để dừng cũng nhỏ hơn. Vì vậy chân đỡ đau.', 'On landing, your velocity must become 0. With bent knees your body sinks and takes longer to stop, so the acceleration is smaller. The mass is the same, so by F = m·a the stopping force is smaller too. That is why it hurts less.'),
            explain: q('Mũ bảo hiểm, túi khí và nệm nhảy cao cũng làm đúng việc ấy: kéo dài thời gian dừng.', 'Helmets, airbags and high-jump mats do the same job: they stretch the stopping time.')
          }
        ],
        mission: q('Con đặt tấm bìa lên miệng cốc, đặt đồng xu lên bìa. Búng thật nhanh cho bìa văng ngang. Đồng xu đi đâu? Thử kéo bìa từ từ xem có khác không.', 'Lay a card on a glass and a coin on the card. Flick the card away fast. Where does the coin go? Then pull the card slowly and compare.')
      },
      review: {
        cards: [
          { id: 'p10nl-r1', front: q('Định luật 1 Newton nói gì?', 'What does Newton’s first law say?'), back: q('Hợp lực bằng 0 thì vật đứng yên mãi, hoặc chuyển động thẳng đều mãi.', 'With no resultant, an object stays at rest or keeps moving straight and steadily.') },
          { id: 'p10nl-r2', front: q('Quán tính là gì?', 'What is inertia?'), back: q('Tính chất giữ nguyên vận tốc của mọi vật. Khối lượng càng lớn, quán tính càng lớn.', 'The tendency to keep one’s velocity. The larger the mass, the larger the inertia.') },
          { id: 'p10nl-r3', front: q('Định luật 2 Newton viết thế nào?', 'How is Newton’s second law written?'), back: q('a = F : m, với F là hợp lực. Gia tốc cùng hướng với hợp lực.', 'a = F : m, where F is the resultant. The acceleration points along the resultant.') },
          { id: 'p10nl-r4', front: q('Đẩy xe mà xe chạy đều thì hợp lực bằng mấy?', 'You push a cart and it moves steadily. What is the resultant?'), back: q('Bằng 0. Lực đẩy vừa bù cho ma sát.', '0. The push just cancels friction.') },
          { id: 'p10nl-r5', front: q('Vì sao túi khí làm giảm chấn thương?', 'Why does an airbag reduce injuries?'), back: q('Nó kéo dài thời gian dừng, gia tốc nhỏ đi nên lực nhỏ đi.', 'It stretches the stopping time, so the acceleration and the force are smaller.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
