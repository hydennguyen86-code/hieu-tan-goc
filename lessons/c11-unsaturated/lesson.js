/* Lesson: c11-unsaturated — Hydrocarbon không no: phản ứng cộng, Markovnikov, alkyne (Hoá học 11, Chương 4, Bài 16). */
/* Kiến thức chuẩn của chương trình Hoá học 11; mọi số liệu, tên người, tình huống là giả sử, tự đặt. Không chép câu chữ hay bài tập của sách.
 * Không dùng câu sinh theo tham số (hình phải vẽ theo từng tình huống). Không dùng PhET. Hình vẽ từ số liệu, test đo lại từ SVG.
 * Video: tên và link lấy từ YouTube ngày 2026-12-27, chưa ai xem hết. */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card, M = KL.widgets['c11-unsaturated/addition-lab'].model, D = M.draw;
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
  function flame(x, y, c) { return '<path d="M' + x + ',' + y + ' Q' + (x - 26) + ',' + (y - 18) + ' ' + (x - 4) + ',' + (y - 46) + ' Q' + (x + 26) + ',' + (y - 22) + ' ' + x + ',' + y + ' Z" fill="' + (c || '#f97316') + '" stroke="' + INK + '" stroke-width="2.5"/>'; }
  /** Two carbons joined by n bonds. */
  function bond(x, y, g, n, c) { var s = '', i; for (i = 0; i < n; i++) s += path('M' + x + ',' + (y + (i - (n - 1) / 2) * 11) + ' H' + (x + g), i ? (c || '#f97316') : INK, 5); return s + dot(x, y, 15, '#334155') + dot(x + g, y, 15, '#334155'); }
  function tube(x, y, c, solid) { return '<path d="M' + (x - 18) + ',' + y + ' V' + (y + 66) + ' Q' + x + ',' + (y + 90) + ' ' + (x + 18) + ',' + (y + 66) + ' V' + y + ' Z" fill="' + c + '" stroke="' + INK + '" stroke-width="3"/>' + (solid ? [[-7, 62], [5, 66], [0, 54]].map(function (p) { return dot(x + p[0], y + p[1], 5, '#facc15'); }).join('') : ''); }
  function link(x, y, up, down) { return path('M' + x + ',' + (y - 5) + ' H' + (x + 60) + ' M' + x + ',' + (y + 5) + ' H' + (x + 60), INK, 4) + path('M' + x + ',' + y + ' L' + (x - 22) + ',' + (y - 28) + ' M' + (x + 60) + ',' + y + ' L' + (x + 82) + ',' + (y + (up ? -28 : 28)), INK, 5) + dot(x, y, 10, '#334155') + dot(x + 60, y, 10, '#334155') + dot(x - 22, y - 28, 13, '#22c55e') + dot(x + 82, y + (up ? -28 : 28), 13, '#22c55e'); }

  var figHook = card(tile(24, 40, 66, 60, '#94a3b8') + path('M90,70 H126', INK, 9) + '<path d="M126,60 L214,70 L126,80 Z" fill="#60a5fa" stroke="' + INK + '" stroke-width="2.5"/>' + tile(222, 26, 22, 88, '#64748b') + '<path d="M262,96 Q276,60 262,30 M286,102 Q300,60 286,24 M310,96 Q324,60 310,30" fill="none" stroke="#dc2626" stroke-width="5"/>', 128);

  /* learning part 1 */
  var figPi = card(bond(50, 56, 60, 1) + bond(170, 56, 60, 2) + bond(290, 56, 60, 3), 112);
  var figAdd = card(bond(30, 56, 56, 2) + big(144, 66, '+ X₂', '#b45309', 26) + go(188, 56, 230, 56, INK) + path('M262,56 V24 M322,56 V24', INK, 5) + bond(262, 56, 60, 1) + dot(262, 20, 12, '#f97316') + dot(322, 20, 12, '#f97316'), 100);
  var figRule = card(big(130, 50, 'CH₂=CH–CH₃', INK, 30) + go(62, 112, 62, 66, GREEN) + go(128, 112, 128, 66, RED) + big(62, 142, 'H', GREEN, 30) + big(130, 142, 'Br', RED, 30) + big(310, 92, '2 H > 1 H', INK, 26), 156);

  /* learning part 2 */
  var figBr = card(tube(80, 16, '#fb923c') + go(116, 60, 172, 60, INK) + tube(210, 16, '#f8fafc') + bond(290, 60, 50, 2), 122);
  var figAg = card(big(100, 46, 'HC≡CH', INK, 32) + big(100, 98, '+ 2 Ag⁺', INK, 28) + go(176, 66, 232, 66, INK) + tube(290, 16, '#e0f2fe', true), 122);
  var figTurn = card(link(60, 60, true) + path('M200,14 V106', '#94a3b8', 3) + link(260, 60, false), 120);

  /* learning part 3 */
  var figPoly = card(bond(24, 50, 50, 2) + bond(108, 50, 50, 2) + go(180, 50, 210, 50, INK) + path('M212,50 H392', INK, 5) + [230, 262, 294, 326, 358].map(function (x) { return dot(x, 50, 11, '#334155'); }).join(''), 100);
  var figTorch = card(tile(24, 40, 60, 54, '#a8a29e') + '<path d="M54,6 q-12,18 0,24 q12,-6 0,-24 Z" fill="#38bdf8" stroke="' + INK + '" stroke-width="2.5"/>' + go(100, 66, 146, 66, INK) + big(218, 76, 'HC≡CH', INK, 28) + go(286, 66, 326, 66, INK) + flame(358, 92, '#60a5fa'), 112);

  /* questions */
  var figC1 = card('<path d="M54,20 H86 V38 L100,54 V108 H40 V54 L54,38 Z" fill="#fde047" stroke="' + INK + '" stroke-width="3"/>' + big(150, 78, '+ H₂', BLUE, 30) + go(196, 68, 246, 68, INK) + big(306, 86, '?', RED, 54), 120);
  var figC2 = card(path('M40,60 H100 M40,60 L18,32 M100,60 L122,32', INK, 5) + dot(40, 60, 11, '#334155') + dot(100, 60, 11, '#334155') + dot(18, 32, 12, '#22c55e') + dot(122, 32, 12, '#22c55e') + '<path d="M160,40 Q184,20 204,46" fill="none" stroke="#dc2626" stroke-width="5"/>' + link(258, 60, true), 110);
  var figP1 = card(big(200, 40, 'CH₃–CH=CH₂ + H₂O', INK, 26) + go(200, 52, 200, 82, INK) + tile(60, 88, 280, 48, '#fff') + big(200, 121, 'CH₃–CH₂–CH₂–OH', RED, 26), 148);
  var figP2 = card(tile(24, 28, 60, 34, '#60a5fa') + big(54, 54, 'O₂', INK, 24) + path('M84,45 H120', INK, 7) + tile(24, 76, 60, 34, '#fca5a5') + path('M84,93 H120', INK, 7) + path('M96,30 V60', RED, 6) + tile(120, 36, 60, 66, '#cbd5e1') + go(190, 69, 240, 69, INK) + big(300, 88, '?', RED, 54), 124);
  var figP3 = card([[70, 40], [104, 58], [70, 76]].map(function (p) { return dot(p[0], p[1], 17, '#a3e635'); }).join('') + tile(150, 46, 66, 44, '#a8a29e') + [240, 266, 292].map(function (x) { return path('M' + x + ',96 Q' + (x - 12) + ',76 ' + x + ',58 Q' + (x + 12) + ',42 ' + x + ',24', '#64748b', 4); }).join('') + big(348, 82, '?', RED, 48), 112);
  var figP4 = card(big(86, 66, 'HC≡CH', INK, 30) + big(182, 66, '+ H₂', BLUE, 28) + go(224, 56, 262, 56, INK) + big(330, 66, 'CH₃–CH₃', INK, 25), 100);
  var figP5 = card([70, 200, 330].map(function (x) { return tile(x - 34, 34, 68, 72, '#f8fafc') + tile(x - 18, 18, 36, 16, '#94a3b8') + big(x, 84, '?', RED, 38); }).join(''), 118);
  var figP6 = card(tile(24, 26, 84, 60, '#fef9c3') + big(66, 68, 'X', INK, 34) + big(138, 66, '+', INK, 30) + tile(166, 26, 84, 60, '#fed7aa') + big(208, 66, 'Br₂', INK, 30) + go(266, 56, 312, 56, INK) + tile(326, 26, 56, 60, '#f8fafc'), 104);
  var figA1 = card(tile(40, 34, 150, 64, '#fde047') + tile(30, 20, 170, 18, '#facc15') + go(216, 66, 262, 66, INK) + big(322, 88, '?', RED, 56), 114);
  var figA2 = card(tile(30, 46, 90, 26, '#d6b48c') + tile(96, 46, 90, 26, '#b08968') + dot(108, 59, 6, '#1e293b') + path('M206,12 V108', '#94a3b8', 3) + tile(226, 46, 100, 26, '#d6b48c') + tile(288, 46, 96, 26, '#b08968') + dot(298, 59, 6, '#1e293b') + dot(316, 59, 6, '#1e293b'), 116);
  var figA3 = card(bond(50, 40, 60, 1) + bond(50, 92, 60, 2) + go(150, 92, 200, 92, INK) + tile(214, 66, 50, 50, '#e0f2fe') + tile(276, 66, 50, 50, '#fde68a') + tile(338, 66, 50, 50, '#dcfce7') + go(150, 40, 200, 40, '#94a3b8') + big(238, 52, '?', RED, 34), 128);
  var figSummary = card(bond(34, 50, 44, 2) + go(104, 50, 142, 50, INK) + path('M168,50 V22 M212,50 V22', INK, 5) + bond(168, 50, 44, 1) + dot(168, 18, 10, '#f97316') + dot(212, 18, 10, '#f97316') + bond(290, 50, 60, 3), 92);
  function mc(id, kind, prompt, options, explain, figure) {   // options: [text, feedback, true for the right one]
    var o = { id: id, type: 'mcq', kind: kind, prompt: prompt, options: options.map(function (x) { var r = { text: x[0], feedback: x[1] }; if (x[2]) r.correct = true; return r; }), explain: explain };
    if (figure) o.figure = figure;
    return o;
  }

  KL.registerLesson({
    id: 'c11-unsaturated',
    version: 1,
    minutes: 40,
    summary: q('Thêm một gạch nối giữa hai C là phân tử hết trơ: nó mở ra và gắn thêm nguyên tử khác. Con học đoán cái gì gắn vào đâu, và cách nhận ra nối ba.', 'Add one more line between two C and a molecule is no longer inert: it opens and takes on other atoms. Learn to predict what goes where, and how to spot a triple bond.'),
    terms: [q('hydrocarbon không no', 'unsaturated hydrocarbon'), q('phản ứng cộng', 'addition reaction'), q('quy tắc Markovnikov', 'Markovnikov’s rule'), q('đồng phân hình học', 'geometric isomers')],
    videos: [
      { kind: 'video', lang: 'vi', source: 'Học Hóa Đến Chết', verified: '2026-12-27', title: q('Hoá 11, Bài 16: Hydrocarbon không no', 'Grade 11 chemistry: unsaturated hydrocarbons (Vietnamese)'), url: 'https://www.youtube.com/watch?v=MRrrOX93Udc' },
      { kind: 'video', lang: 'en', source: 'Cognito', verified: '2026-12-27', title: q('Phản ứng cộng của alkene (tiếng Anh)', 'Addition reactions of alkenes'), url: 'https://www.youtube.com/watch?v=83Is-rouV-U' }
    ],
    steps: {
      hook: {
        scenario: q('Thợ sửa xe cắt thép dày bằng đèn xì. Khí đốt là acetylene, chỉ gồm C và H như gas nấu bếp. Nhưng lửa gas pha oxygen vẫn cắt chậm hơn hẳn.', 'A mechanic cuts thick steel with a torch. The fuel is acetylene, just C and H like cooking gas. Yet cooking gas with oxygen cuts much more slowly.'),
        prompt: q('Vì sao lửa acetylene nóng hơn?', 'Why is an acetylene flame hotter?'),
        figure: { svg: figHook, alt: q('Đèn xì phun lửa xanh vào tấm thép nóng rực.', 'A torch blows a blue flame at glowing steel.') },
        options: [
          { text: q('Vì khí acetylene nặng hơn', 'Because acetylene gas is heavier') },
          { text: q('Vì bình acetylene to hơn', 'Because its cylinder is bigger') },
          { text: q('Vì nối ba chứa sẵn nhiều năng lượng', 'Because the triple bond has energy to spare') }
        ],
        answer: 2,
        reveal: q('Acetylene HC≡CH kém bền so với các chất tạo ra nó, nên khi cháy nó toả thêm phần năng lượng dự trữ. Nó lại ít H, sinh ít hơi nước phải nung nóng. Lửa đạt khoảng 3100 °C, đủ làm thép chảy.', 'Acetylene, HC≡CH, is less stable than the elements it is made of, so burning frees that stored energy too. It also has little H, so there is less steam to heat. The flame reaches about 3100 °C, enough to melt steel.')
      },
      explore: {
        intro: q('Con đoán trước, kết quả hiện sau. Mỗi câu chỉ tính lần đoán đầu.', 'Guess first, then see the result. Only the first guess of each case counts.'),
        widget: 'c11-unsaturated/addition-lab',
        tasks: [
          { id: 'c11un-t1', auto: true, text: q('Mở Br vào bên nào. Đoán đúng ngay lần đầu ở 4 câu.', 'Open Which side for Br. Get 4 cases right on the first guess.') },
          { id: 'c11un-t2', auto: true, text: q('Mở Hai ống thử. Đoán đúng ngay lần đầu ở 4 câu.', 'Open Two test tubes. Get 4 cases right on the first guess.') },
          { id: 'c11un-t3', auto: false, text: q('Tự trả lời rồi đánh dấu: vì sao có chất mang nối ba mà ống bạc không đổi?', 'Answer for yourself, then tick: why can a substance have a triple bond and leave the silver tube unchanged?') }
        ]
      },
      why: {
        blocks: [
          {
            type: 'chain',
            title: q('Nối thêm là chỗ dễ mở', 'The extra bond opens easily'),
            items: [
              { svg: figPi, alt: q('Nối đơn, nối đôi, nối ba; phần nối thêm màu cam.', 'Single, double and triple bonds; the extra ones are orange.'), text: q('Alkene có nối đôi, alkyne có nối ba. Gạch đầu tiên rất bền, các gạch thêm yếu hơn, dễ bị mở.', 'Alkenes have a double bond, alkynes a triple. The first line is strong; the extra ones are weaker and open easily.') },
              { svg: figAdd, alt: q('Nối đôi mở ra, hai nguyên tử mới gắn vào.', 'The double bond opens and two new atoms attach.'), text: q('**Phản ứng cộng**: gạch thêm mở ra, mỗi C nhận một nguyên tử mới. Không nguyên tử nào phải rời đi.', '**Addition**: the extra bond opens and each C takes one new atom. No atom has to leave.') },
              { svg: figRule, alt: q('H vào C có hai H, Br vào C có một H.', 'H goes to the C with two H, Br to the C with one.'), text: q('**Quy tắc Markovnikov**: khi cộng HX, H chủ yếu vào C đang có nhiều H hơn, X vào C kia.', '**Markovnikov’s rule**: when HX adds, H mostly goes to the C that already has more H, X to the other.') }
            ]
          },
          { type: 'check', question: mc('c11un-c1', 'predict',
            q('Dầu đậu nành lỏng vì mạch của nó có nhiều nối đôi làm mạch bị gập. Cho hydrogen cộng vào các nối đôi ấy. Dầu sẽ thế nào?', 'Soybean oil is runny because its chains have many double bonds that bend them. Hydrogen is added across those bonds. What happens to the oil?'),
            [
              [q('Loãng ra như nước', 'It gets as thin as water'), q('Mạch thẳng ra thì xếp sát hơn hay xa hơn?', 'Do straighter chains pack closer or looser?')],
              [q('Đặc lại, thành dạng rắn mềm', 'It thickens into a soft solid'), q('Mạch thẳng xếp sát nhau, níu nhau chặt hơn.', 'Straight chains pack closely and grip harder.'), true],
              [q('Bay hơi hết', 'It all evaporates'), q('Gắn thêm H thì phân tử nhẹ đi hay nặng thêm?', 'Does adding H make molecules lighter or heavier?')],
              [q('Tách ra carbon màu đen', 'Black carbon separates out'), q('Phản ứng cộng có cắt mạch không?', 'Does addition cut the chain?')]
            ],
            q('Bơ thực vật từng được làm như vậy: biến dầu lỏng thành thứ phết được lên bánh mì.', 'Margarine used to be made this way, turning runny oil into something you can spread on bread.'),
            { svg: figC1, alt: q('Chai dầu cộng thêm H₂.', 'A bottle of oil plus H₂.') }) },
          {
            type: 'chain',
            title: q('Nhận ra và phân biệt', 'Spot them, tell them apart'),
            items: [
              { svg: figBr, alt: q('Nước bromine màu cam mất màu khi gặp nối đôi.', 'Orange bromine water loses its colour with a double bond.'), text: q('Nối đôi, nối ba đều làm mất màu nước bromine. Chúng cũng làm nhạt thuốc tím.', 'Double and triple bonds both take the colour from bromine water. They also fade potassium permanganate.') },
              { svg: figAg, alt: q('Acetylene gặp ion bạc tạo chất rắn vàng.', 'Acetylene and silver ions give a yellow solid.'), text: q('H gắn thẳng vào nối ba khá lỏng. Ion bạc trong ammonia thay được nó, tạo kết tủa vàng nhạt.', 'An H right on a triple bond is loosely held. Silver ions in ammonia replace it, giving a pale yellow solid.') },
              { svg: figTurn, alt: q('Hai nhóm cùng phía hoặc khác phía nối đôi.', 'Two groups on the same side or opposite sides.'), text: q('Hai nhóm ở cùng phía nối đôi gọi là cis, khác phía gọi là trans. Đó là **đồng phân hình học**.', 'Groups on the same side of a double bond are cis, on opposite sides trans. These are **geometric isomers**.') }
            ]
          },
          { type: 'check', question: mc('c11un-c2', 'explain',
            q('But-2-ene có hai dạng cis và trans, cất được vào hai lọ riêng. Butane cũng bốn C mà không chia được như vậy. Vì sao?', 'But-2-ene comes as cis and trans, which can be kept in separate jars. Butane also has four C but cannot be split like that. Why?'),
            [
              [q('Vì butane nhẹ hơn nên bay mất', 'Because butane is lighter and escapes'), q('Khối lượng có quyết định cách sắp xếp trong phân tử không?', 'Does mass decide the arrangement inside a molecule?')],
              [q('Vì butane có ít nguyên tử H hơn', 'Because butane has fewer H atoms'), q('Đếm lại H: C₄H₁₀ và C₄H₈.', 'Count again: C₄H₁₀ and C₄H₈.')],
              [q('Vì hai C nối đôi không xoay quanh nhau được', 'Because double-bonded C cannot turn about each other'), q('Còn quanh nối đơn thì xoay liên tục, nên không giữ được dạng nào.', 'Around a single bond they spin all the time, so no form lasts.'), true],
              [q('Vì trans chứa thêm một nguyên tử C', 'Because trans has one more C'), q('Cis và trans có cùng công thức phân tử không?', 'Do cis and trans share a molecular formula?')]
            ],
            q('Mắt con dùng đúng điều này để nhìn: ánh sáng lật một nối đôi trong võng mạc từ cis sang trans.', 'Your eyes use this to see: light flips one double bond in the retina from cis to trans.'),
            { svg: figC2, alt: q('Nối đơn xoay được, nối đôi thì không.', 'A single bond can turn, a double bond cannot.') }) },
          {
            type: 'chain',
            title: q('Từ khí tới vật dụng', 'From gas to goods'),
            items: [
              { svg: figPoly, alt: q('Nhiều phân tử có nối đôi nối thành mạch dài.', 'Many double-bonded molecules join into a long chain.'), text: q('Nối đôi còn mở ra để nắm phân tử giống mình, hàng nghìn lần liên tiếp: phản ứng trùng hợp, tạo ra nhựa.', 'A double bond can also open to grab another of its kind, thousands of times over: polymerisation, which makes plastics.') },
              { svg: figTorch, alt: q('Đất đèn gặp nước sinh ra acetylene rồi cháy.', 'Calcium carbide and water give acetylene, which burns.'), text: q('Đất đèn, tức CaC₂, gặp nước thì sinh ra acetylene. Khí này cháy rất nóng và dễ nổ khi lẫn không khí.', 'Calcium carbide, CaC₂, gives acetylene when it meets water. The gas burns very hot and explodes easily when mixed with air.') }
            ]
          },
          { type: 'callout', kind: 'model', text: q('Quy tắc Markovnikov chỉ nói sản phẩm chính. Thật ra vẫn có một ít sản phẩm kia lẫn vào.', 'Markovnikov’s rule names only the main product. In reality a little of the other one forms as well.') }
        ]
      },
      summary: {
        figure: { svg: figSummary, alt: q('Nối đôi mở ra nhận thêm nguyên tử; nối ba.', 'A double bond opens to take atoms; a triple bond.') },
        keyPoints: [
          { svg: figAdd, alt: q('Phản ứng cộng.', 'Addition.'), text: q('Nối đôi, nối ba mở ra để cộng thêm nguyên tử.', 'Double and triple bonds open to add atoms.') },
          { svg: figRule, alt: q('Quy tắc Markovnikov.', 'Markovnikov’s rule.'), text: q('Cộng HX: H vào C nhiều H hơn.', 'Adding HX: H goes to the C with more H.') },
          { svg: figAg, alt: q('Thử bằng ion bạc.', 'The silver test.'), text: q('Kết tủa vàng với bạc: có nối ba ở đầu mạch.', 'A yellow solid with silver: a triple bond at the end.') }
        ],
        links: [
          { lesson: 'c11-alkane', note: q('Cracking alkane là nơi các alkene ra đời.', 'Cracking alkanes is where alkenes come from.') },
          { lesson: 'c9-alkenes', note: q('Lớp 9 con đã gặp ethylene và nước bromine.', 'In grade 9 you met ethylene and bromine water.') }
        ]
      },
      practice: {
        questions: [
          mc('c11un-p1', 'find-error',
            q('Cho propylene cộng nước, có acid xúc tác. An ghi sản phẩm chính như trong hình. An sai ở đâu?', 'Propylene adds water with an acid catalyst. An writes the main product as in the figure. What is wrong?'),
            [
              [q('Propylene không cộng được nước', 'Propylene cannot add water'), q('Trong nhà máy, ethylene cộng nước ra chất gì?', 'In factories, what does ethylene give with water?')],
              [q('Phải có thêm khí H₂ bay ra', 'H₂ gas should also come off'), q('Trong phản ứng cộng có nguyên tử nào rời đi không?', 'Does any atom leave in addition?')],
              [q('Mạch phải còn nối đôi', 'The chain should keep its double bond'), q('Nối đôi đã mở để làm gì?', 'What did the double bond open for?')],
              [q('OH phải gắn vào C ở giữa mạch', 'The OH belongs on the middle C'), q('C đầu mạch nhiều H hơn nên nhận H của nước.', 'The end C has more H, so it takes the H from water.'), true]
            ],
            q('Sản phẩm chính là propan-2-ol, có trong nhiều loại nước sát khuẩn và dung dịch lau màn hình.', 'The main product is propan-2-ol, found in many hand sanitisers and screen cleaners.'),
            { svg: figP1, alt: q('An viết CH₃–CH₂–CH₂–OH.', 'An writes CH₃–CH₂–CH₂–OH.') }),
          mc('c11un-p2', 'what-if',
            q('Đèn xì đang cháy lửa xanh. Thợ khoá gần hết van oxygen mà vẫn để van acetylene như cũ. Ngọn lửa thay đổi ra sao?', 'A torch is burning blue. The welder nearly closes the oxygen valve but leaves the acetylene as it was. How does the flame change?'),
            [
              [q('Nóng hơn, vì tiết kiệm được oxygen', 'Hotter, as oxygen is saved'), q('Thiếu oxygen thì cháy hết hay cháy dở?', 'With less oxygen, is burning full or partial?')],
              [q('Vẫn xanh như cũ', 'Still blue, as before'), q('Acetylene nhiều C. C cần gì để cháy hết?', 'Acetylene is rich in C. What does C need to burn fully?')],
              [q('Vàng, đầy khói đen', 'Yellow, with black smoke'), q('C không đủ oxygen nên thoát ra thành muội.', 'Short of oxygen, C escapes as soot.'), true],
              [q('Chuyển sang màu xanh lá', 'It turns green'), q('Màu xanh lá thường do nguyên tố nào? Ở đây có không?', 'Which element gives green? Is it here?')]
            ],
            q('Ngày xưa người ta cần đúng ngọn lửa vàng ấy: đèn đất của thợ mỏ sáng nhờ các hạt muội nóng đỏ.', 'People once wanted just that yellow flame: miners’ carbide lamps shone thanks to glowing soot.'),
            { svg: figP2, alt: q('Van oxygen gần khoá, van acetylene vẫn mở.', 'The oxygen valve nearly shut, the acetylene still open.') }),
          mc('c11un-p3', 'explain',
            q('Đất đèn hút ẩm, sinh acetylene, và acetylene cũng làm trái cây chín. Vì sao cơ quan an toàn thực phẩm không cho dùng đất đèn để giú trái cây?', 'Calcium carbide takes up moisture and gives acetylene, which also ripens fruit. Why do food safety bodies forbid using it to ripen fruit?'),
            [
              [q('Vì trái cây sẽ thành nhựa', 'Because the fruit turns into plastic'), q('Trùng hợp cần những điều kiện gì?', 'What does polymerisation need?')],
              [q('Vì nó lẫn chất độc và khí dễ nổ', 'Because it carries poisons and the gas can explode'), q('Đất đèn công nghiệp có lẫn hợp chất của phosphorus và arsenic.', 'Industrial carbide contains phosphorus and arsenic compounds.'), true],
              [q('Vì acetylene làm trái cây lạnh đi', 'Because acetylene chills the fruit'), q('Phản ứng của đất đèn với nước toả nhiệt hay thu nhiệt?', 'Does carbide with water give off or take in heat?')],
              [q('Vì đất đèn quá đắt', 'Because carbide is too dear'), q('Nếu đắt thì có cần phải cấm không?', 'If it were dear, would a ban be needed?')]
            ],
            q('Cách an toàn là dùng khí ethylene sạch, nồng độ rất thấp, trong phòng có kiểm soát.', 'The safe way is clean ethylene gas at very low concentration in a controlled room.'),
            { svg: figP3, alt: q('Trái cây xanh, cục đất đèn và khí bốc lên.', 'Green fruit, a lump of carbide and rising gas.') }),
          {
            id: 'c11un-p4', type: 'numeric', kind: 'compute',
            prompt: q('Trong hình, acetylene cộng hydrogen cho tới khi chỉ còn nối đơn. Muốn đổi hết 0,25 mol acetylene thì cần bao nhiêu mol H₂?', 'In the figure, acetylene adds hydrogen until only single bonds are left. How many moles of H₂ are needed for 0.25 mol of acetylene?'),
            figure: { svg: figP4, alt: q('HC≡CH cộng H₂ thành CH₃–CH₃.', 'HC≡CH plus H₂ gives CH₃–CH₃.') },
            answer: 0.5, tolerance: 0.001, unit: q('mol H₂', 'mol of H₂'),
            commonErrors: [
              { value: 0.25, feedback: q('Chừng ấy mới tới nối đôi. Còn gạch nào mở được nữa không?', 'That only gets to a double bond. Is there another to open?') },
              { value: 0.75, feedback: q('Gạch đầu tiên có bị mở không?', 'Does the first bond open?') }
            ],
            wrongFeedback: q('Đếm H ở hai bên mũi tên trong hình.', 'Count the H on each side of the arrow in the figure.'),
            hint: q('Một phân tử phải nhận thêm bao nhiêu H?', 'How many extra H must one molecule take?'),
            explain: q('Từ C₂H₂ lên C₂H₆ cần thêm 4 H, tức 2 phân tử H₂. Vậy 0,25 × 2 = 0,5 mol. Dùng xúc tác yếu hơn thì dừng được ở ethylene.', 'From C₂H₂ to C₂H₆ takes 4 more H, or 2 molecules of H₂. So 0.25 × 2 = 0.5 mol. A weaker catalyst lets you stop at ethylene.')
          },
          {
            id: 'c11un-p5', type: 'order', kind: 'predict',
            prompt: q('Ba bình khí mất nhãn: ethane, ethylene, acetylene. Con có nước bromine và dung dịch bạc trong ammonia. Xếp các bước để gọi tên cả ba.', 'Three unlabelled gases: ethane, ethylene, acetylene. You have bromine water and silver in ammonia. Order the steps to name all three.'),
            figure: { svg: figP5, alt: q('Ba bình khí không màu, không nhãn.', 'Three colourless, unlabelled gas jars.') },
            items: [
              { text: q('Cho từng khí vào dung dịch bạc', 'Pass each gas into the silver solution') },
              { text: q('Bình nào ra kết tủa vàng thì ghi acetylene', 'Label the one with a yellow solid acetylene') },
              { text: q('Cho hai khí còn lại vào nước bromine', 'Pass the other two into bromine water') },
              { text: q('Khí làm mất màu là ethylene, khí kia là ethane', 'The one that fades it is ethylene, the other ethane') }
            ],
            wrongFeedback: q('Nếu dùng bromine trước, mấy khí cùng làm mất màu?', 'If bromine came first, how many gases would fade it?'),
            hint: q('Bắt đầu bằng phép thử chỉ một khí đáp lại.', 'Start with the test only one gas answers.'),
            explain: q('Mẹo chung: dùng phép thử kén chọn nhất trước, loại dần, rồi mới tới phép thử rộng hơn.', 'General tip: use the choosiest test first, rule things out, then the broader one.')
          },
          mc('c11un-p6', 'compute',
            q('Alkene X có một nối đôi. 4,2 g X làm mất màu vừa hết 16 g Br₂. X là chất nào? (C = 12, H = 1, Br = 80)', 'Alkene X has one double bond. 4.2 g of X just uses up 16 g of Br₂. What is X? (C = 12, H = 1, Br = 80)'),
            [
              [q('C₃H₆', 'C₃H₆'), q('0,1 mol Br₂ ứng với 0,1 mol X, nên M = 42.', '0.1 mol of Br₂ matches 0.1 mol of X, so M = 42.'), true],
              [q('C₂H₄', 'C₂H₄'), q('Khối lượng mol của Br₂ là bao nhiêu?', 'What is the molar mass of Br₂?')],
              [q('C₃H₈', 'C₃H₈'), q('Chất này có làm mất màu bromine không?', 'Does this one fade bromine?')],
              [q('C₆H₁₂', 'C₆H₁₂'), q('Mỗi nối đôi nhận mấy phân tử Br₂?', 'How many Br₂ does each double bond take?')]
            ],
            q('Lượng bromine bị mất màu cho biết có bao nhiêu nối đôi. Người ta dùng cách tương tự để đo độ không no của dầu ăn.', 'The bromine used counts the double bonds. A similar method measures how unsaturated cooking oils are.'),
            { svg: figP6, alt: q('X gặp Br₂ thì hết màu.', 'X meets Br₂ and the colour goes.') })
        ]
      },
      apply: {
        intro: q('Hộp bơ thực vật, hai thanh gỗ đóng đinh, một nhà máy hoá chất: nối đôi có mặt ở cả ba.', 'A tub of margarine, two nailed planks, a chemical plant: double bonds appear in all three.'),
        questions: [
          mc('c11un-a1', 'real-world',
            q('Khi cộng hydrogen dở dang vào dầu, một số nối đôi còn lại bị lật từ cis sang trans. Chất béo trans hại tim. Mua bơ thực vật, con nên đọc chỗ nào trên hộp?', 'When oil is only partly hydrogenated, some remaining double bonds flip from cis to trans. Trans fat harms the heart. Buying margarine, what should you read on the tub?'),
            [
              [q('Dòng ghi số gam chất béo trans', 'The line giving grams of trans fat'), q('Càng gần 0 càng tốt.', 'The closer to 0 the better.'), true],
              [q('Dòng quảng cáo thơm ngon ở mặt trước', 'The tasty-sounding slogan on the front'), q('Lời quảng cáo có cho con số không?', 'Do slogans give figures?')],
              [q('Màu vàng của hộp', 'The yellow of the tub'), q('Màu hộp có liên quan tới dạng cis, trans không?', 'Does its colour relate to cis or trans?')],
              [q('Chữ “làm từ thực vật”', 'The words “made from plants”'), q('Dầu bị lật nối đôi ở trên vốn lấy từ đâu?', 'Where did the flipped oil above come from?')]
            ],
            q('Nhiều nước đã giới hạn hoặc cấm chất béo trans công nghiệp. Trên nhãn, cụm “hydro hoá một phần” là dấu hiệu nên tránh.', 'Many countries limit or ban industrial trans fat. On a label, “partially hydrogenated” is a sign to avoid.'),
            { svg: figA1, alt: q('Hộp bơ thực vật và dấu hỏi.', 'A tub of margarine and a question mark.') }),
          mc('c11un-a2', 'connect',
            q('Hai thanh gỗ đóng một cây đinh thì vẫn xoay được. Đóng thêm cây thứ hai thì hết xoay. Cây đinh thứ hai giống gì trong phân tử?', 'Two planks held by one nail can still swing. Add a second nail and they lock. What in a molecule is the second nail like?'),
            [
              [q('Nguyên tử H gắn thêm vào mạch', 'An H atom added to the chain'), q('Butane đầy H. Nó có xoay được không?', 'Butane is full of H. Can it turn?')],
              [q('Một electron rời khỏi phân tử', 'An electron leaving the molecule'), q('Mất electron thì thành ion. Có phải chuyện đang nói không?', 'Losing an electron makes an ion. Is that the matter here?')],
              [q('Lực hút giữa hai phân tử', 'The pull between two molecules'), q('Hai thanh gỗ này là hai C của cùng một phân tử.', 'These planks are two C of the same molecule.')],
              [q('Gạch nối thêm trong nối đôi', 'The extra line in a double bond'), q('Muốn xoay phải nhổ nó ra, tức là phá liên kết ấy.', 'To turn, you must pull it out, that is, break that bond.'), true]
            ],
            q('Ví dụ này gãy ở một điểm: hai cây đinh chắc như nhau, còn hai gạch của nối đôi thì gạch thêm yếu hơn.', 'The picture breaks at one point: both nails are equally strong, but in a double bond the extra line is weaker.'),
            { svg: figA2, alt: q('Hai thanh gỗ với một đinh, và hai thanh gỗ với hai đinh.', 'Two planks with one nail, and two with two nails.') }),
          {
            id: 'c11un-a3', type: 'open', kind: 'explain',
            prompt: q('Nhà máy hoá chất trả giá ethylene cao hơn ethane nhiều, dù hai chất đều hai C. Con giải thích vì sao.', 'A chemical plant pays much more for ethylene than for ethane, though both have two C. Explain why.'),
            figure: { svg: figA3, alt: q('Chất nối đơn ít việc làm; chất nối đôi ra nhiều sản phẩm.', 'The single-bonded one has few uses; the double-bonded one gives many products.') },
            points: [
              q('Ethylene có nối đôi, mở ra gắn thêm được nguyên tử khác.', 'Ethylene has a double bond that opens to take on other atoms.'),
              q('Cộng nước ra cồn, tự nối với nhau ra nhựa PE.', 'It adds water to give ethanol and joins itself to give PE plastic.'),
              q('Ethane chỉ có nối đơn, khá trơ, khó biến thành chất khác.', 'Ethane has only single bonds, is rather inert and hard to convert.')
            ],
            model: q('Ethylene có nối đôi, chỗ này mở ra được để gắn thêm nguyên tử khác. Cộng nước thì ra cồn, tự nối với nhau thì ra nhựa PE. Ethane chỉ có nối đơn, khá trơ, chủ yếu để đốt hoặc đem cracking lấy ethylene.', 'Ethylene has a double bond that opens to take on other atoms. With water it gives ethanol; joined to itself it gives PE plastic. Ethane has only single bonds and is rather inert, so it is mostly burnt or cracked into ethylene.'),
            explain: q('Trong hoá học, chỗ “yếu” của phân tử lại chính là chỗ có giá trị.', 'In chemistry, a molecule’s “weak” spot is often what makes it valuable.')
          }
        ],
        mission: q('Tìm kí hiệu tam giác dưới đáy hộp nhựa trong nhà: PE, PP, PS, PVC. Chữ P là “poly”, nghĩa là nhiều. Mỗi loại được nối từ chất nào có nối đôi?', 'Find the triangle marks under plastic boxes at home: PE, PP, PS, PVC. The P stands for “poly”, many. Which double-bonded substance is each made from?')
      },
      review: {
        cards: [
          { id: 'c11un-r1', front: q('Phản ứng cộng khác phản ứng thế ở đâu?', 'How does addition differ from substitution?'), back: q('Cộng: gắn thêm, không mất nguyên tử nào. Thế: một vào, một ra.', 'Addition: atoms join and none leave. Substitution: one in, one out.') },
          { id: 'c11un-r2', front: q('Quy tắc Markovnikov nói gì?', 'What does Markovnikov’s rule say?'), back: q('Khi cộng HX, H chủ yếu vào C nhiều H hơn.', 'When HX adds, H mostly goes to the C with more H.') },
          { id: 'c11un-r3', front: q('Chất nào cho kết tủa vàng với bạc trong ammonia?', 'What gives a yellow solid with silver in ammonia?'), back: q('Alkyne còn H gắn thẳng vào nối ba.', 'An alkyne with an H right on the triple bond.') },
          { id: 'c11un-r4', front: q('Vì sao có dạng cis và trans?', 'Why are there cis and trans forms?'), back: q('Nối đôi không cho hai C xoay quanh nhau.', 'A double bond stops the two C from turning.') },
          { id: 'c11un-r5', front: q('Đất đèn gặp nước sinh ra khí gì?', 'Which gas forms when calcium carbide meets water?'), back: q('Acetylene, cháy rất nóng và dễ nổ.', 'Acetylene: very hot flame, easily explosive.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
