/* [Qoder-dot9] s3-static — Cọ xát làm nhiễm điện (lớp 3, Tự nhiên và Xã hội).
 * Ba ý: cọ xát làm vật nhiễm điện nên hút vật nhẹ; tóc dựng và xoè ra vì cùng nhiễm điện; sấm sét là nhiễm điện rất lớn trong mây.
 * Giải thích ở mức "nhiễm điện", không nói chuyện electron. Mọi hình dùng chung bộ vẽ với lessons/s3-static/widgets.js
 * (KL.widgets['s3-static/static-lab'].model.draw) nên số trong hình và số trong chữ luôn khớp. Hình trước, chữ sau (SPEC §21).
 * Số lần cọ, số sợi tóc là minh hoạ, không phải số đo thật.
 * Bản 2 (Qoder-dot9 hoàn thiện): sửa dấu tích điện vẽ lơ lửng -> đặt đúng trên thân thước; tia chớp kéo chạm mặt đất
 *   (khớp chữ "nối từ mây xuống mặt đất"); nối bài chuyển từ s3-atmosphere (chưa có trong manifest) sang s4-air
 *   "Không khí quanh ta" đúng như câu hỏi p-storm nhắc; sửa nốt lỗi cú pháp ở widgets.js làm bài không nạp được;
 *   ba nhãn vẽ trong khung 400 bị cắt hai bên được viết ngắn lại (giữ nguyên cỡ chữ 22): "Tóc cùng nhiễm điện, tránh
 *   nhau." / "Mây đầy tích điện: chớp xuống." / "Wind rubbing charges the cloud."; câu hỏi dự đoán a-more (cọ 4 lần)
 *   nay vẽ thẻ "cọ 3 lần" làm mốc so sánh thay vì thẻ "cọ 5 lần" vừa lệch số vừa tiết lộ đáp án.
 * Bản 3 (Qoder-dot9): bỏ gợi ý đáp án ở 5 câu c-hair, p-cold, p-dry, a-fan, a-sock — đáp án đúng không còn là phương án dài
 *   nhất. Hướng sửa: viết đủ ý cho phương án sai (mỗi câu vẫn khớp một ngộ nhận thật: tóc ướt nặng, lược kéo tóc, thước
 *   mềm vì nóng, giấy nhẹ vì lạnh, quạt thổi bụi, nhựa dính, tất rộng), riêng c-hair/a-fan rút đáp án đúng xuống ý chính vì
 *   phần còn lại đã có trong feedback và explain. Không đổi id, đáp án đúng, số liệu hay hình.
 *   Qoder nâng version 2→3 theo AGENTS.md (đáp án đổi chữ); tests/s3-static.test.js:48 đã cập nhật theo.
 */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg;
  var M = KL.widgets['s3-static/static-lab'].model, D = M.draw;
  var T = S.t, card = S.card, arrow = S.arrow;
  var INK = '#1e293b', MUTED = '#64748b', BLUE = '#0369a1', RED = '#be123c', PURPLE = '#7c3aed', AMBER = '#b45309';

  function q(vi, en) { return { vi: vi, en: en }; }
  function lbl(x, y, vi, en, color, anchor) { return T(x, y, vi, en, { size: 22, weight: 800, fill: color || INK, anchor: anchor || 'middle' }); }
  function art(svg, alt, text) { return { svg: svg, alt: alt, text: text }; }
  function picture(c) { return { svg: c.svg, alt: c.alt }; }
  function cardText(c, text) { return art(c.svg, c.alt, text); }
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

  /* ---------- bench 1: rub the ruler, lift the paper ---------- */
  function paperCard(rubs, capVi, capEn, alt) {
    var up = M.rub.lifted(rubs);
    return art(card(
      (rubs > 0 ? D.sweater(30, 150, 0.8) + '<g class="rub-arrow">' + arrow(120, 168, 154, 142, '#9d174d', 5) + '</g>' : '') +
      D.ruler(140, 108, 170, 26, -4) + (rubs > 0 ? D.chargeDots(225, 121, rubs, 24) : '') +
      D.table(128, 372, 236) + D.bits(150, 44, up, M.rub.BITS, 140, 210) +
      lbl(200, 266, capVi, capEn), 298), alt, q(capVi, capEn));
  }

  var coldCard = paperCard(0, 'Chưa cọ: giấy nằm im.', 'Not rubbed: the paper stays flat.',
    q('Chiếc thước nhựa giơ phía trên bàn, bên dưới là năm mẩu giấy nằm phẳng, không có dấu tích điện nào.',
      'A plastic ruler above the table with five paper bits lying flat under it and no charge marks on it.'));

  var rubCard = paperCard(M.rub.LIFT, 'Cọ 3 lần: 1 mẩu giấy nhảy lên.', 'Three rubs: 1 paper bit jumps up.',
    q('Chiếc thước nhựa giơ phía trên bàn, áo len ở bên trái, trên thân thước có 3 dấu tích điện. Một mẩu giấy bám dưới thước, bốn mẩu còn lại nằm trên bàn.',
      'A plastic ruler held over the table with the wool jumper at its left and 3 charge marks along the ruler. One paper bit sticks under it; four still lie on the table.'));

  var hardCard = paperCard(M.rub.MAX, 'Cọ 5 lần: 3 mẩu giấy nhảy lên.', 'Five rubs: 3 paper bits jump up.',
    q('Chiếc thước nhựa giơ phía trên bàn, áo len ở bên trái, trên thân thước có 5 dấu tích điện. Ba mẩu giấy bám dưới thước, hai mẩu còn nằm trên bàn.',
      'A plastic ruler held over the table with the wool jumper at its left and 5 charge marks along the ruler. Three paper bits stick under it; two remain on the table.'));

  /* ---------- bench 2: comb dry hair, strands stand up ---------- */
  function hairCard(combs, spread, capVi, capEn, alt) {
    var risen = M.hair.risen(combs);
    return art(card(
      D.head(200, 160, 56) + D.hair(200, 160, 56, risen, M.hair.STRANDS, spread ? 1.7 : 1.05) +
      (combs > 0 ? D.comb(300, 84, 0.85) + '<g class="rub-arrow">' + arrow(302, 116, 266, 132, '#3730a3', 5) + '</g>' : '') +
      lbl(200, 266, capVi, capEn), 298), alt, q(capVi, capEn));
  }

  var flatCard = hairCard(0, false, 'Chưa chải: tóc nằm phẳng.', 'Not combed: the hair lies flat.',
    q('Đầu bạn nhỏ với sáu sợi tóc ôm sát theo đầu, chưa có lược.',
      'A child head with six hairs lying flat along it and no comb yet.'));

  var combCard = hairCard(2, false, 'Chải 2 lần: 4 sợi tóc dựng lên.', 'Two strokes: 4 strands stand up.',
    q('Chiếc lược nhựa bên cạnh đầu bạn nhỏ. Bốn sợi tóc dựng đứng hướng lên, hai sợi vẫn ôm đầu.',
      'A plastic comb beside the child head. Four strands stand straight up while two still lie along the head.'));

  var apartCard = hairCard(M.hair.MAX, true, 'Tóc cùng nhiễm điện, tránh nhau.', 'Hair with the same charge pushes apart.',
    q('Sáu sợi tóc dựng lên và xoè rộng sang hai bên, chiếc lược nhựa nằm cạnh.',
      'Six strands stand up and fan out to both sides, with the plastic comb next to them.'));

  /* ---------- bench 3: the cloud fills with charge, then lightning ---------- */
  function stormCard(dots, boltOn, soundOn, capVi, capEn, alt) {
    return art(card(
      D.cloud(200, 92, 1) + D.cloudDots(200, 90, dots) +
      (boltOn ? D.bolt(200, 122, 102) : '') + (soundOn ? D.rumble(200, 92, 3) : '') +
      D.ground(60, 340, 224) + lbl(200, 266, capVi, capEn), 298), alt, q(capVi, capEn));
  }

  var cloudCard = stormCard(2, false, false, 'Gió cọ xát: mây tích điện dần.', 'Wind rubbing charges the cloud.',
    q('Đám mây xám trên cao, bên trong có 2 dấu tích điện, bên dưới là mặt đất, chưa có tia chớp.',
      'A grey cloud high up holding 2 charge marks, with the ground below and no bolt yet.'));

  var boltCard = stormCard(M.storm.DOTS, true, false, 'Mây đầy tích điện: chớp xuống.', 'A full cloud sends a bolt down.',
    q('Đám mây có 6 dấu tích điện và một tia chớp vàng nối từ mây xuống mặt đất.',
      'A cloud with 6 charge marks and a yellow bolt joining the cloud to the ground.'));

  var soundCard = stormCard(M.storm.DOTS, true, true, 'Không khí nổ: con nghe tiếng sấm.', 'The air bursts: you hear thunder.',
    q('Tia chớp vàng từ mây xuống đất, bên phải đám mây có ba vòng âm thanh đi ra.',
      'A yellow bolt from the cloud to the ground, with three sound rings ringing out on the right of the cloud.'));

  /* ---------- Added 12/12/2026 (Tự soạn; CẦN KIỂM SGK: TN&XH 3 (CT 2018) không có bài nhiễm điện, chưa rõ bài tương ứng; words and picture our own) ---------- */
  /* apply, after a-more: a balloon, an arrow with "?" toward a dry wall (no wool cloth drawn, no rubbing shown) */
  var figBalloonWall = card(
    '<g class="balloon"><ellipse cx="84" cy="92" rx="42" ry="50" fill="#4ade80" stroke="#15803d" stroke-width="3"/>' +
      '<path d="M78,150 L84,141 L90,150 Z" fill="#15803d"/>' +
      '<path d="M84,150 q-8,10 0,18 q8,8 0,16" fill="none" stroke="' + MUTED + '" stroke-width="2"/>' +
      '<path d="M62,70 q8,-14 22,-16" fill="none" stroke="#ffffff" stroke-width="4" stroke-linecap="round"/></g>' +
    arrow(146, 100, 246, 100, MUTED) +
    '<circle cx="200" cy="58" r="22" fill="#ea580c"/>' + T(200, 68, '?', '?', { size: 28, weight: 800, fill: '#ffffff' }) +
    '<g class="wall"><rect x="262" y="18" width="114" height="152" fill="#fef3c7" stroke="' + AMBER + '" stroke-width="3"/>' +
      [48, 78, 108, 138].map(function (y) { return '<line x1="262" y1="' + y + '" x2="376" y2="' + y + '" stroke="#e7c58a" stroke-width="2"/>'; }).join('') +
      [[300, 18], [338, 48], [300, 78], [338, 108], [300, 138]].map(function (b) {
        return '<line x1="' + b[0] + '" y1="' + b[1] + '" x2="' + b[0] + '" y2="' + (b[1] + 30) + '" stroke="#e7c58a" stroke-width="2"/>';
      }).join('') + '</g>' +
    lbl(200, 210, 'Bóng bay và tường khô', 'A balloon and a dry wall', INK), 244);

  KL.registerLesson({
    id: 's3-static', version: 7, minutes: 20, owner: 'Qoder-dot9',
    summary: q('Cọ xát làm thước nhựa nhiễm điện nên hút mẩu giấy, tóc dựng và xoè ra; tia chớp và tiếng sấm là nhiễm điện rất lớn trong mây.',
      'Rubbing leaves a plastic ruler charged, so it lifts paper and hair stands and fans out; lightning and thunder are a huge charge in the cloud.'),
    terms: [
      q('cọ xát', 'rub'), q('nhiễm điện', 'electrically charged'), q('vật nhẹ', 'light object'),
      q('hút', 'attract'), q('đẩy', 'push apart'), q('mẩu giấy vụn', 'paper bit'),
      q('tia chớp', 'lightning flash'), q('tiếng sấm', 'thunder')
    ],
    videos: [
      { kind: 'video', lang: 'vi', source: 'Nguyễn Thị Lý', verified: '2026-12-16',
        title: { vi: 'Thí nghiệm: cọ thước nhựa rồi hút giấy vụn', en: 'Experiment: rub a plastic ruler and pick up paper bits' },
        url: 'https://www.youtube.com/watch?v=UU3zYUjsT5g' },
      { kind: 'video', lang: 'vi', source: 'Thí nghiệm Vật lý', verified: '2026-12-16',
        title: { vi: 'Thí nghiệm vui: vật bị hút và bị đẩy', en: 'Fun experiments: things that attract and repel' },
        url: 'https://www.youtube.com/watch?v=3Aj_1ZtBnwY' },
      { kind: 'video', lang: 'vi', source: 'Học trực tuyến OLM', verified: '2026-12-16',
        title: { vi: 'Vì sao cọ xát làm vật hút được giấy', en: 'Why rubbing makes things pick up paper' },
        url: 'https://www.youtube.com/watch?v=YaWFnq9QcCA' },
      search('en', q('Nhiễm điện tĩnh: thí nghiệm thước nhựa', 'Static electricity: the plastic ruler test'), 'static electricity experiments for kids balloon paper bits')
    ],
    steps: {
      hook: {
        scenario: q('Giờ ra chơi, Việt cọ chiếc thước nhựa vào áo len rồi đưa lại gần những mẩu giấy vụn.', 'At break, Viet rubs a plastic ruler on his wool jumper and brings it near bits of scrap paper.'),
        figure: picture(coldCard),
        prompt: q('Theo con, mấy mẩu giấy sẽ thế nào?', 'What will happen to the paper bits?'),
        options: [
          { text: q('Giấy nằm im trên bàn', 'The paper stays on the table') },
          { text: q('Vài mẩu giấy nhảy lên dính thước', 'Some bits jump up onto the ruler') },
          { text: q('Thước đẩy hết giấy ra xa', 'The ruler pushes every bit away') }
        ],
        answer: 1,
        reveal: q('Cọ xát để lại nhiễm điện trên thước, nên thước hút vật nhẹ như mẩu giấy.', 'Rubbing leaves charge on the ruler, so it picks up light things like paper.')
      },
      explore: {
        widget: 's3-static/static-lab',
        intro: q('Ba bàn thí nghiệm: thước và giấy, lược và tóc, mây và sét.', 'Three benches: ruler and paper, comb and hair, cloud and lightning.'),
        tasks: [
          { id: 'paper-cold', auto: true, text: q('Bàn “Thước và giấy”: bấm “Đưa thước lại gần giấy” khi thước chưa cọ.', 'On Ruler and paper: press “Bring the ruler near the paper” before any rubbing.') },
          { id: 'rub-paper', auto: true, text: q('Cọ đủ 3 lần, bấm lại nút đưa thước: giấy nhảy lên.', 'Rub three times, press the ruler button again: the paper jumps up.') },
          { id: 'hair-stands', auto: true, text: q('Bàn “Lược và tóc”: chải 2 lần để tóc dựng lên.', 'On Comb and hair: comb twice until the strands stand up.') },
          { id: 'lightning', auto: true, text: q('Bàn “Mây và sét”: bấm 6 lần cho mây đầy tích điện.', 'On Cloud and lightning: press six times until the cloud flashes.') }
        ]
      },
      why: { blocks: [
        { type: 'chain', title: q('Cọ xát làm gì cho thước?', 'What does rubbing do to the ruler?'), items: [coldCard, rubCard, hardCard] },
        { type: 'callout', kind: 'myth', text: q('“Thước nhựa lúc nào cũng hút giấy.” Không. Lúc chưa cọ xát thì thước chẳng hút được mẩu giấy nào.', '“A plastic ruler always picks paper up.” No. Before rubbing it lifts not a single paper bit.') },
        { type: 'chain', title: q('Vì sao tóc dựng lên?', 'Why does the hair stand up?'), items: [flatCard, combCard, apartCard] },
        { type: 'check', question: question('c-hair', 'explain',
          q('Vì sao các sợi tóc xoè ra chứ không chụm lại với nhau?', 'Why do the hair strands fan out instead of bunching together?'), [
            choice(q('Vì tóc bạn ấy còn ướt nên nặng và xoè ra', 'Because the hair is still wet and heavy, so it spreads out'), q('Tóc ướt thì nặng, nhiễm điện chạy mất nên tóc không dựng.', 'Wet hair is heavy and loses its charge, so it does not stand up.')),
            choice(q('Vì các sợi tóc cùng nhiễm điện', 'Because every strand carries the same charge'), q('Nhiễm điện giống nhau thì đẩy nhau, nên tóc xoè ra.', 'Like charges push apart, so the hair spreads out.'), true),
            choice(q('Vì chiếc lược kéo từng sợi tóc dựng lên', 'Because the comb pulls each strand straight up'), q('Lược chỉ cọ xát; chính nhiễm điện làm tóc dựng.', 'The comb only rubs; the charge is what lifts the hair.'))
          ], q('Cùng nhiễm điện thì tránh nhau, nên tóc xoè ra.', 'The same charge pushes strands away, so the hair fans out.'), apartCard) },
        { type: 'chain', title: q('Sấm sét đến từ đâu?', 'Where do thunder and lightning come from?'), items: [cloudCard, boltCard, soundCard] },
        { type: 'callout', kind: 'model', text: q('Số lần cọ và số sợi tóc trong hình là ví dụ. Ngoài trời ẩm, thí nghiệm khó thành công hơn.', 'The rub counts and the strand counts are examples. On a damp day these tests work much less well.') },
        { type: 'callout', kind: 'warning', text: q('Sấm sét rất nguy hiểm: thấy chớp thì vào nhà, không trú dưới cây cao. Ở nhà, không sờ vào ổ điện hay cho vật gì vào ổ.', 'Lightning is truly dangerous: go indoors at a flash and never shelter under a tall tree. At home, never touch a socket or put anything into one.') },
        { type: 'callout', kind: 'tip', text: q('Cởi áo len lúc trời khô, con nghe lách tách và thấy tia lửa nhỏ – đó cũng là nhiễm điện vì cọ xát.', 'On a dry day, taking off a wool jumper crackles and shows tiny sparks – the same rubbing charge.') }
      ] },
      summary: {
        figure: picture(rubCard),
        keyPoints: [
          cardText(coldCard, q('Chưa cọ thì không hút giấy.', 'No rubbing, no lifting.')),
          cardText(rubCard, q('Cọ xát làm thước nhiễm điện.', 'Rubbing charges the ruler.')),
          cardText(hardCard, q('Cọ càng nhiều, hút càng mạnh.', 'More rubbing, stronger pull.')),
          cardText(apartCard, q('Tóc cùng nhiễm điện tránh nhau.', 'Same charge pushes hair apart.')),
          cardText(boltCard, q('Sét là nhiễm điện rất lớn.', 'Lightning is a huge charge.'))
        ],
        links: [
          { lesson: 's4-air', note: q('Mây, gió và không khí quanh ta là nơi sét sinh ra.', 'Clouds, wind and the air around us are where lightning is born.') },
          { lesson: 'm3-clock', note: q('Đếm giây giữa chớp và sấm để biết sét xa hay gần.', 'Count the seconds between flash and bang to tell how far off it is.') }
        ]
      },
      practice: { questions: [
        question('p-rub', 'explain', q('Vì sao thước nhựa cọ áo len hút được mẩu giấy?', 'Why does a ruler rubbed on a wool jumper pick up paper bits?'), [
          choice(q('Vì thước nặng hơn giấy', 'Because the ruler is heavier than the paper'), q('Trọng lượng không làm giấy bay lên.', 'Weight does not lift paper.')),
          choice(q('Vì thước bị nhiễm điện', 'Because the ruler is now charged'), q('Vật nhiễm điện hút được vật nhẹ như mẩu giấy.', 'A charged thing picks up light objects such as paper bits.'), true),
          choice(q('Vì thước còn ướt', 'Because the ruler is still wet'), q('Thước khô mới làm được thí nghiệm này.', 'Only a dry ruler works for this test.'))
        ], q('Cọ xát để lại nhiễm điện trên thước nhựa.', 'Rubbing leaves charge on the plastic ruler.'), rubCard),
        question('p-cold', 'what-if', q('Đưa thước chưa cọ lại gần mẩu giấy thì chuyện gì xảy ra?', 'What happens if the un-rubbed ruler goes near the paper bits?'), [
          choice(q('Giấy nhảy lên dính vào mặt dưới thước', 'The paper jumps up and sticks under the ruler'), q('Muốn hút giấy, thước phải được cọ xát trước.', 'To lift paper the ruler must be rubbed first.')),
          choice(q('Giấy nằm im, không nhúc nhích', 'The paper stays flat and still'), q('Chưa nhiễm điện nên thước không hút giấy.', 'With no charge the ruler cannot pull the paper.'), true),
          choice(q('Giấy bị thước đẩy ra xa khỏi bàn', 'The ruler pushes the paper away across the table'), q('Thước chưa nhiễm điện thì không hút cũng không đẩy.', 'An uncharged ruler neither pulls nor pushes.'))
        ], q('Lần thử chưa cọ là để so sánh với lần đã cọ.', 'The un-rubbed try is there to compare with the rubbed one.'), coldCard),
        question('p-error', 'find-error', q('Hà nói: “Lúc nào thước nhựa cũng hút giấy.” Con sửa thế nào?', 'Ha says: “A plastic ruler always picks paper up.” How do you fix it?'), [
          choice(q('Phải cọ xát thước trước đã', 'The ruler has to be rubbed first'), q('Chỉ khi nhiễm điện, thước mới hút được giấy.', 'Only when charged can the ruler lift paper.'), true),
          choice(q('Thước nhựa không bao giờ hút giấy', 'A plastic ruler can never lift paper'), q('Cọ xát xong thì thước hút giấy rõ ràng.', 'After rubbing it clearly does lift paper.')),
          choice(q('Phải nhúng thước vào nước', 'The ruler must be dipped in water'), q('Nước làm nhiễm điện chạy mất, thí nghiệm hỏng.', 'Water carries the charge away and spoils the test.'))
        ], q('Nhiễm điện đến từ cọ xát, không có sẵn trong thước.', 'The charge comes from rubbing; it is not already in the ruler.')),
        question('p-dry', 'real-world', q('Vì sao thí nghiệm này dễ thành công vào trời khô hanh?', 'Why does this test work best on a dry day?'), [
          choice(q('Trời nóng làm thước mềm ra nên dính giấy', 'Hot weather softens the ruler so it holds paper'), q('Độ cứng của thước không đổi theo thời tiết.', 'How stiff the ruler is does not change with weather.')),
          choice(q('Trời khô giữ nhiễm điện trên thước', 'Dry air keeps the charge on the ruler'), q('Không khí ẩm kéo nhiễm điện đi mất nên giấy không nhảy.', 'Damp air carries the charge away, so the paper stays flat.'), true),
          choice(q('Trời lạnh làm mẩu giấy nhẹ hơn, dễ bay lên', 'Cold weather makes each paper bit lighter, so it lifts'), q('Giấy nặng nhẹ như nhau dù trời nóng hay lạnh.', 'Paper weighs the same whether it is cold or hot.'))
        ], q('Khô hanh giữ nhiễm điện, ẩm ướt làm mất nhiễm điện.', 'Dry air keeps a charge; damp air removes it.')),
        question('p-thunder', 'compute', q('Con đếm 6 giây giữa tia chớp và tiếng sấm. Mỗi 3 giây ứng với 1 km, vậy tia sét cách con bao nhiêu km?', 'You count 6 seconds between the flash and the bang. Every 3 seconds means 1 km. How far away is the lightning?'), [
          choice(q('2 km', '2 km'), q('6 : 3 = 2. Sét chỉ cách 2 km, rất gần: vào nhà ngay.', '6 ÷ 3 = 2. The lightning is only 2 km away, very close: go indoors now.'), true),
          choice(q('6 km', '6 km'), q('Con chia số giây cho 3, không giữ nguyên số giây.', 'Divide the seconds by 3; do not keep the seconds.')),
          choice(q('18 km', '18 km'), q('18 là 6 nhân 3, ở đây phải chia.', '18 comes from multiplying; here you divide.'))
        ], q('Tiếng sấm đi chậm hơn ánh sáng rất nhiều.', 'Thunder travels far slower than light.')),
        { id: 'p-storm', type: 'multi', kind: 'connect',
          figure: { svg: "<svg viewBox=\"0 0 400 333\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\"><rect x=\"14\" y=\"14\" width=\"372\" height=\"75\" rx=\"12\" fill=\"#eff6ff\" stroke=\"#2563eb\" stroke-width=\"2\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"200\" text-anchor=\"middle\" fill=\"#2563eb\" font-weight=\"700\" y=\"48\" font-size=\"22\">Thấy tia chớp</text><text class=\"en\" x=\"200\" text-anchor=\"middle\" fill=\"#2563eb\" font-weight=\"700\" y=\"71\" font-size=\"18\">See lightning</text></g><path d=\"M200,95 L200,123 M193,114 L200,123 L207,114\" fill=\"none\" stroke=\"#64748B\" stroke-width=\"3.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><rect x=\"14\" y=\"129\" width=\"372\" height=\"75\" rx=\"12\" fill=\"#f0fdfa\" stroke=\"#0f766e\" stroke-width=\"2\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"200\" text-anchor=\"middle\" fill=\"#0f766e\" font-weight=\"700\" y=\"163\" font-size=\"22\">Tránh cây, nước</text><text class=\"en\" x=\"200\" text-anchor=\"middle\" fill=\"#0f766e\" font-weight=\"700\" y=\"186\" font-size=\"18\">Avoid trees/water</text></g><path d=\"M200,210 L200,238 M193,229 L200,238 L207,229\" fill=\"none\" stroke=\"#64748B\" stroke-width=\"3.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><rect x=\"14\" y=\"244\" width=\"372\" height=\"75\" rx=\"12\" fill=\"#fffbeb\" stroke=\"#d97706\" stroke-width=\"2\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"200\" text-anchor=\"middle\" fill=\"#d97706\" font-weight=\"700\" y=\"278\" font-size=\"22\">Vào nhà ngay</text><text class=\"en\" x=\"200\" text-anchor=\"middle\" fill=\"#d97706\" font-weight=\"700\" y=\"301\" font-size=\"18\">Go indoors</text></g></svg>", alt: { vi: 'Sơ đồ an toàn khi có dông sét từ bài Không khí quanh ta.', en: 'Diagram of lightning safety linked to the Air around us lesson.' } },
          prompt: q('Bài Không khí quanh ta nói về mây và gió. Việc nào nên làm khi thấy tia chớp?', 'The Air around us lesson is about clouds and wind. What should you do when you see a flash?'),
          options: [
            choice(q('Đi vào trong nhà ngay', 'Go indoors straight away'), q('Trong nhà an toàn hơn ngoài trời có sét.', 'Indoors is safer than out in a storm.'), true),
            choice(q('Đứng trú mưa dưới cây cao', 'Shelter from the rain under a tall tree'), q('Cây cao dễ bị sét đánh trúng.', 'Tall trees get struck often.')),
            choice(q('Rời khỏi hồ bơi, bể nước', 'Leave the swimming pool and water tanks'), q('Đang ở dưới nước khi có sét rất nguy hiểm.', 'Being in water during a storm is very dangerous.'), true),
            choice(q('Cầm sào kim loại chạy ngoài đồng', 'Run outside holding a metal pole'), q('Kim loại dẫn điện rất tốt, đừng cầm khi có sét.', 'Metal conducts electricity well; never carry it in a storm.'))
          ],
          explain: q('Vào nhà, tránh cây cao, tránh kim loại và chỗ ướt.', 'Go indoors, away from tall trees, metal and wet places.') }
      ] },
      apply: {
        intro: q('Con dùng hiểu biết về nhiễm điện để giải thích những chuyện quanh con.', 'Use what you know about charge to explain things around you.'),
        figure: picture(apartCard),
        questions: [
          question('a-fan', 'what-if', q('Cánh quạt nhựa quay lâu ngày bám nhiều bụi hơn vì sao?', 'Why does a plastic fan blade gather dust after a long run?'), [
            choice(q('Vì quạt quay mạnh thổi bụi bay ra xa hết', 'Because the fast spinning fan blows all the dust away'), q('Bụi bị giữ trên cánh quạt chứ không bị đẩy hết.', 'Dust sticks to the blade instead of all being blown off.')),
            choice(q('Vì cánh quạt cọ không khí nên nhiễm điện', 'Because the blade rubs the air and gets charged'), q('Chuyển động trong không khí là cọ xát với không khí.', 'Moving through air is rubbing against air.'), true),
            choice(q('Vì nhựa dính nên bụi bám lại trên cánh', 'Because plastic is sticky, so dust clings to the blade'), q('Nhựa không dính; chính nhiễm điện giữ bụi.', 'Plastic is not sticky; the charge holds the dust.'))
          ], q('Cọ với không khí cũng tạo nhiễm điện.', 'Rubbing against air also leaves a charge.')),
          question('a-sock', 'real-world', q('Trời khô, cởi tất len con nghe lách tách và thấy tia lửa nhỏ. Vì sao?', 'On a dry day your wool socks crackle and show tiny sparks as you take them off. Why?'), [
            choice(q('Tất cọ xát với quần áo nên nhiễm điện', 'The socks rub against clothes and become charged'), q('Tia lửa nhỏ là nhiễm điện nhảy sang tay con.', 'The little sparks are charge jumping to your hand.'), true),
            choice(q('Sàn nhà nóng làm đôi tất phát sáng lên', 'A warm floor makes the pair of socks glow'), q('Vải không tự phát sáng vì nóng.', 'Cloth does not glow from warmth.')),
            choice(q('Tất rộng nên hai lớp vải cọ vào nhau kêu to', 'Loose socks have two cloth layers rubbing noisily'), q('Tiếng lách tách đến từ nhiễm điện, không từ size tất.', 'The crackle comes from charge, not from the size.'))
          ], q('Cọ xát lúc cởi đồ cũng là nhiễm điện.', 'Rubbing while undressing is charging too.')),
          question('a-more', 'predict', q('Con cọ thước 4 lần thay vì 3 lần. Điều gì dễ xảy ra hơn?', 'You rub the ruler 4 times instead of 3. What is more likely now?'), [
            choice(q('Nhiều mẩu giấy nhảy lên hơn', 'More paper bits jump up'), q('Cọ 3 lần hút 1 mẩu, cọ 4 lần hút 2 mẩu.', 'Three rubs lift 1 bit, four rubs lift 2 bits.'), true),
            choice(q('Thước mất hết nhiễm điện', 'The ruler loses all its charge'), q('Cọ thêm thì nhiễm điện thêm, không mất đi.', 'More rubbing adds charge; it does not remove it.')),
            choice(q('Giấy vẫn nằm im như chưa cọ', 'The paper stays flat as before'), q('Đã quá 3 lần cọ thì thước đã đủ hút giấy.', 'Past 3 rubs the ruler already lifts paper.'))
          ], q('Cọ càng nhiều lần, hút được càng nhiều giấy.', 'The more rubs, the more paper it lifts.'), rubCard),
          /* Added 12/12/2026 (Tự soạn; CẦN KIỂM SGK: TN&XH 3 (CT 2018) không có bài nhiễm điện, chưa rõ bài tương ứng; words and picture our own) */
          Object.assign(question('s3-sc-apply-balloon-wall', 'real-world', q('Con muốn quả bóng bay dính nhẹ lên bức tường khô mà không dùng băng dính. Con làm cách nào?',
            'You want a balloon to stick lightly to a dry wall without tape. What should you do?'), [
            choice(q('Cọ bóng bay vào khăn len khô rồi áp tường', 'Rub it on dry wool then touch the wall'), q('Đúng! Cọ xát vào khăn len khô làm bóng nhiễm điện nhẹ, giúp bóng hút dính lên tường khô.', 'Right! Rubbing on dry wool gives the balloon a mild charge so it sticks to the dry wall.'), true),
            choice(q('Nhúng ướt quả bóng bay rồi ấn vào tường', 'Wet the balloon then press it on the wall'), q('Bóng ướt thì nhiễm điện chạy mất, nên bóng không dính tường.', 'On a wet balloon, the charge slips away, so the balloon will not stick to the wall.')),
            choice(q('Chỉ cầm yên quả bóng bay rồi thả sát tường', 'Hold the balloon still and let go by the wall'), q('Chưa cọ xát thì bóng bay không nhiễm điện nên sẽ rơi xuống sàn ngay.', 'Without rubbing, the balloon is not charged, so it falls right down.'))
          ], q('Cọ quả bóng bay vào khăn len khô làm bóng nhiễm điện, giúp bóng hút dính nhẹ lên bức tường khô. Nhờ người lớn thổi bóng giúp.',
            'Rubbing a balloon on dry wool charges it, letting it stick lightly to a dry wall. Ask an adult to help blow up the balloon.')),
            { figure: { svg: figBalloonWall, alt: q('Quả bóng bay bên trái hướng mũi tên kèm dấu hỏi về phía bức tường khô bên phải.',
              'A balloon on the left with a question-mark arrow pointing toward a dry wall on the right.') } })
        ],
        mission: q('Làm cùng bố mẹ: xé giấy thành mẩu nhỏ bằng tay, cọ một chiếc thước nhựa khô vào áo len, rồi đưa lại gần mẩu giấy. Làm trong nhà, không lại gần ổ điện.', 'Do this with a parent: tear paper into tiny bits by hand, rub a dry plastic ruler on a wool jumper, then bring it near the bits. Stay indoors and away from power sockets.')
      },
      review: { cards: [
        review('rub', q('Cọ xát làm gì cho thước nhựa?', 'What does rubbing do to a plastic ruler?'), q('Làm thước nhiễm điện, nên hút được vật nhẹ như mẩu giấy.', 'It leaves the ruler charged, so it picks up light things like paper bits.')),
        review('cold', q('Thước chưa cọ có hút giấy không?', 'Does an un-rubbed ruler lift paper?'), q('Không. Phải cọ xát trước đã.', 'No. It has to be rubbed first.')),
        review('more', q('Cọ nhiều lần hơn thì sao?', 'What if you rub more times?'), q('Thước nhiễm điện nhiều hơn, hút được nhiều mẩu giấy hơn.', 'More charge, so more paper bits jump up.')),
        review('hair', q('Vì sao tóc dựng và xoè ra khi chải?', 'Why does hair stand up and spread when combed?'), q('Các sợi tóc cùng nhiễm điện nên tránh nhau.', 'The strands share the same charge and push each other away.')),
        review('light', q('Tia chớp đến từ đâu?', 'Where does a lightning flash come from?'), q('Từ tích điện rất lớn trong mây nhảy xuống đất.', 'From a huge charge in the cloud jumping to the ground.')),
        review('thunder', q('Tiếng sấm là gì?', 'What is thunder?'), q('Tiếng không khí nổ quanh đường đi của tia chớp.', 'The sound of air bursting along the path of the flash.'))
      ] }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
/* TODO: đối chiếu SGK TN&XH lớp 3 (không có trong máy) */
/* <hinh-tro-choi> Sinh tự động bởi tools/hinh-tro-choi.js từ đề xuất hình lớp 3, lớp 7 đã soát. Đừng sửa tay. */
(function (root) { root.KL.extendLesson("s3-static", {
 "figures": {
  "p-error": {
   "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"16\" fill=\"#fff1f2\"/><rect x=\"24\" y=\"14\" width=\"352\" height=\"66\" rx=\"12\" fill=\"#fff\" stroke=\"#dc2626\" stroke-width=\"2.2\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"200\" y=\"42\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#1e293b\">Lúc nào cũng hút?</text><text class=\"en\" x=\"200\" y=\"66\" text-anchor=\"middle\" font-size=\"17\" fill=\"#1e293b\">Always attracts?</text></g><rect x=\"108\" y=\"108\" width=\"184\" height=\"22\" rx=\"4\" fill=\"#60a5fa\" stroke=\"#2563eb\" stroke-width=\"2.5\"/><rect x=\"132\" y=\"168\" width=\"20\" height=\"12\" fill=\"#fff\" stroke=\"#475569\" stroke-width=\"1.8\"/><rect x=\"190\" y=\"172\" width=\"18\" height=\"12\" fill=\"#fff\" stroke=\"#475569\" stroke-width=\"1.8\"/><rect x=\"246\" y=\"166\" width=\"22\" height=\"12\" fill=\"#fff\" stroke=\"#475569\" stroke-width=\"1.8\"/></svg>",
   "alt": {
    "vi": "Thước nhựa chưa cọ xát đưa gần mẩu giấy vụn vẫn nằm im.",
    "en": "Unrubbed plastic ruler held near paper bits staying still, Ha asking if it always attracts."
   }
  },
  "p-thunder": {
   "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"16\" fill=\"#eff6ff\"/><g transform=\"translate(88,54) scale(0.95)\"><path d=\"M-32,8 A14,14 0 0,1 -26,-16 A18,18 0 0,1 8,-20 A16,16 0 0,1 32,-4 A12,12 0 0,1 26,12 L-28,12 Z\" fill=\"#475569\" stroke=\"#1e293b\" stroke-width=\"2.2\"/><polygon points=\"2,10 -10,32 0,32 -8,52 16,24 5,24 14,10\" fill=\"#facc15\" stroke=\"#d97706\" stroke-width=\"1.8\"/></g><circle cx=\"312\" cy=\"58\" r=\"20\" fill=\"#fde68a\" stroke=\"#1e293b\" stroke-width=\"2\"/><circle cx=\"305.6\" cy=\"56\" r=\"2.2\" fill=\"#1e293b\"/><circle cx=\"318.4\" cy=\"56\" r=\"2.2\" fill=\"#1e293b\"/><path d=\"M307,63 Q312,68 317,63\" fill=\"none\" stroke=\"#1e293b\" stroke-width=\"2\" stroke-linecap=\"round\"/><path d=\"M294,92 Q312,76 330,92 Z\" fill=\"#2563eb\" stroke=\"#1e293b\" stroke-width=\"2\"/><rect x=\"130\" y=\"106\" width=\"140\" height=\"42\" rx=\"8\" fill=\"#fff\" stroke=\"#2563eb\" stroke-width=\"2.5\"/><text x=\"200\" y=\"135\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#1d4ed8\">6 s</text><g class=\"bi-svg\"><text class=\"vi\" x=\"200\" y=\"180\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#ea580c\">Mỗi 3 s = 1 km → ? km</text><text class=\"en\" x=\"200\" y=\"204\" text-anchor=\"middle\" font-size=\"17\" fill=\"#ea580c\">Every 3 s = 1 km → ? km</text></g></svg>",
   "alt": {
    "vi": "Đám mây dông loé tia chớp ở xa và bạn nhỏ bấm giờ 6 giây.",
    "en": "Distant storm cloud with lightning and child timing 6 seconds, labeled Every 3 s = 1 km -> ? km."
   }
  },
  "a-fan": {
   "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"16\" fill=\"#fefce8\"/><circle cx=\"200\" cy=\"86\" r=\"64\" fill=\"#fff\" stroke=\"#2563eb\" stroke-width=\"3\"/><ellipse cx=\"200\" cy=\"48\" rx=\"15\" ry=\"26\" fill=\"#60a5fa\"/><ellipse cx=\"166\" cy=\"106\" rx=\"26\" ry=\"15\" fill=\"#60a5fa\"/><ellipse cx=\"234\" cy=\"106\" rx=\"26\" ry=\"15\" fill=\"#60a5fa\"/><circle cx=\"200\" cy=\"86\" r=\"13\" fill=\"#1d4ed8\"/><circle cx=\"188\" cy=\"28\" r=\"3.5\" fill=\"#475569\"/><circle cx=\"212\" cy=\"32\" r=\"3.5\" fill=\"#475569\"/><circle cx=\"250\" cy=\"102\" r=\"3.5\" fill=\"#475569\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"200\" y=\"182\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#ea580c\">Vì sao cánh quạt bám bụi?</text><text class=\"en\" x=\"200\" y=\"206\" text-anchor=\"middle\" font-size=\"16\" fill=\"#ea580c\">Why does dust stick to blades?</text></g></svg>",
   "alt": {
    "vi": "Quạt điện cánh nhựa đang quay nhanh có nhiều hạt bụi bám vào mép cánh kèm dấu hỏi.",
    "en": "Spinning plastic electric fan with dust particles clinging to blade edges and a question mark."
   }
  }
 },
 "prompts": {
  "p-error": "Hà nói lúc nào thước nhựa cũng hút được giấy. Con sửa lại thế nào?"
 },
 "optionPics": {
  "p-thunder": [
   {
    "svg": "<svg viewBox=\"0 0 200 140\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"200\" height=\"140\" rx=\"16\" fill=\"#f8fafc\"/><rect x=\"32\" y=\"34\" width=\"136\" height=\"72\" rx=\"12\" fill=\"#fff\" stroke=\"#64748b\" stroke-width=\"3\"/><text x=\"100\" y=\"82\" text-anchor=\"middle\" font-size=\"34\" font-weight=\"700\" fill=\"#1e293b\">2 km</text></svg>",
    "alt": {
     "vi": "Biển khoảng cách ghi lớn 2 km.",
     "en": "Distance sign displaying 2 km."
    }
   },
   {
    "svg": "<svg viewBox=\"0 0 200 140\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"200\" height=\"140\" rx=\"16\" fill=\"#f8fafc\"/><rect x=\"32\" y=\"34\" width=\"136\" height=\"72\" rx=\"12\" fill=\"#fff\" stroke=\"#64748b\" stroke-width=\"3\"/><text x=\"100\" y=\"82\" text-anchor=\"middle\" font-size=\"34\" font-weight=\"700\" fill=\"#1e293b\">6 km</text></svg>",
    "alt": {
     "vi": "Biển khoảng cách ghi lớn 6 km.",
     "en": "Distance sign displaying 6 km."
    }
   },
   {
    "svg": "<svg viewBox=\"0 0 200 140\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"200\" height=\"140\" rx=\"16\" fill=\"#f8fafc\"/><rect x=\"32\" y=\"34\" width=\"136\" height=\"72\" rx=\"12\" fill=\"#fff\" stroke=\"#64748b\" stroke-width=\"3\"/><text x=\"100\" y=\"82\" text-anchor=\"middle\" font-size=\"34\" font-weight=\"700\" fill=\"#1e293b\">18 km</text></svg>",
    "alt": {
     "vi": "Biển khoảng cách ghi lớn 18 km.",
     "en": "Distance sign displaying 18 km."
    }
   }
  ]
 },
 "cards": {
  "rub": {
   "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"16\" fill=\"#f8fafc\"/><polygon points=\"44,86 144,86 158,112 142,120 136,108 136,144 52,144 52,108 46,120 30,112\" fill=\"#fda4af\" stroke=\"#be123c\" stroke-width=\"2\"/><path d=\"M60,100 L68,108 L76,100 L84,108 L92,100 L100,108 L108,100 L116,108 L124,100 M60,118 L68,126 L76,118 L84,126 L92,118 L100,126 L108,118 L116,126 L124,118\" fill=\"none\" stroke=\"#e11d48\" stroke-width=\"1.5\"/><rect x=\"48\" y=\"68\" width=\"96\" height=\"14\" rx=\"3\" fill=\"#60a5fa\" stroke=\"#1d4ed8\" stroke-width=\"2\"/><ellipse cx=\"100\" cy=\"64\" rx=\"18\" ry=\"10\" fill=\"#fde68a\" stroke=\"#92400e\" stroke-width=\"1.8\"/><line x1=\"176\" y1=\"96\" x2=\"210\" y2=\"96\" stroke=\"#64748b\" stroke-width=\"3\"/><polygon points=\"218,96 208,90 208,102\" fill=\"#64748b\"/><rect x=\"234\" y=\"64\" width=\"136\" height=\"16\" rx=\"3\" fill=\"#60a5fa\" stroke=\"#1d4ed8\" stroke-width=\"2\"/><rect x=\"256\" y=\"88\" width=\"18\" height=\"10\" transform=\"rotate(-12 256 88)\" fill=\"#ffffff\" stroke=\"#475569\" stroke-width=\"1.8\"/><rect x=\"296\" y=\"86\" width=\"18\" height=\"10\" transform=\"rotate(8 296 86)\" fill=\"#ffffff\" stroke=\"#475569\" stroke-width=\"1.8\"/><rect x=\"334\" y=\"90\" width=\"18\" height=\"10\" transform=\"rotate(-8 334 90)\" fill=\"#ffffff\" stroke=\"#475569\" stroke-width=\"1.8\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"200\" y=\"178\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#1e293b\">Cọ xát làm vật hút mẩu giấy nhỏ</text><text class=\"en\" x=\"200\" y=\"197\" text-anchor=\"middle\" font-size=\"15\" fill=\"#1e293b\">Rubbing makes objects attract paper bits</text></g></svg>",
   "alt": {
    "vi": "Thước nhựa đã cọ áo len đưa gần làm mẩu giấy bay lên dính.",
    "en": "Rubbed plastic ruler attracting paper bits upward, labeled Rub -> Static -> Attracts light bits."
   }
  },
  "cold": {
   "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"16\" fill=\"#f8fafc\"/><rect x=\"16\" y=\"16\" width=\"174\" height=\"128\" rx=\"12\" fill=\"#fff\" stroke=\"#475569\" stroke-width=\"2\"/><rect x=\"44\" y=\"46\" width=\"118\" height=\"18\" rx=\"4\" fill=\"#cbd5e1\" stroke=\"#1e293b\" stroke-width=\"2\"/><rect x=\"76\" y=\"108\" width=\"18\" height=\"10\" fill=\"#fff\" stroke=\"#1e293b\" stroke-width=\"1.5\"/><rect x=\"108\" y=\"108\" width=\"18\" height=\"10\" fill=\"#fff\" stroke=\"#1e293b\" stroke-width=\"1.5\"/><rect x=\"210\" y=\"16\" width=\"174\" height=\"128\" rx=\"12\" fill=\"#fff\" stroke=\"#2563eb\" stroke-width=\"2\"/><rect x=\"238\" y=\"46\" width=\"118\" height=\"18\" rx=\"4\" fill=\"#60a5fa\" stroke=\"#2563eb\" stroke-width=\"2\"/><rect x=\"268\" y=\"66\" width=\"18\" height=\"10\" fill=\"#fff\" stroke=\"#1e293b\" stroke-width=\"1.5\"/><rect x=\"302\" y=\"66\" width=\"18\" height=\"10\" fill=\"#fff\" stroke=\"#1e293b\" stroke-width=\"1.5\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"200\" y=\"178\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#1e293b\">Chưa cọ: im · Đã cọ: hút</text><text class=\"en\" x=\"200\" y=\"204\" text-anchor=\"middle\" font-size=\"16\" fill=\"#1e293b\">Unrubbed: still · Rubbed: attracts</text></g></svg>",
   "alt": {
    "vi": "Chia đôi: trái thước chưa cọ giấy nằm im, phải thước đã cọ giấy bay lên dính.",
    "en": "Split panel: left unrubbed ruler leaves paper still; right rubbed ruler lifts paper bits."
   }
  },
  "hair": {
   "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"16\" fill=\"#f8fafc\"/><circle cx=\"200\" cy=\"96\" r=\"26\" fill=\"#fde68a\" stroke=\"#1e293b\" stroke-width=\"2\"/><circle cx=\"191.68\" cy=\"94\" r=\"2.2\" fill=\"#1e293b\"/><circle cx=\"208.32\" cy=\"94\" r=\"2.2\" fill=\"#1e293b\"/><path d=\"M195,101 Q200,106 205,101\" fill=\"none\" stroke=\"#1e293b\" stroke-width=\"2\" stroke-linecap=\"round\"/><path d=\"M176.6,136 Q200,120 223.4,136 Z\" fill=\"#ea580c\" stroke=\"#1e293b\" stroke-width=\"2\"/><path d=\"M180,74 L154,44 M192,70 L182,36 M208,70 L218,36 M220,74 L246,44\" stroke=\"#1e293b\" stroke-width=\"3.5\" stroke-linecap=\"round\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"200\" y=\"182\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#1e293b\">Cùng nhiễm điện → Đẩy nhau</text><text class=\"en\" x=\"200\" y=\"203\" text-anchor=\"middle\" font-size=\"18\" fill=\"#1e293b\">Same charge → Repel</text></g></svg>",
   "alt": {
    "vi": "Bạn nhỏ chải tóc bằng lược nhựa ngày hanh khô, các sợi tóc dựng xoè ra đẩy nhau.",
    "en": "Child combing hair on a dry day with hair strands standing up and repelling each other."
   }
  },
  "light": {
   "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"16\" fill=\"#f8fafc\"/><g transform=\"translate(200,62) scale(1.35)\"><path d=\"M-32,8 A14,14 0 0,1 -26,-16 A18,18 0 0,1 8,-20 A16,16 0 0,1 32,-4 A12,12 0 0,1 26,12 L-28,12 Z\" fill=\"#475569\" stroke=\"#1e293b\" stroke-width=\"2.2\"/><polygon points=\"2,10 -10,32 0,32 -8,52 16,24 5,24 14,10\" fill=\"#facc15\" stroke=\"#94a3b8\" stroke-width=\"1.8\"/></g><g class=\"bi-svg\"><text class=\"vi\" x=\"200\" y=\"182\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#1e293b\">Tia chớp: phóng điện mạnh</text><text class=\"en\" x=\"200\" y=\"203\" text-anchor=\"middle\" font-size=\"18\" fill=\"#1e293b\">Lightning: big electric spark</text></g></svg>",
   "alt": {
    "vi": "Đám mây dông đen phóng tia chớp sáng ngoằn ngoèo xuống đất ghi Tia chớp phóng điện mạnh.",
    "en": "Dark storm cloud firing a bright zigzag lightning bolt labeled Lightning strong discharge."
   }
  },
  "thunder": {
   "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"16\" fill=\"#f8fafc\"/><polygon points=\"204,26 184,78 202,78 192,130 226,68 206,68\" fill=\"#facc15\" stroke=\"#94a3b8\" stroke-width=\"2\"/><circle cx=\"204\" cy=\"78\" r=\"40\" fill=\"none\" stroke=\"#94a3b8\" stroke-width=\"2.5\" stroke-dasharray=\"6,5\"/><circle cx=\"204\" cy=\"78\" r=\"58\" fill=\"none\" stroke=\"#94a3b8\" stroke-width=\"2\" stroke-dasharray=\"6,5\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"200\" y=\"182\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#1e293b\">Sấm: tiếng không khí nổ</text><text class=\"en\" x=\"200\" y=\"203\" text-anchor=\"middle\" font-size=\"18\" fill=\"#1e293b\">Thunder: booming air sound</text></g></svg>",
   "alt": {
    "vi": "Tia chớp sáng loé kèm sóng âm tròn toả ra ghi Sấm tiếng không khí nổ.",
    "en": "Lightning bolt with expanding sound wave rings labeled Thunder air boom sound."
   }
  }
 },
 "games": [
  {
   "step": "practice",
   "replace": null,
   "q": {
    "id": "p-storm-sort",
    "type": "classify",
    "kind": "explain",
    "prompt": {
     "vi": "Khi ngoài trời có sấm sét, xếp mỗi chỗ trú vào đúng nhóm: an toàn hay nguy hiểm.",
     "en": "During a thunderstorm, sort each shelter choice into safe or dangerous."
    },
    "explain": {
     "vi": "Khi có dông sét, vào nhà kín hoặc xe kín ngay; tuyệt đối tránh cây to, bãi trống và mặt nước.",
     "en": "Go inside a building or closed car in a storm; stay away from tall trees, open fields, and water."
    },
    "buckets": [
     {
      "id": "b1",
      "label": {
       "vi": "An toàn",
       "en": "Safe"
      }
     },
     {
      "id": "b2",
      "label": {
       "vi": "Nguy hiểm",
       "en": "Dangerous"
      }
     }
    ],
    "items": [
     {
      "text": {
       "vi": "Vào nhà đóng cửa",
       "en": "Stay inside house"
      },
      "svg": "<svg viewBox=\"0 0 200 140\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"200\" height=\"140\" rx=\"16\" fill=\"#f8fafc\"/><path d=\"M52,32 C42,32 38,22 48,18 C52,10 68,10 74,18 C84,18 86,32 74,32 Z\" fill=\"#94a3b8\" stroke=\"#475569\" stroke-width=\"1.8\"/><line x1=\"54\" y1=\"36\" x2=\"50\" y2=\"44\" stroke=\"#64748b\" stroke-width=\"2\"/><line x1=\"68\" y1=\"36\" x2=\"64\" y2=\"44\" stroke=\"#64748b\" stroke-width=\"2\"/><polygon points=\"154,14 144,32 154,32 148,48 166,26 156,26\" fill=\"#facc15\" stroke=\"#ca8a04\" stroke-width=\"1.4\"/><polygon points=\"54,68 100,38 146,68\" fill=\"#cbd5e1\" stroke=\"#475569\" stroke-width=\"2\"/><rect x=\"64\" y=\"68\" width=\"72\" height=\"44\" fill=\"#ffffff\" stroke=\"#475569\" stroke-width=\"2\"/><rect x=\"90\" y=\"84\" width=\"20\" height=\"28\" fill=\"#e2e8f0\" stroke=\"#475569\" stroke-width=\"1.8\"/></svg>",
      "alt": {
       "vi": "Ngôi nhà kín cửa khi ngoài trời mưa sấm.",
       "en": "A closed sturdy house during a thunderstorm."
      },
      "bucket": "b1",
      "feedback": {
       "vi": "Ở trong nhà kín, tránh xa cửa sổ và đồ điện là nơi trú sấm sét an toàn.",
       "en": "Staying inside a closed house away from windows and plugs is safe."
      }
     },
     {
      "text": {
       "vi": "Đứng dưới cây to",
       "en": "Stand under big tree"
      },
      "svg": "<svg viewBox=\"0 0 200 140\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"200\" height=\"140\" rx=\"16\" fill=\"#f8fafc\"/><path d=\"M52,32 C42,32 38,22 48,18 C52,10 68,10 74,18 C84,18 86,32 74,32 Z\" fill=\"#94a3b8\" stroke=\"#475569\" stroke-width=\"1.8\"/><line x1=\"54\" y1=\"36\" x2=\"50\" y2=\"44\" stroke=\"#64748b\" stroke-width=\"2\"/><line x1=\"68\" y1=\"36\" x2=\"64\" y2=\"44\" stroke=\"#64748b\" stroke-width=\"2\"/><polygon points=\"154,16 144,34 154,34 148,50 166,28 156,28\" fill=\"#facc15\" stroke=\"#ca8a04\" stroke-width=\"1.4\"/><circle cx=\"116\" cy=\"58\" r=\"24\" fill=\"#4ade80\" stroke=\"#15803d\" stroke-width=\"2\"/><rect x=\"110\" y=\"80\" width=\"12\" height=\"32\" fill=\"#78350f\"/><circle cx=\"94\" cy=\"86\" r=\"8\" fill=\"#fde68a\" stroke=\"#475569\" stroke-width=\"1.5\"/><rect x=\"88\" y=\"94\" width=\"12\" height=\"18\" rx=\"4\" fill=\"#60a5fa\"/></svg>",
      "alt": {
       "vi": "Một gốc cây lớn đứng lẻ loi ngoài đồng lúc có chớp.",
       "en": "A lone tall tree in an open field during lightning."
      },
      "bucket": "b2",
      "feedback": {
       "vi": "Cây cao đứng một mình rất dễ bị sét đánh trúng nên cực kỳ nguy hiểm.",
       "en": "Tall lone trees attract lightning easily and are very dangerous."
      }
     },
     {
      "text": {
       "vi": "Bơi ở hồ rộng",
       "en": "Swim in open lake"
      },
      "svg": "<svg viewBox=\"0 0 200 140\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"200\" height=\"140\" rx=\"16\" fill=\"#f8fafc\"/><path d=\"M52,32 C42,32 38,22 48,18 C52,10 68,10 74,18 C84,18 86,32 74,32 Z\" fill=\"#94a3b8\" stroke=\"#475569\" stroke-width=\"1.8\"/><polygon points=\"134,16 124,34 134,34 128,50 146,28 136,28\" fill=\"#facc15\" stroke=\"#ca8a04\" stroke-width=\"1.4\"/><rect x=\"14\" y=\"76\" width=\"172\" height=\"46\" rx=\"8\" fill=\"#7dd3fc\" stroke=\"#0284c7\" stroke-width=\"2\"/><path d=\"M22,96 Q44,88 66,96 Q88,104 110,96 Q132,88 154,96 Q168,102 178,96\" fill=\"none\" stroke=\"#0369a1\" stroke-width=\"2\"/><circle cx=\"96\" cy=\"70\" r=\"11\" fill=\"#fde68a\" stroke=\"#475569\" stroke-width=\"1.8\"/><path d=\"M74,80 Q84,68 90,78 M102,78 Q112,68 122,80\" fill=\"none\" stroke=\"#475569\" stroke-width=\"3.2\" stroke-linecap=\"round\"/></svg>",
      "alt": {
       "vi": "Mặt hồ nước rộng ngoài trời dưới mây dông đen.",
       "en": "Wide open lake under dark storm clouds."
      },
      "bucket": "b2",
      "feedback": {
       "vi": "Nước dẫn điện tốt nên bơi hay đứng gần mặt nước lúc có dông rất nguy hiểm.",
       "en": "Water conducts electricity, making lakes very dangerous in a storm."
      }
     },
     {
      "text": {
       "vi": "Ngồi trong xe kín",
       "en": "Stay in closed car"
      },
      "svg": "<svg viewBox=\"0 0 200 140\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"200\" height=\"140\" rx=\"16\" fill=\"#f8fafc\"/><path d=\"M52,32 C42,32 38,22 48,18 C52,10 68,10 74,18 C84,18 86,32 74,32 Z\" fill=\"#94a3b8\" stroke=\"#475569\" stroke-width=\"1.8\"/><line x1=\"54\" y1=\"36\" x2=\"50\" y2=\"44\" stroke=\"#64748b\" stroke-width=\"2\"/><line x1=\"68\" y1=\"36\" x2=\"64\" y2=\"44\" stroke=\"#64748b\" stroke-width=\"2\"/><polygon points=\"154,14 144,32 154,32 148,48 166,26 156,26\" fill=\"#facc15\" stroke=\"#ca8a04\" stroke-width=\"1.4\"/><path d=\"M46,80 L62,54 L138,54 L154,80 Z\" fill=\"#93c5fd\" stroke=\"#1e293b\" stroke-width=\"2\"/><rect x=\"30\" y=\"78\" width=\"140\" height=\"28\" rx=\"7\" fill=\"#60a5fa\" stroke=\"#1e293b\" stroke-width=\"2\"/><polygon points=\"66,58 98,58 98,76 54,76\" fill=\"#e0f2fe\" stroke=\"#1e293b\" stroke-width=\"1.8\"/><polygon points=\"104,58 134,58 146,76 104,76\" fill=\"#e0f2fe\" stroke=\"#1e293b\" stroke-width=\"1.8\"/><circle cx=\"62\" cy=\"108\" r=\"13\" fill=\"#334155\" stroke=\"#1e293b\" stroke-width=\"2\"/><circle cx=\"62\" cy=\"108\" r=\"5\" fill=\"#cbd5e1\"/><circle cx=\"138\" cy=\"108\" r=\"13\" fill=\"#334155\" stroke=\"#1e293b\" stroke-width=\"2\"/><circle cx=\"138\" cy=\"108\" r=\"5\" fill=\"#cbd5e1\"/></svg>",
      "alt": {
       "vi": "Chiếc ô tô đóng kín cửa kính trên đường mưa.",
       "en": "A car with closed windows on a rainy road."
      },
      "bucket": "b1",
      "feedback": {
       "vi": "Xe ô tô mui kim loại đóng kín cửa là nơi trú tạm an toàn khi gặp dông.",
       "en": "A closed metal-roof car protects you safely during a thunderstorm."
      }
     }
    ]
   }
  },
  {
   "step": "practice",
   "replace": null,
   "q": {
    "id": "p-static-order",
    "type": "order",
    "kind": "connect",
    "prompt": {
     "vi": "Xếp bốn bước làm thí nghiệm thước nhựa hút giấy vụn theo đúng thứ tự.",
     "en": "Order the four steps to make a plastic ruler pick up paper bits."
    },
    "explain": {
     "vi": "Xé giấy nhỏ → cọ thước vào len cho nhiễm điện → đưa gần giấy → giấy bị hút bật lên.",
     "en": "Tear tiny paper -> rub ruler on wool -> hold near paper -> paper jumps up."
    },
    "items": [
     {
      "text": {
       "vi": "Xé giấy thật nhỏ",
       "en": "Tear tiny paper bits"
      },
      "svg": "<svg viewBox=\"0 0 200 140\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"200\" height=\"140\" rx=\"16\" fill=\"#f8fafc\"/><line x1=\"20\" y1=\"104\" x2=\"180\" y2=\"104\" stroke=\"#92400e\" stroke-width=\"4\"/><rect x=\"44\" y=\"88\" width=\"22\" height=\"12\" fill=\"#fff\" stroke=\"#1e293b\" stroke-width=\"2\"/><rect x=\"88\" y=\"88\" width=\"22\" height=\"12\" fill=\"#fff\" stroke=\"#1e293b\" stroke-width=\"2\"/><rect x=\"132\" y=\"88\" width=\"22\" height=\"12\" fill=\"#fff\" stroke=\"#1e293b\" stroke-width=\"2\"/></svg>",
      "alt": {
       "vi": "Vài mẩu giấy vụn nhỏ rải trên mặt bàn.",
       "en": "Small torn paper bits scattered on a table."
      }
     },
     {
      "text": {
       "vi": "Cọ thước lên len",
       "en": "Rub ruler on wool"
      },
      "svg": "<svg viewBox=\"0 0 200 140\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"200\" height=\"140\" rx=\"16\" fill=\"#f8fafc\"/><polygon points=\"50,62 150,62 164,88 148,96 142,84 142,118 58,118 58,84 52,96 36,88\" fill=\"#fda4af\" stroke=\"#be123c\" stroke-width=\"2\"/><path d=\"M68,76 L76,84 L84,76 L92,84 L100,76 L108,84 L116,76 L124,84 L132,76 M68,94 L76,102 L84,94 L92,102 L100,94 L108,102 L116,94 L124,102 L132,94\" fill=\"none\" stroke=\"#e11d48\" stroke-width=\"1.5\"/><rect x=\"46\" y=\"46\" width=\"108\" height=\"14\" rx=\"3\" fill=\"#60a5fa\" stroke=\"#1d4ed8\" stroke-width=\"2\"/><path d=\"M90,46 L90,34 C90,28 96,28 96,34 L96,42 L99,32 C99,26 105,26 105,32 L105,42 L108,33 C108,27 114,27 114,33 L114,42 L117,36 C117,31 122,31 122,36 L122,48 L90,48 Z\" fill=\"#fde68a\" stroke=\"#92400e\" stroke-width=\"1.8\"/><path d=\"M64,20 L136,20\" stroke=\"#64748b\" stroke-width=\"2.5\"/><polygon points=\"58,20 66,16 66,24\" fill=\"#64748b\"/><polygon points=\"142,20 134,16 134,24\" fill=\"#64748b\"/></svg>",
      "alt": {
       "vi": "Bàn tay cọ nhanh chiếc thước nhựa lên áo len.",
       "en": "Rubbing a plastic ruler briskly on a wool sweater."
      }
     },
     {
      "text": {
       "vi": "Đưa thước gần giấy",
       "en": "Hold ruler near bits"
      },
      "svg": "<svg viewBox=\"0 0 200 140\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"200\" height=\"140\" rx=\"16\" fill=\"#f8fafc\"/><rect x=\"38\" y=\"42\" width=\"124\" height=\"18\" rx=\"4\" fill=\"#60a5fa\" stroke=\"#94a3b8\" stroke-width=\"2\"/><line x1=\"100\" y1=\"64\" x2=\"100\" y2=\"80\" stroke=\"#94a3b8\" stroke-width=\"3\"/><polygon points=\"100,88 96.4,80 103.6,80\" fill=\"#16a34a\"/><rect x=\"58\" y=\"96\" width=\"20\" height=\"10\" fill=\"#fff\" stroke=\"#1e293b\" stroke-width=\"1.8\"/><rect x=\"118\" y=\"96\" width=\"20\" height=\"10\" fill=\"#fff\" stroke=\"#1e293b\" stroke-width=\"1.8\"/></svg>",
      "alt": {
       "vi": "Thước nhựa đưa sát phía trên các mẩu giấy.",
       "en": "Holding the rubbed plastic ruler close above paper bits."
      }
     },
     {
      "text": {
       "vi": "Giấy bay lên dính",
       "en": "Paper jumps up"
      },
      "svg": "<svg viewBox=\"0 0 200 140\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"200\" height=\"140\" rx=\"16\" fill=\"#f8fafc\"/><rect x=\"38\" y=\"46\" width=\"124\" height=\"18\" rx=\"4\" fill=\"#60a5fa\" stroke=\"#94a3b8\" stroke-width=\"2\"/><rect x=\"58\" y=\"66\" width=\"20\" height=\"10\" fill=\"#fff\" stroke=\"#1e293b\" stroke-width=\"1.8\"/><rect x=\"92\" y=\"66\" width=\"20\" height=\"10\" fill=\"#fff\" stroke=\"#1e293b\" stroke-width=\"1.8\"/><rect x=\"124\" y=\"66\" width=\"20\" height=\"10\" fill=\"#fff\" stroke=\"#1e293b\" stroke-width=\"1.8\"/></svg>",
      "alt": {
       "vi": "Các mẩu giấy nhỏ bật lên bám vào thước nhựa.",
       "en": "Paper bits jumping up and sticking to the plastic ruler."
      }
     }
    ],
    "wrongFeedback": {
     "vi": "Trước hết chuẩn bị những mẩu giấy vụn thật nhỏ và nhẹ trên bàn khô.",
     "en": "First prepare tiny, light bits of dry paper on the desk."
    }
   }
  }
 ],
 "open": {
  "id": "a-own",
  "type": "open",
  "kind": "real-world",
  "prompt": {
   "vi": "Đang chơi đá bóng ngoài sân rộng thì trời nổi mây đen và loé tia chớp. Con cần làm gì ngay? Tránh đứng ở đâu?",
   "en": "Dark clouds and lightning flash while you play soccer on an open field. What must you do right away? Where should you avoid?"
  },
  "points": [
   {
    "vi": "Dừng chơi ngay và chạy nhanh vào trong nhà kín an toàn.",
    "en": "Stop playing right away and go inside a closed building."
   },
   {
    "vi": "Không đứng trú dưới gốc cây to hay giữa sân trống.",
    "en": "Never shelter under tall trees or stay out on the open field."
   }
  ],
  "model": {
   "vi": "Con dừng đá bóng ngay và đi nhanh vào trong nhà kín. Con tránh gốc cây cao và sân trống vì rất dễ bị sét đánh.",
   "en": "I stop playing right away and go inside a closed building. I never shelter under a tall tree or stay on the open field because lightning can strike."
  },
  "explain": {
   "vi": "Sét thường đánh vào vật cao nhô lên ở bãi trống như cây to hoặc người đứng giữa sân.",
   "en": "Lightning often strikes the tallest point in an open area, like a lone tree or a person on a field."
  },
  "figure": {
   "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"16\" fill=\"#fff1f2\"/><g transform=\"translate(200,44) scale(0.9)\"><path d=\"M-32,8 A14,14 0 0,1 -26,-16 A18,18 0 0,1 8,-20 A16,16 0 0,1 32,-4 A12,12 0 0,1 26,12 L-28,12 Z\" fill=\"#475569\" stroke=\"#1e293b\" stroke-width=\"2.2\"/><polygon points=\"2,10 -10,32 0,32 -8,52 16,24 5,24 14,10\" fill=\"#facc15\" stroke=\"#d97706\" stroke-width=\"1.8\"/></g><g transform=\"translate(84,146) scale(1.1)\"><rect x=\"-6\" y=\"4\" width=\"12\" height=\"30\" rx=\"3\" fill=\"#92400e\" stroke=\"#1e293b\" stroke-width=\"2\"/><circle cx=\"0\" cy=\"-12\" r=\"22\" fill=\"#22c55e\" stroke=\"#1e293b\" stroke-width=\"2\"/><circle cx=\"-16\" cy=\"0\" r=\"14\" fill=\"#4ade80\" stroke=\"#1e293b\" stroke-width=\"2\"/><circle cx=\"16\" cy=\"0\" r=\"14\" fill=\"#4ade80\" stroke=\"#1e293b\" stroke-width=\"2\"/></g><polygon points=\"274,136 324,98 374,136\" fill=\"#ea580c\" stroke=\"#1e293b\" stroke-width=\"2.5\"/><rect x=\"286\" y=\"136\" width=\"76\" height=\"52\" fill=\"#fff\" stroke=\"#1e293b\" stroke-width=\"2.5\"/><circle cx=\"200\" cy=\"152\" r=\"24\" fill=\"#ea580c\"/><text x=\"200\" y=\"161\" text-anchor=\"middle\" font-size=\"30\" font-weight=\"700\" fill=\"#fff\">?</text></svg>",
   "alt": {
    "vi": "Sân bóng rộng có mây đen, tia chớp.",
    "en": "Open field with storm cloud, lightning, a lone tall tree, and a nearby house with a question mark."
   }
  }
 }
}); })(typeof window !== 'undefined' ? window : globalThis);
/* </hinh-tro-choi> */
/* <anh-ai> Sinh tự động bởi tools/anh-ai.js từ ảnh Z-Image đã soát. Đừng sửa tay. */
(function (root) { root.KL.photoLesson("s3-static", [
 {
  "q": "p-error",
  "img": "plastic-ruler-paper-bits",
  "h": 225,
  "alt": {
   "vi": "Một chiếc thước nhựa màu xanh trong nằm phẳng bên cạnh vài mẩu giấy trắng nhỏ xé vụn trên mặt bàn gỗ.",
   "en": "A clear blue plastic ruler lying flat beside tiny torn white paper bits on a wooden desk."
  }
 },
 {
  "q": "p-dry",
  "img": "ruler-sweater-sunny-window",
  "h": 225,
  "alt": {
   "vi": "Một chiếc thước nhựa và chiếc áo len gấp gọn đặt trên bàn gỗ cạnh cửa sổ nắng trong ngày trời hanh khô.",
   "en": "A plastic ruler and a folded wool sweater on a wooden desk beside a sunny window on a dry winter morning."
  }
 },
 {
  "q": "a-sock",
  "img": "child-wool-socks-winter",
  "h": 225,
  "alt": {
   "vi": "Một bạn nhỏ mặc đồ ấm ngồi trên sàn gỗ cởi đôi tất len vào buổi tối trời khô hanh.",
   "en": "A smiling Vietnamese child in winter clothes sitting on a wooden floor pulling off a knitted wool sock."
  }
 }
]); })(typeof window !== 'undefined' ? window : globalThis);
/* </anh-ai> */
