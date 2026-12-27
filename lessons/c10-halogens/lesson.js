/* Lesson: c10-halogens — Nhóm halogen, hydrogen halide và muối halide (Hoá học 10, Chương 7, Bài 21–22). */
/* Kiến thức chuẩn của chương trình Hoá học 10; mọi số liệu, tên người, tình huống là giả sử, tự đặt. Không chép câu chữ hay bài tập của sách.
 * Không dùng câu sinh theo tham số (hình phải vẽ theo từng tình huống). Không dùng PhET. Hình vẽ từ số liệu, test đo lại từ SVG.
 * Video: tên và link lấy từ YouTube ngày 2026-12-27, chưa ai xem hết. */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card, M = KL.widgets['c10-halogens/swap-lab'].model, D = M.draw;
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
  function ring(x, y, r) { return '<circle class="shell" cx="' + x + '" cy="' + y + '" r="' + r + '" fill="none" stroke="#94a3b8" stroke-width="2.5"/>'; }
  /** Atom with n shells; seven outer electrons, one place left open on the right. */
  function shells(x, y, n, step, s) { var o = '', i, R = 16 + n * step; for (i = 1; i <= n; i++) o += ring(x, y, 16 + i * step); for (i = 1; i < 8; i++) o += '<circle class="e" cx="' + r1(x + R * Math.cos(Math.PI / 4 * i)) + '" cy="' + r1(y + R * Math.sin(Math.PI / 4 * i)) + '" r="5" fill="#2563eb"/>'; return dot(x, y, 16, '#fca5a5') + o + '<circle cx="' + (x + R) + '" cy="' + y + '" r="6" fill="#fff" stroke="' + RED + '" stroke-width="2.5"/>'; }
  function flag(x, y, c) { return tile(x, y, 70, 50, c); }

  var figHook = card(path('M40,34 h100 v84 h-100 z', INK, 3) + '<rect x="42" y="36" width="96" height="80" fill="#1d4ed8"/>' + go(156, 76, 236, 76, INK) + path('M254,34 h100 v84 h-100 z', INK, 3) + '<rect x="256" y="36" width="96" height="80" fill="#bfdbfe"/>' + lab(90, 146, 'đầu hè', 'early summer') + lab(304, 146, 'cuối hè', 'late summer'), 182);

  /* learning part 1: one family */
  var figSeven = card(shells(90, 78, 2, 20) + big(280, 72, 'F, Cl, Br, I', INK, 26) + lab(280, 108, 'thiếu một', 'one short', RED), 156);
  var figFour = card([['F₂', '#fef9c3', INK], ['Cl₂', '#d9f99d', INK], ['Br₂', '#b45309', '#fff'], ['I₂', '#3b0764', '#fff']].map(function (r, i) { return tile(14 + i * 95, 24, 86, 62, r[1]) + big(57 + i * 95, 65, r[0], r[2], 28); }).join('') + lab(104, 116, 'khí', 'gas') + lab(247, 116, 'lỏng', 'liquid') + lab(342, 116, 'rắn', 'solid'), 152);
  var figTrend = card(shells(84, 84, 2, 14) + shells(280, 84, 4, 13) + big(84, 162, 'F', INK, 28) + big(280, 188, 'Br', INK, 28) + go(168, 84, 142, 84, RED) + go(384, 84, 362, 84, '#fca5a5'), 202);

  /* learning part 2: what they do */
  var figSwap = card(big(70, 60, 'Cl₂', GREEN, 30) + big(120, 60, '+', INK) + big(176, 60, '2Br⁻', ORANGE, 30) + go(222, 52, 262, 52, INK) + big(330, 60, '2Cl⁻', GREEN, 30) + big(330, 104, '+ Br₂', ORANGE, 30) + path('M156,76 C140,112 96,112 78,78', BLUE, 4) + same(118, 132, '2e', BLUE, 24), 152);
  var figWater = card(big(56, 60, 'Cl₂', GREEN, 28) + big(100, 60, '+', INK) + big(148, 60, 'H₂O', BLUE, 28) + go(182, 50, 214, 50, INK) + big(256, 60, 'HCl', INK, 25) + big(300, 60, '+', INK, 24) + big(350, 60, 'HClO', RED, 24) + lab(300, 104, 'giết vi khuẩn', 'kills germs', RED), 142);
  var figHeat = card([['F₂', 'nổ cả trong tối', 'explodes in the dark', RED], ['Cl₂', 'cần ánh sáng', 'needs light', ORANGE], ['I₂', 'phải đun mãi', 'needs steady heat', BLUE]].map(function (r, i) { return big(66, 44 + i * 54, r[0] + ' + H₂', INK, 23) + lab(266, 40 + i * 54, r[1], r[2], r[3]); }).join(''), 188);

  /* learning part 3: hydrogen halides and halides */
  var figHX = card(dot(110, 74, 24, '#fff') + dot(160, 74, 34, '#86efac') + big(106, 83, 'H') + big(166, 83, 'X') + go(206, 74, 262, 74, INK) + dot(298, 74, 28, '#fff') + dot(362, 74, 32, '#86efac') + big(298, 82, 'H⁺', RED, 22) + big(362, 82, 'X⁻', INK, 24), 140);
  var figAg = card([['AgCl', '#ffffff'], ['AgBr', '#fef9c3'], ['AgI', '#facc15']].map(function (r, i) { return M.beaker(34 + i * 122, 20, 88, 90, '#eff6ff') + '<rect x="' + (37 + i * 122) + '" y="78" width="82" height="29" fill="' + r[1] + '" stroke="#64748b" stroke-width="2"/>' + big(78 + i * 122, 142, r[0], INK, 25); }).join(''), 160);

  /* questions */
  var figC1 = card(['F', 'Cl', 'Br', 'I', 'At'].map(function (k, i) { return tile(14 + i * 75, 36, 68, 66, i === 4 ? '#fef08a' : '#f0fdf4') + big(48 + i * 75, 78, k, i === 4 ? RED : INK, 28); }).join(''), 138);
  function jar(x, c, wet) { return tile(x, 24, 120, 104, '#ecfccb') + '<rect x="' + (x + 38) + '" y="48" width="44" height="60" fill="' + c + '" stroke="' + INK + '" stroke-width="2"/>' + (wet ? dot(x + 24, 62, 6, '#38bdf8') + dot(x + 98, 82, 6, '#38bdf8') + dot(x + 22, 98, 6, '#38bdf8') : ''); }
  var figC2 = card(jar(40, '#db2777') + jar(240, '#fdf2f8', true) + lab(100, 154, 'giấy khô', 'dry paper') + lab(300, 154, 'giấy ẩm', 'damp paper', BLUE), 190);
  var figP1 = card(tile(140, 30, 70, 110, '#e0f2fe') + tile(158, 10, 34, 22, '#94a3b8') + big(175, 94, 'HF', INK, 30) + big(290, 70, 'SiO₂', INK, 28) + lab(290, 104, 'thuỷ tinh', 'glass'), 152);
  var figP2 = card(M.beaker(40, 40, 96, 90, '#d97706') + big(88, 24 + 6, 'Br₂', INK, 24) + go(150, 90, 206, 90, INK) + M.beaker(222, 40, 140, 90, '#f1f5f9') + big(262, 104, 'Cl⁻', GREEN, 28) + big(324, 104, 'I⁻', '#6b21a8', 28), 146);
  var figP3 = card(tile(130, 24, 140, 92, '#e9d5ff') + big(200, 82, 'CaF₂', INK, 32) + lab(200, 146, 'quặng fluorite', 'fluorite ore'), 182);
  var figP4 = card(path('M40,40 V120 L360,146 V40', INK, 5) + '<path d="M42,56 V118 L358,143 V56 Z" fill="#7dd3fc"/>' + same(200, 106, '60 m³', INK, 30), 160);
  var figP5 = card([['HI', '298'], ['HF', '565'], ['HCl', '431'], ['HBr', '364']].map(function (r, i) { return tile(14 + i * 95, 26, 86, 88, '#fff') + big(57 + i * 95, 62, r[0], INK, 26) + big(57 + i * 95, 98, r[1], BLUE, 25); }).join(''), 140);
  var figP6 = card(big(60, 50, 'NaCl', INK, 26) + big(116, 50, '+', INK) + big(180, 50, 'AgNO₃', INK, 25) + go(238, 42, 280, 42, INK) + big(332, 50, 'AgCl', RED, 28) + big(60, 100, '?', RED, 30) + S.t(332, 96, '14,35 g', '14.35 g', { size: 25, weight: 800, fill: RED }), 138);
  var figA1 = card('<ellipse cx="170" cy="100" rx="120" ry="24" fill="#334155" stroke="' + INK + '" stroke-width="3"/>' + path('M288,96 L384,70', '#78350f', 12) + '<ellipse cx="160" cy="92" rx="56" ry="14" fill="#fff" stroke="' + INK + '" stroke-width="2"/>' + dot(160, 88, 14, '#fbbf24') + big(170, 40, 'F–C–F', INK, 26), 144);
  var figA2 = card(path('M60,150 L130,64 L176,114 L210,76 L262,150 Z', '#4d7c0f', 5) + '<path d="M262,150 q30,-16 60,0 q30,16 70,0 V166 H262 Z" fill="#38bdf8"/>' + lab(134, 24, 'ít iodine', 'little iodine', RED) + same(326, 124, 'I', '#6b21a8', 30), 176);
  var figA3 = card(shells(76, 88, 2, 14) + shells(206, 88, 3, 13) + big(76, 172, 'F', INK, 26) + big(206, 178, 'Cl', INK, 26) + big(330, 80, 'Br', INK, 30) + big(330, 124, 'I', INK, 30), 190);
  var figSummary = card(['F', 'Cl', 'Br', 'I'].map(function (k, i) { return tile(24 + i * 92, 24, 76, 60, ['#fef9c3', '#d9f99d', '#fdba74', '#d8b4fe'][i]) + big(62 + i * 92, 64, k, INK, 30); }).join('') + go(360, 106, 40, 106, RED) + lab(200, 134, 'giật electron khoẻ hơn', 'pulls electrons harder', RED), 170);

  function mc(id, kind, prompt, options, explain, figure) {   // options: [text, feedback, true for the right one]
    var o = { id: id, type: 'mcq', kind: kind, prompt: prompt, options: options.map(function (x) { var r = { text: x[0], feedback: x[1] }; if (x[2]) r.correct = true; return r; }), explain: explain };
    if (figure) o.figure = figure;
    return o;
  }

  KL.registerLesson({
    id: 'c10-halogens',
    version: 1,
    minutes: 40,
    summary: q('Con hiểu vì sao fluorine, chlorine, bromine, iodine giống nhau mà mạnh yếu khác nhau, và nhận ra ion halide bằng bạc.', 'See why fluorine, chlorine, bromine and iodine are alike yet differ in strength, and spot halide ions with silver.'),
    terms: [q('halogen', 'halogen'), q('tính oxi hoá', 'oxidising power'), q('hydrogen halide', 'hydrogen halide'), q('ion halide', 'halide ion')],
    videos: [
      { kind: 'video', lang: 'vi', source: 'Tech12h', verified: '2026-12-27', title: q('Nhóm halogen, Hoá học 10', 'The halogens, grade 10 chemistry (Vietnamese)'), url: 'https://www.youtube.com/watch?v=PwbEA5gNZgQ' },
      { kind: 'video', lang: 'en', source: 'Rugby School Chemistry', verified: '2026-12-27', title: q('Halogen đẩy nhau ra khỏi muối (tiếng Anh)', 'Displacement of Halogens'), url: 'https://www.youtube.com/watch?v=MC8kEpWMSkk' }
    ],
    steps: {
      hook: {
        scenario: q('Đầu hè, đồ bơi xanh đậm. Cuối hè, bơi đều mỗi tuần, nó bạc phếch, dù chẳng ai giặt bằng thuốc tẩy.', 'In early summer the swimsuit is deep blue. By late summer, after a swim each week, it is pale, though nobody used bleach.'),
        prompt: q('Màu của nó đi đâu mất?', 'Where did the colour go?'),
        figure: { svg: figHook, alt: q('Tấm vải xanh đậm đầu hè, xanh nhạt cuối hè.', 'Deep blue cloth in early summer, pale blue in late summer.') },
        options: [
          { text: q('Màu tan hết vào nước hồ', 'The dye all dissolved in the pool') },
          { text: q('Chất khử trùng giật electron của phẩm màu', 'The pool cleaner takes electrons from the dye') },
          { text: q('Nước lạnh làm màu co lại', 'Cold water shrinks the colour') }
        ],
        answer: 1,
        reveal: q('Nước hồ bơi có một ít hợp chất của chlorine. Nó giật electron của vi khuẩn để khử trùng, và cũng giật luôn của phẩm màu, thế là màu hỏng. Chlorine có ba người anh em: fluorine, bromine, iodine. Cả bốn đều thèm electron, chỉ khác là thèm nhiều hay ít.', 'Pool water holds a little of a chlorine compound. It takes electrons from germs, which kills them, and from the dye too, which ruins the colour. Chlorine has three relatives: fluorine, bromine and iodine. All four crave electrons; they differ only in how much.')
      },
      explore: {
        intro: q('Con đoán trước, kết quả hiện sau. Mỗi câu chỉ tính lần đoán đầu.', 'Guess first, then see the result. Only the first guess of each case counts.'),
        widget: 'c10-halogens/swap-lab',
        tasks: [
          { id: 'c10ha-t1', auto: true, text: q('Mở Ai đuổi được ai? Đoán đúng ngay lần đầu ở 4 câu.', 'Open Who pushes out whom? Get 4 cases right on the first guess.') },
          { id: 'c10ha-t2', auto: true, text: q('Mở Thám tử bạc. Đoán đúng ngay lần đầu ở 4 câu.', 'Open Silver detective. Get 4 cases right on the first guess.') },
          { id: 'c10ha-t3', auto: false, text: q('Tự trả lời rồi đánh dấu: trong nhà con có những thứ nào chứa halogen?', 'Answer for yourself, then tick: which things in your home contain a halogen?') }
        ]
      },
      why: {
        blocks: [
          {
            type: 'chain',
            title: q('Bốn anh em nhóm VIIA', 'Four relatives in group VIIA'),
            items: [
              { svg: figSeven, alt: q('Lớp ngoài có bảy electron, còn một chỗ trống.', 'The outer shell has seven electrons and one empty place.'), text: q('Nguyên tử **halogen** nào cũng có 7 electron ngoài cùng, thiếu đúng một để đủ 8. Vì vậy chúng rất hay lấy electron.', 'Every **halogen** atom has 7 outer electrons, just one short of 8. So they readily take electrons.') },
              { svg: figFour, alt: q('F₂ và Cl₂ là khí, Br₂ lỏng nâu đỏ, I₂ rắn tím đen.', 'F₂ and Cl₂ are gases, Br₂ a red-brown liquid, I₂ a dark violet solid.'), text: q('Đi xuống nhóm, phân tử lớn dần và hút nhau mạnh hơn: từ khí sang lỏng rồi rắn, màu cũng đậm dần.', 'Down the group molecules get bigger and cling harder: from gas to liquid to solid, and the colour deepens.') },
              { svg: figTrend, alt: q('Nguyên tử F nhỏ hút electron mạnh, nguyên tử Br lớn hút yếu hơn.', 'A small F atom pulls an electron hard; a large Br atom pulls less.'), text: q('Cũng đi xuống, nguyên tử to dần nên hạt nhân ở xa chỗ trống hơn. **Tính oxi hoá** giảm từ F₂ tới I₂.', 'Also down the group, atoms grow, so the nucleus is farther from the empty place. **Oxidising power** falls from F₂ to I₂.') }
            ]
          },
          { type: 'check', question: mc('c10ha-c1', 'predict',
            q('Astatine (At) đứng ngay dưới iodine và cực hiếm. Theo xu hướng của nhóm, đơn chất astatine thế nào?', 'Astatine (At) sits just below iodine and is extremely rare. Going by the trend, what is the element like?'),
            [
              [q('Chất khí, giật electron khoẻ nhất nhóm', 'A gas, the strongest taker in the group'), q('Đó là đầu nào của nhóm, trên cùng hay dưới cùng?', 'Which end of the group is that, top or bottom?')],
              [q('Chất rắn, giật electron yếu hơn iodine', 'A solid, a weaker taker than iodine'), q('Nguyên tử to hơn nữa: phân tử hút nhau mạnh hơn, hạt nhân lại xa hơn.', 'An even bigger atom: its molecules cling harder and its nucleus is farther away.'), true],
              [q('Chất lỏng, y hệt bromine', 'A liquid, just like bromine'), q('Iodine đã ở thể rắn. Đi xuống nữa thì có quay lại lỏng không?', 'Iodine is already solid. Would going lower turn back to liquid?')],
              [q('Khí hiếm, không phản ứng', 'A noble gas that never reacts'), q('Khí hiếm có mấy electron ngoài cùng? Còn nhóm này?', 'How many outer electrons has a noble gas? And this group?')]
            ],
            q('Astatine phóng xạ và phân rã rất nhanh, nên các nhà khoa học chủ yếu cũng phải đoán bằng xu hướng.', 'Astatine is radioactive and decays very fast, so scientists too rely mostly on the trend.'),
            { svg: figC1, alt: q('Dãy F, Cl, Br, I, At; ô At tô vàng.', 'The row F, Cl, Br, I, At, with At in yellow.') }) },
          {
            type: 'chain',
            title: q('Chúng làm được gì?', 'What can they do?'),
            items: [
              { svg: figSwap, alt: q('Cl₂ lấy 2 electron của 2Br⁻, tạo 2Cl⁻ và Br₂.', 'Cl₂ takes 2 electrons from 2Br⁻, giving 2Cl⁻ and Br₂.'), text: q('Halogen mạnh **đuổi** halogen yếu ra khỏi muối: Cl₂ lấy electron của Br⁻, và Br₂ hiện ra.', 'A strong halogen **pushes** a weaker one out of its salt: Cl₂ takes electrons from Br⁻ and Br₂ appears.') },
              { svg: figWater, alt: q('Cl₂ + H₂O tạo HCl và HClO.', 'Cl₂ + H₂O gives HCl and HClO.'), text: q('Gặp nước, một phần Cl₂ biến thành HCl và **HClO**. Chính HClO oxi hoá mạnh, giết vi khuẩn.', 'In water, some Cl₂ turns into HCl and **HClO**. It is HClO that oxidises strongly and kills germs.') },
              { svg: figHeat, alt: q('F₂ nổ cả trong tối, Cl₂ cần ánh sáng, I₂ phải đun mãi.', 'F₂ explodes in the dark, Cl₂ needs light, I₂ needs steady heat.'), text: q('Gặp H₂, thứ tự mạnh yếu lộ rõ: fluorine nổ ngay cả trong tối, còn iodine phải đun mãi mà vẫn không hết.', 'With H₂ the order shows clearly: fluorine explodes even in the dark, while iodine needs steady heat and never quite finishes.') }
            ]
          },
          { type: 'check', question: mc('c10ha-c2', 'explain',
            q('Thầy cô thả hai mẩu giấy màu vào hai bình khí chlorine. Giấy ẩm mất màu, giấy khô vẫn còn màu. Vì sao?', 'A teacher drops coloured paper into two jars of chlorine gas. The damp paper loses its colour; the dry paper keeps it. Why?'),
            [
              [q('Vì nước tự nó rửa trôi màu trên giấy', 'Because water by itself washes the colour off'), q('Nhúng giấy ấy vào cốc nước thường, màu có biến mất không?', 'Dip that paper in plain water. Does the colour vanish?')],
              [q('Vì giấy khô dày hơn giấy ẩm', 'Because dry paper is thicker than damp paper'), q('Hai mẩu cắt từ cùng một tờ mà.', 'Both came from the same sheet.')],
              [q('Vì chỉ giấy ẩm mới tạo ra được HClO', 'Because just the damp one can form HClO'), q('Không có nước thì Cl₂ không thành HClO, chất làm hỏng phẩm màu.', 'With no water, Cl₂ cannot become HClO, which ruins the dye.'), true],
              [q('Vì khí chlorine không vào được bình có giấy khô', 'Because chlorine cannot get into the jar with dry paper'), q('Cả hai bình đều đã chứa đầy khí ấy.', 'Both jars were already full of it.')]
            ],
            q('Khí chlorine rất độc. Thí nghiệm này chỉ thầy cô làm trong tủ hút.', 'Chlorine gas is very poisonous. Only a teacher does this, in a fume cupboard.'),
            { svg: figC2, alt: q('Bình có giấy khô vẫn hồng; bình có giấy ẩm đã trắng.', 'The jar with dry paper is still pink; the one with damp paper is white.') }) },
          {
            type: 'chain',
            title: q('HX và muối của chúng', 'HX and their salts'),
            items: [
              { svg: figHX, alt: q('Phân tử H–X tách thành H⁺ và X⁻.', 'An H–X molecule splits into H⁺ and X⁻.'), text: q('HX tan trong nước thành acid khi nhả H⁺. Liên kết H–X càng lỏng lẻo thì nhả càng dễ, acid càng mạnh.', 'HX dissolves to make an acid by letting go of H⁺. The looser the H–X bond, the stronger the acid.') },
              { svg: figAg, alt: q('AgCl trắng, AgBr vàng nhạt, AgI vàng đậm.', 'AgCl is white, AgBr pale yellow, AgI deep yellow.'), text: q('Muốn biết trong nước có ion nào, nhỏ **AgNO₃**: AgCl trắng, AgBr vàng nhạt, AgI vàng đậm, còn AgF tan.', 'To find which ion is in water, add **AgNO₃**: AgCl is white, AgBr pale yellow, AgI deep yellow, while AgF dissolves.') }
            ]
          },
          { type: 'callout', kind: 'warning', text: q('Không bao giờ trộn nước tẩy có chlorine với acid hay chất tẩy khác. Khí Cl₂ sinh ra làm hại phổi.', 'Never mix chlorine bleach with acids or other cleaners. The Cl₂ gas it makes harms the lungs.') }
        ]
      },
      summary: {
        figure: { svg: figSummary, alt: q('F, Cl, Br, I và mũi tên chỉ về phía F: giật electron khoẻ hơn.', 'F, Cl, Br, I with an arrow towards F: pulls electrons harder.') },
        keyPoints: [
          { svg: figSeven, alt: q('Bảy electron ngoài cùng.', 'Seven outer electrons.'), text: q('Halogen có 7 electron ngoài, rất thèm một.', 'Halogens have 7 outer electrons and crave one.') },
          { svg: figSwap, alt: q('Cl₂ đuổi Br₂.', 'Cl₂ pushes out Br₂.'), text: q('Halogen trên đuổi halogen dưới khỏi muối.', 'A higher halogen pushes a lower one out.') },
          { svg: figAg, alt: q('Màu của ba muối bạc.', 'Colours of three silver salts.'), text: q('AgNO₃ nhận ra Cl⁻, Br⁻, I⁻ bằng màu.', 'AgNO₃ tells Cl⁻, Br⁻ and I⁻ by colour.') }
        ],
        links: [
          { lesson: 'c10-redox', note: q('Halogen là những chất oxi hoá điển hình.', 'Halogens are typical oxidising agents.') },
          { lesson: 'c10-trends', note: q('Xu hướng độ âm điện trong nhóm hiện ra thành phản ứng thật.', 'The electronegativity trend shows up as real reactions.') },
          { lesson: 'c10-intermolecular', note: q('Lực van der Waals giải thích vì sao iodine ở thể rắn.', 'Van der Waals forces explain why iodine is a solid.') }
        ]
      },
      practice: {
        questions: [
          mc('c10ha-p1', 'find-error',
            q('Long nói: “HF là acid yếu, nên đựng trong chai thuỷ tinh và cầm tay không cũng được.” Long sai ở đâu?', 'Long says: “HF is a weak acid, so a glass bottle and bare hands are fine.” What is wrong?'),
            [
              [q('HF là acid mạnh nhất trong bốn chất', 'HF is the strongest of the four acids'), q('Liên kết H–F bền hay lỏng lẻo?', 'Is the H–F bond strong or loose?')],
              [q('HF không phải là acid mà là một loại muối', 'HF is not an acid at all but a kind of salt'), q('Nó có nhả ra H⁺ khi tan trong nước không?', 'Does it let go of H⁺ in water?')],
              [q('Acid yếu thì cứ phải giữ lạnh', 'A weak acid must be kept cold'), q('Vấn đề là nhiệt độ, hay là HF làm gì với cái chai?', 'Is it about temperature, or about what HF does to the bottle?')],
              [q('HF ăn mòn thuỷ tinh và rất độc', 'HF eats glass and is very poisonous'), q('“Yếu” chỉ nói về việc nhả H⁺, không nói về độ nguy hiểm.', '“Weak” is just about letting go of H⁺, not about danger.'), true]
            ],
            q('Người ta đựng HF trong bình nhựa, và dùng nó để khắc hoa văn lên thuỷ tinh.', 'HF is kept in plastic and is used to etch patterns on glass.'),
            { svg: figP1, alt: q('Chai ghi HF, bên cạnh ghi SiO₂, thuỷ tinh.', 'A bottle marked HF; beside it SiO₂, glass.') }),
          mc('c10ha-p2', 'what-if',
            q('Nhỏ vài giọt nước bromine vào cốc chứa cả ion Cl⁻ lẫn ion I⁻. Điều gì xảy ra?', 'Add a few drops of bromine water to a beaker holding both Cl⁻ and I⁻ ions. What happens?'),
            [
              [q('Cả Cl₂ và I₂ cùng được giải phóng ra khỏi dung dịch', 'Both Cl₂ and I₂ are set free from the solution'), q('Bromine có khoẻ hơn chlorine không?', 'Is bromine stronger than chlorine?')],
              [q('Chỉ có Cl₂ thoát ra', 'Just Cl₂ comes off'), q('Bromine đứng trên hay dưới chlorine trong nhóm?', 'Is bromine above or below chlorine in the group?')],
              [q('Chỉ I⁻ bị biến thành I₂', 'Just the I⁻ turns into I₂'), q('Bromine nằm giữa: thắng iodine, thua chlorine.', 'Bromine is in the middle: it beats iodine and loses to chlorine.'), true],
              [q('Không ion nào thay đổi', 'Neither ion changes'), q('So bromine với từng ion một xem.', 'Compare bromine with each ion in turn.')]
            ],
            q('Nhà máy lấy iodine từ nước mặn cũng dựa vào kiểu phản ứng này.', 'Factories that draw iodine from salty water use this kind of reaction.'),
            { svg: figP2, alt: q('Cốc Br₂ rót vào cốc có Cl⁻ và I⁻.', 'A beaker of Br₂ poured into one with Cl⁻ and I⁻.') }),
          mc('c10ha-p3', 'explain',
            q('Trong vỏ Trái Đất có nhiều fluorine, nhưng chỉ ở dạng hợp chất như CaF₂. Vì sao không ai tìm thấy những mỏ khí F₂?', 'The Earth’s crust holds a lot of fluorine, but in compounds such as CaF₂. Why does nobody find pockets of F₂ gas?'),
            [
              [q('Vì F₂ nhẹ nên đã bay hết vào vũ trụ', 'Because F₂ is light and has all flown into space'), q('F₂ nặng 38, không khí chỉ khoảng 29. Nó có nhẹ không?', 'F₂ weighs 38 and air about 29. Is it light?')],
              [q('Vì nó giật electron của gần như mọi chất nó gặp', 'Because it takes electrons from almost anything it meets'), q('Nguyên tử nhỏ nhất nhóm, giật electron khoẻ nhất mọi nguyên tố.', 'The smallest atom in the group, and the strongest taker of all.'), true],
              [q('Vì con người đã dùng hết', 'Because people have used it all up'), q('Trước khi có con người thì sao?', 'What about before there were people?')],
              [q('Vì fluorine chỉ được tạo ra trong phòng thí nghiệm', 'Because fluorine as an element is only ever made in a lab'), q('Đề nói vỏ Trái Đất có nhiều nguyên tố này mà.', 'The question says the crust holds plenty of this element.')]
            ],
            q('Mãi tới năm 1886 người ta mới tách được F₂, bằng dòng điện.', 'It was not until 1886 that F₂ was finally set free, using an electric current.'),
            { svg: figP3, alt: q('Khối quặng fluorite CaF₂ màu tím.', 'A purple block of fluorite, CaF₂.') }),
          {
            id: 'c10ha-p4', type: 'numeric', kind: 'compute',
            prompt: q('Một hồ bơi chứa 60 m³ nước. Muốn khử trùng, mỗi lít cần 1,5 mg chlorine. Cần tất cả bao nhiêu gam chlorine?', 'A pool holds 60 m³ of water. To clean it, each litre needs 1.5 mg of chlorine. How many grams of chlorine are needed in all?'),
            figure: { svg: figP4, alt: q('Hồ bơi ghi 60 m³.', 'A pool marked 60 m³.') },
            answer: 90, tolerance: 0, unit: q('gam', 'grams'),
            commonErrors: [
              { value: 90000, feedback: q('Đó là số miligam. Đổi ra gam nữa nhé.', 'That is in milligrams. Change it to grams.') },
              { value: 0.09, feedback: q('Một mét khối có bao nhiêu lít?', 'How many litres are in one cubic metre?') }
            ],
            wrongFeedback: q('Đổi mét khối ra lít, nhân với lượng cho mỗi lít, rồi đổi miligam ra gam.', 'Change cubic metres to litres, multiply by the amount per litre, then change milligrams to grams.'),
            hint: q('1 m³ là 1\u00a0000 lít, và 1 g là 1\u00a0000 mg.', '1 m³ is 1,000 litres, and 1 g is 1,000 mg.'),
            explain: q('60 × 1\u00a0000 × 1,5 = 90\u00a0000 mg = 90 g. Chỉ một nắm nhỏ cho cả hồ.', '60 × 1,000 × 1.5 = 90,000 mg = 90 g. Just a small handful for the whole pool.')
          },
          {
            id: 'c10ha-p5', type: 'order', kind: 'predict',
            prompt: q('Hình ghi năng lượng để bẻ liên kết (kJ mỗi mol). Xếp bốn acid theo độ mạnh, từ yếu tới mạnh.', 'The picture gives the energy to break each bond (kJ per mole). Order the four acids by strength, weakest first.'),
            figure: { svg: figP5, alt: q('HI 298, HF 565, HCl 431, HBr 364.', 'HI 298, HF 565, HCl 431, HBr 364.') },
            items: [
              { text: q('HF', 'HF') },
              { text: q('HCl', 'HCl') },
              { text: q('HBr', 'HBr') },
              { text: q('HI', 'HI') }
            ],
            wrongFeedback: q('Acid mạnh là acid dễ nhả H⁺. Liên kết nào khó bẻ nhất?', 'A strong acid lets go of H⁺ easily. Which bond is hardest to break?'),
            hint: q('Số càng lớn thì H càng bị giữ chặt.', 'The bigger the number, the tighter H is held.'),
            explain: q('HF giữ H rất chặt nên yếu nhất. Ba acid kia đều mạnh, trong đó HI mạnh nhất.', 'HF holds H very tightly, so it is the weakest. The other three are all strong, HI most of all.')
          },
          mc('c10ha-p6', 'compute',
            q('Nhỏ dư AgNO₃ vào một mẫu nước mặn thì thu được 14,35 g AgCl. Mẫu nước có bao nhiêu gam NaCl? (AgCl = 143,5; NaCl = 58,5)', 'Excess AgNO₃ added to a sample of salty water gives 14.35 g of AgCl. How many grams of NaCl were in it? (AgCl = 143.5; NaCl = 58.5)'),
            [
              [q('5,85 g', '5.85 g'), q('0,1 mol AgCl đến từ 0,1 mol NaCl.', '0.1 mol of AgCl comes from 0.1 mol of NaCl.'), true],
              [q('14,35 g', '14.35 g'), q('Số mol bằng nhau, còn khối lượng có bằng nhau không?', 'The moles are equal. Are the masses equal?')],
              [q('58,5 g', '58.5 g'), q('Đó là khối lượng của 1 mol. Ở đây có mấy mol?', 'That is the mass of 1 mole. How many moles are there here?')],
              [q('3,55 g', '3.55 g'), q('Con mới tính riêng chlorine, còn sodium nữa.', 'You counted just the chlorine. There is sodium too.')]
            ],
            q('Cách này được dùng để đo độ mặn của nước giếng và nước sông khi bị nước biển xâm nhập.', 'This is how the saltiness of wells and rivers is measured when sea water creeps in.'),
            { svg: figP6, alt: q('NaCl + AgNO₃ tạo AgCl 14,35 g, khối lượng NaCl chưa biết.', 'NaCl + AgNO₃ gives 14.35 g of AgCl; the mass of NaCl is unknown.') })
        ]
      },
      apply: {
        intro: q('Chảo chống dính, muối iodine, nước hồ bơi: anh em nhà halogen ở quanh con nhiều hơn con tưởng.', 'Non-stick pans, iodised salt, pool water: the halogen family is around you more than you think.'),
        questions: [
          mc('c10ha-a1', 'real-world',
            q('Lớp chống dính trên chảo gồm những chuỗi carbon phủ kín nguyên tử fluorine. Trứng chiên trượt đi, không bám. Vì sao?', 'The non-stick coat on a pan is made of carbon chains fully covered with fluorine atoms. A fried egg slides right off. Why?'),
            [
              [q('Fluorine giữ electron rất chặt, hầu như không hút chất khác', 'Fluorine holds its electrons tight and hardly attracts anything'), q('Bề mặt ấy không tạo liên kết với trứng, cũng hút trứng rất yếu.', 'The surface forms no bonds with the egg and barely pulls on it.'), true],
              [q('Fluorine là chất lỏng nên làm trơn mặt chảo như một lớp dầu', 'Fluorine is a liquid, so it greases the pan just like a layer of oil'), q('Lớp phủ ấy là chất rắn. Lau chảo có thấy ướt không?', 'The coat is a solid. Does the pan feel wet when you wipe it?')],
              [q('Fluorine làm trứng chín nhanh hơn', 'Fluorine cooks the egg faster'), q('Chín nhanh thì có bớt dính không?', 'Would cooking faster make it stick less?')],
              [q('Fluorine đẩy trứng bằng điện', 'Fluorine pushes the egg away with electricity'), q('Quả trứng có mang điện không?', 'Does an egg carry a charge?')]
            ],
            q('Đừng đun chảo không trên lửa lớn: quá nóng, lớp phủ sẽ hỏng và toả khói độc.', 'Do not heat an empty pan on a high flame: too hot, and the coat breaks down into harmful fumes.'),
            { svg: figA1, alt: q('Chảo có trứng ốp la, phía trên ghi F–C–F.', 'A pan with a fried egg and F–C–F above it.') }),
          mc('c10ha-a2', 'connect',
            q('Trước đây, nhiều người ở vùng núi xa biển bị bướu cổ. Từ khi dùng muối trộn iodine thì ít hẳn. Vì sao iodine giúp được?', 'In the past many people in mountains far from the sea had swollen necks (goitre). With iodised salt there are far fewer. How does iodine help?'),
            [
              [q('Iodine giết vi khuẩn gây bướu ở cổ', 'Iodine kills the germs that cause the swelling'), q('Bướu cổ loại này có lây từ người sang người không?', 'Does this kind of goitre spread from person to person?')],
              [q('Muối iodine mặn hơn nên người ta ăn ít muối đi hẳn', 'Iodised salt is saltier, so people eat a lot less of it'), q('Người ở biển ăn mặn mà đâu có bị bướu.', 'People by the sea eat salty food and do not get it.')],
              [q('Iodine làm da cổ săn lại', 'Iodine tightens the skin of the neck'), q('Chỗ sưng nằm ở da hay ở một tuyến bên trong?', 'Is the swelling in the skin or in a gland inside?')],
              [q('Tuyến giáp cần iodine để tạo hormone', 'The thyroid gland needs it to make its hormone'), q('Thiếu iodine, tuyến giáp cố làm việc nhiều hơn nên phình to.', 'Short of iodine, the gland works harder and swells.'), true]
            ],
            q('Cá biển, rong biển cũng giàu iodine. Ăn vừa đủ là được, không cần uống thêm.', 'Sea fish and seaweed are rich in iodine too. A normal amount in food is enough; no pills needed.'),
            { svg: figA2, alt: q('Vùng núi thiếu iodine, biển có iodine.', 'Mountains short of iodine; the sea has iodine.') }),
          {
            id: 'c10ha-a3', type: 'open', kind: 'explain',
            prompt: q('Hạt nhân iodine có nhiều proton hơn fluorine rất nhiều, vậy mà iodine giật electron yếu hơn. Vì sao, và nhờ đó iodine dùng được để bôi vết thương?', 'An iodine nucleus has far more protons than fluorine, yet iodine pulls electrons more weakly. Why, and how does that let us put iodine on a cut?'),
            figure: { svg: figA3, alt: q('Fluorine có hai lớp electron, chlorine có ba, bromine và iodine còn nhiều hơn.', 'Fluorine has two electron shells, chlorine three, bromine and iodine more still.') },
            points: [
              q('Iodine có nhiều lớp electron hơn nên chỗ trống ở xa hạt nhân.', 'Iodine has more shells, so its empty place is far from the nucleus.'),
              q('Các lớp bên trong che bớt sức hút của hạt nhân.', 'The inner shells screen the pull of the nucleus.'),
              q('Nhờ yếu hơn, iodine diệt vi khuẩn mà ít làm hại da.', 'Being weaker, iodine kills germs yet harms skin little.')
            ],
            model: q('Iodine có nhiều lớp electron, nên chỗ trống ngoài cùng ở xa hạt nhân và bị các lớp trong che bớt. Sức hút vì thế yếu đi. Iodine vẫn đủ sức oxi hoá vi khuẩn, nhưng êm hơn chlorine nhiều nên dùng được trên da.', 'Iodine has many electron shells, so its outer empty place is far from the nucleus and screened by the inner shells. That weakens the pull. Iodine can still oxidise germs but is far gentler than chlorine, so it can be used on skin.'),
            explain: q('Khoảng cách và lớp che quan trọng hơn số proton, đúng như con đã thấy ở bài xu hướng.', 'Distance and screening matter more than the number of protons, just as you saw in the lesson on trends.')
          }
        ],
        mission: q('Nhờ người lớn nhỏ một giọt thuốc sát trùng iodine lên cơm, lát khoai và lát táo. Chỗ nào có tinh bột sẽ hoá xanh đen. Xong bỏ đi, không ăn.', 'Ask an adult to put one drop of iodine antiseptic on rice, potato and apple. Where there is starch it turns blue-black. Throw it away after; do not eat it.')
      },
      review: {
        cards: [
          { id: 'c10ha-r1', front: q('Vì sao halogen hay lấy electron?', 'Why do halogens readily take electrons?'), back: q('Có 7 electron ngoài cùng, chỉ thiếu một để đủ 8.', 'They have 7 outer electrons, just one short of 8.') },
          { id: 'c10ha-r2', front: q('Tính oxi hoá đổi thế nào từ F₂ tới I₂?', 'How does oxidising power change from F₂ to I₂?'), back: q('Giảm dần, vì nguyên tử to dần.', 'It falls, because the atoms get bigger.') },
          { id: 'c10ha-r3', front: q('Cl₂ gặp dung dịch NaBr thì sao?', 'What does Cl₂ do in NaBr solution?'), back: q('Đuổi bromine ra: Cl₂ + 2NaBr → 2NaCl + Br₂.', 'It pushes bromine out: Cl₂ + 2NaBr → 2NaCl + Br₂.') },
          { id: 'c10ha-r4', front: q('AgNO₃ cho màu gì với Cl⁻, Br⁻, I⁻?', 'What colours does AgNO₃ give with Cl⁻, Br⁻ and I⁻?'), back: q('Trắng, vàng nhạt, vàng đậm.', 'White, pale yellow, deep yellow.') },
          { id: 'c10ha-r5', front: q('Vì sao không đựng HF trong chai thuỷ tinh?', 'Why is HF not kept in glass?'), back: q('HF ăn mòn SiO₂ trong thuỷ tinh.', 'HF eats away the SiO₂ in glass.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
