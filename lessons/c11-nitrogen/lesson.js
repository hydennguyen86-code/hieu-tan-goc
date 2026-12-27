/* Lesson: c11-nitrogen — Nitrogen, ammonia và muối ammonium (Hoá học 11, Chương 2, Bài 4 và 5). */
/* Kiến thức chuẩn của chương trình Hoá học 11; mọi số liệu, tên người, tình huống là giả sử, tự đặt. Không chép câu chữ hay bài tập của sách.
 * Không dùng câu sinh theo tham số (hình phải vẽ theo từng tình huống). Không dùng PhET. Hình vẽ từ số liệu, test đo lại từ SVG.
 * Video: tên và link lấy từ YouTube ngày 2026-12-27, chưa ai xem hết. */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card, M = KL.widgets['c11-nitrogen/nitrogen-lab'].model, D = M.draw;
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
  function two(x, y, v, e, fill, size) { return S.t(x, y, v, e, { size: size || 24, weight: 800, fill: fill || INK }); }
  function tile(x, y, w, h, c) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="8" fill="' + (c || '#fff') + '" stroke="' + INK + '" stroke-width="2.5"/>'; }
  function atom(x, y, r, s, c) { return '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + c + '" stroke="' + INK + '" stroke-width="3"/>' + (s ? big(x, y + 9, s, INK, 26) : ''); }
  var flame = M.flame, jar = M.jar;
  function n2(x, y) { return path('M' + (x + 20) + ',' + (y - 12) + ' h60 M' + (x + 20) + ',' + y + ' h60 M' + (x + 20) + ',' + (y + 12) + ' h60', RED, 5) + atom(x, y, 32, 'N', '#93c5fd') + atom(x + 100, y, 32, 'N', '#93c5fd'); }
  function plant(x, y, c) { return path('M' + x + ',' + y + ' V' + (y - 60), c, 6) + '<path d="M' + x + ',' + (y - 28) + ' Q' + (x - 34) + ',' + (y - 52) + ' ' + (x - 42) + ',' + (y - 24) + ' Q' + (x - 20) + ',' + (y - 14) + ' ' + x + ',' + (y - 28) + ' Z M' + x + ',' + (y - 44) + ' Q' + (x + 32) + ',' + (y - 70) + ' ' + (x + 42) + ',' + (y - 42) + ' Q' + (x + 20) + ',' + (y - 30) + ' ' + x + ',' + (y - 44) + ' Z" fill="' + c + '" stroke="' + INK + '" stroke-width="2.5"/>'; }
  function roots(x, y, k) { return path('M' + x + ',' + y + ' V' + (y + 34) + ' M' + x + ',' + (y + 8) + ' L' + (x - 28) + ',' + (y + 30) + ' M' + x + ',' + (y + 8) + ' L' + (x + 28) + ',' + (y + 30), '#92400e', 4) + (k ? dot(x - 16, y + 21, 7, '#f472b6') + dot(x + 16, y + 21, 7, '#f472b6') + dot(x, y + 28, 7, '#f472b6') : ''); }

  var figHook = card('<rect x="10" y="10" width="200" height="100" rx="10" fill="#e0f2fe"/>' + big(110, 54, 'N₂', BLUE, 36) + big(110, 96, '78%', INK, 30) + plant(300, 110, '#facc15'), 122);

  /* learning part 1 */
  var figTriple = card(n2(150, 52), 104);
  var figFix = card(path('M70,8 L48,50 H72 L52,96', '#eab308', 8) + big(118, 62, 'NO', RED, 28) + '<rect x="190" y="70" width="200" height="54" fill="#d6b48c"/>' + plant(290, 72, '#16a34a') + roots(290, 72, 1) + big(208, 34, 'NH₃', BLUE, 25), 128);
  var figHaber = card(big(200, 40, 'N₂ + 3H₂ ⇌ 2NH₃', INK, 29) + tile(24, 62, 100, 48, '#e2e8f0') + big(74, 95, 'Fe', INK, 28) + flame(170, 112) + big(238, 98, '450 °C', RED, 26) + go(330, 60, 330, 86, INK) + path('M296,92 H364', INK, 6), 126);

  /* learning part 2 */
  var figPair = card(path('M76,78 L56,96 M100,88 L100,108 M124,78 L144,96', INK, 5) + atom(100, 56, 30, 'N', '#93c5fd') + atom(48, 102, 16, '', '#fff') + atom(100, 118, 16, '', '#fff') + atom(152, 102, 16, '', '#fff') + dot(92, 14, 6, RED) + dot(110, 14, 6, RED) + go(286, 40, 156, 18, GREEN) + atom(316, 48, 28, 'H⁺', '#fecaca'), 142);
  var figBase = card(big(200, 42, 'NH₃ + H₂O ⇌', INK, 28) + big(200, 88, 'NH₄⁺ + OH⁻', BLUE, 29), 106);
  var figSalt = card(tile(14, 20, 110, 52, '#fff') + big(69, 55, 'NH₄⁺', INK, 27) + big(146, 57, '+', INK, 28) + tile(168, 20, 96, 52, '#ddd6fe') + big(216, 55, 'OH⁻', INK, 27) + go(274, 46, 306, 46, INK) + big(350, 56, 'NH₃', RED, 28) + go(350, 28, 350, 4, RED) + flame(216, 130), 138);

  /* learning part 3 */
  var figUse = card(tile(24, 14, 352, 66, '#fff') + '<rect x="25.5" y="15.5" width="280" height="63" rx="6" fill="#86efac"/>' + lab(164, 42, 'phân đạm', 'fertiliser') + lab(200, 112, 'thuốc, sợi, chất lạnh', 'drugs, fibres, coolants'), 148);
  var figRun = card('<rect x="10" y="50" width="180" height="70" fill="#d6b48c"/><path d="M190,50 L230,84 H390 V120 H190 Z" fill="#7dd3fc"/>' + dot(60, 40, 7, '#fff') + dot(90, 42, 7, '#fff') + dot(120, 40, 7, '#fff') + go(140, 74, 226, 100, RED) + [262, 296, 330, 364].map(function (x) { return '<ellipse cx="' + x + '" cy="82" rx="14" ry="7" fill="#15803d"/>'; }).join('') + big(80, 92, 'NO₃⁻', INK, 25), 130);

  /* questions */
  var figC1 = card('<path d="M50,20 Q100,8 150,20 V104 Q100,116 50,104 Z" fill="#fbbf24" stroke="' + INK + '" stroke-width="3"/>' + big(100, 72, 'N₂', INK, 32) + go(172, 62, 226, 62, INK) + '<path d="M250,20 Q300,8 350,20 V104 Q300,116 250,104 Z" fill="#fde68a" stroke="' + INK + '" stroke-width="3"/>' + big(300, 72, 'O₂', RED, 32), 122);
  var figC2 = card('<circle cx="150" cy="48" r="38" fill="#fff" stroke="' + INK + '" stroke-width="3"/>' + path('M150,120 V60', INK, 6) + path('M150,58 Q136,30 126,44 M150,58 Q164,30 174,44', '#ec4899', 4) + jar(80, 100, 140, 52, '#93c5fd') + big(300, 58, 'NH₃', INK, 30) + big(300, 130, 'H₂O', BLUE, 30), 164);
  var figP1 = card(tile(20, 20, 140, 62, '#fff') + big(90, 60, 'NH₄NO₃', INK, 25) + big(186, 62, '+', INK, 32) + tile(210, 20, 140, 62, '#e5e7eb') + big(280, 60, 'Ca(OH)₂', INK, 25), 102);
  var figP2 = card(jar(40, 14, 120, 90, '#f9a8d4') + big(100, 86, 'NH₃', INK, 27) + go(262, 50, 176, 50, INK) + big(316, 60, '+ HCl', INK, 27), 118);
  var figP3 = card(jar(40, 20, 130, 90, '#bfdbfe') + big(105, 96, 'N₂', INK, 28) + tile(74, 26, 22, 40, '#fecaca') + tile(114, 26, 22, 40, '#fecaca') + big(284, 74, '−196 °C', BLUE, 32), 124);
  var figP4 = card(tile(20, 22, 130, 60, '#dbeafe') + big(85, 62, 'N₂: ?', RED, 28) + go(170, 52, 226, 52, INK) + tile(244, 22, 136, 60, '#dcfce7') + big(312, 62, '51 NH₃', INK, 27), 104);
  var figP5 = card([['HNO₃', 12, 12], ['N₂', 206, 12], ['NO', 12, 74], ['NH₃', 206, 74]].map(function (r) { return tile(r[1], r[2], 180, 50, '#fff') + big(r[1] + 90, r[2] + 35, r[0], INK, 27); }).join(''), 136);
  var figP6 = card(jar(30, 30, 110, 72, '#fff') + big(85, 92, 'NH₄Cl', INK, 25) + go(156, 62, 214, 62, INK) + atom(290, 60, 46, '', '#e0f2fe') + big(290, 56, 'NH₃', INK, 27) + big(290, 86, '? L', RED, 25), 118);
  var figA1 = card('<path d="M40,84 Q30,40 90,36 Q150,20 210,36 Q270,40 260,84 Q150,104 40,84 Z" fill="#d97706" stroke="' + INK + '" stroke-width="3"/>' + [[90, 62], [140, 56], [190, 66]].map(function (p) { return '<circle cx="' + p[0] + '" cy="' + p[1] + '" r="10" fill="#fde68a"/>'; }).join('') + go(300, 90, 300, 30, RED) + big(350, 68, 'NH₃', RED, 28), 108);
  var figA2 = card(tile(24, 10, 130, 96, '#94a3b8') + [32, 58, 84].map(function (y) { return '<rect x="110" y="' + (y - 7) + '" width="66" height="14" rx="4" fill="#facc15" stroke="' + INK + '" stroke-width="2.5"/>'; }).join('') + big(66, 70, 'N', INK, 38) + big(290, 72, '?', RED, 44), 118);
  var figA3 = card('<rect x="10" y="70" width="380" height="54" fill="#d6b48c"/>' + plant(80, 72, '#16a34a') + roots(80, 72, 1) + go(150, 44, 214, 44, INK) + path('M300,72 V6 M300,50 Q264,30 256,54 M300,34 Q338,12 346,38', '#15803d', 7) + roots(300, 72, 0), 128);
  var figSummary = card(big(70, 60, 'N₂', INK, 34) + go(112, 50, 160, 50, GREEN) + big(204, 60, 'NH₃', BLUE, 34) + go(250, 50, 298, 50, GREEN) + big(350, 60, 'NH₄⁺', INK, 30), 92);
  function mc(id, kind, prompt, options, explain, figure) {   // options: [text, feedback, true for the right one]
    var o = { id: id, type: 'mcq', kind: kind, prompt: prompt, options: options.map(function (x) { var r = { text: x[0], feedback: x[1] }; if (x[2]) r.correct = true; return r; }), explain: explain };
    if (figure) o.figure = figure;
    return o;
  }

  KL.registerLesson({
    id: 'c11-nitrogen',
    version: 1,
    minutes: 40,
    summary: q('Quanh ta đầy khí nitrogen mà cây vẫn đói đạm. Con xem vì sao N₂ khó dùng đến vậy, và ammonia mở cánh cửa ấy ra sao.', 'Nitrogen gas is all around, yet plants go hungry for it. See why N₂ is so hard to use, and how ammonia opens the door.'),
    terms: [q('liên kết ba', 'triple bond'), q('cố định nitrogen', 'nitrogen fixation'), q('ammonia', 'ammonia'), q('muối ammonium', 'ammonium salt')],
    videos: [
      { kind: 'video', lang: 'vi', source: 'Thầy Lâm 1E', verified: '2026-12-27', title: q('Hoá 11, Bài 5: Ammonia và muối ammonium', 'Grade 11 chemistry: ammonia and ammonium salts (Vietnamese)'), url: 'https://www.youtube.com/watch?v=Ov13sN5mcB0' },
      { kind: 'video', lang: 'en', source: 'Mr Sai Mun Academy', verified: '2026-12-27', title: q('Quá trình Haber làm ra ammonia (tiếng Anh)', 'The Haber process for making ammonia'), url: 'https://www.youtube.com/watch?v=pWgIE8ssg6E' }
    ],
    steps: {
      hook: {
        scenario: q('Không khí có 78% là khí nitrogen, và lá cây nào cũng ngập trong đó. Vậy mà cây thiếu đạm vẫn vàng lá, người trồng phải mua phân đạm về bón.', 'Air is 78% nitrogen gas, and every leaf is bathed in it. Yet plants short of nitrogen turn yellow, and growers must buy fertiliser.'),
        prompt: q('Vì sao cây không lấy luôn nitrogen trong không khí?', 'Why don’t plants just take nitrogen from the air?'),
        figure: { svg: figHook, alt: q('Không khí có 78% N₂, cạnh đó một cây lá vàng.', 'Air with 78% N₂ next to a plant with yellow leaves.') },
        options: [
          { text: q('Lá không cho khí N₂ lọt vào', 'Leaves do not let N₂ in') },
          { text: q('N₂ là khí độc với cây', 'N₂ is toxic to plants') },
          { text: q('Cây không tách nổi hai nguyên tử N', 'Plants cannot pull the two N atoms apart') }
        ],
        answer: 2,
        reveal: q('N₂ vẫn ra vào lá mỗi ngày. Nhưng hai nguyên tử N giữ nhau rất chặt, cây không có cách nào bẻ ra. Phải có tia sét, vài loài vi khuẩn hoặc nhà máy làm giúp.', 'N₂ drifts in and out of leaves every day. But its two atoms hold each other so tightly that plants cannot break them. Lightning, certain bacteria or a factory must do it for them.')
      },
      explore: {
        intro: q('Con đoán trước, kết quả hiện sau. Mỗi câu chỉ tính lần đoán đầu.', 'Guess first, then see the result. Only the first guess of each case counts.'),
        widget: 'c11-nitrogen/nitrogen-lab',
        tasks: [
          { id: 'c11ni-t1', auto: true, text: q('Mở Đếm electron. Đoán đúng ngay lần đầu ở 4 câu.', 'Open Count electrons. Get 4 cases right on the first guess.') },
          { id: 'c11ni-t2', auto: true, text: q('Mở Trong phòng thí nghiệm. Đoán đúng ngay lần đầu ở 4 câu.', 'Open In the lab. Get 4 cases right on the first guess.') },
          { id: 'c11ni-t3', auto: false, text: q('Tự trả lời rồi đánh dấu: vì sao NH₃ thành NH₄⁺ mà số oxi hoá của N không đổi?', 'Answer for yourself, then tick: why does N keep its oxidation number when NH₃ becomes NH₄⁺?') }
        ]
      },
      why: {
        blocks: [
          {
            type: 'chain',
            title: q('Mở khoá N₂', 'Unlocking N₂'),
            items: [
              { svg: figTriple, alt: q('Hai nguyên tử N nối bằng ba vạch.', 'Two N atoms joined by three lines.'), text: q('Hai nguyên tử N dùng chung ba cặp electron. **Liên kết ba** này rất bền, nên ở nhiệt độ thường N₂ gần như trơ.', 'The two N atoms share three pairs of electrons. This **triple bond** is very strong, so N₂ is nearly inert at room temperature.') },
              { svg: figFix, alt: q('Tia sét tạo NO; nốt sần ở rễ đậu tạo NH₃.', 'Lightning makes NO; nodules on bean roots make NH₃.'), text: q('Tia sét đủ nóng để gộp N₂ với O₂. Vi khuẩn trong nốt sần rễ đậu làm ra NH₃. Đó là **cố định nitrogen**.', 'Lightning is hot enough to join N₂ with O₂. Bacteria in bean root nodules make NH₃. This is **nitrogen fixation**.') },
              { svg: figHaber, alt: q('N₂ và H₂ thành NH₃ với sắt, nóng và áp suất cao.', 'N₂ and H₂ make NH₃ with iron, heat and high pressure.'), text: q('Nhà máy ép N₂ với H₂ ở nhiệt độ và áp suất cao, có sắt làm xúc tác, để lấy **ammonia** NH₃.', 'Factories press N₂ and H₂ together, hot and at high pressure, over an iron catalyst to get **ammonia**, NH₃.') }
            ]
          },
          { type: 'check', question: mc('c11ni-c1', 'predict',
            q('Túi khoai tây chiên được bơm phồng bằng khí nitrogen. Nếu bơm không khí thường thì sau vài tháng khoai sẽ thế nào?', 'Crisp packets are puffed up with nitrogen. If plain air were used, what would the crisps be like after some months?'),
            [
              [q('Vẫn y như bơm nitrogen, vì khí không ngấm', 'Just the same, as gas does not soak in'), q('Trong không khí có khí nào hay phản ứng với dầu mỡ?', 'Which gas in air likes to react with oil?')],
              [q('Có mùi dầu ôi và mất ngon', 'They smell of stale oil and taste bad'), q('Oxygen phản ứng dần với dầu. Nitrogen thì để yên.', 'Oxygen slowly reacts with the oil. Nitrogen leaves it alone.'), true],
              [q('Giòn hơn vì có thêm khí oxygen', 'Crisper, thanks to the extra oxygen'), q('Bánh để hở ngoài không khí có giòn hơn không?', 'Do biscuits left out in the air get crisper?')],
              [q('Túi tự nổ tung', 'The packet bursts by itself'), q('Khí trong túi có nhiều lên không?', 'Does the amount of gas grow?')]
            ],
            q('Lớp nitrogen còn làm đệm để khoai không vỡ. Nhiều loại thuốc và rượu vang cũng được giữ như vậy.', 'The nitrogen also cushions the crisps. Many medicines and wines are kept the same way.'),
            { svg: figC1, alt: q('Một túi bơm N₂ và một túi có O₂.', 'One packet with N₂ and one with O₂.') }) },
          {
            type: 'chain',
            title: q('Cặp electron của ammonia', 'Ammonia’s spare pair'),
            items: [
              { svg: figPair, alt: q('NH₃ có một cặp electron riêng, đón H⁺.', 'NH₃ has a spare electron pair that takes in H⁺.'), text: q('Trong NH₃, N còn một cặp electron chưa dùng. Cặp ấy sẵn sàng đón một ion H⁺.', 'In NH₃, N has one electron pair to spare. That pair is ready to take in an H⁺ ion.') },
              { svg: figBase, alt: q('NH₃ với nước cho NH₄⁺ và OH⁻.', 'NH₃ with water gives NH₄⁺ and OH⁻.'), text: q('Gặp nước, nó giành H⁺ và để lại OH⁻. Vì vậy dung dịch ammonia là một base yếu, làm quỳ hoá xanh.', 'In water it grabs an H⁺ and leaves OH⁻ behind. So ammonia solution is a weak base and turns litmus blue.') },
              { svg: figSalt, alt: q('NH₄⁺ gặp OH⁻ khi đun thì nhả NH₃.', 'NH₄⁺ with OH⁻ and heat lets NH₃ go.'), text: q('Gặp acid, nó thành **muối ammonium** chứa NH₄⁺, tan tốt. Đun với kiềm thì NH₄⁺ lại nhả NH₃.', 'With an acid it makes an **ammonium salt** holding NH₄⁺, which dissolves well. Heat that with an alkali and NH₃ is let go.') }
            ]
          },
          { type: 'check', question: mc('c11ni-c2', 'explain',
            q('Bình đầy khí NH₃ úp ngược, có ống nối xuống chậu nước. Vài giọt nước vừa vào bình, nước trong chậu liền phun lên thành tia. Vì sao?', 'A flask of NH₃ gas is turned upside down, with a tube down to a bowl of water. Once a few drops get in, water shoots up like a fountain. Why?'),
            [
              [q('Vì NH₃ nhẹ hơn không khí nên kéo nước lên', 'Because NH₃ is lighter than air and lifts the water'), q('Khí nhẹ có tay để kéo nước không?', 'Can a light gas pull on water?')],
              [q('Vì NH₃ gặp nước thì nổ', 'Because NH₃ explodes with water'), q('Nếu nổ thì nước bị đẩy vào hay đẩy ra?', 'Would an explosion push water in or out?')],
              [q('Vì NH₃ tan gần hết, trong bình gần như trống', 'Because nearly all NH₃ dissolves, leaving the flask empty'), q('Áp suất bên trong tụt, không khí bên ngoài ép nước lên.', 'Pressure inside drops, and the air outside pushes the water up.'), true],
              [q('Vì NH₃ làm nước sôi', 'Because NH₃ boils the water'), q('Có gì đang đun chậu nước không?', 'Is anything heating the bowl?')]
            ],
            q('Một lít nước hoà tan được khoảng 700 lít khí NH₃. Cho phenolphthalein vào chậu thì tia nước hoá hồng.', 'One litre of water dissolves about 700 litres of NH₃. With phenolphthalein in the bowl, the fountain turns pink.'),
            { svg: figC2, alt: q('Bình NH₃ úp trên chậu nước, tia nước phun lên.', 'A flask of NH₃ over a bowl, with water spraying up.') }) },
          {
            type: 'chain',
            title: q('Ra tới ruộng', 'Out to the fields'),
            items: [
              { svg: figUse, alt: q('Phần lớn ammonia dùng làm phân đạm.', 'Most ammonia goes into fertiliser.'), text: q('Phần lớn ammonia trên thế giới thành phân đạm. Phần còn lại làm thuốc, sợi, chất làm lạnh.', 'Most of the world’s ammonia becomes fertiliser. The rest goes into drugs, fibres and coolants.') },
              { svg: figRun, alt: q('Đạm thừa trôi xuống ao, tảo mọc dày.', 'Spare nitrogen washes into a pond and algae spread.'), text: q('Bón dư thì mưa cuốn đạm xuống ao hồ. Tảo mọc dày, chết đi, thối rữa và rút hết oxygen của cá.', 'Use too much and rain washes it into ponds. Algae spread, die and rot, taking the oxygen that fish need.') }
            ]
          },
          { type: 'callout', kind: 'model', text: q('N₂ chỉ trơ ở nhiệt độ thường. Trong máy ô tô nóng, nó vẫn gộp với oxygen thành khí độc.', 'N₂ is inert only when cool. In a hot car engine it does join oxygen to make toxic gases.') }
        ]
      },
      summary: {
        figure: { svg: figSummary, alt: q('N₂ thành NH₃ rồi thành NH₄⁺.', 'N₂ to NH₃ to NH₄⁺.') },
        keyPoints: [
          { svg: figTriple, alt: q('Liên kết ba trong N₂.', 'The triple bond in N₂.'), text: q('Liên kết ba làm N₂ gần như trơ.', 'The triple bond keeps N₂ nearly inert.') },
          { svg: figPair, alt: q('NH₃ đón H⁺.', 'NH₃ takes in H⁺.'), text: q('NH₃ đón H⁺ nên là base yếu.', 'NH₃ takes in H⁺, so it is a weak base.') },
          { svg: figSalt, alt: q('Muối ammonium với kiềm.', 'Ammonium salt with alkali.'), text: q('Muối ammonium gặp kiềm nóng thì nhả NH₃.', 'Ammonium salts with hot alkali release NH₃.') }
        ],
        links: [
          { lesson: 'c11-equilibrium', note: q('Phản ứng tạo NH₃ là một cân bằng, nên phải chọn nhiệt độ và áp suất.', 'Making NH₃ is an equilibrium, so heat and pressure must be chosen.') },
          { lesson: 'c8-fertilizers', note: q('Lớp 8 con đọc nhãn phân bón. Giờ con biết đạm trong đó từ đâu ra.', 'In grade 8 you read fertiliser labels. Now you know where the nitrogen came from.') }
        ]
      },
      practice: {
        questions: [
          mc('c11ni-p1', 'find-error',
            q('Bác Năm trộn phân đạm NH₄NO₃ với vôi rồi mới đem bón, để “ra ruộng một lần cho tiện”. Cách làm ấy hỏng ở chỗ nào?', 'Mr Nam mixes NH₄NO₃ fertiliser with lime before spreading, to “save a trip”. What goes wrong?'),
            [
              [q('Vôi sẽ hút hết nước ở trong ruộng', 'The lime will soak up all the water in the field'), q('Một bao vôi hút được bao nhiêu nước so với cả ruộng?', 'How much water can a sack of lime take from a field?')],
              [q('Cây chỉ ăn được một loại phân mỗi ngày', 'Plants can take one fertiliser a day'), q('Rễ có đếm ngày để hút chất khoáng không?', 'Do roots count days when taking up minerals?')],
              [q('Hai chất ấy trộn vào sẽ nổ', 'The two explode when mixed'), q('Trong trò chơi, muối ammonium gặp kiềm thì sao?', 'In the game, what did an ammonium salt do with an alkali?')],
              [q('Đạm bay đi thành khí mùi khai', 'The nitrogen flies off as a smelly gas'), q('Vôi là kiềm, nên NH₄⁺ nhả NH₃ vào không khí.', 'Lime is an alkali, so NH₄⁺ gives its NH₃ to the air.'), true]
            ],
            q('Nên bón vôi trước, vài tuần sau mới bón đạm. Khi ấy vôi đã phản ứng xong với đất chua.', 'Lime first, and add nitrogen some weeks later, once the lime has finished with the acidic soil.'),
            { svg: figP1, alt: q('NH₄NO₃ trộn với Ca(OH)₂.', 'NH₄NO₃ mixed with Ca(OH)₂.') }),
          mc('c11ni-p2', 'what-if',
            q('Dung dịch ammonia có phenolphthalein đang màu hồng. Nhỏ dần HCl vào tới dư thì màu thế nào?', 'Ammonia solution with phenolphthalein is pink. Drip in HCl until there is too much. What happens to the colour?'),
            [
              [q('Hồng đậm lên', 'It turns a deeper pink'), q('Màu hồng cần OH⁻. Thêm acid thì OH⁻ nhiều lên hay ít đi?', 'Pink needs OH⁻. Does acid add OH⁻ or remove it?')],
              [q('Chuyển sang xanh', 'It turns blue'), q('Đó là màu của chất chỉ thị khác.', 'That is the colour of another indicator.')],
              [q('Nhạt dần rồi mất màu', 'It fades, then goes colourless'), q('H⁺ ghép với NH₃ thành NH₄⁺, không còn gì sinh ra OH⁻.', 'H⁺ joins NH₃ as NH₄⁺, and nothing is left to make OH⁻.'), true],
              [q('Vẫn hồng, vì ammonia là base yếu', 'It stays pink, as ammonia is a weak base'), q('Base yếu có bị acid trung hoà không?', 'Can an acid neutralise a weak base?')]
            ],
            q('Cách này cũng dùng để chuẩn độ ammonia: màu mất ở đâu thì đọc thể tích acid ở đó.', 'Ammonia is titrated this way too: note the volume of acid at the point where the colour goes.'),
            { svg: figP2, alt: q('Cốc NH₃ màu hồng, nhỏ HCl vào.', 'A pink beaker of NH₃ with HCl dripping in.') }),
          mc('c11ni-p3', 'explain',
            q('Bệnh viện giữ tế bào hiến tặng trong nitrogen lỏng ở −196 °C. Vì sao người ta chọn nitrogen?', 'Hospitals keep donated cells in liquid nitrogen at −196 °C. Why nitrogen?'),
            [
              [q('Vì nitrogen nuôi tế bào sống tiếp', 'Because nitrogen feeds the cells'), q('Tế bào người có dùng được khí N₂ không?', 'Can human cells use N₂?')],
              [q('Vì nó rất lạnh mà không phản ứng với mẫu', 'Because it is very cold yet leaves the sample alone'), q('Thêm nữa nó lấy từ không khí nên rẻ.', 'It also comes from air, so it is cheap.'), true],
              [q('Vì nó giết hết vi khuẩn trong bình', 'Because it kills all the bacteria in the tank'), q('Nhiều vi khuẩn chịu lạnh được. Lí do chính là gì?', 'Many bacteria survive the cold. What is the main reason?')],
              [q('Vì nó không bao giờ bay hơi', 'Because it never evaporates'), q('Ở phòng 25 °C, chất lỏng −196 °C sẽ thế nào?', 'In a 25 °C room, what does a −196 °C liquid do?')]
            ],
            q('Oxygen lỏng cũng rất lạnh, nhưng làm mọi thứ dễ bốc cháy. Nitrogen thì để yên tất cả.', 'Liquid oxygen is very cold too, but makes things burn fiercely. Nitrogen leaves everything alone.'),
            { svg: figP3, alt: q('Bình nitrogen lỏng −196 °C chứa ống mẫu.', 'A tank of liquid nitrogen at −196 °C holding sample tubes.') }),
          {
            id: 'c11ni-p4', type: 'numeric', kind: 'compute',
            prompt: q('N₂ + 3H₂ → 2NH₃. Nếu không hao hụt, cần bao nhiêu tấn N₂ để làm ra 51 tấn NH₃? (N = 14, H = 1)', 'N₂ + 3H₂ → 2NH₃. With nothing lost, how many tonnes of N₂ make 51 tonnes of NH₃? (N = 14, H = 1)'),
            figure: { svg: figP4, alt: q('N₂ chưa biết thành 51 tấn NH₃.', 'An unknown amount of N₂ becomes 51 tonnes of NH₃.') },
            answer: 42, tolerance: 0, unit: q('tấn', 'tonnes'),
            commonErrors: [
              { value: 84, feedback: q('Một phân tử N₂ cho mấy phân tử NH₃?', 'How many NH₃ does one N₂ give?') },
              { value: 51, feedback: q('Trong 51 tấn ấy còn có hydrogen nữa.', 'Those 51 tonnes contain hydrogen too.') }
            ],
            wrongFeedback: q('Xem 28 phần N₂ cho mấy phần NH₃.', 'See how many parts of NH₃ come from 28 parts of N₂.'),
            hint: q('2NH₃ nặng 34 phần.', '2NH₃ weighs 34 parts.'),
            explain: q('Cứ 34 phần NH₃ có 28 phần là N. Vậy 51 × 28 : 34 = 42 tấn, lấy từ không khí gần như miễn phí. Phần tốn tiền là H₂.', 'Of every 34 parts of NH₃, 28 are N. So 51 × 28 : 34 = 42 tonnes, nearly free from the air. The costly part is H₂.')
          },
          {
            id: 'c11ni-p5', type: 'order', kind: 'predict',
            prompt: q('Xếp bốn chất trong hình theo số oxi hoá của N, từ thấp nhất đến cao nhất.', 'Order the four substances in the figure by the oxidation number of N, lowest first.'),
            figure: { svg: figP5, alt: q('Bốn chất: HNO₃, N₂, NO, NH₃.', 'Four substances: HNO₃, N₂, NO, NH₃.') },
            items: [
              { text: q('Chất NH₃', 'NH₃ itself') },
              { text: q('Chất N₂', 'N₂ itself') },
              { text: q('Chất NO', 'NO itself') },
              { text: q('Chất HNO₃', 'HNO₃ itself') }
            ],
            wrongFeedback: q('Đứng cạnh H thì N mang số âm, đứng cạnh O thì số dương.', 'Next to H, N is negative; next to O, positive.'),
            hint: q('Cộng cả phân tử phải bằng 0.', 'The whole molecule must add up to 0.'),
            explain: q('Các số là −3, 0, +2 và +5. NH₃ thấp nhất nên chỉ có thể cho electron, HNO₃ cao nhất nên chỉ có thể nhận.', 'They are −3, 0, +2 and +5. NH₃ is lowest, so N can only give electrons; HNO₃ is highest, so it can only take them.')
          },
          mc('c11ni-p6', 'compute',
            q('Đun 10,7 g NH₄Cl với NaOH dư. Thu được bao nhiêu lít NH₃ ở 25 °C, 1 bar? (NH₄Cl = 53,5; 1 mol khí chiếm 24,79 L)', 'Heat 10.7 g of NH₄Cl with excess NaOH. How many litres of NH₃ form at 25 °C and 1 bar? (NH₄Cl = 53.5; 1 mol of gas fills 24.79 L)'),
            [
              [q('4,96 L', '4.96 L'), q('Có 0,2 mol muối, mỗi mol cho một mol khí.', 'There is 0.2 mol of salt, and each mole gives one of gas.'), true],
              [q('24,79 L', '24.79 L'), q('Đó là thể tích của 1 mol. Ở đây có mấy mol?', 'That is 1 mol. How many moles are there here?')],
              [q('0,2 L', '0.2 L'), q('0,2 là số mol. Còn phải đổi ra lít.', '0.2 is the moles. It must still become litres.')],
              [q('19,83 L', '19.83 L'), q('Con nhân với 0,8. Tính lại 10,7 chia 53,5.', 'You multiplied by 0.8. Work out 10.7 over 53.5 again.')]
            ],
            q('Một thìa muối nhỏ cho gần 5 lít khí. Vì vậy thí nghiệm này phải làm trong tủ hút.', 'A small spoon of salt gives nearly 5 litres of gas. That is why this is done in a fume cupboard.'),
            { svg: figP6, alt: q('NH₄Cl cho một quả bóng khí NH₃.', 'NH₄Cl gives a balloon of NH₃.') })
        ]
      },
      apply: {
        intro: q('Chiếc quẩy nóng, két sắt, ruộng đậu: nitrogen có mặt ở cả ba.', 'A hot fried breadstick, a safe, a bean field: nitrogen is in all three.'),
        questions: [
          mc('c11ni-a1', 'real-world',
            q('Quẩy làm với bột nở NH₄HCO₃. Vừa vớt khỏi chảo, quẩy có mùi khai nhẹ, để vài phút thì hết. Vì sao?', 'Fried breadsticks are made with NH₄HCO₃. Fresh from the pan they smell slightly sharp, but not after a few minutes. Why?'),
            [
              [q('NH₃ còn kẹt trong lỗ bánh rồi thoát hết', 'NH₃ trapped in the holes then escapes'), q('Chính khí ấy cùng CO₂ và hơi nước đã làm bánh phồng.', 'That gas, with CO₂ and steam, is what puffed it up.'), true],
              [q('Dầu chiên bị cháy khét', 'The frying oil got burnt'), q('Dầu cháy thì mùi có tự hết sau vài phút không?', 'Would a burnt smell vanish in minutes?')],
              [q('Mùi vẫn còn nguyên, nhưng mũi đã quen với nó', 'The smell is still there, but your nose is used to it'), q('Người mới bước vào bếp có còn ngửi thấy không?', 'Would someone who just walked in smell it?')],
              [q('Bột mì tự sinh ra ammonia khi nguội', 'Flour makes ammonia as it cools'), q('Đang nóng thì có mùi, nguội thì hết. Có khớp không?', 'It smells when hot, not when cool. Does that fit?')]
            ],
            q('Bánh mỏng, rỗng thì NH₃ thoát dễ. Bánh bông lan dày giữ khí lại nên người ta dùng loại bột nở khác.', 'Thin, hollow pastry lets NH₃ out. A thick sponge would hold it, so bakers use another powder there.'),
            { svg: figA1, alt: q('Chiếc quẩy nóng có lỗ khí, NH₃ bay lên.', 'A hot breadstick with holes; NH₃ rises.') }),
          mc('c11ni-a2', 'connect',
            q('Có tiền trong két khoá ba lớp thì giàu mà vẫn không mua nổi ổ bánh. Cây giữa không khí đầy N₂ cũng vậy. “Ba lớp khoá” giống gì?', 'With money in a triple-locked safe you are rich yet cannot buy bread. A plant in air full of N₂ is the same. What are the “three locks” like?'),
            [
              [q('Lớp vỏ của lá cây', 'The skin of the leaf'), q('N₂ vẫn lọt vào lá. Vậy chỗ kẹt ở đâu?', 'N₂ does get in. So where is it stuck?')],
              [q('Rễ cây', 'The roots of the plant'), q('Cái đó giống tay cầm ví hơn.', 'That is more like the hand holding the purse.')],
              [q('Phân đạm', 'Nitrogen fertiliser'), q('Cái đó giống tiền mặt, tiêu được ngay.', 'That is like cash you can spend at once.')],
              [q('Ba cặp electron chung trong N₂', 'The three shared pairs in N₂'), q('Phải mở hết cả ba thì N mới tự do.', 'All three must open before N is free.'), true]
            ],
            q('Ví dụ này gãy ở một điểm: két chỉ cần đúng chìa, còn bẻ N₂ thì phải tốn rất nhiều năng lượng.', 'The picture breaks at one point: a safe needs only the right key, but breaking N₂ costs a great deal of energy.'),
            { svg: figA2, alt: q('Két sắt chứa N với ba thanh khoá.', 'A safe holding N with three bolts.') }),
          {
            id: 'c11ni-a3', type: 'open', kind: 'explain',
            prompt: q('Nhiều nơi trồng một vụ đậu rồi mới trồng ngô, và vùi luôn thân rễ đậu xuống đất. Vụ ngô sau tốt hơn dù bón ít phân. Con giải thích vì sao.', 'In many places people grow beans before maize and dig the bean stems and roots into the soil. The maize does better with less fertiliser. Explain why.'),
            figure: { svg: figA3, alt: q('Cây đậu có nốt sần, sau đó là cây ngô.', 'A bean plant with nodules, then a maize plant.') },
            points: [
              q('Rễ đậu có vi khuẩn sống trong nốt sần.', 'Bean roots have bacteria living in nodules.'),
              q('Vi khuẩn biến N₂ của không khí thành dạng đạm cây dùng được.', 'The bacteria turn N₂ from the air into nitrogen plants can use.'),
              q('Vùi thân rễ xuống thì đạm ấy ở lại đất cho cây ngô.', 'Digging in the plants leaves that nitrogen in the soil for the maize.')
            ],
            model: q('Rễ đậu có vi khuẩn sống trong nốt sần. Chúng biến N₂ của không khí thành NH₃, dạng đạm cây dùng được. Khi vùi thân rễ xuống, đạm ấy ở lại trong đất, nên cây ngô vụ sau có sẵn đạm mà không cần bón nhiều.', 'Bean roots have bacteria living in nodules. They turn N₂ from the air into NH₃, nitrogen that plants can use. When the plants are dug in, that nitrogen stays in the soil, so the maize has it ready without much fertiliser.'),
            explain: q('Vi khuẩn làm ở nhiệt độ thường điều mà nhà máy phải cần 450 °C. Người ta vẫn đang học theo chúng.', 'Bacteria do at room temperature what a factory needs 450 °C for. People are still trying to copy them.')
          }
        ],
        mission: q('Nhổ nhẹ một cây đậu hoặc cây lạc, rửa sạch rễ và tìm các nốt sần. Bấm đôi một nốt: ruột màu hồng là vi khuẩn đang làm việc.', 'Gently pull up a bean or peanut plant, rinse the roots and look for nodules. Split one: a pink inside means the bacteria are at work.')
      },
      review: {
        cards: [
          { id: 'c11ni-r1', front: q('Vì sao N₂ gần như trơ ở nhiệt độ thường?', 'Why is N₂ nearly inert when cool?'), back: q('Liên kết ba giữa hai nguyên tử N rất bền.', 'The triple bond between its atoms is very strong.') },
          { id: 'c11ni-r2', front: q('Cố định nitrogen là gì?', 'What is nitrogen fixation?'), back: q('Biến N₂ thành hợp chất cây dùng được, nhờ sét, vi khuẩn hoặc nhà máy.', 'Turning N₂ into compounds plants can use, by lightning, bacteria or factories.') },
          { id: 'c11ni-r3', front: q('Vì sao NH₃ là base?', 'Why is NH₃ a base?'), back: q('N còn một cặp electron để đón H⁺.', 'N has a spare electron pair to take in H⁺.') },
          { id: 'c11ni-r4', front: q('Nhận ra muối ammonium bằng cách nào?', 'How do you spot an ammonium salt?'), back: q('Đun với kiềm, có khí mùi khai làm quỳ ẩm hoá xanh.', 'Heat with alkali: a sharp gas turns damp litmus blue.') },
          { id: 'c11ni-r5', front: q('Bón dư đạm gây hại gì cho ao hồ?', 'What harm does extra nitrogen do to ponds?'), back: q('Tảo mọc dày, khi thối rữa rút hết oxygen của cá.', 'Algae spread, and as they rot they take the oxygen fish need.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
