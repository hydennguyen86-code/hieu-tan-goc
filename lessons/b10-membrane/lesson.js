/* Lesson: b10-membrane — Trao đổi chất qua màng tế bào (Sinh học 10, Chương 3, Bài 10–11). */
/* Kiến thức chuẩn của chương trình Sinh học 10; mọi số liệu, tên người, tình huống là giả sử, tự đặt. Không chép câu chữ hay bài tập của sách.
 * Không dùng câu sinh theo tham số (hình phải vẽ theo từng tình huống). Không dùng PhET. Hình vẽ từ số liệu, test đo lại từ SVG.
 * Video: tên và link lấy từ YouTube ngày 2026-12-27, chưa ai xem hết. */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card, M = KL.widgets['b10-membrane/door-lab'].model, D = M.draw;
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
  var cell = M.cell;
  function sheet(x, y, n, gap) { var s = '', i; for (i = 0; i < n; i++) if (gap.indexOf(i) < 0) s += dot(x + i * 20, y, 8, '#60a5fa') + dot(x + i * 20, y + 56, 8, '#60a5fa') + path('M' + (x + i * 20) + ',' + (y + 8) + ' v18 M' + (x + i * 20) + ',' + (y + 48) + ' v-18', '#ca8a04', 4); return s; }
  function door(x, y, c) { return '<rect x="' + (x - 24) + '" y="' + (y - 8) + '" width="14" height="72" rx="6" fill="' + c + '" stroke="' + INK + '" stroke-width="2"/><rect x="' + (x + 10) + '" y="' + (y - 8) + '" width="14" height="72" rx="6" fill="' + c + '" stroke="' + INK + '" stroke-width="2"/>'; }
  /** Plant cell: stiff wall, membrane of half-size k (1 = pressed on the wall). */
  function plant(x, y, k) { return '<rect x="' + (x - 52) + '" y="' + (y - 40) + '" width="104" height="80" rx="4" fill="#f0fdf4" stroke="#15803d" stroke-width="7"/><rect x="' + r1(x - 46 * k) + '" y="' + r1(y - 34 * k) + '" width="' + r1(92 * k) + '" height="' + r1(68 * k) + '" rx="' + r1(8 + 40 * (1 - k)) + '" fill="#bae6fd" stroke="#b91c1c" stroke-width="3"/>'; }
  function bag(x, c, l) { return tile(x - 36, 14, 72, 84, c) + path('M' + x + ',98 V124', INK, 4) + big(x, 64, l, INK, 21); }

  var figHook = card(bag(90, '#fff', 'H₂O') + bag(300, '#dbeafe', 'NaCl') + lab(90, 146, 'nước cất', 'pure water', RED) + lab(300, 146, 'muối 0,9%', 'salt 0.9%', GREEN), 182);

  /* learning part 1: downhill */
  var figDiff = card(tile(30, 24, 340, 86, '#eff6ff') + [[50, 40], [66, 70], [54, 96], [84, 48], [92, 84], [112, 60], [120, 96], [146, 44], [160, 80], [196, 58], [214, 92], [252, 50], [300, 84], [346, 56]].map(function (p) { return dot(p[0], p[1], 6, '#7c3aed'); }).join('') + go(110, 128, 290, 128, RED) + lab(200, 156, 'nhiều → ít', 'more → less', RED), 192);
  var figMem = card(sheet(30, 44, 18, [6, 7, 8, 12, 13, 14]) + door(170, 44, '#86efac') + go(60, 14, 60, 114, RED) + go(170, 14, 170, 114, RED) + big(80, 144, 'O₂, CO₂', RED, 22) + big(172, 144, 'Na⁺', RED, 22) + door(290, 44, '#fca5a5') + lab(306, 140, 'cửa protein', 'protein door', GREEN), 176);
  var figOsm = card(cell(200, 84, 44, 8, 2, 300, 136) + go(96, 84, 148, 84, BLUE) + go(304, 84, 252, 84, BLUE), 168);

  /* learning part 2: three baths */
  var figBaths = card(cell(70, 68, 48, 6, 1, 116, 116) + cell(200, 68, 36, 6, 4, 116, 116) + cell(330, 68, 24, 6, 10, 116, 116) + lab(70, 154, 'nhược', 'hypotonic') + lab(200, 154, 'đẳng', 'isotonic') + lab(330, 154, 'ưu', 'hypertonic'), 190);
  var figWall = card('<path d="M96,30 q30,8 44,34 l-18,4 l20,14 q-14,34 -46,38 q-34,-4 -46,-38 l18,-10 l-16,-12 q16,-26 44,-30 Z" fill="#fee2e2" stroke="#b91c1c" stroke-width="4"/>' + plant(290, 74, 1) + lab(100, 146, 'hồng cầu: vỡ', 'red cell bursts', RED) + lab(290, 146, 'lá: căng', 'leaf: firm', GREEN), 182);
  var figPlas = card(plant(96, 66, 1) + go(164, 66, 224, 66, INK) + plant(300, 66, 0.55) + lab(200, 134, 'màng rời khỏi thành', 'membrane leaves the wall', RED), 170);

  /* learning part 3: uphill and in bulk */
  function pump(c) { return sheet(30, 58, 18, [6, 7, 8, 9, 10, 11]) + '<rect x="140" y="50" width="14" height="72" rx="6" fill="' + c + '" stroke="' + INK + '" stroke-width="2"/><rect x="246" y="50" width="14" height="72" rx="6" fill="' + c + '" stroke="' + INK + '" stroke-width="2"/>' + go(178, 118, 178, 28, RED) + go(222, 28, 222, 118, BLUE); }
  var figPump = card(pump('#fca5a5') + big(104, 30, '3 Na⁺', RED, 25) + big(292, 34, '2 K⁺', BLUE, 25) + big(200, 150, '− ATP', ORANGE, 25), 166);
  var figBulk = card(path('M20,54 H130 q-10,74 40,74 q50,0 40,-74 H380', '#60a5fa', 9) + dot(170, 92, 20, GREEN) + go(170, 14, 170, 62, RED) + lab(308, 104, 'màng gói lại', 'wrapped up', '#1d4ed8'), 146);

  /* questions */
  var figC1 = card(tile(28, 24, 226, 104, '#dbeafe') + '<rect x="84" y="56" width="120" height="40" rx="8" fill="#fde68a" stroke="' + INK + '" stroke-width="3"/>' + [[60, 44], [66, 78], [58, 108], [100, 42], [150, 40], [206, 42], [240, 62], [236, 98], [110, 114], [170, 116], [214, 114]].map(function (p) { return dot(p[0], p[1], 5, '#7c3aed'); }).join('') + lab(328, 64, 'nước muối', 'salt water') + lab(324, 110, '1 giờ', '1 hour', RED), 144);
  var figC2 = card(path('M90,120 q-6,-50 -48,-58 M90,120 q2,-56 38,-50 M90,120 q8,-40 52,-14', '#65a30d', 9) + go(172, 80, 222, 80, BLUE) + path('M300,124 V30 M300,124 q-10,-60 -46,-80 M300,124 q10,-60 46,-80', '#16a34a', 9) + lab(90, 146, 'héo', 'limp') + lab(300, 146, 'tươi lại', 'crisp again', GREEN), 182);
  var figP1 = card(tile(60, 24, 280, 100, '#eff6ff') + path('M200,24 V124', '#60a5fa', 5) + [[86, 48], [120, 92], [150, 56], [176, 104], [226, 52], [254, 100], [288, 60], [318, 98]].map(function (p) { return dot(p[0], p[1], 7, '#7c3aed'); }).join(''), 140);
  var figP2 = card(sheet(30, 50, 18, [7, 8, 9, 10]) + door(200, 50, '#cbd5e1') + big(200, 34, 'ATP = 0', RED, 25) + big(110, 142, 'Na⁺ ?', RED, 26) + big(290, 142, 'K⁺ ?', BLUE, 26), 160);
  var figP3 = card(tile(40, 60, 90, 70, '#93c5fd') + path('M40,30 V130 H130 V30', INK, 4) + tile(240, 60, 90, 70, '#fecaca') + path('M240,30 V130 H330 V30', INK, 4) + S.t(85, 92, '3,5%', '3.5%', { size: 22, weight: 800, fill: INK }) + S.t(285, 92, '0,9%', '0.9%', { size: 22, weight: 800, fill: INK }) + lab(85, 156, 'nước biển', 'sea water') + lab(285, 156, 'máu', 'blood', RED), 192);
  var figP5 = card([['A', '+12%'], ['B', '−8%'], ['C', '+3%'], ['D', '−20%']].map(function (r, i) { return tile(14 + i * 95, 24, 86, 92, '#dbeafe') + big(57 + i * 95, 62, r[0], INK, 28) + big(57 + i * 95, 100, r[1], r[1][0] === '+' ? GREEN : RED, 24); }).join(''), 142);
  var figP4 = card(pump('#fca5a5') + big(98, 34, '4500 Na⁺', RED, 23) + big(292, 34, '? K⁺', BLUE, 25), 134);
  var figP6 = card(tile(60, 14, 100, 96, '#dbeafe') + path('M110,110 V134', INK, 4) + big(110, 70, '500 mL', INK, 22) + lab(280, 62, '0,9 g / 100 mL', '0.9 g / 100 mL', RED), 144);
  var figA1 = card('<path d="M60,80 q60,-54 130,0 l40,-28 v56 l-40,-28 q-70,54 -130,0 Z" fill="#94a3b8" stroke="' + INK + '" stroke-width="3"/>' + dot(90, 74, 5, INK) + [[110, 40], [140, 36], [170, 44], [100, 122], [140, 128], [180, 118], [206, 40]].map(function (p) { return dot(p[0], p[1], 5, '#fff'); }).join('') + lab(314, 76, 'cá muối', 'salted fish'), 148);
  var figA2 = card(tile(30, 30, 150, 90, '#93c5fd') + tile(220, 30, 150, 90, '#e0f2fe') + '<rect x="186" y="24" width="28" height="102" fill="#fde68a" stroke="' + INK + '" stroke-width="3"/>' + go(150, 100, 254, 100, RED) + lab(104, 60, 'nước mặn', 'salty') + lab(296, 60, 'nước ngọt', 'fresh') + lab(200, 150, 'bơm ép mạnh', 'a strong pump', RED), 186);
  var figA3 = card(path('M150,96 V60 q-6,-34 -50,-20 M150,70 q10,-34 50,-14', '#65a30d', 8) + '<rect x="20" y="96" width="260" height="60" fill="#a16207"/>' + path('M150,96 V146 M150,112 l-34,22 M150,112 l34,22', '#fef3c7', 6) + [[40, 112], [66, 140], [84, 110], [206, 112], [226, 142], [252, 116]].map(function (p) { return dot(p[0], p[1], 6, '#7c3aed'); }).join('') + lab(338, 120, 'dư phân', 'much feed', '#7c3aed'), 172);
  var figSummary = card(cell(80, 74, 40, 6, 1, 130, 110) + sheet(190, 46, 10, [4, 5, 6]) + door(290, 46, '#86efac') + go(290, 20, 290, 124, RED) + lab(80, 152, 'nước', 'water', BLUE) + lab(290, 152, 'chất tan', 'solutes', RED), 188);

  function mc(id, kind, prompt, options, explain, figure) {   // options: [text, feedback, true for the right one]
    var o = { id: id, type: 'mcq', kind: kind, prompt: prompt, options: options.map(function (x) { var r = { text: x[0], feedback: x[1] }; if (x[2]) r.correct = true; return r; }), explain: explain };
    if (figure) o.figure = figure;
    return o;
  }

  KL.registerLesson({
    id: 'b10-membrane',
    version: 1,
    minutes: 40,
    summary: q('Con đoán được nước và các chất đi vào hay ra khỏi tế bào, khi nào miễn phí, khi nào phải tốn năng lượng.', 'Predict whether water and other substances enter or leave a cell, and when it is free or costs energy.'),
    terms: [q('khuếch tán', 'diffusion'), q('thẩm thấu', 'osmosis'), q('vận chuyển chủ động', 'active transport'), q('co nguyên sinh', 'plasmolysis')],
    videos: [
      { kind: 'video', lang: 'vi', source: 'CoLearn', verified: '2026-12-27', title: q('Trao đổi chất qua màng tế bào, Sinh học 10', 'Transport across the cell membrane, grade 10 biology (Vietnamese)'), url: 'https://www.youtube.com/watch?v=EN7alXedXhQ' },
      { kind: 'video', lang: 'en', source: 'Amoeba Sisters', verified: '2026-12-27', title: q('Thẩm thấu và thế nước (tiếng Anh)', 'Osmosis and Water Potential (Updated)'), url: 'https://www.youtube.com/watch?v=L-osEc07vMs' }
    ],
    steps: {
      hook: {
        scenario: q('Bệnh nhân mất nước được truyền nước muối 0,9% vào máu. Nếu lỡ truyền nước cất, tinh khiết hơn hẳn, bệnh nhân có thể chết.', 'A patient short of water gets 0.9% salt water in a vein. If pure water, which is far cleaner, were used by mistake, the patient could die.'),
        prompt: q('Nước cất làm hại máu bằng cách nào?', 'How does pure water harm the blood?'),
        figure: { svg: figHook, alt: q('Túi nước cất gây chết; túi nước muối 0,9% cứu người.', 'A bag of pure water is deadly; a bag of 0.9% salt water saves lives.') },
        options: [
          { text: q('Nước cất có nhiều vi khuẩn', 'Pure water is full of germs') },
          { text: q('Hồng cầu phồng lên rồi vỡ', 'Red blood cells swell and burst') },
          { text: q('Nước cất làm máu đông cứng', 'Pure water sets the blood solid') }
        ],
        answer: 1,
        reveal: q('Trong hồng cầu có muối, đường, protein. Nước cất thì không có gì. Nước cứ thế tràn vào tế bào, còn các chất kia không ra được, nên hồng cầu căng phồng rồi vỡ. Nước muối 0,9% có số hạt tan ngang với máu, nên nước vào bao nhiêu thì ra bấy nhiêu.', 'Red cells hold salt, sugar and protein. Pure water holds nothing. So water floods in while the rest cannot get out, and the cells swell and burst. Salt water at 0.9% has as many dissolved particles as blood, so as much water leaves as enters.')
      },
      explore: {
        intro: q('Con đoán trước, kết quả hiện sau. Mỗi câu chỉ tính lần đoán đầu.', 'Guess first, then see the result. Only the first guess of each case counts.'),
        widget: 'b10-membrane/door-lab',
        tasks: [
          { id: 'b10me-t1', auto: true, text: q('Mở Nước đi đâu? Đoán đúng ngay lần đầu ở 4 câu.', 'Open Where does water go? Get 4 cases right on the first guess.') },
          { id: 'b10me-t2', auto: true, text: q('Mở Qua cửa nào? Đoán đúng ngay lần đầu ở 4 câu.', 'Open Which way through? Get 4 cases right on the first guess.') },
          { id: 'b10me-t3', auto: false, text: q('Tự trả lời rồi đánh dấu: vì sao tô gỏi trộn xong để lâu thì nước đọng đầy dưới đáy?', 'Answer for yourself, then tick: why does a dressed salad left standing end up in a pool of water?') }
        ]
      },
      why: {
        blocks: [
          {
            type: 'chain',
            title: q('Đi xuôi dốc', 'Going downhill'),
            items: [
              { svg: figDiff, alt: q('Các hạt dày ở bên trái, thưa ở bên phải.', 'Dots crowded on the left and sparse on the right.'), text: q('Các hạt luôn chạy lung tung, nên từ chỗ đông chúng tự tản sang chỗ thưa. Đó là **khuếch tán**, không tốn năng lượng.', 'Particles always jiggle about, so they spread from crowded places to sparse ones. That is **diffusion**, and it is free.') },
              { svg: figMem, alt: q('O₂, CO₂ lách qua lipid; Na⁺ đi qua cửa protein.', 'O₂ and CO₂ slip through the lipid; Na⁺ uses a protein door.'), text: q('O₂ và CO₂ lách thẳng qua lớp lipid. Ion và glucose sợ đuôi dầu, phải đi qua **cửa protein**.', 'O₂ and CO₂ slip straight through the lipid. Ions and glucose shun the oily tails and need a **protein door**.') },
              { svg: figOsm, alt: q('Tế bào nhiều hạt tan, nước từ ngoài đi vào.', 'A cell with much solute; water moves in from outside.'), text: q('Hạt tan không qua được thì nước đi: nước chạy về phía có nhiều hạt tan hơn. Đó là **thẩm thấu**.', 'If the solute cannot cross, water does: it moves to the side with more solute. That is **osmosis**.') }
            ]
          },
          { type: 'check', question: mc('b10me-c1', 'predict',
            q('Thả một lát khoai tây tươi vào nước muối rất mặn, để 1 giờ rồi vớt ra. Lát khoai sẽ thế nào?', 'Drop a fresh slice of potato into very salty water and take it out after 1 hour. What is it like?'),
            [
              [q('Cứng hơn và nặng hơn', 'Stiffer and heavier'), q('Bên nào nhiều hạt tan hơn, khoai hay nước muối?', 'Which side has more solute, potato or salt water?')],
              [q('Mềm oặt và nhẹ đi', 'Floppy and lighter'), q('Bên ngoài mặn hơn nên nước rời khỏi các tế bào khoai.', 'Outside is saltier, so water leaves the potato cells.'), true],
              [q('Không đổi, vì khoai đã chết', 'No change, as the potato is dead'), q('Khoai tươi còn mọc mầm được mà.', 'A fresh potato can still sprout.')],
              [q('Tan hết ra nước', 'It dissolves in the water'), q('Thành tế bào làm từ cellulose có tan trong nước không?', 'Do cellulose walls dissolve in water?')]
            ],
            q('Muối dưa cũng vậy: rắc muối một lúc là dưa ra nước và mềm.', 'Pickling works like this: sprinkle salt on cucumber and it soon gives out water and softens.'),
            { svg: figC1, alt: q('Lát khoai trong nước muối, 1 giờ.', 'A potato slice in salt water, 1 hour.') }) },
          {
            type: 'chain',
            title: q('Ba loại nước quanh tế bào', 'Three kinds of water round a cell'),
            items: [
              { svg: figBaths, alt: q('Ngoài ít hạt tan: tế bào to ra. Bằng nhau: giữ nguyên. Ngoài nhiều hơn: tế bào nhỏ lại.', 'Less solute outside: the cell grows. Equal: no change. More outside: it shrinks.'), text: q('Bên ngoài ít hạt tan hơn gọi là **nhược trương**, bằng nhau là **đẳng trương**, nhiều hơn là **ưu trương**.', 'With less solute outside the bath is **hypotonic**, with the same it is **isotonic**, with more it is **hypertonic**.') },
              { svg: figWall, alt: q('Trong nước cất, hồng cầu vỡ còn tế bào lá căng.', 'In pure water a red cell bursts while a leaf cell goes firm.'), text: q('Trong nước nhược trương, tế bào động vật có thể vỡ. Tế bào thực vật thì căng cứng, nhờ đó thân non đứng thẳng.', 'In a hypotonic bath an animal cell may burst. A plant cell goes firm, which is what keeps soft stems upright.') },
              { svg: figPlas, alt: q('Màng tế bào thực vật co lại, rời khỏi thành.', 'The membrane of a plant cell shrinks away from the wall.'), text: q('Trong nước ưu trương, tế bào thực vật mất nước, màng co lại rời khỏi thành: **co nguyên sinh**. Cây héo.', 'In a hypertonic bath a plant cell loses water and its membrane pulls off the wall: **plasmolysis**. The plant wilts.') }
            ]
          },
          { type: 'check', question: mc('b10me-c2', 'explain',
            q('Ngâm rau héo vào nước sạch, rau tươi lại chứ không nát. Nhưng thả hồng cầu vào nước sạch thì vỡ. Vì sao tế bào rau không vỡ?', 'Put limp lettuce in clean water and it goes crisp, not mushy. Yet red blood cells dropped in clean water burst. Why do the lettuce cells not burst?'),
            [
              [q('Vì nước không vào được tế bào rau', 'Because water cannot get into lettuce cells'), q('Nếu nước không vào thì sao rau tươi lại?', 'If no water got in, how did it go crisp?')],
              [q('Vì tế bào rau chứa toàn nước cất nên không chênh lệch', 'Because lettuce cells hold pure water, so there is no difference'), q('Trong rau có muối khoáng và đường không?', 'Are there minerals and sugars in lettuce?')],
              [q('Vì thành cứng đẩy ngược lại khi tế bào căng', 'Because a stiff wall pushes back as they fill'), q('Đẩy tới một mức thì nước vào thêm không nổi nữa.', 'At some point no more water can force its way in.'), true],
              [q('Vì hồng cầu có nhân còn tế bào rau thì không', 'Because red cells have a nucleus and lettuce cells have none'), q('Hồng cầu người có nhân không?', 'Do human red cells have a nucleus?')]
            ],
            q('Giống ruột xe đạp nằm trong lốp: bơm căng mà không nổ, nhờ có lốp giữ.', 'It is like an inner tube inside a tyre: pumped hard without bursting, since the tyre holds it.'),
            { svg: figC2, alt: q('Cọng rau héo, ngâm nước rồi đứng thẳng lại.', 'A limp plant that stands up again after soaking.') }) },
          {
            type: 'chain',
            title: q('Đi ngược dốc và đi cả gói', 'Going uphill, and in bulk'),
            items: [
              { svg: figPump, alt: q('Bơm đẩy 3 Na⁺ ra, kéo 2 K⁺ vào, tốn một ATP.', 'The pump sends 3 Na⁺ out and pulls 2 K⁺ in, using one ATP.'), text: q('Từ nơi ít sang nơi nhiều thì phải có bơm và ATP: **vận chuyển chủ động**. Bơm này đổi 3 Na⁺ lấy 2 K⁺.', 'To move a substance from less to more takes a pump and ATP: **active transport**. This pump swaps 3 Na⁺ for 2 K⁺.') },
              { svg: figBulk, alt: q('Màng lõm xuống ôm lấy một hạt to.', 'The membrane dips to wrap a large lump.'), text: q('Vật quá to thì màng lõm vào, ôm lấy rồi gói thành túi: **nhập bào**. Đi ngược lại là **xuất bào**.', 'For something too large, the membrane dips, wraps it and makes a bag: **endocytosis**. The reverse is **exocytosis**.') }
            ]
          },
          { type: 'callout', kind: 'myth', text: q('Muối không hút nước như nam châm. Bên nhiều muối có ít nước tự do hơn, nên nước từ bên kia tản sang.', 'Salt does not pull water like a magnet. The salty side has less free water, so water spreads over from the other side.') }
        ]
      },
      summary: {
        figure: { svg: figSummary, alt: q('Nước đi vào tế bào nhiều hạt tan; chất tan đi qua cửa.', 'Water enters a cell with more solute; solutes go through a door.') },
        keyPoints: [
          { svg: figOsm, alt: q('Nước đi vào.', 'Water moves in.'), text: q('Nước đi về phía nhiều hạt tan hơn.', 'Water moves to the side with more solute.') },
          { svg: figWall, alt: q('Vỡ và căng.', 'Burst and firm.'), text: q('Có thành thì căng, không thành thì vỡ.', 'With a wall: firm. Without: it bursts.') },
          { svg: figPump, alt: q('Bơm dùng ATP.', 'A pump that uses ATP.'), text: q('Xuôi dốc miễn phí, ngược dốc tốn ATP.', 'Downhill is free; uphill costs ATP.') }
        ],
        links: [
          { lesson: 'b10-cell', note: q('Ti thể làm ra ATP cho các máy bơm ở màng.', 'Mitochondria make the ATP that runs the pumps.') },
          { lesson: 'b10-biomolecules', note: q('Hai lớp phospholipid với đuôi sợ nước quyết định ai lách qua được.', 'The double sheet of phospholipids with oily tails decides who can slip through.') },
          { lesson: 'b7-water-nutrients', note: q('Rễ cây hút nước chính là nhờ thẩm thấu.', 'Roots take up water by osmosis.') }
        ]
      },
      practice: {
        questions: [
          mc('b10me-p1', 'find-error',
            q('Vy nói: “Khi nồng độ hai bên màng đã bằng nhau thì các phân tử đứng yên.” Vy sai ở đâu?', 'Vy says: “Once both sides of a membrane are equally concentrated, the molecules stand still.” What is wrong?'),
            [
              [q('Nồng độ hai bên không bao giờ bằng nhau được', 'The two sides can never become equal'), q('Để lâu, giọt mực trong nước có tan đều không?', 'Given time, does a drop of ink spread evenly?')],
              [q('Các phân tử chỉ dừng khi hết ATP', 'Molecules stop just when ATP runs out'), q('Khuếch tán có dùng ATP không?', 'Does diffusion use ATP?')],
              [q('Các phân tử sẽ dồn trở lại bên đầu tiên', 'The molecules crowd back to the first side'), q('Có bao giờ mực tự gom lại thành giọt không?', 'Does ink ever gather itself into a drop again?')],
              [q('Chúng vẫn chạy, số vào bằng số ra', 'They keep moving, as many in as out'), q('Nhìn từ xa thì yên, nhìn gần thì vẫn nhộn nhịp.', 'Calm from afar, busy up close.'), true]
            ],
            q('Đây là cân bằng động. Phân tử chỉ gần như đứng yên khi lạnh tới gần −273 °C.', 'This is a dynamic balance. Molecules nearly come to rest just when it is close to −273 °C.'),
            { svg: figP1, alt: q('Hai bên màng có số hạt bằng nhau.', 'Equal numbers of dots on both sides of a membrane.') }),
          mc('b10me-p2', 'what-if',
            q('Một chất độc làm tế bào thần kinh cạn ATP. Màng vẫn nguyên, các kênh vẫn hé mở. Na⁺ vốn ở ngoài nhiều hơn. Điều gì xảy ra với Na⁺?', 'A poison leaves a nerve cell with no ATP. The membrane is whole and its channels leak a little. There is normally more Na⁺ outside. What happens to Na⁺?'),
            [
              [q('Na⁺ bị đẩy ra ngoài nhanh hơn trước vì không còn gì cản', 'Na⁺ is pushed out faster, as nothing stands in its way'), q('Ai làm việc đẩy ra? Nó có ATP để chạy không?', 'What does the pushing? Has it ATP to run on?')],
              [q('Không có gì thay đổi', 'Nothing changes'), q('Kênh còn hé mà bơm thì ngừng. Chỗ nào nhiều hơn?', 'Channels leak and the pump is off. Where is there more?')],
              [q('Nó rò vào và tích dần bên trong', 'It leaks in and builds up inside'), q('Bơm ngừng tát, nước cứ rò vào thuyền.', 'The bailing has stopped, but the boat still leaks.'), true],
              [q('Na⁺ biến thành K⁺', 'Na⁺ turns into K⁺'), q('Muốn đổi nguyên tố thì phải đổi số proton.', 'Changing an element means changing its protons.')]
            ],
            q('Na⁺ tích lại kéo nước vào làm tế bào phù. Đó là một lí do não hỏng nhanh khi thiếu oxygen.', 'The extra Na⁺ draws water in and the cell swells. That is one reason a brain without oxygen fails fast.'),
            { svg: figP2, alt: q('Màng có bơm xám, ATP = 0, Na⁺ và K⁺ có dấu hỏi.', 'A membrane with a grey pump, ATP = 0, question marks for Na⁺ and K⁺.') }),
          mc('b10me-p3', 'explain',
            q('Người lạc giữa biển uống nước biển thì càng khát. Nước biển mặn 3,5%, máu khoảng 0,9%. Vì sao?', 'A person adrift at sea who drinks sea water only gets thirstier. Sea water is 3.5% salt, blood about 0.9%. Why?'),
            [
              [q('Vì nước biển lạnh làm cổ họng khô', 'Because cold sea water dries the throat'), q('Uống nước lạnh ở nhà con có khát thêm không?', 'Does cold water at home make you thirstier?')],
              [q('Vì nước bị rút khỏi tế bào ra chỗ mặn hơn', 'Because water leaves the cells for the saltier side'), q('Muốn thải hết muối ấy, thận còn phải tiêu thêm nước của cơ thể.', 'To clear that salt, the kidneys must spend yet more of the body’s water.'), true],
              [q('Vì nước biển không chứa phân tử nước', 'Because sea water has no water molecules'), q('Trong 100 g nước biển có mấy gam là muối?', 'How many grams of 100 g of sea water are salt?')],
              [q('Vì muối bịt kín các lỗ trên thành dạ dày nên nước không vào', 'Because salt plugs the holes in the stomach wall so no water gets in'), q('Món mặn con ăn hằng ngày có bịt dạ dày không?', 'Does the salty food you eat plug your stomach?')]
            ],
            q('Chim biển và cá biển uống được vì có tuyến hoặc mang chuyên bơm muối ra.', 'Sea birds and sea fish can drink it as they have glands or gills that pump salt out.'),
            { svg: figP3, alt: q('Nước biển 3,5%, máu 0,9%.', 'Sea water 3.5%, blood 0.9%.') }),
          {
            id: 'b10me-p4', type: 'numeric', kind: 'compute',
            prompt: q('Mỗi lượt, bơm đẩy 3 Na⁺ ra và kéo 2 K⁺ vào. Trong một giây, bơm đã đẩy ra 4500 Na⁺. Có bao nhiêu K⁺ đi vào?', 'On each turn the pump sends 3 Na⁺ out and pulls 2 K⁺ in. In one second it has sent out 4500 Na⁺. How many K⁺ came in?'),
            figure: { svg: figP4, alt: q('4500 Na⁺ đi ra, số K⁺ đi vào chưa biết.', '4500 Na⁺ go out; the number of K⁺ coming in is unknown.') },
            answer: 3000, tolerance: 0, unit: q('ion K⁺', 'K⁺ ions'),
            commonErrors: [
              { value: 6750, feedback: q('Số K⁺ vào nhiều hơn hay ít hơn số Na⁺ ra?', 'Do more or fewer K⁺ come in than Na⁺ go out?') },
              { value: 1500, feedback: q('Đó là số lượt bơm. Mỗi lượt kéo vào mấy K⁺?', 'That is the number of turns. How many K⁺ come in per turn?') }
            ],
            wrongFeedback: q('Tìm số lượt bơm trước, rồi nhân với số K⁺ mỗi lượt.', 'Find the number of turns first, then multiply by the K⁺ per turn.'),
            hint: q('4500 chia cho 3 là số lượt.', '4500 divided by 3 is the number of turns.'),
            explain: q('4500 : 3 = 1500 lượt; 1500 × 2 = 3000. Mỗi lượt tốn một ATP. Não con dùng phần lớn năng lượng chỉ để chạy các bơm này.', '4500 : 3 = 1500 turns; 1500 × 2 = 3000. Each turn costs one ATP. Your brain spends much of its energy just running these pumps.')
          },
          {
            id: 'b10me-p5', type: 'order', kind: 'predict',
            prompt: q('Bốn lát của cùng một củ khoai ngâm trong bốn cốc nước đường khác nhau. Hình ghi khối lượng thay đổi. Xếp các cốc từ loãng nhất tới đặc nhất.', 'Four slices of one potato soak in four different sugar solutions. The picture shows how their mass changed. Order the cups from weakest to strongest.'),
            figure: { svg: figP5, alt: q('A: +12%. B: −8%. C: +3%. D: −20%.', 'A: +12%. B: −8%. C: +3%. D: −20%.') },
            items: [
              { text: q('Cốc A', 'Cup A') },
              { text: q('Cốc C', 'Cup C') },
              { text: q('Cốc B', 'Cup B') },
              { text: q('Cốc D', 'Cup D') }
            ],
            wrongFeedback: q('Lát nào nặng thêm nhiều nhất? Nước đã vào nó từ cốc loãng hay cốc đặc?', 'Which slice gained most? Did its water come from a weak or a strong cup?'),
            hint: q('Mất nhiều nước nhất là nằm trong cốc đặc nhất.', 'The one that lost most water was in the strongest cup.'),
            explain: q('Càng loãng thì nước vào khoai càng nhiều. Nồng độ trong tế bào khoai nằm giữa cốc C và cốc B.', 'The weaker the cup, the more water enters. The strength inside the potato cells lies between cups C and B.')
          },
          mc('b10me-p6', 'compute',
            q('Nước muối sinh lí có 0,9 g muối trong mỗi 100 mL. Một túi truyền 500 mL chứa bao nhiêu gam muối?', 'Medical saline has 0.9 g of salt in every 100 mL. How many grams of salt are in a 500 mL bag?'),
            [
              [q('4,5 g', '4.5 g'), q('Năm lần 100 mL.', 'Five lots of 100 mL.'), true],
              [q('0,9 g', '0.9 g'), q('Đó là lượng trong 100 mL.', 'That is the amount in 100 mL.')],
              [q('45 g', '45 g'), q('Mặn gấp mười lần thì hồng cầu còn sống nổi không?', 'Ten times as salty: could red cells survive?')],
              [q('1,8 g', '1.8 g'), q('500 mL gấp mấy lần 100 mL?', 'How many times 100 mL is 500 mL?')]
            ],
            q('Khoảng một thìa cà phê muối. Dịch truyền phải pha vô trùng, không tự pha ở nhà.', 'About a teaspoon. Drip fluid must be made sterile, never mixed at home.'),
            { svg: figP6, alt: q('Túi 500 mL, 0,9 g mỗi 100 mL.', 'A 500 mL bag, 0.9 g per 100 mL.') })
        ]
      },
      apply: {
        intro: q('Cá khô, máy lọc nước, cây héo vì bón phân: đều là chuyện nước đi về phía nào.', 'Salted fish, a water filter, a plant wilting from fertiliser: each is about which way water goes.'),
        questions: [
          mc('b10me-a1', 'real-world',
            q('Cá ướp thật nhiều muối để ngoài trời nóng nhiều ngày mà không thối. Muối ngăn vi khuẩn bằng cách nào?', 'Fish packed in plenty of salt can stay out in the heat for days without rotting. How does the salt stop bacteria?'),
            [
              [q('Vi khuẩn bị rút hết nước nên không lớn được', 'Germs lose their water and cannot grow'), q('Bên ngoài quá mặn, nước trong vi khuẩn đi ra.', 'It is so salty outside that water leaves the germs.'), true],
              [q('Muối làm cá lạnh như để trong ngăn đá tủ lạnh', 'Salt keeps the fish as cold as a freezer'), q('Sờ vào cá muối con có thấy lạnh buốt không?', 'Is salted fish icy to the touch?')],
              [q('Muối là thuốc kháng sinh', 'Salt is an antibiotic'), q('Nếu là kháng sinh thì vài hạt đã đủ. Vì sao phải ướp thật nhiều?', 'An antibiotic works in tiny doses. Why is so much salt needed?')],
              [q('Muối đuổi hết không khí ra khỏi cá', 'Salt drives all the air out of the fish'), q('Cá phơi ngoài trời thì xung quanh là gì?', 'What surrounds a fish hung outdoors?')]
            ],
            q('Mứt và mật ong giữ được lâu cũng nhờ vậy, chỉ thay muối bằng đường.', 'Jam and honey keep for the same reason, with sugar in place of salt.'),
            { svg: figA1, alt: q('Con cá phủ đầy hạt muối.', 'A fish covered in grains of salt.') }),
          mc('b10me-a2', 'connect',
            q('Máy lọc nước RO lấy nước ngọt ra khỏi nước mặn qua một màng chỉ cho nước đi qua. Máy phải có bơm thật mạnh. Vì sao?', 'An RO filter draws fresh water out of salty water through a membrane that lets just water pass. It needs a powerful pump. Why?'),
            [
              [q('Để đun nóng nước cho muối bay hơi', 'To heat the water so the salt boils off'), q('Khi đun nước muối, thứ gì bay đi, nước hay muối?', 'When salt water boils, what leaves: water or salt?')],
              [q('Để đập vỡ các hạt muối thành nước', 'To smash the salt into water'), q('Na và Cl có thành H₂O được không?', 'Can Na and Cl become H₂O?')],
              [q('Để giữ cho màng lọc luôn sạch và không bị rách khi dùng lâu', 'To keep the filter clean and safe from tearing over long use'), q('Bơm mạnh thì màng dễ rách hơn hay khó rách hơn?', 'Does a strong pump make tearing more or less likely?')],
              [q('Để ép nước đi ngược chiều thẩm thấu', 'To force water against osmosis'), q('Tự nhiên thì nước chạy sang bên mặn. Ngược dốc thì tốn năng lượng.', 'Left alone, water runs to the salty side. Uphill costs energy.'), true]
            ],
            q('RO là viết tắt của “reverse osmosis”, thẩm thấu ngược. Nhiều nước vùng khô hạn uống nước biển lọc kiểu này.', 'RO stands for “reverse osmosis”. Many dry countries drink sea water filtered this way.'),
            { svg: figA2, alt: q('Nước mặn bị bơm ép qua màng sang bên nước ngọt.', 'Salty water is pumped through a membrane to the fresh side.') }),
          {
            id: 'b10me-a3', type: 'open', kind: 'explain',
            prompt: q('Bác nông dân bón quá nhiều phân một lúc. Đất vẫn ướt mà hôm sau cây rũ xuống. Con giải thích vì sao, và nên làm gì để cứu cây?', 'A farmer puts on far too much fertiliser at once. The soil is still wet, yet next day the plants droop. Explain why, and what would save them?'),
            figure: { svg: figA3, alt: q('Cây rũ; quanh rễ có nhiều hạt phân tan.', 'A drooping plant with much dissolved fertiliser round its roots.') },
            points: [
              q('Phân tan ra làm nước trong đất đặc hơn trong tế bào rễ.', 'Dissolved fertiliser makes the soil water stronger than the root cells.'),
              q('Nước đi từ rễ ra đất, tế bào không còn căng nên cây rũ.', 'Water goes from root to soil; cells are no longer firm, so the plant droops.'),
              q('Tưới thật nhiều nước để pha loãng và rửa bớt phân.', 'Water heavily to dilute the fertiliser and wash some away.')
            ],
            model: q('Phân tan làm nước trong đất đặc hơn trong rễ, nên nước chạy từ rễ ra đất dù đất vẫn ướt. Tế bào mất nước, hết căng, cây rũ xuống. Phải tưới nhiều nước ngay để pha loãng, và lần sau bón ít mỗi lần.', 'The dissolved fertiliser makes the soil water stronger than the roots, so water runs out of the roots though the soil is wet. Cells lose water and firmness, and the plant droops. Water heavily at once to dilute it, and next time feed little by little.'),
            explain: q('Ruộng bị nước mặn tràn vào cũng chết khô giữa nước như thế.', 'Fields flooded by salty water dry up in the midst of water in just this way.')
          }
        ],
        mission: q('Cắt hai lát dưa leo dày bằng nhau. Rắc muối lên một lát, lát kia để không. Sau 15 phút, lát nào chảy nước và mềm hơn? Thử ngâm lát mềm vào nước sạch xem có cứng lại không.', 'Cut two cucumber slices of equal thickness. Salt one and leave the other. After 15 minutes, which is wet and softer? Soak the soft one in clean water and see if it firms up.')
      },
      review: {
        cards: [
          { id: 'b10me-r1', front: q('Thẩm thấu là gì?', 'What is osmosis?'), back: q('Nước đi qua màng về phía có nhiều hạt tan hơn.', 'Water crossing a membrane to the side with more solute.') },
          { id: 'b10me-r2', front: q('Ưu trương nghĩa là gì?', 'What does hypertonic mean?'), back: q('Bên ngoài nhiều hạt tan hơn bên trong tế bào.', 'There is more solute outside than inside the cell.') },
          { id: 'b10me-r3', front: q('Chất nào lách thẳng qua lớp lipid?', 'What slips straight through the lipid?'), back: q('Chất nhỏ, không mang điện, như O₂ và CO₂.', 'Small uncharged ones such as O₂ and CO₂.') },
          { id: 'b10me-r4', front: q('Khi nào vận chuyển phải tốn ATP?', 'When does transport cost ATP?'), back: q('Khi đi ngược dốc nồng độ, hoặc khi màng phải gói cả vật to.', 'When going up the gradient, or when the membrane wraps something large.') },
          { id: 'b10me-r5', front: q('Co nguyên sinh là gì?', 'What is plasmolysis?'), back: q('Tế bào thực vật mất nước, màng rời khỏi thành.', 'A plant cell loses water and its membrane leaves the wall.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
