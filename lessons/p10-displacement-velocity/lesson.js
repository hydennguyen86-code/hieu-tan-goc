/* Lesson: p10-displacement-velocity — Độ dịch chuyển và vận tốc: quãng đường và độ dịch chuyển, tốc độ và vận tốc, cộng hai vận tốc (Vật lí 10, Chương II, Bài 4–5). */
/* Kiến thức chuẩn của chương trình Vật lí 10; mọi số liệu, tên người, tình huống là giả sử, tự đặt. Không chép câu chữ hay bài tập của sách.
 * Không dùng câu sinh theo tham số (hình phải vẽ theo từng tình huống). Không dùng PhET. Mọi mũi tên vẽ đúng tỉ lệ, test đo lại từ SVG.
 * Video: tên và link lấy từ kết quả tìm kiếm YouTube ngày 2026-12-27, chưa ai xem hết. */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card, D = KL.widgets['p10-displacement-velocity/way-lab'].model.draw;
  var path = D.path, dot = D.dot;
  var INK = '#0f172a', RED = '#dc2626', BLUE = '#1d4ed8', GREEN = '#15803d', ORANGE = '#b45309', GREY = '#94a3b8';
  function nb(s) { return s.replace(/(\d) (km\/h|m\/s|m\/phút|m\/min|km|m|phút|giờ|minutes|hours?)(?![a-zà-ỹ\/])/g, '$1\u00a0$2'); }
  function q(vi, en) { return { vi: nb(vi), en: nb(en) }; }
  function lab(x, y, vi, en, fill, anchor) { return S.t(x, y, nb(vi), nb(en), { size: 22, weight: 700, fill: fill || INK, anchor: anchor }); }
  function same(x, y, s, fill, size) { return S.t(x, y, nb(s), nb(s), { size: size || 22, weight: 800, fill: fill || INK }); }
  function go(x1, y1, x2, y2, c, w) { return S.arrow(x1, y1, x2, y2, c || BLUE, w || 6); }
  function end(x, y) { return '<rect x="' + (x - 9) + '" y="' + (y - 9) + '" width="18" height="18" fill="#fca5a5" stroke="' + INK + '" stroke-width="2"/>'; }
  function start(x, y) { return dot(x, y, 9, '#86efac'); }
  function road(d) { return path(d, '#cbd5e1', 20, ' stroke-linejoin="round" stroke-linecap="round"') + path(d, BLUE, 4, ' stroke-linejoin="round" stroke-dasharray="10 6"'); }
  function water(y1, y2) { return '<rect x="8" y="' + y1 + '" width="384" height="' + (y2 - y1) + '" fill="#bae6fd"/>'; }
  /** A boat seen from above, pointing along deg (0 = right, 90 = up). */
  function boat(x, y, deg, k) { return '<g transform="translate(' + x + ' ' + y + ') rotate(' + (-deg) + ') scale(' + (k || 1) + ')"><path d="M-26,-12 H8 L28,0 L8,12 H-26 Z" fill="#fde68a" stroke="' + INK + '" stroke-width="2.5"/></g>'; }
  function person(x, y, c) { return dot(x, y - 40, 8, '#f2c79b') + path('M' + x + ',' + (y - 30) + ' V' + (y - 14), c, 10, ' stroke-linecap="round"') + path('M' + (x - 6) + ',' + y + ' L' + x + ',' + (y - 13) + ' L' + (x + 6) + ',' + y, INK, 4, ' stroke-linejoin="round"'); }

  var figHook = card('<rect x="36" y="30" width="112" height="180" rx="16" fill="#0f172a"/><rect x="44" y="42" width="96" height="156" rx="8" fill="#fff"/>' + same(92, 112, '2 km', BLUE, 28) + lab(92, 146, 'đã đi', 'done') + start(236, 164) + person(236, 150, '#7c3aed') + same(330, 128, '?', RED, 60), 240);

  /* learning part 1: way and displacement */
  var WAY = 'M50,180 C70,60 150,40 190,110 C230,180 300,220 350,70';
  var figWay = card(road(WAY) + start(50, 180) + end(350, 70) + lab(236, 40, 'quãng đường s', 'distance s', BLUE), 224);
  var figArrow = card(path(WAY, '#cbd5e1', 20, ' stroke-linecap="round"') + go(50, 180, 350, 70, RED) + start(50, 180) + lab(200, 216, 'độ dịch chuyển d', 'displacement d', RED), 256);
  var figStraight = card(road('M50,56 H350') + go(50, 56, 350, 56, RED) + start(50, 56) + lab(200, 98, 's bằng độ lớn của d', 's equals the size of d') + road('M50,190 L200,146 L350,190') + go(50, 190, 350, 190, RED) + start(50, 190) + lab(200, 222, 's lớn hơn', 's is longer'), 256);
  /* 1 m = 4 px: +70 m, then -30 m, sum +40 m */
  var figSign = card(path('M40,60 H380', GREY, 2) + go(50, 60, 330, 60, BLUE) + same(190, 42, '+70 m', BLUE) + go(330, 100, 210, 100, ORANGE) + same(280, 136, '−30 m', ORANGE) + go(50, 166, 210, 166, RED) + same(130, 204, '+40 m', RED) + start(50, 60) + lab(300, 206, 'chiều dương →', 'positive way →'), 246);

  /* learning part 2: speed and velocity */
  var figSpeed = card(road('M40,130 L120,50 L200,130 L280,50 L360,130') + start(40, 130) + end(360, 130) + same(200, 196, 's : t', BLUE, 30), 220);
  var figVel = card(path('M40,130 L120,50 L200,130 L280,50 L360,130', '#cbd5e1', 20, ' stroke-linejoin="round" stroke-linecap="round"') + go(40, 130, 360, 130, RED) + start(40, 130) + same(200, 196, 'd : t', RED, 30), 220);
  function dial(x, y, r) {
    var s = path(S.arcPath(x, y, r, -30, 210), INK, 5);
    for (var i = 0; i <= 8; i++) { var a = (-120 + 30 * i - 90) * Math.PI / 180; s += path('M' + D.r1(x + (r - 14) * Math.cos(a)) + ',' + D.r1(y + (r - 14) * Math.sin(a)) + ' L' + D.r1(x + r * Math.cos(a)) + ',' + D.r1(y + r * Math.sin(a)), INK, 3); }
    var n = (30 - 90) * Math.PI / 180;
    return s + path('M' + x + ',' + y + ' L' + D.r1(x + (r - 24) * Math.cos(n)) + ',' + D.r1(y + (r - 24) * Math.sin(n)), RED, 5) + dot(x, y, 7, INK);
  }
  var figDial = card(dial(110, 120, 88) + go(236, 116, 356, 116, RED, 8) + lab(296, 60, 'thêm hướng', 'add a direction', RED), 222);

  /* learning part 3: adding velocities; 24 px for 1 m/s along a line, 16 px for 1 m/s at right angles */
  var figTrain = card('<rect x="30" y="52" width="300" height="112" rx="14" fill="#e0e7ff" stroke="' + INK + '" stroke-width="3"/>' + dot(90, 172, 12, '#64748b') + dot(270, 172, 12, '#64748b') + person(180, 160, '#c2410c') + go(200, 128, 240, 128, ORANGE) + go(336, 108, 388, 108, BLUE) + person(200, 244, '#0d9488') + path('M8,190 H392', GREY, 3), 256);
  var figLine = card(go(40, 48, 160, 48, BLUE) + go(160, 48, 232, 48, ORANGE) + same(100, 34, '5 m/s', BLUE) + same(200, 34, '3 m/s', ORANGE) + go(40, 84, 232, 84, RED) + same(280, 92, '8 m/s', RED) + path('M20,112 H380', '#cbd5e1', 2) + go(40, 160, 160, 160, BLUE) + go(160, 184, 88, 184, ORANGE) + same(100, 146, '5 m/s', BLUE) + same(206, 192, '3 m/s', ORANGE) + go(40, 214, 88, 214, RED) + same(140, 222, '2 m/s', RED), 240);
  var figPerp = card(go(70, 200, 70, 72, BLUE) + go(70, 72, 166, 72, ORANGE) + go(70, 200, 166, 72, RED) + path('M70,88 H86 V72', GREY, 2) + same(34, 142, '8', BLUE) + same(118, 52, '6', ORANGE) + same(150, 146, '10', RED) + same(290, 110, '6² + 8² = 10²') + same(290, 154, 'm/s', GREY), 224);

  /* questions */
  var figC1 = card(road('M40,150 L360,150') + road('M40,150 L110,50 L300,50 L360,150') + start(40, 150) + end(360, 150) + same(200, 192, 'An') + lab(204, 92, 'Bình', 'Binh'), 224);
  var figC2 = card(water(56, 176) + dot(200, 188, 8, '#86efac') + end(200, 44) + go(60, 116, 130, 116, ORANGE) + go(280, 116, 350, 116, ORANGE) + boat(200, 160, 90, 0.7) + same(232, 128, '?', RED, 34) + lab(98, 212, 'nước chảy →', 'water flows →', ORANGE), 246);
  var figP1 = card(path('M40,190 H200 A120,120 0 0 0 320,70 V20', '#94a3b8', 40) + path('M40,190 H200 A120,120 0 0 0 320,70 V20', '#fff', 3, ' stroke-dasharray="12 10"') + [[100, 190], [284.9, 154.9], [320, 56]].map(function (p) { return dot(p[0], p[1], 11, '#fbbf24'); }).join('') + same(100, 146, '40 km/h') + same(190, 112, '40 km/h') + same(210, 48, '40 km/h'), 232);
  var figP3 = card(path('M60,120 H340', '#cbd5e1', 20, ' stroke-linecap="round"') + '<path d="M36,92 L60,66 L84,92 V112 H36 Z" fill="#fed7aa" stroke="' + INK + '" stroke-width="2.5"/><path d="M312,74 H368 V112 H312 Z" fill="#ddd6fe" stroke="' + INK + '" stroke-width="2.5"/>' + lab(60, 160, 'nhà', 'home') + lab(338, 160, 'trường', 'school') + same(200, 84, '900 m'), 204);
  var figP4 = card(road('M60,60 H300 V160') + start(60, 60) + end(300, 160) + same(180, 40, '120 m') + same(348, 118, '50 m') + same(150, 150, '?', RED, 34), 212);
  var figP6 = card(['A', 'B', 'C', 'D'].map(function (n, i) {
    var y = 40 + 46 * i, w = [-90, 0, 60, -40][i];
    return same(28, y + 8, n) + same(104, y + 8, [820, 780, 750, 800][i] + '', BLUE) + (w ? go(w > 0 ? 220 : 290, y, w > 0 ? 290 : 220, y, ORANGE) + same(342, y + 8, String(Math.abs(w)), ORANGE) : lab(256, y + 2, 'lặng gió', 'no wind', ORANGE));
  }).join(''), 222);
  var figA1 = card('<path d="M8,200 L90,90 L150,160 L230,60 L320,170 L392,110 V210 H8 Z" fill="#bbf7d0"/><path d="M172,196 L200,150 L228,196 Z" fill="#fb923c" stroke="' + INK + '" stroke-width="2.5"/>' + same(200, 50, '5 km', BLUE) + same(334, 66, '?', RED, 40), 218);
  var figA2 = card(water(30, 150) + go(40, 58, 120, 58, ORANGE) + go(280, 128, 360, 128, ORANGE) + boat(200, 92, 0, 1.2) + path('M60,150 V176', INK, 5) + lab(76, 200, 'bến', 'dock') + lab(270, 188, 'nước chảy →', 'water flows →', ORANGE), 234);
  var figA3 = card(path('M60,190 H260 V40', '#cbd5e1', 20, ' stroke-linejoin="round" stroke-linecap="round"') + start(60, 190) + end(260, 40) + same(160, 170, '200 m') + same(206, 110, '150 m') + go(350, 214, 350, 176, GREY, 4) + lab(350, 138, 'bắc', 'north'), 232);

  var figSummary = card(path('M190,14 V252', '#cbd5e1', 2) + lab(100, 38, 'con đường', 'the way', BLUE) + lab(300, 38, 'mũi tên', 'the arrow', RED) + road('M40,110 L80,78 L120,110 L160,78') + go(240, 94, 360, 94, RED) + lab(100, 150, 'quãng đường', 'distance') + lab(294, 150, 'độ dịch chuyển', 'displacement') + same(100, 196, ': t') + same(300, 196, ': t') + lab(100, 226, 'tốc độ', 'speed', BLUE) + lab(300, 226, 'vận tốc', 'velocity', RED), 266);

  var altArrow = q('Con đường cong màu xám. Một mũi tên đỏ thẳng nối chỗ đầu với chỗ cuối.', 'A curved grey way. A straight red arrow joins start to finish.');
  var altSign = q('Mũi tên +70 m sang phải, rồi −30 m sang trái. Mũi tên đỏ bên dưới là +40 m.', 'An arrow of +70 m to the right, then −30 m to the left. The red arrow below is +40 m.');
  var altVel = q('Con đường gấp khúc màu xám, mũi tên đỏ thẳng từ đầu tới cuối, bên dưới ghi d : t.', 'A zigzag grey way, a straight red arrow from start to finish, with d : t below.');
  var altPerp = q('Mũi tên 8 đi lên, mũi tên 6 nối tiếp sang phải. Mũi tên đỏ khép tam giác vuông dài 10.', 'An arrow of 8 going up, then one of 6 to the right. The red arrow closing the right triangle is 10 long.');

  function mc(id, kind, prompt, options, explain, figure) {   // options: [text, feedback, true for the right one]
    var o = { id: id, type: 'mcq', kind: kind, prompt: prompt, options: options.map(function (x) { var r = { text: x[0], feedback: x[1] }; if (x[2]) r.correct = true; return r; }), explain: explain };
    if (figure) o.figure = figure;
    return o;
  }

  KL.registerLesson({
    id: 'p10-displacement-velocity',
    version: 1,
    minutes: 35,
    summary: q('Con phân biệt con đường đã đi với mũi tên từ chỗ đầu tới chỗ cuối, rồi xem hai chuyển động chồng lên nhau thì người đứng yên thấy gì.', 'Tell the way you walked from the arrow that joins start to finish, then see what a bystander sees when two motions are put together.'),
    terms: [q('quãng đường', 'distance'), q('độ dịch chuyển', 'displacement'), q('tốc độ', 'speed'), q('vận tốc', 'velocity'), q('đại lượng vectơ', 'vector quantity')],
    videos: [
      { kind: 'video', lang: 'vi', source: 'OLM.VN', verified: '2026-12-27', title: q('Bài 4: Độ dịch chuyển và quãng đường đi được (phần 1)', 'Lesson 4: Displacement and distance, part 1 (Vietnamese)'), url: 'https://www.youtube.com/watch?v=-yvU6sncrpM' },
      { kind: 'video', lang: 'en', source: 'YouTube', verified: '2026-12-27', title: q('Quãng đường, độ dịch chuyển, tốc độ, vận tốc (tiếng Anh)', 'Distance, Displacement, Speed and Velocity'), url: 'https://www.youtube.com/watch?v=GMXJ-JU-Fdg' }
    ],
    steps: {
      hook: {
        scenario: q('Chiều nay Hà chạy bộ quanh khu nhà. Chạy xong, điện thoại báo đã đi 2 km. Em trai Hà ở nhà, cầm chai nước định đem ra cho chị.', 'This afternoon Ha goes running around the neighbourhood. At the end the phone says 2 km. Ha’s little brother is at the starting point with a bottle of water to bring.'),
        prompt: q('Chỉ biết con số 2 km, em đoán được Hà đang cách chỗ bắt đầu bao xa?', 'Knowing only the number 2 km, how far from the starting point is Ha?'),
        figure: { svg: figHook, alt: q('Điện thoại ghi đã đi 2 km. Bên cạnh là Hà đứng cùng dấu hỏi.', 'A phone showing 2 km covered. Next to it stand Ha and a question mark.') },
        options: [
          { text: q('Đúng 2 km', 'Exactly 2 km') },
          { text: q('Chưa biết được, chỉ biết không quá 2 km', 'Not known, only that it is at most 2 km') },
          { text: q('Chắc chắn đúng 1 km', 'Surely exactly 1 km') }
        ],
        answer: 1,
        reveal: q('Hà có thể chạy thẳng một mạch, cũng có thể chạy vòng rồi đứng ngay trước cửa nhà. Con số trên điện thoại giống hệt nhau. Muốn biết Hà ở đâu, em cần một thứ khác ngoài quãng đường.', 'Ha may have run straight on, or in a loop that ended at the front door. The phone shows the same number. To know where Ha is, you need something other than the distance.')
      },
      explore: {
        intro: q('Mọi con số ở đây là giả sử. Con đoán trước, hình kết quả hiện sau. Mỗi câu chỉ tính lần đoán đầu.', 'All numbers here are made up. Guess first, then the result is drawn. Only the first guess of each case counts.'),
        widget: 'p10-displacement-velocity/way-lab',
        tasks: [
          { id: 'p10dv-t1', auto: true, text: q('Mở Mũi tên dài bao nhiêu? Đoán đúng ngay lần đầu ở 4 câu.', 'Open How long is the arrow? Get 4 cases right on the first guess.') },
          { id: 'p10dv-t2', auto: true, text: q('Mở Người đứng yên thấy gì? Đoán đúng ngay lần đầu ở 4 câu.', 'Open What does the bystander see? Get 4 cases right on the first guess.') },
          { id: 'p10dv-t3', auto: false, text: q('Tự trả lời rồi đánh dấu: khi nào mũi tên dài đúng bằng con đường đã đi?', 'Answer for yourself, then tick: when is the arrow exactly as long as the way walked?') }
        ]
      },
      why: {
        blocks: [
          {
            type: 'chain',
            title: q('Đi bao nhiêu, dời bao nhiêu', 'How far you went, how far you got'),
            items: [
              { svg: figWay, alt: q('Con đường cong từ chấm tròn tới ô vuông, ghi quãng đường s.', 'A curved way from a round dot to a square, marked distance s.'), text: q('Độ dài con đường con thật sự đi qua là **quãng đường**, kí hiệu s.', 'The length of the way you really travel is the **distance**, written s.') },
              { svg: figArrow, alt: altArrow, text: q('Mũi tên thẳng từ chỗ đầu tới chỗ cuối là **độ dịch chuyển**, kí hiệu d. Nó có độ lớn và có hướng.', 'The straight arrow from start to finish is the **displacement**, written d. It has a size and a direction.') },
              { svg: figStraight, alt: q('Đường thẳng thì mũi tên trùng con đường. Đường gấp khúc thì con đường dài hơn mũi tên.', 'On a straight way the arrow lies on the way. On a bent way the way is longer than the arrow.'), text: q('Đi thẳng, không quay đầu thì hai độ dài bằng nhau. Chỉ cần đổi hướng là quãng đường dài hơn.', 'Go straight without turning back and the two lengths are equal. Change direction and the distance is longer.') },
              { svg: figSign, alt: altSign, text: q('Đi tới đi lui trên một đường thẳng thì chọn một chiều là dương. Chiều ngược lại ghi dấu trừ rồi cộng.', 'Going back and forth on a line, call one way positive. Write the other way with a minus sign, then add.') }
            ]
          },
          { type: 'callout', kind: 'tip', text: q('Đại lượng có cả độ lớn và hướng gọi là đại lượng vectơ. Quãng đường chỉ có độ lớn, nên là đại lượng vô hướng.', 'A quantity with both size and direction is a vector. Distance has only a size, so it is a scalar.') },
          { type: 'check', question: mc('p10dv-c1', 'predict',
            q('An và Bình cùng đi từ trường tới nhà văn hoá. An đi đường thẳng, Bình vòng qua chợ. Thứ gì chắc chắn giống nhau ở hai bạn?', 'An and Binh both go from school to the community centre. An goes straight, Binh goes round by the market. What is surely the same for both?'), [
              [q('Quãng đường đi', 'Their distance'), q('Con thử dò ngón tay theo hai con đường trên hình. Chúng dài như nhau không?', 'Trace both ways in the picture with a finger. Are they equally long?')],
              [q('Độ dịch chuyển', 'Their displacement'), q('Hai bạn chung chỗ đầu, chung chỗ cuối.', 'They share the same start and the same finish.'), true],
              [q('Thời gian đi', 'Their travel time'), q('Đề có nói ai đi nhanh, ai đi chậm không?', 'Does the question say who goes faster?')],
              [q('Tốc độ đi', 'Their speed'), q('Bình đi xa hơn, nhưng đề không cho biết hết bao lâu.', 'Binh goes farther, but we are not told how long it takes.')]
            ], q('Mũi tên chỉ nhìn chỗ đầu và chỗ cuối, không quan tâm giữa đường con rẽ đâu.', 'The arrow only looks at start and finish. It does not care where you turned on the way.'),
            { svg: figC1, alt: q('Hai con đường cùng nối một chấm tròn với một ô vuông. An đi đường thẳng, Bình đi đường vòng.', 'Two ways joining the same dot to the same square. An takes the straight one, Binh the bent one.') }) },
          {
            type: 'chain',
            title: q('Hai kiểu nói nhanh chậm', 'Two ways to say how fast'),
            items: [
              { svg: figSpeed, alt: q('Con đường gấp khúc màu xanh, bên dưới ghi s : t.', 'A blue zigzag way with s : t below.'), text: q('Lấy quãng đường chia thời gian được **tốc độ trung bình**. Đây là con số con đã học ở lớp 7.', 'Divide the distance by the time to get the **average speed**. This is the number you met in grade 7.') },
              { svg: figVel, alt: altVel, text: q('Lấy độ dịch chuyển chia thời gian được **vận tốc trung bình**. Nó mang theo hướng của độ dịch chuyển.', 'Divide the displacement by the time to get the **average velocity**. It takes the direction of the displacement.') },
              { svg: figDial, alt: q('Đồng hồ tốc độ có kim đỏ, bên cạnh là một mũi tên chỉ hướng.', 'A speedometer with a red needle, and beside it an arrow for the direction.'), text: q('Kim đồng hồ xe chỉ **tốc độ tức thời**, ngay lúc con nhìn. Thêm hướng đi thì có vận tốc tức thời.', 'The needle shows the **instantaneous speed**, right when you look. Add the direction and you have the velocity.') }
            ]
          },
          { type: 'callout', kind: 'myth', text: q('Tốc độ với vận tốc là một? Ngoài đời hay dùng lẫn. Trong Vật lí, nói vận tốc là phải kèm hướng.', 'Are speed and velocity the same? People mix them up in daily life. In physics, a velocity always comes with a direction.') },
          {
            type: 'chain',
            title: q('Khi hai chuyển động chồng lên nhau', 'When two motions are put together'),
            items: [
              { svg: figTrain, alt: q('Một người đi bộ trong toa tàu đang chạy, một người khác đứng dưới đất nhìn lên.', 'A person walks inside a moving train while another stands on the ground looking.'), text: q('Người đi trong toa vừa bước vừa được tàu mang đi. Người đứng dưới đất thấy cả hai chuyển động gộp lại.', 'Someone walking in a train steps along and is carried by it too. A person on the ground sees both motions together.') },
              { svg: figLine, alt: q('Phía trên, 5 m/s nối 3 m/s cùng chiều thành 8 m/s. Phía dưới, ngược chiều thì còn 2 m/s.', 'Above, 5 m/s followed by 3 m/s the same way makes 8 m/s. Below, opposite ways leave 2 m/s.'), text: q('Nối đuôi hai mũi tên vận tốc. Cùng chiều thì độ lớn cộng vào, ngược chiều thì trừ bớt.', 'Join the two velocity arrows tail to tip. The same way, their sizes add. Opposite ways, one takes away from the other.') },
              { svg: figPerp, alt: altPerp, text: q('Hai vận tốc vuông góc thì tạo thành tam giác vuông. Kết quả là cạnh huyền, tính bằng định lí Pythagore.', 'Two velocities at right angles make a right triangle. The result is the hypotenuse, found with Pythagoras’ theorem.') }
            ]
          },
          { type: 'callout', kind: 'model', text: q('Viết gọn: v₁₃ = v₁₂ + v₂₃, cộng theo mũi tên. Số 1 là thuyền, số 2 là nước, số 3 là bờ.', 'In short: v₁₃ = v₁₂ + v₂₃, added as arrows. 1 is the boat, 2 the water, 3 the bank.') },
          { type: 'check', question: mc('p10dv-c2', 'real-world',
            q('Bác lái đò muốn cập đúng điểm đối diện bên kia sông, trong khi nước chảy sang phải. Bác nên hướng mũi đò thế nào?', 'A ferry pilot wants to land exactly opposite, while the water flows to the right. Which way should the bow point?'), [
              [q('Chếch sang trái', 'Slanted to the left'), q('Phần chếch ấy bù lại đoạn nước đẩy đi.', 'The slant makes up for what the water pushes away.'), true],
              [q('Thẳng sang bờ kia', 'Straight across'), q('Con vẽ thử thêm mũi tên của nước vào. Đò có còn đi thẳng không?', 'Draw the arrow of the water as well. Does the ferry still go straight?')],
              [q('Chếch sang phải', 'Slanted to the right'), q('Nước đã đẩy sang phải rồi. Chếch thêm thì đò tới đâu?', 'The water already pushes right. Where does an extra slant take the ferry?')],
              [q('Hướng nào cũng được, miễn chạy nhanh', 'Any way, if fast enough'), q('Chạy nhanh thì trôi ít hơn, nhưng có hết trôi không?', 'Going fast means less drifting, but does the drift disappear?')]
            ], q('Mũi tên của đò và của nước cộng lại phải chỉ thẳng qua sông. Muốn vậy, mũi đò phải có một phần ngược chiều nước.', 'The arrows of the ferry and the water must add up to one pointing straight across. So part of the ferry’s arrow must run against the water.'),
            { svg: figC2, alt: q('Con sông nhìn từ trên xuống, nước chảy sang phải. Đò ở bờ dưới, điểm cần tới ở ngay đối diện.', 'A river from above, flowing to the right. The ferry is at the lower bank, the landing point directly opposite.') }) },
          { type: 'callout', kind: 'warning', text: q('Đi thuyền, đi đò thật thì phải mặc áo phao và có người lớn đi cùng. Con đừng tự chèo ra chỗ nước chảy.', 'On a real boat, wear a life jacket and go with an adult. Never row out into flowing water on your own.') }
        ]
      },
      summary: {
        figure: { svg: figSummary, alt: q('Hai cột. Quãng đường chia thời gian ra tốc độ. Độ dịch chuyển chia thời gian ra vận tốc.', 'Two columns. Distance divided by time gives speed. Displacement divided by time gives velocity.') },
        keyPoints: [
          { svg: figArrow, alt: altArrow, text: q('Độ dịch chuyển là mũi tên từ chỗ đầu tới chỗ cuối.', 'Displacement is the arrow from start to finish.') },
          { svg: figSign, alt: altSign, text: q('Trên đường thẳng, chiều ngược lại mang dấu trừ.', 'On a line, the opposite way has a minus sign.') },
          { svg: figVel, alt: altVel, text: q('Vận tốc trung bình là độ dịch chuyển chia thời gian.', 'Average velocity is displacement divided by time.') },
          { svg: figPerp, alt: altPerp, text: q('Hai vận tốc cộng với nhau như nối hai mũi tên.', 'Two velocities add like arrows joined together.') }
        ],
        links: [
          { lesson: 'p7-speed', note: q('Ở lớp 7 con lấy quãng đường chia thời gian. Số ấy là tốc độ trung bình, chưa nói gì về hướng.', 'In grade 7 you divided distance by time. That number is the average speed and says nothing about direction.') },
          { lesson: 'm8-pythagoras', note: q('Hai đoạn đường hay hai vận tốc vuông góc là hai cạnh góc vuông, nên định lí Pythagore dùng được ngay.', 'Two stretches or two velocities at right angles are the legs of a right triangle, so Pythagoras’ theorem works at once.') }
        ]
      },
      practice: {
        questions: [
          mc('p10dv-p1', 'connect',
            q('Xe máy ôm một khúc cua, kim đồng hồ luôn chỉ 40 km/h. Trong lúc ấy, tốc độ và vận tốc của xe thế nào?', 'A motorbike goes round a bend with the needle always at 40 km/h. What happens to its speed and its velocity?'), [
              [q('Chỉ tốc độ thay đổi', 'Only the speed changes'), q('Kim đồng hồ đang chỉ thứ nào trong hai thứ ấy?', 'Which of the two does the needle show?')],
              [q('Cả hai đều thay đổi', 'Both of them change'), q('Con xem lại con số trên đồng hồ suốt khúc cua.', 'Look again at the number on the dial all through the bend.')],
              [q('Cả hai đều giữ nguyên', 'Both stay the same'), q('Xe vào cua và ra cua có cùng nhìn về một phía không?', 'Does the bike face the same way before and after the bend?')],
              [q('Chỉ vận tốc thay đổi', 'Only the velocity changes'), q('Độ lớn vẫn vậy nhưng hướng đi đang quay dần.', 'The size stays, but the direction keeps turning.'), true]
            ], q('Tốc độ chỉ là con số trên đồng hồ. Vận tốc còn có hướng, mà xe đang cua thì hướng đổi từng chút một.', 'Speed is just the number on the dial. Velocity also has a direction, and in a bend that changes bit by bit.'),
            { svg: figP1, alt: q('Con đường cong từ ngang sang dọc. Ba vị trí của xe đều ghi 40 km/h.', 'A road bending from across to upward. The bike is shown at three places, each marked 40 km/h.') }),
          mc('p10dv-p2', 'find-error',
            q('Xe buýt đi từ bến A tới bến B rồi quay về bến A. Cả chuyến dài 24 km, hết 1 giờ. Tú viết bốn dòng. Dòng nào sai?', 'A bus goes from station A to station B and back to A. The trip is 24 km and takes 1 hour. Tu writes four lines. Which one is wrong?'), [
              [q('Quãng đường dài 24 km', 'The distance is 24 km'), q('Đồng hồ cây số của xe đếm cả lượt đi lẫn lượt về.', 'The bus’s odometer counts both the way out and the way back.')],
              [q('Độ dịch chuyển bằng 0', 'The displacement is 0'), q('Con đặt tay vào chỗ đầu và chỗ cuối. Chúng cách nhau bao xa?', 'Put a finger on the start and one on the finish. How far apart are they?')],
              [q('Tốc độ trung bình bằng 24 km/h', 'Average speed = 24 km/h'), q('Con thử lấy quãng đường chia cho thời gian.', 'Try dividing the distance by the time.')],
              [q('Vận tốc trung bình bằng 24 km/h', 'Average velocity = 24 km/h'), q('Xe về đúng bến cũ nên tử số phải bằng 0.', 'The bus is back where it began, so the top number must be 0.'), true]
            ], q('Vận tốc trung bình lấy độ dịch chuyển chia thời gian: 0 : 1 = 0 km/h. Xe chạy cả giờ, nhưng tính chung thì chưa dời đi đâu.', 'Average velocity is displacement divided by time: 0 : 1 = 0 km/h. The bus ran for an hour, but overall it got nowhere.')),
          mc('p10dv-p3', 'what-if',
            q('Sáng, Nga đi thẳng 900 m từ nhà tới trường. Chiều, Nga đi thẳng từ trường về nhà. Độ dịch chuyển buổi chiều so với buổi sáng thế nào?', 'In the morning Nga walks 900 m straight from home to school. In the afternoon Nga walks straight home. How does the afternoon displacement compare with the morning one?'), [
              [q('Giống hệt nhau', 'Exactly the same'), q('Hai mũi tên có chỉ về cùng một phía không?', 'Do the two arrows point the same way?')],
              [q('Cùng độ lớn, ngược hướng', 'Same size, opposite direction'), q('Đổi chỗ đầu với chỗ cuối thì mũi tên quay ngược lại.', 'Swap start and finish and the arrow turns round.'), true],
              [q('Buổi chiều bằng 0', 'The afternoon one is 0'), q('Số 0 là khi gộp cả sáng lẫn chiều. Con chỉ xét riêng buổi chiều.', 'Zero is for the whole day. Look at the afternoon alone.')],
              [q('Buổi chiều dài gấp đôi', 'The afternoon one is twice as long'), q('Buổi chiều Nga đi mấy mét?', 'How many metres does Nga walk in the afternoon?')]
            ], q('Nếu buổi sáng là +900 m thì buổi chiều là −900 m. Cộng cả ngày được 0.', 'If the morning is +900 m, the afternoon is −900 m. The whole day adds up to 0.'),
            { svg: figP3, alt: q('Nhà ở bên trái, trường ở bên phải, cách nhau 900 m.', 'Home on the left, school on the right, 900 m apart.') }),
          {
            id: 'p10dv-p4', type: 'numeric', kind: 'compute',
            prompt: q('Từ cổng công viên, Vy đi 120 m về phía đông rồi đi 50 m về phía nam. Độ lớn độ dịch chuyển của Vy là bao nhiêu mét?', 'From the park gate, Vy walks 120 m east and then 50 m south. How large is Vy’s displacement, in metres?'),
            figure: { svg: figP4, alt: q('Đoạn 120 m sang ngang rồi 50 m đi xuống, tạo thành góc vuông.', 'A stretch of 120 m across, then 50 m down, making a right angle.') },
            answer: 130, tolerance: 0, unit: q('m', 'm'),
            commonErrors: [
              { value: 170, feedback: q('Đó là quãng đường Vy đi. Đề hỏi mũi tên nối thẳng.', 'That is the distance walked. The question asks for the straight arrow.') },
              { value: 70, feedback: q('Trừ chỉ dùng khi hai đoạn ngược chiều nhau. Hai đoạn này tạo góc bao nhiêu độ?', 'You subtract only when the two stretches run opposite ways. What angle do these make?') }
            ],
            wrongFeedback: q('Con vẽ mũi tên từ cổng tới chỗ Vy đứng. Hình ấy là tam giác gì?', 'Draw an arrow from the gate to where Vy stands. What kind of triangle is it?'),
            hint: q('Hai đoạn đường vuông góc với nhau. Con đã học định lí nào cho tam giác ấy?', 'The two stretches are at right angles. Which theorem do you know for such a triangle?'),
            explain: q('120² + 50² = 14 400 + 2 500 = 16 900, mà 130² = 16 900. Độ dịch chuyển lớn 130 m, còn quãng đường là 170 m.', '120² + 50² = 14,400 + 2,500 = 16,900 and 130² = 16,900. The displacement is 130 m, while the distance is 170 m.')
          },
          {
            id: 'p10dv-p5', type: 'order', kind: 'explain',
            prompt: q('Ca nô chạy ngược dòng một khúc sông đã biết chiều dài. Xếp các bước để tính thời gian đi, chọn chiều dương trước tiên.', 'A motorboat runs up a stretch of river of known length. Order the steps that give the travel time, choosing the positive way first.'),
            items: [
              { text: q('Lấy chiều ca nô chạy làm chiều dương', 'Take the way the boat runs as positive') },
              { text: q('Ghi vận tốc của nước kèm dấu trừ', 'Write the velocity of the water with a minus sign') },
              { text: q('Cộng hai vận tốc để có vận tốc so với bờ', 'Add both velocities to get the velocity past the bank') },
              { text: q('Lấy chiều dài khúc sông chia cho vận tốc vừa cộng', 'Divide the length of the stretch by that sum') }
            ],
            wrongFeedback: q('Con tự hỏi ở mỗi bước: đã có đủ thứ cần dùng chưa?', 'At each step ask yourself: do I already have everything it needs?'),
            hint: q('Chưa chọn chiều dương thì chưa biết số nào mang dấu trừ.', 'Until a positive way is chosen, you cannot tell which number gets a minus sign.'),
            explain: q('Chiều dương quyết định dấu, dấu quyết định tổng, rồi mới chia được. Bỏ qua bước dấu là chỗ hay sai nhất.', 'The positive way decides the signs, the signs decide the sum, and only then can you divide. Skipping the signs is the most common slip.')
          },
          mc('p10dv-p6', 'real-world',
            q('Bốn máy bay cùng đi một chặng, cất cánh cùng lúc. Bảng ghi tốc độ so với không khí (km/h) và gió, mũi tên sang phải là gió xuôi. Chiếc nào tới trước?', 'Four planes fly the same route and take off together. The table gives their speed through the air (km/h) and the wind; an arrow to the right is a tailwind. Which plane arrives first?'), [
              [q('Chiếc A', 'Plane A'), q('A nhanh nhất so với không khí. Nhưng không khí quanh A đang đi về đâu?', 'A is the fastest through the air. But where is the air around A going?')],
              [q('Chiếc B', 'Plane B'), q('B không bị cản. Con tính xem có chiếc nào được đẩy thêm không.', 'Nothing holds B back. Check whether any plane gets a push.')],
              [q('Chiếc C', 'Plane C'), q('Gió xuôi đưa C lên 810 km/h so với mặt đất.', 'The tailwind takes C to 810 km/h over the ground.'), true],
              [q('Chiếc D', 'Plane D'), q('Con nhìn lại chiều mũi tên gió của D.', 'Look again at which way D’s wind arrow points.')]
            ], q('So với mặt đất: A 820 − 90 = 730, B 780, C 750 + 60 = 810, D 800 − 40 = 760 km/h. Chiếc chậm nhất so với không khí lại tới trước.', 'Over the ground: A 820 − 90 = 730, B 780, C 750 + 60 = 810, D 800 − 40 = 760 km/h. The slowest plane through the air arrives first.'),
            { svg: figP6, alt: q('Bảng: A 820, gió ngược 90. B 780, lặng gió. C 750, gió xuôi 60. D 800, gió ngược 40.', 'Table: A 820, headwind 90. B 780, no wind. C 750, tailwind 60. D 800, headwind 40.') })
        ]
      },
      apply: {
        intro: q('Ba tình huống cần con quyết định. Các con số là giả sử.', 'Three situations where you decide. The numbers are made up.'),
        questions: [
          mc('p10dv-a1', 'real-world',
            q('Đồng hồ của một người đi rừng gửi tin cuối: đã đi 5 km kể từ trại, rồi mất sóng. Người ấy ngồi yên chờ. Đội cứu hộ nên khoanh vùng nào để chắc chắn không bỏ sót?', 'A hiker’s watch sends a last message: 5 km walked since leaving camp. Then the signal is lost and the hiker sits and waits. Which area should the rescue team mark to be sure of missing nothing?'), [
              [q('Cả hình tròn bán kính 5 km quanh trại', 'The whole disc of radius 5 km around the camp'), q('Người ấy có thể đi vòng và đang ở rất gần trại.', 'The hiker may have walked in loops and be very near the camp.'), true],
              [q('Chỉ đường tròn cách trại đúng 5 km', 'Only the circle exactly 5 km from the camp'), q('Muốn ở đó thì người ấy phải đi thẳng một mạch. Có ai chắc điều ấy không?', 'To be there, the hiker must have gone dead straight. Can anyone be sure of that?')],
              [q('Vùng cách trại hơn 5 km về mọi phía', 'Everywhere more than 5 km from the camp'), q('Đi 5 km thì có ra xa hơn 5 km được không?', 'Can walking 5 km take you farther than 5 km away?')],
              [q('Một dải dài 5 km về phía bắc của trại', 'A strip 5 km long to the north of the camp'), q('Tin nhắn có nói gì về hướng đi không?', 'Does the message say anything about direction?')]
            ], q('Quãng đường chỉ cho biết giới hạn xa nhất. Trong rừng khó đi thẳng, nên đội còn nên tìm kĩ phần gần trại.', 'The distance only sets the farthest limit. It is hard to walk straight in a forest, so the team should also search carefully near the camp.'),
            { svg: figA1, alt: q('Lều trại giữa rừng núi, phía trên ghi 5 km và một dấu hỏi.', 'A tent among hills and forest, with 5 km and a question mark above.') }),
          mc('p10dv-a2', 'real-world',
            q('Chú Hải chèo 6 km/h so với nước, nước chảy 5 km/h. Chú xuôi dòng 1 giờ rồi quay đầu chèo về bến với sức như cũ. Lượt về mất bao lâu?', 'Uncle Hai rows at 6 km/h on the water, and the water flows at 5 km/h. He goes downstream for 1 hour, then turns and rows back to the dock just as hard. How long does the way back take?'), [
              [q('1 giờ', '1 hour'), q('Lượt đi có nước đẩy. Lượt về nước còn đẩy giúp không?', 'The water helped on the way out. Does it still help on the way back?')],
              [q('5 giờ', '5 hours'), q('Con tìm riêng hai số: bến cách bao xa, và mỗi giờ về được mấy km.', 'Find two numbers separately: how far the dock is, and how many km are gained each hour.')],
              [q('11 giờ', '11 hours'), q('Đi xa 11 km, mà lượt về mỗi giờ chỉ được 1 km.', 'He is 11 km away and gains only 1 km each hour.'), true],
              [q('Không bao giờ về được', 'He can never get back'), q('So 6 với 5 xem, chú còn nhích lên được không?', 'Compare 6 with 5. Can he still creep forward?')]
            ], q('Xuôi: 6 + 5 = 11 km/h, đi 1 giờ được 11 km. Ngược: 6 − 5 = 1 km/h nên cần 11 giờ. Vì vậy người chèo hay đi ngược dòng trước, lúc còn khoẻ.', 'Downstream: 6 + 5 = 11 km/h, so 11 km in 1 hour. Upstream: 6 − 5 = 1 km/h, so 11 hours. That is why rowers often go upstream first, while still fresh.'),
            { svg: figA2, alt: q('Thuyền trên sông, nước chảy sang phải, bến ở bên trái.', 'A boat on a river flowing to the right, with the dock on the left.') }),
          {
            id: 'p10dv-a3', type: 'open', kind: 'explain',
            prompt: q('Bạn con mới tới, đang ở cổng trường. Tới quán sách phải đi 200 m về phía đông rồi 150 m về phía bắc, hết 5 phút. Con tính hai con số nhanh chậm của chuyến đi và nói mỗi số giúp bạn việc gì.', 'A new friend is at the school gate. The bookshop is 200 m east and then 150 m north, a 5-minute walk. Work out the two numbers for how fast the trip goes, and say what each is useful for.'),
            figure: { svg: figA3, alt: q('Đường đi 200 m sang đông rồi 150 m lên bắc, có mũi tên chỉ hướng bắc.', 'A way of 200 m east, then 150 m north, with an arrow for north.') },
            points: [
              q('Tốc độ trung bình: (200 + 150) : 5 = 70 m/phút, dùng để hẹn giờ.', 'Average speed: (200 + 150) : 5 = 70 m/min, useful for planning time.'),
              q('Độ dịch chuyển 250 m, vận tốc trung bình lớn 50 m/phút, hướng đông bắc.', 'Displacement 250 m, average velocity 50 m/min, towards the north-east.'),
              q('Nói được vì sao hai số khác nhau.', 'Say why the two numbers differ.')
            ],
            model: q('Bạn đi hết 350 m trong 5 phút, tức 70 m mỗi phút. Số này để hẹn giờ. Còn nối thẳng thì quán cách cổng 250 m về phía đông bắc, nên vận tốc trung bình lớn 50 m mỗi phút. Số này cho biết bạn dời khỏi cổng nhanh chừng nào, về phía nào.', 'You walk 350 m in 5 minutes, which is 70 m each minute. Use it to plan time. In a straight line the shop is 250 m to the north-east, so the average velocity is 50 m each minute. It tells how fast you get away from the gate, and which way.'),
            explain: q('200² + 150² = 250². Hướng đúng hơn thì hơi nghiêng về phía đông, vì đoạn sang đông dài hơn đoạn lên bắc.', '200² + 150² = 250². To be exact, the direction leans a little to the east, since the stretch east is longer than the one north.')
          }
        ],
        mission: q('Mở bản đồ trên điện thoại cùng người lớn. Con xem đường đi bộ từ nhà tới trường dài bao nhiêu, rồi đo khoảng cách thẳng giữa hai nơi. Lấy số lớn chia số nhỏ xem đường nhà con vòng vèo cỡ nào.', 'Open a map on the phone with an adult. See how long the walk from home to school is, then measure the straight distance. Divide the larger number by the smaller to see how winding your way is.')
      },
      review: {
        cards: [
          { id: 'p10dv-r1', front: q('Quãng đường và độ dịch chuyển khác nhau chỗ nào?', 'How do distance and displacement differ?'), back: q('Quãng đường là độ dài con đường đã đi, chỉ có độ lớn. Độ dịch chuyển là mũi tên từ chỗ đầu tới chỗ cuối, có cả hướng.', 'Distance is the length of the way travelled and has only a size. Displacement is the arrow from start to finish and has a direction too.') },
          { id: 'p10dv-r2', front: q('Khi nào quãng đường bằng độ lớn của độ dịch chuyển?', 'When does the distance equal the size of the displacement?'), back: q('Khi đi thẳng và không đổi chiều.', 'When you go straight and never turn back.') },
          { id: 'p10dv-r3', front: q('Tốc độ trung bình và vận tốc trung bình tính thế nào?', 'How do you find average speed and average velocity?'), back: q('Tốc độ trung bình là s : t. Vận tốc trung bình là d : t, kèm hướng của d.', 'Average speed is s : t. Average velocity is d : t, with the direction of d.') },
          { id: 'p10dv-r4', front: q('Thuyền chạy trên nước đang chảy. Vận tốc so với bờ tính thế nào?', 'A boat runs on flowing water. How do you find its velocity past the bank?'), back: q('Cộng theo mũi tên vận tốc của thuyền so với nước với vận tốc của nước so với bờ.', 'Add, as arrows, the velocity of the boat on the water and the velocity of the water past the bank.') },
          { id: 'p10dv-r5', front: q('Hai vận tốc vuông góc thì độ lớn của tổng tính ra sao?', 'How large is the sum of two velocities at right angles?'), back: q('Dùng định lí Pythagore: bình phương của tổng bằng tổng hai bình phương.', 'Use Pythagoras’ theorem: the square of the result is the sum of the two squares.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
