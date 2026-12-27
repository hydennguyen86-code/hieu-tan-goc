/* Lesson: p11-standing — Sóng dừng, đo tốc độ truyền âm (Vật lí 11, Chương II, Bài 13, 15). */
/* Kiến thức chuẩn của chương trình Vật lí 11; mọi số liệu, tên người, tình huống là giả sử, tự đặt. Không chép câu chữ hay bài tập của sách.
 * Không dùng câu sinh theo tham số (hình phải vẽ theo từng tình huống). Không dùng PhET. Hình vẽ từ số liệu, test đo lại từ SVG.
 * Video: tên và link lấy từ YouTube ngày 2026-12-27, chưa ai xem hết. */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card, M = KL.widgets['p11-standing/fit-lab'].model, D = M.draw;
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
  var curve = M.curve, loops = M.loops, clamp = M.clamp;
  /** A tube closed at the left end and open at the right, with a quarter-wave shape inside. */
  function tube(x, y, w, h, n, c) { var d = 'M', e = 'M', i, a; for (i = 0; i <= 60; i++) { a = (h / 2 - 7) * Math.sin(Math.PI / 2 * n * i / 60); d += (i ? ' L' : '') + M.draw.r1(x + w * i / 60) + ',' + M.draw.r1(y - a); e += (i ? ' L' : '') + M.draw.r1(x + w * i / 60) + ',' + M.draw.r1(y + a); } return path(d, c, 3.5) + path(e, c, 3.5) + path('M' + (x + w) + ',' + (y - h / 2) + ' H' + x + ' V' + (y + h / 2) + ' H' + (x + w), INK, 5); }
  /** An upright tube with water up to a level, and a tuning fork above. */
  function column(x, level, c) { return '<rect x="' + (x - 18) + '" y="' + level + '" width="36" height="' + (130 - level) + '" fill="#7dd3fc"/>' + path('M' + (x - 18) + ',34 V130 H' + (x + 18) + ' V34', INK, 4) + path('M' + (x - 9) + ',4 V18 H' + (x + 9) + ' V4', c, 4); }

  var figHook = card(clamp(350, 70) + loops(50, 70, 300, 44, 2, BLUE) + dot(200, 70, 9, RED) + dot(50, 70, 13, ORANGE) + lab(200, 140, 'điểm này đứng yên', 'this point stays still', RED), 176);

  /* learning part 1 */
  var figBack = card(clamp(180, 50) + curve(60, 50, 100, 30, 1, BLUE) + go(80, 90, 140, 90, BLUE) + clamp(376, 50) + curve(230, 50, 100, -30, 1, RED) + go(320, 14, 260, 14, RED) + lab(100, 128, 'đi: nhô lên', 'going: up', BLUE) + lab(290, 128, 'về: lõm xuống', 'coming: down', RED), 164);
  var figStand = card(curve(24, 34, 130, 16, 4, BLUE) + go(60, 62, 116, 62, BLUE) + curve(24, 98, 130, 16, 4, GREEN) + go(116, 126, 60, 126, GREEN) + big(182, 76, '=', INK, 32) + loops(212, 68, 170, 38, 4, RED) + lab(290, 134, 'rung tại chỗ', 'shakes on the spot', RED), 170);
  var figNode = card(loops(40, 60, 320, 40, 3, BLUE) + [40, 147, 253, 360].map(function (x) { return dot(x, 60, 8, RED); }).join('') + go(100, 130, 144, 78, RED) + lab(92, 160, 'nút', 'node', RED) + go(200, 130, 200, 106, BLUE) + lab(200, 160, 'bụng', 'antinode', BLUE), 196);

  /* learning part 2 */
  var figHalf = card(loops(40, 54, 320, 38, 2, BLUE) + dot(40, 54, 8, RED) + dot(200, 54, 8, RED) + dot(360, 54, 8, RED) + path('M40,108 H200 M40,100 v16 M200,100 v16', RED, 4) + big(120, 146, 'λ/2', RED, 28) + path('M206,108 H360 M206,100 v16 M360,100 v16', GREEN, 4) + big(284, 146, 'λ/2', GREEN, 28), 162);
  var figFit = card([1, 2, 3].map(function (n) { var y = 30 + (n - 1) * 54; return loops(30, y, 200, 20, n, [BLUE, GREEN, RED][n - 1]) + big(316, y + 9, ['L = λ/2', 'L = 2·λ/2', 'L = 3·λ/2'][n - 1], [BLUE, GREEN, RED][n - 1], 25); }).join(''), 172);
  var figOpen = card(tube(24, 34, 200, 46, 1, BLUE) + tube(24, 98, 200, 46, 3, RED) + big(310, 43, 'L = λ/4', BLUE, 25) + big(310, 107, 'L = 3λ/4', RED, 25) + lab(80, 154, 'kín: nút', 'closed: node') + lab(250, 154, 'hở: bụng', 'open: antinode'), 190);

  /* learning part 3 */
  var figColumn = card(column(70, 58, ORANGE) + column(170, 106, ORANGE) + path('M96,58 H230 M196,106 H230', RED, 3) + path('M222,60 V104', RED, 4) + big(262, 92, 'λ/2', RED, 28) + lab(80, 158, 'to lần đầu', 'loud once', BLUE) + lab(236, 158, 'to lần nữa', 'loud again', BLUE), 194);
  var figSpeed = card(tile(20, 14, 170, 52, '#dcfce7') + big(105, 49, 'λ = 78 cm', GREEN, 26) + tile(204, 14, 184, 52, '#dbeafe') + big(296, 49, 'f = 440 Hz', BLUE, 25) + go(200, 74, 200, 98, INK) + big(200, 132, 'v = λf ≈ 343 m/s', RED, 28), 148);

  /* questions */
  var figC1 = card(clamp(40, 74) + clamp(360, 74) + loops(40, 74, 320, 40, 2, BLUE) + path('M206,66 Q236,30 262,12 Q226,16 200,68', '#ca8a04', 3.5) + dot(200, 74, 6, RED), 130);
  var figC2 = card(loops(30, 46, 150, 32, 2, GREEN) + curve(220, 46, 150, 8, 5, '#64748b') + curve(220, 46, 150, 6, 8, '#94a3b8', 3) + lab(105, 112, 'bụng rõ', 'clear loops', GREEN) + lab(295, 112, 'run loạn', 'a mess'), 148);
  var figP1 = card(clamp(40, 58) + clamp(360, 58) + loops(40, 58, 320, 36, 4, BLUE) + [40, 120, 200, 280, 360].map(function (x) { return dot(x, 58, 7, RED); }).join(''), 116);
  var figP2 = card(tile(70, 10, 260, 116, '#cbd5e1') + tile(90, 24, 170, 88, '#334155') + dot(295, 46, 11, INK) + dot(295, 86, 11, INK) + curve(94, 60, 160, 20, 4, '#fbbf24', 3.5) + '<ellipse cx="175" cy="98" rx="62" ry="9" fill="#fff"/>', 136);
  var figP3 = card(path('M60,8 V112 H340 V8', INK, 7) + loops(64, 50, 272, 24, 3, BLUE) + dot(200, 88, 12, '#fde68a') + path('M200,100 V110', INK, 6) + lab(200, 144, 'hai tường đối diện', 'two facing walls'), 180);
  var figP4 = card(clamp(40, 54) + clamp(360, 54) + loops(40, 54, 320, 36, 3, BLUE) + path('M40,112 H360 M40,104 v16 M360,104 v16', INK, 3) + big(120, 148, '20 Hz', RED, 26) + big(280, 148, 'v = ?', GREEN, 26), 164);
  var figP5 = card([['A', 3], ['B', 1], ['C', 4], ['D', 2]].map(function (r, i) { var x = i % 2 * 196 + 30, y = i < 2 ? 34 : 98; return big(x - 8, y + 9, r[0], INK, 26) + loops(x + 14, y, 140, 20, r[1], [BLUE, GREEN, RED, ORANGE][i]); }).join(''), 134);
  var figP6 = card(tube(60, 44, 260, 56, 1, BLUE) + path('M60,92 H320 M60,84 v16 M320,84 v16', RED, 4) + big(190, 128, '17 cm', RED, 27), 144);
  var figA1 = card(path('M40,8 V120 M20,24 H60 M360,8 V120 M340,24 H380', '#475569', 7) + loops(44, 60, 312, 18, 5, BLUE) + go(200, 118, 200, 92, RED) + big(200, 142, '?', RED, 30), 154);
  var figA2 = card(clamp(24, 44) + clamp(176, 44) + loops(24, 44, 152, 26, 1, BLUE) + tile(220, 26, 160, 36, '#fcd34d') + [262, 290, 318, 346].map(function (x) { return '<circle cx="' + x + '" cy="44" r="6" fill="#78350f"/>'; }).join('') + lab(100, 104, 'dây đàn', 'a string') + lab(300, 104, 'sáo trúc', 'a bamboo flute'), 140);
  function bottle(x, level) { return '<rect x="' + (x - 26) + '" y="' + level + '" width="52" height="' + (128 - level) + '" fill="#7dd3fc"/>' + path('M' + (x - 10) + ',8 V34 L' + (x - 26) + ',50 V128 H' + (x + 26) + ' V50 L' + (x + 10) + ',34 V8', INK, 4); }
  var figA3 = card(bottle(70, 104) + bottle(200, 80) + bottle(330, 56) + go(110, 90, 154, 90, INK) + go(240, 90, 284, 90, INK) + lab(80, 158, 'trầm', 'low', BLUE) + lab(320, 158, 'cao', 'high', RED), 194);
  var figSummary = card(loops(40, 56, 320, 38, 3, BLUE) + [40, 147, 253, 360].map(function (x) { return dot(x, 56, 8, RED); }).join('') + lab(110, 128, 'nút đứng yên', 'still nodes', RED) + lab(300, 128, 'bụng rung', 'lively loops', BLUE), 164);
  function mc(id, kind, prompt, options, explain, figure) {   // options: [text, feedback, true for the right one]
    var o = { id: id, type: 'mcq', kind: kind, prompt: prompt, options: options.map(function (x) { var r = { text: x[0], feedback: x[1] }; if (x[2]) r.correct = true; return r; }), explain: explain };
    if (figure) o.figure = figure;
    return o;
  }

  KL.registerLesson({
    id: 'p11-standing',
    version: 1,
    minutes: 40,
    summary: q('Con xem sóng đi gặp sóng về thành những bụng rung tại chỗ, rồi dùng nó để hiểu đàn, sáo và đo tốc độ âm.', 'See a wave meet its own echo and form loops that shake on the spot, then use it for strings, flutes and the speed of sound.'),
    terms: [q('sóng dừng', 'standing wave'), q('nút', 'node'), q('bụng', 'antinode'), q('sóng phản xạ', 'reflected wave')],
    videos: [
      { kind: 'video', lang: 'vi', source: 'Học trực tuyến OLM', verified: '2026-12-27', title: q('Vật lí 11: Sóng dừng (phần 1)', 'Grade 11 physics: standing waves, part 1 (Vietnamese)'), url: 'https://www.youtube.com/watch?v=TmlpXzXkerE' },
      { kind: 'video', lang: 'en', source: 'Physics Demos', verified: '2026-12-27', title: q('Sóng dừng trên lò xo (tiếng Anh)', 'Standing Wave Demo: Slinky'), url: 'https://www.youtube.com/watch?v=-k2TuJfNQ9s' }
    ],
    steps: {
      hook: {
        scenario: q('Vy buộc một đầu dây dài vào cột rồi lắc đầu kia. Lắc nhanh dần, dây phình thành hai khúc, còn điểm chính giữa đứng im như bị ai giữ.', 'Vy ties one end of a long rope to a post and shakes the other. As she speeds up, the rope swells into two parts, while the point in the middle stays still, as if someone held it.'),
        prompt: q('Không ai chạm vào, sao điểm giữa đứng im?', 'Nobody touches it, so why is the middle still?'),
        figure: { svg: figHook, alt: q('Dây rung thành hai khúc, điểm giữa đứng yên.', 'A rope shaking in two parts, its middle point still.') },
        options: [
          { text: q('Dây ở giữa nặng hơn', 'The rope is heavier in the middle') },
          { text: q('Sóng đi và sóng dội về xoá nhau ở đó', 'The wave and its echo wipe each other out there') },
          { text: q('Sóng chưa kịp chạy tới giữa', 'The wave has not reached the middle yet') }
        ],
        answer: 1,
        reveal: q('Sóng chạy tới cột thì dội ngược về. Trên dây lúc nào cũng có hai sóng chạy ngược chiều. Có điểm chúng luôn kéo ngược nhau nên đứng im. Có điểm chúng luôn kéo cùng phía nên rung rất mạnh. Tiếng đàn, tiếng sáo đều sinh ra từ chuyện này.', 'The wave runs to the post and bounces back, so the rope always carries two waves running opposite ways. At some points they always pull against each other, and those stay still. At others they always pull together, and those shake hard. Guitars and flutes get their notes from this.')
      },
      explore: {
        intro: q('Con đoán trước, kết quả hiện sau. Mỗi câu chỉ tính lần đoán đầu.', 'Guess first, then see the result. Only the first guess of each case counts.'),
        widget: 'p11-standing/fit-lab',
        tasks: [
          { id: 'p11st-t1', auto: true, text: q('Mở Vừa khít không? Đoán đúng ngay lần đầu ở 4 câu.', 'Open Does it fit? Get 4 cases right on the first guess.') },
          { id: 'p11st-t2', auto: true, text: q('Mở Nốt cao hay thấp? Đoán đúng ngay lần đầu ở 4 câu.', 'Open Higher or lower? Get 4 cases right on the first guess.') },
          { id: 'p11st-t3', auto: false, text: q('Tự trả lời rồi đánh dấu: nhạc cụ nào con biết đổi nốt bằng cách đổi độ dài?', 'Answer for yourself, then tick: which instruments do you know that change notes by changing length?') }
        ]
      },
      why: {
        blocks: [
          {
            type: 'chain',
            title: q('Sóng đi gặp sóng về', 'A wave meets its echo'),
            items: [
              { svg: figBack, alt: q('Bướu nhô chạy tới đầu buộc, dội về thành bướu lõm.', 'An upward hump reaches the tied end and returns as a downward one.'), text: q('Tới đầu dây buộc chặt, sóng dội lại và lật ngược: bướu nhô thành bướu lõm. Đó là **sóng phản xạ**.', 'At a tied end the wave bounces back upside down: a hump returns as a dip. This is the **reflected wave**.') },
              { svg: figStand, alt: q('Hai sóng ngược chiều cộng lại thành sóng rung tại chỗ.', 'Two opposite waves add to a wave that shakes on the spot.'), text: q('Lắc đều tay, sóng đi và sóng về gặp nhau suốt dọc dây. Hình dây không chạy nữa, chỉ rung tại chỗ: **sóng dừng**.', 'Shake steadily and the two waves meet all along the rope. The shape no longer travels; it shakes in place: a **standing wave**.') },
              { svg: figNode, alt: q('Sóng dừng ba bụng, bốn nút.', 'A standing wave with three antinodes and four nodes.'), text: q('Điểm luôn đứng yên là **nút**. Điểm rung mạnh nhất, nằm giữa hai nút, là **bụng**.', 'A point that is always still is a **node**. The point that shakes most, midway between two nodes, is an **antinode**.') }
            ]
          },
          { type: 'check', question: mc('p11st-c1', 'predict',
            q('Dây đàn đang rung thành hai bụng. Con chạm rất nhẹ một sợi lông vào đúng điểm giữa dây. Chuyện gì xảy ra?', 'A guitar string is shaking in two loops. You touch its exact middle very lightly with a feather. What happens?'),
            [
              [q('Dây tắt tiếng ngay', 'The string goes silent at once'), q('Điểm ấy có đang rung không?', 'Was that point shaking?')],
              [q('Dây vẫn rung gần như trước', 'It shakes on almost as before'), q('Chỗ chạm vốn đứng yên nên không mất năng lượng.', 'That spot was still anyway, so no energy is lost.'), true],
              [q('Sợi lông bị hất văng ra xa', 'The feather is flung far away'), q('Muốn hất thì chỗ ấy phải làm gì?', 'What would that spot have to do to fling it?')],
              [q('Hai bụng nhập lại thành một bụng to ở giữa', 'The two loops merge into one big loop in the middle'), q('Ngón tay chạm giữa dây thì điểm giữa có rung lên được không?', 'With something touching it, can the middle start to shake?')]
            ],
            q('Người chơi guitar dùng đúng mẹo này để lấy tiếng “bồi âm” trong vắt.', 'Guitarists use this very trick to get clear, bell-like “harmonics”.'),
            { svg: figC1, alt: q('Sợi lông chạm vào điểm giữa của dây rung hai bụng.', 'A feather touches the middle of a string shaking in two loops.') }) },
          {
            type: 'chain',
            title: q('Vừa khít thì mới có', 'It has to fit'),
            items: [
              { svg: figHalf, alt: q('Hai nút liền nhau cách nhau λ/2.', 'Neighbouring nodes are λ/2 apart.'), text: q('Hai nút liền nhau cách nhau λ/2. Đo khoảng ấy bằng thước rồi nhân đôi là ra bước sóng.', 'Neighbouring nodes are λ/2 apart. Measure that with a ruler, double it, and you have the wavelength.') },
              { svg: figFit, alt: q('Dây hai đầu chặt có 1, 2, 3 bụng.', 'A string held at both ends with 1, 2, 3 loops.'), text: q('Dây chặt hai đầu thì hai đầu là nút. Vậy L phải bằng n lần λ/2, với n = 1, 2, 3…', 'A string held at both ends has a node at each. So L must be n times λ/2, with n = 1, 2, 3…') },
              { svg: figOpen, alt: q('Ống một đầu kín dài λ/4 hoặc 3λ/4.', 'A tube closed at one end is λ/4 or 3λ/4 long.'), text: q('Trong ống khí, đầu kín là nút, đầu hở là bụng. Vậy ống kín một đầu cần L = λ/4, 3λ/4…', 'In an air tube a closed end is a node, an open end an antinode. So it needs L = λ/4, 3λ/4…') }
            ]
          },
          { type: 'check', question: mc('p11st-c2', 'explain',
            q('Bình lắc dây nhanh dần. Có lúc dây hiện bụng rất rõ, nhanh thêm chút thì run loạn, nhanh nữa lại rõ. Vì sao?', 'Binh shakes a rope faster and faster. At times the loops are clear, a bit faster it is a mess, faster still they are clear again. Why?'),
            [
              [q('Vì tay Bình lúc khoẻ lúc mỏi', 'Because Binh’s arm tires now and then'), q('Dùng máy rung thật đều thì có còn như vậy không?', 'With a perfectly steady machine, would it still happen?')],
              [q('Vì dây lúc dài lúc ngắn', 'Because the rope changes length'), q('Hai đầu dây có dời chỗ không?', 'Do the two ends move apart?')],
              [q('Vì chỉ vài nhịp cho sóng khớp với dây', 'Because only some rhythms suit the rope'), q('Nhịp khác thì sóng về trễ, lần này đè hỏng lần trước.', 'At other rhythms each echo comes late and spoils the last.'), true],
              [q('Vì lắc nhanh quá thì sóng không kịp chạy tới đầu bên kia', 'Because at high speed the wave cannot get to the far end'), q('Lắc nhanh hơn có làm sóng chạy chậm đi không?', 'Does shaking faster make the wave run slower?')]
            ],
            q('Đây cũng là cộng hưởng: đẩy đúng nhịp riêng của dây thì biên độ lớn hẳn lên.', 'This is resonance too: push at the rope’s own rhythm and the swing grows large.'),
            { svg: figC2, alt: q('Một dây hiện bụng rõ, một dây run loạn.', 'One rope with clear loops, one in a mess.') }) },
          {
            type: 'chain',
            title: q('Dùng ống nước đo tốc độ âm', 'Measuring the speed of sound with a water tube'),
            items: [
              { svg: figColumn, alt: q('Hạ mực nước, tiếng to lên hai lần, cách nhau λ/2.', 'As the water drops the sound gets loud twice, λ/2 apart.'), text: q('Để âm thoa kêu trên ống rồi hạ dần nước. Tiếng bỗng to lên ở hai mực nước cách nhau λ/2.', 'Hold a ringing fork over a tube and let the water drop. The sound suddenly swells at two levels, λ/2 apart.') },
              { svg: figSpeed, alt: q('λ = 78 cm, f = 440 Hz cho v khoảng 343 m/s.', 'λ = 78 cm and f = 440 Hz give v of about 343 m/s.'), text: q('Âm thoa ghi sẵn f. Có λ và f, dùng v = λf là ra tốc độ âm, không cần đồng hồ bấm giây.', 'The fork has f stamped on it. With λ and f, v = λf gives the speed of sound, with no stopwatch.') }
            ]
          },
          { type: 'callout', kind: 'myth', text: q('“Sóng dừng là sóng đã tắt.” Sai. Hai sóng vẫn chạy ngược nhau, chỉ có hình của chúng đứng tại chỗ.', '“A standing wave has stopped.” False. Two waves still run opposite ways; only their pattern stays put.') }
        ]
      },
      summary: {
        figure: { svg: figSummary, alt: q('Sóng dừng ba bụng với bốn nút.', 'A standing wave with three loops and four nodes.') },
        keyPoints: [
          { svg: figStand, alt: q('Sóng đi cộng sóng về.', 'A wave plus its echo.'), text: q('Sóng đi gặp sóng về thành sóng dừng.', 'A wave and its echo make a standing wave.') },
          { svg: figFit, alt: q('Dây hai đầu chặt.', 'A string held at both ends.'), text: q('Dây chặt hai đầu: L = n·λ/2.', 'Held at both ends: L = n·λ/2.') },
          { svg: figOpen, alt: q('Ống kín một đầu.', 'A tube closed at one end.'), text: q('Ống kín một đầu: L = λ/4, 3λ/4, 5λ/4…', 'Closed at one end: L = λ/4, 3λ/4, 5λ/4…') }
        ],
        links: [
          { lesson: 'p11-interference', note: q('Nút và bụng chính là chỗ lặng, chỗ mạnh của giao thoa.', 'Nodes and antinodes are the still and strong places of interference.') },
          { lesson: 'p11-waves', note: q('Công thức v = λf dùng lại để đo tốc độ âm.', 'The formula v = λf is used again to measure the speed of sound.') },
          { lesson: 'p11-resonance', note: q('Dây và cột khí có những nhịp riêng, đẩy đúng nhịp thì rung mạnh.', 'Strings and air columns have their own rhythms; match them and they shake hard.') }
        ]
      },
      practice: {
        questions: [
          mc('p11st-p1', 'find-error',
            q('Trên dây chặt hai đầu, Nam đếm được năm nút kể cả hai đầu, rồi nói: “Vậy có năm bụng.” Nam sai ở đâu?', 'On a string held at both ends Nam counts five nodes, ends included, and says: “So there are five antinodes.” Where is the mistake?'),
            [
              [q('Hai đầu dây không được gọi là nút', 'The two ends do not count as nodes'), q('Hai đầu buộc chặt có rung không?', 'Do the tied ends shake?')],
              [q('Số bụng gấp đôi số nút', 'There are twice as many antinodes as nodes'), q('Giữa hai nút liền nhau có mấy bụng?', 'How many antinodes lie between neighbouring nodes?')],
              [q('Dây chặt hai đầu thì không có bụng', 'A string held at both ends has no antinodes'), q('Vậy khúc dây phình ra ở giữa là gì?', 'Then what are the swollen parts in between?')],
              [q('Năm nút chỉ có bốn khoảng ở giữa', 'Five nodes leave only four gaps'), q('Mỗi khoảng một bụng, như bốn khoảng giữa năm cây cột.', 'One antinode a gap, like the four gaps between five posts.'), true]
            ],
            q('Trong ống kín một đầu thì khác: đầu hở là bụng, nên số nút bằng số bụng.', 'A tube closed at one end differs: its open end is an antinode, so nodes and antinodes are equal in number.'),
            { svg: figP1, alt: q('Dây rung có năm nút kể cả hai đầu.', 'A shaking string with five nodes, ends included.') }),
          mc('p11st-p2', 'what-if',
            q('Sóng trong lò vi sóng dội qua dội lại giữa các vách kim loại. Nếu tháo đĩa quay rồi hâm một khay cơm, cơm sẽ thế nào?', 'The waves in a microwave oven bounce between metal walls. If you take out the turntable and heat a tray of rice, how will the rice be?'),
            [
              [q('Nóng đều hơn vì khay đứng yên', 'More even, because the tray is still'), q('Khay đứng yên thì chỗ nằm ở nút có gặp bụng bao giờ không?', 'If the tray is still, does a spot at a node ever meet an antinode?')],
              [q('Không nóng chút nào', 'Not warm at all'), q('Tháo đĩa có làm tắt sóng không?', 'Does removing the plate turn the waves off?')],
              [q('Chỗ bỏng tay, chỗ còn nguội', 'Scalding here, still cold there'), q('Cơm ở bụng sóng nóng nhanh, ở nút thì gần như không.', 'Rice at an antinode heats fast; at a node hardly at all.'), true],
              [q('Chỉ nóng lớp trên mặt', 'Only the top layer gets warm'), q('Sóng chỉ tới từ phía trên thôi sao?', 'Do the waves come only from above?')]
            ],
            q('Đĩa quay đưa từng miếng cơm đi qua cả nút lẫn bụng nên nóng đều hơn.', 'The turntable carries every bit of rice through nodes and antinodes, so it heats more evenly.'),
            { svg: figP2, alt: q('Lò vi sóng có sóng bên trong và khay cơm.', 'A microwave oven with waves inside and a tray of rice.') }),
          mc('p11st-p3', 'explain',
            q('Hát trong phòng tắm lát gạch, có vài nốt trầm bỗng vang to hẳn, các nốt khác thì không. Vì sao?', 'Singing in a tiled bathroom, a few low notes suddenly boom while others do not. Why?'),
            [
              [q('Vì gạch chỉ dội lại nốt trầm', 'Because tiles only bounce low notes'), q('Vỗ tay trong đó có nghe dội không?', 'Does a clap echo in there?')],
              [q('Vì sóng của nốt ấy vừa khít căn phòng', 'Because those waves fit the room'), q('Nốt ấy tạo sóng dừng giữa hai tường nên mỗi lúc một mạnh.', 'Those notes make standing waves between walls and build up.'), true],
              [q('Vì hơi nước làm giọng khoẻ hơn', 'Because steam makes your voice stronger'), q('Phòng khô ráo thì nốt ấy còn vang không?', 'In a dry bathroom, does that note still boom?')],
              [q('Vì ở nốt trầm mình tự nhiên hát to hơn mọi khi', 'Because we naturally sing low notes louder than usual'), q('Ra phòng khách hát lại nốt ấy, nó có vang vậy không?', 'Sing it again in the living room. Does it boom?')]
            ],
            q('Phòng thu âm treo mút và đặt tường chéo để không nốt nào được ưu ái.', 'Recording studios hang foam and slant the walls so that no note is favoured.'),
            { svg: figP3, alt: q('Người hát giữa hai bức tường, sóng dừng ở giữa.', 'A singer between two walls with a standing wave.') }),
          {
            id: 'p11st-p4', type: 'numeric', kind: 'compute',
            prompt: q('Dây dài 1,8 m chặt hai đầu, rung với tần số 20 Hz và có 3 bụng. Sóng chạy trên dây nhanh bao nhiêu m/s?', 'A string 1.8 m long, held at both ends, shakes at 20 Hz with 3 antinodes. How fast do waves run along it, in m/s?'),
            figure: { svg: figP4, alt: q('Dây rung ba bụng với tần số 20 Hz.', 'A string shaking in three loops at 20 Hz.') },
            answer: 24, tolerance: 0, unit: q('m/s', 'm/s'),
            commonErrors: [
              { value: 36, feedback: q('Con lấy cả dây làm một bước sóng. Dây này dài hơn một bước.', 'You took the whole string as one wavelength. It is longer than that.') },
              { value: 12, feedback: q('Con lấy một bụng làm một bước sóng. Một bước gồm hai bụng.', 'You took one loop as a wavelength. One wavelength is two loops.') }
            ],
            wrongFeedback: q('Tìm độ dài một bụng trước, rồi tới bước sóng, rồi mới tới v.', 'Find the length of one loop first, then the wavelength, then v.'),
            hint: q('Chia dây làm ba phần bằng nhau.', 'Divide the string into three equal parts.'),
            explain: q('Mỗi bụng dài 0,6 m nên λ = 1,2 m. Tốc độ là 1,2 × 20 = 24 m/s.', 'Each loop is 0.6 m, so λ = 1.2 m. The speed is 1.2 × 20 = 24 m/s.')
          },
          {
            id: 'p11st-p5', type: 'order', kind: 'predict',
            prompt: q('Cùng một sợi dây, độ căng giữ nguyên, được máy rung lắc ở bốn tần số khác nhau. Xếp từ tần số thấp nhất đến cao nhất.', 'The same string, kept equally tight, is driven by a shaker at four frequencies. Order the pictures from lowest frequency to highest.'),
            figure: { svg: figP5, alt: q('Số bụng: A ba, B một, C bốn, D hai.', 'Numbers of loops: A three, B one, C four, D two.') },
            items: [
              { text: q('Hình B', 'Picture B') },
              { text: q('Hình D', 'Picture D') },
              { text: q('Hình A', 'Picture A') },
              { text: q('Hình C', 'Picture C') }
            ],
            wrongFeedback: q('Sóng chạy nhanh như nhau trên cả bốn hình. Hình nào có bước sóng dài nhất?', 'Waves run equally fast in all four. Which picture has the longest wavelength?'),
            hint: q('Bụng càng ngắn thì bước sóng càng ngắn.', 'The shorter the loops, the shorter the wavelength.'),
            explain: q('Tốc độ như nhau, nên bước sóng ngắn đi bao nhiêu lần thì tần số tăng bấy nhiêu lần.', 'The speed is the same, so as many times shorter the wave, as many times higher the frequency.')
          },
          mc('p11st-p6', 'compute',
            q('Một ống khí kín một đầu, dài 17 cm. Âm trầm nhất vang lên trong ống có bước sóng bao nhiêu?', 'An air tube closed at one end is 17 cm long. What is the wavelength of the lowest note that rings in it?'),
            [
              [q('68 cm', '68 cm'), q('Ống chỉ chứa một phần tư bước sóng: 17 × 4.', 'The tube holds only a quarter of a wave: 17 × 4.'), true],
              [q('34 cm', '34 cm'), q('Đó là khi hai đầu cùng kín hoặc cùng hở.', 'That is when both ends are closed or both open.')],
              [q('17 cm', '17 cm'), q('Từ nút tới bụng gần nhất có được cả một bước không?', 'Is it a full wavelength from a node to the nearest antinode?')],
              [q('51 cm', '51 cm'), q('Con nhân ba. Từ nút tới bụng là mấy phần của bước sóng?', 'You multiplied by three. What fraction of a wave is node to antinode?')]
            ],
            q('Cổ họng và miệng người lớn dài gần chừng ấy, nên giọng nói có vùng vang quanh 500 Hz.', 'An adult’s throat and mouth are about that long, so voices ring strongly around 500 Hz.'),
            { svg: figP6, alt: q('Ống kín một đầu dài 17 cm.', 'A 17 cm tube closed at one end.') })
        ]
      },
      apply: {
        intro: q('Dây điện vo ve trong gió, tiếng sáo, tiếng rót nước: đâu cũng có sóng dừng.', 'Power lines humming in the wind, flutes, water filling a bottle: standing waves are everywhere.'),
        questions: [
          mc('p11st-a1', 'real-world',
            q('Gió làm dây điện cao thế rung thành nhiều bụng, lâu ngày dây gãy. Thợ gắn quả tạ nhỏ có lò xo để hút bớt rung. Nên gắn ở đâu?', 'Wind makes power lines shake in many loops, and in time they break. Workers fit small sprung weights to soak up the shaking. Where should they go?'),
            [
              [q('Chỗ dây rung nhiều', 'Where the line shakes a lot'), q('Quả tạ có bị lắc thì mới hút được năng lượng.', 'A weight must be shaken to soak up energy.'), true],
              [q('Đúng vào chỗ dây đứng yên', 'Exactly where the line is still'), q('Ở đó quả tạ có bị lắc không?', 'Would the weight be shaken there?')],
              [q('Trên thân cột điện', 'On the body of the tower'), q('Cái đang rung là cột hay dây?', 'Which is shaking: the tower or the line?')],
              [q('Gắn đâu cũng như nhau', 'Anywhere, it makes no difference'), q('Nút và bụng rung có giống nhau không?', 'Do nodes and antinodes shake alike?')]
            ],
            q('Nhìn lên đường dây cao thế, con sẽ thấy các quả tạ nhỏ này treo cách cột một đoạn ngắn.', 'Look up at a high-voltage line and you will see these little weights hanging a short way from the tower.'),
            { svg: figA1, alt: q('Dây điện giữa hai cột rung thành nhiều bụng.', 'A power line shaking in many loops between towers.') }),
          mc('p11st-a2', 'connect',
            q('Dây đàn rung, còn trong sáo trúc thì không khí rung. Vì sao cả hai đều cho ra những nốt rõ ràng, chứ không phải tiếng rè?', 'In a guitar the string shakes; in a bamboo flute the air does. Why do both give clear notes and not a hiss?'),
            [
              [q('Vì cả hai đều làm bằng gỗ hoặc tre', 'Because both are made of wood or bamboo'), q('Sáo kim loại có ra nốt rõ không?', 'Does a metal flute give clear notes?')],
              [q('Vì người chơi giữ hơi rất đều', 'Because the player blows very evenly'), q('Người chơi đàn có thổi không?', 'Does a guitarist blow?')],
              [q('Vì cả hai chỉ rung được ở một chỗ duy nhất', 'Because both can shake in one single place'), q('Trên dây đàn, có phải chỉ một điểm rung không?', 'On a string, does just one point shake?')],
              [q('Vì độ dài chỉ giữ lại vài tần số', 'Because length keeps only a few frequencies'), q('Các tần số khác không tạo được sóng dừng nên tắt ngay.', 'Others cannot form standing waves, so they die at once.'), true]
            ],
            q('Mở một lỗ trên thân sáo là làm cột khí ngắn đi, giống bấm ngón lên dây đàn.', 'Opening a hole on the flute shortens the air column, just like pressing a finger on a string.'),
            { svg: figA2, alt: q('Dây đàn rung và cây sáo trúc.', 'A shaking string and a bamboo flute.') }),
          {
            id: 'p11st-a3', type: 'open', kind: 'explain',
            prompt: q('Rót nước vào chai, tiếng nghe cao dần. Nhiều người khiếm thị nhờ vậy biết chai sắp đầy. Con giải thích vì sao tiếng cao dần.', 'As you fill a bottle the sound gets higher. Many blind people use this to know it is nearly full. Explain why the sound rises.'),
            figure: { svg: figA3, alt: q('Ba chai nước đầy dần, tiếng từ trầm lên cao.', 'Three bottles filling up, the sound going from low to high.') },
            points: [
              q('Phần không khí trên mặt nước ngắn dần.', 'The air above the water gets shorter.'),
              q('Sóng dừng vừa khít cột khí nên bước sóng cũng ngắn dần.', 'The standing wave must fit the air, so its wavelength shrinks.'),
              q('Tốc độ âm không đổi, bước sóng ngắn thì tần số cao.', 'Sound’s speed is the same, so a shorter wave means a higher pitch.')
            ],
            model: q('Tiếng nước rơi làm cột không khí trong chai rung. Nước dâng thì cột khí ngắn lại, chỉ chứa được sóng ngắn hơn. Âm vẫn chạy nhanh như cũ, nên sóng ngắn hơn nghĩa là tần số cao hơn. Khi chai sắp đầy, tiếng cao lên rất nhanh.', 'The falling water makes the air in the bottle shake. As the water rises the air column gets shorter and only holds shorter waves. Sound still travels as fast, so a shorter wave means a higher frequency. Near the top the pitch climbs very fast.'),
            explain: q('Con nhắm mắt rót thử nước nguội vào chai: tai con cũng đoán được lúc gần đầy.', 'Close your eyes and fill a bottle with cool water: your ears can tell when it is nearly full too.')
          }
        ],
        mission: q('Buộc dây dài ba mét vào tay nắm cửa, lắc đầu kia thật đều. Tìm nhịp cho một bụng, rồi hai bụng. Đếm số lần lắc trong 10 giây ở mỗi kiểu và so sánh.', 'Tie a three-metre rope to a door handle and shake the other end steadily. Find the rhythm for one loop, then two. Count shakes in 10 seconds for each and compare.')
      },
      review: {
        cards: [
          { id: 'p11st-r1', front: q('Sóng dừng do đâu mà có?', 'What makes a standing wave?'), back: q('Sóng tới và sóng phản xạ cùng tần số gặp nhau, cộng lại thành hình đứng tại chỗ.', 'An incoming wave and its reflection, of the same frequency, add up to a pattern that stays put.') },
          { id: 'p11st-r2', front: q('Nút và bụng khác nhau thế nào?', 'How do nodes and antinodes differ?'), back: q('Nút luôn đứng yên. Bụng rung mạnh nhất.', 'A node is always still. An antinode shakes the most.') },
          { id: 'p11st-r3', front: q('Hai nút liền nhau cách nhau bao xa?', 'How far apart are neighbouring nodes?'), back: q('Nửa bước sóng, λ/2.', 'Half a wavelength, λ/2.') },
          { id: 'p11st-r4', front: q('Dây chặt hai đầu có sóng dừng khi nào?', 'When does a string held at both ends have a standing wave?'), back: q('Khi L = n·λ/2, với n là số bụng.', 'When L = n·λ/2, where n is the number of antinodes.') },
          { id: 'p11st-r5', front: q('Đo tốc độ âm bằng ống nước thế nào?', 'How do you measure the speed of sound with a water tube?'), back: q('Tìm hai mực nước liền nhau cho tiếng to, nhân đôi khoảng cách ra λ, rồi tính v = λf.', 'Find two neighbouring loud levels, double their distance to get λ, then use v = λf.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
