/* Lesson: c11-haloalkane — Dẫn xuất halogen, phản ứng thế và tách, tầng ozone (Hoá học 11, Chương 5, Bài 19). */
/* Kiến thức chuẩn của chương trình Hoá học 11; mọi số liệu, tên người, tình huống là giả sử, tự đặt. Không chép câu chữ hay bài tập của sách.
 * Không dùng câu sinh theo tham số (hình phải vẽ theo từng tình huống). Không dùng PhET. Hình vẽ từ số liệu, test đo lại từ SVG.
 * Video: tên và link lấy từ YouTube ngày 2026-12-27, chưa ai xem hết. */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card, M = KL.widgets['c11-haloalkane/halogen-lab'].model, D = M.draw;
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
  function tube(x, y, c, solid) { return '<path d="M' + (x - 18) + ',' + y + ' V' + (y + 66) + ' Q' + x + ',' + (y + 90) + ' ' + (x + 18) + ',' + (y + 66) + ' V' + y + ' Z" fill="' + c + '" stroke="' + INK + '" stroke-width="3"/>' + (solid ? [[-7, 62], [5, 66], [0, 54]].map(function (p) { return dot(x + p[0], y + p[1], 5, solid); }).join('') : ''); }
  function sun(x, y) { return path('M' + (x - 26) + ',' + y + ' H' + (x + 26) + ' M' + x + ',' + (y - 26) + ' V' + (y + 26) + ' M' + (x - 18) + ',' + (y - 18) + ' L' + (x + 18) + ',' + (y + 18) + ' M' + (x - 18) + ',' + (y + 18) + ' L' + (x + 18) + ',' + (y - 18), '#f59e0b', 4) + dot(x, y, 14, '#fde047'); }
  function fridge(x, y) { return tile(x, y, 56, 86, '#e2e8f0') + path('M' + x + ',' + (y + 32) + ' H' + (x + 56) + ' M' + (x + 12) + ',' + (y + 10) + ' V' + (y + 24) + ' M' + (x + 12) + ',' + (y + 42) + ' V' + (y + 62), INK, 4); }

  var figHook = card(fridge(30, 24) + go(104, 66, 156, 66, INK) + '<circle cx="280" cy="64" r="50" fill="#93c5fd" stroke="' + INK + '" stroke-width="3"/><circle cx="280" cy="64" r="62" fill="none" stroke="#2563eb" stroke-width="5"/><path d="M250,96 Q280,72 312,96 Q282,122 250,96 Z" fill="#7c3aed"/>', 132);

  /* learning part 1 */
  var figWhat = card(big(80, 62, 'CH₃–H', INK, 28) + go(142, 52, 190, 52, INK) + big(262, 62, 'CH₃–Cl', GREEN, 28), 92);
  var figPolar = card(dot(90, 64, 24, '#334155') + path('M114,64 H176', INK, 6) + dot(204, 64, 28, '#22c55e') + big(90, 30, 'δ+', RED, 24) + big(204, 28, 'δ−', BLUE, 24) + big(340, 74, 'OH⁻', BLUE, 28) + go(300, 104, 112, 88, RED), 122);
  var figOil = card('<rect x="50" y="16" width="100" height="96" rx="8" fill="#bae6fd" stroke="' + INK + '" stroke-width="3"/><rect x="52" y="82" width="96" height="28" fill="#fde68a"/>' + path('M200,14 V114', '#94a3b8', 3) + tile(236, 30, 120, 66, '#dbeafe') + '<path d="M270,48 Q296,38 318,54 Q326,78 296,80 Q266,76 270,48 Z" fill="#a16207"/>', 128);

  /* learning part 2 */
  var figSwap = card(big(76, 60, 'C₂H₅–Br', INK, 25) + go(152, 50, 200, 50, BLUE) + big(284, 60, 'C₂H₅–OH', GREEN, 26) + big(284, 100, '+ Br⁻', INK, 25), 114);
  var figOff = card(big(76, 60, 'C₂H₅–Br', INK, 25) + go(152, 50, 200, 50, '#b45309') + big(274, 60, 'CH₂=CH₂', GREEN, 27) + big(274, 100, '– HBr', RED, 25), 114);
  var figZ = card(big(200, 42, 'CH₃–CH₂–CHBr–CH₃', INK, 28) + go(140, 56, 110, 88, GREEN) + go(262, 56, 292, 88, '#94a3b8') + big(104, 120, '– H', GREEN, 26) + big(300, 120, '– H', '#64748b', 26), 134);
  var figSun = card(sun(60, 60) + go(98, 60, 146, 60, '#a855f7') + big(206, 70, 'C–Cl', INK, 30) + go(254, 60, 302, 60, INK) + big(342, 70, 'Cl', RED, 34), 114);
  var figChain = card(dot(60, 60, 20, '#22c55e') + [140, 200, 260, 320].map(function (x, i) { return dot(x - 13, 66, 11, '#60a5fa') + dot(x + 13, 66, 11, '#60a5fa') + dot(x, 46, 11, '#60a5fa') + (i < 3 ? path('M' + (x - 26) + ',34 L' + (x + 26) + ',82', RED, 5) : ''); }).join(''), 112);
  var figPact = card('<circle cx="70" cy="62" r="42" fill="#93c5fd" stroke="' + INK + '" stroke-width="3"/>' + path('M150,24 V104 H380', INK, 3) + path('M156,40 L210,44 L262,72 L320,92 L374,98', RED, 5), 120);

  /* questions */
  var figC1 = card(big(66, 60, 'C₂H₅Br', INK, 24) + big(66, 98, '+ NaOH', BLUE, 22) + go(124, 64, 164, 64, INK) + tube(194, 18, '#e0f2fe') + big(256, 76, 'Ag⁺', INK, 24) + go(292, 66, 326, 66, INK) + big(358, 86, '?', RED, 50), 122);
  var figC2 = card(big(100, 54, 'C₂H₅–Cl', INK, 28) + big(100, 104, 'C₂H₅–I', INK, 28) + path('M180,45 H224', '#22c55e', 9) + path('M180,95 H360', '#a855f7', 9), 122);
  var figP1 = card(tube(70, 16, '#f8fafc') + big(128, 72, '+', INK, 30) + big(184, 72, 'Ag⁺', INK, 28) + go(222, 62, 262, 62, INK) + tube(300, 16, '#f8fafc') + big(356, 78, '✗', RED, 34), 122);
  var figP2 = card(tile(40, 34, 60, 78, '#fda4af') + tile(56, 16, 28, 18, '#94a3b8') + path('M96,24 L130,12 M96,28 H134 M96,32 L130,44', '#64748b', 4) + big(222, 60, 'CCl₂F₂', RED, 27) + big(222, 104, 'C₄H₁₀', GREEN, 27) + big(340, 86, '?', RED, 50), 122);
  var figP3 = card('<path d="M30,60 H190 L176,92 H44 Z" fill="#334155" stroke="' + INK + '" stroke-width="3"/>' + path('M190,66 H250', INK, 11) + '<ellipse cx="108" cy="46" rx="42" ry="13" fill="#fff" stroke="' + INK + '" stroke-width="2.5"/><circle cx="108" cy="43" r="9" fill="#facc15"/>' + big(326, 78, '–CF₂–', INK, 28), 108);
  var figP4 = card(big(70, 60, 'C₂H₅Br', INK, 25) + go(136, 50, 174, 50, INK) + big(212, 60, 'Br⁻', INK, 25) + go(248, 50, 286, 50, INK) + tube(320, 10, '#f8fafc', '#fef08a') + big(364, 70, '?', RED, 34), 110);
  var figP5 = card(tube(60, 16, '#f8fafc', '#fef08a') + tile(120, 40, 60, 60, '#e0f2fe') + '<path d="M240,104 Q214,86 236,56 Q266,84 240,104 Z" fill="#f97316" stroke="' + INK + '" stroke-width="2.5"/>' + path('M300,30 H372', INK, 5) + '<path d="M336,44 q-14,22 0,30 q14,-8 0,-30 Z" fill="#fca5a5" stroke="' + INK + '" stroke-width="2.5"/>', 116);
  var figP6 = card([[150, 60], [230, 60]].map(function (p) { return dot(p[0], p[1], 20, '#334155'); }).join('') + path('M170,60 H210 M150,40 V20 M150,80 V100 M130,60 H104 M230,40 V20 M230,80 V100 M250,60 H276', INK, 5) + [[150, 14], [150, 106], [94, 60], [230, 14], [230, 106], [286, 60]].map(function (p) { return dot(p[0], p[1], 11, '#e2e8f0'); }).join(''), 122);
  var figA1 = card(fridge(50, 18) + path('M106,92 H140 V40 H170', '#b45309', 6) + go(196, 62, 250, 62, INK) + big(312, 86, '?', RED, 58), 122);
  var figA2 = card(path('M30,40 L100,40 L116,52 L100,64 L30,64 Z', INK, 4) + tile(30, 40, 34, 24, '#b45309') + [180, 246, 312].map(function (x, i) { return '<circle cx="' + x + '" cy="62" r="26" fill="#fde68a" stroke="' + INK + '" stroke-width="3"/>' + (i < 2 ? path('M' + x + ',32 V92', RED, 5) : ''); }).join(''), 112);
  var figA3 = card('<circle cx="110" cy="66" r="44" fill="#93c5fd" stroke="' + INK + '" stroke-width="3"/><circle cx="110" cy="66" r="56" fill="none" stroke="#2563eb" stroke-width="5"/>' + path('M80,50 Q104,40 120,58 M96,86 Q120,76 142,88', '#15803d', 9) + go(186, 66, 236, 66, INK) + [270, 310, 350].map(function (x) { return dot(x, 44, 12, '#fbbf24') + path('M' + x + ',56 V96', '#2563eb', 12); }).join(''), 134);
  var figSummary = card(big(70, 60, 'C–X', INK, 32) + go(112, 40, 160, 28, BLUE) + go(112, 62, 160, 82, '#b45309') + big(210, 38, 'C–OH', GREEN, 27) + big(210, 92, 'C=C', GREEN, 27) + path('M268,12 V100', '#94a3b8', 3) + big(330, 62, 'O₃', BLUE, 36), 112);
  function mc(id, kind, prompt, options, explain, figure) {   // options: [text, feedback, true for the right one]
    var o = { id: id, type: 'mcq', kind: kind, prompt: prompt, options: options.map(function (x) { var r = { text: x[0], feedback: x[1] }; if (x[2]) r.correct = true; return r; }), explain: explain };
    if (figure) o.figure = figure;
    return o;
  }

  KL.registerLesson({
    id: 'c11-haloalkane',
    version: 1,
    minutes: 40,
    summary: q('Gắn một halogen vào mạch carbon là tạo ra một chỗ yếu. Con học dùng chỗ yếu ấy để làm chất mới, và xem vì sao nó từng làm thủng tầng ozone.', 'Put a halogen on a carbon chain and you make a weak spot. Learn to use it to make new substances, and see how it once tore the ozone layer.'),
    terms: [q('dẫn xuất halogen', 'halogenated hydrocarbon'), q('phản ứng tách', 'elimination'), q('quy tắc Zaitsev', 'Zaitsev’s rule'), q('CFC', 'chlorofluorocarbons, CFCs')],
    videos: [
      { kind: 'video', lang: 'vi', source: 'Học Hóa Đến Chết', verified: '2026-12-27', title: q('Hoá 11, Bài 19: Dẫn xuất halogen', 'Grade 11 chemistry: halogen derivatives (Vietnamese)'), url: 'https://www.youtube.com/watch?v=r0Ru5926XTA' },
      { kind: 'video', lang: 'en', source: 'National Geographic', verified: '2026-12-27', title: q('Tầng ozone bị thủng thế nào (tiếng Anh)', 'Climate 101: ozone depletion'), url: 'https://www.youtube.com/watch?v=aU6pxSNDPhs' }
    ],
    steps: {
      hook: {
        scenario: q('Ngày xưa tủ lạnh dùng khí CFC: không cháy, không độc, không mùi, để bao lâu cũng không hỏng. Năm 1985, người ta phát hiện tầng ozone ở Nam Cực thủng một lỗ lớn. Thủ phạm chính là CFC.', 'Fridges once used CFC gas: it does not burn, is not toxic, has no smell and never goes off. In 1985 a huge hole was found in the ozone over Antarctica. CFCs were the main culprit.'),
        prompt: q('Vì sao một chất hiền như vậy lại gây hại?', 'Why could something so mild do such harm?'),
        figure: { svg: figHook, alt: q('Tủ lạnh cũ và Trái Đất có lỗ thủng ở phía nam.', 'An old fridge, and the Earth with a hole in the south.') },
        options: [
          { text: q('Vì nó nặng nên đè lên ozone', 'Because it is heavy and presses on ozone') },
          { text: q('Vì nó cháy khi lên cao', 'Because it burns high up') },
          { text: q('Vì nó bền đến mức lên tới tận nơi', 'Because it lasts long enough to get there') }
        ],
        answer: 2,
        reveal: q('Chất kém bền sẽ bị mưa, nắng phân huỷ ngay gần mặt đất. CFC thì sống hàng chục năm, theo gió lên tầng cao. Ở đó tia tử ngoại mạnh mới cắt được nó, thả ra nguyên tử Cl, và Cl phá ozone.', 'Less stable substances are broken down near the ground by rain and sun. CFCs live for decades and drift up high. Only there is ultraviolet strong enough to cut them, freeing Cl atoms that destroy ozone.')
      },
      explore: {
        intro: q('Con đoán trước, kết quả hiện sau. Mỗi câu chỉ tính lần đoán đầu.', 'Guess first, then see the result. Only the first guess of each case counts.'),
        widget: 'c11-haloalkane/halogen-lab',
        tasks: [
          { id: 'c11ha-t1', auto: true, text: q('Mở Bình kiềm. Đoán đúng ngay lần đầu ở 4 câu.', 'Open The alkali flask. Get 4 cases right on the first guess.') },
          { id: 'c11ha-t2', auto: true, text: q('Mở Lên tầng ozone. Đoán đúng ngay lần đầu ở 4 câu.', 'Open Up to the ozone. Get 4 cases right on the first guess.') },
          { id: 'c11ha-t3', auto: false, text: q('Tự trả lời rồi đánh dấu: vì sao đổi dung môi lại đổi được sản phẩm?', 'Answer for yourself, then tick: how can a new solvent change the product?') }
        ]
      },
      why: {
        blocks: [
          {
            type: 'chain',
            title: q('Chỗ yếu trên mạch', 'The weak spot on the chain'),
            items: [
              { svg: figWhat, alt: q('Một H của methane được thay bằng Cl.', 'One H of methane is replaced by Cl.'), text: q('Thay H của hydrocarbon bằng F, Cl, Br hay I, ta có **dẫn xuất halogen**.', 'Replace H of a hydrocarbon with F, Cl, Br or I and you have a **halogen derivative**.') },
              { svg: figPolar, alt: q('C hơi dương, halogen hơi âm; OH⁻ nhắm vào C.', 'C slightly positive, halogen slightly negative; OH⁻ aims at C.'), text: q('Halogen kéo electron về mình, nên C gắn với nó hơi dương. Hạt mang điện âm như OH⁻ sẽ nhắm vào C ấy.', 'The halogen pulls electrons, leaving its C slightly positive. Negative particles such as OH⁻ aim at that C.') },
              { svg: figOil, alt: q('Dẫn xuất halogen nằm dưới nước; nó làm tan vết dầu trên vải.', 'It lies under water; it dissolves grease on cloth.'), text: q('Phần lớn không tan trong nước nhưng hoà tan dầu mỡ, nên từng được dùng để giặt khô.', 'Most do not dissolve in water but do dissolve grease, so they have been used for dry cleaning.') }
            ]
          },
          { type: 'check', question: mc('c11ha-c1', 'predict',
            q('Đun bromoethane với NaOH trong nước, để nguội, thêm HNO₃ cho hết kiềm, rồi nhỏ dung dịch AgNO₃. Con sẽ thấy gì?', 'Heat bromoethane with NaOH in water, cool, add HNO₃ until no alkali is left, then drip in AgNO₃. What will you see?'),
            [
              [q('Dung dịch hoá xanh lam', 'The solution turns blue'), q('Màu xanh lam thường do ion kim loại nào?', 'Which metal ion usually gives blue?')],
              [q('Kết tủa vàng nhạt', 'A pale yellow solid'), q('Br đã rời mạch thành Br⁻, gặp Ag⁺ ra AgBr.', 'Br has left the chain as Br⁻ and meets Ag⁺ to give AgBr.'), true],
              [q('Khí nâu bay lên', 'Brown gas rises'), q('Trong bình có chất nào bị oxi hoá mạnh không?', 'Is anything in there strongly oxidised?')],
              [q('Không thấy gì cả', 'Nothing at all'), q('Sau khi đun với kiềm, Br ở đâu?', 'After heating with alkali, where is the Br?')]
            ],
            q('Màu kết tủa cho biết halogen nào: trắng là Cl, vàng nhạt là Br, vàng đậm là I.', 'The colour tells you the halogen: white for Cl, pale yellow for Br, deeper yellow for I.'),
            { svg: figC1, alt: q('C₂H₅Br đun với NaOH rồi thêm Ag⁺.', 'C₂H₅Br heated with NaOH, then Ag⁺ added.') }) },
          {
            type: 'chain',
            title: q('Hai lối đi', 'Two routes'),
            items: [
              { svg: figSwap, alt: q('C₂H₅–Br thành C₂H₅–OH và Br⁻.', 'C₂H₅–Br becomes C₂H₅–OH and Br⁻.'), text: q('Kiềm trong nước: OH vào thay chỗ halogen, ta được alcohol. Đây là phản ứng thế.', 'Alkali in water: OH takes the halogen’s place and gives an alcohol. This is substitution.') },
              { svg: figOff, alt: q('C₂H₅–Br mất HBr thành CH₂=CH₂.', 'C₂H₅–Br loses HBr and becomes CH₂=CH₂.'), text: q('Kiềm trong ethanol nóng: H và halogen cùng rời hai C cạnh nhau, ta được alkene. Đây là **phản ứng tách**.', 'Alkali in hot ethanol: H and halogen leave neighbouring C together, giving an alkene. This is **elimination**.') },
              { svg: figZ, alt: q('H tách ra từ C bên trái, là C có ít H hơn.', 'H leaves from the left C, which has fewer H.'), text: q('**Quy tắc Zaitsev**: có hai bên để chọn thì H chủ yếu rời từ C ít H hơn.', '**Zaitsev’s rule**: when there are two sides to choose from, H mostly leaves the C with fewer H.') }
            ]
          },
          { type: 'check', question: mc('c11ha-c2', 'explain',
            q('Cùng đun với kiềm, C₂H₅–I phản ứng nhanh hơn C₂H₅–Cl nhiều, dù Cl kéo electron mạnh hơn I. Vì sao?', 'Heated with the same alkali, C₂H₅–I reacts much faster than C₂H₅–Cl, though Cl pulls electrons harder than I. Why?'),
            [
              [q('Vì C₂H₅–I có nhiều C hơn', 'Because C₂H₅–I has more C'), q('Đếm lại số C ở hai chất.', 'Count the C in both.')],
              [q('Vì I là kim loại', 'Because I is a metal'), q('Iodine nằm ở nhóm nào của bảng tuần hoàn?', 'Which group of the periodic table is iodine in?')],
              [q('Vì liên kết C–I dài và dễ đứt hơn', 'Because the C–I bond is longer and breaks easily'), q('Muốn thay chỗ thì trước hết liên kết cũ phải đứt.', 'To swap, the old bond must break first.'), true],
              [q('Vì Cl rời đi nhanh quá', 'Because Cl leaves too fast'), q('Rời nhanh thì phản ứng phải nhanh hay chậm?', 'If it left fast, would the reaction be fast or slow?')]
            ],
            q('Hai yếu tố cùng tác động, và ở đây độ bền liên kết thắng. Trong hoá học, thường phải hỏi yếu tố nào mạnh hơn.', 'Two factors pull different ways, and here bond strength wins. In chemistry you often ask which factor is stronger.'),
            { svg: figC2, alt: q('Vạch tốc độ của C₂H₅–I dài hơn hẳn C₂H₅–Cl.', 'The speed bar of C₂H₅–I is much longer than that of C₂H₅–Cl.') }) },
          {
            type: 'chain',
            title: q('Chuyện tầng ozone', 'The ozone story'),
            items: [
              { svg: figSun, alt: q('Tia tử ngoại cắt C–Cl, thả ra Cl.', 'Ultraviolet cuts C–Cl and frees Cl.'), text: q('Trên cao, tia tử ngoại cắt C–Cl. Cl tự do phá một phân tử ozone, rồi lại được thả ra, phá tiếp.', 'High up, ultraviolet cuts C–Cl. Free Cl destroys an ozone molecule, is released, and goes on to the next.') },
              { svg: figPact, alt: q('Lượng CFC thải ra giảm mạnh theo thời gian.', 'CFC emissions fall steeply over time.'), text: q('Nghị định thư Montreal, kí năm 1987, buộc các nước bỏ dần CFC. Nay tầng ozone đang dần hồi phục.', 'The Montreal Protocol, signed in 1987, made countries phase out CFCs. The ozone layer is now slowly healing.') }
            ]
          },
          { type: 'callout', kind: 'model', text: q('Thế và tách thường xảy ra cùng lúc. Dung môi và nhiệt độ chỉ làm một bên chiếm phần hơn.', 'Substitution and elimination usually happen together. Solvent and heat only tip the balance.') }
        ]
      },
      summary: {
        figure: { svg: figSummary, alt: q('C–X thành C–OH hoặc C=C; bên cạnh là ozone.', 'C–X becomes C–OH or C=C; beside it, ozone.') },
        keyPoints: [
          { svg: figPolar, alt: q('Liên kết phân cực.', 'A polar bond.'), text: q('C gắn với halogen hơi dương, là chỗ dễ bị đánh vào.', 'The C holding a halogen is slightly positive and easily attacked.') },
          { svg: figOff, alt: q('Phản ứng tách.', 'Elimination.'), text: q('Trong nước thì thế, trong ethanol nóng thì tách.', 'In water it swaps; in hot ethanol it eliminates.') },
          { svg: figSun, alt: q('Tia tử ngoại cắt CFC.', 'Ultraviolet cuts a CFC.'), text: q('CFC bền nên lên cao, thả Cl phá ozone.', 'CFCs last, rise high and release Cl that destroys ozone.') }
        ],
        links: [
          { lesson: 'c11-alkane', note: q('Alkane gặp Cl₂ dưới ánh sáng là một cách tạo ra chúng.', 'Alkanes with Cl₂ in light are one way to make them.') },
          { lesson: 'c11-unsaturated', note: q('Tách HX ra alkene; alkene cộng HX thì đi ngược lại.', 'Losing HX gives an alkene; adding HX goes the other way.') }
        ]
      },
      practice: {
        questions: [
          mc('c11ha-p1', 'find-error',
            q('Kiên nhỏ AgNO₃ thẳng vào bromoethane lạnh, không thấy kết tủa, rồi kết luận: “Chất này không có bromine.” Kiên sai ở đâu?', 'Kien drips AgNO₃ straight into cold bromoethane, sees no solid and concludes: “There is no bromine in it.” What is wrong?'),
            [
              [q('AgNO₃ chỉ thử được kim loại', 'AgNO₃ only tests for metals'), q('Muối ăn gặp AgNO₃ thì ra gì?', 'What does table salt give with AgNO₃?')],
              [q('Phải dùng nhiều AgNO₃ hơn', 'More AgNO₃ was needed'), q('Ag⁺ cần gặp thứ gì mới ra kết tủa?', 'What must Ag⁺ meet to form a solid?')],
              [q('Kết tủa có nhưng không màu', 'The solid was there but colourless'), q('AgBr có màu gì?', 'What colour is AgBr?')],
              [q('Br còn dính trên C, chưa thành ion', 'The Br is still on C, not yet an ion'), q('Phải đun với kiềm để nó rời mạch trước đã.', 'Heat with alkali first to free it from the chain.'), true]
            ],
            q('Phép thử chỉ trả lời đúng câu nó hỏi. AgNO₃ hỏi “có ion Br⁻ không”, chứ không hỏi “có bromine không”.', 'A test answers only what it asks. AgNO₃ asks “is there Br⁻?”, not “is there bromine?”.'),
            { svg: figP1, alt: q('Nhỏ Ag⁺ vào ống nghiệm mà không có kết tủa.', 'Ag⁺ dripped into a tube, no solid forms.') }),
          mc('c11ha-p2', 'what-if',
            q('Bình xịt tóc ngày xưa đẩy bằng CFC. Nay hãng đổi sang butane. Tầng ozone đỡ hại, nhưng người dùng phải cẩn thận thêm điều gì?', 'Hair spray was once pushed out by CFCs. Makers have switched to butane. Ozone is spared, but what must users now take care about?'),
            [
              [q('Tóc bị đổi màu', 'Their hair changing colour'), q('Alkane có phản ứng với tóc ở nhiệt độ thường không?', 'Do alkanes react with hair at room temperature?')],
              [q('Bình tự đông cứng lại', 'The can freezing solid'), q('Butane sôi ở khoảng 0 °C. Trong phòng nó ở thể nào?', 'Butane boils near 0 °C. What state is it in at room temperature?')],
              [q('Lửa ở gần chỗ xịt', 'Flames near the spray'), q('CFC không cháy, còn alkane cháy rất mạnh.', 'CFCs do not burn, but alkanes burn fiercely.'), true],
              [q('Khí butane ăn da', 'Butane eating the skin'), q('Butane là acid, base hay chất trơ?', 'Is butane an acid, a base or inert?')]
            ],
            q('Mỗi chất thay thế giải một vấn đề và mang theo vấn đề khác. Người thiết kế phải cân cả hai.', 'Each substitute solves one problem and brings another. Designers must weigh both.'),
            { svg: figP2, alt: q('Bình xịt đổi từ CCl₂F₂ sang C₄H₁₀.', 'A spray can switched from CCl₂F₂ to C₄H₁₀.') }),
          mc('c11ha-p3', 'explain',
            q('Lớp chống dính của chảo là mạch carbon dài, mọi H đều được thay bằng F. Vì sao thức ăn không bám và acid cũng không ăn mòn được?', 'The non-stick layer on a pan is a long carbon chain with every H replaced by F. Why does food not stick and acid not attack it?'),
            [
              [q('Vì F hoà tan thức ăn', 'Because F dissolves the food'), q('Vậy trứng rán có biến mất không?', 'Would the fried egg vanish then?')],
              [q('Vì lớp F bọc kín và giữ C rất chặt', 'Because F wraps the chain and grips C very firmly'), q('C–F là một trong những liên kết đơn bền nhất.', 'C–F is one of the strongest single bonds.'), true],
              [q('Vì lớp ấy luôn lạnh', 'Because the layer stays cold'), q('Chảo trên bếp thì lớp phủ nóng hay lạnh?', 'On a stove, is the coating hot or cold?')],
              [q('Vì nó dẫn điện tốt', 'Because it conducts electricity well'), q('Dẫn điện có liên quan tới độ dính không?', 'Does conducting matter for sticking?')]
            ],
            q('Bền cũng có mặt trái: để chảo rỗng trên lửa lớn, trên khoảng 260 °C lớp phủ bắt đầu hỏng và toả khí độc.', 'There is a catch: leave the pan empty on high heat and above about 260 °C the coating breaks down and gives off toxic fumes.'),
            { svg: figP3, alt: q('Trứng trên chảo chống dính, mạch –CF₂–.', 'An egg on a non-stick pan, a –CF₂– chain.') }),
          {
            id: 'c11ha-p4', type: 'numeric', kind: 'compute',
            prompt: q('Đun 10,9 g bromoethane (109 g/mol) với kiềm dư, rồi chuyển hết bromine thành AgBr (188 g/mol). Thu được bao nhiêu gam AgBr?', '10.9 g of bromoethane (109 g/mol) is heated with excess alkali and all its bromine is turned into AgBr (188 g/mol). How many grams of AgBr form?'),
            figure: { svg: figP4, alt: q('C₂H₅Br thành Br⁻ rồi thành kết tủa AgBr.', 'C₂H₅Br gives Br⁻, then solid AgBr.') },
            answer: 18.8, tolerance: 0.05, unit: q('g', 'g'),
            commonErrors: [
              { value: 10.9, feedback: q('Khối lượng không giữ nguyên, vì Ag nặng hơn nhóm C₂H₅ nhiều.', 'The mass does not stay the same: Ag is much heavier than C₂H₅.') },
              { value: 37.6, feedback: q('Mỗi phân tử có mấy nguyên tử Br?', 'How many Br atoms are in each molecule?') }
            ],
            wrongFeedback: q('Đổi sang mol trước. Mỗi mol chất cho mấy mol AgBr?', 'Change to moles first. How many moles of AgBr per mole?'),
            hint: q('10,9 g là bao nhiêu mol?', 'How many moles is 10.9 g?'),
            explain: q('10,9 : 109 = 0,1 mol, cho 0,1 mol AgBr, nặng 0,1 × 188 = 18,8 g. Cân kết tủa là cách đo lượng halogen trong một chất lạ.', '10.9 : 109 = 0.1 mol gives 0.1 mol of AgBr, or 0.1 × 188 = 18.8 g. Weighing the solid is a way to measure halogen in an unknown.')
          },
          {
            id: 'c11ha-p5', type: 'order', kind: 'predict',
            prompt: q('Một chất lỏng có thể chứa halogen gắn trên mạch carbon. Xếp các bước kiểm tra.', 'A liquid may have a halogen on its carbon chain. Put the test steps in order.'),
            figure: { svg: figP5, alt: q('Ống có kết tủa, cốc nước, ngọn lửa, giọt acid.', 'A tube with a solid, a beaker of water, a flame, a drop of acid.') },
            items: [
              { text: q('Đun nhẹ chất ấy với NaOH', 'Warm it with NaOH') },
              { text: q('Để nguội, lấy phần nước', 'Let it cool and take the water layer') },
              { text: q('Thêm HNO₃ cho hết kiềm', 'Add HNO₃ until no alkali is left') },
              { text: q('Nhỏ AgNO₃ và xem màu', 'Drip in AgNO₃ and look at the colour') }
            ],
            wrongFeedback: q('Ag⁺ gặp OH⁻ cũng ra chất rắn màu nâu. Vậy phải làm gì trước khi dùng Ag⁺?', 'Ag⁺ with OH⁻ also gives a brown solid. So what must come before Ag⁺?'),
            hint: q('Halogen phải rời mạch thì mới thử được.', 'The halogen must leave the chain before it can be tested.'),
            explain: q('Bỏ bước thêm HNO₃ là lỗi hay gặp: kết tủa nâu của bạc với kiềm che mất màu cần xem.', 'Skipping HNO₃ is a common slip: the brown solid from silver and alkali hides the colour you need.')
          },
          mc('c11ha-p6', 'compute',
            q('Một CFC có hai C, sáu chỗ còn lại đều là Cl hoặc F. Khối lượng mol là 171 g/mol. Công thức nào đúng? (C = 12, F = 19, Cl = 35,5)', 'A CFC has two C, and the other six places are all Cl or F. Its molar mass is 171 g/mol. Which formula fits? (C = 12, F = 19, Cl = 35.5)'),
            [
              [q('C₂Cl₂F₄', 'C₂Cl₂F₄'), q('24 + 71 + 76 = 171.', '24 + 71 + 76 = 171.'), true],
              [q('C₂ClF₅', 'C₂ClF₅'), q('Cộng thử: có thiếu 16,5 không?', 'Add it up: are you 16.5 short?')],
              [q('C₂Cl₃F₃', 'C₂Cl₃F₃'), q('Đổi một F thành Cl thì nặng thêm bao nhiêu?', 'How much does swapping one F for Cl add?')],
              [q('C₂Cl₄F₂', 'C₂Cl₄F₂'), q('Tính riêng phần Cl trước đi.', 'Work out the Cl part first.')]
            ],
            q('Mẹo: giả sử cả sáu chỗ là F, được 138. Còn thiếu 33, mà mỗi lần đổi F thành Cl thêm 16,5, nên có hai Cl.', 'Tip: suppose all six are F, making 138. You are 33 short, and each F-to-Cl swap adds 16.5, so there are two Cl.'),
            { svg: figP6, alt: q('Hai C và sáu chỗ chưa biết là Cl hay F.', 'Two C with six places, each Cl or F.') })
        ]
      },
      apply: {
        intro: q('Chiếc tủ lạnh cũ, con dao cắt bánh, một hiệp ước cả thế giới cùng kí.', 'An old fridge, a cake knife, and a treaty the whole world signed.'),
        questions: [
          mc('c11ha-a1', 'real-world',
            q('Nhà con bỏ chiếc tủ lạnh đã hơn ba mươi năm. Trong ống của nó có thể còn khí CFC. Nên làm gì?', 'Your family is throwing out a fridge over thirty years old. Its pipes may still hold CFC gas. What should you do?'),
            [
              [q('Nhờ nơi có máy hút gas thu hồi trước', 'Have a service recover the gas first'), q('Khí được giữ lại rồi tiêu huỷ, không bay lên trời.', 'The gas is captured and destroyed, not let into the sky.'), true],
              [q('Đập ống cho khí bay ra hết rồi mới bán', 'Break the pipe to let the gas out, then sell it'), q('Khí bay ra sẽ đi đâu trong vài chục năm tới?', 'Where will that gas go over the next decades?')],
              [q('Đốt cả tủ cho gọn', 'Burn the whole fridge'), q('Nhựa và mút xốp cháy sinh ra gì?', 'What does burning plastic and foam give off?')],
              [q('Đem chôn trong vườn', 'Bury it in the garden'), q('Ống gỉ thủng dưới đất thì khí có ở yên không?', 'When the pipe rusts through, will the gas stay put?')]
            ],
            q('Mút xốp trong vách tủ cũ cũng chứa CFC. Vì vậy tủ lạnh thuộc nhóm rác điện tử, phải bỏ đúng nơi.', 'The foam in old fridge walls holds CFCs too. That is why fridges count as electronic waste and need proper disposal.'),
            { svg: figA1, alt: q('Tủ lạnh cũ với đường ống và dấu hỏi.', 'An old fridge with its pipe and a question mark.') }),
          mc('c11ha-a2', 'connect',
            q('Một con dao cắt hết chiếc bánh này tới chiếc bánh khác mà không mòn đi. Nguyên tử Cl trên tầng ozone cũng vậy. Trong hoá học, vai trò ấy gọi là gì?', 'One knife cuts cake after cake and never wears down. A Cl atom in the ozone layer does the same. What is that role called in chemistry?'),
            [
              [q('Chất bị oxi hoá', 'The oxidised substance'), q('Chất ấy có còn như cũ sau phản ứng không?', 'Is that substance the same afterwards?')],
              [q('Dung môi', 'The solvent'), q('Dung môi hoà tan. Cl có hoà tan ozone không?', 'Solvents dissolve. Does Cl dissolve ozone?')],
              [q('Sản phẩm cuối cùng', 'The final product'), q('Sản phẩm sinh ra ở cuối. Cl có mặt từ lúc nào?', 'Products appear at the end. When is Cl there?')],
              [q('Chất xúc tác', 'A catalyst'), q('Tham gia, làm nhanh phản ứng, rồi trở lại như cũ.', 'It joins in, speeds things up, then returns unchanged.'), true]
            ],
            q('Một nguyên tử Cl có thể phá tới khoảng 100 nghìn phân tử ozone. Ví dụ này gãy ở chỗ: rốt cuộc Cl cũng bị giữ lại trong HCl và rơi theo mưa.', 'One Cl atom can destroy up to about 100 thousand ozone molecules. The picture breaks here: in the end Cl is locked up as HCl and rains out.'),
            { svg: figA2, alt: q('Một con dao và ba chiếc bánh, hai chiếc đã cắt.', 'A knife and three cakes, two already cut.') }),
          {
            id: 'c11ha-a3', type: 'open', kind: 'explain',
            prompt: q('Có bạn hỏi: “Lỗ thủng ozone ở tận Nam Cực, sao nước nào cũng phải bỏ CFC?” Con trả lời bạn thế nào?', 'Someone asks: “The ozone hole is all the way down in Antarctica, so why must every country give up CFCs?” What do you say?'),
            figure: { svg: figA3, alt: q('Trái Đất có một lớp ozone chung và nhiều người.', 'The Earth with one shared ozone layer, and many people.') },
            points: [
              q('CFC sống hàng chục năm, gió trộn đều khắp Trái Đất.', 'CFCs last for decades and winds mix them all round the Earth.'),
              q('Tầng ozone là của chung, chắn tia tử ngoại hại da, mắt, cây trồng.', 'The ozone layer is shared; it blocks ultraviolet that harms skin, eyes and crops.'),
              q('Một nước bỏ mà nước khác vẫn thải thì vẫn thủng.', 'If one stops while others go on, the hole remains.')
            ],
            model: q('CFC sống hàng chục năm nên gió trộn đều khắp Trái Đất, thải ở đâu cũng bay lên cùng một tầng. Tầng ozone là của chung, chắn tia tử ngoại hại da, mắt và cây trồng. Một nước bỏ mà nước khác vẫn thải thì vẫn thủng.', 'CFCs last for decades, so winds mix them all round the Earth, wherever they are released. The ozone layer is shared and blocks ultraviolet that harms skin, eyes and crops. If one country stops while others go on, the hole remains.'),
            explain: q('Nghị định thư Montreal là hiệp ước môi trường đầu tiên được mọi nước trên thế giới phê chuẩn. Nó cho thấy hợp tác có thể thành công.', 'The Montreal Protocol was the first environmental treaty ratified by every country. It shows that cooperation can work.')
          }
        ],
        mission: q('Cùng người lớn tìm nhãn sau tủ lạnh hoặc máy lạnh nhà con, đọc loại gas: R-600a, R-134a, R-32 hay R-22. Loại ấy có Cl không?', 'With an adult, find the label on the back of your fridge or air conditioner and read the gas type: R-600a, R-134a, R-32 or R-22. Does it contain Cl?')
      },
      review: {
        cards: [
          { id: 'c11ha-r1', front: q('Dẫn xuất halogen là gì?', 'What is a halogen derivative?'), back: q('Hydrocarbon có H được thay bằng F, Cl, Br hoặc I.', 'A hydrocarbon with H replaced by F, Cl, Br or I.') },
          { id: 'c11ha-r2', front: q('R–X đun với kiềm trong nước ra gì?', 'R–X heated with alkali in water gives what?'), back: q('Alcohol R–OH và ion X⁻.', 'The alcohol R–OH and the ion X⁻.') },
          { id: 'c11ha-r3', front: q('Còn trong ethanol nóng thì sao?', 'And in hot ethanol?'), back: q('Tách HX, chủ yếu ra alkene.', 'It loses HX and mostly gives an alkene.') },
          { id: 'c11ha-r4', front: q('Quy tắc Zaitsev nói gì?', 'What does Zaitsev’s rule say?'), back: q('H chủ yếu tách ra từ C bên cạnh có ít H hơn.', 'H mostly leaves the neighbouring C that has fewer H.') },
          { id: 'c11ha-r5', front: q('Vì sao CFC phá được tầng ozone?', 'Why can CFCs destroy ozone?'), back: q('Rất bền nên lên tới nơi, bị tia tử ngoại cắt, thả ra Cl.', 'They last long enough to get there, where ultraviolet frees their Cl.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
