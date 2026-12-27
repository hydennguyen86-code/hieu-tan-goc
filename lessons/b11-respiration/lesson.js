/* Lesson: b11-respiration — Hô hấp ở thực vật và bảo quản nông sản (Sinh học 11, Chương 1, Bài 6–7). */
/* Kiến thức chuẩn của chương trình Sinh học 11; mọi số liệu, tên người, tình huống là giả sử, tự đặt. Không chép câu chữ hay bài tập của sách.
 * Không dùng câu sinh theo tham số (hình phải vẽ theo từng tình huống). Không dùng PhET. Hình vẽ từ số liệu, test đo lại từ SVG.
 * Video: tên và link lấy từ YouTube ngày 2026-12-27, chưa ai xem hết. */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card, M = KL.widgets['b11-respiration/store-lab'].model, D = M.draw;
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
  function drop(x, y) { return '<path d="M' + x + ',' + (y - 13) + ' Q' + (x + 15) + ',' + (y + 8) + ' ' + x + ',' + (y + 11) + ' Q' + (x - 15) + ',' + (y + 8) + ' ' + x + ',' + (y - 13) + ' Z" fill="#38bdf8" stroke="' + INK + '" stroke-width="2"/>'; }
  function tree(x, y) { return tile(x - 8, y + 24, 16, 52, '#a16207') + '<ellipse cx="' + x + '" cy="' + y + '" rx="44" ry="27" fill="#22c55e" stroke="' + INK + '" stroke-width="3"/>'; }
  function roots(x, y) { return path('M' + x + ',' + y + ' V' + (y + 66) + ' M' + x + ',' + (y + 18) + ' L' + (x - 24) + ',' + (y + 40) + ' M' + x + ',' + (y + 18) + ' L' + (x + 24) + ',' + (y + 40) + ' M' + x + ',' + (y + 40) + ' L' + (x - 16) + ',' + (y + 60) + ' M' + x + ',' + (y + 40) + ' L' + (x + 16) + ',' + (y + 60), '#a16207', 6); }
  function dots(list, c) { return list.map(function (p) { return dot(p[0], p[1], 8, c); }).join(''); }
  function tuber(x, y) { return '<ellipse cx="' + x + '" cy="' + y + '" rx="26" ry="19" fill="#d6a76a" stroke="' + INK + '" stroke-width="3"/>'; }
  function gate(x, y, open) { var d = open ? 22 : 11, r = open ? 13 : 10; return [-1, 1].map(function (k) { return '<ellipse cx="' + (x + k * d) + '" cy="' + y + '" rx="' + r + '" ry="36" fill="#4ade80" stroke="' + INK + '" stroke-width="3"/>'; }).join(''); }
  function sep(x) { return path('M' + x + ',14 V110', '#94a3b8', 3); }

  function moon(x, y) { return '<circle cx="' + x + '" cy="' + y + '" r="22" fill="#1e293b"/><circle cx="' + (x + 9) + '" cy="' + (y - 7) + '" r="18" fill="#f8fafc"/>'; }
  function axes(x) { return path('M' + x + ',14 V106 H' + (x + 150), INK, 4); }
  function grain(x, y) { return path('M' + x + ',' + (y + 74) + ' V' + (y + 6), '#ca8a04', 4) + dots([[x - 11, y + 8], [x + 11, y + 14], [x - 11, y + 26], [x + 11, y + 32], [x - 11, y + 44], [x, y]], '#fde047'); }

  function heat(x, y) { return [0, 18, 36].map(function (d) { return path('M' + (x + d) + ',' + y + ' Q' + (x + d - 9) + ',' + (y - 13) + ' ' + (x + d) + ',' + (y - 26) + ' Q' + (x + d + 9) + ',' + (y - 39) + ' ' + (x + d) + ',' + (y - 52), '#ef4444', 5); }).join(''); }

  function seed(x, y) { return '<ellipse cx="' + x + '" cy="' + y + '" rx="22" ry="14" fill="#d6a76a" stroke="' + INK + '" stroke-width="3"/>'; }
  function sprout(x, y) { return path('M' + x + ',' + (y - 12) + ' Q' + (x + 4) + ',' + (y - 34) + ' ' + (x + 18) + ',' + (y - 34), '#22c55e', 6) + seed(x, y); }
  function heap(x, y) { return '<path d="M' + (x - 60) + ',' + y + ' Q' + x + ',' + (y - 130) + ' ' + (x + 60) + ',' + y + ' Z" fill="#fcd34d" stroke="' + INK + '" stroke-width="3"/>'; }
  function flask(x, y, inner) { return '<rect x="' + (x - 34) + '" y="' + y + '" width="68" height="84" rx="12" fill="#e2e8f0" stroke="' + INK + '" stroke-width="3"/>' + inner; }
  function snow(x, y) { return path('M' + x + ',' + (y - 28) + ' V' + (y + 28) + ' M' + (x - 24) + ',' + (y - 14) + ' L' + (x + 24) + ',' + (y + 14) + ' M' + (x - 24) + ',' + (y + 14) + ' L' + (x + 24) + ',' + (y - 14), '#2563eb', 5); }

  var figHook = card(heap(96, 108) + heat(178, 100) + big(320, 82, '?', RED, 54), 124);

  /* learning part 1 */
  var figAll = card(leaf(50, 40) + seed(50, 90) + go(92, 62, 132, 62, INK) + big(178, 72, 'ATP', '#c2410c', 28) + go(222, 62, 256, 62, INK) + big(300, 72, 'CO₂', INK, 27) + heat(346, 88), 124);
  var figAir = card(big(48, 72, 'O₂', BLUE, 30) + go(84, 62, 122, 62, INK) + '<ellipse cx="184" cy="62" rx="50" ry="32" fill="#fdba74" stroke="' + INK + '" stroke-width="3"/>' + path('M152,62 L166,44 L178,80 L192,44 L204,80 L216,62', '#c2410c', 5) + go(246, 62, 284, 62, INK) + big(338, 72, '30 ATP', GREEN, 25), 124);
  var figNoAir = card(tile(24, 24, 130, 80, '#93c5fd') + roots(88, 30) + go(168, 62, 206, 62, INK) + big(256, 72, '2 ATP', RED, 24) + big(346, 72, 'C₂H₅OH', '#a16207', 22), 124);

  /* learning part 2 */
  var figWater = card(seed(50, 62) + drop(94, 62) + go(118, 62, 152, 62, INK) + sprout(186, 72) + sep(232) + sun(272, 62) + go(306, 62, 330, 62, INK) + seed(362, 62), 124);
  var figCold = card(snow(52, 62) + leaf(126, 62) + path('M176,70 H190 M198,70 H212', GREEN, 6) + sep(230) + sun(268, 62) + leaf(342, 62), 124);
  var figGas = card(tile(24, 16, 150, 92, '#e0f2fe') + big(64, 84, 'O₂', BLUE, 22) + big(128, 84, 'CO₂', INK, 30) + go(192, 62, 236, 62, INK) + leaf(290, 62), 124);

  /* learning part 3 */
  var figStore = card(sun(44, 62) + seed(104, 62) + tile(138, 34, 44, 60, '#fef3c7') + sep(204) + snow(248, 62) + leaf(326, 62), 124);
  var figPair = card(leaf(60, 62) + go(106, 44, 278, 44, GREEN) + go(278, 84, 106, 84, INK) + '<ellipse cx="336" cy="62" rx="44" ry="28" fill="#fdba74" stroke="' + INK + '" stroke-width="3"/>' + path('M308,62 L320,46 L332,78 L344,46 L356,78 L364,62', '#c2410c', 4), 124);

  /* questions */
  var figC1 = card(flask(70, 22, sprout(70, 78)) + flask(180, 22, seed(180, 72)) + big(320, 84, '?', RED, 54), 126);
  var figC2 = card(heap(90, 110) + drop(90, 80) + heat(172, 100) + go(232, 90, 232, 30, RED) + big(328, 84, '?', RED, 54), 126);
  var figP1 = card(tile(30, 18, 120, 90, '#f1f5f9') + leaf(90, 50) + leaf(90, 82) + big(214, 74, 'O₂', INK, 28) + path('M250,48 L278,78 M278,48 L250,78', RED, 6) + big(344, 84, '?', RED, 54), 126);
  var figP2 = card(path('M40,40 Q60,104 124,92 M56,34 Q76,86 126,78', '#eab308', 11) + snow(184, 62) + big(252, 72, '4 °C', BLUE, 26) + big(344, 84, '?', RED, 54), 126);
  var figP3 = card(tile(30, 40, 110, 66, '#93c5fd') + seed(64, 84) + seed(110, 84) + sep(172) + seed(210, 84) + seed(260, 84) + big(340, 84, '?', RED, 54), 126);
  var figP4 = card(big(64, 46, '10 °C', BLUE, 26) + big(64, 100, 'CO₂: 5', INK, 26) + go(120, 62, 176, 62, RED) + big(238, 46, '30 °C', RED, 26) + big(346, 84, '?', RED, 54), 126);
  var figP5 = card(tile(48, 30, 52, 72, '#fef3c7') + path('M54,30 Q74,14 94,30', INK, 4) + sep(136) + grain(200, 24) + sep(264) + sun(330, 62), 124);
  var figP6 = card(heap(76, 108) + big(196, 48, '100 kg', INK, 25) + big(196, 98, '90 kg', '#c2410c', 25) + sun(280, 62) + big(356, 84, '?', RED, 50), 124);
  var figA1 = card(path('M20,40 H70 V108 H180 V40 H230', INK, 5) + tile(82, 82, 26, 18, '#d6a76a') + tile(114, 82, 26, 18, '#d6a76a') + tile(146, 82, 26, 18, '#d6a76a') + big(284, 74, 'CO₂', INK, 26) + big(356, 84, '?', RED, 50), 124);
  var figA2 = card(tile(24, 30, 80, 64, '#bbf7d0') + big(64, 73, '10', INK, 30) + big(130, 72, '−', INK, 34) + tile(156, 30, 80, 64, '#fecaca') + big(196, 73, '8', INK, 30) + big(262, 72, '=', INK, 34) + big(334, 84, '?', RED, 54), 126);
  var figA3 = card(tile(24, 20, 90, 84, '#f1f5f9') + leaf(69, 48) + leaf(69, 80) + tile(138, 30, 70, 74, '#fff') + seed(173, 68) + heat(236, 90) + big(336, 84, '?', RED, 54), 126);
  var figSummary = card(leaf(48, 62) + big(118, 72, 'O₂', BLUE, 28) + go(152, 62, 192, 62, INK) + big(238, 72, 'ATP', '#c2410c', 28) + big(316, 72, 'CO₂', INK, 27), 124);
  function mc(id, kind, prompt, options, explain, figure) {   // options: [text, feedback, true for the right one]
    var o = { id: id, type: 'mcq', kind: kind, prompt: prompt, options: options.map(function (x) { var r = { text: x[0], feedback: x[1] }; if (x[2]) r.correct = true; return r; }), explain: explain };
    if (figure) o.figure = figure;
    return o;
  }

  KL.registerLesson({
    id: 'b11-respiration',
    version: 1,
    minutes: 40,
    summary: q('Hạt thóc trong bao, bó rau trong bếp, rễ dưới đất: tất cả đang hô hấp. Con học cách làm chậm hay làm mạnh việc ấy để cất nông sản và nuôi cây.', 'Grain in a sack, greens in the kitchen, roots in soil: all are respiring. Learn to slow it or boost it, to store harvests and feed plants.'),
    terms: [q('hô hấp ở thực vật', 'plant respiration'), q('lên men', 'fermentation'), q('bảo quản nông sản', 'storing harvests')],
    videos: [
      { kind: 'video', lang: 'vi', source: 'VietJack THPT Official', verified: '2026-12-27', title: q('Sinh 11, Bài 6: Hô hấp ở thực vật', 'Grade 11 biology: respiration in plants (Vietnamese)'), url: 'https://www.youtube.com/watch?v=whJe7h4wEvE' },
      { kind: 'video', lang: 'en', source: '21st Century Skills', verified: '2026-12-27', title: q('Hạt nảy mầm toả nhiệt (tiếng Anh)', 'Sprouting seeds give off heat'), url: 'https://www.youtube.com/watch?v=26i35Rf8W1c' }
    ],
    steps: {
      hook: {
        scenario: q('Thóc vừa gặt còn ẩm, chất đống trong sân. Hôm sau thò tay vào giữa đống: nóng hầm hập, dù chẳng ai nhóm lửa.', 'Freshly cut rice, still damp, is heaped in the yard. Next day you push a hand into the middle: it is hot, though nobody lit a fire.'),
        prompt: q('Hơi nóng ấy từ đâu ra?', 'Where does that heat come from?'),
        figure: { svg: figHook, alt: q('Đống thóc toả nhiệt và dấu hỏi.', 'A heap of grain giving off heat, and a question mark.') },
        options: [
          { text: q('Nắng hôm trước còn giữ lại', 'Yesterday’s sun is still inside') },
          { text: q('Các hạt cọ vào nhau', 'The grains rub together') },
          { text: q('Hạt còn sống và đang hô hấp', 'The grains are alive and respiring') }
        ],
        answer: 2,
        reveal: q('Hạt thóc không phải hòn sỏi. Bên trong có một cây con đang ngủ. Khi còn ẩm, nó đốt đường trong hạt để lấy năng lượng, và một phần thoát ra thành nhiệt.', 'A rice grain is no pebble. Inside sleeps a baby plant. While damp, it burns the grain’s sugar for energy, and part of that escapes as heat.')
      },
      explore: {
        intro: q('Con đoán trước, kết quả hiện sau. Mỗi câu chỉ tính lần đoán đầu.', 'Guess first, then see the result. Only the first guess of each case counts.'),
        widget: 'b11-respiration/store-lab',
        tasks: [
          { id: 'b11rs-t1', auto: true, text: q('Mở Cất hay đánh thức. Đoán đúng ngay lần đầu ở 4 câu.', 'Open Store or wake. Get 4 cases right on the first guess.') },
          { id: 'b11rs-t2', auto: true, text: q('Mở Trong đó có gì. Đoán đúng ngay lần đầu ở 4 câu.', 'Open What goes on inside. Get 4 cases right on the first guess.') },
          { id: 'b11rs-t3', auto: false, text: q('Tự trả lời rồi đánh dấu: vì sao rau không đem phơi khô như thóc?', 'Answer for yourself, then tick: why not dry greens like rice grain?') }
        ]
      },
      why: {
        blocks: [
          {
            type: 'chain',
            title: q('Cây cũng thở', 'Plants breathe too'),
            items: [
              { svg: figAll, alt: q('Lá và hạt tạo ATP, CO₂ và nhiệt.', 'Leaf and seed make ATP, CO₂ and heat.'), text: q('Mọi tế bào cây còn sống đều **hô hấp**, cả ngày lẫn đêm: phân giải đường, lấy ATP, thải CO₂, nước và nhiệt.', 'Every living plant cell **respires** day and night: it breaks sugar, gains ATP, and gives off CO₂, water and heat.') },
              { svg: figAir, alt: q('Oxygen vào ti thể, được khoảng 30 ATP.', 'Oxygen enters a mitochondrion, giving about 30 ATP.'), text: q('Đủ oxygen, ti thể tháo glucose tới cùng. Một phân tử cho khoảng 30 ATP.', 'With oxygen, mitochondria take glucose apart completely. One molecule gives about 30 ATP.') },
              { svg: figNoAir, alt: q('Rễ ngập nước chỉ được 2 ATP và sinh ethanol.', 'Flooded roots gain only 2 ATP and make ethanol.'), text: q('Thiếu oxygen, tế bào chuyển sang **lên men**: chỉ 2 ATP, lại sinh ethanol. Cầm cự được ít lâu rồi chết.', 'Without oxygen, cells turn to **fermentation**: just 2 ATP, plus ethanol. They hold out for a while, then die.') }
            ]
          },
          { type: 'check', question: mc('b11rs-c1', 'predict',
            q('Hai bình giữ nhiệt: một bình chứa đậu đang nảy mầm, một bình chứa đậu đã luộc rồi để nguội. Hôm sau đo nhiệt độ thì sao?', 'Two vacuum flasks: one holds sprouting beans, the other boiled beans, cooled. What do thermometers show next day?'),
            [
              [q('Bình đậu luộc ấm hơn vì từng bị đun', 'The boiled ones, as they were heated'), q('Đề nói đậu luộc đã thế nào trước khi cho vào?', 'What was done to the boiled beans first?')],
              [q('Bình đậu nảy mầm ấm hơn hẳn', 'The sprouting beans are warmer'), q('Mầm đang tiêu đường rất nhanh để lớn.', 'Sprouts burn sugar fast in order to grow.'), true],
              [q('Hai bình như nhau vì cùng là đậu', 'The same, as both are beans'), q('Hạt đã luộc còn enzyme hoạt động không?', 'Do boiled seeds still have working enzymes?')],
              [q('Cả hai lạnh hơn không khí', 'Both are colder than the air'), q('Thứ gì sẽ lấy bớt nhiệt đi?', 'What would take heat away?')]
            ],
            q('Bình đậu luộc là mẫu đối chứng: nhờ nó ta biết nhiệt đến từ sự sống, không phải từ cái bình.', 'The boiled beans are the control: they show the heat comes from life, not from the flask.'),
            { svg: figC1, alt: q('Hai bình: hạt có mầm và hạt không mầm.', 'Two flasks: seeds with and without sprouts.') }) },
          {
            type: 'chain',
            title: q('Ba núm vặn', 'Three dials'),
            items: [
              { svg: figWater, alt: q('Thêm nước thì hạt nảy mầm; phơi nắng thì hạt ngủ.', 'With water a seed sprouts; dried in the sun it sleeps.'), text: q('**Nước**: hạt càng ẩm, enzyme càng chạy mạnh. Phơi khô thì hạt gần như ngủ.', '**Water**: the damper the seed, the faster its enzymes. Dry it and it almost sleeps.') },
              { svg: figCold, alt: q('Lạnh thì chậm, ấm thì nhanh.', 'Cold is slow, warm is fast.'), text: q('**Nhiệt độ**: trong khoảng cây chịu được, ấm thêm 10 °C thì hô hấp nhanh gấp khoảng hai lần.', '**Temperature**: within what the plant can bear, 10 °C warmer makes respiration about twice as fast.') },
              { svg: figGas, alt: q('Ít O₂, nhiều CO₂ quanh lá.', 'Little O₂ and much CO₂ around a leaf.'), text: q('**Khí**: bớt O₂, thêm CO₂ thì hô hấp chậm lại. Nhưng hết sạch O₂ thì tế bào lên men.', '**Gases**: less O₂ and more CO₂ slow it down. But with no O₂ at all, cells ferment.') }
            ]
          },
          { type: 'check', question: mc('b11rs-c2', 'explain',
            q('Đống thóc ẩm đã nóng thì mỗi ngày lại nóng nhanh hơn, rồi mốc. Vì sao nó không tự nguội?', 'Once a damp heap of grain is warm, it heats faster every day and then moulds. Why does it not cool by itself?'),
            [
              [q('Vì nắng ngoài sân mỗi ngày một gắt', 'Because the sun outside grows fiercer'), q('Đống thóc để trong kho kín thì sao?', 'What about a heap inside a closed barn?')],
              [q('Vì hạt thóc càng ngày càng to ra', 'Because the grains keep swelling up'), q('Hạt to lên có sinh ra nhiệt không?', 'Would swelling make heat?')],
              [q('Vì nóng và ẩm lại đẩy hô hấp mạnh hơn', 'Because heat and damp drive it still faster'), q('Hô hấp sinh cả nhiệt lẫn nước, tự thúc chính nó.', 'Respiration makes heat and water, spurring itself on.'), true],
              [q('Vì mốc hút hơi lạnh trong không khí', 'Because mould soaks up cold from the air'), q('Mốc sống nhờ thứ gì trong hạt?', 'What in the grain feeds the mould?')]
            ],
            q('Đây là vòng tự khuếch đại. Phải cắt sớm: phơi khô ngay sau gặt, hoặc trải mỏng và đảo luôn tay.', 'This is a self-boosting loop. Break it early: dry right after harvest, or spread thin and keep turning.'),
            { svg: figC2, alt: q('Đống thóc ẩm, nhiệt đi lên.', 'A damp heap, heat rising.') }) },
          {
            type: 'chain',
            title: q('Cất và cân bằng', 'Storing and balancing'),
            items: [
              { svg: figStore, alt: q('Hạt thì phơi và đóng bao; lá thì để lạnh.', 'Seeds are dried and bagged; leaves are chilled.'), text: q('Cất hạt: phơi khô, để nơi kín. Cất rau quả: để mát và ẩm, vì mất nước là héo. Mỗi thứ một cách.', 'Store seeds dry and sealed. Store greens and fruit cool and moist, since losing water wilts them. No one way suits all.') },
              { svg: figPair, alt: q('Lá và ti thể trao đổi qua lại.', 'Leaf and mitochondrion exchange both ways.'), text: q('Quang hợp làm ra đường và O₂; hô hấp dùng chúng, trả lại CO₂ và nước. Cây lớn khi phần làm ra nhiều hơn.', 'Photosynthesis makes sugar and O₂; respiration uses them, returning CO₂ and water. A plant grows when it makes more.') }
            ]
          },
          { type: 'callout', kind: 'model', text: q('“Khoảng 30 ATP” là số ước lượng. Sách khác nhau ghi 30, 32 hay 38, vì cách đếm khác nhau và một phần bị hao dọc đường.', '“About 30 ATP” is an estimate. Books say 30, 32 or 38, as they count differently and some is lost on the way.') }
        ]
      },
      summary: {
        figure: { svg: figSummary, alt: q('Lá dùng O₂, tạo ATP và CO₂.', 'A leaf uses O₂ and makes ATP and CO₂.') },
        keyPoints: [
          { svg: figAll, alt: q('Tế bào sống nào cũng hô hấp.', 'All living cells respire.'), text: q('Lá, rễ, hạt còn sống đều hô hấp, cả ngày lẫn đêm.', 'Living leaves, roots and seeds all respire, day and night.') },
          { svg: figNoAir, alt: q('Rễ ngập nước.', 'Flooded roots.'), text: q('Thiếu oxygen thì lên men, ATP rất ít.', 'Without oxygen cells ferment, with very little ATP.') },
          { svg: figStore, alt: q('Hai cách cất.', 'Two ways to store.'), text: q('Cất nông sản là làm hô hấp chậm lại, không giết nó.', 'Storing a harvest means slowing respiration, not killing it.') }
        ],
        links: [
          { lesson: 'b11-photosynthesis', note: q('Phần dư sau hô hấp mới thành hạt, củ.', 'What respiration leaves becomes grain and tubers.') },
          { lesson: 'b10-respiration', note: q('Ba chặng tháo glucose trong tế bào.', 'Three stages of taking glucose apart in a cell.') }
        ]
      },
      practice: {
        questions: [
          mc('b11rs-p1', 'find-error',
            q('Minh nói: “Ít oxygen giữ rau lâu hơn. Vậy cứ hút sạch không khí trong túi là tốt nhất.” Minh sai ở đâu?', 'Minh says: “Less oxygen keeps greens longer, so sucking all the air out of the bag is best.” What is wrong?'),
            [
              [q('Rau hái rồi là chết, bọc sao cũng được', 'Picked greens are dead, so any wrap will do'), q('Cành rau cắm vào nước có ra rễ được không?', 'Can a cut stem grow roots in water?')],
              [q('Oxygen không dính gì tới rau hỏng', 'Oxygen has nothing to do with spoiling'), q('Vậy vì sao người ta bơm nitrogen vào kho táo?', 'Then why do apple stores pump in nitrogen?')],
              [q('Rau chỉ hỏng khi bị ánh sáng chiếu vào', 'Greens only spoil when light hits them'), q('Rau để trong tủ kín tối có hỏng không?', 'Do greens spoil in a dark cupboard?')],
              [q('Hết sạch oxygen thì rau lên men, úng', 'With none left, greens ferment and rot'), q('Cần ít oxygen, không phải không có.', 'They need a little oxygen, not none.'), true]
            ],
            q('Vì vậy túi đựng rau trong siêu thị có lỗ nhỏ, và kho táo giữ lại chừng vài phần trăm oxygen.', 'So supermarket salad bags have tiny holes, and apple stores keep a few percent of oxygen.'),
            { svg: figP1, alt: q('Túi rau không còn O₂.', 'A bag of greens with no O₂.') }),
          mc('b11rs-p2', 'what-if',
            q('Chuối xanh là quả xứ nóng. Để trong tủ lạnh 4 °C nhiều ngày thì sao?', 'Green bananas come from hot lands. What happens after many days in a fridge at 4 °C?'),
            [
              [q('Chín nhanh hơn để ngoài bàn', 'They ripen faster than on a table'), q('Lạnh làm enzyme nhanh lên hay chậm đi?', 'Does cold speed enzymes or slow them?')],
              [q('Mọc mầm từ cuống quả', 'They sprout from the stalk'), q('Mầm chuối mọc từ quả hay từ gốc?', 'Do banana shoots come from fruit or base?')],
              [q('Vỏ thâm và khó chín', 'Skins blacken and ripening stalls'), q('Lạnh quá làm hỏng màng tế bào của quả xứ nóng.', 'Too much cold damages the membranes of tropical fruit.'), true],
              [q('Càng để càng tươi, không giới hạn', 'They stay fresh without limit'), q('Lạnh có làm hô hấp dừng hẳn không?', 'Does cold stop respiration entirely?')]
            ],
            q('Mỗi loại có nhiệt độ riêng: cải bắp gần 0 °C, chuối xanh khoảng 13 °C. Lạnh hơn chưa chắc đã tốt hơn.', 'Each has its own temperature: cabbage near 0 °C, green bananas about 13 °C. Colder is not always better.'),
            { svg: figP2, alt: q('Quả chuối, bông tuyết, 4 °C.', 'A banana, a snowflake, 4 °C.') }),
          mc('b11rs-p3', 'explain',
            q('Ngâm thóc giống qua đêm cho no nước rồi phải vớt ra ủ, không ngâm luôn tới khi nảy mầm. Vì sao?', 'Seed rice is soaked overnight, then lifted out to sprout, not left under water. Why?'),
            [
              [q('Vì nước làm hạt đổi sang giống khác', 'Because water changes the variety'), q('Nước có sửa được gene của hạt không?', 'Can water rewrite a seed’s genes?')],
              [q('Vì mầm cần oxygen để có đủ ATP', 'Because sprouts need oxygen for ATP'), q('Lớn nhanh thì tốn ATP, lên men không đủ nuôi.', 'Fast growth costs ATP that fermentation cannot supply.'), true],
              [q('Vì hạt chỉ cần nước đúng một lần trong đời', 'Because a seed needs water only once in its life'), q('Mạ non có cần nước nữa không?', 'Do young seedlings need water?')],
              [q('Vì trong nước quá tối, hạt không quang hợp', 'Because water is too dark for photosynthesis'), q('Hạt chưa có lá thì quang hợp bằng gì?', 'With no leaves yet, what would photosynthesise?')]
            ],
            q('Người trồng giá cũng vậy: tưới rồi để ráo, ngày vài lần. Giá ngâm nước sẽ thối và có mùi rượu.', 'Bean sprout growers do the same: water, then drain, several times daily. Drowned sprouts rot and smell of alcohol.'),
            { svg: figP3, alt: q('Hạt ngâm nước và hạt để ráo.', 'Soaked seeds and drained seeds.') }),
          {
            id: 'b11rs-p4', type: 'numeric', kind: 'compute',
            prompt: q('Ở 10 °C, một bó rau nhả 5 mg CO₂ mỗi giờ. Cứ ấm thêm 10 °C thì tốc độ gấp đôi. Ở 30 °C nó nhả mấy mg mỗi giờ?', 'At 10 °C a bunch of greens gives off 5 mg of CO₂ an hour. Each extra 10 °C doubles the rate. How many mg an hour at 30 °C?'),
            figure: { svg: figP4, alt: q('10 °C nhả 5 mg; 30 °C chưa biết.', '5 mg at 10 °C; unknown at 30 °C.') },
            answer: 20, tolerance: 0, unit: q('mg', 'mg'),
            commonErrors: [
              { value: 10, feedback: q('Đó mới là ở 20 °C. Còn một bước nữa.', 'That is at 20 °C. One more step.') },
              { value: 15, feedback: q('Con đang cộng thêm 5 mỗi lần. Đề nói gấp đôi.', 'You are adding 5 each time. The question says doubles.') }
            ],
            wrongFeedback: q('Từ 10 lên 30 là mấy bước 10 °C?', 'From 10 to 30 is how many steps of 10 °C?'),
            hint: q('Mỗi bước nhân 2, không phải cộng.', 'Each step multiplies by 2, not adds.'),
            explain: q('5 × 2 × 2 = 20 mg. Vậy để rau trên bếp nóng, nó tiêu đường nhanh gấp 4 lần so với trong tủ mát.', '5 × 2 × 2 = 20 mg. So greens left in a hot kitchen burn sugar 4 times as fast as in a cooler.')
          },
          {
            id: 'b11rs-p5', type: 'order', kind: 'predict',
            prompt: q('Nhà nông cất thóc ăn cả năm. Xếp các bước.', 'A farmer stores rice grain for the year. Put the steps in order.'),
            figure: { svg: figP5, alt: q('Bao thóc, bông lúa, mặt trời.', 'A sack, a rice ear, the sun.') },
            items: [
              { text: q('Gặt về, tuốt lấy hạt', 'Harvest and thresh the grain') },
              { text: q('Phơi tới khi cắn thấy giòn', 'Dry until a grain snaps when bitten') },
              { text: q('Để nguội hẳn, sàng sạch rác', 'Let it cool fully and sieve it clean') },
              { text: q('Đóng bao kín, kê cao khỏi nền', 'Seal in sacks, raised off the floor') }
            ],
            wrongFeedback: q('Đóng bao lúc thóc còn nóng thì hơi nước đọng ở đâu?', 'If you bag hot grain, where does the vapour settle?'),
            hint: q('Mục đích là ít nước nhất trước khi đóng kín.', 'The aim is the least water before sealing.'),
            explain: q('Đóng bao khi còn nóng, hơi nước đọng lại làm hạt ẩm. Kê cao để thóc không hút ẩm từ nền nhà.', 'Bag it hot and vapour condenses, wetting the grain. Raising it stops it drawing damp from the floor.')
          },
          mc('b11rs-p6', 'compute',
            q('100 kg thóc tươi chứa 20% nước. Phơi xong còn 90 kg, phần mất đi toàn là nước. Trong thóc còn bao nhiêu ki-lô-gam nước?', '100 kg of fresh grain is 20% water. After drying it weighs 90 kg, and only water was lost. How many kilograms of water remain?'),
            [
              [q('10 kg', '10 kg'), q('Phần khô 80 kg vẫn nguyên.', 'The dry part, 80 kg, is untouched.'), true],
              [q('18 kg', '18 kg'), q('Phơi xong thì nước còn là 20% nữa không?', 'After drying, is it still 20% water?')],
              [q('20 kg', '20 kg'), q('Đó là trước hay sau khi phơi?', 'Is that before or after drying?')],
              [q('80 kg', '80 kg'), q('Đó là nước hay chất khô?', 'Is that water or dry matter?')]
            ],
            q('20 − 10 = 10 kg, tức khoảng 11% của 90 kg. Dưới chừng 13% thì thóc cất được lâu.', '20 − 10 = 10 kg, about 11% of 90 kg. Below roughly 13%, rice grain stores well.'),
            { svg: figP6, alt: q('100 kg thóc phơi còn 90 kg.', '100 kg of grain dries to 90 kg.') })
        ]
      },
      apply: {
        intro: q('Hầm khoai đóng kín, tiền lương của nhà, túi rau trong bếp.', 'A sealed potato cellar, the family budget, a bag of greens in the kitchen.'),
        questions: [
          mc('b11rs-a1', 'real-world',
            q('Hầm chứa đầy khoai đóng cửa mấy tuần. Bác chủ định xuống lấy khoai. Nên làm gì trước?', 'A cellar full of potatoes has been shut for weeks. The owner is about to go down. What should come first?'),
            [
              [q('Mở cửa, quạt gió thật lâu, có người canh', 'Open it, fan it long, have someone watch'), q('Khoai đã lấy oxygen và thải CO₂ suốt mấy tuần.', 'The potatoes have used oxygen and given off CO₂ for weeks.'), true],
              [q('Nín thở, chạy xuống lấy thật nhanh rồi lên', 'Hold your breath, dash down and back up'), q('Nếu vấp ngã dưới đó thì sao?', 'What if you trip down there?')],
              [q('Cử một người xuống thử xem có sao không', 'Send one person down to test it'), q('Người ấy ngất thì ai xuống cứu, bằng cách nào?', 'If they faint, who goes down, and how?')],
              [q('Mang theo quạt giấy, vừa đi vừa quạt', 'Take a paper fan and wave it as you go'), q('Quạt ấy có đem thêm oxygen từ trên xuống không?', 'Does that bring any fresh oxygen down?')]
            ],
            q('CO₂ nặng hơn không khí nên đọng ở đáy hầm, giếng, silo. Thấy người ngất dưới đó, đừng nhảy theo: gọi 114.', 'CO₂ is heavier than air and pools in cellars, wells and silos. If someone faints down there, do not follow: call 114.'),
            { svg: figA1, alt: q('Hầm khoai và CO₂.', 'A potato cellar and CO₂.') }),
          mc('b11rs-a2', 'connect',
            q('Một nhà kiếm 10 triệu mỗi tháng, tiêu 8 triệu, để dành được phần còn lại. Chuyện này giống chuyện gì ở cây?', 'A family earns 10 million a month, spends 8 million and saves the rest. What in a plant is like this?'),
            [
              [q('Hạt khô ngủ yên trong bao', 'Dry seeds sleep in a sack'), q('Hạt ngủ có kiếm thêm được gì không?', 'Does a sleeping seed earn anything?')],
              [q('Rễ ngập nước thì lên men', 'Flooded roots ferment'), q('Câu chuyện có ai bị thiếu oxygen không?', 'Is anyone short of oxygen in the story?')],
              [q('Chuối thâm vỏ vì quá lạnh', 'Bananas blacken from cold'), q('Trong chuyện có gì bị hỏng không?', 'Does anything get damaged in the story?')],
              [q('Đường dư mới làm cây lớn', 'Only spare sugar builds growth'), q('Quang hợp là lương, hô hấp là tiền tiêu.', 'Photosynthesis is the wage, respiration the spending.'), true]
            ],
            q('Ví dụ này gãy ở một điểm: nhà có thể bớt tiêu tới gần 0, còn cây ngừng hô hấp là chết.', 'The picture breaks at one point: a family can cut spending near 0, but a plant that stops respiring dies.'),
            { svg: figA2, alt: q('10 trừ 8 bằng dấu hỏi.', '10 minus 8 equals a question mark.') }),
          {
            id: 'b11rs-a3', type: 'open', kind: 'explain',
            prompt: q('Nhà mua rau muống và gạo. Cả hai được cột kín trong túi nylon, để cạnh bếp nóng. Con khuyên cất lại thế nào, và vì sao?', 'The family bought greens and rice. Both are tied tight in plastic beside the hot stove. How would you store them instead, and why?'),
            figure: { svg: figA3, alt: q('Túi rau và túi gạo cạnh hơi nóng.', 'A bag of greens and a bag of rice near heat.') },
            points: [
              q('Nóng làm rau hô hấp mạnh; túi kín hết oxygen nên rau úng.', 'Heat speeds respiration; a sealed bag runs out of oxygen, so greens rot.'),
              q('Rau: ngăn mát, túi có lỗ, giữ hơi ẩm.', 'Greens: in the fridge, in a bag with holes, kept moist.'),
              q('Gạo: hộp kín, nơi khô và mát, xa bếp.', 'Rice: in a sealed box, dry and cool, away from the stove.')
            ],
            model: q('Cạnh bếp nóng, rau hô hấp mạnh, túi kín nhanh hết oxygen nên rau lên men và úng. Rau nên để ngăn mát trong túi có lỗ cho ẩm mà vẫn thoáng. Gạo thì cần khô: để hộp kín, nơi mát, xa bếp, tránh ẩm mốc và mọt.', 'By the hot stove greens respire fast and the sealed bag soon runs out of oxygen, so they ferment and rot. Keep greens in the fridge in a bag with holes, moist yet airy. Rice must stay dry: a sealed box, somewhere cool, away from the stove, safe from mould and weevils.'),
            explain: q('Gạo bị mốc thì bỏ, đừng vo kỹ rồi nấu. Độc tố của nấm mốc không mất khi đun sôi.', 'Throw mouldy rice away; do not wash and cook it. Mould toxins survive boiling.')
          }
        ],
        mission: q('Chia đậu xanh đã ngâm vào hai chén: một chén ngập nước, một chén lót khăn ẩm. Hai ngày sau, xem chén nào ra mầm và ngửi thử mùi. Đổ bỏ chén có mùi.', 'Split soaked mung beans into two bowls: one under water, one on a damp cloth. After two days see which sprouts and smell each. Throw away the smelly one.')
      },
      review: {
        cards: [
          { id: 'b11rs-r1', front: q('Cây hô hấp vào lúc nào?', 'When do plants respire?'), back: q('Cả ngày lẫn đêm, ở mọi tế bào sống.', 'Day and night, in every living cell.') },
          { id: 'b11rs-r2', front: q('Vì sao đống thóc ẩm nóng lên?', 'Why does a damp heap of grain heat up?'), back: q('Hạt hô hấp mạnh, toả nhiệt và nước, lại càng mạnh thêm.', 'Grains respire hard, giving heat and water that speed it further.') },
          { id: 'b11rs-r3', front: q('Ba thứ nào chỉnh tốc độ hô hấp?', 'Which three things set the rate of respiration?'), back: q('Nước, nhiệt độ, và khí O₂, CO₂.', 'Water, temperature, and the gases O₂ and CO₂.') },
          { id: 'b11rs-r4', front: q('Cất hạt và cất rau khác nhau thế nào?', 'How does storing seeds differ from storing greens?'), back: q('Hạt cần khô; rau cần mát và ẩm.', 'Seeds need to be dry; greens cool and moist.') },
          { id: 'b11rs-r5', front: q('Vì sao rễ ngập lâu thì chết?', 'Why do roots die in a long flood?'), back: q('Thiếu oxygen, lên men cho quá ít ATP và sinh ethanol.', 'Without oxygen, fermenting gives too little ATP and makes ethanol.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
