/* Lesson: p10-drag — Lực cản, vận tốc cuối và lực nâng (Vật lí 10, Chương III, Bài 19). */
/* Kiến thức chuẩn của chương trình Vật lí 10; mọi số liệu, tên người, tình huống là giả sử, tự đặt. Không chép câu chữ hay bài tập của sách.
 * Không dùng câu sinh theo tham số (hình phải vẽ theo từng tình huống). Không dùng PhET. Hình vẽ từ số liệu, test đo lại từ SVG.
 * Video: tên và link lấy từ YouTube ngày 2026-12-27, chưa ai xem hết. */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card, M = KL.widgets['p10-drag/air-lab'].model, D = M.draw, num = M.num;
  var path = D.path, dot = D.dot, r1 = D.r1;
  var INK = '#0f172a', RED = '#dc2626', BLUE = '#1d4ed8', GREEN = '#15803d', ORANGE = '#b45309', GREY = '#94a3b8';
  function nb(s) { return s.replace(/(\d) (kN|N|km\/h|m\/s²|m\/s|km|cm|kg|m|s|giây|seconds?)(?![a-zà-ỹ\/])/g, '$1\u00a0$2'); }
  function q(vi, en) { return { vi: nb(vi), en: nb(en) }; }
  function lab(x, y, vi, en, fill, anchor) { return S.t(x, y, nb(vi), nb(en), { size: 22, weight: 700, fill: fill || INK, anchor: anchor }); }
  function same(x, y, s, fill, size) { return S.t(x, y, nb(s), nb(s), { size: size || 22, weight: 800, fill: fill || INK }); }
  function go(x1, y1, x2, y2, c, w) { return S.arrow(x1, y1, x2, y2, c || BLUE, w || 6); }
  function ground(y, c) { return path('M12,' + y + ' H388', c || GREY, 4); }
  function person(x, y, c) { return dot(x, y - 40, 8, '#f2c79b') + path('M' + x + ',' + (y - 30) + ' V' + (y - 14), c, 10, ' stroke-linecap="round"') + path('M' + (x - 6) + ',' + y + ' L' + x + ',' + (y - 13) + ' L' + (x + 6) + ',' + y, INK, 4, ' stroke-linejoin="round"'); }

  var DASH = ' stroke-dasharray="6 5"', diver = M.diver, rider = M.rider;
  function box(x, y, w, h, c) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="5" fill="' + (c || '#fdba74') + '" stroke="' + INK + '" stroke-width="2.5"/>'; }
  /** Weight P down and drag D up at (x, y), 0.06 px per newton. */
  function pair(x, y, P, D) { return '<g class="pair" data-p="' + P + '" data-d="' + D + '">' + go(x, y + 8, x, y + 8 + P * 0.06, ORANGE) + (D ? go(x, y - 8, x, y - 8 - D * 0.06, RED) : '') + dot(x, y, 6, INK) + '</g>'; }
  function plane(x, y) { return '<path d="M' + (x - 80) + ',' + y + ' Q' + (x + 70) + ',' + (y - 22) + ' ' + (x + 90) + ',' + (y + 4) + ' Q' + (x + 60) + ',' + (y + 22) + ' ' + (x - 60) + ',' + (y + 16) + ' Z" fill="#e2e8f0" stroke="' + INK + '" stroke-width="2.5" stroke-linejoin="round"/><path d="M' + (x - 80) + ',' + y + ' L' + (x - 92) + ',' + (y - 30) + ' L' + (x - 70) + ',' + (y - 30) + ' L' + (x - 50) + ',' + (y - 3) + ' Z" fill="#93c5fd" stroke="' + INK + '" stroke-width="2.5" stroke-linejoin="round"/>'; }

  var figHook = card(plane(110, 40) + diver(230, 100, false) + go(290, 90, 290, 150, GREEN) + same(346, 128, '?', RED, 36), 166);

  /* learning part 1: drag */
  var figAgainst = card(ground(126) + rider(150, 124) + go(216, 60, 276, 60, GREEN) + same(250, 42, 'v', GREEN) + go(96, 96, 40, 96, RED) + lab(66, 60, 'lực cản', 'drag', RED), 142);
  var DR = [[1, 5], [2, 20], [3, 45], [4, 80]];
  var figSpeed = card(path('M50,14 V172 H380', INK, 3) + DR.map(function (d) { var x = 50 + d[0] * 70, h = d[1] * 1.7; return '<rect class="dr" data-v="' + d[0] + '" x="' + (x - 20) + '" y="' + (172 - h) + '" width="40" height="' + h + '" fill="#fca5a5" stroke="' + INK + '" stroke-width="2"/>'; }).join('') + same(120, 198, 'v') + same(190, 198, '2v') + same(260, 198, '3v') + same(330, 198, '4v') + lab(130, 34, 'lực cản', 'drag', RED), 212);
  function flow(x, y, thin) { return path('M' + (x - 80) + ',' + (y - 30) + ' H' + (x - 34) + ' Q' + x + ',' + (y - 50) + ' ' + (x + 34) + ',' + (y - (thin ? 36 : 48)) + ' H' + (x + 78), '#38bdf8', 3) + path('M' + (x - 80) + ',' + (y + 30) + ' H' + (x - 34) + ' Q' + x + ',' + (y + 50) + ' ' + (x + 34) + ',' + (y + (thin ? 36 : 48)) + ' H' + (x + 78), '#38bdf8', 3); }
  var figShape = card(box(80, 40, 28, 60, '#fdba74') + flow(100, 70, false) + path('M124,56 q14,-8 14,6 q-2,10 -12,4 M132,84 q14,-8 14,6 q-2,10 -12,4', '#38bdf8', 3) + '<path d="M260,70 Q264,40 300,48 Q340,58 366,70 Q340,82 300,92 Q264,100 260,70 Z" fill="#fdba74" stroke="' + INK + '" stroke-width="2.5"/>' + flow(300, 70, true) + lab(100, 146, 'cản mạnh', 'large drag') + lab(300, 146, 'cản yếu', 'small drag'), 178);

  /* learning part 2: terminal velocity */
  var figStart = card(diver(110, 70, false) + pair(222, 60, 800, 0) + lab(313, 80, 'trọng lượng', 'weight', ORANGE), 146);
  var figMid = card(diver(110, 80, false) + pair(222, 70, 800, 500) + lab(313, 96, 'trọng lượng', 'weight', ORANGE) + lab(300, 46, 'lực cản', 'drag', RED), 150);
  var figEnd = card(diver(110, 90, false) + pair(222, 84, 800, 800) + lab(313, 112, 'trọng lượng', 'weight', ORANGE) + lab(300, 46, 'lực cản', 'drag', RED), 162);
  /** v(t) of a fall with drag: v = V tanh(gt/V), V = 55 m/s. */
  var CURVE = [0, 1, 2, 3, 4, 5, 6, 8, 10, 12, 15, 18, 20].map(function (t) { return [t, 55 * Math.tanh(10 * t / 55)]; });
  var figCurve = card(path('M60,16 V180 H384', INK, 3) + path('M' + CURVE.map(function (p) { return M.draw.r1(60 + 15 * p[0]) + ',' + M.draw.r1(180 - 2.2 * p[1]); }).join(' L'), RED, 5) + path('M60,59 H376', GREY, 2, DASH) + same(34, 66, '55') + lab(250, 102, 'vận tốc cuối', 'terminal velocity') + same(84, 30, 'v') + same(370, 206, 't'), 218);

  /* learning part 3: lift */
  var figWing = card('<path d="M90,96 Q110,58 180,62 Q260,72 320,112 Q220,100 110,108 Q88,108 90,96 Z" fill="#cbd5e1" stroke="' + INK + '" stroke-width="2.5"/>' + path('M20,60 Q110,20 190,38 Q290,60 370,110 M20,130 Q160,126 370,160', '#38bdf8', 4) + go(200, 80, 200, 20, BLUE) + go(320, 128, 320, 176, '#0369a1') + lab(332, 28, 'lực nâng', 'lift', BLUE), 192);
  var figBalance = card(plane(200, 100) + go(200, 76, 200, 26, BLUE) + go(200, 126, 200, 176, ORANGE) + go(296, 102, 350, 102, GREEN) + go(104, 106, 50, 106, RED) + lab(270, 34, 'lực nâng', 'lift', BLUE) + lab(294, 176, 'trọng lượng', 'weight', ORANGE) + lab(66, 136, 'lực cản', 'drag', RED) + lab(344, 128, 'lực đẩy', 'thrust', GREEN), 210);

  /* questions */
  var figC1 = card(dot(120, 60, 24, '#475569') + dot(280, 60, 24, '#d6a26a') + lab(120, 116, 'bi sắt', 'iron ball') + lab(280, 116, 'bi gỗ', 'wooden ball') + go(160, 40, 160, 80, GREEN) + go(240, 40, 240, 80, GREEN) + same(200, 70, '?', RED, 32), 152);
  var figC2 = card(diver(100, 110, false) + diver(290, 110, true) + go(150, 100, 150, 160, GREEN) + go(350, 116, 350, 136, GREEN) + same(156, 68, '55 m/s', GREEN) + same(350, 168, '5 m/s', GREEN), 184);
  var figP1 = card(diver(110, 110, true) + diver(290, 134, false) + same(200, 60, '?', RED, 34) + box(256, 100, 20, 14, '#334155'), 186);
  var figP2 = card(plane(190, 70) + go(286, 72, 366, 72, GREEN) + go(94, 76, 54, 76, RED) + same(200, 124, 'v = ?', RED, 26), 142);
  function fish(x, y, c) { return '<path d="M' + (x - 60) + ',' + y + ' Q' + (x - 10) + ',' + (y - 30) + ' ' + (x + 56) + ',' + y + ' Q' + (x - 10) + ',' + (y + 30) + ' ' + (x - 60) + ',' + y + ' L' + (x - 80) + ',' + (y - 20) + ' V' + (y + 20) + ' Z" fill="' + c + '" stroke="' + INK + '" stroke-width="2.5" stroke-linejoin="round"/>'; }
  var figP3 = card(fish(110, 60, '#93c5fd') + dot(146, 54, 3, INK) + fish(290, 60, '#94a3b8') + box(276, 26, 24, 14, '#94a3b8') + lab(110, 116, 'cá heo', 'dolphin') + lab(290, 116, 'tàu ngầm', 'submarine'), 152);
  var figP4 = card(diver(110, 120, true) + go(230, 130, 230, 175, ORANGE) + go(230, 114, 230, 24, RED) + lab(300, 60, '2 250 N', '2,250 N', RED) + same(290, 164, '90 kg') + same(350, 118, 'a = ?', RED), 194);
  var figP5 = card(plane(104, 34) + [70, 104, 158].map(function (y, i) { return dot(180 + i * 40, y, 8, '#7c3aed'); }).join('') + '<g transform="translate(330 150) scale(0.7)">' + diver(0, 0, true) + '</g>' + path('M150,56 Q230,80 262,186', GREY, 2, DASH) + same(60, 130, '?', RED, 34), 200);
  var figP6 = card(box(140, 20, 120, 150, '#fef3c7') + dot(200, 90, 14, '#475569') + go(200, 108, 200, 148, ORANGE) + go(200, 72, 200, 48, RED) + lab(310, 64, '0,8 N', '0.8 N', RED) + lab(310, 130, '0,2 kg', '0.2 kg'), 186);
  var figA1 = card(ground(140) + rider(110, 138) + rider(280, 138) + path('M384,40 H350 M384,70 H356 M384,100 H356', '#38bdf8', 4) + same(195, 30, '?', RED, 32), 156);
  var figA2 = card('<rect x="150" y="80" width="100" height="26" rx="8" fill="#94a3b8" stroke="' + INK + '" stroke-width="2.5"/>' + path('M150,84 L120,66 M250,84 L280,66 M90,64 H150 M250,64 H310', INK, 5) + go(200, 74, 200, 20, BLUE) + go(180, 112, 180, 156, ORANGE) + go(220, 112, 220, 132, RED) + same(240, 38, '?', RED, 28) + same(130, 150, '2 kg') + same(264, 142, '3 N', RED), 172);
  var figA3 = card('<path d="M110,56 Q80,56 84,34 Q100,8 140,20 Q170,2 206,20 Q250,12 262,40 Q262,58 230,56 Z" fill="#cbd5e1" stroke="' + INK + '" stroke-width="2.5"/>' + [120, 170, 220].map(function (x) { return path('M' + x + ',74 V92 M' + (x + 14) + ',108 V126', '#38bdf8', 5, ' stroke-linecap="round"'); }).join('') + ground(170) + lab(330, 40, '2 000 m', '2,000 m') + same(330, 130, 'v = ?', RED, 26), 186);
  var figSummary = card(diver(100, 110, true) + pair(222, 100, 800, 800) + lab(313, 130, 'trọng lượng', 'weight', ORANGE) + lab(300, 60, 'lực cản', 'drag', RED) + lab(200, 186, 'cân bằng: rơi đều', 'balanced: steady fall'), 220);

  function mc(id, kind, prompt, options, explain, figure) {   // options: [text, feedback, true for the right one]
    var o = { id: id, type: 'mcq', kind: kind, prompt: prompt, options: options.map(function (x) { var r = { text: x[0], feedback: x[1] }; if (x[2]) r.correct = true; return r; }), explain: explain };
    if (figure) o.figure = figure;
    return o;
  }

  KL.registerLesson({
    id: 'p10-drag',
    version: 1,
    minutes: 35,
    summary: q('Con biết lực cản của không khí và nước phụ thuộc gì, vì sao vật rơi có vận tốc cuối, và lực nâng giữ máy bay thế nào.', 'Know what drag in air and water depends on, why falling objects reach a terminal velocity, and how lift holds a plane up.'),
    terms: [q('lực cản', 'drag'), q('lực nâng', 'lift'), q('vận tốc cuối', 'terminal velocity'), q('chất lưu', 'fluid'), q('hình dạng khí động học', 'streamlined shape')],
    videos: [
      { kind: 'video', lang: 'vi', source: 'Phạm Minh Khoa', verified: '2026-12-27', title: q('Lực cản và lực nâng, Vật lí 10', 'Drag and lift, grade 10 (Vietnamese)'), url: 'https://www.youtube.com/watch?v=y6df5reWgtM' },
      { kind: 'video', lang: 'en', source: 'RAF Falcons', verified: '2026-12-27', title: q('Lực cản không khí và vận tốc cuối (tiếng Anh)', 'Air Resistance and Terminal Velocity in freefall'), url: 'https://www.youtube.com/watch?v=bTa1KfR1EL8' }
    ],
    steps: {
      hook: {
        scenario: q('Một người nhảy khỏi máy bay ở độ cao 4 km. Nếu không có không khí, lúc gần đất họ sẽ rơi khoảng 280 m/s. Thật ra, chưa mở dù, họ chỉ đạt chừng 55 m/s.', 'Someone jumps from a plane at 4 km. With no air they would near the ground at about 280 m/s. In fact, before opening the chute, they reach only about 55 m/s.'),
        prompt: q('Vì sao vận tốc không tăng mãi?', 'Why does the velocity stop growing?'),
        figure: { svg: figHook, alt: q('Máy bay và một người đang rơi, mũi tên vận tốc hướng xuống.', 'A plane and a falling person with a downward velocity arrow.') },
        options: [
          { text: q('Trọng lực yếu dần khi rơi', 'Gravity weakens during the fall') },
          { text: q('Rơi càng nhanh, không khí cản càng mạnh', 'The faster the fall, the harder the air resists') },
          { text: q('Không khí ở dưới thấp nóng hơn', 'The air lower down is warmer') }
        ],
        answer: 1,
        reveal: q('Trọng lực gần như không đổi suốt đường rơi. Nhưng rơi càng nhanh thì không khí cản càng mạnh, tới lúc lực cản bằng trọng lượng. Từ đó hợp lực bằng 0, và người cứ rơi đều.', 'Gravity hardly changes on the way down. But the faster the fall, the harder the air resists, until drag equals the weight. From then on the resultant is 0 and the fall is steady.')
      },
      explore: {
        intro: q('Con đoán trước, kết quả hiện sau. Mỗi câu chỉ tính lần đoán đầu. Mọi con số là giả sử.', 'Guess first, then see the result. Only the first guess of each case counts. All numbers are made up.'),
        widget: 'p10-drag/air-lab',
        tasks: [
          { id: 'p10dg-t1', auto: true, text: q('Mở Người nhảy dù. Đoán đúng ngay lần đầu ở 4 câu.', 'Open The skydiver. Get 4 cases right on the first guess.') },
          { id: 'p10dg-t2', auto: true, text: q('Mở Đạp xe trong gió. Đoán đúng ngay lần đầu ở 4 câu.', 'Open Riding through air. Get 4 cases right on the first guess.') },
          { id: 'p10dg-t3', auto: false, text: q('Tự trả lời rồi đánh dấu: người rơi đều thì có còn bị trọng lực kéo không?', 'Answer for yourself, then tick: does gravity still pull someone who falls steadily?') }
        ]
      },
      why: {
        blocks: [
          {
            type: 'chain',
            title: q('Không khí cản mạnh hay yếu do đâu?', 'What makes drag strong or weak?'),
            items: [
              { svg: figAgainst, alt: q('Người đạp xe sang phải, lực cản hướng sang trái.', 'A cyclist rides right; the drag points left.'), text: q('Đi trong không khí hay nước, vật phải đẩy chúng dạt ra, nên bị đẩy lại. **Lực cản** luôn ngược chiều chuyển động.', 'Moving through air or water, an object pushes it aside and is pushed back. **Drag** always points against the motion.') },
              { svg: figSpeed, alt: q('Cột lực cản cao dần rất nhanh khi vận tốc là v, 2v, 3v, 4v.', 'Drag bars grow steeply for speeds v, 2v, 3v, 4v.'), text: q('Càng nhanh, lực cản tăng càng gấp. Với xe chạy ngoài đường, nhanh gấp đôi thì bị cản khoảng bốn lần.', 'Drag climbs steeply with speed. For a vehicle on the road, twice the speed means about four times the drag.') },
              { svg: figShape, alt: q('Tấm phẳng làm khí xoáy phía sau, hình giọt nước để khí lướt êm.', 'A flat plate leaves swirling air behind; a teardrop lets it slide past.'), text: q('Hình dạng cũng quyết định. Tấm phẳng để lại luồng xoáy phía sau. Hình giọt nước cho không khí lướt êm qua.', 'Shape matters too. A flat plate leaves swirls behind it. A teardrop shape lets the air slide past smoothly.') }
            ]
          },
          {
            type: 'chain',
            title: q('Vì sao có vận tốc cuối?', 'Why is there a terminal velocity?'),
            items: [
              { svg: figStart, alt: q('Vừa nhảy: chỉ có mũi tên trọng lượng hướng xuống.', 'Just jumped: only the weight arrow, pointing down.'), text: q('Vừa nhảy, vận tốc còn nhỏ, gần như chưa có lực cản. Gia tốc bằng g.', 'Right after the jump the velocity is small and there is almost no drag. The acceleration is g.') },
              { svg: figMid, alt: q('Đang rơi: trọng lượng lớn hơn lực cản.', 'Falling: the weight is larger than the drag.'), text: q('Rơi nhanh dần thì lực cản lớn dần. Hợp lực nhỏ đi, nên vận tốc tăng chậm lại.', 'As the fall speeds up, drag grows. The resultant shrinks, so the velocity grows more slowly.') },
              { svg: figEnd, alt: q('Lực cản dài bằng trọng lượng.', 'The drag arrow is as long as the weight arrow.'), text: q('Khi lực cản bằng trọng lượng, vận tốc thôi tăng. Đó là **vận tốc cuối**.', 'When drag equals weight, the velocity stops growing. That is the **terminal velocity**.') },
              { svg: figCurve, alt: q('Đồ thị vận tốc theo thời gian: dốc lúc đầu, rồi nằm ngang ở 55 m/s.', 'Velocity against time: steep at first, then level at 55 m/s.'), text: q('Đồ thị v theo t cho thấy rõ: lúc đầu dốc như rơi tự do, sau nằm ngang.', 'The graph of v against t shows it: steep like free fall at first, then level.') }
            ]
          },
          { type: 'check', question: mc('p10dg-c1', 'predict',
            q('Hai viên bi to bằng nhau, một bằng sắt, một bằng gỗ, thả từ rất cao trong không khí. Vận tốc cuối của viên nào lớn hơn?', 'Two balls of the same size, one iron and one wooden, are dropped through the air from very high up. Which has the larger terminal velocity?'),
            [
              [q('Bằng nhau, vì cùng kích thước', 'Equal, as they are the same size'), q('Cùng vận tốc thì lực cản bằng nhau. Nhưng trọng lượng có bằng nhau không?', 'At equal speeds the drag is equal. But are the weights?')],
              [q('Bi sắt, vì nó cần lực cản lớn hơn', 'The iron one, as it needs more drag'), q('Phải rơi nhanh hơn thì lực cản mới bằng trọng lượng lớn của nó.', 'It must fall faster before drag matches its larger weight.'), true],
              [q('Bi gỗ, vì nó nhẹ nên lướt nhanh hơn trong không khí', 'The wooden one, as being light it slips through the air faster'), q('Lực cản bằng trọng lượng nhỏ thì cần vận tốc lớn hay nhỏ?', 'To match a small weight, is a high or a low speed needed?')],
              [q('Không viên nào, cả hai cứ nhanh mãi', 'Neither: both keep speeding up'), q('Lực cản cứ lớn dần thì tới lúc nào đó sẽ ra sao?', 'If drag keeps growing, what happens in the end?')]
            ],
            q('Chính vì thế ngoài đời vật nặng thường rơi nhanh hơn. Trong chân không thì hai viên rơi như nhau.', 'That is why heavy things often fall faster in real life. In a vacuum the two would fall alike.'),
            { svg: figC1, alt: q('Bi sắt và bi gỗ to bằng nhau cùng rơi.', 'An iron and a wooden ball of equal size, both falling.') }) },
          { type: 'check', question: mc('p10dg-c2', 'explain',
            q('Một người rơi đều 55 m/s khi chưa mở dù, rồi rơi đều 5 m/s sau khi mở dù. So lực cản ở hai lúc ấy.', 'A skydiver falls steadily at 55 m/s with the chute closed, then steadily at 5 m/s with it open. Compare the drag at those two times.'),
            [
              [q('Lúc 55 m/s lớn hơn, vì nhanh hơn', 'Larger at 55 m/s, as it is faster'), q('Diện tích chắn gió hai lúc có như nhau không?', 'Is the area facing the air the same both times?')],
              [q('Lúc mở dù lớn hơn, vì dù rất rộng', 'Larger with the chute, as it is so wide'), q('Nếu lớn hơn trọng lượng thì người có rơi đều được không?', 'If it beat the weight, could the fall be steady?')],
              [q('Hai lúc bằng nhau', 'The same at both times'), q('Lần nào cũng rơi đều, nên lực cản đều bằng trọng lượng.', 'Both falls are steady, so both times drag equals the weight.'), true],
              [q('Cả hai lúc đều bằng 0', '0 at both times'), q('Không có lực cản thì trọng lực sẽ làm gì?', 'Without drag, what would gravity do?')]
            ],
            q('Dù rộng giúp đạt đúng lực cản ấy ở vận tốc nhỏ, đủ chậm để đáp đất an toàn.', 'The wide chute reaches that same drag at a low speed, slow enough to land safely.'),
            { svg: figC2, alt: q('Người chưa mở dù rơi 55 m/s và người mở dù rơi 5 m/s.', 'A skydiver at 55 m/s with the chute closed and at 5 m/s with it open.') }) },
          {
            type: 'chain',
            title: q('Cái gì giữ máy bay trên trời?', 'What keeps a plane up?'),
            items: [
              { svg: figWing, alt: q('Luồng khí qua cánh bị bẻ xuống, cánh được đẩy lên.', 'Air passing a wing is bent downwards and the wing is pushed up.'), text: q('Cánh nghiêng và cong, bẻ luồng khí xuống dưới. Khí đẩy lại cánh lên trên: đó là **lực nâng**.', 'A tilted, curved wing bends the air downwards. The air pushes back up on the wing: that is **lift**.') },
              { svg: figBalance, alt: q('Máy bay bay đều: lực nâng cân bằng trọng lượng, lực đẩy cân bằng lực cản.', 'A plane in steady flight: lift balances weight, thrust balances drag.'), text: q('Bay ngang đều: lực nâng bằng trọng lượng, lực đẩy động cơ bằng lực cản. Hợp lực bằng 0.', 'In steady level flight, lift equals weight and engine thrust equals drag. The resultant is 0.') }
            ]
          },
          { type: 'callout', kind: 'real', text: q('Nước cũng nâng vật: thuyền nổi, người bơi thấy mình nhẹ hẳn. Lực nâng của nước không cần vật phải chạy.', 'Water lifts things too: boats float and swimmers feel light. Water’s lift works even on something at rest.') }
        ]
      },
      summary: {
        figure: { svg: figSummary, alt: q('Người nhảy dù, lực cản bằng trọng lượng, rơi đều.', 'A skydiver with drag equal to weight, falling steadily.') },
        keyPoints: [
          { svg: figSpeed, alt: q('Càng nhanh càng bị cản.', 'Faster means more drag.'), text: q('Lực cản tăng theo vận tốc, mặt chắn gió và hình dạng.', 'Drag grows with speed and frontal area, and depends on shape.') },
          { svg: figEnd, alt: q('Cản bằng trọng lượng.', 'Drag equals weight.'), text: q('Lực cản bằng trọng lượng thì vật rơi đều.', 'When drag equals weight, the fall is steady.') },
          { svg: figBalance, alt: q('Bốn lực lên máy bay.', 'Four forces on a plane.'), text: q('Lực nâng đẩy cánh lên khi luồng khí bị bẻ xuống.', 'Lift pushes a wing up as the air is bent down.') }
        ],
        links: [
          { lesson: 'p10-newton-laws', note: q('Rơi đều là định luật 1, rơi nhanh dần là định luật 2.', 'A steady fall is the first law; a speeding one is the second.') },
          { lesson: 'p10-weight-tension', note: q('Trọng lượng P = m·g là lực mà không khí phải cân bằng.', 'The weight P = m·g is what the air has to balance.') }
        ]
      },
      practice: {
        questions: [
          mc('p10dg-p1', 'find-error',
            q('Trên video, người vừa bung dù như bị giật bay vọt lên trời. Tú bảo: “Dù kéo họ bay lên thật.” Tú sai ở đâu?', 'In a video, a skydiver opening the chute seems to shoot up into the sky. Tu says: “The chute really pulls them upwards.” Where is the mistake?'),
            [
              [q('Dù không kéo gì cả, người chậm lại là do gió ở dưới thổi lên', 'The chute pulls nothing; wind from below slows them'), q('Trời lặng gió thì dù có hãm được người không?', 'Would a chute still work on a windless day?')],
              [q('Người bay lên thật, nhưng chỉ vài mét', 'They do rise, but just by a few metres'), q('Muốn bay lên, vận tốc phải đổi hẳn chiều. Dù có làm được không?', 'To rise, the velocity must reverse. Can a chute do that?')],
              [q('Lúc bung dù, trọng lực mất trong chốc lát', 'Gravity vanishes for a moment'), q('Trái Đất có ngừng hút người ấy không?', 'Does the Earth stop pulling?')],
              [q('Họ vẫn rơi, chỉ chậm lại; người quay phim rơi nhanh hơn', 'They still fall, but slower than the person filming'), q('Máy quay tụt xuống nhanh, nên người kia trông như bay lên.', 'The camera drops away fast, so the other seems to rise.'), true]
            ],
            q('Lực cản lớn hơn trọng lượng nên gia tốc hướng lên. Gia tốc hướng lên khi đang rơi nghĩa là chậm lại, không phải bay lên.', 'Drag beats weight, so the acceleration is upwards. While falling, that means slowing down, not going up.'),
            { svg: figP1, alt: q('Một người đã bung dù, một người đang rơi cầm máy quay.', 'One skydiver with an open chute and one still falling with a camera.') }),
          mc('p10dg-p2', 'what-if',
            q('Máy bay đang bay ngang đều. Phi công tăng lực đẩy động cơ rồi giữ ở mức mới. Vận tốc máy bay sẽ thế nào?', 'A plane flies level at a steady speed. The pilot raises the engine thrust and keeps it at the new level. What does the speed do?'),
            [
              [q('Tăng mãi không dừng', 'It grows for ever'), q('Bay nhanh hơn thì lực cản có đứng yên không?', 'Does drag stay the same at higher speed?')],
              [q('Không đổi chút nào', 'It does not change at all'), q('Ngay lúc vừa tăng lực đẩy, hợp lực còn bằng 0 không?', 'Just after the thrust rises, is the resultant still 0?')],
              [q('Tăng, rồi đều ở mức cao hơn', 'It grows, then steadies at a higher value'), q('Lực cản tăng theo tới khi bằng lực đẩy mới.', 'Drag grows with it until it equals the new thrust.'), true],
              [q('Tăng vọt lên rồi tụt về đúng mức cũ', 'It shoots up, then drops back to the old value'), q('Ở vận tốc cũ, lực cản có cân bằng được lực đẩy mới không?', 'At the old speed, could drag balance the new thrust?')]
            ],
            q('Giống người rơi: có một vận tốc mà ở đó lực cản vừa đủ cân bằng. Ô tô đạp hết ga cũng vậy.', 'It is like the skydiver: there is a speed at which drag just balances. A car at full throttle does the same.'),
            { svg: figP2, alt: q('Máy bay có lực đẩy dài hơn lực cản, vận tốc chưa biết.', 'A plane with thrust longer than drag, speed unknown.') }),
          mc('p10dg-p3', 'explain',
            q('Cá heo và tàu ngầm có thân thon ở hai đầu giống nhau. Vì sao?', 'Dolphins and submarines share a body that tapers at both ends. Why?'),
            [
              [q('Thân thon thì nổi được trên mặt nước', 'A tapered body floats on the surface'), q('Tàu ngầm lại cần lặn xuống. Vậy thon để làm gì?', 'But submarines need to dive. So what is the taper for?')],
              [q('Nước lướt qua êm nên ít bị cản', 'Water slides past smoothly, so there is less drag'), q('Phần đuôi thon làm bớt luồng xoáy phía sau.', 'The tapered tail cuts the swirl left behind.'), true],
              [q('Thân thon nhẹ hơn mọi hình dạng khác', 'A tapered body is lighter than any other shape'), q('Hình dạng có quyết định khối lượng không?', 'Does shape decide mass?')],
              [q('Thân thon chứa được nhiều không khí hơn', 'A tapered body holds more air inside'), q('Hình cầu còn chứa được nhiều hơn. Sao không ai làm tàu hình cầu?', 'A sphere would hold more. Why are ships not spheres?')]
            ],
            q('Nước đặc hơn không khí khoảng 800 lần, nên ở dưới nước hình dạng còn quan trọng hơn.', 'Water is about 800 times denser than air, so shape matters even more there.'),
            { svg: figP3, alt: q('Cá heo và tàu ngầm có thân thon giống nhau.', 'A dolphin and a submarine with the same tapered shape.') }),
          {
            id: 'p10dg-p4', type: 'numeric', kind: 'compute',
            prompt: q('Người và dù nặng 90 kg đang rơi. Dù vừa bung, lực cản là 2 250 N. Lấy g = 10 m/s². Độ lớn gia tốc lúc ấy là bao nhiêu?', 'A skydiver with gear has a mass of 90 kg. The chute has just opened and the drag is 2,250 N. Take g = 10 m/s². How large is the acceleration?'),
            figure: { svg: figP4, alt: q('Người nhảy dù 90 kg, lực cản 2 250 N hướng lên, gia tốc chưa biết.', 'A 90 kg skydiver, drag 2,250 N upwards, acceleration unknown.') },
            answer: 15, tolerance: 0.05, unit: q('m/s²', 'm/s²'),
            commonErrors: [
              { value: 25, feedback: q('Con mới dùng lực cản. Trọng lực vẫn đang kéo xuống.', 'You used the drag alone. Gravity is still pulling down.') },
              { value: 35, feedback: q('Lực cản và trọng lực cùng chiều hay ngược chiều?', 'Do drag and gravity point the same way?') }
            ],
            wrongFeedback: q('Tìm trọng lượng, lấy hiệu hai lực, rồi chia cho khối lượng.', 'Find the weight, take the difference of the forces, then divide by the mass.'),
            hint: q('Hợp lực = lực cản − m·g.', 'Resultant = drag − m·g.'),
            explain: q('P = 900 N. Hợp lực: 2 250 − 900 = 1 350 N, hướng lên. a = 1 350 : 90 = 15 m/s².', 'P = 900 N. Resultant: 2,250 − 900 = 1,350 N upwards. a = 1,350 : 90 = 15 m/s².')
          },
          {
            id: 'p10dg-p5', type: 'order', kind: 'predict',
            prompt: q('Xếp bốn lúc của một cú nhảy dù theo thứ tự thời gian.', 'Put these four moments of a parachute jump in time order.'),
            figure: { svg: figP5, alt: q('Đường rơi từ máy bay tới lúc mở dù.', 'The path from the plane to the open parachute.') },
            items: [
              { text: q('Gia tốc gần bằng g', 'The acceleration is close to g') },
              { text: q('Gia tốc nhỏ dần nhưng vẫn hướng xuống', 'The acceleration shrinks but still points down') },
              { text: q('Rơi đều chừng 55 m/s', 'A steady fall at about 55 m/s') },
              { text: q('Gia tốc hướng lên', 'The acceleration points up') }
            ],
            wrongFeedback: q('Lực cản lúc nào nhỏ nhất, lúc nào vượt trọng lượng?', 'When is drag smallest, and when does it beat the weight?'),
            hint: q('Lúc đầu chưa có lực cản. Lúc bung dù lực cản lớn nhất.', 'There is no drag at the start. It is largest when the chute opens.'),
            explain: q('Vừa nhảy: a gần g. Lực cản tăng nên a nhỏ dần về 0, rơi đều. Bung dù: lực cản vượt trọng lượng, a hướng lên, người chậm lại.', 'Just jumped: a is close to g. Drag grows, so a shrinks to 0: a steady fall. The chute opens: drag beats weight, a points up and the fall slows.')
          },
          mc('p10dg-p6', 'compute',
            q('Viên bi 0,2 kg rơi trong dầu, lúc này lực cản của dầu và lực đẩy lên của dầu tổng cộng 0,8 N. Lấy g = 10 m/s². Gia tốc của bi là bao nhiêu?', 'A 0.2 kg ball falls through oil. Right now the drag and the upthrust of the oil add up to 0.8 N. Take g = 10 m/s². What is its acceleration?'),
            [
              [q('6 m/s²', '6 m/s²'), q('Trọng lượng 2 N, hợp lực 1,2 N, chia cho 0,2 kg.', 'Weight 2 N, resultant 1.2 N, divided by 0.2 kg.'), true],
              [q('10 m/s²', '10 m/s²'), q('Con coi như bi rơi trong chân không.', 'You treated it as falling in a vacuum.')],
              [q('14 m/s²', '14 m/s²'), q('Dầu đẩy bi xuống hay cản bi lại?', 'Does the oil push the ball down or hold it back?')],
              [q('4 m/s²', '4 m/s²'), q('Đó là phần dầu làm giảm đi. Phần còn lại là bao nhiêu?', 'That is what the oil takes away. How much is left?')]
            ],
            q('P = 0,2 × 10 = 2 N. a = (2 − 0,8) : 0,2.', 'P = 0.2 × 10 = 2 N. a = (2 − 0.8) : 0.2.'),
            { svg: figP6, alt: q('Viên bi 0,2 kg rơi trong bình dầu, dầu cản 0,8 N.', 'A 0.2 kg ball falling in oil that resists with 0.8 N.') })
        ]
      },
      apply: {
        intro: q('Xe đua, máy bay nhỏ, giọt mưa: chỗ nào có không khí là có lực cản.', 'Racing bikes, drones, raindrops: wherever there is air, there is drag.'),
        questions: [
          mc('p10dg-a1', 'real-world',
            q('Các tay đua xe đạp thường chạy nối sát nhau. Người chạy sau đỡ tốn sức hơn hẳn. Vì sao?', 'Racing cyclists often ride close behind one another. Those behind use far less energy. Why?'),
            [
              [q('Người trước rẽ không khí, người sau ít bị cản', 'The one in front parts the air, so those behind meet less drag'), q('Phía sau người trước, không khí đã bị kéo đi theo một phần.', 'Behind the leader, some of the air is already moving along.'), true],
              [q('Người trước kéo người sau bằng lực hấp dẫn', 'The one in front pulls the others along by gravity'), q('Lực hút giữa hai người có đủ lớn để thấy được không?', 'Is the pull between two people large enough to notice?')],
              [q('Người sau có mặt đường nhẵn hơn để chạy', 'Those behind get a smoother road surface'), q('Một chiếc xe đạp lướt qua có làm mặt đường đổi không?', 'Does one passing bicycle change the road?')],
              [q('Người sau luôn chạy với tốc độ chậm hơn', 'Those behind always ride at a lower speed'), q('Nếu chậm hơn thì họ có bám sát được mãi không?', 'If slower, could they stay right behind?')]
            ],
            q('Vì vậy cả đội thay phiên nhau dẫn đầu. Đàn chim bay xa cũng luân phiên con đầu đàn.', 'So a team takes turns at the front. Birds on long flights swap leaders too.'),
            { svg: figA1, alt: q('Hai tay đua chạy nối nhau, gió thổi từ phía trước.', 'Two cyclists in line with the air coming from the front.') }),
          mc('p10dg-a2', 'connect',
            q('Máy bay bốn cánh quạt 2 kg bay thẳng lên, nhanh dần 1,5 m/s². Không khí cản 3 N. Lấy g = 10 m/s². Lực nâng của cánh quạt là bao nhiêu?', 'A 2 kg quadcopter climbs straight up, speeding up at 1.5 m/s². The air drags with 3 N. Take g = 10 m/s². What lift do the rotors give?'),
            [
              [q('20 N', '20 N'), q('Lực ấy chỉ đủ giữ nó đứng yên trên không.', 'That is just enough to hover.')],
              [q('23 N', '23 N'), q('Con còn thiếu một lực: đi lên thì bị cản về phía nào?', 'One force is missing: which way is the drag as it climbs?')],
              [q('14 N', '14 N'), q('Lực ấy nhỏ hơn trọng lượng. Nó có bay lên được không?', 'That is below the weight. Could it climb?')],
              [q('26 N', '26 N'), q('20 N cho trọng lượng, 3 N cho lực cản, 3 N để tăng tốc.', '20 N for the weight, 3 N for the drag, 3 N to speed up.'), true]
            ],
            q('Lực nâng − 20 − 3 = m·a = 2 × 1,5 = 3 N.', 'Lift − 20 − 3 = m·a = 2 × 1.5 = 3 N.'),
            { svg: figA2, alt: q('Máy bay bốn cánh quạt 2 kg, lực cản 3 N hướng xuống, lực nâng chưa biết.', 'A 2 kg quadcopter, 3 N of drag downwards, lift unknown.') }),
          {
            id: 'p10dg-a3', type: 'open', kind: 'explain',
            prompt: q('Giọt mưa rơi từ đám mây cao 2 000 m. Không có không khí, nó sẽ tới đất với khoảng 200 m/s, nhanh như đạn. Vì sao mưa thật không làm con bị thương?', 'A raindrop falls from a cloud 2,000 m up. With no air it would arrive at about 200 m/s, like a bullet. Why does real rain not hurt you?'),
            figure: { svg: figA3, alt: q('Mây ở độ cao 2 000 m, mưa rơi xuống đất, vận tốc chưa biết.', 'A cloud 2,000 m up with rain falling, speed unknown.') },
            points: [
              q('Giọt mưa rơi càng nhanh thì lực cản càng lớn.', 'The faster a raindrop falls, the larger the drag.'),
              q('Tới lúc lực cản bằng trọng lượng, nó rơi đều.', 'Once drag equals its weight, it falls steadily.'),
              q('Giọt nước rất nhẹ nên vận tốc cuối ấy nhỏ, chỉ vài mét mỗi giây.', 'A drop is very light, so that terminal velocity is low: some metres a second.')
            ],
            model: q('Giọt mưa rơi nhanh dần thì không khí cản mạnh dần. Tới lúc lực cản bằng trọng lượng, hợp lực bằng 0 và nó rơi đều. Giọt nước rất nhẹ nên chỉ cần vận tốc nhỏ là đã cân bằng, chừng vài mét mỗi giây. Vì thế mưa chạm người không đau.', 'As a raindrop speeds up, the air resists harder. When drag equals its weight, the resultant is 0 and it falls steadily. A drop is very light, so a low speed is enough for that balance: some metres a second. That is why rain does not hurt.'),
            explain: q('Mưa đá thì khác: viên đá to và nặng, vận tốc cuối lớn hơn nhiều, nên làm móp cả ô tô.', 'Hail is another matter: big, heavy stones have a far higher terminal velocity and can dent cars.')
          }
        ],
        mission: q('Con lấy mấy khuôn giấy làm bánh giống nhau. Thả một cái, rồi thả ba cái lồng vào nhau từ cùng độ cao. Cái nào chạm đất trước? Hình dạng có đổi không?', 'Take some identical paper cake cases. Drop one, then three nested together, from the same height. Which lands first? Did the shape change?')
      },
      review: {
        cards: [
          { id: 'p10dg-r1', front: q('Lực cản phụ thuộc những gì?', 'What does drag depend on?'), back: q('Vận tốc, mặt chắn gió, hình dạng, và chất vật đi qua: không khí hay nước.', 'Speed, frontal area, shape, and what the object moves through: air or water.') },
          { id: 'p10dg-r2', front: q('Vận tốc cuối là gì?', 'What is terminal velocity?'), back: q('Vận tốc rơi đều, khi lực cản đã bằng trọng lượng.', 'The steady falling speed, once drag equals weight.') },
          { id: 'p10dg-r3', front: q('Vừa bung dù, gia tốc hướng về đâu?', 'The chute has just opened. Which way is the acceleration?'), back: q('Hướng lên, nên người rơi chậm lại chứ không bay lên.', 'Upwards, so the fall slows down; the person does not rise.') },
          { id: 'p10dg-r4', front: q('Lực nâng của cánh máy bay do đâu?', 'Where does a wing’s lift come from?'), back: q('Cánh bẻ luồng khí xuống dưới, khí đẩy lại cánh lên trên.', 'The wing bends the air downwards and the air pushes back up.') },
          { id: 'p10dg-r5', front: q('Máy bay bay ngang đều, các lực thế nào?', 'A plane flies level and steadily. How are the forces?'), back: q('Lực nâng bằng trọng lượng, lực đẩy bằng lực cản.', 'Lift equals weight and thrust equals drag.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
