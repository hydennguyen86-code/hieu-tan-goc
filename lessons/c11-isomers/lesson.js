/* Lesson: c11-isomers — Cấu tạo hoá học, đồng đẳng, đồng phân (Hoá học 11, Chương 3, Bài 13). */
/* Kiến thức chuẩn của chương trình Hoá học 11; mọi số liệu, tên người, tình huống là giả sử, tự đặt. Không chép câu chữ hay bài tập của sách.
 * Không dùng câu sinh theo tham số (hình phải vẽ theo từng tình huống). Không dùng PhET. Hình vẽ từ số liệu, test đo lại từ SVG.
 * Video: tên và link lấy từ YouTube ngày 2026-12-27, chưa ai xem hết. */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card, M = KL.widgets['c11-isomers/isomer-lab'].model, D = M.draw;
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
  var mol = M.mol;
  function ether(x, y, g) { return path('M' + x + ',' + y + ' H' + (x + 4 * g), INK, 5) + [0, 1, 2, 3, 4].map(function (i) { return dot(x + i * g, y, 10, i === 2 ? '#ef4444' : '#334155'); }).join(''); }
  function row(x, y, n, g) { var s = path('M' + x + ',' + y + ' H' + (x + n * g), INK, 5), i; for (i = 0; i < n; i++) s += dot(x + i * g, y, 10, '#334155'); return s + dot(x + n * g, y, 10, '#ef4444'); }

  var figHook = card(row(30, 36, 4, 34) + big(98, 88, '118 °C', RED, 28) + path('M200,10 V104', '#94a3b8', 3) + ether(230, 36, 34) + big(298, 88, '35 °C', BLUE, 28), 112);

  /* learning part 1 */
  var figFour = card([[0, -34], [34, 0], [0, 34], [-34, 0]].map(function (p) { return path('M90,64 L' + (90 + p[0]) + ',' + (64 + p[1]), INK, 5) + '<circle cx="' + (90 + p[0]) + '" cy="' + (64 + p[1]) + '" r="9" fill="#fff" stroke="' + INK + '" stroke-width="2.5"/>'; }).join('') + dot(90, 64, 13, '#334155') + mol('C4', 180, 26, 30) + mol('C4branch', 300, 74, 30), 128);
  var figIso = card(tile(130, 8, 140, 46, '#fef9c3') + big(200, 41, 'C₄H₁₀', INK, 28) + go(160, 62, 110, 88, INK) + go(240, 62, 290, 88, INK) + mol('C4', 36, 76, 34) + mol('C4branch', 268, 106, 34), 156);
  var figKinds = card(row(24, 40, 3, 34) + big(76, 92, 'C–O–H', INK, 26) + path('M200,14 V104', '#94a3b8', 3) + path('M250,40 H352', INK, 5) + dot(250, 40, 10, '#334155') + dot(284, 40, 10, '#334155') + dot(318, 40, 10, '#ef4444') + dot(352, 40, 10, '#334155') + big(302, 92, 'C–O–C', INK, 26), 112);

  /* learning part 2 */
  var figCh2 = card(row(40, 30, 1, 34) + row(40, 74, 2, 34) + row(40, 118, 3, 34) + big(280, 40, 'CH₃OH', INK, 26) + big(280, 84, 'C₂H₅OH', INK, 26) + big(280, 128, 'C₃H₇OH', INK, 26), 142);
  var figBoil = card(path('M50,12 V120 H370', INK, 3) + [[90, 65], [160, 78], [230, 97], [300, 118]].map(function (p) { return '<rect x="' + (p[0] - 18) + '" y="' + (118 - p[1] * 0.75) + '" width="36" height="' + p[1] * 0.75 + '" fill="#f97316" stroke="' + INK + '" stroke-width="2"/>'; }).join('') + big(24, 40, '°C', RED, 22), 132);
  var figSame = card(tile(20, 24, 160, 54, '#fff') + big(100, 61, 'C₂H₅–OH', INK, 27) + tile(220, 24, 160, 54, '#fff') + big(300, 61, 'C₅H₁₁–OH', INK, 25) + big(200, 112, '+ Na → H₂ ↑', GREEN, 26), 126);

  /* learning part 3 */
  var figStep = card(mol('C5', 24, -6, 34) + mol('C5left', 220, 12, 34) + path('M300,86 V142 M266,114 H334', INK, 5) + [[300, 86], [300, 142], [266, 114], [334, 114], [300, 114]].map(function (p) { return dot(p[0], p[1], 10, '#334155'); }).join('') + big(100, 122, '3 × C₅H₁₂', RED, 27), 156);
  function hand(x, k, c) { return path('M' + x + ',104 V66 M' + (x - 21) + ',66 H' + (x + 21) + ' M' + (x - 21) + ',66 V30 M' + (x - 7) + ',66 V20 M' + (x + 7) + ',66 V20 M' + (x + 21) + ',66 V30 M' + x + ',88 L' + (x + k * 44) + ',62', c, 11); }
  var figHands = card(hand(96, 1, '#f59e0b') + path('M200,10 V110', '#94a3b8', 3) + hand(304, -1, '#a855f7'), 118);

  /* questions */
  var figC1 = card(path('M40,60 H150', INK, 5) + [40, 77, 113, 150].map(function (x) { return dot(x, 60, 10, '#334155'); }).join('') + go(180, 60, 236, 60, INK) + path('M270,30 V70 H310 V110', INK, 5) + [[270, 30], [270, 70], [310, 70], [310, 110]].map(function (p) { return dot(p[0], p[1], 10, '#334155'); }).join(''), 124);
  var figC2 = card(row(40, 36, 2, 40) + big(80, 92, '78 °C', RED, 30) + path('M200,10 V106', '#94a3b8', 3) + path('M260,36 H340', INK, 5) + dot(260, 36, 10, '#334155') + dot(300, 36, 10, '#ef4444') + dot(340, 36, 10, '#334155') + big(300, 92, '−24 °C', BLUE, 30), 114);
  var figP1 = card(row(40, 56, 3, 36) + path('M200,14 V98', '#94a3b8', 3) + path('M250,56 H358', INK, 5) + dot(250, 56, 10, '#ef4444') + [286, 322, 358].map(function (x) { return dot(x, 56, 10, '#334155'); }).join(''), 112);
  var figP2 = card(row(30, 34, 5, 30) + go(206, 34, 246, 34, INK) + row(268, 34, 3, 30) + big(100, 90, '138 °C', RED, 28) + big(312, 90, '? °C', RED, 28), 108);
  var figP3 = card('<path d="M40,96 Q30,40 84,18 Q100,70 66,100 Z" fill="#22c55e" stroke="' + INK + '" stroke-width="3"/>' + [[250, 20], [290, 34], [330, 20]].map(function (p) { return '<path d="M' + p[0] + ',' + p[1] + ' Q' + (p[0] + 34) + ',' + (p[1] + 34) + ' ' + p[0] + ',' + (p[1] + 68) + ' Q' + (p[0] + 8) + ',' + (p[1] + 34) + ' ' + p[0] + ',' + p[1] + ' Z" fill="#ca8a04" stroke="' + INK + '" stroke-width="3"/>'; }).join(''), 114);
  var figP4 = card(big(200, 40, 'CH₄, C₂H₆, C₃H₈, …', INK, 27) + tile(130, 60, 140, 52, '#fef9c3') + big(200, 97, '128 g', RED, 30), 126);
  var figP5 = card([['C₃H₇OH', 12, 12], ['CH₃OH', 206, 12], ['C₄H₉OH', 12, 74], ['C₂H₅OH', 206, 74]].map(function (r) { return tile(r[1], r[2], 180, 50, '#fff') + big(r[1] + 90, r[2] + 35, r[0], INK, 26); }).join(''), 136);
  var figP6 = card(tile(12, 26, 112, 56, '#fff') + big(68, 63, 'HCOOH', INK, 23) + tile(140, 26, 128, 56, '#fff') + big(204, 63, 'CH₃COOH', INK, 21) + tile(284, 26, 104, 56, '#fee2e2') + big(336, 66, '?', RED, 34), 104);
  var figA1 = card(path('M24,50 H164', INK, 5) + [24, 44, 64, 84, 104, 124, 144, 164].map(function (x) { return dot(x, 50, 8, '#334155'); }).join('') + two(94, 86, 'dưới 0', 'below 0', RED, 26) + path('M200,10 V110', '#94a3b8', 3) + path('M230,50 H350 M260,20 V80 M320,50 V20', INK, 5) + [[230, 50], [260, 50], [290, 50], [320, 50], [350, 50], [260, 20], [260, 80], [320, 20]].map(function (p) { return dot(p[0], p[1], 8, '#334155'); }).join('') + big(320, 100, '100', RED, 30), 122);
  var figA2 = card([[30, 80], [70, 80], [110, 80], [150, 80]].map(function (p) { return tile(p[0], p[1] - 24, 36, 24, '#f87171'); }).join('') + path('M206,14 V104', '#94a3b8', 3) + [[260, 80], [260, 54], [298, 80], [298, 54]].map(function (p) { return tile(p[0], p[1] - 24, 36, 24, '#60a5fa'); }).join(''), 112);
  var figA3 = card(tile(24, 30, 150, 66, '#fff') + big(99, 73, 'C₂H₆O', INK, 29) + go(190, 63, 240, 63, INK) + big(304, 82, '?', RED, 56), 118);
  var figSummary = card(mol('C4', 24, 22, 30) + mol('C4branch', 160, 60, 30) + row(280, 40, 2, 34) + big(312, 92, '+ CH₂', RED, 26), 108);
  function mc(id, kind, prompt, options, explain, figure) {   // options: [text, feedback, true for the right one]
    var o = { id: id, type: 'mcq', kind: kind, prompt: prompt, options: options.map(function (x) { var r = { text: x[0], feedback: x[1] }; if (x[2]) r.correct = true; return r; }), explain: explain };
    if (figure) o.figure = figure;
    return o;
  }

  KL.registerLesson({
    id: 'c11-isomers',
    version: 1,
    minutes: 40,
    summary: q('Cùng một bộ nguyên tử, nối cách khác là ra chất khác. Con học nhìn xem ai nối với ai, chứ không nhìn hình vẽ thẳng hay cong.', 'The same atoms joined another way make another substance. Learn to see who is joined to whom, not whether the drawing is straight or bent.'),
    terms: [q('cấu tạo hoá học', 'chemical structure'), q('đồng phân', 'isomers'), q('đồng đẳng', 'homologues'), q('dãy đồng đẳng', 'homologous series')],
    videos: [
      { kind: 'video', lang: 'vi', source: 'VietJack THPT Official', verified: '2026-12-27', title: q('Hoá 11, Bài 13: Cấu tạo hoá học hợp chất hữu cơ', 'Grade 11 chemistry: structure of organic compounds (Vietnamese)'), url: 'https://www.youtube.com/watch?v=9W7vc3yGMfo' },
      { kind: 'video', lang: 'en', source: 'FuseSchool - Global Education', verified: '2026-12-27', title: q('Đồng phân cấu tạo là gì (tiếng Anh)', 'What are structural isomers'), url: 'https://www.youtube.com/watch?v=NgzFok_BA_0' }
    ],
    steps: {
      hook: {
        scenario: q('Hai lọ chất lỏng đều là C₄H₁₀O. Lọ một sôi ở 118 °C, dùng pha sơn. Lọ hai sôi ở 35 °C, bay hơi ngay trên tay và từng được dùng để gây mê.', 'Two bottles both hold C₄H₁₀O. One boils at 118 °C and thins paint. The other boils at 35 °C, evaporates off your hand and was once used as an anaesthetic.'),
        prompt: q('Vì sao cùng công thức mà khác nhau đến thế?', 'Why so different with one formula?'),
        figure: { svg: figHook, alt: q('Hai khung có 4 C và 1 O: O ở đầu mạch, sôi 118 °C; O ở giữa, sôi 35 °C.', 'Two skeletons of 4 C and 1 O: O at the end, boiling at 118 °C; O in the middle, 35 °C.') },
        options: [
          { text: q('Một lọ bị pha loãng', 'One bottle is diluted') },
          { text: q('Phân tử lọ hai nhẹ hơn', 'The second has lighter molecules') },
          { text: q('Nguyên tử nối theo trật tự khác', 'The atoms are joined in a different order') }
        ],
        answer: 2,
        reveal: q('Lọ một có O ở đầu mạch, gắn với H, nên các phân tử níu nhau khá chặt. Lọ hai có O kẹp giữa hai mạch carbon, phân tử níu nhau yếu nên dễ bay hơi. Nguyên tử như nhau, cách nối khác nhau.', 'In the first, O is at the end holding an H, so molecules grip each other well. In the second, O sits between two carbon chains and the grip is weak, so it evaporates. Same atoms, joined differently.')
      },
      explore: {
        intro: q('Con đoán trước, kết quả hiện sau. Mỗi câu chỉ tính lần đoán đầu.', 'Guess first, then see the result. Only the first guess of each case counts.'),
        widget: 'c11-isomers/isomer-lab',
        tasks: [
          { id: 'c11is-t1', auto: true, text: q('Mở Bẻ mạch. Đoán đúng ngay lần đầu ở 4 câu.', 'Open Bend the chain. Get 4 cases right on the first guess.') },
          { id: 'c11is-t2', auto: true, text: q('Mở Anh em hay họ hàng. Đoán đúng ngay lần đầu ở 4 câu.', 'Open Twins or cousins. Get 4 cases right on the first guess.') },
          { id: 'c11is-t3', auto: false, text: q('Tự trả lời rồi đánh dấu: đồng phân và đồng đẳng khác nhau ở điểm nào?', 'Answer for yourself, then tick: how do isomers and homologues differ?') }
        ]
      },
      why: {
        blocks: [
          {
            type: 'chain',
            title: q('Ai nối với ai', 'Who is joined to whom'),
            items: [
              { svg: figFour, alt: q('C có bốn liên kết; mạch thẳng và mạch nhánh.', 'C has four bonds; a straight and a branched chain.'), text: q('Mỗi C luôn có bốn liên kết và C nối được với C. Trật tự nối ấy gọi là **cấu tạo hoá học**.', 'Each C always has four bonds, and C can join C. The order of joining is the **chemical structure**.') },
              { svg: figIso, alt: q('C₄H₁₀ có mạch thẳng và mạch nhánh.', 'C₄H₁₀ has a straight and a branched chain.'), text: q('**Đồng phân**: cùng công thức phân tử, khác cấu tạo. C₄H₁₀ có hai cách nối nên có hai chất.', '**Isomers**: same molecular formula, different structure. C₄H₁₀ can be joined in two ways, so there are two substances.') },
              { svg: figKinds, alt: q('O ở đầu mạch hoặc kẹp giữa mạch.', 'O at the end or inside the chain.'), text: q('Các đồng phân có thể khác nhau ở mạch carbon, ở chỗ gắn nhóm chức, hoặc ở chính loại nhóm chức.', 'Isomers may differ in the carbon chain, in where the group is attached, or in the kind of group.') }
            ]
          },
          { type: 'check', question: mc('c11is-c1', 'predict',
            q('Có mô hình bốn C nối thành hàng. Con xoay các que cho nó gập khúc, không tháo que nào. Bây giờ nó là chất gì?', 'You have a model of four C in a row. You twist the sticks until it is crooked, without pulling any out. What substance is it now?'),
            [
              [q('Một đồng phân mới', 'A new isomer'), q('Con đã đổi chỗ nối nào chưa?', 'Did you change any joint?')],
              [q('Vẫn là butane như trước', 'Still butane, as before'), q('Không tháo que thì trật tự nối còn nguyên.', 'With no stick pulled out, the order of joining is unchanged.'), true],
              [q('Một chất khác công thức', 'One with another formula'), q('Số quả cầu có thay đổi không?', 'Did the number of balls change?')],
              [q('Không còn là chất nào cả', 'No substance at all'), q('Phân tử thật có đứng yên một dáng không?', 'Do real molecules hold one pose?')]
            ],
            q('Muốn ra đồng phân thì phải tháo ít nhất một que rồi cắm chỗ khác, tức là phải có phản ứng hoá học.', 'To get an isomer you must pull out at least one stick and fit it elsewhere, and that takes a chemical reaction.'),
            { svg: figC1, alt: q('Mạch bốn C thẳng rồi gập khúc.', 'A straight chain of four C, then a crooked one.') }) },
          {
            type: 'chain',
            title: q('Cả một dòng họ', 'A whole family'),
            items: [
              { svg: figCh2, alt: q('CH₃OH, C₂H₅OH, C₃H₇OH, mỗi chất thêm một CH₂.', 'CH₃OH, C₂H₅OH, C₃H₇OH, one CH₂ more each time.'), text: q('**Đồng đẳng**: cùng nhóm chức, công thức hơn nhau một hay nhiều nhóm CH₂. Cả nhà gọi là một dãy.', '**Homologues**: same functional group, formulas one or more CH₂ apart. The whole family is a series.') },
              { svg: figSame, alt: q('Hai chất có OH đều phản ứng với Na.', 'Both substances with OH react with Na.'), text: q('Nhóm chức quyết định phản ứng, nên học một chất là đoán được cả dãy.', 'The group decides the reactions, so knowing one lets you predict the series.') },
              { svg: figBoil, alt: q('Nhiệt độ sôi tăng dần dọc dãy.', 'Boiling point climbs along the series.'), text: q('Mạch càng dài thì phân tử càng níu nhau chặt, nên nhiệt độ sôi tăng đều dọc theo dãy.', 'Longer chains grip each other harder, so boiling points climb steadily along the series.') }
            ]
          },
          { type: 'check', question: mc('c11is-c2', 'explain',
            q('Hai đồng phân C₂H₆O: một chất sôi ở 78 °C, một chất sôi ở −24 °C. Vì sao chênh nhau cả trăm độ dù nặng bằng nhau?', 'Two isomers of C₂H₆O: one boils at 78 °C, the other at −24 °C. Why a hundred degrees apart when they weigh the same?'),
            [
              [q('Vì chất đầu có nhiều nguyên tử hơn', 'Because the first has more atoms'), q('Cùng công thức thì số nguyên tử ra sao?', 'With one formula, how do the atoms compare?')],
              [q('Vì liên kết C–C bền hơn liên kết C–O', 'Because C–C bonds are stronger than C–O'), q('Khi sôi, liên kết trong phân tử có bị đứt không?', 'Do bonds inside the molecule break on boiling?')],
              [q('Vì chất đầu có O–H nên phân tử níu nhau', 'Because the first has O–H, which links molecules'), q('Đó là liên kết hydrogen. Chất kia không có H gắn với O.', 'That is hydrogen bonding. The other has no H on O.'), true],
              [q('Vì chất đầu đậm màu hơn', 'Because the first is darker'), q('Cả hai đều không màu.', 'Both are colourless.')]
            ],
            q('Khi con thấy hai đồng phân lệch nhiệt độ sôi rất xa, hãy tìm xem ai có O–H hoặc N–H.', 'When two isomers boil very far apart, look for which one has O–H or N–H.'),
            { svg: figC2, alt: q('Một chất sôi 78 °C, đồng phân của nó sôi −24 °C.', 'One boils at 78 °C, its isomer at −24 °C.') }) },
          {
            type: 'chain',
            title: q('Tìm cho đủ', 'Finding them all'),
            items: [
              { svg: figStep, alt: q('Ba cách nối của C₅H₁₂.', 'The three ways to join C₅H₁₂.'), text: q('Muốn đủ, vẽ mạch dài nhất trước, rồi cắt bớt từng C gắn vào giữa. C₅H₁₂ có ba đồng phân.', 'To find all, draw the longest chain first, then cut off one C at a time and attach it inside. C₅H₁₂ has three.') },
              { svg: figHands, alt: q('Hai bàn tay đối xứng nhau.', 'Two hands that mirror each other.'), text: q('Có khi nối giống hệt mà vẫn khác: hai phân tử như tay trái và tay phải. Đó là **đồng phân lập thể**.', 'Sometimes the joining is identical yet they differ, like left and right hands. These are **stereoisomers**.') }
            ]
          },
          { type: 'callout', kind: 'model', text: q('Hình vẽ phẳng và que thẳng chỉ để dễ nhìn. Phân tử thật có ba chiều, góc quanh C gần 110°.', 'Flat drawings and straight sticks are for easy viewing. Real molecules are 3D, with angles near 110° at C.') }
        ]
      },
      summary: {
        figure: { svg: figSummary, alt: q('Hai đồng phân C₄H₁₀ và một chất thêm CH₂.', 'Two isomers of C₄H₁₀ and one more CH₂.') },
        keyPoints: [
          { svg: figIso, alt: q('Đồng phân.', 'Isomers.'), text: q('Đồng phân: cùng công thức, khác cách nối.', 'Isomers: same formula, joined differently.') },
          { svg: figCh2, alt: q('Đồng đẳng.', 'Homologues.'), text: q('Đồng đẳng: cùng nhóm chức, hơn nhau CH₂.', 'Homologues: same group, CH₂ apart.') },
          { svg: figKinds, alt: q('Nhóm chức khác nhau.', 'Different groups.'), text: q('Cách nối quyết định tính chất.', 'The way atoms join decides the properties.') }
        ],
        links: [
          { lesson: 'c11-formula', note: q('Bài trước con tìm ra công thức phân tử. Bài này nối tiếp từ đúng chỗ ấy.', 'Last time you found the molecular formula. This starts from there.') },
          { lesson: 'c9-organic-alkanes', note: q('Lớp 9 con đã gặp hai chất cùng là C₂H₆O.', 'In grade 9 you met two substances that were both C₂H₆O.') }
        ]
      },
      practice: {
        questions: [
          mc('c11is-p1', 'find-error',
            q('Vy vẽ C–C–C–O rồi vẽ O–C–C–C và nói: “Mình tìm được hai đồng phân.” Vy nhầm ở đâu?', 'Vy draws C–C–C–O, then O–C–C–C, and says: “I found two isomers.” What is the mix-up?'),
            [
              [q('Đồng phân thì phải khác số nguyên tử C', 'Isomers must differ in their number of C atoms'), q('Khác số C thì có còn cùng công thức không?', 'With different C, is the formula the same?')],
              [q('Mạch có O thì không có đồng phân', 'Chains with O have no isomers'), q('Trong trò chơi, O ở đầu và O ở giữa thì sao?', 'In the game, what about O at the end and in the middle?')],
              [q('Vẽ thiếu H nên sai cả hai', 'Both are wrong without the H'), q('Không vẽ H có làm đổi trật tự nối không?', 'Does leaving out H change the joining?')],
              [q('Đọc ngược lại thì vẫn là một chất', 'Read backwards, it is the same substance'), q('Chữ “C–C–C–O” đọc từ đầu nào cũng nối y như nhau.', '“C–C–C–O” is joined the same from either end.'), true]
            ],
            q('Mẹo: lấy ngón tay đi dọc mạch dài nhất, ghi O hay nhánh nằm ở C thứ mấy, đếm từ đầu gần hơn.', 'Tip: run a finger along the longest chain and note which C holds the O or branch, counting from the nearer end.'),
            { svg: figP1, alt: q('Mạch ba C có O ở bên phải, và mạch ba C có O ở bên trái.', 'Three C with O on the right, and three C with O on the left.') }),
          mc('c11is-p2', 'what-if',
            q('C₅H₁₁OH mạch thẳng sôi ở 138 °C. Nếu bớt hai nhóm CH₂, vẫn giữ OH ở đầu mạch, thì nhiệt độ sôi thế nào?', 'Straight-chain C₅H₁₁OH boils at 138 °C. Take away two CH₂ but keep OH at the end. What about the boiling point?'),
            [
              [q('Vẫn là 138 °C, vì nhóm OH quyết định tất cả', 'Still 138 °C, as the OH decides everything'), q('OH quyết định phản ứng. Còn mạch dài ngắn ảnh hưởng gì?', 'OH decides reactions. What does chain length affect?')],
              [q('Cao hơn, vì phân tử gọn hơn', 'Higher, as the molecule is more compact'), q('Mạch ngắn thì níu nhau chặt hơn hay lỏng hơn?', 'Do short chains grip harder or more loosely?')],
              [q('Thấp hơn, khoảng 97 °C', 'Lower, around 97 °C'), q('Mạch ngắn lại thì phân tử níu nhau yếu đi.', 'With a shorter chain, molecules grip less.'), true],
              [q('Dưới 0 °C', 'Below 0 °C'), q('Còn nhóm OH thì phân tử vẫn níu nhau khá tốt chứ?', 'With OH still there, is the grip not fairly good?')]
            ],
            q('Mỗi nhóm CH₂ trong dãy này đổi nhiệt độ sôi chừng 20 độ. Nhờ quy luật ấy, người ta đoán được chất chưa đo.', 'Each CH₂ in this series shifts boiling by about 20 degrees, so people can predict substances not yet measured.'),
            { svg: figP2, alt: q('Mạch năm C có OH sôi 138 °C, mạch ba C có OH chưa biết.', 'Five C with OH boils at 138 °C; three C with OH is unknown.') }),
          mc('c11is-p3', 'explain',
            q('Mùi bạc hà và mùi hạt carum là hai chất có cùng công thức, cùng trật tự nối, chỉ như tay trái với tay phải. Vì sao mũi phân biệt được?', 'The smells of spearmint and caraway come from two substances with one formula and the same joining, like left and right hands. How can your nose tell?'),
            [
              [q('Vì một chất nặng hơn', 'Because one is heavier'), q('Cùng công thức thì khối lượng ra sao?', 'With one formula, how do the masses compare?')],
              [q('Vì chỗ nhận mùi trong mũi cũng có tay trái, tay phải', 'Because the smell sensors in your nose are handed too'), q('Găng trái chỉ vừa tay trái, nên hai chất gây tín hiệu khác nhau.', 'A left glove fits only a left hand, so the two give different signals.'), true],
              [q('Vì một chất tan trong nước, một chất không', 'Because one dissolves in water and one does not'), q('Hai phân tử đối xứng nhau có độ tan khác nhau không?', 'Would mirror twins differ in solubility?')],
              [q('Vì mắt nhìn thấy lá bạc hà trước', 'Because your eyes see the mint first'), q('Nhắm mắt lại có phân biệt được không?', 'Can you tell with your eyes closed?')]
            ],
            q('Thuốc cũng vậy: có thuốc chỉ một “bàn tay” chữa bệnh, bàn tay kia vô ích hoặc gây hại.', 'Drugs are the same: sometimes only one “hand” heals, and the other is useless or harmful.'),
            { svg: figP3, alt: q('Lá bạc hà và hạt carum.', 'A mint leaf and a caraway seed.') }),
          {
            id: 'c11is-p4', type: 'numeric', kind: 'compute',
            prompt: q('Trong dãy của methane, mỗi chất hơn chất trước một nhóm CH₂. Chất có khối lượng mol 128 g/mol có bao nhiêu nguyên tử C? (C = 12, H = 1)', 'In the methane series each member has one CH₂ more than the last. How many C atoms has the member of molar mass 128 g/mol? (C = 12, H = 1)'),
            figure: { svg: figP4, alt: q('Dãy CH₄, C₂H₆, C₃H₈ và chất nặng 128 g mỗi mol.', 'The series CH₄, C₂H₆, C₃H₈ and a member of 128 g per mole.') },
            answer: 9, tolerance: 0, unit: q('nguyên tử C', 'C atoms'),
            commonErrors: [
              { value: 8, feedback: q('Đó là số nhóm CH₂ thêm vào CH₄. Còn C của CH₄ thì sao?', 'That is the CH₂ added to CH₄. What about CH₄’s own C?') },
              { value: 10, feedback: q('Thử cộng lại xem có ra 128 không.', 'Add it up. Does it make 128?') }
            ],
            wrongFeedback: q('Bắt đầu từ CH₄ nặng 16, mỗi nhóm CH₂ thêm 14.', 'Start from CH₄ at 16; each CH₂ adds 14.'),
            hint: q('128 hơn 16 bao nhiêu lần 14?', 'How many 14s is 128 above 16?'),
            explain: q('128 − 16 = 112, bằng 8 lần 14. Cộng C có sẵn là 9, vậy chất ấy là C₉H₂₀, có trong dầu hoả.', '128 − 16 = 112, which is 8 times 14. With the first C that makes 9: C₉H₂₀, found in paraffin oil.')
          },
          {
            id: 'c11is-p5', type: 'order', kind: 'predict',
            prompt: q('Bốn chất trong hình đều có OH ở đầu mạch thẳng. Xếp theo nhiệt độ sôi, từ thấp nhất đến cao nhất.', 'All four in the figure have OH at the end of a straight chain. Order them by boiling point, lowest first.'),
            figure: { svg: figP5, alt: q('Bốn chất: C₃H₇OH, CH₃OH, C₄H₉OH, C₂H₅OH.', 'Four substances: C₃H₇OH, CH₃OH, C₄H₉OH, C₂H₅OH.') },
            items: [
              { text: q('Cồn một C', 'The one-C alcohol') },
              { text: q('Cồn hai C', 'The two-C alcohol') },
              { text: q('Cồn ba C', 'The three-C alcohol') },
              { text: q('Cồn bốn C', 'The four-C alcohol') }
            ],
            wrongFeedback: q('Cùng nhóm chức rồi, chỉ còn so độ dài mạch.', 'The group is the same, so only chain length is left.'),
            hint: q('Mạch nào níu nhau chặt nhất?', 'Which chain grips hardest?'),
            explain: q('Khoảng 65, 78, 97 và 118 °C. So như vậy chỉ đúng khi cùng một dãy và cùng kiểu mạch.', 'About 65, 78, 97 and 118 °C. This works only within one series and one kind of chain.')
          },
          mc('c11is-p6', 'compute',
            q('Dãy acid bắt đầu bằng HCOOH, rồi CH₃COOH. Chất thứ năm trong dãy có công thức phân tử nào?', 'A series of acids starts with HCOOH, then CH₃COOH. What is the molecular formula of the fifth member?'),
            [
              [q('C₅H₁₀O₂', 'C₅H₁₀O₂'), q('CH₂O₂ thêm bốn nhóm CH₂.', 'CH₂O₂ plus four CH₂ groups.'), true],
              [q('C₄H₈O₂', 'C₄H₈O₂'), q('Đây là chất thứ mấy? Đếm từ HCOOH.', 'Which member is that? Count from HCOOH.')],
              [q('C₅H₁₂O₂', 'C₅H₁₂O₂'), q('Mỗi bước thêm mấy H?', 'How many H does each step add?')],
              [q('C₅H₁₀O₁₀', 'C₅H₁₀O₁₀'), q('Nhóm CH₂ có mang theo O không?', 'Does a CH₂ group bring any O?')]
            ],
            q('Chất này là valeric acid, đặt theo tên cây nữ lang. Trong dãy, số O luôn giữ nguyên.', 'This is valeric acid, named after the valerian plant. Along a series the O never changes.'),
            { svg: figP6, alt: q('HCOOH, CH₃COOH rồi tới chất chưa biết.', 'HCOOH, CH₃COOH, then an unknown.') })
        ]
      },
      apply: {
        intro: q('Cột bơm xăng, hộp đồ chơi ghép, tủ hoá chất: cách nối quan trọng ở cả ba.', 'A petrol pump, a box of building bricks, a chemical cupboard: joining matters in all three.'),
        questions: [
          mc('c11is-a1', 'real-world',
            q('Hai đồng phân C₈H₁₈: mạch thẳng cháy sớm làm máy gõ lọc cọc, mạch nhiều nhánh cháy êm. Điểm chống gõ của chúng là dưới 0 và 100. Nhà máy lọc dầu nên làm gì để xăng tốt hơn?', 'Two C₈H₁₈ isomers: the straight one fires early and makes engines knock, the branched one burns smoothly. Their anti-knock scores are below 0 and 100. What should a refinery do for better petrol?'),
            [
              [q('Đổi mạch thẳng thành mạch nhánh', 'Turn straight chains into branched ones'), q('Vẫn những nguyên tử ấy, chỉ nối lại.', 'The same atoms, just joined again.'), true],
              [q('Thêm nước cho xăng cháy chậm lại', 'Add water so the petrol burns slower'), q('Xăng và nước có tan vào nhau không?', 'Do petrol and water mix?')],
              [q('Bẻ cong các mạch thẳng bằng cách lắc mạnh', 'Bend the straight chains by shaking hard'), q('Gập mạch mà không tháo chỗ nối thì có thành chất khác không?', 'Does folding without unjoining give another substance?')],
              [q('Tăng số nguyên tử H trong xăng', 'Put more H atoms in the petrol'), q('C₈H₁₈ còn chỗ trống nào để gắn thêm H không?', 'Has C₈H₁₈ any room for more H?')]
            ],
            q('Số 95 hay 92 trên cột bơm chính là thang điểm này. Phản ứng nối lại ấy gọi là reforming và đồng phân hoá.', 'The 95 or 92 on the pump is this very scale. The rejoining reactions are called reforming and isomerisation.'),
            { svg: figA1, alt: q('Mạch thẳng tám C điểm dưới 0, mạch nhánh tám C điểm 100.', 'A straight chain of eight C scores below 0, a branched one 100.') }),
          mc('c11is-a2', 'connect',
            q('Con có đúng bốn viên gạch ghép. Xếp hàng thì thành bức tường thấp, xếp chồng thì thành cái hộp. So với hoá học, hai hình ghép ấy giống gì?', 'You have just four toy bricks. In a row they make a low wall, stacked they make a block. In chemistry, what are the two shapes like?'),
            [
              [q('Hai chất đồng đẳng', 'Two homologues'), q('Đồng đẳng thì có cùng số viên gạch không?', 'Do homologues have equal numbers of bricks?')],
              [q('Hai nguyên tố khác nhau', 'Two different elements'), q('Từng viên gạch có đổi không?', 'Did any single brick change?')],
              [q('Một chất ở hai nhiệt độ', 'One substance at two temperatures'), q('Nóng hay lạnh có làm đổi chỗ nối không?', 'Does warming change the joints?')],
              [q('Một cặp đồng phân', 'A pair of isomers'), q('Cùng số viên, khác cách nối.', 'Equal bricks, joined differently.'), true]
            ],
            q('Ví dụ này gãy ở một điểm: gạch cắm đâu cũng được, còn mỗi C chỉ cho đúng bốn liên kết.', 'The picture breaks at one point: bricks fit anywhere, but each C allows only four bonds.'),
            { svg: figA2, alt: q('Bốn viên gạch xếp hàng và bốn viên xếp chồng.', 'Four bricks in a row and four stacked.') }),
          {
            id: 'c11is-a3', type: 'open', kind: 'explain',
            prompt: q('Trên kệ có một lọ chỉ ghi “C₂H₆O”. Bạn con định dùng để sát khuẩn tay vì “đó là công thức của cồn”. Con khuyên bạn thế nào và vì sao?', 'A bottle on the shelf says only “C₂H₆O”. A friend wants to clean hands with it, as “that is the formula of alcohol”. What do you advise, and why?'),
            figure: { svg: figA3, alt: q('Nhãn C₂H₆O và dấu hỏi.', 'A label C₂H₆O and a question mark.') },
            points: [
              q('Không dùng, vì công thức phân tử chưa đủ để biết là chất nào.', 'Do not use it: the molecular formula is not enough to know which substance it is.'),
              q('C₂H₆O còn có đồng phân khác, tính chất khác hẳn.', 'C₂H₆O has another isomer with quite different properties.'),
              q('Nhãn phải ghi tên hoặc công thức cấu tạo; hỏi người lớn.', 'A label needs the name or structure; ask an adult.')
            ],
            model: q('Con khuyên bạn đừng dùng. Công thức phân tử chưa đủ để biết là chất nào, vì C₂H₆O có hai đồng phân. Một chất là cồn, chất kia là khí rất dễ cháy. Nhãn phải ghi tên hoặc công thức cấu tạo, nên hãy hỏi người lớn.', 'Do not use it. The molecular formula is not enough to know what it is, since C₂H₆O has two isomers. One is alcohol, the other a very flammable gas. A label needs the name or structure, so ask an adult.'),
            explain: q('Ngay cả lọ ghi “cồn” cũng cần xem kĩ: methanol cùng họ với cồn y tế nhưng rất độc.', 'Even a bottle marked “alcohol” needs care: methanol belongs to the same family but is very poisonous.')
          }
        ],
        mission: q('Lấy đất nặn và tăm, nặn mọi cách nối 4 viên C thành mạch hở. Con ra mấy chất thật sự khác nhau? Thử tiếp với 5 viên.', 'With modelling clay and toothpicks, make every open chain of 4 C. How many are truly different? Then try 5.')
      },
      review: {
        cards: [
          { id: 'c11is-r1', front: q('Đồng phân là gì?', 'What are isomers?'), back: q('Các chất cùng công thức phân tử nhưng khác cấu tạo.', 'Substances with one molecular formula but different structures.') },
          { id: 'c11is-r2', front: q('Đồng đẳng là gì?', 'What are homologues?'), back: q('Các chất cùng nhóm chức, hơn nhau một hay nhiều CH₂.', 'Substances with one functional group, one or more CH₂ apart.') },
          { id: 'c11is-r3', front: q('Bẻ cong mạch carbon có ra chất mới không?', 'Does bending a carbon chain make a new substance?'), back: q('Không, vì trật tự nối vẫn giữ nguyên.', 'No, the order of joining is unchanged.') },
          { id: 'c11is-r4', front: q('Dọc theo một dãy đồng đẳng, nhiệt độ sôi thế nào?', 'Along a homologous series, what does boiling point do?'), back: q('Tăng dần, vì mạch dài níu nhau chặt hơn.', 'It climbs, as longer chains grip harder.') },
          { id: 'c11is-r5', front: q('C₅H₁₂ có mấy đồng phân?', 'How many isomers has C₅H₁₂?'), back: q('Ba: mạch thẳng, một nhánh, hai nhánh.', 'Three: straight, one branch, two branches.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
