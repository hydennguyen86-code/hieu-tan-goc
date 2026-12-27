/* Lesson: b10-biomolecules — Nước và các phân tử sinh học (Sinh học 10, Chương 1, Bài 4–5). */
/* Kiến thức chuẩn của chương trình Sinh học 10; mọi số liệu, tên người, tình huống là giả sử, tự đặt. Không chép câu chữ hay bài tập của sách.
 * Không dùng câu sinh theo tham số (hình phải vẽ theo từng tình huống). Không dùng PhET. Hình vẽ từ số liệu, test đo lại từ SVG.
 * Video: tên và link lấy từ YouTube ngày 2026-12-27, chưa ai xem hết. */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card, M = KL.widgets['b10-biomolecules/brick-lab'].model, D = M.draw;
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
  var hex = M.hex, link = M.link;
  /** Starch: all beads the same way up. Cellulose: every other bead flipped (a mark shows which side is up). */
  function sugar(x, y, n, flip) { var s = '', i, up; for (i = 1; i < n; i++) s += link(x + (i - 1) * 48, y, x + i * 48, y); for (i = 0; i < n; i++) { up = !flip || i % 2 === 0; s += hex(x + i * 48, y, 19) + '<circle class="oh" cx="' + (x + i * 48) + '" cy="' + (y + (up ? -8 : 8)) + '" r="5" fill="' + RED + '"/>'; } return s; }
  function water(x, y) { return dot(x, y, 24, '#fca5a5') + dot(x - 23, y + 17, 9, '#fff') + dot(x + 23, y + 17, 9, '#fff'); }
  /** Folded chain: a loop of beads; o = oily ones inside. */
  function fold(x, y, k) { var s = '', i, a; for (i = 0; i < 10; i++) { a = Math.PI * 2 * i / 10; s += dot(r1(x + 46 * k * Math.cos(a)), r1(y + 46 * k * Math.sin(a)), r1(9 * k), '#60a5fa'); } for (i = 0; i < 5; i++) { a = Math.PI * 2 * i / 5; s += dot(r1(x + 20 * k * Math.cos(a)), r1(y + 20 * k * Math.sin(a)), r1(9 * k), '#facc15'); } return s; }
  function row(x, y, step, cols) { return path('M' + x + ',' + y + ' H' + (x + step * (cols.length - 1)), INK, 4) + cols.map(function (c, i) { return dot(x + i * step, y, 13, c); }).join(''); }
  var A = '#60a5fa', B = '#facc15', C = '#86efac', D = '#f9a8d4';

  var figHook = card('<path d="M40,84 H150 Q146,132 95,132 Q44,132 40,84 Z" fill="#fff" stroke="' + INK + '" stroke-width="3"/><path d="M46,82 Q94,30 144,82 Z" fill="#fef9c3" stroke="' + INK + '" stroke-width="3"/>' + tile(260, 34, 84, 98, '#fff') + path('M274,60 H330 M274,80 H330 M274,100 H312', '#94a3b8', 4) + lab(95, 158, 'chén cơm', 'a bowl of rice') + lab(302, 158, 'tờ giấy', 'a sheet of paper'), 194);

  /* learning part 1: water and chains */
  var figWater = card(water(104, 58) + dot(197, 60, 26, '#c4b5fd') + big(197, 68, '+', INK, 24) + water(290, 58) + big(104, 65, '−', INK, 21) + big(290, 65, '−', INK, 21) + lab(200, 118, 'nước vây lấy ion', 'water crowds an ion', BLUE), 154);
  var figJoin = card(hex(60, 62, 22) + big(100, 70, '+', INK) + hex(140, 62, 22) + go(176, 62, 212, 62, INK) + link(242, 62, 300, 62) + hex(242, 62, 20) + hex(300, 62, 20) + big(358, 70, 'H₂O', BLUE, 24) + lab(270, 116, 'mạch nối', 'joined'), 152);
  var figTwo = card(sugar(40, 46, 5, false) + sugar(40, 116, 5, true) + lab(328, 44, 'tinh bột', 'starch', ORANGE) + lab(328, 112, 'sợi giấy', 'paper fibre', GREEN), 154);

  /* learning part 2: proteins */
  var figAmino = card(row(60, 60, 47, [A, B, A, C, D, B, A]) + lab(200, 106, '20 loại hạt', '20 kinds of bead'), 142);
  var figFold = card(row(34, 74, 30, [A, B, A, B, A]) + go(176, 74, 218, 74, INK) + fold(290, 74, 1), 148);
  var figShape = card(fold(90, 76, 1) + '<path d="M210,40 H250 V64 H280 V88 H250 V112 H210 Z" fill="#86efac" stroke="' + INK + '" stroke-width="3"/><path d="M300,40 H350 V112 H300 V88 H330 V64 H300 Z" fill="#f9a8d4" stroke="' + INK + '" stroke-width="3"/>' + lab(280, 142, 'khớp như khoá', 'fits like a lock'), 178);

  /* learning part 3: lipids and nucleic acids */
  function lip(x, y, d) { return M.lipid(x, y, d); }
  var figLipid = card([0, 1, 2, 3, 4, 5, 6, 7].map(function (i) { return lip(50 + i * 22, 36, 1) + lip(50 + i * 22, 124, -1); }).join('') + lab(310, 40, 'đầu ưa nước', 'head: water', BLUE) + lab(306, 94, 'đuôi sợ nước', 'tails: oily', '#a16207'), 160);
  var figDna = card(path('M40,40 H360 M40,120 H360', INK, 5) + ['A', 'T', 'G', 'C', 'A', 'G'].map(function (b, i) { var x = 70 + i * 52, p = { A: 'T', T: 'A', G: 'C', C: 'G' }[b]; return big(x, 74, b, { A: RED, T: BLUE, G: GREEN, C: ORANGE }[b], 26) + big(x, 108, p, { A: RED, T: BLUE, G: GREEN, C: ORANGE }[p], 26); }).join(''), 156);

  /* questions */
  var figC1 = card(M.chains(6, 1, 44) + go(200, 70, 200, 94, INK) + [0, 1, 2, 3, 4, 5].map(function (i) { return hex(95 + i * 42, 118, 15); }).join('') + big(340, 90, 'H₂O ?', BLUE, 26), 150);
  function egg(x, w, y) { return '<ellipse cx="' + x + '" cy="76" rx="66" ry="42" fill="' + w + '" stroke="' + INK + '" stroke-width="3"/>' + dot(x, 72, 19, y); }
  var figC2 = card(egg(94, '#f1f5f9', '#f59e0b') + go(170, 76, 222, 76, RED) + egg(302, '#ffffff', '#fcd34d') + lab(94, 142, 'sống: trong', 'raw: clear') + lab(302, 142, 'chín: đục', 'cooked: white'), 178);
  var figP1 = card(tile(130, 30, 140, 110, '#bfdbfe') + '<rect x="131.5" y="31.5" width="137" height="34" fill="#facc15"/>' + lab(326, 48, 'dầu', 'oil', '#a16207') + lab(326, 106, 'nước', 'water', BLUE), 160);
  var figP2 = card(fold(100, 74, 1) + dot(120, 74, 11, RED) + go(172, 74, 222, 74, INK) + big(300, 88, '?', RED, 40), 146);
  function tails(x, bent) { var s = '', i, k; for (i = 0; i < 5; i++) { k = x + i * 24; s += path(bent ? 'M' + k + ',30 v34 l' + (i % 2 ? -14 : 14) + ',38' : 'M' + k + ',30 v74', '#ca8a04', 6); } return s; }
  var figP3 = card(tails(48, false) + tails(256, true) + lab(96, 132, 'mỡ bò', 'beef fat') + lab(304, 132, 'dầu ô liu', 'olive oil'), 168);
  var figP4 = card(path('M106,60 H134 M186,60 H214 M266,60 H294', INK, 4) + [0, 1, 2, 3].map(function (i) { return dot(80 + i * 80, 60, 24, '#fff') + big(80 + i * 80, 69, '?', RED, 28); }).join('') + lab(200, 118, 'mỗi chỗ: 20 lựa chọn', 'each spot: 20 choices'), 154);
  var figP5 = card([fold(50, 62, 0.72), row(118, 62, 20, [A, B, A, C]), fold(232, 38, 0.42) + fold(280, 38, 0.42) + fold(232, 87, 0.42) + fold(280, 87, 0.42), path('M336,30 q36,8 0,16 q-26,8 0,16 q36,8 0,16 q-26,8 0,16', BLUE, 6)].join('') + big(50, 142, '1', INK, 24) + big(148, 142, '2', INK, 24) + big(256, 142, '3', INK, 24) + big(344, 142, '4', INK, 24), 156);
  var figP6 = card(M.chains(5, 1, 56) + big(66, 64, '5 ×', INK, 26) + lab(130, 112, 'mỗi hạt: 180', 'each unit: 180') + big(310, 116, 'H₂O: 18', BLUE, 24), 150);
  function hair(x, b, shift) { var s = path('M' + x + ',30 q' + b + ',28 0,56 q' + -b + ',28 0,56', '#78350f', 7) + path('M' + (x + 46) + ',30 q' + b + ',28 0,56 q' + -b + ',28 0,56', '#78350f', 7); return s + [50, 86, 122].map(function (y) { return path('M' + (x + 6 + (y === 50 ? b * 0.45 : y === 122 ? -b * 0.45 : 0)) + ',' + y + ' h36', shift ? GREEN : RED, 5); }).join(''); }
  var figA1 = card(hair(80, 0, false) + go(168, 86, 222, 86, INK) + hair(270, 26, true), 170);
  var figA2 = card([0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11].map(function (i) { var a = Math.PI / 6 * i; return '<path d="M' + r1(130 + 40 * Math.cos(a)) + ',' + r1(84 + 40 * Math.sin(a)) + ' L' + r1(130 + 56 * Math.cos(a)) + ',' + r1(84 + 56 * Math.sin(a)) + '" stroke="#ca8a04" stroke-width="4"/>' + dot(r1(130 + 62 * Math.cos(a)), r1(84 + 62 * Math.sin(a)), 7, A); }).join('') + path('M112,84 q9,-16 18,0 q9,16 18,0', RED, 5) + dot(290, 60, 10, C) + path('M290,70 v44', '#ca8a04', 5) + lab(290, 140, 'xà phòng', 'soap', GREEN), 176);
  var figA3 = card(tile(24, 26, 160, 80, '#fef9c3') + tile(216, 26, 160, 80, '#fecaca') + big(104, 76, 'C, H, O', INK, 28) + big(296, 76, 'C, H, O, N', INK, 23) + lab(104, 134, 'cơm', 'rice') + lab(296, 134, 'trứng, đậu, cá', 'egg, beans, fish'), 170);
  var figSummary = card(sugar(40, 44, 3, false) + fold(230, 62, 0.8) + ['A', 'T', 'G'].map(function (b, i) { return big(310 + i * 28, 72, b, [RED, BLUE, GREEN][i], 28); }).join('') + lab(88, 100, 'đường', 'sugars') + lab(230, 136, 'khối protein', 'a protein') + big(338, 110, 'DNA', INK, 22), 172);

  function mc(id, kind, prompt, options, explain, figure) {   // options: [text, feedback, true for the right one]
    var o = { id: id, type: 'mcq', kind: kind, prompt: prompt, options: options.map(function (x) { var r = { text: x[0], feedback: x[1] }; if (x[2]) r.correct = true; return r; }), explain: explain };
    if (figure) o.figure = figure;
    return o;
  }

  KL.registerLesson({
    id: 'b10-biomolecules',
    version: 1,
    minutes: 40,
    summary: q('Con hiểu vì sao vài loại phân tử nhỏ nối lại thì thành tinh bột, giấy, protein, DNA, và vì sao hình dạng quyết định việc làm.', 'See how a few small molecules join into starch, paper, proteins and DNA, and why shape decides what they do.'),
    terms: [q('đơn phân', 'monomer'), q('liên kết peptide', 'peptide bond'), q('biến tính', 'denaturation'), q('phospholipid', 'phospholipid')],
    videos: [
      { kind: 'video', lang: 'vi', source: 'CoLearn', verified: '2026-12-27', title: q('Các phân tử sinh học, Sinh học 10', 'Biological molecules, grade 10 biology (Vietnamese)'), url: 'https://www.youtube.com/watch?v=SuhgIlqhWDQ' },
      { kind: 'video', lang: 'en', source: 'Amoeba Sisters', verified: '2026-12-27', title: q('Các phân tử sinh học (tiếng Anh)', 'Biomolecules (Updated 2023)'), url: 'https://www.youtube.com/watch?v=1Dx7LDwINLU' }
    ],
    steps: {
      hook: {
        scenario: q('Chén cơm và tờ giấy đều làm từ glucose, cùng một loại đường. Cơm nuôi được con. Giấy thì nhai mãi cũng không no.', 'A bowl of rice and a sheet of paper are both made of glucose, the very same sugar. Rice feeds you. Paper never will, however long you chew.'),
        prompt: q('Khác nhau ở đâu?', 'What makes the difference?'),
        figure: { svg: figHook, alt: q('Một chén cơm và một tờ giấy.', 'A bowl of rice and a sheet of paper.') },
        options: [
          { text: q('Giấy không chứa năng lượng', 'Paper holds no energy') },
          { text: q('Cách nối các hạt glucose', 'How the glucose units are joined') },
          { text: q('Giấy có chất độc', 'Paper is poisonous') }
        ],
        answer: 1,
        reveal: q('Giấy cháy được, nên nó có đủ năng lượng. Chỉ khác là trong giấy, các hạt glucose nối theo kiểu lật qua lật lại, và cơ thể con không có dụng cụ nào cắt được kiểu nối ấy. Trong sự sống, gạch thường giống nhau; cách xây mới là chuyện lớn.', 'Paper burns, so it has plenty of energy. But in paper the glucose units are joined flipped over, one up and one down, and your body has no tool that can cut such joins. In living things the bricks are often the same; how they are put together is what counts.')
      },
      explore: {
        intro: q('Con đoán trước, kết quả hiện sau. Mỗi câu chỉ tính lần đoán đầu.', 'Guess first, then see the result. Only the first guess of each case counts.'),
        widget: 'b10-biomolecules/brick-lab',
        tasks: [
          { id: 'b10bi-t1', auto: true, text: q('Mở Nối và cắt. Đoán đúng ngay lần đầu ở 4 câu.', 'Open Join and cut. Get 4 cases right on the first guess.') },
          { id: 'b10bi-t2', auto: true, text: q('Mở Gặp nước thì sao? Đoán đúng ngay lần đầu ở 4 câu.', 'Open What does water do? Get 4 cases right on the first guess.') },
          { id: 'b10bi-t3', auto: false, text: q('Tự trả lời rồi đánh dấu: bữa trưa nay của con có tinh bột, protein và lipid ở món nào?', 'Answer for yourself, then tick: which parts of your lunch today held starch, protein and lipid?') }
        ]
      },
      why: {
        blocks: [
          {
            type: 'chain',
            title: q('Nước và những mạch đường', 'Water and sugar chains'),
            items: [
              { svg: figWater, alt: q('Đầu âm của các phân tử nước quay về phía ion dương.', 'Water molecules turn their negative ends to a positive ion.'), text: q('Nước **phân cực**: đầu O hơi âm, đầu H hơi dương. Nhờ vậy nó bám được vào ion và đường, chở chúng đi.', 'Water is **polar**: the O end slightly negative, the H end slightly positive. So it clings to ions and sugars and carries them.') },
              { svg: figJoin, alt: q('Hai hạt glucose nối lại và nhả H₂O.', 'Two glucose units join and set H₂O free.'), text: q('Hạt nhỏ gọi là **đơn phân**. Khi hai hạt nối vào nhau, một phân tử nước được nhả ra.', 'Each small unit is a **monomer**. When two of them join, one water molecule is set free.') },
              { svg: figTwo, alt: q('Tinh bột: các hạt cùng chiều. Cellulose: cứ một hạt lại lật ngược.', 'Starch: all units the same way up. Cellulose: every other one flipped.'), text: q('Tinh bột: các glucose cùng chiều. Cellulose: cứ một hạt lại lật ngược, nên mạch thẳng, bó chặt thành sợi cứng.', 'In starch all glucose units face one way. In cellulose every other one is flipped, so chains lie straight and pack into tough fibres.') }
            ]
          },
          { type: 'check', question: mc('b10bi-c1', 'predict',
            q('Khi con tiêu hoá cơm, enzyme cắt mạch tinh bột thành từng hạt glucose rời. Lúc ấy chuyện gì xảy ra với nước?', 'As you digest rice, enzymes cut starch into single glucose units. What happens to water then?'),
            [
              [q('Nước được nhả ra thêm', 'More water is set free'), q('Lúc nối thì nhả ra. Lúc cắt là đi chiều nào?', 'Joining sets it free. Which way does cutting go?')],
              [q('Nước bị dùng vào mỗi chỗ cắt', 'Water is used up at each cut'), q('Cắt là làm ngược lại việc nối.', 'Cutting is joining run backwards.'), true],
              [q('Nước không liên quan gì', 'Water has nothing to do with it'), q('Lúc nối, mỗi chỗ nối đã mất đi cái gì?', 'What was lost at each join when the chain was made?')],
              [q('Nước tách thành oxygen và hydrogen', 'Water splits into oxygen gas and hydrogen gas'), q('Trong bụng con có sủi ra khí hydrogen khi ăn cơm không?', 'Does rice make hydrogen gas bubble in your tummy?')]
            ],
            q('Vì thế phản ứng này tên là thuỷ phân: “thuỷ” là nước, “phân” là chia ra.', 'That is why it is called hydrolysis: “hydro” is water and “lysis” is splitting.'),
            { svg: figC1, alt: q('Mạch sáu hạt bị cắt thành sáu hạt rời, H₂O có dấu hỏi.', 'A chain of six cut into six loose units, H₂O with a question mark.') }) },
          {
            type: 'chain',
            title: q('Protein: chuỗi biết tự gấp', 'Proteins: chains that fold themselves'),
            items: [
              { svg: figAmino, alt: q('Một chuỗi hạt nhiều màu.', 'A chain of beads in several colours.'), text: q('Protein là chuỗi **amino acid** nối bằng liên kết peptide. Có 20 loại hạt, xếp theo thứ tự nào cũng được.', 'A protein is a chain of **amino acids** joined by peptide bonds. There are 20 kinds of bead, in any order.') },
              { svg: figFold, alt: q('Chuỗi gấp lại: hạt vàng vào trong, hạt xanh ra ngoài.', 'The chain folds: yellow beads inside, blue ones outside.'), text: q('Trong nước, hạt sợ nước trốn vào trong, hạt ưa nước quay ra ngoài. Thế là chuỗi tự gấp thành một khối.', 'In water the water-hating beads hide inside and the water-loving ones face out. So the chain folds itself into a lump.') },
              { svg: figShape, alt: q('Một khối gấp, bên cạnh hai miếng khớp vào nhau.', 'A folded lump, and two pieces that fit together.'), text: q('Khối ấy có chỗ lồi chỗ lõm riêng, chỉ khớp với vài chất. **Hình dạng** quyết định protein làm được việc gì.', 'The lump has its own bumps and hollows, which fit only a few substances. **Shape** decides what a protein can do.') }
            ]
          },
          { type: 'check', question: mc('b10bi-c2', 'explain',
            q('Lòng trắng trứng sống trong và lỏng. Luộc lên thì trắng đục và đặc, để nguội cũng không lỏng lại. Vì sao?', 'Raw egg white is clear and runny. Boiled, it turns white and firm, and it stays so when it cools. Why?'),
            [
              [q('Vì nước trong lòng trắng đã bay hơi hết sạch', 'Because all the water in the white has boiled away'), q('Trứng luộc còn nguyên vỏ. Nước đi đâu được?', 'The shell is still whole. Where could the water go?')],
              [q('Vì nhiệt cắt rời hết các amino acid', 'Because heat cut every amino acid loose'), q('Nếu thành hạt rời thì nó đặc lại hay loãng ra?', 'If it were loose units, would it get firmer or thinner?')],
              [q('Vì chuỗi protein bung ra rồi rối vào nhau', 'Because the chains came open and tangled'), q('Nóng làm đứt các lực yếu giữ khối gấp. Mớ rối thì khó tự gỡ.', 'Heat breaks the weak forces that hold the fold. A tangle hardly undoes itself.'), true],
              [q('Vì protein đã biến thành tinh bột', 'Because the protein turned into starch'), q('Tinh bột làm từ glucose. Trong lòng trắng có glucose nhiều vậy không?', 'Starch is made of glucose. Is there that much in egg white?')]
            ],
            q('Chuyện này gọi là biến tính. Ăn trứng chín vẫn đủ chất, vì các amino acid còn nguyên.', 'This is called denaturation. Cooked egg is just as nourishing, as its amino acids are still there.'),
            { svg: figC2, alt: q('Trứng sống lòng trắng trong, trứng chín lòng trắng đục.', 'Raw egg with a clear white; cooked egg with an opaque white.') }) },
          {
            type: 'chain',
            title: q('Hai nhóm còn lại', 'The other two groups'),
            items: [
              { svg: figLipid, alt: q('Phospholipid xếp hai lớp: đầu ra ngoài, đuôi vào trong.', 'Phospholipids in a double sheet: heads out, tails in.'), text: q('**Lipid** không phải chuỗi hạt. Phospholipid có đầu ưa nước và đuôi sợ nước, nên tự xếp thành màng bọc tế bào.', '**Lipids** are not bead chains. A phospholipid has a head that likes water and tails that do not, so it builds membranes.') },
              { svg: figDna, alt: q('Hai mạch DNA, A cặp với T, G cặp với C.', 'Two DNA strands, A paired with T and G with C.'), text: q('**DNA và RNA** chỉ dùng bốn loại hạt. Chúng không xây gì cả: thứ tự các hạt là bản ghi cách làm protein.', '**DNA and RNA** use just four kinds of bead. They build nothing: their order records how to make proteins.') }
            ]
          },
          { type: 'callout', kind: 'real', text: q('Bệnh hồng cầu hình liềm: chỉ một amino acid bị đổi trong chuỗi 146 hạt của hemoglobin, cả hồng cầu bị méo.', 'Sickle cell disease: one amino acid changed in a hemoglobin chain of 146 bends the whole red blood cell.') }
        ]
      },
      summary: {
        figure: { svg: figSummary, alt: q('Mạch đường, khối protein và chữ A, T, G của DNA.', 'A sugar chain, a protein lump and the letters A, T, G of DNA.') },
        keyPoints: [
          { svg: figJoin, alt: q('Hai hạt nối lại, nhả nước.', 'Two units join and give off water.'), text: q('Nối thì nhả nước, cắt thì dùng nước.', 'Joining frees water; cutting uses it.') },
          { svg: figFold, alt: q('Chuỗi tự gấp.', 'The chain folds.'), text: q('Thứ tự hạt → cách gấp → việc làm.', 'Order of beads → fold → job.') },
          { svg: figLipid, alt: q('Màng hai lớp.', 'A double sheet.'), text: q('Phospholipid tự xếp thành màng tế bào.', 'Phospholipids line up into membranes.') }
        ],
        links: [
          { lesson: 'c10-intermolecular', note: q('Liên kết hydrogen và lực giữa các phân tử giữ protein và DNA đúng hình.', 'Hydrogen bonds and forces between molecules hold proteins and DNA in shape.') },
          { lesson: 'c9-starch-protein', note: q('Lớp 9 con đã biết tinh bột và protein là chuỗi dài; nay biết vì sao chúng khác nhau.', 'In grade 9 you met starch and protein as long chains; now you see why they differ.') },
          { lesson: 'b9-dna-gene', note: q('DNA lưu thông tin bằng thứ tự các hạt.', 'DNA stores information in the order of its beads.') }
        ]
      },
      practice: {
        questions: [
          mc('b10bi-p1', 'find-error',
            q('Nam nói: “Dầu ăn nổi thành lớp riêng, không tan trong nước, vì dầu nhẹ hơn nước.” Nam sai ở đâu?', 'Nam says: “Cooking oil forms its own layer and will not dissolve in water because it is lighter than water.” What is wrong?'),
            [
              [q('Dầu thật ra nặng hơn nước', 'Oil is really heavier than water'), q('Lớp nào nằm trên trong hình?', 'Which layer is on top in the picture?')],
              [q('Dầu có tan, chỉ là phải chờ thật lâu', 'Oil does dissolve; it just takes a very long time'), q('Chai dầu giấm để cả tháng thì có tan vào nhau không?', 'Does salad dressing left for a month become one liquid?')],
              [q('Nước lạnh quá nên dầu đông lại', 'The water is so cold that the oil sets'), q('Nước ấm thì dầu có tan không?', 'Does oil dissolve in warm water?')],
              [q('Không tan là do dầu không phân cực', 'It stays apart as it is not polar'), q('Rượu cũng nhẹ hơn nước mà tan rất tốt.', 'Alcohol is lighter than water too, yet it mixes perfectly.'), true]
            ],
            q('Nổi hay chìm là chuyện khối lượng riêng. Tan hay không là chuyện các phân tử có bám được nhau không.', 'Floating is about density. Dissolving is about whether the molecules can hold on to one another.'),
            { svg: figP1, alt: q('Lớp dầu vàng nằm trên lớp nước xanh.', 'A yellow layer of oil on top of blue water.') }),
          mc('b10bi-p2', 'what-if',
            q('Một đột biến thay một amino acid sợ nước nằm giữa lõi protein bằng một loại mang điện. Điều gì dễ xảy ra nhất?', 'A mutation swaps one water-hating amino acid deep inside a protein for a charged one. What is most likely?'),
            [
              [q('Không sao, vì đó chỉ là một hạt trong số hàng trăm hạt', 'Nothing much, as it is just one bead among hundreds'), q('Hạt ấy nằm ở lõi. Hạt mang điện có chịu ở chỗ không có nước không?', 'It sits in the core. Will a charged bead stay where there is no water?')],
              [q('Chuỗi dài gấp đôi', 'The chain becomes twice as long'), q('Thay một hạt thì số hạt có đổi không?', 'If one bead is swapped, does the count change?')],
              [q('Khối gấp sai hình nên hỏng việc', 'It folds wrongly and cannot do its job'), q('Hạt mang điện cứ đòi quay ra nước, kéo lệch cả lõi.', 'The charged bead keeps pulling towards water and warps the core.'), true],
              [q('Nó biến thành lipid', 'It turns into a lipid'), q('Vẫn là chuỗi amino acid mà.', 'It is still a chain of amino acids.')]
            ],
            q('Nếu đổi một hạt ở mặt ngoài thì thường nhẹ hơn. Vị trí quan trọng không kém loại hạt.', 'A swap on the outside is often milder. Where it sits matters as much as what it is.'),
            { svg: figP2, alt: q('Khối protein có một hạt đỏ trong lõi.', 'A protein lump with one red bead in its core.') }),
          mc('b10bi-p3', 'explain',
            q('Cùng để ở 25 °C, mỡ bò đặc cứng còn dầu ô liu lỏng, dù cả hai đều là chất béo. Vì sao?', 'At 25 °C beef fat is hard while olive oil is runny, though both are fats. Why?'),
            [
              [q('Vì dầu ô liu có pha thêm nước nên loãng', 'Because olive oil is thinned with some water'), q('Dầu và nước có trộn vào nhau được không?', 'Can oil and water mix?')],
              [q('Vì đuôi của dầu bị gập nên khó xếp khít', 'Because the oil’s tails are bent and pack badly'), q('Xếp thưa thì lực hút giữa các phân tử yếu, nên dễ chảy.', 'Loosely packed molecules attract less, so it melts easily.'), true],
              [q('Vì mỡ bò làm từ protein', 'Because beef fat is made of protein'), q('Đề nói cả hai là loại chất gì?', 'What does the question say they both are?')],
              [q('Vì dầu ô liu đến từ cây, mà mọi thứ từ cây đều lỏng', 'Because olive oil comes from a plant, and plant things are liquid'), q('Bơ ca cao trong thanh chocolate cũng từ cây mà.', 'Cocoa butter in a chocolate bar is from a plant too.')]
            ],
            q('Chỗ gập là một liên kết đôi C=C. Chất béo có chỗ gập gọi là chất béo không bão hoà.', 'The bend is a C=C double bond. Fats with such bends are called unsaturated.'),
            { svg: figP3, alt: q('Mỡ bò: các đuôi thẳng xếp đều. Dầu ô liu: các đuôi bị gập.', 'Beef fat: straight tails in neat rows. Olive oil: bent tails.') }),
          {
            id: 'b10bi-p4', type: 'numeric', kind: 'compute',
            prompt: q('Một chuỗi ngắn có 4 vị trí. Mỗi vị trí có thể là bất kì loại nào trong 20 loại amino acid. Có thể ghép được bao nhiêu chuỗi khác nhau?', 'A short chain has 4 spots. Each spot can be any of the 20 kinds of amino acid. How many different chains can be made?'),
            figure: { svg: figP4, alt: q('Bốn ô trống nối thành chuỗi, mỗi ô 20 lựa chọn.', 'Four empty spots in a chain, 20 choices each.') },
            answer: 160000, tolerance: 0, unit: q('chuỗi', 'chains'),
            commonErrors: [
              { value: 80, feedback: q('Con đã nhân số vị trí với số loại. Với mỗi lựa chọn ở ô đầu, ô thứ hai còn mấy lựa chọn?', 'You multiplied spots by kinds. For each choice in the first spot, how many are there for the second?') },
              { value: 400, feedback: q('Đó mới là hai ô đầu.', 'That is just the first two spots.') }
            ],
            wrongFeedback: q('Thử với hai ô trước: mỗi loại ở ô đầu đi được với mọi loại ở ô sau.', 'Try two spots first: each kind in the first goes with every kind in the next.'),
            hint: q('Nhân số lựa chọn của từng ô với nhau.', 'Multiply the choices of the spots together.'),
            explain: q('20 × 20 × 20 × 20 = 160\u00a0000. Protein thật dài hàng trăm hạt, nên số cách ghép coi như vô tận.', '20 × 20 × 20 × 20 = 160,000. Real proteins are hundreds of beads long, so the ways to build them are practically endless.')
          },
          {
            id: 'b10bi-p5', type: 'order', kind: 'predict',
            prompt: q('Bốn hình là bốn giai đoạn khi tế bào làm ra hemoglobin, bị xáo trộn. Xếp lại từ đầu tới cuối.', 'The pictures show four stages as a cell makes hemoglobin, mixed up. Put them in order from first to last.'),
            figure: { svg: figP5, alt: q('Hình 1: một khối gấp. Hình 2: chuỗi thẳng. Hình 3: bốn khối ghép lại. Hình 4: đoạn xoắn.', 'Picture 1: one folded lump. Picture 2: a straight chain. Picture 3: four lumps together. Picture 4: a coil.') },
            items: [
              { text: q('Hình 2', 'Picture 2') },
              { text: q('Hình 4', 'Picture 4') },
              { text: q('Hình 1', 'Picture 1') },
              { text: q('Hình 3', 'Picture 3') }
            ],
            wrongFeedback: q('Đi từ đơn giản tới phức tạp: phải có chuỗi thì mới có cái để cuộn.', 'Go from simple to complex: you need a chain before anything can coil.'),
            hint: q('Bốn khối ghép lại là bước cuối.', 'Four lumps joining is the last step.'),
            explain: q('Đó là bốn bậc cấu trúc: chuỗi, xoắn, khối gấp, rồi nhiều khối ghép lại. Không phải protein nào cũng có bậc bốn.', 'These are the four levels of structure: chain, coil, folded lump, then several lumps together. Not every protein has the fourth.')
          },
          mc('b10bi-p6', 'compute',
            q('Nối 5 phân tử glucose (phân tử khối 180) thành một mạch thẳng. Nước có phân tử khối 18. Phân tử khối của mạch là bao nhiêu?', 'Join 5 glucose molecules (molecular mass 180) into one straight chain. Water has molecular mass 18. What is the mass of the chain?'),
            [
              [q('828', '828'), q('5 × 180 trừ đi 4 phân tử nước.', '5 × 180 less 4 water molecules.'), true],
              [q('900', '900'), q('Có gì được nhả ra khi nối không?', 'Is anything set free as they join?')],
              [q('810', '810'), q('Đếm lại xem có mấy chỗ nối.', 'Count the joins again.')],
              [q('972', '972'), q('Nước được nhả ra hay được thêm vào?', 'Is water set free or added?')]
            ],
            q('Cứ n hạt thì có n − 1 chỗ nối, giống như số khoảng cách giữa các cột đèn.', 'With n beads there are n − 1 joins, like the gaps between lamp posts.'),
            { svg: figP6, alt: q('Mạch 5 hạt glucose; glucose 180, H₂O 18.', 'A chain of 5 glucose units; glucose 180, H₂O 18.') })
        ]
      },
      apply: {
        intro: q('Uốn tóc, rửa tay, chọn món ăn: đằng sau đều là hình dạng của những phân tử này.', 'Perming hair, washing hands, choosing food: behind each are the shapes of these molecules.'),
        questions: [
          mc('b10bi-a1', 'real-world',
            q('Tóc là các sợi protein, giữ với nhau bằng nhiều cầu nối ngang. Ở tiệm, thợ bôi thuốc, cuốn tóc, rồi bôi thuốc thứ hai. Tóc xoăn hàng tháng. Thuốc đã làm gì?', 'Hair is made of protein strands tied by many cross-links. At the salon, one lotion goes on, the hair is rolled, then a second lotion goes on. It stays curly for months. What did the lotions do?'),
            [
              [q('Cắt cầu nối ngang, rồi nối lại ở chỗ mới', 'Cut the links and tied them elsewhere'), q('Thuốc đầu cắt, thuốc sau nối. Cầu mới giữ tóc theo lõi cuốn.', 'The first cuts, the second ties. New links keep the shape of the roller.'), true],
              [q('Thêm một lớp keo cứng bọc bên ngoài từng sợi tóc', 'Coated each hair with a layer of stiff glue'), q('Lớp keo thì gội vài lần là hết. Tóc uốn giữ được bao lâu?', 'Glue washes out in a few days. How long does a perm last?')],
              [q('Làm tóc mọc ra đã xoăn sẵn', 'Made the hair grow out curly'), q('Phần tóc mới mọc sau khi uốn thẳng hay xoăn?', 'Is the hair that grows after a perm straight or curly?')],
              [q('Đổi protein thành chất béo', 'Turned the protein into fat'), q('Tóc uốn xong vẫn là tóc mà.', 'Permed hair is still hair.')]
            ],
            q('Ép tóc ở nhà chỉ làm đứt các liên kết hydrogen, nên gặp nước là tóc trở lại như cũ.', 'A flat iron at home breaks just hydrogen bonds, so the hair goes back once it gets wet.'),
            { svg: figA1, alt: q('Sợi thẳng có cầu đỏ; sợi cong có cầu xanh ở chỗ khác.', 'Straight strands with red links; wavy strands with green links in other places.') }),
          mc('b10bi-a2', 'connect',
            q('Virus cúm có một lớp vỏ làm từ phospholipid. Phân tử xà phòng cũng có một đầu ưa nước và một đuôi ưa dầu. Vì sao rửa tay với xà phòng 20 giây lại hạ được virus?', 'A flu virus wears a coat made of phospholipid. A soap molecule also has a head that likes water and a tail that likes oil. Why does washing with soap for 20 seconds beat the virus?'),
            [
              [q('Xà phòng đầu độc bộ não của virus', 'Soap poisons the brain of the virus'), q('Virus có não không?', 'Does a virus have a brain?')],
              [q('Xà phòng làm nước nóng lên đủ để luộc chín virus', 'Soap heats the water enough to cook the virus'), q('Khi rửa tay con có thấy nước nóng lên không?', 'Does the water get hot as you wash?')],
              [q('Xà phòng đổi gene của virus thành protein', 'Soap turns the genes of the virus into protein'), q('Xà phòng có chạm được tới bên trong khi vỏ còn nguyên không?', 'Can soap reach the inside while the coat is whole?')],
              [q('Đuôi xà phòng chen vào lớp vỏ làm vỏ vỡ ra', 'Soap tails wedge in and break the coat'), q('Đuôi ưa dầu tìm tới đuôi ưa dầu.', 'Oil-loving tails seek oil-loving tails.'), true]
            ],
            q('Chen vào cần thời gian, nên phải chà đủ lâu. Virus không có lớp vỏ này thì khó diệt hơn, xà phòng chủ yếu cuốn chúng trôi đi.', 'Wedging in takes time, so rub long enough. Viruses without this coat are harder to kill; soap mostly rinses them away.'),
            { svg: figA2, alt: q('Virus tròn có vỏ gồm đầu xanh và đuôi vàng; bên cạnh là một phân tử xà phòng.', 'A round virus with a coat of blue heads and yellow tails; beside it a soap molecule.') }),
          {
            id: 'b10bi-a3', type: 'open', kind: 'explain',
            prompt: q('Một em bé ngày nào cũng ăn no cơm trắng nhưng gần như không có trứng, đậu hay cá. Em vẫn chậm lớn và hay ốm. Vì sao cơm không thay được?', 'A child eats plenty of plain rice every day but hardly any egg, beans or fish. The child still grows slowly and is often ill. Why can rice not take their place?'),
            figure: { svg: figA3, alt: q('Cơm chủ yếu có C, H, O; trứng, đậu, cá có thêm N.', 'Rice is mostly C, H, O; egg, beans and fish also have N.') },
            points: [
              q('Tinh bột chỉ có C, H, O, còn amino acid cần cả N.', 'Starch has just C, H and O, while amino acids need N too.'),
              q('Cơ bắp, enzyme, kháng thể đều là protein, phải xây từ amino acid.', 'Muscle, enzymes and antibodies are proteins built from amino acids.'),
              q('Có vài amino acid cơ thể không tự làm được, phải ăn vào.', 'Some amino acids the body cannot make; they must be eaten.')
            ],
            model: q('Cơm cho năng lượng nhưng tinh bột chỉ có C, H, O. Muốn làm cơ bắp, enzyme và kháng thể thì cần amino acid, có thêm N, và vài loại cơ thể không tự làm được. Thiếu trứng, đậu, cá thì thiếu gạch để xây.', 'Rice gives energy, but starch has just C, H and O. Muscle, enzymes and antibodies need amino acids, which contain N, and some the body cannot make. Without egg, beans or fish there are too few bricks to build with.'),
            explain: q('Ghép đậu với cơm cũng rất tốt: loại amino acid món này thiếu thì món kia có.', 'Beans with rice work well too: what one lacks in amino acids the other supplies.')
          }
        ],
        mission: q('Nhờ người lớn hâm ấm nửa ly sữa, rồi vắt vào vài giọt chanh và khuấy nhẹ. Sữa vón cục: acid đã làm protein mất dáng gấp. Ghi lại sau bao nhiêu giọt thì vón.', 'Ask an adult to warm half a glass of milk, then squeeze in drops of lemon and stir gently. It curdles: acid has undone the folds of the protein. Note how many drops it took.')
      },
      review: {
        cards: [
          { id: 'b10bi-r1', front: q('Nối hai đơn phân thì nhả ra gì?', 'What is set free when two monomers join?'), back: q('Một phân tử nước.', 'One water molecule.') },
          { id: 'b10bi-r2', front: q('Tinh bột và cellulose giống và khác nhau ở đâu?', 'How are starch and cellulose alike and different?'), back: q('Cùng từ glucose; ở cellulose cứ một hạt lại lật ngược.', 'Both are glucose; in cellulose every other unit is flipped.') },
          { id: 'b10bi-r3', front: q('Vì sao chuỗi protein tự gấp lại?', 'Why does a protein chain fold?'), back: q('Hạt sợ nước trốn vào trong, hạt ưa nước quay ra ngoài.', 'Water-hating beads hide inside; water-loving ones face out.') },
          { id: 'b10bi-r4', front: q('Biến tính protein là gì?', 'What is denaturation?'), back: q('Khối gấp bung ra và mất việc làm, còn chuỗi vẫn nguyên.', 'The fold comes undone and the job is lost, but the chain is whole.') },
          { id: 'b10bi-r5', front: q('Vì sao phospholipid xếp được thành màng?', 'Why do phospholipids form membranes?'), back: q('Đầu ưa nước quay ra, hai đuôi sợ nước quay vào nhau.', 'Heads face the water; the tails turn to each other.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
