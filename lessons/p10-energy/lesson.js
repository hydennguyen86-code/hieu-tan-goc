/* Lesson: p10-energy — Động năng, thế năng, cơ năng và bảo toàn cơ năng (Vật lí 10, Chương IV, Bài 25–26). */
/* Kiến thức chuẩn của chương trình Vật lí 10; mọi số liệu, tên người, tình huống là giả sử, tự đặt. Không chép câu chữ hay bài tập của sách.
 * Không dùng câu sinh theo tham số (hình phải vẽ theo từng tình huống). Không dùng PhET. Hình vẽ từ số liệu, test đo lại từ SVG.
 * Video: tên và link lấy từ YouTube ngày 2026-12-27, chưa ai xem hết. */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card, M = KL.widgets['p10-energy/energy-lab'].model, D = M.draw, num = M.num;
  var path = D.path, dot = D.dot, r1 = D.r1;
  var INK = '#0f172a', RED = '#dc2626', BLUE = '#1d4ed8', GREEN = '#15803d', ORANGE = '#b45309', GREY = '#94a3b8';
  function nb(s) { return s.replace(/(\d) (kN|N|J|km\/h|m\/s²|m\/s|km|cm|kg|m|s|giây|seconds?)(?![a-zà-ỹ\/])/g, '$1\u00a0$2'); }
  function q(vi, en) { return { vi: nb(vi), en: nb(en) }; }
  function lab(x, y, vi, en, fill, anchor) { return S.t(x, y, nb(vi), nb(en), { size: 22, weight: 700, fill: fill || INK, anchor: anchor }); }
  function same(x, y, s, fill, size) { return S.t(x, y, nb(s), nb(s), { size: size || 22, weight: 800, fill: fill || INK }); }
  function go(x1, y1, x2, y2, c, w) { return S.arrow(x1, y1, x2, y2, c || BLUE, w || 6); }
  function ground(y, c) { return path('M12,' + y + ' H388', c || GREY, 4); }
  function person(x, y, c) { return dot(x, y - 40, 8, '#f2c79b') + path('M' + x + ',' + (y - 30) + ' V' + (y - 14), c, 10, ' stroke-linecap="round"') + path('M' + (x - 6) + ',' + y + ' L' + x + ',' + (y - 13) + ' L' + (x + 6) + ',' + y, INK, 4, ' stroke-linejoin="round"'); }

  var DASH = ' stroke-dasharray="6 5"', bar = M.bar, cart = M.cart;
  function box(x, y, w, h, c) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="5" fill="' + (c || '#fdba74') + '" stroke="' + INK + '" stroke-width="2.5"/>'; }
  function road(y) { return path('M20,' + y + ' H380', GREY, 4); }
  function moto(x, y) { return dot(x, y - 14, 13, INK) + dot(x + 60, y - 14, 13, INK) + path('M' + x + ',' + (y - 14) + ' L' + (x + 16) + ',' + (y - 38) + ' H' + (x + 44) + ' L' + (x + 60) + ',' + (y - 14) + ' M' + (x + 44) + ',' + (y - 38) + ' L' + (x + 40) + ',' + (y - 54), RED, 6); }
  /** Height h (m) drawn at 32 px a metre above y0. */
  function ball(x, y0, h, c) { return dot(x, y0 - 13 - h * 32, 13, c || '#f97316'); }
  function state(x, y, p, k) { return bar(x, y, p, k, 20); }

  var figHook = card(road(74) + moto(20, 72) + road(164) + moto(20, 162) + path('M100,56 H164', RED, 6) + path('M100,146 H356', RED, 6) + lab(236, 40, '30 km/giờ', '30 km/h', GREEN) + lab(236, 112, '60 km/giờ', '60 km/h', GREEN), 182);

  /* learning part 1: kinetic energy and work */
  var figKe = card(road(150) + cart(110, 148, 2, 3) + same(110, 94, 'm') + same(196, 108, 'v', GREEN) + lab(292, 60, 'Wđ = ½·m·v²', 'KE = ½·m·v²', RED), 168);
  var figTheorem = card(road(120) + cart(70, 118, 2, 1) + cart(270, 118, 2, 3) + go(120, 66, 220, 66, BLUE) + same(170, 52, 'A = F·s', BLUE) + bar(40, 134, { pot: 0, kin: 20, heat: 0 }, 1.4, 16) + bar(240, 134, { pot: 0, kin: 90, heat: 0 }, 1.4, 16), 166);
  var figBrake = card(road(110) + cart(80, 108, 2, 3) + go(290, 96, 220, 96, RED) + lab(300, 58, 'lực hãm', 'braking force', RED) + bar(40, 126, { pot: 0, kin: 90, heat: 0 }, 1.4, 18) + bar(230, 126, { pot: 0, kin: 0, heat: 90 }, 1.4, 18) + go(176, 135, 222, 135, INK) + lab(102, 170, 'động năng', 'kinetic energy') + lab(294, 170, 'nhiệt', 'heat'), 202);

  /* learning part 2: potential energy */
  var figPot = card(road(180) + ball(110, 178, 4) + go(150, 176, 150, 54, ORANGE) + same(172, 120, 'h', ORANGE) + lab(290, 90, 'Wt = m·g·h', 'PE = m·g·h', RED), 198);
  function table(x, y) { return path('M' + (x - 70) + ',' + y + ' H' + (x + 70) + ' M' + (x - 54) + ',' + y + ' V' + (y + 76) + ' M' + (x + 54) + ',' + y + ' V' + (y + 76), '#92400e', 7) + box(x - 26, y - 22, 52, 18, '#93c5fd'); }
  var figZero = card(path('M20,150 H258', GREY, 4) + table(130, 72) + path('M30,146 H250', RED, 3, DASH) + path('M30,64 H250', BLUE, 3, DASH) + lab(318, 60, 'mốc ở bàn', 'zero at table', BLUE) + lab(318, 142, 'mốc ở sàn', 'zero at floor', RED), 178);

  /* learning part 3: mechanical energy */
  function fall(heat) { return [[4, 100], [2, 200], [0, 300]].map(function (k, i) { var lost = heat * i / 2, p = { pot: 40 * k[0] / 4, heat: lost, kin: 40 - 40 * k[0] / 4 - lost }; return ball(60 + i * 60, 168, k[0]) + bar(230, 34 + i * 54, p, 3.4, 24) + same(214, 52 + i * 54, ['A', 'B', 'C'][i]) + same(60 + i * 60, 194, ['A', 'B', 'C'][i]); }).join('') + road(170); }
  var figKeep = card(fall(0), 208);
  var figLose = card(fall(16), 208);
  function hill(c) { return '<path d="M20,170 V40 Q60,30 90,90 T190,150 Q230,170 260,110 Q290,60 330,120 L380,166 V170 Z" fill="' + c + '" stroke="' + INK + '" stroke-width="2.5" stroke-linejoin="round"/>'; }
  var figSwing = card(path('M200,16 L104,120 M200,16 L296,120', GREY, 2.5) + path('M200,16 V158', INK, 3) + dot(104, 120, 13, '#fed7aa') + dot(296, 120, 13, '#fed7aa') + dot(200, 158, 14, '#f97316') + path('M80,120 H320', GREY, 2, DASH) + lab(50, 120, 'Wt', 'PE', ORANGE) + lab(350, 120, 'Wt', 'PE', ORANGE) + lab(248, 156, 'Wđ', 'KE', BLUE), 190);

  /* questions */
  var figC1 = card(road(70) + cart(60, 68, 2, 1) + path('M120,50 H180', BLUE, 5) + road(160) + cart(60, 158, 2, 1) + path('M120,140 H360', BLUE, 5) + same(150, 36, 's', BLUE) + same(240, 126, '4s', BLUE), 178);
  var figC2 = card(road(150) + table(200, 72) + lab(66, 70, 'bạn Lan', 'Lan', RED) + same(66, 122, '14 J', RED) + lab(334, 70, 'bạn Minh', 'Minh', BLUE) + same(334, 122, '0 J', BLUE), 168);
  var figP1 = card(road(70) + cart(90, 68, 2, 1) + road(150) + cart(90, 148, 2, 3) + same(230, 56, '5 m/s', GREEN) + same(230, 136, '15 m/s', GREEN) + same(330, 100, '?', RED, 32), 168);
  var figP2 = card('<path d="M70,150 V40 L130,150 Z M210,150 V40 L380,150 Z" fill="#bae6fd" stroke="' + INK + '" stroke-width="2.5" stroke-linejoin="round"/>' + dot(76, 28, 12, '#f97316') + dot(216, 28, 12, '#f97316') + same(48, 100, 'h', ORANGE) + same(190, 100, 'h', ORANGE) + road(152) + same(320, 60, 'v = ?', RED, 26), 170);
  var figP3 = card(path('M20,60 Q50,20 84,60 Q130,160 176,120 Q210,66 246,110 Q280,160 316,130 Q344,104 380,150', INK, 6) + box(36, 18, 34, 18, '#fca5a5') + path('M20,38 H380', GREY, 2, DASH) + same(210, 72, '?', RED, 28), 172);
  var figP4 = card(path('M50,30 H80 Q120,150 200,158 H376', '#0ea5e9', 9) + dot(66, 14, 11, '#f97316') + go(40, 158, 40, 40, ORANGE) + lab(170, 60, '7,2 m', '7.2 m', ORANGE) + go(250, 136, 320, 136, GREEN) + same(286, 118, 'v = ?', RED), 176);
  var figP5 = card([[60, 8, 1], [150, 4, 2], [238, 2, 3], [320, 1, 4]].map(function (k) { return '<g transform="translate(' + k[0] + ' 90) scale(0.7)">' + cart(0, 0, k[1], k[2] * 0.7) + '</g>'; }).join('') + road(92) + same(200, 130, '?', RED, 30), 148);
  var figP6 = card('<path d="M60,160 V44 L270,160 Z" fill="#fde68a" stroke="' + INK + '" stroke-width="2.5" stroke-linejoin="round"/>' + dot(70, 28, 13, '#fcd3a5') + dot(300, 146, 13, '#fcd3a5') + go(316, 146, 372, 146, GREEN) + road(162) + same(30, 108, '3 m', ORANGE) + same(336, 124, '4 m/s', GREEN) + same(180, 44, '24 kg') + same(200, 80, '?', RED, 26), 180);
  var figA1 = card('<path d="M20,170 V40 H130 L170,170 Z" fill="#7dd3fc" stroke="' + INK + '" stroke-width="2.5"/>' + '<path d="M130,30 H160 L206,170 H130 Z" fill="#cbd5e1" stroke="' + INK + '" stroke-width="2.5"/>' + path('M150,60 L250,144', '#0284c7', 8) + dot(282, 146, 24, '#fdba74') + path('M282,124 V168 M260,146 H304', INK, 3) + same(340, 60, '?', RED, 32) + road(172), 188);
  var figA2 = card(road(110) + cart(90, 108, 4, 3) + go(330, 92, 250, 92, RED) + lab(76, 30, '1 000 kg', '1,000 kg') + same(196, 72, '20 m/s', GREEN) + lab(316, 50, '5 000 N', '5,000 N', RED) + path('M116,136 H330', INK, 3) + same(222, 160, 's = ?', RED), 176);
  var figA3 = card(path('M60,20 H340 M100,20 L60,176 M300,20 L340,176', '#92400e', 8) + path('M180,24 L130,120 M220,24 L170,128', GREY, 3) + box(116, 118, 68, 12, '#fca5a5') + path('M150,140 Q200,170 250,140', BLUE, 3, DASH) + path('M270,108 q18,10 10,28', RED, 3) + same(290, 90, '?', RED, 30), 192);
  var figSummary = card(fall(0), 208);

  function mc(id, kind, prompt, options, explain, figure) {   // options: [text, feedback, true for the right one]
    var o = { id: id, type: 'mcq', kind: kind, prompt: prompt, options: options.map(function (x) { var r = { text: x[0], feedback: x[1] }; if (x[2]) r.correct = true; return r; }), explain: explain };
    if (figure) o.figure = figure;
    return o;
  }

  KL.registerLesson({
    id: 'p10-energy',
    version: 1,
    minutes: 40,
    summary: q('Con tính được động năng, thế năng, và dùng cơ năng để tìm vận tốc hay độ cao mà không cần biết đường đi.', 'Find kinetic and potential energy, and use mechanical energy to get a speed or a height without knowing the path.'),
    terms: [q('động năng', 'kinetic energy'), q('thế năng', 'potential energy'), q('cơ năng', 'mechanical energy'), q('mốc thế năng', 'zero level'), q('bảo toàn', 'conservation')],
    videos: [
      { kind: 'video', lang: 'vi', source: 'Phạm Minh Khoa', verified: '2026-12-27', title: q('Cơ năng và định luật bảo toàn cơ năng, Vật lí 10', 'Mechanical energy and its conservation, grade 10 (Vietnamese)'), url: 'https://www.youtube.com/watch?v=SIyO8XX1SGw' },
      { kind: 'video', lang: 'en', source: 'INTEGRAL PHYSICS', verified: '2026-12-27', title: q('Cơ năng của tàu lượn (tiếng Anh)', 'Calculating Mechanical Energy of a Roller Coaster'), url: 'https://www.youtube.com/watch?v=T3EG7z8L-yk' }
    ],
    steps: {
      hook: {
        scenario: q('Xe máy chạy 30 km/giờ, phanh gấp thì trượt chừng 6 m. Chạy 60 km/giờ, vẫn xe ấy, đường ấy, phanh ấy, nó trượt tới 24 m.', 'At 30 km/h a motorbike braking hard skids about 6 m. At 60 km/h, with the same bike, road and brakes, it skids 24 m.'),
        prompt: q('Tốc độ chỉ gấp đôi, sao quãng trượt lại gấp bốn?', 'The speed only doubles. Why is the skid four times as long?'),
        figure: { svg: figHook, alt: q('Vệt phanh ở 60 km/giờ dài gấp bốn vệt phanh ở 30 km/giờ.', 'The skid mark at 60 km/h is four times as long as at 30 km/h.') },
        options: [
          { text: q('Phanh nóng lên nên yếu hẳn đi', 'The brakes heat up and grow weak') },
          { text: q('Năng lượng chuyển động tăng theo bình phương tốc độ', 'The energy of motion grows with the square of the speed') },
          { text: q('Xe chạy nhanh thì nặng gấp bốn', 'A faster bike weighs four times as much') }
        ],
        answer: 1,
        reveal: q('Muốn dừng, phanh phải lấy hết năng lượng chuyển động của xe. Tốc độ gấp đôi thì năng lượng ấy gấp bốn. Lực phanh vẫn thế, nên phải kéo lê trên quãng đường dài gấp bốn.', 'To stop, the brakes must take away all the energy of motion. Twice the speed means four times that energy. The braking force is the same, so it needs four times the distance.')
      },
      explore: {
        intro: q('Con đoán trước, kết quả hiện sau. Mỗi câu chỉ tính lần đoán đầu. Mọi con số là giả sử.', 'Guess first, then see the result. Only the first guess of each case counts. All numbers are made up.'),
        widget: 'p10-energy/energy-lab',
        tasks: [
          { id: 'p10en-t1', auto: true, text: q('Mở Động năng gấp mấy? Đoán đúng ngay lần đầu ở 4 câu.', 'Open How many times the energy? Get 4 cases right on the first guess.') },
          { id: 'p10en-t2', auto: true, text: q('Mở Lên cao, xuống thấp. Đoán đúng ngay lần đầu ở 4 câu.', 'Open Up and down. Get 4 cases right on the first guess.') },
          { id: 'p10en-t3', auto: false, text: q('Tự trả lời rồi đánh dấu: lúc bóng lên tới đỉnh, năng lượng của nó nằm ở đâu?', 'Answer for yourself, then tick: when a ball reaches the top, where is its energy?') }
        ]
      },
      why: {
        blocks: [
          {
            type: 'chain',
            title: q('Vật đang chạy có năng lượng gì?', 'What energy does a moving object have?'),
            items: [
              { svg: figKe, alt: q('Xe khối lượng m chạy với vận tốc v.', 'A cart of mass m moving at speed v.'), text: q('Vật chuyển động có **động năng** Wđ = ½·m·v². Khối lượng tính một lần, tốc độ tính bình phương.', 'A moving object has **kinetic energy** KE = ½·m·v². Mass counts once, speed counts squared.') },
              { svg: figTheorem, alt: q('Lực đẩy xe đi một đoạn, động năng của xe tăng.', 'A force pushes a cart along and its kinetic energy grows.'), text: q('Tổng công của các lực bằng **độ thay đổi động năng**. Công dương thì xe nhanh lên.', 'The total work of all forces equals the **change in kinetic energy**. Positive work speeds the cart up.') },
              { svg: figBrake, alt: q('Lực hãm biến động năng thành nhiệt.', 'A braking force turns kinetic energy into heat.'), text: q('Phanh thì ngược lại: công âm lấy hết động năng, biến nó thành nhiệt.', 'Braking is the reverse: negative work takes all the kinetic energy and turns it into heat.') }
            ]
          },
          { type: 'check', question: mc('p10en-c1', 'predict',
            q('Xe đứng yên trên sàn trơn. Đẩy bằng một lực không đổi trên quãng đường s, rồi làm lại với quãng đường 4s. Vận tốc cuối lần sau gấp mấy lần trước?', 'A cart rests on a smooth floor. Push it with a constant force over a distance s, then again over 4s. How many times the final speed do you get?'),
            [
              [q('Gấp bốn, vì công gấp bốn', 'Four times, as the work is four times'), q('Công gấp bốn cho động năng gấp bốn. Còn vận tốc thì sao?', 'Four times the work gives four times the energy. What about the speed?')],
              [q('Gấp đôi, vì động năng gấp bốn', 'Twice, as the kinetic energy is four times'), q('Động năng đi theo v², mà 2² = 4.', 'Kinetic energy goes with v², and 2² = 4.'), true],
              [q('Gấp mười sáu, vì vận tốc phải bình phương lên', 'Sixteen times, as the speed has to be squared'), q('Nếu v gấp mười sáu thì động năng gấp bao nhiêu?', 'If v were sixteen times, how large would the energy be?')],
              [q('Như cũ, vì lực không đổi', 'The same, as the force is constant'), q('Đẩy lâu hơn thì xe có nhận thêm năng lượng không?', 'Does a longer push give the cart more energy?')]
            ],
            q('Muốn nhanh gấp đôi phải tốn công gấp bốn. Đua xe tốn xăng là vì vậy.', 'Going twice as fast costs four times the work. That is one reason racing burns so much fuel.'),
            { svg: figC1, alt: q('Hai lần đẩy xe: quãng đường s và quãng đường 4s.', 'Two pushes: over a distance s and over 4s.') }) },
          {
            type: 'chain',
            title: q('Vật ở trên cao có năng lượng gì?', 'What energy does height give?'),
            items: [
              { svg: figPot, alt: q('Quả bóng ở độ cao h.', 'A ball at height h.'), text: q('Đưa vật lên cao h tốn công m·g·h. Công ấy được cất lại thành **thế năng** Wt = m·g·h.', 'Raising an object by h takes work m·g·h. That work is stored as **potential energy** PE = m·g·h.') },
              { svg: figZero, alt: q('Quyển sách trên bàn: có thể lấy mốc ở sàn hoặc ở mặt bàn.', 'A book on a table: the zero level can be the floor or the table top.'), text: q('Độ cao tính từ đâu là do ta chọn, gọi là **mốc thế năng**. Đổi mốc thì số đổi, hiệu hai chỗ thì không.', 'You choose where height starts: the **zero level**. Move it and the numbers change, but the difference between two places does not.') }
            ]
          },
          { type: 'check', question: mc('p10en-c2', 'explain',
            q('Quyển sách nằm trên bàn. Lan tính thế năng của nó là 14 J, Minh tính được 0 J. Cô giáo nói có thể cả hai đều đúng. Vì sao?', 'A book lies on a table. Lan finds its potential energy is 14 J, Minh finds 0 J. The teacher says both can be right. Why?'),
            [
              [q('Mỗi bạn cân quyển sách ra một khối lượng khác', 'Each of them found a different mass for the book'), q('Vẫn một quyển sách. Còn thứ gì mỗi bạn được tự chọn?', 'It is one and the same book. What else may each of them choose?')],
              [q('Thế năng lúc có lúc không, tuỳ lúc đo', 'Potential energy comes and goes with time'), q('Sách nằm yên cả buổi. Có gì thay đổi theo thời gian đâu?', 'The book lies still all day. What changes with time?')],
              [q('Lan lấy mốc ở sàn, Minh lấy mốc ở bàn', 'Lan took the floor as zero, Minh the table'), q('Độ cao so với bàn là 0, so với sàn thì không.', 'Its height above the table is 0, but not above the floor.'), true],
              [q('Sách đứng yên thì con số nào cũng được', 'For a book at rest any number will do'), q('Nếu cả hai cùng chọn sàn, họ có được ra hai số khác nhau không?', 'If both chose the floor, could they get different numbers?')]
            ],
            q('Sách rơi xuống sàn thì cả hai đều tính ra thế năng giảm 14 J. Chỉ hiệu ấy mới có ý nghĩa thật.', 'If it falls to the floor, both find a drop of 14 J. Only that difference really matters.'),
            { svg: figC2, alt: q('Quyển sách trên bàn, Lan ghi 14 J, Minh ghi 0 J.', 'A book on a table; Lan writes 14 J, Minh writes 0 J.') }) },
          {
            type: 'chain',
            title: q('Hai dạng đổi cho nhau', 'The two forms trade places'),
            items: [
              { svg: figKeep, alt: q('Bóng rơi qua A, B, C: thanh năng lượng dài như nhau, cam đổi dần thành xanh.', 'A ball falls past A, B, C: the energy bar keeps its length while orange turns into blue.'), text: q('Động năng cộng thế năng là **cơ năng**. Chỉ có trọng lực sinh công thì cơ năng không đổi.', 'Kinetic plus potential is **mechanical energy**. If only gravity does work, it stays constant.') },
              { svg: figSwing, alt: q('Quả lắc: thế năng ở hai đầu, động năng ở giữa.', 'A pendulum: potential energy at the ends, kinetic in the middle.'), text: q('Quả lắc đổi qua đổi lại: hai đầu toàn thế năng, ở giữa động năng lớn nhất.', 'A pendulum trades back and forth: all potential at the ends, most kinetic in the middle.') },
              { svg: figLose, alt: q('Có ma sát: phần xám là nhiệt tăng dần, cơ năng giảm.', 'With friction: the grey heat part grows and mechanical energy shrinks.'), text: q('Có ma sát hay lực cản thì cơ năng giảm. Phần giảm đi đúng bằng nhiệt sinh ra.', 'With friction or drag, mechanical energy drops. What is lost equals the heat produced.') }
            ]
          },
          { type: 'callout', kind: 'tip', text: q('Gặp bài hỏi vận tốc hay độ cao, con viết cơ năng lúc đầu bằng cơ năng lúc sau trước đã. Thường khỏi cần tính thời gian.', 'Asked for a speed or a height? First write energy before = energy after. You often need no times at all.') }
        ]
      },
      summary: {
        figure: { svg: figSummary, alt: q('Bóng rơi: thế năng đổi dần thành động năng, tổng không đổi.', 'A falling ball: potential turns into kinetic energy, the total is constant.') },
        keyPoints: [
          { svg: figKe, alt: q('Động năng.', 'Kinetic energy.'), text: q('Wđ = ½·m·v²; tổng công bằng độ thay đổi động năng.', 'KE = ½·m·v²; total work equals the change in it.') },
          { svg: figPot, alt: q('Thế năng.', 'Potential energy.'), text: q('Wt = m·g·h, tính từ mốc con chọn.', 'PE = m·g·h, from the zero level you choose.') },
          { svg: figLose, alt: q('Cơ năng giảm khi có ma sát.', 'Mechanical energy drops with friction.'), text: q('Không ma sát: cơ năng giữ nguyên. Có ma sát: giảm.', 'No friction: mechanical energy stays. Friction: it drops.') }
        ],
        links: [
          { lesson: 'p10-work', note: q('Công là năng lượng được truyền, nên nó làm đổi động năng.', 'Work is energy passed on, so it changes kinetic energy.') },
          { lesson: 'p10-free-fall', note: q('Vận tốc rơi tính bằng cơ năng khớp với công thức rơi tự do.', 'Fall speeds from energy agree with the free-fall formulas.') }
        ]
      },
      practice: {
        questions: [
          mc('p10en-p1', 'find-error',
            q('Hai xe giống nhau, một chiếc 5 m/s, một chiếc 15 m/s. Tú viết: “Nhanh gấp ba nên động năng gấp ba.” Tú sai ở đâu?', 'Two identical carts move at 5 m/s and 15 m/s. Tu writes: “Three times as fast, so three times the kinetic energy.” Where is the mistake?'),
            [
              [q('Hai xe cùng khối lượng nên động năng phải bằng nhau', 'With equal masses the kinetic energies must be equal'), q('Động năng có phụ thuộc vận tốc không?', 'Does kinetic energy depend on speed?')],
              [q('Phải biết xe chạy hướng nào mới so được động năng', 'You must know the directions before comparing energies'), q('Động năng có hướng không?', 'Does kinetic energy have a direction?')],
              [q('Phải nhân với ½ nên chỉ gấp một rưỡi', 'It needs the ½, so it is only one and a half times'), q('Cả hai xe đều có ½. Khi chia cho nhau thì nó đi đâu?', 'Both carts have the ½. What happens to it in the ratio?')],
              [q('Tú quên bình phương vận tốc', 'Tu forgot to square the speed'), q('3² = 9, nên động năng gấp chín.', '3² = 9, so nine times the energy.'), true]
            ],
            q('Vì thế tai nạn ở tốc độ cao nặng hơn rất nhiều so với cảm giác “chỉ nhanh hơn một chút”.', 'That is why crashes at high speed are far worse than “just a bit faster” suggests.'),
            { svg: figP1, alt: q('Hai xe giống nhau, 5 m/s và 15 m/s.', 'Two identical carts, 5 m/s and 15 m/s.') }),
          mc('p10en-p2', 'what-if',
            q('Máng trượt nước rất dốc được thay bằng máng thoải hơn, dài hơn, vẫn cao như cũ. Bỏ qua ma sát, vận tốc ở chân máng thế nào?', 'A steep water slide is replaced by a longer, gentler one of the same height. Without friction, how does the speed at the bottom change?'),
            [
              [q('Nhỏ hơn, vì máng thoải', 'Smaller, as it is gentler'), q('Máng thoải thì nhanh dần chậm hơn, nhưng quãng đường ra sao?', 'You speed up more slowly, but over what distance?')],
              [q('Lớn hơn, vì có nhiều quãng đường để tăng tốc hơn', 'Larger, as there is more distance to speed up on'), q('Đường dài hơn, nhưng gia tốc có còn lớn như máng dốc không?', 'The path is longer, but is the acceleration as large?')],
              [q('Bằng nhau, vì cùng độ cao', 'Equal, as the height is the same'), q('m·g·h như nhau thì ½·m·v² cũng như nhau.', 'Equal m·g·h gives equal ½·m·v².'), true],
              [q('Không so được khi chưa biết người nặng bao nhiêu', 'You cannot tell without knowing the rider’s mass'), q('Hai vế đều có m. Rút gọn đi thì còn gì?', 'Both sides contain m. What is left after cancelling?')]
            ],
            q('Có khác một điều: máng thoải mất nhiều thời gian hơn. Vận tốc cuối thì vẫn vậy.', 'One thing does differ: the gentle slide takes longer. The final speed is the same.'),
            { svg: figP2, alt: q('Hai máng cao bằng nhau, một dốc, một thoải.', 'Two slides of equal height, one steep and one gentle.') }),
          mc('p10en-p3', 'explain',
            q('Tàu lượn được kéo lên đỉnh đầu tiên rồi thả cho tự chạy. Các đỉnh sau luôn phải thấp hơn đỉnh đầu. Vì sao?', 'A roller coaster is pulled up the first hill and then runs free. Every later hill must be lower than the first. Why?'),
            [
              [q('Tàu càng chạy càng nặng nên khó leo', 'The train gets heavier as it runs, so climbing is harder'), q('Dọc đường tàu có chở thêm ai không?', 'Does it pick anyone up on the way?')],
              [q('Cơ năng cứ hao dần, không đủ lên lại cao như cũ', 'Mechanical energy keeps draining, so it cannot get as high'), q('Ma sát và không khí biến một phần thành nhiệt.', 'Friction and air turn part of it into heat.'), true],
              [q('Xuống dốc tàu mất hết thế năng, không lấy lại được', 'Going down it loses its potential energy for ever'), q('Lúc xuống, thế năng biến thành gì? Có đổi ngược lại được không?', 'What does it turn into on the way down? Can it turn back?')],
              [q('Trọng lực ở các đỉnh sau mạnh hơn', 'Gravity is stronger at the later hills'), q('Trọng lực có đổi trong khuôn viên một công viên không?', 'Does gravity change within one park?')]
            ],
            q('Người thiết kế tính trước phần hao, để tới đỉnh cuối tàu vẫn còn đủ tốc độ.', 'Designers work out the loss beforehand so the train still has enough speed at the last hill.'),
            { svg: figP3, alt: q('Đường tàu lượn: đỉnh đầu cao nhất, các đỉnh sau thấp dần.', 'A roller coaster track: the first hill is highest, later ones lower.') }),
          {
            id: 'p10en-p4', type: 'numeric', kind: 'compute',
            prompt: q('Bạn trượt từ đỉnh máng nước cao 7,2 m, lúc đầu đứng yên. Bỏ qua ma sát, lấy g = 10 m/s². Vận tốc ở chân máng là bao nhiêu?', 'You slide from rest at the top of a 7.2 m high water slide. Ignore friction and take g = 10 m/s². What is your speed at the bottom?'),
            figure: { svg: figP4, alt: q('Máng nước cao 7,2 m, vận tốc ở chân chưa biết.', 'A water slide 7.2 m high, speed at the bottom unknown.') },
            answer: 12, tolerance: 0.05, unit: q('m/s', 'm/s'),
            commonErrors: [
              { value: 144, feedback: q('Đó là v². Còn một bước nữa.', 'That is v². One step is left.') },
              { value: 72, feedback: q('Đó là g·h. Con viết lại ½·v² = g·h xem v² bằng mấy.', 'That is g·h. Write ½·v² = g·h and see what v² is.') }
            ],
            wrongFeedback: q('Cho thế năng ở đỉnh bằng động năng ở chân, rồi rút gọn m.', 'Set the potential energy at the top equal to the kinetic energy at the bottom, then cancel m.'),
            hint: q('m·g·h = ½·m·v², nên v² = 2·g·h.', 'm·g·h = ½·m·v², so v² = 2·g·h.'),
            explain: q('v² = 2 × 10 × 7,2 = 144, nên v = 12 m/s. Khối lượng không ảnh hưởng gì.', 'v² = 2 × 10 × 7.2 = 144, so v = 12 m/s. The mass does not matter.')
          },
          {
            id: 'p10en-p5', type: 'order', kind: 'predict',
            prompt: q('Xếp bốn xe theo động năng từ nhỏ tới lớn.', 'Put these four carts in order of kinetic energy, smallest first.'),
            figure: { svg: figP5, alt: q('Bốn xe to nhỏ khác nhau, xe càng nhỏ chạy càng nhanh.', 'Four carts of different sizes; the smaller, the faster.') },
            items: [
              { text: q('8 kg chạy 1 m/s', '8 kg at 1 m/s') },
              { text: q('4 kg chạy 2 m/s', '4 kg at 2 m/s') },
              { text: q('2 kg chạy 4 m/s', '2 kg at 4 m/s') },
              { text: q('1 kg chạy 8 m/s', '1 kg at 8 m/s') }
            ],
            wrongFeedback: q('Tính ½·m·v² cho từng xe. Nhớ bình phương trước.', 'Work out ½·m·v² for each. Square first.'),
            hint: q('Khối lượng giảm một nửa, còn v² tăng mấy lần?', 'The mass halves; how many times does v² grow?'),
            explain: q('Lần lượt 4; 8; 16 và 32 J. Xe nhẹ nhất lại có động năng lớn nhất vì nó nhanh nhất.', 'They are 4, 8, 16 and 32 J in turn. The lightest cart has the most, because it is the fastest.')
          },
          mc('p10en-p6', 'compute',
            q('Bé 24 kg trượt cầu tuột từ độ cao 3 m, lúc đầu đứng yên. Tới chân, bé chỉ đạt 4 m/s. Lấy g = 10 m/s². Bao nhiêu năng lượng đã thành nhiệt?', 'A 24 kg child slides down from rest at 3 m. At the bottom the speed is only 4 m/s. Take g = 10 m/s². How much energy became heat?'),
            [
              [q('528 J', '528 J'), q('720 J lúc đầu, còn 192 J động năng ở chân.', '720 J at the start, 192 J of kinetic energy at the bottom.'), true],
              [q('720 J', '720 J'), q('Đó là toàn bộ thế năng. Ở chân bé vẫn còn đang chạy mà.', 'That is all the potential energy. But the child is still moving at the bottom.')],
              [q('192 J', '192 J'), q('Đó là phần còn lại, chưa mất.', 'That is the part still there, not the part lost.')],
              [q('912 J', '912 J'), q('Nhiệt sinh ra có thể nhiều hơn cơ năng ban đầu không?', 'Can there be more heat than the energy at the start?')]
            ],
            q('Nhiệt = 24 × 10 × 3 − ½ × 24 × 4². Mông nóng lên là vì thế.', 'Heat = 24 × 10 × 3 − ½ × 24 × 4². That is why your trousers get warm.'),
            { svg: figP6, alt: q('Cầu tuột cao 3 m, bé 24 kg, vận tốc ở chân 4 m/s.', 'A 3 m slide, a 24 kg child, 4 m/s at the bottom.') })
        ]
      },
      apply: {
        intro: q('Thuỷ điện, phanh xe, xích đu: chỗ nào cũng là hai dạng năng lượng đổi cho nhau.', 'Dams, brakes, swings: everywhere the two forms of energy trade places.'),
        questions: [
          mc('p10en-a1', 'real-world',
            q('Nhà máy thuỷ điện nào cũng cần đập giữ nước ở trên cao, dù sông vẫn chảy sẵn. Đập cao để làm gì?', 'Every hydroelectric plant needs a dam that holds water high up, even though the river flows anyway. What is the height for?'),
            [
              [q('Nước ở cao có nhiều thế năng để quay tua bin', 'Water high up has more potential energy to turn turbines'), q('Cùng một khối nước, cao gấp đôi thì năng lượng gấp đôi.', 'For the same water, twice the height gives twice the energy.'), true],
              [q('Nước ở cao nặng hơn nước ở thấp', 'Water high up is heavier than water low down'), q('Một xô nước mang lên đồi có nặng thêm không?', 'Does a bucket of water get heavier when carried up a hill?')],
              [q('Nước ở cao sạch hơn nên ít làm hỏng máy phát điện', 'Water high up is cleaner, so it does less harm to the generator'), q('Lọc rác thì cần lưới. Còn độ cao cho thêm cái gì?', 'A grid removes debris. What does height add?')],
              [q('Đập giữ nước cho cá sống', 'The dam gives fish a place to live'), q('Câu hỏi là vì sao cần độ cao để phát điện.', 'The question is why making electricity needs height.')]
            ],
            q('Ban đêm thừa điện, có nơi bơm nước ngược lên hồ cao. Hồ nước trở thành một cục pin khổng lồ.', 'At night, with power to spare, some places pump water back up. The lake becomes a giant battery.'),
            { svg: figA1, alt: q('Đập giữ nước trên cao, nước chảy xuống tua bin.', 'A dam holds water high up; it flows down to a turbine.') }),
          mc('p10en-a2', 'connect',
            q('Ô tô 1 000 kg đang chạy 20 m/s thì phanh. Lực hãm không đổi, 5 000 N. Xe trượt bao xa mới dừng?', 'A 1,000 kg car at 20 m/s brakes with a constant force of 5,000 N. How far does it skid before stopping?'),
            [
              [q('4 m', '4 m'), q('Con lấy m·v chia cho lực, ra thời gian chứ không ra quãng đường.', 'You divided m·v by the force. That gives a time, not a distance.')],
              [q('80 m', '80 m'), q('Kiểm lại công thức động năng: phía trước m·v² có số nào?', 'Check the kinetic energy formula: which number stands in front of m·v²?')],
              [q('20 m', '20 m'), q('Con thử nhân 5 000 với 20 xem có lấy hết động năng chưa.', 'Multiply 5,000 by 20. Does it take away all the kinetic energy?')],
              [q('40 m', '40 m'), q('Động năng 200 000 J, chia cho 5 000 N.', 'Kinetic energy 200,000 J, divided by 5,000 N.'), true]
            ],
            q('½ × 1 000 × 20² = 5 000 × s. Cũng xe ấy chạy 10 m/s thì s chỉ còn một phần tư.', '½ × 1,000 × 20² = 5,000 × s. At 10 m/s the same car needs just a quarter of s.'),
            { svg: figA2, alt: q('Ô tô 1 000 kg chạy 20 m/s, lực hãm 5 000 N.', 'A 1,000 kg car at 20 m/s with a 5,000 N braking force.') }),
          {
            id: 'p10en-a3', type: 'open', kind: 'explain',
            prompt: q('Con ngồi xích đu, không ai đẩy và con cũng không đung chân. Mỗi lần lên lại thấp hơn một chút, rồi đứng hẳn. Vì sao?', 'You sit on a swing with no one pushing and your legs still. Each time you rise a little less, until you stop. Why?'),
            figure: { svg: figA3, alt: q('Xích đu đang đung đưa.', 'A swing in motion.') },
            points: [
              q('Thế năng và động năng đổi qua đổi lại mỗi lần đu.', 'Potential and kinetic energy trade places on every swing.'),
              q('Ma sát ở móc treo và lực cản không khí lấy bớt cơ năng.', 'Friction at the hooks and air drag take some mechanical energy.'),
              q('Phần mất thành nhiệt, nên lần sau không đủ để lên cao như trước.', 'The lost part becomes heat, so there is too little to rise as high again.')
            ],
            model: q('Ở hai đầu xích đu có thế năng, ở giữa có động năng, hai thứ đổi qua đổi lại. Nhưng móc treo cọ xát và không khí cản, nên mỗi lượt một ít cơ năng thành nhiệt. Cơ năng ít dần thì độ cao thấp dần, tới khi hết thì đứng yên.', 'At the ends the swing has potential energy, in the middle kinetic, and they trade back and forth. But the hooks rub and the air resists, so each swing turns a little energy into heat. With less energy it rises less, until none is left and it stops.'),
            explain: q('Đung chân đúng nhịp là con đang sinh công, bù lại phần đã mất.', 'Swinging your legs in time does work and makes up for what was lost.')
          }
        ],
        mission: q('Con thả một quả bóng từ ngang vai, nhờ người đánh dấu chỗ nó nảy lên cao nhất. Chia hai độ cao cho nhau: bóng giữ lại được bao nhiêu phần cơ năng?', 'Drop a ball from shoulder height and have someone mark how high it bounces. Divide the two heights: what share of its mechanical energy did the ball keep?')
      },
      review: {
        cards: [
          { id: 'p10en-r1', front: q('Động năng tính thế nào?', 'How do you find kinetic energy?'), back: q('Wđ = ½·m·v², đơn vị jun. Tốc độ gấp đôi thì động năng gấp bốn.', 'KE = ½·m·v², in joules. Twice the speed gives four times the energy.') },
          { id: 'p10en-r2', front: q('Tổng công của các lực cho biết điều gì?', 'What does the total work of the forces tell you?'), back: q('Động năng của vật thay đổi bao nhiêu.', 'How much the kinetic energy changes.') },
          { id: 'p10en-r3', front: q('Mốc thế năng chọn ở đâu?', 'Where do you put the zero level?'), back: q('Ở đâu cũng được, miễn giữ nguyên trong cả bài. Chỉ hiệu thế năng mới có ý nghĩa.', 'Anywhere, as long as you keep it. Only differences matter.') },
          { id: 'p10en-r4', front: q('Khi nào cơ năng không đổi?', 'When does mechanical energy stay constant?'), back: q('Khi chỉ có trọng lực sinh công, không có ma sát hay lực cản.', 'When only gravity does work, with no friction or drag.') },
          { id: 'p10en-r5', front: q('Có ma sát thì cơ năng đi đâu?', 'With friction, where does mechanical energy go?'), back: q('Thành nhiệt. Nhiệt sinh ra đúng bằng phần cơ năng giảm.', 'Into heat. The heat equals the mechanical energy lost.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
