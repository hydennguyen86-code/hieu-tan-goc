/* Lesson: p11-interference — Giao thoa sóng, giao thoa ánh sáng (Vật lí 11, Chương II, Bài 12). */
/* Kiến thức chuẩn của chương trình Vật lí 11; mọi số liệu, tên người, tình huống là giả sử, tự đặt. Không chép câu chữ hay bài tập của sách.
 * Không dùng câu sinh theo tham số (hình phải vẽ theo từng tình huống). Không dùng PhET. Hình vẽ từ số liệu, test đo lại từ SVG.
 * Video: tên và link lấy từ YouTube ngày 2026-12-27, chưa ai xem hết. */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card, M = KL.widgets['p11-interference/meet-lab'].model, D = M.draw;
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
  var rings = M.rings, stripes = M.stripes, r1 = M.draw.r1;
  function wav(x, y, w, h, n, c, flip) { var d = '', i, N = 80; for (i = 0; i <= N; i++) d += (i ? ' L' : 'M') + r1(x + w * i / N) + ',' + r1(y - (flip ? -1 : 1) * h * Math.sin(2 * Math.PI * n * i / N)); return path(d, c, 4); }
  function hump(x, y, w, h, c) { var d = '', i; for (i = 0; i <= 40; i++) d += (i ? ' L' : 'M') + r1(x - w + 2 * w * i / 40) + ',' + r1(y - h * (1 - Math.cos(2 * Math.PI * i / 40)) / 2); return path(d, c, 4); }
  function speaker(x, y, c) { return tile(x - 20, y - 26, 40, 52, c || '#475569') + '<circle cx="' + x + '" cy="' + (y + 6) + '" r="12" fill="#cbd5e1" stroke="' + INK + '" stroke-width="3"/><circle cx="' + x + '" cy="' + (y - 14) + '" r="5" fill="#cbd5e1"/>'; }
  function ear(x, y, k) { return '<circle cx="' + x + '" cy="' + y + '" r="' + k + '" fill="#fde68a" stroke="' + INK + '" stroke-width="3"/>'; }

  var figHook = card(speaker(130, 34) + speaker(270, 34) + [40, 120, 200, 280, 360].map(function (x, i) { return ear(x, 104, i % 2 ? 8 : 15); }).join('') + go(60, 138, 340, 138, RED) + lab(200, 168, 'to, nhỏ, to, nhỏ, to', 'loud, soft, loud, soft, loud', RED), 206);

  /* learning part 1 */
  var figAdd = card(hump(70, 60, 44, 24, BLUE) + go(96, 26, 132, 26, BLUE) + hump(190, 60, 44, 24, GREEN) + go(168, 26, 134, 26, GREEN) + big(258, 58, '=', INK, 32) + hump(332, 72, 46, 52, RED) + lab(120, 98, 'hai bướu gặp', 'two humps meet') + lab(312, 110, 'cao gấp đôi', 'twice as tall', RED), 146);
  var figCancel = card(wav(20, 34, 110, 20, 2, BLUE) + wav(20, 92, 110, 20, 2, GREEN) + big(150, 72, '=', INK, 32) + wav(172, 62, 90, 40, 2, RED) + wav(286, 34, 90, 16, 2, BLUE) + wav(286, 80, 90, 16, 2, GREEN, true) + path('M286,114 H376', RED, 5) + lab(110, 146, 'cùng nhịp: mạnh', 'in step: strong', RED) + lab(312, 146, 'ngược: lặng', 'opposed: still', INK), 182);
  var figTwin = card('<g>' + rings(150, 70, 4, 16, '#60a5fa') + rings(250, 70, 4, 16, '#4ade80') + '</g>' + dot(150, 70, 7, BLUE) + dot(250, 70, 7, GREEN) + big(56, 80, 'f', INK, 30) + big(344, 80, 'f', INK, 30) + lab(200, 162, 'lệch nhịp không đổi', 'a fixed offset'), 198);

  /* learning part 2 */
  function paths(txt, vi, en, col) { return dot(50, 34, 10, BLUE) + dot(50, 106, 10, GREEN) + path('M50,34 L230,70', '#2563eb', 4) + path('M50,106 L230,70', '#16a34a', 4) + dot(230, 70, 10, col) + big(140, 32, 'd₁', BLUE, 26) + big(140, 124, 'd₂', GREEN, 26) + big(316, 50, txt, col, 25) + lab(316, 92, vi, en, col); }
  var figMax = card(paths('0, λ, 2λ…', 'mạnh nhất', 'strongest', RED), 140);
  var figMin = card(paths('½λ, 1½λ…', 'đứng yên', 'still', INK), 140);
  var figMap = card(tile(70, 10, 260, 116, '#e0f2fe') + path('M200,118 V18', RED, 5) + path('M182,118 Q170,70 124,20 M218,118 Q230,70 276,20', RED, 5) + path('M192,118 Q186,66 162,18 M208,118 Q214,66 238,18', '#64748b', 2.5) + dot(174, 116, 8, BLUE) + dot(226, 116, 8, GREEN) + lab(200, 154, 'đỏ mạnh, xám lặng', 'red strong, grey still', RED), 190);

  /* learning part 3 */
  var figYoung = card(dot(30, 62, 11, ORANGE) + path('M96,12 V44 M96,54 V70 M96,80 V112', INK, 7) + path('M40,62 L94,49 M40,62 L94,75 M100,49 L268,30 M100,49 L268,94 M100,75 L268,30 M100,75 L268,94', '#f59e0b', 2.5) + '<g transform="translate(272,0)">' + '<rect x="0" y="8" width="34" height="108" rx="5" fill="#0f172a"/>' + [16, 40, 57, 74, 98].map(function (y) { return '<rect x="4" y="' + y + '" width="26" height="9" rx="4" fill="#fde047"/>'; }).join('') + '</g>' + lab(96, 140, 'hai khe', 'two slits') + lab(290, 140, 'vân sáng, tối', 'bright and dark'), 176);
  var figFringe = card(stripes(30, 14, 340, 54, 44, '#fde047') + path('M200,84 H244 M200,76 v16 M244,76 v16', RED, 4) + big(222, 118, 'i', RED, 30) + big(100, 118, 'i = λD/a', INK, 28), 134);

  /* questions */
  var figC1 = card(hump(90, 50, 50, 30, BLUE) + go(116, 14, 160, 14, BLUE) + '<g transform="translate(0,100) scale(1,-1)">' + hump(300, 50, 50, 30, RED) + '</g>' + go(274, 90, 230, 90, RED) + big(200, 60, '?', INK, 34), 112);
  function lamp(x, c) { return path('M' + x + ',0 V24', INK, 4) + '<circle cx="' + x + '" cy="38" r="15" fill="' + c + '" stroke="' + INK + '" stroke-width="3"/>'; }
  var figC2 = card(lamp(110, '#fde047') + lamp(290, '#fde047') + path('M96,58 L70,84 M110,60 V86 M124,58 L150,84 M276,58 L250,84 M290,60 V86 M304,58 L330,84', '#f59e0b', 4) + tile(40, 98, 320, 20, '#fef9c3') + lab(200, 146, 'tường sáng đều', 'an evenly lit wall'), 182);
  var figP1 = card(speaker(50, 36) + speaker(50, 104) + path('M74,36 L300,60', '#2563eb', 4) + path('M74,104 L300,60', '#16a34a', 4) + ear(312, 60, 14) + big(190, 32, '3 m', BLUE, 26) + big(190, 114, '5 m', GREEN, 26) + big(340, 114, 'λ = 2 m', RED, 24), 144);
  var figP2 = card(speaker(60, 60) + speaker(340, 60) + ear(200, 60, 15) + wav(92, 60, 84, 16, 2, BLUE) + wav(224, 60, 84, 16, 2, RED, true) + lab(60, 118, 'như cũ', 'as before', BLUE) + lab(316, 118, 'đảo dây', 'wires swapped', RED), 154);
  var figP3 = card('<rect x="0" y="70" width="400" height="26" fill="#fcd34d"/><rect x="0" y="96" width="400" height="34" fill="#7dd3fc"/>' + go(60, 10, 120, 66, INK) + path('M120,70 L176,14 M120,70 L140,96 L160,70 L216,14', RED, 4) + lab(312, 34, 'màng dầu', 'thin oil film', ORANGE) + lab(300, 156, 'nước mưa', 'rain water', BLUE), 192);
  var figP4 = card(path('M60,12 V50 M60,60 V74 M60,84 V122', INK, 7) + path('M66,55 L330,40 M66,79 L330,40', '#f59e0b', 3) + path('M340,10 V124', INK, 6) + path('M66,134 H334', RED, 3) + big(200, 122, 'D = 3 m', RED, 25) + big(26, 76, 'a', BLUE, 28) + big(372, 50, 'i?', RED, 28), 146);
  var figP5 = card([['A', 4], ['B', 8], ['C', 2], ['D', 3]].map(function (r, i) { return tile(8 + i * 97, 12, 93, 52, '#f8fafc') + big(54.5 + i * 97, 48, r[1] + ' cm', BLUE, 27) + big(54.5 + i * 97, 96, r[0], INK, 26); }).join(''), 112);
  var figP6 = card(wav(20, 34, 130, 16, 2, BLUE) + wav(20, 92, 130, 16, 2, GREEN) + big(186, 42, '7', BLUE, 28) + big(186, 100, '7', GREEN, 28) + go(230, 62, 274, 62, INK) + big(320, 74, '?', RED, 38), 122);
  var figA1 = card(tile(20, 20, 50, 26, '#1e293b') + path('M34,20 V4 M56,20 V4', INK, 4) + path('M250,8 V110', '#92400e', 10) + go(76, 36, 240, 50, BLUE) + go(240, 60, 172, 84, RED) + go(74, 46, 150, 84, BLUE) + tile(150, 88, 34, 24, '#e2e8f0') + lab(92, 144, 'sóng thẳng', 'straight wave', BLUE) + lab(290, 144, 'sóng dội tường', 'off the wall', RED), 180);
  var figA2 = card(rings(70, 52, 2, 20, '#60a5fa') + rings(120, 52, 2, 20, '#4ade80') + dot(70, 52, 7, BLUE) + dot(120, 52, 7, GREEN) + '<circle cx="300" cy="54" r="46" fill="#e2e8f0" stroke="' + INK + '" stroke-width="3"/>' + path('M300,54 L336,28', RED, 7) + path('M300,54 L342,44', '#f59e0b', 7) + path('M300,54 L343,62', '#16a34a', 7) + path('M300,54 L334,80', '#2563eb', 7) + '<circle cx="300" cy="54" r="12" fill="#fff" stroke="' + INK + '" stroke-width="3"/>' + lab(95, 132, 'hai ngón tay', 'two fingertips') + lab(300, 132, 'đĩa CD', 'a CD'), 168);
  var figA3 = card(wav(20, 40, 130, 22, 2, '#64748b') + wav(20, 100, 130, 22, 2, RED, true) + big(178, 78, '=', INK, 34) + path('M206,70 H280', GREEN, 6) + ear(334, 70, 26) + path('M306,64 q28,-50 56,0', INK, 7) + tile(298, 58, 14, 28, '#475569') + tile(356, 58, 14, 28, '#475569') + lab(110, 148, 'ồn và âm ngược', 'noise, mirrored') + lab(310, 148, 'êm', 'quiet', GREEN), 184);
  var figSummary = card(rings(60, 52, 2, 20, '#60a5fa') + rings(110, 52, 2, 20, '#4ade80') + dot(60, 52, 7, BLUE) + dot(110, 52, 7, GREEN) + stripes(190, 26, 190, 52, 34, '#fde047') + lab(100, 126, 'hiệu đường đi', 'path difference') + lab(285, 126, 'vân giao thoa', 'stripes', ORANGE), 162);
  function mc(id, kind, prompt, options, explain, figure) {   // options: [text, feedback, true for the right one]
    var o = { id: id, type: 'mcq', kind: kind, prompt: prompt, options: options.map(function (x) { var r = { text: x[0], feedback: x[1] }; if (x[2]) r.correct = true; return r; }), explain: explain };
    if (figure) o.figure = figure;
    return o;
  }

  KL.registerLesson({
    id: 'p11-interference',
    version: 1,
    minutes: 40,
    summary: q('Con xem hai sóng gặp nhau: chỗ mạnh gấp đôi, chỗ lặng hẳn, và vì sao vệt dầu có bảy sắc.', 'See two waves meet: twice as strong here, dead still there, and why oil films show rainbow colours.'),
    terms: [q('giao thoa', 'interference'), q('hiệu đường đi', 'path difference'), q('nguồn kết hợp', 'coherent sources'), q('khoảng vân', 'fringe spacing')],
    videos: [
      { kind: 'video', lang: 'vi', source: 'Thầy Nguyễn Chí Sơn', verified: '2026-12-27', title: q('Vật lí 11, Bài 12: Giao thoa sóng', 'Grade 11 physics: interference (Vietnamese)'), url: 'https://www.youtube.com/watch?v=YYeuy8TeGTs' },
      { kind: 'video', lang: 'en', source: 'MIT Physics Instructional Resources Lab', verified: '2026-12-27', title: q('Giao thoa trong khay nước (tiếng Anh)', 'Ripple Tank: Interference of Two Point Sources (P1) [3B50.20]'), url: 'https://www.youtube.com/watch?v=UMkAXvWIRY4' }
    ],
    steps: {
      hook: {
        scenario: q('Hai loa giống nhau cùng phát một nốt kéo dài. Mai đi ngang trước hai loa và nghe to, nhỏ, rồi lại to, dù không ai chỉnh gì.', 'Two identical speakers play the same long note. Mai walks across in front of them and hears loud, soft, then loud again, though nobody touches a knob.'),
        prompt: q('Vì sao có chỗ gần như không nghe gì?', 'Why are there spots with almost no sound?'),
        figure: { svg: figHook, alt: q('Hai loa, người đi ngang nghe to nhỏ xen kẽ.', 'Two speakers; someone walking across hears loud and soft in turn.') },
        options: [
          { text: q('Tai Mai mỏi, lúc nghe lúc không', 'Mai’s ears get tired now and then') },
          { text: q('Ở đó hai âm triệt nhau', 'There the two sounds cancel') },
          { text: q('Loa lúc to lúc nhỏ', 'The speakers go loud and soft') }
        ],
        answer: 1,
        reveal: q('Âm cộng với âm có thể thành im lặng. Tới chỗ ấy, sóng của loa này đang nén thì sóng của loa kia đang giãn, hai bên xoá nhau. Bước thêm vài bước, chúng lại cùng nén, và nghe to hơn cả một loa. Bài này học cách đoán chỗ nào to, chỗ nào lặng.', 'Sound plus sound can make silence. At that spot one speaker’s wave squeezes just as the other’s stretches, and they wipe each other out. A few steps on they squeeze together, louder than a single speaker. This lesson shows how to predict the loud and the silent places.')
      },
      explore: {
        intro: q('Con đoán trước, kết quả hiện sau. Mỗi câu chỉ tính lần đoán đầu.', 'Guess first, then see the result. Only the first guess of each case counts.'),
        widget: 'p11-interference/meet-lab',
        tasks: [
          { id: 'p11in-t1', auto: true, text: q('Mở Mạnh hay lặng? Đoán đúng ngay lần đầu ở 4 câu.', 'Open Strong or still? Get 4 cases right on the first guess.') },
          { id: 'p11in-t2', auto: true, text: q('Mở Vân rộng hay hẹp? Đoán đúng ngay lần đầu ở 4 câu.', 'Open Wider or closer? Get 4 cases right on the first guess.') },
          { id: 'p11in-t3', auto: false, text: q('Tự trả lời rồi đánh dấu: con từng thấy màu cầu vồng trên thứ gì mỏng?', 'Answer for yourself, then tick: on what thin things have you seen rainbow colours?') }
        ]
      },
      why: {
        blocks: [
          {
            type: 'chain',
            title: q('Khi hai sóng gặp nhau', 'When two waves meet'),
            items: [
              { svg: figAdd, alt: q('Hai bướu gặp nhau thành một bướu cao gấp đôi.', 'Two humps meet and make one twice as tall.'), text: q('Ở chỗ gặp nhau, li độ của hai sóng cộng lại. Qua khỏi nhau, mỗi sóng đi tiếp, không sứt mẻ gì.', 'Where they meet, their displacements add. Once past, each wave goes on, quite unharmed.') },
              { svg: figCancel, alt: q('Hai sóng cùng nhịp thành sóng lớn; ngược nhịp thành đường phẳng.', 'Two waves in step make a big one; opposite ones make a flat line.'), text: q('Đỉnh gặp đỉnh thì rung mạnh gấp đôi. Đỉnh gặp đáy thì triệt nhau, đứng yên. Đó là **giao thoa**.', 'Crest on crest shakes twice as hard. Crest on trough cancels to stillness. This is **interference**.') },
              { svg: figTwin, alt: q('Hai nguồn cùng tần số toả sóng tròn.', 'Two sources of the same frequency send out round waves.'), text: q('Muốn chỗ mạnh, chỗ lặng nằm yên, hai nguồn phải cùng tần số và lệch nhịp không đổi: **nguồn kết hợp**.', 'For strong and still places to stay put, the sources need one frequency and a fixed offset: **coherent sources**.') }
            ]
          },
          { type: 'check', question: mc('p11in-c1', 'predict',
            q('Trên một sợi dây dài, một bướu nhô lên chạy sang phải, một bướu lõm xuống to y vậy chạy sang trái. Sau khi gặp nhau, chuyện gì xảy ra?', 'On a long rope an upward hump runs right and an equal downward one runs left. What happens after they meet?'),
            [
              [q('Cả hai biến mất hẳn', 'Both vanish for good'), q('Lúc dây phẳng, các điểm trên dây có đang chuyển động không?', 'When the rope is flat, are its points moving?')],
              [q('Mỗi bướu chạy tiếp như chưa có gì', 'Each runs on as if nothing happened'), q('Dây phẳng trong chớp mắt, rồi hai bướu lại hiện ra.', 'The rope is flat for an instant, then both reappear.'), true],
              [q('Hai bướu dội ngược lại như hai viên bi', 'They bounce back like two marbles'), q('Bi va nhau vì không chui qua nhau được. Sóng thì sao?', 'Marbles collide as they cannot pass through. Can waves?')],
              [q('Chúng dính lại thành một bướu đứng im giữa dây', 'They stick together as one hump, still in the middle'), q('Năng lượng đang chạy thì có tự đứng lại không?', 'Would travelling energy just stop?')]
            ],
            q('Nhờ vậy mà trong phòng đông, tiếng của nhiều người đi xuyên qua nhau và con vẫn nghe rõ bạn mình.', 'That is why, in a crowded room, voices pass through each other and you can still hear your friend.'),
            { svg: figC1, alt: q('Bướu nhô chạy sang phải, bướu lõm chạy sang trái.', 'An upward hump runs right, a downward one runs left.') }) },
          {
            type: 'chain',
            title: q('Chỗ nào mạnh, chỗ nào lặng?', 'Where is it strong, where still?'),
            items: [
              { svg: figMax, alt: q('Hiệu đường đi 0, λ, 2λ thì mạnh nhất.', 'Path differences 0, λ, 2λ give the strongest shaking.'), text: q('Lấy d₂ − d₁, gọi là **hiệu đường đi**. Nếu bằng số nguyên lần λ, hai đỉnh tới cùng lúc: rung mạnh nhất.', 'Take d₂ − d₁, the **path difference**. If it is a whole number of λ, crests arrive together: strongest shaking.') },
              { svg: figMin, alt: q('Hiệu đường đi nửa λ, một rưỡi λ thì đứng yên.', 'Path differences of half λ or one and a half λ give stillness.'), text: q('Nếu lẻ ra đúng nửa bước sóng, đỉnh của sóng này gặp đáy của sóng kia: đứng yên.', 'If half a wavelength is left over, one wave’s crest meets the other’s trough: stillness.') },
              { svg: figMap, alt: q('Từ giữa hai nguồn, các đường rung mạnh toả ra.', 'Lines of strong shaking fan out between two sources.'), text: q('Nối các điểm mạnh lại được những đường cong toả ra, xen giữa là các đường lặng. Chúng nằm yên trên mặt nước.', 'Join the strong points and you get curves fanning out, with still lines between. They stay fixed on the water.') }
            ]
          },
          { type: 'check', question: mc('p11in-c2', 'explain',
            q('Phòng có hai bóng đèn, ánh sáng cũng là sóng. Vậy sao trên tường không thấy vệt sáng, vệt tối xen kẽ?', 'A room has two lamps, and light is a wave. So why are there no bright and dark stripes on the wall?'),
            [
              [q('Vì ánh sáng đèn không phải là sóng', 'Because lamp light is not a wave'), q('Qua hai khe hẹp, ánh sáng đèn có tạo vân không?', 'Through two narrow slits, does lamp light make stripes?')],
              [q('Vì tường hút hết ánh sáng của một đèn', 'Because the wall absorbs one lamp’s light'), q('Tắt một đèn, tường có tối đi không?', 'Turn one lamp off. Does the wall get darker?')],
              [q('Vì hai đèn lệch nhịp nhau mỗi lúc một khác', 'Because the lamps’ offset keeps changing'), q('Vân nhảy chỗ hàng tỉ lần mỗi giây, mắt chỉ thấy sáng đều.', 'Stripes jump billions of times a second; you see even light.'), true],
              [q('Vì hai đèn ở quá gần nhau nên ánh sáng lẫn vào nhau hết', 'Because the lamps are too close, so the light all mixes up'), q('Hai khe trong thí nghiệm còn gần nhau hơn nhiều. Có vân không?', 'The slits in the experiment are far closer. Are there stripes?')]
            ],
            q('Vì thế phải cho ánh sáng của một nguồn đi qua hai khe: hai nửa ấy luôn giữ đúng nhịp với nhau.', 'So one source is sent through two slits: its two halves always keep the same step.'),
            { svg: figC2, alt: q('Hai bóng đèn chiếu lên bức tường sáng đều.', 'Two lamps light a wall evenly.') }) },
          {
            type: 'chain',
            title: q('Ánh sáng cũng giao thoa', 'Light interferes too'),
            items: [
              { svg: figYoung, alt: q('Ánh sáng qua hai khe hẹp tạo vân sáng tối trên màn.', 'Light through two narrow slits makes bright and dark stripes.'), text: q('Năm 1801, Young cho ánh sáng qua hai khe hẹp và thấy các **vân** sáng, tối. Vậy ánh sáng là sóng.', 'In 1801 Young sent light through two narrow slits and saw bright and dark **fringes**. So light is a wave.') },
              { svg: figFringe, alt: q('Khoảng cách hai vân sáng liền nhau là i.', 'The gap between neighbouring bright stripes is i.'), text: q('**Khoảng vân** i = λD/a, D từ khe tới màn, a giữa hai khe. Đo i bằng thước là ra bước sóng ánh sáng.', '**Fringe spacing** i = λD/a: D from slits to screen, a between slits. Measure i with a ruler and you get light’s wavelength.') }
            ]
          },
          { type: 'callout', kind: 'myth', text: q('“Chỗ lặng làm mất năng lượng.” Sai. Năng lượng dồn sang chỗ mạnh: ở đó biên độ gấp đôi, năng lượng gấp bốn.', '“Still places destroy energy.” False. It goes to the strong places: twice the amplitude there means four times the energy.') }
        ]
      },
      summary: {
        figure: { svg: figSummary, alt: q('Hai nguồn sóng và các vân giao thoa.', 'Two wave sources and interference stripes.') },
        keyPoints: [
          { svg: figCancel, alt: q('Cộng và triệt.', 'Adding and cancelling.'), text: q('Hai sóng gặp nhau thì li độ cộng lại.', 'When waves meet, displacements add.') },
          { svg: figMax, alt: q('Hiệu đường đi.', 'Path difference.'), text: q('Hiệu đường đi nguyên lần λ: mạnh. Lẻ nửa: lặng.', 'Whole λ apart: strong. Half left over: still.') },
          { svg: figFringe, alt: q('Khoảng vân.', 'Fringe spacing.'), text: q('Khoảng vân i = λD/a.', 'Fringe spacing i = λD/a.') }
        ],
        links: [
          { lesson: 'p11-waves', note: q('Bước sóng và nhịp của sóng là chìa khoá để đoán chỗ mạnh, chỗ lặng.', 'Wavelength and step are the key to strong and still places.') },
          { lesson: 'p11-oscillation', note: q('Mỗi điểm trong vùng giao thoa vẫn dao động điều hoà.', 'Each point in the pattern still moves in simple harmonic motion.') }
        ]
      },
      practice: {
        questions: [
          mc('p11in-p1', 'find-error',
            q('Hai loa cùng nhịp, bước sóng âm hai mét. Tú đứng cách loa này ba mét, loa kia năm mét. Tú nói: “Lệch nhau thì chắc chắn nghe nhỏ.” Tú sai ở đâu?', 'Two speakers are in step; the sound’s wavelength is two metres. Tu stands three metres from one, five metres from the other, and says: “The paths differ, so it must be soft.” What is wrong?'),
            [
              [q('Phải cộng hai quãng đường, không phải trừ', 'The two paths should be added, not subtracted'), q('Cái gì quyết định hai đỉnh có tới cùng lúc: tổng hay hiệu?', 'What decides whether crests arrive together: sum or difference?')],
              [q('Âm không giao thoa, chỉ nước mới có', 'Sound does not interfere, only water does'), q('Mai đi trước hai loa ở đầu bài đã nghe gì?', 'What did Mai hear in the opening story?')],
              [q('Khoảng cách không ảnh hưởng gì cả', 'Distance has no effect at all'), q('Bước sang bên một chút, âm có đổi không?', 'Step aside a little. Does the sound change?')],
              [q('Lệch đúng một bước sóng thì vẫn khớp nhịp', 'Off by exactly one wavelength is still in step'), q('5 − 3 = 2, trọn một bước sóng: đỉnh vẫn gặp đỉnh.', '5 − 3 = 2, one whole wavelength: crest still meets crest.'), true]
            ],
            q('Ở nơi xa hơn một chút, sóng từ loa xa yếu hơn, nên chỗ lặng thật ít khi im hoàn toàn.', 'The wave from the further speaker is a bit weaker, so real quiet spots are rarely fully silent.'),
            { svg: figP1, alt: q('Hai loa cách tai ba mét và năm mét, bước sóng hai mét.', 'Speakers three and five metres from an ear, wavelength two metres.') }),
          mc('p11in-p2', 'what-if',
            q('Nghe ở chính giữa hai loa thì tiếng to nhất. Thợ lắp đảo hai đầu dây của một loa, nên màng loa ấy đi vào khi loa kia đi ra. Giờ nghe ở giữa thế nào?', 'Halfway between two speakers the sound is loudest. A fitter swaps the wires of one, so its cone moves in when the other moves out. How is it halfway now?'),
            [
              [q('To hơn nữa, vì có thêm chuyển động', 'Louder still, as there is more motion'), q('Một bên nén, một bên giãn thì không khí ở giữa làm sao?', 'One squeezes, one stretches. What does the air in between do?')],
              [q('Vẫn thế, vì đường đi không đổi', 'The same, as the paths have not changed'), q('Đường đi bằng nhau, nhưng lúc xuất phát có cùng nhịp không?', 'The paths are equal, but do the waves start in step?')],
              [q('Rất nhỏ, nhất là tiếng trầm', 'Very soft, above all the bass'), q('Đi quãng bằng nhau nhưng xuất phát ngược nhịp thì triệt nhau.', 'Equal paths but opposite starts: they cancel.'), true],
              [q('Nốt nhạc cao lên', 'The note gets higher'), q('Đảo dây có làm màng loa rung nhanh hơn không?', 'Does swapping wires make the cone shake faster?')]
            ],
            q('Dàn loa nghe thiếu tiếng trầm thì thử kiểm tra màu dây đỏ, đen ở hai loa trước.', 'If a stereo lacks bass, first check the red and black wires on both speakers.'),
            { svg: figP2, alt: q('Hai loa, một loa bị đảo dây, tai ở giữa.', 'Two speakers, one with swapped wires, an ear in the middle.') }),
          mc('p11in-p3', 'explain',
            q('Sau mưa, giọt dầu máy loang trên vũng nước hiện ra đủ màu, dù dầu vốn gần như trong suốt. Vì sao?', 'After rain, a drop of motor oil spreads on a puddle and shows many colours, though the oil is almost clear. Why?'),
            [
              [q('Vì trong dầu có nhiều loại phẩm màu', 'Because the oil has many dyes in it'), q('Nhìn chai dầu từ bên ngoài, con có thấy bảy màu không?', 'Looking at the oil in its bottle, do you see seven colours?')],
              [q('Vì ánh sáng dội từ hai mặt màng', 'Because light bounces off both its faces'), q('Chỗ dày chỗ mỏng, mỗi chỗ một màu được mạnh lên.', 'At each thickness a different colour is made stronger.'), true],
              [q('Vì nước mưa nhuộm màu dầu', 'Because rain water dyes the oil'), q('Nước mưa có màu gì?', 'What colour is rain water?')],
              [q('Vì mắt bị chói nên tưởng tượng ra màu', 'Because glare makes your eyes imagine colours'), q('Chụp bằng máy ảnh có thấy màu không?', 'Does a camera catch the colours?')]
            ],
            q('Bong bóng xà phòng, cánh bướm xanh óng, lớp tráng tím trên kính cũng có màu nhờ cách này.', 'Soap bubbles, shiny blue butterfly wings and the purple coating on glasses get colours in this way too.'),
            { svg: figP3, alt: q('Tia sáng dội từ mặt trên và mặt dưới của màng dầu.', 'Light bounces off the top and the bottom of an oil film.') }),
          {
            id: 'p11in-p4', type: 'numeric', kind: 'compute',
            prompt: q('Ánh sáng cam có λ = 0,6 µm đi qua hai khe cách nhau a = 0,3 mm. Màn cách khe D = 3 m. Khoảng vân là bao nhiêu mm?', 'Orange light with λ = 0.6 µm goes through two slits a = 0.3 mm apart. The screen is D = 3 m away. What is the fringe spacing in mm?'),
            figure: { svg: figP4, alt: q('Hai khe cách nhau a, màn cách 3 m, khoảng vân i chưa biết.', 'Two slits a apart, a screen 3 m away, spacing i unknown.') },
            answer: 6, tolerance: 0, unit: q('mm', 'mm'),
            commonErrors: [
              { value: 1.8, feedback: q('Con quên chia cho khoảng cách hai khe.', 'You forgot to divide by the slit distance.') },
              { value: 0.06, feedback: q('Con đổi chỗ D và a rồi. Màn xa hơn thì vân phải rộng hơn.', 'You swapped D and a. A further screen must give wider stripes.') }
            ],
            wrongFeedback: q('Dùng i = λD/a. Với λ tính bằng µm, D bằng m, a bằng mm thì i ra mm.', 'Use i = λD/a. With λ in µm, D in m and a in mm, i comes out in mm.'),
            hint: q('Nhân λ với D trước, rồi chia cho a.', 'Multiply λ by D first, then divide by a.'),
            explain: q('0,6 × 3 : 0,3 = 6 mm. Bước sóng nhỏ hơn sợi tóc cả trăm lần mà đo được bằng thước học sinh.', '0.6 × 3 ÷ 0.3 = 6 mm. A wavelength a hundred times thinner than a hair, measured with a school ruler.')
          },
          {
            id: 'p11in-p5', type: 'order', kind: 'predict',
            prompt: q('Hai nguồn cùng nhịp tạo sóng nước dài 8 cm. Thẻ ghi hiệu đường đi tới bốn điểm. Xếp từ điểm rung mạnh nhất đến yếu nhất.', 'Two sources in step make water waves 8 cm long. The cards give the path difference at four points. Order them from strongest shaking to weakest.'),
            figure: { svg: figP5, alt: q('Hiệu đường đi: A 4 cm, B 8 cm, C 2 cm, D 3 cm.', 'Path differences: A 4 cm, B 8 cm, C 2 cm, D 3 cm.') },
            items: [
              { text: q('Điểm B', 'Point B') },
              { text: q('Điểm C', 'Point C') },
              { text: q('Điểm D', 'Point D') },
              { text: q('Điểm A', 'Point A') }
            ],
            wrongFeedback: q('Đừng xếp theo số lớn nhỏ. Xem mỗi số gần trọn bước hay gần nửa bước.', 'Do not sort by size. See whether each is near a whole or a half wavelength.'),
            hint: q('Nửa bước sóng ở đây là 4 cm: tệ nhất.', 'Half a wavelength here is 4 cm: the worst case.'),
            explain: q('8 là trọn một bước, khớp hẳn. 2 còn cách nửa bước khá xa, 3 đã sát, 4 thì triệt nhau.', '8 is one whole wavelength, a perfect match. 2 is still well short of half, 3 is close, and 4 cancels.')
          },
          mc('p11in-p6', 'compute',
            q('Hai sóng nước cùng biên độ 7 mm gặp nhau. Ở điểm rung mạnh nhất, biên độ là bao nhiêu?', 'Two water waves, each of amplitude 7 mm, meet. What is the amplitude at the point that shakes the most?'),
            [
              [q('14 mm', '14 mm'), q('Đỉnh chồng lên đỉnh: 7 + 7.', 'Crest on top of crest: 7 + 7.'), true],
              [q('7 mm', '7 mm'), q('Đó là khi chỉ có một sóng.', 'That is with only one wave.')],
              [q('49 mm', '49 mm'), q('Hai li độ cộng với nhau hay nhân với nhau?', 'Do displacements add or multiply?')],
              [q('0 mm', '0 mm'), q('Đó là chỗ đỉnh gặp đáy.', 'That is where crest meets trough.')]
            ],
            q('Biên độ gấp đôi nên năng lượng rung ở đó gấp bốn lần của một sóng.', 'With twice the amplitude, the shaking energy there is four times that of one wave.'),
            { svg: figP6, alt: q('Hai sóng biên độ 7 mm gặp nhau, kết quả chưa biết.', 'Two waves of 7 mm meet; the result is unknown.') })
        ]
      },
      apply: {
        intro: q('Wifi chập chờn, đĩa CD óng ánh, tai nghe chống ồn: đều là chuyện sóng cộng sóng.', 'Patchy wifi, shiny CDs, noise-cancelling headphones: all are waves adding to waves.'),
        questions: [
          mc('p11in-a1', 'real-world',
            q('Ở góc phòng Lan, wifi rất yếu tại đúng một chỗ, nhích đi là có sóng lại. Lan nên làm gì trước?', 'In a corner of Lan’s room wifi is very weak at just one spot; a little way off it is back. What should Lan do first?'),
            [
              [q('Dời máy đi một gang tay', 'Move the laptop a hand’s width'), q('Sóng thẳng và sóng dội tường triệt nhau ở đúng chỗ ấy.', 'The straight wave and the one off the wall cancel right there.'), true],
              [q('Mua gói mạng đắt hơn', 'Buy a more expensive internet plan'), q('Cách đó một chút sóng vẫn tốt. Vậy lỗi ở gói mạng không?', 'A little way off it works well. So is the plan to blame?')],
              [q('Đặt thêm tấm kim loại sau máy', 'Put a metal sheet behind the laptop'), q('Kim loại làm sóng dội nhiều hơn hay ít hơn?', 'Does metal cause more bouncing or less?')],
              [q('Ngồi yên đó chờ sóng mạnh lên', 'Sit still and wait for it to get stronger'), q('Máy phát và tường không dời đi thì chỗ lặng có dời không?', 'If router and walls stay, does the dead spot move?')]
            ],
            q('Bước sóng wifi khoảng 12 cm hoặc 6 cm, nên nhích vài xen-ti-mét là đủ ra khỏi chỗ lặng.', 'Wifi waves are about 12 cm or 6 cm long, so a few centimetres are enough to leave a dead spot.'),
            { svg: figA1, alt: q('Sóng wifi tới máy theo đường thẳng và đường dội tường.', 'Wifi reaches the laptop directly and off a wall.') }),
          mc('p11in-a2', 'connect',
            q('Chạm hai ngón tay đều nhịp xuống nước, thấy các đường lặng toả ra. Nghiêng đĩa CD, thấy dải màu. Hai chuyện giống nhau ở đâu?', 'Tap two fingertips in time on water and still lines fan out. Tilt a CD and bands of colour appear. What do they share?'),
            [
              [q('Cả hai cần có nước', 'Both need water'), q('Trên đĩa CD có nước không?', 'Is there water on a CD?')],
              [q('Cả hai đều do vật có màu sẵn', 'Both come from colours already there'), q('Nhìn thẳng vào đĩa, dải màu có còn không?', 'Look straight at the disc. Are the bands still there?')],
              [q('Cả hai đều cần có hai bàn tay cùng làm một lúc', 'Both need two hands working together at once'), q('Ai đang gõ lên đĩa CD?', 'Who is tapping on the CD?')],
              [q('Nhiều sóng gặp nhau, chỗ cộng chỗ triệt', 'Many waves meet and add or cancel'), q('Các rãnh trên đĩa là hàng nghìn “khe” rất sít nhau.', 'The tracks on the disc act as thousands of close “slits”.'), true]
            ],
            q('Máy quang phổ dùng tấm kẻ hàng nghìn vạch như thế để đọc xem ngôi sao có chất gì.', 'Spectrometers use plates with thousands of such lines to read what stars are made of.'),
            { svg: figA2, alt: q('Hai vòng sóng nước và đĩa CD có dải màu.', 'Two sets of ripples and a CD with colour bands.') }),
          {
            id: 'p11in-a3', type: 'open', kind: 'explain',
            prompt: q('Tai nghe chống ồn có micro nghe tiếng ồn bên ngoài rồi phát thêm một âm nữa. Thêm âm sao lại êm hơn? Con giải thích.', 'Noise-cancelling headphones listen to the noise with a microphone, then play one more sound. How can adding sound make it quieter? Explain.'),
            figure: { svg: figA3, alt: q('Sóng ồn và sóng ngược cộng lại thành đường phẳng, tai nghe êm.', 'Noise and its mirror image add to a flat line; the ear hears quiet.') },
            points: [
              q('Micro ghi hình dạng sóng của tiếng ồn.', 'The microphone records the shape of the noise wave.'),
              q('Loa phát sóng y hệt nhưng ngược nhịp, đỉnh đúng lúc đáy.', 'The speaker plays the same wave upside down, crest on trough.'),
              q('Hai sóng cộng lại gần bằng không nên tai thấy êm.', 'The two add up to almost nothing, so the ear hears quiet.')
            ],
            model: q('Tiếng ồn là sóng nén giãn. Micro đo được sóng ấy, mạch điện lật ngược nó rồi cho loa phát ra. Khi tiếng ồn đang nén thì loa làm giãn, hai bên cộng lại gần bằng không. Tiếng ù đều của máy bay dễ triệt, tiếng nói bất chợt thì khó hơn.', 'Noise is a wave of squeezing and stretching. The microphone measures it, a circuit flips it, and the speaker plays it. When the noise squeezes, the speaker stretches, and the sum is close to nothing. A plane’s steady hum is easy to cancel; sudden speech is harder.'),
            explain: q('Đeo tai nghe chống ồn khi qua đường rất nguy hiểm: tiếng động cơ cũng bị triệt mất.', 'Wearing them while crossing a road is dangerous: engine noise is cancelled too.')
          }
        ],
        mission: q('Đổ nước vào khay rộng, đặt dưới đèn. Chạm đều hai ngón tay xuống nước cùng nhịp. Tìm những đường nước gần như không gợn. Rồi thử để hai ngón xa nhau hơn.', 'Fill a wide tray with water under a lamp. Tap two fingertips in time. Look for lines where the water hardly ripples. Then try with your fingers further apart.')
      },
      review: {
        cards: [
          { id: 'p11in-r1', front: q('Giao thoa là gì?', 'What is interference?'), back: q('Hai sóng gặp nhau, có chỗ mạnh lên, có chỗ triệt nhau, và các chỗ ấy đứng yên.', 'Two waves meet, adding in some places and cancelling in others, and those places stay fixed.') },
          { id: 'p11in-r2', front: q('Khi nào một điểm rung mạnh nhất?', 'When does a point shake the most?'), back: q('Khi hiệu đường đi bằng số nguyên lần bước sóng.', 'When the path difference is a whole number of wavelengths.') },
          { id: 'p11in-r3', front: q('Khi nào một điểm đứng yên?', 'When does a point stay still?'), back: q('Khi hiệu đường đi lẻ đúng nửa bước sóng.', 'When half a wavelength is left over in the path difference.') },
          { id: 'p11in-r4', front: q('Thế nào là hai nguồn kết hợp?', 'What are coherent sources?'), back: q('Cùng tần số và lệch nhịp không đổi theo thời gian.', 'Same frequency and an offset that does not change.') },
          { id: 'p11in-r5', front: q('Khoảng vân tính thế nào?', 'How do you find fringe spacing?'), back: q('i = λD/a. Màn xa hơn thì vân rộng, khe xa nhau thì vân sít.', 'i = λD/a. A further screen spreads the stripes; wider slits crowd them.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
