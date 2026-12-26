/* KHTN 8: hard water and limescale. New lesson, 2026-12-26. Textbook used only for scope, terms and order; words, pictures and numbers are our own.
 * Sources, read 2026-12-26:
 * - Hard water: calcium and magnesium ions, needs more soap, leaves scale where water is heated, makes heat exchange less efficient; no guideline value proposed;
 *   an ion exchanger gives two Na⁺ for each Ca²⁺ or Mg²⁺; adding soda (Na₂CO₃) is a softening method: World Health Organization, "Hardness in drinking-water"
 *   (background document, 2011), https://cdn.who.int/media/docs/default-source/wash-documents/wash-chemicals/hardness-bd.pdf
 * - Heating turns dissolved calcium hydrogencarbonate into insoluble CaCO₃; acids turn it into soluble salts; soap scum: Compound Interest, "Limescale chemistry"
 *   (2 March 2016), https://www.compoundchem.com/2016/03/02/limescale/
 * - Vinegar mixed with water, citric acid with the kettle switched off and unplugged, rinse, boil and empty clean water 2-3 times; limescale is harmless to drink and
 *   costs energy; filtered water, emptying the kettle: Which?, "How to descale a kettle",
 *   https://www.which.co.uk/reviews/kettles/article/how-to-descale-a-kettle-adNGc4N16JZ2 . The lesson does not boil the vinegar: "unplug and cool" is safer for a child.
 * - Bleach with an acid (vinegar, some toilet cleaners) gives chlorine gas: National Capital Poison Center, https://www.poison.org/articles/chlorine-gas
 * - Hydrochloric acid burns skin and eyes: UK Health Security Agency (gov.uk), "Hydrogen chloride/hydrochloric acid: general information" (6 November 2024),
 *   https://www.gov.uk/government/publications/hydrogen-chloride-properties-incident-management-and-toxicology/hydrogen-chloride-hydrochloric-acid-general-information
 * - No acidic food in uncoated aluminium pots: BfR (German Federal Institute for Risk Assessment), FAQ on aluminium,
 *   https://www.bfr.bund.de/en/service/frequently-asked-questions/topic/faqs-about-aluminium-in-food-and-products-intended-for-consumers/
 * - Stalactites: water picks up CO₂ in the ground, dissolves limestone, loses CO₂ in the cave: US National Park Service, Oregon Caves,
 *   https://www.nps.gov/orca/learn/nature/speleothems.htm
 * Numbers marked "giả sử" are invented. 0,02 mol in 10 L is 200 mg CaCO₃ per litre, a real value for very hard water; real kettles keep only part of the solid. */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, T = S.t, card = S.card, arrow = S.arrow;
  var INK = '#1e293b', MUTED = '#475569', GREEN = '#0f766e', RED = '#b91c1c', BLUE = '#1d4ed8';
  var WATER = '#bfdbfe', LIME = '#ffffff', ROCK = '#cbd5e1';
  /** no-break space between a number and its unit */
  function tie(s) { return s.replace(/(\d) (?=(?:g|mol|L|mL|cm|kg)(?![\wÀ-ỹ]))/g, '$1\u00a0'); }
  function q(vi, en) { return { vi: tie(vi), en: tie(en) }; }
  function lab(x, y, vi, en, fill, anchor, size) { return T(x, y, vi, en, { size: size || 22, weight: 700, fill: fill || INK, anchor: anchor }); }
  function same(x, y, s, fill, anchor, size) { return lab(x, y, s, s, fill, anchor, size); }
  function rect(x, y, w, h, fill, stroke, cls) {
    return '<rect' + (cls ? ' class="' + cls + '"' : '') + ' x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="6" fill="' + fill + '" stroke="' + (stroke || 'none') + '" stroke-width="2"/>';
  }
  function line(d, color, w, fill) { return '<path d="' + d + '" fill="' + (fill || 'none') + '" stroke="' + (color || MUTED) + '" stroke-width="' + (w || 4) + '" stroke-linecap="round" stroke-linejoin="round"/>'; }
  function dots(list, r, fill, stroke, cls) { return list.map(function (p) { return '<circle' + (cls ? ' class="' + cls + '"' : '') + ' cx="' + p[0] + '" cy="' + p[1] + '" r="' + r + '" fill="' + fill + '" stroke="' + (stroke || MUTED) + '" stroke-width="1.5"/>'; }).join(''); }
  /** beaker 2·w wide, liquid from top + 30 to top + 96 */
  function cup(cx, top, fluid, w) { w = w || 56; return rect(cx - w + 2, top + 30, 2 * w - 4, 66, fluid) + line('M' + (cx - w) + ',' + top + ' V' + (top + 98) + ' H' + (cx + w) + ' V' + top); }
  /** glass kettle 100 wide, floor at y = top + 100; water and crust are depths */
  function kettle(cx, top, water, crust) {
    var b = top + 100;
    return (water ? '<rect x="' + (cx - 48) + '" y="' + (b - water) + '" width="96" height="' + water + '" fill="' + WATER + '"/>' : '') +
      (crust ? '<rect class="crust" x="' + (cx - 48) + '" y="' + (b - crust) + '" width="96" height="' + crust + '" fill="' + LIME + '" stroke="#64748b" stroke-width="2"/>' : '') +
      line('M' + (cx - 64) + ',' + (top + 4) + ' L' + (cx - 50) + ',' + (top + 16) + ' V' + (b + 2) + ' H' + (cx + 50) + ' V' + (top + 4)) + line('M' + (cx + 50) + ',' + (top + 20) + ' h20 v54 h-20', MUTED, 7);
  }

  /* ---------- salts hidden in clear water ---------- */
  var groundPic = card(dots([[60, 22], [130, 30], [270, 24], [340, 32]], 5, '#60a5fa', BLUE) + rect(12, 46, 376, 62, '#d6a77a') + lab(200, 72, 'Đất', 'Soil') + rect(12, 112, 376, 66, ROCK, MUTED) + lab(200, 139, 'Đá vôi', 'Limestone') +
    arrow(60, 116, 60, 180, BLUE) + arrow(340, 116, 340, 180, BLUE) + rect(12, 184, 376, 48, WATER, BLUE) + same(130, 215, 'Ca²⁺') + same(270, 215, 'Mg²⁺'), 244);
  var twoPic = card(cup(105, 44, WATER) + cup(295, 44, WATER) + rect(241, 122, 108, 18, LIME, MUTED, 'solid') + same(105, 32, 'Ca(HCO₃)₂') + same(295, 32, 'CaCO₃') +
    lab(105, 172, 'Tan', 'Dissolves') + lab(295, 172, 'Không tan', 'Does not dissolve'), 206);

  /* ---------- the change in the kettle ---------- */
  var boilPic = card(same(74, 114, 'Ca(HCO₃)₂', INK, null, 21) + lab(74, 144, 'đang tan', 'dissolved', MUTED) + arrow(152, 108, 204, 108, RED) + lab(176, 68, 'Đun', 'Heat', RED) +
    rect(210, 12, 178, 86, LIME, MUTED) + same(299, 38, 'CaCO₃') + lab(299, 65, 'bám vào ấm', 'sticks to it', MUTED) +
    rect(210, 106, 178, 86, '#e2e8f0', MUTED) + same(299, 132, 'CO₂') + lab(299, 159, 'bay đi', 'flies away', MUTED) + rect(210, 200, 178, 44, WATER, BLUE) + same(299, 230, 'H₂O'), 256);
  /** tube with water to the same mark and foam of a given height */
  function foamTube(cx, foam, floor) {
    var y = floor - 60;
    return rect(cx - 28, y, 56, 60, WATER, null, 'liquid') + '<rect class="foam" x="' + (cx - 28) + '" y="' + (y - foam) + '" width="56" height="' + foam + '" fill="#ffffff" stroke="#64748b" stroke-width="1.5"/>' +
      line('M' + (cx - 30) + ',' + (floor - 150) + ' V' + (floor + 2) + ' H' + (cx + 30) + ' V' + (floor - 150));
  }
  var soapPic = card(foamTube(110, 76, 166) + foamTube(290, 16, 166) + dots([[272, 124], [286, 134], [302, 122], [310, 138], [278, 146]], 3, '#ffffff') + lab(110, 196, 'Nước mềm', 'Soft water') + lab(290, 196, 'Nước cứng', 'Hard water'), 230);
  function pipe(cx, hole) { return '<circle cx="' + cx + '" cy="84" r="62" fill="#94a3b8" stroke="' + INK + '" stroke-width="2"/><circle cx="' + cx + '" cy="84" r="50" fill="' + LIME + '" stroke="' + MUTED + '" stroke-width="2"/><circle class="hole" cx="' + cx + '" cy="84" r="' + hole + '" fill="' + WATER + '" stroke="' + BLUE + '" stroke-width="2"/>'; }
  var pipePic = card(pipe(110, 50) + pipe(290, 26) + lab(110, 176, 'Ống mới', 'New pipe') + lab(290, 176, 'Ống đóng cặn', 'Crusted pipe'), 210);

  /* ---------- a weak acid ---------- */
  var acidPic = card(kettle(90, 14, 70, 14) + dots([[52, 88], [68, 74], [84, 90], [100, 70], [116, 86], [128, 66], [76, 58]], 5, '#ffffff', BLUE) + arrow(180, 76, 226, 76, GREEN) + kettle(300, 14, 70, 0) +
    same(200, 158, 'CaCO₃ + 2CH₃COOH →', INK, null, 22) + same(200, 192, '(CH₃COO)₂Ca + CO₂ + H₂O', INK, null, 22), 210);
  var stepPic = card([0, 1, 2].map(function (i) { return rect(8 + i * 130, 12, 124, 196, '#ffffff', ROCK); }).join('') +
    line('M70,34 V70 M56,72 h28 v22 q-14,18 -28,0 Z') + line('M63,122 v12 M77,122 v12', INK, 5) + line('M32,44 L108,140', RED, 5) + lab(70, 172, 'Rút điện', 'Unplug') +
    '<g transform="translate(76 40) scale(0.62)">' + kettle(196, 20, 70, 12) + '</g>' + lab(200, 172, 'Ngâm', 'Soak') +
    line('M290,40 h44 v22', MUTED, 10) + line('M334,74 V126', '#60a5fa', 6) + line('M300,132 h62', MUTED, 5) + lab(330, 172, 'Tráng kĩ', 'Rinse'), 220);

  function box(y, h, fill, stroke, vi, en) { return rect(40, y, 320, h, fill, stroke) + lab(200, y + 28, vi, en); }
  var summaryPic = card(box(12, 66, WATER, BLUE, 'Nước cứng có muối tan', 'Hard water: dissolved salt') + arrow(110, 82, 110, 136, RED) + lab(128, 104, 'đun nóng', 'heat', RED, 'start') +
    box(140, 66, LIME, MUTED, 'Cặn CaCO₃ không tan', 'CaCO₃ crust, insoluble') + arrow(110, 210, 110, 264, GREEN) + lab(128, 232, 'giấm, chanh', 'vinegar, lemon', GREEN, 'start') +
    box(268, 66, '#dcfce7', GREEN, 'Muối tan, đổ đi được', 'Soluble salt, pour it out'), 346);

  /* ---------- hook and questions ---------- */
  var hookPic = card(kettle(110, 24, 0, 12) + same(110, 90, '?', RED, null, 30) + rect(262, 66, 66, 56, WATER) + line('M258,34 L262,124 H328 L332,34') + lab(110, 160, 'Đáy ấm trắng', 'White bottom') + lab(295, 160, 'Nước trong', 'Clear water'), 196);
  /** solubility table: rows = metal ions, columns = the other ion */
  var saltTable = card([0, 1, 2].map(function (r) { return [0, 1, 2].map(function (c) {
    return rect([10, 104, 249][c], 12 + r * 70, [90, 141, 141][c], 66, r === 0 || c === 0 ? '#e2e8f0' : '#ffffff', MUTED);
  }).join(''); }).join('') + same(174.5, 53, 'Cl⁻') + same(319.5, 53, 'CO₃²⁻') + same(55, 123, 'Na⁺') + same(55, 193, 'Ca²⁺') +
    lab(174.5, 110, 'tan', 'soluble') + lab(319.5, 110, 'tan', 'soluble') + lab(174.5, 180, 'tan', 'soluble') + lab(319.5, 180, 'không tan', 'insoluble'), 230);
  var FOAM = [['A', 38], ['B', 80], ['C', 12]];
  var foamPic = card(FOAM.map(function (f, i) { return foamTube(75 + i * 125, f[1], 172) + same(75 + i * 125, 206, f[0]); }).join(''), 222);
  var filterPic = card([['A', 'Giữ cát, bùn', 'Stops sand, mud'], ['B', 'Giữ Ca²⁺, thả Na⁺', 'Keeps Ca²⁺, gives Na⁺'], ['C', 'Giữ mùi, chất màu', 'Holds smells, dyes']].map(function (r, i) {
    var y = 12 + i * 66;
    return rect(12, y, 376, 58, '#ffffff', MUTED) + rect(20, y + 8, 48, 42, '#bae6fd', BLUE) + same(44, y + 37, r[0]) + lab(84, y + 26, r[1], r[2], INK, 'start');
  }).join(''), 212);
  var flaskPic = card(line('M150,64 h100 v112 q0,10 -10,10 h-80 q-10,0 -10,-10 Z', MUTED, 4, '#fecaca') + rect(166, 80, 68, 94, '#fef9c3', MUTED) + rect(166, 154, 68, 20, LIME, MUTED) + line('M182,64 v-18 h36 v18', MUTED, 4, '#e2e8f0') +
    rect(180, 14, 40, 22, '#a16207', INK) + lab(80, 118, 'Phích', 'Flask') + lab(327, 118, 'Giấm pha', 'Vinegar mix') + lab(327, 172, 'Cặn', 'Crust'), 212);

  function mc(id, kind, place, prompt, correct, good, distractors, explain, figure) {
    var options = distractors.map(function (o) { return { text: o[0], feedback: o[1] }; });
    options.splice(place, 0, { text: correct, correct: true, feedback: good });
    var out = { id: id, type: 'mcq', kind: kind, prompt: prompt, explain: explain, options: options };
    if (figure) out.figure = figure;
    return out;
  }

  var twoAlt = q('Hai cốc nước. Cốc Ca(HCO₃)₂ trong suốt vì muối đã tan. Cốc CaCO₃ có lớp trắng nằm ở đáy.', 'Two beakers. The Ca(HCO₃)₂ one is clear because the salt dissolved. The CaCO₃ one has a white layer at the bottom.');
  var boilAlt = q('Sơ đồ phản ứng Ca(HCO₃)₂ → CaCO₃ + CO₂ + H₂O. CaCO₃ bám vào ấm, CO₂ bay đi.', 'Diagram of the reaction Ca(HCO₃)₂ → CaCO₃ + CO₂ + H₂O. CaCO₃ sticks to the kettle, CO₂ flies away.');
  var groundAlt = q('Nước mưa ngấm qua lớp đất, qua đá vôi, thành nước ngầm có ion Ca²⁺ và Mg²⁺.', 'Rain seeps through soil and limestone and becomes groundwater with Ca²⁺ and Mg²⁺ ions.');
  var pipeAlt = q('Mặt cắt hai ống nước. Ống mới thông rộng. Ống đóng cặn chỉ còn một lỗ nhỏ ở giữa.', 'Two pipes cut across. The new one is wide open. The crusted one has only a small hole left in the middle.');
  var acidAlt = q('Ấm có cặn sủi bọt khi ngâm giấm, sau đó sạch cặn. Phương trình CaCO₃ + 2CH₃COOH → (CH₃COO)₂Ca + CO₂ + H₂O.', 'A crusted kettle fizzes in vinegar and ends up clean. Equation CaCO₃ + 2CH₃COOH → (CH₃COO)₂Ca + CO₂ + H₂O.');

  KL.registerLesson({
    id: 'c8-limescale', version: 1, minutes: 25,
    summary: q('Nước trong veo mà ấm vẫn đóng cặn. Con tìm ra muối nào gây cặn, vì sao đun mới thấy, và cách tẩy cặn an toàn.',
      'The water is clear, yet the kettle gets a crust. Find out which salt does it, why heating brings it out, and how to remove it safely.'),
    terms: [q('nước cứng', 'hard water'), q('cặn vôi', 'limescale'), q('muối carbonate', 'carbonate salt'), q('muối tan, muối không tan', 'soluble and insoluble salts'), q('phân huỷ', 'to decompose')],
    videos: [
      { kind: 'video', lang: 'vi', source: 'Thầy Thông - Tôi Yêu Hóa Học', verified: '2026-12-26', title: q('Vì sao ấm siêu tốc luôn có cặn trắng?', 'Why does an electric kettle always get a white crust?'), url: 'https://www.youtube.com/watch?v=wsdVepLsd4I' },
      { kind: 'video', lang: 'vi', source: 'FUNEX AT HOME - Thí nghiệm khoa học tại nhà', verified: '2026-12-26', title: q('Nước cứng làm giảm tác dụng của xà phòng', 'Hard water makes soap work less well'), url: 'https://www.youtube.com/watch?v=_iibi9LGC_Y' },
      { kind: 'video', lang: 'en', source: 'How your home works', verified: '2026-12-26', title: q('Nước cứng làm gì cái ấm của con?', 'What hard water does to your kettle'), url: 'https://www.youtube.com/watch?v=Xb1xXKj5o1c' }
    ],
    steps: {
      hook: {
        scenario: q('Nhà Minh dùng nước giếng, nhìn trong veo. Ấm chỉ để đun nước, không nấu gì khác. Vậy mà sau ba tháng, đáy ấm có một lớp trắng cứng, lau mãi không ra.',
          'Minh’s family uses well water that looks perfectly clear. The kettle only ever boils water. Yet after three months its bottom has a hard white layer that will not wipe off.'),
        figure: { svg: hookPic, alt: q('Chiếc ấm có lớp trắng ở đáy và dấu hỏi phía trên, cạnh đó là một cốc nước trong.', 'A kettle with a white layer at the bottom and a question mark above it, next to a glass of clear water.') },
        prompt: q('Con đoán xem, lớp trắng ấy từ đâu ra?', 'Where do you think the white layer comes from?'),
        options: [{ text: q('Bụi bẩn lẫn trong nước', 'Dirt mixed in the water') }, { text: q('Chất đã tan sẵn trong nước', 'Something dissolved in the water') }, { text: q('Kim loại của ấm bị gỉ', 'The metal of the kettle rusting') }],
        answer: 1,
        reveal: q('Nước giếng trong vẫn chứa những muối đã tan mà mắt không thấy. Khi đun, có muối biến thành chất mới, không tan nữa, bám chặt vào ấm. Đó là muối nào, và vì sao đun lên mới thấy?',
          'Clear well water still holds dissolved salts that you cannot see. On heating, one of them turns into something new that no longer dissolves and sticks to the kettle. Which salt is it, and why does it take heat?')
      },
      explore: {
        intro: q('Có hai trò. **Đun thử**: đoán khi nào thì thấy lớp trắng. **Tẩy cặn**: đoán xem cặn tan, cặn còn nguyên, hay phải dừng lại vì nguy hiểm. Con chọn một câu, đoán, rồi mới thấy kết quả. Mỗi câu chỉ tính lần đoán đầu tiên.',
          'There are two games. **Boil it**: guess when a white layer shows. **Remove the crust**: guess whether it dissolves, stays, or you must stop because of danger. Pick one, guess, then see the result. Only the first guess of each one counts.'),
        widget: 'c8-limescale/kettle-lab',
        tasks: [
          { id: 'boil-four', auto: true, text: q('Đun thử: đoán đúng ngay lần đầu 4 ấm.', 'Boil it: guess 4 kettles right the first time.') },
          { id: 'boil-all', auto: true, text: q('Vẫn trò đó: từ 4 câu đúng trở lên, có đủ cả ba loại kết quả.', 'Same game: 4 or more right, with all three kinds of result among them.') },
          { id: 'pour-four', auto: true, text: q('Tẩy cặn: đoán đúng ngay lần đầu 4 cách.', 'Remove the crust: guess 4 ways right the first time.') },
          { id: 'pour-all', auto: true, text: q('Vẫn trò đó: từ 4 câu đúng trở lên, có đủ cả ba loại kết quả.', 'Same game: 4 or more right, with all three kinds of result among them.') }
        ]
      },
      why: {
        blocks: [
          { type: 'chain', title: q('Từ nước trong thành cặn', 'From clear water to crust'), items: [
            { svg: groundPic, alt: groundAlt, text: q('Nước ngầm đi qua đá vôi, mang theo muối calcium, magnesium đã tan. Nước nhiều ion Ca²⁺, Mg²⁺ gọi là nước cứng.', 'Groundwater passes through limestone and carries off dissolved calcium and magnesium salts. Water rich in Ca²⁺ and Mg²⁺ is called hard water.') },
            { svg: twoPic, alt: twoAlt, text: q('Cùng có calcium mà khác nhau. Ca(HCO₃)₂ tan trong nước, còn CaCO₃ hầu như không tan.', 'Both contain calcium, yet they differ. Ca(HCO₃)₂ dissolves in water, while CaCO₃ hardly dissolves at all.') },
            { svg: boilPic, alt: boilAlt, text: q('Đun nóng thì Ca(HCO₃)₂ phân huỷ: Ca(HCO₃)₂ → CaCO₃ + CO₂ + H₂O. CaCO₃ không tan nên bám vào ấm.', 'Heat decomposes it: Ca(HCO₃)₂ → CaCO₃ + CO₂ + H₂O. The CaCO₃ does not dissolve, so it sticks to the kettle.') }
          ] },
          { type: 'check', question: mc('c8ls-c1', 'explain', 2, q('Cô đun sôi thật kĩ một ấm nước chỉ chứa Ca(HCO₃)₂, rồi lọc bỏ hết cặn. Cô lấy chính nước đã lọc ấy đun lại. Lần này thế nào?', 'A teacher boils water containing only Ca(HCO₃)₂ very thoroughly, then filters off all the solid. She boils that same filtered water again. What happens?'),
            q('Hầu như không có thêm cặn', 'Hardly any new crust forms'), q('Ca(HCO₃)₂ đã phân huỷ ở lần đun đầu.', 'The Ca(HCO₃)₂ broke down the first time.'), [
              [q('Lại có cặn như lần đầu', 'As much crust as the first time'), q('Muốn có cặn thì phải có chất để phân huỷ. Sau lần đun đầu, chất ấy còn không?', 'Crust needs something to break down. Is that still there after the first boiling?')],
              [q('Có nhiều cặn hơn hẳn lần đầu', 'More crust than before'), q('Con thử hỏi calcium cho phần cặn thêm này lấy ở đâu ra.', 'Ask yourself where the calcium for all that extra crust would come from.')]
            ], q('Mỗi phần Ca(HCO₃)₂ chỉ phân huỷ được một lần. Ấm ở nhà đóng cặn ngày một dày vì mỗi ngày ta lại rót nước mới vào.', 'Each bit of Ca(HCO₃)₂ can only break down once. A kettle at home gets thicker crust because fresh water goes in every day.')) },
          { type: 'chain', title: q('Nước cứng gây phiền gì?', 'What trouble does it cause?'), items: [
            { svg: soapPic, alt: q('Hai ống nước lắc với xà phòng. Nước mềm nhiều bọt. Nước cứng ít bọt, có váng trắng lơ lửng.', 'Two tubes shaken with soap. Soft water has a lot of foam. Hard water has little foam and white bits floating in it.'),
              text: q('Ca²⁺ kết hợp với xà phòng thành váng trắng không tan. Vì thế nước cứng ít bọt và tốn xà phòng.', 'Ca²⁺ joins with soap to make a white scum that does not dissolve. So hard water foams less and uses more soap.') },
            { svg: pipePic, alt: pipeAlt, text: q('Cặn làm ống nước nóng hẹp lại. Trong ấm, cặn cản nhiệt nên đun lâu hơn, tốn điện hơn.', 'Crust narrows hot-water pipes. In a kettle it slows the heat, so boiling takes longer and uses more energy.') }
          ] },
          { type: 'callout', kind: 'myth', text: q('Nước cứng là nước độc? Không phải. WHO không đặt giới hạn sức khoẻ cho độ cứng. Nước đạt chuẩn mà cứng thì vẫn uống được.', 'Is hard water poisonous? No. WHO sets no health limit for hardness. Hard water that meets the drinking standard is fine to drink.') },
          { type: 'callout', kind: 'myth', text: q('Nước trong là nước sạch? Chưa chắc. Muối đã tan thì mắt không thấy, chất độc đã tan cũng vậy. Nước giếng phải xét nghiệm mới biết.', 'Is clear water always clean? Not always. You cannot see dissolved salts, or dissolved poisons. Well water needs a lab test.') },
          { type: 'chain', title: q('Tẩy cặn bằng acid yếu', 'Use a weak acid'), items: [
            { svg: acidPic, alt: acidAlt, text: q('Giấm có acetic acid. Acid này biến CaCO₃ thành muối tan, kèm bọt khí CO₂. Citric acid trong chanh cũng làm được.', 'Vinegar contains acetic acid. It turns CaCO₃ into a soluble salt, with bubbles of CO₂. Citric acid from lemons works too.') },
            { svg: stepPic, alt: q('Ba bước: rút phích điện, ngâm giấm pha nước trong ấm, tráng kĩ dưới vòi nước.', 'Three steps: unplug, soak with vinegar and water, rinse well under the tap.'),
              text: q('Rút điện, chờ ấm nguội. Ngâm giấm pha nước tới khi sạch. Tráng kĩ, đun nước sạch rồi đổ bỏ 2–3 lần.', 'Unplug and let it cool. Soak in vinegar and water until clean. Rinse well, then boil clean water and throw it away 2–3 times.') }
          ] },
          { type: 'callout', kind: 'warning', text: q('Phải làm cùng người lớn. Không dùng hydrochloric acid. Không trộn giấm với Javel hay nước tẩy bồn cầu. Ấm nhôm thì đừng ngâm lâu.', 'Only with an adult. Never use hydrochloric acid. Never mix vinegar with bleach or toilet cleaner. Do not soak an aluminium kettle for long.') },
          { type: 'check', question: mc('c8ls-c2', 'explain', 1, q('Giả sử cặn toàn là CaCO₃. Mẹ ngâm giấm pha loãng. Sau một giờ không còn bọt nào nữa, mà cặn vẫn còn một nửa. Nên làm gì?', 'Suppose the crust is all CaCO₃. Mum soaks it in diluted vinegar. After an hour there are no more bubbles, yet half the crust is left. What next?'),
            q('Đổ giấm cũ đi, ngâm bằng giấm mới', 'Pour it out and use fresh vinegar'), q('Hết bọt mà còn cặn nghĩa là acid đã hết.', 'No bubbles but crust left means the acid ran out.'), [
              [q('Chờ thêm vài giờ cho tan nốt', 'Wait a few more hours for the rest'), q('Phản ứng còn chạy thì phải thấy bọt CO₂. Bọt đã hết cho con biết điều gì?', 'If the reaction were still going, you would see CO₂. What does the lack of bubbles tell you?')],
              [q('Rót thêm nước cho đầy hơn', 'Add more water to fill it up'), q('Nước thêm vào có mang theo chất phản ứng được với CaCO₃ không?', 'Does the added water bring anything that reacts with CaCO₃?')]
            ], q('CaCO₃ và acid cùng bị dùng dần. Một trong hai hết là phản ứng dừng. Ở đây cặn vẫn còn, vậy phần hết là acid.', 'The CaCO₃ and the acid are used up together. When either runs out, the reaction stops. Crust is left here, so it was the acid that ran out.')) },
          { type: 'callout', kind: 'model', text: q('Trong bài, ta coi cặn là CaCO₃ cho gọn. Cặn thật thường lẫn thêm muối magnesium và vài chất khác.', 'To keep it simple, this lesson treats the crust as CaCO₃. Real crust often has magnesium salts and other things in it too.') }
        ]
      },
      summary: {
        figure: { svg: summaryPic, alt: q('Nước cứng có muối tan, đun nóng thành cặn CaCO₃ không tan; gặp giấm hoặc chanh, cặn thành muối tan và đổ đi được.', 'Hard water has a dissolved salt; heating turns it into insoluble CaCO₃ crust; vinegar or lemon turns the crust into a soluble salt you can pour out.') },
        keyPoints: [
          { svg: groundPic, alt: groundAlt, text: q('Nước cứng chứa nhiều ion Ca²⁺ và Mg²⁺.', 'Hard water has a lot of Ca²⁺ and Mg²⁺ ions.') },
          { svg: twoPic, alt: twoAlt, text: q('Ca(HCO₃)₂ tan, còn CaCO₃ hầu như không tan.', 'Ca(HCO₃)₂ dissolves; CaCO₃ hardly does.') },
          { svg: boilPic, alt: boilAlt, text: q('Đun nóng, Ca(HCO₃)₂ phân huỷ thành cặn CaCO₃.', 'Heat turns Ca(HCO₃)₂ into CaCO₃ crust.') },
          { svg: pipePic, alt: pipeAlt, text: q('Nước cứng làm hẹp ống, tốn điện, tốn xà phòng.', 'Hard water narrows pipes and wastes energy and soap.') },
          { svg: acidPic, alt: acidAlt, text: q('Acid yếu biến cặn thành muối tan và khí CO₂.', 'A weak acid turns crust into soluble salt and CO₂.') }
        ],
        links: [
          { lesson: 'c8-salts', note: q('Ở đó con học muối nào tan, muối nào không. Ở đây con thấy một muối tan biến thành muối không tan.', 'There you learned which salts dissolve. Here a soluble salt turns into an insoluble one.') },
          { lesson: 'c8-reactions', note: q('Có chất mới thì có phản ứng hoá học. Cặn trong ấm chính là chất mới sinh ra khi đun.', 'A new substance means a chemical reaction. The crust is a new substance made by heating.') }
        ]
      },
      practice: {
        questions: [
          mc('c8ls-p1', 'connect', 0, q('Nối với bài Muối. Bột giặt thường có soda Na₂CO₃. Dựa vào bảng tính tan, vì sao soda giúp xà phòng ra nhiều bọt hơn trong nước cứng?', 'Linked to the Salts lesson. Washing powder often contains soda, Na₂CO₃. Use the solubility table: why does soda help soap foam better in hard water?'),
            q('Soda giữ Ca²⁺ trong một chất rắn', 'Soda locks Ca²⁺ into a solid'), q('Ca²⁺ gặp CO₃²⁻ thì tách ra khỏi nước.', 'Ca²⁺ meets CO₃²⁻ and leaves the water.'), [
              [q('Soda biến Ca²⁺ thành khí bay đi', 'Soda turns Ca²⁺ into a gas'), q('Con tìm trong bảng ô nào có Ca²⁺. Có ô nào ghi chất khí không?', 'Find the boxes with Ca²⁺ in the table. Does any of them mention a gas?')],
              [q('Soda làm Ca²⁺ tan tốt hơn nữa', 'Soda makes Ca²⁺ dissolve better'), q('Ca²⁺ còn tan thì nó còn phá xà phòng. Con xem lại ô Ca²⁺ với CO₃²⁻.', 'Dissolved Ca²⁺ goes on spoiling the soap. Look again at the box for Ca²⁺ and CO₃²⁻.')]
            ], q('Ca²⁺ và CO₃²⁻ tạo thành CaCO₃ lắng xuống. Trong nước còn Na⁺, mà muối của Na⁺ thì tan, không tạo váng với xà phòng.', 'Ca²⁺ and CO₃²⁻ make CaCO₃, which settles. Na⁺ is left in the water; its salts dissolve and make no scum with soap.'),
            { svg: saltTable, alt: q('Bảng tính tan. Na⁺ với Cl⁻: tan; Na⁺ với CO₃²⁻: tan; Ca²⁺ với Cl⁻: tan; Ca²⁺ với CO₃²⁻: không tan.', 'Solubility table. Na⁺ with Cl⁻: soluble; Na⁺ with CO₃²⁻: soluble; Ca²⁺ with Cl⁻: soluble; Ca²⁺ with CO₃²⁻: insoluble.') }),
          mc('c8ls-p2', 'find-error', 1, q('Nồi nước muối luộc rau bị cạn khô, đáy nồi trắng xoá. Huy nói: “Lại đóng cặn CaCO₃ rồi.” Chờ nồi nguội, thử thế nào thì thấy Huy sai?', 'A pot of salted water for vegetables boiled dry and its bottom is white. Huy says: “CaCO₃ crust again.” Once the pot is cool, which test shows Huy is wrong?'),
            q('Rót nước sạch vào, lớp trắng tan hết', 'Pour in clean water: the white all dissolves'), q('CaCO₃ hầu như không tan, muối ăn thì tan.', 'CaCO₃ hardly dissolves; table salt does.'), [
              [q('Sờ vào nồi khô, lớp trắng cứng và ráp', 'Touch the dry pot: the white is hard and rough'), q('Cặn vôi khô cũng cứng và ráp. Phép thử này có tách được hai chất không?', 'Dry limescale is hard and rough too. Can this test tell the two apart?')],
              [q('Soi đèn vào nồi, lớp trắng phủ kín đáy', 'Shine a light in: the white covers the bottom'), q('Chất nào phủ kín đáy thì trông cũng vậy. Con cần một tính chất khác nhau.', 'Either substance could cover the bottom. You need a property that differs.')]
            ], q('Muối ăn không phân huỷ khi đun, chỉ ở lại khi nước bay hơi hết. Gặp nước nó lại tan. Lớp trắng trong nồi không phải lúc nào cũng là cặn vôi.', 'Table salt does not break down on boiling; it is just left behind when the water goes. Add water and it dissolves again. Not every white layer is limescale.')),
          { id: 'c8ls-p3', type: 'order', kind: 'explain',
            prompt: q('Trong hang đá vôi, nhũ đá dài ra dù không ai đun nước. Ca(HCO₃)₂ vẫn biến thành CaCO₃, chỉ là rất chậm. Con xếp các việc theo thứ tự.', 'In a limestone cave, stalactites grow although nobody heats the water. Ca(HCO₃)₂ still turns into CaCO₃, only very slowly. Put the events in order.'),
            items: [{ text: q('Nước mưa ngấm qua đất, lấy thêm khí CO₂', 'Rain seeps through soil and picks up CO₂') }, { text: q('Nước có CO₂ hoà tan dần đá vôi', 'The water with CO₂ slowly dissolves limestone') }, { text: q('Giọt nước đọng ở trần hang, CO₂ thoát ra', 'A drop hangs from the cave roof and loses CO₂') }, { text: q('CaCO₃ tách khỏi giọt nước, bám lại trên trần', 'CaCO₃ comes out of the drop and stays on the roof') }],
            wrongFeedback: q('Con đi theo một giọt nước, từ mặt đất xuống tới hang. Calcium phải vào nước trước rồi mới ra được.', 'Follow one drop from the ground down to the cave. Calcium has to get into the water before it can come out.'),
            explain: q('Ở ấm, nhiệt đuổi CO₂ đi rất nhanh. Ở hang, CO₂ tự thoát ra từ từ. Cả hai nơi đều để lại CaCO₃, nên cặn ấm và nhũ đá có chung chất chính.', 'In a kettle, heat drives CO₂ out fast. In a cave, CO₂ escapes slowly by itself. Both leave CaCO₃, so kettle crust and stalactites share the same main substance.') },
          { id: 'c8ls-p4', type: 'numeric', kind: 'compute',
            prompt: q('Giả sử cứ 10 L nước giếng có 0,02 mol Ca(HCO₃)₂, đun sôi thì phân huỷ hết. Nhà con đun 3 L mỗi ngày. Sau 10 ngày, có bao nhiêu gam CaCO₃ (M = 100 g/mol) tách ra?', 'Suppose every 10 L of well water has 0.02 mol of Ca(HCO₃)₂, and boiling breaks all of it down. You boil 3 L a day. After 10 days, how many grams of CaCO₃ (M = 100 g/mol) have come out?'),
            answer: 6, tolerance: 0, unit: q('g', 'g'),
            commonErrors: [
              { value: 0.06, feedback: q('Đây là số mol. Đề hỏi khối lượng tính bằng gam.', 'That is the number of moles. The question asks for grams.') },
              { value: 0.6, feedback: q('Con mới tính cho một ngày. Đề hỏi mấy ngày?', 'That is for one day only. How many days does the question ask about?') },
              { value: 9.72, feedback: q('Con nhân với khối lượng mol của Ca(HCO₃)₂. Chất nào mới là chất tách ra?', 'You used the molar mass of Ca(HCO₃)₂. Which substance is the one that comes out?') }
            ],
            wrongFeedback: q('Con làm từng bước: tổng số lít nước, số mol muối tan, rồi xem tỉ lệ trong phương trình.', 'Go step by step: total litres, moles of the dissolved salt, then the ratio in the equation.'),
            explain: q('Mười ngày đun 30 L nước, gấp 3 lần 10 L, có 3 · 0,02 = 0,06 mol Ca(HCO₃)₂. Tỉ lệ 1 : 1 nên có 0,06 mol CaCO₃, nặng 0,06 · 100 = 6 g. Ngoài đời, một phần trôi theo nước uống nên ấm bám ít hơn.', 'Ten days means 30 L, three times 10 L, so 3 · 0.02 = 0.06 mol of Ca(HCO₃)₂. The ratio is 1 : 1, so 0.06 mol of CaCO₃, which is 0.06 · 100 = 6 g. In real life some of it leaves with the water, so less sticks.') },
          mc('c8ls-p5', 'what-if', 0, q('Bình có một bát giấm vừa đủ để tẩy sạch cặn. Bạn mách: “Khuấy baking soda NaHCO₃ vào giấm trước, sủi bọt càng mạnh càng sạch.” Nếu Bình làm theo thì sao?', 'Binh has a bowl of vinegar, just enough to remove the crust. A friend says: “Stir baking soda, NaHCO₃, into it first. More fizz, more cleaning.” What if Binh does that?'),
            q('Cặn tan được ít hơn', 'Less crust dissolves'), q('Baking soda đã dùng mất một phần acid.', 'The baking soda has used up some of the acid.'), [
              [q('Cặn tan được nhiều hơn', 'More crust dissolves'), q('Bọt sủi trong bát là do acid phản ứng với chất nào? Cặn đã được đụng tới chưa?', 'What is the acid reacting with while the bowl fizzes? Has it touched the crust yet?')],
              [q('Cặn tan được như cũ', 'The same amount dissolves'), q('Giấm sủi bọt trong bát rồi thì lượng acid có còn y nguyên không?', 'After fizzing in the bowl, is there still as much acid in the vinegar?')]
            ], q('NaHCO₃ + CH₃COOH → CH₃COONa + CO₂ + H₂O. Bọt nhiều thật, nhưng acid đã hết bớt trước khi gặp cặn. Bọt là dấu hiệu acid đang bị dùng đi.', 'NaHCO₃ + CH₃COOH → CH₃COONa + CO₂ + H₂O. It does fizz a lot, but acid is used up before it meets the crust. Bubbles are a sign of acid being spent.')),
          mc('c8ls-p6', 'real-world', 2, q('Phích nước của bà đã nguội, đáy có cặn vôi. Chị rót giấm pha nước vào để ngâm qua đêm, tay đang cầm cái nút. Con nhắc chị điều gì?', 'Grandma’s vacuum flask is cool and has limescale at the bottom. Your sister pours in vinegar and water to soak overnight, and is holding the stopper. What do you remind her?'),
            q('Để hở miệng phích suốt lúc ngâm', 'Leave the flask open while it soaks'), q('Khí CO₂ sinh ra cần có lối thoát.', 'The CO₂ that forms needs a way out.'), [
              [q('Đậy thật chặt cho giấm khỏi bay hơi', 'Close it tightly to keep the vinegar in'), q('Con nhớ lại phản ứng: ngoài muối và nước còn sinh ra gì nữa?', 'Recall the reaction: besides a salt and water, what else is made?')],
              [q('Đậy chặt rồi lắc mạnh cho mau sạch', 'Close it and shake hard to clean faster'), q('Lắc thì phản ứng nhanh hơn thật. Vậy chất khí sinh ra sẽ dồn vào đâu?', 'Shaking does speed it up. Then where will the gas that forms go?')]
            ], q('Trong bình kín, khí CO₂ dồn lại làm áp suất tăng, có thể đẩy bật nút hoặc làm vỡ bình. Tẩy cặn bằng acid thì luôn để hở, rồi tráng thật kĩ.', 'In a closed container CO₂ builds up and the pressure rises. It can shoot the stopper out or break the flask. Always leave it open when you use an acid, then rinse very well.'),
            { svg: flaskPic, alt: q('Mặt cắt một cái phích đựng giấm pha nước, đáy có cặn, cái nút đang ở phía trên miệng phích.', 'A vacuum flask cut open, holding vinegar and water, crust at the bottom, the stopper held above its mouth.') })
        ]
      },
      apply: {
        intro: q('Giờ con dùng những gì vừa hiểu để chọn nước, chọn lõi lọc và góp ý cho người khác.', 'Now use what you know to choose water, choose a filter and give advice.'),
        questions: [
          mc('c8ls-a1', 'real-world', 1, q('Ba nguồn nước đều đạt chuẩn để uống, chỉ khác nhau lượng Ca(HCO₃)₂. Lắc cùng lượng nước với cùng số giọt xà phòng, được hình này (giả sử). Quán trà nên chọn nguồn nào để ấm ít đóng cặn nhất?', 'Three water sources all meet the drinking standard and differ only in Ca(HCO₃)₂. Equal amounts are shaken with the same drops of soap, as in the picture (made-up data). Which should a tea shop choose to get the least crust?'),
            q('Nguồn B', 'Source B'), q('Nhiều bọt nhất nghĩa là ít Ca²⁺ nhất.', 'The most foam means the least Ca²⁺.'), [
              [q('Nguồn A', 'Source A'), q('Con so chiều cao lớp bọt của cả ba ống. Ca²⁺ làm bọt nhiều lên hay ít đi?', 'Compare the foam in all three tubes. Does Ca²⁺ give more foam or less?')],
              [q('Nguồn C', 'Source C'), q('Ít bọt không có nghĩa là ít muối. Xà phòng trong ống này đã đi đâu?', 'Little foam does not mean little salt. Where did the soap in this tube go?')]
            ], q('Ca²⁺ biến xà phòng thành váng nên bọt ít đi. Nguồn B còn nhiều bọt nhất, tức là ít Ca(HCO₃)₂ nhất, đun lên ít cặn nhất.', 'Ca²⁺ turns soap into scum, so there is less foam. Source B keeps the most foam, so it has the least Ca(HCO₃)₂ and leaves the least crust.'),
            { svg: foamPic, alt: q('Ba ống nghiệm có mực nước bằng nhau. Lớp bọt ở ống A cao vừa, ống B cao nhất, ống C thấp nhất.', 'Three test tubes with the same water level. The foam is medium in A, highest in B and lowest in C.') }),
          mc('c8ls-a2', 'real-world', 1, q('Nước nhà Lan trong, không mùi, đạt chuẩn để uống, nhưng ấm đóng cặn rất nhanh. Cửa hàng có ba lõi lọc như hình. Muốn ấm bớt cặn thì chọn lõi nào?', 'Lan’s water is clear, has no smell and meets the drinking standard, but the kettle crusts up very fast. A shop has the three filters in the picture. Which one will cut the crust?'),
            q('Lõi B', 'Filter B'), q('Lõi này lấy đúng ion tạo ra cặn.', 'It removes the very ion that makes the crust.'), [
              [q('Lõi A', 'Filter A'), q('Nước nhà Lan vốn đã trong. Thứ gây cặn đang ở dạng hạt hay đã tan?', 'Lan’s water is already clear. Is the cause of the crust in grains, or dissolved?')],
              [q('Lõi C', 'Filter C'), q('Nước không mùi mà vẫn đóng cặn. Lõi này có đụng tới muối calcium không?', 'The water has no smell yet still leaves crust. Does this filter touch calcium salts?')]
            ], q('Lõi B đổi Ca²⁺ lấy Na⁺. Muối của Na⁺ đều tan nên đun không thành cặn. Nước sau lõi này có thêm một ít sodium. Ai phải ăn nhạt thì hỏi bác sĩ trước khi uống hằng ngày.', 'Filter B swaps Ca²⁺ for Na⁺. Sodium salts dissolve, so heating leaves no crust. The water then has a little more sodium. Anyone on a low-salt diet should ask a doctor before drinking it daily.'),
            { svg: filterPic, alt: q('Ba lõi lọc. A giữ cát, bùn. B giữ Ca²⁺ và thả Na⁺. C giữ mùi và chất màu.', 'Three filters. A stops sand and mud. B keeps Ca²⁺ and gives Na⁺. C holds smells and dyes.') }),
          { id: 'c8ls-a3', type: 'open', kind: 'real-world',
            prompt: q('Cô Hai bán trà nói: “Ấm đóng cặn vì nước bẩn. Cứ để cặn dày rồi tẩy một lần cho đỡ công. Ngâm giấm xong thì pha trà luôn.” Con chỉ ra ba chỗ chưa ổn và góp ý cách làm tốt hơn.', 'A tea seller says: “The kettle crusts up because the water is dirty. I let it get thick and then clean it once, to save work. After the vinegar I make tea right away.” Point out three problems and suggest a better way.'),
            points: [
              q('Cặn không phải do bẩn. Nước trong vẫn có Ca(HCO₃)₂ đã tan, đun nóng thì thành CaCO₃.', 'The crust is not dirt. Clear water can hold Ca(HCO₃)₂, which heat turns into CaCO₃.'),
              q('Cặn dày cản nhiệt, tốn điện, lại cần nhiều giấm hơn. Nên tẩy khi cặn còn mỏng.', 'Thick crust slows heat, wastes energy and needs more vinegar. Clean it while it is thin.'),
              q('Ngâm xong phải tráng kĩ, đun nước sạch rồi đổ bỏ 2–3 lần, sau đó mới pha trà.', 'After soaking, rinse well, boil clean water and throw it away 2–3 times, and only then make tea.')
            ],
            model: q('Cặn là CaCO₃, sinh ra từ Ca(HCO₃)₂ đã tan trong nước khi đun, nên nước trong vẫn có cặn. Cặn dày thì tốn điện, tốn giấm. Cô nên rút điện, chờ nguội, ngâm khi cặn còn mỏng, tráng kĩ, đun nước sạch đổ bỏ 2–3 lần. Muốn ít cặn thì lắp lõi lọc giữ Ca²⁺.',
              'The crust is CaCO₃. It forms on heating from Ca(HCO₃)₂ dissolved in the water, so even clear water leaves it. Thick crust means slow boiling, more energy and more vinegar. Unplug, let it cool and soak while the crust is thin. Then rinse well, and boil and throw away clean water 2–3 times. For less crust, fit a filter that keeps Ca²⁺.'),
            explain: q('Bài làm tốt nói được cặn từ đâu ra, vì sao không để dày, và phải làm gì trước khi dùng ấm lại.', 'A good answer says where the crust comes from, why not to let it get thick, and what to do before using the kettle again.') }
        ],
        mission: q('Lấy hai chai nhựa trong giống nhau. Một chai đựng nước máy hoặc nước giếng, chai kia đựng nước mưa sạch hay nước cất, bằng nhau. Hoà ít vụn xà phòng bánh vào nước ấm, đừng dùng nước rửa chén. Nhỏ vào mỗi chai 10 giọt, đậy nắp, lắc 10 cái rồi so lớp bọt. Con đoán trước xem chai nào nhiều bọt. Xong thì đổ đi, không uống.',
          'Take two identical clear plastic bottles. Put tap or well water in one and the same amount of clean rainwater or distilled water in the other. Dissolve a few shavings of bar soap in warm water; do not use dish liquid. Add 10 drops to each bottle, close, shake 10 times and compare the foam. Guess first which will foam more. Pour it away afterwards; do not drink it.')
      },
      review: {
        cards: [
          { id: 'c8ls-r1', front: q('Nước cứng là gì?', 'What is hard water?'), back: q('Nước chứa nhiều ion Ca²⁺, Mg²⁺ đã tan.', 'Water with a lot of dissolved Ca²⁺ and Mg²⁺ ions.') },
          { id: 'c8ls-r2', front: q('Phản ứng nào tạo ra cặn trong ấm?', 'Which reaction makes the crust in a kettle?'), back: q('Đun nóng: Ca(HCO₃)₂ → CaCO₃ + CO₂ + H₂O.', 'On heating: Ca(HCO₃)₂ → CaCO₃ + CO₂ + H₂O.') },
          { id: 'c8ls-r3', front: q('Lớp trắng trong nồi là muối ăn hay cặn vôi, thử thế nào?', 'Is the white layer in a pot table salt or limescale? How do you test?'), back: q('Chờ nguội rồi rót nước vào. Muối ăn tan, cặn vôi thì không.', 'Let it cool, then add water. Table salt dissolves; limescale does not.') },
          { id: 'c8ls-r4', front: q('Tẩy cặn ấm bằng gì, tránh gì?', 'What removes kettle crust, and what must you avoid?'), back: q('Giấm hoặc citric acid, làm cùng người lớn. Không dùng hydrochloric acid, không trộn với Javel.', 'Vinegar or citric acid, with an adult. No hydrochloric acid, and never mix with bleach.') },
          { id: 'c8ls-r5', front: q('Vì sao không đậy kín bình khi tẩy cặn bằng giấm?', 'Why not close a container while vinegar removes limescale?'), back: q('Phản ứng sinh khí CO₂, bình kín thì áp suất tăng, có thể bật nắp.', 'The reaction gives off CO₂. In a closed container the pressure rises and the lid may shoot off.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
