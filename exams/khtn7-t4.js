/* Thi thử tháng 4 · KHTN 7 (Kết nối tri thức): Chương VIII · Bài 33 Cảm ứng ở sinh vật và tập tính ở động vật, Bài 34 Vận dụng
 * hiện tượng cảm ứng ở sinh vật vào thực tiễn, Bài 35 Thực hành cảm ứng ở sinh vật; Chương IX · Bài 36 Khái quát về sinh trưởng
 * và phát triển ở sinh vật, Bài 37 Ứng dụng sinh trưởng và phát triển ở sinh vật vào thực tiễn.
 * 22 câu trắc nghiệm (7 điểm) + 2 bài tự luận (3 điểm). Thuật ngữ theo bài "Cảm ứng ở sinh vật" và "Sinh trưởng và phát triển
 * ở sinh vật" của app: tính hướng sáng, hướng nước, hướng tiếp xúc; tập tính bẩm sinh, học được; mô phân sinh đỉnh, bên, lóng;
 * nhiệt độ cực thuận. Đồ thị cá rô phi theo các mốc 5,6 °C, 30 °C, 42 °C (tests/exams-t3-5.test.js kiểm đỉnh đồ thị).
 */
(function (root) {
  'use strict';
  var KL = root.KL, T = KL.svg.t, card = KL.svg.card, arrow = KL.svg.arrow;
  var INK = '#1e293b', RED = '#dc2626', GREEN = '#15803d', LEAFC = '#4ade80';
  var LBL = { size: 18, weight: 800, fill: INK };

  function o(vi, en, fbVi, fbEn, correct) {
    var x = { text: { vi: vi, en: en }, feedback: { vi: fbVi, en: fbEn } };
    if (correct) x.correct = true;
    return x;
  }
  function q(id, kind, pVi, pEn, options, eVi, eEn, figure) {
    var x = { id: id, type: 'mcq', kind: kind, prompt: { vi: pVi, en: pEn }, options: options, explain: { vi: eVi, en: eEn } };
    if (figure) x.figure = figure;
    return x;
  }
  var OK = ['Đúng.', 'Correct.'];
  function ok(vi, en, fbVi, fbEn) { return o(vi, en, fbVi || OK[0], fbEn || OK[1], true); }
  function fig(svg, altVi, altEn) { return { svg: svg, alt: { vi: altVi, en: altEn } }; }
  function r2(v) { return Math.round(v * 100) / 100; }

  /* ---------- hình: chậu cây trong phòng, ngọn cong về phía cửa sổ có nắng ---------- */
  var figWindow = card('<rect x="0" y="0" width="400" height="220" rx="16" fill="#f1f5f9"/>' +
    '<rect x="300" y="30" width="80" height="110" fill="#fef9c3" stroke="#78350f" stroke-width="5"/><line x1="340" y1="30" x2="340" y2="140" stroke="#78350f" stroke-width="4"/>' +
    '<path d="M300,60 L200,100 M300,90 L200,130 M300,120 L210,150" stroke="#fde047" stroke-width="4" stroke-dasharray="10 8"/>' +
    '<path d="M100,200 h70 l-8,-40 h-54 Z" fill="#c2410c" stroke="#7c2d12" stroke-width="2.5" transform="translate(0,0)"/>' +
    '<path d="M135,160 C134,120 150,90 196,74" stroke="#65a30d" stroke-width="7" fill="none" stroke-linecap="round"/>' +
    '<ellipse cx="150" cy="112" rx="18" ry="8" transform="rotate(-30 150 112)" fill="' + LEAFC + '" stroke="' + GREEN + '" stroke-width="2"/>' +
    '<ellipse cx="174" cy="86" rx="18" ry="8" transform="rotate(-20 174 86)" fill="' + LEAFC + '" stroke="' + GREEN + '" stroke-width="2"/>' +
    '<ellipse cx="204" cy="70" rx="14" ry="7" transform="rotate(-15 204 70)" fill="' + LEAFC + '" stroke="' + GREEN + '" stroke-width="2"/>', 220);

  /* ---------- hình: tua cuốn của cây mướp quấn quanh cọc ---------- */
  var figTendril = card('<rect x="0" y="0" width="400" height="220" rx="16" fill="#f0fdf4"/>' +
    '<rect x="230" y="20" width="14" height="190" fill="#a16207" stroke="#713f12" stroke-width="2"/>' +
    '<path d="M60,200 C90,150 120,120 170,110 C200,104 216,100 226,96" stroke="#65a30d" stroke-width="6" fill="none"/>' +
    [96, 80, 64, 48].map(function (y) { return '<ellipse cx="237" cy="' + y + '" rx="13" ry="5" fill="none" stroke="#16a34a" stroke-width="3"/>'; }).join('') +
    '<path d="M120,128 q-30,-30 -6,-50 q24,10 6,50 Z M170,110 q-10,-36 18,-44 q12,24 -18,44 Z" fill="' + LEAFC + '" stroke="' + GREEN + '" stroke-width="2"/>' +
    '<circle cx="96" cy="168" r="10" fill="#facc15" stroke="#a16207" stroke-width="2"/>', 220);

  /* ---------- hình: vòng đời bướm 1 trứng, 2 sâu (ấu trùng), 3 nhộng, 4 bướm; số 3 có dấu hỏi ---------- */
  var CYCLE = [[90, 60], [310, 60], [310, 170], [90, 170]];
  function stage(i) {
    var x = CYCLE[i][0], y = CYCLE[i][1];
    if (i === 0) return '<ellipse cx="' + (x - 12) + '" cy="' + y + '" rx="7" ry="9" fill="#fef3c7" stroke="#a16207" stroke-width="2"/><ellipse cx="' + (x + 4) + '" cy="' + (y + 4) + '" rx="7" ry="9" fill="#fef3c7" stroke="#a16207" stroke-width="2"/><ellipse cx="' + (x + 18) + '" cy="' + (y - 2) + '" rx="7" ry="9" fill="#fef3c7" stroke="#a16207" stroke-width="2"/>';
    if (i === 1) { var s = ''; for (var k = 0; k < 6; k++) s += '<circle cx="' + (x - 30 + k * 12) + '" cy="' + y + '" r="8" fill="#84cc16" stroke="#3f6212" stroke-width="2"/>'; return s + '<circle cx="' + (x + 34) + '" cy="' + (y - 2) + '" r="3" fill="' + INK + '"/>'; }
    if (i === 2) return '<path d="M' + x + ',' + (y - 34) + ' C' + (x + 20) + ',' + (y - 20) + ' ' + (x + 18) + ',' + (y + 22) + ' ' + x + ',' + (y + 30) + ' C' + (x - 18) + ',' + (y + 22) + ' ' + (x - 20) + ',' + (y - 20) + ' ' + x + ',' + (y - 34) + ' Z" fill="#d6b98c" stroke="#78350f" stroke-width="2.5"/>' +
      T(x + 40, y + 8, '?', '', { size: 30, weight: 900, fill: RED });
    return '<path d="M' + x + ',' + y + ' C' + (x - 40) + ',' + (y - 40) + ' ' + (x - 50) + ',' + (y + 10) + ' ' + x + ',' + y + ' C' + (x + 40) + ',' + (y - 40) + ' ' + (x + 50) + ',' + (y + 10) + ' ' + x + ',' + y + ' Z" fill="#fb923c" stroke="#9a3412" stroke-width="2.5"/>' +
      '<path d="M' + x + ',' + y + ' C' + (x - 30) + ',' + (y + 30) + ' ' + (x - 8) + ',' + (y + 34) + ' ' + x + ',' + y + ' C' + (x + 8) + ',' + (y + 34) + ' ' + (x + 30) + ',' + (y + 30) + ' ' + x + ',' + y + ' Z" fill="#fdba74" stroke="#9a3412" stroke-width="2"/>' +
      '<line x1="' + x + '" y1="' + (y - 14) + '" x2="' + x + '" y2="' + (y + 22) + '" stroke="' + INK + '" stroke-width="4" stroke-linecap="round"/>';
  }
  function badge(n, x, y) { return '<circle class="badge" data-n="' + n + '" cx="' + x + '" cy="' + y + '" r="15" fill="#fff" stroke="' + INK + '" stroke-width="2.5"/>' + T(x, y + 7, String(n), '', { size: 18, weight: 900, fill: INK }); }
  var figCycle = card(stage(0) + stage(1) + stage(2) + stage(3) +
    arrow(140, 60, 250, 60, '#64748b', 4) + arrow(310, 90, 310, 128, '#64748b', 4) + arrow(260, 172, 150, 172, '#64748b', 4) + arrow(90, 140, 90, 86, '#64748b', 4) +
    CYCLE.map(function (p, i) { return badge(i + 1, p[0] - 56, p[1] - 30); }).join(''), 220);

  /* ---------- hình: đồ thị tốc độ sinh trưởng của cá rô phi theo nhiệt độ ---------- */
  var GRAPH = { x0: 50, x1: 366, y0: 180, t0: 0, t1: 45 };
  function gx(t) { return r2(GRAPH.x0 + (t - GRAPH.t0) * (GRAPH.x1 - GRAPH.x0) / (GRAPH.t1 - GRAPH.t0)); }
  var TILAPIA = { low: 5.6, best: 30, high: 42 };
  var figTilapia = (function () {
    var s = '<line x1="' + GRAPH.x0 + '" y1="' + GRAPH.y0 + '" x2="' + GRAPH.x1 + '" y2="' + GRAPH.y0 + '" stroke="' + INK + '" stroke-width="2.5"/><line x1="' + GRAPH.x0 + '" y1="' + GRAPH.y0 + '" x2="' + GRAPH.x0 + '" y2="20" stroke="' + INK + '" stroke-width="2.5"/>';
    var lo = gx(TILAPIA.low), hi = gx(TILAPIA.high), top = gx(TILAPIA.best);
    s += '<path class="curve" data-peak="' + top + '" d="M' + lo + ',' + GRAPH.y0 + ' C' + r2(lo + 90) + ',' + GRAPH.y0 + ' ' + r2(top - 70) + ',40 ' + top + ',40 C' + r2(top + 40) + ',40 ' + r2(hi - 14) + ',100 ' + hi + ',' + GRAPH.y0 + '" stroke="' + RED + '" stroke-width="4" fill="none"/>';
    [[TILAPIA.low, '5,6', '5.6'], [TILAPIA.best, '30', '30'], [TILAPIA.high, '42', '42']].forEach(function (m) {
      var x = gx(m[0]); s += '<line class="mark" data-t="' + m[0] + '" x1="' + x + '" y1="' + GRAPH.y0 + '" x2="' + x + '" y2="' + (GRAPH.y0 + 8) + '" stroke="' + INK + '" stroke-width="2.5"/>' + T(x, GRAPH.y0 + 26, m[1], m[2], LBL);
    });
    s += '<line x1="' + top + '" y1="40" x2="' + top + '" y2="' + GRAPH.y0 + '" stroke="#94a3b8" stroke-width="2" stroke-dasharray="5 5"/>';
    s += T(386, GRAPH.y0 + 6, '°C', '', LBL) + T(130, 34, 'Tốc độ lớn', 'Growth rate', LBL);
    return card(s, 232);
  })();

  /* ---------- câu hỏi ---------- */
  var groups = [
    { title: { vi: 'Phần 1 · Cảm ứng ở sinh vật và tập tính ở động vật (Bài 33–35)', en: 'Part 1 · Responses and animal behaviour (Lessons 33–35)' },
      recap: [
        { vi: '**Cảm ứng** là khả năng tiếp nhận và phản ứng với các kích thích từ môi trường. Thực vật có tính hướng sáng, hướng nước, hướng tiếp xúc; thường phản ứng chậm.', en: 'A **response** is how a living thing detects and reacts to stimuli. Plants grow towards light, water and touch, usually slowly.' },
        { vi: '**Tập tính** là chuỗi phản ứng trả lời kích thích. Tập tính bẩm sinh có sẵn từ khi sinh ra; tập tính học được hình thành qua học tập, rút kinh nghiệm.', en: '**Behaviour** is a chain of responses. Innate behaviour is there from birth; learned behaviour comes from experience.' }
      ],
      items: [
        q('k7-response', 'explain', 'Cảm ứng ở sinh vật là gì?', 'What is a response in living things?', [
          ok('Tiếp nhận và phản ứng với kích thích từ môi trường', 'Detecting and reacting to stimuli from the surroundings'),
          o('Sự tăng kích thước và khối lượng của cơ thể', 'The body getting bigger and heavier', 'Đó là sinh trưởng. Cảm ứng là phản ứng với kích thích như ánh sáng, nước, va chạm.', 'That is growth. A response is reacting to things like light, water or touch.'),
          o('Khả năng di chuyển từ nơi này sang nơi khác', 'Being able to move from place to place', 'Cây không di chuyển mà vẫn có cảm ứng. Cảm ứng là tiếp nhận và phản ứng với kích thích.', 'Plants do not move about but still respond. A response is detecting and reacting.')
        ], 'Cảm ứng giúp sinh vật thích ứng với môi trường để tồn tại và phát triển.', 'Responses help living things adapt, survive and develop.'),
        q('k7-phototropism', 'explain', 'Chậu cây đặt trong phòng, sau vài ngày ngọn cong về phía cửa sổ như hình. Đây là hiện tượng gì?', 'A pot plant indoors bends towards the window after a few days. What is this?', [
          ok('Tính hướng sáng', 'Phototropism (towards light)'),
          o('Tính hướng nước', 'Hydrotropism (towards water)', 'Hướng nước là rễ mọc về phía có nước. Ngọn cây cong về phía cửa sổ có ánh sáng.', 'Hydrotropism is roots growing towards water. The shoot bends to the light.'),
          o('Tính hướng tiếp xúc', 'Thigmotropism (towards touch)', 'Hướng tiếp xúc là tua cuốn quấn vào vật nó chạm. Ở đây ngọn cong về nguồn sáng.', 'Thigmotropism is tendrils coiling round what they touch. Here the shoot bends to light.')
        ], 'Ngọn cây cong về phía có ánh sáng, đó là tính hướng sáng.', 'The shoot bends towards light: phototropism.',
          fig(figWindow, 'Chậu cây trong phòng, thân và ngọn cong hẳn về phía cửa sổ có nắng chiếu vào.', 'A pot plant indoors; its stem and tip bend towards a sunny window.')),
        q('k7-hydrotropism', 'explain', 'Nước chỉ thấm ra ở một bên chậu. Sau một thời gian, rễ cây mọc dài về phía đó. Đây là hiện tượng gì?', 'Water seeps out on only one side of a pot. After a while the roots grow towards that side. What is this?', [
          ok('Tính hướng nước', 'Hydrotropism'),
          o('Tính hướng sáng', 'Phototropism', 'Rễ ở trong đất tối, không mọc theo ánh sáng. Rễ mọc về phía có nước.', 'Roots are in dark soil; they are not following light but water.'),
          o('Rễ bị nước đẩy đi', 'The water pushes the roots', 'Nước không đẩy được rễ. Rễ tự mọc dài về phía có nước, đó là cảm ứng.', 'Water does not push roots. The roots grow towards water: a response.')
        ], 'Rễ mọc về phía có nước, đó là tính hướng nước.', 'Roots growing towards water: hydrotropism.'),
        q('k7-tendril', 'explain', 'Tua cuốn của cây mướp chạm vào cọc thì quấn chặt quanh cọc như hình. Đây là hiện tượng gì?', 'A tendril of a luffa vine touches a stake and coils tightly round it. What is this?', [
          ok('Tính hướng tiếp xúc', 'Thigmotropism'),
          o('Tính hướng sáng', 'Phototropism', 'Tua cuốn quấn vì chạm vào cọc, không phải vì ánh sáng.', 'The tendril coils because it touched the stake, not because of light.'),
          o('Sinh trưởng bình thường', 'Just ordinary growth', 'Tua cuốn chỉ quấn khi chạm vào vật. Đó là phản ứng với kích thích tiếp xúc, tức là cảm ứng.', 'It coils only when it touches something: a response to touch.')
        ], 'Tua cuốn phản ứng với kích thích tiếp xúc, đó là tính hướng tiếp xúc. Nhờ vậy cây leo lên cao, đón ánh sáng.', 'The tendril responds to touch, helping the vine climb to the light.',
          fig(figTendril, 'Thân cây mướp vươn tới một cái cọc gỗ; tua cuốn quấn nhiều vòng quanh cọc.', 'A luffa vine reaches a wooden stake; a tendril coils several times round it.')),
        q('k7-mimosa', 'explain', 'Chạm nhẹ vào lá cây trinh nữ (xấu hổ), lá cụp lại sau vài giây. Hiện tượng này là gì?', 'Touch a sensitive plant (mimosa) and its leaves fold within seconds. What is this?', [
          ok('Cảm ứng của cây với va chạm', 'The plant responding to touch'),
          o('Lá bị héo vì cây đang thiếu nước', 'The leaves wilting from lack of water', 'Lá héo thì không xoè lại nhanh. Lá trinh nữ cụp lại vì va chạm, rồi lại xoè ra.', 'Wilted leaves do not open again quickly. These fold because of the touch, then reopen.'),
          o('Lá đang sinh trưởng', 'The leaves growing', 'Sinh trưởng là to ra, nặng thêm. Cụp lá là phản ứng với va chạm.', 'Growth is getting bigger. Folding is a reaction to touch.')
        ], 'Lá trinh nữ cụp lại khi bị chạm, đó là cảm ứng của thực vật.', 'Mimosa leaves fold when touched: a plant response.'),
        q('k7-no-nerves', 'find-error', 'Bình nói: "Cây không có hệ thần kinh nên không có cảm ứng." Bình sai ở đâu?', 'Binh says: "Plants have no nerves, so they cannot respond." What is wrong?', [
          ok('Cây vẫn có cảm ứng, thường chậm hơn động vật', 'Plants do respond, usually more slowly than animals'),
          o('Bình đúng, cảm ứng cần có hệ thần kinh', 'Binh is right: responses need nerves', 'Cây vẫn hướng về ánh sáng, nước, va chạm. Cây có cảm ứng, chỉ thường chậm, mất nhiều giờ, nhiều ngày.', 'Plants turn to light, water and touch. They respond, but usually over hours or days.'),
          o('Cây có hệ thần kinh nằm trong rễ', 'Plants have nerves in their roots', 'Cây không có hệ thần kinh ở đâu cả. Cây vẫn có cảm ứng theo cách khác động vật.', 'Plants have no nerves anywhere. They respond in a different way from animals.')
        ], 'Thực vật có cảm ứng (hướng sáng, hướng nước, hướng tiếp xúc) dù không có hệ thần kinh; phản ứng thường chậm.', 'Plants respond without nerves, usually slowly.'),
        q('k7-innate', 'explain', 'Ví dụ nào dưới đây là tập tính bẩm sinh?', 'Which is an example of innate behaviour?', [
          ok('Nhện tự chăng tơ bắt mồi', 'A spider spinning a web'),
          o('Chó ngồi xuống khi nghe lệnh', 'A dog sitting on command', 'Chó phải tập nhiều lần mới ngồi theo lệnh, nên đó là tập tính học được.', 'The dog had to be trained: learned behaviour.'),
          o('Con vẹt nói được tiếng người', 'A parrot saying words', 'Vẹt phải nghe và tập nhiều lần mới nói được, nên đó là tập tính học được.', 'The parrot learned by hearing and practising: learned behaviour.')
        ], 'Nhện mới nở đã biết chăng tơ, không cần ai dạy, nên đó là tập tính bẩm sinh.', 'Spiders spin webs without being taught: innate.'),
        q('k7-learned', 'explain', 'Ví dụ nào dưới đây là tập tính học được?', 'Which is an example of learned behaviour?', [
          ok('Cá nghe tiếng vỗ tay thì bơi lại', 'Fish swimming over when hands clap'),
          o('Gà con mới nở đã biết mổ thóc', 'A newly hatched chick pecking grain', 'Gà con vừa nở chưa ai dạy đã biết mổ, nên đó là tập tính bẩm sinh.', 'Nobody taught the chick: innate behaviour.'),
          o('Chim én bay về phương nam khi trời lạnh', 'Swallows flying south in the cold', 'Di cư là tập tính có sẵn của loài, không phải do học.', 'Migration is built into the species, not learned.')
        ], 'Người nuôi vỗ tay mỗi lần cho ăn. Lặp lại nhiều lần thì cá học được, đó là tập tính học được.', 'Clapping before every feed, repeated many times: learned behaviour.'),
        q('k7-light-trap', 'real-world', 'Người ta đặt đèn bẫy ở ruộng vào ban đêm để diệt sâu hại. Cách làm này dựa vào điều gì?', 'Farmers set light traps in fields at night to catch pests. What is this based on?', [
          ok('Côn trùng hại cây bay về phía ánh đèn', 'Many pests fly towards light'),
          o('Tính hướng sáng của cây lúa', 'Rice plants growing towards light', 'Tính hướng sáng là của cây, không làm sâu bay vào bẫy. Bẫy dựa vào tập tính của côn trùng.', 'Phototropism is about plants. The trap uses the insects’ behaviour.'),
          o('Ánh đèn ban đêm làm lúa lớn nhanh hơn', 'Light at night makes the rice grow faster', 'Đèn bẫy đặt để bắt côn trùng, không phải để chiếu cho cây.', 'The lamp is there to catch insects, not to light the crop.')
        ], 'Nhiều loài côn trùng có tập tính bay về phía ánh sáng, nên đèn bẫy thu hút và bắt được chúng.', 'Many insects fly to light, so a light trap catches them.')
      ] },
    { title: { vi: 'Phần 2 · Khái quát về sinh trưởng và phát triển (Bài 36)', en: 'Part 2 · Growth and development (Lesson 36)' },
      recap: [
        { vi: '**Sinh trưởng** là sự tăng kích thước và khối lượng cơ thể. **Phát triển** gồm sinh trưởng, phân hoá tế bào và phát sinh hình thái (cơ quan mới, hình dạng mới).', en: '**Growth** is getting bigger and heavier. **Development** includes growth, cell specialisation and new shapes and organs.' },
        { vi: 'Mô phân sinh đỉnh làm cây dài ra; mô phân sinh bên (ở cây hai lá mầm) làm thân, cành to ra; mô phân sinh lóng (ở cây một lá mầm) làm lóng dài ra.', en: 'Apical meristems lengthen; lateral meristems (dicots) thicken; intercalary meristems (monocots) lengthen the internodes.' }
      ],
      items: [
        q('k7-growth-def', 'explain', 'Sinh trưởng ở sinh vật là gì?', 'What is growth in living things?', [
          ok('Sự tăng kích thước và khối lượng cơ thể', 'An increase in body size and mass'),
          o('Sự xuất hiện các cơ quan mới như hoa, quả', 'New organs such as flowers appearing', 'Có cơ quan mới, hình dạng mới là dấu hiệu của phát triển, không chỉ là sinh trưởng.', 'New organs and shapes are signs of development, not just growth.'),
          o('Sự sinh ra cá thể mới', 'Making new individuals', 'Sinh ra cá thể mới là sinh sản.', 'Making new individuals is reproduction.')
        ], 'Sinh trưởng là to ra, nặng thêm nhờ tế bào tăng số lượng và kích thước.', 'Growth: bigger and heavier, as cells multiply and enlarge.'),
        q('k7-development', 'explain', 'Biến đổi nào dưới đây cho thấy sinh vật đang **phát triển**, không chỉ sinh trưởng?', 'Which change shows **development**, not just growth?', [
          ok('Cây lúa trổ bông', 'A rice plant forming ears'),
          o('Lợn con tăng từ 5 kg lên 20 kg', 'A piglet going from 5 kg to 20 kg', 'Tăng khối lượng chỉ là sinh trưởng. Phát triển phải có cơ quan mới hoặc hình dạng mới.', 'Gaining mass is just growth. Development needs a new organ or shape.'),
          o('Thân cây bàng to thêm mỗi năm', 'A tree trunk getting thicker each year', 'Thân to ra là sinh trưởng. Trổ bông là có cơ quan mới.', 'A thicker trunk is growth. Forming ears is a new organ.')
        ], 'Trổ bông là xuất hiện cơ quan mới (hoa), đó là dấu hiệu của phát triển.', 'Forming ears means new organs: development.'),
        q('k7-apical', 'explain', 'Mô phân sinh đỉnh có vai trò gì?', 'What do apical meristems do?', [
          ok('Làm thân và rễ dài ra', 'Make stems and roots longer'),
          o('Làm thân, cành và rễ to ra', 'Make stems, branches and roots thicker', 'Thân, cành to ra nhờ mô phân sinh bên. Mô phân sinh đỉnh ở chồi ngọn, đỉnh rễ, làm cây dài ra.', 'Thickening is the lateral meristem’s job. Apical meristems at tips make the plant longer.'),
          o('Làm cây ra hoa', 'Make the plant flower', 'Ra hoa là phát triển, không phải nhiệm vụ của mô phân sinh đỉnh. Mô này làm cây dài ra.', 'Flowering is development; apical meristems make the plant longer.')
        ], 'Mô phân sinh đỉnh ở chồi ngọn và đỉnh rễ giúp cây dài ra.', 'Apical meristems at shoot and root tips make the plant longer.'),
        q('k7-lateral', 'explain', 'Mô phân sinh bên có ở nhóm cây nào và làm gì?', 'Where are lateral meristems found and what do they do?', [
          ok('Cây hai lá mầm, làm thân to ra', 'In dicots; they thicken the stem'),
          o('Cây một lá mầm, làm thân to ra', 'In monocots; they thicken the stem', 'Tre, lúa, ngô (một lá mầm) không có mô phân sinh bên nên thân hầu như không to ra theo năm.', 'Bamboo, rice and maize (monocots) lack lateral meristems, so they barely thicken.'),
          o('Ở đỉnh rễ, làm rễ dài ra', 'At root tips; they lengthen roots', 'Đỉnh rễ có mô phân sinh đỉnh. Mô phân sinh bên làm thân, cành, rễ to ra.', 'Root tips have apical meristems. Lateral meristems thicken.')
        ], 'Mô phân sinh bên có ở cây hai lá mầm, làm thân, cành, rễ to ra theo chiều ngang.', 'Lateral meristems in dicots make stems, branches and roots thicker.'),
        q('k7-intercalary', 'explain', 'Cây nào dưới đây có mô phân sinh lóng?', 'Which plant has intercalary meristems?', [
          ok('Cây mía', 'Sugar cane'),
          o('Cây xoài', 'A mango tree', 'Xoài là cây hai lá mầm, không có mô phân sinh lóng.', 'Mango is a dicot without intercalary meristems.'),
          o('Cây bưởi', 'A pomelo tree', 'Bưởi là cây hai lá mầm. Mô phân sinh lóng có ở cây một lá mầm như tre, lúa, mía.', 'Pomelo is a dicot. Intercalary meristems are in monocots like bamboo, rice, cane.')
        ], 'Mô phân sinh lóng ở các mắt của cây một lá mầm (tre, lúa, mía), làm lóng dài ra.', 'Intercalary meristems at the nodes of monocots lengthen the internodes.'),
        q('k7-nail', 'predict', 'Một vết khắc trên thân cây cách mặt đất 1,5 m. Vài năm sau, cây cao gấp đôi. Vết khắc lúc này ở đâu?', 'A mark is cut in a tree trunk 1.5 m above the ground. A few years later the tree is twice as tall. Where is the mark now?', [
          ok('Vẫn ở khoảng 1,5 m', 'Still at about 1.5 m'),
          o('Khoảng 3 m, vì cây cao gấp đôi', 'About 3 m, as the tree doubled', 'Thân không dài ra đều ở mọi chỗ. Cây chỉ dài thêm ở ngọn nhờ mô phân sinh đỉnh.', 'The trunk does not stretch evenly. Only the tip grows longer.'),
          o('Thấp hơn vì cây lún xuống', 'Lower, as the tree sinks', 'Cây không lún xuống. Phần thân bên dưới chỉ to ra nhờ mô phân sinh bên.', 'Trees do not sink. The lower trunk only thickens.')
        ], 'Cây dài ra ở ngọn (mô phân sinh đỉnh), còn thân bên dưới chỉ to ra (mô phân sinh bên).', 'Trees lengthen at the tip; the lower trunk only thickens.'),
        q('k7-pupa', 'explain', 'Hình vẽ vòng đời của bướm. Giai đoạn số 3 có dấu hỏi là giai đoạn gì?', 'The picture shows a butterfly’s life cycle. What is stage 3 (with the question mark)?', [
          ok('Nhộng', 'Pupa'),
          o('Sâu (ấu trùng)', 'Caterpillar (larva)', 'Sâu là giai đoạn 2, thân nhiều đốt. Sâu hoá thành nhộng (giai đoạn 3) rồi mới thành bướm.', 'The caterpillar is stage 2. It becomes a pupa (3) before the butterfly.'),
          o('Trứng', 'Egg', 'Trứng là giai đoạn 1. Giai đoạn 3 nằm giữa sâu và bướm.', 'The egg is stage 1. Stage 3 comes between caterpillar and butterfly.')
        ], 'Vòng đời bướm: trứng (1) → sâu (2) → nhộng (3) → bướm trưởng thành (4).', 'Egg (1) → caterpillar (2) → pupa (3) → adult butterfly (4).',
          fig(figCycle, 'Vòng đời bướm có bốn hình đánh số nối bằng mũi tên: 1 cụm trứng, 2 con sâu nhiều đốt, 3 cái kén màu nâu có dấu hỏi, 4 con bướm.', 'A butterfly life cycle of four numbered pictures joined by arrows: 1 eggs, 2 a segmented caterpillar, 3 a brown case with a question mark, 4 a butterfly.')),
        q('k7-unlike', 'explain', 'Ở loài nào dưới đây, con non khác hẳn con trưởng thành về hình dạng?', 'In which animal does the young look completely different from the adult?', [
          ok('Ếch: nòng nọc khác hẳn ếch', 'Frog: a tadpole is unlike a frog'),
          o('Gà: gà con và gà mẹ', 'Chicken: chick and hen', 'Gà con đã gần giống gà trưởng thành, chủ yếu chỉ lớn lên.', 'A chick already looks like a hen; it mostly just grows.'),
          o('Chó: chó con và chó mẹ', 'Dog: puppy and mother', 'Chó con giống chó trưởng thành, chỉ nhỏ hơn.', 'A puppy looks like an adult dog, only smaller.')
        ], 'Nòng nọc có đuôi, sống dưới nước, phải mọc chân, mất đuôi mới thành ếch.', 'A tadpole has a tail and lives in water; it grows legs and loses its tail to become a frog.')
      ] },
    { title: { vi: 'Phần 3 · Nhân tố ảnh hưởng và ứng dụng (Bài 37)', en: 'Part 3 · Factors and applications (Lesson 37)' },
      recap: [
        { vi: 'Nhiệt độ, ánh sáng, nước, chất dinh dưỡng ảnh hưởng đến sinh trưởng. Mỗi nhân tố có một mức thích hợp; quá ít hay quá nhiều đều làm sinh trưởng chậm lại.', en: 'Temperature, light, water and nutrients affect growth. Each has a best level; too little or too much slows growth.' }
      ],
      items: [
        q('k7-tilapia', 'explain', 'Đồ thị cho biết tốc độ lớn của cá rô phi theo nhiệt độ nước. Nuôi cá trong nước 38 °C thì sao?', 'The graph shows how fast tilapia grow at different water temperatures. What happens at 38 °C?', [
          ok('Cá sống được nhưng lớn chậm hơn so với ở 30 °C', 'They live but grow slower than they do at 30 °C'),
          o('Cá lớn nhanh hơn vì nước ấm hơn', 'They grow faster because it is warmer', 'Nóng hơn không có nghĩa là tốt hơn. Đỉnh đồ thị ở 30 °C; qua mức đó cá lớn chậm lại.', 'Warmer is not always better. The peak is at 30 °C; above it growth slows.'),
          o('Cá chết ngay', 'They die at once', 'Cá chỉ chết khi nước trên 42 °C (hoặc dưới 5,6 °C). 38 °C vẫn nằm trong khoảng cá sống được.', 'They die only above 42 °C (or below 5.6 °C). 38 °C is still within their range.')
        ], 'Cá rô phi lớn nhanh nhất ở 30 °C (nhiệt độ cực thuận); từ 5,6 °C đến 42 °C cá sống được, càng xa 30 °C càng lớn chậm.', 'Tilapia grow fastest at 30 °C; they live between 5.6 °C and 42 °C, growing slower further from 30 °C.',
          fig(figTilapia, 'Đồ thị: trục ngang là nhiệt độ nước (°C), trục đứng là tốc độ lớn. Đường cong đỏ bắt đầu ở 5,6 °C, lên cao nhất ở 30 °C, rồi giảm về 0 ở 42 °C.', 'Graph: water temperature (°C) across, growth rate up. The red curve starts at 5.6 °C, peaks at 30 °C and falls to zero at 42 °C.')),
        q('k7-dark', 'predict', 'Gieo hạt đậu rồi để chậu trong chỗ tối nhiều ngày. Cây non mọc thế nào?', 'Bean seeds are sown and the pot is kept in the dark for many days. How do the seedlings grow?', [
          ok('Thân dài, mảnh, lá vàng nhạt', 'Long, thin stems with pale yellow leaves'),
          o('Thân thấp, to, lá xanh đậm', 'Short, thick stems with dark green leaves', 'Thiếu ánh sáng cây không mập lên mà vươn dài, yếu, lá không xanh.', 'In the dark plants do not get sturdy; they stretch, weak and pale.'),
          o('Mọc giống hệt cây để ngoài sáng', 'Just like plants kept in the light', 'Ánh sáng ảnh hưởng tới sinh trưởng. Cây trong tối vươn dài, yếu ớt, lá vàng.', 'Light affects growth. Plants in the dark grow tall, weak and yellow.')
        ], 'Thiếu ánh sáng, cây vươn dài nhưng yếu. Lá vàng nhạt vì thiếu ánh sáng, lá không tạo được chất diệp lục.', 'Without light, seedlings stretch and grow weak. The leaves are pale because without light they cannot make chlorophyll.'),
        q('k7-flood', 'real-world', 'Nam nghĩ: "Tưới thật đẫm, ngập cả chậu thì cây lớn nhanh nhất." Vì sao Nam sai?', 'Nam thinks: "Flooding the pot every day makes the plant grow fastest." Why is he wrong?', [
          ok('Ngập úng làm rễ thiếu oxygen, cây chậm lớn', 'Waterlogging starves roots of oxygen'),
          o('Nam đúng, càng nhiều nước cây càng lớn', 'Nam is right: more water, more growth', 'Mỗi nhân tố có mức thích hợp. Nước quá nhiều cũng có hại như quá ít.', 'Each factor has a best level. Too much water harms like too little.'),
          o('Vì nước làm trôi hết phân bón', 'The water washes away all the fertiliser', 'Nước có thể làm trôi một ít phân, nhưng lí do chính là đất ngập úng thiếu oxygen cho rễ.', 'Some fertiliser may wash out, but the main reason is roots lack oxygen.')
        ], 'Đất ngập úng thiếu không khí, rễ không hô hấp được, cây chậm lớn, lá vàng.', 'Waterlogged soil lacks air; roots cannot respire and the plant suffers.'),
        q('k7-cover', 'real-world', 'Những ngày rét đậm, nhà nông che nylon cho mạ non để làm gì?', 'On very cold days farmers cover young rice seedlings with plastic. Why?', [
          ok('Giữ ấm để mạ không chậm lớn, chết rét', 'Keeping them warm so they keep growing'),
          o('Giữ cho mạ không bị ánh sáng chiếu vào', 'Keeping light off the seedlings', 'Nylon trong suốt vẫn cho ánh sáng đi qua; mục đích là giữ ấm.', 'Clear plastic lets light through; the point is warmth.'),
          o('Để mạ không cần tưới nước', 'So the seedlings need no watering', 'Mạ vẫn cần nước. Che nylon là để chống rét, vì nhiệt độ quá thấp làm mạ chậm lớn, có thể chết.', 'Seedlings still need water. The cover keeps out the cold, which slows or kills them.')
        ], 'Nhiệt độ quá thấp làm cây sinh trưởng chậm, thậm chí chết; che nylon giữ ấm cho mạ.', 'Very low temperatures slow growth or kill plants; covering keeps them warm.'),
        q('k7-mosquito', 'real-world', 'Vì sao đổ nước đọng trong lốp xe, chai lọ cũ lại giúp phòng muỗi?', 'Why does emptying water from old tyres and bottles help prevent mosquitoes?', [
          ok('Muỗi mất chỗ đẻ trứng, bọ gậy không sống được', 'Mosquitoes lose places to lay eggs and larvae die'),
          o('Muỗi trưởng thành không còn nước để uống', 'Adult mosquitoes have nothing to drink', 'Muỗi trưởng thành không cần nước đọng để uống. Trứng, bọ gậy, cung quăng mới sống trong nước.', 'Adults do not need that water. The eggs, larvae and pupae live in it.'),
          o('Để nhà khô ráo, muỗi không bay vào', 'A dry house keeps mosquitoes from flying in', 'Muỗi vẫn bay vào nhà khô. Đổ nước đọng là để cắt đứt giai đoạn sống trong nước của vòng đời muỗi.', 'Mosquitoes still fly in. Emptying water cuts the water stage of their life cycle.')
        ], 'Trứng, bọ gậy, cung quăng sống trong nước đọng; bỏ nước đọng là cắt đứt vòng đời muỗi.', 'Eggs, larvae and pupae live in still water; removing it breaks the life cycle.')
      ] }
  ];

  /* Xem lại bài: sau khi chấm, câu có link tới bài học dạy đúng phần đó (js/mock-exams.js, trường review). */
  var REVIEW = {
    'b7-responses': 'k7-response k7-phototropism k7-hydrotropism k7-tendril k7-mimosa k7-no-nerves k7-innate k7-learned k7-light-trap',
    'b7-growth': 'k7-growth-def k7-development k7-apical k7-lateral k7-intercalary k7-nail k7-pupa k7-unlike k7-tilapia k7-dark k7-flood k7-cover k7-mosquito'
  };
  Object.keys(REVIEW).forEach(function (lesson) {
    REVIEW[lesson].split(' ').forEach(function (qid) {
      var hit = null;
      groups.forEach(function (g) { g.items.forEach(function (it) { if (it.id === qid) hit = it; }); });
      if (!hit) throw new Error('khtn7-t4: REVIEW names an unknown question ' + qid);
      hit.review = lesson;
    });
  });

  var written = [
    { id: 'w1', points: 1.5,
      prompt: { vi: '**Bài 1** (1,5 điểm).\na) Tập tính bẩm sinh và tập tính học được khác nhau thế nào? Mỗi loại cho một ví dụ.\nb) Người nuôi cá vỗ tay mỗi lần cho cá ăn. Sau một thời gian, chỉ cần nghe tiếng vỗ tay là cá bơi đến. Đây là loại tập tính nào? Giải thích.', en: '**Problem 1** (1.5 points).\na) How do innate and learned behaviour differ? Give one example of each.\nb) A fish farmer claps every time he feeds the fish. After a while the fish swim over as soon as they hear clapping. Which kind of behaviour is this? Explain.' },
      solution: { vi: 'a) **Tập tính bẩm sinh** có sẵn từ khi sinh ra, đặc trưng cho loài, không cần học (ví dụ: nhện chăng tơ, gà con mới nở biết mổ thóc).\n**Tập tính học được** hình thành trong đời sống, qua học tập và rút kinh nghiệm (ví dụ: chó ngồi theo lệnh, vẹt nói tiếng người).\nb) Đây là **tập tính học được**. Lúc đầu cá không phản ứng với tiếng vỗ tay, nhưng vì tiếng vỗ tay lặp lại nhiều lần cùng với thức ăn nên cá hình thành phản ứng mới.\nTự chấm:\n• Đúng hết: a) phân biệt đúng và có hai ví dụ đúng; b) nói tập tính học được và giải thích nhờ lặp lại nhiều lần cùng thức ăn.\n• Đúng một phần: a) đúng nhưng b) chỉ gọi tên mà không giải thích; hoặc b) đúng nhưng a) thiếu hay sai một ví dụ.\n• Chưa đúng: cho rằng b) là tập tính bẩm sinh, hoặc lẫn hai loại tập tính.',
        en: 'a) **Innate** behaviour is there from birth, typical of the species (a spider spinning a web, a new chick pecking). **Learned** behaviour comes from experience (a dog sitting on command, a parrot talking).\nb) **Learned**: at first the fish ignore clapping; because clapping comes with food many times, they learn a new response.\nSelf-marking:\n• All right: both kinds distinguished with correct examples; b) named and explained by repetition with food.\n• Partly right: a) right but b) only named; or b) right but an example in a) missing or wrong.\n• Not yet right: b) called innate, or the two kinds mixed up.' } },
    { id: 'w2', points: 1.5,
      prompt: { vi: '**Bài 2** (1,5 điểm).\na) Phân biệt sinh trưởng và phát triển, mỗi khái niệm cho một ví dụ ở thực vật.\nb) Vòng đời của muỗi gồm: trứng → bọ gậy (ấu trùng) → cung quăng (nhộng) → muỗi trưởng thành. Vì sao diệt bọ gậy là cách phòng muỗi hiệu quả? Nêu hai việc con làm được ở nhà.', en: '**Problem 2** (1.5 points).\na) Distinguish growth from development, with one plant example of each.\nb) A mosquito’s life cycle is egg → larva → pupa → adult. Why is killing larvae an effective way to control mosquitoes? Name two things you can do at home.' },
      solution: { vi: 'a) **Sinh trưởng** là tăng kích thước, khối lượng cơ thể (ví dụ: cây đậu cao từ 5 cm lên 13 cm). **Phát triển** gồm sinh trưởng, phân hoá tế bào và phát sinh hình thái, có cơ quan mới (ví dụ: cây cam ra hoa, tạo quả).\nb) Trứng, bọ gậy, cung quăng sống tập trung trong nước đọng, không bay đi được, nên dễ tìm và diệt hơn muỗi trưởng thành. Diệt bọ gậy là **cắt đứt vòng đời** muỗi.\nViệc làm: đậy kín chum vại, bể nước; đổ nước đọng trong lốp xe, chai lọ, chậu cảnh; thay nước bình hoa thường xuyên; thả cá ăn bọ gậy vào bể.\nTự chấm:\n• Đúng hết: a) phân biệt đúng và có hai ví dụ; b) nêu được bọ gậy tập trung trong nước đọng nên dễ diệt, cắt đứt vòng đời, và hai việc làm hợp lí.\n• Đúng một phần: a) đúng nhưng b) chỉ kể việc làm mà không giải thích; hoặc b) đầy đủ nhưng a) nhầm ví dụ.\n• Chưa đúng: coi sinh trưởng và phát triển là một, hoặc không nêu được vì sao diệt bọ gậy.',
        en: 'a) **Growth**: bigger and heavier (a bean plant going from 5 cm to 13 cm). **Development**: growth plus specialisation and new organs (an orange tree flowering).\nb) Eggs, larvae and pupae are concentrated in still water and cannot fly, so they are easier to kill than adults; this **breaks the life cycle**. At home: cover water jars, empty water from tyres, bottles and plant pots, change vase water often, keep larva-eating fish in tanks.\nSelf-marking:\n• All right: growth and development distinguished with examples; b) explained (concentrated in water, breaks the cycle) with two sensible actions.\n• Partly right: a) right but b) only lists actions; or b) complete but a wrong example in a).\n• Not yet right: growth and development treated as the same, or no reason given in b).' } }
  ];

  KL.mockExams.register({
    id: 'khtn7-t4', course: 'khtn7', grade: 7, month: 4, minutes: 45,
    title: { vi: 'Thi thử tháng 4 · Khoa học tự nhiên 7', en: 'April practice test · Grade 7 science' },
    scope: { vi: 'Chương VIII · Cảm ứng ở sinh vật (Bài 33–35); Chương IX · Sinh trưởng và phát triển (Bài 36–37)', en: 'Chapter VIII · Responses in living things (Lessons 33–35); Chapter IX · Growth and development (36–37)' },
    intro: [{ vi: 'Mỗi phần có mục **Ôn nhanh**, con mở ra xem nếu cần. Bài tự luận con làm ra giấy nháp, nộp xong mới xem lời giải để tự chấm.', en: 'Each part has a **Quick recap** you can open. Do the written problems on paper and mark them after submitting.' }],
    groups: groups, written: written
  });
})(typeof window === 'undefined' ? globalThis : window);
