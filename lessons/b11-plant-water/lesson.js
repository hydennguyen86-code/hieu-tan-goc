/* Lesson: b11-plant-water — Trao đổi nước và khoáng ở thực vật (Sinh học 11, Chương 1, Bài 2–3). */
/* Kiến thức chuẩn của chương trình Sinh học 11; mọi số liệu, tên người, tình huống là giả sử, tự đặt. Không chép câu chữ hay bài tập của sách.
 * Không dùng câu sinh theo tham số (hình phải vẽ theo từng tình huống). Không dùng PhET. Hình vẽ từ số liệu, test đo lại từ SVG.
 * Video: tên và link lấy từ YouTube ngày 2026-12-27, chưa ai xem hết. */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card, M = KL.widgets['b11-plant-water/road-lab'].model, D = M.draw;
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

  var figHook = card(tree(80, 36) + drop(130, 96) + sun(220, 60) + big(330, 82, '?', RED, 54), 130);

  /* learning part 1 */
  var figOsmosis = card(tile(24, 20, 130, 84, '#d6b48a') + dots([[60, 48], [112, 78]], '#a855f7') + go(166, 62, 222, 62, BLUE) + tile(236, 20, 136, 84, '#bbf7d0') + dots([[260, 44], [290, 60], [320, 40], [350, 62], [262, 82], [310, 86], [340, 88]], '#a855f7'), 124);
  var figIon = card(dots([[28, 40], [48, 62], [28, 84]], '#a855f7') + go(68, 62, 112, 62, '#94a3b8') + dots([[134, 62]], '#a855f7') + sep(170) + dots([[200, 74]], '#a855f7') + go(220, 74, 306, 74, '#c2410c') + big(262, 48, 'ATP', '#c2410c', 26) + dots([[332, 52], [352, 74], [332, 96]], '#a855f7'), 122);
  var figRing = card(go(40, 64, 138, 64, BLUE) + '<circle cx="200" cy="64" r="50" fill="#fef3c7" stroke="' + INK + '" stroke-width="3"/><circle cx="200" cy="64" r="30" fill="#fff" stroke="#dc2626" stroke-width="7"/>' + dot(200, 64, 13, '#38bdf8') + go(262, 64, 350, 64, BLUE), 128);

  /* learning part 2 */
  var figPull = card(tile(160, 14, 34, 104, '#fde68a') + drop(177, 98) + drop(177, 68) + drop(177, 38) + go(120, 108, 120, 34, BLUE) + leaf(240, 42) + go(284, 42, 344, 42, '#94a3b8'), 132);
  var figGrip = card(big(66, 72, 'H₂O', BLUE, 28) + path('M108,62 H156', '#94a3b8', 6) + big(200, 72, 'H₂O', BLUE, 28) + path('M244,62 H292', '#94a3b8', 6) + big(334, 72, 'H₂O', BLUE, 28), 122);
  var figPhloem = card(leaf(50, 62) + go(92, 62, 128, 62, '#ca8a04') + tuber(164, 62) + sep(204) + tuber(244, 62) + go(278, 62, 314, 62, '#ca8a04') + leaf(356, 62), 122);

  /* learning part 3 */
  var figGate = card(gate(90, 62, true) + big(166, 72, 'K⁺', '#7c3aed', 28) + sep(204) + gate(296, 62, false), 124);
  var figNitro = card(big(44, 48, 'N₂', RED, 28) + path('M88,28 L110,50 M110,28 L88,50', RED, 6) + big(62, 104, 'NO₃⁻', INK, 27) + big(162, 104, 'NH₄⁺', INK, 27) + go(218, 90, 262, 72, GREEN) + leaf(316, 62), 122);

  /* questions */
  var figC1 = card(tile(24, 30, 150, 78, '#93c5fd') + roots(99, 34) + big(228, 78, 'O₂', INK, 28) + go(270, 40, 270, 90, RED) + big(334, 84, '?', RED, 54), 122);
  var figC2 = card(tile(60, 58, 96, 56, '#a16207') + '<ellipse cx="108" cy="58" rx="48" ry="16" fill="#fde68a" stroke="' + INK + '" stroke-width="3"/>' + go(108, 20, 108, 56, BLUE) + leaf(230, 60) + big(330, 80, '?', RED, 54), 128);
  var figP1 = card(leaf(70, 62) + path('M150,30 V94', RED, 12) + drop(200, 62) + big(320, 82, '?', RED, 54), 122);
  var figP2 = card(tile(20, 44, 110, 40, '#a16207') + tile(130, 50, 60, 28, '#fde68a') + tile(190, 44, 100, 40, '#a16207') + big(344, 82, '?', RED, 54), 122);
  var figP3 = card(sun(56, 62) + go(92, 62, 132, 62, INK) + gate(188, 62, false) + big(320, 82, '?', RED, 54), 122);
  var figP4 = card(tree(70, 36) + go(132, 62, 172, 62, BLUE) + big(236, 46, '150 L', INK, 26) + big(236, 98, '98%', '#c2410c', 26) + big(344, 82, '?', RED, 54), 128);
  var figP5 = card(leaf(66, 62) + sep(134) + roots(200, 26) + sep(266) + tile(316, 18, 30, 88, '#fde68a') + drop(331, 62), 122);
  var figP6 = card(tile(36, 24, 96, 80, '#fff') + big(84, 73, '46%', INK, 27) + go(150, 62, 196, 62, INK) + big(250, 72, '23 kg', GREEN, 26) + big(348, 82, '?', RED, 54), 124);
  var figA1 = card(tile(24, 66, 150, 40, '#7dd3fc') + dots([[50, 86], [84, 86], [118, 86], [150, 86]], '#fff') + path('M230,106 V58 Q234,30 262,52 M230,70 Q206,42 200,74', '#a3a300', 7) + big(334, 82, '?', RED, 54), 122);
  var figA2 = card(path('M52,40 L60,110 H112 L120,40', INK, 4) + tile(64, 66, 44, 40, '#fb923c') + path('M86,100 L104,14 H132', RED, 7) + big(204, 76, '=', INK, 40) + tree(310, 36), 128);
  var figA3 = card(path('M60,108 V50 Q64,20 96,44 M60,66 Q34,38 26,72', '#ca8a04', 7) + [150, 196, 242].map(function (x) { return tile(x, 40, 36, 50, '#fff') + big(x + 18, 73, 'N', INK, 24); }).join('') + big(334, 82, '?', RED, 54), 122);
  var figSummary = card(roots(50, 28) + go(88, 62, 128, 62, BLUE) + tile(140, 18, 30, 88, '#fde68a') + go(182, 62, 222, 62, BLUE) + leaf(264, 62) + go(308, 62, 360, 62, '#94a3b8'), 122);
  function mc(id, kind, prompt, options, explain, figure) {   // options: [text, feedback, true for the right one]
    var o = { id: id, type: 'mcq', kind: kind, prompt: prompt, options: options.map(function (x) { var r = { text: x[0], feedback: x[1] }; if (x[2]) r.correct = true; return r; }), explain: explain };
    if (figure) o.figure = figure;
    return o;
  }

  KL.registerLesson({
    id: 'b11-plant-water',
    version: 1,
    minutes: 45,
    summary: q('Cây không có tim mà vẫn đưa nước từ rễ lên ngọn. Con lần theo một giọt nước: vào rễ, lên thân, ra khỏi lá, rồi xem khoáng và đường đi đường nào.', 'A plant has no heart, yet water reaches its top. Follow one drop into the root, up the stem and out of the leaf, then see which roads minerals and sugar take.'),
    terms: [q('lông hút', 'root hair'), q('mạch gỗ', 'xylem'), q('mạch rây', 'phloem'), q('khí khổng', 'stomata'), q('thoát hơi nước', 'transpiration')],
    videos: [
      { kind: 'video', lang: 'vi', source: 'Sinh học đảo ngược', verified: '2026-12-27', title: q('Sinh 11, Bài 2: Trao đổi nước và khoáng ở thực vật', 'Grade 11 biology: water and minerals in plants (Vietnamese)'), url: 'https://www.youtube.com/watch?v=iUzTHcNGJV8' },
      { kind: 'video', lang: 'en', source: 'Cognito', verified: '2026-12-27', title: q('Nước đi từ rễ lên lá (tiếng Anh)', 'Water transport in plants'), url: 'https://www.youtube.com/watch?v=4Fhzf-Wjt-w' }
    ],
    steps: {
      hook: {
        scenario: q('Trưa hè, một cây cổ thụ đưa hàng trăm lít nước từ đất lên ngọn. Không tim, không tiếng máy, không dây điện.', 'On a summer noon a big old tree lifts hundreds of litres from soil to crown. No heart, no engine noise, no wires.'),
        prompt: q('Sức nào đưa nước lên cao?', 'What lifts the water so high?'),
        figure: { svg: figHook, alt: q('Cây to, giọt nước, mặt trời và dấu hỏi.', 'A big tree, a drop, the sun and a question mark.') },
        options: [
          { text: q('Rễ bơm mạnh như trái tim', 'Roots pump hard like a heart') },
          { text: q('Thân cây co bóp đẩy lên', 'The trunk squeezes it up') },
          { text: q('Nắng làm lá bay hơi, nước bị kéo theo', 'Sun dries the leaves and water is drawn up') }
        ],
        answer: 2,
        reveal: q('Phần lớn sức kéo đến từ lá. Mỗi phân tử nước bay khỏi lá kéo theo phân tử đứng sau, cứ thế tới tận rễ. Rễ cũng đẩy một chút, nhưng chỉ đủ cho cây thấp.', 'Most of the pull comes from the leaves. Each water molecule that leaves tugs the one behind, all the way to the root. Roots push a little too, enough only for short plants.')
      },
      explore: {
        intro: q('Con đoán trước, kết quả hiện sau. Mỗi câu chỉ tính lần đoán đầu.', 'Guess first, then see the result. Only the first guess of each case counts.'),
        widget: 'b11-plant-water/road-lab',
        tasks: [
          { id: 'b11pw-t1', auto: true, text: q('Mở Nước về phía nào. Đoán đúng ngay lần đầu ở 4 câu.', 'Open Which way, water? Get 4 cases right on the first guess.') },
          { id: 'b11pw-t2', auto: true, text: q('Mở Đi đường nào. Đoán đúng ngay lần đầu ở 4 câu.', 'Open Which road. Get 4 cases right on the first guess.') },
          { id: 'b11pw-t3', auto: false, text: q('Tự trả lời rồi đánh dấu: vì sao lúa ngập nước mặn vẫn khát?', 'Answer for yourself, then tick: why is rice thirsty in salt water?') }
        ]
      },
      why: {
        blocks: [
          {
            type: 'chain',
            title: q('Vào rễ', 'Into the root'),
            items: [
              { svg: figOsmosis, alt: q('Bên đất ít chất tan, bên rễ nhiều chất tan, nước đi sang rễ.', 'Few solutes in soil, many in the root; water moves to the root.'), text: q('Dịch trong **lông hút** đặc hơn nước trong đất, nên nước tự thấm vào. Việc này không tốn ATP.', 'Sap in **root hairs** is stronger than soil water, so water seeps in by itself. This costs no ATP.') },
              { svg: figIon, alt: q('Ion tự trôi về chỗ ít; hoặc được bơm về chỗ nhiều nhờ ATP.', 'Ions drift to where they are few, or are pumped to where they are many using ATP.'), text: q('Ion khoáng có thể tự trôi vào nếu đất nhiều hơn rễ. Phần lớn phải bơm ngược chiều, tốn ATP.', 'Mineral ions may drift in if soil holds more. Most must be pumped the other way, costing ATP.') },
              { svg: figRing, alt: q('Vòng đỏ bao quanh mạch dẫn ở giữa rễ.', 'A red ring surrounds the vessels at the root’s centre.'), text: q('Sâu trong rễ có **đai Caspary** không thấm nước. Mọi thứ phải chui qua màng tế bào, và màng chọn chất cho vào.', 'Deep in the root lies the waterproof **Casparian strip**. Everything must cross a cell membrane, which chooses what enters.') }
            ]
          },
          { type: 'check', question: mc('b11pw-c1', 'predict',
            q('Ruộng ngô ngập nhiều ngày, đất hết oxygen. Lúc ấy rễ hút ion khoáng thế nào?', 'A maize field is flooded for days and its soil runs out of oxygen. How do roots take up mineral ions then?'),
            [
              [q('Nhanh hơn vì nước mang ion tới nhiều', 'Faster, as water brings more ions'), q('Rễ lấy năng lượng ở đâu để bơm?', 'Where does the root get energy to pump?')],
              [q('Chậm hẳn vì thiếu ATP để bơm', 'Much slower for lack of ATP'), q('Không có oxygen, rễ hô hấp kém và máy bơm ion đói.', 'Without oxygen, respiration fails and the ion pumps starve.'), true],
              [q('Vẫn như cũ vì rễ không cần thở', 'The same, as roots do not breathe'), q('Tế bào rễ có sống không?', 'Are root cells alive?')],
              [q('Lá hút ion thay cho rễ', 'Leaves take over the uptake'), q('Lá ở trên không thì ion trong đất tới bằng gì?', 'How would soil ions reach leaves up in the air?')]
            ],
            q('Vì vậy người ta xới đất, lên luống, khơi rãnh. Rễ cần không khí không kém gì cần nước.', 'That is why farmers loosen soil, raise beds and dig drains. Roots need air as much as water.'),
            { svg: figC1, alt: q('Rễ ngập nước, oxygen giảm.', 'Flooded roots and falling oxygen.') }) },
          {
            type: 'chain',
            title: q('Đi trong thân', 'Along the stem'),
            items: [
              { svg: figPull, alt: q('Lá mất hơi nước, cột nước trong mạch gỗ đi lên.', 'The leaf loses vapour and the column in the xylem rises.'), text: q('**Mạch gỗ** đưa nước và khoáng lên. Sức kéo chính là lá **thoát hơi nước**; rễ chỉ đẩy thêm một ít.', '**Xylem** carries water and minerals up. The main pull is leaf **transpiration**; roots add a small push.') },
              { svg: figGrip, alt: q('Ba phân tử nước nối nhau thành chuỗi.', 'Three water molecules linked in a chain.'), text: q('Các phân tử nước níu nhau bằng liên kết hydrogen và bám vào thành mạch, nên cột nước không đứt.', 'Water molecules hold each other by hydrogen bonds and cling to the vessel wall, so the column does not snap.') },
              { svg: figPhloem, alt: q('Đường từ lá tới củ, rồi từ củ tới chồi.', 'Sugar from leaf to tuber, then from tuber to shoot.'), text: q('**Mạch rây** chở đường từ nơi có nhiều tới nơi cần: lá nuôi củ, sau này củ lại nuôi chồi.', '**Phloem** carries sugar from where it is plentiful to where it is needed: leaves feed a tuber, later the tuber feeds shoots.') }
            ]
          },
          { type: 'check', question: mc('b11pw-c2', 'explain',
            q('Cưa ngang thân cây lúc trưa nắng, nước ở mặt cắt thường tụt vào trong chứ không phun ra. Vì sao?', 'Saw through a trunk at sunny noon and water at the cut usually shrinks inward instead of spurting out. Why?'),
            [
              [q('Vì trong mạch gỗ vốn không có nước', 'Because xylem never holds any water'), q('Vậy lá lấy nước từ đâu?', 'Then where do leaves get water?')],
              [q('Vì vỏ cây uống hết phần nước ấy', 'Because the bark drinks that water up'), q('Vỏ cây có hút nhanh tới mức đó không?', 'Could bark absorb that fast?')],
              [q('Vì cột nước đang bị kéo căng', 'Because the column was stretched tight'), q('Như sợi dây thun đang căng thì bị cắt.', 'Like a stretched rubber band when it is cut.'), true],
              [q('Vì nắng làm nước ở đó đông đặc lại', 'Because sunshine makes it set solid'), q('Nóng lên thì nước có đông lại không?', 'Does water freeze when warmed?')]
            ],
            q('Tim đẩy máu nên đứt mạch thì máu phun. Cây kéo nước nên cắt ra thì nước rút vào. Muốn hoa tươi lâu, hãy cắt cuống trong nước để khí không lọt vào.', 'A heart pushes, so cut vessels spurt. A tree pulls, so cut ones draw in. For long-lasting flowers, cut stems under water to keep air out.'),
            { svg: figC2, alt: q('Mặt cắt thân cây, nước rút xuống.', 'A cut trunk with water drawing down.') }) },
          {
            type: 'chain',
            title: q('Ở lá và ở kho đạm', 'At the leaf and the nitrogen store'),
            items: [
              { svg: figGate, alt: q('Hai tế bào căng thì lỗ mở; xẹp thì lỗ khép.', 'Two swollen cells open the pore; limp ones shut it.'), text: q('**Khí khổng** mở khi hai tế bào canh cửa bơm K⁺ vào, hút nước và căng lên. Mất nước thì chúng xẹp, cửa khép.', '**Stomata** open when two guard cells pump in K⁺, draw water and swell. When they lose water they go limp and shut.') },
              { svg: figNitro, alt: q('Cây không dùng N₂ mà dùng NO₃⁻ và NH₄⁺.', 'Plants cannot use N₂; they use NO₃⁻ and NH₄⁺.'), text: q('Quanh cây đầy N₂ mà cây không dùng được. Rễ hút NO₃⁻ và NH₄⁺, rồi cây ghép nitrogen vào amino acid.', 'N₂ is all around, yet plants cannot use it. Roots take NO₃⁻ and NH₄⁺, then build the nitrogen into amino acids.') }
            ]
          },
          { type: 'callout', kind: 'model', text: q('Hình vẽ một cột nước thẳng. Cây thật có hàng nghìn ống nhỏ nối nhau; một ống bị bọt khí chặn thì nước đi vòng ống khác.', 'We draw one straight column. Real trees have thousands of joined tubes; if a bubble blocks one, water goes round.') }
        ]
      },
      summary: {
        figure: { svg: figSummary, alt: q('Rễ, thân, lá, rồi hơi nước.', 'Root, stem, leaf, then vapour.') },
        keyPoints: [
          { svg: figOsmosis, alt: q('Nước thấm vào rễ.', 'Water seeps into the root.'), text: q('Nước tự vào rễ; ion phần lớn phải bơm bằng ATP.', 'Water enters by itself; most ions are pumped with ATP.') },
          { svg: figPull, alt: q('Lá kéo cột nước.', 'The leaf pulls the column.'), text: q('Lá thoát hơi nước, kéo cả cột nước đi lên.', 'Leaves lose vapour and pull the whole column up.') },
          { svg: figPhloem, alt: q('Đường đi hai hướng.', 'Sugar goes both ways.'), text: q('Mạch rây chở đường tới nơi cần, lên hay xuống.', 'Phloem takes sugar where needed, up or down.') }
        ],
        links: [
          { lesson: 'b11-exchange', note: q('Ba chặng của trao đổi chất, ở đây là ở cây.', 'The three stages of exchange, here in a plant.') },
          { lesson: 'b10-membrane', note: q('Vì sao nước đi từ loãng sang đặc.', 'Why water goes from weak to strong.') }
        ]
      },
      practice: {
        questions: [
          mc('b11pw-p1', 'find-error',
            q('Minh nói: “Thoát hơi nước chỉ phí nước. Bịt hết khí khổng thì cây khoẻ hơn.” Minh sai ở đâu?', 'Minh says: “Transpiration just wastes water. Seal every stoma and the plant is better off.” What is wrong?'),
            [
              [q('Cây không hề mất nước qua lá', 'Plants never lose water by leaves'), q('Bọc túi quanh cành lá thì trong túi có gì đọng lại?', 'Bag a leafy branch: what collects inside?')],
              [q('Khí khổng chỉ dùng để hút nước mưa', 'Stomata exist to drink rain'), q('Nước mưa vào cây chủ yếu qua đâu?', 'Where does rain mostly enter a plant?')],
              [q('Bịt lại thì lá xanh nóng hơn một chút thôi', 'Sealing only warms the leaf a little'), q('Lá cần khí gì để làm đường?', 'Which gas does a leaf need to make sugar?')],
              [q('Bịt lại thì mất sức kéo và thiếu CO₂', 'Sealing ends the pull and the CO₂'), q('Mất nước là cái giá để có CO₂, khoáng và mát lá.', 'Lost water is the price of CO₂, minerals and cool leaves.'), true]
            ],
            q('Mặt lá nhờ bay hơi mà mát hơn không khí quanh nó. Đứng dưới tán cây dễ chịu hơn dưới mái tôn một phần vì thế.', 'Evaporation keeps leaves cooler. That is partly why shade under a tree feels better than under a tin roof.'),
            { svg: figP1, alt: q('Lá, vạch chặn, giọt nước.', 'A leaf, a barrier, a drop.') }),
          mc('b11pw-p2', 'what-if',
            q('Bóc một vòng vỏ quanh cành, bỏ luôn mạch rây, phần gỗ còn nguyên. Vài tuần sau, mép vỏ phía ngọn thế nào?', 'Strip a ring of bark off a branch, phloem included, leaving the wood. Weeks later, how is the bark edge on the tip side?'),
            [
              [q('Teo lại vì nước không lên được', 'Shrunken, as no water gets up'), q('Nước đi trong lớp nào? Lớp ấy còn không?', 'Which layer carries water? Is it still there?')],
              [q('Y như cũ vì vỏ chỉ để che', 'The same, as bark only covers'), q('Lớp vỏ bị bóc có mang theo ống nào không?', 'Did the strip take any tubes with it?')],
              [q('Phồng to vì đường ứ lại', 'Swollen with blocked sugar'), q('Đường từ lá xuống tới đó thì hết lối.', 'Sugar from the leaves reaches a dead end.'), true],
              [q('Mọc ra một bông hoa ngay hôm sau', 'It grows a flower the next day'), q('Có gì khiến hoa mọc nhanh vậy không?', 'What would make a flower come so fast?')]
            ],
            q('Người làm vườn dùng đúng cách này để chiết cành: chỗ phồng nhiều đường sẽ ra rễ khi bó đất ẩm.', 'Gardeners use this in air layering: the sugary swelling grows roots when wrapped in damp soil.'),
            { svg: figP2, alt: q('Cành bị bóc một vòng vỏ.', 'A branch with a ring of bark removed.') }),
          mc('b11pw-p3', 'explain',
            q('Trưa nắng gắt, gió khô, nhiều cây khép bớt khí khổng. Làm vậy cây được gì, mất gì?', 'In fierce noon sun and dry wind, many plants partly close their stomata. What do they gain and lose?'),
            [
              [q('Được thêm CO₂, mất thêm nước', 'They gain CO₂ and lose water'), q('Đó là lúc cửa mở hay cửa khép?', 'Is that with the door open or shut?')],
              [q('Giữ được nước, làm ít đường hơn', 'They save water and make less sugar'), q('CO₂ khó vào nên quang hợp chậm lại.', 'CO₂ gets in with difficulty, so photosynthesis slows.'), true],
              [q('Được cả nước lẫn đường, không mất gì', 'They gain water and sugar, losing nothing'), q('Khép cửa thì CO₂ vào bằng lối nào?', 'With the door shut, how does CO₂ enter?')],
              [q('Mất cả nước lẫn ánh sáng', 'They lose both water and light'), q('Khí khổng có chặn nắng không?', 'Do stomata block sunlight?')]
            ],
            q('Cây luôn phải chọn giữa khát và đói. Xương rồng chọn cách mở cửa ban đêm, lúc trời mát.', 'A plant always trades thirst against hunger. Cacti solve it by opening at night, when it is cool.'),
            { svg: figP3, alt: q('Nắng và khí khổng khép.', 'Sun and a closed stoma.') }),
          {
            id: 'b11pw-p4', type: 'numeric', kind: 'compute',
            prompt: q('Một cây to hút 150 lít nước trong ngày. Khoảng 98% thoát ra qua lá. Cây giữ lại bao nhiêu lít?', 'A large tree takes up 150 litres in a day. About 98% leaves through the leaves. How many litres does it keep?'),
            figure: { svg: figP4, alt: q('Cây hút 150 lít, thoát 98%.', 'A tree takes up 150 litres and loses 98%.') },
            answer: 3, tolerance: 0, unit: q('lít', 'litres'),
            commonErrors: [
              { value: 147, feedback: q('Đó là phần đã bay đi. Còn lại thì sao?', 'That is what flew off. What about the rest?') },
              { value: 2, feedback: q('Đó là số phần trăm. Đổi nó ra lít thế nào?', 'That is a percentage. How do you turn it into litres?') }
            ],
            wrongFeedback: q('Tìm phần trăm ở lại trước, rồi mới tính ra lít.', 'Find the percentage kept first, then turn it into litres.'),
            hint: q('Cứ 100 lít thì giữ lại mấy lít?', 'Out of every 100 litres, how many stay?'),
            explain: q('Giữ 2%: 150 × 2 : 100 = 3 lít. Vì vậy rừng nhả rất nhiều hơi nước, góp phần làm ra mây và mưa.', 'It keeps 2%: 150 × 2 : 100 = 3 litres. So forests release much vapour, helping make clouds and rain.')
          },
          {
            id: 'b11pw-p5', type: 'order', kind: 'predict',
            prompt: q('Một phân tử nước đi qua cây. Xếp đường đi từ đầu tới cuối.', 'One water molecule travels through a plant. Put its journey in order.'),
            figure: { svg: figP5, alt: q('Lá, rễ, ống trong thân.', 'A leaf, a root, a tube in the stem.') },
            items: [
              { text: q('Thấm từ đất vào lông hút', 'Seeps from soil into a root hair') },
              { text: q('Chui qua màng ở đai Caspary', 'Crosses a membrane at the Casparian strip') },
              { text: q('Theo mạch gỗ lên cao', 'Rides up the xylem') },
              { text: q('Thành hơi, bay qua khí khổng', 'Turns to vapour and flies out of a stoma') }
            ],
            wrongFeedback: q('Đai Caspary nằm trong rễ, bao quanh mạch dẫn. Vậy gặp nó trước hay sau mạch gỗ?', 'The strip is in the root, around the vessels. Is it met before or after the xylem?'),
            hint: q('Đi từ dưới lên, từ ngoài vào trong rồi mới lên cao.', 'Go from below, from outside to inside, and only then up.'),
            explain: q('Cả chuyến đi có thể chỉ mất vài giờ. Nhờ thế, tưới cây héo buổi chiều thì tối đã thấy lá cứng lại.', 'The whole trip may take only hours. That is why a wilted plant watered in the afternoon stands firm by evening.')
          },
          mc('b11pw-p6', 'compute',
            q('Thửa ruộng cần bón 23 kg nitrogen. Phân urea chứa 46% nitrogen. Cần bao nhiêu ki-lô-gam urea?', 'A field needs 23 kg of nitrogen. Urea fertiliser is 46% nitrogen. How many kilograms of urea are needed?'),
            [
              [q('50 kg', '50 kg'), q('Nitrogen chỉ chiếm gần một nửa bao phân.', 'Nitrogen is just under half of the bag.'), true],
              [q('46 kg', '46 kg'), q('Số ấy là phần trăm hay ki-lô-gam?', 'Is that number a percentage or kilograms?')],
              [q('11 kg', '11 kg'), q('Phân nhẹ hơn cả nitrogen nằm trong nó sao?', 'Can the fertiliser weigh less than the nitrogen in it?')],
              [q('69 kg', '69 kg'), q('Cộng phần trăm với ki-lô-gam có nghĩa gì?', 'What does adding a percentage to kilograms mean?')]
            ],
            q('23 : 0,46 = 50. Bón dư thì nitrate trôi xuống mạch nước, tảo nở rộ và cá thiếu oxygen.', '23 : 0.46 = 50. Any excess washes out as nitrate, feeding algae that leave fish short of oxygen.'),
            { svg: figP6, alt: q('Bao phân 46%, cần 23 kg.', 'A 46% bag; 23 kg needed.') })
        ]
      },
      apply: {
        intro: q('Mương nước mặn, ly nước có ống hút, bao phân đạm.', 'A salty canal, a drink with a straw, a bag of nitrogen fertiliser.'),
        questions: [
          mc('b11pw-a1', 'real-world',
            q('Mùa khô, nước mặn theo sông vào mương. Vườn rau tưới đẫm mà vẫn héo. Nên làm gì trước?', 'In the dry season salt water creeps up river into the canal. The vegetables are well watered yet wilting. What comes first?'),
            [
              [q('Ngừng lấy nước mương, tưới nước ngọt', 'Stop using the canal; use fresh water'), q('Nước ngọt rửa bớt muối, đất loãng lại thì rễ hút được.', 'Fresh water rinses salt away, so roots can drink again.'), true],
              [q('Tưới thêm nước mương cho tới khi hết héo', 'Add canal water until the wilting stops'), q('Mỗi lần tưới thì lượng muối trong đất thế nào?', 'What happens to soil salt each time?')],
              [q('Bón thêm phân cho cây có sức chống chọi', 'Add fertiliser to give the plants strength'), q('Phân tan ra thì đất loãng hơn hay đặc hơn?', 'Does dissolved fertiliser weaken or strengthen soil water?')],
              [q('Xịt dầu kín mặt lá để giữ nước', 'Spray oil over the leaves to hold water'), q('Lá bị bít thì CO₂ vào đâu?', 'If leaves are sealed, how does CO₂ get in?')]
            ],
            q('Người dân vùng ven biển thường đo độ mặn trước khi lấy nước, trữ nước ngọt từ mùa mưa và chọn giống chịu mặn.', 'Coastal farmers test salinity before pumping, store fresh water from the rains and choose salt-tolerant varieties.'),
            { svg: figA1, alt: q('Mương nước mặn và cây héo.', 'A salty canal and a wilted plant.') }),
          mc('b11pw-a2', 'connect',
            q('Uống nước cam bằng ống hút: con hút ở miệng thì nước dưới đáy ly đi lên. Chuyện này giống chuyện gì ở cây?', 'You drink orange juice with a straw: suck at the top and juice at the bottom rises. What in a plant is like this?'),
            [
              [q('Rễ chọn ion nào được vào', 'Roots choose which ions enter'), q('Ống hút có chọn chất không?', 'Does a straw choose substances?')],
              [q('Lá dùng nắng để làm đường', 'Leaves use sunlight to make sugar'), q('Trong ly có chất mới nào sinh ra không?', 'Does anything new form in the glass?')],
              [q('Tế bào canh cửa căng rồi xẹp', 'Guard cells swell and go limp'), q('Miệng con đóng mở hay đang tạo sức kéo?', 'Is your mouth a door or a pull?')],
              [q('Lá mất nước, rễ có nước lên', 'Leaves lose water, more comes up'), q('Kéo ở đầu trên, cả cột đi theo.', 'Pull at the top and the whole column follows.'), true]
            ],
            q('Ví dụ này gãy ở độ cao: ống hút nhờ khí quyển đẩy nên không quá khoảng 10 m. Cây cao hơn được vì các phân tử nước níu nhau.', 'The picture breaks with height: a straw relies on air pressure, so about 10 m at most. Trees go higher because water molecules hold together.'),
            { svg: figA2, alt: q('Ly nước cam có ống hút và một cái cây.', 'Orange juice with a straw, and a tree.') }),
          {
            id: 'b11pw-a3', type: 'open', kind: 'explain',
            prompt: q('Bác hàng xóm thấy lá vàng nên bón gấp ba lượng đạm. Hôm sau cây héo, mép lá cháy. Con giải thích và khuyên bác thế nào?', 'A neighbour saw yellow leaves and gave triple nitrogen. Next day the plant wilted with scorched edges. How do you explain it, and what do you advise?'),
            figure: { svg: figA3, alt: q('Cây vàng lá và ba bao đạm.', 'A yellowing plant and three nitrogen bags.') },
            points: [
              q('Phân tan làm nước trong đất đặc hơn dịch rễ.', 'Dissolved fertiliser makes soil water stronger than root sap.'),
              q('Nước đi từ rễ ra đất nên cây héo dù đất ướt.', 'Water leaves the root, so the plant wilts even in wet soil.'),
              q('Tưới nhiều nước ngọt cho loãng; lần sau bón đúng liều.', 'Flush with fresh water; next time give the right dose.')
            ],
            model: q('Phân tan ra làm nước trong đất đặc hơn dịch rễ, nên nước đi từ rễ ra đất và cây héo dù đất ướt. Bác tưới nhiều nước ngọt cho loãng bớt, chờ cây hồi. Lần sau bác bón đúng liều, chia nhiều lần, và xem lá vàng có phải vì thiếu đạm không.', 'Dissolved fertiliser made soil water stronger than root sap, so water left the root and the plant wilted in wet soil. Flush it with fresh water and wait. Next time use the right dose in small portions, and check that yellowing really means too little nitrogen.'),
            explain: q('Lá vàng có nhiều nguyên nhân: thiếu đạm, thiếu sắt, úng rễ, hay chỉ là lá già. Tìm nguyên nhân rồi mới bón.', 'Yellow leaves have many causes: low nitrogen, low iron, drowned roots or just age. Find the cause before feeding.')
          }
        ],
        mission: q('Buổi sáng, buộc một túi nylon trong suốt quanh cành lá ngoài nắng, một túi quanh cành đã rụng lá. Buổi chiều so xem túi nào đọng nhiều nước hơn, rồi gỡ túi ra.', 'In the morning tie a clear bag round a sunny leafy twig and another round a bare twig. In the afternoon compare the water inside, then take the bags off.')
      },
      review: {
        cards: [
          { id: 'b11pw-r1', front: q('Nước vào lông hút nhờ đâu?', 'What brings water into a root hair?'), back: q('Dịch rễ đặc hơn nước trong đất.', 'Root sap is stronger than soil water.') },
          { id: 'b11pw-r2', front: q('Vì sao rễ cần oxygen để hút khoáng?', 'Why do roots need oxygen to take minerals?'), back: q('Cần hô hấp tạo ATP cho máy bơm ion.', 'Respiration makes the ATP that runs ion pumps.') },
          { id: 'b11pw-r3', front: q('Sức chính đưa nước lên cao là gì?', 'What is the main force lifting water?'), back: q('Sức kéo do lá thoát hơi nước.', 'The pull of transpiration from leaves.') },
          { id: 'b11pw-r4', front: q('Mạch gỗ và mạch rây chở gì?', 'What do xylem and phloem carry?'), back: q('Mạch gỗ chở nước, khoáng; mạch rây chở đường.', 'Xylem carries water and minerals; phloem carries sugar.') },
          { id: 'b11pw-r5', front: q('Cây lấy nitrogen ở dạng nào?', 'In what form do plants take nitrogen?'), back: q('NO₃⁻ và NH₄⁺, không phải N₂.', 'As NO₃⁻ and NH₄⁺, not N₂.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
