/* [Qoder-dot9] s3-heat — Nóng và lạnh (lớp 3, Tự nhiên và Xã hội).
 * Ba ý: đọc thang °C trên nhiệt kế; nhiệt chạy từ vật nóng sang vật lạnh; kim loại dẫn nhiệt tốt còn nhựa và gỗ dẫn nhiệt kém.
 * Mọi hình dùng chung bộ vẽ với phòng thí nghiệm trong lessons/s3-heat/widgets.js (KL.widgets['s3-heat/thermo-lab'].model.draw),
 * nên số trong hình và số trong chữ luôn khớp nhau. Hình trước, chữ sau (SPEC §21): nhãn Việt cỡ 22 trở lên trong khung 400.
 * Số phút và số °C là minh hoạ, không phải số đo thật.
 * Bản 2 (Qoder-dot9): bỏ gợi ý đáp án ở 5 câu p-error, p-spoon, p-safe, a-ladle, a-wait — đáp án đúng không còn là phương án
 *   dài nhất. Hướng sửa: viết đủ ý cho phương án sai (mỗi câu vẫn khớp một ngộ nhận thật), riêng a-ladle và a-wait rút gọn
 *   đáp án đúng vì phần giải thích đã có trong feedback. Không đổi id, đáp án đúng, số liệu hay hình.
 *   Qoder nâng version 1→2 theo AGENTS.md (nội dung câu hỏi đổi chữ); tests/s3-heat.test.js:47 đã cập nhật theo.
 */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg;
  var M = KL.widgets['s3-heat/thermo-lab'].model, D = M.draw;
  var T = S.t, card = S.card, arrow = S.arrow;
  var INK = '#1e293b', MUTED = '#64748b', BLUE = '#0369a1', RED = '#be123c', AMBER = '#b45309', HOT = '#dc2626';

  function q(vi, en) { return { vi: vi, en: en }; }
  function lbl(x, y, vi, en, color, anchor) { return T(x, y, vi, en, { size: 22, weight: 800, fill: color || INK, anchor: anchor || 'middle' }); }
  function read(x, y, s, color, size, cls) {
    return '<text class="' + (cls || 'temp-read') + '" x="' + x + '" y="' + y + '" font-size="' + (size || 26) +
      '" font-weight="800" fill="' + (color || INK) + '" text-anchor="middle">' + s + '</text>';
  }
  function art(svg, alt, text) { return { svg: svg, alt: alt, text: text }; }
  function picture(c) { return { svg: c.svg, alt: c.alt }; }
  function cardText(c, text) { return art(c.svg, c.alt, text); }
  function iceCube(x, y) { return '<rect class="ice-cube" x="' + x + '" y="' + y + '" width="24" height="20" rx="5" fill="#e0f2fe" stroke="#7dd3fc" stroke-width="3"/>'; }
  function potHandle(x) { return '<rect x="' + x + '" y="150" width="18" height="11" rx="5" fill="#e2e8f0" stroke="#475569" stroke-width="3"/>'; }

  /* ---------- three thermometer cards: same scale, three readings ---------- */
  function thermoCard(id, capVi, capEn, body, alt, opt) {
    opt = opt || {};
    var t = M.thermo.byId(id).t;
    return art(card(
      D.thermo(t, { x: 62, top: 40, bottom: 168, mark: 5, labelSize: 22 }) + body +
      read(272, 62, t + ' °C', opt.color || HOT, 28) + lbl(200, 240, capVi, capEn), 274),
      alt, q(capVi, capEn));
  }

  var iceCard = thermoCard('ice', 'Nước đá: 0 °C', 'Ice water: 0 °C',
    D.cup(270, 150, 118, 210, 142) + iceCube(212, 152) + iceCube(252, 158) + iceCube(292, 150),
    q('Nhiệt kế bên cốc nước đá. Vạch đỏ nằm sát đáy, ở đúng số 0.',
      'A thermometer beside a cup of ice water. The red column sits at the very bottom, on the number 0.'));

  var bathCard = thermoCard('bath', 'Bát nước ấm: 40 °C', 'Warm bowl: 40 °C',
    D.cup(270, 190, 132, 206, 152) + D.heatUp(256, 124, 1),
    q('Nhiệt kế bên bát nước ấm. Vạch đỏ dừng ở số 40, tay con chạm được.',
      'A thermometer beside a bowl of warm water. The red column stops at 40, safe for a hand.'),
    { color: AMBER });

  var potCard = thermoCard('pot', 'Nồi nước nóng: 90 °C', 'Hot pot: 90 °C',
    D.cup(270, 190, 118, 214, 148) + potHandle(157) + potHandle(347) + D.heatUp(244, 110, 3),
    q('Nhiệt kế bên nồi nước nóng trên bếp, hơi bay lên ba đường. Vạch đỏ ở số 90.',
      'A thermometer beside a hot pot on the stove with three rising steam lines. The red column is at 90.'));

  /* ---------- heat moves from the hot cup to the cold one ---------- */
  function pairCard(hot, cold, capVi, capEn, alt) {
    var gone = hot <= cold;
    return art(card(
      read(100, 52, hot + ' °C', hot > cold ? HOT : AMBER, 28) + read(300, 52, cold + ' °C', hot > cold ? BLUE : AMBER, 28) +
      (hot > cold ? D.heatUp(78, 108, 2) : '') +
      D.cup(100, 130, 120, 210, 148) + D.cup(300, 130, 120, 210, 148) +
      (gone ? read(200, 176, '=', MUTED, 34, 'pair-equal') : '<g class="heat-arrow">' + arrow(172, 165, 228, 165, HOT, 5) + '</g>') +
      lbl(200, 240, capVi, capEn), 276), alt, q(capVi, capEn));
  }

  var pairStart = pairCard(M.pair.HOT, M.pair.COLD, 'Lúc đầu: 90 °C và 10 °C', 'At first: 90 °C and 10 °C',
    q('Hai cốc cạnh nhau. Cốc trái 90 °C có hơi nóng, cốc phải 10 °C. Mũi tên đỏ chỉ từ cốc nóng sang cốc lạnh.',
      'Two cups side by side. The left cup is 90 °C with steam lines, the right cup is 10 °C. A red arrow points from the hot cup to the cold one.'));

  var pairMid = pairCard(M.pair.after(1).hot, M.pair.after(1).cold, 'Sau 1 phút: 70 °C và 30 °C', 'After 1 minute: 70 °C and 30 °C',
    q('Cốc nóng hạ xuống 70 °C, cốc lạnh lên 30 °C. Mũi tên đỏ vẫn chỉ sang cốc lạnh.',
      'The hot cup falls to 70 °C and the cold cup rises to 30 °C. The red arrow still points to the cold cup.'));

  var pairEnd = pairCard(M.pair.after(2).hot, M.pair.after(2).cold, 'Sau 2 phút: hai cốc 50 °C', 'After 2 minutes: both cups 50 °C',
    q('Hai cốc đều 50 °C, giữa hai cốc là dấu bằng. Không còn mũi tên nào.',
      'Both cups read 50 °C and an equals sign sits between them. There is no arrow now.'));

  /* ---------- metal, plastic and wood ---------- */
  var METAL_2 = M.spoons.temp('metal', 2), PLASTIC_2 = M.spoons.temp('plastic', 2), WOOD_1 = M.spoons.temp('wood', 1);

  var spoonCard = art(card(
    read(70, 44, METAL_2 + ' °C', HOT, 26) + read(330, 44, PLASTIC_2 + ' °C', BLUE, 26) +
    D.heatUp(56, 96, 2) + read(200, 106, M.spoons.WATER + ' °C', MUTED, 24, 'water-read') +
    D.spoon(160, 205, 70, 60, 'metal') + D.spoon(240, 205, 330, 60, 'plastic') +
    D.cup(200, 180, 120, 226, 150) + lbl(54, 196, 'kim loại', 'metal') + lbl(346, 196, 'nhựa', 'plastic') +
    lbl(200, 254, 'Sau 2 phút trong nước nóng', 'After 2 minutes in hot water'), 288),
    q('Thìa kim loại và thìa nhựa cùng nhúng trong cốc nước nóng 90 °C. Tay thìa kim loại 70 °C, tay thìa nhựa 40 °C.',
      'A metal spoon and a plastic spoon lean in a cup of 90 °C water. The metal handle is 70 °C, the plastic handle is 40 °C.'),
    q('Kim loại: ' + METAL_2 + ' °C, nhựa: ' + PLASTIC_2 + ' °C.', 'Metal: ' + METAL_2 + ' °C, plastic: ' + PLASTIC_2 + ' °C.'));

  var woodCard = art(card(
    read(330, 54, WOOD_1 + ' °C', BLUE, 26) + read(118, 104, M.spoons.WATER + ' °C', MUTED, 24, 'water-read') +
    D.heatUp(210, 112, 2) + D.spoon(230, 205, 330, 70, 'wood') +
    D.cup(200, 190, 120, 226, 150) + potHandle(101) + potHandle(277) +
    lbl(200, 254, 'Cán thìa gỗ sau 1 phút: ' + WOOD_1 + ' °C', 'Wooden handle after 1 minute: ' + WOOD_1 + ' °C'), 288),
    q('Nồi nước nóng 90 °C có thìa gỗ kê miệng. Cán thìa nằm ngoài vẫn mát, chỉ 35 °C.',
      'A 90 °C pot with a wooden spoon resting on the rim. The handle outside is still cool at 35 °C.'),
    q('Gỗ dẫn nhiệt kém, tay cán vẫn mát.', 'Wood conducts heat poorly, so the handle stays cool.'));

  function choice(text, feedback, correct) { return { text: text, feedback: feedback, correct: !!correct }; }
  function question(id, kind, prompt, options, explain, fig) {
    var o = { id: id, type: 'mcq', kind: kind, prompt: prompt, options: options, explain: explain };
    if (fig) o.figure = picture(fig);
    return o;
  }
  function review(id, front, back) { return { id: id, front: front, back: back }; }
  function search(lang, title, term) {
    return { kind: 'search', source: 'YouTube', lang: lang, title: title,
      url: 'https://www.youtube.com/results?search_query=' + encodeURIComponent(term) };
  }

  KL.registerLesson({
    id: 's3-heat', version: 8, minutes: 20, owner: 'Qoder-dot9',
    summary: q('Con đọc nhiệt kế °C, thấy nhiệt chạy từ cốc nóng sang cốc lạnh, và biết kim loại dẫn nhiệt tốt còn nhựa, gỗ dẫn nhiệt kém.',
      'Read a thermometer in °C, watch heat move from the hot cup to the cold one, and see that metal conducts heat well while plastic and wood do not.'),
    terms: [
      q('nóng', 'hot'), q('lạnh', 'cold'), q('nhiệt độ', 'temperature'), q('nhiệt kế', 'thermometer'),
      q('độ C', 'degree Celsius'), q('nhiệt', 'heat'), q('dẫn nhiệt', 'conduct heat'),
      q('vật dẫn nhiệt tốt', 'good conductor'), q('vật dẫn nhiệt kém', 'poor conductor')
    ],
    videos: [
      { kind: 'video', lang: 'vi', source: 'Học trực tuyến OLM', verified: '2026-12-16',
        title: { vi: 'Thí nghiệm cốc nước nóng, cốc nước lạnh: nhiệt đi đâu', en: 'Hot and cold cups: where the heat goes' },
        url: 'https://www.youtube.com/watch?v=v6KjofEVupA' },
      { kind: 'video', lang: 'vi', source: 'LearnDock Vietnam', verified: '2026-12-16',
        title: { vi: 'Thìa kim loại và thìa nhựa: cái nào nóng nhanh', en: 'Metal spoon or plastic spoon: which gets hot first' },
        url: 'https://www.youtube.com/watch?v=TbKhy6aIZk0' },
      { kind: 'video', lang: 'vi', source: 'Học trực tuyến OLM', verified: '2026-12-16',
        title: { vi: 'Đọc nhiệt kế đo độ nóng, lạnh', en: 'Reading a thermometer for hot and cold' },
        url: 'https://www.youtube.com/watch?v=Sgg9ZlFxH8A' },
      search('en', q('Nhiệt truyền từ nóng sang lạnh', 'Heat moves from hot to cold'), 'heat transfer hot to cold conductors insulators for kids grade 3')
    ],
    steps: {
      hook: {
        scenario: q('Mẹ đặt hai bát lên bàn: một bát vừa đun xong, một bát nước nguội.', 'Mum puts two bowls on the table: one just boiled, one plain cold water.'),
        figure: picture(potCard),
        prompt: q('Bát nào làm hơi nước bay lên nhiều hơn?', 'Which bowl sends up more steam?'),
        options: [
          { text: q('Bát vừa đun xong', 'The bowl just boiled') },
          { text: q('Bát nước nguội', 'The cold bowl') },
          { text: q('Hai bát như nhau', 'Both the same') }
        ],
        answer: 0,
        reveal: q('Bát vừa đun nóng hơn rất nhiều. Muốn biết nóng bao nhiêu độ, ta dùng nhiệt kế.', 'The freshly boiled bowl is much hotter. To know exactly how hot, we use a thermometer.')
      },
      explore: {
        widget: 's3-heat/thermo-lab',
        intro: q('Ba bàn thí nghiệm: đọc nhiệt kế, nhúng hai thìa, rồi đặt hai cốc cạnh nhau.', 'Three benches: read a thermometer, dip two spoons, then set two cups side by side.'),
        tasks: [
          { id: 'read-ice', auto: true, text: q('Ở bàn “Nhiệt kế”, chọn “Nước đá đang tan”, bấm đúng số °C.', 'On the Thermometer bench, choose “Melting ice water” and press the right °C number.') },
          { id: 'read-bath', auto: true, text: q('Chọn “Bát nước ấm”, bấm tiếp số °C đúng.', 'Choose “A bowl of warm water” and press its correct °C number.') },
          { id: 'spoons', auto: true, text: q('Bàn “Hai thìa”: nhúng thìa, bấm “Thêm 1 phút”, rồi chọn thìa nóng trước.', 'On Two Spoons: dip the spoons, press “One more minute”, then pick the handle that heats first.') },
          { id: 'hot-to-cold', auto: true, text: q('Bàn “Nóng gặp lạnh”: bấm “Để cạnh nhau thêm 1 phút” hai lần.', 'On Hot meets cold: press “Keep them together 1 more minute” twice.') }
        ]
      },
      why: { blocks: [
        { type: 'chain', title: q('Nóng lạnh bao nhiêu, xem đâu?', 'Where do you see how hot something is?'), items: [iceCard, bathCard, potCard] },
        { type: 'callout', kind: 'myth', text: q('“Nhiệt kế tự nóng lên.” Không. Nhiệt kế chỉ nóng theo vật nó chạm vào.', '“A thermometer warms up by itself.” No. It only warms to match whatever it touches.') },
        { type: 'chain', title: q('Nhiệt đi từ đâu sang đâu?', 'Which way does heat move?'), items: [pairStart, pairMid, pairEnd] },
        { type: 'callout', kind: 'model', text: q('Số °C và số phút trong hình là ví dụ. Hai cốc thật cần nhiều thời gian hơn để bằng nhau.', 'The °C numbers and minutes are examples. Two real cups take longer than this to even out.') },
        { type: 'check', question: question('c-way', 'explain',
          q('Khi hai cốc đã bằng nhau độ nóng, nhiệt đi thế nào?', 'Once both cups are equally hot, what does heat do?'), [
            choice(q('Nhiệt chạy từ cốc lạnh sang cốc nóng', 'Heat runs from the cold cup to the hot one'), q('Nhiệt không bao giờ đi từ vật lạnh sang vật nóng.', 'Heat never moves from the colder thing to the hotter thing.')),
            choice(q('Nhiệt không chạy thêm nữa', 'No more heat moves'), q('Hai cốc đã bằng nhau nên nhiệt đứng lại.', 'The cups are level now, so heat has no reason to move.'), true),
            choice(q('Nhiệt biến mất khỏi hai cốc', 'Heat disappears from both cups'), q('Nhiệt vẫn nằm trong nước, chỉ là hai cốc bằng nhau.', 'Heat is still inside the water; the two cups simply match.'))
          ], q('Nhiệt đi từ vật nóng sang vật lạnh cho đến khi bằng nhau.', 'Heat travels from the hotter thing to the colder thing until they match.'), pairEnd) },
        { type: 'chain', title: q('Vật nào dẫn nhiệt tốt?', 'Which materials conduct heat well?'), items: [spoonCard, woodCard] },
        { type: 'callout', kind: 'warning', text: q('Nước sôi 100 °C gây bỏng rất nhanh. Con không tự sờ, tự đo; hãy nhờ người lớn.', 'Boiling water at 100 °C burns fast. Never touch or measure it yourself – ask a grown-up.') },
        { type: 'callout', kind: 'tip', text: q('Vì thế quai nồi, cán muôi thường làm bằng gỗ hoặc nhựa: tay người nấu không bị bỏng.', 'That is why pot and ladle handles are often wood or plastic: the cook’s hand stays safe.') }
      ] },
      summary: {
        figure: picture(pairStart),
        keyPoints: [
          cardText(iceCard, q('Nhiệt kế đo độ nóng lạnh.', 'A thermometer measures hot and cold.')),
          cardText(potCard, q('Nước nóng gây bỏng.', 'Hot water can burn.')),
          cardText(pairStart, q('Nhiệt đi từ nóng sang lạnh.', 'Heat moves hot to cold.')),
          cardText(spoonCard, q('Kim loại dẫn nhiệt tốt.', 'Metal conducts heat well.')),
          cardText(woodCard, q('Nhựa, gỗ dẫn nhiệt kém.', 'Plastic and wood conduct poorly.'))
        ],
        links: [
          { lesson: 'm3-measure', note: q('Cùng một nhiệt kế: bài Toán đo lường dạy đọc thang °C.', 'The same thermometer: the maths measurement lesson teaches the °C scale.') },
          { lesson: 's3-climate-zones', note: q('Nóng lạnh cả năm chia Trái Đất thành các đới khí hậu.', 'Hot and cold all year split Earth into climate zones.') }
        ]
      },
      practice: { questions: [
        question('p-tool', 'explain', q('Muốn biết vật nóng hay lạnh bao nhiêu, con dùng dụng cụ nào?', 'Which tool tells you exactly how hot or cold something is?'), [
          choice(q('Thước kẻ', 'A ruler'), q('Thước đo chiều dài, không đo được độ nóng.', 'A ruler measures length, not temperature.')),
          choice(q('Nhiệt kế', 'A thermometer'), q('Nhiệt kế đo nhiệt độ, đơn vị là °C.', 'A thermometer measures temperature in °C.'), true),
          choice(q('Cân đồng hồ', 'A kitchen scale'), q('Cân cho biết nặng hay nhẹ.', 'A scale shows how heavy something is.'))
        ], q('Nhiệt kế cho con một số °C thay vì chỉ nói “nóng”, “lạnh”.', 'A thermometer gives a °C number instead of just “hot” or “cold”.')),
        question('p-cup', 'what-if', q('Đặt cốc nước đá cạnh cốc nước nóng. Chuyện gì xảy ra?', 'Put a cup of ice water next to a cup of hot water. What happens?'), [
          choice(q('Cốc nóng nguội dần, cốc đá ấm lên', 'The hot cup cools and the ice cup warms'), q('Nhiệt chạy từ cốc nóng sang cốc lạnh cho tới khi hai cốc gần bằng nhau.', 'Heat moves from the hot cup to the cold one until the two nearly match.'), true),
          choice(q('Cốc lạnh lạnh thêm, cốc nóng nóng thêm', 'The cold cup gets colder and the hot one hotter'), q('Nhiệt không đi từ vật lạnh sang vật nóng.', 'Heat does not travel from the colder thing to the hotter thing.')),
          choice(q('Hai cốc giữ nguyên số °C', 'Both cups keep their numbers'), q('Hai cốc chạm gần nhau nên nhiệt vẫn chạy.', 'The cups sit close together, so heat keeps moving.'))
        ], q('Nhiệt luôn rời vật nóng để sang vật lạnh.', 'Heat always leaves the hotter thing for the colder one.')),
        question('p-error', 'find-error', q('Nam bảo: “Nhiệt đi từ vật lạnh sang vật nóng.” Con sửa thế nào?', 'Nam says: “Heat moves from the cold thing to the hot thing.” How do you fix it?'), [
          choice(q('Nhiệt đi từ vật nóng sang vật lạnh', 'Heat moves from the hot thing to the cold thing'), q('Cốc 90 °C nguội dần, cốc 10 °C ấm lên trong hình.', 'The 90 °C cup cooled while the 10 °C cup warmed up.'), true),
          choice(q('Nhiệt chỉ chạy trong kim loại, còn nước thì không', 'Heat only runs through metal, never through water'), q('Nhiệt đi được trong nước, không khí và vật rắn.', 'Heat travels through water, air, and solids.')),
          choice(q('Nhiệt nằm yên trong vật nóng, không sang vật lạnh', 'Heat stays put in the hot thing and never moves on'), q('Vật nóng hơn luôn đẩy nhiệt sang vật lạnh hơn.', 'A hotter thing always sends heat to a colder one.'))
        ], q('Chiều đi của nhiệt là từ nóng sang lạnh.', 'Heat travels from hotter to colder.')),
        question('p-spoon', 'explain', q('Vì sao cán thìa nhựa trong nước nóng vẫn mát hơn cán thìa kim loại?', 'Why does a plastic handle stay cooler than a metal handle in hot water?'), [
          choice(q('Nhựa nhẹ hơn kim loại nên cán chẳng nóng', 'Plastic is lighter than metal, so its handle stays cool'), q('Trọng lượng không quyết định việc dẫn nhiệt.', 'Weight does not decide how heat travels.')),
          choice(q('Nhựa dẫn nhiệt kém hơn kim loại', 'Plastic conducts heat worse than metal'), q('Kim loại đưa nhiệt chạy nhanh dọc theo thìa.', 'Metal sends heat quickly along the spoon.'), true),
          choice(q('Nhựa chưa chạm vào nước nóng trong cốc', 'The plastic has not touched the hot water in the cup'), q('Cả hai thìa đều nhúng trong cùng cốc nước.', 'Both spoons sit in the same cup of water.'))
        ], q('Kim loại dẫn nhiệt tốt, nhựa và gỗ dẫn nhiệt kém.', 'Metal is a good conductor; plastic and wood are poor ones.')),
        question('p-safe', 'real-world', q('Mẹ đang đun nồi nước sôi. Việc nào an toàn nhất?', 'Mum is boiling a pot of water. What is the safest thing for you to do?'), [
          choice(q('Sờ tay vào thành nồi xem đã nóng chưa', 'Touch the side of the pot to see if it is hot'), q('Nồi sôi làm bỏng tay con rất nhanh.', 'A boiling pot burns a child’s hand very fast.')),
          choice(q('Đứng xa, nhờ người lớn kiểm tra', 'Stand back and ask a grown-up to check'), q('Đứng xa thì nước sôi không bắn vào con được.', 'Standing back keeps boiling splashes off you.'), true),
          choice(q('Tự con rót nước sôi vào cốc của mình', 'Pour the boiling water into your own cup by yourself'), q('Việc gần nước sôi cần người lớn làm.', 'Anything near boiling water needs a grown-up.'))
        ], q('Con chỉ đọc số trên nhiệt kế, không tự đụng nước sôi.', 'Children read the numbers; grown-ups handle the boiling water.'), potCard),
        { id: 'p-jobs', type: 'multi', kind: 'connect',
          figure: { svg: "<svg viewBox=\"0 0 400 333\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\"><rect x=\"14\" y=\"14\" width=\"372\" height=\"75\" rx=\"12\" fill=\"#eff6ff\" stroke=\"#2563eb\" stroke-width=\"2\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"200\" text-anchor=\"middle\" fill=\"#2563eb\" font-weight=\"700\" y=\"48\" font-size=\"22\">Đọc thang đo</text><text class=\"en\" x=\"200\" text-anchor=\"middle\" fill=\"#2563eb\" font-weight=\"700\" y=\"71\" font-size=\"18\">Read a scale</text></g><path d=\"M200,95 L200,123 M193,114 L200,123 L207,114\" fill=\"none\" stroke=\"#64748B\" stroke-width=\"3.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><rect x=\"14\" y=\"129\" width=\"372\" height=\"75\" rx=\"12\" fill=\"#f0fdfa\" stroke=\"#0f766e\" stroke-width=\"2\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"200\" text-anchor=\"middle\" fill=\"#0f766e\" font-weight=\"700\" y=\"163\" font-size=\"22\">Nhiệt kế (°C)</text><text class=\"en\" x=\"200\" text-anchor=\"middle\" fill=\"#0f766e\" font-weight=\"700\" y=\"186\" font-size=\"18\">Thermometer</text></g><path d=\"M200,210 L200,238 M193,229 L200,238 L207,229\" fill=\"none\" stroke=\"#64748B\" stroke-width=\"3.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><rect x=\"14\" y=\"244\" width=\"372\" height=\"75\" rx=\"12\" fill=\"#fffbeb\" stroke=\"#d97706\" stroke-width=\"2\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"200\" text-anchor=\"middle\" fill=\"#d97706\" font-weight=\"700\" y=\"278\" font-size=\"22\">Đo nóng lạnh</text><text class=\"en\" x=\"200\" text-anchor=\"middle\" fill=\"#d97706\" font-weight=\"700\" y=\"301\" font-size=\"18\">Measure heat</text></g></svg>", alt: { vi: 'Sơ đồ nối kĩ năng đọc thang đo Toán với đọc nhiệt kế.', en: 'Diagram linking maths scale reading with reading a thermometer.' } },
          prompt: q('Bài Toán đo lường cho con đọc thang. Việc nào cần đọc nhiệt kế?', 'The maths measurement lesson had you read a scale. Which jobs need a thermometer?'),
          options: [
            choice(q('Xem nước tắm ấm chưa', 'Checking whether bath water is warm'), q('Nhiệt kế cho biết số °C của nước tắm.', 'A thermometer shows the bath water’s °C number.'), true),
            choice(q('Đo chiều cao của con', 'Measuring how tall you are'), q('Chiều cao dùng thước, không dùng nhiệt kế.', 'Height needs a ruler, not a thermometer.')),
            choice(q('Xem con có bị sốt không', 'Checking whether you have a fever'), q('Bố mẹ dùng nhiệt kế đo thân nhiệt khi con ốm.', 'A parent uses a thermometer when you feel ill.'), true),
            choice(q('Cân túi gạo 5 ki-lô-gam', 'Weighing a 5 kg bag of rice'), q('Khối lượng dùng cân, không dùng nhiệt kế.', 'Mass needs a scale, not a thermometer.'))
          ],
          explain: q('Nhiệt kế dùng cho những việc liên quan độ nóng lạnh.', 'A thermometer belongs to jobs about hot and cold.') }
      ] },
      apply: {
        intro: q('Con dùng hiểu biết về nhiệt để chọn đồ dùng trong bếp.', 'Use what you know about heat to choose kitchen tools.'),
        figure: picture(woodCard),
        questions: [
          question('a-ladle', 'real-world', q('Vì sao muôi khuấy canh có cán nhựa mà không có cán kim loại?', 'Why does a soup ladle get a plastic handle instead of a metal one?'), [
            choice(q('Vì làm cán nhựa nhẹ hơn cán kim loại', 'Because a plastic handle is lighter than a metal one'), q('Nhẹ không phải lý do chính khi nồi đang sôi.', 'Weight is not the main reason near a boiling pot.')),
            choice(q('Vì nhựa dẫn nhiệt kém', 'Because plastic conducts heat poorly'), q('Nhiệt chạy chậm trong nhựa nên cán vẫn mát.', 'Heat crawls through plastic, so the handle stays cool.'), true),
            choice(q('Vì nhựa làm được nhiều màu đẹp hơn', 'Because plastic comes in more pretty colours'), q('Màu không báo cho con biết nhiệt độ.', 'Colour does not tell you a temperature.'))
          ], q('Chọn vật dẫn nhiệt kém cho phần tay cầm.', 'Poor conductors belong on the part you hold.')),
          question('a-wait', 'predict', q('Hai cốc nước để cạnh nhau đã bằng nhau 50 °C. Thêm 10 phút nữa thì sao?', 'Two cups side by side have levelled at 50 °C. What happens 10 minutes later?'), [
            choice(q('Hai cốc vẫn bằng nhau rồi cùng nguội', 'Both cups stay equal and cool down together'), q('Nhiệt tiếp tục đi ra không khí, nên hai cốc cùng nguội.', 'Heat keeps leaving into the air, so both cups cool together.'), true),
            choice(q('Một cốc tự nóng thêm, cốc kia lạnh bớt', 'One cup heats up on its own while the other cools down'), q('Không có vật nào nóng hơn để đẩy nhiệt vào.', 'Nothing nearby is hotter, so no heat is pushed in.')),
            choice(q('Nhiệt trong hai cốc dùng hết, nước nguội hẳn', 'The heat in both cups is used up and the water turns cold'), q('Nhiệt chỉ rời cốc chứ không mất đi.', 'Heat leaves the cups; it does not disappear.'))
          ], q('Khi đã bằng nhau, hai cốc cùng đổi theo phòng.', 'Once equal, both cups follow the room together.'), pairEnd),
          question('a-cup', 'real-world', q('Rót nước nóng như nhau vào cốc kim loại và cốc sứ. Cốc nào làm tay con nóng nhanh hơn khi cầm?', 'Two cups, one metal and one ceramic, hold the same hot water. Which one warms your hand faster?'), [
            choice(q('Cốc kim loại', 'The metal cup'), q('Kim loại dẫn nhiệt tốt, nên nhiệt chạy ra thành cốc rất nhanh.', 'Metal conducts heat well, so heat reaches the outer wall fast.'), true),
            choice(q('Cốc sứ', 'The ceramic cup'), q('Sứ dẫn nhiệt kém nên thành cốc ấm chậm hơn.', 'Ceramic conducts heat poorly, so its wall warms slowly.')),
            choice(q('Hai cốc nóng tay như nhau', 'Both warm the hand the same'), q('Cùng nước nóng nhưng vỏ cốc khác vật liệu nên khác độ nóng.', 'Same water, but the cup walls are different materials, so they feel different.'))
          ], q('Vật liệu làm vỏ quyết định tay con thấy nóng nhanh hay chậm.', 'The material of the wall decides how fast a hand feels the heat.')),
          {
            id: "a-own",
            type: "open",
            kind: "real-world",
            prompt: {
              vi: "Trời lạnh, con cầm cốc sữa nóng một lúc. Tay con ấm lên, còn sữa thì sao? Nhiệt đã đi từ đâu sang đâu?",
              en: "On a cold day you hold a cup of hot milk for a while. Your hands get warm. What happens to the milk? Where did the heat go?"
            },
            points: [
              {
                vi: "Nhiệt đi từ vật nóng sang vật lạnh",
                en: "Heat goes from hot to cold"
              },
              {
                vi: "Nhiệt đi từ cốc sữa sang tay con",
                en: "Heat goes from the cup of milk into your hands"
              },
              {
                vi: "Tay ấm lên, sữa nguội dần",
                en: "Your hands warm up and the milk cools down"
              }
            ],
            model: {
              vi: "Cốc sữa nóng hơn tay con. Nhiệt đi từ nóng sang lạnh, nên nhiệt đi từ cốc sữa sang tay. Tay con ấm lên, còn sữa nguội dần.",
              en: "The milk is hotter than your hands. Heat goes from hot to cold, so it moves from the cup into your hands. Your hands warm up and the milk cools down."
            },
            explain: {
              vi: "Nhiệt luôn đi từ vật nóng hơn sang vật lạnh hơn, đến khi hai vật bằng nhiệt độ.",
              en: "Heat always moves from the hotter thing to the colder one, until both are the same temperature."
            }
          }
        ],
        mission: q('Làm cùng bố mẹ: pha một bát nước ấm, tay nhúng vào thấy dễ chịu. Đặt thìa nhựa và thìa kim loại vào 2 phút, rồi sờ nhẹ hai cán. Không dùng nước sôi, không nghịch nhiệt kế thuỷ ngân.', 'Do this with a parent: make a bowl of warm water that feels nice on your hand. Rest a plastic and a metal spoon in it for 2 minutes, then touch both handles lightly. No boiling water, and never play with a mercury thermometer.')
      },
      review: { cards: [
        review('read', q('Nhiệt kế đo gì?', 'What does a thermometer measure?'), q('Nhiệt kế đo nhiệt độ, tính bằng độ C (°C).', 'A thermometer measures temperature in degrees Celsius (°C).')),
        review('ice', q('Nước đá đang tan bao nhiêu độ?', 'How cold is melting ice water?'), q('Khoảng 0 °C, vạch đỏ nằm sát đáy nhiệt kế.', 'About 0 °C; the red column sits low on the scale.')),
        review('boil', q('Nước sôi bao nhiêu độ?', 'How hot is boiling water?'), q('100 °C. Nước sôi gây bỏng, chỉ người lớn đụng vào.', '100 °C. Boiling water burns; only grown-ups touch it.')),
        review('way', q('Nhiệt đi từ vật nào sang vật nào?', 'Between two objects, which way does heat go?'), q('Từ vật nóng sang vật lạnh, cho tới khi bằng nhau.', 'From the hotter thing to the colder one, until they match.')),
        review('metal', q('Kim loại dẫn nhiệt thế nào?', 'How well does metal conduct heat?'), q('Kim loại dẫn nhiệt tốt, nên cán thìa nóng rất nhanh.', 'Metal conducts heat well, so its handle warms fast.')),
        review('poor', q('Nhựa và gỗ dẫn nhiệt tốt hay kém?', 'Do plastic and wood conduct heat well or poorly?'), q('Dẫn nhiệt kém, nên hay làm cán xoong, cán muôi.', 'Poorly, which is why pot and ladle handles are made from them.'))
      ] }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
/* TODO: đối chiếu SGK TN&XH lớp 3 (không có trong máy) */
/* <hinh-tro-choi> Sinh tự động bởi tools/hinh-tro-choi.js từ đề xuất hình lớp 3, lớp 7 đã soát. Đừng sửa tay. */
(function (root) { root.KL.extendLesson("s3-heat", {
 "figures": {
  "p-tool": {
   "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"16\" fill=\"#eff6ff\"/><path d=\"M98,86 L104,178 L164,178 L170,86 Z\" fill=\"#fff\" stroke=\"#1e293b\" stroke-width=\"2.5\"/><path d=\"M100,112 L104,177 L164,177 L168,112 Z\" fill=\"#fb923c\" opacity=\"0.8\"/><path d=\"M119.6,82 Q112.4,70 123.2,62 M144.8,82 Q152,70 141.2,62\" fill=\"none\" stroke=\"#ea580c\" stroke-width=\"2.5\" stroke-linecap=\"round\"/><line x1=\"188\" y1=\"126\" x2=\"242\" y2=\"126\" stroke=\"#2563eb\" stroke-width=\"3.5\"/><polygon points=\"250,126 242,129.6 242,122.4\" fill=\"#2563eb\"/><circle cx=\"296\" cy=\"126\" r=\"28\" fill=\"#ea580c\"/><text x=\"296\" y=\"137\" text-anchor=\"middle\" font-size=\"35\" font-weight=\"700\" fill=\"#fff\">?</text></svg>",
   "alt": {
    "vi": "Cốc nước ấm bốc hơi nhẹ cạnh dấu chấm hỏi chọn dụng cụ đo đúng độ nóng.",
    "en": "A steaming warm cup of water next to a question mark asking which tool measures temperature."
   }
  },
  "p-cup": {
   "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"16\" fill=\"#fefce8\"/><path d=\"M98,92 L104,186 L166,186 L172,92 Z\" fill=\"#fff\" stroke=\"#1e293b\" stroke-width=\"2.5\"/><path d=\"M100,115 L104,185 L166,185 L170,115 Z\" fill=\"#fb923c\" opacity=\"0.8\"/><path d=\"M120.2,88 Q112.8,76 123.9,68 M146.1,88 Q153.5,76 142.4,68\" fill=\"none\" stroke=\"#ea580c\" stroke-width=\"2.5\" stroke-linecap=\"round\"/><path d=\"M228,92 L234,186 L296,186 L302,92 Z\" fill=\"#fff\" stroke=\"#1e293b\" stroke-width=\"2.5\"/><path d=\"M230,115 L234,185 L296,185 L300,115 Z\" fill=\"#60a5fa\" opacity=\"0.8\"/><rect x=\"246\" y=\"114\" width=\"18\" height=\"18\" rx=\"3\" fill=\"#e0f2fe\" stroke=\"#2563eb\" stroke-width=\"2\"/><rect x=\"270\" y=\"122\" width=\"16\" height=\"16\" rx=\"3\" fill=\"#e0f2fe\" stroke=\"#2563eb\" stroke-width=\"2\"/><circle cx=\"200\" cy=\"46\" r=\"24\" fill=\"#ea580c\"/><text x=\"200\" y=\"55\" text-anchor=\"middle\" font-size=\"30\" font-weight=\"700\" fill=\"#fff\">?</text></svg>",
   "alt": {
    "vi": "Cốc nước nóng màu cam bốc hơi đặt sát cốc nước đá lạnh màu xanh.",
    "en": "Steaming orange hot cup placed next to icy blue cold cup with a question mark above."
   }
  },
  "p-error": {
   "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"16\" fill=\"#f8fafc\"/><rect x=\"20\" y=\"14\" width=\"286\" height=\"62\" rx=\"12\" fill=\"#ffffff\" stroke=\"#dc2626\" stroke-width=\"2.2\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"163\" y=\"38\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#1e293b\">Từ lạnh sang nóng?</text><text class=\"en\" x=\"163\" y=\"58\" text-anchor=\"middle\" font-size=\"16\" fill=\"#1e293b\">Cold to hot?</text></g><circle cx=\"350\" cy=\"45\" r=\"22\" fill=\"#ea580c\"/><text x=\"350\" y=\"54\" text-anchor=\"middle\" font-size=\"28\" font-weight=\"700\" fill=\"#ffffff\">?</text><rect x=\"44\" y=\"134\" width=\"54\" height=\"54\" rx=\"10\" fill=\"#bae6fd\" stroke=\"#2563eb\" stroke-width=\"2.5\"/><line x1=\"112\" y1=\"160\" x2=\"220\" y2=\"160\" stroke=\"#2563eb\" stroke-width=\"4\"/><polygon points=\"230,160 218,154 218,166\" fill=\"#2563eb\"/><path d=\"M252,126 L258,196 L314,196 L320,126 Z\" fill=\"#ffffff\" stroke=\"#1e293b\" stroke-width=\"2.5\"/><path d=\"M254,142 L258,195 L314,195 L318,142 Z\" fill=\"#fb923c\" opacity=\"0.85\"/><path d=\"M276,120 Q271,108 278,96 M286,118 Q281,106 288,94 M296,120 Q291,108 298,96\" fill=\"none\" stroke=\"#64748b\" stroke-width=\"2.2\" stroke-linecap=\"round\"/></svg>",
   "alt": {
    "vi": "Viên đá lạnh và cốc nước nóng có mũi tên sai từ lạnh sang nóng.",
    "en": "Ice cube and hot cup with a wrong arrow from cold to hot and Nam asking if heat goes cold to hot."
   }
  },
  "a-ladle": {
   "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"16\" fill=\"#fefce8\"/><rect x=\"62\" y=\"126\" width=\"16\" height=\"8\" rx=\"4\" fill=\"#1e293b\" stroke=\"#1e293b\" stroke-width=\"1.5\"/><rect x=\"202\" y=\"126\" width=\"16\" height=\"8\" rx=\"4\" fill=\"#1e293b\" stroke=\"#1e293b\" stroke-width=\"1.5\"/><rect x=\"76\" y=\"118\" width=\"128\" height=\"66\" rx=\"8\" fill=\"#94a3b8\" stroke=\"#1e293b\" stroke-width=\"2.5\"/><line x1=\"154\" y1=\"128\" x2=\"218\" y2=\"74\" stroke=\"#64748b\" stroke-width=\"9\" stroke-linecap=\"round\"/><line x1=\"218\" y1=\"74\" x2=\"274\" y2=\"42\" stroke=\"#2563eb\" stroke-width=\"14\" stroke-linecap=\"round\"/><line x1=\"320\" y1=\"96\" x2=\"267\" y2=\"65.9\" stroke=\"#ea580c\" stroke-width=\"3.5\"/><polygon points=\"260,62 268.7,62.8 265.2,69.1\" fill=\"#ea580c\"/><circle cx=\"342\" cy=\"110\" r=\"24\" fill=\"#ea580c\"/><text x=\"342\" y=\"119\" text-anchor=\"middle\" font-size=\"30\" font-weight=\"700\" fill=\"#fff\">?</text></svg>",
   "alt": {
    "vi": "Nồi canh nóng có muôi đầu kim loại nhúng trong canh và cán bọc nhựa xanh.",
    "en": "Hot soup pot with a metal ladle and blue plastic handle, arrow pointing to the handle with a question mark."
   }
  }
 },
 "prompts": {
  "p-error": "Nam nói nhiệt đi từ vật lạnh sang vật nóng. Con sửa lại thế nào?"
 },
 "optionPics": {
  "p-tool": [
   {
    "svg": "<svg viewBox=\"0 0 200 140\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"200\" height=\"140\" rx=\"16\" fill=\"#f8fafc\"/><rect x=\"26\" y=\"42\" width=\"148\" height=\"36\" rx=\"6\" fill=\"#fef3c7\" stroke=\"#475569\" stroke-width=\"2.2\"/><path d=\"M44,42V56 M64,42V52 M84,42V56 M104,42V52 M124,42V56 M144,42V52 M164,42V56\" stroke=\"#475569\" stroke-width=\"2\"/><text x=\"100\" y=\"116\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#1e293b\">cm</text></svg>",
    "alt": {
     "vi": "Chiếc thước kẻ có vạch xăng-ti-mét.",
     "en": "A ruler with centimeter tick marks."
    }
   },
   {
    "svg": "<svg viewBox=\"0 0 200 140\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"200\" height=\"140\" rx=\"16\" fill=\"#f8fafc\"/><rect x=\"92\" y=\"18\" width=\"16\" height=\"62\" rx=\"8\" fill=\"#ffffff\" stroke=\"#475569\" stroke-width=\"2.2\"/><rect x=\"96\" y=\"34\" width=\"8\" height=\"46\" rx=\"4\" fill=\"#dc2626\"/><circle cx=\"100\" cy=\"84\" r=\"12\" fill=\"#dc2626\" stroke=\"#475569\" stroke-width=\"2\"/><text x=\"100\" y=\"122\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#1e293b\">°C</text></svg>",
    "alt": {
     "vi": "Chiếc nhiệt kế có bầu đỏ và vạch độ C.",
     "en": "A thermometer with a red bulb and degree Celsius scale."
    }
   },
   {
    "svg": "<svg viewBox=\"0 0 200 140\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"200\" height=\"140\" rx=\"16\" fill=\"#f8fafc\"/><rect x=\"52\" y=\"30\" width=\"96\" height=\"58\" rx=\"10\" fill=\"#ffffff\" stroke=\"#475569\" stroke-width=\"2.2\"/><circle cx=\"100\" cy=\"59\" r=\"22\" fill=\"#f8fafc\" stroke=\"#475569\" stroke-width=\"2\"/><line x1=\"100\" y1=\"59\" x2=\"112\" y2=\"46\" stroke=\"#1e293b\" stroke-width=\"2.5\"/><text x=\"100\" y=\"120\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#1e293b\">kg</text></svg>",
    "alt": {
     "vi": "Chiếc cân đồng hồ đo khối lượng.",
     "en": "A dial scale for measuring mass."
    }
   }
  ]
 },
 "cards": {
  "read": {
   "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"16\" fill=\"#f8fafc\"/><path d=\"M98,62 L104,144 L156,144 L162,62 Z\" fill=\"#fff\" stroke=\"#1e293b\" stroke-width=\"2.5\"/><path d=\"M100,85 L104,143 L156,143 L160,85 Z\" fill=\"#fb923c\" opacity=\"0.8\"/><path d=\"M117.2,58 Q110.8,46 120.4,38 M139.6,58 Q146,46 136.4,38\" fill=\"none\" stroke=\"#94a3b8\" stroke-width=\"2.5\" stroke-linecap=\"round\"/><rect x=\"208\" y=\"28\" width=\"16\" height=\"108\" rx=\"8\" fill=\"#fff\" stroke=\"#1e293b\" stroke-width=\"2.5\"/><rect x=\"212\" y=\"81\" width=\"8\" height=\"57\" rx=\"4\" fill=\"#dc2626\"/><circle cx=\"216\" cy=\"142\" r=\"13\" fill=\"#dc2626\" stroke=\"#1e293b\" stroke-width=\"2.5\"/><text x=\"288\" y=\"92\" text-anchor=\"middle\" font-size=\"28\" font-weight=\"700\" fill=\"#1e293b\">40 °C</text><g class=\"bi-svg\"><text class=\"vi\" x=\"200\" y=\"186\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#1e293b\">Nhiệt kế đo nhiệt độ (°C)</text><text class=\"en\" x=\"200\" y=\"207\" text-anchor=\"middle\" font-size=\"18\" fill=\"#1e293b\">Thermometer measures (°C)</text></g></svg>",
   "alt": {
    "vi": "Nhiệt kế đặt cạnh cốc nước ấm chỉ 40 độ C, ghi Nhiệt kế đo nhiệt độ độ C.",
    "en": "Thermometer beside warm cup showing 40 degrees C, labeled Thermometer measures temperature."
   }
  },
  "ice": {
   "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"16\" fill=\"#f8fafc\"/><path d=\"M98,62 L104,144 L156,144 L162,62 Z\" fill=\"#fff\" stroke=\"#1e293b\" stroke-width=\"2.5\"/><path d=\"M100,85 L104,143 L156,143 L160,85 Z\" fill=\"#93c5fd\" opacity=\"0.8\"/><rect x=\"116\" y=\"88\" width=\"22\" height=\"22\" rx=\"4\" fill=\"#e0f2fe\" stroke=\"#94a3b8\" stroke-width=\"2\"/><rect x=\"208\" y=\"28\" width=\"16\" height=\"108\" rx=\"8\" fill=\"#fff\" stroke=\"#1e293b\" stroke-width=\"2.5\"/><rect x=\"212\" y=\"114\" width=\"8\" height=\"24\" rx=\"4\" fill=\"#2563eb\"/><circle cx=\"216\" cy=\"142\" r=\"13\" fill=\"#2563eb\" stroke=\"#1e293b\" stroke-width=\"2.5\"/><text x=\"288\" y=\"92\" text-anchor=\"middle\" font-size=\"28\" font-weight=\"700\" fill=\"#1e293b\">0 °C</text><g class=\"bi-svg\"><text class=\"vi\" x=\"200\" y=\"186\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#1e293b\">0 °C: nước đá tan</text><text class=\"en\" x=\"200\" y=\"207\" text-anchor=\"middle\" font-size=\"18\" fill=\"#1e293b\">0 °C: ice melts</text></g></svg>",
   "alt": {
    "vi": "Cốc nước đá đang tan có nhiệt kế chỉ mốc 0 độ C nước đá tan.",
    "en": "Cup of melting ice with thermometer reading 0 degrees C melting point."
   }
  },
  "boil": {
   "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"16\" fill=\"#f8fafc\"/><rect x=\"60\" y=\"80\" width=\"16\" height=\"8\" rx=\"4\" fill=\"#1e293b\" stroke=\"#1e293b\" stroke-width=\"1.5\"/><rect x=\"174\" y=\"80\" width=\"16\" height=\"8\" rx=\"4\" fill=\"#1e293b\" stroke=\"#1e293b\" stroke-width=\"1.5\"/><rect x=\"74\" y=\"72\" width=\"102\" height=\"58\" rx=\"8\" fill=\"#94a3b8\" stroke=\"#1e293b\" stroke-width=\"2.5\"/><g transform=\"translate(125,146) scale(0.85)\"><path d=\"M0,-18 C12,-6 14,10 0,16 C-14,10 -12,-6 0,-18 Z\" fill=\"#f97316\" stroke=\"#94a3b8\" stroke-width=\"1.8\"/><path d=\"M0,-6 C6,2 6,10 0,13 C-6,10 -6,2 0,-6 Z\" fill=\"#fde047\"/></g><rect x=\"220\" y=\"28\" width=\"16\" height=\"108\" rx=\"8\" fill=\"#fff\" stroke=\"#1e293b\" stroke-width=\"2.5\"/><rect x=\"224\" y=\"42\" width=\"8\" height=\"96\" rx=\"4\" fill=\"#dc2626\"/><circle cx=\"228\" cy=\"142\" r=\"13\" fill=\"#dc2626\" stroke=\"#1e293b\" stroke-width=\"2.5\"/><text x=\"304\" y=\"88\" text-anchor=\"middle\" font-size=\"28\" font-weight=\"700\" fill=\"#1e293b\">100 °C</text><g class=\"bi-svg\"><text class=\"vi\" x=\"200\" y=\"186\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#1e293b\">100 °C: nước sôi</text><text class=\"en\" x=\"200\" y=\"207\" text-anchor=\"middle\" font-size=\"18\" fill=\"#1e293b\">100 °C: water boils</text></g></svg>",
   "alt": {
    "vi": "Nồi nước sôi sủi bọt có nhiệt kế chỉ mốc 100 độ C nước sôi.",
    "en": "Boiling pot with bubbles and thermometer reading 100 degrees C boiling point."
   }
  },
  "way": {
   "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"16\" fill=\"#f8fafc\"/><path d=\"M56,56 L62,138 L116,138 L122,56 Z\" fill=\"#fff\" stroke=\"#1e293b\" stroke-width=\"2.5\"/><path d=\"M58,76 L62,137 L116,137 L120,76 Z\" fill=\"#fb923c\" opacity=\"0.8\"/><path d=\"M75.8,52 Q69.2,40 79.1,32 M98.9,52 Q105.5,40 95.6,32\" fill=\"none\" stroke=\"#94a3b8\" stroke-width=\"2.5\" stroke-linecap=\"round\"/><text x=\"89\" y=\"114\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#fff\">70°C</text><line x1=\"136\" y1=\"98\" x2=\"252\" y2=\"98\" stroke=\"#94a3b8\" stroke-width=\"5\"/><polygon points=\"260,98 252,101.6 252,94.4\" fill=\"#dc2626\"/><path d=\"M276,56 L282,138 L336,138 L342,56 Z\" fill=\"#fff\" stroke=\"#1e293b\" stroke-width=\"2.5\"/><path d=\"M278,76 L282,137 L336,137 L340,76 Z\" fill=\"#60a5fa\" opacity=\"0.8\"/><text x=\"309\" y=\"114\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#fff\">20°C</text><g class=\"bi-svg\"><text class=\"vi\" x=\"200\" y=\"184\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#1e293b\">Nhiệt truyền: Nóng → Lạnh</text><text class=\"en\" x=\"200\" y=\"205\" text-anchor=\"middle\" font-size=\"18\" fill=\"#1e293b\">Heat flows: Hot → Cold</text></g></svg>",
   "alt": {
    "vi": "Cốc nước nóng 70 độ C nối mũi tên đỏ sang cốc nước mát 20 độ C ghi Nhiệt.",
    "en": "Hot 70 C cup with red arrow to cool 20 C cup labeled Heat flows Hot to Cold."
   }
  },
  "metal": {
   "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"16\" fill=\"#f8fafc\"/><rect x=\"10\" y=\"12\" width=\"184\" height=\"196\" rx=\"12\" fill=\"#fff7ed\" stroke=\"#ea580c\" stroke-width=\"2\"/><rect x=\"63\" y=\"42\" width=\"78\" height=\"44\" rx=\"6\" fill=\"#94a3b8\" stroke=\"#334155\" stroke-width=\"2\"/><path d=\"M83,106 Q93,86 102,106 Q111,84 121,106 Z\" fill=\"#f97316\"/><line x1=\"102\" y1=\"92\" x2=\"102\" y2=\"54\" stroke=\"#dc2626\" stroke-width=\"3\"/><polygon points=\"102,48 97,56 107,56\" fill=\"#dc2626\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"102\" y=\"130\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#9a3412\">Kim loại:</text><text class=\"en\" x=\"102\" y=\"149\" text-anchor=\"middle\" font-size=\"18\" fill=\"#9a3412\">Metal:</text></g><g class=\"bi-svg\"><text class=\"vi\" x=\"102\" y=\"175\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#9a3412\">dẫn nhiệt</text><text class=\"en\" x=\"102\" y=\"194\" text-anchor=\"middle\" font-size=\"18\" fill=\"#9a3412\">conducts heat</text></g><rect x=\"206\" y=\"12\" width=\"184\" height=\"196\" rx=\"12\" fill=\"#f0fdf4\" stroke=\"#16a34a\" stroke-width=\"2\"/><ellipse cx=\"268\" cy=\"70\" rx=\"34\" ry=\"14\" fill=\"#64748b\" stroke=\"#1e293b\" stroke-width=\"2\"/><rect x=\"300\" y=\"64\" width=\"66\" height=\"12\" rx=\"4\" fill=\"#b45309\" stroke=\"#78350f\" stroke-width=\"2\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"298\" y=\"130\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#166534\">Gỗ, nhựa:</text><text class=\"en\" x=\"298\" y=\"149\" text-anchor=\"middle\" font-size=\"18\" fill=\"#166534\">Wood, plastic:</text></g><g class=\"bi-svg\"><text class=\"vi\" x=\"298\" y=\"175\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#166534\">cách nhiệt</text><text class=\"en\" x=\"298\" y=\"194\" text-anchor=\"middle\" font-size=\"18\" fill=\"#166534\">insulate</text></g></svg>",
   "alt": {
    "vi": "Chia đôi: trái nồi kim loại dẫn nhiệt tốt, phải cán gỗ nhựa cách nhiệt giữ tay mát.",
    "en": "Split panel: left metal pot conducts heat well; right wood and plastic handles keep hands cool."
   }
  }
 },
 "games": [
  {
   "step": "practice",
   "replace": null,
   "q": {
    "id": "p-cond-sort",
    "type": "classify",
    "kind": "explain",
    "prompt": {
     "vi": "Xếp mỗi đồ vật vào đúng nhóm: dẫn nhiệt tốt hay dẫn nhiệt kém.",
     "en": "Sort each object into good heat conductor or poor heat conductor."
    },
    "explain": {
     "vi": "Kim loại dẫn nhiệt tốt (dùng làm đáy nồi), còn gỗ, nhựa, vải dẫn nhiệt kém (dùng làm cán cầm, lót tay).",
     "en": "Metals conduct heat well for cooking pots; wood, plastic, and cloth insulate to protect hands."
    },
    "buckets": [
     {
      "id": "b1",
      "label": {
       "vi": "Dẫn nhiệt tốt",
       "en": "Good conductor"
      }
     },
     {
      "id": "b2",
      "label": {
       "vi": "Dẫn nhiệt kém",
       "en": "Poor conductor"
      }
     }
    ],
    "items": [
     {
      "text": {
       "vi": "Nồi inox đun canh",
       "en": "Metal soup pot"
      },
      "svg": "<svg viewBox=\"0 0 200 140\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"200\" height=\"140\" rx=\"16\" fill=\"#f8fafc\"/><rect x=\"46\" y=\"50\" width=\"16\" height=\"8\" rx=\"4\" fill=\"#1e293b\" stroke=\"#1e293b\" stroke-width=\"1.5\"/><rect x=\"138\" y=\"50\" width=\"16\" height=\"8\" rx=\"4\" fill=\"#1e293b\" stroke=\"#1e293b\" stroke-width=\"1.5\"/><rect x=\"60\" y=\"42\" width=\"80\" height=\"46\" rx=\"8\" fill=\"#94a3b8\" stroke=\"#1e293b\" stroke-width=\"2.5\"/><g transform=\"translate(100,108) scale(0.8)\"><path d=\"M0,-18 C12,-6 14,10 0,16 C-14,10 -12,-6 0,-18 Z\" fill=\"#f97316\" stroke=\"#94a3b8\" stroke-width=\"1.8\"/><path d=\"M0,-6 C6,2 6,10 0,13 C-6,10 -6,2 0,-6 Z\" fill=\"#fde047\"/></g></svg>",
      "alt": {
       "vi": "Chiếc nồi kim loại sáng bóng trên bếp.",
       "en": "A shiny metal cooking pot on a stove."
      },
      "bucket": "b1",
      "feedback": {
       "vi": "Kim loại dẫn nhiệt tốt giúp nhiệt từ bếp truyền nhanh làm chín thức ăn.",
       "en": "Metal conducts heat well so stove heat cooks food quickly."
      }
     },
     {
      "text": {
       "vi": "Cán muôi bằng nhựa",
       "en": "Plastic ladle handle"
      },
      "svg": "<svg viewBox=\"0 0 200 140\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"200\" height=\"140\" rx=\"16\" fill=\"#f8fafc\"/><circle cx=\"56\" cy=\"96\" r=\"20\" fill=\"#94a3b8\" stroke=\"#1e293b\" stroke-width=\"2.2\"/><line x1=\"72\" y1=\"84\" x2=\"112\" y2=\"58\" stroke=\"#64748b\" stroke-width=\"8\"/><line x1=\"112\" y1=\"58\" x2=\"162\" y2=\"28\" stroke=\"#94a3b8\" stroke-width=\"14\" stroke-linecap=\"round\"/></svg>",
      "alt": {
       "vi": "Chiếc muôi có phần cán bọc nhựa xanh.",
       "en": "A ladle with a blue plastic-covered handle."
      },
      "bucket": "b2",
      "feedback": {
       "vi": "Nhựa dẫn nhiệt kém giúp tay con cầm muôi múc canh mà không bị bỏng.",
       "en": "Plastic conducts heat poorly, keeping your hand safe from burns."
      }
     },
     {
      "text": {
       "vi": "Thìa kim loại",
       "en": "Metal spoon"
      },
      "svg": "<svg viewBox=\"0 0 200 140\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"200\" height=\"140\" rx=\"16\" fill=\"#f8fafc\"/><ellipse cx=\"56\" cy=\"70\" rx=\"24\" ry=\"15\" fill=\"#cbd5e1\" stroke=\"#1e293b\" stroke-width=\"2.5\"/><line x1=\"80\" y1=\"70\" x2=\"168\" y2=\"70\" stroke=\"#94a3b8\" stroke-width=\"10\" stroke-linecap=\"round\"/></svg>",
      "alt": {
       "vi": "Chiếc thìa inox bóng loáng.",
       "en": "A shiny stainless steel spoon."
      },
      "bucket": "b1",
      "feedback": {
       "vi": "Thìa kim loại ngâm trong bát canh nóng sẽ nóng lên rất nhanh.",
       "en": "A metal spoon heats up fast in hot soup because metal conducts well."
      }
     },
     {
      "text": {
       "vi": "Muỗng gỗ, lót vải",
       "en": "Wood spoon, cloth"
      },
      "svg": "<svg viewBox=\"0 0 200 140\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"200\" height=\"140\" rx=\"16\" fill=\"#f8fafc\"/><ellipse cx=\"46\" cy=\"52\" rx=\"18\" ry=\"12\" fill=\"#b45309\" stroke=\"#1e293b\" stroke-width=\"2\"/><line x1=\"64\" y1=\"52\" x2=\"124\" y2=\"52\" stroke=\"#92400e\" stroke-width=\"8\" stroke-linecap=\"round\"/><rect x=\"116\" y=\"72\" width=\"54\" height=\"48\" rx=\"8\" fill=\"#fde68a\" stroke=\"#94a3b8\" stroke-width=\"2.5\"/></svg>",
      "alt": {
       "vi": "Chiếc muỗng gỗ và miếng lót nồi bằng vải dày.",
       "en": "A wooden spoon and a thick cloth pot holder."
      },
      "bucket": "b2",
      "feedback": {
       "vi": "Gỗ và vải dẫn nhiệt kém nên thường dùng làm đồ cách nhiệt an toàn.",
       "en": "Wood and thick cloth conduct heat poorly, making them safe insulators."
      }
     }
    ]
   }
  },
  {
   "step": "practice",
   "replace": null,
   "q": {
    "id": "p-temp-order",
    "type": "order",
    "kind": "connect",
    "prompt": {
     "vi": "Xếp bốn vật theo nhiệt độ từ lạnh nhất đến nóng nhất.",
     "en": "Order the four items by temperature from coldest to hottest."
    },
    "explain": {
     "vi": "Các mốc nhiệt độ cần nhớ: nước đá tan 0 °C < phòng 25 °C < cơ thể 37 °C < nước sôi 100 °C.",
     "en": "Key temperature benchmarks: melting ice 0 °C < room 25 °C < body 37 °C < boiling 100 °C."
    },
    "items": [
     {
      "text": {
       "vi": "Đá tan (0 °C)",
       "en": "Melting ice (0 °C)"
      },
      "svg": "<svg viewBox=\"0 0 200 140\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"200\" height=\"140\" rx=\"16\" fill=\"#f8fafc\"/><path d=\"M40,38 L46,96 L94,96 L100,38 Z\" fill=\"#ffffff\" stroke=\"#475569\" stroke-width=\"2.2\"/><path d=\"M43,54 L46,95 L94,95 L97,54 Z\" fill=\"#bae6fd\"/><rect x=\"56\" y=\"46\" width=\"14\" height=\"14\" rx=\"2\" fill=\"#e0f2fe\" stroke=\"#0284c7\" stroke-width=\"1.5\"/><rect x=\"72\" y=\"50\" width=\"12\" height=\"12\" rx=\"2\" fill=\"#e0f2fe\" stroke=\"#0284c7\" stroke-width=\"1.5\"/><rect x=\"128\" y=\"24\" width=\"12\" height=\"58\" rx=\"6\" fill=\"#ffffff\" stroke=\"#475569\" stroke-width=\"2\"/><rect x=\"131\" y=\"74\" width=\"6\" height=\"8\" rx=\"3\" fill=\"#dc2626\"/><circle cx=\"134\" cy=\"86\" r=\"10\" fill=\"#dc2626\" stroke=\"#475569\" stroke-width=\"2\"/><text x=\"100\" y=\"124\" text-anchor=\"middle\" font-size=\"20\" font-weight=\"700\" fill=\"#1e293b\">0 °C</text></svg>",
      "alt": {
       "vi": "Cốc nước đá đang tan với nhãn 0 °C.",
       "en": "Cup of melting ice labeled 0 °C."
      }
     },
     {
      "text": {
       "vi": "Nước mát (25 °C)",
       "en": "Cool water (25 °C)"
      },
      "svg": "<svg viewBox=\"0 0 200 140\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"200\" height=\"140\" rx=\"16\" fill=\"#f8fafc\"/><path d=\"M40,38 L46,96 L94,96 L100,38 Z\" fill=\"#ffffff\" stroke=\"#475569\" stroke-width=\"2.2\"/><path d=\"M43,54 L46,95 L94,95 L97,54 Z\" fill=\"#bae6fd\"/><rect x=\"128\" y=\"24\" width=\"12\" height=\"58\" rx=\"6\" fill=\"#ffffff\" stroke=\"#475569\" stroke-width=\"2\"/><rect x=\"131\" y=\"60\" width=\"6\" height=\"22\" rx=\"3\" fill=\"#dc2626\"/><circle cx=\"134\" cy=\"86\" r=\"10\" fill=\"#dc2626\" stroke=\"#475569\" stroke-width=\"2\"/><text x=\"100\" y=\"124\" text-anchor=\"middle\" font-size=\"20\" font-weight=\"700\" fill=\"#1e293b\">25 °C</text></svg>",
      "alt": {
       "vi": "Cốc nước lọc mát ở nhiệt độ phòng 25 °C.",
       "en": "Glass of cool room-temperature water labeled 25 °C."
      }
     },
     {
      "text": {
       "vi": "Cơ thể (37 °C)",
       "en": "Healthy body (37 °C)"
      },
      "svg": "<svg viewBox=\"0 0 200 140\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"200\" height=\"140\" rx=\"16\" fill=\"#f8fafc\"/><circle cx=\"68\" cy=\"36\" r=\"13\" fill=\"#fde68a\" stroke=\"#475569\" stroke-width=\"2\"/><circle cx=\"64\" cy=\"34\" r=\"1.8\" fill=\"#1e293b\"/><circle cx=\"72\" cy=\"34\" r=\"1.8\" fill=\"#1e293b\"/><path d=\"M64,41 Q68,45 72,41\" fill=\"none\" stroke=\"#1e293b\" stroke-width=\"1.8\"/><rect x=\"52\" y=\"52\" width=\"32\" height=\"42\" rx=\"8\" fill=\"#60a5fa\" stroke=\"#475569\" stroke-width=\"2\"/><rect x=\"126\" y=\"22\" width=\"14\" height=\"60\" rx=\"7\" fill=\"#ffffff\" stroke=\"#475569\" stroke-width=\"2\"/><rect x=\"130\" y=\"50\" width=\"6\" height=\"32\" rx=\"3\" fill=\"#dc2626\"/><circle cx=\"133\" cy=\"86\" r=\"10\" fill=\"#dc2626\" stroke=\"#475569\" stroke-width=\"2\"/><line x1=\"142\" y1=\"36\" x2=\"148\" y2=\"36\" stroke=\"#475569\" stroke-width=\"1.5\"/><line x1=\"142\" y1=\"50\" x2=\"150\" y2=\"50\" stroke=\"#dc2626\" stroke-width=\"2\"/><line x1=\"142\" y1=\"64\" x2=\"148\" y2=\"64\" stroke=\"#475569\" stroke-width=\"1.5\"/><text x=\"100\" y=\"124\" text-anchor=\"middle\" font-size=\"20\" font-weight=\"700\" fill=\"#1e293b\">37 °C</text></svg>",
      "alt": {
       "vi": "Nhiệt kế đo thân nhiệt khoẻ mạnh 37 °C.",
       "en": "Thermometer showing healthy body temperature 37 °C."
      }
     },
     {
      "text": {
       "vi": "Nước sôi (100 °C)",
       "en": "Boiling water (100 °C)"
      },
      "svg": "<svg viewBox=\"0 0 200 140\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"200\" height=\"140\" rx=\"16\" fill=\"#f8fafc\"/><path d=\"M40,38 L46,96 L94,96 L100,38 Z\" fill=\"#ffffff\" stroke=\"#475569\" stroke-width=\"2.2\"/><path d=\"M43,54 L46,95 L94,95 L97,54 Z\" fill=\"#bae6fd\"/><path d=\"M62,34 Q58,26 64,18 M70,32 Q66,24 72,16 M78,34 Q74,26 80,18\" fill=\"none\" stroke=\"#64748b\" stroke-width=\"2\" stroke-linecap=\"round\"/><rect x=\"128\" y=\"24\" width=\"12\" height=\"58\" rx=\"6\" fill=\"#ffffff\" stroke=\"#475569\" stroke-width=\"2\"/><rect x=\"131\" y=\"28\" width=\"6\" height=\"54\" rx=\"3\" fill=\"#dc2626\"/><circle cx=\"134\" cy=\"86\" r=\"10\" fill=\"#dc2626\" stroke=\"#475569\" stroke-width=\"2\"/><text x=\"100\" y=\"124\" text-anchor=\"middle\" font-size=\"20\" font-weight=\"700\" fill=\"#1e293b\">100 °C</text></svg>",
      "alt": {
       "vi": "Ấm nước đang sôi sủi bọt 100 °C.",
       "en": "Boiling kettle with bubbles labeled 100 °C."
      }
     }
    ],
    "wrongFeedback": {
     "vi": "Nước đá đang tan ở 0 °C là mức lạnh nhất trong bốn thẻ.",
     "en": "Melting ice at 0 °C is the coldest of the four cards."
    }
   }
  }
 ]
}); })(typeof window !== 'undefined' ? window : globalThis);
/* </hinh-tro-choi> */
/* <anh-ai> Sinh tự động bởi tools/anh-ai.js từ ảnh Z-Image đã soát. Đừng sửa tay. */
(function (root) { root.KL.photoLesson("s3-heat", [
 {
  "q": "p-cup",
  "img": "ice-cup-hot-cup",
  "h": 225,
  "alt": {
   "vi": "Hai cốc thuỷ tinh đặt cạnh nhau trên bàn gỗ: một cốc nước đá và một cốc nước nóng bốc hơi nhẹ.",
   "en": "Two clear glass cups side by side on a wooden table, one with ice water and one with steaming hot water."
  }
 },
 {
  "q": "p-spoon",
  "img": "metal-plastic-spoons-cup",
  "h": 225,
  "alt": {
   "vi": "Một chiếc thìa inox sáng và một chiếc thìa nhựa xanh cùng cắm trong cốc nước nóng đang bốc hơi.",
   "en": "A stainless steel spoon and a blue plastic spoon standing together in a glass mug of steaming hot water."
  }
 },
 {
  "q": "a-ladle",
  "img": "soup-ladle-plastic-handle",
  "h": 225,
  "alt": {
   "vi": "Một chiếc muôi canh bằng inox có cán nhựa đen nằm cạnh bát canh nóng trên bàn bếp gỗ.",
   "en": "A stainless steel soup ladle with a black plastic handle resting beside a bowl of warm soup on a kitchen counter."
  }
 },
 {
  "q": "a-cup",
  "img": "metal-ceramic-mugs",
  "h": 225,
  "alt": {
   "vi": "Một cốc kim loại sáng và một cốc sứ trắng đặt cạnh nhau trên bàn gỗ, cả hai đều đựng nước nóng bốc hơi.",
   "en": "A stainless steel mug and a white ceramic mug side by side on a wooden table, both holding steaming hot water."
  }
 },
 {
  "q": "a-own",
  "img": "child-holding-warm-milk",
  "h": 225,
  "alt": {
   "vi": "Một bạn nhỏ mặc áo len ấm áp đang áp hai tay quanh cốc sữa nóng vào buổi sáng lạnh.",
   "en": "A smiling Vietnamese child in a knit sweater holding a warm ceramic mug of milk with both hands on a chilly morning."
  }
 }
]); })(typeof window !== 'undefined' ? window : globalThis);
/* </anh-ai> */
