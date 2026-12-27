/* Lesson: b11-exchange — Khái quát trao đổi chất và chuyển hoá năng lượng (Sinh học 11, Chương 1, Bài 1). */
/* Kiến thức chuẩn của chương trình Sinh học 11; mọi số liệu, tên người, tình huống là giả sử, tự đặt. Không chép câu chữ hay bài tập của sách.
 * Không dùng câu sinh theo tham số (hình phải vẽ theo từng tình huống). Không dùng PhET. Hình vẽ từ số liệu, test đo lại từ SVG.
 * Video: tên và link lấy từ YouTube ngày 2026-12-27, chưa ai xem hết. */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card, M = KL.widgets['b11-exchange/life-lab'].model, D = M.draw;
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
  function man(x, y, c) { return dot(x, y, 14, c || '#fcd9b6') + path('M' + x + ',' + (y + 14) + ' V' + (y + 52) + ' M' + (x - 18) + ',' + (y + 28) + ' H' + (x + 18) + ' M' + x + ',' + (y + 52) + ' L' + (x - 13) + ',' + (y + 76) + ' M' + x + ',' + (y + 52) + ' L' + (x + 13) + ',' + (y + 76), INK, 6); }
  function sun(x, y) { return path('M' + (x - 26) + ',' + y + ' H' + (x + 26) + ' M' + x + ',' + (y - 26) + ' V' + (y + 26) + ' M' + (x - 18) + ',' + (y - 18) + ' L' + (x + 18) + ',' + (y + 18) + ' M' + (x - 18) + ',' + (y + 18) + ' L' + (x + 18) + ',' + (y - 18), '#f59e0b', 4) + dot(x, y, 14, '#fde047'); }
  function leaf(x, y) { return '<path d="M' + (x - 34) + ',' + y + ' Q' + x + ',' + (y - 40) + ' ' + (x + 34) + ',' + y + ' Q' + x + ',' + (y + 40) + ' ' + (x - 34) + ',' + y + ' Z" fill="#22c55e" stroke="' + INK + '" stroke-width="3"/>' + path('M' + (x - 26) + ',' + y + ' H' + (x + 26), '#15803d', 4); }
  function bowl(x, y) { return '<path d="M' + (x - 32) + ',' + y + ' H' + (x + 32) + ' Q' + (x + 26) + ',' + (y + 34) + ' ' + x + ',' + (y + 36) + ' Q' + (x - 26) + ',' + (y + 34) + ' ' + (x - 32) + ',' + y + ' Z" fill="#38bdf8" stroke="' + INK + '" stroke-width="3"/>' + [-18, 0, 18].map(function (d) { return dot(x + d, y - 5, 8, '#fff'); }).join(''); }
  function heat(x, y) { return [0, 18, 36].map(function (d) { return path('M' + (x + d) + ',' + y + ' Q' + (x + d - 9) + ',' + (y - 13) + ' ' + (x + d) + ',' + (y - 26) + ' Q' + (x + d + 9) + ',' + (y - 39) + ' ' + (x + d) + ',' + (y - 52), '#ef4444', 5); }).join(''); }

  var figHook = card(bowl(56, 40) + bowl(56, 96) + go(104, 66, 156, 66, INK) + man(200, 26) + go(236, 66, 282, 66, '#94a3b8') + big(336, 82, '?', RED, 54), 138);

  /* learning part 1 */
  var figFlow = card(bowl(54, 54) + go(98, 62, 138, 62, INK) + '<circle cx="190" cy="62" r="42" fill="#fef3c7" stroke="' + INK + '" stroke-width="4"/>' + dot(176, 54, 11, '#fb923c') + dot(204, 72, 11, '#4ade80') + go(242, 62, 282, 62, INK) + big(338, 48, 'CO₂', INK, 27) + big(338, 92, 'H₂O', BLUE, 27), 124);
  var figBuild = card([[30, 40], [54, 64], [30, 88]].map(function (p) { return dot(p[0], p[1], 10, '#fb923c'); }).join('') + go(78, 64, 116, 64, BLUE) + tile(128, 40, 50, 48, '#4ade80') + path('M200,14 V112', '#94a3b8', 3) + tile(220, 40, 50, 48, '#4ade80') + go(282, 64, 320, 64, GREEN) + [[346, 40], [370, 64], [346, 88]].map(function (p) { return dot(p[0], p[1], 10, '#fb923c'); }).join(''), 126);
  var figPair = card(big(80, 72, 'ADP', INK, 28) + big(320, 72, 'ATP', '#c2410c', 28) + go(130, 44, 270, 44, GREEN) + go(270, 82, 130, 82, BLUE), 122);

  /* learning part 2 */
  var figEnergy = card(sun(44, 60) + go(78, 60, 108, 60, INK) + leaf(148, 60) + go(188, 60, 218, 60, INK) + big(256, 70, 'ATP', '#c2410c', 28) + go(292, 60, 318, 60, INK) + heat(336, 88), 118);
  var figHeat = card(man(90, 20) + heat(136, 86) + go(230, 60, 330, 60, RED) + go(330, 86, 230, 86, '#94a3b8') + path('M264,72 L298,100 M298,72 L264,100', RED, 7), 122);
  var figLevels = card(dot(60, 60, 26, '#fef3c7') + dot(60, 60, 8, '#a855f7') + go(98, 48, 156, 48, INK) + go(156, 76, 98, 76, INK) + man(194, 18) + go(228, 48, 284, 48, INK) + go(284, 76, 228, 76, INK) + '<rect x="300" y="14" width="78" height="94" rx="12" fill="#bbf7d0" stroke="' + INK + '" stroke-width="3"/>' + sun(338, 48), 122);

  /* learning part 3 */
  var figAuto = card(leaf(60, 62) + go(104, 62, 144, 62, GREEN) + tile(156, 38, 48, 48, '#fde68a') + path('M226,14 V110', '#94a3b8', 3) + '<path d="M262,60 Q296,18 330,60 Z" fill="#f87171" stroke="' + INK + '" stroke-width="3"/>' + tile(286, 60, 20, 42, '#fff'), 122);
  var figFeed = card(leaf(56, 62) + go(100, 62, 146, 62, INK) + '<ellipse cx="190" cy="68" rx="32" ry="22" fill="#d6d3d1" stroke="' + INK + '" stroke-width="3"/>' + path('M208,48 V24 M220,52 V28', '#d6d3d1', 9) + go(236, 62, 282, 62, INK) + man(330, 20), 122);

  /* questions */
  var figC1 = card(tile(40, 66, 170, 30, '#bfdbfe') + dot(64, 54, 14, '#fcd9b6') + tile(86, 48, 118, 22, '#93c5fd') + big(252, 40, 'z z', INK, 26) + big(320, 92, '?', RED, 54), 118);
  var figC2 = card(sun(54, 62) + go(92, 62, 140, 62, '#f59e0b') + '<circle cx="190" cy="62" r="40" fill="#bbf7d0" stroke="' + INK + '" stroke-width="4"/>' + path('M172,62 Q190,40 208,62 M208,62 Q190,84 172,62', '#15803d', 5) + go(240, 62, 288, 62, RED) + big(334, 82, '?', RED, 54), 122);
  var figP1 = card(leaf(70, 62) + tile(130, 40, 46, 44, '#fde68a') + go(192, 62, 238, 62, INK) + big(286, 72, 'ATP', '#c2410c', 28) + big(352, 80, '?', RED, 44), 122);
  var figP2 = card(bowl(54, 54) + go(98, 62, 144, 62, INK) + man(186, 20) + go(222, 62, 282, 62, INK) + path('M296,30 V96', RED, 12) + big(346, 80, '?', RED, 50), 122);
  var figP3 = card('<ellipse cx="60" cy="84" rx="20" ry="12" fill="#a8a29e" stroke="' + INK + '" stroke-width="3"/>' + path('M80,86 Q96,92 104,76', '#a8a29e', 4) + heat(42, 64) + path('M150,14 V110', '#94a3b8', 3) + '<rect x="196" y="34" width="110" height="54" rx="26" fill="#a8a29e" stroke="' + INK + '" stroke-width="3"/>' + path('M216,86 V108 M286,86 V108 M308,52 Q340,56 336,98', '#78716c', 11), 122);
  var figP4 = card(tile(40, 60, 120, 32, '#93c5fd') + dot(58, 50, 13, '#fcd9b6') + big(216, 54, '50 kg', INK, 25) + big(216, 96, '8 h', INK, 25) + go(264, 66, 304, 66, INK) + big(346, 78, 'kJ', RED, 32), 116);
  var figP5 = card(man(66, 18) + heat(98, 78) + path('M170,14 V110', '#94a3b8', 3) + sun(224, 62) + path('M278,14 V110', '#94a3b8', 3) + tile(306, 40, 56, 46, '#fde68a'), 122);
  var figP6 = card(tile(30, 34, 84, 56, '#bbf7d0') + big(72, 71, '2000', INK, 24) + go(128, 46, 176, 34, INK) + go(128, 76, 176, 90, INK) + big(230, 42, '1000', '#a16207', 25) + big(230, 100, '700', RED, 25) + big(330, 86, '?', RED, 54), 118);
  var figA1 = card('<rect x="30" y="14" width="220" height="96" rx="6" fill="#fee2e2" stroke="' + INK + '" stroke-width="4"/>' + [60, 100, 140, 180, 220].map(function (x) { return dot(x, 60, 11, '#fcd9b6') + path('M' + x + ',72 V100', '#2563eb', 9); }).join('') + go(266, 62, 312, 62, INK) + big(350, 80, '?', RED, 50), 124);
  var figA2 = card(path('M90,96 V44 Q66,10 46,74 M90,44 Q114,10 134,74 M90,44 V20', '#38bdf8', 7) + '<path d="M30,96 H150 L138,114 H42 Z" fill="#cbd5e1" stroke="' + INK + '" stroke-width="3"/>' + big(214, 76, '=', INK, 40) + man(300, 22), 126);
  var figA3 = card('<ellipse cx="80" cy="80" rx="46" ry="20" fill="#475569" stroke="' + INK + '" stroke-width="3"/>' + dot(80, 74, 7, '#22c55e') + path('M126,80 H150 V40 H168', '#f59e0b', 5) + path('M200,14 V110', '#94a3b8', 3) + '<ellipse cx="280" cy="74" rx="32" ry="22" fill="#fdba74" stroke="' + INK + '" stroke-width="3"/>' + dot(318, 50, 15, '#fdba74') + path('M262,94 V108 M298,94 V108 M250,66 Q232,50 240,34', '#c2410c', 6), 122);
  var figSummary = card(go(26, 60, 74, 60, INK) + '<circle cx="124" cy="60" r="38" fill="#fef3c7" stroke="' + INK + '" stroke-width="4"/>' + dot(112, 52, 10, '#fb923c') + dot(138, 68, 10, '#4ade80') + go(174, 60, 222, 60, INK) + path('M246,14 V106', '#94a3b8', 3) + sun(284, 60) + go(320, 60, 340, 60, INK) + heat(348, 88), 118);
  function mc(id, kind, prompt, options, explain, figure) {   // options: [text, feedback, true for the right one]
    var o = { id: id, type: 'mcq', kind: kind, prompt: prompt, options: options.map(function (x) { var r = { text: x[0], feedback: x[1] }; if (x[2]) r.correct = true; return r; }), explain: explain };
    if (figure) o.figure = figure;
    return o;
  }

  KL.registerLesson({
    id: 'b11-exchange',
    version: 1,
    minutes: 40,
    summary: q('Một cơ thể sống giống dòng nước hơn là một khối đá: chất và năng lượng luôn đi vào, đổi khác, rồi đi ra. Con xem dòng chảy ấy gồm những chặng nào.', 'A living body is more like a stream than a rock: matter and energy keep coming in, changing and going out. See the stages of that flow.'),
    terms: [q('trao đổi chất', 'exchange of matter'), q('chuyển hoá năng lượng', 'energy transformation'), q('đồng hoá, dị hoá', 'anabolism, catabolism'), q('tự dưỡng, dị dưỡng', 'autotroph, heterotroph')],
    videos: [
      { kind: 'video', lang: 'vi', source: 'VietJack THPT Official', verified: '2026-12-27', title: q('Sinh 11, Bài 1: Trao đổi chất và chuyển hoá năng lượng', 'Grade 11 biology: exchange of matter and energy (Vietnamese)'), url: 'https://www.youtube.com/watch?v=CnFCq6PDiT4' },
      { kind: 'video', lang: 'en', source: 'The Organic Chemistry Tutor', verified: '2026-12-27', title: q('Đồng hoá và dị hoá (tiếng Anh)', 'Metabolism, anabolism and catabolism'), url: 'https://www.youtube.com/watch?v=onDQ9KgDSVw' }
    ],
    steps: {
      hook: {
        scenario: q('Cộng cả cơm, thịt, rau, nước, mỗi năm con đưa vào người gần một tấn. Vậy mà sau một năm con chỉ nặng thêm vài ki-lô-gam.', 'Add up the rice, meat, vegetables and water: nearly a tonne goes into you each year. Yet after a year you weigh only a few kilograms more.'),
        prompt: q('Phần còn lại đi đâu?', 'Where does the rest go?'),
        figure: { svg: figHook, alt: q('Nhiều bát cơm đi vào một người, chưa biết đi ra thành gì.', 'Many bowls of rice go into a person; what comes out is unknown.') },
        options: [
          { text: q('Biến mất vì đã tiêu hoá hết', 'It vanishes once digested') },
          { text: q('Biến hết thành năng lượng', 'It all turns into energy') },
          { text: q('Được biến đổi rồi trả ra môi trường', 'It is changed, then returned outside') }
        ],
        answer: 2,
        reveal: q('Không nguyên tử nào biến mất. Tế bào tách thức ăn ra, dùng một ít để xây cơ thể, phần lớn trở thành CO₂, nước và chất thải. Con trả chúng ra ngoài qua hơi thở, mồ hôi, nước tiểu và phân.', 'No atom vanishes. Cells take food apart, keep a little to build the body, and turn most into CO₂, water and waste. You return these through breath, sweat, urine and faeces.')
      },
      explore: {
        intro: q('Con đoán trước, kết quả hiện sau. Mỗi câu chỉ tính lần đoán đầu.', 'Guess first, then see the result. Only the first guess of each case counts.'),
        widget: 'b11-exchange/life-lab',
        tasks: [
          { id: 'b11ex-t1', auto: true, text: q('Mở Xây hay phá. Đoán đúng ngay lần đầu ở 4 câu.', 'Open Build or break. Get 4 cases right on the first guess.') },
          { id: 'b11ex-t2', auto: true, text: q('Mở Ai tự nuôi mình. Đoán đúng ngay lần đầu ở 4 câu.', 'Open Who feeds itself. Get 4 cases right on the first guess.') },
          { id: 'b11ex-t3', auto: false, text: q('Tự trả lời rồi đánh dấu: vì sao nhai bánh chưa phải là chuyển hoá?', 'Answer for yourself, then tick: why is chewing bread not yet metabolism?') }
        ]
      },
      why: {
        blocks: [
          {
            type: 'chain',
            title: q('Dòng chảy của chất', 'The flow of matter'),
            items: [
              { svg: figFlow, alt: q('Thức ăn vào, biến đổi trong tế bào, CO₂ và H₂O ra.', 'Food in, change inside the cell, CO₂ and H₂O out.'), text: q('**Trao đổi chất** có ba chặng: lấy vào, biến đổi trong tế bào, thải ra. Thiếu chặng nào cũng không sống được.', '**Exchange of matter** has three stages: take in, change inside cells, pass out. Life fails without any one.') },
              { svg: figBuild, alt: q('Mảnh nhỏ ghép thành khối; khối tách thành mảnh nhỏ.', 'Small pieces join into a block; a block splits into pieces.'), text: q('**Đồng hoá** ghép chất nhỏ thành chất lớn, tốn năng lượng. **Dị hoá** cắt chất lớn thành chất nhỏ, giải phóng năng lượng.', '**Anabolism** joins small into large and costs energy. **Catabolism** cuts large into small and releases it.') },
              { svg: figPair, alt: q('ADP thành ATP rồi ATP thành ADP, quay vòng.', 'ADP becomes ATP and ATP becomes ADP, round and round.'), text: q('Hai bên nối nhau bằng ATP: dị hoá nạp ATP, đồng hoá tiêu ATP. Chúng luôn chạy cùng lúc.', 'ATP links the two: catabolism charges it, anabolism spends it. Both always run together.') }
            ]
          },
          { type: 'check', question: mc('b11ex-c1', 'predict',
            q('Một người ngủ say cả đêm, không ăn, không động đậy. Lúc ấy cơ thể dùng năng lượng thế nào?', 'Someone sleeps soundly all night, not eating or moving. How does the body use energy then?'),
            [
              [q('Ngừng hẳn cho tới khi thức dậy', 'It stops until they wake'), q('Tim người ấy có ngừng đập không?', 'Does the heart stop beating?')],
              [q('Vẫn dùng đều để tim đập, thở, giữ ấm', 'It keeps running heart, lungs and warmth'), q('Riêng não đã dùng khoảng một phần năm.', 'The brain alone takes about a fifth.'), true],
              [q('Dùng nhiều hơn cả lúc chạy bộ', 'It uses more than when jogging'), q('Lúc nào thở gấp và toát mồ hôi hơn?', 'When do you pant and sweat more?')],
              [q('Chỉ cất vào, không dùng ra', 'It only stores, never spends'), q('Sáng dậy con thấy đói. Vì sao?', 'You wake up hungry. Why?')]
            ],
            q('Mức dùng lúc nằm yên gọi là chuyển hoá cơ bản. Với phần lớn mọi người, nó chiếm hơn nửa năng lượng cả ngày.', 'Use at complete rest is called the basal rate. For most people it is over half of the day’s energy.'),
            { svg: figC1, alt: q('Một người đang ngủ và dấu hỏi.', 'A sleeping person and a question mark.') }) },
          {
            type: 'chain',
            title: q('Dòng chảy của năng lượng', 'The flow of energy'),
            items: [
              { svg: figEnergy, alt: q('Ánh sáng, lá, ATP, rồi nhiệt.', 'Light, leaf, ATP, then heat.'), text: q('Năng lượng qua ba chặng: lá cất ánh sáng vào đường, tế bào phân giải đường lấy ATP, rồi tiêu ATP.', 'Energy goes through three stages: leaves store light in sugar, cells break sugar for ATP, then spend ATP on work.') },
              { svg: figHeat, alt: q('Nhiệt toả ra khỏi người, không quay lại được.', 'Heat leaves the body and cannot return.'), text: q('Ở chặng nào cũng có một phần thành nhiệt. Tế bào không dùng nhiệt ấy để làm lại ATP được.', 'At every stage some turns to heat. Cells cannot use that heat to remake ATP.') },
              { svg: figLevels, alt: q('Tế bào, cơ thể, môi trường trao đổi qua lại.', 'Cell, body and surroundings exchange both ways.'), text: q('Tế bào trao đổi với cơ thể, cơ thể trao đổi với môi trường. Phổi, ruột, thận, máu nối hai mức ấy.', 'Cells exchange with the body, the body with its surroundings. Lungs, gut, kidneys and blood link the two levels.') }
            ]
          },
          { type: 'check', question: mc('b11ex-c2', 'explain',
            q('Carbon trong lá rụng quay lại nuôi cây khác. Vậy vì sao sự sống vẫn cần mặt trời chiếu mãi?', 'Carbon in fallen leaves goes on to feed other plants. So why does life still need the sun to keep shining?'),
            [
              [q('Vì mặt trời gửi thêm carbon xuống', 'Because the sun sends more carbon'), q('Ánh sáng có nguyên tử không?', 'Does light have atoms?')],
              [q('Vì lá rụng làm mất nguyên tử', 'Because fallen leaves lose atoms'), q('Lá mục đi thì nguyên tử của nó ở đâu?', 'When a leaf rots, where are its atoms?')],
              [q('Vì năng lượng đã thành nhiệt thì không gom lại được', 'Because energy lost as heat cannot be gathered again'), q('Chất đi vòng, còn năng lượng đi một chiều.', 'Matter goes in circles, energy one way.'), true],
              [q('Vì cây chỉ cần ánh sáng để có màu xanh', 'Because plants need light only to look green'), q('Để cây trong tối vài tuần thì nó chỉ mất màu thôi sao?', 'After weeks in the dark, does a plant lose only its colour?')]
            ],
            q('Nhớ một câu: chất thì quay vòng, năng lượng thì chảy qua. Câu này đúng từ một tế bào tới cả Trái Đất.', 'Keep one line: matter cycles, energy flows. It holds from one cell to the whole Earth.'),
            { svg: figC2, alt: q('Ánh sáng đi vào một vòng tuần hoàn và một thứ đi ra.', 'Light enters a cycle and something goes out.') }) },
          {
            type: 'chain',
            title: q('Hai cách kiếm sống', 'Two ways to make a living'),
            items: [
              { svg: figAuto, alt: q('Lá tự làm thức ăn; cây nấm thì không.', 'A leaf makes food; a mushroom does not.'), text: q('**Tự dưỡng**: tự làm chất hữu cơ từ CO₂. **Dị dưỡng**: phải lấy chất hữu cơ có sẵn từ sinh vật khác.', '**Autotrophs** make organic matter from CO₂. **Heterotrophs** must take it ready-made from others.') },
              { svg: figFeed, alt: q('Lá nuôi thỏ, thỏ nuôi người.', 'Leaves feed a rabbit, the rabbit feeds a person.'), text: q('Sinh vật tự dưỡng nuôi gần như mọi loài còn lại, và cây xanh còn trả oxygen cho không khí.', 'Autotrophs feed almost all other life, and green plants also return oxygen to the air.') }
            ]
          },
          { type: 'callout', kind: 'model', text: q('Vẽ ba chặng tách rời cho dễ nhìn. Trong tế bào, hàng nghìn phản ứng chạy cùng lúc và đan vào nhau.', 'Three separate stages are drawn for clarity. In a cell, thousands of reactions run and interweave at once.') }
        ]
      },
      summary: {
        figure: { svg: figSummary, alt: q('Chất đi vào, biến đổi, đi ra; ánh sáng cuối cùng thành nhiệt.', 'Matter goes in, changes, goes out; light ends as heat.') },
        keyPoints: [
          { svg: figFlow, alt: q('Lấy vào, biến đổi, thải ra.', 'Take in, change, pass out.'), text: q('Sống là luôn lấy vào, biến đổi và thải ra.', 'To live is to keep taking in, changing and passing out.') },
          { svg: figPair, alt: q('Vòng ATP.', 'The ATP loop.'), text: q('Đồng hoá và dị hoá nối nhau bằng ATP.', 'ATP links building up and breaking down.') },
          { svg: figHeat, alt: q('Nhiệt thoát ra.', 'Heat escapes.'), text: q('Chất quay vòng, năng lượng chảy một chiều.', 'Matter cycles; energy flows one way.') }
        ],
        links: [
          { lesson: 'b10-respiration', note: q('Bên trong chặng phân giải đường lấy ATP.', 'Inside the stage that breaks sugar for ATP.') },
          { lesson: 'b10-photosynthesis', note: q('Bên trong chặng cất ánh sáng vào đường.', 'Inside the stage that stores light in sugar.') }
        ]
      },
      practice: {
        questions: [
          mc('b11ex-p1', 'find-error',
            q('Bảo nói: “Cây tự làm được đường nên không cần hô hấp như động vật.” Bảo sai ở đâu?', 'Bao says: “Plants make their own sugar, so they need no respiration like animals.” What is wrong?'),
            [
              [q('Cây lấy đường từ đất chứ không tự làm', 'Plants take sugar from soil, not make it'), q('Rễ hút từ đất những gì?', 'What do roots take from soil?')],
              [q('Động vật cũng tự làm được đường từ CO₂', 'Animals make sugar from CO₂ too'), q('Nếu vậy con có cần ăn không?', 'Would you need to eat then?')],
              [q('Cây chỉ hô hấp khi bị bệnh', 'Plants respire only when ill'), q('Hạt khoẻ nảy mầm trong bình kín, khí nào vơi đi?', 'When healthy seeds sprout in a sealed jar, which gas runs down?')],
              [q('Có đường vẫn phải phân giải lấy ATP', 'It still must break sugar to get ATP'), q('Đường là kho, tế bào thì tiêu ATP.', 'Sugar is the store; cells spend ATP.'), true]
            ],
            q('Cây hô hấp cả ngày lẫn đêm, ở mọi tế bào sống. Rễ trong đất ngập nước chết vì thiếu oxygen là do vậy.', 'Plants respire day and night in every living cell. That is why roots in waterlogged soil die for lack of oxygen.'),
            { svg: figP1, alt: q('Lá, đường, rồi ATP.', 'A leaf, sugar, then ATP.') }),
          mc('b11ex-p2', 'what-if',
            q('Hai thận của một người ngừng lọc, nhưng người ấy vẫn ăn uống và thở bình thường. Sau vài ngày thì sao?', 'Someone’s kidneys stop filtering, though they eat, drink and breathe as usual. What happens in a few days?'),
            [
              [q('Khoẻ hơn vì giữ được nhiều chất', 'Stronger, for keeping more in'), q('Chất bị giữ lại có phải chất nào cũng tốt không?', 'Is everything kept in good for you?')],
              [q('Không sao, vì phổi thải thay được hết', 'Fine, since the lungs take over'), q('Urea có bay ra theo hơi thở được không?', 'Can urea leave in the breath?')],
              [q('Chất thải tích lại và đầu độc tế bào', 'Waste builds up and poisons cells'), q('Một chặng tắc thì cả dòng chảy hỏng theo.', 'Block one stage and the whole flow fails.'), true],
              [q('Cơ thể ngừng tạo ra chất thải', 'The body stops making waste'), q('Tế bào còn sống thì có ngừng phản ứng không?', 'Do living cells stop their reactions?')]
            ],
            q('Vì vậy người suy thận nặng phải lọc máu bằng máy vài lần mỗi tuần, hoặc ghép thận.', 'That is why people with kidney failure need machine dialysis several times a week, or a transplant.'),
            { svg: figP2, alt: q('Thức ăn vào người nhưng đường ra bị chặn.', 'Food goes into a person but the way out is blocked.') }),
          mc('b11ex-p3', 'explain',
            q('Mỗi ngày chuột nhắt ăn khoảng một phần bảy khối lượng thân, còn voi chỉ ăn chừng một phần hai mươi. Vì sao chuột ăn nhiều đến thế?', 'A mouse eats about a seventh of its body weight daily, an elephant only about a twentieth. Why does the mouse need so much?'),
            [
              [q('Vì chuột lười vận động hơn', 'Because mice move less'), q('Chuột nhắt có hay nằm yên không?', 'Do mice often lie still?')],
              [q('Vì thân nhỏ mất nhiệt nhanh', 'Because small bodies lose heat fast'), q('Tính trên mỗi gam, chuột có nhiều da hơn voi.', 'Gram for gram, a mouse has more skin than an elephant.'), true],
              [q('Vì chuột không tiêu hoá được gì', 'Because mice digest nothing'), q('Không tiêu hoá được thì chuột sống bằng gì?', 'Then what would mice live on?')],
              [q('Vì voi tự làm được thức ăn', 'Because elephants make their own food'), q('Voi có diệp lục không?', 'Do elephants have chlorophyll?')]
            ],
            q('Tính riêng từng con thì voi ăn nhiều hơn hẳn. Khi so sánh, phải hỏi rõ: tính trên cả con hay trên mỗi ki-lô-gam.', 'Animal for animal the elephant eats far more. When comparing, ask: per animal or per kilogram?'),
            { svg: figP3, alt: q('Chuột toả nhiều nhiệt cạnh con voi.', 'A mouse giving off much heat, beside an elephant.') }),
          {
            id: 'b11ex-p4', type: 'numeric', kind: 'compute',
            prompt: q('Khi ngủ, mỗi ki-lô-gam cơ thể dùng khoảng 4 kJ mỗi giờ. Một bạn nặng 50 kg ngủ 8 giờ. Cơ thể bạn ấy dùng bao nhiêu kJ?', 'Asleep, each kilogram of body uses about 4 kJ per hour. Someone of 50 kg sleeps 8 hours. How many kJ does the body use?'),
            figure: { svg: figP4, alt: q('Một người 50 kg ngủ 8 giờ.', 'A 50 kg person asleep for 8 hours.') },
            answer: 1600, tolerance: 0, unit: q('kJ', 'kJ'),
            commonErrors: [
              { value: 200, feedback: q('Đó là một giờ. Bạn ấy ngủ mấy giờ?', 'That is one hour. How long is the sleep?') },
              { value: 32, feedback: q('Đó là cho một ki-lô-gam. Cả người nặng bao nhiêu?', 'That is for one kilogram. How heavy is the whole person?') }
            ],
            wrongFeedback: q('Tính cho cả người trong một giờ trước.', 'First find the whole body’s use in one hour.'),
            hint: q('Có hai số phải nhân: khối lượng và thời gian.', 'Two things multiply: mass and time.'),
            explain: q('4 × 50 = 200 kJ mỗi giờ, 200 × 8 = 1600 kJ. Chừng ấy bằng năng lượng trong khoảng hai bát cơm.', '4 × 50 = 200 kJ per hour, 200 × 8 = 1600 kJ. That is about the energy in two bowls of rice.')
          },
          {
            id: 'b11ex-p5', type: 'order', kind: 'predict',
            prompt: q('Con đạp xe sau bữa cơm. Xếp đường đi của năng lượng từ đầu tới cuối.', 'You cycle after a rice meal. Put the energy’s journey in order.'),
            figure: { svg: figP5, alt: q('Người toả nhiệt, mặt trời, hạt tinh bột.', 'A person giving off heat, the sun, a store of starch.') },
            items: [
              { text: q('Ánh sáng chiếu xuống ruộng lúa', 'Light falls on a rice field') },
              { text: q('Cây cất vào tinh bột trong hạt', 'The plant stores it as starch in grain') },
              { text: q('Tế bào cơ phân giải glucose, nạp ATP', 'Muscle cells break glucose and charge ATP') },
              { text: q('Cơ co, chân đạp, người nóng lên', 'Muscles pull, legs push, you warm up') }
            ],
            wrongFeedback: q('Cơ co bằng ATP. ATP ấy phải có trước hay sau?', 'Muscles pull using ATP. Must ATP come before or after?'),
            hint: q('Hỏi ngược: cái này lấy năng lượng từ đâu?', 'Ask backwards: where did this get its energy?'),
            explain: q('Nói cho vui mà đúng: con đang đạp xe bằng ánh nắng của vài tháng trước.', 'It sounds like a joke but is true: you are cycling on sunlight from a few months ago.')
          },
          mc('b11ex-p6', 'compute',
            q('Con thỏ ăn cỏ chứa 2000 kJ. Có 1000 kJ ra theo phân và nước tiểu, 700 kJ dùng cho hô hấp. Bao nhiêu kJ được giữ lại để lớn?', 'A rabbit eats grass holding 2000 kJ. 1000 kJ leaves in faeces and urine and 700 kJ goes on respiration. How many kJ stay for growth?'),
            [
              [q('300 kJ', '300 kJ'), q('Chỉ một phần nhỏ ở lại trong thân thỏ.', 'Only a small part stays in the rabbit.'), true],
              [q('1000 kJ', '1000 kJ'), q('Thỏ có thở và chạy không?', 'Does the rabbit breathe and run?')],
              [q('1300 kJ', '1300 kJ'), q('Phần ra theo phân có nuôi được thỏ không?', 'Does what leaves in faeces feed the rabbit?')],
              [q('1700 kJ', '1700 kJ'), q('Đó là phần mất đi hay phần giữ lại?', 'Is that what is lost or what is kept?')]
            ],
            q('Vì vậy cùng một cánh đồng, trồng lúa cho người ăn thẳng nuôi được nhiều người hơn trồng cỏ nuôi bò.', 'So one field feeds more people growing rice to eat directly than growing grass for cattle.'),
            { svg: figP6, alt: q('2000 chia thành 1000, 700 và phần chưa biết.', '2000 splits into 1000, 700 and an unknown part.') })
        ]
      },
      apply: {
        intro: q('Phòng học đóng kín, đài phun nước, con robot hút bụi.', 'A shut classroom, a fountain, a robot vacuum cleaner.'),
        questions: [
          mc('b11ex-a1', 'real-world',
            q('Ba mươi bạn ngồi trong phòng đóng kín, mất điện, quạt tắt. Sau một giờ phòng nóng lên, nhiều bạn nhức đầu. Nên làm gì trước?', 'Thirty students sit in a shut room; the power fails and fans stop. After an hour it is hot and many have headaches. What comes first?'),
            [
              [q('Mở hết cửa cho nhiệt và CO₂ thoát ra', 'Open up and let heat and CO₂ out'), q('Mỗi bạn toả nhiệt gần bằng một bóng đèn sợi đốt.', 'Each person gives off about as much heat as an old light bulb.'), true],
              [q('Đóng cửa kín hơn cho hơi nóng ngoài sân khỏi vào', 'Seal the doors against the heat outside'), q('Nhiệt trong phòng đến từ ngoài sân hay từ người?', 'Does the heat come from outside or from people?')],
              [q('Cho cả lớp nhảy tại chỗ cho tỉnh', 'Have everyone jump to wake up'), q('Vận động thì tế bào thải CO₂ nhiều hơn hay ít hơn?', 'Does moving make cells give off more or less CO₂?')],
              [q('Cứ ngồi yên chờ có điện', 'Sit still until power returns'), q('Ngồi yên thì cơ thể có ngừng toả nhiệt không?', 'Does a still body stop giving off heat?')]
            ],
            q('Ba mươi người lúc ngồi yên toả chừng 3 kW, như ba cái bếp điện nhỏ. Phòng đông người luôn cần gió lưu thông.', 'Thirty people at rest give off about 3 kW, like three small electric hobs. Crowded rooms always need moving air.'),
            { svg: figA1, alt: q('Phòng kín đông học sinh.', 'A shut room full of students.') }),
          mc('b11ex-a2', 'connect',
            q('Đài phun nước trông lúc nào cũng thế, nhưng nước trong nó mỗi giây một khác. Điều này giống điều gì ở cơ thể sống?', 'A fountain always looks the same, yet its water is new each second. What about a living body is like this?'),
            [
              [q('Cây xanh cần có ánh sáng', 'Green plants need light'), q('Chuyện đài phun nước nói về hình dáng hay về ánh sáng?', 'Is the fountain about shape or about light?')],
              [q('Nấm sống trên gỗ mục', 'Fungi live on rotting wood'), q('Trong chuyện có ai ăn ai không?', 'Does anyone eat anyone in the story?')],
              [q('Tế bào có màng bao bọc', 'Cells are wrapped in membranes'), q('Đài phun nước có vỏ bọc không?', 'Does the fountain have a wrapping?')],
              [q('Dáng vẫn thế mà chất luôn thay mới', 'Same shape, ever-new matter'), q('Hồng cầu của con cũng mới lại sau khoảng bốn tháng.', 'Your red cells are renewed in about four months too.'), true]
            ],
            q('Ví dụ này gãy ở một điểm: nước qua đài vẫn là nước, còn chất qua cơ thể thì biến thành chất khác.', 'The picture breaks at one point: water leaves a fountain as water, but matter leaves a body as something else.'),
            { svg: figA2, alt: q('Đài phun nước và một người.', 'A fountain and a person.') }),
          {
            id: 'b11ex-a3', type: 'open', kind: 'explain',
            prompt: q('Em con nói: “Robot hút bụi cũng nạp năng lượng, cũng chạy, cũng nóng lên. Vậy nó cũng sống.” Con trả lời em thế nào?', 'Your little sibling says: “The robot vacuum takes in energy, moves and gets warm. So it is alive.” What do you answer?'),
            figure: { svg: figA3, alt: q('Robot hút bụi cắm sạc và một con mèo.', 'A robot vacuum charging, and a cat.') },
            points: [
              q('Giống nhau: cả hai nhận năng lượng, làm việc và toả nhiệt.', 'Alike: both take in energy, do work and give off heat.'),
              q('Khác: mèo biến thức ăn thành thịt, lông, máu của chính nó.', 'Different: a cat turns food into its own flesh, fur and blood.'),
              q('Robot không tự lớn, không tự lành, không sinh ra robot con.', 'A robot does not grow, heal itself or have young.')
            ],
            model: q('Em nói đúng một nửa: robot và mèo đều nhận năng lượng, làm việc và toả nhiệt. Nhưng mèo biến thức ăn thành thịt, lông, máu của chính nó, nên nó lớn lên, tự lành vết thương và sinh con. Robot thì không làm được những việc ấy.', 'You are half right: the robot and the cat both take in energy, do work and give off heat. But the cat turns food into its own flesh, fur and blood, so it grows, heals and has young. The robot can do none of these.'),
            explain: q('Một dấu hiệu đơn lẻ chưa đủ để gọi là sống. Người ta xét nhiều dấu hiệu cùng lúc, trong đó có chuyển hoá chất.', 'One sign alone does not make something alive. We look at several together, turning matter over being one of them.')
          }
        ],
        mission: q('Hà hơi lên gương lạnh rồi sờ thử. Nước ấy từ đâu ra? Ghi lại trong một ngày con đưa vào người những gì, trả ra những gì.', 'Breathe on a cold mirror and touch it. Where did that water come from? For one day, note what goes into you and what comes out.')
      },
      review: {
        cards: [
          { id: 'b11ex-r1', front: q('Trao đổi chất gồm những chặng nào?', 'What are the stages of exchange of matter?'), back: q('Lấy vào, biến đổi trong tế bào, thải ra.', 'Take in, change inside cells, pass out.') },
          { id: 'b11ex-r2', front: q('Đồng hoá và dị hoá khác nhau thế nào?', 'How do anabolism and catabolism differ?'), back: q('Đồng hoá ghép, tốn năng lượng; dị hoá cắt, giải phóng năng lượng.', 'Anabolism joins and costs energy; catabolism cuts and releases it.') },
          { id: 'b11ex-r3', front: q('Năng lượng trong sinh giới cuối cùng thành gì?', 'What does energy in living things end up as?'), back: q('Thành nhiệt, toả ra môi trường.', 'Heat, given off to the surroundings.') },
          { id: 'b11ex-r4', front: q('Tự dưỡng là gì?', 'What is an autotroph?'), back: q('Sinh vật tự làm chất hữu cơ từ CO₂.', 'A living thing that makes organic matter from CO₂.') },
          { id: 'b11ex-r5', front: q('Vi khuẩn trong đất tối tự dưỡng bằng cách nào?', 'How can soil bacteria feed themselves in the dark?'), back: q('Lấy năng lượng từ phản ứng oxi hoá chất vô cơ.', 'They get energy by oxidising inorganic substances.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
