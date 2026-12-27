/* Lesson: p10-free-fall — Sự rơi tự do: vì sao nặng nhẹ rơi như nhau, gia tốc rơi, công thức rơi, đo gia tốc rơi (Vật lí 10, Chương II, Bài 10–11). */
/* Kiến thức chuẩn của chương trình Vật lí 10; mọi số liệu, tên người, tình huống là giả sử, tự đặt. Không chép câu chữ hay bài tập của sách.
 * Không dùng câu sinh theo tham số (hình phải vẽ theo từng tình huống). Không dùng PhET. Hình vẽ từ số liệu, test đo lại từ SVG.
 * Video: tên và link lấy từ YouTube ngày 2026-12-27, chưa ai xem hết. */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card, M = KL.widgets['p10-free-fall/drop-lab'].model, D = M.draw, LOOK = M.LOOK, num = M.num;
  var path = D.path, dot = D.dot, axes = D.axes, line = D.line;
  var INK = '#0f172a', RED = '#dc2626', BLUE = '#1d4ed8', GREEN = '#15803d', ORANGE = '#b45309', GREY = '#94a3b8', PINK = '#fecaca';
  function nb(s) { return s.replace(/(\d) (km\/h|m\/s²|m\/s|km|cm|kg|m|s|giây|seconds?)(?![a-zà-ỹ\/])/g, '$1\u00a0$2'); }
  function q(vi, en) { return { vi: nb(vi), en: nb(en) }; }
  function lab(x, y, vi, en, fill, anchor) { return S.t(x, y, nb(vi), nb(en), { size: 22, weight: 700, fill: fill || INK, anchor: anchor }); }
  function same(x, y, s, fill, size) { return S.t(x, y, nb(s), nb(s), { size: size || 22, weight: 800, fill: fill || INK }); }
  function go(x1, y1, x2, y2, c, w) { return S.arrow(x1, y1, x2, y2, c || BLUE, w || 6); }
  function ground(y, c) { return path('M12,' + y + ' H388', c || GREY, 4); }
  function person(x, y, c) { return dot(x, y - 40, 8, '#f2c79b') + path('M' + x + ',' + (y - 30) + ' V' + (y - 14), c, 10, ' stroke-linecap="round"') + path('M' + (x - 6) + ',' + y + ' L' + x + ',' + (y - 13) + ' L' + (x + 6) + ',' + y, INK, 4, ' stroke-linejoin="round"'); }

  var figHook = card('<rect x="20" y="96" width="120" height="12" fill="#a16207"/>' + path('M32,108 V196 M128,108 V196', '#a16207', 6) + person(80, 92, '#7c3aed') + path('M84,60 L176,46 M84,64 L236,60', '#f2c79b', 5, ' stroke-linecap="round"') + LOOK.big(186, 62) + LOOK.small(246, 68) + ground(198) + same(186, 100, '?', RED, 30) + same(246, 100, '?', RED, 30) + lab(320, 50, 'tạ sắt', 'iron ball') + lab(320, 116, 'bi sắt', 'marble'), 214);

  /* learning part 1: why heavy and light fall alike */
  function tube(x, air) { return '<rect x="' + (x - 44) + '" y="16" width="88" height="186" rx="16" fill="' + (air ? '#bae6fd' : '#fff') + '" stroke="' + INK + '" stroke-width="3"/>'; }
  var figTube = card(tube(110, true) + dot(92, 182, 10, '#fcd34d') + LOOK.feather(118, 78) + tube(290, false) + dot(272, 182, 10, '#fcd34d') + LOOK.feather(306, 192) + lab(110, 230, 'có không khí', 'with air') + lab(290, 230, 'chân không', 'no air'), 262);
  function block(x, y) { return '<rect x="' + (x - 22) + '" y="' + (y - 40) + '" width="44" height="40" rx="4" fill="#fdba74" stroke="' + INK + '" stroke-width="2.5"/>'; }
  var figTwice = card(block(100, 90) + go(100, 96, 100, 156, RED) + block(268, 90) + block(312, 90) + go(268, 96, 268, 156, RED) + go(312, 96, 312, 156, RED) + lab(100, 192, '1 phần kéo', '1 pull') + lab(290, 192, '2 phần kéo', '2 pulls') + lab(100, 22, '1 viên gạch', '1 brick'), 226);
  var figG = card(dot(100, 96, 56, '#93c5fd') + dot(300, 96, 30, '#e2e8f0') + lab(100, 182, 'Trái Đất', 'Earth') + num(100, 236, 9.8, 'm/s²', RED) + lab(300, 182, 'Mặt Trăng', 'Moon') + num(300, 236, 1.6, 'm/s²', RED), 270);

  /* learning part 2: how fast, how far. 14 px for 10 m/s in the arrows */
  var figSpeed = card([0, 1, 2, 3].map(function (i) { var y = 28 + 62 * i; return dot(150, y, 9, '#fde68a') + (i ? go(180, y - 6, 180, y - 6 + 20 * i, BLUE) : '') + same(80, y + 8, i + ' s') + same(280, y + 8, i * 10 + ' m/s', BLUE); }).join(''), 284);
  var G = { x0: 60, y0: 196, kx: 60, ky: 3.7, tm: 4, lo: 0, hi: 40, vs: [10, 20, 30, 40], ts: [1, 2, 3, 4], ty: 222, top: 26 }, GP = {}; for (var k in G) GP[k] = G[k]; GP.grid = false;
  var figArea = card(axes(GP) + line(G, [[0, 0], [4, 40]], BLUE, PINK) + path('M300,196 V48', RED, 3, ' stroke-dasharray="7 6"') + same(336, 130, 'g·t', RED) + same(236, 180, 't', RED, 26), 236);
  var figOdd = card([0, 1, 2, 3].map(function (t) { return '<g class="odd" data-y="' + (24 + 25 * t * t) + '">' + dot(120, 24 + 25 * t * t, 9, '#fde68a') + '</g>'; }).join('') + [1, 2, 3].map(function (t) { var a = 24 + 25 * (t - 1) * (t - 1), b = 24 + 25 * t * t; return path('M150,' + (a + 3) + ' H166 V' + (b - 3) + ' H150', RED, 3) + lab(236, t === 1 ? 26 : (a + b) / 2, (2 * t - 1) + ' phần', (2 * t - 1) + (t === 1 ? ' part' : ' parts'), RED); }).join(''), 268);
  var figForm = card([['thả được t giây', 'after t seconds', 'v = g·t'], ['quãng rơi', 'distance fallen', 'h = ½g·t²'], ['biết h, tìm v', 'from h to v', 'v² = 2g·h']].map(function (r, i) { var y = 40 + 66 * i; return lab(20, y, r[0], r[1], INK, 'start') + same(306, y + 8, r[2], RED, 26) + (i ? path('M16,' + (y - 32) + ' H384', '#cbd5e1', 2) : ''); }).join(''), 214);

  /* learning part 3: measuring g */
  function gate(y) { return '<rect x="92" y="' + (y - 10) + '" width="26" height="20" rx="3" fill="#475569"/><rect x="152" y="' + (y - 10) + '" width="26" height="20" rx="3" fill="#475569"/>' + path('M118,' + y + ' H152', RED, 2, ' stroke-dasharray="4 3"'); }
  var figRig = card(path('M60,20 V206 M30,206 H190', INK, 6) + path('M60,64 H92 M60,176 H92', INK, 4) + dot(135, 32, 9, '#fde68a') + gate(64) + gate(176) + path('M200,64 H216 M200,176 H216 M208,64 V176', BLUE, 3) + same(238, 128, 's', BLUE, 28) + '<rect x="272" y="96" width="104" height="52" rx="8" fill="#0f172a"/>' + '<rect x="280" y="102" width="88" height="40" rx="4" fill="#dcfce7"/>' + same(324, 130, 't', GREEN, 26), 222);
  var figMean = card([['1', 0.41], ['2', 0.39], ['3', '0.40']].map(function (r, i) { var y = 34 + 56 * i; return lab(100, y, 'lần ' + r[0], 'try ' + r[0]) + num(280, y, r[1], 's', BLUE) + (i ? path('M20,' + (y - 27) + ' H380', '#cbd5e1', 2) : ''); }).join(''), 184);

  /* questions */
  var figC2 = card(ground(210, '#65a30d') + LOOK.small(110, 162) + LOOK.small(290, 42) + path('M110,162 V208 M290,42 V210', GREY, 2, ' stroke-dasharray="7 6"') + same(64, 192, 'h') + same(332, 132, '4h'), 226);
  var figP1 = card(block(100, 70) + block(278, 70) + block(322, 70) + path('M254,50 H346', '#7c3aed', 5) + path('M100,76 V186 M300,76 V186', GREY, 2, ' stroke-dasharray="7 6"') + ground(190) + same(200, 130, '?', RED, 34), 206);
  var figP2 = card('<rect x="0" y="0" width="400" height="230" rx="16" fill="#e2e8f0"/>' + path('M12,206 H388', '#64748b', 6) + LOOK.hammer(150, 58) + path('M150,60 V200', '#64748b', 2, ' stroke-dasharray="7 6"') + S.t(212, 128, '39,2\u00a0m', '39.2\u00a0m', { size: 22, weight: 800, fill: INK }) + dot(330, 52, 24, '#93c5fd'), 230);
  function drop(x, y) { return '<path d="M' + x + ',' + (y - 14) + ' Q' + (x + 12) + ',' + (y + 4) + ' ' + x + ',' + (y + 8) + ' Q' + (x - 12) + ',' + (y + 4) + ' ' + x + ',' + (y - 14) + ' Z" fill="#38bdf8" stroke="' + INK + '" stroke-width="2"/>'; }
  var figP3 = card('<rect x="90" y="22" width="110" height="22" fill="#94a3b8"/><rect x="178" y="22" width="22" height="42" fill="#94a3b8"/>' + drop(189, 84) + drop(189, 122) + path('M214,84 H230 M214,122 H230 M222,84 V122', RED, 3) + same(256, 112, '?', RED, 28) + ground(204), 220);
  var figP4 = card('<rect x="110" y="16" width="180" height="196" rx="14" fill="#e0e7ff" stroke="' + INK + '" stroke-width="3"/>' + dot(160, 46, 13, '#fb923c') + LOOK.feather(230, 58) + path('M160,66 V204', GREY, 2, ' stroke-dasharray="7 6"') + go(230, 76, 230, 180, BLUE) + same(54, 120, 'h = ?', RED) + num(344, 120, 2.4, 's'), 228);
  var ROWS = [['A', 20, 10], ['B', 5, 10], ['C', 7.2, 1.6], ['D', 1.8, 10]];
  var figP5 = card('<rect x="210" y="8" width="88" height="234" rx="10" fill="#cbd5e1"/>' + ROWS.map(function (r, i) { var x = 60 + 97 * i, y = D.r1(180 - r[1] * 6); return LOOK.small(x, y) + path('M' + x + ',' + y + ' V180', GREY, 2, ' stroke-dasharray="6 5"') + path('M' + (x - 36) + ',182 H' + (x + 36), INK, 4) + same(x, y - 26, r[0], BLUE, 24) + num(x, 206, r[1], 'm'); }).join(''), 250);
  var figP6 = card('<rect x="20" y="16" width="120" height="184" fill="#e7e5e4" stroke="' + INK + '" stroke-width="3"/>' + '<rect x="44" y="76" width="44" height="60" fill="#bae6fd"/>' + path('M140,60 H200', INK, 6) + '<path d="M176,56 L180,34 H156 L160,56 Z" fill="#c2410c" stroke="' + INK + '" stroke-width="2"/>' + path('M168,34 Q150,20 160,10 M168,34 Q188,24 182,12', GREEN, 5) + ground(202) + path('M230,58 H246 M230,200 H246 M238,58 V200', BLUE, 3) + num(300, 136, 9.8, 'm', BLUE), 218);
  var figA1 = card('<rect x="24" y="14" width="96" height="186" fill="#fde68a" stroke="' + INK + '" stroke-width="3"/>' + path('M24,60 H120 M24,106 H120 M24,152 H120', INK, 2) + '<rect x="206" y="34" width="16" height="14" rx="2" fill="#475569"/>' + go(214, 56, 214, 80, RED) + go(214, 92, 214, 142, RED) + person(300, 198, '#0d9488') + '<path d="M286,154 Q300,136 314,154 Z" fill="#facc15" stroke="' + INK + '" stroke-width="2"/>' + ground(202), 218);
  var figA2 = card(path('M130,40 H270 M150,30 V46 M250,30 V46', INK, 5) + path('M126,28 H174 M226,28 H274', GREY, 4) + '<rect x="176" y="46" width="48" height="36" rx="4" fill="#fdba74" stroke="' + INK + '" stroke-width="2.5"/>' + path('M200,90 V190', GREY, 2, ' stroke-dasharray="7 6"') + ground(194, '#65a30d') + same(160, 148, 'h', RED, 28) + lab(300, 148, 'tối đa 8 m/s', '8 m/s at most', BLUE), 210);
  var figA3 = card('<rect x="12" y="56" width="376" height="18" fill="#a8a29e" stroke="' + INK + '" stroke-width="2.5"/>' + '<rect x="40" y="74" width="26" height="126" fill="#d6d3d1"/><rect x="334" y="74" width="26" height="126" fill="#d6d3d1"/>' + '<path d="M12,196 Q60,184 106,196 Q152,208 200,196 Q248,184 294,196 Q340,208 388,196 V216 H12 Z" fill="#7dd3fc"/>' + person(180, 54, '#7c3aed') + LOOK.small(214, 104) + path('M214,108 V184', GREY, 2, ' stroke-dasharray="7 6"') + same(256, 146, 'h = ?', RED), 228);
  var figSummary = card(same(110, 44, 'v = g·t', BLUE, 26) + same(290, 44, 'h = ½g·t²', RED, 26) + path('M200,16 V196', '#cbd5e1', 2) + go(110, 66, 110, 90, BLUE) + go(110, 100, 110, 140, BLUE) + go(110, 148, 110, 200, BLUE) + [0, 1, 2, 3].map(function (t) { return dot(290, 70 + 14 * t * t, 8, '#fde68a'); }).join(''), 216);

  function mc(id, kind, prompt, options, explain, figure) {   // options: [text, feedback, true for the right one]
    var o = { id: id, type: 'mcq', kind: kind, prompt: prompt, options: options.map(function (x) { var r = { text: x[0], feedback: x[1] }; if (x[2]) r.correct = true; return r; }), explain: explain };
    if (figure) o.figure = figure;
    return o;
  }

  KL.registerLesson({
    id: 'p10-free-fall',
    version: 1,
    minutes: 40,
    summary: q('Con xem vì sao vật nặng không rơi nhanh hơn vật nhẹ, tính vận tốc và quãng rơi sau từng giây, rồi đo gia tốc rơi bằng thước và đồng hồ.', 'See why heavy things do not fall faster than light ones, work out speed and distance second by second, then measure the acceleration of falling.'),
    terms: [q('rơi tự do', 'free fall'), q('gia tốc rơi tự do', 'acceleration of free fall'), q('lực cản của không khí', 'air resistance'), q('cổng quang điện', 'light gate'), q('giá trị trung bình', 'average value')],
    videos: [
      { kind: 'video', lang: 'vi', source: 'Thầy Nguyễn Chí Sơn', verified: '2026-12-27', title: q('Sự rơi tự do, Vật lí lớp 10', 'Free fall, grade 10 physics (Vietnamese)'), url: 'https://www.youtube.com/watch?v=iJFiqbW2KRs' },
      { kind: 'video', lang: 'en', source: 'BBC', verified: '2026-12-27', title: q('Thả bóng bowling và lông chim trong phòng hút hết không khí (tiếng Anh)', 'A bowling ball and feathers in the world’s biggest vacuum chamber'), url: 'https://www.youtube.com/watch?v=E43-CfukEgs' }
    ],
    steps: {
      hook: {
        scenario: q('Con đứng trên bàn, một tay cầm quả tạ sắt 5 kg, tay kia cầm viên bi sắt 5 g. Dưới sàn có tấm nệm dày.', 'You stand on a table with a 5 kg iron ball in one hand and a 5 g iron marble in the other. A thick mat lies below.'),
        prompt: q('Con buông hai tay cùng lúc. Chuyện gì xảy ra?', 'You let go of both at the same moment. What happens?'),
        figure: { svg: figHook, alt: q('Một bạn đứng trên bàn, hai tay chìa ra: một tay cầm quả tạ, một tay cầm viên bi.', 'A pupil on a table holds out an iron ball and a marble at the same height.') },
        options: [
          { text: q('Quả tạ chạm nệm trước rất nhiều', 'The big ball lands long before') },
          { text: q('Viên bi chạm nệm trước', 'The marble lands first') },
          { text: q('Gần như chạm nệm cùng lúc', 'They land almost together') }
        ],
        answer: 2,
        reveal: q('Con chỉ nghe một tiếng bịch. Quả tạ nặng gấp 1000 lần mà không tới sớm hơn. Hơn hai nghìn năm trước, nhiều người giỏi vẫn tin là vật nặng rơi nhanh hơn. Bài này tìm xem họ quên mất điều gì.', 'You hear a single thud. The ball is 1000 times heavier and still not sooner. Two thousand years ago many clever people believed heavy things fall faster. This lesson finds what they missed.')
      },
      explore: {
        intro: q('Con đoán trước, kết quả hiện sau. Mỗi câu chỉ tính lần đoán đầu. Trên Trái Đất ta lấy tròn mỗi giây thêm 10 m/s.', 'Guess first, then see the result. Only the first guess counts. On Earth we take a round gain of 10 m/s each second.'),
        widget: 'p10-free-fall/drop-lab',
        tasks: [
          { id: 'p10ff-t1', auto: true, text: q('Mở Cái nào chạm đất trước? Đoán đúng ngay lần đầu ở 4 câu.', 'Open Which lands first? Get 4 cases right on the first guess.') },
          { id: 'p10ff-t2', auto: true, text: q('Mở Rơi từng giây một. Đoán đúng ngay lần đầu ở 4 câu.', 'Open Second by second. Get 4 cases right on the first guess.') },
          { id: 'p10ff-t3', auto: false, text: q('Tự trả lời rồi đánh dấu: các ảnh chụp từng giây cách nhau đều hay thưa dần? Vì sao?', 'Answer for yourself, then tick: are the photos evenly spaced or further and further apart? Why?') }
        ]
      },
      why: {
        blocks: [
          {
            type: 'chain',
            title: q('Nặng và nhẹ rơi giống nhau', 'Heavy and light fall alike'),
            items: [
              { svg: figTube, alt: q('Ống còn không khí: đồng xu ở đáy, lông chim còn ở trên. Ống đã hút hết không khí: cả hai cùng ở đáy.', 'Tube with air: the coin is at the bottom, the feather still high. Tube without air: both are at the bottom.'), text: q('Lông chim rơi chậm là do không khí cản. Hút hết không khí thì nó rơi ngang với đồng xu.', 'A feather is slow only because air holds it back. With the air pumped out it keeps level with a coin.') },
              { svg: figTwice, alt: q('Một viên gạch có một mũi tên kéo xuống. Hai viên gạch có hai mũi tên.', 'One brick has one arrow pulling down. Two bricks have two arrows.'), text: q('Vật nặng gấp đôi bị kéo mạnh gấp đôi, nhưng cũng khó tăng tốc gấp đôi. Hai điều ấy bù nhau vừa khít.', 'Twice the mass is pulled twice as hard, but is also twice as hard to speed up. The two effects cancel exactly.') },
              { svg: figG, alt: q('Trái Đất: 9,8 m/s². Mặt Trăng: 1,6 m/s².', 'Earth: 9.8 m/s². Moon: 1.6 m/s².'), text: q('Rơi chỉ do trọng lực là **rơi tự do**. Ở cùng một nơi, mọi vật rơi tự do với cùng gia tốc g.', 'Falling under gravity alone is **free fall**. At one place, everything in free fall has the same acceleration g.') }
            ]
          },
          { type: 'callout', kind: 'model', text: q('Ngoài đời luôn có không khí. Khi lực cản nhỏ hơn trọng lượng rất nhiều, ta coi vật đang rơi tự do.', 'Real falls happen in air. When the air’s push is tiny next to the weight, we treat the fall as free.') },
          { type: 'check', question: mc('p10ff-c1', 'connect',
            q('Chuyển động nào gần với rơi tự do nhất?', 'Which motion is closest to free fall?'),
            [
              [q('Người nhảy dù khi dù đã mở', 'A parachutist with the canopy open'), q('Cái dù được làm ra để hứng thật nhiều thứ gì?', 'What is a canopy built to catch a lot of?')],
              [q('Chìa khoá rơi từ túi áo xuống đất', 'Keys falling from a pocket'), q('Chìa khoá nhỏ, đặc và chỉ rơi một quãng ngắn, nên không khí hầu như không cản được.', 'Keys are small, dense and fall only a short way, so air hardly holds them back.'), true],
              [q('Chiếc lá khô rơi khỏi cành', 'A dry leaf falling off a branch'), q('Lá chao qua chao lại. Cái gì làm nó chao?', 'A leaf sways as it comes down. What makes it sway?')],
              [q('Viên bi chìm trong chai dầu gội', 'A marble sinking in shampoo'), q('Con thử nhớ xem bi chìm nhanh hay từ từ.', 'Does the marble sink quickly or slowly there?')]
            ],
            q('Con so lực cản với trọng lượng. Chỉ chùm chìa khoá có lực cản nhỏ không đáng kể.', 'Compare the resistance with the weight. Only for the keys is it negligible.')) },
          {
            type: 'chain',
            title: q('Rơi nhanh cỡ nào, xa cỡ nào', 'How fast and how far'),
            items: [
              { svg: figSpeed, alt: q('Bốn vị trí ở 0, 1, 2, 3 s. Mũi tên vận tốc dài dần đều: 0, 10, 20, 30 m/s.', 'Four rows at 0, 1, 2 and 3 s. The velocity arrow grows evenly: 0, 10, 20, 30 m/s.'), text: q('Rơi tự do là chuyển động nhanh dần đều. Thả nhẹ thì sau t giây có **v = gt**.', 'Free fall is uniformly accelerated motion. Let go from rest and after t seconds **v = gt**.') },
              { svg: figArea, alt: q('Đồ thị vận tốc đi lên từ gốc. Tam giác bên dưới có đáy t và chiều cao gt.', 'The velocity line rises from the origin. The triangle under it has base t and height gt.'), text: q('Quãng rơi là diện tích tam giác: nửa của t × gt, tức là **h = ½gt²**.', 'The distance fallen is the area of the triangle: half of t × gt, that is **h = ½gt²**.') },
              { svg: figOdd, alt: q('Bốn vị trí cách nhau 1 phần, 3 phần, 5 phần.', 'Four positions, 1 part, 3 parts and 5 parts apart.'), text: q('Các khoảng thời gian bằng nhau, quãng rơi cứ dài thêm. Tính từ lúc thả, tỉ lệ là 1 : 3 : 5.', 'In equal times the stretches keep growing. From the moment of release they go as 1 : 3 : 5.') },
              { svg: figForm, alt: q('Ba công thức: v = gt, h = ½gt², v² = 2gh.', 'Three formulas: v = gt, h = ½gt², v² = 2gh.'), text: q('Không biết thời gian thì dùng v² − v₀² = 2ad của bài trước. Thả nhẹ nên v₀ = 0.', 'With no time given, use v² − v₀² = 2ad from the last lesson. Released from rest, v₀ = 0.') }
            ]
          },
          { type: 'callout', kind: 'warning', text: q('Ba công thức này chỉ đúng khi buông tay nhẹ nhàng. Nếu ném xuống hay ném lên thì phải kể cả v₀.', 'These three formulas need a gentle release. If you throw it down or up, v₀ must be counted too.') },
          { type: 'check', question: mc('p10ff-c2', 'predict',
            q('Viên bi thả từ độ cao h rơi mất một khoảng thời gian. Thả từ độ cao 4h thì thời gian rơi gấp mấy lần?', 'A marble dropped from height h takes some time to fall. From height 4h, how many times as long does it take?'),
            [
              [q('4 lần', '4 times'), q('Như thế là coi viên bi rơi đều. Nửa dưới nó rơi nhanh hơn nửa trên mà.', 'That treats the fall as steady. The marble covers the lower part faster than the upper part.')],
              [q('16 lần', '16 times'), q('Con bình phương nhầm phía rồi. Trong h = ½gt², chữ nào mang số 2?', 'You squared the wrong side. In h = ½gt², which letter carries the 2?')],
              [q('2 lần', '2 times'), q('Quãng rơi đi theo bình phương thời gian, mà 2² = 4.', 'The distance goes with the square of the time, and 2² = 4.'), true],
              [q('1 lần, tức là như nhau', '1 time, so the same'), q('Hai vật nặng khác nhau, cùng độ cao thì mới thế. Ở đây cái gì khác?', 'That is for two masses at one height. What differs here?')]
            ],
            q('h = ½gt². Muốn h gấp bốn thì t² gấp bốn, nên t gấp hai.', 'h = ½gt². For h to be four times as large, t² must be four times as large, so t doubles.'),
            { svg: figC2, alt: q('Một viên bi ở độ cao h, một viên ở độ cao 4h.', 'One marble at height h, another at height 4h.') }) },
          {
            type: 'chain',
            title: q('Đo g trong phòng thí nghiệm', 'Measuring g in the lab'),
            items: [
              { svg: figRig, alt: q('Giá đỡ có hai cổng quang điện cách nhau s, đồng hồ hiện thời gian t.', 'A stand with two light gates a distance s apart, and a timer showing t.'), text: q('Bi thả sát cổng trên, chạy qua hai tia sáng. Thước cho quãng rơi s, đồng hồ cho thời gian t.', 'The ball is released right at the top gate and cuts two light beams. A ruler gives s, the timer gives t.') },
              { svg: figMean, alt: q('Ba lần đo: 0,41 s, 0,39 s, 0,40 s.', 'Three tries: 0.41 s, 0.39 s and 0.40 s.'), text: q('Từ s = ½gt² suy ra **g = 2s : t²**. Đo nhiều lần rồi lấy trung bình thì đỡ lệch vì may rủi.', 'From s = ½gt² we get **g = 2s : t²**. Repeating and averaging evens out chance errors.') }
            ]
          }
        ]
      },
      summary: {
        figure: { svg: figSummary, alt: q('Bên trái: mũi tên vận tốc dài dần. Bên phải: các vị trí thưa dần.', 'Left: velocity arrows growing. Right: positions further and further apart.') },
        keyPoints: [
          { svg: figTube, alt: q('Hai ống, có và không có không khí.', 'Two tubes, with and without air.'), text: q('Không bị cản, mọi vật rơi như nhau.', 'With no resistance, everything falls alike.') },
          { svg: figArea, alt: q('Tam giác dưới đồ thị vận tốc.', 'The triangle under the velocity line.'), text: q('Thả nhẹ: v = gt và h = ½gt².', 'Released from rest: v = gt and h = ½gt².') },
          { svg: figOdd, alt: q('Các vị trí cách nhau 1, 3, 5 phần.', 'Positions 1, 3 and 5 parts apart.'), text: q('Rơi càng lâu, mỗi giây đi càng xa.', 'The longer it falls, the further each second.') }
        ],
        links: [
          { lesson: 'p10-acceleration', note: q('Rơi tự do là chuyển động nhanh dần đều với a = g. Con dùng lại đồ thị vận tốc – thời gian.', 'Free fall is uniform acceleration with a = g. The velocity–time graph comes back here.') },
          { lesson: 'p6-weight-gravity', note: q('Trọng lực kéo vật xuống, con đã gặp từ lớp 6.', 'Gravity pulls things down, as you saw in grade 6.') }
        ]
      },
      practice: {
        questions: [
          mc('p10ff-p1', 'find-error',
            q('An nói: “Buộc hai viên gạch vào nhau thì bó gạch rơi nhanh gấp đôi một viên, vì bị kéo mạnh gấp đôi.” An sai ở đâu?', 'An says: “Tie two bricks together and the bundle falls twice as fast as one, because it is pulled twice as hard.” Where is the mistake?'),
            [
              [q('Bó gạch không bị kéo mạnh gấp đôi', 'The bundle is not pulled twice as hard'), q('Con cân thử bó gạch xem kim chỉ bao nhiêu.', 'Put the bundle on a scale. What would it read?')],
              [q('Sợi dây giữ bó gạch lại', 'The string holds the bundle back'), q('Dây chỉ nối viên này với viên kia. Nó có buộc vào đâu ở trên không?', 'The string only joins brick to brick. Is it tied to anything above?')],
              [q('Hai viên thì không khí cản hết', 'With two bricks the air cancels everything'), q('Gạch đặc và nặng. Lực cản có đáng kể so với trọng lượng không?', 'Bricks are dense and heavy. Is the air’s push worth counting next to the weight?')],
              [q('An quên bó gạch cũng khó tăng tốc hơn', 'An forgets the bundle is also harder to speed up'), q('Khối lượng gấp đôi thì cần lực gấp đôi mới có cùng gia tốc.', 'Twice the mass needs twice the force for the same acceleration.'), true]
            ],
            q('Lực gấp đôi chia cho khối lượng gấp đôi vẫn ra gia tốc cũ. Con thử nghĩ: hai viên thả cạnh nhau rơi ngang nhau, buộc thêm sợi dây thì có gì đổi đâu.', 'Twice the force over twice the mass gives the same acceleration. Picture two bricks falling side by side: adding a string changes nothing.'),
            { svg: figP1, alt: q('Một viên gạch và một bó hai viên ở cùng độ cao.', 'One brick and a bundle of two at the same height.') }),
          mc('p10ff-p2', 'what-if',
            q('Trên Mặt Trăng g = 1,6 m/s². Một cái búa rơi từ độ cao 39,2 m. Sau bao lâu nó chạm đất?', 'On the Moon g = 1.6 m/s². A hammer falls from 39.2 m. How long until it lands?'),
            [
              [q('24,5 s', '24.5 s'), q('Con lấy 39,2 : 1,6 phải không? Trong công thức còn số ½ và dấu bình phương.', 'Did you take 39.2 : 1.6? The formula also has a ½ and a square.')],
              [q('49 s', '49 s'), q('Đó là t², chưa phải t.', 'That is t², not t yet.')],
              [q('7 s', '7 s'), q('½ × 1,6 × 7² = 39,2, khớp với độ cao.', '½ × 1.6 × 7² = 39.2, which matches the height.'), true],
              [q('2,8 s', '2.8 s'), q('Đó là thời gian rơi trên Trái Đất. Ở đây trọng lực yếu hơn nhiều.', 'That is the time on Earth. Gravity is much weaker here.')]
            ],
            q('t² = 2h : g = 78,4 : 1,6 = 49, nên t = 7 s. Trên Trái Đất chỉ mất khoảng 2,8 s.', 't² = 2h : g = 78.4 : 1.6 = 49, so t = 7 s. On Earth it takes only about 2.8 s.'),
            { svg: figP2, alt: q('Cái búa ở độ cao 39,2 m trên Mặt Trăng, xa xa là Trái Đất.', 'A hammer 39.2 m above the Moon, with Earth in the sky.') }),
          mc('p10ff-p3', 'explain',
            q('Vòi nước nhỏ giọt đều đều. Hai giọt liên tiếp đang rơi. Khoảng cách giữa hai giọt thay đổi thế nào?', 'A tap drips at a steady rate. Two drops in a row are falling. How does the gap between them change?'),
            [
              [q('Không đổi vì hai giọt cùng gia tốc', 'It stays the same, as both have the same acceleration'), q('Gia tốc giống nhau thật. Nhưng lúc này hai giọt có nhanh bằng nhau không?', 'The acceleration is the same. But are the two drops equally fast right now?')],
              [q('Rộng dần vì giọt trước luôn nhanh hơn', 'It widens, as the first drop is always faster'), q('Giọt trước rơi lâu hơn nên lúc nào cũng nhanh hơn một lượng như cũ.', 'The first drop has fallen longer, so it is always faster by the same amount.'), true],
              [q('Hẹp dần vì giọt sau đuổi theo', 'It narrows, as the second drop catches up'), q('Muốn đuổi kịp thì giọt sau phải nhanh hơn giọt trước. Có lúc nào như thế không?', 'To catch up, the second drop must be faster. Is it ever?')],
              [q('Rộng dần vì giọt trước nặng hơn', 'It widens, as the first drop is heavier'), q('Hai giọt giống nhau. Mà nặng hơn thì có rơi nhanh hơn không?', 'The drops are alike. And would a heavier one fall faster?')]
            ],
            q('Hiệu hai vận tốc giữ nguyên và khác 0, nên cứ mỗi giây khoảng cách lại rộng thêm một đoạn như nhau.', 'The difference in velocity stays the same and is not 0, so the gap grows by the same amount each second.'),
            { svg: figP3, alt: q('Vòi nước với hai giọt đang rơi, khoảng cách giữa chúng có dấu hỏi.', 'A tap with two falling drops and a question mark for the gap.') }),
          {
            id: 'p10ff-p4', type: 'numeric', kind: 'compute',
            prompt: q('Trong một tháp thí nghiệm đã hút hết không khí, quả bóng và chiếc lông chim cùng rơi suốt 2,4 s thì chạm đáy. Lấy g = 10 m/s². Chúng đã rơi bao nhiêu mét?', 'In a test tower with the air pumped out, a ball and a feather fall together for 2.4 s before reaching the bottom. Take g = 10 m/s². How many metres do they fall?'),
            figure: { svg: figP4, alt: q('Tháp kín, bên trong có quả bóng và lông chim, thời gian rơi 2,4 s.', 'A sealed tower with a ball and a feather inside, falling for 2.4 s.') },
            answer: 28.8, tolerance: 0.05, unit: q('m', 'm'),
            commonErrors: [
              { value: 57.6, feedback: q('Con lấy 10 × 2,4 × 2,4. Vận tốc cuối có giữ suốt cả lúc rơi không?', 'You took 10 × 2.4 × 2.4. Does it keep its final velocity all the way down?') },
              { value: 24, feedback: q('Đó là vận tốc lúc chạm đáy, tính bằng m/s.', 'That is the velocity at the bottom, in m/s.') }
            ],
            wrongFeedback: q('Con vẽ đồ thị vận tốc – thời gian rồi tính diện tích tam giác.', 'Draw the velocity–time graph and find the area of the triangle.'),
            hint: q('Vận tốc trung bình bằng nửa vận tốc cuối.', 'The average velocity is half the final one.'),
            explain: q('Vận tốc cuối là 10 × 2,4 = 24 m/s, trung bình 12 m/s. Quãng rơi là 12 × 2,4 = 28,8 m.', 'The final velocity is 10 × 2.4 = 24 m/s, so the average is 12 m/s. The distance is 12 × 2.4 = 28.8 m.')
          },
          {
            id: 'p10ff-p5', type: 'order', kind: 'compute',
            prompt: q('Bốn viên bi được thả cùng lúc. A, B, D ở trên Trái Đất (g = 10 m/s²), riêng C ở trên Mặt Trăng (g = 1,6 m/s²). Xếp từ viên chạm đất sớm nhất.', 'Four marbles are let go at the same moment. A, B and D are on Earth (g = 10 m/s²), C is on the Moon (g = 1.6 m/s²). Order them, the first to land first.'),
            figure: { svg: figP5, alt: q('A cao 20 m, B cao 5 m, C cao 7,2 m trên nền xám của Mặt Trăng, D cao 1,8 m.', 'A at 20 m, B at 5 m, C at 7.2 m on the grey Moon strip, D at 1.8 m.') },
            items: [
              { text: q('Viên D', 'Marble D') },
              { text: q('Viên B', 'Marble B') },
              { text: q('Viên A', 'Marble A') },
              { text: q('Viên C', 'Marble C') }
            ],
            wrongFeedback: q('Thấp hơn chưa chắc tới sớm hơn. Con tính t² = 2h : g cho từng viên.', 'Lower does not always mean sooner. Work out t² = 2h : g for each marble.'),
            hint: q('Ba viên trên Trái Đất thì chỉ cần so độ cao. Còn viên C phải tính riêng.', 'For the three on Earth just compare heights. C needs its own calculation.'),
            explain: q('D mất 0,6 s, B mất 1 s, A mất 2 s, C mất 3 s. C thấp hơn A nhưng trọng lực ở đó yếu nên tới sau cùng.', 'D takes 0.6 s, B 1 s, A 2 s and C 3 s. C starts lower than A, but gravity there is weak, so it lands last.')
          },
          mc('p10ff-p6', 'real-world',
            q('Một chậu cây rơi từ ban công cao 9,8 m. Lấy g = 10 m/s². Lúc chạm đất nó nhanh cỡ nào?', 'A flowerpot falls from a balcony 9.8 m up. Take g = 10 m/s². How fast is it when it lands?'),
            [
              [q('14 m/s', '14 m/s'), q('14 m/s là hơn 50 km/h, bằng xe máy chạy nhanh trong phố.', '14 m/s is over 50 km/h, like a fast motorbike in town.'), true],
              [q('98 m/s', '98 m/s'), q('Con lấy g nhân h. Thử xem đơn vị: m/s² × m có ra m/s không?', 'You multiplied g by h. Check the units: does m/s² × m give m/s?')],
              [q('196 m/s', '196 m/s'), q('Con còn thiếu một bước: đó mới là v².', 'One step is missing: that is v².')],
              [q('7 m/s', '7 m/s'), q('Đó là vận tốc trung bình trên đường rơi. Đề hỏi lúc chạm đất.', 'That is the average on the way down. The question is about the landing.')]
            ],
            q('v² = 2gh = 2 × 10 × 9,8 = 196, nên v = 14 m/s. Vì thế chậu cây ngoài ban công phải được chặn cho chắc.', 'v² = 2gh = 2 × 10 × 9.8 = 196, so v = 14 m/s. That is why balcony pots must be secured.'),
            { svg: figP6, alt: q('Chậu cây trên ban công cao 9,8 m.', 'A flowerpot on a balcony 9.8 m up.') })
        ]
      },
      apply: {
        intro: q('Ở đây con dùng sự rơi để nghĩ về an toàn và để đo những thứ không với tới.', 'Here you use falling to think about safety and to measure what you cannot reach.'),
        questions: [
          mc('p10ff-a1', 'real-world',
            q('Một con ốc 50 g rơi từ bàn xuống chân thì chỉ hơi đau. Vì sao cũng con ốc ấy, rơi từ tầng 15 công trường thì rất nguy hiểm?', 'A 50 g bolt falling from a table onto your foot hurts a little. Why is the same bolt very dangerous when it falls from the 15th floor of a building site?'),
            [
              [q('Nó được tăng tốc lâu hơn nên tới đất rất nhanh', 'It speeds up for longer, so it arrives very fast'), q('Gia tốc như cũ, nhưng thời gian rơi dài hơn nhiều nên vận tốc cuối lớn hơn nhiều.', 'The acceleration is unchanged, but the fall lasts far longer, so the final velocity is far larger.'), true],
              [q('Càng rơi con ốc càng nặng thêm', 'The bolt gets heavier as it falls'), q('Bắt con ốc lại giữa đường rồi cân, con nghĩ kim có chỉ khác không?', 'Catch it halfway and weigh it. Would the reading be different?')],
              [q('Ở trên cao trọng lực kéo mạnh hơn hẳn', 'Gravity pulls far harder up there'), q('So với kích thước Trái Đất, tầng 15 cao hơn mặt đất được bao nhiêu?', 'Compared with the size of the Earth, how much higher is the 15th floor?')],
              [q('Không khí đẩy con ốc xuống nhanh hơn', 'The air pushes it down faster'), q('Con thò tay ra ngoài khi xe chạy: gió đẩy tay theo chiều nào so với chiều xe?', 'Hold a hand out of a moving car: which way does the air push it?')]
            ],
            q('Vận tốc lúc chạm đất tăng theo thời gian rơi. Vì thế ở công trường ai cũng phải đội mũ, và dụng cụ trên cao phải buộc dây.', 'Landing velocity grows with falling time. So everyone on a site wears a helmet, and tools up high are tied on.'),
            { svg: figA1, alt: q('Con ốc rơi từ toà nhà đang xây, mũi tên vận tốc dài dần, bên dưới là công nhân đội mũ.', 'A bolt falls from a building site with growing velocity arrows. A worker in a helmet stands below.') }),
          mc('p10ff-a2', 'connect',
            q('Máy bay không người lái đứng yên trên không rồi thả gói thuốc. Gói chỉ chịu được cú chạm đất dưới 8 m/s. Lấy g = 10 m/s². Trong các độ cao sau, chọn mức cao nhất mà gói vẫn an toàn.', 'A hovering drone drops a parcel of medicine. The parcel survives a landing below 8 m/s. Take g = 10 m/s². Which is the greatest height here that is still safe?'),
            [
              [q('8 m', '8 m'), q('8 là vận tốc, không phải độ cao. Thả từ 8 m thì v² bằng bao nhiêu?', '8 is the velocity, not the height. From 8 m, what is v²?')],
              [q('4 m', '4 m'), q('Từ 4 m thì v² = 80. Con so số ấy với 8².', 'From 4 m, v² = 80. Compare that with 8².')],
              [q('2 m', '2 m'), q('An toàn thật, nhưng còn mức nào cao hơn mà vẫn được không?', 'Safe, yes, but is there a higher one that also works?')],
              [q('3 m', '3 m'), q('v² = 60, còn nhỏ hơn 64.', 'v² = 60, still below 64.'), true]
            ],
            q('Cần 2gh < 8², tức 20h < 64, nên h phải dưới 3,2 m.', 'We need 2gh < 8², that is 20h < 64, so h must be below 3.2 m.'),
            { svg: figA2, alt: q('Máy bay không người lái giữ gói thuốc ở độ cao h, vận tốc chạm đất tối đa 8 m/s.', 'A drone holds a parcel at height h. The landing speed is 8 m/s at most.') }),
          {
            id: 'p10ff-a3', type: 'open', kind: 'explain',
            prompt: q('Con đứng trên cầu, dưới sông không có người hay thuyền. Trong tay có một hòn sỏi và điện thoại có đồng hồ bấm giờ. Con ước lượng độ cao của cầu thế nào? Kết quả có thể lệch vì đâu?', 'You stand on a bridge, with no people or boats below. You have a pebble and a phone with a stopwatch. How do you estimate the height of the bridge? What could make the result wrong?'),
            figure: { svg: figA3, alt: q('Một bạn đứng trên cầu thả hòn sỏi xuống sông, độ cao h chưa biết.', 'A pupil on a bridge drops a pebble into the river. The height h is unknown.') },
            points: [
              q('Thả nhẹ, bấm giờ từ lúc buông tới lúc chạm nước rồi tính h = ½gt².', 'Let go gently, time it until the splash, then find h = ½gt².'),
              q('Kể ít nhất một nguyên nhân lệch: tay bấm chậm, không khí cản, tiếng tới muộn.', 'Name a cause of error: slow thumb, air resistance, late sound.'),
              q('Nêu cách giảm lệch: đo nhiều lần rồi lấy trung bình.', 'Say how to reduce it: repeat and take the average.')
            ],
            model: q('Con buông nhẹ hòn sỏi, bấm giờ tới lúc thấy nước bắn lên. Có t thì tính h = ½gt². Tay bấm chậm 0,2 s cũng làm kết quả lệch nhiều, vì t được bình phương. Không khí cản cũng làm sỏi rơi lâu hơn. Con đo năm lần rồi lấy trung bình.', 'Let the pebble go gently and time it until you see the splash. Then h = ½gt². A thumb 0.2 s late matters a lot, because t is squared. Air resistance also makes the fall longer. Measure five times and average.'),
            explain: q('Lấy trung bình chỉ giảm lệch do may rủi. Nếu lần nào không khí cũng cản thì trung bình vẫn lệch về một phía.', 'Averaging only reduces chance errors. Air resistance acts every time, so the average is still off to one side.')
          }
        ],
        mission: q('Con thả cùng lúc một tờ giấy phẳng và một tờ y hệt đã vo tròn. Rồi đặt tờ phẳng nhỏ nằm sát trên bìa quyển sách, thả quyển sách từ ngang thắt lưng. Tờ giấy có rơi chậm lại phía sau không? Con thử giải thích.', 'Drop a flat sheet of paper and an identical crumpled one together. Then lay a small flat sheet on the cover of a book and drop the book from waist height. Does the paper lag behind? Try to explain.')
      },
      review: {
        cards: [
          { id: 'p10ff-r1', front: q('Rơi tự do là gì?', 'What is free fall?'), back: q('Rơi chỉ dưới tác dụng của trọng lực. Khi lực cản rất nhỏ so với trọng lượng thì coi là rơi tự do.', 'Falling under gravity alone. When resistance is tiny next to the weight, we treat the fall as free.') },
          { id: 'p10ff-r2', front: q('Vì sao vật nặng gấp đôi không rơi nhanh gấp đôi?', 'Why does twice the mass not fall twice as fast?'), back: q('Nó bị kéo mạnh gấp đôi nhưng cũng khó tăng tốc gấp đôi, nên gia tốc vẫn là g.', 'It is pulled twice as hard but is twice as hard to speed up, so the acceleration is still g.') },
          { id: 'p10ff-r3', front: q('Thả nhẹ một vật. Sau t giây nó nhanh bao nhiêu, rơi được bao xa?', 'Something is released from rest. After t seconds, how fast is it and how far has it fallen?'), back: q('v = gt và h = ½gt².', 'v = gt and h = ½gt².') },
          { id: 'p10ff-r4', front: q('Biết độ cao mà không biết thời gian, tìm vận tốc chạm đất thế nào?', 'You know the height but not the time. How do you find the landing velocity?'), back: q('Dùng v² = 2gh rồi lấy căn bậc hai.', 'Use v² = 2gh, then take the square root.') },
          { id: 'p10ff-r5', front: q('Đo quãng rơi s và thời gian t, tính g thế nào?', 'You measure the distance s and the time t. How do you find g?'), back: q('g = 2s : t². Đo nhiều lần rồi lấy trung bình.', 'g = 2s : t². Repeat and take the average.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
