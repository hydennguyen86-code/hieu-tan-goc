/* Lesson: p10-circular — Chuyển động tròn đều, lực hướng tâm và gia tốc hướng tâm (Vật lí 10, Chương VI, Bài 31–32). */
/* Kiến thức chuẩn của chương trình Vật lí 10; mọi số liệu, tên người, tình huống là giả sử, tự đặt. Không chép câu chữ hay bài tập của sách.
 * Không dùng câu sinh theo tham số (hình phải vẽ theo từng tình huống). Không dùng PhET. Hình vẽ từ số liệu, test đo lại từ SVG.
 * Video: tên và link lấy từ YouTube ngày 2026-12-27, chưa ai xem hết. */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card, M = KL.widgets['p10-circular/spin-lab'].model, D = M.draw;
  var path = D.path, dot = D.dot, r1 = D.r1;
  var INK = '#0f172a', RED = '#dc2626', BLUE = '#1d4ed8', GREEN = '#15803d', ORANGE = '#b45309', GREY = '#94a3b8';
  function nb(s) { return s.replace(/(\d) (rad\/s|kN|N|Hz|km\/h|m\/s²|m\/s|km|cm|kg|m|s|giây|seconds?)(?![a-zà-ỹ\/])/g, '$1\u00a0$2'); }
  function q(vi, en) { return { vi: nb(vi), en: nb(en) }; }
  function lab(x, y, vi, en, fill, anchor) { return S.t(x, y, nb(vi), nb(en), { size: 22, weight: 700, fill: fill || INK, anchor: anchor }); }
  function same(x, y, s, fill, size) { return S.t(x, y, nb(s), nb(s), { size: size || 22, weight: 800, fill: fill || INK }); }
  function go(x1, y1, x2, y2, c, w) { return S.arrow(x1, y1, x2, y2, c || BLUE, w || 6); }
  function ground(y, c) { return path('M12,' + y + ' H388', c || GREY, 4); }
  function person(x, y, c) { return dot(x, y - 40, 8, '#f2c79b') + path('M' + x + ',' + (y - 30) + ' V' + (y - 14), c, 10, ' stroke-linecap="round"') + path('M' + (x - 6) + ',' + y + ' L' + x + ',' + (y - 13) + ' L' + (x + 6) + ',' + y, INK, 4, ' stroke-linejoin="round"'); }

  var ring = M.ring, WOOD = '#92400e';
  function box(x, y, w, h, c) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="5" fill="' + (c || '#fdba74') + '" stroke="' + INK + '" stroke-width="2.5"/>'; }
  function ball(x, y, c, r) { return dot(x, y, r || 12, c || '#f97316'); }
  /** Point on a circle at angle a in degrees (0 is right, 90 is up). */
  function on(x, y, R, a) { var t = a * Math.PI / 180; return [r1(x + R * Math.cos(t)), r1(y - R * Math.sin(t))]; }
  /** Velocity arrow (clockwise) and inward arrow at angle a. */
  function vel(x, y, R, a, len) { var p = on(x, y, R, a), t = (a - 90) * Math.PI / 180, u = [Math.cos(t), -Math.sin(t)]; return go(r1(p[0] + u[0] * 15), r1(p[1] + u[1] * 15), r1(p[0] + u[0] * (15 + len)), r1(p[1] + u[1] * (15 + len)), GREEN); }
  function inward(x, y, R, a, len) { var p = on(x, y, R - 15, a), e = on(x, y, R - 15 - len, a); return go(p[0], p[1], e[0], e[1], RED); }
  function solid(x, y, R, fill) { return '<circle cx="' + x + '" cy="' + y + '" r="' + R + '" fill="' + fill + '" stroke="' + INK + '" stroke-width="2.5"/>'; }
  /** A car seen from above. */
  function car(x, y, a) { return '<g transform="rotate(' + a + ' ' + x + ' ' + y + ')"><rect x="' + (x - 18) + '" y="' + (y - 10) + '" width="36" height="20" rx="6" fill="#93c5fd" stroke="' + INK + '" stroke-width="2.5"/></g>'; }
  function bend(R) { return path('M20,60 H200 A' + R + ',' + R + ' 0 0 1 ' + (200 + R) + ',' + (60 + R), GREY, 40); }

  var figHook = card(bend(90) + car(150, 60, 0) + go(180, 60, 330, 60, GREEN) + go(290, 90, 290, 146, BLUE) + same(350, 68, '?', RED, 34), 170);

  /* learning part 1: how fast is the turning */
  var figT = card(ring(100, 90, 60) + ball(100, 30) + vel(100, 90, 60, 90, 44) + dot(100, 90, 4, INK) + lab(280, 46, 'một vòng: T', 'one turn: T', BLUE) + same(280, 126, 'f = 1 : T', RED, 26), 170);
  var figOmega = card(ring(100, 94, 78) + path('M100,94 H178 M100,94 L' + on(100, 94, 78, 60).join(','), INK, 3) + path('M126,94 A26,26 0 0 0 ' + on(100, 94, 26, 60).join(','), RED, 4) + same(145, 78, 'θ', RED) + same(290, 66, 'ω = θ : t', RED, 26) + same(290, 116, 'ω = 2π : T', RED, 26), 188);

  /* learning part 2: why a pull is needed */
  var figRim = card(solid(110, 96, 76, '#e0f2fe') + path('M110,96 V20', GREY, 3) + ball(110, 20) + go(126, 20, 216, 20, GREEN) + ball(110, 64, '#93c5fd') + go(126, 64, 164, 64, GREEN) + dot(110, 96, 4, INK) + same(300, 104, 'v = ω·r', RED, 28), 184);
  var figTurn = card(ring(130, 100, 70) + [90, 0, 180].map(function (a) { var p = on(130, 100, 70, a); return ball(p[0], p[1]) + vel(130, 100, 70, a, 46); }).join('') + lab(304, 90, 'v đổi hướng', 'v changes way', GREEN), 190);
  var figIn = card(ring(130, 100, 76) + [90, 0, 210].map(function (a) { var p = on(130, 100, 76, a); return ball(p[0], p[1]) + inward(130, 100, 76, a, 34); }).join('') + dot(130, 100, 4, INK) + same(310, 104, 'a = v² : r', RED, 26), 196);
  var figF = card(ring(114, 100, 76) + ball(114, 24) + vel(114, 100, 76, 90, 54) + inward(114, 100, 76, 90, 44) + dot(114, 100, 4, INK) + same(88, 66, 'F', RED) + same(302, 110, 'F = m·v² : r', RED, 24), 190);

  /* learning part 3: who does the pulling */
  var figMoon = card(ring(150, 96, 76) + solid(150, 96, 24, '#38bdf8') + ball(150, 20, '#e2e8f0') + go(150, 36, 150, 66, RED) + go(166, 20, 226, 20, GREEN) + lab(300, 90, 'trọng lực', 'gravity', RED), 184);
  var figRope = card(ring(150, 96, 76) + path('M150,96 V20', WOOD, 4) + ball(150, 20) + go(136, 38, 136, 76, RED) + go(166, 20, 226, 20, GREEN) + dot(150, 96, 5, INK) + lab(300, 90, 'lực căng', 'tension', RED), 184);

  /* questions */
  var figC1 = card(solid(130, 96, 80, '#fef3c7') + dot(130, 96, 5, INK) + ball(130, 66, '#93c5fd') + ball(130, 22, '#fca5a5') + path('M144,66 H232 M144,22 H232', GREY, 2) + lab(294, 28, 'sát mép', 'at the rim') + lab(302, 78, 'gần tâm', 'near middle') + same(300, 146, '?', RED, 32), 188);
  var figC2 = card(bend(90) + car(264, 86, 45) + go(248, 102, 214, 136, RED) + same(190, 146, '?', RED, 32), 170);
  var figP1 = card(ring(140, 90, 66) + ball(140, 24) + vel(140, 90, 66, 90, 50) + ball(206, 90) + vel(140, 90, 66, 0, 50) + same(260, 32, '5 m/s', GREEN) + same(256, 128, '5 m/s', GREEN) + same(340, 84, 'a = ?', RED, 26), 174);
  var figP2 = card(bend(90) + car(110, 60, 0) + go(136, 60, 200, 60, GREEN) + same(150, 116, 'v → 3v', GREEN) + same(350, 60, 'F = ?', RED), 170);
  var figP3 = card(solid(150, 90, 70, '#e2e8f0') + solid(150, 90, 26, '#f8fafc') + [80, 20, 320, 200, 140].map(function (a) { var p = on(150, 90, 84, a); return dot(p[0], p[1], 5, '#38bdf8'); }).join('') + go(166, 6, 236, 6, BLUE) + lab(316, 66, 'nước', 'water', BLUE) + same(316, 136, '?', RED, 32), 184);
  var figP4 = card(ring(140, 90, 70) + dot(140, 90, 5, INK) + path('M140,90 V20', GREY, 3) + ball(140, 20) + vel(140, 90, 70, 90, 50) + same(310, 36, '13 m', ORANGE) + lab(310, 80, '0,5 rad/s', '0.5 rad/s', BLUE) + same(310, 140, 'v = ?', RED), 178);
  var figP5 = card(path('M30,150 A110,110 0 0 1 140,40', GREY, 26) + path('M230,150 A60,60 0 0 1 290,90', GREY, 26) + car(62, 72, -45) + car(248, 108, -45) + lab(170, 100, 'cua rộng', 'wide bend') + lab(336, 130, 'cua gấp', 'tight bend'), 170);
  var figP6 = card(ring(130, 92, 66) + dot(130, 26, 14, '#fcd3a5') + vel(130, 92, 66, 90, 54) + inward(130, 92, 66, 90, 30) + dot(130, 92, 4, INK) + same(320, 40, '80 kg') + same(320, 78, '6 m/s', GREEN) + same(320, 116, '12 m', ORANGE) + same(320, 154, 'F = ?', RED), 178);
  var figA1 = card(path('M40,150 L340,60 V150 Z', GREY, 4) + '<g transform="rotate(-16.7 200 82)">' + box(164, 58, 72, 34, '#93c5fd') + dot(178, 96, 8, INK) + dot(222, 96, 8, INK) + '</g>' + go(184, 58, 164, 14, RED) + same(130, 34, 'N', RED) + lab(70, 100, 'phía tâm', 'inside'), 170);
  var figA2 = card(bend(90) + car(264, 86, 45) + go(248, 102, 214, 136, RED) + same(110, 110, 'v = ?', RED) + same(110, 146, 'r = 45 m', ORANGE), 170);
  var figA3 = card(ring(150, 100, 70) + path('M130,20 L136,46 H164 L170,20 Z', INK, 4) + box(135, 32, 30, 13, '#38bdf8') + dot(150, 100, 9, '#fcd3a5') + path('M150,92 V46', WOOD, 3) + go(176, 30, 246, 30, GREEN) + lab(320, 90, 'nước', 'water', BLUE) + same(320, 150, '?', RED, 32), 186);
  var figSummary = card(ring(110, 90, 64) + ball(110, 26) + vel(110, 90, 64, 90, 50) + inward(110, 90, 64, 90, 36) + dot(110, 90, 4, INK) + same(290, 66, 'v = ω·r', GREEN, 26) + same(290, 120, 'F = m·v² : r', RED, 26), 172);

  function mc(id, kind, prompt, options, explain, figure) {   // options: [text, feedback, true for the right one]
    var o = { id: id, type: 'mcq', kind: kind, prompt: prompt, options: options.map(function (x) { var r = { text: x[0], feedback: x[1] }; if (x[2]) r.correct = true; return r; }), explain: explain };
    if (figure) o.figure = figure;
    return o;
  }

  KL.registerLesson({
    id: 'p10-circular',
    version: 1,
    minutes: 40,
    summary: q('Con tính được tốc độ góc và lực hướng tâm, và hiểu vì sao vật chạy đều trên đường tròn vẫn cần một lực kéo vào tâm.', 'Find angular speed and centripetal force, and see why steady motion in a circle still needs a pull towards the centre.'),
    terms: [q('tốc độ góc', 'angular speed'), q('chu kì', 'period'), q('tần số', 'frequency'), q('lực hướng tâm', 'centripetal force')],
    videos: [
      { kind: 'video', lang: 'vi', source: 'Phạm Minh Khoa', verified: '2026-12-27', title: q('Lực hướng tâm và gia tốc hướng tâm, Vật lí 10', 'Centripetal force and acceleration, grade 10 (Vietnamese)'), url: 'https://www.youtube.com/watch?v=EdO05Uea6X4' },
      { kind: 'video', lang: 'en', source: 'The Physics Classroom', verified: '2026-12-27', title: q('Vì sao cần lực hướng tâm (tiếng Anh)', 'The Centripetal Force Requirement'), url: 'https://www.youtube.com/watch?v=e9PcbnvXfYs' }
    ],
    steps: {
      hook: {
        scenario: q('Xe buýt đang chạy thẳng thì cua gấp sang phải. Cả người con dồn về phía bên trái, như có ai xô.', 'The bus is going straight, then turns sharply right. Your whole body is thrown to the left, as if someone shoved you.'),
        prompt: q('Cái gì đẩy con sang trái?', 'What pushes you to the left?'),
        figure: { svg: figHook, alt: q('Xe chạy thẳng rồi tới khúc cua sang phải; một mũi tên đi thẳng, một mũi tên theo khúc cua.', 'A bus goes straight and comes to a right-hand bend; one arrow goes straight, one follows the bend.') },
        options: [
          { text: q('Một lực đẩy ra ngoài khúc cua', 'A force pushing out of the bend') },
          { text: q('Không gì cả: con đi thẳng, còn xe thì rẽ', 'Nothing: you go straight while the bus turns') },
          { text: q('Gió thổi qua cửa sổ', 'Wind from the window') }
        ],
        answer: 1,
        reveal: q('Người con muốn đi tiếp đường thẳng cũ. Chiếc xe rẽ sang phải nên thành xe bên trái chạy tới chạm vào con. Chính thành xe đẩy con sang phải để con cùng rẽ. Muốn đi cong thì phải có lực kéo vào phía trong.', 'Your body wants to keep its old straight path. The bus turns right, so its left side comes to meet you, and that side pushes you right so that you turn too. Going round a bend takes a push inwards.')
      },
      explore: {
        intro: q('Con đoán trước, kết quả hiện sau. Mỗi câu chỉ tính lần đoán đầu. Mọi con số là giả sử.', 'Guess first, then see the result. Only the first guess of each case counts. All numbers are made up.'),
        widget: 'p10-circular/spin-lab',
        tasks: [
          { id: 'p10ci-t1', auto: true, text: q('Mở Quay nhanh cỡ nào? Đoán đúng ngay lần đầu ở 4 câu.', 'Open How fast is the spin? Get 4 cases right on the first guess.') },
          { id: 'p10ci-t2', auto: true, text: q('Mở Kéo vào tâm. Đoán đúng ngay lần đầu ở 4 câu.', 'Open Pull it in. Get 4 cases right on the first guess.') },
          { id: 'p10ci-t3', auto: false, text: q('Tự trả lời rồi đánh dấu: mũi tên đỏ và mũi tên xanh tạo với nhau góc bao nhiêu?', 'Answer for yourself, then tick: what angle do the red and green arrows make?') }
        ]
      },
      why: {
        blocks: [
          {
            type: 'chain',
            title: q('Quay nhanh hay chậm, đo bằng gì?', 'How do we measure a spin?'),
            items: [
              { svg: figT, alt: q('Vật đi một vòng mất thời gian T.', 'An object takes time T for one turn.'), text: q('**Chu kì** T là thời gian đi hết một vòng. **Tần số** f là số vòng trong một giây, đơn vị Hz.', 'The **period** T is the time for one turn. The **frequency** f is the number of turns per second, in Hz.') },
              { svg: figOmega, alt: q('Bán kính quét góc θ trong thời gian t.', 'The radius sweeps an angle θ in time t.'), text: q('**Tốc độ góc** ω là góc quét được trong một giây, tính bằng rad/s. Một vòng là 2π rad.', 'The **angular speed** ω is the angle swept per second, in rad/s. One turn is 2π rad.') }
            ]
          },
          { type: 'check', question: mc('p10ci-c1', 'predict',
            q('Hai bé ngồi trên cùng một đu quay: một bé gần tâm, một bé sát mép. Bé nào chạy nhanh hơn, tính theo mét trên giây?', 'Two children ride the same roundabout: one near the middle, one at the rim. Who moves faster, in metres per second?'),
            [
              [q('Bằng nhau, vì cùng quay hết một vòng một lúc', 'Equal, as they finish each turn together'), q('Cùng một lúc thì đúng. Còn vòng của ai dài hơn?', 'Together, yes. But whose circle is longer?')],
              [q('Bé sát mép, vì vòng của bé dài hơn', 'The one at the rim, whose circle is longer'), q('Cùng thời gian mà phải đi quãng đường dài hơn.', 'A longer way to go in the same time.'), true],
              [q('Bé gần tâm, vì vòng nhỏ nên quay nhanh', 'The one near the middle, as small circles spin fast'), q('Hai bé có lệch nhau vòng nào không?', 'Does one child ever get a turn ahead?')],
              [q('Phải biết ai nặng hơn', 'You must know who is heavier'), q('Đổi chỗ hai bé thì sàn có quay khác đi không?', 'If they swapped seats, would the floor turn differently?')]
            ],
            q('Tốc độ góc của hai bé bằng nhau. Tốc độ theo mét trên giây thì khác.', 'Their angular speeds are equal. Their speeds in metres per second are not.'),
            { svg: figC1, alt: q('Đu quay nhìn từ trên, một bé gần tâm, một bé sát mép.', 'A roundabout from above, with one child near the middle and one at the rim.') }) },
          {
            type: 'chain',
            title: q('Vì sao đi tròn phải có lực?', 'Why does a circle need a force?'),
            items: [
              { svg: figRim, alt: q('Điểm ngoài có mũi tên vận tốc dài hơn điểm trong.', 'The outer point has a longer velocity arrow than the inner one.'), text: q('Tốc độ v = ω·r. Trên cùng một đĩa, càng xa tâm càng nhanh.', 'The speed is v = ω·r. On one disc, the farther out, the faster.') },
              { svg: figTurn, alt: q('Vận tốc ở ba chỗ trên vòng tròn chỉ ba hướng khác nhau.', 'At three places on the circle the velocity points three ways.'), text: q('Tốc độ không đổi nhưng hướng đổi liên tục. Vận tốc đổi, tức là có gia tốc.', 'The speed is steady but the direction keeps changing. The velocity changes, so there is an acceleration.') },
              { svg: figIn, alt: q('Gia tốc ở ba chỗ đều chỉ vào tâm.', 'At three places the acceleration points to the centre.'), text: q('Gia tốc ấy luôn chỉ vào tâm: **gia tốc hướng tâm** a = v² : r, cũng bằng ω²·r.', 'It always points to the centre: the **centripetal acceleration** a = v² : r, which is also ω²·r.') },
              { svg: figF, alt: q('Lực F chỉ vào tâm, vận tốc theo phương tiếp tuyến.', 'Force F points to the centre, velocity along the tangent.'), text: q('Có gia tốc thì phải có lực: **lực hướng tâm** F = m·v² : r, cũng chỉ vào tâm.', 'An acceleration needs a force: the **centripetal force** F = m·v² : r, also towards the centre.') }
            ]
          },
          { type: 'check', question: mc('p10ci-c2', 'explain',
            q('Ô tô chạy đều qua một khúc cua phẳng. Lực nào kéo xe vào phía trong?', 'A car goes steadily round a flat bend. Which force pulls it inwards?'),
            [
              [q('Lực của động cơ đẩy xe về phía trước', 'The engine’s force driving it forwards'), q('Lực ấy chỉ về trước hay chỉ vào trong?', 'Does that point forwards or inwards?')],
              [q('Trọng lực của xe', 'The weight of the car'), q('Trọng lực chỉ xuống. Nó có kéo ngang được không?', 'Weight points down. Can it pull sideways?')],
              [q('Ma sát của mặt đường lên lốp', 'Friction from the road on the tyres'), q('Mặt băng thì gần như không có, nên xe trượt thẳng ra ngoài.', 'On ice there is almost none, so the car slides straight on.'), true],
              [q('Một lực đặc biệt chỉ có khi xe rẽ', 'A special force that exists only in bends'), q('Lực nào cũng phải do một vật gây ra. Ở đây là vật nào?', 'Every force comes from some object. Which one here?')]
            ],
            q('Vì vậy trời mưa, đường trơn thì phải đi chậm trước khi vào cua.', 'That is why you slow down before a bend when the road is wet.'),
            { svg: figC2, alt: q('Ô tô trong khúc cua, mũi tên đỏ chỉ vào phía trong.', 'A car in a bend with a red arrow pointing inwards.') }) },
          {
            type: 'chain',
            title: q('Lực hướng tâm không phải một loại lực mới', 'Centripetal force is not a new kind of force'),
            items: [
              { svg: figRope, alt: q('Viên bi buộc dây quay tròn, lực căng chỉ vào tâm.', 'A ball on a string going round, with tension towards the centre.'), text: q('Lực nào kéo vật vào tâm thì lực ấy giữ vai trò hướng tâm. Với bi buộc dây, đó là lực căng.', 'It is the name of a job: whichever force pulls towards the centre. For a ball on a string, it is tension.') },
              { svg: figMoon, alt: q('Mặt Trăng quay quanh Trái Đất, trọng lực chỉ vào Trái Đất.', 'The Moon goes round the Earth, with gravity pointing to the Earth.'), text: q('Với Mặt Trăng, vai trò ấy thuộc về lực hút của Trái Đất. Không có nó, Mặt Trăng bay thẳng đi mất.', 'For the Moon, that job belongs to the Earth’s pull. Without it the Moon would fly straight off.') }
            ]
          },
          { type: 'callout', kind: 'myth', text: q('Đứng trên mặt đất mà nhìn thì không có lực nào đẩy vật ra ngoài. Vật văng ra vì thiếu lực kéo vào.', 'Seen from the ground, no force pushes an object outwards. It flies off because the inward pull is missing.') }
        ]
      },
      summary: {
        figure: { svg: figSummary, alt: q('v = ω·r và F = m·v² : r.', 'v = ω·r and F = m·v² : r.') },
        keyPoints: [
          { svg: figRim, alt: q('v = ω·r.', 'v = ω·r.'), text: q('v = ω·r: cùng một đĩa, xa tâm thì nhanh hơn.', 'v = ω·r: on one disc, farther out is faster.') },
          { svg: figIn, alt: q('a = v² : r, chỉ vào tâm.', 'a = v² : r, towards the centre.'), text: q('Chạy tròn đều vẫn có gia tốc a = v² : r, chỉ vào tâm.', 'Steady circling has acceleration a = v² : r, inwards.') },
          { svg: figF, alt: q('F = m·v² : r.', 'F = m·v² : r.'), text: q('Cần lực F = m·v² : r kéo vào tâm.', 'It needs a force F = m·v² : r towards the centre.') }
        ],
        links: [
          { lesson: 'p10-newton-laws', note: q('Không có lực thì vật đi thẳng; có gia tốc thì phải có lực.', 'With no force things go straight; an acceleration needs a force.') },
          { lesson: 'p10-friction', note: q('Ma sát nghỉ là thứ giữ xe trong khúc cua.', 'Static friction is what holds a car in a bend.') }
        ]
      },
      practice: {
        questions: [
          mc('p10ci-p1', 'find-error',
            q('Xe đạp chạy đều 5 m/s quanh một vòng tròn. Tú viết: “Tốc độ không đổi, vậy gia tốc bằng 0.” Tú sai ở đâu?', 'A bike goes round a circle at a steady 5 m/s. Tu writes: “The speed is constant, so the acceleration is 0.” Where is the mistake?'),
            [
              [q('Xe đạp nào cũng chậm dần, nên gia tốc phải âm', 'Every bike slows down, so the acceleration is negative'), q('Đề bài nói xe chạy đều. Con đọc lại nhé.', 'The question says the speed is steady. Read it again.')],
              [q('Phải biết khối lượng xe mới nói được về gia tốc', 'You need the bike’s mass to talk about acceleration'), q('Công thức v² : r có khối lượng không?', 'Is there a mass in v² : r?')],
              [q('Gia tốc bằng 5 m/s²', 'The acceleration is 5 m/s²'), q('5 m/s là tốc độ. Gia tốc còn tuỳ vào bán kính nữa.', '5 m/s is the speed. The acceleration also depends on the radius.')],
              [q('Hướng của vận tốc vẫn đổi, nên có gia tốc', 'The direction still changes, so there is one'), q('Gia tốc đo mọi thay đổi của vận tốc, kể cả hướng.', 'Acceleration covers any change of velocity, direction included.'), true]
            ],
            q('Tú nhầm tốc độ với vận tốc. Tốc độ chỉ là con số, vận tốc có cả hướng.', 'Tu mixed up speed and velocity. Speed is just a number; velocity has a direction too.'),
            { svg: figP1, alt: q('Xe chạy quanh vòng tròn, ở hai chỗ đều 5 m/s.', 'A bike on a circle, 5 m/s at two places.') }),
          mc('p10ci-p2', 'what-if',
            q('Cùng một khúc cua, cùng một ô tô, nhưng chạy nhanh gấp ba. Lực kéo vào tâm phải thay đổi thế nào?', 'The same bend and the same car, but three times as fast. How must the inward force change?'),
            [
              [q('Gấp ba, vì tốc độ gấp ba', 'Three times, like the speed'), q('Trong m·v² : r, tốc độ đứng ở đâu?', 'Where does the speed sit in m·v² : r?')],
              [q('Không đổi, vì khúc cua vẫn thế', 'No change, as the bend is the same'), q('r thì như cũ. Còn v?', 'r is the same. What about v?')],
              [q('Gấp chín lần', 'Nine times'), q('Tốc độ được bình phương: 3² lần.', 'The speed is squared: 3² times.'), true],
              [q('Còn một phần ba', 'A third'), q('Nhanh hơn thì dễ rẽ hơn hay khó hơn?', 'Is it easier or harder to turn at speed?')]
            ],
            q('Mặt đường không cho được lực lớn đến thế, nên xe trượt ra ngoài.', 'The road cannot give that much, so the car slides off.'),
            { svg: figP2, alt: q('Ô tô tới khúc cua, tốc độ từ v lên 3v.', 'A car approaching a bend, its speed going from v to 3v.') }),
          mc('p10ci-p3', 'explain',
            q('Máy giặt quay vắt rất nhanh, thùng có nhiều lỗ nhỏ. Quần áo ở lại, nước thì ra ngoài. Vì sao?', 'A washing machine spins very fast, and its drum is full of small holes. The clothes stay and the water leaves. Why?'),
            [
              [q('Thùng quay sinh ra gió thổi khô nước', 'The spinning drum makes a wind that dries them'), q('Nước ra khỏi máy ở dạng hơi hay dạng nước chảy?', 'Does it leave as vapour or as running water?')],
              [q('Tới chỗ lỗ không có gì đẩy nước vào tâm nên nó đi thẳng', 'At a hole nothing pushes it inwards, so it goes straight'), q('Quần áo thì có thành thùng chặn lại và đẩy vào.', 'The clothes have the wall to hold them in.'), true],
              [q('Nước nặng hơn quần áo nên bị lực đẩy ra', 'Water is heavier than cloth and is forced out'), q('Nhìn từ mặt đất, lực đẩy ra ấy do vật nào gây ra?', 'Seen from the ground, which object makes that force?')],
              [q('Quần áo co lại khi quay nên đẩy hết nước ra khỏi vải', 'The clothes shrink as they spin and squeeze all the water out'), q('Lấy ra thì quần áo có nhỏ đi không?', 'Are the clothes smaller afterwards?')]
            ],
            q('Máy tách máu và máy quay mật ong cũng dựa trên điều này.', 'Machines that separate blood or spin honey work on the same idea.'),
            { svg: figP3, alt: q('Thùng giặt nhìn từ trên, các giọt nước ở bên ngoài.', 'A washing drum from above with water drops outside.') }),
          {
            id: 'p10ci-p4', type: 'numeric', kind: 'compute',
            prompt: q('Đu quay có tốc độ góc 0,5 rad/s. Ghế ngồi cách tâm 13 m. Người trên ghế chạy với tốc độ bao nhiêu?', 'A fairground ride turns at 0.5 rad/s. The seats are 13 m from the centre. How fast does a rider move?'),
            figure: { svg: figP4, alt: q('Ghế cách tâm 13 m, tốc độ góc 0,5 rad/s.', 'A seat 13 m from the centre, angular speed 0.5 rad/s.') },
            answer: 6.5, tolerance: 0.05, unit: q('m/s', 'm/s'),
            commonErrors: [
              { value: 26, feedback: q('Con lấy bán kính chia tốc độ góc. Xa tâm hơn thì nhanh hơn, nên phải làm phép gì?', 'You divided the radius by the angular speed. Farther out is faster, so which operation is it?') },
              { value: 13.5, feedback: q('Con đã cộng. Mét và rad/s không cộng với nhau được.', 'You added. Metres and rad/s cannot be added.') }
            ],
            wrongFeedback: q('Dùng v = ω·r.', 'Use v = ω·r.'),
            hint: q('Mỗi giây ghế quét 0,5 rad. Cung ấy dài bao nhiêu mét?', 'Each second the seat sweeps 0.5 rad. How many metres of arc is that?'),
            explain: q('v = 0,5 × 13 = 6,5 m/s, hơn 23 km/h một chút.', 'v = 0.5 × 13 = 6.5 m/s, a little over 23 km/h.')
          },
          {
            id: 'p10ci-p5', type: 'order', kind: 'predict',
            prompt: q('Cùng một ô tô vào bốn khúc cua. Xếp theo lực hướng tâm cần có, từ nhỏ tới lớn.', 'One car takes four bends. Order them by the centripetal force needed, smallest first.'),
            figure: { svg: figP5, alt: q('Một khúc cua rộng và một khúc cua gấp.', 'A wide bend and a tight bend.') },
            items: [
              { text: q('10 m/s, bán kính 50 m', '10 m/s, radius 50 m') },
              { text: q('10 m/s, bán kính 25 m', '10 m/s, radius 25 m') },
              { text: q('20 m/s, bán kính 50 m', '20 m/s, radius 50 m') },
              { text: q('20 m/s, bán kính 25 m', '20 m/s, radius 25 m') }
            ],
            wrongFeedback: q('Khối lượng như nhau, nên chỉ cần so v² : r.', 'The mass is the same, so just compare v² : r.'),
            hint: q('Bán kính giảm một nửa, hay tốc độ tăng gấp đôi: cái nào nặng tay hơn?', 'Halve the radius or double the speed: which matters more?'),
            explain: q('v² : r lần lượt là 2; 4; 8 và 16 m/s². Tăng tốc độ nguy hiểm hơn cua gấp.', 'v² : r is 2, 4, 8 and 16 m/s² in turn. Doubling the speed is worse than a tighter bend.')
          },
          mc('p10ci-p6', 'compute',
            q('Người và xe đạp nặng 80 kg chạy đều 6 m/s trên vòng tròn bán kính 12 m. Lực hướng tâm là bao nhiêu?', 'A rider and bike of 80 kg go steadily at 6 m/s round a circle of radius 12 m. What is the centripetal force?'),
            [
              [q('240 N', '240 N'), q('80 × 36 : 12.', '80 × 36 : 12.'), true],
              [q('40 N', '40 N'), q('Con quên bình phương tốc độ.', 'You forgot to square the speed.')],
              [q('480 N', '480 N'), q('80 × 6 là động lượng, chưa phải lực.', '80 × 6 is a momentum, not a force.')],
              [q('800 N', '800 N'), q('Đó là trọng lượng, chỉ thẳng xuống.', 'That is the weight, which points straight down.')]
            ],
            q('Gia tốc 6² : 12 = 3 m/s². Nhân với 80 kg.', 'The acceleration is 6² : 12 = 3 m/s². Multiply by 80 kg.'),
            { svg: figP6, alt: q('80 kg, 6 m/s, bán kính 12 m.', '80 kg, 6 m/s, radius 12 m.') })
        ]
      },
      apply: {
        intro: q('Khúc cua, xô nước, vệ tinh: đâu cũng phải có thứ gì đó kéo vào tâm.', 'Bends, buckets, satellites: something must always pull inwards.'),
        questions: [
          mc('p10ci-a1', 'real-world',
            q('Đường cao tốc và đường ray ở khúc cua thường nghiêng về phía trong. Làm nghiêng để làm gì?', 'Motorways and railways often tilt inwards at bends. What is the tilt for?'),
            [
              [q('Để mặt đường cũng góp phần đẩy xe vào trong', 'So that the road itself helps to push cars inwards'), q('Phản lực vuông góc với mặt đường nên cũng nghiêng vào trong.', 'The road pushes at right angles to its surface, so that push leans inwards.'), true],
              [q('Để xe nhẹ đi khi rẽ', 'So that cars weigh less as they turn'), q('Khối lượng hay trọng lực có đổi theo độ nghiêng không?', 'Does mass or gravity depend on the tilt?')],
              [q('Để nước mưa chảy hết xuống phía trong, xe không bị trượt', 'So that rain drains to the inside and cars do not skid'), q('Có thoát nước thật. Nhưng đường ray đâu cần chống trượt mà vẫn nghiêng?', 'It does drain. But rails tilt as well, and skidding is not their problem.')],
              [q('Để tài xế nhìn thấy khúc cua từ xa', 'So that drivers can see the bend from afar'), q('Biển báo làm việc ấy rồi. Con nghĩ về lực nhé.', 'Signs do that. Think about forces.')]
            ],
            q('Nhờ vậy xe đỡ phải trông cậy vào ma sát. Vòng đua xe đạp trong nhà nghiêng tới hơn 40 độ.', 'So cars rely less on friction. Indoor cycling tracks tilt by more than 40 degrees.'),
            { svg: figA1, alt: q('Xe trên mặt đường nghiêng, phản lực N ngả về phía tâm.', 'A car on a tilted road, with the push N leaning towards the centre.') }),
          mc('p10ci-a2', 'connect',
            q('Khúc cua phẳng bán kính 45 m, hệ số ma sát giữa lốp và đường là 0,5. Lấy g = 10 m/s². Ô tô chạy nhanh nhất bao nhiêu mà không trượt?', 'A flat bend has radius 45 m, and the friction coefficient between tyres and road is 0.5. Take g = 10 m/s². What is the highest speed without skidding?'),
            [
              [q('225 m/s', '225 m/s'), q('Đó là v². Còn một bước nữa.', 'That is v². There is one more step.')],
              [q('5 m/s', '5 m/s'), q('0,5 × 10 là gia tốc lớn nhất mà ma sát cho được.', '0.5 × 10 is the largest acceleration friction can give.')],
              [q('9 m/s', '9 m/s'), q('Con lấy 45 : 5. Từ a = v² : r thì v² bằng gì?', 'You took 45 : 5. From a = v² : r, what is v²?')],
              [q('15 m/s', '15 m/s'), q('v² = 0,5 × 10 × 45 = 225.', 'v² = 0.5 × 10 × 45 = 225.'), true]
            ],
            q('Tức là 54 km/h. Khối lượng bị giản ước, nên xe tải hay xe con đều chung giới hạn này.', 'That is 54 km/h. The mass cancels, so a lorry and a car share the same limit.'),
            { svg: figA2, alt: q('Ô tô trong khúc cua bán kính 45 m.', 'A car in a bend of radius 45 m.') }),
          {
            id: 'p10ci-a3', type: 'open', kind: 'explain',
            prompt: q('Cầm xô nước quay thật nhanh thành vòng tròn đứng. Lúc xô lộn ngược trên đầu, nước vẫn không đổ. Vì sao?', 'Swing a bucket of water fast in a vertical circle. When it is upside down above your head, the water stays in. Why?'),
            figure: { svg: figA3, alt: q('Xô nước lộn ngược ở đỉnh vòng tròn, đang chạy ngang.', 'A bucket upside down at the top of the circle, moving sideways.') },
            points: [
              q('Ở đỉnh, nước đang chạy ngang rất nhanh.', 'At the top the water is moving sideways very fast.'),
              q('Để đi vòng, nước cần một lực kéo xuống, vào tâm.', 'To go round, it needs a force down towards the centre.'),
              q('Trọng lực dùng hết vào việc bẻ cong đường đi, không làm nước rời xô.', 'Gravity is used up in bending its path, not in taking it out of the bucket.')
            ],
            model: q('Ở đỉnh, nước chạy ngang rất nhanh và muốn đi thẳng. Để đi vòng tròn, nó cần một lực chỉ xuống tâm. Trọng lực, thêm sức đẩy của đáy xô, làm đúng việc ấy. Nếu quay chậm, trọng lực mạnh hơn mức cần thiết, nước rơi khỏi xô.', 'At the top the water moves sideways fast and would go straight on. To go round it needs a force down to the centre. Gravity, plus a push from the base of the bucket, does just that. If you swing slowly, gravity is more than needed and the water falls out.'),
            explain: q('Tàu lượn lộn vòng cũng vậy: phải đủ nhanh ở đỉnh.', 'A looping roller coaster is the same: it must be fast enough at the top.')
          }
        ],
        mission: q('Đặt một cái vành tròn (nắp hộp khoét đáy) lên bàn, cho viên bi chạy vòng sát thành trong. Nhấc vành lên thật nhanh. Bi đi đường nào? Đoán trước rồi hãy thử.', 'Put a ring (a lid with its top cut out) on a table and roll a marble round the inside. Lift the ring quickly. Which way does the marble go? Guess before you try.')
      },
      review: {
        cards: [
          { id: 'p10ci-r1', front: q('Tốc độ góc là gì?', 'What is angular speed?'), back: q('Góc quét được trong một giây, đơn vị rad/s. ω = 2π : T.', 'The angle swept per second, in rad/s. ω = 2π : T.') },
          { id: 'p10ci-r2', front: q('Tốc độ liên hệ với tốc độ góc thế nào?', 'How is speed linked to angular speed?'), back: q('v = ω·r. Xa tâm hơn thì nhanh hơn.', 'v = ω·r. Farther out is faster.') },
          { id: 'p10ci-r3', front: q('Vì sao chạy tròn đều vẫn có gia tốc?', 'Why is there acceleration in steady circular motion?'), back: q('Vì hướng vận tốc đổi liên tục. a = v² : r, chỉ vào tâm.', 'The direction of velocity keeps changing. a = v² : r, towards the centre.') },
          { id: 'p10ci-r4', front: q('Lực hướng tâm có phải một loại lực mới không?', 'Is centripetal force a new kind of force?'), back: q('Không. Lực căng, ma sát hay trọng lực đều có thể giữ vai trò ấy.', 'No. Tension, friction or gravity can each do that job.') },
          { id: 'p10ci-r5', front: q('Dây đứt thì viên bi đi đâu?', 'Where does the ball go when the string snaps?'), back: q('Đi thẳng theo tiếp tuyến, đúng hướng đang chạy.', 'Straight along the tangent, the way it was moving.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
