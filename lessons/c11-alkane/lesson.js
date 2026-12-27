/* Lesson: c11-alkane — Alkane: phản ứng thế, cracking, reforming (Hoá học 11, Chương 4, Bài 15). */
/* Kiến thức chuẩn của chương trình Hoá học 11; mọi số liệu, tên người, tình huống là giả sử, tự đặt. Không chép câu chữ hay bài tập của sách.
 * Không dùng câu sinh theo tham số (hình phải vẽ theo từng tình huống). Không dùng PhET. Hình vẽ từ số liệu, test đo lại từ SVG.
 * Video: tên và link lấy từ YouTube ngày 2026-12-27, chưa ai xem hết. */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card, M = KL.widgets['c11-alkane/alkane-lab'].model, D = M.draw;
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
  function sun(x, y) { return path('M' + (x - 28) + ',' + y + ' H' + (x + 28) + ' M' + x + ',' + (y - 28) + ' V' + (y + 28) + ' M' + (x - 20) + ',' + (y - 20) + ' L' + (x + 20) + ',' + (y + 20) + ' M' + (x - 20) + ',' + (y + 20) + ' L' + (x + 20) + ',' + (y - 20), '#f59e0b', 4) + dot(x, y, 15, '#fde047'); }
  function chain(x, y, n, g, c) { var s = path('M' + x + ',' + y + ' H' + (x + (n - 1) * g), INK, 5), i; for (i = 0; i < n; i++) s += dot(x + i * g, y, 8, c || '#334155'); return s; }
  function dbl(x, y, g) { return path('M' + x + ',' + (y - 4) + ' H' + (x + g) + ' M' + x + ',' + (y + 4) + ' H' + (x + g), INK, 3) + dot(x, y, 8, '#dc2626') + dot(x + g, y, 8, '#dc2626'); }
  function ring(x, y, r) { var p = [0, 1, 2, 3, 4, 5].map(function (i) { return [(x + r * Math.sin(i * Math.PI / 3)).toFixed(1), (y - r * Math.cos(i * Math.PI / 3)).toFixed(1)]; }); return path('M' + p.map(function (a) { return a.join(','); }).join(' L') + ' Z', INK, 5) + p.map(function (a) { return dot(+a[0], +a[1], 7, '#334155'); }).join(''); }
  function flask(x, y, c) { return '<path d="M' + (x - 12) + ',' + y + ' H' + (x + 12) + ' V' + (y + 28) + ' L' + (x + 34) + ',' + (y + 84) + ' H' + (x - 34) + ' L' + (x - 12) + ',' + (y + 28) + ' Z" fill="' + c + '" stroke="' + INK + '" stroke-width="3"/>'; }

  var figHook = card('<rect x="34" y="14" width="70" height="92" rx="6" fill="#57534e" stroke="' + INK + '" stroke-width="3"/>' + chain(136, 60, 11, 22), 120);

  /* learning part 1 */
  var figInert = card(chain(40, 56, 5, 26) + path('M176,14 V98', '#94a3b8', 3) + tile(196, 28, 84, 54, '#fee2e2') + big(238, 64, 'HCl', INK, 26) + tile(296, 28, 90, 54, '#dbeafe') + big(341, 64, 'NaOH', INK, 24), 112);
  var figSwap = card(big(76, 66, 'CH₃–H', INK, 26) + go(136, 72, 196, 72, INK) + sun(166, 34) + big(268, 66, 'CH₃–Cl', GREEN, 26) + big(268, 106, '+ HCl', INK, 24) + big(76, 106, '+ Cl₂', INK, 24), 120);
  var figPlace = card(path('M70,70 H190 M130,70 V28', INK, 5) + [[70, 70], [190, 70], [130, 28]].map(function (p) { return dot(p[0], p[1], 13, '#cbd5e1'); }).join('') + dot(130, 70, 16, '#f97316') + go(206, 116, 152, 84, RED) + big(244, 126, 'Br', RED, 32), 138);

  /* learning part 2 */
  var figCrack = card(chain(34, 34, 12, 30) + path('M263,14 V54', RED, 5) + go(200, 54, 200, 84, INK) + chain(34, 106, 8, 30) + dbl(300, 106, 34), 122);
  var figReform = card(chain(30, 60, 6, 22) + go(162, 60, 212, 60, INK) + ring(262, 60, 34) + big(346, 69, '+ H₂', BLUE, 25), 116);
  var figUses = card(chain(24, 40, 7, 20) + go(164, 40, 214, 40, INK) + tile(240, 14, 70, 50, '#fecaca') + path('M310,30 H330 V58', INK, 5) + dbl(60, 98, 34) + go(164, 98, 214, 98, INK) + '<path d="M246,80 H300 L306,120 H240 Z" fill="#e0f2fe" stroke="' + INK + '" stroke-width="3"/>', 132);

  /* learning part 3 */
  var figCO = card(big(70, 66, 'C₈H₁₈', INK, 26) + go(120, 56, 160, 40, GREEN) + go(120, 62, 160, 92, RED) + big(230, 48, 'CO₂', GREEN, 28) + big(230, 106, 'CO, C', RED, 28), 124);
  var figCat = card(big(62, 48, 'CO', RED, 28) + big(62, 98, 'NO', RED, 28) + go(94, 60, 130, 60, INK) + tile(144, 24, 100, 76, '#cbd5e1') + [168, 194, 220].map(function (x) { return path('M' + x + ',32 V92', '#64748b', 5); }).join('') + go(258, 60, 294, 60, INK) + big(346, 48, 'CO₂', GREEN, 26) + big(346, 98, 'N₂', GREEN, 26), 120);

  /* questions */
  var figC1 = card(flask(80, 14, '#d9f99d') + go(140, 60, 220, 60, INK) + sun(180, 34) + big(290, 80, '?', RED, 56), 112);
  var figC2 = card(chain(60, 40, 5, 34) + path('M213,18 V62', RED, 5) + chain(232, 40, 4, 34) + big(120, 96, 'C–', INK, 30) + big(300, 96, '–C', INK, 30) + big(212, 98, '?', RED, 36), 116);
  var figP1 = card(tile(20, 20, 360, 60, '#fff') + big(200, 60, 'CH₄ + Cl₂ → CH₄Cl₂', INK, 27), 100);
  var figP2 = card(big(90, 66, 'CH₄', INK, 32) + big(200, 66, '+', INK, 30) + [[270, 34], [310, 34], [350, 34], [270, 70], [310, 70], [350, 70]].map(function (p) { return dot(p[0] - 7, p[1], 9, '#84cc16') + dot(p[0] + 7, p[1], 9, '#84cc16'); }).join(''), 104);
  var figP3 = card('<path d="M30,58 L190,44 L206,58 L190,72 Z" fill="#cbd5e1" stroke="' + INK + '" stroke-width="3"/>' + tile(206, 44, 70, 28, '#92400e') + tile(306, 30, 66, 60, '#fef3c7') + path('M300,30 H378', INK, 7), 112);
  var figP4 = card(big(70, 66, 'C₁₂H₂₆', INK, 25) + go(134, 56, 174, 56, INK) + big(226, 66, 'C₈H₁₈', INK, 27) + big(286, 66, '+', INK, 27) + tile(312, 28, 66, 56, '#fee2e2') + big(345, 68, 'X', RED, 32), 104);
  var figP5 = card(tile(318, 34, 56, 66, '#38bdf8') + tile(334, 18, 24, 16, '#94a3b8') + tile(222, 26, 60, 74, '#ef4444') + path('M282,46 H298 V80', INK, 5) + '<path d="M20,100 V60 H48 L60,40 H88 V100 Z" fill="#facc15" stroke="' + INK + '" stroke-width="3"/>' + tile(118, 78, 76, 22, '#1e293b') + path('M130,89 H146 M160,89 H178', '#fff', 4), 114);
  var figP6 = card(tile(14, 30, 64, 56, '#fef9c3') + big(46, 70, 'X', INK, 32) + big(130, 68, '+ Cl₂', INK, 23) + go(182, 58, 214, 58, INK) + tile(220, 30, 158, 56, '#dcfce7') + big(299, 69, 'X–Cl', INK, 28), 104);
  var figA1 = card(chain(24, 60, 6, 22) + go(152, 60, 202, 60, INK) + '<path d="M230,24 H300 L308,100 H222 Z" fill="#e0f2fe" stroke="' + INK + '" stroke-width="3"/>' + path('M248,24 Q265,2 282,24', INK, 4) + big(348, 76, '?', RED, 46), 114);
  var figA2 = card([40, 80, 120, 160, 240, 280, 320, 360].map(function (x) { return dot(x, 34, 11, '#fbbf24') + path('M' + x + ',46 V80', '#2563eb', 12); }).join('') + path('M40,58 H180 M220,58 H360', INK, 5) + path('M200,12 V96', RED, 4), 104);
  var figA3 = card('<rect x="50" y="34" width="76" height="70" rx="8" fill="#ef4444" stroke="' + INK + '" stroke-width="3"/>' + path('M66,34 V20 H100', INK, 6) + path('M150,40 Q176,20 200,42 Q226,62 252,40', '#94a3b8', 4) + '<path d="M310,104 Q276,80 306,40 Q346,76 310,104 Z" fill="#f97316" stroke="#b91c1c" stroke-width="3"/>', 118);
  var figSummary = card(chain(24, 34, 6, 22) + path('M101,16 V52', RED, 4) + ring(220, 50, 30) + big(330, 58, 'C–Cl', GREEN, 28), 98);
  function mc(id, kind, prompt, options, explain, figure) {   // options: [text, feedback, true for the right one]
    var o = { id: id, type: 'mcq', kind: kind, prompt: prompt, options: options.map(function (x) { var r = { text: x[0], feedback: x[1] }; if (x[2]) r.correct = true; return r; }), explain: explain };
    if (figure) o.figure = figure;
    return o;
  }

  KL.registerLesson({
    id: 'c11-alkane',
    version: 1,
    minutes: 40,
    summary: q('Alkane trơ đến mức đựng được acid, vậy mà người ta vẫn bẻ, nối, gắn lại chúng để làm xăng và nhựa. Con xem họ làm bằng cách nào.', 'Alkanes are so unreactive they can sit beside acid. Yet people break, rejoin and swap them to make petrol and plastics. See how.'),
    terms: [q('phản ứng thế halogen', 'halogen substitution'), q('cracking', 'cracking of alkanes'), q('reforming', 'reforming of alkanes'), q('cháy không hoàn toàn', 'incomplete combustion')],
    videos: [
      { kind: 'video', lang: 'vi', source: 'Học Hóa Đến Chết', verified: '2026-12-27', title: q('Hoá 11, Bài 15: Alkane', 'Grade 11 chemistry: alkanes (Vietnamese)'), url: 'https://www.youtube.com/watch?v=gbDnHi080hQ' },
      { kind: 'video', lang: 'en', source: 'FuseSchool - Global Education', verified: '2026-12-27', title: q('Cracking là gì, để làm gì (tiếng Anh)', 'Hydrocarbon cracking and why it is done'), url: 'https://www.youtube.com/watch?v=Xsqlv4rWnEg' }
    ],
    steps: {
      hook: {
        scenario: q('Chưng cất dầu thô xong, nhà máy thừa rất nhiều dầu nặng đặc quánh, mạch hơn hai mươi C. Xe máy lại cần xăng, mạch chừng tám C, mà xăng thì thiếu.', 'After distilling crude oil, a refinery is left with lots of thick heavy oil, with chains of over twenty C. Motorbikes need petrol, about eight C, and there is not enough.'),
        prompt: q('Làm sao có thêm xăng?', 'How can they get more petrol?'),
        figure: { svg: figHook, alt: q('Thùng dầu nặng và một mạch carbon rất dài.', 'A drum of heavy oil and a very long carbon chain.') },
        options: [
          { text: q('Pha loãng dầu nặng với nước', 'Thin the heavy oil with water') },
          { text: q('Chưng cất dầu nặng thêm lần nữa', 'Distil the heavy oil once more') },
          { text: q('Bẻ gãy các mạch dài', 'Snap the long chains') }
        ],
        answer: 2,
        reveal: q('Chưng cất chỉ tách những phân tử có sẵn, không tạo ra phân tử mới. Muốn mạch ngắn thì phải bẻ mạch dài: đun nóng cùng chất xúc tác. Nhờ vậy, một thùng dầu thô cho được nhiều xăng hơn hẳn.', 'Distilling only separates molecules already there. To get short chains you must break long ones, using heat and a catalyst. That way a barrel of crude gives far more petrol.')
      },
      explore: {
        intro: q('Con đoán trước, kết quả hiện sau. Mỗi câu chỉ tính lần đoán đầu.', 'Guess first, then see the result. Only the first guess of each case counts.'),
        widget: 'c11-alkane/alkane-lab',
        tasks: [
          { id: 'c11ak-t1', auto: true, text: q('Mở Đếm chỗ gắn. Đoán đúng ngay lần đầu ở 4 câu.', 'Open Count the places. Get 4 cases right on the first guess.') },
          { id: 'c11ak-t2', auto: true, text: q('Mở Phản ứng loại nào. Đoán đúng ngay lần đầu ở 4 câu.', 'Open Which reaction. Get 4 cases right on the first guess.') },
          { id: 'c11ak-t3', auto: false, text: q('Tự trả lời rồi đánh dấu: phản ứng nào giữ nguyên số C của mạch, phản ứng nào không?', 'Answer for yourself, then tick: which reactions keep the number of C, and which do not?') }
        ]
      },
      why: {
        blocks: [
          {
            type: 'chain',
            title: q('Trơ, nhưng không trơ mãi', 'Inert, but not for ever'),
            items: [
              { svg: figInert, alt: q('Mạch alkane đứng cạnh acid và base mà không đổi.', 'An alkane chain next to acid and base, unchanged.'), text: q('Alkane chỉ có liên kết đơn C–C và C–H, bền và hầu như không phân cực. Acid, base thường không làm gì được.', 'Alkanes have only C–C and C–H single bonds, strong and hardly polar. Ordinary acids and bases do nothing to them.') },
              { svg: figSwap, alt: q('Có ánh sáng, Cl thay chỗ một H.', 'In light, Cl takes the place of an H.'), text: q('Có ánh sáng hoặc nhiệt, Cl₂ và Br₂ thay được H: **phản ứng thế**. Halogen vào, H đi ra dưới dạng HCl hay HBr.', 'With light or heat, Cl₂ and Br₂ can replace H: **substitution**. Halogen goes in, H leaves as HCl or HBr.') },
              { svg: figPlace, alt: q('Br gắn vào C nối nhiều C nhất.', 'Br goes to the C joined to most others.'), text: q('H ở C nối với nhiều C khác thì dễ bị thay hơn. Br₂ rất kén chỗ, Cl₂ thì dễ dãi.', 'H on a C joined to more C is easier to replace. Br₂ is very choosy, Cl₂ is not.') }
            ]
          },
          { type: 'check', question: mc('c11ak-c1', 'predict',
            q('Bình kín chứa methane và khí chlorine màu vàng lục, để trong tối cả ngày không đổi. Mang bình ra chỗ sáng thì con thấy gì?', 'A sealed flask of methane and yellow-green chlorine sits in the dark all day unchanged. Bring it into light. What do you see?'),
            [
              [q('Vẫn y nguyên, vì alkane trơ', 'No change, as alkanes are inert'), q('Ánh sáng làm được gì với phân tử Cl₂?', 'What can light do to a Cl₂ molecule?')],
              [q('Màu vàng lục nhạt dần', 'The yellow-green fades'), q('Ánh sáng tách Cl₂ ra, rồi Cl gắn vào carbon.', 'Light splits Cl₂, and the Cl ends up on carbon.'), true],
              [q('Màu vàng lục đậm thêm', 'The yellow-green deepens'), q('Có thêm Cl₂ từ đâu ra không?', 'Is any more Cl₂ coming from somewhere?')],
              [q('Bình chuyển sang màu tím', 'The flask turns purple'), q('Trong bình có nguyên tố nào cho màu tím không?', 'Is there anything purple-making inside?')]
            ],
            q('Ánh sáng chỉ là cú mồi. Mỗi Cl tự do gây ra hàng nghìn lượt thế nối tiếp, nên nắng gắt có thể gây nổ.', 'Light is only the trigger. Each free Cl sets off thousands of swaps in a row, so strong sunlight can cause an explosion.'),
            { svg: figC1, alt: q('Bình khí vàng lục được đưa ra ánh sáng.', 'A flask of yellow-green gas brought into light.') }) },
          {
            type: 'chain',
            title: q('Bẻ mạch, xếp lại mạch', 'Break it, rearrange it'),
            items: [
              { svg: figCrack, alt: q('Mạch dài bị cắt thành mạch ngắn và một mảnh có nối đôi.', 'A long chain is cut into a shorter one and a piece with a double bond.'), text: q('**Cracking**: nhiệt và xúc tác bẻ mạch dài thành alkane ngắn hơn và alkene.', '**Cracking**: heat and a catalyst snap a long chain into a shorter alkane and an alkene.') },
              { svg: figReform, alt: q('Mạch thẳng thành vòng, nhả H₂.', 'A straight chain becomes a ring and gives off H₂.'), text: q('**Reforming**: số C giữ nguyên, mạch thẳng thành mạch nhánh hoặc vòng thơm. Xăng cháy êm hơn.', '**Reforming**: the number of C stays, but straight chains become branched or aromatic rings. Petrol burns more smoothly.') },
              { svg: figUses, alt: q('Mạch vừa cho xăng, mảnh có nối đôi cho nhựa.', 'Medium chains for petrol, double-bonded pieces for plastic.'), text: q('Từ dầu nặng ta có thêm xăng, và alkene để làm nhựa. Phần thừa thành thứ cần dùng.', 'Heavy oil thus yields more petrol, plus alkenes for plastics. Leftovers become useful.') }
            ]
          },
          { type: 'check', question: mc('c11ak-c2', 'explain',
            q('Bẻ một phân tử alkane làm đôi, không cho thêm gì. Vì sao không bao giờ được hai phân tử alkane?', 'Snap one alkane molecule in two, adding nothing. Why can you never get two alkanes?'),
            [
              [q('Vì một mảnh luôn cháy mất', 'Because one piece always burns'), q('Trong tháp cracking có oxygen không?', 'Is there oxygen in a cracking tower?')],
              [q('Vì hai mảnh luôn dài bằng nhau', 'Because the pieces are always equal'), q('Trong trò chơi, tám C gãy thành mấy và mấy?', 'In the game, what did eight C split into?')],
              [q('Vì thiếu hai H để bịt hai đầu gãy', 'Because two H are missing to cap the broken ends'), q('Thiếu H nên hai C cạnh nhau phải nối đôi.', 'Short of H, two neighbouring C make a double bond.'), true],
              [q('Vì C không nối đơn được nữa', 'Because C can no longer form single bonds'), q('Mảnh alkane vừa sinh ra có liên kết gì?', 'What bonds does the new alkane piece have?')]
            ],
            q('Nếu bơm thêm H₂ vào thì bịt được cả hai đầu. Nhà máy có làm vậy, gọi là hydrocracking.', 'If you pump in H₂, both ends can be capped. Refineries do this too: hydrocracking.'),
            { svg: figC2, alt: q('Mạch bị bẻ, hai đầu C còn trống tay.', 'A chain snapped, leaving two bare C ends.') }) },
          {
            type: 'chain',
            title: q('Khi alkane cháy', 'When alkanes burn'),
            items: [
              { svg: figCO, alt: q('Đủ khí thì ra CO₂, thiếu khí thì ra CO và muội.', 'With enough air CO₂; with too little, CO and soot.'), text: q('Đủ oxygen, xăng cháy thành CO₂ và nước. Thiếu oxygen, nó còn sinh ra CO rất độc và muội than.', 'With enough oxygen petrol burns to CO₂ and water. With too little it also makes toxic CO and soot.') },
              { svg: figCat, alt: q('CO và NO qua bộ xúc tác thành CO₂ và N₂.', 'CO and NO pass a catalyst and become CO₂ and N₂.'), text: q('Trong ống xả có bộ xúc tác: CO và NO gặp nhau trên đó, đổi thành CO₂ và N₂ ít hại hơn.', 'Exhaust pipes hold a catalyst where CO and NO meet and turn into CO₂ and N₂, which do less harm.') }
            ]
          },
          { type: 'callout', kind: 'model', text: q('Mỗi phương trình ở đây chỉ là một khả năng. Cracking thật cho hỗn hợp hàng trăm chất, phải chưng cất lại.', 'Each equation here is just one possibility. Real cracking gives a mix of hundreds, which must be distilled again.') }
        ]
      },
      summary: {
        figure: { svg: figSummary, alt: q('Mạch bị cắt, vòng sáu C, liên kết C–Cl.', 'A cut chain, a six-C ring and a C–Cl bond.') },
        keyPoints: [
          { svg: figSwap, alt: q('Phản ứng thế.', 'Substitution.'), text: q('Có ánh sáng, halogen thế chỗ H.', 'In light, a halogen takes the place of H.') },
          { svg: figCrack, alt: q('Cracking.', 'Cracking.'), text: q('Cracking bẻ mạch dài, ra alkane ngắn và alkene.', 'Cracking snaps long chains into short alkanes and alkenes.') },
          { svg: figReform, alt: q('Reforming.', 'Reforming.'), text: q('Reforming giữ số C, đổi hình dạng mạch.', 'Reforming keeps the C count and reshapes the chain.') }
        ],
        links: [
          { lesson: 'c11-isomers', note: q('Reforming biến một chất thành đồng phân mạch nhánh của nó.', 'Reforming can turn a substance into its branched isomer.') },
          { lesson: 'c9-fuels', note: q('Lớp 9 con đã xem tháp chưng cất dầu thô.', 'In grade 9 you saw how crude oil is distilled.') }
        ]
      },
      practice: {
        questions: [
          mc('c11ak-p1', 'find-error',
            q('Mai viết phản ứng khi có ánh sáng như trong hình: cả phân tử Cl₂ gắn thẳng vào CH₄. Mai sai ở đâu?', 'Mai writes the reaction in light as in the figure: a whole Cl₂ simply joins CH₄. Where is the mistake?'),
            [
              [q('CH₄ không bao giờ phản ứng với Cl₂', 'CH₄ never reacts with Cl₂'), q('Đề đã cho điều kiện gì?', 'What condition does the question give?')],
              [q('Sản phẩm phải là C và HCl', 'The products must be C and HCl'), q('Đó là khi cháy trong Cl₂. Ở đây chỉ có ánh sáng.', 'That is burning in Cl₂. Here there is only light.')],
              [q('Phải viết hai phân tử CH₄', 'It needs two CH₄ molecules'), q('Số nguyên tử hai bên có lệch nhau không?', 'Are the atoms unequal on the two sides?')],
              [q('C đã đủ bốn liên kết, Cl vào thì H phải ra', 'C already has four bonds: if Cl enters, an H must leave'), q('Vì vậy luôn có thêm HCl.', 'That is why HCl always comes too.'), true]
            ],
            q('Muốn gắn thêm mà không mất gì thì phân tử phải có nối đôi. Alkane không có, nên chỉ thế được thôi.', 'To add without losing anything a molecule needs a double bond. Alkanes have none, so they can only swap.'),
            { svg: figP1, alt: q('Mai viết CH₄ + Cl₂ → CH₄Cl₂.', 'Mai writes CH₄ + Cl₂ → CH₄Cl₂.') }),
          mc('c11ak-p2', 'what-if',
            q('Muốn có CH₃Cl, người ta dùng nhiều methane, ít chlorine. Nếu làm ngược lại, ít methane mà rất nhiều chlorine, chiếu sáng lâu thì sao?', 'To make CH₃Cl, people use plenty of methane and little chlorine. What if it is the other way round, with long exposure to light?'),
            [
              [q('Vẫn chỉ có CH₃Cl', 'Still only CH₃Cl'), q('Trong CH₃Cl còn H nào không?', 'Does CH₃Cl have any H left?')],
              [q('Mạch carbon dài ra', 'The carbon chain grows'), q('Phản ứng thế có nối C với C không?', 'Does substitution join C to C?')],
              [q('Các H bị thay dần, tới CCl₄', 'The H are swapped one by one, up to CCl₄'), q('Còn H, còn Cl₂ và còn ánh sáng thì còn thế tiếp.', 'While H, Cl₂ and light remain, swapping goes on.'), true],
              [q('Không có phản ứng, vì thừa chlorine', 'No reaction, as there is too much chlorine'), q('Dư chlorine thì cản trở điều gì?', 'What would extra chlorine prevent?')]
            ],
            q('Trong hoá học, tỉ lệ chất ban đầu là một cách lái phản ứng, không chỉ là chuyện nhiều hay ít sản phẩm.', 'In chemistry the starting ratio is a steering wheel, not just a matter of more or less product.'),
            { svg: figP2, alt: q('Một CH₄ và rất nhiều phân tử chlorine.', 'One CH₄ and a great many chlorine molecules.') }),
          mc('c11ak-p3', 'explain',
            q('Thợ mộc bôi sáp dầu khoáng, vốn là alkane mạch dài, lên lưỡi cưa thép trước khi cất. Vì sao cưa đỡ gỉ?', 'A carpenter rubs mineral wax, made of long alkanes, on a steel saw before storing it. Why does it rust less?'),
            [
              [q('Vì sáp phản ứng với sắt tạo thành một lớp cứng', 'Because wax reacts with iron to form a hard layer on it'), q('Alkane có dễ phản ứng với kim loại không?', 'Do alkanes react readily with metals?')],
              [q('Vì sáp trơ, lại không cho nước chạm vào thép', 'Because wax is inert and keeps water off the steel'), q('Không có nước và oxygen thì sắt không gỉ.', 'Without water and oxygen, iron does not rust.'), true],
              [q('Vì sáp hút hết nước trong thép', 'Because wax draws the water out of the steel'), q('Alkane và nước có ưa nhau không?', 'Do alkanes and water get along?')],
              [q('Vì sáp làm thép lạnh đi', 'Because wax cools the steel'), q('Lớp sáp mỏng có đổi nhiệt độ của cưa không?', 'Would a thin film change the temperature?')]
            ],
            q('Cũng vì trơ và không tan trong nước mà dầu loang ngoài biển rất khó phân huỷ.', 'Being inert and insoluble is also why oil spills at sea take so long to break down.'),
            { svg: figP3, alt: q('Lưỡi cưa thép và hộp sáp.', 'A steel saw and a tin of wax.') }),
          {
            id: 'c11ak-p4', type: 'numeric', kind: 'compute',
            prompt: q('Trong hình, một phân tử C₁₂H₂₆ gãy thành C₈H₁₈ và đúng một phân tử X. Mỗi phân tử X có bao nhiêu nguyên tử H?', 'In the figure, one C₁₂H₂₆ molecule snaps into C₈H₁₈ and just one molecule X. How many H atoms does X have?'),
            figure: { svg: figP4, alt: q('C₁₂H₂₆ cho C₈H₁₈ và X.', 'C₁₂H₂₆ gives C₈H₁₈ and X.') },
            answer: 8, tolerance: 0, unit: q('nguyên tử H', 'H atoms'),
            commonErrors: [
              { value: 4, feedback: q('Đó là số nguyên tử C của X.', 'That is the number of C atoms in X.') },
              { value: 10, feedback: q('Con đang coi X là alkane. Cộng lại xem đủ H không?', 'You are treating X as an alkane. Do the H add up?') }
            ],
            wrongFeedback: q('Nguyên tử không tự sinh ra hay mất đi. Đếm H hai bên.', 'Atoms are neither made nor lost. Count H on both sides.'),
            hint: q('Lấy số H ban đầu trừ số H đã biết.', 'Take the starting H minus the H you know.'),
            explain: q('26 − 18 = 8. X là C₄H₈, một alkene, dùng làm cao su và nhựa.', '26 − 18 = 8. X is C₄H₈, an alkene used for rubber and plastics.')
          },
          {
            id: 'c11ak-p5', type: 'order', kind: 'predict',
            prompt: q('Bốn thứ này đều chủ yếu là alkane. Xếp theo độ dài mạch carbon, ngắn nhất trước.', 'These four are mostly alkanes. Order them by carbon chain length, shortest first.'),
            figure: { svg: figP5, alt: q('Xe tải, mặt đường nhựa, cây xăng, bình gas.', 'A lorry, an asphalt road, a petrol pump, a gas bottle.') },
            items: [
              { text: q('Gas trong bình bếp', 'Gas in a cooking bottle') },
              { text: q('Xăng xe máy', 'Motorbike petrol') },
              { text: q('Dầu diesel của xe tải', 'Diesel for lorries') },
              { text: q('Nhựa trải mặt đường', 'Bitumen on roads') }
            ],
            wrongFeedback: q('Thứ nào bay hơi dễ nhất, thứ nào đặc nhất?', 'Which evaporates most easily, and which is thickest?'),
            hint: q('Mạch dài thì phân tử níu nhau chặt, chất đặc và khó bay hơi.', 'Long chains grip each other, so the stuff is thick and slow to evaporate.'),
            explain: q('Khoảng 3–4, 5–11, 12–20 và trên 35 C. Cracking đưa một chất từ cuối danh sách lên phía đầu.', 'Roughly 3–4, 5–11, 12–20 and over 35 C. Cracking moves a substance from the end of this list towards the start.')
          },
          mc('c11ak-p6', 'compute',
            q('Alkane X bị thay đúng một H bằng Cl. Sản phẩm có khối lượng mol 92,5 g/mol. X là chất nào? (C = 12, H = 1, Cl = 35,5)', 'Alkane X has just one H replaced by Cl. The product has a molar mass of 92.5 g/mol. What is X? (C = 12, H = 1, Cl = 35.5)'),
            [
              [q('C₄H₁₀', 'C₄H₁₀'), q('92,5 − 35,5 = 57, là C₄H₉. Trả lại một H.', '92.5 − 35.5 = 57, which is C₄H₉. Give one H back.'), true],
              [q('C₃H₈', 'C₃H₈'), q('Thử gắn Cl vào rồi cộng lại xem.', 'Put the Cl on and add it up.')],
              [q('C₄H₈', 'C₄H₈'), q('Chất này có phải alkane không?', 'Is this an alkane?')],
              [q('C₅H₁₂', 'C₅H₁₂'), q('Bỏ Cl ra, phần còn lại nặng bao nhiêu?', 'Without the Cl, how heavy is the rest?')]
            ],
            q('Mỗi lần thế, khối lượng mol tăng 34,5: thêm 35,5 của Cl, bớt 1 của H.', 'Each swap adds 34.5 to the molar mass: plus 35.5 for Cl, minus 1 for H.'),
            { svg: figP6, alt: q('X gặp Cl₂ thành X–Cl.', 'X meets Cl₂ and becomes X–Cl.') })
        ]
      },
      apply: {
        intro: q('Nhà máy nhựa, trò nắm tay, can xăng trong bếp: ba tình huống, một họ chất.', 'A plastics plant, a hand-holding game, a petrol can in the kitchen: three scenes, one family.'),
        questions: [
          mc('c11ak-a1', 'real-world',
            q('Một nhà máy thừa alkane mạch vừa, trong khi xưởng bên cạnh cần ethylene để làm túi nhựa. Nên làm gì với phần thừa?', 'A plant has spare medium-chain alkanes, while the workshop next door needs ethylene for plastic bags. What should be done with the spare?'),
            [
              [q('Nung nóng cho mạch gãy ngắn', 'Heat it until the chains snap short'), q('Mảnh thiếu H chính là alkene, ngắn nhất là ethylene.', 'The pieces short of H are alkenes, the shortest being ethylene.'), true],
              [q('Đốt đi để lấy nhiệt', 'Burn it for heat'), q('Đốt xong, carbon nằm trong chất gì?', 'After burning, where is the carbon?')],
              [q('Trộn chlorine rồi phơi nắng', 'Mix with chlorine in the sun'), q('Phản ứng ấy có tạo nối đôi không?', 'Does that reaction make double bonds?')],
              [q('Làm lạnh cho đông lại thành nhựa', 'Freeze it until it becomes plastic'), q('Đông lại có đổi được liên kết trong phân tử không?', 'Does freezing change the bonds inside molecules?')]
            ],
            q('Phần lớn ethylene trên thế giới được làm ra như vậy, ở trên 800 °C, trong chưa đầy một giây.', 'Most of the world’s ethylene is made this way, above 800 °C and in under a second.'),
            { svg: figA1, alt: q('Mạch carbon vừa và chiếc túi nhựa.', 'A medium carbon chain and a plastic bag.') }),
          mc('c11ak-a2', 'connect',
            q('Tám bạn nắm tay thành hàng rồi tách làm hai nhóm. Ở chỗ tách, mỗi bên có một bàn tay trống. Trong cracking, tay trống của mảnh thiếu H xử lí ra sao?', 'Eight friends hold hands in a line, then split in two. Each side has one empty hand. In cracking, what happens to the empty hand of the piece short of H?'),
            [
              [q('Nó để trống mãi như vậy', 'It stays empty for good'), q('C có chịu chỉ có ba liên kết không?', 'Is C content with three bonds?')],
              [q('Nó nắm một nguyên tử O', 'It grabs an O atom'), q('Trong tháp có O không?', 'Is there any O in the tower?')],
              [q('Nó nắm lại đúng mảnh kia như lúc chưa gãy', 'It takes hold of the other piece again, as before'), q('Vậy thì mạch có gãy không?', 'Then did the chain break at all?')],
              [q('Hai C cạnh nhau nắm thêm tay thứ hai', 'Two neighbouring C hold a second hand'), q('Đó là nối đôi.', 'That is a double bond.'), true]
            ],
            q('Ví dụ này gãy ở một điểm: C bên cạnh phải nhả bớt một H trước, rồi mới có tay để nắm thêm.', 'The picture breaks at one point: the neighbouring C must first let go of an H to have a hand to spare.'),
            { svg: figA2, alt: q('Tám bạn nắm tay, tách làm hai nhóm bốn.', 'Eight friends holding hands, split into two groups of four.') }),
          {
            id: 'c11ak-a3', type: 'open', kind: 'explain',
            prompt: q('Bạn con nói: “Xăng là alkane, mà alkane trơ, nên để can xăng cạnh bếp cũng không sao.” Con trả lời bạn thế nào?', 'A friend says: “Petrol is alkanes, and alkanes are inert, so a petrol can by the stove is fine.” What do you answer?'),
            figure: { svg: figA3, alt: q('Can xăng bay hơi về phía ngọn lửa.', 'Vapour drifting from a petrol can to a flame.') },
            points: [
              q('Alkane trơ với acid, base ở nhiệt độ thường, không trơ với lửa.', 'Alkanes are inert to acids and bases at room temperature, not to flames.'),
              q('Xăng mạch ngắn nên bay hơi mạnh, hơi bay tới bếp là cháy.', 'Petrol has short chains and evaporates fast; vapour reaching the stove ignites.'),
              q('Phải để xa lửa, đậy kín, chỗ thoáng, và báo người lớn.', 'Keep it far from flames, sealed, in fresh air, and tell an adult.')
            ],
            model: q('Alkane chỉ trơ với acid, base ở nhiệt độ thường. Có oxygen và lửa thì chúng cháy rất mạnh. Xăng mạch ngắn nên bay hơi nhanh, hơi lan tới bếp là bùng cháy. Phải để can xa lửa, đậy kín, chỗ thoáng, và báo người lớn.', 'Alkanes are inert only to acids and bases at room temperature. With oxygen and a flame they burn fiercely. Petrol evaporates fast, and vapour reaching the stove ignites. Keep the can far from flames, sealed, in fresh air, and tell an adult.'),
            explain: q('“Trơ” luôn phải kèm câu hỏi: trơ với cái gì, ở điều kiện nào?', '“Inert” always needs a follow-up: inert to what, and under which conditions?')
          }
        ],
        mission: q('Tìm quanh nhà những thứ làm từ alkane: nến, sáp nẻ, dầu máy khâu. Đọc nhãn tìm chữ “paraffin”, “petrolatum”. Xếp chúng từ loãng tới đặc.', 'Look around the house for alkanes: candles, lip balm, sewing machine oil. Find “paraffin” or “petrolatum” on labels. Order them from runny to solid.')
      },
      review: {
        cards: [
          { id: 'c11ak-r1', front: q('Alkane gặp Cl₂ khi có ánh sáng thì sao?', 'What do alkanes do with Cl₂ in light?'), back: q('Phản ứng thế: Cl thay chỗ H, sinh ra thêm HCl.', 'Substitution: Cl replaces H, and HCl forms too.') },
          { id: 'c11ak-r2', front: q('Cracking là gì?', 'What is cracking?'), back: q('Bẻ mạch dài thành alkane ngắn hơn và alkene.', 'Snapping a long chain into a shorter alkane and an alkene.') },
          { id: 'c11ak-r3', front: q('Reforming là gì?', 'What is reforming?'), back: q('Biến mạch thẳng thành mạch nhánh hoặc vòng thơm, giữ số C.', 'Turning straight chains into branched ones or aromatic rings, keeping the C count.') },
          { id: 'c11ak-r4', front: q('Vì sao alkane khá trơ?', 'Why are alkanes rather inert?'), back: q('Chỉ có liên kết đơn C–C, C–H bền, hầu như không phân cực.', 'They have only strong, barely polar C–C and C–H single bonds.') },
          { id: 'c11ak-r5', front: q('Xăng cháy thiếu oxygen sinh ra gì đáng sợ?', 'What dangerous thing forms when petrol burns with too little oxygen?'), back: q('Khí CO, không màu, không mùi, rất độc.', 'CO gas: colourless, odourless and very toxic.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
