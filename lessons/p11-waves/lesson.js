/* Lesson: p11-waves — Mô tả sóng, sóng ngang, sóng dọc, sóng điện từ (Vật lí 11, Chương II, Bài 8, 9, 11). */
/* Kiến thức chuẩn của chương trình Vật lí 11; mọi số liệu, tên người, tình huống là giả sử, tự đặt. Không chép câu chữ hay bài tập của sách.
 * Không dùng câu sinh theo tham số (hình phải vẽ theo từng tình huống). Không dùng PhET. Hình vẽ từ số liệu, test đo lại từ SVG.
 * Video: tên và link lấy từ YouTube ngày 2026-12-27, chưa ai xem hết. */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card, M = KL.widgets['p11-waves/wave-lab'].model, D = M.draw;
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
  var snap = M.snap, squeeze = M.squeeze, span = M.span, r1 = M.draw.r1;
  function ball(x, y, r, c) { return '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + c + '" stroke="' + INK + '" stroke-width="3"/>'; }
  function arcs(x, y, n, step, c, a) { var s = '', i, r, k = (a || 45) * Math.PI / 180; for (i = 1; i <= n; i++) { r = i * step; s += path('M' + r1(x + r * Math.cos(k)) + ',' + r1(y - r * Math.sin(k)) + ' A' + r + ',' + r + ' 0 0 1 ' + r1(x + r * Math.cos(k)) + ',' + r1(y + r * Math.sin(k)), c, 4); } return s; }

  var figHook = card(snap(20, 76, 280, 12, 5, '#2563eb') + ball(188, 58, 16, '#fda4af') + path('M300,64 L380,30 V112 H300 Z', '#92400e', 4) + go(40, 40, 96, 40, BLUE) + big(262, 40, '?', RED, 34) + lab(150, 128, 'quả bóng', 'the ball', RED) + lab(330, 142, 'bờ', 'the bank'), 178);

  /* learning part 1 */
  var figStay = card(snap(20, 70, 350, 22, 3, '#2563eb') + ball(136.7, 40, 13, '#fda4af') + go(136, 84, 136, 112, RED) + go(176, 40, 176, 14, RED) + go(280, 22, 350, 22, BLUE) + lab(120, 140, 'chỉ nhấp nhô', 'only bobs', RED) + lab(300, 140, 'sóng chạy qua', 'the wave goes by', BLUE), 176);
  var figLate = card([0, 1, 2, 3, 4, 5, 6, 7, 8].map(function (i) { var x = 40 + i * 40, y = r1(62 - 34 * Math.cos(2 * Math.PI * i / 8)); return path('M' + x + ',20 V104', '#cbd5e1', 2.5) + ball(x, y, 11, i ? '#93c5fd' : '#fda4af'); }).join('') + lab(200, 134, 'làm theo nhau, trễ dần', 'each copies the one before, late'), 170);
  var figLambda = card(path('M30,62 H380', '#94a3b8', 2.5) + snap(30, 62, 340, 28, 2, '#2563eb') + span(30, 200, 14, RED, 5) + big(222, 26, 'λ', RED, 30) + go(290, 112, 350, 112, GREEN) + big(262, 122, 'v', GREEN, 30) + lab(110, 122, 'bước sóng λ', 'wavelength λ', RED), 158);

  /* learning part 2 */
  var figAcross = card(snap(30, 62, 240, 34, 2.5, '#2563eb') + go(150, 48, 150, 14, RED) + go(150, 76, 150, 110, RED) + go(286, 62, 376, 62, GREEN) + lab(150, 138, 'rung lên xuống', 'shakes up and down', RED) + lab(330, 98, 'sóng đi', 'wave goes', GREEN), 174);
  var figAlong = card(squeeze(30, 34, 240, 56, 3, '#2563eb') + go(140, 16, 104, 16, RED) + go(160, 16, 196, 16, RED) + go(286, 62, 376, 62, GREEN) + lab(150, 122, 'rung tới lui', 'shakes to and fro', RED) + lab(330, 98, 'sóng đi', 'wave goes', GREEN), 158);
  var figSpread = card(tile(20, 48, 34, 40, '#475569') + path('M54,56 l22,-14 v52 l-22,-14 Z', INK, 4) + arcs(70, 68, 3, 52, BLUE, 28) + big(152, 78, '1', BLUE, 26) + big(268, 78, '¼', RED, 30) + lab(120, 156, 'xa gấp đôi', 'twice as far') + lab(290, 156, 'yếu còn ¼', 'a quarter left', RED), 192);

  /* learning part 3 */
  var figEm = card('<circle cx="62" cy="62" r="34" fill="#fbbf24" stroke="#b45309" stroke-width="4"/>' + snap(110, 62, 170, 18, 5, ORANGE) + '<circle cx="336" cy="62" r="30" fill="#60a5fa" stroke="' + INK + '" stroke-width="3"/>' + path('M314,54 q14,-14 26,0 q10,12 20,2', '#16a34a', 7) + lab(196, 116, 'chân không vẫn qua', 'crosses empty space', ORANGE), 152);
  function chirp(x, y, w, h) { var d = '', i, N = 220, k; for (i = 0; i <= N; i++) { k = i / N; d += (i ? ' L' : 'M') + r1(x + w * k) + ',' + r1(y - h * Math.cos(2 * Math.PI * (0.8 * k + 9 * k * k * k))); } return path(d, '#7c3aed', 4); }
  var figScale = card(chirp(20, 46, 360, 24) + lab(60, 104, 'đài', 'radio') + lab(170, 104, 'ánh sáng', 'light', ORANGE) + lab(330, 104, 'tia X', 'X-rays', RED) + go(110, 146, 290, 146, INK) + lab(200, 184, 'bước sóng ngắn dần', 'shorter wavelength'), 218);

  /* questions */
  var figC1 = card(snap(60, 34, 290, 18, 2.5, '#2563eb') + snap(60, 104, 290, 18, 5, RED) + big(28, 44, 'f', BLUE, 28) + big(28, 114, '2f', RED, 28), 136);
  var figC2 = card(ball(40, 74, 12, '#475569') + path('M40,74 L190,24 M40,74 L190,124', '#94a3b8', 2) + tile(118, 48, 6, 52, '#93c5fd') + path('M196,22 V126', RED, 8) + big(118, 128, 'r', BLUE, 27) + big(222, 84, '2r', RED, 27) + lab(311, 78, 'trải rộng', 'wider', INK), 144);
  var figP1 = card(tile(10, 10, 380, 104, '#0f172a') + path('M110,62 l-26,-30 l8,28 l-34,-6 l28,18 l-26,24 l34,-12 l2,30 l14,-26 l28,16 l-16,-26 l28,-12 Z', '#fbbf24', 4) + '<path d="M270,72 l60,-22 l28,14 l-24,18 Z" fill="#e2e8f0" stroke="#94a3b8" stroke-width="3"/>' + S.t(214, 74, '?', '?', { size: 40, weight: 800, fill: '#fca5a5' }) + lab(100, 142, 'vụ nổ', 'explosion', ORANGE) + lab(310, 142, 'tàu bên cạnh', 'nearby ship'), 178);
  var figP2 = card('<rect x="0" y="66" width="400" height="70" fill="#7dd3fc"/>' + snap(60, 34, 150, 16, 4, '#2563eb') + big(270, 44, 'v', BLUE, 28) + big(270, 110, '4v', RED, 28) + big(130, 112, 'λ = ?', RED, 28) + big(350, 44, 'f', INK, 28) + big(350, 110, 'f', INK, 28), 136);
  var figP3 = card(ball(104, 78, 68, '#fed7aa') + ball(104, 78, 36, '#fb923c') + dot(104, 10, 8, RED) + path('M96,16 V40', RED, 5) + path('M87,46 l18,18 M105,46 l-18,18', RED, 5) + go(112, 16, 118, 138, BLUE) + lab(282, 44, 'sóng dọc: qua', 'along: passes', BLUE) + lab(290, 106, 'sóng ngang: tắt', 'across: stops', RED), 160);
  var figP4 = card(snap(20, 70, 350, 20, 2, '#2563eb') + ball(195, 40, 12, '#f59e0b') + path('M195,28 V12', INK, 4) + span(20, 195, 112, RED, 4) + big(108, 146, '24 m', RED, 27) + big(300, 34, '20 s', INK, 27), 160);
  var figP5 = card([['A', 4], ['B', 1.5], ['C', 6], ['D', 2.5]].map(function (r, i) { return tile(8 + i * 97, 12, 93, 70, '#f8fafc') + snap(14 + i * 97, 47, 81, 20, r[1], '#2563eb', 4) + big(54.5 + i * 97, 114, r[0], INK, 26); }).join(''), 130);
  var figP6 = card(path('M70,8 L48,52 H72 L52,100', '#f59e0b', 7) + arcs(70, 60, 3, 44, '#64748b', 30) + ball(330, 46, 15, '#fde68a') + path('M330,62 V94 l-12,20 M330,94 l12,20', INK, 5) + big(256, 60, '2 s', RED, 28) + lab(110, 132, 'chớp', 'lightning', ORANGE), 168);
  var figA1 = card(tile(40, 12, 190, 104, '#e2e8f0') + tile(54, 26, 120, 76, '#1e293b') + [0, 1, 2, 3, 4, 5, 6].map(function (i) { return [0, 1, 2, 3].map(function (k) { return dot(66 + i * 16, 38 + k * 17, 3, '#94a3b8'); }).join(''); }).join('') + ball(202, 44, 10, '#fff') + ball(202, 84, 10, '#fff') + snap(262, 44, 110, 14, 0.9, RED) + snap(262, 96, 110, 8, 9, ORANGE, 3) + lab(134, 144, 'lưới ở cửa', 'mesh in the door'), 180);
  var figA2 = card(path('M60,12 h64', INK, 7) + path('M92,12 L124,76', INK, 3) + ball(124, 82, 12, '#93c5fd') + snap(190, 60, 180, 26, 1.5, '#2563eb') + ball(250, 86, 10, '#fda4af') + ball(310, 34, 10, '#fda4af') + lab(92, 130, 'con lắc', 'pendulum') + lab(284, 130, 'điểm trên dây', 'points on a rope', RED), 166);
  var figA3 = card(path('M40,96 l14,-26 l12,20 l16,-44 l12,50', RED, 5) + squeeze(120, 26, 110, 26, 3, BLUE) + snap(120, 94, 60, 16, 1.5, RED) + tile(300, 20, 54, 92, '#1e293b') + S.t(327, 78, '!', '!', { size: 44, weight: 800, fill: '#fde047' }) + lab(68, 140, 'tâm chấn', 'the quake', RED) + lab(310, 140, 'báo trước', 'early warning', ORANGE), 176);
  var figSummary = card(snap(20, 44, 170, 24, 2, '#2563eb') + span(20, 105, 88, RED, 4) + big(62, 118, 'λ', RED, 28) + big(160, 122, 'v = λf', GREEN, 27) + squeeze(230, 22, 150, 44, 3, '#2563eb') + lab(304, 100, 'nén, giãn', 'squeezing', BLUE), 138);
  function mc(id, kind, prompt, options, explain, figure) {   // options: [text, feedback, true for the right one]
    var o = { id: id, type: 'mcq', kind: kind, prompt: prompt, options: options.map(function (x) { var r = { text: x[0], feedback: x[1] }; if (x[2]) r.correct = true; return r; }), explain: explain };
    if (figure) o.figure = figure;
    return o;
  }

  KL.registerLesson({
    id: 'p11-waves',
    version: 1,
    minutes: 40,
    summary: q('Con xem sóng chạy đi mà vật ở lại, rồi tính tốc độ của sóng nước, tiếng sấm và ánh sáng.', 'See how waves travel while things stay put, then work out the speed of water waves, thunder and light.'),
    terms: [q('bước sóng', 'wavelength'), q('sóng ngang', 'transverse wave'), q('sóng dọc', 'longitudinal wave'), q('sóng điện từ', 'electromagnetic wave')],
    videos: [
      { kind: 'video', lang: 'vi', source: 'Thầy Nguyễn Chí Sơn', verified: '2026-12-27', title: q('Vật lí 11, Bài 8: Mô tả sóng', 'Grade 11 physics: describing waves (Vietnamese)'), url: 'https://www.youtube.com/watch?v=4WeRBwKc5KQ' },
      { kind: 'video', lang: 'en', source: 'CrashCourse', verified: '2026-12-27', title: q('Sóng truyền đi (tiếng Anh)', 'Traveling Waves: Crash Course Physics #17'), url: 'https://www.youtube.com/watch?v=TfYCnOvNnFU' }
    ],
    steps: {
      hook: {
        scenario: q('Quả bóng rơi xuống ao, cách bờ vài mét. Nam vỗ nước tạo sóng chạy về phía bờ, mong sóng đẩy bóng vào.', 'A ball falls into a pond, a few metres from the bank. Nam slaps the water to send waves to the bank, hoping they will push the ball in.'),
        prompt: q('Bóng có vào bờ không?', 'Will the ball reach the bank?'),
        figure: { svg: figHook, alt: q('Quả bóng trên mặt nước, sóng chạy về phía bờ.', 'A ball on the water, with waves running to the bank.') },
        options: [
          { text: q('Có, sóng đi tới đâu bóng theo tới đó', 'Yes, it goes wherever the waves go') },
          { text: q('Có, nếu vỗ thật mạnh', 'Yes, if Nam slaps hard enough') },
          { text: q('Gần như không, bóng chỉ nhấp nhô', 'Hardly; the ball just bobs up and down') }
        ],
        answer: 2,
        reveal: q('Gần như không. Sóng chạy qua, còn nước ở đâu vẫn quanh quẩn ở đó, chỉ nhô lên hạ xuống, nên bóng cũng vậy. Thứ đi tới bờ là dao động và năng lượng. Nhờ vậy tiếng nói đi được cả sân mà không có luồng gió nào thổi từ miệng con.', 'Hardly. The wave goes by, while the water stays about where it was, just rising and falling, and so does the ball. What reaches the bank is the shaking and its energy. That is how your voice crosses a yard with no wind blowing from your mouth.')
      },
      explore: {
        intro: q('Con đoán trước, kết quả hiện sau. Mỗi câu chỉ tính lần đoán đầu.', 'Guess first, then see the result. Only the first guess of each case counts.'),
        widget: 'p11-waves/wave-lab',
        tasks: [
          { id: 'p11wa-t1', auto: true, text: q('Mở Đọc hình sóng. Đoán đúng ngay lần đầu ở 4 câu.', 'Open Read the wave. Get 4 cases right on the first guess.') },
          { id: 'p11wa-t2', auto: true, text: q('Mở Sóng kiểu nào? Đoán đúng ngay lần đầu ở 4 câu.', 'Open Which kind? Get 4 cases right on the first guess.') },
          { id: 'p11wa-t3', auto: false, text: q('Tự trả lời rồi đánh dấu: hôm nay con đã nhận tin gì nhờ sóng?', 'Answer for yourself, then tick: what news reached you today by waves?') }
        ]
      },
      why: {
        blocks: [
          {
            type: 'chain',
            title: q('Cái gì chạy, cái gì ở lại?', 'What travels, what stays?'),
            items: [
              { svg: figStay, alt: q('Bóng nhô lên hạ xuống, sóng chạy sang phải.', 'The ball rises and falls while the wave runs right.'), text: q('**Sóng** là dao động lan đi. Vật chất chỉ rung quanh chỗ của nó, còn năng lượng thì đi xa.', 'A **wave** is a spreading vibration. Matter only shakes about its place, while energy travels on.') },
              { svg: figLate, alt: q('Dãy điểm, mỗi điểm trễ hơn điểm trước một chút.', 'A row of points, each a little behind the one before.'), text: q('Mỗi điểm kéo điểm bên cạnh làm theo, trễ một chút. Chính những chỗ trễ nối nhau tạo nên hình lượn sóng.', 'Each point pulls its neighbour along, a little late. Those small delays in a row make the wavy shape.') },
              { svg: figLambda, alt: q('Bước sóng là khoảng cách hai đỉnh liền nhau.', 'Wavelength is the gap between two neighbouring crests.'), text: q('Trong một chu kì, sóng tiến đúng một **bước sóng** λ. Vậy v = λ/T = λf. Môi trường quyết định v.', 'In one period a wave advances one **wavelength** λ. So v = λ/T = λf. The medium sets the speed v.') }
            ]
          },
          { type: 'check', question: mc('p11wa-c1', 'predict',
            q('Rung đầu sợi dây nhanh gấp đôi, dây vẫn căng như cũ. Bước sóng trên dây thay đổi ra sao?', 'Shake the end of a rope twice as fast, with the rope just as tight. How does the wavelength change?'),
            [
              [q('Dài gấp đôi', 'It gets twice as long'), q('Tốc độ giữ nguyên. Số sóng mỗi giây nhiều lên thì chúng phải thưa hay sít?', 'Speed is fixed. With more waves a second, must they be wider or closer?')],
              [q('Ngắn đi một nửa', 'It shrinks to one half'), q('Cùng một quãng đường mỗi giây, giờ chứa gấp đôi số sóng.', 'The same distance each second now holds twice as many waves.'), true],
              [q('Không đổi, vì dây vẫn thế', 'No change, since the rope is the same'), q('Dây vẫn thế thì thứ gì không đổi: tốc độ hay bước sóng?', 'With the same rope, which stays: speed or wavelength?')],
              [q('Sóng không chạy nữa', 'The wave stops running'), q('Rung nhanh hơn có làm dây đứt không?', 'Does faster shaking break the rope?')]
            ],
            q('Dây đàn căng hơn thì sóng chạy nhanh hơn. Đó là việc của lực căng, không phải của tay gảy.', 'On a tighter string the wave does run faster. That comes from the tension, not from the plucking hand.'),
            { svg: figC1, alt: q('Hai sóng: tần số f và tần số 2f.', 'Two waves: frequency f and frequency 2f.') }) },
          {
            type: 'chain',
            title: q('Hai kiểu rung', 'Two ways to shake'),
            items: [
              { svg: figAcross, alt: q('Hướng rung vuông góc với hướng sóng đi.', 'Shaking is at right angles to the wave’s path.'), text: q('**Sóng ngang**: rung vuông góc với hướng truyền, như sóng trên dây. Các phần phải níu nhau, nên khó đi trong lỏng, khí.', '**Transverse**: shaking at right angles to travel, as on a rope. Its parts must hold on to each other, so fluids rarely carry it.') },
              { svg: figAlong, alt: q('Hướng rung trùng hướng sóng đi, có chỗ nén chỗ giãn.', 'Shaking is along the wave’s path, with squeezed and stretched parts.'), text: q('**Sóng dọc**: rung cùng phương truyền, chỗ nén chỗ giãn, như âm thanh. Rắn, lỏng, khí đều truyền được.', '**Longitudinal**: shaking along the path, squeezing and stretching, like sound. Solids, liquids and gases all carry it.') },
              { svg: figSpread, alt: q('Âm từ loa trải rộng; xa gấp đôi thì còn một phần tư.', 'Sound spreads from a speaker; twice as far, a quarter as strong.'), text: q('Âm toả ra mọi phía nên loãng dần. **Cường độ** là năng lượng qua mỗi mét vuông trong mỗi giây.', 'Sound spreads every way and thins out. **Intensity** is the energy through each square metre each second.') }
            ]
          },
          { type: 'check', question: mc('p11wa-c2', 'explain',
            q('Đứng xa loa gấp đôi, cường độ âm không giảm hai lần mà giảm bốn lần. Vì sao?', 'Stand twice as far from a speaker and the sound intensity drops not by two but by four. Why?'),
            [
              [q('Vì gió đã thổi bớt âm đi mất', 'Because wind blows some of it away'), q('Trong phòng lặng gió có còn giảm vậy không?', 'Would it still drop in a windless hall?')],
              [q('Vì âm chạy chậm dần khi ra xa', 'Because sound slows down as it goes'), q('Tốc độ âm do không khí quyết định. Không khí có đổi không?', 'Air sets the speed of sound. Does the air change?')],
              [q('Vì nó trải ra rộng gấp bốn', 'Because it covers four times the area'), q('Mặt cầu có diện tích 4πr²: r gấp đôi, diện tích gấp bốn.', 'A sphere has area 4πr²: double r, four times the area.'), true],
              [q('Vì tai ở xa nghe kém hơn', 'Because ears far away hear less well'), q('Máy đo thay cho tai thì số có giảm không?', 'Would a meter in place of an ear show a drop?')]
            ],
            q('Ánh sáng đèn, sóng wifi, hơi ấm bếp lửa toả đều ra mọi phía cũng yếu đi theo cách này.', 'Lamp light, wifi and the warmth of a fire weaken in the same way as they spread.'),
            { svg: figC2, alt: q('Năng lượng qua một ô ở khoảng cách r trải lên ô lớn hơn ở 2r.', 'Energy through a patch at r spreads over a larger patch at 2r.') }) },
          {
            type: 'chain',
            title: q('Loại sóng không cần gì để rung', 'Waves that need nothing to shake'),
            items: [
              { svg: figEm, alt: q('Ánh sáng từ Mặt Trời qua chân không tới Trái Đất.', 'Light goes from the Sun through empty space to Earth.'), text: q('**Sóng điện từ** đi được cả trong chân không, nhanh 300 000 km mỗi giây. Thứ rung là điện trường và từ trường.', '**Electromagnetic waves** cross even empty space, at 300,000 km a second. What shakes is the electric and magnetic fields.') },
              { svg: figScale, alt: q('Từ sóng đài đến ánh sáng đến tia X, bước sóng ngắn dần.', 'From radio to light to X-rays, the wavelength gets shorter.'), text: q('Sóng đài, wifi, hồng ngoại, ánh sáng, tia X đều là một thứ, chỉ khác bước sóng. Bước càng ngắn, tần số càng cao.', 'Radio, wifi, infrared, light and X-rays are one kind of thing with different wavelengths. Shorter waves have higher frequency.') }
            ]
          },
          { type: 'callout', kind: 'tip', text: q('Sóng sang môi trường khác thì tốc độ và bước sóng đổi, còn tần số giữ nguyên: nguồn rung bao nhiêu, nó rung bấy nhiêu.', 'In a new medium a wave changes speed and wavelength but keeps its frequency: it shakes just as often as its source.') }
        ]
      },
      summary: {
        figure: { svg: figSummary, alt: q('Sóng ngang có bước sóng λ, công thức v = λf, sóng dọc nén và giãn.', 'A transverse wave with wavelength λ, v = λf, and a longitudinal wave.') },
        keyPoints: [
          { svg: figStay, alt: q('Vật ở lại.', 'Things stay.'), text: q('Sóng chở năng lượng, không chở vật.', 'Waves carry energy, not things.') },
          { svg: figLambda, alt: q('Bước sóng.', 'Wavelength.'), text: q('Tốc độ sóng: v = λf.', 'Wave speed: v = λf.') },
          { svg: figAlong, alt: q('Sóng dọc.', 'Longitudinal wave.'), text: q('Ngang: rung vuông góc. Dọc: rung cùng phương.', 'Transverse shakes across, longitudinal along.') }
        ],
        links: [
          { lesson: 'p11-oscillation', note: q('Mỗi điểm trên sóng là một dao động điều hoà.', 'Every point on a wave is a simple harmonic motion.') },
          { lesson: 'p11-resonance', note: q('Sóng âm lay cái ly đúng nhịp thì ly vỡ.', 'Sound waves that shake a glass at its own beat can break it.') }
        ]
      },
      practice: {
        questions: [
          mc('p11wa-p1', 'find-error',
            q('Trong phim, một trạm vũ trụ nổ tung và phi hành đoàn tàu bên cạnh nghe tiếng ầm rất to. Phim sai ở đâu?', 'In a film a space station blows up, and the crew of a nearby ship hears a huge bang. What did the film get wrong?'),
            [
              [q('Tiếng nổ ngoài vũ trụ nhỏ hơn vì trời lạnh', 'Bangs in space are softer because it is cold'), q('Mùa đông trên Trái Đất có còn nghe tiếng pháo không?', 'Can you still hear fireworks in winter on Earth?')],
              [q('Tiếng nổ phải tới trước ánh sáng', 'The bang should come before the flash'), q('Trong cơn giông, con thấy chớp hay nghe sấm trước?', 'In a storm, do you see lightning or hear thunder first?')],
              [q('Trạm vũ trụ không thể nổ, vì ngoài đó không có gì cháy', 'A station cannot explode, as nothing burns out there'), q('Trạm có mang theo oxygen và nhiên liệu không?', 'Does a station carry oxygen and fuel?')],
              [q('Giữa hai tàu không có không khí để truyền âm', 'There is no air between the ships to carry sound'), q('Âm cần vật chất để nén và giãn. Ánh sáng thì không.', 'Sound needs matter to squeeze and stretch. Light does not.'), true]
            ],
            q('Phi hành gia đi bộ ngoài tàu nói chuyện qua sóng vô tuyến, dù chỉ cách nhau một mét.', 'Astronauts on a spacewalk talk by radio even when they are a metre apart.'),
            { svg: figP1, alt: q('Vụ nổ và con tàu bên cạnh trên nền trời đen.', 'An explosion and a ship nearby against black space.') }),
          mc('p11wa-p2', 'what-if',
            q('Một nốt nhạc đi từ không khí xuống nước hồ. Trong nước, âm chạy nhanh gấp khoảng bốn lần. Bước sóng của nốt ấy thế nào?', 'A musical note goes from the air into a lake. In water sound runs about four times faster. What happens to the note’s wavelength?'),
            [
              [q('Ngắn đi bốn lần', 'It is four times shorter'), q('Chạy nhanh hơn thì trong một chu kì đi được xa hơn hay gần hơn?', 'Running faster, does it go further or less far in one period?')],
              [q('Không đổi, vì vẫn nốt ấy', 'No change, since it is the same note'), q('Nốt nhạc do tần số hay do bước sóng quyết định?', 'Is a note set by its frequency or its wavelength?')],
              [q('Dài ra gấp bốn lần', 'It becomes four times longer'), q('Tần số giữ nguyên, nên λ = v/f lớn theo v.', 'Frequency is unchanged, so λ = v/f grows with v.'), true],
              [q('Không còn, vì âm không vào nước được', 'None is left, as sound cannot enter water'), q('Lặn dưới hồ, con có nghe tiếng máy thuyền không?', 'Diving in a lake, can you hear a boat engine?')]
            ],
            q('Thật ra phần lớn âm dội lại ở mặt nước, nên người trên bờ gọi, người lặn nghe rất nhỏ.', 'Most sound in fact bounces off the surface, so a diver barely hears someone calling from the bank.'),
            { svg: figP2, alt: q('Trong không khí tốc độ v, trong nước 4v, tần số f như nhau.', 'Speed v in air and 4v in water, with the same frequency f.') }),
          mc('p11wa-p3', 'explain',
            q('Động đất phát ra cả sóng dọc lẫn sóng ngang. Ở phía bên kia Trái Đất, máy đo chỉ nhận được sóng dọc. Vì sao người ta kết luận lõi ngoài là chất lỏng?', 'Earthquakes send out both longitudinal and transverse waves. On the far side of Earth, only longitudinal ones arrive. Why does this show the outer core is liquid?'),
            [
              [q('Vì sóng dọc làm tan chảy đá trên đường đi', 'Because longitudinal waves melt the rock they cross'), q('Sóng yếu vậy mà làm chảy được cả lõi Trái Đất sao?', 'Could such weak waves melt the core?')],
              [q('Vì sóng ngang không đi qua chất lỏng được', 'Because transverse waves cannot cross liquid'), q('Chất lỏng không níu nhau theo chiều ngang nên sóng ấy tắt.', 'Liquid does not hold on sideways, so that wave dies.'), true],
              [q('Vì sóng ngang chạy quá nhanh, máy không kịp ghi', 'Because transverse waves are too fast to record'), q('Trong đá, sóng ngang tới trước hay tới sau?', 'In rock, do transverse waves come first or later?')],
              [q('Vì ở đó có biển', 'Because there is sea over there'), q('Máy đo đặt trên đất liền phía bên kia thì sao?', 'What about recorders on land over there?')]
            ],
            q('Chưa ai khoan tới lõi Trái Đất. Mọi điều ta biết về nó đến từ những con sóng này.', 'Nobody has drilled to the core. What we know of it comes largely from such waves.'),
            { svg: figP3, alt: q('Sóng dọc đi xuyên Trái Đất, sóng ngang bị chặn ở lõi.', 'Longitudinal waves pass through the Earth; transverse ones stop at the core.') }),
          {
            id: 'p11wa-p4', type: 'numeric', kind: 'compute',
            prompt: q('Phao ngoài biển nhô lên 5 lần trong 20 giây. Hai đỉnh sóng liền nhau cách nhau 24 m. Sóng chạy bao nhiêu mét mỗi giây?', 'A buoy at sea rises 5 times in 20 seconds. Neighbouring crests are 24 m apart. How many metres a second does the wave run?'),
            figure: { svg: figP4, alt: q('Phao trên sóng, hai đỉnh cách nhau 24 m, 20 giây.', 'A buoy on waves, crests 24 m apart, 20 seconds.') },
            answer: 6, tolerance: 0, unit: q('m/s', 'm/s'),
            commonErrors: [
              { value: 96, feedback: q('Con nhân bước sóng với chu kì. Mỗi chu kì sóng mới đi được một bước.', 'You multiplied by the period. In each period it advances just one wavelength.') },
              { value: 120, feedback: q('5 là số lần trong cả 20 giây, không phải trong một giây.', '5 is the count over all 20 seconds, not over one second.') }
            ],
            wrongFeedback: q('Tìm xem một lần nhô mất mấy giây. Trong lúc ấy sóng tiến một bước sóng.', 'Find how long one rise takes. In that time the wave advances one wavelength.'),
            hint: q('Chu kì là 20 : 5 = 4 giây.', 'The period is 20 ÷ 5 = 4 seconds.'),
            explain: q('v = λ/T = 24 : 4 = 6 m/s, bằng người chạy khá nhanh.', 'v = λ/T = 24 ÷ 4 = 6 m/s, as fast as a good runner.')
          },
          {
            id: 'p11wa-p5', type: 'order', kind: 'predict',
            prompt: q('Bốn sóng cùng chạy trên một loại dây, tốc độ như nhau. Hình chụp cùng một độ dài dây. Xếp từ tần số thấp đến cao.', 'Four waves run on the same kind of rope at the same speed. Each picture shows the same length. Order them from low to high frequency.'),
            figure: { svg: figP5, alt: q('A có 4 bước sóng, B có một rưỡi, C có 6, D có hai rưỡi.', 'A shows 4 wavelengths, B one and a half, C 6, D two and a half.') },
            items: [
              { text: q('Sóng B', 'Wave B') },
              { text: q('Sóng D', 'Wave D') },
              { text: q('Sóng A', 'Wave A') },
              { text: q('Sóng C', 'Wave C') }
            ],
            wrongFeedback: q('Cùng tốc độ: sóng thưa hay sóng sít đi qua trước mặt nhiều lần hơn?', 'At the same speed, do wide or close waves pass you more often?'),
            hint: q('Đếm số đỉnh trong mỗi hình.', 'Count the crests in each picture.'),
            explain: q('v không đổi nên f = v/λ: bước sóng càng ngắn, tần số càng cao.', 'v is fixed, so f = v/λ: the shorter the wave, the higher the frequency.')
          },
          mc('p11wa-p6', 'compute',
            q('Thấy chớp rồi 2 giây sau mới nghe sấm. Âm chạy 340 m mỗi giây, còn ánh sáng coi như tới ngay. Sét đánh cách bao xa?', 'You see lightning, and thunder comes 2 seconds later. Sound runs 340 m a second; light arrives at once. How far away was the strike?'),
            [
              [q('680 m', '680 m'), q('Mỗi giây chờ là thêm 340 m.', 'Each second of waiting adds 340 m.'), true],
              [q('170 m', '170 m'), q('Chờ lâu hơn thì sét ở gần hơn hay xa hơn?', 'Does a longer wait mean nearer or further?')],
              [q('342 m', '342 m'), q('Mét cộng với giây được gì?', 'What do metres plus seconds make?')],
              [q('340 m', '340 m'), q('Đó là quãng đường âm đi trong một giây.', 'That is how far sound goes in one second.')]
            ],
            q('Nghe sấm là sét đã đủ gần để đánh tới chỗ con. Vào nhà ngay và chờ 30 phút sau tiếng sấm cuối.', 'If you can hear thunder, lightning is close enough to reach you. Go indoors and wait 30 minutes after the last clap.'),
            { svg: figP6, alt: q('Tia chớp, âm toả ra, người nghe sau 2 giây.', 'A flash, sound spreading, a listener 2 seconds later.') })
        ]
      },
      apply: {
        intro: q('Lò vi sóng, dây thừng, còi báo động đất: ở đâu có rung lan đi, ở đó có sóng.', 'Microwaves, ropes, earthquake alarms: wherever shaking spreads, there is a wave.'),
        questions: [
          mc('p11wa-a1', 'real-world',
            q('Cửa lò vi sóng có tấm lưới lỗ nhỏ như đầu kim. Vi sóng dài cỡ gang tay không lọt qua, ánh sáng thì lọt. Lưới nhà Hoa bị thủng một mảng lớn. Nên làm gì?', 'A microwave oven door has a mesh with pinhead holes. Its hand-long waves cannot get out, but light can. Hoa’s mesh has a big tear. What should they do?'),
            [
              [q('Ngừng dùng ngay và đem đi sửa', 'Stop using it and have it repaired'), q('Lỗ lớn so với bước sóng thì sóng lọt ra, có thể gây bỏng.', 'Through a hole that is large next to the wavelength, waves leak and can burn.'), true],
              [q('Cứ dùng, vì vẫn nhìn thấy bên trong', 'Keep using it, since you can still see inside'), q('Nhìn thấy là nhờ ánh sáng. Vi sóng có cùng bước sóng không?', 'You see by light. Do microwaves have the same wavelength?')],
              [q('Dán băng keo trong lên chỗ thủng', 'Put clear tape over the tear'), q('Vi sóng có đi xuyên qua nhựa và thuỷ tinh không?', 'Do microwaves pass through plastic and glass?')],
              [q('Đứng xa một chút rồi dùng', 'Use it but stand a bit further off'), q('Người khác trong nhà có nhớ đứng xa không?', 'Will everyone else at home remember to?')]
            ],
            q('Hộp kim loại kín bốn phía giữ sóng ở bên trong, nên điện thoại trong thang máy hay mất sóng.', 'A closed metal box keeps waves on one side. That is why phones often lose signal in a lift.'),
            { svg: figA1, alt: q('Lò vi sóng có lưới ở cửa; sóng dài và sóng ngắn bên cạnh.', 'A microwave oven with a mesh door; a long wave and a short wave beside it.') }),
          mc('p11wa-a2', 'connect',
            q('Con lắc đu đưa một mình. Trên sợi dây đang có sóng, hàng nghìn điểm cùng chuyển động. Hai chuyện này liên quan thế nào?', 'A pendulum swings alone. On a rope carrying a wave, thousands of points move at once. How are the two related?'),
            [
              [q('Không liên quan, vì dây thì dài còn con lắc thì ngắn', 'They are not, as ropes are long and pendulums short'), q('Dài ngắn có đổi kiểu chuyển động của một điểm không?', 'Does length change how a single point moves?')],
              [q('Điểm trên dây chạy theo sóng tới cuối dây', 'Points on the rope run with the wave to its end'), q('Buộc ruy băng vào dây, ruy băng có chạy đi không?', 'Tie a ribbon to the rope. Does it run away?')],
              [q('Con lắc cũng là sóng đang chạy', 'The pendulum is a running wave too'), q('Dao động của con lắc có lan sang chỗ khác không?', 'Does the pendulum’s shaking spread elsewhere?')],
              [q('Từng điểm dao động như con lắc, chỉ lệch nhịp nhau', 'Each point swings like a pendulum, only out of step'), q('Điểm sau trễ hơn điểm trước, nên có hình lượn sóng.', 'Each lags the one before, hence the wavy shape.'), true]
            ],
            q('Hai điểm cách nhau đúng một bước sóng thì lại cùng nhịp với nhau.', 'Two points exactly one wavelength apart are in step again.'),
            { svg: figA2, alt: q('Con lắc và hai điểm trên sợi dây có sóng.', 'A pendulum, and two points on a rope with a wave.') }),
          {
            id: 'p11wa-a3', type: 'open', kind: 'explain',
            prompt: q('Ở Nhật, điện thoại reo báo động đất vài giây trước khi mặt đất rung mạnh. Con giải thích vì sao báo trước được.', 'In Japan, phones ring an earthquake alarm a few seconds before the strong shaking. Explain how a warning is possible.'),
            figure: { svg: figA3, alt: q('Tâm chấn, sóng dọc chạy trước, sóng ngang chạy sau, điện thoại báo.', 'The quake, longitudinal waves ahead, transverse ones behind, a phone alarm.') },
            points: [
              q('Sóng dọc chạy nhanh hơn, tới trước và rung nhẹ.', 'Longitudinal waves are faster, come first and shake gently.'),
              q('Sóng ngang chậm hơn, tới sau và phá mạnh hơn.', 'Transverse waves are slower, come later and do more harm.'),
              q('Tín hiệu báo đi bằng sóng điện từ, nhanh hơn cả hai rất nhiều.', 'The alarm travels by electromagnetic waves, far faster than both.')
            ],
            model: q('Động đất phát ra hai loại sóng. Sóng dọc nhanh hơn, tới trạm đo gần tâm chấn trước mà chỉ rung nhẹ. Máy bắt được nó thì gửi tin ngay bằng sóng điện từ, gần như tức thì. Sóng ngang mạnh hơn chạy chậm, nên người ở xa có vài giây để chui xuống bàn.', 'An earthquake sends out two kinds of waves. Longitudinal ones are faster and reach stations near the quake first, shaking gently. Machines detect them and send a message by electromagnetic waves, almost at once. The stronger transverse waves are slower, so people further away get a few seconds to duck under a table.'),
            explain: q('Càng xa tâm chấn thì càng có nhiều giây. Ở ngay trên tâm chấn thì gần như không kịp báo.', 'The further from the quake, the more seconds you get. Right above it there is almost no time.')
          }
        ],
        mission: q('Buộc ruy băng vào giữa một sợi dây dài. Một người giữ đầu dây, con lắc mạnh đầu kia một cái. Cái bướu chạy đi đâu, còn ruy băng đi đâu?', 'Tie a ribbon to the middle of a long rope. Someone holds one end; flick the other end once. Where does the hump go, and where does the ribbon go?')
      },
      review: {
        cards: [
          { id: 'p11wa-r1', front: q('Sóng mang theo gì, để lại gì?', 'What does a wave carry, and what does it leave?'), back: q('Mang năng lượng đi, để vật chất ở lại chỗ cũ.', 'It carries energy and leaves matter in place.') },
          { id: 'p11wa-r2', front: q('Bước sóng là gì?', 'What is wavelength?'), back: q('Quãng đường sóng đi trong một chu kì, bằng khoảng cách hai đỉnh liền nhau.', 'How far a wave goes in one period: the gap between neighbouring crests.') },
          { id: 'p11wa-r3', front: q('Công thức nối tốc độ, bước sóng, tần số?', 'What links speed, wavelength and frequency?'), back: q('v = λf, cũng là λ/T.', 'v = λf, which is also λ/T.') },
          { id: 'p11wa-r4', front: q('Phân biệt sóng ngang và sóng dọc.', 'Tell transverse from longitudinal waves.'), back: q('Ngang: rung vuông góc với hướng truyền. Dọc: rung cùng phương truyền.', 'Transverse: shaking across the path. Longitudinal: shaking along it.') },
          { id: 'p11wa-r5', front: q('Sóng nào đi được trong chân không?', 'Which waves cross empty space?'), back: q('Sóng điện từ: sóng đài, ánh sáng, tia X.', 'Electromagnetic waves: radio, light, X-rays.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
