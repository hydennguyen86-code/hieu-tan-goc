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
    id: 's3-heat', version: 6, minutes: 20, owner: 'Qoder-dot9',
    summary: q('Con đọc nhiệt kế °C, thấy nhiệt chạy từ cốc nóng sang cốc lạnh, và biết kim loại dẫn nhiệt tốt còn nhựa, gỗ dẫn nhiệt kém.',
      'Read a thermometer in °C, watch heat move from the hot cup to the cold one, and see that metal conducts heat well while plastic and wood do not.'),
    terms: [
      q('nóng', 'hot'), q('lạnh', 'cold'), q('nhiệt độ', 'temperature'), q('nhiệt kế', 'thermometer'),
      q('độ C', 'degree Celsius'), q('nhiệt', 'heat'), q('dẫn nhiệt', 'conduct heat'),
      q('vật dẫn nhiệt tốt', 'good conductor'), q('vật dẫn nhiệt kém', 'poor conductor')
    ],
    videos: [
      search('vi', q('Nóng và lạnh – nhiệt độ lớp 3', 'Hot and cold – temperature in grade 3'), 'Khoa học lớp 3 nóng và lạnh nhiệt độ dẫn nhiệt'),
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
