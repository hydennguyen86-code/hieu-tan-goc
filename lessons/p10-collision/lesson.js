/* Lesson: p10-collision — Định luật bảo toàn động lượng và va chạm (Vật lí 10, Chương V, Bài 29–30). */
/* Kiến thức chuẩn của chương trình Vật lí 10; mọi số liệu, tên người, tình huống là giả sử, tự đặt. Không chép câu chữ hay bài tập của sách.
 * Không dùng câu sinh theo tham số (hình phải vẽ theo từng tình huống). Không dùng PhET. Hình vẽ từ số liệu, test đo lại từ SVG.
 * Video: tên và link lấy từ YouTube ngày 2026-12-27, chưa ai xem hết. */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card, M = KL.widgets['p10-collision/cart-lab'].model, D = M.draw;
  var path = D.path, dot = D.dot, r1 = D.r1;
  var INK = '#0f172a', RED = '#dc2626', BLUE = '#1d4ed8', GREEN = '#15803d', ORANGE = '#b45309', GREY = '#94a3b8';
  function nb(s) { return s.replace(/(\d) (kg·m\/s|kN|N|J|km\/h|m\/s²|m\/s|km|cm|kg|m|s|giây|seconds?)(?![a-zà-ỹ\/])/g, '$1\u00a0$2'); }
  function q(vi, en) { return { vi: nb(vi), en: nb(en) }; }
  function lab(x, y, vi, en, fill, anchor) { return S.t(x, y, nb(vi), nb(en), { size: 22, weight: 700, fill: fill || INK, anchor: anchor }); }
  function same(x, y, s, fill, size) { return S.t(x, y, nb(s), nb(s), { size: size || 22, weight: 800, fill: fill || INK }); }
  function go(x1, y1, x2, y2, c, w) { return S.arrow(x1, y1, x2, y2, c || BLUE, w || 6); }
  function ground(y, c) { return path('M12,' + y + ' H388', c || GREY, 4); }
  function person(x, y, c) { return dot(x, y - 40, 8, '#f2c79b') + path('M' + x + ',' + (y - 30) + ' V' + (y - 14), c, 10, ' stroke-linecap="round"') + path('M' + (x - 6) + ',' + y + ' L' + x + ',' + (y - 13) + ' L' + (x + 6) + ',' + y, INK, 4, ' stroke-linejoin="round"'); }

  var cart = M.cart, pair = M.pair, B2 = '#93c5fd';
  function box(x, y, w, h, c) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="5" fill="' + (c || '#fdba74') + '" stroke="' + INK + '" stroke-width="2.5"/>'; }
  function road(y) { return path('M20,' + y + ' H380', GREY, 4); }
  function ball(x, y, c, r) { return dot(x, y, r || 15, c || '#f97316'); }
  function man(x, y) { return dot(x, y - 62, 11, '#fcd3a5') + path('M' + x + ',' + (y - 50) + ' V' + (y - 22) + ' L' + (x - 9) + ',' + (y - 3) + ' M' + x + ',' + (y - 22) + ' L' + (x + 9) + ',' + (y - 3), '#7c3aed', 7); }
  function boat(x, y) { return '<path d="M' + (x - 60) + ',' + (y - 24) + ' H' + (x + 60) + ' L' + (x + 40) + ',' + y + ' H' + (x - 40) + ' Z" fill="#d6a26a" stroke="' + INK + '" stroke-width="2.5" stroke-linejoin="round"/>'; }
  function water(y) { return path('M10,' + y + ' H280', '#0ea5e9', 6); }
  function shore(y) { return box(300, y, 90, 30, '#86efac'); }
  /** A momentum bar: length follows p. */
  function bar(x, y, p, c) { return '<rect class="mom" data-p="' + p + '" x="' + x + '" y="' + y + '" width="' + p * 10 + '" height="22" fill="' + (c || '#fdba74') + '" stroke="' + INK + '" stroke-width="2.5"/>'; }
  function rocket(x, y) { return '<path d="M' + (x - 50) + ',' + (y - 18) + ' H' + (x + 30) + ' L' + (x + 62) + ',' + y + ' L' + (x + 30) + ',' + (y + 18) + ' H' + (x - 50) + ' Z" fill="#e2e8f0" stroke="' + INK + '" stroke-width="2.5" stroke-linejoin="round"/>' + '<path d="M' + (x - 54) + ',' + (y - 12) + ' L' + (x - 100) + ',' + y + ' L' + (x - 54) + ',' + (y + 12) + ' Z" fill="#f97316"/>'; }

  var figHook = card(water(140) + boat(200, 136) + man(224, 114) + shore(112) + go(248, 60, 320, 60, GREEN) + same(80, 110, '?', RED, 34), 168);

  /* learning part 1: why the total stays */
  var figPair = card(road(130) + cart(160, 130, 4, 0) + cart(206, 130, 4, 0, B2) + go(134, 74, 66, 74, RED) + go(232, 74, 300, 74, RED) + same(100, 58, '−F', RED) + same(266, 58, 'F', RED) + lab(200, 162, 'chạm cùng một lúc', 'the same moment'), 196);
  var figSum = card(lab(60, 50, 'trước', 'before') + bar(130, 34, 12) + bar(250, 34, 6, B2) + lab(60, 116, 'sau', 'after') + bar(130, 100, 5) + bar(180, 100, 13, B2) + path('M130,24 V134 M310,24 V134', RED, 2, ' stroke-dasharray="6 5"') + same(350, 92, 'p', RED, 28), 156);
  var figClosed = card(road(130) + cart(140, 130, 4, 3) + cart(280, 130, 4, -2, B2) + '<rect x="70" y="64" width="270" height="80" rx="16" fill="none" stroke="' + BLUE + '" stroke-width="3" stroke-dasharray="8 6"/>' + lab(200, 26, 'hệ kín', 'closed system', BLUE), 158);

  /* learning part 2: two kinds of collision */
  var figStick = card(road(74) + cart(90, 74, 3, 5) + cart(230, 74, 3, 0, B2) + road(158) + pair(200, 158, 3, 3, 2.5) + lab(344, 32, 'trước', 'before') + lab(344, 116, 'sau', 'after'), 176);
  var figElastic = card(road(74) + cart(90, 74, 3, 5) + cart(230, 74, 3, 0, B2) + road(158) + cart(180, 158, 3, 0) + cart(246, 158, 3, 5, B2) + lab(344, 32, 'trước', 'before') + lab(350, 112, 'sau', 'after'), 176);

  /* learning part 3: starting from rest */
  var figZero = card(road(76) + pair(200, 76, 6, 2, 0) + same(330, 50, 'p = 0', RED) + road(162) + cart(120, 162, 6, -2) + cart(260, 162, 2, 6, B2) + same(330, 116, 'p = 0', RED), 180);
  var figHeavy = card(road(130) + cart(130, 130, 8, -1) + cart(260, 130, 1, 8, B2) + lab(130, 38, 'nặng, chậm', 'heavy, slow') + lab(280, 62, 'nhẹ, nhanh', 'light, fast', BLUE), 148);
  var figRocket = card(rocket(200, 80) + go(280, 80, 350, 80, GREEN) + go(90, 80, 30, 80, ORANGE) + lab(60, 118, 'khí', 'gas', ORANGE) + lab(300, 122, 'tên lửa', 'rocket', GREEN), 156);

  /* questions */
  var figC1 = card(road(110) + cart(110, 110, 3, 6) + cart(270, 110, 3, 0, B2) + same(110, 60, 'A') + same(270, 60, 'B') + same(340, 70, '?', RED, 32), 130);
  var figC2 = card(road(130) + pair(200, 130, 5, 5, 2) + path('M182,60 L172,38 M200,56 V32 M218,60 L228,38', RED, 5) + same(330, 60, '?', RED, 32), 150);
  var figP1 = card(road(120) + cart(90, 120, 3, 7) + cart(310, 120, 3, -7, B2) + same(90, 64, '7 m/s', GREEN) + same(310, 64, '7 m/s', GREEN) + same(90, 148, '3 kg') + same(310, 148, '3 kg'), 164);
  var figP2 = card(water(140) + boat(180, 136) + man(280, 100) + shore(112) + go(300, 50, 360, 50, GREEN) + go(110, 90, 60, 90, RED) + same(40, 70, '?', RED, 30) + same(180, 98, '2m'), 164);
  var figP3 = card(box(16, 16, 368, 108, '#15803d') + dot(90, 70, 16, '#f8fafc') + dot(240, 70, 16, '#dc2626') + KL.svg.arrow(114, 70, 200, 70, '#f8fafc', 6), 140);
  var figP4 = card(road(120) + box(40, 54, 96, 50) + dot(62, 110, 9, INK) + dot(114, 110, 9, INK) + go(146, 80, 206, 80, GREEN) + box(240, 40, 120, 64, B2) + dot(264, 110, 9, INK) + dot(336, 110, 9, INK) + lab(88, 144, '12 tấn', '12 tonnes') + lab(300, 144, '18 tấn', '18 tonnes') + same(180, 58, '6 m/s', GREEN), 180);
  var figP5 = card(road(120) + ball(50, 70, '#92400e', 11) + go(68, 70, 140, 70, GREEN) + cart(260, 120, 5, 0, B2) + same(100, 50, '12 m/s', GREEN) + same(50, 104, '1 kg') + same(340, 80, '?', RED, 32), 140);
  var figP6 = card(road(110) + cart(90, 110, 6, 8) + cart(280, 110, 9, 0, B2) + same(90, 52, '6 kg') + same(280, 42, '9 kg') + same(180, 62, '10 m/s', GREEN), 130);
  var figA1 = card(rocket(200, 80) + [[40, 30], [120, 24], [330, 36], [360, 130], [90, 136], [250, 134]].map(function (p) { return dot(p[0], p[1], 3, '#fde047'); }).join('') + same(320, 88, '?', RED, 32), 156);
  var figA2 = card(road(130) + man(70, 128) + go(92, 90, 150, 90, GREEN) + cart(260, 130, 5, 0, B2) + same(134, 70, '4 m/s', GREEN) + same(70, 156, '30 kg') + same(260, 156, '10 kg') + same(340, 90, 's = ?', RED), 172);
  var figA3 = card(box(16, 112, 280, 26, '#e0f2fe') + shore(100) + man(150, 112) + box(166, 66, 22, 30, '#dc2626') + lab(344, 60, 'bờ', 'shore') + same(80, 70, '?', RED, 32), 156);
  var figSummary = card(lab(200, 32, 'trước = sau', 'before = after', RED) + bar(110, 66, 12) + bar(230, 66, 6, B2) + bar(110, 102, 5) + bar(160, 102, 13, B2), 142);

  function mc(id, kind, prompt, options, explain, figure) {   // options: [text, feedback, true for the right one]
    var o = { id: id, type: 'mcq', kind: kind, prompt: prompt, options: options.map(function (x) { var r = { text: x[0], feedback: x[1] }; if (x[2]) r.correct = true; return r; }), explain: explain };
    if (figure) o.figure = figure;
    return o;
  }

  KL.registerLesson({
    id: 'p10-collision',
    version: 1,
    minutes: 35,
    summary: q('Con dùng được định luật bảo toàn động lượng để tính vận tốc sau va chạm, và phân biệt va chạm mềm với va chạm đàn hồi.', 'Use conservation of momentum to find speeds after a collision, and tell a sticking collision from an elastic one.'),
    terms: [q('hệ kín', 'closed system'), q('bảo toàn động lượng', 'conservation of momentum'), q('va chạm mềm', 'perfectly inelastic collision'), q('va chạm đàn hồi', 'elastic collision')],
    videos: [
      { kind: 'video', lang: 'vi', source: 'Phạm Minh Khoa', verified: '2026-12-27', title: q('Định luật bảo toàn động lượng, Vật lí 10', 'Conservation of momentum, grade 10 (Vietnamese)'), url: 'https://www.youtube.com/watch?v=n000X9Rr6LA' },
      { kind: 'video', lang: 'en', source: 'INTEGRAL PHYSICS', verified: '2026-12-27', title: q('Bảo toàn động lượng trong va chạm (tiếng Anh)', 'Conservation of Momentum in Collisions'), url: 'https://www.youtube.com/watch?v=pEkdsyjixEA' }
    ],
    steps: {
      hook: {
        scenario: q('Con đứng trên một chiếc thuyền nhỏ, không neo, sát bờ. Con nhún chân nhảy lên bờ.', 'You stand in a small boat beside the bank. It is not tied up. You push off and jump ashore.'),
        prompt: q('Chiếc thuyền sẽ thế nào?', 'What does the boat do?'),
        figure: { svg: figHook, alt: q('Một người trên thuyền sắp nhảy lên bờ bên phải.', 'A person in a boat about to jump to the bank on the right.') },
        options: [
          { text: q('Nằm yên tại chỗ', 'It stays where it is') },
          { text: q('Trôi ra xa bờ', 'It drifts away from the bank') },
          { text: q('Trôi theo con vào bờ', 'It follows you to the bank') }
        ],
        answer: 1,
        reveal: q('Lúc đầu cả người và thuyền đứng yên. Con có động lượng hướng vào bờ thì thuyền phải nhận đúng ngần ấy, hướng ra ngoài. Nhiều người hụt chân ngã xuống nước vì quên chuyện này.', 'At first you and the boat are still. If you gain momentum towards the bank, the boat must gain just as much the other way. Many people fall in because they forget this.')
      },
      explore: {
        intro: q('Con đoán trước, kết quả hiện sau. Mỗi câu chỉ tính lần đoán đầu. Mọi con số là giả sử.', 'Guess first, then see the result. Only the first guess of each case counts. All numbers are made up.'),
        widget: 'p10-collision/cart-lab',
        tasks: [
          { id: 'p10cl-t1', auto: true, text: q('Mở Đâm rồi dính. Đoán đúng ngay lần đầu ở 4 câu.', 'Open Hit and stick. Get 4 cases right on the first guess.') },
          { id: 'p10cl-t2', auto: true, text: q('Mở Đẩy nhau ra. Đoán đúng ngay lần đầu ở 4 câu.', 'Open Push apart. Get 4 cases right on the first guess.') },
          { id: 'p10cl-t3', auto: false, text: q('Tự trả lời rồi đánh dấu: trong cả hai trò, có con số nào luôn giữ nguyên trước và sau?', 'Answer for yourself, then tick: in both games, which number is the same before and after?') }
        ]
      },
      why: {
        blocks: [
          {
            type: 'chain',
            title: q('Vì sao tổng động lượng không đổi?', 'Why does the total stay the same?'),
            items: [
              { svg: figPair, alt: q('Hai xe chạm nhau, hai lực bằng nhau và ngược chiều.', 'Two carts touch, with equal and opposite forces.'), text: q('Hai xe đẩy nhau bằng hai lực bằng nhau, ngược chiều, trong cùng một thời gian. Nên hai xung lượng cũng ngược nhau.', 'The carts push each other equally, in opposite ways, for the same time. So the two impulses are opposite too.') },
              { svg: figSum, alt: q('Thanh động lượng trước và sau dài bằng nhau, chỉ chia khác đi.', 'The momentum bars before and after have equal length, just shared differently.'), text: q('Xe này mất bao nhiêu động lượng, xe kia được bấy nhiêu. **Tổng không đổi**, chỉ chia lại.', 'What one cart loses, the other gains. **The total is unchanged**, just shared out anew.') },
              { svg: figClosed, alt: q('Khung nét đứt bao quanh hai xe.', 'A dashed frame around two carts.'), text: q('Điều kiện: **hệ kín**, tức là không có lực ngoài, hoặc các lực ngoài triệt tiêu nhau.', 'The condition is a **closed system**: no outside forces, or outside forces that cancel.') }
            ]
          },
          { type: 'check', question: mc('p10cl-c1', 'predict',
            q('Hai xe giống nhau trên đường trơn. Xe A đâm vào xe B đang đứng yên rồi dính luôn. So với xe A lúc đầu, cả hai chạy thế nào?', 'Two identical carts are on a smooth track. A hits B, which is at rest, and they stick. Compared with A at first, how do they move?'),
            [
              [q('Nhanh y như xe A lúc đầu, vì không có ma sát', 'Just as fast as A was, as there is no friction'), q('Bây giờ có gấp đôi khối lượng cùng chạy. Tổng còn giữ nguyên không?', 'Twice the mass is moving now. Would the total still match?')],
              [q('Nhanh bằng một nửa', 'Half as fast'), q('Khối lượng gấp đôi, động lượng như cũ.', 'Twice the mass, the same momentum.'), true],
              [q('Dừng hẳn, vì hai xe cản nhau', 'They stop, as each blocks the other'), q('Dừng hẳn thì tổng động lượng còn lại bao nhiêu?', 'If they stopped, what would the total momentum be?')],
              [q('Nhanh gấp đôi, vì có thêm một xe', 'Twice as fast, as there is one more cart'), q('Xe B đứng yên có góp thêm động lượng nào không?', 'Did B, at rest, bring any momentum?')]
            ],
            q('Trước: m·v. Sau: 2m·v′. Hai bên bằng nhau nên v′ = v : 2.', 'Before: m·v. After: 2m·v′. They are equal, so v′ = v : 2.'),
            { svg: figC1, alt: q('Xe A chạy tới xe B đang đứng yên.', 'Cart A runs towards cart B at rest.') }) },
          {
            type: 'chain',
            title: q('Hai kiểu va chạm', 'Two kinds of collision'),
            items: [
              { svg: figStick, alt: q('Trước: một xe chạy tới. Sau: hai xe dính nhau chạy chậm hơn.', 'Before: one cart approaches. After: both move together, slower.'), text: q('**Va chạm mềm**: dính vào nhau, chạy cùng vận tốc. Động lượng giữ nguyên, tổng động năng giảm.', '**Perfectly inelastic**: they stick and share one velocity. Momentum is kept, but total kinetic energy drops.') },
              { svg: figElastic, alt: q('Trước: xe cam chạy tới. Sau: xe cam đứng lại, xe xanh chạy đi.', 'Before: the orange cart approaches. After: it stops and the blue one moves off.'), text: q('**Va chạm đàn hồi**: bật ra, không méo không nóng. Cả động lượng lẫn tổng động năng đều giữ nguyên.', '**Elastic**: they bounce apart with no dent and no heat. Momentum and total kinetic energy are both kept.') }
            ]
          },
          { type: 'check', question: mc('p10cl-c2', 'explain',
            q('Hai cục đất nặn đâm nhau rồi dính lại. Động lượng còn đủ, nhưng động năng ít đi. Phần động năng ấy đi đâu?', 'Two lumps of clay collide and stick. The momentum is all there, but there is less kinetic energy. Where did it go?'),
            [
              [q('Biến mất hẳn, vì năng lượng không cần bảo toàn', 'It vanished, as energy need not be conserved'), q('Năng lượng có tự nhiên mất được không?', 'Can energy simply vanish?')],
              [q('Đổi thành động lượng của hai cục đất', 'It turned into momentum of the clay'), q('Động lượng trước và sau có tăng thêm không?', 'Did the momentum grow at all?')],
              [q('Vào việc bóp méo đất và làm nó ấm lên', 'Into squashing the clay and warming it'), q('Cả một chút tiếng “bẹp” nữa.', 'And a little into the “splat” you hear.'), true],
              [q('Nằm lại ở cục đất đứng yên lúc đầu', 'It stayed in the lump that was at rest'), q('Cục ấy giờ đang chạy cùng cục kia rồi mà.', 'That lump is now moving with the other.')]
            ],
            q('Đầu ô tô được làm cho dễ móp cũng để nuốt bớt động năng thay cho người ngồi trong.', 'Car fronts are made to crumple so that they soak up kinetic energy instead of the people inside.'),
            { svg: figC2, alt: q('Hai khối dính nhau, có tia toé ra ở chỗ chạm.', 'Two blocks stuck together with sparks at the contact.') }) },
          {
            type: 'chain',
            title: q('Bắt đầu từ đứng yên', 'Starting from rest'),
            items: [
              { svg: figZero, alt: q('Hai xe đứng yên rồi tách ra hai phía, tổng động lượng vẫn bằng 0.', 'Two carts at rest then move apart; the total stays 0.'), text: q('Đứng yên thì tổng bằng 0. Đẩy nhau ra, hai động lượng ngược chiều và bằng nhau, cộng lại vẫn bằng 0.', 'At rest the total is 0. Pushed apart, the two momenta are equal and opposite and still add to 0.') },
              { svg: figHeavy, alt: q('Xe nặng lùi chậm, xe nhẹ chạy nhanh.', 'The heavy cart moves slowly, the light one fast.'), text: q('Bên nặng đi chậm, bên nhẹ đi nhanh. Súng nặng giật lùi chậm, viên đạn nhẹ bay rất nhanh.', 'The heavy side goes slowly, the light side fast. A heavy cannon recoils slowly; its light ball flies off fast.') },
              { svg: figRocket, alt: q('Tên lửa tiến về bên phải, khí phụt về bên trái.', 'A rocket moves right while gas shoots left.'), text: q('Tên lửa là cú đẩy nhau kéo dài: khí nhận động lượng về sau, tên lửa nhận về trước.', 'A rocket is one long push apart: the gas takes momentum backwards, the rocket forwards.') }
            ]
          },
          { type: 'callout', kind: 'warning', text: q('Động lượng có dấu. Chọn chiều dương trước, rồi mới cộng. Hai xe lao vào nhau thì phải có một xe mang dấu trừ.', 'Momentum has a sign. Choose the positive way first, then add. In a head-on hit one cart must carry a minus sign.') }
        ]
      },
      summary: {
        figure: { svg: figSummary, alt: q('Hai thanh tổng động lượng trước và sau dài bằng nhau.', 'Two total-momentum bars, before and after, of equal length.') },
        keyPoints: [
          { svg: figClosed, alt: q('Hệ kín gồm hai xe.', 'A closed system of two carts.'), text: q('Hệ kín: tổng động lượng trước bằng tổng sau.', 'Closed system: total momentum before equals after.') },
          { svg: figStick, alt: q('Hai xe dính nhau.', 'Two carts stuck together.'), text: q('Mềm: dính nhau, mất bớt động năng. Đàn hồi: không mất.', 'Sticking loses kinetic energy. Elastic loses none.') },
          { svg: figHeavy, alt: q('Nặng chậm, nhẹ nhanh.', 'Heavy slow, light fast.'), text: q('Đẩy nhau từ đứng yên: bên nhẹ chạy nhanh hơn.', 'Pushed apart from rest: the lighter side is faster.') }
        ],
        links: [
          { lesson: 'p10-momentum', note: q('Động lượng p = m·v và xung lượng F·Δt.', 'Momentum p = m·v and impulse F·Δt.') },
          { lesson: 'p10-action-reaction', note: q('Hai lực bằng nhau, ngược chiều là lí do tổng không đổi.', 'Equal and opposite forces are why the total stays the same.') }
        ]
      },
      practice: {
        questions: [
          mc('p10cl-p1', 'find-error',
            q('Hai xe 3 kg lao vào nhau, mỗi xe 7 m/s, rồi dính lại. Tú viết: “Tổng động lượng là 21 + 21 = 42 kg·m/s, vậy chúng phải chạy tiếp.” Tú sai ở đâu?', 'Two 3 kg carts run head-on at 7 m/s each and stick. Tu writes: “The total momentum is 21 + 21 = 42 kg·m/s, so they must keep moving.” Where is the mistake?'),
            [
              [q('Phải lấy động năng chứ không được dùng động lượng ở đây', 'He should use kinetic energy, not momentum, here'), q('Va chạm mềm thì cái nào được giữ nguyên?', 'When things stick, which one is kept?')],
              [q('Hai xe dính nhau thì động lượng tự mất đi', 'When carts stick, momentum is simply lost'), q('Dính nhau có tạo ra lực ngoài nào không?', 'Does sticking bring in an outside force?')],
              [q('3 × 7 không phải bằng 21', '3 × 7 is not 21'), q('Con thử nhân lại xem.', 'Try the multiplication again.')],
              [q('Tú quên một xe mang dấu trừ, tổng bằng 0', 'He forgot one is negative: the total is 0'), q('+21 và −21. Hai xe đứng lại tại chỗ.', '+21 and −21. The carts stop where they meet.'), true]
            ],
            q('Hai xe đứng lại, vậy mà động lượng vẫn được bảo toàn: trước bằng 0, sau cũng bằng 0.', 'The carts stop, yet momentum is conserved: 0 before and 0 after.'),
            { svg: figP1, alt: q('Hai xe 3 kg lao vào nhau, mỗi xe 7 m/s.', 'Two 3 kg carts head-on at 7 m/s each.') }),
          mc('p10cl-p2', 'what-if',
            q('Con nhảy từ thuyền lên bờ. Lần sau thuyền nặng gấp đôi, con vẫn nhảy với vận tốc như cũ. Bỏ qua lực cản của nước, thuyền lùi thế nào?', 'You jump from a boat to the bank. Next time the boat has twice the mass and you jump at the same speed. Ignoring drag from the water, how does the boat move back?'),
            [
              [q('Nhanh gấp đôi, vì thuyền nặng có nhiều động lượng', 'Twice as fast, as a heavy boat has more momentum'), q('Động lượng thuyền nhận được là do ai quyết định?', 'Who decides how much momentum the boat gets?')],
              [q('Không lùi nữa', 'It no longer moves'), q('Con có động lượng rồi, thuyền phải có gì để cân lại?', 'You have momentum. What must the boat have to balance it?')],
              [q('Chậm đi một nửa', 'At half the speed'), q('Cùng động lượng, khối lượng gấp đôi.', 'The same momentum, twice the mass.'), true],
              [q('Vẫn như cũ, vì con nhảy y như cũ', 'As before, as you jump the same way'), q('Động lượng thì như cũ. Còn vận tốc của thuyền?', 'The momentum is as before. What about the boat’s speed?')]
            ],
            q('Bước xuống từ tàu lớn gần như không thấy tàu nhúc nhích cũng vì vậy.', 'That is why a big ship hardly seems to move when you step off.'),
            { svg: figP2, alt: q('Người nhảy lên bờ, thuyền khối lượng 2m lùi lại.', 'A person jumps to the bank and a boat of mass 2m moves back.') }),
          mc('p10cl-p3', 'explain',
            q('Bi-a: bi trắng đánh thẳng vào chính giữa một bi đỏ nặng bằng nó. Bi trắng gần như đứng lại, bi đỏ lao đi. Vì sao?', 'In snooker the white ball hits a red ball of equal mass dead centre. The white almost stops and the red shoots off. Why?'),
            [
              [q('Mặt bàn cọ mạnh nên giữ bi trắng lại', 'The cloth rubs hard and grips it'), q('Trước khi chạm, mặt bàn ấy có giữ bi trắng không?', 'Did that same cloth hold it before the hit?')],
              [q('Động lượng của nó đã sang hết bi đỏ', 'All its momentum passed to the red ball'), q('Va chạm gần như đàn hồi, hai bi bằng nhau thì đổi vận tốc cho nhau.', 'It is almost elastic, and equal balls swap velocities.'), true],
              [q('Bi trắng nóng lên nên hết sạch năng lượng', 'The white ball heated up and used all its energy'), q('Nếu vậy bi đỏ lấy động năng ở đâu ra?', 'Then where did the red ball get its kinetic energy?')],
              [q('Bi đỏ hút lấy lực của bi trắng rồi tự lăn', 'The red ball soaked up the white one’s force'), q('Lực có phải là thứ cất được vào trong bi không?', 'Is force something a ball can store?')]
            ],
            q('Nếu đánh lệch tâm, hai bi chia nhau động lượng và toẽ ra hai hướng.', 'Hit off-centre, they share the momentum and go off two ways.'),
            { svg: figP3, alt: q('Bi trắng lao tới bi đỏ trên bàn bi-a.', 'A white ball heads for a red ball on a snooker table.') }),
          {
            id: 'p10cl-p4', type: 'numeric', kind: 'compute',
            prompt: q('Toa tàu 12 tấn chạy 6 m/s, móc vào toa 18 tấn đang đứng yên. Bỏ qua ma sát. Sau khi móc, hai toa chạy với vận tốc bao nhiêu?', 'A 12-tonne wagon at 6 m/s couples to an 18-tonne wagon at rest. Ignore friction. How fast do they move once coupled?'),
            figure: { svg: figP4, alt: q('Toa 12 tấn chạy 6 m/s tới toa 18 tấn đứng yên.', 'A 12-tonne wagon at 6 m/s approaches an 18-tonne wagon at rest.') },
            answer: 2.4, tolerance: 0.05, unit: q('m/s', 'm/s'),
            commonErrors: [
              { value: 4, feedback: q('Con chỉ chia cho toa sau. Sau khi móc, cả hai toa cùng chạy.', 'You divided by the second wagon alone. Once coupled, both of them move.') },
              { value: 6, feedback: q('Vận tốc không giữ nguyên. Cái giữ nguyên là động lượng.', 'Speed is not what stays. Momentum is.') }
            ],
            wrongFeedback: q('Tính động lượng trước khi móc, rồi chia cho tổng khối lượng.', 'Find the momentum before coupling, then divide by the total mass.'),
            hint: q('Để nguyên đơn vị tấn cũng được, vì nó có ở cả hai vế.', 'You may keep tonnes, as they appear on both sides.'),
            explain: q('12 × 6 = 72. Chia cho 12 + 18 = 30 tấn thì được 2,4 m/s.', '12 × 6 = 72. Divided by 12 + 18 = 30 tonnes it gives 2.4 m/s.')
          },
          {
            id: 'p10cl-p5', type: 'order', kind: 'predict',
            prompt: q('Cục đất sét 1 kg bay 12 m/s rồi dính vào một xe đang đứng yên. Xếp theo vận tốc sau khi dính, từ nhỏ tới lớn.', 'A 1 kg lump of clay flies at 12 m/s and sticks to a cart at rest. Order these by the speed afterwards, smallest first.'),
            figure: { svg: figP5, alt: q('Cục đất 1 kg bay 12 m/s tới một xe đứng yên.', 'A 1 kg lump at 12 m/s heading for a cart at rest.') },
            items: [
              { text: q('Dính vào xe 11 kg', 'Sticks to an 11 kg cart') },
              { text: q('Dính vào xe 5 kg', 'Sticks to a 5 kg cart') },
              { text: q('Dính vào xe 3 kg', 'Sticks to a 3 kg cart') },
              { text: q('Dính vào xe 2 kg', 'Sticks to a 2 kg cart') }
            ],
            wrongFeedback: q('Động lượng lần nào cũng là 12. Lần nào phải chia cho nhiều khối lượng nhất?', 'The momentum is 12 each time. Which one shares it among the most mass?'),
            hint: q('Nhớ cộng cả 1 kg đất sét.', 'Remember to add the 1 kg of clay.'),
            explain: q('Chia 12 cho 12; 6; 4 và 3 kg, được 1; 2; 3 và 4 m/s.', 'Divide 12 by 12, 6, 4 and 3 kg to get 1, 2, 3 and 4 m/s.')
          },
          mc('p10cl-p6', 'compute',
            q('Xe 6 kg chạy 10 m/s, đâm và dính vào xe 9 kg đứng yên. Bao nhiêu động năng đã đổi thành nhiệt và làm méo xe?', 'A 6 kg cart at 10 m/s hits a 9 kg cart at rest and sticks. How much kinetic energy turned into heat and dents?'),
            [
              [q('180 J', '180 J'), q('Vận tốc chung 4 m/s. Động năng từ 300 J còn 120 J.', 'The shared speed is 4 m/s. Kinetic energy falls from 300 J to 120 J.'), true],
              [q('300 J', '300 J'), q('Đó là động năng lúc đầu. Sau va chạm hai xe còn chạy mà.', 'That is the starting energy. The carts are still moving afterwards.')],
              [q('120 J', '120 J'), q('Đó là phần còn lại. Câu hỏi là phần đã mất.', 'That is what is left. The question asks what was lost.')],
              [q('0 J', '0 J'), q('Động lượng không mất. Còn động năng, khi hai xe dính nhau?', 'No momentum is lost. What about kinetic energy when they stick?')]
            ],
            q('v = 6 × 10 : 15 = 4 m/s. ½ × 6 × 10² − ½ × 15 × 4² = 300 − 120.', 'v = 6 × 10 : 15 = 4 m/s. ½ × 6 × 10² − ½ × 15 × 4² = 300 − 120.'),
            { svg: figP6, alt: q('Xe 6 kg chạy 10 m/s tới xe 9 kg.', 'A 6 kg cart at 10 m/s approaches a 9 kg cart.') })
        ]
      },
      apply: {
        intro: q('Tên lửa, xe đẩy, mặt băng trơn: chỗ nào cũng có tổng động lượng không đổi.', 'Rockets, trolleys, slippery ice: everywhere the total momentum holds.'),
        questions: [
          mc('p10cl-a1', 'real-world',
            q('Ngoài vũ trụ không có không khí để tì vào. Tên lửa vẫn tăng tốc được nhờ đâu?', 'In space there is no air to push against. How can a rocket still speed up?'),
            [
              [q('Nó ném khí ra sau thật nhanh nên bị đẩy tới', 'It throws gas back very fast and is pushed on'), q('Khí nhận động lượng về sau, tên lửa nhận đúng ngần ấy về trước.', 'The gas takes momentum backwards and the rocket takes as much forwards.'), true],
              [q('Khí phụt ra tì vào khoảng không, khoảng không đẩy lại nó', 'The gas pushes on empty space, which pushes it back'), q('Khoảng không trống rỗng thì lấy gì mà đẩy?', 'If space is empty, what is there to push?')],
              [q('Ngoài vũ trụ vật nào cũng tự tăng tốc dần', 'In space everything speeds up by itself'), q('Không có lực thì vận tốc có đổi không?', 'With no force, does velocity change?')],
              [q('Nó vẫn dùng lực đẩy có từ lúc rời mặt đất', 'It still has the push from when it left the ground'), q('Lực có đi theo vật sau khi thôi đẩy không?', 'Does a push travel with you after it ends?')]
            ],
            q('Hết nhiên liệu để ném ra thì tên lửa thôi tăng tốc, nhưng vẫn bay tiếp.', 'With nothing left to throw out it stops speeding up, but it keeps flying.'),
            { svg: figA1, alt: q('Tên lửa giữa các vì sao, khí phụt ra sau.', 'A rocket among the stars with gas shooting out behind.') }),
          mc('p10cl-a2', 'connect',
            q('Bé 30 kg chạy 4 m/s rồi nhảy lên xe đẩy 10 kg đang đứng yên. Lực ma sát 20 N làm xe dừng dần. Xe đi được bao xa?', 'A 30 kg child runs at 4 m/s and jumps onto a 10 kg trolley at rest. A friction force of 20 N slows it to a stop. How far does it go?'),
            [
              [q('12 m', '12 m'), q('Con dùng động năng của bé trước khi nhảy. Lúc lên xe đã mất một phần rồi.', 'You used the child’s energy before the jump. Some was lost on landing.')],
              [q('16 m', '16 m'), q('Con để cả hai chạy 4 m/s. Có thêm xe thì vận tốc phải giảm.', 'You let both go at 4 m/s. With the trolley added, the speed must drop.')],
              [q('6 m', '6 m'), q('Động lượng chia cho lực thì ra thời gian, tính bằng giây.', 'Momentum divided by force gives a time, in seconds.')],
              [q('9 m', '9 m'), q('Vận tốc chung 3 m/s, động năng 180 J, chia cho 20 N.', 'The shared speed is 3 m/s and the energy 180 J; divide by 20 N.'), true]
            ],
            q('Lúc nhảy lên: dùng bảo toàn động lượng. Lúc trượt: dùng công của ma sát.', 'For the landing use momentum. For the rolling use the work of friction.'),
            { svg: figA2, alt: q('Bé 30 kg chạy 4 m/s tới xe đẩy 10 kg.', 'A 30 kg child runs at 4 m/s towards a 10 kg trolley.') }),
          {
            id: 'p10cl-a3', type: 'open', kind: 'explain',
            prompt: q('Một người đứng yên giữa hồ băng trơn tới mức không thể bước. Người ấy chỉ có một chiếc ba lô nặng. Làm sao vào được bờ, và vì sao cách ấy được?', 'Someone stands still in the middle of a frozen lake, too slippery to take a step. All they have is a heavy backpack. How can they reach the shore, and why does it work?'),
            figure: { svg: figA3, alt: q('Người đeo ba lô đứng giữa mặt băng, bờ ở bên phải.', 'A person with a backpack stands on ice with the shore on the right.') },
            points: [
              q('Ném ba lô thật mạnh về phía ngược với bờ.', 'Throw the backpack hard, away from the shore.'),
              q('Lúc đầu tổng động lượng bằng 0 và phải giữ nguyên.', 'At first the total momentum is 0, and it must stay so.'),
              q('Ba lô đi một phía thì người trượt về phía kia.', 'The backpack goes one way, so the person slides the other.')
            ],
            model: q('Người ấy ném mạnh ba lô về phía ngược với bờ. Lúc đầu cả hai đứng yên, tổng động lượng bằng 0. Băng trơn nên tổng này giữ nguyên. Ba lô có động lượng ra xa bờ thì người phải có động lượng bằng thế hướng vào bờ, và cứ thế trượt vào.', 'They throw the backpack hard, away from the shore. At first both are still, so the total momentum is 0. On slippery ice it stays so. The backpack gains momentum away from the shore, so the person gains as much towards it and slides in.'),
            explain: q('Ném càng nhanh, vật càng nặng thì người trượt càng nhanh. Phi hành gia trôi khỏi tàu cũng có thể làm vậy.', 'The faster and heavier the throw, the faster the slide. An astronaut adrift could do the same.')
          }
        ],
        mission: q('Xếp năm đồng xu thành hàng sát nhau trên bàn nhẵn. Búng một đồng xu khác vào đầu hàng. Mấy đồng bật ra ở đầu kia? Thử lại với hai đồng.', 'Line up five coins so they touch on a smooth table. Flick another coin into one end. How many fly off the far end? Try again with two.')
      },
      review: {
        cards: [
          { id: 'p10cl-r1', front: q('Định luật bảo toàn động lượng nói gì?', 'What does conservation of momentum say?'), back: q('Tổng động lượng của một hệ kín không đổi.', 'The total momentum of a closed system does not change.') },
          { id: 'p10cl-r2', front: q('Hệ kín là gì?', 'What is a closed system?'), back: q('Hệ không chịu lực ngoài, hoặc các lực ngoài triệt tiêu nhau.', 'One with no outside forces, or with outside forces that cancel.') },
          { id: 'p10cl-r3', front: q('Va chạm mềm và đàn hồi khác nhau chỗ nào?', 'How do sticking and elastic collisions differ?'), back: q('Mềm: dính nhau, động năng giảm. Đàn hồi: động năng giữ nguyên.', 'Sticking: they join and kinetic energy drops. Elastic: it is kept.') },
          { id: 'p10cl-r4', front: q('Hai xe dính nhau: tính vận tốc chung thế nào?', 'Two carts stick. How do you find the shared velocity?'), back: q('Cộng động lượng có dấu, rồi chia cho tổng khối lượng.', 'Add the momenta with signs, then divide by the total mass.') },
          { id: 'p10cl-r5', front: q('Vì sao súng giật lùi khi bắn?', 'Why does a gun recoil?'), back: q('Đạn có động lượng tới trước, súng phải có ngần ấy về sau.', 'The bullet gains momentum forwards, so the gun gains as much backwards.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
