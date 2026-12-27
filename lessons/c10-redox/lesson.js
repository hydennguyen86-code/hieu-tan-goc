/* Lesson: c10-redox — Số oxi hoá và phản ứng oxi hoá – khử (Hoá học 10, Chương 4, Bài 15). */
/* Kiến thức chuẩn của chương trình Hoá học 10; mọi số liệu, tên người, tình huống là giả sử, tự đặt. Không chép câu chữ hay bài tập của sách.
 * Không dùng câu sinh theo tham số (hình phải vẽ theo từng tình huống). Không dùng PhET. Hình vẽ từ số liệu, test đo lại từ SVG.
 * Video: tên và link lấy từ YouTube ngày 2026-12-27, chưa ai xem hết. */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card, M = KL.widgets['c10-redox/electron-lab'].model, D = M.draw;
  var path = D.path, dot = D.dot, r1 = D.r1;
  var INK = '#0f172a', RED = '#dc2626', BLUE = '#1d4ed8', GREEN = '#15803d', ORANGE = '#b45309', GREY = '#94a3b8';
  function nb(s) { return s.replace(/(\d) (kN|N|km\/h|m\/s²|m\/s|km|cm|kg|m|s|giây|seconds?)(?![a-zà-ỹ\/])/g, '$1\u00a0$2'); }
  function q(vi, en) { return { vi: nb(vi), en: nb(en) }; }
  function lab(x, y, vi, en, fill, anchor) { return S.t(x, y, nb(vi), nb(en), { size: 22, weight: 700, fill: fill || INK, anchor: anchor }); }
  function same(x, y, s, fill, size) { return S.t(x, y, nb(s), nb(s), { size: size || 22, weight: 800, fill: fill || INK }); }
  function go(x1, y1, x2, y2, c, w) { return S.arrow(x1, y1, x2, y2, c || BLUE, w || 6); }
  function ground(y, c) { return path('M12,' + y + ' H388', c || GREY, 4); }
  function person(x, y, c) { return dot(x, y - 40, 8, '#f2c79b') + path('M' + x + ',' + (y - 30) + ' V' + (y - 14), c, 10, ' stroke-linecap="round"') + path('M' + (x - 6) + ',' + y + ' L' + x + ',' + (y - 13) + ' L' + (x + 6) + ',' + y, INK, 4, ' stroke-linejoin="round"'); }

  function big(x, y, s, fill, size) { return S.t(x, y, s, s, { size: size || 28, weight: 800, fill: fill || INK }); }
  function tile(x, y, w, h, c) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="8" fill="' + (c || '#fff') + '" stroke="' + INK + '" stroke-width="2.5"/>'; }
  function atom(x, y, r, c, s) { return dot(x, y, r, c) + big(x, y + 9, s, INK, 25); }
  function e(x, y) { return '<circle class="e" cx="' + x + '" cy="' + y + '" r="7" fill="#2563eb"/>'; }
  function flame(x, y, k) { return path('M' + x + ',' + y + ' q' + (-26 * k) + ',' + (-22 * k) + ' 0,' + (-62 * k) + ' q' + (26 * k) + ',' + (40 * k) + ' 0,' + (62 * k) + ' z', '#ea580c', 5) + dot(x, y - 14 * k, 7 * k, '#fde047'); }
  function nail(x, y, c) { return '<rect x="' + (x - 6) + '" y="' + y + '" width="12" height="78" fill="' + c + '" stroke="' + INK + '" stroke-width="2"/><rect x="' + (x - 16) + '" y="' + (y - 8) + '" width="32" height="10" fill="' + c + '" stroke="' + INK + '" stroke-width="2"/>'; }
  function gives(x1, x2, y, n) { var s = go(x1, y, x2, y, BLUE), i; for (i = 0; i < n; i++) s += e((x1 + x2) / 2 + (i - (n - 1) / 2) * 20, y - 20); return s; }

  var sparks = ''; [0, 1, 2, 3, 4, 5, 6, 7].forEach(function (i) { var a = Math.PI / 4 * i; sparks += path('M' + r1(292 + 18 * Math.cos(a)) + ',' + r1(66 + 18 * Math.sin(a)) + ' L' + r1(292 + 44 * Math.cos(a)) + ',' + r1(66 + 44 * Math.sin(a)), '#ea580c', 5); });
  var figHook = card(nail(100, 28, '#c2703d') + dot(94, 60, 5, '#7c2d12') + dot(105, 82, 6, '#7c2d12') + sparks + dot(292, 66, 12, '#fde047') + lab(100, 146, 'gỉ: vài tháng', 'rust: months', ORANGE) + lab(292, 146, 'cháy: vài giây', 'burning: seconds', RED), 182);

  /* learning part 1: keeping count */
  var figDef = card(atom(90, 74, 24, '#fff', 'H') + atom(200, 74, 38, '#fca5a5', 'O') + atom(310, 74, 24, '#fff', 'H') + go(120, 74, 156, 74, BLUE) + go(280, 74, 244, 74, BLUE) + big(90, 34, '+1', RED, 25) + big(200, 26, '−2', BLUE, 25) + big(310, 34, '+1', RED, 25), 126);
  var figRules = card([['Fe', '0', 60], ['H', '+1', 153], ['O', '−2', 246], ['Na⁺', '+1', 339]].map(function (r) { return tile(r[2] - 36, 56, 72, 54, '#fff') + big(r[2], 93, r[0]) + big(r[2], 38, r[1], r[1] === '0' ? INK : BLUE, 26); }).join('') + lab(68, 140, 'đơn chất', 'element') + lab(200, 140, 'hợp chất', 'compound') + lab(335, 140, 'ion đơn', 'simple ion'), 176);
  var figSum = card(M.formula(110, 94, [['C', 1, 4], ['O₂', 2, -2]], null) + same(290, 60, '+4 − 2·2', INK, 26) + same(290, 98, '= 0', GREEN, 28), 130);

  /* learning part 2: give and take */
  var figGive = card(atom(80, 62, 34, '#cbd5e1', 'Zn') + gives(126, 226, 62, 2) + same(290, 72, 'Zn²⁺', RED, 32) + same(80, 134, '0', INK, 28) + go(150, 126, 226, 126, RED) + same(290, 134, '+2', RED, 28), 156);
  var figTake = card(same(80, 72, 'Cu²⁺', BLUE, 32) + same(136, 72, '+', INK, 30) + e(162, 62) + e(182, 62) + go(204, 62, 246, 62, BLUE) + atom(290, 62, 34, '#fdba74', 'Cu') + same(80, 134, '+2', INK, 28) + go(150, 126, 226, 126, BLUE) + same(290, 134, '0', BLUE, 28), 156);
  function row(y, n, k, s, c) { var t = '', i, j, w = 300 / n; for (i = 0; i < n; i++) { t += tile(80 + i * w, y, w - 8, 44, c); for (j = 0; j < k; j++) t += e(80 + i * w + (w - 8) * (j + 1) / (k + 1), y + 22); } return big(42, y + 31, s) + t; }
  var figBalance = card(row(20, 4, 3, 'Al', '#e2e8f0') + row(84, 3, 4, 'O₂', '#fee2e2'), 148);

  /* learning part 3: around us */
  var figCell = card(tile(40, 60, 130, 84, '#e0f2fe') + '<rect x="62" y="40" width="20" height="88" fill="#cbd5e1" stroke="' + INK + '" stroke-width="2"/><rect x="128" y="40" width="20" height="88" fill="#fdba74" stroke="' + INK + '" stroke-width="2"/>' + path('M72,40 V18 H280 V46 M280,90 V120 H190 V30 H138 V40', INK, 4) + dot(280, 68, 22, '#fde047') + e(110, 18) + e(160, 18) + e(210, 18) + lab(344, 74, 'đèn', 'lamp', ORANGE), 160);
  var figO2 = card(flame(60, 116, 1.3) + nail(200, 32, '#c2703d') + path('M320,30 V62 M320,62 q-34,-8 -38,40 q6,14 32,2 z M320,62 q34,-8 38,40 q-6,14 -32,2 z', '#db2777', 5) + lab(60, 146, 'cháy', 'burning') + lab(200, 146, 'gỉ', 'rusting') + lab(320, 146, 'hô hấp', 'breathing'), 182);

  /* questions */
  var figC1 = card(M.formula(200, 94, [['H', 1, 1], ['N', 1, null], ['O₃', 3, -2]], null), 128);
  function beaker(x, c) { return '<rect x="' + x + '" y="56" width="110" height="90" fill="' + c + '"/>' + path('M' + x + ',30 V146 H' + (x + 110) + ' V30', INK, 4); }
  var figC2 = card(beaker(40, '#3b82f6') + nail(95, 24, '#cbd5e1') + go(172, 92, 228, 92, INK) + beaker(250, '#dbeafe') + nail(305, 24, '#cbd5e1') + '<rect x="297" y="58" width="16" height="46" fill="#ea580c"/>', 164);
  var figP1 = card(tile(12, 24, 182, 66, '#fee2e2') + tile(206, 24, 182, 66, '#dbeafe') + lab(103, 54, 'chất khử', 'reducing agent') + lab(297, 54, 'chất oxi hoá', 'oxidising agent') + gives(160, 240, 130, 2), 152);
  var figP2 = card('<rect x="10" y="36" width="380" height="114" fill="#bae6fd"/>' + path('M40,20 L70,110 H330 L360,20 Z', INK, 4) + '<path d="M40,20 L70,110 H330 L360,20 Z" fill="#94a3b8"/>' + tile(110, 100, 60, 32, '#e2e8f0') + tile(230, 100, 60, 32, '#e2e8f0') + same(140, 124, 'Zn', RED, 24) + same(260, 124, 'Zn', RED, 24) + same(200, 66, 'Fe', INK, 32), 160);
  var figP3 = card(tile(30, 40, 110, 58, '#fef9c3') + big(85, 79, 'NaClO', INK, 26) + tile(260, 40, 110, 58, '#fee2e2') + big(315, 79, 'HCl') + big(200, 80, '+', INK, 30) + go(200, 96, 200, 122, RED) + same(200, 152, 'Cl₂', RED, 28) + big(110, 28, '+1', BLUE, 24) + big(325, 28, '−1', BLUE, 24), 166);
  var figP4 = card(tile(130, 20, 140, 120, '#fecaca') + big(200, 60, 'Fe₂O₃') + go(56, 116, 122, 116, INK) + big(56, 96, 'CO') + go(278, 48, 344, 48, INK) + big(334, 88, 'CO₂') + path('M160,128 q20,-22 40,0 q20,-22 40,0', '#ea580c', 6), 154);
  var figP5 = card(['CO₂', 'C', 'CH₄', 'CO'].map(function (s, i) { return tile(18 + i * 94, 34, 82, 58, '#fff') + big(59 + i * 94, 73, s, INK, 26); }).join(''), 126);
  var figP6 = card(beaker(130, '#e0f2fe') + path('M185,14 V130', '#ea580c', 8) + [[178, 78], [193, 90], [177, 104], [194, 116], [185, 130]].map(function (p) { return dot(p[0], p[1], 9, '#e5e7eb'); }).join('') + same(60, 90, 'Cu', ORANGE, 30) + go(98, 78, 172, 62, ORANGE) + same(320, 100, 'Ag', GREY, 30) + go(282, 92, 208, 104, GREY), 164);
  var figA1 = card(tile(110, 30, 170, 100, '#fecaca') + [[140, 60], [170, 90], [205, 58], [236, 92], [250, 56], [150, 108], [210, 112]].map(function (p) { return dot(p[0], p[1], 7, '#64748b'); }).join('') + same(50, 74, 'O₂', BLUE, 30) + go(74, 82, 132, 82, BLUE) + same(338, 90, '45 °C', RED, 28), 150);
  var figA2 = card(tile(24, 34, 130, 64, '#fef9c3') + lab(89, 62, 'thức ăn', 'food') + gives(166, 254, 66, 3) + tile(264, 34, 112, 64, '#dbeafe') + same(320, 78, '?', RED, 34) + lab(200, 124, 'năng lượng', 'energy', ORANGE), 162);
  function apple(x, c) { return dot(x, 70, 46, '#ef4444') + dot(x, 70, 38, c) + path('M' + x + ',24 q4,-14 14,-16', '#92400e', 5) + '<ellipse cx="' + (x - 7) + '" cy="72" rx="4" ry="9" fill="#78350f"/><ellipse cx="' + (x + 7) + '" cy="72" rx="4" ry="9" fill="#78350f"/>'; }
  var figA3 = card(apple(110, '#d6a56b') + apple(290, '#fef9c3') + lab(110, 146, 'để ngoài', 'left out') + lab(290, 146, 'bôi chanh', 'with lemon', GREEN), 182);
  var figSummary = card(same(66, 70, 'Zn', INK, 34) + gives(110, 280, 62, 2) + same(330, 70, 'Cu²⁺', BLUE, 32) + lab(76, 116, 'chất khử', 'reducer', RED) + lab(306, 116, 'chất oxi hoá', 'oxidiser', BLUE), 152);

  function mc(id, kind, prompt, options, explain, figure) {   // options: [text, feedback, true for the right one]
    var o = { id: id, type: 'mcq', kind: kind, prompt: prompt, options: options.map(function (x) { var r = { text: x[0], feedback: x[1] }; if (x[2]) r.correct = true; return r; }), explain: explain };
    if (figure) o.figure = figure;
    return o;
  }

  KL.registerLesson({
    id: 'c10-redox',
    version: 1,
    minutes: 40,
    summary: q('Con tính số oxi hoá, tìm ra ai cho và ai nhận electron, rồi dùng số electron để cân bằng phản ứng.', 'Work out oxidation numbers, find who gives and who takes electrons, then use the electron count to balance reactions.'),
    terms: [q('số oxi hoá', 'oxidation number'), q('chất khử', 'reducing agent'), q('chất oxi hoá', 'oxidising agent'), q('phản ứng oxi hoá – khử', 'redox reaction')],
    videos: [
      { kind: 'video', lang: 'vi', source: 'Tech12h', verified: '2026-12-27', title: q('Phản ứng oxi hoá – khử, Hoá học 10', 'Redox reactions, grade 10 chemistry (Vietnamese)'), url: 'https://www.youtube.com/watch?v=7VvBJrpQTiI' },
      { kind: 'video', lang: 'en', source: 'Melissa Maribel', verified: '2026-12-27', title: q('Oxi hoá và khử, giải từng bước (tiếng Anh)', 'Oxidation and Reduction (Redox) Reactions Step-by-Step Example'), url: 'https://www.youtube.com/watch?v=6gtcvqLmPo8' }
    ],
    steps: {
      hook: {
        scenario: q('Cây đinh sắt gỉ dần trong nhiều tháng. Mạt sắt trong que pháo bông cháy sáng rồi tắt sau vài giây.', 'An iron nail rusts slowly over months. Iron dust in a sparkler flares and is gone in seconds.'),
        prompt: q('Hai chuyện ấy giống nhau ở điểm nào?', 'What do the two have in common?'),
        figure: { svg: figHook, alt: q('Cây đinh gỉ và que pháo bông đang cháy.', 'A rusty nail and a burning sparkler.') },
        options: [
          { text: q('Đều cần có nước', 'Both need water') },
          { text: q('Electron của sắt chuyển sang oxygen', 'Electrons move from iron to oxygen') },
          { text: q('Sắt đều nhẹ đi', 'The iron gets lighter in both') }
        ],
        answer: 1,
        reveal: q('Cả hai đều là sắt trao electron cho oxygen, một bên chậm, một bên nhanh. Lửa bếp, pin điện thoại, hơi thở của con cũng là những cuộc trao electron như thế. Muốn theo dõi electron đi đâu, người ta dùng một cách đếm gọi là số oxi hoá.', 'In both, iron hands electrons to oxygen, slowly in one and fast in the other. A stove flame, a phone battery and your own breathing are electron trades too. To follow the electrons, chemists keep count with something called the oxidation number.')
      },
      explore: {
        intro: q('Con đoán trước, kết quả hiện sau. Mỗi câu chỉ tính lần đoán đầu.', 'Guess first, then see the result. Only the first guess of each case counts.'),
        widget: 'c10-redox/electron-lab',
        tasks: [
          { id: 'c10rx-t1', auto: true, text: q('Mở Tìm số còn thiếu. Đoán đúng ngay lần đầu ở 4 câu.', 'Open Find the number. Get 4 cases right on the first guess.') },
          { id: 'c10rx-t2', auto: true, text: q('Mở Ai cho electron? Đoán đúng ngay lần đầu ở 4 câu.', 'Open Who gives electrons? Get 4 cases right on the first guess.') },
          { id: 'c10rx-t3', auto: false, text: q('Tự trả lời rồi đánh dấu: có phản ứng nào chỉ có bên cho mà không có bên nhận không?', 'Answer for yourself, then tick: can a reaction have a giver but no taker?') }
        ]
      },
      why: {
        blocks: [
          {
            type: 'chain',
            title: q('Cách đếm electron', 'Keeping count of electrons'),
            items: [
              { svg: figDef, alt: q('Trong H₂O, electron tính hết về O: H là +1, O là −2.', 'In H₂O the electrons are all counted for O: H is +1 and O is −2.'), text: q('Ta giả vờ mọi electron chung đều thuộc về nguyên tử âm điện hơn. Điện tích tính ra gọi là **số oxi hoá**.', 'Pretend every shared electron belongs to the more electronegative atom. The charge you get is the **oxidation number**.') },
              { svg: figRules, alt: q('Fe đơn chất 0, H +1, O −2, ion Na⁺ +1.', 'Element Fe 0, H +1, O −2, ion Na⁺ +1.'), text: q('Đơn chất là 0. Trong hợp chất, H thường +1 và O thường −2. Ion đơn thì bằng điện tích của nó.', 'An element is 0. In compounds H is usually +1 and O usually −2. A simple ion equals its charge.') },
              { svg: figSum, alt: q('CO₂: +4 và hai lần −2 cộng lại bằng 0.', 'CO₂: +4 and twice −2 add up to 0.'), text: q('Cộng mọi số trong một phân tử thì phải được 0. Nhờ vậy, biết các số kia là tìm được số còn lại.', 'All the numbers in a molecule must add up to 0. So if you know the others, you can find the missing one.') }
            ]
          },
          { type: 'check', question: mc('c10rx-c1', 'predict',
            q('HNO₃ dùng để làm phân đạm. Con dùng H và O đã biết để tìm số oxi hoá của N.', 'HNO₃ is used to make fertiliser. Use the known H and O to find the oxidation number of N.'),
            [
              [q('Bằng +6', 'It is +6'), q('Con mới tính tới O. H cũng góp một phần đấy.', 'You counted just the O atoms. H adds its share too.')],
              [q('Bằng +5', 'It is +5'), q('+1 của H cộng +5 vừa bù hết −6 của ba O.', '+1 from H plus +5 exactly cancels −6 from three O.'), true],
              [q('Bằng +1', 'It is +1'), q('Trong công thức có mấy nguyên tử O?', 'How many O atoms are in the formula?')],
              [q('Bằng −3', 'It is −3'), q('Cạnh O, N hút được electron hay bị kéo mất?', 'Next to O, does N win electrons or lose them?')]
            ],
            q('Đó là mức cao nhất của N: cả năm electron ngoài cùng đều tính cho O.', 'That is the highest N can go: all five outer electrons are counted for O.'),
            { svg: figC1, alt: q('H +1, N dấu hỏi, O₃ mỗi nguyên tử −2.', 'H +1, N a question mark, O₃ with −2 for each atom.') }) },
          {
            type: 'chain',
            title: q('Cho và nhận luôn đi đôi', 'Giving and taking go together'),
            items: [
              { svg: figGive, alt: q('Zn nhường 2 electron thành Zn²⁺, số đi từ 0 lên +2.', 'Zn gives 2 electrons and becomes Zn²⁺; the number goes from 0 to +2.'), text: q('Zn nhường electron, số oxi hoá **tăng**: Zn bị oxi hoá. Bên nhường gọi là **chất khử**.', 'Zn gives electrons and its number **rises**: Zn is oxidised. The giver is called the **reducing agent**.') },
              { svg: figTake, alt: q('Cu²⁺ nhận 2 electron thành Cu, số đi từ +2 xuống 0.', 'Cu²⁺ takes 2 electrons and becomes Cu; the number goes from +2 to 0.'), text: q('Cu²⁺ nhận electron, số oxi hoá **giảm**: Cu²⁺ bị khử. Bên nhận gọi là **chất oxi hoá**.', 'Cu²⁺ takes electrons and its number **falls**: Cu²⁺ is reduced. The taker is called the **oxidising agent**.') },
              { svg: figBalance, alt: q('Bốn Al, mỗi Al 3 electron; ba O₂, mỗi phân tử 4 electron.', 'Four Al with 3 electrons each; three O₂ with 4 electrons each.'), text: q('Số electron cho phải **bằng** số nhận. 4 Al cho 12, 3 O₂ nhận 12, nên 4Al + 3O₂ → 2Al₂O₃.', 'Electrons given must **equal** electrons taken. 4 Al give 12 and 3 O₂ take 12, so 4Al + 3O₂ → 2Al₂O₃.') }
            ]
          },
          { type: 'check', question: mc('c10rx-c2', 'explain',
            q('Ngâm đinh sắt trong dung dịch CuSO₄ màu xanh. Đinh phủ lớp đỏ, còn màu xanh nhạt dần. Vì sao màu xanh nhạt đi?', 'An iron nail sits in blue CuSO₄ solution. The nail gets a red coat and the blue fades. Why does the blue fade?'),
            [
              [q('Vì sắt hút hết nước của dung dịch', 'Because the iron soaks up the water'), q('Nếu mất nước thì màu phải đậm lên hay nhạt đi?', 'With less water, would the colour be deeper or paler?')],
              [q('Vì màu xanh bay hơi vào không khí', 'Because the blue colour evaporates into the air'), q('Đậy kín cốc thì màu vẫn nhạt.', 'The blue still fades in a sealed glass.')],
              [q('Vì ion Cu²⁺ nhận electron thành đồng kim loại', 'Because Cu²⁺ ions take electrons and turn to metal'), q('Màu xanh là màu của ion Cu²⁺ trong nước. Ion bớt đi thì màu nhạt.', 'The blue comes from Cu²⁺ ions in water. Fewer ions, less blue.'), true],
              [q('Vì lớp đỏ là gỉ sắt, che mất màu xanh của nước', 'Because the red coat is rust that hides the blue of the water'), q('Lớp đỏ bám trên đinh. Nó che được cả cốc nước không?', 'The coat is on the nail. Can it hide a whole glass of water?')]
            ],
            q('Cùng lúc ấy, sắt tan dần thành Fe²⁺ vì đã nhường electron.', 'Meanwhile iron slowly dissolves as Fe²⁺, having given its electrons away.'),
            { svg: figC2, alt: q('Cốc xanh đậm có đinh; sau đó cốc nhạt màu và đinh phủ lớp đỏ.', 'A deep blue glass with a nail; later the glass is pale and the nail has a red coat.') }) },
          {
            type: 'chain',
            title: q('Cuộc trao electron quanh con', 'Electron trades around you'),
            items: [
              { svg: figCell, alt: q('Hai thanh kim loại trong dung dịch, electron chạy qua dây tới đèn.', 'Two metal strips in a solution, with electrons running through a wire to a lamp.'), text: q('Trong **pin**, hai bên bị ngăn cách. Electron phải đi vòng qua dây dẫn, và trên đường đi nó thắp sáng đèn.', 'In a **battery** the two sides are kept apart. Electrons must go round through the wire, lighting the lamp on the way.') },
              { svg: figO2, alt: q('Ngọn lửa, đinh gỉ và hai lá phổi.', 'A flame, a rusty nail and a pair of lungs.'), text: q('Khi cháy, khi gỉ và khi hô hấp, O₂ đều là bên nhận. O từ 0 xuống −2 nên O₂ là chất oxi hoá.', 'In burning, rusting and breathing, O₂ is the taker. O falls from 0 to −2, so O₂ is the oxidising agent.') }
            ]
          },
          { type: 'callout', kind: 'tip', text: q('Mẹo nhớ: “khử cho, o nhận”. Chất khử cho electron, chất oxi hoá nhận electron.', 'Remember OIL RIG: oxidation is loss of electrons, reduction is gain.') }
        ]
      },
      summary: {
        figure: { svg: figSummary, alt: q('Zn trao 2 electron cho Cu²⁺.', 'Zn passes 2 electrons to Cu²⁺.') },
        keyPoints: [
          { svg: figSum, alt: q('Tổng số oxi hoá trong CO₂ bằng 0.', 'The numbers in CO₂ add up to 0.'), text: q('Tổng số oxi hoá bằng điện tích của cả hạt.', 'Oxidation numbers add up to the whole charge.') },
          { svg: figGive, alt: q('Zn nhường electron, số tăng.', 'Zn gives electrons and its number rises.'), text: q('Nhường electron thì số tăng, nhận thì số giảm.', 'Giving raises the number, taking lowers it.') },
          { svg: figBalance, alt: q('12 electron cho, 12 electron nhận.', '12 electrons given, 12 taken.'), text: q('Electron cho bằng electron nhận.', 'Electrons given equal electrons taken.') }
        ],
        links: [
          { lesson: 'c10-bonding', note: q('Độ âm điện cho biết electron chung tính về bên nào.', 'Electronegativity tells which side the shared electrons are counted for.') },
          { lesson: 'c9-fuels', note: q('Đốt nhiên liệu ở lớp 9 chính là phản ứng oxi hoá – khử.', 'Burning fuels in grade 9 was a redox reaction.') }
        ]
      },
      practice: {
        questions: [
          mc('c10rx-p1', 'find-error',
            q('My ghi: “Chất oxi hoá là chất bị oxi hoá trong phản ứng.” Câu này sai ở đâu?', 'My writes: “The oxidising agent is the one that gets oxidised.” What is wrong with this?'),
            [
              [q('Chất oxi hoá phải luôn luôn là oxygen', 'An oxidising agent must always be oxygen'), q('Cl₂ lấy electron của KI. Ở đó có oxygen không?', 'Cl₂ takes electrons from KI. Is there any oxygen there?')],
              [q('Trong phản ứng không có chất nào bị oxi hoá', 'Nothing in a reaction is ever oxidised'), q('Có bên nhận thì phải có bên nào nữa?', 'If one side takes, what must the other side do?')],
              [q('Chất oxi hoá không tham gia phản ứng', 'The oxidising agent takes no part'), q('Số oxi hoá của nó có đổi không?', 'Does its oxidation number change?')],
              [q('Nó nhận electron, nên nó bị khử', 'It takes electrons, so it is reduced'), q('Nó làm chất khác bị oxi hoá, còn mình thì bị khử.', 'It oxidises the other substance and is itself reduced.'), true]
            ],
            q('Giống người “cắt tóc”: chính người ấy không phải người bị cắt.', 'Think of a hairdresser: the one who cuts is not the one whose hair is cut.'),
            { svg: figP1, alt: q('Chất khử bên trái, chất oxi hoá bên phải, electron đi từ trái sang phải.', 'Reducing agent on the left, oxidising agent on the right, electrons going left to right.') }),
          mc('c10rx-p2', 'what-if',
            q('Vỏ tàu bằng thép ngâm trong nước biển. Người ta gắn thêm các khối kẽm. Kẽm dễ nhường electron hơn sắt. Điều gì xảy ra?', 'A steel hull sits in sea water. Blocks of zinc are fixed to it. Zinc gives electrons more easily than iron. What happens?'),
            [
              [q('Sắt gỉ nhanh gấp đôi vì có thêm kim loại', 'The iron rusts twice as fast with the extra metal'), q('Oxygen lấy electron của bên nào dễ hơn?', 'Which side does oxygen take electrons from more easily?')],
              [q('Kẽm và sắt gỉ đều như nhau', 'Zinc and iron corrode equally'), q('Hai bên có dễ nhường electron như nhau không?', 'Do the two give electrons equally easily?')],
              [q('Kẽm mòn dần, vỏ tàu được giữ lại', 'The zinc wears away and the hull is spared'), q('Kẽm nhường electron thay cho sắt.', 'Zinc gives its electrons in place of the iron.'), true],
              [q('Không có gì xảy ra', 'Nothing happens'), q('Nước biển có muối và oxygen. Chúng có để yên cho kim loại không?', 'Sea water holds salt and oxygen. Do they leave metal alone?')]
            ],
            q('Vài năm một lần, thợ thay khối kẽm mới. Rẻ hơn thay cả vỏ tàu nhiều.', 'Every few years workers fit new zinc. It is far cheaper than a new hull.'),
            { svg: figP2, alt: q('Vỏ tàu Fe có gắn hai khối Zn dưới nước.', 'An Fe hull with two Zn blocks under water.') }),
          mc('c10rx-p3', 'explain',
            q('Trộn nước tẩy có NaClO với chất tẩy bồn cầu có HCl sẽ sinh khí Cl₂ rất độc. Vì sao Cl₂ sinh ra được?', 'Mixing bleach (NaClO) with toilet cleaner (HCl) makes very poisonous Cl₂ gas. How can Cl₂ form?'),
            [
              [q('Cl₂ có sẵn trong chai, lắc lên thì nó bay ra', 'Cl₂ was in the bottle already and shaking let it out'), q('Trong hai chai, số oxi hoá của Cl có bằng 0 không?', 'Is the number of Cl equal to 0 in either bottle?')],
              [q('Cl +1 lấy electron của Cl −1, cả hai về 0', 'Cl at +1 takes from Cl at −1; both reach 0'), q('Cùng một nguyên tố mà vừa là bên cho, vừa là bên nhận.', 'One element is both the giver and the taker here.'), true],
              [q('Na đẩy Cl ra khỏi muối', 'Na pushes Cl out of the salt'), q('Na vẫn là +1 từ đầu tới cuối. Nó có làm gì không?', 'Na stays +1 from start to end. Does it do anything?')],
              [q('HCl bốc hơi rồi tự đổi thành khí có màu khác', 'HCl evaporates and turns itself into a gas of another colour'), q('Cl trong HCl là −1. Muốn về 0 thì electron phải đi đâu?', 'Cl in HCl is −1. To reach 0, where must its electron go?')]
            ],
            q('Đừng bao giờ trộn hai loại chất tẩy. Lỡ ngửi thấy mùi hắc thì ra chỗ thoáng ngay và gọi người lớn.', 'Never mix two cleaning products. If you notice a sharp smell, get to fresh air at once and call an adult.'),
            { svg: figP3, alt: q('NaClO có Cl +1, HCl có Cl −1, mũi tên xuống Cl₂.', 'NaClO with Cl +1, HCl with Cl −1, an arrow down to Cl₂.') }),
          {
            id: 'c10rx-p4', type: 'numeric', kind: 'compute',
            prompt: q('Trong lò luyện gang, CO lấy oxygen của Fe₂O₃ để tạo ra Fe. Mỗi Fe nhận 3 electron, mỗi CO nhường 2 electron. Cần bao nhiêu phân tử CO cho 40 phân tử Fe₂O₃?', 'In a blast furnace CO takes the oxygen from Fe₂O₃ to leave Fe. Each Fe takes 3 electrons and each CO gives 2. How many CO molecules are needed for 40 units of Fe₂O₃?'),
            figure: { svg: figP4, alt: q('CO đi vào lò có Fe₂O₃, CO₂ đi ra.', 'CO goes into a furnace with Fe₂O₃ and CO₂ comes out.') },
            answer: 120, tolerance: 0, unit: q('phân tử', 'molecules'),
            commonErrors: [
              { value: 60, feedback: q('Mỗi Fe₂O₃ có mấy nguyên tử Fe cần electron?', 'How many Fe atoms need electrons in each Fe₂O₃?') },
              { value: 40, feedback: q('Một CO có đủ electron cho cả một Fe₂O₃ không?', 'Does one CO have enough electrons for a whole Fe₂O₃?') }
            ],
            wrongFeedback: q('Tính số electron mà một Fe₂O₃ cần, rồi chia cho số electron của một CO.', 'Find how many electrons one Fe₂O₃ needs, then divide by what one CO gives.'),
            hint: q('Một Fe₂O₃ có hai Fe, nên cần 2 × 3 electron.', 'One Fe₂O₃ has two Fe, so it needs 2 × 3 electrons.'),
            explain: q('Một Fe₂O₃ cần 6 electron, tức 3 CO. Vậy 40 × 3 = 120. Phương trình: Fe₂O₃ + 3CO → 2Fe + 3CO₂.', 'One Fe₂O₃ needs 6 electrons, that is 3 CO. So 40 × 3 = 120. The equation: Fe₂O₃ + 3CO → 2Fe + 3CO₂.')
          },
          {
            id: 'c10rx-p5', type: 'order', kind: 'predict',
            prompt: q('Xếp bốn chất theo số oxi hoá của carbon, từ thấp tới cao.', 'Order the four substances by the oxidation number of carbon, lowest first.'),
            figure: { svg: figP5, alt: q('Bốn thẻ: CO₂, C, CH₄, CO.', 'Four cards: CO₂, C, CH₄, CO.') },
            items: [
              { text: q('CH₄, khí thiên nhiên', 'CH₄, natural gas') },
              { text: q('C, than', 'C, charcoal') },
              { text: q('CO, khí độc khi đốt than trong phòng kín', 'CO, the poison gas from charcoal in a closed room') },
              { text: q('CO₂, khí con thở ra', 'CO₂, the gas you breathe out') }
            ],
            wrongFeedback: q('H là +1, O là −2, đơn chất là 0. Tính C trong từng chất.', 'H is +1, O is −2 and an element is 0. Work out C in each.'),
            hint: q('Càng nhiều O bám vào thì C càng mất nhiều electron.', 'The more O atoms attached, the more electrons C has lost.'),
            explain: q('Lần lượt là −4, 0, +2 và +4. CO còn lên được nữa nên nó vẫn cháy được.', 'They are −4, 0, +2 and +4 in turn. CO can still go higher, so it can still burn.')
          },
          mc('c10rx-p6', 'compute',
            q('Nhúng dây đồng vào dung dịch AgNO₃. Mỗi Cu nhường 2 electron, mỗi Ag⁺ nhận 1. Có 6,4 g đồng tan ra (Cu = 64, Ag = 108). Bao nhiêu gam bạc bám lên dây?', 'A copper wire goes into AgNO₃ solution. Each Cu gives 2 electrons and each Ag⁺ takes 1. If 6.4 g of copper dissolves (Cu = 64, Ag = 108), how many grams of silver form?'),
            [
              [q('21,6 g', '21.6 g'), q('0,1 mol Cu cho 0,2 mol electron, đủ cho 0,2 mol Ag.', '0.1 mol of Cu gives 0.2 mol of electrons, enough for 0.2 mol of Ag.'), true],
              [q('10,8 g', '10.8 g'), q('Hai electron của một Cu nuôi được mấy Ag⁺?', 'How many Ag⁺ can the two electrons of one Cu serve?')],
              [q('12,8 g', '12.8 g'), q('Con nhân đôi khối lượng đồng. Một nguyên tử Ag nặng bao nhiêu?', 'You doubled the mass of copper. How heavy is one Ag atom?')],
              [q('5,4 g', '5.4 g'), q('Con chia đôi rồi. Mỗi Cu đổi được nhiều Ag hơn hay ít hơn?', 'You halved it. Does each Cu yield more Ag or less?')]
            ],
            q('Ngày xưa người ta tráng gương cũng bằng phản ứng tạo ra lớp bạc mỏng.', 'Mirrors used to be made with a reaction that lays down a thin film of silver.'),
            { svg: figP6, alt: q('Dây Cu trong cốc, các hạt Ag bám quanh dây.', 'A Cu wire in a beaker with grains of Ag on it.') })
        ]
      },
      apply: {
        intro: q('Túi sưởi tay, hơi thở, miếng táo bị thâm: con thử tìm xem electron đang chạy từ đâu sang đâu.', 'Hand warmers, breathing, a browning apple: try to find where the electrons go in each.'),
        questions: [
          mc('c10rx-a1', 'real-world',
            q('Túi sưởi tay dùng một lần chứa bột sắt, muối và chút nước. Để trong bao kín thì nguội, bóc bao ra thì nóng dần. Vì sao phải bóc bao?', 'A single-use hand warmer holds iron powder, salt and a little water. Sealed, it stays cool; opened, it warms up. Why must you open it?'),
            [
              [q('Để oxygen vào nhận electron của sắt', 'So oxygen can take electrons from the iron'), q('Sắt gỉ nhanh, và phản ứng ấy toả nhiệt.', 'The iron rusts fast, and that reaction gives off heat.'), true],
              [q('Để hơi ấm của tay làm sắt nóng chảy', 'So the warmth of your hand melts the iron powder'), q('Sắt chảy ở hơn một nghìn độ. Tay con nóng bao nhiêu?', 'Iron melts at over a thousand degrees. How warm is your hand?')],
              [q('Để muối bay hơi', 'So the salt can evaporate'), q('Muối chảy ở mấy độ, con còn nhớ bài trước không?', 'Do you recall how hot salt must be just to melt?')],
              [q('Để nước thoát ra ngoài cho túi nhẹ', 'So water gets out and the bag is lighter'), q('Nhẹ hơn thì có sinh ra nhiệt không?', 'Does being lighter make heat?')]
            ],
            q('Bột mịn thì có nhiều chỗ chạm oxygen hơn, nên nó nóng lên còn cây đinh thì không.', 'Fine powder touches more oxygen, so it gets warm while a nail does not.'),
            { svg: figA1, alt: q('Túi có các hạt sắt, O₂ đi vào, ghi 45 °C.', 'A bag with grains of iron, O₂ going in, marked 45 °C.') }),
          mc('c10rx-a2', 'connect',
            q('Trong tế bào, đường C₆H₁₂O₆ biến thành CO₂: carbon bị oxi hoá tới mức cao nhất. Vậy oxygen con hít vào để làm gì?', 'In your cells sugar, C₆H₁₂O₆, turns into CO₂: its carbon is oxidised as far as it can go. So what is the oxygen you breathe in for?'),
            [
              [q('Để biến thành CO₂ ngay trong phổi', 'To turn into CO₂ right inside the lungs'), q('Carbon để tạo CO₂ nằm ở phổi hay trong thức ăn?', 'Is the carbon for CO₂ in your lungs or in your food?')],
              [q('Để làm mát cơ thể khi con chạy nhảy nhiều', 'To cool the body down when you run about a lot'), q('Ngồi yên con vẫn phải thở mà.', 'You still breathe when you sit still.')],
              [q('Để đẩy máu đi khắp nơi trong cơ thể', 'To push blood to all parts of the body'), q('Bộ phận nào bơm máu?', 'Which organ pumps blood?')],
              [q('Để nhận electron lấy ra từ thức ăn', 'To take the electrons drawn from food'), q('Mỗi bước electron đi qua, tế bào giữ lại một ít năng lượng.', 'At each step the electrons take, the cell keeps some energy.'), true]
            ],
            q('Hô hấp và ngọn lửa là cùng một kiểu trao đổi. Cơ thể chỉ chia nó thành nhiều bước nhỏ.', 'Breathing and a flame are the same kind of trade. Your body just splits it into many small steps.'),
            { svg: figA2, alt: q('Electron đi từ thức ăn sang ô dấu hỏi, ở dưới ghi năng lượng.', 'Electrons go from food to a box with a question mark, with energy written below.') }),
          {
            id: 'c10rx-a3', type: 'open', kind: 'explain',
            prompt: q('Miếng táo cắt ra để ngoài thì thâm nâu. Bôi nước chanh thì lâu thâm hơn. Nước chanh có vitamin C, chất rất dễ nhường electron. Con hãy giải thích.', 'A cut apple left out turns brown. With lemon juice it takes longer. Lemon juice has vitamin C, which gives electrons very easily. Explain.'),
            figure: { svg: figA3, alt: q('Táo để ngoài bị nâu, táo bôi chanh vẫn vàng nhạt.', 'The apple left out is brown; the one with lemon is still pale.') },
            points: [
              q('Táo thâm vì chất trong táo nhường electron cho oxygen.', 'The apple browns as its substances give electrons to oxygen.'),
              q('Vitamin C dễ nhường hơn nên bị oxi hoá trước.', 'Vitamin C gives more easily, so it is oxidised first.'),
              q('Khi vitamin C hết, táo lại bắt đầu thâm.', 'Once the vitamin C runs out, browning starts again.')
            ],
            model: q('Táo thâm vì một số chất trong táo bị oxygen của không khí oxi hoá thành chất màu nâu. Vitamin C là chất khử mạnh hơn, nên nó nhường electron cho oxygen trước. Khi vitamin C còn thì táo được bảo vệ.', 'Apples brown because oxygen in the air oxidises some of their substances into brown ones. Vitamin C is a stronger reducing agent, so it gives its electrons to oxygen first. While it lasts, the apple is protected.'),
            explain: q('Khối kẽm trên vỏ tàu cũng làm đúng việc ấy cho sắt. Nước chanh chua cũng làm chậm phản ứng thâm.', 'The zinc on a hull does the same job for iron. The sourness of lemon also slows the browning.')
          }
        ],
        mission: q('Cắt ba miếng táo: để nguyên, bôi nước chanh, ngâm nước. Mười phút chụp một ảnh trong một giờ, rồi so xem miếng nào thâm trước.', 'Cut three apple slices: leave one plain, rub one with lemon, keep one under water. Take a photo every ten minutes for an hour. Which browns first?')
      },
      review: {
        cards: [
          { id: 'c10rx-r1', front: q('Số oxi hoá của đơn chất là bao nhiêu?', 'What is the oxidation number of an element on its own?'), back: q('Bằng 0.', 'It is 0.') },
          { id: 'c10rx-r2', front: q('Chất khử làm gì?', 'What does a reducing agent do?'), back: q('Nhường electron; số oxi hoá của nó tăng.', 'It gives electrons; its number rises.') },
          { id: 'c10rx-r3', front: q('Chất oxi hoá làm gì?', 'What does an oxidising agent do?'), back: q('Nhận electron; số oxi hoá của nó giảm.', 'It takes electrons; its number falls.') },
          { id: 'c10rx-r4', front: q('Dựa vào đâu để cân bằng phản ứng oxi hoá – khử?', 'What do you use to balance a redox reaction?'), back: q('Tổng electron nhường bằng tổng electron nhận.', 'Electrons given equal electrons taken.') },
          { id: 'c10rx-r5', front: q('Làm sao biết một phản ứng không phải oxi hoá – khử?', 'How can you tell a reaction is not redox?'), back: q('Không nguyên tố nào đổi số oxi hoá.', 'No element changes its oxidation number.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
