/* Lesson: c11-nox — Hợp chất của nitrogen với oxygen, mưa acid, phú dưỡng (Hoá học 11, Chương 2, Bài 6). */
/* Kiến thức chuẩn của chương trình Hoá học 11; mọi số liệu, tên người, tình huống là giả sử, tự đặt. Không chép câu chữ hay bài tập của sách.
 * Không dùng câu sinh theo tham số (hình phải vẽ theo từng tình huống). Không dùng PhET. Hình vẽ từ số liệu, test đo lại từ SVG.
 * Video: tên và link lấy từ YouTube ngày 2026-12-27, chưa ai xem hết. */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card, M = KL.widgets['c11-nox/nox-lab'].model, D = M.draw;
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
  function cloud(x, y, c) { return '<path d="M' + x + ',' + y + ' Q' + (x - 26) + ',' + (y - 2) + ' ' + (x - 20) + ',' + (y - 24) + ' Q' + (x - 8) + ',' + (y - 44) + ' ' + (x + 18) + ',' + (y - 36) + ' Q' + (x + 40) + ',' + (y - 60) + ' ' + (x + 66) + ',' + (y - 36) + ' Q' + (x + 100) + ',' + (y - 36) + ' ' + (x + 90) + ',' + y + ' Z" fill="' + c + '" stroke="' + INK + '" stroke-width="2.5"/>'; }
  function car(x, y) { return '<path d="M' + x + ',' + y + ' V' + (y - 24) + ' H' + (x + 24) + ' L' + (x + 40) + ',' + (y - 46) + ' H' + (x + 82) + ' L' + (x + 98) + ',' + (y - 24) + ' H' + (x + 122) + ' V' + y + ' Z" fill="#f87171" stroke="' + INK + '" stroke-width="3"/>' + dot(x + 30, y, 12, INK) + dot(x + 92, y, 12, INK); }
  var jar = M.jar, weed = M.weed;

  var figHook = card(car(220, 90) + go(206, 78, 156, 78, INK) + big(96, 88, 'NO', RED, 34) + path('M10,106 H390', INK, 3), 116);

  /* learning part 1 */
  var figHot = card(tile(20, 20, 150, 66, '#fed7aa') + big(95, 62, 'N₂ + O₂', INK, 28) + go(186, 53, 246, 53, RED) + big(312, 64, '2NO', RED, 34), 104);
  var figBrown = card(jar(30, 16, 110, 84, '#f8fafc') + big(85, 84, 'NO', INK, 28) + go(158, 60, 236, 60, INK) + big(196, 38, '+ O₂', BLUE, 25) + jar(256, 16, 110, 84, '#c2703d') + big(311, 84, 'NO₂', '#fff', 28), 114);
  var figRain = card(cloud(60, 66, '#cbd5e1') + big(96, 56, 'NO₂', INK, 24) + [50, 84, 118, 152].map(function (x) { return path('M' + x + ',78 l-8,22', BLUE, 4); }).join('') + go(200, 60, 250, 60, INK) + big(318, 70, 'HNO₃', RED, 32), 116);

  /* learning part 2 */
  var figAcid = card(tile(14, 24, 112, 56, '#fde68a') + big(70, 61, 'HNO₃', INK, 27) + go(140, 52, 192, 52, INK) + big(286, 62, 'H⁺ + NO₃⁻', INK, 29), 104);
  var figTake = card(tile(20, 26, 90, 60, '#fdba74') + big(65, 65, 'Cu', INK, 30) + [142, 166, 190].map(function (x) { return dot(x, 34, 7, BLUE); }).join('') + go(126, 58, 214, 58, BLUE) + tile(236, 26, 140, 60, '#fde68a') + big(306, 65, 'NO₃⁻', INK, 30), 108);
  var figFilm = card('<rect x="60" y="22" width="130" height="66" fill="#0f766e"/><rect x="70" y="32" width="110" height="46" fill="#e2e8f0"/>' + big(125, 64, 'Al', INK, 26) + go(290, 54, 208, 54, RED) + big(340, 64, 'H⁺', RED, 28), 108);

  /* learning part 3 */
  var figBloom = card('<path d="M10,40 H390 V120 H10 Z" fill="#7dd3fc"/>' + [40, 76, 112, 148, 184, 220].map(function (x) { return weed(x, 42); }).join('') + go(300, 6, 300, 60, '#ca8a04') + go(130, 6, 130, 28, '#ca8a04') + path('M84,118 V92 M104,118 V96', '#92400e', 5) + path('M290,118 V80 M314,118 V76 M338,118 V84', '#15803d', 5), 130);
  var figRot = card('<path d="M10,16 H390 V120 H10 Z" fill="#38bdf8"/>' + weed(70, 100) + weed(108, 104) + weed(146, 100) + go(260, 60, 172, 88, '#fff') + big(304, 64, 'O₂', INK, 34), 130);

  /* questions */
  var figC1 = card(jar(40, 16, 120, 90, '#f8fafc') + big(100, 88, 'NO', INK, 28) + go(176, 60, 236, 60, INK) + big(306, 74, '?', RED, 46), 120);
  var figC2 = card(tile(60, 14, 90, 92, '#fefce8') + tile(250, 14, 90, 92, '#facc15') + go(166, 60, 234, 60, INK) + big(105, 68, 'HNO₃', INK, 23) + big(295, 68, 'HNO₃', INK, 23), 120);
  var figP1 = card(jar(30, 14, 130, 92, '#e0f2fe') + big(95, 90, 'HCl', INK, 26) + jar(240, 14, 130, 92, '#60a5fa') + big(305, 90, 'HNO₃', INK, 26) + path('M95,10 V54 M305,10 V54', '#c2410c', 7), 120);
  var figP2 = card(tile(24, 20, 150, 62, '#fed7aa') + big(99, 60, '100% O₂', INK, 27) + go(192, 51, 252, 51, INK) + big(320, 62, 'NO ?', RED, 32), 100);
  var figP3 = card(tile(60, 30, 90, 80, '#fef3c7') + path('M60,60 L78,68 L66,82 M150,44 L134,56 L150,70 M96,30 L102,46 L114,30', '#92400e', 4) + tile(250, 30, 90, 80, '#94a3b8') + [40, 105, 170, 230, 295, 360].map(function (x) { return path('M' + x + ',4 l-6,16', BLUE, 4); }).join(''), 122);
  var figP4 = card(tile(16, 22, 150, 60, '#dbeafe') + big(91, 62, '34 NH₃', INK, 27) + go(182, 52, 232, 52, INK) + tile(248, 22, 136, 60, '#fde68a') + big(316, 62, '? HNO₃', RED, 26), 104);
  var figP5 = card('<path d="M0,20 L110,60 H0 Z" fill="#d6b48c"/><path d="M90,60 H390 V126 H90 Z" fill="#7dd3fc"/>' + go(40, 14, 118, 52, RED) + weed(170, 62) + weed(208, 62) + weed(246, 62) + '<path d="M300,96 Q326,76 352,96 Q326,116 300,96 L286,84 V108 Z" fill="#fff" stroke="' + INK + '" stroke-width="2.5"/>', 136);
  var figP6 = card(tile(20, 22, 100, 60, '#fdba74') + big(70, 62, 'Cu', INK, 30) + go(138, 52, 208, 52, INK) + '<circle cx="290" cy="54" r="46" fill="#fff" stroke="' + INK + '" stroke-width="3"/>' + big(290, 52, 'NO', INK, 28) + big(290, 82, '? L', RED, 25), 110);
  var figA1 = card(car(30, 90) + tile(210, 46, 100, 40, '#cbd5e1') + path('M152,72 H208 M312,66 H384', INK, 6) + big(260, 75, '20 °C', BLUE, 25), 116);
  var figA2 = card(tile(20, 12, 160, 96, '#fef9c3') + [50, 82, 114, 146].map(function (x) { return dot(x, 56, 11, '#f97316') + path('M' + x + ',68 V94', INK, 6); }).join('') + big(210, 70, '~', INK, 38) + '<rect x="240" y="30" width="146" height="78" fill="#7dd3fc"/>' + weed(272, 34) + weed(312, 34) + weed(352, 34), 120);
  var figA3 = card('<rect x="0" y="50" width="170" height="70" fill="#d6b48c"/><rect x="170" y="50" width="90" height="70" fill="#86efac"/><rect x="260" y="62" width="130" height="58" fill="#7dd3fc"/>' + [182, 200, 218, 236, 252].map(function (x) { return path('M' + x + ',50 l-5,-22 M' + x + ',50 l5,-20', '#15803d', 4); }).join('') + go(40, 84, 150, 84, RED) + [40, 80, 120].map(function (x) { return dot(x, 40, 6, '#fff'); }).join(''), 130);
  var figSummary = card(big(50, 60, 'N₂', INK, 30) + go(82, 50, 112, 50, RED) + big(144, 60, 'NO', INK, 30) + go(178, 50, 208, 50, RED) + big(246, 60, 'NO₂', INK, 30) + go(284, 50, 314, 50, RED) + big(355, 60, 'HNO₃', INK, 24), 92);
  function mc(id, kind, prompt, options, explain, figure) {   // options: [text, feedback, true for the right one]
    var o = { id: id, type: 'mcq', kind: kind, prompt: prompt, options: options.map(function (x) { var r = { text: x[0], feedback: x[1] }; if (x[2]) r.correct = true; return r; }), explain: explain };
    if (figure) o.figure = figure;
    return o;
  }

  KL.registerLesson({
    id: 'c11-nox',
    version: 1,
    minutes: 40,
    summary: q('Từ ống xả ô tô tới cơn mưa chua, rồi tới cái ao chết cá: con lần theo một nguyên tử N đi qua cả ba nơi.', 'From a car’s exhaust to sour rain to a pond of dead fish: follow one N atom through all three.'),
    terms: [q('nitrogen oxide', 'nitrogen oxides'), q('nitric acid', 'nitric acid'), q('mưa acid', 'acid rain'), q('phú dưỡng', 'eutrophication')],
    videos: [
      { kind: 'video', lang: 'vi', source: 'VietJack THPT Official', verified: '2026-12-27', title: q('Hoá 11, Bài 6: Hợp chất của nitrogen với oxygen', 'Grade 11 chemistry: nitrogen with oxygen (Vietnamese)'), url: 'https://www.youtube.com/watch?v=OW2MMm9cHcs' },
      { kind: 'video', lang: 'en', source: 'FuseSchool - Global Education', verified: '2026-12-27', title: q('Mưa acid (tiếng Anh)', 'Acid rain'), url: 'https://www.youtube.com/watch?v=Nf8cuvl62Vc' }
    ],
    steps: {
      hook: {
        scenario: q('Xăng chỉ gồm carbon và hydrogen, gần như không có nitrogen. Vậy mà đo khí xả ô tô, người ta vẫn thấy khí NO.', 'Petrol is carbon and hydrogen, with almost no nitrogen. Yet tests of car exhaust still find the gas NO.'),
        prompt: q('Nguyên tử N trong khí xả từ đâu ra?', 'Where do the N atoms in the exhaust come from?'),
        figure: { svg: figHook, alt: q('Ô tô xả ra khí NO.', 'A car giving off NO.') },
        options: [
          { text: q('Từ dầu nhớt trong máy', 'From the engine oil') },
          { text: q('Từ chất phụ gia pha vào xăng', 'From additives mixed into the petrol') },
          { text: q('Từ không khí máy hút vào', 'From the air the engine draws in') }
        ],
        answer: 2,
        reveal: q('Máy hút không khí để lấy oxygen, và nitrogen đi theo. Tia lửa trong xi lanh nóng hơn hai nghìn độ, đủ để N₂ gộp với O₂. Xăng nào cũng vậy, kể cả xăng rất sạch.', 'The engine draws in air for its oxygen, and nitrogen comes along. The flame inside is over two thousand degrees, hot enough to join N₂ with O₂. Even very clean petrol does this.')
      },
      explore: {
        intro: q('Con đoán trước, kết quả hiện sau. Mỗi câu chỉ tính lần đoán đầu.', 'Guess first, then see the result. Only the first guess of each case counts.'),
        widget: 'c11-nox/nox-lab',
        tasks: [
          { id: 'c11no-t1', auto: true, text: q('Mở HNO₃ làm gì. Đoán đúng ngay lần đầu ở 4 câu.', 'Open What does HNO₃ do. Get 4 cases right on the first guess.') },
          { id: 'c11no-t2', auto: true, text: q('Mở Ao thở. Đoán đúng ngay lần đầu ở 4 câu.', 'Open The breathing pond. Get 4 cases right on the first guess.') },
          { id: 'c11no-t3', auto: false, text: q('Tự trả lời rồi đánh dấu: vì sao vàng không tan trong HNO₃ mà bạc thì tan?', 'Answer for yourself, then tick: why does silver dissolve in HNO₃ but gold does not?') }
        ]
      },
      why: {
        blocks: [
          {
            type: 'chain',
            title: q('Từ ngọn lửa lên mây', 'From flame to cloud'),
            items: [
              { svg: figHot, alt: q('N₂ và O₂ thành 2NO khi rất nóng.', 'N₂ and O₂ make 2NO when very hot.'), text: q('Trong máy xe, lò hơi hay tia sét, N₂ gộp với O₂ thành khí NO không màu.', 'In engines, boilers and lightning, N₂ joins O₂ and makes colourless NO.') },
              { svg: figBrown, alt: q('NO gặp O₂ thành NO₂ màu nâu.', 'NO meets O₂ and becomes brown NO₂.'), text: q('Ra ngoài, NO gặp oxygen thành NO₂ nâu đỏ, mùi hắc và độc. Hai khí này gọi chung là NOₓ.', 'Outside, NO meets oxygen and turns into NO₂, red-brown, sharp-smelling and toxic. Together they are called NOₓ.') },
              { svg: figRain, alt: q('NO₂ trong mây thành HNO₃ rơi xuống.', 'NO₂ in a cloud becomes HNO₃ and falls.'), text: q('NO₂ tan vào hơi nước cùng oxygen thành HNO₃. Rơi xuống, đó là **mưa acid**.', 'NO₂ dissolves in cloud water with oxygen and makes HNO₃. When it falls, it is **acid rain**.') }
            ]
          },
          { type: 'check', question: mc('c11no-c1', 'predict',
            q('Một bình kín đựng khí NO không màu. Thầy cô mở nắp trong tủ hút. Miệng bình trông thế nào?', 'A sealed jar holds colourless NO. In a fume cupboard the teacher opens it. What does the mouth of the jar look like?'),
            [
              [q('Vẫn trong suốt', 'It stays clear'), q('Không khí tràn vào mang theo khí gì?', 'What does the incoming air bring?')],
              [q('Khói nâu hiện ra', 'Brown fumes appear'), q('NO gặp oxygen của không khí là đổi ngay.', 'NO changes as soon as it meets oxygen in the air.'), true],
              [q('Có ngọn lửa xanh', 'There is a blue flame'), q('NO có cháy như khí ga không?', 'Does NO burn like cooking gas?')],
              [q('Nước đọng thành giọt', 'Drops of water form'), q('Trong NO có hydrogen để tạo nước không?', 'Does NO hold hydrogen to make water?')]
            ],
            q('Vì vậy trời nhiều xe và lặng gió thường có màn khói nâu nhạt ở chân trời.', 'That is why busy, windless cities often have a pale brown haze on the horizon.'),
            { svg: figC1, alt: q('Bình NO mở ra, chưa biết màu.', 'A jar of NO is opened; the colour is unknown.') }) },
          {
            type: 'chain',
            title: q('Acid có hai bàn tay', 'An acid with two hands'),
            items: [
              { svg: figAcid, alt: q('HNO₃ tách thành H⁺ và NO₃⁻.', 'HNO₃ splits into H⁺ and NO₃⁻.'), text: q('**Nitric acid** HNO₃ là acid mạnh: trong nước nó tách hết thành H⁺ và NO₃⁻.', '**Nitric acid**, HNO₃, is a strong acid: in water it splits completely into H⁺ and NO₃⁻.') },
              { svg: figTake, alt: q('NO₃⁻ lấy electron của Cu.', 'NO₃⁻ takes electrons from Cu.'), text: q('NO₃⁻ có N ở mức +5, cao nhất, nên rất thèm electron. Nó lấy được cả của đồng và bạc.', 'In NO₃⁻, N sits at +5, its highest, so it is hungry for electrons. It takes them even from copper and silver.') },
              { svg: figFilm, alt: q('Lớp oxide bọc nhôm chặn acid.', 'An oxide film on aluminium blocks the acid.'), text: q('Nhôm và sắt gặp HNO₃ đặc, nguội thì có ngay lớp oxide kín. Ta nói chúng bị **thụ động**.', 'In cold, concentrated HNO₃, aluminium and iron get a tight oxide layer at once. We say they are **passive**.') }
            ]
          },
          { type: 'check', question: mc('c11no-c2', 'explain',
            q('Lọ HNO₃ đặc mới mua thì không màu. Để nơi có nắng vài tuần, nó ngả vàng dù chưa ai mở. Vì sao?', 'A new bottle of concentrated HNO₃ is colourless. After weeks in sunlight it turns yellow, though nobody opened it. Why?'),
            [
              [q('Vì thuỷ tinh tan dần vào acid', 'Because the glass dissolves in the acid'), q('Nếu thuỷ tinh tan được thì người ta có đựng acid trong đó không?', 'If glass dissolved, would people keep acid in it?')],
              [q('Vì bụi trong không khí rơi vào lọ', 'Because dust from the air fell in'), q('Đề nói lọ đã được mở chưa?', 'Has the bottle been opened?')],
              [q('Vì một ít HNO₃ bị phân huỷ ra NO₂', 'Because some HNO₃ broke down into NO₂'), q('Khí nâu ấy tan lại trong acid nên nhìn thành vàng.', 'That brown gas dissolves back in the acid and looks yellow.'), true],
              [q('Vì nước trong lọ bay hơi hết', 'Because all the water evaporated'), q('Lọ kín thì hơi nước đi đâu được?', 'Where could vapour go in a sealed bottle?')]
            ],
            q('Ánh sáng và nhiệt làm nhanh việc này, nên phòng thí nghiệm cất HNO₃ trong lọ sẫm màu, chỗ mát.', 'Light and warmth speed this up, so labs keep HNO₃ in dark bottles in a cool place.'),
            { svg: figC2, alt: q('Lọ HNO₃ không màu chuyển sang vàng.', 'A colourless bottle of HNO₃ turns yellow.') }) },
          {
            type: 'chain',
            title: q('Khi ao được bón quá tay', 'When a pond is overfed'),
            items: [
              { svg: figBloom, alt: q('Tảo che kín nửa mặt ao, cây bên dưới lụi.', 'Algae cover half the pond; plants beneath die back.'), text: q('Đạm và lân dồn xuống ao làm tảo nở rộ. Đó là **phú dưỡng**. Tảo che nắng nên cây dưới đáy lụi dần.', 'Nitrogen and phosphorus gather in a pond and algae bloom. This is **eutrophication**. The algae block the light and plants below die back.') },
              { svg: figRot, alt: q('Tảo chết chìm xuống, O₂ bị rút đi.', 'Dead algae sink and O₂ is drawn away.'), text: q('Tảo sống ngắn. Xác tảo chìm xuống cho vi khuẩn ăn, và chúng thở hết oxygen của cả ao.', 'Algae live briefly. Dead ones sink and feed bacteria, which breathe up the oxygen of the whole pond.') }
            ]
          },
          { type: 'callout', kind: 'model', text: q('Mưa sạch cũng hơi chua vì có CO₂. Chỉ khi pH dưới 5,6 người ta mới gọi là mưa acid.', 'Clean rain is slightly acidic too, from CO₂. Only below pH 5.6 is it called acid rain.') }
        ]
      },
      summary: {
        figure: { svg: figSummary, alt: q('N₂ thành NO, NO₂ rồi HNO₃.', 'N₂ to NO to NO₂ to HNO₃.') },
        keyPoints: [
          { svg: figHot, alt: q('N₂ và O₂ thành NO.', 'N₂ and O₂ make NO.'), text: q('Nóng quá thì N₂ của không khí thành NOₓ.', 'Great heat turns N₂ in the air into NOₓ.') },
          { svg: figTake, alt: q('NO₃⁻ lấy electron.', 'NO₃⁻ takes electrons.'), text: q('HNO₃ vừa là acid mạnh, vừa hay lấy electron.', 'HNO₃ is a strong acid that also takes electrons.') },
          { svg: figRot, alt: q('Tảo chết rút oxygen.', 'Dead algae draw off oxygen.'), text: q('Phú dưỡng: ao dư đạm lân, cá thiếu oxygen.', 'Eutrophication: too much food, too little oxygen.') }
        ],
        links: [
          { lesson: 'c11-nitrogen', note: q('Bài trước N₂ gần như trơ. Ở đây con thấy cái giá khi nó bị mở khoá.', 'Last time N₂ was nearly inert. Here you see the price of unlocking it.') },
          { lesson: 'c11-ph', note: q('Thang pH cho biết cơn mưa chua tới mức nào.', 'The pH scale tells you how sour the rain is.') }
        ]
      },
      practice: {
        questions: [
          mc('c11no-p1', 'find-error',
            q('An viết: “Đồng không tan trong HCl, vậy nó không tan trong acid nào cả.” Nhưng đồng tan trong HNO₃. An quên điều gì?', 'An writes: “Copper does not dissolve in HCl, so it dissolves in no acid.” Yet it dissolves in HNO₃. What did An forget?'),
            [
              [q('HNO₃ có nhiều H⁺ hơn HCl ở cùng nồng độ', 'HNO₃ has more H⁺ than HCl at equal concentration'), q('Mỗi phân tử của hai acid này cho mấy H⁺?', 'How many H⁺ does each molecule of the two give?')],
              [q('Đồng chỉ tan trong acid nóng', 'Copper dissolves only in hot acid'), q('Đun nóng HCl thì đồng có tan không?', 'Would hot HCl dissolve copper?')],
              [q('HCl đã bị pha loãng', 'The HCl had been diluted'), q('HCl đặc thì đồng có tan không?', 'Would strong HCl dissolve copper?')],
              [q('Phần NO₃⁻ cũng biết lấy electron', 'The NO₃⁻ part can take electrons too'), q('Với đồng, H⁺ kéo không nổi, nhưng NO₃⁻ kéo được.', 'H⁺ cannot pull them from copper, but NO₃⁻ can.'), true]
            ],
            q('Hãy nhìn cả hai nửa của acid. Cl⁻ đã no electron nên đứng ngoài, còn NO₃⁻ thì không.', 'Look at both halves of an acid. Cl⁻ is full of electrons and stays out; NO₃⁻ is not.'),
            { svg: figP1, alt: q('Đồng trong HCl không đổi, trong HNO₃ thì dung dịch xanh.', 'Copper unchanged in HCl; the HNO₃ turns blue.') }),
          mc('c11no-p2', 'what-if',
            q('Giả sử lò đốt than dùng oxygen nguyên chất thay cho không khí. Lượng NOₓ sinh ra thế nào?', 'Suppose a coal furnace burns with pure oxygen instead of air. What about the NOₓ it makes?'),
            [
              [q('Nhiều hơn, vì lửa nóng hơn', 'More, as the flame is hotter'), q('Nóng hơn, nhưng cần gộp O₂ với chất nào?', 'Hotter, yes, but what must O₂ join with?')],
              [q('Vẫn như cũ', 'The same as before'), q('Trong không khí thường có khí gì nhiều nhất?', 'What makes up most of ordinary air?')],
              [q('Giảm hẳn, chỉ còn chút N lẫn trong than', 'Far less, just from the bit of N in the coal'), q('Không có N₂ của không khí thì gần như hết nguồn.', 'Without N₂ from the air, the main source is gone.'), true],
              [q('Bằng 0 tuyệt đối', 'Exactly 0'), q('Than có phải carbon nguyên chất không?', 'Is coal pure carbon?')]
            ],
            q('Vài nhà máy đã thử cách này. Nó cũng giúp gom CO₂ dễ hơn, nhưng tách oxygen thì tốn điện.', 'Some plants have tried this. It also makes CO₂ easier to capture, but separating oxygen takes electricity.'),
            { svg: figP2, alt: q('Đốt bằng 100% O₂, hỏi lượng NO.', 'Burning in 100% O₂; how much NO?') }),
          mc('c11no-p3', 'explain',
            q('Hai bức tượng đứng cạnh nhau ngoài trời trăm năm. Tượng đá vôi mòn hết nét mặt, tượng đá granite còn rõ. Vì sao?', 'Two statues have stood side by side outdoors for a century. The limestone one has lost its face; the granite one is still sharp. Why?'),
            [
              [q('Vì đá vôi hút nước rồi nở ra', 'Because limestone soaks up water and swells'), q('Nước cất có làm mòn đá vôi nhanh thế không?', 'Would pure water wear limestone that fast?')],
              [q('Vì đá vôi là carbonate, gặp acid thì tan', 'Because limestone is a carbonate and dissolves in acid'), q('Granite chủ yếu là silicate, acid loãng không làm gì được.', 'Granite is mostly silicate, which dilute acid leaves alone.'), true],
              [q('Vì mưa chỉ rơi trúng tượng đá vôi', 'Because rain falls only on the limestone one'), q('Hai tượng đứng cạnh nhau thì mưa có chọn không?', 'Side by side, would the rain choose?')],
              [q('Vì granite nặng hơn', 'Because granite is heavier'), q('Nặng hơn thì có chống được acid không?', 'Does weight protect against acid?')]
            ],
            q('Ở nơi nhiều khói xe, người ta phủ lớp bảo vệ hoặc đưa tượng gốc vào nhà, đặt bản sao ngoài trời.', 'Where traffic is heavy, people coat statues or move the originals indoors and put copies outside.'),
            { svg: figP3, alt: q('Dưới mưa, khối đá vôi sứt mẻ, khối granite nguyên vẹn.', 'In rain a limestone block is chipped; a granite one is whole.') }),
          {
            id: 'c11no-p4', type: 'numeric', kind: 'compute',
            prompt: q('Nhà máy biến hết N của NH₃ thành N của HNO₃. Nếu không hao hụt, 34 tấn NH₃ cho bao nhiêu tấn HNO₃? (NH₃ = 17, HNO₃ = 63)', 'A factory turns all the N in NH₃ into N in HNO₃. With nothing lost, how many tonnes of HNO₃ come from 34 tonnes of NH₃? (NH₃ = 17, HNO₃ = 63)'),
            figure: { svg: figP4, alt: q('34 tấn NH₃ thành HNO₃ chưa biết.', '34 tonnes of NH₃ become an unknown amount of HNO₃.') },
            answer: 126, tolerance: 0, unit: q('tấn', 'tonnes'),
            commonErrors: [
              { value: 34, feedback: q('N giữ nguyên, nhưng nó còn mang thêm những nguyên tử nào?', 'N stays the same, but which atoms does it pick up?') },
              { value: 63, feedback: q('Đó là khi có 17 tấn NH₃.', 'That is for 17 tonnes of NH₃.') }
            ],
            wrongFeedback: q('Một phân tử NH₃ cho một phân tử HNO₃.', 'One NH₃ gives one HNO₃.'),
            hint: q('Xem 34 gấp mấy lần 17.', 'How many times 17 is 34?'),
            explain: q('Một N vào thì một N ra, nên 17 phần cho 63 phần. 34 tấn cho 126 tấn. Phần nặng thêm là oxygen của không khí.', 'One N in, one N out, so 17 parts give 63. 34 tonnes give 126. The extra weight is oxygen from the air.')
          },
          {
            id: 'c11no-p5', type: 'order', kind: 'predict',
            prompt: q('Xếp các việc theo thứ tự xảy ra ở một cái ao cạnh ruộng.', 'Put these events at a pond beside a field in the order they happen.'),
            figure: { svg: figP5, alt: q('Ruộng dốc xuống ao có tảo và cá.', 'A field slopes to a pond with algae and a fish.') },
            items: [
              { text: q('Mưa lớn rửa trôi phân', 'Heavy rain carries fertiliser off') },
              { text: q('Mặt ao xanh kín', 'The surface goes all green') },
              { text: q('Vi khuẩn sinh sôi ở đáy', 'Bacteria multiply on the bottom') },
              { text: q('Cá nổi đầu ngáp', 'Fish gasp at the surface') }
            ],
            wrongFeedback: q('Vi khuẩn chỉ đông lên khi đã có nhiều xác để ăn.', 'Bacteria multiply only once there is plenty of dead matter.'),
            hint: q('Hỏi mỗi việc: nó cần việc nào có trước?', 'Ask of each: what had to come first?'),
            explain: q('Cá không chết vì phân độc. Chúng ngạt ở cuối chuỗi, có khi vài tuần sau cơn mưa, nên người ta hay đổ lỗi nhầm.', 'The fish are not poisoned by the fertiliser. They suffocate at the end of the chain, sometimes weeks after the rain, so the wrong cause gets blamed.')
          },
          mc('c11no-p6', 'compute',
            q('3Cu + 8HNO₃ → 3Cu(NO₃)₂ + 2NO + 4H₂O. Hoà tan hết 9,6 g Cu (Cu = 64) thì được bao nhiêu lít NO? (1 mol khí chiếm 24,8 L)', '3Cu + 8HNO₃ → 3Cu(NO₃)₂ + 2NO + 4H₂O. How many litres of NO come from dissolving 9.6 g of Cu (Cu = 64)? (1 mol of gas fills 24.8 L)'),
            [
              [q('2,48 L', '2.48 L'), q('0,15 mol Cu cho 0,1 mol NO.', '0.15 mol of Cu gives 0.1 mol of NO.'), true],
              [q('3,72 L', '3.72 L'), q('Con lấy số mol NO bằng số mol Cu. Xem lại hệ số.', 'You took moles of NO equal to moles of Cu. Check the coefficients.')],
              [q('5,58 L', '5.58 L'), q('Con nhân 3 chia 2. Cu hay NO có hệ số lớn hơn?', 'You used 3 over 2. Which has the larger coefficient, Cu or NO?')],
              [q('24,8 L', '24.8 L'), q('Đó là 1 mol. Có tới 1 mol NO không?', 'That is 1 mol. Is there that much NO?')]
            ],
            q('Hệ số 3 và 2 đến từ electron: mỗi Cu cho 2, mỗi N nhận 3.', 'The 3 and 2 come from electrons: each Cu gives 2, each N takes 3.'),
            { svg: figP6, alt: q('Cu cho một quả bóng khí NO.', 'Cu gives a balloon of NO.') })
        ]
      },
      apply: {
        intro: q('Ống xả, bữa tiệc, bờ ruộng: ba chỗ con có thể thấy N đang đi đâu.', 'A tailpipe, a party, the edge of a field: three places to see where N is going.'),
        questions: [
          mc('c11no-a1', 'real-world',
            q('Ô tô đời mới có bộ xúc tác đổi NOₓ thành N₂. Vậy mà vài phút đầu sau khi nổ máy buổi sáng, xe vẫn thải nhiều NOₓ. Vì sao?', 'New cars have a catalyst that turns NOₓ into N₂. Yet for the first minutes after a morning start they still give off plenty of NOₓ. Why?'),
            [
              [q('Bộ xúc tác còn nguội nên chưa chạy được', 'The catalyst is still too cold to work'), q('Nó cần khoảng 300 °C, do chính khí xả hâm nóng.', 'It needs about 300 °C, and the exhaust itself warms it.'), true],
              [q('Buổi sáng không khí có nhiều nitrogen hơn', 'Morning air holds more nitrogen'), q('Tỉ lệ nitrogen có đổi theo giờ trong ngày không?', 'Does the share of nitrogen change with the hour?')],
              [q('Xăng để qua đêm trong bình sinh ra NOₓ', 'Petrol left overnight in the tank makes NOₓ'), q('Trong bình xăng có đủ nóng để tạo NOₓ không?', 'Is a fuel tank hot enough to make NOₓ?')],
              [q('Bộ xúc tác đã bị dùng hết', 'The catalyst has been used up'), q('Chất xúc tác có mất đi sau phản ứng không?', 'Is a catalyst consumed by the reaction?')]
            ],
            q('Vì vậy nổ máy chờ trước cổng trường là lúc xe xả bẩn nhất, ngay tầm mũi trẻ em.', 'So idling at the school gate just after starting is when a car is dirtiest, right at child height.'),
            { svg: figA1, alt: q('Ô tô với bộ xúc tác ở 20 °C.', 'A car with its catalyst at 20 °C.') }),
          mc('c11no-a2', 'connect',
            q('Tiệc đông trong phòng kín: đồ ăn ê hề, khách kéo tới mãi, cuối cùng ai cũng ngột ngạt. So với cái ao phú dưỡng, “đồ ăn” là gì?', 'A party in a closed room: heaps of food, guests keep coming, and in the end everyone is stifled. Compared with an overfed pond, what is the “food”?'),
            [
              [q('Oxygen tan trong nước', 'Oxygen dissolved in the water'), q('Đó là thứ bị thiếu, giống không khí trong phòng.', 'That is what runs short, like the air in the room.')],
              [q('Tảo và vi khuẩn', 'Algae and bacteria'), q('Chúng giống khách tới ăn hơn.', 'They are more like the guests.')],
              [q('Đàn cá', 'The fish'), q('Cá giống người đứng trong góc, bị ngạt lây.', 'Fish are like someone in the corner, stifled by the crowd.')],
              [q('Đạm và lân từ ruộng', 'Nitrogen and phosphorus from fields'), q('Bớt thứ này thì khách không kéo tới nữa.', 'Cut this and the guests stop coming.'), true]
            ],
            q('Ví dụ này gãy ở một điểm: khách có thể mở cửa ra về, còn cá thì không ra khỏi ao được.', 'The picture breaks at one point: guests can open the door and leave, but fish cannot leave the pond.'),
            { svg: figA2, alt: q('Phòng đông người và ao đầy tảo.', 'A crowded room and a pond full of algae.') }),
          {
            id: 'c11no-a3', type: 'open', kind: 'explain',
            prompt: q('Một bác nông dân chia phân đạm thành nhiều lần bón nhỏ, tránh ngày sắp mưa, và chừa dải cỏ giữa ruộng với ao. Con giải thích vì sao cá trong ao khoẻ hơn.', 'A farmer splits the fertiliser into small doses, avoids days before rain and leaves a strip of grass between field and pond. Explain why the fish do better.'),
            figure: { svg: figA3, alt: q('Ruộng, dải cỏ rồi tới ao.', 'A field, a grass strip, then a pond.') },
            points: [
              q('Bón ít một thì cây hút kịp, đất ít thừa đạm.', 'Small doses are taken up in time, leaving little spare nitrogen.'),
              q('Tránh mưa và có dải cỏ thì đạm ít trôi xuống ao.', 'Avoiding rain and keeping the grass lets less nitrogen reach the pond.'),
              q('Tảo không nở rộ nên nước còn đủ oxygen cho cá.', 'Algae do not bloom, so the water keeps enough oxygen for fish.')
            ],
            model: q('Bón ít một thì cây hút kịp nên đất ít thừa đạm. Tránh ngày mưa và có dải cỏ giữ lại thì đạm ít trôi xuống ao. Tảo không nở rộ rồi thối rữa, nên nước còn đủ oxygen cho cá. Bác cũng đỡ tốn tiền phân.', 'Small doses are taken up in time, so little nitrogen is spare. Avoiding rain and keeping the grass lets less reach the pond. Algae do not bloom and rot, so the water keeps enough oxygen for fish. The farmer saves money too.'),
            explain: q('Rễ cỏ hút phần đạm lọt ra trước khi nó tới nước. Dải cỏ vài mét đã giữ được một phần đáng kể.', 'Grass roots take up what slips out before it reaches the water. Even a few metres of grass hold back a good share.')
          }
        ],
        mission: q('Tìm một ao, mương hay hồ gần nhà. Nhìn màu nước, tảo trên mặt và mùi. Có ruộng, vườn hay cống nào đổ vào đó không?', 'Find a pond, ditch or lake near home. Look at its colour, the algae on top and the smell. Does any field, garden or drain run into it?')
      },
      review: {
        cards: [
          { id: 'c11no-r1', front: q('NOₓ trong khí xả lấy N từ đâu?', 'Where does the N in exhaust NOₓ come from?'), back: q('Từ N₂ của không khí, khi rất nóng.', 'From N₂ in the air, at great heat.') },
          { id: 'c11no-r2', front: q('NO gặp không khí thì sao?', 'What happens to NO in air?'), back: q('Thành NO₂ màu nâu đỏ, độc.', 'It becomes red-brown, toxic NO₂.') },
          { id: 'c11no-r3', front: q('Vì sao HNO₃ hoà tan được đồng?', 'Why can HNO₃ dissolve copper?'), back: q('NO₃⁻ lấy electron của đồng.', 'NO₃⁻ takes copper’s electrons.') },
          { id: 'c11no-r4', front: q('Kim loại bị thụ động nghĩa là gì?', 'What does it mean for a metal to be passive?'), back: q('Có lớp oxide kín che, acid không ăn vào được.', 'A tight oxide layer keeps the acid out.') },
          { id: 'c11no-r5', front: q('Trong ao phú dưỡng, cá chết vì đâu?', 'Why do fish die in an overfed pond?'), back: q('Vi khuẩn phân huỷ xác tảo và dùng hết oxygen.', 'Bacteria rot the dead algae and use up the oxygen.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
