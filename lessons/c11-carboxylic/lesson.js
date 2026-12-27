/* Lesson: c11-carboxylic — Carboxylic acid: acid yếu, ester hoá, an toàn (Hoá học 11, Chương 6, Bài 24). */
/* Kiến thức chuẩn của chương trình Hoá học 11; mọi số liệu, tên người, tình huống là giả sử, tự đặt. Không chép câu chữ hay bài tập của sách.
 * Không dùng câu sinh theo tham số (hình phải vẽ theo từng tình huống). Không dùng PhET. Hình vẽ từ số liệu, test đo lại từ SVG.
 * Video: tên và link lấy từ YouTube ngày 2026-12-27, chưa ai xem hết. */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card, M = KL.widgets['c11-carboxylic/acid-lab'].model, D = M.draw;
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
  function tube(x, y, c, gas) { return '<path d="M' + (x - 19) + ',' + y + ' V' + (y + 66) + ' Q' + x + ',' + (y + 90) + ' ' + (x + 19) + ',' + (y + 66) + ' V' + y + ' Z" fill="' + c + '" stroke="' + INK + '" stroke-width="3"/>' + (gas ? [[-7, 26], [6, 36], [-3, 48], [8, 58], [-8, 62]].map(function (p) { return dot(x + p[0], y + p[1], 5, '#fff'); }).join('') : ''); }
  function lemon(x, y) { return '<ellipse cx="' + x + '" cy="' + y + '" rx="34" ry="25" fill="#fde047" stroke="' + INK + '" stroke-width="3"/>' + dot(x + 35, y, 6, '#eab308'); }

  var figHook = card('<path d="M50,40 H130 L122,108 H58 Z" fill="#cbd5e1" stroke="' + INK + '" stroke-width="3"/>' + path('M130,52 L156,40 M62,40 Q90,10 118,40', INK, 5) + '<path d="M59,86 H121 V106 H60 Z" fill="#fff" stroke="#94a3b8" stroke-width="2.5"/>' + go(176, 66, 226, 66, INK) + tile(250, 34, 44, 74, '#fde68a') + tile(260, 16, 24, 18, '#b45309') + big(340, 84, '?', RED, 50), 122);

  /* learning part 1 */
  var figWhat = card(path('M70,68 H100 M111,56 V34 M121,56 V34 M130,72 L160,88', INK, 5) + dot(56, 68, 14, '#94a3b8') + dot(116, 68, 15, '#334155') + dot(116, 24, 13, '#dc2626') + dot(172, 94, 13, '#dc2626') + path('M185,94 H204', INK, 5) + dot(214, 94, 10, '#e2e8f0') + path('M248,16 V108', '#94a3b8', 3) + big(322, 74, 'COOH', RED, 32), 124);
  function pair(x) { return dot(x, 36, 13, '#dc2626') + dot(x, 92, 13, '#dc2626'); }
  var figPair = card(dot(70, 64, 16, '#334155') + dot(230, 64, 16, '#334155') + path('M80,54 L102,40 M80,74 L102,88 M220,54 L198,40 M220,74 L198,88', INK, 5) + pair(112) + pair(188) + dot(140, 92, 8, '#e2e8f0') + dot(160, 36, 8, '#e2e8f0') + path('M128,36 H134 M140,36 H146 M154,92 H160 M166,92 H172', '#2563eb', 5) + big(322, 74, '118 °C', RED, 30), 126);
  var figRank = card([['HCl', 150, '#dc2626'], ['CH₃COOH', 90, '#f97316'], ['H₂CO₃', 56, '#facc15'], ['C₆H₅OH', 24, '#e2e8f0']].map(function (r, i) { return big(90, 34 + i * 32, r[0], INK, 23) + '<rect x="172" y="' + (14 + i * 32) + '" width="' + r[1] + '" height="22" rx="5" fill="' + r[2] + '" stroke="' + INK + '" stroke-width="2"/>'; }).join(''), 146);

  /* learning part 2 */
  var figAcid = card([['Mg', 'H₂'], ['CaCO₃', 'CO₂']].map(function (r, i) { var x = 64 + i * 200; return big(x, 72, r[0], INK, 25) + go(x + 46, 62, x + 76, 62, INK) + tube(x + 104, 16, '#fef9c3', true); }).join('') + path('M206,16 V108', '#94a3b8', 3), 122);
  var figEster = card(big(82, 42, 'CH₃COOH', INK, 25) + big(82, 96, 'HO–C₂H₅', INK, 25) + go(152, 62, 200, 62, '#b45309') + big(294, 52, 'CH₃COOC₂H₅', GREEN, 24) + big(294, 98, '+ H₂O', BLUE, 25), 116);
  var figVin = card(big(80, 72, 'C₂H₅OH', INK, 26) + big(172, 72, '+ O₂', BLUE, 25) + go(210, 62, 250, 62, '#a16207') + big(322, 72, 'CH₃COOH', GREEN, 24), 104);

  /* learning part 3 */
  var figNature = card(lemon(64, 60) + '<path d="M140,34 H214 L206,102 H148 Z" fill="#bbf7d0" stroke="' + INK + '" stroke-width="3"/>' + path('M154,52 Q176,40 200,54 M156,70 Q178,58 200,72 M158,88 Q178,78 198,88', '#15803d', 6) + dot(284, 66, 12, '#7f1d1d') + dot(308, 66, 10, '#7f1d1d') + dot(336, 66, 16, '#7f1d1d') + path('M296,76 L286,96 M308,76 V98 M320,76 L330,98 M278,56 L268,40', INK, 4), 120);
  var figSour = card('<path d="M54,34 Q54,20 70,20 H110 Q126,20 126,34 V64 Q126,104 112,104 Q104,104 102,78 Q90,68 78,78 Q76,104 68,104 Q54,104 54,64 Z" fill="#fff" stroke="' + INK + '" stroke-width="3"/>' + dot(100, 40, 9, '#a16207') + go(212, 62, 150, 62, RED) + big(262, 74, 'H⁺', RED, 36) + lemon(340, 62), 118);

  /* questions */
  var figC1 = card([[70, 'C₂H₅OH'], [200, 'C₆H₅OH'], [330, 'CH₃COOH']].map(function (r) { return big(r[0], 32, r[1], INK, 22) + tube(r[0], 44, '#f8fafc'); }).join('') + big(135, 104, '?', RED, 32) + big(265, 104, '?', RED, 32), 148);
  var figC2 = card(path('M40,102 V24 M40,102 H220', INK, 4) + path('M42,34 Q80,76 130,80 H214', '#dc2626', 6) + path('M42,100 Q80,60 130,56 H214', '#16a34a', 6) + big(306, 84, '?', RED, 56), 118);
  var figP1 = card(tube(64, 14, '#fecaca') + big(130, 48, 'HCl', INK, 26) + path('M196,14 V108', '#94a3b8', 3) + tube(240, 14, '#fef9c3') + big(326, 48, 'CH₃COOH', INK, 21) + big(326, 90, '?', RED, 36), 118);
  var figP2 = card('<path d="M50,44 H150 V92 Q150,104 138,104 H62 Q50,104 50,92 Z" fill="#cbd5e1" stroke="' + INK + '" stroke-width="3"/><rect x="53" y="58" width="94" height="30" fill="#fde68a"/>' + big(100, 32, 'Al', INK, 25) + '<circle cx="216" cy="64" r="28" fill="#fff" stroke="' + INK + '" stroke-width="3"/>' + path('M216,64 V46 M216,64 L230,72', INK, 4) + go(258, 64, 300, 64, INK) + big(340, 82, '?', RED, 50), 118);
  var figP3 = card('<path d="M40,64 Q90,24 140,64 L166,44 V84 L140,64 Q90,104 40,64 Z" fill="#94a3b8" stroke="' + INK + '" stroke-width="3"/>' + dot(64, 60, 5, '#fff') + lemon(226, 62) + go(280, 62, 316, 62, INK) + big(350, 80, '?', RED, 48), 118);
  var figP4 = card(big(68, 48, '6 g', INK, 30) + go(108, 60, 160, 60, '#b45309') + big(134, 98, '75%', '#b45309', 25) + '<path d="M196,20 H232 V44 L252,64 V104 H176 V64 L196,44 Z" fill="#fef08a" stroke="' + INK + '" stroke-width="3"/>' + big(318, 78, '? g', RED, 40), 118);
  var figP5 = card(tube(64, 12, '#bae6fd') + '<rect x="46" y="28" width="36" height="22" fill="#fef08a"/>' + path('M118,18 V108', '#94a3b8', 3) + tile(170, 12, 18, 36, '#fecaca') + '<path d="M179,58 q-10,16 0,22 q10,-6 0,-22 Z" fill="#a16207" stroke="' + INK + '" stroke-width="2.5"/>' + path('M240,18 V108', '#94a3b8', 3) + '<path d="M272,44 H364 L354,104 H282 Z" fill="#bae6fd" stroke="' + INK + '" stroke-width="3"/><rect x="309" y="14" width="18" height="70" rx="8" fill="#fef9c3" stroke="' + INK + '" stroke-width="2.5"/>', 118);
  var figP6 = card(tile(50, 40, 50, 64, '#fde68a') + tile(62, 20, 26, 20, '#b45309') + big(150, 78, '+', INK, 32) + tile(184, 14, 22, 88, '#fbcfe8') + path('M195,102 V110', INK, 4) + big(286, 58, 'NaOH', INK, 26) + big(286, 104, '? mL', RED, 30), 120);
  var figA1 = card(tile(44, 38, 48, 66, '#fde68a') + tile(56, 18, 24, 20, '#b45309') + big(120, 82, '+', INK, 32) + tile(148, 38, 48, 66, '#bae6fd') + tile(160, 18, 24, 20, '#1d4ed8') + go(214, 70, 254, 70, INK) + [[288, 78, 18], [314, 60, 22], [340, 80, 18]].map(function (p) { return dot(p[0], p[1], p[2], '#d9f99d'); }).join(''), 118);
  function kid(x, c) { return dot(x, 30, 14, c) + path('M' + x + ',44 V96', c, 9); }
  var figA2 = card(kid(60, '#2563eb') + kid(140, '#f97316') + path('M60,58 H140 M60,76 H140', INK, 5) + path('M200,14 V108', '#94a3b8', 3) + kid(260, '#2563eb') + kid(340, '#f97316') + path('M260,66 H340', INK, 5), 118);
  var figA3 = card(tile(48, 40, 48, 66, '#fca5a5') + tile(60, 20, 24, 20, '#b45309') + go(114, 70, 160, 70, INK) + '<path d="M190,42 Q190,28 204,28 H232 Q246,28 246,42 V66 Q246,102 234,102 Q228,102 226,80 Q218,72 210,80 Q208,102 202,102 Q190,102 190,66 Z" fill="#fff" stroke="' + INK + '" stroke-width="3"/>' + dot(228, 46, 8, '#a16207') + '<path d="M322,20 L368,102 H276 Z" fill="#fde047" stroke="' + INK + '" stroke-width="4"/>' + big(322, 90, '!', INK, 38), 120);
  var figSummary = card(big(78, 64, 'COO–H', INK, 27) + go(134, 42, 178, 28, BLUE) + go(134, 66, 178, 84, '#b45309') + big(256, 38, 'COO–Na', GREEN, 25) + big(256, 96, 'COO–C', GREEN, 25) + lemon(352, 62), 114);
  function mc(id, kind, prompt, options, explain, figure) {   // options: [text, feedback, true for the right one]
    var o = { id: id, type: 'mcq', kind: kind, prompt: prompt, options: options.map(function (x) { var r = { text: x[0], feedback: x[1] }; if (x[2]) r.correct = true; return r; }), explain: explain };
    if (figure) o.figure = figure;
    return o;
  }

  KL.registerLesson({
    id: 'c11-carboxylic',
    version: 1,
    minutes: 40,
    summary: q('Vị chua của giấm, chanh, dưa muối đều đến từ một nhóm nhỏ: COOH. Con xem nhóm ấy nhường H thế nào, và ghép với alcohol thành mùi trái cây ra sao.', 'The sourness of vinegar, lemon and pickles comes from one small group: COOH. See how it gives up H, and joins with alcohols to make fruity smells.'),
    terms: [q('carboxylic acid', 'carboxylic acid'), q('phản ứng ester hoá', 'esterification'), q('ester', 'ester'), q('acid yếu', 'weak acid')],
    videos: [
      { kind: 'video', lang: 'vi', source: 'Học Hóa Đến Chết', verified: '2026-12-27', title: q('Hoá 11, Bài 24: Carboxylic acid', 'Grade 11 chemistry: carboxylic acids (Vietnamese)'), url: 'https://www.youtube.com/watch?v=sdR_q_AYjtc' },
      { kind: 'video', lang: 'en', source: 'The Chemistry Tutor', verified: '2026-12-27', title: q('Carboxylic acid và ester (tiếng Anh)', 'Carboxylic acids and esters'), url: 'https://www.youtube.com/watch?v=XLLdUr8xNII' }
    ],
    steps: {
      hook: {
        scenario: q('Đáy ấm đun nước bám một lớp cặn trắng cứng, cọ mãi không ra. Rót giấm vào, đun ấm, cặn sủi bọt rồi tan sạch. Vậy mà giấm ấy con vẫn chấm rau ăn được.', 'A hard white scale coats the kettle and will not scrub off. Add vinegar, warm it, and the scale fizzes away. Yet the same vinegar goes on your salad.'),
        prompt: q('Vì sao giấm tan được cặn mà không làm bỏng miệng?', 'How can vinegar dissolve scale without burning your mouth?'),
        figure: { svg: figHook, alt: q('Ấm nước có cặn trắng ở đáy và chai giấm.', 'A kettle with white scale at the bottom, and a bottle of vinegar.') },
        options: [
          { text: q('Vì giấm không phải là acid', 'Because vinegar is not an acid') },
          { text: q('Vì cặn tan được trong nước nóng', 'Because hot water dissolves the scale') },
          { text: q('Vì lúc nào cũng chỉ ít phân tử nhường H⁺', 'Because only a few molecules give H⁺ at a time') }
        ],
        answer: 2,
        reveal: q('Trong giấm, cứ vài trăm phân tử mới có khoảng một phân tử đang tách H⁺, nên giấm chua mà không ăn da. Nhưng khi cặn lấy mất H⁺, phân tử khác lại nhường tiếp. Cứ thế, giấm hoà tan được cả lớp cặn dày.', 'In vinegar only about one molecule in a few hundred has given up H⁺ at any moment, so it is sour but not burning. When the scale uses up H⁺, other molecules give theirs. Bit by bit, a thick layer dissolves.')
      },
      explore: {
        intro: q('Con đoán trước, kết quả hiện sau. Mỗi câu chỉ tính lần đoán đầu.', 'Guess first, then see the result. Only the first guess of each case counts.'),
        widget: 'c11-carboxylic/acid-lab',
        tasks: [
          { id: 'c11ca-t1', auto: true, text: q('Mở Giấm gặp ai. Đoán đúng ngay lần đầu ở 4 câu.', 'Open Who vinegar meets. Get 4 cases right on the first guess.') },
          { id: 'c11ca-t2', auto: true, text: q('Mở Chỗ của H. Đoán đúng ngay lần đầu ở 4 câu.', 'Open The place of H. Get 4 cases right on the first guess.') },
          { id: 'c11ca-t3', auto: false, text: q('Tự trả lời rồi đánh dấu: acid, muối và ester giống nhau, khác nhau ở chỗ nào?', 'Answer for yourself, then tick: how are an acid, its salt and its ester alike and different?') }
        ]
      },
      why: {
        blocks: [
          {
            type: 'chain',
            title: q('Nhóm COOH', 'The COOH group'),
            items: [
              { svg: figWhat, alt: q('C nối đôi với O và nối đơn với OH: nhóm COOH.', 'C double-bonded to O and single-bonded to OH: the COOH group.'), text: q('**Carboxylic acid** có nhóm COOH: C=O và OH cùng nằm trên một C.', 'A **carboxylic acid** has the COOH group: C=O and OH on the same C.') },
              { svg: figPair, alt: q('Hai phân tử nối nhau bằng hai liên kết hydrogen; 118 độ C.', 'Two molecules joined by two hydrogen bonds; 118 degrees C.'), text: q('Hai phân tử ghép đôi bằng hai liên kết hydrogen, rất khó tách. Acetic acid sôi tận 118 °C.', 'Two molecules pair up through two hydrogen bonds and are hard to part. Acetic acid boils as high as 118 °C.') },
              { svg: figRank, alt: q('Độ mạnh giảm dần: HCl, CH₃COOH, H₂CO₃, C₆H₅OH.', 'Strength falling: HCl, CH₃COOH, H₂CO₃, C₆H₅OH.'), text: q('C=O kéo electron khỏi OH nên H dễ rời đi. Đây là **acid yếu**, nhưng vẫn mạnh hơn carbonic acid và phenol.', 'C=O pulls electrons from OH, so H leaves easily. It is a **weak acid**, yet stronger than carbonic acid and phenol.') }
            ]
          },
          { type: 'check', question: mc('c11ca-c1', 'predict',
            q('Có ba ống: ethanol, dung dịch phenol, acetic acid. Thêm bột nở NaHCO₃ vào cả ba. Ống nào sủi bọt?', 'Three tubes hold ethanol, phenol solution and acetic acid. Add baking soda, NaHCO₃, to each. Which fizzes?'),
            [
              [q('Chỉ ống ethanol', 'Only the ethanol'), q('Ethanol có tính acid rõ không?', 'Is ethanol noticeably acidic?')],
              [q('Chỉ ống acetic acid', 'Only the acetic acid'), q('Chỉ nó đủ mạnh để đẩy CO₂ ra.', 'Only this one is strong enough to drive out CO₂.'), true],
              [q('Cả phenol lẫn acetic acid', 'Both phenol and acetic acid'), q('Phenol và carbonic acid, chất nào mạnh hơn?', 'Which is stronger, phenol or carbonic acid?')],
              [q('Không ống nào', 'None of them'), q('Trộn giấm với bột nở con thấy gì?', 'What happens when vinegar meets baking soda?')]
            ],
            q('Chỉ một thìa bột nở đã phân biệt được COOH với OH của phenol và alcohol.', 'One spoon of baking soda tells COOH from the OH of phenols and alcohols.'),
            { svg: figC1, alt: q('Ba ống nghiệm C₂H₅OH, C₆H₅OH, CH₃COOH.', 'Three tubes: C₂H₅OH, C₆H₅OH, CH₃COOH.') }) },
          {
            type: 'chain',
            title: q('Phản ứng và cách làm ra', 'Reactions and making it'),
            items: [
              { svg: figAcid, alt: q('Mg và CaCO₃ đều sủi bọt trong acid.', 'Mg and CaCO₃ both fizz in the acid.'), text: q('Nó có đủ tính chất của acid: tác dụng với kim loại đứng trước H, oxide, kiềm và đá vôi.', 'It does all that acids do: it reacts with metals before H, oxides, alkalis and limestone.') },
              { svg: figEster, alt: q('CH₃COOH và C₂H₅OH ghép thành ester và nước.', 'CH₃COOH and C₂H₅OH join into an ester and water.'), text: q('**Ester hoá**: acid gặp alcohol, có H₂SO₄ đặc, đun nóng, thì ghép thành **ester** và nước.', '**Esterification**: an acid and an alcohol, heated with concentrated H₂SO₄, join into an **ester** and water.') },
              { svg: figVin, alt: q('C₂H₅OH và O₂ thành CH₃COOH.', 'C₂H₅OH and O₂ become CH₃COOH.'), text: q('Giấm ăn làm từ rượu loãng: vi khuẩn dùng oxygen của không khí biến ethanol thành acetic acid.', 'Vinegar comes from weak wine: bacteria use oxygen from air to turn ethanol into acetic acid.') }
            ]
          },
          { type: 'check', question: mc('c11ca-c2', 'explain',
            q('Đun 1 mol acetic acid với 1 mol ethanol. Dù đun rất lâu, trong bình vẫn còn acid. Vì sao?', 'Heat 1 mol of acetic acid with 1 mol of ethanol. However long you heat, some acid remains. Why?'),
            [
              [q('Vì ethanol đã bay hết ngay từ đầu', 'Because all the ethanol left at the start'), q('Vậy ester trong bình từ đâu ra?', 'Then where did the ester come from?')],
              [q('Vì acid yếu thì không phản ứng', 'Because weak acids do not react'), q('Giấm có hoà tan cặn ấm được không?', 'Can vinegar dissolve kettle scale?')],
              [q('Vì ester gặp nước lại tách ra thành acid', 'Because ester and water turn back into acid'), q('Hai chiều chạy nhanh bằng nhau thì dừng ở giữa.', 'When both directions run equally fast, it settles midway.'), true],
              [q('Vì H₂SO₄ biến thành acetic acid', 'Because H₂SO₄ becomes acetic acid'), q('Trong H₂SO₄ có C không?', 'Is there any C in H₂SO₄?')]
            ],
            q('Muốn được nhiều ester hơn, người ta dùng dư một chất rẻ, hoặc lấy ester ra khỏi bình khi nó vừa sinh ra.', 'To get more ester, chemists use an excess of the cheaper reactant or remove the ester as it forms.'),
            { svg: figC2, alt: q('Một đường giảm, một đường tăng, rồi cả hai nằm ngang.', 'One line falls, one rises, then both level off.') }) },
          {
            type: 'chain',
            title: q('Quanh ta', 'Around us'),
            items: [
              { svg: figNature, alt: q('Quả chanh, dưa muối, con kiến.', 'A lemon, pickles, an ant.'), text: q('Citric acid có trong chanh, lactic acid trong dưa muối và sữa chua, formic acid ở nhiều loài kiến.', 'Citric acid is in lemons, lactic acid in pickles and yoghurt, formic acid in many ants.') },
              { svg: figSour, alt: q('H⁺ từ đồ chua làm mòn răng.', 'H⁺ from sour food wears a tooth.'), text: q('Đồ chua làm mềm men răng một lúc. Ăn xong nên súc miệng bằng nước, đợi khoảng nửa giờ rồi hãy đánh răng.', 'Sour food softens tooth enamel for a while. Rinse with water, then wait about half an hour before brushing.') }
            ]
          },
          { type: 'callout', kind: 'model', text: q('“Yếu” nói về phần phân tử tách H⁺, không nói về độ đặc. Acetic acid đậm đặc vẫn gây bỏng nặng.', '“Weak” is about the share of molecules giving H⁺, not concentration. Pure acetic acid still burns badly.') }
        ]
      },
      summary: {
        figure: { svg: figSummary, alt: q('COO–H thành COO–Na hoặc COO–C; bên cạnh là quả chanh.', 'COO–H becomes COO–Na or COO–C; beside it, a lemon.') },
        keyPoints: [
          { svg: figWhat, alt: q('Nhóm COOH.', 'The COOH group.'), text: q('COOH dễ nhường H⁺: acid yếu nhưng mạnh hơn carbonic acid.', 'COOH gives up H⁺: weak, but stronger than carbonic acid.') },
          { svg: figEster, alt: q('Ester hoá.', 'Esterification.'), text: q('Acid và alcohol ghép thành ester và nước.', 'An acid and an alcohol join into an ester and water.') },
          { svg: figSour, alt: q('Đồ chua và răng.', 'Sour food and teeth.'), text: q('Yếu không có nghĩa là vô hại: xem cả độ đặc.', 'Weak does not mean harmless: mind the concentration.') }
        ],
        links: [
          { lesson: 'c11-carbonyl', note: q('Aldehyde bị oxi hoá thêm một bước thì ra carboxylic acid.', 'Oxidise an aldehyde one step more and you get a carboxylic acid.') },
          { lesson: 'c11-phenol', note: q('Phenol cũng nhường H⁺ nhưng yếu hơn nhiều.', 'Phenol gives H⁺ too, but far more weakly.') }
        ]
      },
      practice: {
        questions: [
          mc('c11ca-p1', 'find-error',
            q('Minh nói: “Acetic acid yếu hơn HCl, nên cùng số mol thì nó trung hoà được ít NaOH hơn.” Minh sai ở đâu?', 'Minh says: “Acetic acid is weaker than HCl, so mole for mole it neutralises less NaOH.” What is wrong?'),
            [
              [q('Acetic acid thật ra còn mạnh hơn cả HCl', 'Acetic acid is actually stronger than HCl'), q('Chất nào chấm rau ăn được?', 'Which one can go on a salad?')],
              [q('Acid yếu không gặp được NaOH', 'Weak acids never meet NaOH'), q('Trong trò chơi, giấm gặp kiềm thì sao?', 'In the game, what did vinegar do with alkali?')],
              [q('HCl không phản ứng với NaOH', 'HCl does not react with NaOH'), q('Acid mạnh gặp kiềm thì ra gì?', 'What do a strong acid and an alkali give?')],
              [q('Kiềm lấy H⁺ đến đâu, nó nhường tới đó', 'As alkali takes H⁺, it keeps giving more'), q('Cuối cùng phân tử nào cũng nhường hết.', 'In the end every molecule gives its H.'), true]
            ],
            q('Mạnh hay yếu quyết định pH và tốc độ. Còn lượng kiềm cần dùng thì do số mol quyết định.', 'Strength sets pH and speed. How much alkali is needed depends on moles.'),
            { svg: figP1, alt: q('Ống HCl và ống CH₃COOH đứng cạnh nhau.', 'A tube of HCl beside a tube of CH₃COOH.') }),
          mc('c11ca-p2', 'what-if',
            q('Bà pha nước giấm muối dưa rồi để luôn trong nồi nhôm qua mấy đêm. Chuyện gì xảy ra với nồi và nước dưa?', 'Grandma mixes a vinegar pickle and leaves it in an aluminium pot for several nights. What happens to pot and pickle?'),
            [
              [q('Nồi dày thêm và sáng bóng', 'The pot grows thicker and shinier'), q('Kim loại gặp acid thì thêm vào hay mất đi?', 'Does metal gain or lose when it meets acid?')],
              [q('Nước dưa ngọt dần', 'The pickle turns sweet'), q('Muối của kim loại có phải là đường không?', 'Is a metal salt a sugar?')],
              [q('Nhôm bị ăn mòn và tan vào nước dưa', 'Aluminium is eaten away into the pickle'), q('Acid làm tan lớp oxide trước, rồi tới kim loại.', 'The acid dissolves the oxide layer first, then the metal.'), true],
              [q('Không có gì, vì giấm là acid yếu', 'Nothing, as vinegar is a weak acid'), q('Vậy sao giấm tẩy được cặn ấm?', 'Then how does vinegar clean a kettle?')]
            ],
            q('Muối dưa, đựng giấm nên dùng thuỷ tinh, sành hoặc sứ: những thứ acid này không làm gì được.', 'For pickles and vinegar use glass, stoneware or china, which this acid cannot touch.'),
            { svg: figP2, alt: q('Nồi nhôm đựng nước giấm và chiếc đồng hồ.', 'An aluminium pot of vinegar, and a clock.') }),
          mc('c11ca-p3', 'explain',
            q('Mùi tanh của cá do các amine, những base bay hơi. Vắt chanh vào thì bớt tanh. Vì sao?', 'Fishy smell comes from amines, bases that evaporate. A squeeze of lemon cuts the smell. Why?'),
            [
              [q('Vì mùi chanh che mất mùi cá', 'Because lemon scent hides the fish'), q('Nếu chỉ che thì dùng nước hoa có được không?', 'If it only hides, would perfume do as well?')],
              [q('Vì acid biến amine thành muối không bay hơi', 'Because acid turns amines into salts that stay put'), q('Không bay lên mũi thì không ngửi thấy.', 'What does not reach the nose cannot be smelled.'), true],
              [q('Vì chanh làm cá chín ngay', 'Because lemon cooks the fish at once'), q('Cá nấu chín rồi có hết tanh hẳn không?', 'Does cooked fish lose the smell entirely?')],
              [q('Vì nước chanh rửa trôi cá', 'Because the juice washes the fish away'), q('Vài giọt chanh có rửa được cả con cá không?', 'Can a few drops wash a whole fish?')]
            ],
            q('Cũng vì vậy, rửa tay bằng nước chanh hoặc giấm loãng sau khi làm cá thì tay bớt tanh.', 'That is also why washing hands with lemon or weak vinegar after handling fish helps.'),
            { svg: figP3, alt: q('Con cá và quả chanh.', 'A fish and a lemon.') }),
          {
            id: 'c11ca-p4', type: 'numeric', kind: 'compute',
            prompt: q('Cho 6 g acetic acid (60 g/mol) phản ứng với ethanol dư. Hiệu suất tính theo acid là 75%. Thu được bao nhiêu gam ethyl acetate (88 g/mol)?', '6 g of acetic acid (60 g/mol) reacts with excess ethanol. The yield based on acid is 75%. How many grams of ethyl acetate (88 g/mol) form?'),
            figure: { svg: figP4, alt: q('6 g acid, hiệu suất 75%, chưa biết khối lượng ester.', '6 g of acid, 75% yield, unknown mass of ester.') },
            answer: 6.6, tolerance: 0.05, unit: q('g', 'g'),
            commonErrors: [
              { value: 8.8, feedback: q('Đó là khi mọi phân tử acid đều phản ứng. Đề cho hiệu suất bao nhiêu?', 'That is if every acid molecule reacts. What yield is given?') },
              { value: 4.5, feedback: q('Đó là gam acid đã phản ứng. Ester có nặng bằng acid không?', 'That is grams of acid used. Does the ester weigh the same?') }
            ],
            wrongFeedback: q('Tìm lượng ester lớn nhất có thể có, rồi mới nhân hiệu suất.', 'Find the most ester possible, then apply the yield.'),
            hint: q('6 g acid là bao nhiêu mol?', 'How many moles is 6 g of acid?'),
            explain: q('6 : 60 = 0,1 mol, tối đa 8,8 g ester. Lấy 75% của 8,8 được 6,6 g. Nhà máy thu hồi phần acid còn lại để dùng tiếp.', '6 : 60 = 0.1 mol, at most 8.8 g of ester. 75% of 8.8 is 6.6 g. Factories recover the leftover acid and use it again.')
          },
          {
            id: 'c11ca-p5', type: 'order', kind: 'predict',
            prompt: q('Thầy cô làm ester có mùi thơm. Xếp các bước.', 'A teacher makes a sweet-smelling ester. Put the steps in order.'),
            figure: { svg: figP5, alt: q('Ống có lớp vàng nổi, ống nhỏ giọt, cốc nước nóng.', 'A tube with a yellow top layer, a dropper, a hot water bath.') },
            items: [
              { text: q('Cho acetic acid và ethanol vào ống', 'Put acetic acid and ethanol in a tube') },
              { text: q('Nhỏ từ từ H₂SO₄ đặc, lắc đều', 'Slowly drip in concentrated H₂SO₄, mixing') },
              { text: q('Đun trong cốc nước nóng', 'Heat in a hot water bath') },
              { text: q('Làm lạnh, thêm nước muối đặc', 'Cool, then add strong salt water') }
            ],
            wrongFeedback: q('Nước muối giúp ester tách lớp. Lúc chưa đun đã có ester chưa?', 'Salt water makes the ester separate. Is there any ester before heating?'),
            hint: q('Phải có đủ các chất rồi mới đun.', 'Everything must be there before heating.'),
            explain: q('Ester ít tan trong nước muối đặc nên nổi thành lớp trên. Đun bằng nước nóng, không đun lửa trực tiếp, vì hơi ethanol dễ cháy.', 'The ester barely dissolves in strong salt water and floats on top. Use hot water, not a flame, since ethanol vapour burns.')
          },
          mc('c11ca-p6', 'compute',
            q('Một loại giấm có 6 g acetic acid (60 g/mol) trong mỗi 100 mL. Cần bao nhiêu mL dung dịch NaOH 0,1 mol/L để trung hoà 30 mL giấm ấy?', 'A vinegar holds 6 g of acetic acid (60 g/mol) per 100 mL. How many mL of 0.1 mol/L NaOH neutralise 30 mL of it?'),
            [
              [q('300 mL', '300 mL'), q('1,8 g là 0,03 mol, chia cho 0,1.', '1.8 g is 0.03 mol, divided by 0.1.'), true],
              [q('30 mL', '30 mL'), q('Giấm và dung dịch NaOH có cùng nồng độ không?', 'Are the vinegar and the NaOH equally concentrated?')],
              [q('180 mL', '180 mL'), q('Đã đổi gam sang mol chưa?', 'Did you change grams into moles?')],
              [q('1000 mL', '1000 mL'), q('Đó là cho cả 100 mL giấm. Đề hỏi bao nhiêu mL?', 'That is for all 100 mL. How much does the question ask about?')]
            ],
            q('Đây là cách cơ quan kiểm nghiệm biết giấm có đủ độ chua như ghi trên nhãn không.', 'This is how inspectors check whether vinegar is as strong as its label says.'),
            { svg: figP6, alt: q('Chai giấm và ống nhỏ NaOH.', 'A bottle of vinegar and a burette of NaOH.') })
        ]
      },
      apply: {
        intro: q('Buổi cọ nhà tắm, hai bạn nắm tay, một quảng cáo giấm táo.', 'A bathroom scrub, two friends holding hands, an advert for cider vinegar.'),
        questions: [
          mc('c11ca-a1', 'real-world',
            q('Giấm tẩy cặn tốt, nước Javel diệt khuẩn tốt. Mẹ định trộn chung hai thứ để cọ nhà tắm một lần cho sạch. Con nói gì?', 'Vinegar removes scale and bleach kills germs. Your mother plans to mix both to scrub the bathroom in one go. What do you say?'),
            [
              [q('Đừng trộn, vì sẽ sinh khí chlorine độc', 'Do not mix; it makes toxic chlorine gas'), q('Acid nào gặp Javel cũng nguy hiểm, kể cả acid yếu.', 'Any acid with bleach is dangerous, even a weak one.'), true],
              [q('Cứ trộn, nhưng đeo găng tay cao su cho khỏi hại da', 'Go ahead, but wear rubber gloves for your skin'), q('Găng tay có ngăn được khí vào phổi không?', 'Do gloves keep gas out of the lungs?')],
              [q('Trộn với nước nóng cho mạnh', 'Mix with hot water for more power'), q('Nóng hơn thì phản ứng nhanh hay chậm hơn?', 'Does heat speed a reaction up or down?')],
              [q('Trộn rồi để qua đêm hãy dùng', 'Mix, then leave overnight before use'), q('Qua đêm trong nhà kín, khí bay ra đi đâu?', 'Overnight indoors, where does the gas go?')]
            ],
            q('Muốn dùng cả hai thì dùng riêng: cọ giấm trước, xả thật sạch, mở cửa, hôm khác mới dùng Javel.', 'To use both, keep them apart: vinegar first, rinse well, open windows, and use bleach another day.'),
            { svg: figA1, alt: q('Chai giấm cộng chai Javel sinh ra đám khí.', 'A vinegar bottle plus a bleach bottle gives a cloud of gas.') }),
          mc('c11ca-a2', 'connect',
            q('Hai bạn nắm tay nhau bằng cả hai tay thì khó kéo rời hơn hai bạn chỉ nắm một tay. Chuyện này giải thích điều gì ở acetic acid?', 'Two friends holding with both hands are harder to pull apart than two holding with one. What does this explain about acetic acid?'),
            [
              [q('Vì sao nó có vị chua', 'Why it tastes sour'), q('Vị chua do ion nào?', 'Which ion makes it sour?')],
              [q('Vì sao nó làm đá vôi sủi bọt', 'Why it makes limestone fizz'), q('Bọt khí là do phân tử hút nhau hay do phản ứng?', 'Do bubbles come from attraction or a reaction?')],
              [q('Vì sao nó tạo được ester', 'Why it can form esters'), q('Tạo ester thì cần thêm chất nào?', 'What else does making an ester need?')],
              [q('Vì sao nó khó bay hơi', 'Why it evaporates slowly'), q('Muốn bay hơi thì phải gỡ cả hai chỗ nắm.', 'To evaporate, both grips must be undone.'), true]
            ],
            q('Ví dụ này gãy ở một điểm: hai bạn nắm chặt mãi được, còn các phân tử buông ra rồi nắm lại liên tục.', 'The picture breaks at one point: friends can hold on, while molecules let go and grip again all the time.'),
            { svg: figA2, alt: q('Hai bạn nắm cả hai tay; hai bạn chỉ nắm một tay.', 'Two friends holding both hands; two holding one hand.') }),
          {
            id: 'c11ca-a3', type: 'open', kind: 'explain',
            prompt: q('Quảng cáo viết: “Uống giấm táo nguyên chất lúc đói, mỡ tan như cặn ấm nước.” Con nói gì với người định làm theo?', 'An advert says: “Drink neat cider vinegar on an empty stomach and fat dissolves like kettle scale.” What do you tell someone about to try it?'),
            figure: { svg: figA3, alt: q('Chai giấm táo, chiếc răng bị mòn, biển cảnh báo.', 'Cider vinegar, a worn tooth, a warning sign.') },
            points: [
              q('Cặn ấm là đá vôi, gặp acid thì tan; mỡ thì không.', 'Kettle scale is limestone, which acid dissolves; fat is not.'),
              q('Giấm nguyên chất làm mòn men răng, rát họng và dạ dày.', 'Neat vinegar wears enamel and hurts the throat and stomach.'),
              q('Muốn giảm cân: ăn uống, vận động hợp lí, hỏi bác sĩ.', 'To lose weight: eat and move sensibly, and ask a doctor.')
            ],
            model: q('Cặn ấm là đá vôi nên gặp acid thì tan, còn mỡ không phản ứng với giấm như vậy. Uống giấm nguyên chất lúc đói làm mòn men răng, rát họng và dạ dày. Muốn giảm cân thì ăn uống, vận động hợp lí và hỏi bác sĩ.', 'Kettle scale is limestone, so acid dissolves it, but fat does not react with vinegar that way. Neat vinegar on an empty stomach wears enamel and hurts throat and stomach. To lose weight, eat and move sensibly, and ask a doctor.'),
            explain: q('Quảng cáo dùng một phép so sánh nghe rất thuyết phục. Hãy hỏi: hai thứ được so sánh có cùng loại chất không?', 'The advert uses a convincing comparison. Ask: are the two things being compared the same kind of substance?')
          }
        ],
        mission: q('Ngâm một quả trứng sống trong cốc giấm qua đêm. Vỏ trứng biến đi đâu? Sờ nhẹ lớp màng còn lại, rồi rửa tay. Không ăn quả trứng này.', 'Leave a raw egg in a glass of vinegar overnight. Where did the shell go? Gently feel the skin left behind, then wash your hands. Do not eat this egg.')
      },
      review: {
        cards: [
          { id: 'c11ca-r1', front: q('Carboxylic acid có nhóm nào?', 'What group do carboxylic acids have?'), back: q('Nhóm COOH.', 'The COOH group.') },
          { id: 'c11ca-r2', front: q('Vì sao acetic acid là acid yếu?', 'Why is acetic acid called weak?'), back: q('Trong nước chỉ một phần nhỏ phân tử tách ra H⁺.', 'In water only a small share of its molecules give up H⁺.') },
          { id: 'c11ca-r3', front: q('Nhận ra acetic acid với phenol bằng gì?', 'How do you tell acetic acid from phenol?'), back: q('Bột nở NaHCO₃: acetic acid sủi bọt, phenol thì không.', 'Baking soda, NaHCO₃: acetic acid fizzes, phenol does not.') },
          { id: 'c11ca-r4', front: q('Ester hoá cần gì, ra gì?', 'What does esterification need and give?'), back: q('Acid, alcohol, H₂SO₄ đặc, đun nóng; ra ester và nước.', 'Acid, alcohol, concentrated H₂SO₄ and heat; it gives ester and water.') },
          { id: 'c11ca-r5', front: q('Vì sao không trộn giấm với Javel?', 'Why never mix vinegar and bleach?'), back: q('Vì sinh ra khí chlorine độc.', 'Because it makes toxic chlorine gas.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
