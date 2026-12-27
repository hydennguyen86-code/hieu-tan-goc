/* Lesson: c11-carbonyl — Hợp chất carbonyl: aldehyde, ketone, tráng bạc, iodoform (Hoá học 11, Chương 6, Bài 23). */
/* Kiến thức chuẩn của chương trình Hoá học 11; mọi số liệu, tên người, tình huống là giả sử, tự đặt. Không chép câu chữ hay bài tập của sách.
 * Không dùng câu sinh theo tham số (hình phải vẽ theo từng tình huống). Không dùng PhET. Hình vẽ từ số liệu, test đo lại từ SVG.
 * Video: tên và link lấy từ YouTube ngày 2026-12-27, chưa ai xem hết. */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card, M = KL.widgets['c11-carbonyl/carbonyl-lab'].model, D = M.draw;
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
  function tube(x, y, c) { return '<path d="M' + (x - 19) + ',' + y + ' V' + (y + 66) + ' Q' + x + ',' + (y + 90) + ' ' + (x + 19) + ',' + (y + 66) + ' V' + y + ' Z" fill="' + c + '" stroke="' + INK + '" stroke-width="3"/>'; }
  /** C=O with two side atoms; colours pick H (light) or C (dark). */
  function co(x, a, b) { return path('M' + (x - 5) + ',58 V36 M' + (x + 5) + ',58 V36 M' + (x - 12) + ',72 L' + (x - 36) + ',90 M' + (x + 12) + ',72 L' + (x + 36) + ',90', INK, 5) + dot(x, 66, 14, '#334155') + dot(x, 26, 13, '#dc2626') + dot(x - 42, 94, 12, a) + dot(x + 42, 94, 12, b); }
  var C = '#334155', HH = '#e2e8f0';
  function shine(x, y) { return path('M' + (x - 10) + ',' + (y + 12) + ' V' + (y + 60), '#fff', 6); }

  var figHook = card(tile(60, 18, 58, 88, '#dc2626') + tile(70, 6, 38, 14, '#1e293b') + go(142, 62, 192, 62, INK) + '<path d="M230,18 H290 Q300,24 300,40 V92 Q260,122 220,92 V40 Q220,24 230,18 Z" fill="#cbd5e1" stroke="' + INK + '" stroke-width="3"/>' + path('M238,36 V88 M252,32 V60', '#fff', 7) + big(350, 78, '?', RED, 48), 126);

  /* learning part 1 */
  var figWhat = card(co(90, '#94a3b8', '#94a3b8') + path('M172,16 V108', '#94a3b8', 3) + big(282, 74, 'C=O', RED, 42), 122);
  var figTwo = card(co(86, C, HH) + path('M200,14 V112', '#94a3b8', 3) + co(312, C, C) + big(166, 40, 'H', BLUE, 28) + big(248, 40, 'C', INK, 28), 122);
  var figPolar = card(path('M70,48 H150 M70,60 H150', INK, 5) + dot(64, 54, 18, C) + dot(158, 54, 20, '#dc2626') + big(64, 104, 'δ+', RED, 26) + big(158, 106, 'δ−', BLUE, 26) + path('M196,14 V110', '#94a3b8', 3) + '<rect x="224" y="60" width="150" height="46" rx="6" fill="#bae6fd"/>' + [[250, 78], [290, 92], [330, 76], [356, 94]].map(function (p) { return dot(p[0], p[1], 7, '#dc2626'); }).join('') + go(296, 14, 296, 50, INK), 122);

  /* learning part 2 */
  var figSilver = card(big(70, 66, 'R–CHO', INK, 27) + big(170, 66, '+ Ag⁺', '#475569', 26) + go(218, 56, 262, 56, INK) + tube(298, 14, '#cbd5e1') + shine(298, 14) + big(354, 68, 'Ag', '#475569', 28), 118);
  var figReduce = card([['R–CHO', 'R–CH₂OH'], ['R–CO–R', 'R–CHOH–R']].map(function (r, i) { return big(76, 46 + i * 52, r[0], INK, 25) + go(142, 37 + i * 52, 196, 37 + i * 52, BLUE) + big(294, 46 + i * 52, r[1], GREEN, 25); }).join(''), 118);
  var figIodo = card(big(76, 66, 'CH₃–CO–R', INK, 24) + big(188, 66, '+ I₂', '#b45309', 25) + go(236, 56, 274, 56, INK) + tube(312, 14, '#fef9c3') + [[304, 78], [314, 86], [322, 74]].map(function (p) { return dot(p[0], p[1], 6, '#eab308'); }).join(''), 118);

  /* learning part 3 */
  var figForma = card(tile(40, 18, 70, 90, '#e0f2fe') + '<path d="M56,66 Q76,46 94,64 L104,56 V78 L94,70 Q76,88 56,66 Z" fill="#94a3b8" stroke="' + INK + '" stroke-width="2.5"/>' + big(174, 72, 'HCHO', RED, 27) + '<path d="M290,18 L340,104 H240 Z" fill="#fde047" stroke="' + INK + '" stroke-width="4"/>' + big(290, 92, '!', INK, 38), 122);
  var figAcetone = card(tile(50, 44, 50, 62, '#fbcfe8') + tile(62, 24, 26, 20, '#1e293b') + big(172, 82, 'C₃H₆O', INK, 27) + go(232, 72, 276, 72, INK) + '<path d="M304,104 V60 Q324,26 344,60 V104 Z" fill="#fcd9b6" stroke="' + INK + '" stroke-width="3"/><path d="M310,66 Q324,40 338,66 V76 H310 Z" fill="#ec4899"/>', 120);

  /* questions */
  var figC1 = card([[70, 30, '#bfdbfe'], [200, 0, ''], [330, 88, '#fecaca']].map(function (r) { return r[1] ? '<rect x="' + (r[0] - 24) + '" y="' + (108 - r[1]) + '" width="48" height="' + r[1] + '" fill="' + r[2] + '" stroke="' + INK + '" stroke-width="3"/>' : big(200, 88, '?', RED, 56); }).join('') + path('M30,108 H370', INK, 4), 122);
  var figC2 = card(co(76, C, HH) + tube(168, 14, '#cbd5e1') + shine(168, 14) + path('M206,14 V112', '#94a3b8', 3) + co(276, C, C) + tube(362, 14, '#fff'), 122);
  var figP1 = card(big(74, 54, 'CH₃–CHO', INK, 24) + go(142, 45, 196, 45, BLUE) + big(286, 54, 'CH₃–CO–CH₃', RED, 24) + big(74, 100, '2 C', INK, 26) + big(286, 100, '3 C ?', RED, 26), 116);
  var figP2 = card(tube(80, 14, '#fff') + [[72, 40], [88, 56], [76, 70]].map(function (p) { return dot(p[0], p[1], 6, '#facc15'); }).join('') + big(160, 74, '+ Ag⁺', '#475569', 26) + go(210, 62, 258, 62, INK) + tube(300, 14, '#fff') + big(354, 80, '?', RED, 46), 118);
  var figP3 = card(tile(40, 14, 80, 96, '#e0f2fe') + '<path d="M58,66 Q82,42 104,64 L112,56 V80 L104,72 Q82,92 58,66 Z" fill="#94a3b8" stroke="' + INK + '" stroke-width="2.5"/>' + go(140, 62, 186, 62, INK) + [36, 62, 88].map(function (y) { return path('M210,' + y + ' Q240,' + (y - 14) + ' 270,' + y + ' Q300,' + (y + 14) + ' 330,' + y, '#dc2626', 5); }).join('') + big(364, 78, '?', RED, 44), 122);
  var figP4 = card(big(74, 66, 'CH₃–CHO', INK, 24) + go(144, 56, 190, 56, INK) + tube(224, 14, '#cbd5e1') + shine(224, 14) + big(312, 74, '? g', RED, 42), 118);
  var figP5 = card('<path d="M40,46 H124 L114,104 H50 Z" fill="#bae6fd" stroke="' + INK + '" stroke-width="3"/>' + '<rect x="74" y="16" width="18" height="70" rx="8" fill="#cbd5e1" stroke="' + INK + '" stroke-width="2.5"/>' + path('M158,18 V108', '#94a3b8', 3) + tile(196, 12, 18, 38, '#fecaca') + '<path d="M205,60 q-10,16 0,22 q10,-6 0,-22 Z" fill="#60a5fa" stroke="' + INK + '" stroke-width="2.5"/>' + path('M250,18 V108', '#94a3b8', 3) + tube(312, 12, '#fff') + path('M346,28 L362,20 M348,48 H364 M346,66 L362,76', '#38bdf8', 5), 118);
  var figP6 = card(co(76, HH, HH) + go(144, 64, 192, 64, INK) + [226, 258, 290, 322].map(function (x) { return dot(x, 64, 14, '#cbd5e1'); }).join('') + big(366, 76, '?', RED, 38), 122);
  var figA1 = card('<path d="M50,56 H150 Q144,104 100,106 Q56,104 50,56 Z" fill="#e0f2fe" stroke="' + INK + '" stroke-width="3"/>' + [40, 48].map(function (y) { return path('M62,' + y + ' Q80,' + (y - 12) + ' 100,' + y + ' Q120,' + (y + 12) + ' 138,' + y, '#94a3b8', 5); }).join('') + go(172, 70, 220, 70, INK) + big(284, 82, '3 × 24', INK, 25) + big(356, 86, '?', RED, 44), 122);
  function house(x, c) { return '<path d="M' + x + ',54 L' + (x + 32) + ',26 L' + (x + 64) + ',54 V104 H' + x + ' Z" fill="' + c + '" stroke="' + INK + '" stroke-width="3"/>'; }
  var figA2 = card(house(40, '#fde68a') + house(104, '#e2e8f0') + house(168, '#fde68a') + go(330, 80, 246, 80, GREEN) + tile(338, 62, 36, 36, '#fb923c'), 118);
  var figA3 = card(tile(46, 46, 46, 60, '#fbcfe8') + tile(57, 26, 24, 20, '#1e293b') + [112, 142, 172].map(function (x) { return path('M' + x + ',96 Q' + (x + 12) + ',86 ' + (x + 20) + ',96', '#94a3b8', 5); }).join('') + tile(230, 82, 70, 24, '#475569') + '<path d="M265,78 Q244,56 262,30 Q290,58 265,78 Z" fill="#f97316" stroke="' + INK + '" stroke-width="2.5"/>' + big(346, 88, '!', RED, 52), 118);
  var figSummary = card(co(70, C, HH) + go(132, 62, 172, 62, INK) + tube(204, 14, '#cbd5e1') + shine(204, 14) + path('M246,14 V108', '#94a3b8', 3) + co(320, C, C), 122);
  function mc(id, kind, prompt, options, explain, figure) {   // options: [text, feedback, true for the right one]
    var o = { id: id, type: 'mcq', kind: kind, prompt: prompt, options: options.map(function (x) { var r = { text: x[0], feedback: x[1] }; if (x[2]) r.correct = true; return r; }), explain: explain };
    if (figure) o.figure = figure;
    return o;
  }

  KL.registerLesson({
    id: 'c11-carbonyl',
    version: 1,
    minutes: 40,
    summary: q('Aldehyde và ketone đều có C=O, chỉ khác nhau một chữ H. Con xem chữ H ấy tráng được gương bạc thế nào, và vì sao formol không được có trong đồ ăn.', 'Aldehydes and ketones both have C=O and differ by a single H. See how that H can silver a mirror, and why formalin must never be in food.'),
    terms: [q('hợp chất carbonyl', 'carbonyl compound'), q('aldehyde', 'aldehyde'), q('ketone', 'ketone'), q('phản ứng tráng bạc', 'silver mirror reaction')],
    videos: [
      { kind: 'video', lang: 'vi', source: 'Học Hóa Đến Chết', verified: '2026-12-27', title: q('Hoá 11, Bài 23: Hợp chất carbonyl', 'Grade 11 chemistry: carbonyl compounds (Vietnamese)'), url: 'https://www.youtube.com/watch?v=w5-KNF-rkUY' },
      { kind: 'video', lang: 'en', source: 'Science Lab Academy', verified: '2026-12-27', title: q('Tráng bạc trong ống nghiệm (tiếng Anh)', 'Silver mirror test in a test tube'), url: 'https://www.youtube.com/watch?v=PS0NzMpXVvs' }
    ],
    steps: {
      hook: {
        scenario: q('Mở ruột phích nước nóng ra, con thấy thuỷ tinh sáng loáng như gương. Lớp bạc ấy mỏng hơn sợi tóc hàng trăm lần, phủ kín cả những chỗ cong.', 'Open a vacuum flask and the glass inside shines like a mirror. The silver is hundreds of times thinner than a hair, yet coats every curve.'),
        prompt: q('Người ta phủ lớp bạc ấy bằng cách nào?', 'How is that silver put on?'),
        figure: { svg: figHook, alt: q('Phích nước và ruột phích sáng loáng.', 'A vacuum flask and its shiny inner glass.') },
        options: [
          { text: q('Rót bạc nóng chảy vào', 'Pour in molten silver') },
          { text: q('Dán giấy bạc lên', 'Stick on silver foil') },
          { text: q('Cho ion bạc trong dung dịch hoá thành kim loại', 'Turn silver ions in a solution into metal') }
        ],
        answer: 2,
        reveal: q('Người ta đổ dung dịch chứa ion bạc cùng một chất có nhóm CHO, thường là glucose. Nhóm CHO nhường electron, ion bạc nhận rồi thành nguyên tử bạc, bám đều lên thuỷ tinh. Dung dịch chảy tới đâu, bạc phủ tới đó.', 'A solution of silver ions is poured in with something holding a CHO group, usually glucose. CHO gives electrons, silver ions take them and become silver atoms that coat the glass evenly. Wherever the liquid reaches, silver follows.')
      },
      explore: {
        intro: q('Con đoán trước, kết quả hiện sau. Mỗi câu chỉ tính lần đoán đầu.', 'Guess first, then see the result. Only the first guess of each case counts.'),
        widget: 'c11-carbonyl/carbonyl-lab',
        tasks: [
          { id: 'c11cb-t1', auto: true, text: q('Mở Hai bên C=O. Đoán đúng ngay lần đầu ở 4 câu.', 'Open Either side of C=O. Get 4 cases right on the first guess.') },
          { id: 'c11cb-t2', auto: true, text: q('Mở Hai ống thử. Đoán đúng ngay lần đầu ở 4 câu.', 'Open Two test tubes. Get 4 cases right on the first guess.') },
          { id: 'c11cb-t3', auto: false, text: q('Tự trả lời rồi đánh dấu: có hai lọ mất nhãn, propanal và acetone, con phân biệt thế nào?', 'Answer for yourself, then tick: how would you tell apart unlabelled propanal and acetone?') }
        ]
      },
      why: {
        blocks: [
          {
            type: 'chain',
            title: q('Nhóm C=O', 'The C=O group'),
            items: [
              { svg: figWhat, alt: q('C nối đôi với O, còn hai tay nối hai bên.', 'C double-bonded to O, with two arms either side.'), text: q('**Hợp chất carbonyl** có nhóm C=O. C ấy còn hai tay để nối với hai bên.', 'A **carbonyl compound** has a C=O group. That C has two arms left, one each side.') },
              { svg: figTwo, alt: q('Bên trái có một H; bên phải hai bên đều là C.', 'On the left one side is H; on the right both are C.'), text: q('Có ít nhất một bên là H thì là **aldehyde**, viết –CHO. Hai bên đều là C thì là **ketone**.', 'With H on at least one side it is an **aldehyde**, written –CHO. With C on both sides it is a **ketone**.') },
              { svg: figPolar, alt: q('C hơi dương, O hơi âm; phân tử nhỏ tan trong nước.', 'C slightly positive, O slightly negative; small ones dissolve in water.'), text: q('O kéo electron nên nhóm này phân cực. Các chất mạch ngắn như acetone tan tốt trong nước.', 'O pulls electrons, so the group is polar. Short ones such as acetone dissolve well in water.') }
            ]
          },
          { type: 'check', question: mc('c11cb-c1', 'predict',
            q('Ba chất nặng gần bằng nhau. Butane sôi ở −1 °C, propanol sôi ở 97 °C. Propanal có C=O nhưng không có OH, sôi ở khoảng nào?', 'Three substances weigh about the same. Butane boils at −1 °C, propanol at 97 °C. Propanal has C=O but no OH. Where does it boil?'),
            [
              [q('Khoảng −40 °C', 'Around −40 °C'), q('Phân tử phân cực hút nhau mạnh hay yếu hơn butane?', 'Do polar molecules attract more or less than butane?')],
              [q('Khoảng 50 °C', 'Around 50 °C'), q('Phân cực nên hơn butane, thiếu OH nên kém propanol.', 'Polar, so above butane; no OH, so below propanol.'), true],
              [q('Khoảng 120 °C', 'Around 120 °C'), q('Propanal có tạo liên kết hydrogen với nhau được không?', 'Can propanal molecules hydrogen-bond to each other?')],
              [q('Khoảng 200 °C', 'Around 200 °C'), q('Chất nặng ngang nó mà sôi cao nhất là bao nhiêu độ?', 'What is the highest boiling point among its equals here?')]
            ],
            q('Số đo thật là 49 °C. Biết lực hút giữa các phân tử, con ước lượng được mà không cần tra bảng.', 'The measured value is 49 °C. Knowing the forces between molecules, you can estimate without a table.'),
            { svg: figC1, alt: q('Cột thấp, dấu hỏi ở giữa, cột cao.', 'A low bar, a question mark in the middle, a high bar.') }) },
          {
            type: 'chain',
            title: q('Ba phản ứng nên nhớ', 'Three reactions to know'),
            items: [
              { svg: figSilver, alt: q('R–CHO và Ag⁺ cho lớp bạc trên ống nghiệm.', 'R–CHO and Ag⁺ coat a tube with silver.'), text: q('**Tráng bạc**: aldehyde gặp AgNO₃ trong ammonia thì bị oxi hoá, còn ion bạc thành lớp bạc sáng.', '**Silver mirror**: with AgNO₃ in ammonia an aldehyde is oxidised, and silver ions become a bright layer of silver.') },
              { svg: figReduce, alt: q('R–CHO thành R–CH₂OH; R–CO–R thành R–CHOH–R.', 'R–CHO becomes R–CH₂OH; R–CO–R becomes R–CHOH–R.'), text: q('Khử bằng NaBH₄: C=O mở ra thành C–OH. Aldehyde cho alcohol bậc một, ketone cho bậc hai.', 'Reduced by NaBH₄, C=O opens into C–OH. Aldehydes give first-class alcohols, ketones second-class.') },
              { svg: figIodo, alt: q('CH₃–CO–R và I₂ cho chất rắn vàng.', 'CH₃–CO–R and I₂ give a yellow solid.'), text: q('Phản ứng iodoform: chất có CH₃–CO– gặp I₂ và kiềm thì ra CHI₃, chất rắn màu vàng.', 'Iodoform reaction: anything with CH₃–CO– plus I₂ and alkali gives CHI₃, a yellow solid.') }
            ]
          },
          { type: 'check', question: mc('c11cb-c2', 'explain',
            q('Propanal tráng được bạc, acetone thì không, dù cả hai cùng công thức C₃H₆O. Vì sao?', 'Propanal gives a silver mirror and acetone does not, though both are C₃H₆O. Why?'),
            [
              [q('Vì acetone không tan trong nước', 'Because acetone does not dissolve in water'), q('Acetone có phân cực không?', 'Is acetone polar?')],
              [q('Vì acetone không có O', 'Because acetone has no O'), q('Đọc lại công thức chung của hai chất.', 'Read the shared formula again.')],
              [q('Vì C=O của acetone không còn H để bị oxi hoá', 'Because acetone’s C=O has no H to be oxidised'), q('Muốn oxi hoá nó thì phải bẻ gãy cả mạch C.', 'Oxidising it would mean breaking the C chain.'), true],
              [q('Vì propanal có sẵn bạc trong phân tử', 'Because propanal already contains silver'), q('Bạc trong ống đến từ chất nào?', 'Which substance brings the silver?')]
            ],
            q('Cùng công thức phân tử mà khác tính chất: đó là đồng phân. Nhóm chức mới quyết định phản ứng.', 'One formula, different behaviour: they are isomers. The functional group decides the reaction.'),
            { svg: figC2, alt: q('Chất có H tráng bạc; chất hai bên đều C thì không.', 'The one with H makes silver; the one with C on both sides does not.') }) },
          {
            type: 'chain',
            title: q('Trong lọ mẫu và trong chai tẩy sơn', 'In a jar and in a bottle'),
            items: [
              { svg: figForma, alt: q('Mẫu cá ngâm trong HCHO và biển cảnh báo.', 'A fish specimen in HCHO and a warning sign.'), text: q('Formaldehyde HCHO tan trong nước gọi là formalin, hay formol, dùng ngâm mẫu vật. Nó độc và có thể gây ung thư.', 'Formaldehyde, HCHO, in water is called formalin and preserves specimens. It is toxic and can cause cancer.') },
              { svg: figAcetone, alt: q('Chai acetone và móng tay sơn hồng.', 'A bottle of acetone and a pink nail.'), text: q('Acetone hoà tan sơn, nhựa, keo và bay hơi nhanh, nên có trong chai tẩy sơn móng tay.', 'Acetone dissolves paint, plastics and glue and evaporates fast, so it is in nail polish remover.') }
            ]
          },
          { type: 'callout', kind: 'model', text: q('Acetaldehyde CH₃–CHO dương tính với cả hai phép thử: có CHO, và cũng có CH₃ cạnh C=O.', 'Acetaldehyde, CH₃–CHO, passes both tests: it has CHO and also CH₃ beside C=O.') }
        ]
      },
      summary: {
        figure: { svg: figSummary, alt: q('Aldehyde tráng bạc, ketone thì không.', 'An aldehyde makes a silver mirror, a ketone does not.') },
        keyPoints: [
          { svg: figTwo, alt: q('Aldehyde và ketone.', 'Aldehyde and ketone.'), text: q('Có H trên C=O là aldehyde, hai bên đều C là ketone.', 'H on C=O: aldehyde. C on both sides: ketone.') },
          { svg: figSilver, alt: q('Tráng bạc.', 'Silver mirror.'), text: q('Aldehyde dễ bị oxi hoá nên tráng được bạc.', 'Aldehydes are easily oxidised, so they silver glass.') },
          { svg: figForma, alt: q('Formalin độc.', 'Formalin is toxic.'), text: q('Formol để ngâm mẫu vật, cấm dùng trong thực phẩm.', 'Formalin is for specimens and banned in food.') }
        ],
        links: [
          { lesson: 'c11-alcohol', note: q('CuO nóng biến alcohol thành aldehyde hoặc ketone.', 'Hot CuO turns alcohols into aldehydes or ketones.') },
          { lesson: 'c11-isomers', note: q('Propanal và acetone là hai đồng phân.', 'Propanal and acetone are isomers.') }
        ]
      },
      practice: {
        questions: [
          mc('c11cb-p1', 'find-error',
            q('An viết: khử CH₃–CHO bằng NaBH₄ thì được CH₃–CO–CH₃. An sai ở đâu?', 'An writes: reducing CH₃–CHO with NaBH₄ gives CH₃–CO–CH₃. What is wrong?'),
            [
              [q('NaBH₄ chỉ khử được ketone thôi', 'NaBH₄ only reduces ketones'), q('C=O của aldehyde có khác hẳn C=O của ketone không?', 'Is an aldehyde’s C=O so different from a ketone’s?')],
              [q('Phải dùng CuO nóng', 'Hot CuO is needed'), q('CuO nóng là chất khử hay chất oxi hoá?', 'Is hot CuO a reducer or an oxidiser?')],
              [q('Sản phẩm phải là ethane', 'The product must be ethane'), q('O có rời khỏi phân tử không?', 'Does O leave the molecule?')],
              [q('Khử thì thêm H, không thêm C', 'Reduction adds H, not C'), q('Hai C vẫn là hai C: sản phẩm là ethanol.', 'Two C stay two C: the product is ethanol.'), true]
            ],
            q('Đếm C ở hai vế trước tiên. Mẹo này bắt được rất nhiều lỗi viết phương trình hữu cơ.', 'Count the C on both sides first. This catches many slips in organic equations.'),
            { svg: figP1, alt: q('Hai C biến thành ba C.', 'Two C turn into three C.') }),
          mc('c11cb-p2', 'what-if',
            q('Ống nghiệm còn dính dầu mỡ mà vẫn đem đi tráng bạc. Kết quả sẽ thế nào?', 'A test tube still has grease on it but is used for the silver mirror anyway. What will happen?'),
            [
              [q('Gương sáng hơn bình thường', 'The mirror is brighter than usual'), q('Dầu và dung dịch nước có dính nhau không?', 'Do grease and a watery solution stick together?')],
              [q('Bạc biến thành vàng', 'The silver turns into gold'), q('Phản ứng hoá học có đổi nguyên tố không?', 'Can a chemical reaction change an element?')],
              [q('Bạc thành bột xám đen, không thành gương', 'Silver falls as dark powder, not a mirror'), q('Nguyên tử bạc cần mặt thuỷ tinh sạch để bám đều.', 'Silver atoms need clean glass to settle evenly.'), true],
              [q('Phản ứng không xảy ra', 'No reaction takes place'), q('Dầu có chặn ion bạc gặp aldehyde trong nước không?', 'Does grease stop silver ions meeting aldehyde in the water?')]
            ],
            q('Phản ứng vẫn chạy, chỉ lớp phủ hỏng. Thợ tráng gương tốn nhiều công nhất ở khâu rửa kính.', 'The reaction still runs; only the coating fails. Mirror makers spend most effort on washing the glass.'),
            { svg: figP2, alt: q('Ống nghiệm có giọt dầu, thêm Ag⁺.', 'A tube with grease drops, plus Ag⁺.') }),
          mc('c11cb-p3', 'explain',
            q('Con cá ngâm trong formalin nhiều năm không thối, thịt cứng lại. Formaldehyde đã làm gì?', 'A fish kept in formalin for years does not rot and its flesh hardens. What did formaldehyde do?'),
            [
              [q('Làm đông đá con cá', 'It froze the fish'), q('Lọ mẫu để trong tủ lạnh hay trên kệ?', 'Is the jar in a freezer or on a shelf?')],
              [q('Khâu các sợi protein lại', 'Stitched protein strands together'), q('Protein bị khâu thì vi khuẩn không ăn được nữa.', 'Stitched protein can no longer feed bacteria.'), true],
              [q('Hút hết nước có trong lọ mẫu', 'It soaked up all the water in the jar'), q('Trong lọ vẫn còn chất lỏng gì?', 'What liquid is still in the jar?')],
              [q('Chỉ che đi mùi thối', 'It only masked the rotten smell'), q('Nếu chỉ che mùi thì thịt có cứng lại không?', 'If it only hid the smell, would the flesh harden?')]
            ],
            q('Nó cũng khâu protein trong cơ thể sống như thế. Vì vậy hơi formalin làm cay mắt, rát họng.', 'It stitches protein in living bodies the same way. That is why formalin vapour stings eyes and throat.'),
            { svg: figP3, alt: q('Lọ ngâm cá và ba sợi protein.', 'A fish in a jar, and three protein strands.') }),
          {
            id: 'c11cb-p4', type: 'numeric', kind: 'compute',
            prompt: q('Một phân tử acetaldehyde (44 g/mol) nhường 2 electron. Cho 4,4 g chất này tráng bạc hết. Được bao nhiêu gam bạc (108 g/mol)?', 'One molecule of acetaldehyde (44 g/mol) gives 2 electrons. 4.4 g of it fully reacts in a silver mirror test. How many grams of silver (108 g/mol) form?'),
            figure: { svg: figP4, alt: q('CH₃–CHO tạo lớp bạc, chưa biết khối lượng.', 'CH₃–CHO gives a silver layer of unknown mass.') },
            answer: 21.6, tolerance: 0.05, unit: q('g', 'g'),
            commonErrors: [
              { value: 10.8, feedback: q('Mỗi ion Ag⁺ nhận một electron. Hai electron cho mấy ion?', 'Each Ag⁺ takes one electron. How many ions do two electrons serve?') },
              { value: 4.4, feedback: q('Bạc đến từ aldehyde hay từ AgNO₃?', 'Does the silver come from the aldehyde or from AgNO₃?') }
            ],
            wrongFeedback: q('Đổi 4,4 g sang mol, rồi đếm số nguyên tử bạc mỗi phân tử tạo ra.', 'Change 4.4 g to moles, then count silver atoms per molecule.'),
            hint: q('Ag⁺ nhận một electron thì thành Ag.', 'Ag⁺ takes one electron to become Ag.'),
            explain: q('4,4 : 44 = 0,1 mol, cho 0,2 mol bạc, tức 0,2 × 108 = 21,6 g. Một ít aldehyde đã phủ được rất nhiều gương.', '4.4 : 44 = 0.1 mol gives 0.2 mol of silver, or 0.2 × 108 = 21.6 g. A little aldehyde can coat many mirrors.')
          },
          {
            id: 'c11cb-p5', type: 'order', kind: 'predict',
            prompt: q('Nhóm con được thầy cô hướng dẫn tráng bạc một ống nghiệm. Xếp các bước.', 'With a teacher, your group silvers a test tube. Put the steps in order.'),
            figure: { svg: figP5, alt: q('Cốc nước ấm, ống nhỏ giọt, ống nghiệm sạch bóng.', 'A warm water bath, a dropper, a sparkling clean tube.') },
            items: [
              { text: q('Rửa ống thật sạch', 'Wash the tube very clean') },
              { text: q('Nhỏ ammonia vào AgNO₃ tới khi trong lại', 'Drip ammonia into AgNO₃ until it clears') },
              { text: q('Thêm aldehyde, lắc đều', 'Add the aldehyde and mix') },
              { text: q('Ngâm nước ấm, để yên', 'Stand it in warm water, untouched') }
            ],
            wrongFeedback: q('Khi bạc đang bám mà còn lắc hay rửa thì lớp phủ ra sao?', 'If you shake or wash while silver settles, what becomes of the layer?'),
            hint: q('Aldehyde là chất cho electron. Phải có gì sẵn để nhận?', 'The aldehyde gives electrons. What must be ready to take them?'),
            explain: q('Xong thí nghiệm phải đổ bỏ ngay theo hướng dẫn. Dung dịch bạc trong ammonia để lâu có thể sinh chất dễ nổ.', 'Afterwards, dispose of it at once as told. Silver in ammonia, left standing, can form an explosive.')
          },
          mc('c11cb-p6', 'compute',
            q('HCHO có H ở cả hai bên nên mỗi phân tử nhường tới 4 electron. Cho 3 g HCHO (30 g/mol) tráng bạc hết thì được bao nhiêu gam bạc?', 'HCHO has H on both sides, so each molecule gives up to 4 electrons. If 3 g of HCHO (30 g/mol) fully reacts, how many grams of silver form?'),
            [
              [q('43,2 g', '43.2 g'), q('0,1 mol cho 0,4 mol bạc.', '0.1 mol gives 0.4 mol of silver.'), true],
              [q('32,4 g', '32.4 g'), q('Đếm lại số electron mỗi phân tử nhường.', 'Count again the electrons each molecule gives.')],
              [q('21,6 g', '21.6 g'), q('Con đã tính H ở cả hai bên chưa?', 'Did you count the H on both sides?')],
              [q('12,0 g', '12.0 g'), q('Số 4 nhân với mol bạc hay với gam HCHO?', 'Does the 4 multiply moles or grams of HCHO?')]
            ],
            q('Cùng số mol, HCHO cho bạc gấp đôi các aldehyde khác. Đây là chỗ hay bị trừ điểm nhất.', 'Mole for mole, HCHO gives twice the silver of other aldehydes. Marks are lost here more than anywhere.'),
            { svg: figP6, alt: q('Phân tử HCHO và bốn nguyên tử bạc.', 'An HCHO molecule and four silver atoms.') })
        ]
      },
      apply: {
        intro: q('Gánh bún ngoài chợ, dãy nhà đang xây, chai tẩy sơn cạnh bếp.', 'Noodles at the market, a row of houses, nail polish remover near a stove.'),
        questions: [
          mc('c11cb-a1', 'real-world',
            q('Bún mua ở chợ trắng và dai lạ thường, để ngoài ba ngày không thiu, hơi cay mũi. Nghi có formol. Nhà con nên làm gì?', 'Market noodles are oddly white and springy, have not spoiled after three days out, and sting the nose. You suspect formalin. What should your family do?'),
            [
              [q('Không ăn, giữ mẫu và báo nơi quản lí thực phẩm', 'Do not eat; keep a sample and report it'), q('Vừa an toàn cho nhà mình, vừa giúp người khác.', 'It keeps your family safe and protects others.'), true],
              [q('Rửa thật kĩ nhiều lần bằng nước lạnh rồi ăn cho đỡ phí', 'Rinse many times in cold water, then eat it'), q('Phần đã gắn vào sợi bún có trôi theo nước không?', 'Will what is bound into the noodles rinse away?')],
              [q('Chần nước sôi rồi ăn như thường', 'Dip in boiling water, then eat as usual'), q('Hơi bay lên lúc chần thì ai hít?', 'Who breathes the vapour while it boils?')],
              [q('Ăn ít một chút là được', 'Just eat a little less'), q('Chất gây ung thư có mức ăn nào là yên tâm không?', 'Is there a comfortable dose of a cancer-causing chemical?')]
            ],
            q('Đồ ăn tươi mà mãi không hỏng là dấu hiệu đáng ngờ. Vi khuẩn không ăn được thì con cũng nên dè chừng.', 'Fresh food that never spoils is suspicious. If bacteria will not touch it, be wary too.'),
            { svg: figA1, alt: q('Bát bún để ba ngày.', 'A bowl of noodles left for three days.') }),
          mc('c11cb-a2', 'connect',
            q('Ba nhà xây sát nhau. Thợ muốn gắn thêm phòng chỉ làm được ở nhà ngoài cùng, vì nhà giữa bị kẹp hai bên. Nhà ngoài cùng giống chất nào khi gặp chất oxi hoá?', 'Three houses stand wall to wall. Builders can add a room only to an end house, as the middle one is hemmed in. Facing an oxidiser, what is the end house like?'),
            [
              [q('Ketone, vì có hai bên', 'A ketone, with two sides'), q('Hai bên của ketone là gì, có chỗ trống không?', 'What is on a ketone’s two sides? Any gap?')],
              [q('Ether, vì O ở giữa', 'An ether, with O between'), q('Ether có nhóm C=O không?', 'Does an ether have C=O?')],
              [q('Alkane, vì không có O', 'An alkane, with no O'), q('Alkane có tráng bạc được không?', 'Can an alkane make a silver mirror?')],
              [q('Aldehyde, vì C=O nằm ở đầu mạch', 'An aldehyde, whose C=O ends the chain'), q('Phía có H là chỗ O chen vào được.', 'The H side is where O can slip in.'), true]
            ],
            q('Ví dụ này gãy ở một điểm: xây thêm phòng thì nhà cũ còn nguyên, còn aldehyde bị oxi hoá thì thành chất khác.', 'The picture breaks at one point: adding a room leaves the house as it was, but an oxidised aldehyde is a new substance.'),
            { svg: figA2, alt: q('Ba nhà sát nhau; thợ chỉ tới được nhà ngoài cùng.', 'Three joined houses; builders reach only the end one.') }),
          {
            id: 'c11cb-a3', type: 'open', kind: 'explain',
            prompt: q('Chị con ngồi trong bếp đóng kín cửa, vừa đun nước vừa mở chai acetone tẩy sơn móng tay. Con nói gì với chị?', 'Your sister sits in a closed kitchen with the stove on, opening a bottle of acetone to remove nail polish. What do you tell her?'),
            figure: { svg: figA3, alt: q('Hơi acetone bò về phía bếp lửa.', 'Acetone vapour creeping towards a stove flame.') },
            points: [
              q('Acetone bay hơi rất nhanh và hơi của nó dễ bắt cháy.', 'Acetone evaporates very fast and its vapour catches fire easily.'),
              q('Hơi nặng hơn không khí, bò thấp tới bếp dù chai ở xa.', 'The vapour is heavier than air and creeps low to a distant flame.'),
              q('Tắt bếp, ra chỗ thoáng, đậy nắp ngay sau khi dùng.', 'Turn off the stove, go where air moves, close the cap after use.')
            ],
            model: q('Chị ơi, acetone bay hơi rất nhanh và hơi của nó dễ bắt cháy. Hơi ấy nặng hơn không khí nên bò thấp tới bếp, dù chai ở xa. Chị tắt bếp, ra chỗ thoáng rồi hãy tẩy móng, dùng xong đậy nắp ngay.', 'Acetone evaporates very fast and its vapour catches fire easily. It is heavier than air, so it creeps low to the stove even from far off. Turn off the stove, go where air moves, and close the cap right after use.'),
            explain: q('Nhiều vụ cháy bắt đầu từ hơi chứ không từ chất lỏng. Không thấy lửa gần chai chưa có nghĩa là an toàn.', 'Many fires start from vapour, not liquid. No flame near the bottle does not mean safe.')
          }
        ],
        mission: q('Xin người lớn cho ngửi thanh quế và chút vani trong bếp. Mùi thơm của cả hai đều đến từ aldehyde. Tìm trên bao bì chữ “vanillin”.', 'Ask an adult to let you smell a cinnamon stick and some vanilla. Both scents come from aldehydes. Look for the word “vanillin” on a food packet.')
      },
      review: {
        cards: [
          { id: 'c11cb-r1', front: q('Aldehyde khác ketone ở đâu?', 'How do aldehydes and ketones differ?'), back: q('Aldehyde có H gắn vào C=O, ketone thì hai bên đều là C.', 'Aldehydes have H on C=O; ketones have C on both sides.') },
          { id: 'c11cb-r2', front: q('Phép thử nào nhận ra aldehyde?', 'Which test finds aldehydes?'), back: q('Tráng bạc, với AgNO₃ trong ammonia.', 'The silver mirror, with AgNO₃ in ammonia.') },
          { id: 'c11cb-r3', front: q('Khử aldehyde và ketone ra gì?', 'What do aldehydes and ketones reduce to?'), back: q('Alcohol bậc một và alcohol bậc hai.', 'First-class and second-class alcohols.') },
          { id: 'c11cb-r4', front: q('Phản ứng iodoform cần nhóm nào?', 'What group does the iodoform reaction need?'), back: q('Nhóm CH₃–CO–.', 'The CH₃–CO– group.') },
          { id: 'c11cb-r5', front: q('Formol dùng làm gì, cấm dùng ở đâu?', 'What is formalin for, and where is it banned?'), back: q('Ngâm mẫu vật; cấm cho vào thực phẩm.', 'Preserving specimens; it is banned in food.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
