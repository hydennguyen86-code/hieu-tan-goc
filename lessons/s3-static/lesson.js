/* [Qoder-dot9] s3-static — Cọ xát làm nhiễm điện (lớp 3, Tự nhiên và Xã hội).
 * Ba ý: cọ xát làm vật nhiễm điện nên hút vật nhẹ; tóc dựng và xoè ra vì cùng nhiễm điện; sấm sét là nhiễm điện rất lớn trong mây.
 * Giải thích ở mức "nhiễm điện", không nói chuyện electron. Mọi hình dùng chung bộ vẽ với lessons/s3-static/widgets.js
 * (KL.widgets['s3-static/static-lab'].model.draw) nên số trong hình và số trong chữ luôn khớp. Hình trước, chữ sau (SPEC §21).
 * Số lần cọ, số sợi tóc là minh hoạ, không phải số đo thật.
 * Bản 8 (NC-NEON-27): nâng cỡ chữ nhãn (VI 22, EN 18) theo Luật 91 lớp 3; đổi câu trùng với chuỗi why và widget:
 *   c-hair (hai thanh nhựa treo sát nhau), p-rub (chỉ cọ nửa thước), p-cold (vụn giấy và chìa khoá), p-error (thước hôm sau
 *   hết hút), p-dry (nắng khô và mưa ẩm), a-more (đi tất trên thảm); p-storm-sort (việc trong nhà lúc có dông),
 *   p-static-order (giấy bám rồi rơi), a-own (có sấm mà chưa mưa). Hình câu hỏi vẽ cảnh, không in đáp án.
 */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg;
  var M = KL.widgets['s3-static/static-lab'].model, D = M.draw;
  var T = S.t, card = S.card, arrow = S.arrow;
  var INK = '#1e293b', MUTED = '#64748b', BLUE = '#0369a1', RED = '#be123c', PURPLE = '#7c3aed', AMBER = '#b45309';

  function q(vi, en) { return { vi: vi, en: en }; }
  /** Hai dòng nhãn: VI 22, EN 18, cách nhau 26 (KL.svg.t vẽ dòng EN sát và nhỏ hơn mức lớp 3 cần). */
  var VI_SIZE = 22, EN_SIZE = 18, LINE = 26;
  function lbl(x, y, vi, en, color) {
    function line(cls, yy, size, text) {
      return '<text class="' + cls + '" x="' + x + '" y="' + yy + '" text-anchor="middle" font-size="' + size + '" font-weight="800" fill="' + (color || INK) + '">' + S.esc(text) + '</text>';
    }
    return '<g class="bi-svg">' + line('vi', y, VI_SIZE, vi) + line('en', y + LINE, EN_SIZE, en) + '</g>';
  }
  function ask(x, y) { return '<circle cx="' + x + '" cy="' + y + '" r="22" fill="#ea580c"/>' + T(x, y + 10, '?', '?', { size: 28, weight: 800, fill: '#ffffff' }); }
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
      lbl(200, 270, capVi, capEn), 306), alt, q(capVi, capEn));
  }

  /* hook: the scene before anything happens, with a question mark instead of a caption */
  var hookFig = { svg: card(D.sweater(38, 60, 0.9) + D.ruler(140, 108, 170, 26, -4) + D.table(128, 372, 236) + D.bits(150, 44, 0, M.rub.BITS, 140, 210) + ask(200, 42), 264),
    alt: q('Áo len và thước nhựa ở phía trên, năm mẩu giấy vụn nằm trên bàn, có dấu hỏi.', 'A wool jumper and a plastic ruler above, five paper bits lying on a table, and a question mark.') };

  var coldCard = paperCard(0, 'Chưa cọ: giấy nằm im.', 'Not rubbed: paper stays flat.',
    q('Chiếc thước nhựa giơ phía trên bàn, bên dưới là năm mẩu giấy nằm phẳng, không có dấu tích điện nào.',
      'A plastic ruler above the table with five paper bits lying flat under it and no charge marks on it.'));

  var rubCard = paperCard(M.rub.LIFT, 'Cọ 3 lần: 1 mẩu giấy nhảy lên.', 'Three rubs: 1 bit jumps up.',
    q('Chiếc thước nhựa giơ phía trên bàn, áo len ở bên trái, trên thân thước có 3 dấu tích điện. Một mẩu giấy bám dưới thước, bốn mẩu còn lại nằm trên bàn.',
      'A plastic ruler held over the table with the wool jumper at its left and 3 charge marks along the ruler. One paper bit sticks under it; four still lie on the table.'));

  var hardCard = paperCard(M.rub.MAX, 'Cọ 5 lần: 3 mẩu giấy nhảy lên.', 'Five rubs: 3 bits jump up.',
    q('Chiếc thước nhựa giơ phía trên bàn, áo len ở bên trái, trên thân thước có 5 dấu tích điện. Ba mẩu giấy bám dưới thước, hai mẩu còn nằm trên bàn.',
      'A plastic ruler held over the table with the wool jumper at its left and 5 charge marks along the ruler. Three paper bits stick under it; two remain on the table.'));

  /* ---------- bench 2: comb dry hair, strands stand up ---------- */
  function hairCard(combs, spread, capVi, capEn, alt) {
    var risen = M.hair.risen(combs);
    return art(card(
      D.head(200, 160, 56) + D.hair(200, 160, 56, risen, M.hair.STRANDS, spread ? 1.7 : 1.05) +
      (combs > 0 ? D.comb(300, 84, 0.85) + '<g class="rub-arrow">' + arrow(302, 116, 266, 132, '#3730a3', 5) + '</g>' : '') +
      lbl(200, 278, capVi, capEn), 314), alt, q(capVi, capEn));
  }

  var flatCard = hairCard(0, false, 'Chưa chải: tóc nằm phẳng.', 'Not combed: hair lies flat.',
    q('Đầu bạn nhỏ với sáu sợi tóc ôm sát theo đầu, chưa có lược.',
      'A child head with six hairs lying flat along it and no comb yet.'));

  var combCard = hairCard(2, false, 'Chải 2 lần: 4 sợi tóc dựng lên.', 'Two strokes: 4 strands rise.',
    q('Chiếc lược nhựa bên cạnh đầu bạn nhỏ. Bốn sợi tóc dựng đứng hướng lên, hai sợi vẫn ôm đầu.',
      'A plastic comb beside the child head. Four strands stand straight up while two still lie along the head.'));

  var apartCard = hairCard(M.hair.MAX, true, 'Tóc cùng nhiễm điện đẩy nhau.', 'Same charge pushes hair apart.',
    q('Sáu sợi tóc dựng lên và xoè rộng sang hai bên, chiếc lược nhựa nằm cạnh.',
      'Six strands stand up and fan out to both sides, with the plastic comb next to them.'));

  /* ---------- bench 3: the cloud fills with charge, then lightning ---------- */
  function stormCard(dots, boltOn, soundOn, capVi, capEn, alt) {
    return art(card(
      D.cloud(200, 92, 1) + D.cloudDots(200, 90, dots) +
      (boltOn ? D.bolt(200, 122, 102) : '') + (soundOn ? D.rumble(200, 92, 3) : '') +
      D.ground(60, 340, 224) + lbl(200, 270, capVi, capEn), 306), alt, q(capVi, capEn));
  }

  var cloudCard = stormCard(2, false, false, 'Hạt băng cọ nhau: mây tích điện.', 'Rubbing ice bits charge the cloud.',
    q('Đám mây xám trên cao, bên trong có 2 dấu tích điện, bên dưới là mặt đất, chưa có tia chớp.',
      'A grey cloud high up holding 2 charge marks, with the ground below and no bolt yet.'));

  var boltCard = stormCard(M.storm.DOTS, true, false, 'Mây đầy tích điện: chớp xuống.', 'A full cloud sends a bolt down.',
    q('Đám mây có 6 dấu tích điện và một tia chớp vàng nối từ mây xuống mặt đất.',
      'A cloud with 6 charge marks and a yellow bolt joining the cloud to the ground.'));

  var soundCard = stormCard(M.storm.DOTS, true, true, 'Không khí nổ: nghe tiếng sấm.', 'The air bursts: you hear thunder.',
    q('Tia chớp vàng từ mây xuống đất, bên phải đám mây có ba vòng âm thanh đi ra.',
      'A yellow bolt from the cloud to the ground, with three sound rings ringing out on the right of the cloud.'));

  /* ---------- c-hair: two rubbed plastic rods hang side by side; the picture only asks ---------- */
  function rod(x) {
    var s = '<line x1="' + x + '" y1="26" x2="' + x + '" y2="70" stroke="' + MUTED + '" stroke-width="3"/>' +
      '<rect x="' + (x - 12) + '" y="70" width="24" height="124" rx="8" fill="#a5b4fc" stroke="#3730a3" stroke-width="4"/>';
    [98, 132, 166].forEach(function (y) { s += D.chargeDots(x, y, 1).replace(/stroke-width="5"/, 'stroke-width="4"'); });
    return '<g class="rod">' + s + '</g>';
  }
  var rodsCard = { svg: card('<rect x="90" y="16" width="220" height="12" rx="6" fill="#e2e8f0" stroke="#94a3b8" stroke-width="3"/>' + rod(156) + rod(244) + ask(200, 132), 212),
    alt: q('Hai thanh nhựa đã cọ len, treo thẳng sát nhau, ở giữa có dấu hỏi.', 'Two wool-rubbed plastic rods hang straight side by side with a question mark between them.') };

  /* ---------- p-storm: the places only, no words and no hint which is safe ---------- */
  var stormPlaces = { svg: card(
    '<rect x="0" y="196" width="400" height="44" fill="#d9f99d"/>' + D.cloud(100, 58, 1) + D.bolt(152, 92, 80) +
    '<g class="pool"><rect x="16" y="190" width="126" height="38" rx="14" fill="#e2e8f0" stroke="#475569" stroke-width="3"/><rect x="26" y="197" width="106" height="24" rx="10" fill="#7dd3fc"/>' +
      '<path d="M38,209 q10,-7 20,0 t20,0 t20,0 t20,0" fill="none" stroke="#0284c7" stroke-width="3"/></g>' +
    '<g class="tree"><rect x="227" y="150" width="16" height="62" fill="#92400e"/><circle cx="235" cy="112" r="34" fill="#4ade80" stroke="#15803d" stroke-width="3"/><circle cx="235" cy="76" r="26" fill="#4ade80" stroke="#15803d" stroke-width="3"/></g>' +
    '<g class="house"><rect x="296" y="142" width="84" height="70" fill="#fef3c7" stroke="#b45309" stroke-width="3"/><polygon points="284,144 338,96 392,144" fill="#fda4af" stroke="#be123c" stroke-width="3"/>' +
      '<rect x="308" y="170" width="24" height="42" fill="#92400e"/><rect x="346" y="160" width="22" height="22" fill="#bae6fd" stroke="#0284c7" stroke-width="2"/></g>' + ask(200, 38), 240),
    alt: q('Mây dông có tia chớp phía trên hồ bơi, cây cao và ngôi nhà.', 'A storm cloud with lightning above a pool, a tall tree and a house.') };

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
    lbl(200, 210, 'Bóng bay và tường khô', 'A balloon and a dry wall', INK), 248);

  KL.registerLesson({
    id: 's3-static', version: 8, minutes: 20, owner: 'Qoder-dot9',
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
        figure: hookFig,
        prompt: q('Theo con, mấy mẩu giấy sẽ thế nào?', 'What will happen to the paper bits?'),
        options: [
          { text: q('Các mẩu giấy vẫn nằm im trên bàn', 'The paper bits stay still on the desk') },
          { text: q('Vài mẩu giấy nhảy lên dính thước', 'Some bits jump up onto the ruler') },
          { text: q('Chiếc thước đẩy hết giấy ra xa', 'The ruler pushes all bits away') }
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
          q('Bi cọ hai thanh nhựa vào cùng một áo len rồi treo chúng sát nhau. Chuyện gì xảy ra?', 'Bi rubs two plastic rods on the same wool jumper, then hangs them side by side. What happens?'), [
            choice(q('Hai thanh hút nhau, dính sát lại', 'The rods pull together and touch'), q('Hai thanh cùng cọ một áo len nên nhiễm điện giống nhau, không hút nhau.', 'Both were rubbed on the same wool, so they do not pull together.')),
            choice(q('Hai thanh đẩy nhau, tách xa ra', 'The rods push apart and hang wide'), q('Đúng. Hai thanh nhiễm điện giống nhau.', 'Yes. Both carry the same kind of charge.'), true),
            choice(q('Hai thanh treo yên như chưa cọ', 'The rods hang still, as if unrubbed'), q('Cọ len rồi thì hai thanh đã nhiễm điện, không như cũ nữa.', 'After rubbing on wool the rods are charged, not as they were before.'))
          ], q('Hai vật nhiễm điện giống nhau thì đẩy nhau.', 'Two things with the same charge push apart.'), rodsCard) },
        { type: 'chain', title: q('Sấm sét đến từ đâu?', 'Where do thunder and lightning come from?'), items: [cloudCard, boltCard, soundCard] },
        { type: 'callout', kind: 'model', text: q('Số lần cọ và số sợi tóc trong hình là ví dụ. Khi con làm thật, kết quả có thể khác.', 'The rub counts and the strand counts are examples. When you really try it, the result may differ.') },
        { type: 'callout', kind: 'warning', text: q('Sấm sét rất nguy hiểm: thấy chớp thì vào nhà, không trú dưới cây cao. Ở nhà, không sờ vào ổ điện hay cho vật gì vào ổ.', 'Lightning is truly dangerous: go indoors at a flash and never shelter under a tall tree. At home, never touch a socket or put anything into one.') },
        { type: 'callout', kind: 'tip', text: q('Muốn thử ở nhà, con xé giấy thật nhỏ bằng tay rồi cọ thước nhựa vào áo len.', 'To try this at home, tear tiny paper bits by hand, then rub a plastic ruler on a wool jumper.') }
      ] },
      summary: {
        figure: picture(rubCard),
        keyPoints: [
          cardText(coldCard, q('Chưa cọ thì không hút giấy.', 'No rubbing, no lifting.')),
          cardText(rubCard, q('Cọ xát làm thước nhiễm điện.', 'Rubbing charges the ruler.')),
          cardText(hardCard, q('Cọ càng nhiều, hút càng mạnh.', 'More rubbing, stronger pull.')),
          cardText(apartCard, q('Tóc cùng nhiễm điện đẩy nhau.', 'Same charge pushes hair apart.')),
          cardText(boltCard, q('Sét là nhiễm điện rất lớn.', 'Lightning is a huge charge.'))
        ],
        links: [
          { lesson: 's4-air', note: q('Mây, gió và không khí quanh ta là nơi sét sinh ra.', 'Clouds, wind and the air around us are where lightning is born.') },
          { lesson: 'm3-clock', note: q('Đếm giây giữa chớp và sấm để biết sét xa hay gần.', 'Count the seconds between flash and bang to tell how far off it is.') }
        ]
      },
      practice: { questions: [
        question('p-rub', 'explain', q('Tú chỉ cọ nửa bên trái của thước nhựa vào áo len, rồi đưa cả thước lại gần vụn giấy. Giấy bám vào đâu nhiều nhất?', 'Tu rubs only the left half of a plastic ruler on wool, then holds the whole ruler near paper bits. Where does most paper stick?'), [
          choice(q('Nửa bên phải, vì nửa đó còn mới', 'The right half, as it is still fresh'), q('Nửa phải chưa cọ nên hầu như không hút giấy.', 'The right half was not rubbed, so it hardly pulls paper.')),
          choice(q('Nửa bên trái, vì nửa đó nhiễm điện', 'The left half, as that part is charged'), q('Đúng. Chỗ nào được cọ thì chỗ đó hút giấy.', 'Yes. The rubbed part is the part that pulls.'), true),
          choice(q('Hai nửa như nhau, vì cùng một thước', 'Both the same, as it is one ruler'), q('Trên nhựa, nhiễm điện ở lại chỗ được cọ.', 'On plastic, the charge stays where it was rubbed.'))
        ], q('Trên thước nhựa, chỗ được cọ mới nhiễm điện và hút giấy.', 'On a plastic ruler, only the rubbed part is charged and pulls paper.')),
        question('p-cold', 'what-if', q('Con cọ thìa nhựa vào khăn len khô, rồi đưa lại gần vụn giấy và chìa khoá. Cái nào bị hút lên?', 'You rub a plastic spoon on a dry wool scarf, then hold it near paper bits and a key. Which one is lifted?'), [
          choice(q('Chỉ chìa khoá, vì nó làm bằng sắt', 'Only the key, because it is iron'), q('Hút sắt là việc của nam châm, thìa đã cọ không phải nam châm.', 'Magnets pull iron; a rubbed spoon is not a magnet.')),
          choice(q('Chỉ vụn giấy, vì giấy rất nhẹ', 'Only the paper, as it is very light'), q('Đúng. Sức hút này nhỏ, chỉ nhấc được vật nhẹ.', 'Yes. This pull is small and lifts only light things.'), true),
          choice(q('Cả hai, vì thìa đã nhiễm điện rồi', 'Both, because the spoon is charged'), q('Thìa có nhiễm điện, nhưng sức hút không đủ nhấc chìa khoá.', 'It is charged, but the pull is too small to lift a key.'))
        ], q('Nhiễm điện do cọ xát chỉ nhấc được vật rất nhẹ như vụn giấy.', 'Charge from rubbing lifts only very light things such as paper bits.')),
        question('p-error', 'find-error', q('Hôm qua, thước đã cọ hút được giấy. Hôm nay nó không hút nữa. Hà nói: “Thước hỏng rồi!” Hà nhầm ở đâu?', 'Yesterday the rubbed ruler picked up paper. Today it does not. Ha says, “The ruler is broken!” What is Ha’s mistake?'), [
          choice(q('Thước mất nhiễm điện, cọ lại là được', 'The charge has gone; just rub it again'), q('Đúng. Thước không hỏng, chỉ hết nhiễm điện.', 'Yes. It is not broken, it has just lost its charge.'), true),
          choice(q('Mỗi thước chỉ hút giấy được một lần', 'A ruler can lift paper only one time'), q('Cọ lại bao nhiêu lần cũng được.', 'You can rub it again as often as you like.')),
          choice(q('Giấy cũ hết hút rồi, phải thay giấy', 'The old paper is used up; get new bits'), q('Giấy cũ vẫn nhẹ, vẫn bị hút khi thước nhiễm điện.', 'Old paper is still light enough to be lifted.'))
        ], q('Nhiễm điện mất dần theo thời gian. Cọ lại thì thước lại hút.', 'The charge fades with time. Rub again and the ruler pulls again.')),
        question('p-dry', 'real-world', q('Cùng một thước, cùng áo len: hôm nắng khô giấy nhảy lên, hôm mưa ẩm giấy nằm im. Vì sao?', 'Same ruler, same jumper: on a dry sunny day the paper jumps up, on a damp rainy day it lies flat. Why?'), [
          choice(q('Trời mưa làm thước nặng, khó hút giấy', 'Rain makes the ruler too heavy to pull'), q('Thước không nặng thêm khi trời mưa.', 'The ruler does not get heavier on a rainy day.')),
          choice(q('Hơi nước làm nhiễm điện mất đi nhanh', 'Damp air quickly takes the charge away'), q('Đúng. Trời ẩm thì trong không khí có nhiều hơi nước.', 'Yes. Damp air holds a lot of water vapour.'), true),
          choice(q('Trời tối quá nên giấy không nhảy lên', 'The sky is too dark for paper to jump'), q('Giấy nhảy lên nhờ thước nhiễm điện, không nhờ ánh sáng.', 'Paper jumps because the ruler is charged, not because of light.'))
        ], q('Không khí khô giữ nhiễm điện lâu hơn không khí ẩm.', 'Dry air keeps a charge longer than damp air.')),
        question('p-thunder', 'compute', q('Con đếm 6 giây giữa tia chớp và tiếng sấm. Mỗi 3 giây ứng với 1 km, vậy tia sét cách con bao nhiêu km?', 'You count 6 seconds between the flash and the bang. Every 3 seconds means 1 km. How far away is the lightning?'), [
          choice(q('2 km', '2 km'), q('6 : 3 = 2. Sét chỉ cách 2 km, rất gần: vào nhà ngay.', '6 ÷ 3 = 2. The lightning is only 2 km away, very close: go indoors now.'), true),
          choice(q('6 km', '6 km'), q('Con chia số giây cho 3, không giữ nguyên số giây.', 'Divide the seconds by 3; do not keep the seconds.')),
          choice(q('18 km', '18 km'), q('18 là 6 nhân 3, ở đây phải chia.', '18 comes from multiplying; here you divide.'))
        ], q('Tiếng sấm đi chậm hơn ánh sáng rất nhiều.', 'Thunder travels far slower than light.')),
        { id: 'p-storm', type: 'multi', kind: 'connect',
          figure: stormPlaces,
          prompt: q('Bài Không khí quanh ta nói về mây và gió. Việc nào nên làm khi thấy tia chớp?', 'The Air around us lesson is about clouds and wind. What should you do when you see a flash?'),
          options: [
            choice(q('Đi vào hẳn trong nhà ngay', 'Go all the way inside at once'), q('Trong nhà an toàn hơn ngoài trời có sét.', 'Indoors is safer than out in a storm.'), true),
            choice(q('Đứng trú mưa dưới cây cao', 'Shelter from rain under a tall tree'), q('Cây cao dễ bị sét đánh trúng.', 'Tall trees get struck often.')),
            choice(q('Rời khỏi hồ bơi, bể nước', 'Leave the pool or water tank at once'), q('Đang ở dưới nước khi có sét rất nguy hiểm.', 'Being in water during a storm is very dangerous.'), true),
            choice(q('Ra hiên nhà xem chớp cho rõ', 'Watch the flashes from the porch'), q('Ngoài hiên vẫn là ngoài trời, con vào hẳn trong nhà.', 'A porch is still outdoors; go right inside.'))
          ],
          explain: q('Vào hẳn trong nhà, tránh cây cao, hiên nhà và chỗ có nước.', 'Go right indoors, away from tall trees, porches and water.') }
      ] },
      apply: {
        intro: q('Con dùng hiểu biết về nhiễm điện để giải thích những chuyện quanh con.', 'Use what you know about charge to explain things around you.'),
        figure: picture(apartCard),
        questions: [
          question('a-fan', 'what-if', q('Vì sao cánh quạt nhựa quay lâu ngày bám nhiều bụi?', 'Why does a plastic fan blade gather dust after a long time?'), [
            choice(q('Vì bụi chỉ rơi từ trên cao xuống cánh', 'Because dust only falls down onto it'), q('Bụi bám cả mép và mặt dưới cánh, không chỉ rơi từ trên xuống.', 'Dust also sticks to the edges and the underside, not only from above.')),
            choice(q('Vì cánh quạt cọ không khí nên nhiễm điện', 'Because the blade rubs air and is charged'), q('Đúng. Cánh quạt quay là đang cọ vào không khí.', 'Yes. A spinning blade is rubbing against the air.'), true),
            choice(q('Vì nhựa có sẵn keo dính nên giữ bụi', 'Because plastic has glue that holds dust'), q('Nhựa không có keo; chính nhiễm điện giữ bụi.', 'Plastic has no glue; the charge holds the dust.'))
          ], q('Cọ với không khí cũng tạo nhiễm điện.', 'Rubbing against air also leaves a charge.')),
          question('a-sock', 'real-world', q('Trời khô, cởi tất len con nghe lách tách và thấy tia lửa nhỏ. Vì sao?', 'On a dry day your wool socks crackle and show tiny sparks as you take them off. Why?'), [
            choice(q('Tất cọ xát với quần áo nên bị nhiễm điện', 'Socks rub on clothes and become charged'), q('Tia lửa nhỏ là nhiễm điện nhảy sang tay con.', 'The little sparks are charge jumping to your hand.'), true),
            choice(q('Sàn nhà nóng làm đôi tất phát sáng lên', 'The warm floor makes the socks glow'), q('Vải không tự phát sáng vì nóng.', 'Cloth does not glow from warmth.')),
            choice(q('Tất rộng nên hai lớp vải cọ vào nhau kêu to', 'Loose socks have cloth layers rubbing loud'), q('Tiếng lách tách đến từ nhiễm điện, không từ cỡ tất.', 'The crackle comes from charge, not from the size.'))
          ], q('Cọ xát lúc cởi đồ cũng là nhiễm điện.', 'Rubbing while undressing is charging too.')),
          question('a-more', 'predict', q('Trời khô, Linh đi tất len lê chân trên thảm. Tú ngồi yên trên ghế. Cả hai chạm tay nắm cửa kim loại. Ai dễ nghe tiếng “tách” hơn?', 'On a dry day Linh shuffles over a rug in wool socks. Tu sits still on a chair. Both touch a metal door handle. Who is more likely to hear a snap?'), [
            choice(q('Linh, vì tất của bạn cọ vào thảm', 'Linh, because the socks rubbed the rug'), q('Đúng. Tất cọ vào thảm ở mỗi bước chân.', 'Yes. The socks rubbed the rug at every step.'), true),
            choice(q('Tú, vì ngồi yên thì tay ấm hơn', 'Tu, because sitting keeps hands warm'), q('Tay ấm không làm người nhiễm điện.', 'Warm hands do not charge a person.')),
            choice(q('Cả hai, vì kim loại có sẵn điện', 'Both, because metal always has power'), q('Tay nắm cửa không nối với điện trong nhà.', 'The door handle is not wired to the house power.'))
          ], q('Tất cọ thảm làm người Linh nhiễm điện. Khi chạm kim loại có tia lửa rất nhỏ, không nguy hiểm.', 'Socks on a rug charge Linh’s body. Touching metal makes a tiny, harmless spark.')),
          /* Added 12/12/2026 (Tự soạn; CẦN KIỂM SGK: TN&XH 3 (CT 2018) không có bài nhiễm điện, chưa rõ bài tương ứng; words and picture our own) */
          Object.assign(question('s3-sc-apply-balloon-wall', 'real-world', q('Con muốn quả bóng bay dính nhẹ lên bức tường khô mà không dùng băng dính. Con làm cách nào?',
            'You want a balloon to stick lightly to a dry wall without tape. What should you do?'), [
            choice(q('Cọ bóng bay vào khăn len khô rồi áp tường', 'Rub it on dry wool then touch the wall'), q('Đúng! Cọ xát vào khăn len khô làm bóng nhiễm điện nhẹ, giúp bóng hút dính lên tường khô.', 'Right! Rubbing on dry wool gives the balloon a mild charge so it sticks to the dry wall.'), true),
            choice(q('Nhúng ướt quả bóng bay rồi ấn vào tường', 'Wet the balloon then press it on the wall'), q('Bóng ướt thì nhiễm điện chạy mất, nên bóng không dính tường.', 'On a wet balloon, the charge slips away, so the balloon will not stick to the wall.')),
            choice(q('Chỉ cầm yên quả bóng bay rồi thả sát tường', 'Hold the balloon still and let go by wall'), q('Chưa cọ xát thì bóng bay không nhiễm điện nên sẽ rơi xuống sàn ngay.', 'Without rubbing, the balloon is not charged, so it falls right down.'))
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
   "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"16\" fill=\"#fff1f2\"/><circle cx=\"200\" cy=\"40\" r=\"22\" fill=\"#ea580c\"/><text x=\"200\" y=\"50\" text-anchor=\"middle\" font-size=\"28\" font-weight=\"800\" fill=\"#ffffff\">?</text><rect x=\"108\" y=\"96\" width=\"184\" height=\"24\" rx=\"4\" fill=\"#60a5fa\" stroke=\"#2563eb\" stroke-width=\"2.5\"/><path d=\"M130,96 v10 M152,96 v10 M174,96 v10 M196,96 v10 M218,96 v10 M240,96 v10 M262,96 v10\" stroke=\"#1e3a8a\" stroke-width=\"2\"/><rect x=\"60\" y=\"184\" width=\"280\" height=\"10\" rx=\"5\" fill=\"#e2e8f0\" stroke=\"#94a3b8\" stroke-width=\"2\"/><rect x=\"132\" y=\"170\" width=\"20\" height=\"12\" fill=\"#fff\" stroke=\"#475569\" stroke-width=\"1.8\"/><rect x=\"190\" y=\"170\" width=\"20\" height=\"12\" fill=\"#fff\" stroke=\"#475569\" stroke-width=\"1.8\"/><rect x=\"246\" y=\"170\" width=\"20\" height=\"12\" fill=\"#fff\" stroke=\"#475569\" stroke-width=\"1.8\"/></svg>",
   "alt": {
    "vi": "Thước nhựa ở trên, ba mẩu giấy vụn nằm im trên bàn, có dấu hỏi.",
    "en": "A plastic ruler above three paper bits lying still on a table, with a question mark."
   }
  },
  "p-thunder": {
   "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"16\" fill=\"#eff6ff\"/><g transform=\"translate(88,54) scale(0.95)\"><path d=\"M-32,8 A14,14 0 0,1 -26,-16 A18,18 0 0,1 8,-20 A16,16 0 0,1 32,-4 A12,12 0 0,1 26,12 L-28,12 Z\" fill=\"#475569\" stroke=\"#1e293b\" stroke-width=\"2.2\"/><polygon points=\"2,10 -10,32 0,32 -8,52 16,24 5,24 14,10\" fill=\"#facc15\" stroke=\"#d97706\" stroke-width=\"1.8\"/></g><circle cx=\"312\" cy=\"58\" r=\"20\" fill=\"#fde68a\" stroke=\"#1e293b\" stroke-width=\"2\"/><circle cx=\"305.6\" cy=\"56\" r=\"2.2\" fill=\"#1e293b\"/><circle cx=\"318.4\" cy=\"56\" r=\"2.2\" fill=\"#1e293b\"/><path d=\"M307,63 Q312,68 317,63\" fill=\"none\" stroke=\"#1e293b\" stroke-width=\"2\" stroke-linecap=\"round\"/><path d=\"M294,92 Q312,76 330,92 Z\" fill=\"#2563eb\" stroke=\"#1e293b\" stroke-width=\"2\"/><rect x=\"130\" y=\"106\" width=\"140\" height=\"42\" rx=\"8\" fill=\"#fff\" stroke=\"#2563eb\" stroke-width=\"2.5\"/><text x=\"200\" y=\"135\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#1d4ed8\">6 s</text><g class=\"bi-svg\"><text class=\"vi\" x=\"200\" y=\"180\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#ea580c\">Mỗi 3 s = 1 km → ? km</text><text class=\"en\" x=\"200\" y=\"206\" text-anchor=\"middle\" font-size=\"18\" fill=\"#ea580c\">Every 3 s = 1 km → ? km</text></g></svg>",
   "alt": {
    "vi": "Đám mây dông loé tia chớp ở xa và bạn nhỏ bấm giờ 6 giây.",
    "en": "A distant storm cloud with lightning and a child timing 6 seconds."
   }
  },
  "a-fan": {
   "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"16\" fill=\"#fefce8\"/><circle cx=\"200\" cy=\"86\" r=\"64\" fill=\"#fff\" stroke=\"#2563eb\" stroke-width=\"3\"/><ellipse cx=\"200\" cy=\"48\" rx=\"15\" ry=\"26\" fill=\"#60a5fa\"/><ellipse cx=\"166\" cy=\"106\" rx=\"26\" ry=\"15\" fill=\"#60a5fa\"/><ellipse cx=\"234\" cy=\"106\" rx=\"26\" ry=\"15\" fill=\"#60a5fa\"/><circle cx=\"200\" cy=\"86\" r=\"13\" fill=\"#1d4ed8\"/><circle cx=\"188\" cy=\"28\" r=\"3.5\" fill=\"#475569\"/><circle cx=\"212\" cy=\"32\" r=\"3.5\" fill=\"#475569\"/><circle cx=\"250\" cy=\"102\" r=\"3.5\" fill=\"#475569\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"200\" y=\"182\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#ea580c\">Vì sao cánh quạt bám bụi?</text><text class=\"en\" x=\"200\" y=\"208\" text-anchor=\"middle\" font-size=\"18\" fill=\"#ea580c\">Why does dust stick?</text></g></svg>",
   "alt": {
    "vi": "Quạt điện cánh nhựa đang quay nhanh có nhiều hạt bụi bám vào mép cánh kèm dấu hỏi.",
    "en": "Spinning plastic electric fan with dust particles clinging to blade edges and a question mark."
   }
  }
 },
 "prompts": {
  "p-error": "Hôm qua, thước đã cọ hút được giấy. Hôm nay nó không hút nữa. Hà nói: “Thước hỏng rồi!” Hà nhầm ở đâu?"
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
   "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"16\" fill=\"#f8fafc\"/><polygon points=\"44,86 144,86 158,112 142,120 136,108 136,144 52,144 52,108 46,120 30,112\" fill=\"#fda4af\" stroke=\"#be123c\" stroke-width=\"2\"/><rect x=\"48\" y=\"68\" width=\"96\" height=\"14\" rx=\"3\" fill=\"#60a5fa\" stroke=\"#1d4ed8\" stroke-width=\"2\"/><line x1=\"176\" y1=\"96\" x2=\"210\" y2=\"96\" stroke=\"#64748b\" stroke-width=\"3\"/><polygon points=\"218,96 208,90 208,102\" fill=\"#64748b\"/><rect x=\"234\" y=\"64\" width=\"136\" height=\"16\" rx=\"3\" fill=\"#60a5fa\" stroke=\"#1d4ed8\" stroke-width=\"2\"/><rect x=\"256\" y=\"88\" width=\"18\" height=\"10\" fill=\"#ffffff\" stroke=\"#475569\" stroke-width=\"1.8\"/><rect x=\"296\" y=\"86\" width=\"18\" height=\"10\" fill=\"#ffffff\" stroke=\"#475569\" stroke-width=\"1.8\"/><rect x=\"334\" y=\"90\" width=\"18\" height=\"10\" fill=\"#ffffff\" stroke=\"#475569\" stroke-width=\"1.8\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"200\" y=\"178\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#1e293b\">Cọ xát làm vật hút giấy nhỏ</text><text class=\"en\" x=\"200\" y=\"204\" text-anchor=\"middle\" font-size=\"18\" fill=\"#1e293b\">Rubbing lifts light paper bits</text></g></svg>",
   "alt": {
    "vi": "Thước nhựa đã cọ áo len đưa gần làm mẩu giấy bay lên dính.",
    "en": "Rubbed plastic ruler attracting paper bits upward."
   }
  },
  "cold": {
   "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"16\" fill=\"#f8fafc\"/><rect x=\"16\" y=\"16\" width=\"174\" height=\"128\" rx=\"12\" fill=\"#fff\" stroke=\"#475569\" stroke-width=\"2\"/><rect x=\"44\" y=\"46\" width=\"118\" height=\"18\" rx=\"4\" fill=\"#cbd5e1\" stroke=\"#1e293b\" stroke-width=\"2\"/><rect x=\"76\" y=\"108\" width=\"18\" height=\"10\" fill=\"#fff\" stroke=\"#1e293b\" stroke-width=\"1.5\"/><rect x=\"108\" y=\"108\" width=\"18\" height=\"10\" fill=\"#fff\" stroke=\"#1e293b\" stroke-width=\"1.5\"/><rect x=\"210\" y=\"16\" width=\"174\" height=\"128\" rx=\"12\" fill=\"#fff\" stroke=\"#2563eb\" stroke-width=\"2\"/><rect x=\"238\" y=\"46\" width=\"118\" height=\"18\" rx=\"4\" fill=\"#60a5fa\" stroke=\"#2563eb\" stroke-width=\"2\"/><rect x=\"268\" y=\"66\" width=\"18\" height=\"10\" fill=\"#fff\" stroke=\"#1e293b\" stroke-width=\"1.5\"/><rect x=\"302\" y=\"66\" width=\"18\" height=\"10\" fill=\"#fff\" stroke=\"#1e293b\" stroke-width=\"1.5\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"200\" y=\"178\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#1e293b\">Chưa cọ: im · Đã cọ: hút</text><text class=\"en\" x=\"200\" y=\"204\" text-anchor=\"middle\" font-size=\"18\" fill=\"#1e293b\">Unrubbed: still · Rubbed: pulls</text></g></svg>",
   "alt": {
    "vi": "Chia đôi: trái thước chưa cọ giấy nằm im, phải thước đã cọ giấy bay lên dính.",
    "en": "Split panel: left unrubbed ruler leaves paper still; right rubbed ruler lifts paper bits."
   }
  },
  "hair": {
   "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"16\" fill=\"#f8fafc\"/><circle cx=\"200\" cy=\"96\" r=\"26\" fill=\"#fde68a\" stroke=\"#1e293b\" stroke-width=\"2\"/><circle cx=\"191.68\" cy=\"94\" r=\"2.2\" fill=\"#1e293b\"/><circle cx=\"208.32\" cy=\"94\" r=\"2.2\" fill=\"#1e293b\"/><path d=\"M195,101 Q200,106 205,101\" fill=\"none\" stroke=\"#1e293b\" stroke-width=\"2\" stroke-linecap=\"round\"/><path d=\"M176.6,136 Q200,120 223.4,136 Z\" fill=\"#ea580c\" stroke=\"#1e293b\" stroke-width=\"2\"/><path d=\"M180,74 L154,44 M192,70 L182,36 M208,70 L218,36 M220,74 L246,44\" stroke=\"#1e293b\" stroke-width=\"3.5\" stroke-linecap=\"round\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"200\" y=\"182\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#1e293b\">Cùng nhiễm điện → Đẩy nhau</text><text class=\"en\" x=\"200\" y=\"208\" text-anchor=\"middle\" font-size=\"18\" fill=\"#1e293b\">Same charge → Repel</text></g></svg>",
   "alt": {
    "vi": "Bạn nhỏ chải tóc bằng lược nhựa ngày hanh khô, các sợi tóc dựng xoè ra đẩy nhau.",
    "en": "Child combing hair on a dry day with hair strands standing up and repelling each other."
   }
  },
  "light": {
   "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"16\" fill=\"#f8fafc\"/><g transform=\"translate(200,62) scale(1.35)\"><path d=\"M-32,8 A14,14 0 0,1 -26,-16 A18,18 0 0,1 8,-20 A16,16 0 0,1 32,-4 A12,12 0 0,1 26,12 L-28,12 Z\" fill=\"#475569\" stroke=\"#1e293b\" stroke-width=\"2.2\"/><polygon points=\"2,10 -10,32 0,32 -8,52 16,24 5,24 14,10\" fill=\"#facc15\" stroke=\"#94a3b8\" stroke-width=\"1.8\"/></g><g class=\"bi-svg\"><text class=\"vi\" x=\"200\" y=\"182\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#1e293b\">Tia chớp: phóng điện mạnh</text><text class=\"en\" x=\"200\" y=\"208\" text-anchor=\"middle\" font-size=\"18\" fill=\"#1e293b\">Lightning: big electric spark</text></g></svg>",
   "alt": {
    "vi": "Đám mây dông đen phóng tia chớp sáng ngoằn ngoèo xuống đất ghi Tia chớp phóng điện mạnh.",
    "en": "Dark storm cloud firing a bright zigzag lightning bolt labelled Lightning strong discharge."
   }
  },
  "thunder": {
   "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"16\" fill=\"#f8fafc\"/><polygon points=\"204,26 184,78 202,78 192,130 226,68 206,68\" fill=\"#facc15\" stroke=\"#94a3b8\" stroke-width=\"2\"/><circle cx=\"204\" cy=\"78\" r=\"40\" fill=\"none\" stroke=\"#94a3b8\" stroke-width=\"2.5\" stroke-dasharray=\"6,5\"/><circle cx=\"204\" cy=\"78\" r=\"58\" fill=\"none\" stroke=\"#94a3b8\" stroke-width=\"2\" stroke-dasharray=\"6,5\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"200\" y=\"182\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#1e293b\">Sấm: tiếng không khí nổ</text><text class=\"en\" x=\"200\" y=\"208\" text-anchor=\"middle\" font-size=\"18\" fill=\"#1e293b\">Thunder: booming air sound</text></g></svg>",
   "alt": {
    "vi": "Tia chớp sáng loé kèm sóng âm tròn toả ra ghi Sấm tiếng không khí nổ.",
    "en": "Lightning bolt with expanding sound wave rings labelled Thunder air boom sound."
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
     "vi": "Trời đang dông, con ở trong nhà. Xếp mỗi việc vào nhóm: làm được ngay hay đợi hết dông.",
     "en": "A storm is on and you are indoors. Sort each activity: fine now, or wait until it ends."
    },
    "explain": {
     "vi": "Khi có dông, con ở trong phòng, tránh nước và chỗ hở ngoài trời.",
     "en": "In a storm, stay inside, away from water and open-air spots."
    },
    "buckets": [
     {
      "id": "b1",
      "label": {
       "vi": "Làm được ngay",
       "en": "Fine now"
      }
     },
     {
      "id": "b2",
      "label": {
       "vi": "Đợi hết dông",
       "en": "Wait"
      }
     }
    ],
    "items": [
     {
      "text": {
       "vi": "Đọc sách giữa phòng",
       "en": "Read in mid-room"
      },
      "svg": "<svg viewBox=\"0 0 200 140\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"200\" height=\"140\" rx=\"16\" fill=\"#f8fafc\"/><rect x=\"14\" y=\"118\" width=\"172\" height=\"8\" rx=\"4\" fill=\"#d6b48a\"/><rect x=\"60\" y=\"54\" width=\"80\" height=\"58\" rx=\"14\" fill=\"#a7f3d0\" stroke=\"#047857\" stroke-width=\"2.5\"/><rect x=\"48\" y=\"76\" width=\"18\" height=\"42\" rx=\"8\" fill=\"#6ee7b7\" stroke=\"#047857\" stroke-width=\"2.5\"/><rect x=\"134\" y=\"76\" width=\"18\" height=\"42\" rx=\"8\" fill=\"#6ee7b7\" stroke=\"#047857\" stroke-width=\"2.5\"/><g class=\"kid\" transform=\"translate(100,122) scale(0.98)\"><path d=\"M-7,-30 L-9,-14 L-28,-10 M7,-30 L9,-14 L28,-10\" fill=\"none\" stroke=\"#1e3a8a\" stroke-width=\"10\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M-11,-60 L-13,-42 M11,-60 L13,-42\" fill=\"none\" stroke=\"#fed7aa\" stroke-width=\"7\" stroke-linecap=\"round\"/><path d=\"M-14,-58 Q-14,-67 -6,-67 L6,-67 Q14,-67 14,-58 L15,-31 L-15,-31 Z\" fill=\"#fde047\" stroke=\"#7c2d12\" stroke-width=\"1.5\"/><circle cx=\"0\" cy=\"-82\" r=\"16\" fill=\"#fed7aa\" stroke=\"#7c2d12\" stroke-width=\"1.5\"/><path d=\"M-16,-82 A16,16 0 0 1 16,-82 Q8,-92 0,-91 Q-8,-92 -16,-82 Z\" fill=\"#1e293b\"/><circle cx=\"-5.5\" cy=\"-80\" r=\"1.9\" fill=\"#1e293b\"/><circle cx=\"5.5\" cy=\"-80\" r=\"1.9\" fill=\"#1e293b\"/><path d=\"M-4.5,-73.5 Q0,-69.5 4.5,-73.5\" fill=\"none\" stroke=\"#7c2d12\" stroke-width=\"1.8\" stroke-linecap=\"round\"/></g><path d=\"M100,72 Q88,64 76,70 L76,90 Q88,84 100,92 Q112,84 124,90 L124,70 Q112,64 100,72 Z M100,72 L100,92\" fill=\"#fff\" stroke=\"#1d4ed8\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/></svg>",
      "alt": {
       "vi": "Một bạn nhỏ ngồi ghế trong phòng đọc sách.",
       "en": "A child sits in an armchair indoors reading a book."
      },
      "bucket": "b1",
      "feedback": {
       "vi": "Giữa phòng, xa cửa sổ là chỗ an toàn.",
       "en": "Mid-room, away from windows, is safe."
      }
     },
     {
      "text": {
       "vi": "Chơi cờ với em",
       "en": "Play a board game"
      },
      "svg": "<svg viewBox=\"0 0 200 140\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"200\" height=\"140\" rx=\"16\" fill=\"#f8fafc\"/><rect x=\"14\" y=\"118\" width=\"172\" height=\"8\" rx=\"4\" fill=\"#d6b48a\"/><g class=\"kid\" transform=\"translate(48,120) scale(0.98)\"><path d=\"M-7,-34 L-8,-4 M7,-34 L8,-4\" fill=\"none\" stroke=\"#1e3a8a\" stroke-width=\"10\" stroke-linecap=\"round\"/><path d=\"M-11,-60 L-22,-36 M11,-60 L30,-40\" fill=\"none\" stroke=\"#fed7aa\" stroke-width=\"7\" stroke-linecap=\"round\"/><path d=\"M-14,-58 Q-14,-67 -6,-67 L6,-67 Q14,-67 14,-58 L15,-31 L-15,-31 Z\" fill=\"#3b82f6\" stroke=\"#7c2d12\" stroke-width=\"1.5\"/><circle cx=\"0\" cy=\"-82\" r=\"16\" fill=\"#fed7aa\" stroke=\"#7c2d12\" stroke-width=\"1.5\"/><path d=\"M-16,-82 A16,16 0 0 1 16,-82 Q8,-92 0,-91 Q-8,-92 -16,-82 Z\" fill=\"#1e293b\"/><circle cx=\"-5.5\" cy=\"-80\" r=\"1.9\" fill=\"#1e293b\"/><circle cx=\"5.5\" cy=\"-80\" r=\"1.9\" fill=\"#1e293b\"/><path d=\"M-4.5,-73.5 Q0,-69.5 4.5,-73.5\" fill=\"none\" stroke=\"#7c2d12\" stroke-width=\"1.8\" stroke-linecap=\"round\"/></g><g class=\"kid\" transform=\"translate(152,120) scale(0.98)\"><path d=\"M-7,-34 L-8,-4 M7,-34 L8,-4\" fill=\"none\" stroke=\"#1e3a8a\" stroke-width=\"10\" stroke-linecap=\"round\"/><path d=\"M-11,-60 L-30,-40 M11,-60 L22,-36\" fill=\"none\" stroke=\"#fed7aa\" stroke-width=\"7\" stroke-linecap=\"round\"/><path d=\"M-14,-58 Q-14,-67 -6,-67 L6,-67 Q14,-67 14,-58 L15,-31 L-15,-31 Z\" fill=\"#f472b6\" stroke=\"#7c2d12\" stroke-width=\"1.5\"/><circle cx=\"-17\" cy=\"-76\" r=\"6\" fill=\"#1e293b\"/><circle cx=\"17\" cy=\"-76\" r=\"6\" fill=\"#1e293b\"/><circle cx=\"0\" cy=\"-82\" r=\"16\" fill=\"#fed7aa\" stroke=\"#7c2d12\" stroke-width=\"1.5\"/><path d=\"M-16,-82 A16,16 0 0 1 16,-82 Q8,-92 0,-91 Q-8,-92 -16,-82 Z\" fill=\"#1e293b\"/><circle cx=\"-5.5\" cy=\"-80\" r=\"1.9\" fill=\"#1e293b\"/><circle cx=\"5.5\" cy=\"-80\" r=\"1.9\" fill=\"#1e293b\"/><path d=\"M-4.5,-73.5 Q0,-69.5 4.5,-73.5\" fill=\"none\" stroke=\"#7c2d12\" stroke-width=\"1.8\" stroke-linecap=\"round\"/></g><path d=\"M78,86 L122,86 L132,98 L68,98 Z\" fill=\"#fde68a\" stroke=\"#92400e\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/><path d=\"M92,86 L88,98 M108,86 L112,98 M73,92 L127,92\" stroke=\"#92400e\" stroke-width=\"1.8\"/><circle cx=\"92\" cy=\"82\" r=\"4.5\" fill=\"#dc2626\"/><circle cx=\"110\" cy=\"82\" r=\"4.5\" fill=\"#1d4ed8\"/><path d=\"M76,98 V118 M124,98 V118\" stroke=\"#92400e\" stroke-width=\"4\"/></svg>",
      "alt": {
       "vi": "Hai bạn nhỏ đứng hai bên bàn cờ.",
       "en": "Two children stand on either side of a board game."
      },
      "bucket": "b1",
      "feedback": {
       "vi": "Chơi trong phòng thì an toàn.",
       "en": "Playing inside the room is safe."
      }
     },
     {
      "text": {
       "vi": "Tắm vòi sen",
       "en": "Take a shower"
      },
      "svg": "<svg viewBox=\"0 0 200 140\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"200\" height=\"140\" rx=\"16\" fill=\"#f8fafc\"/><path d=\"M150,118 V22 H112\" fill=\"none\" stroke=\"#64748b\" stroke-width=\"6\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M84,34 Q100,14 116,34 Z\" fill=\"#94a3b8\" stroke=\"#475569\" stroke-width=\"2\"/><g class=\"kid\" transform=\"translate(100,130) scale(0.88)\"><path d=\"M-7,-34 L-8,-4 M7,-34 L8,-4\" fill=\"none\" stroke=\"#1e3a8a\" stroke-width=\"10\" stroke-linecap=\"round\"/><path d=\"M-11,-60 L-15,-84 M11,-60 L15,-84\" fill=\"none\" stroke=\"#fed7aa\" stroke-width=\"7\" stroke-linecap=\"round\"/><path d=\"M-14,-58 Q-14,-67 -6,-67 L6,-67 Q14,-67 14,-58 L15,-31 L-15,-31 Z\" fill=\"#fed7aa\" stroke=\"#7c2d12\" stroke-width=\"1.5\"/><circle cx=\"0\" cy=\"-82\" r=\"16\" fill=\"#fed7aa\" stroke=\"#7c2d12\" stroke-width=\"1.5\"/><path d=\"M-16,-82 A16,16 0 0 1 16,-82 Q8,-92 0,-91 Q-8,-92 -16,-82 Z\" fill=\"#1e293b\"/><circle cx=\"-5.5\" cy=\"-80\" r=\"1.9\" fill=\"#1e293b\"/><circle cx=\"5.5\" cy=\"-80\" r=\"1.9\" fill=\"#1e293b\"/><path d=\"M-4.5,-73.5 Q0,-69.5 4.5,-73.5\" fill=\"none\" stroke=\"#7c2d12\" stroke-width=\"1.8\" stroke-linecap=\"round\"/></g><path d=\"M84,42 v8 M100,40 v7 M116,42 v8 M76,56 v8 M124,56 v8 M72,74 v8 M128,74 v8\" stroke=\"#0ea5e9\" stroke-width=\"3.5\" stroke-linecap=\"round\"/><path d=\"M36,92 H138 V132 H36 Z\" fill=\"#fecdd3\" stroke=\"#be123c\" stroke-width=\"2.5\"/><path d=\"M56,92 V131 M76,92 V131 M98,92 V131 M118,92 V131\" stroke=\"#fda4af\" stroke-width=\"3\"/></svg>",
      "alt": {
       "vi": "Một bạn nhỏ gội đầu dưới vòi sen, sau tấm rèm.",
       "en": "A child washes under a shower behind a curtain."
      },
      "bucket": "b2",
      "feedback": {
       "vi": "Sét có thể truyền qua ống nước và nước.",
       "en": "Lightning can travel through pipes and water."
      }
     },
     {
      "text": {
       "vi": "Ra ban công xem mưa",
       "en": "Watch from balcony"
      },
      "svg": "<svg viewBox=\"0 0 200 140\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"200\" height=\"140\" rx=\"16\" fill=\"#f8fafc\"/><rect x=\"14\" y=\"16\" width=\"62\" height=\"110\" fill=\"#fef3c7\" stroke=\"#b45309\" stroke-width=\"2.5\"/><rect x=\"28\" y=\"50\" width=\"32\" height=\"76\" fill=\"#92400e\"/><circle cx=\"54\" cy=\"90\" r=\"2.5\" fill=\"#fde68a\"/><g class=\"kid\" transform=\"translate(104,122) scale(0.98)\"><path d=\"M-7,-34 L-8,-4 M7,-34 L8,-4\" fill=\"none\" stroke=\"#1e3a8a\" stroke-width=\"10\" stroke-linecap=\"round\"/><path d=\"M-11,-60 L-20,-46 M11,-60 L24,-46\" fill=\"none\" stroke=\"#fed7aa\" stroke-width=\"7\" stroke-linecap=\"round\"/><path d=\"M-14,-58 Q-14,-67 -6,-67 L6,-67 Q14,-67 14,-58 L15,-31 L-15,-31 Z\" fill=\"#a78bfa\" stroke=\"#7c2d12\" stroke-width=\"1.5\"/><circle cx=\"-17\" cy=\"-76\" r=\"6\" fill=\"#1e293b\"/><circle cx=\"17\" cy=\"-76\" r=\"6\" fill=\"#1e293b\"/><circle cx=\"0\" cy=\"-82\" r=\"16\" fill=\"#fed7aa\" stroke=\"#7c2d12\" stroke-width=\"1.5\"/><path d=\"M-16,-82 A16,16 0 0 1 16,-82 Q8,-92 0,-91 Q-8,-92 -16,-82 Z\" fill=\"#1e293b\"/><circle cx=\"-5.5\" cy=\"-80\" r=\"1.9\" fill=\"#1e293b\"/><circle cx=\"5.5\" cy=\"-80\" r=\"1.9\" fill=\"#1e293b\"/><path d=\"M-4.5,-73.5 Q0,-69.5 4.5,-73.5\" fill=\"none\" stroke=\"#7c2d12\" stroke-width=\"1.8\" stroke-linecap=\"round\"/></g><path d=\"M84,80 H184\" stroke=\"#475569\" stroke-width=\"5\" stroke-linecap=\"round\"/><path d=\"M88,80 V122 M104,80 V122 M120,80 V122 M136,80 V122 M152,80 V122 M168,80 V122 M182,80 V122\" stroke=\"#475569\" stroke-width=\"3\"/><rect x=\"76\" y=\"120\" width=\"110\" height=\"8\" rx=\"3\" fill=\"#cbd5e1\" stroke=\"#475569\" stroke-width=\"2\"/><path d=\"M140,38 a11,11 0 0 1 4,-20 a14,14 0 0 1 26,-1 a11,11 0 0 1 6,21 Z\" fill=\"#94a3b8\" stroke=\"#475569\" stroke-width=\"2\"/><path d=\"M144,46 l-3,9 M156,46 l-3,9 M168,46 l-3,9 M150,60 l-3,9 M162,60 l-3,9 M174,60 l-3,9\" stroke=\"#0ea5e9\" stroke-width=\"3\" stroke-linecap=\"round\"/></svg>",
      "alt": {
       "vi": "Một bạn nhỏ đứng ở ban công nhìn mưa.",
       "en": "A child stands on a balcony looking at the rain."
      },
      "bucket": "b2",
      "feedback": {
       "vi": "Ban công vẫn là ngoài trời.",
       "en": "A balcony is still outdoors."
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
     "vi": "Thước hút giấy rồi lại thả giấy ra. Xếp bốn việc theo đúng thứ tự.",
     "en": "The ruler picks up paper, then drops it. Put the four events in order."
    },
    "explain": {
     "vi": "Cọ thì thước nhiễm điện và hút giấy; nước làm mất nhiễm điện nên giấy rơi.",
     "en": "Rubbing charges the ruler; water removes the charge, so the paper falls."
    },
    "items": [
     {
      "text": {
       "vi": "Cọ thước vào áo len",
       "en": "Rub ruler on wool"
      },
      "svg": "<svg viewBox=\"0 0 200 140\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"200\" height=\"140\" rx=\"16\" fill=\"#f8fafc\"/><path d=\"M62,58 H138 L176,84 L162,104 L142,92 V130 H58 V92 L38,104 L24,84 Z\" fill=\"#fda4af\" stroke=\"#be123c\" stroke-width=\"3\" stroke-linejoin=\"round\"/><path d=\"M66,112 l10,8 l10,-8 l10,8 l10,-8 l10,8 l10,-8 l10,8\" fill=\"none\" stroke=\"#be123c\" stroke-width=\"3\"/><g transform=\"translate(34,72) rotate(-8)\"><rect x=\"0\" y=\"0\" width=\"132\" height=\"24\" rx=\"5\" fill=\"#60a5fa\" stroke=\"#1d4ed8\" stroke-width=\"3\"/><path d=\"M18.9,0 v10\" stroke=\"#1d4ed8\" stroke-width=\"2.5\"/><path d=\"M37.7,0 v10\" stroke=\"#1d4ed8\" stroke-width=\"2.5\"/><path d=\"M56.6,0 v10\" stroke=\"#1d4ed8\" stroke-width=\"2.5\"/><path d=\"M75.4,0 v10\" stroke=\"#1d4ed8\" stroke-width=\"2.5\"/><path d=\"M94.3,0 v10\" stroke=\"#1d4ed8\" stroke-width=\"2.5\"/><path d=\"M113.1,0 v10\" stroke=\"#1d4ed8\" stroke-width=\"2.5\"/></g><path d=\"M62,34 H138 M72,26 L60,34 L72,42 M128,26 L140,34 L128,42\" fill=\"none\" stroke=\"#7c3aed\" stroke-width=\"5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/></svg>",
      "alt": {
       "vi": "Thước nhựa đặt trên áo len, mũi tên chỉ cọ qua cọ lại.",
       "en": "A plastic ruler on a wool jumper with an arrow showing rubbing."
      }
     },
     {
      "text": {
       "vi": "Vụn giấy bám lên thước",
       "en": "Paper sticks to it"
      },
      "svg": "<svg viewBox=\"0 0 200 140\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"200\" height=\"140\" rx=\"16\" fill=\"#f8fafc\"/><g transform=\"translate(24,36) rotate(0)\"><rect x=\"0\" y=\"0\" width=\"152\" height=\"24\" rx=\"5\" fill=\"#60a5fa\" stroke=\"#1d4ed8\" stroke-width=\"3\"/><path d=\"M21.7,0 v10\" stroke=\"#1d4ed8\" stroke-width=\"2.5\"/><path d=\"M43.4,0 v10\" stroke=\"#1d4ed8\" stroke-width=\"2.5\"/><path d=\"M65.1,0 v10\" stroke=\"#1d4ed8\" stroke-width=\"2.5\"/><path d=\"M86.9,0 v10\" stroke=\"#1d4ed8\" stroke-width=\"2.5\"/><path d=\"M108.6,0 v10\" stroke=\"#1d4ed8\" stroke-width=\"2.5\"/><path d=\"M130.3,0 v10\" stroke=\"#1d4ed8\" stroke-width=\"2.5\"/></g><rect x=\"38\" y=\"62\" width=\"24\" height=\"16\" rx=\"2\" fill=\"#fcd34d\" stroke=\"#b45309\" stroke-width=\"2.5\" transform=\"rotate(-8 50 70)\"/><rect x=\"88\" y=\"63\" width=\"24\" height=\"16\" rx=\"2\" fill=\"#fcd34d\" stroke=\"#b45309\" stroke-width=\"2.5\" transform=\"rotate(5 100 71)\"/><rect x=\"136\" y=\"62\" width=\"24\" height=\"16\" rx=\"2\" fill=\"#fcd34d\" stroke=\"#b45309\" stroke-width=\"2.5\" transform=\"rotate(-4 148 70)\"/><rect x=\"16\" y=\"120\" width=\"168\" height=\"9\" rx=\"4\" fill=\"#d6b48a\" stroke=\"#92400e\" stroke-width=\"2\"/></svg>",
      "alt": {
       "vi": "Ba mẩu giấy bám dưới chiếc thước.",
       "en": "Three paper bits stick under the ruler."
      }
     },
     {
      "text": {
       "vi": "Lau thước bằng khăn ướt",
       "en": "Wipe with wet cloth"
      },
      "svg": "<svg viewBox=\"0 0 200 140\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"200\" height=\"140\" rx=\"16\" fill=\"#f8fafc\"/><g transform=\"translate(24,58) rotate(0)\"><rect x=\"0\" y=\"0\" width=\"152\" height=\"24\" rx=\"5\" fill=\"#60a5fa\" stroke=\"#1d4ed8\" stroke-width=\"3\"/><path d=\"M21.7,0 v10\" stroke=\"#1d4ed8\" stroke-width=\"2.5\"/><path d=\"M43.4,0 v10\" stroke=\"#1d4ed8\" stroke-width=\"2.5\"/><path d=\"M65.1,0 v10\" stroke=\"#1d4ed8\" stroke-width=\"2.5\"/><path d=\"M86.9,0 v10\" stroke=\"#1d4ed8\" stroke-width=\"2.5\"/><path d=\"M108.6,0 v10\" stroke=\"#1d4ed8\" stroke-width=\"2.5\"/><path d=\"M130.3,0 v10\" stroke=\"#1d4ed8\" stroke-width=\"2.5\"/></g><rect x=\"28\" y=\"84\" width=\"24\" height=\"16\" rx=\"2\" fill=\"#fcd34d\" stroke=\"#b45309\" stroke-width=\"2.5\" transform=\"rotate(-8 40 92)\"/><rect x=\"148\" y=\"84\" width=\"24\" height=\"16\" rx=\"2\" fill=\"#fcd34d\" stroke=\"#b45309\" stroke-width=\"2.5\" transform=\"rotate(5 160 92)\"/><path d=\"M74,34 Q100,22 128,36 L136,92 Q120,84 108,94 Q92,102 70,90 Z\" fill=\"#bae6fd\" stroke=\"#0369a1\" stroke-width=\"3\" stroke-linejoin=\"round\"/><path d=\"M86,46 Q92,62 86,78 M108,42 Q116,60 110,80\" fill=\"none\" stroke=\"#0369a1\" stroke-width=\"2.5\"/><path d=\"M84,106 q-7,11 0,14 q7,-3 0,-14 Z\" fill=\"#0ea5e9\"/><path d=\"M104,112 q-7,11 0,14 q7,-3 0,-14 Z\" fill=\"#0ea5e9\"/><path d=\"M122,104 q-7,11 0,14 q7,-3 0,-14 Z\" fill=\"#0ea5e9\"/></svg>",
      "alt": {
       "vi": "Chiếc khăn ướt nhỏ nước đang lau thước.",
       "en": "A dripping wet cloth wipes the ruler."
      }
     },
     {
      "text": {
       "vi": "Vụn giấy rơi xuống bàn",
       "en": "Paper falls down"
      },
      "svg": "<svg viewBox=\"0 0 200 140\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"200\" height=\"140\" rx=\"16\" fill=\"#f8fafc\"/><g transform=\"translate(24,22) rotate(0)\"><rect x=\"0\" y=\"0\" width=\"152\" height=\"24\" rx=\"5\" fill=\"#60a5fa\" stroke=\"#1d4ed8\" stroke-width=\"3\"/><path d=\"M21.7,0 v10\" stroke=\"#1d4ed8\" stroke-width=\"2.5\"/><path d=\"M43.4,0 v10\" stroke=\"#1d4ed8\" stroke-width=\"2.5\"/><path d=\"M65.1,0 v10\" stroke=\"#1d4ed8\" stroke-width=\"2.5\"/><path d=\"M86.9,0 v10\" stroke=\"#1d4ed8\" stroke-width=\"2.5\"/><path d=\"M108.6,0 v10\" stroke=\"#1d4ed8\" stroke-width=\"2.5\"/><path d=\"M130.3,0 v10\" stroke=\"#1d4ed8\" stroke-width=\"2.5\"/></g><rect x=\"36\" y=\"104\" width=\"24\" height=\"16\" rx=\"2\" fill=\"#fcd34d\" stroke=\"#b45309\" stroke-width=\"2.5\" transform=\"rotate(0 48 112)\"/><rect x=\"140\" y=\"104\" width=\"24\" height=\"16\" rx=\"2\" fill=\"#fcd34d\" stroke=\"#b45309\" stroke-width=\"2.5\" transform=\"rotate(0 152 112)\"/><rect x=\"88\" y=\"82\" width=\"24\" height=\"16\" rx=\"2\" fill=\"#fcd34d\" stroke=\"#b45309\" stroke-width=\"2.5\" transform=\"rotate(16 100 90)\"/><path d=\"M48,58 V92 M152,58 V92 M100,54 V72\" stroke=\"#64748b\" stroke-width=\"3.5\" stroke-linecap=\"round\" stroke-dasharray=\"7 8\"/><rect x=\"16\" y=\"120\" width=\"168\" height=\"9\" rx=\"4\" fill=\"#d6b48a\" stroke=\"#92400e\" stroke-width=\"2\"/></svg>",
      "alt": {
       "vi": "Ba mẩu giấy rời thước rơi xuống bàn.",
       "en": "Three paper bits drop from the ruler to the table."
      }
     }
    ],
    "wrongFeedback": {
     "vi": "Giấy chỉ rơi khi thước mất nhiễm điện.",
     "en": "Paper falls only when the ruler loses its charge."
    }
   }
  }
 ],
 "open": {
  "id": "a-own",
  "type": "open",
  "kind": "real-world",
  "prompt": {
   "vi": "Lớp con đang chơi ở sân rộng. Có tiếng sấm nhưng chưa mưa. Bạn rủ: “Chưa mưa mà, chơi thêm chút nữa!” Con nói gì với bạn?",
   "en": "Your class is playing on a wide field. You hear thunder, but there is no rain yet. A friend says, “No rain yet, let’s keep playing!” What do you tell them?"
  },
  "points": [
   {
    "vi": "Nghe sấm là đã có sét, dù chưa mưa.",
    "en": "Thunder means there is lightning, even without rain."
   },
   {
    "vi": "Vào trong nhà ngay, không đợi mưa, không trú dưới cây.",
    "en": "Go indoors at once; do not wait for rain or stand under a tree."
   }
  ],
  "model": {
   "vi": "Có sấm là có sét rồi, dù chưa mưa. Mình vào trong nhà ngay nhé, đừng đứng dưới cây.",
   "en": "Thunder means lightning is already here, even with no rain. Let’s go inside now, and not stand under a tree."
  },
  "explain": {
   "vi": "Sét có thể đánh trước khi mưa tới, nên nghe sấm là vào nhà.",
   "en": "Lightning can strike before the rain comes, so go in when you hear thunder."
  },
  "figure": {
   "svg": "<svg viewBox=\"0 0 400 230\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"230\" rx=\"16\" fill=\"#f8fafc\"/><rect x=\"0\" y=\"0\" width=\"400\" height=\"230\" rx=\"16\" fill=\"#e0f2fe\"/><path d=\"M0,138 Q200,118 400,138 V214 Q400,230 384,230 H16 Q0,230 0,214 Z\" fill=\"#bbf7d0\"/><path d=\"M300,76 a20,20 0 0 1 6,-38 a26,26 0 0 1 48,-4 a20,20 0 0 1 16,42 Z\" fill=\"#475569\" stroke=\"#1e293b\" stroke-width=\"3\"/><path d=\"M286,40 q-10,16 0,32 M272,32 q-15,24 0,48 M258,24 q-20,32 0,64\" fill=\"none\" stroke=\"#0369a1\" stroke-width=\"4\" stroke-linecap=\"round\"/><circle cx=\"200\" cy=\"44\" r=\"22\" fill=\"#ea580c\"/><text x=\"200\" y=\"54\" text-anchor=\"middle\" font-size=\"28\" font-weight=\"800\" fill=\"#ffffff\">?</text><g class=\"kid\" transform=\"translate(70,206) scale(0.95)\"><path d=\"M-7,-34 L-8,-4 M7,-34 L8,-4\" fill=\"none\" stroke=\"#1e3a8a\" stroke-width=\"10\" stroke-linecap=\"round\"/><path d=\"M-11,-60 L-22,-36 M11,-60 L30,-52\" fill=\"none\" stroke=\"#fed7aa\" stroke-width=\"7\" stroke-linecap=\"round\"/><path d=\"M-14,-58 Q-14,-67 -6,-67 L6,-67 Q14,-67 14,-58 L15,-31 L-15,-31 Z\" fill=\"#f97316\" stroke=\"#7c2d12\" stroke-width=\"1.5\"/><circle cx=\"0\" cy=\"-82\" r=\"16\" fill=\"#fed7aa\" stroke=\"#7c2d12\" stroke-width=\"1.5\"/><path d=\"M-16,-82 A16,16 0 0 1 16,-82 Q8,-92 0,-91 Q-8,-92 -16,-82 Z\" fill=\"#1e293b\"/><circle cx=\"-5.5\" cy=\"-80\" r=\"1.9\" fill=\"#1e293b\"/><circle cx=\"5.5\" cy=\"-80\" r=\"1.9\" fill=\"#1e293b\"/><path d=\"M-4.5,-73.5 Q0,-69.5 4.5,-73.5\" fill=\"none\" stroke=\"#7c2d12\" stroke-width=\"1.8\" stroke-linecap=\"round\"/></g><g class=\"kid\" transform=\"translate(138,214) scale(0.95)\"><path d=\"M-7,-34 L-8,-4 M7,-34 L8,-4\" fill=\"none\" stroke=\"#1e3a8a\" stroke-width=\"10\" stroke-linecap=\"round\"/><path d=\"M-11,-60 L-22,-36 M11,-60 L22,-36\" fill=\"none\" stroke=\"#fed7aa\" stroke-width=\"7\" stroke-linecap=\"round\"/><path d=\"M-14,-58 Q-14,-67 -6,-67 L6,-67 Q14,-67 14,-58 L15,-31 L-15,-31 Z\" fill=\"#3b82f6\" stroke=\"#7c2d12\" stroke-width=\"1.5\"/><circle cx=\"-17\" cy=\"-76\" r=\"6\" fill=\"#1e293b\"/><circle cx=\"17\" cy=\"-76\" r=\"6\" fill=\"#1e293b\"/><circle cx=\"0\" cy=\"-82\" r=\"16\" fill=\"#fed7aa\" stroke=\"#7c2d12\" stroke-width=\"1.5\"/><path d=\"M-16,-82 A16,16 0 0 1 16,-82 Q8,-92 0,-91 Q-8,-92 -16,-82 Z\" fill=\"#1e293b\"/><circle cx=\"-5.5\" cy=\"-80\" r=\"1.9\" fill=\"#1e293b\"/><circle cx=\"5.5\" cy=\"-80\" r=\"1.9\" fill=\"#1e293b\"/><path d=\"M-4.5,-73.5 Q0,-69.5 4.5,-73.5\" fill=\"none\" stroke=\"#7c2d12\" stroke-width=\"1.8\" stroke-linecap=\"round\"/></g><g class=\"kid\" transform=\"translate(262,212) scale(0.95)\"><path d=\"M-7,-34 L-8,-4 M7,-34 L8,-4\" fill=\"none\" stroke=\"#1e3a8a\" stroke-width=\"10\" stroke-linecap=\"round\"/><path d=\"M-11,-60 L-28,-54 M11,-60 L22,-36\" fill=\"none\" stroke=\"#fed7aa\" stroke-width=\"7\" stroke-linecap=\"round\"/><path d=\"M-14,-58 Q-14,-67 -6,-67 L6,-67 Q14,-67 14,-58 L15,-31 L-15,-31 Z\" fill=\"#a78bfa\" stroke=\"#7c2d12\" stroke-width=\"1.5\"/><circle cx=\"0\" cy=\"-82\" r=\"16\" fill=\"#fed7aa\" stroke=\"#7c2d12\" stroke-width=\"1.5\"/><path d=\"M-16,-82 A16,16 0 0 1 16,-82 Q8,-92 0,-91 Q-8,-92 -16,-82 Z\" fill=\"#1e293b\"/><circle cx=\"-5.5\" cy=\"-80\" r=\"1.9\" fill=\"#1e293b\"/><circle cx=\"5.5\" cy=\"-80\" r=\"1.9\" fill=\"#1e293b\"/><path d=\"M-4.5,-73.5 Q0,-69.5 4.5,-73.5\" fill=\"none\" stroke=\"#7c2d12\" stroke-width=\"1.8\" stroke-linecap=\"round\"/></g><g class=\"kid\" transform=\"translate(334,204) scale(0.95)\"><path d=\"M-7,-34 L-8,-4 M7,-34 L8,-4\" fill=\"none\" stroke=\"#1e3a8a\" stroke-width=\"10\" stroke-linecap=\"round\"/><path d=\"M-11,-60 L-22,-36 M11,-60 L22,-36\" fill=\"none\" stroke=\"#fed7aa\" stroke-width=\"7\" stroke-linecap=\"round\"/><path d=\"M-14,-58 Q-14,-67 -6,-67 L6,-67 Q14,-67 14,-58 L15,-31 L-15,-31 Z\" fill=\"#facc15\" stroke=\"#7c2d12\" stroke-width=\"1.5\"/><circle cx=\"-17\" cy=\"-76\" r=\"6\" fill=\"#1e293b\"/><circle cx=\"17\" cy=\"-76\" r=\"6\" fill=\"#1e293b\"/><circle cx=\"0\" cy=\"-82\" r=\"16\" fill=\"#fed7aa\" stroke=\"#7c2d12\" stroke-width=\"1.5\"/><path d=\"M-16,-82 A16,16 0 0 1 16,-82 Q8,-92 0,-91 Q-8,-92 -16,-82 Z\" fill=\"#1e293b\"/><circle cx=\"-5.5\" cy=\"-80\" r=\"1.9\" fill=\"#1e293b\"/><circle cx=\"5.5\" cy=\"-80\" r=\"1.9\" fill=\"#1e293b\"/><path d=\"M-4.5,-73.5 Q0,-69.5 4.5,-73.5\" fill=\"none\" stroke=\"#7c2d12\" stroke-width=\"1.8\" stroke-linecap=\"round\"/></g><circle cx=\"196\" cy=\"198\" r=\"12\" fill=\"#fff\" stroke=\"#1e293b\" stroke-width=\"3\"/><path d=\"M196,191 l6,5 l-2,7 h-8 l-2,-7 Z\" fill=\"#1e293b\"/></svg>",
   "alt": {
    "vi": "Các bạn chơi trên sân rộng, phía xa có mây đen và tiếng sấm, trời chưa mưa.",
    "en": "Children play on a wide field; a dark cloud thunders far away, with no rain yet."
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
