/* Lesson: b11-photosynthesis — Quang hợp ở thực vật, quang hợp và năng suất (Sinh học 11, Chương 1, Bài 4–5). */
/* Kiến thức chuẩn của chương trình Sinh học 11; mọi số liệu, tên người, tình huống là giả sử, tự đặt. Không chép câu chữ hay bài tập của sách.
 * Không dùng câu sinh theo tham số (hình phải vẽ theo từng tình huống). Không dùng PhET. Hình vẽ từ số liệu, test đo lại từ SVG.
 * Video: tên và link lấy từ YouTube ngày 2026-12-27, chưa ai xem hết. */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card, M = KL.widgets['b11-photosynthesis/pace-lab'].model, D = M.draw;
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

  var figHook = card(sun(48, 62) + grain(130, 24) + path('M196,108 V20 M214,108 V14 M232,108 V24', '#65a30d', 11) + big(326, 82, '?', RED, 54), 122);

  /* learning part 1 */
  var figOne = card(big(46, 46, 'CO₂', INK, 27) + go(90, 38, 146, 52, INK) + big(46, 104, 'O₂', RED, 27) + go(90, 94, 146, 78, RED) + tile(158, 28, 90, 72, '#bbf7d0') + dot(203, 64, 18, '#a855f7') + go(262, 64, 306, 64, INK) + tile(320, 42, 46, 44, '#fde68a'), 128);
  var figTwo = card(big(44, 72, 'CO₂', INK, 27) + go(86, 62, 116, 62, INK) + tile(128, 24, 80, 76, '#bbf7d0') + big(168, 72, '4C', INK, 28) + go(222, 62, 258, 62, INK) + '<circle cx="314" cy="62" r="44" fill="#4ade80" stroke="' + INK + '" stroke-width="4"/>' + dot(314, 62, 18, '#a855f7'), 124);
  var figNight = card(moon(56, 62) + gate(136, 62, true) + sep(200) + sun(256, 62) + gate(338, 62, false), 124);

  /* learning part 2 */
  var figBreak = card(path('M40,14 V108 M40,70 H200', INK, 4) + path('M50,98 L170,20', GREEN, 6) + dot(93, 70, 9, '#ef4444') + sun(260, 62) + leaf(340, 62), 124);
  var figFull = card(axes(40) + path('M46,100 L110,40 H186', GREEN, 6) + sun(260, 62) + sun(336, 62), 124);
  var figWarm = card(axes(40) + path('M50,98 C90,92 108,22 138,24 C158,26 168,62 176,98', GREEN, 6) + big(296, 72, '25–35 °C', '#c2410c', 27), 124);

  /* learning part 3 */
  var figDry = card(big(52, 48, 'CO₂', INK, 27) + big(52, 100, 'H₂O', BLUE, 27) + go(98, 62, 138, 62, INK) + [0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map(function (i) { return '<rect x="' + (152 + 22 * i) + '" y="38" width="22" height="48" fill="' + (i < 9 ? '#4ade80' : '#a16207') + '" stroke="' + INK + '" stroke-width="2"/>'; }).join(''), 124);
  var figYield = card(leaf(54, 40) + leaf(54, 86) + go(100, 62, 140, 62, INK) + tile(152, 38, 48, 48, '#fde68a') + go(212, 62, 260, 62, INK) + grain(300, 24) + grain(344, 24), 126);

  /* questions */
  var figC1 = card('<path d="M30,70 Q30,44 58,48 Q76,24 100,46 Q126,44 126,70 Z" fill="#cbd5e1" stroke="' + INK + '" stroke-width="3"/>' + big(196, 72, '18 °C', BLUE, 28) + big(320, 82, '?', RED, 54), 118);
  var figC2 = card(path('M30,14 V108 H200', INK, 5) + leaf(82, 62) + tile(66, 84, 32, 22, '#c2410c') + go(150, 30, 150, 86, RED) + big(300, 82, '?', RED, 54), 122);
  var figP1 = card([40, 66, 92, 118, 144, 170].map(function (x) { return path('M' + x + ',108 V40 M' + x + ',58 L' + (x - 12) + ',38 M' + x + ',58 L' + (x + 12) + ',38', '#65a30d', 5); }).join('') + sun(238, 48) + big(334, 82, '?', RED, 54), 122);
  var figP2 = card(tile(24, 20, 150, 86, '#e0f2fe') + big(100, 74, 'CO₂ × 2', INK, 25) + dot(222, 60, 13, '#fef9c3') + path('M222,14 V46', INK, 4) + big(324, 82, '?', RED, 54), 122);
  var figP3 = card(tile(48, 20, 40, 86, '#4ade80') + tile(88, 40, 40, 22, '#4ade80') + go(150, 62, 196, 62, INK) + big(242, 72, 'H⁺', RED, 30) + big(334, 82, '?', RED, 54), 122);
  var figP4 = card(sun(44, 62) + big(118, 72, '10 h', INK, 26) + sep(166) + moon(206, 62) + big(281, 72, '14 h', INK, 26) + big(362, 82, '?', RED, 54), 122);
  var figP5 = card(big(44, 72, 'H⁺', RED, 32) + sep(82) + sun(122, 62) + gate(182, 62, false) + sep(222) + moon(260, 62) + gate(334, 62, true), 124);
  var figP6 = card(grain(60, 24) + big(134, 72, '35%', INK, 26) + sep(180) + grain(220, 24) + grain(258, 24) + big(330, 72, '50%', GREEN, 26), 122);
  var figA1 = card(path('M24,108 H190 M34,108 V62 H180 V108 M70,62 V108 M108,62 V108 M144,62 V108', INK, 4) + leaf(108, 36) + big(250, 72, '2 h', '#c2410c', 28) + big(338, 82, '?', RED, 54), 122);
  var figA2 = card(dot(40, 62, 18, '#fde68a') + big(40, 28, '5', INK, 25) + go(66, 62, 108, 62, INK) + tile(120, 42, 50, 42, '#fca5a5') + big(145, 28, '3', RED, 25) + go(182, 62, 224, 62, INK) + tile(236, 44, 42, 38, '#bfdbfe') + big(257, 28, '9', INK, 25) + big(344, 82, '?', RED, 54), 122);
  var figA3 = card(moon(44, 50) + leaf(118, 50) + tile(102, 72, 32, 32, '#c2410c') + tile(180, 70, 110, 34, '#93c5fd') + dot(200, 58, 13, '#fcd9b6') + big(344, 82, '?', RED, 54), 122);
  var figSummary = card(sun(44, 62) + big(124, 72, 'CO₂', INK, 27) + big(196, 72, '°C', '#c2410c', 27) + go(230, 62, 270, 62, INK) + tile(284, 40, 44, 44, '#fde68a') + grain(362, 24), 122);
  function mc(id, kind, prompt, options, explain, figure) {   // options: [text, feedback, true for the right one]
    var o = { id: id, type: 'mcq', kind: kind, prompt: prompt, options: options.map(function (x) { var r = { text: x[0], feedback: x[1] }; if (x[2]) r.correct = true; return r; }), explain: explain };
    if (figure) o.figure = figure;
    return o;
  }

  KL.registerLesson({
    id: 'b11-photosynthesis',
    version: 1,
    minutes: 45,
    summary: q('Cùng nắng ấy, có cây làm đường nhanh, có cây chậm. Con xem ba kiểu cây lấy CO₂ thế nào, thứ gì kìm chúng lại, và nhà nông dùng điều đó ra sao.', 'Under the same sun some plants make sugar fast and some slowly. See three ways of taking CO₂, what holds plants back, and how farmers use it.'),
    terms: [q('cây C₃, C₄, CAM', 'C₃, C₄ and CAM plants'), q('hô hấp sáng', 'photorespiration'), q('điểm bù ánh sáng', 'light compensation point'), q('điểm bão hoà ánh sáng', 'light saturation point')],
    videos: [
      { kind: 'video', lang: 'vi', source: 'Sinh học đảo ngược', verified: '2026-12-27', title: q('Sinh 11, Bài 4: Quang hợp ở thực vật', 'Grade 11 biology: photosynthesis in plants (Vietnamese)'), url: 'https://www.youtube.com/watch?v=u6cgFEmRJuI' },
      { kind: 'video', lang: 'en', source: 'Professor Dave Explains', verified: '2026-12-27', title: q('Ba kiểu quang hợp: C₃, C₄, CAM (tiếng Anh)', 'Types of photosynthesis: C₃, C₄ and CAM'), url: 'https://www.youtube.com/watch?v=8oodcy8SEBk' }
    ],
    steps: {
      hook: {
        scenario: q('Trưa hè, hai thửa ruộng sát nhau, cùng nắng, cùng nước. Lúa gần như nghỉ trưa, còn mía vẫn làm đường ào ào.', 'A summer noon: two fields side by side, same sun, same water. Rice almost takes a nap while sugar cane keeps making sugar at full speed.'),
        prompt: q('Mía hơn lúa ở chỗ nào?', 'What does cane do better?'),
        figure: { svg: figHook, alt: q('Mặt trời, bông lúa, khóm mía và dấu hỏi.', 'The sun, a rice ear, sugar cane and a question mark.') },
        options: [
          { text: q('Lá mía hứng nắng giỏi hơn', 'Cane leaves catch more sun') },
          { text: q('Rễ mía hút nước khoẻ hơn', 'Cane roots drink harder') },
          { text: q('Mía biết gom CO₂ lại trước', 'Cane gathers CO₂ beforehand') }
        ],
        answer: 2,
        reveal: q('Trưa nắng, nắng và nước đều đủ, thứ thiếu là CO₂. Mía có thêm một bước: gom CO₂ thật đậm rồi mới làm đường. Lúa không có bước ấy.', 'At noon sun and water are plentiful; CO₂ is what runs short. Cane has an extra step: it packs CO₂ in densely before making sugar. Rice lacks that step.')
      },
      explore: {
        intro: q('Con đoán trước, kết quả hiện sau. Mỗi câu chỉ tính lần đoán đầu.', 'Guess first, then see the result. Only the first guess of each case counts.'),
        widget: 'b11-photosynthesis/pace-lab',
        tasks: [
          { id: 'b11ps-t1', auto: true, text: q('Mở Thiếu thứ gì. Đoán đúng ngay lần đầu ở 4 câu.', 'Open What is short. Get 4 cases right on the first guess.') },
          { id: 'b11ps-t2', auto: true, text: q('Mở Kiểu cây nào. Đoán đúng ngay lần đầu ở 4 câu.', 'Open Which kind of plant. Get 4 cases right on the first guess.') },
          { id: 'b11ps-t3', auto: false, text: q('Tự trả lời rồi đánh dấu: ngô và dứa giống nhau, khác nhau ở đâu?', 'Answer for yourself, then tick: how are maize and pineapple alike and different?') }
        ]
      },
      why: {
        blocks: [
          {
            type: 'chain',
            title: q('Ba kiểu cây', 'Three kinds of plant'),
            items: [
              { svg: figOne, alt: q('CO₂ và O₂ cùng tới Rubisco.', 'CO₂ and O₂ both reach Rubisco.'), text: q('**Cây C₃** (lúa, đậu): Rubisco đón CO₂ thẳng. Trời nóng, khí khổng khép, CO₂ ít đi, nó bắt nhầm O₂ và phí carbon.', '**C₃ plants** (rice, beans): Rubisco takes CO₂ directly. In heat, pores close, CO₂ falls, and it grabs O₂, wasting carbon.') },
              { svg: figTwo, alt: q('CO₂ thành chất 4 carbon rồi sang tế bào trong.', 'CO₂ becomes a 4-carbon substance, then enters the inner cell.'), text: q('**Cây C₄** (ngô, mía): enzyme khác gắn CO₂ thành chất 4 carbon, đưa vào tế bào trong. Rubisco no CO₂, nhưng tốn thêm ATP.', '**C₄ plants** (maize, cane): another enzyme fixes CO₂ into 4 carbons for inner cells. Rubisco is well fed, at extra ATP cost.') },
              { svg: figNight, alt: q('Đêm lỗ mở, ngày lỗ khép.', 'Pores open at night, shut by day.'), text: q('**Cây CAM** (dứa, xương rồng): đêm mở cửa, cất CO₂ thành acid; ngày khép cửa, lấy ra làm đường. Rất tiết kiệm nước.', '**CAM plants** (pineapple, cactus): store CO₂ as acid at night, then make sugar by day with pores shut. Very water-saving.') }
            ]
          },
          { type: 'check', question: mc('b11ps-c1', 'predict',
            q('Trời mát 18 °C, nhiều mây, đất ẩm. Lúc này cây C₄ có còn lợi hơn cây C₃ không?', 'It is a cool 18 °C, cloudy, with moist soil. Do C₄ plants still have the edge over C₃?'),
            [
              [q('Có, C₄ thắng ở mọi nơi, mọi lúc', 'Yes, C₄ wins always and everywhere'), q('Vậy sao xứ lạnh toàn trồng lúa mì, khoai tây?', 'Then why do cold lands grow wheat and potatoes?')],
              [q('Không, gom CO₂ lúc này chỉ tốn công', 'No, gathering CO₂ is now wasted effort'), q('Mát thì Rubisco ít bắt nhầm, mà ánh sáng lại thiếu.', 'In the cool Rubisco errs little, and light is what is short.'), true],
              [q('Có, vì mát trời thì mía mọc khoẻ', 'Yes, as cane thrives in the cool'), q('Mía được trồng nhiều ở xứ nóng hay xứ lạnh?', 'Is cane grown in hot lands or cold?')],
              [q('Không, vì C₄ chỉ sống trong sa mạc', 'No, as C₄ plants live only in deserts'), q('Ruộng ngô quanh ta có phải sa mạc không?', 'Are the maize fields around us deserts?')]
            ],
            q('Không có kiểu cây tốt nhất, chỉ có kiểu hợp với chỗ ở. Tiến hoá chọn theo nơi sống.', 'No kind is best; each suits a home. Evolution selects by place.'),
            { svg: figC1, alt: q('Mây, 18 °C và dấu hỏi.', 'A cloud, 18 °C and a question mark.') }) },
          {
            type: 'chain',
            title: q('Thứ gì kìm cây lại', 'What holds a plant back'),
            items: [
              { svg: figBreak, alt: q('Đường tốc độ cắt mức không ở một điểm.', 'The rate line crosses zero at one point.'), text: q('**Điểm bù ánh sáng**: lá làm ra vừa bằng hô hấp tiêu đi. Tối hơn mức ấy, cây phải ăn vào kho.', '**Light compensation point**: the leaf makes just what respiration uses. In dimmer light the plant eats into its store.') },
              { svg: figFull, alt: q('Đường tốc độ đi lên rồi nằm ngang.', 'The rate line rises, then goes flat.'), text: q('**Điểm bão hoà ánh sáng**: sáng thêm cũng không nhanh thêm, vì thứ khác đang thiếu, thường là CO₂.', '**Light saturation point**: more light brings no more speed, as something else is short, often CO₂.') },
              { svg: figWarm, alt: q('Đường tốc độ lên đỉnh rồi rơi nhanh khi quá nóng.', 'The rate rises to a peak, then drops fast when too hot.'), text: q('Phần lớn cây xứ nóng làm việc tốt ở khoảng 25–35 °C. Nóng quá, enzyme hỏng, tốc độ rơi rất nhanh.', 'Most warm-climate plants work well at about 25–35 °C. Any hotter and enzymes fail, so the rate drops fast.') }
            ]
          },
          { type: 'check', question: mc('b11ps-c2', 'explain',
            q('Chậu cây đặt ở góc phòng thiếu nắng. Lá vẫn xanh, vẫn được tưới, nhưng vài tháng thì gầy dần rồi chết. Vì sao?', 'A potted plant sits in a dim corner. It is green and watered, yet over months it thins and dies. Why?'),
            [
              [q('Vì trong nhà không có chút CO₂ nào', 'Because a house has no CO₂ at all'), q('Người trong nhà thở ra khí gì?', 'What gas do the people at home breathe out?')],
              [q('Vì ánh sáng yếu là chất độc với lá', 'Because weak light poisons leaves'), q('Vậy cây con dưới tán rừng sống bằng gì?', 'Then how do seedlings live under a forest?')],
              [q('Vì đường làm ra ít hơn đường tiêu đi', 'Because it earns less sugar than it spends'), q('Ngày nào cũng lỗ một ít, kho cạn dần.', 'A small loss each day empties the store.'), true],
              [q('Vì lá xanh không quang hợp trong nhà', 'Because green leaves only work outdoors'), q('Đưa chậu ra sát cửa sổ thì sao?', 'What if you moved it to the window?')]
            ],
            q('Cây ưa bóng như lưỡi hổ, trầu bà có điểm bù thấp nên sống được trong nhà. Cây ưa nắng thì không.', 'Shade plants such as snake plant and pothos have a low compensation point, so they live indoors. Sun plants do not.'),
            { svg: figC2, alt: q('Chậu cây trong góc và mũi tên đi xuống.', 'A pot in a corner with a falling arrow.') }) },
          {
            type: 'chain',
            title: q('Từ lá tới bữa cơm', 'From leaf to meal'),
            items: [
              { svg: figDry, alt: q('CO₂ và H₂O thành chín phần, đất chỉ góp một phần.', 'CO₂ and H₂O make nine parts, soil only one.'), text: q('Sấy khô một cây: hơn chín phần mười khối lượng là do CO₂ và nước ghép lại. Khoáng chỉ góp phần nhỏ.', 'Dry a plant out: over nine tenths of its mass was built from CO₂ and water. Soil minerals add only a little.') },
              { svg: figYield, alt: q('Nhiều lá, nhiều đường, nhiều hạt.', 'More leaf, more sugar, more grain.'), text: q('Muốn mùa bội thu: đủ lá hứng nắng, lá làm việc khoẻ, và đường dồn về hạt hay củ thay vì về thân.', 'For a rich harvest: enough leaf to catch sun, hard-working leaves, and sugar sent to grain or tubers, not stems.') }
            ]
          },
          { type: 'callout', kind: 'model', text: q('Ta nói “một thứ thiếu nhất”. Trong lá thật, hai ba thứ có thể cùng kìm một lúc, và thay đổi từng giờ.', 'We speak of one scarcest thing. In a real leaf two or three may limit at once, and it shifts by the hour.') }
        ]
      },
      summary: {
        figure: { svg: figSummary, alt: q('Ánh sáng, CO₂, nhiệt độ quyết định đường và hạt.', 'Light, CO₂ and temperature decide sugar and grain.') },
        keyPoints: [
          { svg: figTwo, alt: q('C₄ gom CO₂ theo chỗ.', 'C₄ gathers CO₂ by place.'), text: q('C₃ đón thẳng, C₄ chia việc theo chỗ, CAM chia theo giờ.', 'C₃ goes direct, C₄ splits by place, CAM splits by time.') },
          { svg: figBreak, alt: q('Điểm bù.', 'The compensation point.'), text: q('Dưới điểm bù, cây tiêu nhiều hơn làm.', 'Below the compensation point a plant spends more than it makes.') },
          { svg: figFull, alt: q('Đường nằm ngang.', 'The line goes flat.'), text: q('Thêm thứ đang thiếu nhất thì mới nhanh hơn.', 'Only more of the scarcest thing speeds it up.') }
        ],
        links: [
          { lesson: 'b11-plant-water', note: q('Khí khổng: cửa chung của nước và CO₂.', 'Stomata: one door for water and CO₂.') },
          { lesson: 'b10-photosynthesis', note: q('Pha sáng và chu trình Calvin.', 'The light reactions and the Calvin cycle.') }
        ]
      },
      practice: {
        questions: [
          mc('b11ps-p1', 'find-error',
            q('Bảo nói: “Càng nhiều lá càng nhiều đường, vậy cứ gieo lúa thật dày.” Bảo quên điều gì?', 'Bao says: “More leaves mean more sugar, so sow rice as thick as possible.” What did Bao forget?'),
            [
              [q('Lúa làm đường bằng rễ chứ không bằng lá', 'Rice makes sugar in roots, not leaves'), q('Rễ có diệp lục không?', 'Do roots have chlorophyll?')],
              [q('Lúa gieo dày sẽ biến thành cỏ dại', 'Thickly sown rice turns into weeds'), q('Mật độ có đổi được loài cây không?', 'Can spacing change a species?')],
              [q('Mỗi thửa ruộng chỉ có một lượng nước', 'Each field has only so much water'), q('Ruộng lúa được bơm nước thì sao?', 'What if the field is irrigated?')],
              [q('Lá dưới bị che sẽ thành gánh nặng', 'Shaded lower leaves become a burden'), q('Chúng ở dưới điểm bù: tiêu nhiều hơn làm.', 'They sit below the compensation point, spending more than they make.'), true]
            ],
            q('Giống lúa năng suất cao có lá đứng thẳng, để nắng lọt xuống tầng dưới. Hình dáng lá cũng đáng giá bao nhiêu tấn thóc.', 'High-yield rice has upright leaves that let sun reach the lower layers. Leaf shape alone is worth tonnes of grain.'),
            { svg: figP1, alt: q('Lúa mọc dày dưới nắng.', 'Rice crowded under the sun.') }),
          mc('b11ps-p2', 'what-if',
            q('Nhà kính tăng CO₂ lên gấp đôi, nhưng để tiết kiệm điện, đèn chỉ sáng lờ mờ. Cà chua lớn thế nào?', 'A greenhouse doubles its CO₂ but, to save power, keeps the lamps very dim. How do the tomatoes grow?'),
            [
              [q('Nhanh gấp đôi, vì CO₂ gấp đôi', 'Twice as fast, for twice the CO₂'), q('ATP để ghép CO₂ lấy từ đâu?', 'Where does the ATP to use CO₂ come from?')],
              [q('Héo ngay vì bị ngộ độc CO₂', 'They wilt at once, poisoned by CO₂'), q('Người ta vẫn bơm CO₂ vào nhà kính để làm gì?', 'Why do growers pump CO₂ into greenhouses?')],
              [q('Gần như không nhanh hơn trước', 'Hardly any faster than before'), q('Thứ đang thiếu là ánh sáng, không phải CO₂.', 'Light is what is short, not CO₂.'), true],
              [q('Chúng tự đổi thành cây C₄', 'They change into C₄ plants'), q('Kiểu cây do gene hay do không khí?', 'Is plant type set by genes or by air?')]
            ],
            q('Chủ nhà kính giỏi tăng cả ba thứ cùng lúc: sáng, CO₂, ấm. Tăng một thứ thôi là đổ tiền đi.', 'Good growers raise light, CO₂ and warmth together. Raising one alone throws money away.'),
            { svg: figP2, alt: q('Nhà kính CO₂ gấp đôi, đèn mờ.', 'A greenhouse with double CO₂ and a dim lamp.') }),
          mc('b11ps-p3', 'explain',
            q('Dịch ép từ thân cây thanh long: sáng sớm rất chua, chiều thì gần hết chua. Vì sao?', 'Juice from a dragon fruit stem is very sour at dawn and hardly sour by afternoon. Why?'),
            [
              [q('Đêm rễ hút acid từ đất, chiều trả lại cho đất', 'Roots draw acid from soil by night and return it'), q('Đất có tự chua lên rồi hết chua mỗi ngày không?', 'Does soil turn sour and back every day?')],
              [q('Đêm cất CO₂ vào acid, ngày lấy ra dùng', 'CO₂ is banked as acid by night, spent by day'), q('Độ chua là cái kho CO₂ của nó.', 'The sourness is its CO₂ store.'), true],
              [q('Sương đêm vốn chua, đến chiều thì khô mất', 'Night dew is sour and dries by afternoon'), q('Dịch ép lấy từ bên trong hay ngoài vỏ?', 'Is the juice from inside or from the skin?')],
              [q('Nắng làm acid bay hơi ra khỏi thân', 'Sunlight boils the acid off'), q('Ban ngày cửa của nó mở hay khép?', 'Are its pores open or shut by day?')]
            ],
            q('Nhờ kiểu sống ấy, thanh long chịu được đất cát khô nóng ở Bình Thuận, nơi nhiều cây khác bỏ cuộc.', 'That is how dragon fruit copes with the hot dry sands of Binh Thuan, where many crops give up.'),
            { svg: figP3, alt: q('Thân cây và H⁺.', 'A stem and H⁺.') }),
          {
            id: 'b11ps-p4', type: 'numeric', kind: 'compute',
            prompt: q('Trong 10 giờ nắng, một lá làm ra 14 mg đường mỗi giờ. Suốt 24 giờ, nó hô hấp mất 1 mg mỗi giờ. Cả ngày đêm lá còn dư bao nhiêu mg?', 'For 10 sunny hours a leaf makes 14 mg of sugar an hour. Through all 24 hours it respires 1 mg an hour. How many mg are left over?'),
            figure: { svg: figP4, alt: q('10 giờ nắng, 14 giờ tối.', '10 hours of sun, 14 hours of dark.') },
            answer: 116, tolerance: 0, unit: q('mg', 'mg'),
            commonErrors: [
              { value: 140, feedback: q('Đó là phần làm ra. Lá có tiêu gì không?', 'That is what it makes. Does the leaf spend any?') },
              { value: 130, feedback: q('Ban đêm lá có ngừng hô hấp không?', 'Does the leaf stop respiring at night?') }
            ],
            wrongFeedback: q('Tính riêng phần làm ra và phần tiêu đi.', 'Work out what is made and what is spent separately.'),
            hint: q('Làm ra chỉ khi có nắng. Tiêu đi thì cả ngày đêm.', 'It makes only in sun. It spends all day and night.'),
            explain: q('10 × 14 = 140 mg, trừ 24 × 1 = 24 mg, còn 116 mg. Đêm nóng làm cây hô hấp mạnh, phần dư ít đi, nên lúa giảm năng suất.', '10 × 14 = 140 mg, less 24 × 1 = 24 mg, leaves 116 mg. Hot nights raise respiration and shrink the surplus, so rice yields fall.')
          },
          {
            id: 'b11ps-p5', type: 'order', kind: 'predict',
            prompt: q('Một ngày đêm của cây dứa. Xếp thứ tự, bắt đầu từ lúc trời tối.', 'A day in the life of a pineapple plant. Put it in order, starting at nightfall.'),
            figure: { svg: figP5, alt: q('Acid; ngày khép cửa; đêm mở cửa.', 'Acid; pores shut by day; pores open by night.') },
            items: [
              { text: q('Trời mát, khí khổng mở', 'It cools and stomata open') },
              { text: q('CO₂ đi vào, thành acid trong không bào', 'CO₂ enters and becomes acid in the vacuole') },
              { text: q('Mặt trời lên, khí khổng khép', 'The sun rises and stomata shut') },
              { text: q('Acid nhả CO₂ cho chu trình Calvin', 'Acid releases CO₂ to the Calvin cycle') }
            ],
            wrongFeedback: q('Kho phải đầy trước rồi mới lấy ra. Cửa mở vào lúc nào?', 'A store must fill before it is used. When is the door open?'),
            hint: q('Chu trình Calvin cần ATP từ nắng.', 'The Calvin cycle needs ATP from sunlight.'),
            explain: q('Cái giá là chậm: kho acid có hạn nên cây CAM thường lớn từ từ. Đổi lại, nó sống được nơi khô cằn.', 'The price is speed: the acid store is limited, so CAM plants grow slowly. In return they live where it is parched.')
          },
          mc('b11ps-p6', 'compute',
            q('Một ruộng lúa tạo 20 tấn chất khô. Giống cũ dồn 35% vào hạt, giống mới dồn 50%. Giống mới cho thêm mấy tấn hạt?', 'A rice field makes 20 tonnes of dry matter. The old variety puts 35% into grain, the new one 50%. How many more tonnes of grain is that?'),
            [
              [q('3 tấn', '3 tonnes'), q('Không cần thêm nắng, chỉ chia lại đường.', 'No extra sun, just sugar shared out differently.'), true],
              [q('7 tấn', '7 tonnes'), q('Đó là hạt của giống nào?', 'Which variety’s grain is that?')],
              [q('10 tấn', '10 tonnes'), q('Đó là tổng hạt hay phần tăng thêm?', 'Is that the total or the gain?')],
              [q('15 tấn', '15 tonnes'), q('Hiệu của hai phần trăm có phải là tấn không?', 'Is a difference of percentages in tonnes?')]
            ],
            q('20 × 50% = 10, 20 × 35% = 7. Lúa thấp cây nhờ vậy nhiều hạt hơn lúa thân cao: ít đường nằm lại trong rơm.', '20 × 50% = 10, 20 × 35% = 7. That is how short rice out-yields tall rice: less sugar stays in the straw.'),
            { svg: figP6, alt: q('Giống cũ 35%, giống mới 50%.', 'Old variety 35%, new variety 50%.') })
        ]
      },
      apply: {
        intro: q('Ban công ít nắng, tiệm bánh ba người, chậu cây trong phòng ngủ.', 'A dim balcony, a three-person bakery, a plant in the bedroom.'),
        questions: [
          mc('b11ps-a1', 'real-world',
            q('Ban công nhà con chỉ có nắng 2 giờ mỗi ngày. Nhà muốn có rau ăn. Nên làm thế nào?', 'Your balcony gets just 2 hours of sun a day. The family wants vegetables. What is the best plan?'),
            [
              [q('Trồng rau lá chịu bóng, thưa và sát lan can', 'Grow shade-tolerant greens, spaced, by the rail'), q('Chọn cây có điểm bù thấp và cho nó hứng hết nắng.', 'Pick a plant with a low compensation point and give it all the sun.'), true],
              [q('Trồng ớt, cà chua rồi bón gấp đôi phân bù cho nắng', 'Grow chillies and tomatoes with double fertiliser for sun'), q('Phân có mang năng lượng để ghép CO₂ không?', 'Does fertiliser carry energy for joining CO₂?')],
              [q('Trồng dày gấp ba để có thật nhiều lá', 'Plant three times as thick for many leaves'), q('Nắng đã ít, lá dưới còn được bao nhiêu?', 'With so little sun, what reaches the lower leaves?')],
              [q('Đem cây vào phòng máy lạnh cho mát', 'Keep the plants in an air-conditioned room'), q('Trong phòng có nhiều nắng hơn không?', 'Is there more sun in the room?')]
            ],
            q('Rau má, diếp cá, rau răm, húng lủi chịu bóng khá tốt. Thiếu nắng nữa thì thêm đèn trồng cây vài giờ mỗi tối.', 'Pennywort, fish mint, Vietnamese coriander and mint cope with shade. If it is still too dim, add a grow lamp for a few hours each evening.'),
            { svg: figA1, alt: q('Lan can, lá rau, 2 giờ nắng.', 'A railing, a leaf, 2 hours of sun.') }),
          mc('b11ps-a2', 'connect',
            q('Tiệm bánh: một người nặn 5 cái mỗi phút, một người nướng 3 cái, một người gói 9 cái. Tiệm chỉ ra 3 cái mỗi phút. Giống chuyện gì ở lá?', 'A bakery: one person shapes 5 buns a minute, one bakes 3, one wraps 9. The shop turns out 3 a minute. What in a leaf is like this?'),
            [
              [q('Rubisco có lúc bắt nhầm O₂', 'Rubisco sometimes grabs O₂'), q('Trong tiệm có ai lấy nhầm bột không?', 'Does anyone take the wrong dough?')],
              [q('Dứa làm việc cả đêm lẫn ngày', 'Pineapple works night and day'), q('Tiệm chia ca hay làm cùng lúc?', 'Does the shop work shifts or all at once?')],
              [q('Khoáng chỉ góp một phần nhỏ', 'Minerals add only a small part'), q('Câu chuyện nói về khối lượng hay tốc độ?', 'Is the story about mass or speed?')],
              [q('Khâu kém nhất định tốc độ chung', 'The weakest step sets the pace'), q('Thuê thêm người gói bánh thì cũng vô ích.', 'Hiring more wrappers would not help.'), true]
            ],
            q('Ví dụ này gãy ở một điểm: tiệm bánh có một khâu chậm cố định, còn ở lá, khâu chậm đổi theo giờ trong ngày.', 'The picture breaks at one point: the bakery always has the same slow step, but in a leaf it changes through the day.'),
            { svg: figA2, alt: q('Ba khâu: 5, 3, 9.', 'Three steps: 5, 3, 9.') }),
          {
            id: 'b11ps-a3', type: 'open', kind: 'explain',
            prompt: q('Bà con dặn: “Đừng để chậu cây trong phòng ngủ, đêm nó hút hết oxygen, ngạt đấy.” Con giải thích với bà thế nào?', 'Grandma warns: “Never keep a plant in the bedroom. At night it uses up the oxygen and you will suffocate.” How do you explain it to her?'),
            figure: { svg: figA3, alt: q('Đêm, chậu cây cạnh giường ngủ.', 'Night, a potted plant beside a bed.') },
            points: [
              q('Bà đúng một phần: đêm cây chỉ hô hấp, có lấy oxygen.', 'She is partly right: at night plants only respire and do use oxygen.'),
              q('Một chậu cây dùng rất ít, ít hơn nhiều so với một người ngủ.', 'One pot uses very little, far less than a sleeping person.'),
              q('Phòng thoáng khí là đủ; đốt than trong phòng mới nguy hiểm.', 'An airy room is enough; burning charcoal indoors is the real danger.')
            ],
            model: q('Bà nói đúng một phần: ban đêm cây chỉ hô hấp nên có lấy oxygen. Nhưng một chậu cây dùng rất ít, ít hơn nhiều so với một người nằm ngủ cạnh bà. Phòng thoáng khí thì không sao. Thứ nguy hiểm thật là đốt than trong phòng kín.', 'Grandma is partly right: at night a plant only respires, so it does use oxygen. But one pot uses very little, far less than a person sleeping beside her. An airy room is fine. The real danger is burning charcoal in a closed room.'),
            explain: q('Hỏi “bao nhiêu” là cách gỡ nhiều nỗi lo. Đúng về loại nhưng sai về lượng thì vẫn là kết luận sai.', 'Asking “how much?” settles many worries. Right about the kind but wrong about the amount is still a wrong conclusion.')
          }
        ],
        mission: q('Gieo đậu xanh vào hai cốc như nhau. Một cốc để bên cửa sổ, một cốc để góc tối, tưới như nhau. Sau một tuần, so màu lá, độ mập và chiều cao.', 'Sow mung beans in two identical cups. Keep one at the window and one in a dark corner, watered alike. After a week compare leaf colour, sturdiness and height.')
      },
      review: {
        cards: [
          { id: 'b11ps-r1', front: q('C₄ và CAM giống nhau ở điểm nào?', 'What do C₄ and CAM share?'), back: q('Đều gom CO₂ trước rồi mới đưa cho Rubisco.', 'Both gather CO₂ before handing it to Rubisco.') },
          { id: 'b11ps-r2', front: q('C₄ và CAM khác nhau ở điểm nào?', 'How do C₄ and CAM differ?'), back: q('C₄ chia việc theo chỗ, CAM chia theo ngày đêm.', 'C₄ splits the job by place, CAM by night and day.') },
          { id: 'b11ps-r3', front: q('Hô hấp sáng xảy ra khi nào?', 'When does photorespiration happen?'), back: q('Khi nóng, CO₂ trong lá ít, Rubisco bắt nhầm O₂.', 'In heat, when leaf CO₂ is low and Rubisco grabs O₂.') },
          { id: 'b11ps-r4', front: q('Điểm bù ánh sáng là gì?', 'What is the light compensation point?'), back: q('Mức sáng mà quang hợp vừa bằng hô hấp.', 'The light level where photosynthesis equals respiration.') },
          { id: 'b11ps-r5', front: q('Khối lượng khô của cây chủ yếu từ đâu?', 'Where does a plant’s dry mass mostly come from?'), back: q('Từ CO₂ và nước, không phải từ đất.', 'From CO₂ and water, not from soil.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
