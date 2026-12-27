/* Lesson: p10-acceleration — Gia tốc và chuyển động thẳng biến đổi đều: gia tốc, dấu của gia tốc, đồ thị vận tốc – thời gian, quãng đường phanh (Vật lí 10, Chương II, Bài 8–9). */
/* Kiến thức chuẩn của chương trình Vật lí 10; mọi số liệu, tên người, tình huống là giả sử, tự đặt. Không chép câu chữ hay bài tập của sách.
 * Không dùng câu sinh theo tham số (hình phải vẽ theo từng tình huống). Không dùng PhET. Đồ thị vẽ từ số liệu, test đo lại từ SVG.
 * Video: tên và link lấy từ kết quả tìm kiếm YouTube ngày 2026-12-27, chưa ai xem hết. */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card, D = KL.widgets['p10-acceleration/graph-lab'].model.draw;
  var path = D.path, dot = D.dot, axes = D.axes, line = D.line;
  var INK = '#0f172a', RED = '#dc2626', BLUE = '#1d4ed8', GREEN = '#15803d', ORANGE = '#b45309', GREY = '#94a3b8', PINK = '#fecaca';
  function nb(s) { return s.replace(/(\d) (km\/h|m\/s|km|m|s|giây|seconds?)(?![a-zà-ỹ\/])/g, '$1\u00a0$2'); }
  function q(vi, en) { return { vi: nb(vi), en: nb(en) }; }
  function lab(x, y, vi, en, fill, anchor) { return S.t(x, y, nb(vi), nb(en), { size: 22, weight: 700, fill: fill || INK, anchor: anchor }); }
  function same(x, y, s, fill, size) { return S.t(x, y, nb(s), nb(s), { size: size || 22, weight: 800, fill: fill || INK }); }
  function go(x1, y1, x2, y2, c, w) { return S.arrow(x1, y1, x2, y2, c || BLUE, w || 6); }
  function person(x, y, c) { return dot(x, y - 40, 8, '#f2c79b') + path('M' + x + ',' + (y - 30) + ' V' + (y - 14), c, 10, ' stroke-linecap="round"') + path('M' + (x - 6) + ',' + y + ' L' + x + ',' + (y - 13) + ' L' + (x + 6) + ',' + y, INK, 4, ' stroke-linejoin="round"'); }
  /** A car 76 px wide seen from the side, front on the right; (x, y): middle of the car on the road. */
  function car(x, y, c) { return '<path d="M' + (x - 38) + ',' + (y - 8) + ' V' + (y - 24) + ' H' + (x - 24) + ' L' + (x - 14) + ',' + (y - 40) + ' H' + (x + 12) + ' L' + (x + 24) + ',' + (y - 24) + ' H' + (x + 38) + ' V' + (y - 8) + ' Z" fill="' + (c || '#fca5a5') + '" stroke="' + INK + '" stroke-width="2.5" stroke-linejoin="round"/>' + dot(x - 20, y - 7, 7, '#475569') + dot(x + 20, y - 7, 7, '#475569'); }
  function ground(y) { return path('M12,' + y + ' H388', GREY, 3); }

  var figHook = card('<rect x="40" y="34" width="320" height="140" rx="18" fill="#fef3c7" stroke="' + INK + '" stroke-width="3"/>' + [64, 134, 276].map(function (x) { return '<rect x="' + x + '" y="52" width="58" height="48" rx="6" fill="#bae6fd"/>'; }).join('') + path('M218,40 V104', INK, 3) + dot(218, 108, 6, '#fff') + path('M203,132 L217,112', '#f2c79b', 5, ' stroke-linecap="round"') + person(200, 166, '#7c3aed') + dot(104, 180, 15, '#64748b') + dot(296, 180, 15, '#64748b') + ground(196), 218);

  /* learning part 1: the change each second; 14 px for 1 m/s */
  var figEach = card([0, 1, 2, 3].map(function (i) {
    var y = 36 + 44 * i, v = 3 * i;
    return same(36, y + 8, i + ' s') + (v ? go(80, y, 80 + 14 * v, y, BLUE) : dot(80, y, 6, BLUE)) + same(80 + 14 * v + (v ? 44 : 56), y + 8, v + ' m/s', BLUE) + (i ? same(330, y - 14, '+3 m/s', RED) : '');
  }).join(''), 196);
  var figRule = card(same(74, 104, 'a =', RED, 34) + path('M116,94 H330', INK, 4) + lab(222, 64, 'độ đổi vận tốc', 'velocity change') + lab(222, 136, 'thời gian đổi', 'time it took') + same(200, 200, 'a = (v − v₀) : t', RED, 28), 228);
  function pair(y, a, vi, en, color, dir) { return car(90, y, color) + go(dir > 0 ? 140 : 210, y - 24, dir > 0 ? 210 : 140, y - 24, BLUE) + go(a > 0 ? 250 : 320, y - 24, a > 0 ? 320 : 250, y - 24, RED) + lab(230, y + 28, vi, en); }
  var figSame = card(same(175, 34, 'v', BLUE, 26) + same(285, 34, 'a', RED, 26) + pair(90, 1, 'tiến, nhanh dần', 'forward, faster', '#bbf7d0', 1) + ground(90) + pair(190, -1, 'lùi, nhanh dần', 'backward, faster', '#fca5a5', -1) + ground(190), 254);
  var figOpp = card(same(175, 34, 'v', BLUE, 26) + same(285, 34, 'a', RED, 26) + pair(90, -1, 'tiến, chậm dần', 'forward, slower', '#bbf7d0', 1) + ground(90) + pair(190, 1, 'lùi, chậm dần', 'backward, slower', '#fca5a5', -1) + ground(190), 254);

  /* learning part 2: velocity-time graphs */
  function box(more) { var g = { x0: 50, y0: 196, kx: 43, ky: 15, tm: 6, lo: 0, hi: 10, vs: [2, 4, 6, 8, 10], ts: [1, 2, 3, 4, 5, 6], ty: 222, top: 26 }; for (var k in more || {}) g[k] = more[k]; return g; }
  var G = box();
  var figLineUp = card(axes(G) + line(G, [[0, 3], [6, 9]]) + path('M93,136 H136 V121', RED, 4) + same(157.5, 158, '+1', RED), 236);
  var figSteep = card(axes(G) + line(G, [[0, 0], [2, 10]], RED) + line(G, [[0, 0], [6, 6]], BLUE) + line(G, [[0, 9], [6, 9]], GREEN), 236);
  var figRect = card(axes(box({ grid: false })) + line(G, [[0, 4], [6, 4]], BLUE, PINK) + same(180, 188, '4 × 6', RED), 236);
  var figSlices = card(axes(G) + [0, 1, 2, 3, 4, 5].map(function (i) { return '<rect class="slice" x="' + (50 + 43 * i) + '" y="' + (196 - 15 * (2.5 + i)) + '" width="43" height="' + 15 * (2.5 + i) + '" fill="' + PINK + '" stroke="' + RED + '" stroke-width="2"/>'; }).join('') + line(G, [[0, 2], [6, 8]]), 236);

  /* learning part 3: braking; 7 px for 1 m/s, 40 px for 1 s: twice the speed makes a triangle twice as wide and twice as high */
  var figMean = card(axes(box({ grid: false, vs: [8] })) + line(G, [[0, 8], [4, 0]], BLUE, PINK) + path('M50,136 H222', ORANGE, 4, ' stroke-dasharray="9 7"') + lab(302, 132, 'trung bình', 'average', ORANGE), 236);
  function tri(x, y, k, n) {
    var s = '', w = 50, h = 60;
    for (var r = 0; r < k; r++) for (var i = 0; i < 2 * (k - 1 - r) + 1; i++) {
      var up = i % 2 === 0, x0 = x + Math.floor(i / 2) * w, yb = y - r * h;
      s += '<path class="' + n + '" d="' + (up ? 'M' + x0 + ',' + yb + ' V' + (yb - h) + ' L' + (x0 + w) + ',' + yb + ' Z' : 'M' + (x0 + w) + ',' + yb + ' V' + (yb - h) + ' H' + x0 + ' Z') + '" fill="' + PINK + '" stroke="' + RED + '" stroke-width="2.5" stroke-linejoin="round"/>';
    }
    return s;
  }
  var figSquare = card(tri(60, 170, 1, 'one') + tri(230, 170, 2, 'two') + same(85, 200, 'v', BLUE, 26) + same(280, 200, '2v', BLUE, 26) + lab(85, 80, '1 phần', '1 part', RED) + lab(330, 76, '4 phần', '4 parts', RED), 220);

  /* questions */
  function rows(list) { return card(list.map(function (r, i) { var y = 34 + 62 * i; return lab(20, y + 7, r[0], r[1], INK, 'start') + same(302, y + 7, r[2], BLUE) + (i ? path('M16,' + (y - 27) + ' H384', '#cbd5e1', 2) : ''); }).join(''), 34 + 62 * list.length - 20); }
  var figC1 = rows([['máy bay, 9 s', 'plane, 9 s', '250 → 250 m/s'], ['xe đạp, 2 s', 'bicycle, 2 s', '0 → 4 m/s'], ['ô tô, 4 s', 'car, 4 s', '20 → 22 m/s'], ['tàu hoả, 10 s', 'train, 10 s', '0 → 15 m/s']]);
  var figC2 = card(axes(G) + line(G, [[0, 5], [6, 5]], BLUE) + line(G, [[0, 0], [6, 10]], ORANGE) + dot(179, 121, 7, '#fff', RED) + same(71.5, 99, 'A', BLUE) + same(114.5, 189, 'B', ORANGE), 236);
  function lift(x, y, d) { return '<rect x="' + (x - 26) + '" y="' + (y - 32) + '" width="52" height="64" rx="6" fill="#e0e7ff" stroke="' + INK + '" stroke-width="3"/>' + go(x, y - d * 20, x, y + d * 20, BLUE); }
  var figP1 = card(path('M200,12 V214', '#cbd5e1', 2) + path('M60,20 V206 M140,20 V206 M260,20 V206 M340,20 V206', GREY, 3) + lift(100, 174, -1) + lift(100, 62, -1) + lift(300, 62, 1) + lift(300, 174, 1) + go(24, 150, 24, 66, GREEN) + same(24, 48, '+', GREEN, 30) + same(168, 182, '1') + same(168, 70, '2') + same(368, 70, '3') + same(368, 182, '4'), 228);
  var figP3 = card(dot(70, 90, 22, '#fff') + go(104, 90, 190, 90, BLUE) + same(140, 66, '12 m/s', BLUE) + path('M250,60 Q222,90 250,120 H290 V60 Z', INK, 2.5, '').replace('fill="none"', 'fill="#fcd34d"') + path('M290,90 H384', '#f2c79b', 16, ' stroke-linecap="round"') + go(256, 160, 372, 160, ORANGE) + lab(314, 196, 'kéo về sau', 'pull back', ORANGE), 232);
  var METRO = { x0: 50, y0: 176, kx: 4.3, ky: 8, tm: 60, dt: 10, lo: 0, hi: 15, vs: [5, 10, 15], ts: [10, 20, 30, 40, 50, 60], ty: 207, top: 28 };
  var figP4 = card(axes(METRO) + line(METRO, [[0, 0], [10, 15], [40, 15], [60, 0]], BLUE), 224);
  var EIGHT = box({ kx: 32, tm: 8, ts: [2, 4, 6, 8], dt: 2 });
  var figP5 = card(axes(EIGHT) + line(EIGHT, [[0, 0], [2, 8], [4, 8], [6, 4], [8, 0]], BLUE) + same(94, 189, 'A') + same(146, 189, 'B') + same(210, 189, 'C') + same(261, 189, 'D'), 236);
  var figP6 = card('<rect x="16" y="150" width="368" height="40" fill="#64748b"/>' + path('M30,170 H372', '#fff', 4, ' stroke-dasharray="22 16"') + '<path d="M60,130 L70,96 H84 L96,116 H168 Q190,118 194,128 Q190,138 168,138 H76 Z" fill="#e0e7ff" stroke="' + INK + '" stroke-width="2.5" stroke-linejoin="round"/><path d="M116,128 H146 L112,146 H100 Z" fill="#a5b4fc" stroke="' + INK + '" stroke-width="2"/>' + go(214, 126, 340, 126, BLUE) + same(280, 100, '80 m/s', BLUE) + same(200, 222, '?', RED, 32), 238);
  var figA1 = card('<rect x="20" y="40" width="360" height="126" rx="18" fill="#dcfce7" stroke="' + INK + '" stroke-width="3"/>' + path('M40,64 H360', INK, 3) + [110, 180, 290].map(function (x) { return path('M' + x + ',64 V84', INK, 3) + dot(x, 90, 6, '#fff') + person(x, 158, '#0d9488'); }).join('') + dot(90, 172, 12, '#64748b') + dot(310, 172, 12, '#64748b') + ground(186) + same(130, 218, '15 m/s', BLUE) + go(190, 210, 260, 210, BLUE), 236);
  var figA2 = card(car(70, 130, '#fde68a') + ground(130) + '<path d="M334,130 V108 H322 V92 H336 L342,102 H368 V130 H360 V114 H342 V130 Z" fill="#d6a46c" stroke="' + INK + '" stroke-width="2.5" stroke-linejoin="round"/>' + path('M108,156 H322 M108,146 V166 M322,146 V166', INK, 3) + same(215, 188, '35 m') + same(80, 66, '15 m/s', BLUE) + go(118, 104, 196, 104, BLUE), 206);
  var figA3 = card(path('M40,190 H360', GREY, 3) + [[110, '60'], [290, '40']].map(function (p) { return path('M' + p[0] + ',130 V190', GREY, 8) + '<circle cx="' + p[0] + '" cy="84" r="46" fill="#fff" stroke="' + RED + '" stroke-width="11"/>' + same(p[0], 97, p[1], INK, 38); }).join('') + go(176, 84, 224, 84, INK), 210);
  var figSummary = card(path('M200,14 V186', '#cbd5e1', 2) + lab(100, 38, 'độ dốc', 'steepness', RED) + lab(300, 38, 'diện tích', 'area', RED) + path('M36,60 V170 H172', INK, 3) + path('M36,150 L160,76', BLUE, 5) + path('M98,113 H160 V76', RED, 3, ' stroke-dasharray="6 5"') + '<path d="M236,150 L360,76 V170 H236 Z" fill="' + PINK + '"/>' + path('M236,60 V170 H372', INK, 3) + path('M236,150 L360,76', BLUE, 5) + lab(100, 212, 'gia tốc', 'acceleration') + lab(296, 212, 'độ dịch chuyển', 'displacement'), 246);

  var altEach = q('Bốn dòng 0, 1, 2, 3 s. Mũi tên vận tốc dài thêm 3 m/s sau mỗi giây.', 'Four rows for 0, 1, 2 and 3 s. The velocity arrow grows by 3 m/s each second.');
  var altOpp = q('Xe tiến chậm dần: v sang phải, a sang trái. Xe lùi chậm dần: v sang trái, a sang phải.', 'Going forward and slowing: v right, a left. Going backward and slowing: v left, a right.');
  var altSlices = q('Dưới đường dốc là các cột hẹp đứng sát nhau, cột sau cao hơn cột trước.', 'Under the sloping line stand narrow bars side by side, each taller than the one before.');
  var altSquare = q('Tam giác nhỏ là 1 phần. Tam giác rộng gấp đôi, cao gấp đôi gồm 4 phần như thế.', 'The small triangle is 1 part. The one twice as wide and twice as high holds 4 such parts.');


  function mc(id, kind, prompt, options, explain, figure) {   // options: [text, feedback, true for the right one]
    var o = { id: id, type: 'mcq', kind: kind, prompt: prompt, options: options.map(function (x) { var r = { text: x[0], feedback: x[1] }; if (x[2]) r.correct = true; return r; }), explain: explain };
    if (figure) o.figure = figure;
    return o;
  }

  KL.registerLesson({
    id: 'p10-acceleration',
    version: 1,
    minutes: 40,
    summary: q('Con tính xem vận tốc đổi bao nhiêu mỗi giây, đọc quãng đường từ đồ thị, rồi xem vì sao chạy nhanh thêm một chút mà phanh dài thêm nhiều.', 'Work out how much a velocity changes each second, read distances from a graph, and see why a little more speed needs a lot more braking room.'),
    terms: [q('gia tốc', 'acceleration'), q('nhanh dần đều', 'speeding up uniformly'), q('chậm dần đều', 'slowing down uniformly'), q('đồ thị vận tốc – thời gian', 'velocity–time graph'), q('quãng đường phanh', 'braking distance')],
    videos: [
      { kind: 'video', lang: 'vi', source: 'OLM.VN', verified: '2026-12-27', title: q('Gia tốc, Vật lí lớp 10', 'Acceleration, grade 10 physics (Vietnamese)'), url: 'https://www.youtube.com/watch?v=vdxTRZ2encM' },
      { kind: 'video', lang: 'en', source: 'MisterJern', verified: '2026-12-27', title: q('Tìm độ dịch chuyển từ đồ thị v – t (tiếng Anh)', 'Motion 4: Find Displacement Using a v-t Graph'), url: 'https://www.youtube.com/watch?v=DuRqKkKUmCg' }
    ],
    steps: {
      hook: {
        scenario: q('Con đứng trên xe buýt, tay nắm vòng treo, mắt nhắm lại. Có lúc xe chạy đều 50 km/h trên đường phẳng. Có lúc xe vừa rời bến, mới được 5 km/h.', 'You stand on a bus, holding a strap, eyes closed. At one moment the bus runs steadily at 50 km/h on a smooth road. At another it is just leaving a stop, at only 5 km/h.'),
        prompt: q('Lúc nào người con bị giật mạnh hơn, phải nắm chặt vòng treo?', 'When are you jolted harder, so that you must grip the strap?'),
        figure: { svg: figHook, alt: q('Một người đứng trong xe buýt, tay nắm vòng treo.', 'A person standing in a bus, holding a strap.') },
        options: [
          { text: q('Lúc chạy đều 50 km/h', 'When running steadily at 50 km/h') },
          { text: q('Lúc vừa rời bến', 'When just leaving the stop') },
          { text: q('Hai lúc như nhau', 'Both moments feel the same') }
        ],
        answer: 1,
        reveal: q('Xe chạy đều thì con đứng yên như ở nhà, dù xe rất nhanh. Xe vừa lăn bánh thì con chúi về sau. Người con không nhận ra vận tốc lớn hay nhỏ, mà nhận ra lúc vận tốc đang đổi. Bài này đo xem nó đổi nhanh cỡ nào.', 'On a steady bus you stand as if at home, however fast it goes. When it pulls away you tip back. Your body does not notice a large velocity. It notices a velocity that is changing. This lesson measures how fast it changes.')
      },
      explore: {
        intro: q('Mọi con số ở đây là giả sử. Con đoán trước, hình kết quả hiện sau. Mỗi câu chỉ tính lần đoán đầu.', 'All numbers here are made up. Guess first, then the result is drawn. Only the first guess of each case counts.'),
        widget: 'p10-acceleration/graph-lab',
        tasks: [
          { id: 'p10ac-t1', auto: true, text: q('Mở Mỗi giây đổi bao nhiêu? Đoán đúng ngay lần đầu ở 4 câu.', 'Open How much each second? Get 4 cases right on the first guess.') },
          { id: 'p10ac-t2', auto: true, text: q('Mở Đồ thị kể đi bao xa? Đoán đúng ngay lần đầu ở 4 câu.', 'Open How far, says the graph? Get 4 cases right on the first guess.') },
          { id: 'p10ac-t3', auto: false, text: q('Tự trả lời rồi đánh dấu: phần được tô trên đồ thị cho con biết điều gì?', 'Answer for yourself, then tick: what does the shaded part of the graph tell you?') }
        ]
      },
      why: {
        blocks: [
          {
            type: 'chain',
            title: q('Vận tốc đổi nhanh cỡ nào', 'How fast the velocity changes'),
            items: [
              { svg: figEach, alt: altEach, text: q('Cứ qua một giây, vận tốc lại thêm đúng 3 m/s. Chuyển động như thế gọi là **nhanh dần đều**.', 'Every second the velocity gains exactly 3 m/s. Such a motion is **speeding up uniformly**.') },
              { svg: figRule, alt: q('Gia tốc a bằng độ đổi vận tốc chia cho thời gian đổi.', 'Acceleration a is the velocity change divided by the time it took.'), text: q('Lấy độ đổi vận tốc, sau trừ trước, chia cho thời gian. Đó là **gia tốc**, đơn vị m/s².', 'Take the velocity change, after minus before, and divide by the time. This is the **acceleration**, in m/s².') },
              { svg: figSame, alt: q('Xe tiến nhanh dần: v và a cùng sang phải. Xe lùi nhanh dần: v và a cùng sang trái.', 'Going forward and faster: v and a both right. Going backward and faster: v and a both left.'), text: q('Gia tốc cũng có hướng. Nó **cùng chiều** vận tốc thì vật nhanh dần, dù đang tiến hay lùi.', 'Acceleration has a direction too. When it points **the same way** as the velocity, the object speeds up, forward or backward.') },
              { svg: figOpp, alt: altOpp, text: q('Nó **ngược chiều** vận tốc thì vật chậm dần. Đạp phanh chính là tạo ra gia tốc ngược chiều.', 'When it points **the opposite way**, the object slows down. Braking makes an acceleration against the motion.') }
            ]
          },
          { type: 'callout', kind: 'myth', text: q('Gia tốc âm là chậm dần? Chưa chắc. Dấu trừ chỉ nói chiều. Phải so dấu của a với dấu của v.', 'Does a negative acceleration mean slowing down? Not always. The minus only tells the direction. Compare the signs of a and v.') },
          { type: 'check', question: mc('p10ac-c1', 'predict',
            q('Bảng ghi vận tốc lúc đầu, lúc sau và thời gian đổi của bốn vật. Vật nào có gia tốc lớn nhất?', 'The table gives the velocity before and after, and the time taken, for four things. Which has the largest acceleration?'), [
              [q('Máy bay', 'The plane'), q('Máy bay nhanh nhất bảng. Trong 9 giây ấy, vận tốc của nó đổi bao nhiêu?', 'The plane is the fastest. How much does its velocity change in those 9 seconds?')],
              [q('Xe đạp', 'The bicycle'), q('Mỗi giây thêm được 2 m/s, nhiều nhất bảng.', 'It gains 2 m/s each second, the most in the table.'), true],
              [q('Ô tô', 'The car'), q('Con chia độ đổi cho 4 giây xem mỗi giây thêm được bao nhiêu.', 'Divide the change by 4 seconds. How much is gained each second?')],
              [q('Tàu hoả', 'The train'), q('Tàu đổi nhiều nhất, nhưng mất bao lâu mới đổi được chừng ấy?', 'The train changes most, but how long does it take?')]
            ], q('Máy bay 0, xe đạp 4 : 2 = 2, ô tô 2 : 4 = 0,5, tàu hoả 15 : 10 = 1,5 m/s². Chạy nhanh không có nghĩa là gia tốc lớn.', 'Plane 0, bicycle 4 : 2 = 2, car 2 : 4 = 0.5, train 15 : 10 = 1.5 m/s². Being fast does not mean having a large acceleration.'),
            { svg: figC1, alt: q('Máy bay 250 lên 250 m/s trong 9 s. Xe đạp 0 lên 4 trong 2 s. Ô tô 20 lên 22 trong 4 s. Tàu hoả 0 lên 15 trong 10 s.', 'Plane 250 to 250 m/s in 9 s. Bicycle 0 to 4 in 2 s. Car 20 to 22 in 4 s. Train 0 to 15 in 10 s.') }) },
          {
            type: 'chain',
            title: q('Đọc đồ thị vận tốc – thời gian', 'Reading a velocity–time graph'),
            items: [
              { svg: figLineUp, alt: q('Đường thẳng đi từ 3 m/s lên 9 m/s trong 6 s. Mỗi giây lên thêm 1.', 'A straight line from 3 m/s to 9 m/s in 6 s. It climbs 1 each second.'), text: q('Vận tốc đổi đều thì đồ thị là đường thẳng: v = v₀ + at. Số v₀ là vận tốc lúc đầu.', 'When the velocity changes evenly the graph is a straight line: v = v₀ + at. Here v₀ is the starting velocity.') },
              { svg: figSteep, alt: q('Ba đường: đỏ dốc nhất, xanh dương dốc ít, xanh lá nằm ngang ở trên cao.', 'Three lines: red is the steepest, blue rises gently, green is level and high up.'), text: q('Đường càng dốc thì gia tốc càng lớn. Đường nằm ngang là chạy đều, dù nó nằm rất cao.', 'The steeper the line, the larger the acceleration. A level line means steady motion, even when it lies high.') },
              { svg: figRect, alt: q('Đường nằm ngang ở 4 m/s suốt 6 s. Hình chữ nhật bên dưới được tô, ghi 4 × 6.', 'A level line at 4 m/s for 6 s. The rectangle below is shaded and marked 4 × 6.'), text: q('Chạy đều thì độ dịch chuyển là vận tốc nhân thời gian, bằng đúng diện tích hình chữ nhật dưới đường ấy.', 'In steady motion the displacement is velocity times time, exactly the area of the rectangle under the line.') },
              { svg: figSlices, alt: altSlices, text: q('Vận tốc đổi thì chia nhỏ thời gian. Mỗi cột hẹp gần như chạy đều, cộng hết lại vẫn là **diện tích**.', 'If the velocity changes, cut the time into slices. Each is nearly steady, and together they still make the **area**.') }
            ]
          },
          { type: 'callout', kind: 'model', text: q('Viết gọn diện tích ấy: d = v₀t + ½at². Phần đầu là hình chữ nhật, phần sau là tam giác nằm trên nó.', 'That area in short: d = v₀t + ½at². The first part is the rectangle, the second the triangle on top of it.') },
          { type: 'check', question: mc('p10ac-c2', 'connect',
            q('Hai xe A và B xuất phát cùng lúc, cùng chỗ, chạy cùng chiều. Hai đường cắt nhau ở giây thứ 3. Lúc ấy xe nào đang ở phía trước?', 'Cars A and B set off at the same moment from the same spot, the same way. The two lines cross at 3 seconds. Which car is ahead then?'), [
              [q('Xe B, vì B đang tăng tốc', 'Car B, as it is speeding up'), q('Từ đầu tới giây thứ ba, đường nào nằm cao hơn?', 'From the start to second three, which line lies higher?')],
              [q('Hai xe ngang nhau', 'They are level with each other'), q('Trục đứng ghi vận tốc. Vậy ở điểm cắt, hai xe giống nhau điều gì?', 'The upright axis shows velocity. So what do the cars share at the crossing?')],
              [q('Xe A, vì A nhanh hơn suốt 3 giây', 'Car A, faster for all 3 seconds'), q('Diện tích dưới đường A là 15, dưới đường B chỉ 7,5.', 'The area under A is 15, under B only 7.5.'), true],
              [q('Chưa đủ dữ kiện để biết', 'There is not enough to tell'), q('Con thử so hai diện tích bên dưới hai đường.', 'Try comparing the areas under the two lines.')]
            ], q('Điểm cắt chỉ nói hai vận tốc bằng nhau ở lúc ấy. Muốn biết ai đi xa hơn phải so diện tích: A 15 m, B 7,5 m.', 'The crossing only says the velocities are equal then. To see who went farther, compare areas: A 15 m, B 7.5 m.'),
            { svg: figC2, alt: q('Đường A nằm ngang ở 5 m/s. Đường B đi lên từ 0. Hai đường cắt nhau lúc 3 s.', 'Line A is level at 5 m/s. Line B climbs from 0. They cross at 3 s.') }) },
          {
            type: 'chain',
            title: q('Phanh mất bao xa', 'How far braking takes'),
            items: [
              { svg: figMean, alt: q('Đường đi xuống từ 8 m/s về 0. Nét đứt màu cam ở mức trung bình 4 m/s.', 'A line falling from 8 m/s to 0. A dashed orange line marks the average, 4 m/s.'), text: q('Vận tốc đổi đều thì trung bình nằm đúng giữa: (v₀ + v) : 2. Nhân với thời gian là ra độ dịch chuyển.', 'With an even change the average lies exactly halfway: (v₀ + v) : 2. Times the time, it gives the displacement.') },
              { svg: figRule, alt: q('Gia tốc a bằng độ đổi vận tốc chia cho thời gian đổi.', 'Acceleration a is the velocity change divided by the time it took.'), text: q('Thời gian lại bằng (v − v₀) : a. Thay vào thì thời gian biến mất: v² − v₀² = 2ad.', 'The time is also (v − v₀) : a. Put that in and time disappears: v² − v₀² = 2ad.') },
              { svg: figSquare, alt: altSquare, text: q('Vận tốc gấp đôi thì phanh lâu gấp đôi, mà lúc phanh cũng nhanh gấp đôi. Quãng đường phanh dài **gấp bốn**.', 'Twice the speed means braking twice as long, going twice as fast meanwhile. The braking distance is **four times** as long.') }
            ]
          },
          { type: 'callout', kind: 'warning', text: q('Trước khi phanh, người lái còn mất chừng một giây để phản ứng. Trong lúc ấy xe vẫn chạy đều.', 'Before braking, a driver needs about a second to react. During that time the car keeps running steadily.') }
        ]
      },
      summary: {
        figure: { svg: figSummary, alt: q('Hai đồ thị vận tốc. Độ dốc của đường cho gia tốc. Diện tích dưới đường cho độ dịch chuyển.', 'Two velocity graphs. The steepness of the line gives acceleration. The area under it gives displacement.') },
        keyPoints: [
          { svg: figEach, alt: altEach, text: q('Gia tốc là độ đổi vận tốc trong mỗi giây.', 'Acceleration is the velocity change in each second.') },
          { svg: figOpp, alt: altOpp, text: q('Gia tốc ngược chiều vận tốc thì vật chậm dần.', 'Acceleration against the velocity slows things down.') },
          { svg: figSlices, alt: altSlices, text: q('Diện tích dưới đồ thị là độ dịch chuyển.', 'The area under the graph is the displacement.') },
          { svg: figSquare, alt: altSquare, text: q('Vận tốc gấp đôi, quãng đường phanh gấp bốn.', 'Twice the velocity, four times the braking distance.') }
        ],
        links: [
          { lesson: 'p10-displacement-velocity', note: q('Bài trước con ghi dấu trừ cho chiều ngược lại. Dấu của gia tốc cũng đọc y như vậy.', 'In the last lesson you gave the opposite way a minus sign. The sign of an acceleration is read just the same.') }
        ]
      },
      practice: {
        questions: [
          mc('p10ac-p1', 'connect',
            q('Bốn lúc của một thang máy, mũi tên là vận tốc, chiều dương hướng lên. Lúc nào gia tốc dương mà thang vẫn chậm dần?', 'Four moments of a lift. The arrow is its velocity, and up is positive. When is the acceleration positive while the lift slows down?'), [
              [q('Lúc 1: bắt đầu đi lên', 'Moment 1: starting to go up'), q('Bắt đầu chạy thì thang đang nhanh lên hay chậm lại?', 'When it starts, is the lift getting faster or slower?')],
              [q('Lúc 2: đi lên, sắp dừng', 'Moment 2: going up, about to stop'), q('Thang đang chậm lại rồi. Vậy gia tốc phải ngược chiều mũi tên nào?', 'It is slowing down. So which arrow must the acceleration oppose?')],
              [q('Lúc 3: bắt đầu đi xuống', 'Moment 3: starting to go down'), q('Mũi tên đang dài ra về phía dưới. Phía dưới mang dấu gì?', 'The arrow is growing downwards. Which sign does down have?')],
              [q('Lúc 4: đi xuống, sắp dừng', 'Moment 4: going down, about to stop'), q('Vận tốc âm đang tiến dần về 0, tức là đang tăng.', 'A negative velocity is climbing back to 0, so it is increasing.'), true]
            ], q('Đi xuống nên vận tốc âm. Chậm dần thì gia tốc ngược chiều vận tốc, tức hướng lên, mang dấu dương. Lúc ấy con thấy người nặng hơn.', 'Going down makes the velocity negative. Slowing down needs an acceleration against it, so upwards and positive. You feel heavier then.'),
            { svg: figP1, alt: q('Thang 1 ở dưới và thang 2 ở trên, mũi tên lên. Thang 3 ở trên và thang 4 ở dưới, mũi tên xuống.', 'Lift 1 low and lift 2 high, arrows up. Lift 3 high and lift 4 low, arrows down.') }),
          mc('p10ac-p2', 'find-error',
            q('Xe máy đang chạy 36 km/h thì phanh, 5 s sau dừng hẳn. Chiều dương là chiều xe chạy. Tú tính gia tốc bằng bốn dòng. Dòng nào sai đầu tiên?', 'A motorbike at 36 km/h brakes and stops after 5 s. The way it runs is positive. Tu finds the acceleration in four lines. Which line is the first wrong one?'), [
              [q('Vận tốc đầu: 36 km/h = 10 m/s', 'Starting velocity: 36 km/h = 10 m/s'), q('36 000 m chia cho 3 600 s được bao nhiêu?', 'What is 36,000 m divided by 3,600 s?')],
              [q('Vận tốc lúc sau: 0 m/s', 'Velocity afterwards: 0 m/s'), q('Đề nói 5 s sau xe thế nào?', 'What does the text say about the bike after 5 s?')],
              [q('Độ đổi vận tốc: 10 − 0 = 10 m/s', 'Velocity change: 10 − 0 = 10 m/s'), q('Tú lấy trước trừ sau nên mất dấu.', 'Tu took before minus after, so the sign was lost.'), true],
              [q('Gia tốc: 10 : 5 = 2 m/s²', 'Acceleration: 10 : 5 = 2 m/s²'), q('Phép chia này không sai. Số 10 ở đây lấy từ dòng nào xuống?', 'The division itself is fine. Which line does this 10 come from?')]
            ], q('Độ đổi phải là sau trừ trước: 0 − 10 = −10 m/s. Gia tốc là −2 m/s², ngược chiều chạy, hợp với việc xe đang phanh.', 'The change is after minus before: 0 − 10 = −10 m/s. The acceleration is −2 m/s², against the motion, as braking should be.')),
          mc('p10ac-p3', 'what-if',
            q('Bóng bay tới tay thủ môn với vận tốc 12 m/s. Giữ cứng tay thì bóng dừng trong 0,02 s. Vừa bắt vừa kéo tay về sau thì mất 0,1 s. Gia tốc của bóng khác đi thế nào về độ lớn?', 'A ball reaches a goalkeeper at 12 m/s. With stiff arms it stops in 0.02 s. Pulling the hands back makes it 0.1 s. How does the size of its acceleration change?'), [
              [q('Vẫn như cũ', 'It stays the same'), q('Độ đổi vận tốc như cũ. Còn thời gian thì sao?', 'The velocity change is the same. What about the time?')],
              [q('Nhỏ đi 5 lần', 'It is 5 times smaller'), q('Cùng một độ đổi, chia cho thời gian dài gấp 5.', 'The same change is divided by a time 5 times as long.'), true],
              [q('Lớn lên 5 lần', 'It is 5 times larger'), q('Chia cùng một số cho số lớn hơn thì kết quả lớn lên hay nhỏ đi?', 'Divide the same number by a larger one. Does the result grow or shrink?')],
              [q('Bằng 0, vì bóng đã dừng', 'It is 0, as the ball stops'), q('Dừng rồi thì vận tốc bằng 0. Nhưng trong lúc đang dừng lại, vận tốc có đổi không?', 'Once stopped, its velocity is 0. But does the velocity change while it is stopping?')]
            ], q('12 : 0,02 = 600 m/s², còn 12 : 0,1 = 120 m/s². Gia tốc nhỏ hơn thì tay đỡ đau hơn. Túi khí ô tô cũng kéo dài thời gian như vậy.', '12 : 0.02 = 600 m/s², while 12 : 0.1 = 120 m/s². A smaller acceleration hurts less. Car airbags stretch the time in the same way.'),
            { svg: figP3, alt: q('Quả bóng bay tới găng tay với vận tốc 12 m/s. Mũi tên cam chỉ tay kéo về sau.', 'A ball flies to a glove at 12 m/s. An orange arrow shows the hand pulling back.') }),
          {
            id: 'p10ac-p4', type: 'numeric', kind: 'compute',
            prompt: q('Đồ thị là vận tốc của tàu điện từ ga này tới ga kế tiếp. Hai ga cách nhau bao nhiêu mét?', 'The graph shows the velocity of a metro train from one station to the next. How many metres apart are the stations?'),
            figure: { svg: figP4, alt: q('Vận tốc từ 0 lên 15 m/s trong 10 s, giữ tới giây 40, rồi giảm về 0 ở giây 60.', 'The velocity rises from 0 to 15 m/s in 10 s, holds until 40 s, then falls to 0 at 60 s.') },
            answer: 675, tolerance: 0, unit: q('m', 'm'),
            commonErrors: [
              { value: 900, feedback: q('Con lấy 15 × 60. Tàu có chạy 15 m/s suốt cả phút không?', 'You took 15 × 60. Does the train run at 15 m/s for the whole minute?') },
              { value: 450, feedback: q('Đó mới là đoạn chạy đều. Còn lúc rời ga và lúc phanh thì sao?', 'That is only the steady part. What about leaving and braking?') }
            ],
            wrongFeedback: q('Con chia hình dưới đồ thị thành hai tam giác và một hình chữ nhật.', 'Split the shape under the graph into two triangles and a rectangle.'),
            hint: q('Diện tích dưới đường là độ dịch chuyển. Hình ấy là hình gì?', 'The area under the line is the displacement. What shape is it?'),
            explain: q('Rời ga: 10 × 15 : 2 = 75. Chạy đều: 30 × 15 = 450. Phanh: 20 × 15 : 2 = 150. Cộng lại 675 m.', 'Leaving: 10 × 15 : 2 = 75. Steady: 30 × 15 = 450. Braking: 20 × 15 : 2 = 150. Together 675 m.')
          },
          {
            id: 'p10ac-p5', type: 'order', kind: 'explain',
            prompt: q('Chuyến xe chia thành bốn đoạn A, B, C, D, mỗi đoạn 2 giây. Xếp các đoạn theo quãng đường đi được, từ ngắn tới dài.', 'A trip has four stretches A, B, C and D, each lasting 2 seconds. Order them by distance covered, from shortest to longest.'),
            figure: { svg: figP5, alt: q('Đoạn A lên từ 0 tới 8 m/s. Đoạn B giữ 8. Đoạn C từ 8 xuống 4. Đoạn D từ 4 xuống 0.', 'A climbs from 0 to 8 m/s. B holds 8. C falls from 8 to 4. D falls from 4 to 0.') },
            items: [
              { text: q('Đoạn D', 'Stretch D') },
              { text: q('Đoạn A', 'Stretch A') },
              { text: q('Đoạn C', 'Stretch C') },
              { text: q('Đoạn B', 'Stretch B') }
            ],
            wrongFeedback: q('Con đừng nhìn đường đi lên hay đi xuống. Con so phần diện tích bên dưới từng đoạn.', 'Do not look at whether the line goes up or down. Compare the area under each stretch.'),
            hint: q('Bốn đoạn dài thời gian như nhau, nên chỉ cần so vận tốc trung bình.', 'All four last equally long, so comparing average velocities is enough.'),
            explain: q('D: 2 × 2 = 4 m. A: 4 × 2 = 8 m. C: 6 × 2 = 12 m. B: 8 × 2 = 16 m. Đoạn C đang chậm lại mà vẫn đi xa hơn đoạn A đang nhanh lên.', 'D: 2 × 2 = 4 m. A: 4 × 2 = 8 m. C: 6 × 2 = 12 m. B: 8 × 2 = 16 m. Stretch C slows down, yet covers more than A, which speeds up.')
          },
          mc('p10ac-p6', 'real-world',
            q('Giả sử máy bay phải đạt 80 m/s mới cất cánh được, và trên đường băng nó tăng tốc đều 2,5 m/s² từ lúc đứng yên. Chọn đường băng ngắn nhất mà vẫn đủ dài.', 'Suppose a plane must reach 80 m/s to take off, and gains speed steadily at 2.5 m/s² from rest. Choose the shortest runway that is still long enough.'), [
              [q('1 500 m', '1,500 m'), q('Máy bay cần 1 280 m, còn dư một đoạn.', 'The plane needs 1,280 m, so some is left over.'), true],
              [q('3 000 m', '3,000 m'), q('Đủ dài, nhưng con xem có đường băng nào ngắn hơn cũng đủ không.', 'Long enough, but check whether a shorter one also works.')],
              [q('1 000 m', '1,000 m'), q('Con tính lại xem máy bay chạy bao xa mới đạt 80 m/s.', 'Work out again how far the plane runs before it reaches 80 m/s.')],
              [q('2 600 m', '2,600 m'), q('Con có quên số 2 trong 2ad không?', 'Did you forget the 2 in 2ad?')]
            ], q('80² − 0² = 2 × 2,5 × d nên d = 6 400 : 5 = 1 280 m. Đường băng thật còn dài hơn nhiều, để máy bay kịp dừng nếu phải huỷ cất cánh.', '80² − 0² = 2 × 2.5 × d, so d = 6,400 : 5 = 1,280 m. Real runways are much longer, so a plane can still stop if take-off is called off.'),
            { svg: figP6, alt: q('Máy bay trên đường băng, mũi tên ghi 80 m/s, bên dưới là dấu hỏi.', 'A plane on a runway, an arrow marked 80 m/s and a question mark below.') })
        ]
      },
      apply: {
        intro: q('Ba tình huống cần con quyết định. Các con số là giả sử.', 'Three situations where you decide. The numbers are made up.'),
        questions: [
          mc('p10ac-a1', 'real-world',
            q('Tàu điện chạy 15 m/s. Khách đứng còn vững nếu độ lớn gia tốc không quá 1,2 m/s². Con chọn cách phanh nào để tàu dừng nhanh nhất mà khách không ngã?', 'A metro train runs at 15 m/s. Standing passengers stay steady if the size of the acceleration is at most 1.2 m/s². Which braking stops the train soonest without anyone falling?'), [
              [q('Phanh đều trong 13 s', 'Brake evenly for 13 s'), q('15 : 13 vào khoảng 1,15, vừa dưới mức cho phép.', '15 : 13 is about 1.15, just under the limit.'), true],
              [q('Phanh đều trong 10 s', 'Brake evenly for 10 s'), q('Mỗi giây tàu bớt bao nhiêu m/s? Con so với 1,2.', 'How many m/s does the train lose each second? Compare it with 1.2.')],
              [q('Phanh đều trong 18 s', 'Brake evenly for 18 s'), q('Khách vẫn vững. Nhưng có cách nào dừng sớm hơn mà vẫn êm không?', 'Passengers are steady. But is there a sooner stop that is still gentle?')],
              [q('Phanh đều trong 6 s', 'Brake evenly for 6 s'), q('Dừng rất nhanh. Khách đứng sẽ thấy thế nào?', 'A very quick stop. How will standing passengers feel?')]
            ], q('Thời gian ít nhất là 15 : 1,2 = 12,5 s. Phanh 10 s cần tới 1,5 m/s², quá mức. Phanh 18 s thì êm nhưng chậm.', 'The least time is 15 : 1.2 = 12.5 s. Braking in 10 s needs 1.5 m/s², too much. Braking in 18 s is gentle but slow.'),
            { svg: figA1, alt: q('Ba khách đứng nắm vòng treo trong toa tàu chạy 15 m/s.', 'Three passengers standing and holding straps in a train at 15 m/s.') }),
          mc('p10ac-a2', 'real-world',
            q('Xe chạy 15 m/s (54 km/h), con chó lao ra cách 35 m. Người lái mất 1 s mới đạp phanh, rồi xe chậm dần 5 m/s mỗi giây. Xe có dừng kịp không?', 'A car runs at 15 m/s (54 km/h) when a dog darts out 35 m ahead. The driver needs 1 s to hit the brake, then the car loses 5 m/s each second. Does it stop in time?'), [
              [q('Kịp, còn cách con chó 12,5 m', 'Yes, with 12.5 m to spare'), q('Trong 1 s người lái chưa kịp đạp phanh, xe đang làm gì?', 'What does the car do during the 1 s before the brake?')],
              [q('Kịp, còn cách con chó 20 m', 'Yes, with 20 m to spare'), q('Con mới tính đoạn chạy lúc phản ứng. Đạp phanh xong xe dừng ngay được không?', 'That is only the stretch while reacting. Does the car stop the moment the brake is hit?')],
              [q('Không kịp, thiếu 25 m', 'No, 25 m too short'), q('Con xem lại đoạn phanh: trong lúc phanh, xe có giữ 15 m/s không?', 'Check the braking part again: does the car keep 15 m/s while braking?')],
              [q('Không kịp, thiếu 2,5 m', 'No, 2.5 m too short'), q('Phản ứng tốn 15 m, phanh tốn 22,5 m.', 'Reacting takes 15 m, braking takes 22.5 m.'), true]
            ], q('Phản ứng: 15 × 1 = 15 m. Phanh: 15² : (2 × 5) = 22,5 m. Cộng lại 37,5 m, dài hơn 35 m. Vì vậy phải giữ khoảng cách với xe trước.', 'Reacting: 15 × 1 = 15 m. Braking: 15² : (2 × 5) = 22.5 m. Together 37.5 m, more than 35 m. That is why drivers keep a gap to the car in front.'),
            { svg: figA2, alt: q('Ô tô chạy 15 m/s, con chó đứng trên đường cách 35 m.', 'A car running at 15 m/s, a dog on the road 35 m ahead.') }),
          {
            id: 'p10ac-a3', type: 'open', kind: 'explain',
            prompt: q('Có người bảo: “Trước cổng trường, giảm từ 60 xuống 40 km/h chẳng khác bao nhiêu.” Con giải thích cho người ấy, dùng quãng đường phanh và quãng đường lúc phản ứng.', 'Someone says: “Near a school, slowing from 60 to 40 km/h hardly matters.” Explain to that person, using the braking distance and the distance while reacting.'),
            figure: { svg: figA3, alt: q('Biển tốc độ 60 và biển tốc độ 40, có mũi tên từ 60 sang 40.', 'A speed sign of 60 and one of 40, with an arrow from 60 to 40.') },
            points: [
              q('Quãng đường phanh đi theo bình phương vận tốc: 1,5² = 2,25 lần.', 'Braking distance goes with the square of the speed: 1.5² = 2.25 times.'),
              q('Quãng đường lúc phản ứng dài gấp 1,5 lần.', 'The distance while reacting is 1.5 times as long.'),
              q('Nói được điều ấy có nghĩa gì khi trẻ em chạy ra đường.', 'Say what this means when a child runs into the road.')
            ],
            model: q('60 gấp 1,5 lần 40, nên quãng đường phanh dài gấp 1,5 × 1,5 = 2,25 lần. Lúc chưa kịp phanh, xe cũng đi xa gấp 1,5 lần. Một em nhỏ chạy ra, xe chạy 40 có thể dừng kịp, còn xe chạy 60 thì chưa dừng được.', '60 is 1.5 times 40, so braking takes 1.5 × 1.5 = 2.25 times the distance. While reacting, the car also goes 1.5 times as far. If a child runs out, a car at 40 may stop in time while one at 60 is still moving.'),
            explain: q('So sánh này coi như hai xe phanh giống nhau. Đường ướt hay lốp mòn thì cả hai quãng đường phanh đều dài hơn.', 'This assumes both cars brake equally hard. On a wet road or with worn tyres both braking distances grow.')
          }
        ],
        mission: q('Lần tới đi thang máy, con nhắm mắt lại. Con nói xem lúc nào thang nhanh dần, chạy đều, chậm dần, chỉ nhờ cảm giác nặng nhẹ ở chân. Ở nhà không có thang máy thì con thử lúc ngồi xe buýt.', 'Next time you ride a lift, close your eyes. Say when it speeds up, runs steadily and slows down, just from how heavy your feet feel. If there is no lift nearby, try it sitting on a bus.')
      },
      review: {
        cards: [
          { id: 'p10ac-r1', front: q('Gia tốc cho biết điều gì, tính thế nào?', 'What does acceleration tell you, and how do you find it?'), back: q('Mỗi giây vận tốc đổi bao nhiêu. Lấy vận tốc sau trừ vận tốc trước, chia cho thời gian, đơn vị m/s².', 'How much the velocity changes each second. Take velocity after minus before, divide by the time, in m/s².') },
          { id: 'p10ac-r2', front: q('Làm sao biết vật nhanh dần hay chậm dần?', 'How do you tell speeding up from slowing down?'), back: q('So chiều của gia tốc với vận tốc. Cùng chiều là nhanh dần, ngược chiều là chậm dần.', 'Compare the directions of acceleration and velocity. The same way means faster, opposite ways mean slower.') },
          { id: 'p10ac-r3', front: q('Trên đồ thị vận tốc – thời gian, độ dốc và diện tích cho biết gì?', 'On a velocity–time graph, what do the steepness and the area tell you?'), back: q('Độ dốc cho gia tốc. Diện tích dưới đường cho độ dịch chuyển, phần dưới trục tính là âm.', 'The steepness gives the acceleration. The area gives the displacement, counted as negative below the axis.') },
          { id: 'p10ac-r4', front: q('Công thức nào nối vận tốc, gia tốc và độ dịch chuyển mà không cần thời gian?', 'Which formula joins velocity, acceleration and displacement without time?'), back: q('v² − v₀² = 2ad, chỉ dùng khi gia tốc không đổi.', 'v² − v₀² = 2ad, and only when the acceleration stays constant.') },
          { id: 'p10ac-r5', front: q('Vận tốc gấp ba thì quãng đường phanh gấp mấy, nếu phanh như nhau?', 'At three times the speed, how much longer is the braking distance with the same braking?'), back: q('Gấp chín lần, vì quãng đường phanh đi theo bình phương vận tốc.', 'Nine times, because braking distance goes with the square of the speed.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
