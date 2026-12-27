/* Lesson: c10-enthalpy — Biến thiên enthalpy của phản ứng (Hoá học 10, Chương 5, Bài 17). */
/* Kiến thức chuẩn của chương trình Hoá học 10; mọi số liệu, tên người, tình huống là giả sử, tự đặt. Không chép câu chữ hay bài tập của sách.
 * Không dùng câu sinh theo tham số (hình phải vẽ theo từng tình huống). Không dùng PhET. Hình vẽ từ số liệu, test đo lại từ SVG.
 * Video: tên và link lấy từ YouTube ngày 2026-12-27, chưa ai xem hết. */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card, M = KL.widgets['c10-enthalpy/heat-lab'].model, D = M.draw;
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
  function level(x1, x2, y, c) { return path('M' + x1 + ',' + y + ' H' + x2, c || INK, 6); }
  function flame(x, y, k) { return path('M' + x + ',' + y + ' q' + (-26 * k) + ',' + (-22 * k) + ' 0,' + (-62 * k) + ' q' + (26 * k) + ',' + (40 * k) + ' 0,' + (62 * k) + ' z', '#ea580c', 5) + dot(x, y - 14 * k, 7 * k, '#fde047'); }
  function pair(x, y, a, b, c, gap) { return (gap ? '' : path('M' + (x - 10) + ',' + y + ' H' + (x + 10), INK, 7)) + dot(x - 32 - (gap || 0), y, 24, c) + dot(x + 32 + (gap || 0), y, 24, c) + big(x - 32 - (gap || 0), y + 8, a, INK, 22) + big(x + 32 + (gap || 0), y + 8, b, INK, 22); }
  /** Energy diagram: start level y1, end level y2, optional hump. */
  function diagram(y1, y2, hump) {
    var up = y2 < y1, c = up ? BLUE : RED;
    return go(30, 164, 30, 16, INK) + level(56, 140, y1) + level(230, 314, y2, c) + (hump ? path('M140,' + y1 + ' C165,' + y1 + ' 165,' + hump + ' 185,' + hump + ' C205,' + hump + ' 205,' + y2 + ' 230,' + y2, ORANGE, 4) : path('M140,' + y1 + ' H270', GREY, 2)) + go(270, y1 + (up ? -4 : 4), 270, y2 + (up ? 6 : -6), c);
  }

  var figHook = card(tile(40, 40, 120, 76, '#fecaca') + tile(240, 40, 120, 76, '#bfdbfe') + big(100, 88, '55 °C', RED, 28) + big(300, 88, '3 °C', BLUE, 28) + lab(100, 146, 'túi nóng', 'hot pack', RED) + lab(300, 146, 'túi lạnh', 'cold pack', BLUE), 182);

  /* learning part 1: heat out, heat in */
  var figExo = card(diagram(46, 116) + lab(98, 78, 'chất đầu', 'reactants') + lab(334, 82, 'toả ra', 'given out', RED) + lab(272, 148, 'sản phẩm', 'products'), 184);
  var figEndo = card(diagram(142, 72) + lab(98, 98, 'chất đầu', 'reactants') + lab(334, 108, 'lấy vào', 'taken in', BLUE) + lab(272, 30, 'sản phẩm', 'products'), 184);
  var figSign = card(tile(24, 28, 166, 66, '#fee2e2') + tile(210, 28, 166, 66, '#dbeafe') + big(107, 72, 'ΔH < 0', RED, 30) + big(293, 72, 'ΔH > 0', BLUE, 30) + lab(107, 128, 'toả nhiệt', 'exothermic', RED) + lab(293, 128, 'thu nhiệt', 'endothermic', BLUE), 164);

  /* learning part 2: breaking and making */
  var figBreak = card(pair(96, 60, 'H', 'H', '#fff') + go(160, 60, 222, 60, RED) + pair(310, 60, 'H', 'H', '#fff', 22) + lab(190, 118, 'tốn năng lượng', 'costs energy', RED), 154);
  var figMake = card(pair(96, 60, 'H', 'Cl', '#d9f99d', 22) + go(178, 60, 236, 60, BLUE) + pair(310, 60, 'H', 'Cl', '#d9f99d') + lab(200, 118, 'trả năng lượng', 'gives energy', BLUE), 154);
  var figSum = card('<rect x="50" y="60" width="90" height="70" fill="#fca5a5"/><rect x="170" y="24" width="90" height="106" fill="#93c5fd"/>' + path('M30,130 H280', INK, 4) + lab(95, 156, 'bẻ', 'break', RED) + lab(215, 156, 'tạo', 'make', BLUE) + path('M300,24 h16 M300,60 h16 M308,24 V60', RED, 4) + big(352, 50, 'ΔH', RED, 28), 192);

  /* learning part 3: amounts */
  var figMol = card(flame(80, 110, 1) + flame(240, 110, 1) + flame(300, 110, 1) + lab(80, 140, 'một phần', 'one portion') + lab(270, 140, 'gấp đôi', 'double', RED) + path('M160,20 V150', GREY, 3), 176);
  var figForm = card(big(70, 60, 'C', INK, 30) + big(110, 60, '+', INK, 28) + big(160, 60, 'O₂', INK, 30) + go(196, 50, 250, 50, INK) + big(310, 60, 'CO₂', INK, 30) + big(70, 108, '0', GREEN, 28) + big(160, 108, '0', GREEN, 28) + big(310, 108, '−394', RED, 28), 134);

  /* questions */
  var figC1 = card(tile(120, 40, 160, 80, '#fecaca') + big(200, 90, 'CaCO₃') + flame(150, 164, 0.6) + flame(200, 164, 0.6) + flame(250, 164, 0.6) + go(290, 62, 346, 32, GREY) + big(350, 76, 'CO₂', GREY, 24), 174);
  var figC2 = card('<rect x="50" y="70" width="110" height="76" fill="#fde68a"/>' + path('M50,40 V146 H160 V40', INK, 4) + '<rect x="250" y="70" width="110" height="76" fill="#fde68a"/>' + path('M250,40 V146 H360 V40', INK, 4) + flame(305, 70, 0.8) + big(205, 110, '?', RED, 34), 160);
  var figP1 = card(big(200, 44, 'C₂H₄ + H₂ → C₂H₆', INK, 26) + tile(40, 64, 150, 60, '#fee2e2') + tile(210, 64, 150, 60, '#dbeafe') + lab(115, 90, '1\u00a0048', '1,048', RED) + lab(285, 90, '1\u00a0173', '1,173', BLUE), 140);
  var figP2 = card(diagram(46, 126) + same(98, 34, 'H₂ + O₂', INK, 22) + same(272, 156, 'H₂O', INK, 26) + same(330, 90, '286', RED, 26), 170);
  var figP3 = card(tile(60, 50, 140, 80, '#bfdbfe') + [[90, 80], [120, 104], [150, 76], [170, 108]].map(function (p) { return dot(p[0], p[1], 6, '#fff'); }).join('') + go(290, 60, 208, 76, RED) + go(290, 120, 208, 104, RED) + lab(326, 86, 'tay', 'hand', ORANGE), 156);
  var figP4 = card(flame(80, 146, 1) + path('M40,66 H150 L140,20 H50 Z', INK, 5) + '<path d="M40,66 H150 L140,20 H50 Z" fill="#cbd5e1"/>' + same(290, 60, '890 kJ', RED, 28) + lab(290, 92, 'mỗi mol CH₄', 'per mole CH₄'), 160);
  var figP5 = card([['H₂', '286', 'M = 2'], ['C₂H₅OH', '1367', 'M = 46'], ['CH₄', '890', 'M = 16'], ['C₃H₈', '2220', 'M = 44']].map(function (r, i) { var x = 105 + (i % 2) * 190, y = 10 + Math.floor(i / 2) * 124; return tile(x - 88, y, 176, 116, '#fff') + big(x, y + 30, r[0], INK, 24) + S.t(x, y + 60, r[1].replace(/(\d)(\d{3})$/, '$1\u00a0$2') + ' kJ', r[1].replace(/(\d)(\d{3})$/, '$1,$2') + ' kJ', { size: 22, weight: 800, fill: RED }) + big(x, y + 105, r[2], BLUE, 22); }).join(''), 260);
  var figP6 = card(big(200, 36, 'CH₄ + Cl₂ → CH₃Cl + HCl', INK, 24) + [['C–H 413', 100, 80, RED], ['Cl–Cl 243', 100, 116, RED], ['C–Cl 339', 300, 80, BLUE], ['H–Cl 431', 300, 116, BLUE]].map(function (r) { return big(r[1], r[2], r[0], r[3], 24); }).join('') + path('M200,56 V126', GREY, 3), 140);
  var figA1 = card(tile(70, 80, 180, 56, '#e7e5e4') + tile(90, 40, 140, 44, '#fef9c3') + path('M130,30 q-8,-10 0,-18 M160,30 q-8,-10 0,-18 M190,30 q-8,-10 0,-18', GREY, 4) + same(160, 117, 'CaO', INK, 26) + go(316, 108, 258, 108, BLUE) + lab(350, 78, 'nước', 'water', BLUE), 152);
  var figA2 = card(dot(54, 44, 26, '#fde047') + path('M84,58 L118,78 M76,70 L104,94', '#f59e0b', 5) + '<ellipse cx="170" cy="100" rx="60" ry="30" fill="#86efac" stroke="' + INK + '" stroke-width="2"/>' + path('M112,100 H228', '#16a34a', 4) + go(236, 100, 276, 100, INK) + lab(330, 96, 'đường', 'sugar', ORANGE), 146);
  var figA3 = card(tile(30, 40, 130, 70, '#fef9c3') + lab(95, 72, 'thức ăn', 'food') + big(188, 86, '+', INK, 28) + big(230, 86, 'O₂', BLUE, 28) + go(256, 78, 296, 78, INK) + same(345, 66, 'CO₂', INK, 26) + same(345, 104, 'H₂O', INK, 26), 136);
  var figSummary = card('<rect x="50" y="66" width="80" height="60" fill="#fca5a5"/><rect x="150" y="30" width="80" height="96" fill="#93c5fd"/>' + path('M36,126 H250', INK, 4) + lab(90, 152, 'bẻ', 'break', RED) + lab(190, 152, 'tạo', 'make', BLUE) + flame(316, 126, 1.3), 188);

  function mc(id, kind, prompt, options, explain, figure) {   // options: [text, feedback, true for the right one]
    var o = { id: id, type: 'mcq', kind: kind, prompt: prompt, options: options.map(function (x) { var r = { text: x[0], feedback: x[1] }; if (x[2]) r.correct = true; return r; }), explain: explain };
    if (figure) o.figure = figure;
    return o;
  }

  KL.registerLesson({
    id: 'c10-enthalpy',
    version: 1,
    minutes: 40,
    summary: q('Con giải thích được vì sao phản ứng nóng hay lạnh, và ước lượng nhiệt của phản ứng từ các liên kết.', 'Explain why a reaction feels hot or cold, and estimate its heat from the bonds.'),
    terms: [q('biến thiên enthalpy', 'enthalpy change'), q('phản ứng toả nhiệt', 'exothermic reaction'), q('phản ứng thu nhiệt', 'endothermic reaction'), q('năng lượng liên kết', 'bond energy')],
    videos: [
      { kind: 'video', lang: 'vi', source: 'Thầy Lâm 1E', verified: '2026-12-27', title: q('Biến thiên enthalpy trong phản ứng, Hoá học 10', 'Enthalpy change in reactions, grade 10 chemistry (Vietnamese)'), url: 'https://www.youtube.com/watch?v=C6PKVmhoTvU' },
      { kind: 'video', lang: 'en', source: 'Richard Thornley', verified: '2026-12-27', title: q('Mở đầu về năng lượng liên kết (tiếng Anh)', 'Introduction to Bond Energies (enthalpies)'), url: 'https://www.youtube.com/watch?v=5-TPVHIi39w' }
    ],
    steps: {
      hook: {
        scenario: q('Tiệm thuốc bán hai loại túi. Bóp một cái, túi này nóng tới 55 °C, còn túi kia lạnh còn 3 °C. Không cái nào cắm điện.', 'A pharmacy sells two kinds of pack. Squeeze one and it heats to 55 °C; the other chills to 3 °C. Neither is plugged in.'),
        prompt: q('Nóng và lạnh ấy từ đâu ra?', 'Where do the heat and the cold come from?'),
        figure: { svg: figHook, alt: q('Túi nóng 55 °C và túi lạnh 3 °C.', 'A hot pack at 55 °C and a cold pack at 3 °C.') },
        options: [
          { text: q('Từ sẵn trong túi, chỉ bị nhốt lại', 'They were in the pack, locked up') },
          { text: q('Từ các liên kết được bẻ ra và nối lại', 'From bonds being broken and made') },
          { text: q('Từ hơi ấm của bàn tay', 'From the warmth of the hand') }
        ],
        answer: 1,
        reveal: q('Trước khi bóp, cả hai túi đều bằng nhiệt độ phòng. Khi các chất trộn vào nhau, liên kết cũ bị bẻ và liên kết mới hình thành. Bẻ thì tốn, nối thì trả. Trả nhiều hơn thì túi nóng, tốn nhiều hơn thì túi lạnh.', 'Before the squeeze, both packs are at room temperature. As the contents mix, old bonds break and new ones form. Breaking costs energy and making returns it. If more comes back, the pack is hot; if more is spent, it is cold.')
      },
      explore: {
        intro: q('Con đoán trước, kết quả hiện sau. Mỗi câu chỉ tính lần đoán đầu.', 'Guess first, then see the result. Only the first guess of each case counts.'),
        widget: 'c10-enthalpy/heat-lab',
        tasks: [
          { id: 'c10eh-t1', auto: true, text: q('Mở Nóng lên hay lạnh đi? Đoán đúng ngay lần đầu ở 4 câu.', 'Open Warmer or cooler? Get 4 cases right on the first guess.') },
          { id: 'c10eh-t2', auto: true, text: q('Mở Bẻ và nối. Đoán đúng ngay lần đầu ở 4 câu.', 'Open Break and make. Get 4 cases right on the first guess.') },
          { id: 'c10eh-t3', auto: false, text: q('Tự trả lời rồi đánh dấu: con từng chạm vào phản ứng nào tự nóng lên hay tự lạnh đi?', 'Answer for yourself, then tick: which reaction have you felt warm up or cool down by itself?') }
        ]
      },
      why: {
        blocks: [
          {
            type: 'chain',
            title: q('Toả ra hay lấy vào?', 'Heat out or heat in?'),
            items: [
              { svg: figExo, alt: q('Chất đầu ở mức cao, sản phẩm ở mức thấp, mũi tên đi xuống.', 'Reactants high, products low, an arrow going down.'), text: q('**Toả nhiệt**: sản phẩm ở mức năng lượng thấp hơn chất đầu. Phần chênh ra ngoài, xung quanh ấm lên.', '**Exothermic**: products sit at a lower energy than reactants. The difference goes out and the surroundings warm up.') },
              { svg: figEndo, alt: q('Chất đầu ở mức thấp, sản phẩm ở mức cao, mũi tên đi lên.', 'Reactants low, products high, an arrow going up.'), text: q('**Thu nhiệt**: sản phẩm ở mức cao hơn. Phần thiếu phải lấy từ xung quanh, nên xung quanh lạnh đi.', '**Endothermic**: products sit higher. The shortfall is taken from the surroundings, so they cool down.') },
              { svg: figSign, alt: q('ΔH < 0 là toả nhiệt, ΔH > 0 là thu nhiệt.', 'ΔH < 0 is exothermic, ΔH > 0 is endothermic.'), text: q('Độ thay đổi ấy gọi là **biến thiên enthalpy**, kí hiệu ΔH. Hệ mất năng lượng thì ΔH âm, nhận thêm thì dương.', 'This change is the **enthalpy change**, ΔH. If the system loses energy ΔH is negative; if it gains, positive.') }
            ]
          },
          { type: 'check', question: mc('c10eh-c1', 'predict',
            q('Lò vôi nung CaCO₃ thành CaO và CO₂. Phải đốt lửa suốt, tắt lửa là phản ứng dừng. ΔH của phản ứng nung vôi thế nào?', 'A lime kiln turns CaCO₃ into CaO and CO₂. The fire must burn all the time; put it out and the reaction stops. What is its ΔH like?'),
            [
              [q('Âm, vì lò rất nóng', 'Negative, as the kiln is very hot'), q('Cái nóng ấy do phản ứng tạo ra hay do lửa cấp vào?', 'Does that heat come from the reaction or from the fire?')],
              [q('Lớn hơn không', 'Above zero'), q('Phản ứng cứ phải lấy nhiệt từ lửa mới chạy tiếp được.', 'The reaction has to keep taking heat from the fire to go on.'), true],
              [q('Bằng không, vì chỉ là đun nóng', 'Zero, as it is just heating'), q('Có chất mới tạo ra không?', 'Are any new substances made?')],
              [q('Lúc âm lúc dương', 'Now negative, now positive'), q('Cùng một phản ứng, bẻ và nối cùng những liên kết ấy. ΔH có đổi dấu không?', 'It is one reaction with the same bonds broken and made. Would the sign change?')]
            ],
            q('Nung 1 mol CaCO₃ cần khoảng 178 kJ. Vì thế lò vôi rất tốn than.', 'It takes about 178 kJ for 1 mole of CaCO₃. That is why lime kilns use so much coal.'),
            { svg: figC1, alt: q('CaCO₃ trên ba ngọn lửa, CO₂ bay ra.', 'CaCO₃ over three flames with CO₂ leaving.') }) },
          {
            type: 'chain',
            title: q('Bẻ thì tốn, nối thì trả', 'Breaking costs, making pays back'),
            items: [
              { svg: figBreak, alt: q('H–H bị kéo rời thành hai nguyên tử H.', 'H–H pulled apart into two H atoms.'), text: q('Muốn kéo hai nguyên tử rời nhau, con phải bỏ năng lượng ra. Số ấy, tính cho 1 mol, là **năng lượng liên kết**.', 'To pull two atoms apart you must put energy in. That amount for 1 mole is the **bond energy**.') },
              { svg: figMake, alt: q('H và Cl rời nhau nối lại thành HCl.', 'Separate H and Cl join into HCl.'), text: q('Khi hai nguyên tử nối lại, đúng số năng lượng ấy được trả ra ngoài.', 'When the two atoms join again, exactly that much energy is given back.') },
              { svg: figSum, alt: q('Cột bẻ thấp hơn cột tạo, phần chênh là ΔH.', 'The break bar is lower than the make bar; the gap is ΔH.'), text: q('**ΔH = năng lượng bẻ − năng lượng tạo**, với các chất ở thể khí. Tạo nhiều hơn bẻ thì ΔH âm.', '**ΔH = energy to break − energy from making**, for gases. If making gives more, ΔH is negative.') }
            ]
          },
          { type: 'check', question: mc('c10eh-c2', 'explain',
            q('Xăng để trong cốc không tự cháy, dù cháy thì toả rất nhiều nhiệt. Phải có tia lửa nó mới bùng lên. Vì sao cần tia lửa?', 'Petrol in a cup does not catch fire by itself, though burning it gives off a lot of heat. It takes a spark. Why is the spark needed?'),
            [
              [q('Vì tia lửa mang thêm oxygen tới', 'Because the spark brings extra oxygen'), q('Quanh cốc xăng đã có sẵn chất khí nào?', 'Which gas is already around the cup?')],
              [q('Vì xăng lạnh thì không chứa năng lượng', 'Because cold petrol does not have any energy in it'), q('Xăng lạnh hay ấm, đốt lên vẫn toả gần như bằng nhau.', 'Cold or warm, petrol gives nearly the same heat when burned.')],
              [q('Vì phải bẻ vài liên kết cũ trước đã', 'Because some old bonds must break first'), q('Phần nhiệt toả ra sau đó lại bẻ tiếp các liên kết bên cạnh.', 'The heat that follows goes on to break the bonds next door.'), true],
              [q('Vì đốt xăng là phản ứng thu nhiệt nên cần lửa', 'Because burning petrol takes in heat, so it needs fire'), q('Xăng cháy làm xung quanh nóng lên hay lạnh đi?', 'Does burning petrol warm or cool what is around it?')]
            ],
            q('Hơi xăng bắt lửa rất nhanh. Ở cây xăng, không bật lửa và không hút thuốc.', 'Petrol vapour catches fire very fast. At a filling station, no lighters and no smoking.'),
            { svg: figC2, alt: q('Cốc xăng yên lặng và cốc xăng đang cháy.', 'A quiet cup of petrol and a burning one.') }) },
          {
            type: 'chain',
            title: q('Nhiều chất thì nhiều nhiệt', 'More stuff, more heat'),
            items: [
              { svg: figMol, alt: q('Một ngọn lửa cho một phần, hai ngọn lửa cho gấp đôi.', 'One flame for one portion, two flames for double.'), text: q('ΔH ghi cho đúng số mol trong phương trình. Đốt gấp đôi thì nhiệt toả ra gấp đôi.', 'ΔH is given for the moles in the equation. Burn twice as much and twice the heat comes out.') },
              { svg: figForm, alt: q('C và O₂ đơn chất ghi 0, CO₂ ghi −394.', 'The elements C and O₂ are marked 0, CO₂ −394.'), text: q('Cũng tính được từ **enthalpy tạo thành**: lấy tổng của sản phẩm trừ tổng của chất đầu. Đơn chất bền thì bằng 0.', 'You can also use **enthalpies of formation**: total of products minus total of reactants. Stable elements count as 0.') }
            ]
          },
          { type: 'callout', kind: 'myth', text: q('Câu “bẻ liên kết sinh ra năng lượng” là sai. Năng lượng luôn đến từ những liên kết mới được tạo.', '“Breaking bonds releases energy” is false. Energy always comes from the new bonds being made.') }
        ]
      },
      summary: {
        figure: { svg: figSummary, alt: q('Cột bẻ thấp, cột tạo cao, bên cạnh là ngọn lửa.', 'A low break bar, a high make bar and a flame.') },
        keyPoints: [
          { svg: figSign, alt: q('Dấu của ΔH.', 'The sign of ΔH.'), text: q('ΔH âm: toả nhiệt. ΔH dương: thu nhiệt.', 'ΔH negative: heat out. ΔH positive: heat in.') },
          { svg: figSum, alt: q('Bẻ trừ tạo.', 'Break minus make.'), text: q('ΔH bằng phần bẻ trừ phần tạo.', 'ΔH is what breaking costs minus what making returns.') },
          { svg: figMol, alt: q('Gấp đôi chất, gấp đôi nhiệt.', 'Double the stuff, double the heat.'), text: q('Nhiệt tỉ lệ với số mol phản ứng.', 'The heat is proportional to the moles that react.') }
        ],
        links: [
          { lesson: 'c10-bonding', note: q('Liên kết ở bài ấy giờ có thêm một con số: năng lượng.', 'The bonds from that lesson now carry a number: energy.') },
          { lesson: 'c9-fuels', note: q('Nhiên liệu tốt là chất toả nhiều nhiệt cho mỗi gam.', 'A good fuel gives a lot of heat per gram.') }
        ]
      },
      practice: {
        questions: [
          mc('c10eh-p1', 'find-error',
            q('Với C₂H₄ + H₂ → C₂H₆, bẻ tốn 1\u00a0048 kJ, tạo trả 1\u00a0173 kJ. Đạt kết luận ΔH = +125 kJ, phản ứng thu nhiệt. Đạt sai ở đâu?', 'For C₂H₄ + H₂ → C₂H₆, breaking costs 1,048 kJ and making returns 1,173 kJ. Dat says ΔH = +125 kJ, so it takes in heat. What went wrong?'),
            [
              [q('Phải cộng hai số lại với nhau, không được trừ', 'The two numbers must be added, not subtracted'), q('Phần trả lại có làm giảm phần đã tốn không?', 'Does what is returned reduce what was spent?')],
              [q('Phép trừ sai, kết quả không phải 125', 'The sum is wrong; it is not 125'), q('Con thử tính lại hiệu của hai số ấy xem.', 'Work out the difference of the two again.')],
              [q('Phải chia đôi vì có hai chất đầu', 'It must be halved for two reactants'), q('Hai con số ấy đã gồm đủ cả hai chất đầu chưa?', 'Do those numbers already cover both reactants?')],
              [q('Đạt trừ ngược, phần bẻ phải đứng trước', 'Dat subtracted the wrong way round'), q('Phần bẻ trừ phần tạo thì ra −125 kJ.', 'Break minus make gives −125 kJ.'), true]
            ],
            q('Cách kiểm nhanh: phần tạo lớn hơn thì phản ứng phải nóng lên, tức ΔH âm.', 'A quick check: if making is bigger, the reaction must heat up, so ΔH is negative.'),
            { svg: figP1, alt: q('Ô đỏ, phần bẻ: 1\u00a0048; ô xanh, phần tạo: 1\u00a0173.', 'Red box, breaking: 1,048; blue box, making: 1,173.') }),
          mc('c10eh-p2', 'what-if',
            q('Đốt hydrogen để tạo 1 mol nước lỏng thì toả ra 286 kJ. Nếu làm ngược lại, tách 1 mol nước ấy thành hydrogen và oxygen thì sao?', 'Burning hydrogen to make 1 mole of liquid water gives off 286 kJ. What if you go backwards and split 1 mole of water into hydrogen and oxygen?'),
            [
              [q('Lại toả ra 286 kJ nữa', 'Another 286 kJ comes out'), q('Đi xuống dốc thì được trả. Đi lên lại thì sao?', 'Going downhill pays you. What about going back up?')],
              [q('Không cần năng lượng, vì nước tự tách ra được', 'No energy is needed, as water splits by itself'), q('Ly nước để trên bàn có tự biến thành khí hydrogen không?', 'Does a glass of water on the table turn into hydrogen?')],
              [q('Phải cấp vào đúng 286 kJ', 'You must put in exactly 286 kJ'), q('Đảo chiều phản ứng thì ΔH chỉ đổi dấu.', 'Reverse a reaction and ΔH just changes sign.'), true],
              [q('Chỉ cần cấp vào một nửa', 'You need to put in just half'), q('Hai đầu của con dốc có đổi độ cao không?', 'Have the two ends of the slope changed height?')]
            ],
            q('Vì thế hydrogen giống cục pin: có điện dư thì tách nước để cất, khi cần thì đốt lấy lại.', 'So hydrogen works like a battery: use spare power to split water, then burn it when needed.'),
            { svg: figP2, alt: q('H₂ + O₂ ở mức cao, H₂O ở mức thấp, chênh 286.', 'H₂ + O₂ high, H₂O low, a gap of 286.') }),
          mc('c10eh-p3', 'explain',
            q('Người bị bong gân bóp túi chườm. Muối bên trong tan vào nước, túi thu nhiệt mà tay lại thấy lạnh. Vì sao?', 'Someone with a sprain squeezes a pack. Salt inside dissolves in water. The pack takes in heat, yet the hand feels cold. Why?'),
            [
              [q('Vì thu nhiệt nghĩa là tự sinh ra cái lạnh', 'Because taking in heat means it makes cold by itself'), q('“Lạnh” có phải là một thứ chảy ra được không, hay chỉ là thiếu nhiệt?', 'Is “cold” a thing that flows out, or just a lack of heat?')],
              [q('Vì nhiệt của tay bị túi lấy đi', 'Because the pack draws heat out of the hand'), q('Nhiệt đi từ tay vào túi, tay mất nhiệt nên thấy lạnh.', 'Heat goes from hand to pack; the hand loses heat and feels cold.'), true],
              [q('Vì trong túi có sẵn nước đá', 'Because there was ice in the pack all along'), q('Trước khi bóp, túi có lạnh không?', 'Was the pack cold before the squeeze?')],
              [q('Vì muối vốn là chất lạnh', 'Because salt is a cold substance'), q('Chạm vào hũ muối trong bếp, con có thấy lạnh không?', 'Touch the salt jar in the kitchen. Is it cold?')]
            ],
            q('Bọc túi trong khăn, mỗi lần chườm không quá 20 phút để khỏi bỏng lạnh.', 'Wrap the pack in a cloth and keep it on for no more than 20 minutes, to avoid cold burns.'),
            { svg: figP3, alt: q('Túi chườm lạnh, hai mũi tên nhiệt đi từ tay vào túi.', 'A cold pack with two heat arrows going from the hand into it.') }),
          {
            id: 'c10eh-p4', type: 'numeric', kind: 'compute',
            prompt: q('Đốt 1 mol CH₄ toả ra 890 kJ. Đun sôi một ấm nước cần 623 kJ, coi như không mất nhiệt. Cần bao nhiêu gam CH₄? (CH₄ = 16)', 'Burning 1 mole of CH₄ gives 890 kJ. Boiling a kettle takes 623 kJ, ignoring losses. How many grams of CH₄ are needed? (CH₄ = 16)'),
            figure: { svg: figP4, alt: q('Ấm nước trên ngọn lửa, ghi 890 kJ mỗi mol CH₄.', 'A kettle over a flame, marked 890 kJ per mole of CH₄.') },
            answer: 11.2, tolerance: 0.05, unit: q('gam', 'grams'),
            commonErrors: [
              { value: 0.7, feedback: q('Đó là số mol. Đề hỏi gam.', 'That is the number of moles. The question asks for grams.') },
              { value: 22.9, feedback: q('Cần ít hơn 890 kJ thì phải đốt ít hơn hay nhiều hơn 1 mol?', 'You need less than 890 kJ. Is that less or more than 1 mole?') }
            ],
            wrongFeedback: q('Tìm số mol trước: 623 là mấy phần của 890?', 'Find the moles first: what fraction of 890 is 623?'),
            hint: q('Lấy nhiệt cần chia cho nhiệt của 1 mol, rồi nhân khối lượng mol.', 'Divide the heat needed by the heat per mole, then multiply by the molar mass.'),
            explain: q('623 : 890 = 0,7 mol, và 0,7 × 16 = 11,2 g. Bếp thật làm mất khoảng một nửa nhiệt nên tốn gấp đôi.', '623 : 890 = 0.7 mol, and 0.7 × 16 = 11.2 g. A real stove wastes about half the heat, so it uses twice as much.')
          },
          {
            id: 'c10eh-p5', type: 'order', kind: 'predict',
            prompt: q('Hình ghi nhiệt toả ra khi đốt 1 mol mỗi chất. Xếp theo nhiệt toả ra cho mỗi gam, từ ít tới nhiều.', 'The picture shows the heat from burning 1 mole of each. Order them by heat per gram, least first.'),
            figure: { svg: figP5, alt: q('H₂ 286 kJ, M = 2; C₂H₅OH 1\u00a0367 kJ, M = 46; CH₄ 890 kJ, M = 16; C₃H₈ 2\u00a0220 kJ, M = 44.', 'H₂ 286 kJ, M = 2; C₂H₅OH 1,367 kJ, M = 46; CH₄ 890 kJ, M = 16; C₃H₈ 2,220 kJ, M = 44.') },
            items: [
              { text: q('C₂H₅OH, cồn', 'C₂H₅OH, alcohol') },
              { text: q('C₃H₈, gas nấu bếp', 'C₃H₈, cooking gas') },
              { text: q('CH₄, khí thiên nhiên', 'CH₄, natural gas') },
              { text: q('H₂, hydrogen', 'H₂, hydrogen') }
            ],
            wrongFeedback: q('Chia nhiệt của 1 mol cho M, chỉ cần tính gần đúng.', 'Divide the heat per mole by M. A rough value will do.'),
            hint: q('Chất nào có M rất nhỏ thì mỗi gam chứa rất nhiều mol.', 'If M is very small, one gram holds a lot of moles.'),
            explain: q('Khoảng 30, 50, 56 và 143 kJ mỗi gam. Vì vậy tên lửa hay dùng hydrogen lỏng.', 'About 30, 50, 56 and 143 kJ per gram. That is why rockets often use liquid hydrogen.')
          },
          mc('c10eh-p6', 'compute',
            q('CH₄ + Cl₂ → CH₃Cl + HCl. Chỉ một liên kết C–H bị thay. Dùng số trong hình (kJ mỗi mol), ΔH bằng bao nhiêu?', 'CH₄ + Cl₂ → CH₃Cl + HCl. Just one C–H bond is replaced. Using the numbers in the picture (kJ per mole), what is ΔH?'),
            [
              [q('−114 kJ', '−114 kJ'), q('(413 + 243) − (339 + 431) = 656 − 770.', '(413 + 243) − (339 + 431) = 656 − 770.'), true],
              [q('+114 kJ', '+114 kJ'), q('Xem lại phần nào trừ phần nào.', 'Check which part is taken from which.')],
              [q('−527 kJ', '−527 kJ'), q('Con quên một liên kết phải bẻ trong CH₄.', 'You forgot one bond that must break in CH₄.')],
              [q('+317 kJ', '+317 kJ'), q('Còn một liên kết mới nữa được tạo ra. Con đếm lại sản phẩm.', 'One more new bond is made. Count the products again.')]
            ],
            q('Ba liên kết C–H còn lại không đổi, nên không cần đưa vào phép tính.', 'The other three C–H bonds do not change, so they can be left out.'),
            { svg: figP6, alt: q('Bẻ C–H 413 và Cl–Cl 243; tạo C–Cl 339 và H–Cl 431.', 'Break C–H 413 and Cl–Cl 243; make C–Cl 339 and H–Cl 431.') })
        ]
      },
      apply: {
        intro: q('Hộp cơm tự nóng, chiếc lá xanh, bữa ăn của con: năng lượng chỉ chuyển chỗ, không tự sinh ra.', 'A self-heating meal, a green leaf, your own dinner: energy moves from place to place, never out of nothing.'),
        questions: [
          mc('c10eh-a1', 'real-world',
            q('Hộp cơm tự nóng có gói vôi sống CaO. Đổ nước vào, CaO thành Ca(OH)₂ và hộp nóng ran, không cần lửa. Nhiệt lấy từ đâu?', 'A self-heating meal box has a packet of quicklime, CaO. Add water and it becomes Ca(OH)₂, and the box gets hot with no fire. Where is the heat from?'),
            [
              [q('Từ việc sản phẩm có mức năng lượng thấp hơn', 'The product sits at a lower energy level'), q('Phần chênh giữa hai mức đi ra ngoài thành nhiệt.', 'The gap between the two levels leaves as heat.'), true],
              [q('Từ nước, vì nước chứa sẵn rất nhiều hơi nóng', 'From the water, which holds plenty of hot steam'), q('Con đổ nước nguội vào mà hộp vẫn nóng.', 'The box heats up even with cool water.')],
              [q('Từ không khí quanh hộp', 'From the air round the box'), q('Không khí nguội có làm cơm nóng được không?', 'Can cool air heat the rice?')],
              [q('Từ hạt cơm bị ép chặt lại', 'From the rice being squeezed'), q('Bỏ cơm ra, chỉ còn vôi và nước, hộp có nóng không?', 'Take the rice out and leave lime and water. Does it still heat up?')]
            ],
            q('Hơi nước thoát ra rất nóng, nên không bịt lỗ thoát hơi và không chạm vào gói vôi.', 'The steam is very hot, so never block the vent and never touch the lime packet.'),
            { svg: figA1, alt: q('Khay cơm bốc hơi đặt trên ngăn CaO, nước chảy vào.', 'A steaming tray of rice over a CaO tray, with water going in.') }),
          mc('c10eh-a2', 'connect',
            q('Đường cháy thì toả nhiều nhiệt. Lá cây lại làm ngược: ghép CO₂ và nước thành đường. Năng lượng cất trong đường từ đâu mà có?', 'Sugar gives off a lot of heat when burned. A leaf does the reverse, building sugar from CO₂ and water. Where does the energy stored in it come from?'),
            [
              [q('Từ CO₂, vì CO₂ là chất giàu năng lượng', 'From CO₂, a substance rich in energy'), q('CO₂ là thứ còn lại sau khi cháy. Nó còn cháy tiếp được không?', 'CO₂ is what is left after burning. Can it burn again?')],
              [q('Lá cây tự sinh ra năng lượng cho mình', 'The leaf makes energy for itself from nothing'), q('Để cây trong bóng tối thì nó có sống mãi không?', 'Would a plant in the dark live on?')],
              [q('Từ phân bón trong đất hút lên qua rễ cây', 'From fertiliser in the soil, drawn up through the roots'), q('Cây thuỷ canh không có đất vẫn tạo được đường.', 'Plants grown in water with no soil still make sugar.')],
              [q('Từ ánh sáng Mặt Trời', 'From sunlight'), q('Quang hợp thu năng lượng của ánh sáng, nên ΔH dương.', 'Photosynthesis takes in light energy, so ΔH is positive.'), true]
            ],
            q('Than và dầu mỏ cũng từ sinh vật cổ xưa, nên đốt chúng là lấy lại nắng của hàng triệu năm trước.', 'Coal and oil also come from ancient life, so burning them gives back sunshine millions of years old.'),
            { svg: figA2, alt: q('Mặt trời chiếu xuống lá, lá tạo ra đường.', 'The Sun shines on a leaf, which makes sugar.') }),
          {
            id: 'c10eh-a3', type: 'open', kind: 'explain',
            prompt: q('Nhiều người nói: “Cơ thể bẻ liên kết trong thức ăn để lấy năng lượng.” Con hãy sửa câu này cho chính xác.', 'Many people say: “The body breaks bonds in food to get energy.” Correct this sentence.'),
            figure: { svg: figA3, alt: q('Thức ăn cộng O₂ tạo ra CO₂ và H₂O.', 'Food plus O₂ makes CO₂ and H₂O.') },
            points: [
              q('Bẻ liên kết trong thức ăn và O₂ thì tốn năng lượng.', 'Breaking bonds in food and O₂ costs energy.'),
              q('Tạo liên kết mới trong CO₂ và H₂O trả lại nhiều hơn.', 'Making new bonds in CO₂ and H₂O returns more.'),
              q('Cơ thể dùng phần chênh lệch ấy.', 'The body uses the difference.')
            ],
            model: q('Bẻ liên kết không sinh ra năng lượng mà còn tốn. Năng lượng có được là nhờ các liên kết mới, rất bền, trong CO₂ và H₂O. Phần tạo ra lớn hơn phần đã tốn, và cơ thể dùng phần chênh.', 'Breaking bonds does not release energy; it costs energy. The energy comes from the new, very strong bonds in CO₂ and H₂O. Making them returns more than was spent, and the body uses the difference.'),
            explain: q('Ngọn lửa cũng thế. Vì vậy phải có oxygen thì mới lấy được năng lượng từ thức ăn theo cách này.', 'A flame is the same. That is why it takes oxygen to draw energy from food in this way.')
          }
        ],
        mission: q('Đo nhiệt độ nửa cốc giấm. Cho một thìa baking soda, đợi hết sủi rồi đo lại. Nhiệt độ tăng hay giảm? Vậy ΔH mang dấu gì?', 'Measure the temperature of half a glass of vinegar. Add a spoon of baking soda, let it fizz, then measure again. Up or down? So what is the sign of ΔH?')
      },
      review: {
        cards: [
          { id: 'c10eh-r1', front: q('ΔH < 0 nghĩa là gì?', 'What does ΔH < 0 mean?'), back: q('Phản ứng toả nhiệt, xung quanh ấm lên.', 'The reaction gives off heat and the surroundings warm up.') },
          { id: 'c10eh-r2', front: q('Bẻ liên kết tốn hay trả năng lượng?', 'Does breaking a bond cost or return energy?'), back: q('Luôn tốn. Tạo liên kết mới trả năng lượng.', 'It always costs energy. Making bonds returns it.') },
          { id: 'c10eh-r3', front: q('Tính ΔH từ năng lượng liên kết thế nào?', 'How do you get ΔH from bond energies?'), back: q('Tổng phần bẻ trừ tổng phần tạo.', 'Total broken minus total made.') },
          { id: 'c10eh-r4', front: q('Đảo chiều phản ứng thì ΔH ra sao?', 'What happens to ΔH if you reverse the reaction?'), back: q('Giữ nguyên độ lớn, đổi dấu.', 'Same size, opposite sign.') },
          { id: 'c10eh-r5', front: q('Vì sao túi chườm lạnh làm tay lạnh?', 'Why does a cold pack chill your hand?'), back: q('Quá trình trong túi thu nhiệt, lấy nhiệt từ tay.', 'What happens inside takes in heat, drawing it from the hand.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
