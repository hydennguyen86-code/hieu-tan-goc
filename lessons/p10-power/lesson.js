/* Lesson: p10-power — Công suất P = A/t = F·v và hiệu suất (Vật lí 10, Chương IV, Bài 24 và 27). */
/* Kiến thức chuẩn của chương trình Vật lí 10; mọi số liệu, tên người, tình huống là giả sử, tự đặt. Không chép câu chữ hay bài tập của sách.
 * Không dùng câu sinh theo tham số (hình phải vẽ theo từng tình huống). Không dùng PhET. Hình vẽ từ số liệu, test đo lại từ SVG.
 * Video: tên và link lấy từ YouTube ngày 2026-12-27, chưa ai xem hết. */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card, M = KL.widgets['p10-power/power-lab'].model, D = M.draw, num = M.num;
  var path = D.path, dot = D.dot, r1 = D.r1;
  var INK = '#0f172a', RED = '#dc2626', BLUE = '#1d4ed8', GREEN = '#15803d', ORANGE = '#b45309', GREY = '#94a3b8';
  function nb(s) { return s.replace(/(\d) (kW|W|kN|N|J|km\/h|m\/s²|m\/s|km|cm|kg|m|s|giây|seconds?)(?![a-zà-ỹ\/])/g, '$1\u00a0$2'); }
  function q(vi, en) { return { vi: nb(vi), en: nb(en) }; }
  function lab(x, y, vi, en, fill, anchor) { return S.t(x, y, nb(vi), nb(en), { size: 22, weight: 700, fill: fill || INK, anchor: anchor }); }
  function same(x, y, s, fill, size) { return S.t(x, y, nb(s), nb(s), { size: size || 22, weight: 800, fill: fill || INK }); }
  function go(x1, y1, x2, y2, c, w) { return S.arrow(x1, y1, x2, y2, c || BLUE, w || 6); }
  function ground(y, c) { return path('M12,' + y + ' H388', c || GREY, 4); }
  function person(x, y, c) { return dot(x, y - 40, 8, '#f2c79b') + path('M' + x + ',' + (y - 30) + ' V' + (y - 14), c, 10, ' stroke-linecap="round"') + path('M' + (x - 6) + ',' + y + ' L' + x + ',' + (y - 13) + ' L' + (x + 6) + ',' + y, INK, 4, ' stroke-linejoin="round"'); }

  var DASH = ' stroke-dasharray="6 5"', motor = M.motor, split = M.split;
  function box(x, y, w, h, c) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="5" fill="' + (c || '#fdba74') + '" stroke="' + INK + '" stroke-width="2.5"/>'; }
  function road(y) { return path('M24,' + y + ' H376', GREY, 4); }
  function car(x, y, c) { return '<path d="M' + x + ',' + (y - 14) + ' V' + (y - 34) + ' H' + (x + 26) + ' L' + (x + 44) + ',' + (y - 58) + ' H' + (x + 88) + ' L' + (x + 104) + ',' + (y - 34) + ' H' + (x + 124) + ' V' + (y - 14) + ' Z" fill="' + (c || '#93c5fd') + '" stroke="' + INK + '" stroke-width="2.5" stroke-linejoin="round"/>' + dot(x + 28, y - 13, 13, INK) + dot(x + 96, y - 13, 13, INK); }
  /** A tank with water up to part (0..1). */
  function tank(x, y, part, c) { var h = Math.round(80 * part); return '<rect x="' + x + '" y="' + (y + 80 - h) + '" width="90" height="' + h + '" fill="#7dd3fc"/>' + path('M' + x + ',' + y + ' V' + (y + 80) + ' H' + (x + 90) + ' V' + y, c || INK, 4); }
  /** The same pull traded against speed: force and speed arrows with F x v fixed. */
  function trade(x, y, F, v, k) { return '<g class="trade" data-f="' + F + '" data-v="' + v + '">' + go(x, y, x + F * k, y, BLUE) + go(x, y + 34, x + v * k, y + 34, GREEN) + '</g>'; }

  var figHook = card(tank(60, 50, 1) + tank(250, 50, 1) + lab(105, 160, '10 phút', '10 min') + lab(295, 160, '40 phút', '40 min') + same(105, 34, 'A') + same(295, 34, 'B') + same(200, 100, '?', RED, 34), 192);

  /* learning part 1: power */
  var figRate = card(tank(60, 40, 0.8) + tank(250, 40, 0.2) + same(105, 26, 'A') + same(295, 26, 'B') + lab(200, 152, 'sau cùng một phút', 'after the same minute', RED), 184);
  var figFv = card(road(130) + car(90, 128) + go(218, 100, 290, 100, BLUE) + same(310, 108, 'F', BLUE) + go(130, 48, 190, 48, GREEN) + same(212, 56, 'v', GREEN) + same(320, 50, 'P = F·v', RED, 26), 150);
  var figScale = card([[70, 'đạp xe', 'cycling', '100 W', 14], [200, 'xe máy', 'motorbike', '7 kW', 30], [330, 'ô tô', 'car', '100 kW', 52]].map(function (k) { return dot(k[0], 118 - k[4], k[4], '#fdba74') + same(k[0], 146, k[3], RED) + lab(k[0], 174, k[1], k[2]); }).join(''), 206);
  var figTrade = card(trade(140, 40, 160, 40, 1) + trade(140, 130, 40, 160, 1) + same(120, 48, 'F', BLUE) + same(120, 82, 'v', GREEN) + same(120, 138, 'F', BLUE) + same(120, 172, 'v', GREEN) + lab(52, 58, 'số 1', 'gear 1') + lab(52, 148, 'số 4', 'gear 4'), 186);

  /* learning part 2: efficiency */
  var figSplit = card(split(114, 24, 82, 130, 0.4) + lab(56, 84, 'cấp vào', 'taken in') + lab(334, 46, 'có ích', 'useful', GREEN) + lab(334, 116, 'hao phí', 'wasted'), 172);
  var figEff = card(split(40, 24, 70, 130, 0.4) + lab(292, 36, 'có ích', 'useful', GREEN) + path('M230,74 H354', INK, 3) + lab(292, 98, 'cấp vào', 'taken in') + same(292, 152, 'H < 100%', RED, 24), 180);
  var figChain = card(motor(70, 80, '#93c5fd') + motor(290, 80, '#fdba74') + go(112, 80, 172, 80, GREEN) + same(70, 40, '50%', BLUE) + same(290, 40, '80%', ORANGE) + go(190, 80, 250, 80, GREEN) + lab(200, 140, '0,5 × 0,8 = 0,4', '0.5 × 0.8 = 0.4', RED), 180);

  var figReal = card(split(24, 20, 54, 110, 0.3) + split(206, 20, 54, 110, 0.9) + same(164, 44, '30%', GREEN) + same(350, 76, '90%', GREEN) + lab(82, 156, 'máy xăng', 'petrol engine') + lab(264, 156, 'máy điện', 'electric motor'), 188);

  /* questions */
  var figC1 = card('<path d="M20,160 L380,60 V160 Z" fill="#bbf7d0" stroke="' + INK + '" stroke-width="2.5" stroke-linejoin="round"/>' + '<g transform="rotate(-15.5 200 110)">' + car(130, 108, '#fdba74') + '</g>' + same(80, 60, 'v = ?', RED, 28), 176);
  function bulb(x, y, c) { return dot(x, y, 28, c) + box(x - 12, y + 28, 24, 20, '#94a3b8'); }
  var figC2 = card(bulb(110, 70, '#fdba74') + bulb(290, 70, '#fef08a') + lab(110, 142, 'sợi đốt', 'filament') + same(290, 142, 'LED') + path('M60,50 q-10,14 0,28 M160,50 q10,14 0,28', RED, 4) + same(200, 80, '?', RED, 32), 174);
  var figP1 = card(motor(200, 76, '#cbd5e1') + go(70, 76, 156, 76, ORANGE) + go(242, 76, 328, 76, GREEN) + same(100, 56, '500 J', ORANGE) + same(300, 56, '600 J', GREEN) + same(200, 136, '120%', RED, 26), 156);
  function hoist(x, size) { return path('M' + x + ',20 V' + (100 - size), INK, 3) + box(x - size, 100 - size, size * 2, size * 1.4); }
  var figP2 = card(path('M40,20 H360', INK, 6) + hoist(110, 24) + hoist(290, 38) + go(160, 110, 160, 50, GREEN) + same(182, 86, 'v', GREEN) + go(350, 110, 350, 84, GREEN) + same(374, 104, '?', RED) + same(110, 100, 'm') + same(290, 98, '2m'), 140);
  var figP3 = card('<path d="M20,170 L380,80 V170 Z" fill="#bbf7d0" stroke="' + INK + '" stroke-width="2.5" stroke-linejoin="round"/>' + '<circle cx="160" cy="104" r="28" fill="none" stroke="' + INK + '" stroke-width="5"/><circle cx="250" cy="82" r="28" fill="none" stroke="' + INK + '" stroke-width="5"/>' + path('M160,104 L192,62 L236,54 L206,92 Z M192,62 L206,92 M236,54 L250,82', RED, 5) + go(300, 40, 344, 28, GREEN) + same(100, 50, '?', RED, 32), 186);
  var figP4 = card(path('M60,20 H340', INK, 6) + path('M200,20 V74', INK, 3) + box(148, 74, 104, 56) + same(200, 110, '300 kg') + go(280, 130, 280, 40, GREEN) + same(322, 92, '12 m', GREEN) + same(100, 92, '20 s'), 150);
  var figP5 = card([60, 153, 246, 339].map(function (x, i) { return '<g transform="translate(' + x + ' 60) scale(0.8)">' + motor(0, 0, ['#93c5fd', '#fdba74', '#86efac', '#cbd5e1'][i]) + '</g>'; }).join('') + same(200, 128, '?', RED, 32), 146);
  var figP6 = card(split(120, 20, 84, 120, 0.4) + lab(57, 82, '1 600 J', '1,600 J') + same(330, 50, '40%', GREEN) + same(330, 112, '?', RED, 28), 160);
  var figA1 = card(road(150) + car(150, 148) + path('M330,86 H296 M340,108 H300 M330,130 H296', '#38bdf8', 4) + go(142, 118, 60, 118, RED) + lab(86, 60, '120 km/giờ', '120 km/h'), 170);
  var figA2 = card(road(150) + car(140, 148, '#86efac') + go(132, 118, 60, 118, RED) + go(270, 118, 342, 118, GREEN) + same(80, 98, '600 N', RED) + same(320, 98, '20 m/s', GREEN) + same(200, 60, '25%', ORANGE, 26), 170);
  var figA3 = card('<circle cx="140" cy="80" r="58" fill="none" stroke="' + INK + '" stroke-width="4"/>' + [0, 120, 240].map(function (a) { return '<path d="M140,80 Q126,50 140,34 Q160,46 140,80 Z" fill="#93c5fd" stroke="' + INK + '" stroke-width="2.5" transform="rotate(' + a + ' 140 80)"/>'; }).join('') + dot(140, 80, 9, RED) + path('M140,138 V166 M104,168 H176', INK, 6) + go(214, 60, 256, 60, BLUE) + go(214, 96, 256, 96, BLUE) + lab(320, 84, 'gió yếu', 'weak wind'), 184);
  var figSummary = card(same(200, 50, 'P = A/t = F·v', RED, 28) + split(94, 74, 90, 90, 0.4) + lab(340, 88, 'có ích', 'useful', GREEN) + lab(340, 136, 'hao phí', 'wasted'), 182);

  function mc(id, kind, prompt, options, explain, figure) {   // options: [text, feedback, true for the right one]
    var o = { id: id, type: 'mcq', kind: kind, prompt: prompt, options: options.map(function (x) { var r = { text: x[0], feedback: x[1] }; if (x[2]) r.correct = true; return r; }), explain: explain };
    if (figure) o.figure = figure;
    return o;
  }

  KL.registerLesson({
    id: 'p10-power',
    version: 1,
    minutes: 35,
    summary: q('Con tính được công suất bằng A/t hoặc F·v, và biết máy dùng được bao nhiêu phần trăm năng lượng cấp vào.', 'Find power as A/t or F·v, and the percentage of the energy taken in that a machine really uses.'),
    terms: [q('công suất', 'power'), q('oát', 'watt'), q('hiệu suất', 'efficiency'), q('năng lượng có ích', 'useful energy'), q('năng lượng hao phí', 'wasted energy')],
    videos: [
      { kind: 'video', lang: 'vi', source: 'Phạm Minh Khoa', verified: '2026-12-27', title: q('Công suất, Vật lí 10', 'Power, grade 10 (Vietnamese)'), url: 'https://www.youtube.com/watch?v=t6Ae2jDl7RQ' },
      { kind: 'video', lang: 'en', source: 'Alpha Science Academy', verified: '2026-12-27', title: q('Công suất, lực và vận tốc (tiếng Anh)', 'Power, force and velocity (P = F.v)'), url: 'https://www.youtube.com/watch?v=qgwXPUdugxY' }
    ],
    steps: {
      hook: {
        scenario: q('Hai máy bơm đưa cùng một lượng nước lên cùng một bể cao. Máy A xong trong 10 phút, máy B mất 40 phút.', 'Two pumps lift the same amount of water to the same high tank. Pump A is done in 10 minutes, pump B takes 40.'),
        prompt: q('Máy A hơn máy B ở điểm nào?', 'What does A do better than B?'),
        figure: { svg: figHook, alt: q('Hai bể đầy nước như nhau, một bể mất 10 phút, một bể mất 40 phút.', 'Two equally full tanks: one took 10 minutes, the other 40.') },
        options: [
          { text: q('Nó sinh nhiều công hơn', 'It does more work') },
          { text: q('Nó sinh công nhanh hơn', 'It does work faster') },
          { text: q('Nó làm nước nhẹ đi', 'It makes the water lighter') }
        ],
        answer: 1,
        reveal: q('Cùng lượng nước, cùng độ cao thì công đưa nước lên như nhau. Khác nhau là tốc độ: mỗi giây máy A sinh công gấp bốn lần máy B. Đại lượng đo sinh công nhanh hay chậm gọi là công suất.', 'The same water to the same height needs the same work. The difference is the rate: each second, A does four times the work of B. How fast work is done is called power.')
      },
      explore: {
        intro: q('Con đoán trước, kết quả hiện sau. Mỗi câu chỉ tính lần đoán đầu. Mọi con số là giả sử.', 'Guess first, then see the result. Only the first guess of each case counts. All numbers are made up.'),
        widget: 'p10-power/power-lab',
        tasks: [
          { id: 'p10pw-t1', auto: true, text: q('Mở Máy nào mạnh hơn? Đoán đúng ngay lần đầu ở 4 câu.', 'Open Which has more power? Get 4 cases right on the first guess.') },
          { id: 'p10pw-t2', auto: true, text: q('Mở Năng lượng đi đâu? Đoán đúng ngay lần đầu ở 4 câu.', 'Open Where does the energy go? Get 4 cases right on the first guess.') },
          { id: 'p10pw-t3', auto: false, text: q('Tự trả lời rồi đánh dấu: phần năng lượng hao phí của quạt máy biến thành gì?', 'Answer for yourself, then tick: what does the wasted energy of a fan turn into?') }
        ]
      },
      why: {
        blocks: [
          {
            type: 'chain',
            title: q('Mạnh nghĩa là gì?', 'What does “powerful” mean?'),
            items: [
              { svg: figRate, alt: q('Sau cùng một phút, bể A có nhiều nước hơn hẳn bể B.', 'After the same minute tank A holds far more water than tank B.'), text: q('**Công suất** là công sinh ra mỗi giây: P = A/t. Đơn vị oát: 1 W = 1 J/s.', '**Power** is the work done each second: P = A/t. In watts: 1 W = 1 J/s.') },
              { svg: figFv, alt: q('Ô tô chạy với lực kéo F và vận tốc v.', 'A car driven by force F at velocity v.'), text: q('Lực cùng hướng đường đi thì A = F·s. Chia cho t được **P = F·v**.', 'With the force along the path, A = F·s. Divide by t and you get **P = F·v**.') },
              { svg: figTrade, alt: q('Số 1: lực dài, vận tốc ngắn. Số 4: ngược lại.', 'First gear: long force, short speed. Fourth gear: the other way round.'), text: q('Công suất giữ nguyên thì lực và tốc độ đổi chác nhau: được lực thì mất tốc độ. Hộp số xe làm việc đó.', 'At fixed power, force and speed are traded: gain force, lose speed. That is what a gearbox does.') },
              { svg: figScale, alt: q('Đạp xe 100 W, xe máy 7 kW, ô tô 100 kW.', 'Cycling 100 W, a motorbike 7 kW, a car 100 kW.'), text: q('Đạp xe đều chừng một trăm oát, ô tô gấp cả nghìn lần. 1 kW = 1000 W.', 'Steady cycling takes about a hundred watts, a car a thousand times that. 1 kW = 1000 W.') }
            ]
          },
          { type: 'check', question: mc('p10pw-c1', 'predict',
            q('Ô tô đang chạy trên đường phẳng, động cơ đã chạy hết công suất. Gặp dốc, xe cần lực kéo lớn hơn. Tốc độ xe sẽ ra sao?', 'A car drives on a flat road with its engine at full power. A hill needs a larger driving force. What happens to its speed?'),
            [
              [q('Giữ nguyên, vì công suất vẫn thế', 'It stays, as the power is the same'), q('F tăng mà F·v không đổi thì v có giữ nguyên được không?', 'If F grows and F·v is fixed, can v stay the same?')],
              [q('Giảm, vì F·v không tăng thêm được', 'It drops, as F·v cannot grow any more'), q('Lực lớn lên bao nhiêu lần thì vận tốc nhỏ đi bấy nhiêu lần.', 'However many times the force grows, the speed shrinks as much.'), true],
              [q('Tăng, vì lực kéo lớn hơn thì xe chạy nhanh hơn', 'It rises, as a larger driving force makes a car go faster'), q('Lực kéo thêm ấy có còn dư để tăng tốc, hay chỉ đủ thắng dốc?', 'Is that extra force left over to speed up, or just enough for the hill?')],
              [q('Bằng 0, vì động cơ đã hết sức', 'It becomes 0, as the engine has nothing left'), q('Hết công suất là đang sinh công nhiều nhất, hay không sinh công nữa?', 'Does full power mean the most work each second, or none?')]
            ],
            q('Lực kéo gấp ba thì vận tốc chỉ còn một phần ba. Vì thế xe tải bò rất chậm khi lên đèo.', 'Three times the force means a third of the speed. That is why lorries crawl up mountain passes.'),
            { svg: figC1, alt: q('Ô tô đang leo dốc, vận tốc chưa biết.', 'A car climbing a hill, speed unknown.') }) },
          {
            type: 'chain',
            title: q('Máy dùng được bao nhiêu phần?', 'How much does a machine really use?'),
            items: [
              { svg: figSplit, alt: q('Dải năng lượng cấp vào chia thành phần có ích và phần hao phí.', 'A band of energy taken in splits into a useful and a wasted part.'), text: q('Năng lượng cấp vào chia hai: phần **có ích** làm việc ta cần, phần **hao phí** thường thành nhiệt.', 'Energy taken in splits in two: a **useful** part does the job, a **wasted** part mostly becomes heat.') },
              { svg: figEff, alt: q('Hiệu suất là phần có ích chia cho phần cấp vào, luôn dưới 100%.', 'Efficiency is the useful part over the part taken in, always under 100%.'), text: q('**Hiệu suất** H = có ích : cấp vào. Máy thật luôn có hao phí, nên H luôn dưới 100%.', '**Efficiency** H = useful : taken in. Real machines always waste some, so H is always under 100%.') },
              { svg: figChain, alt: q('Máy 50% nối với máy 80%, cả hai còn 40%.', 'A 50% machine feeding an 80% one leaves 40%.'), text: q('Máy này nối máy kia thì nhân hiệu suất: 50% rồi 80% thì chỉ còn 40%.', 'When one machine feeds another, multiply: 50% and then 80% leaves only 40%.') },
              { svg: figReal, alt: q('Máy xăng chừng 30% có ích, máy điện chừng 90%.', 'A petrol engine is about 30% efficient, an electric motor about 90%.'), text: q('Động cơ xăng dùng được chừng 30%, động cơ điện chừng 90%. Phần còn lại của xăng làm nóng máy và khói.', 'A petrol engine uses about 30%, an electric motor about 90%. The rest of the petrol heats the engine and exhaust.') }
            ]
          },
          { type: 'check', question: mc('p10pw-c2', 'explain',
            q('Bóng sợi đốt nóng bỏng tay, bóng LED sáng bằng nó mà chỉ hơi ấm. Vì sao dùng LED tốn ít điện hơn?', 'A filament bulb is burning hot, while an equally bright LED is just warm. Why does the LED use less electricity?'),
            [
              [q('LED tự tạo thêm năng lượng từ ánh sáng', 'The LED makes extra energy out of light'), q('Có máy nào cho ra nhiều hơn phần nhận vào không?', 'Does any machine give out more than it takes in?')],
              [q('LED nhận nhiều điện năng hơn nên sáng hơn', 'The LED takes in more energy, so it is brighter'), q('Đề bài nói hai bóng sáng thế nào với nhau?', 'What does the question say about their brightness?')],
              [q('Ít điện năng của nó biến thành nhiệt hơn', 'Less of its energy turns into heat'), q('Phần hao phí nhỏ nên chỉ cần cấp vào ít.', 'With little wasted, little has to go in.'), true],
              [q('Dây điện của LED ngắn hơn nên đỡ tốn', 'The LED has shorter wires, so it uses less'), q('Bóng nóng hay ấm có liên quan tới dây dài ngắn không?', 'Does the length of the wire explain hot or warm?')]
            ],
            q('Bóng sợi đốt chỉ biến chừng một phần hai mươi điện năng thành ánh sáng. Phần còn lại làm nóng phòng.', 'A filament bulb turns only about a twentieth of its energy into light. The rest heats the room.'),
            { svg: figC2, alt: q('Bóng sợi đốt toả nhiệt mạnh, bóng LED thì không.', 'A filament bulb gives off a lot of heat, an LED does not.') }) },
          { type: 'callout', kind: 'myth', text: q('kWh trên hoá đơn điện không phải công suất. Đó là năng lượng: một kilôoát chạy suốt một giờ.', 'The kWh on an electricity bill is not power. It is energy: one kilowatt running for one hour.') }
        ]
      },
      summary: {
        figure: { svg: figSummary, alt: q('P = A/t = F·v; năng lượng chia thành có ích và hao phí.', 'P = A/t = F·v; energy splits into useful and wasted.') },
        keyPoints: [
          { svg: figRate, alt: q('Công mỗi giây.', 'Work each second.'), text: q('P = A/t: công sinh ra mỗi giây, đơn vị oát.', 'P = A/t: the work done each second, in watts.') },
          { svg: figTrade, alt: q('Đổi lực lấy tốc độ.', 'Trading force for speed.'), text: q('P = F·v: cùng công suất, thêm lực thì bớt tốc độ.', 'P = F·v: at the same power, more force means less speed.') },
          { svg: figEff, alt: q('Có ích chia cho cấp vào.', 'Useful over taken in.'), text: q('Hiệu suất = có ích : cấp vào, luôn dưới 100%.', 'Efficiency = useful : taken in, always under 100%.') }
        ],
        links: [
          { lesson: 'p10-work', note: q('Công suất là công chia cho thời gian.', 'Power is work divided by time.') },
          { lesson: 'p10-drag', note: q('Chạy đều thì lực kéo bằng lực cản, nên công suất là lực cản nhân vận tốc.', 'At steady speed the driving force equals drag, so power is drag times speed.') }
        ]
      },
      practice: {
        questions: [
          mc('p10pw-p1', 'find-error',
            q('Tờ quảng cáo ghi: “Động cơ này nhận 500 J, cho ra 600 J có ích, hiệu suất 120%.” Quảng cáo sai ở đâu?', 'A leaflet claims: “This motor takes in 500 J and gives 600 J of useful energy: efficiency 120%.” What is wrong with it?'),
            [
              [q('Hiệu suất chỉ dùng cho máy chạy bằng điện mà thôi', 'Efficiency is only for electric machines'), q('Động cơ xăng có phần hao phí không?', 'Does a petrol engine waste any energy?')],
              [q('Hiệu suất phải tính bằng oát chứ không bằng phần trăm', 'Efficiency must be in watts, not a percentage'), q('Lấy jun chia cho jun thì còn đơn vị gì?', 'Divide joules by joules: what unit is left?')],
              [q('600 : 500 không bằng 120%', '600 : 500 is not 120%'), q('Con thử chia lại xem. Phép chia sai, hay số liệu vô lí?', 'Try the division. Is it wrong, or are the figures impossible?')],
              [q('Phần có ích không thể vượt phần cấp vào', 'The useful part cannot exceed what goes in'), q('Năng lượng không tự sinh ra được.', 'Energy cannot appear from nowhere.'), true]
            ],
            q('Mấy trăm năm nay nhiều người vẽ “động cơ vĩnh cửu”, chưa ai làm được. Lí do nằm ở đây.', 'For centuries people have drawn “perpetual motion machines”. None has ever worked, and this is why.'),
            { svg: figP1, alt: q('Động cơ được quảng cáo nhận 500 J, cho ra 600 J.', 'A motor advertised to take in 500 J and give out 600 J.') }),
          mc('p10pw-p2', 'what-if',
            q('Cần cẩu nâng đều một thùng hàng. Lần sau, thùng nặng gấp đôi mà động cơ vẫn chạy đúng công suất cũ. Tốc độ nâng thế nào?', 'A crane lifts a crate steadily. Next time the crate is twice as heavy, with the motor at the same power. How does the lifting speed change?'),
            [
              [q('Như cũ, vì công suất không đổi', 'The same, as the power is unchanged'), q('Lực nâng có còn như cũ không?', 'Is the lifting force still the same?')],
              [q('Tăng gấp đôi, vì cần lực lớn hơn', 'It doubles, as more force is needed'), q('Lực nhân tốc độ phải ra số cũ. Lực đã tăng rồi thì sao?', 'Force times speed must stay the same. The force has grown, so…?')],
              [q('Còn một nửa', 'It halves'), q('Lực gấp đôi, tích F·v giữ nguyên.', 'Twice the force, with F·v fixed.'), true],
              [q('Còn một phần tư', 'It falls to a quarter'), q('Trong P = F·v, v xuất hiện mấy lần?', 'How many times does v appear in P = F·v?')]
            ],
            q('Nâng xong vẫn được, chỉ là lâu gấp đôi.', 'The job still gets done, it just takes twice as long.'),
            { svg: figP2, alt: q('Cần cẩu nâng thùng m rồi nâng thùng 2m.', 'A crane lifts a crate of mass m, then one of 2m.') }),
          mc('p10pw-p3', 'explain',
            q('Leo dốc, người đi xe đạp chuyển sang số nhẹ. Chân thấy nhẹ hẳn, nhưng phải đạp nhiều vòng hơn. Số nhẹ giúp được gì?', 'Climbing a hill, a cyclist shifts to a low gear. Pedalling gets easier, but takes more turns. What does the low gear do?'),
            [
              [q('Nó làm giảm công cần có để lên tới đỉnh dốc', 'It cuts the work needed to reach the top'), q('Cùng người, cùng dốc cao thế thì công thắng trọng lực có đổi không?', 'Same rider, same height: does the work against gravity change?')],
              [q('Nó đổi quãng đường đạp dài lấy lực đạp nhỏ', 'It trades a longer pedal path for a smaller push'), q('Công gần như cũ, nhưng chia ra nhiều vòng nên mỗi cú đạp nhẹ.', 'The work is about the same but spread over more turns, so each push is light.'), true],
              [q('Nó làm cho cả người lẫn xe nhẹ bớt đi khi lên dốc', 'It makes the rider and the bike lighter on the way up the hill'), q('Đổi líp có làm đổi khối lượng không?', 'Does changing gear change mass?')],
              [q('Nó tự sinh thêm năng lượng', 'It makes extra energy'), q('Sên và líp lấy năng lượng ở đâu ra?', 'Where would a chain get energy from?')]
            ],
            q('Chân người chỉ đẩy được một lực vừa phải. Số nhẹ giữ lực ấy trong tầm sức.', 'Legs can only push so hard. A low gear keeps the push within reach.'),
            { svg: figP3, alt: q('Xe đạp đang leo dốc.', 'A bicycle going uphill.') }),
          {
            id: 'p10pw-p4', type: 'numeric', kind: 'compute',
            prompt: q('Cần cẩu nâng đều kiện hàng 300 kg lên cao 12 m trong 20 s. Lấy g = 10 m/s². Công suất nâng là bao nhiêu oát?', 'A crane lifts a 300 kg load steadily by 12 m in 20 s. Take g = 10 m/s². What is the lifting power in watts?'),
            figure: { svg: figP4, alt: q('Kiện hàng 300 kg được nâng 12 m trong 20 s.', 'A 300 kg load lifted 12 m in 20 s.') },
            answer: 1800, tolerance: 1, unit: q('W', 'W'),
            commonErrors: [
              { value: 36000, feedback: q('Đó là công. Còn thời gian nữa.', 'That is the work. The time is still missing.') },
              { value: 180, feedback: q('Kiện hàng 300 kg nặng bao nhiêu niutơn?', 'How many newtons does a 300 kg load weigh?') }
            ],
            wrongFeedback: q('Tìm trọng lượng, rồi công, rồi chia cho thời gian.', 'Find the weight, then the work, then divide by the time.'),
            hint: q('A = P·h, với trọng lượng P = m·g.', 'Work = weight × height, with weight = m·g.'),
            explain: q('Trọng lượng 3 000 N. Công 3 000 × 12 = 36 000 J. Công suất 36 000 : 20 = 1 800 W.', 'Weight 3,000 N. Work 3,000 × 12 = 36,000 J. Power 36,000 : 20 = 1,800 W.')
          },
          {
            id: 'p10pw-p5', type: 'order', kind: 'predict',
            prompt: q('Xếp bốn máy theo công suất từ nhỏ tới lớn.', 'Put these four machines in order of power, smallest first.'),
            figure: { svg: figP5, alt: q('Bốn chiếc máy chưa biết công suất.', 'Four machines of unknown power.') },
            items: [
              { text: q('Sinh 100 J trong 5 s', 'Does 100 J in 5 s') },
              { text: q('Sinh 750 J trong 25 s', 'Does 750 J in 25 s') },
              { text: q('Đẩy 20 N với tốc độ 3 m/s', 'Pushes 20 N at 3 m/s') },
              { text: q('Đẩy 10 N với tốc độ 8 m/s', 'Pushes 10 N at 8 m/s') }
            ],
            wrongFeedback: q('Đổi cả bốn về công mỗi giây rồi mới so.', 'Turn all four into work per second, then compare.'),
            hint: q('Hai máy đầu: chia. Hai máy sau: nhân.', 'First two: divide. Last two: multiply.'),
            explain: q('Lần lượt 20; 30; 60 và 80 W. Máy sinh nhiều công nhất, 750 J, lại không mạnh vì quá chậm.', 'They are 20, 30, 60 and 80 W in turn. The one that does the most work, 750 J, is weak because it is slow.')
          },
          mc('p10pw-p6', 'compute',
            q('Động cơ nhận 1 600 J, hiệu suất 40%. Bao nhiêu jun bị hao phí?', 'A motor takes in 1,600 J with an efficiency of 40%. How many joules are wasted?'),
            [
              [q('960 J', '960 J'), q('60% của năng lượng cấp vào.', '60% of the energy taken in.'), true],
              [q('640 J', '640 J'), q('Đó là phần có ích.', 'That is the useful part.')],
              [q('1 560 J', '1,560 J'), q('Con trừ thẳng 40. Nhưng 40 là phần trăm, không phải jun.', 'You subtracted 40 directly. But 40 is a percentage, not joules.')],
              [q('2 240 J', '2,240 J'), q('Phần hao phí có thể lớn hơn phần cấp vào không?', 'Can more be wasted than was taken in?')]
            ],
            q('Có ích 0,4 × 1 600 = 640 J. Phần còn lại là hao phí.', 'Useful: 0.4 × 1,600 = 640 J. The rest is wasted.'),
            { svg: figP6, alt: q('Dải năng lượng 1 600 J, 40% có ích, phần còn lại chưa biết.', 'A 1,600 J band, 40% useful, the rest unknown.') })
        ]
      },
      apply: {
        intro: q('Xăng, điện, sức người: chỗ nào cũng hỏi nhanh cỡ nào và phí bao nhiêu.', 'Petrol, electricity, muscles: always ask how fast, and how much is wasted.'),
        questions: [
          mc('p10pw-a1', 'real-world',
            q('Cùng một ô tô, chạy 120 km/giờ tốn xăng cho mỗi kilômét nhiều hơn hẳn chạy 80 km/giờ. Vì sao?', 'The same car uses far more petrol per kilometre at 120 km/h than at 80 km/h. Why?'),
            [
              [q('Lực cản lớn hơn, nên mỗi kilômét cần nhiều công hơn', 'Drag is larger, so each kilometre takes more work'), q('Lực cản không khí tăng rất nhanh theo tốc độ.', 'Air drag climbs steeply with speed.'), true],
              [q('Chạy nhanh thì mỗi kilômét dài hơn', 'Each kilometre gets longer at speed'), q('Quãng đường giữa hai cột mốc có đổi không?', 'Does the distance between two milestones change?')],
              [q('Chạy nhanh thì xe nặng hơn nên máy phải kéo nhiều hơn', 'At speed the car gets heavier, so the engine must pull harder'), q('Trọng lượng xe có phụ thuộc tốc độ không?', 'Does the car’s weight depend on its speed?')],
              [q('Xăng cháy toả ít nhiệt hơn', 'Burning petrol gives less heat'), q('Một lít xăng có đổi năng lượng khi xe chạy nhanh không?', 'Does a litre of petrol change its energy at speed?')]
            ],
            q('Vì vậy đi đường dài, giảm tốc độ một chút là đỡ tốn xăng thấy rõ.', 'So on long trips, slowing down a little clearly saves petrol.'),
            { svg: figA1, alt: q('Ô tô chạy nhanh, lực cản hướng về sau.', 'A fast car with drag pointing backwards.') }),
          mc('p10pw-a2', 'connect',
            q('Ô tô chạy đều 20 m/s, tổng lực cản 600 N. Động cơ có hiệu suất 25%. Mỗi giây, xăng phải cấp bao nhiêu năng lượng?', 'A car moves steadily at 20 m/s against 600 N of total resistance. The engine is 25% efficient. How much energy must the petrol supply each second?'),
            [
              [q('12 000 J', '12,000 J'), q('Đó là phần có ích. Động cơ có dùng được hết năng lượng của xăng không?', 'That is the useful part. Does the engine use all of the petrol’s energy?')],
              [q('3 000 J', '3,000 J'), q('Xăng phải cấp nhiều hơn hay ít hơn phần có ích?', 'Must the petrol supply more or less than the useful part?')],
              [q('15 000 J', '15,000 J'), q('Con cộng thêm 25%. 25% ở đây là phần của năng lượng cấp vào.', 'You added 25%. Here 25% is a share of the energy taken in.')],
              [q('48 000 J', '48,000 J'), q('Có ích 12 000 J chỉ bằng một phần tư.', 'The useful 12,000 J is just a quarter of it.'), true]
            ],
            q('Chạy đều nên lực kéo bằng lực cản: 600 × 20 = 12 000 J mỗi giây. Chia cho 0,25.', 'At steady speed the drive equals the resistance: 600 × 20 = 12,000 J each second. Divide by 0.25.'),
            { svg: figA2, alt: q('Ô tô chạy đều 20 m/s, lực cản 600 N, hiệu suất 25%.', 'A car at a steady 20 m/s, 600 N of resistance, 25% efficiency.') }),
          {
            id: 'p10pw-a3', type: 'open', kind: 'explain',
            prompt: q('Cái quạt cũ khô dầu ở trục. Vẫn bật số ấy mà gió yếu đi, còn bầu quạt nóng ran. Con hãy giải thích bằng hiệu suất.', 'An old fan has run dry of oil at its axle. On the same setting the wind is weaker and the motor gets hot. Explain it with efficiency.'),
            figure: { svg: figA3, alt: q('Quạt máy cũ thổi gió yếu, trục ở giữa bị nóng.', 'An old fan blowing weakly, its axle hot.') },
            points: [
              q('Trục khô dầu nên ma sát lớn hơn.', 'With no oil, friction at the axle is larger.'),
              q('Nhiều điện năng biến thành nhiệt hơn, nên quạt nóng.', 'More electrical energy turns into heat, so the fan gets hot.'),
              q('Phần có ích để đẩy gió ít đi: hiệu suất giảm.', 'Less is left to move the air: the efficiency drops.')
            ],
            model: q('Trục khô dầu thì ma sát lớn. Điện năng cấp vào bị ma sát biến thành nhiệt nhiều hơn, nên bầu quạt nóng. Phần còn lại để đẩy không khí ít đi, nên gió yếu. Có ích giảm trong khi cấp vào vẫn chừng ấy, tức là hiệu suất giảm.', 'A dry axle has more friction. More of the electrical energy turns into heat, so the motor gets hot. Less is left to push the air, so the wind is weak. The useful part shrinks while the input stays about the same: the efficiency has dropped.'),
            explain: q('Chỉ cần lau bụi và tra vài giọt dầu là quạt mát lại. Khi làm nhớ rút phích điện và nhờ người lớn.', 'A clean and a few drops of oil will fix it. Unplug the fan first and ask an adult to help.')
          }
        ],
        mission: q('Con đo công suất của chính mình: đi bộ lên một tầng cầu thang và bấm giờ. Lấy khối lượng nhân 10, nhân độ cao một tầng, rồi chia cho số giây.', 'Measure your own power: walk up one floor of stairs and time it. Multiply your mass by 10 and by the height of the floor, then divide by the seconds.')
      },
      review: {
        cards: [
          { id: 'p10pw-r1', front: q('Công suất cho biết điều gì?', 'What does power tell you?'), back: q('Công sinh ra mỗi giây: P = A/t, đơn vị oát.', 'The work done each second: P = A/t, in watts.') },
          { id: 'p10pw-r2', front: q('Vì sao P = F·v?', 'Why is P = F·v?'), back: q('A = F·s, chia cho t: s/t chính là v.', 'A = F·s; divide by t, and s/t is v.') },
          { id: 'p10pw-r3', front: q('Lên dốc vì sao xe về số thấp?', 'Why shift to a low gear uphill?'), back: q('Cùng công suất, giảm tốc độ để được lực lớn hơn.', 'At the same power, less speed gives more force.') },
          { id: 'p10pw-r4', front: q('Hiệu suất tính thế nào?', 'How do you find efficiency?'), back: q('Lấy phần có ích chia cho phần cấp vào. Luôn dưới 100%.', 'Divide the useful part by the part taken in. Always under 100%.') },
          { id: 'p10pw-r5', front: q('kWh đo cái gì?', 'What does a kWh measure?'), back: q('Năng lượng: công suất 1 kW dùng trong 1 giờ.', 'Energy: a power of 1 kW used for 1 hour.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
