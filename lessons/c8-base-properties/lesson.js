/* KHTN 8: base. New lesson, 2026-12-26. Textbook used only for scope, terms and order; nothing copied.
 * Sources, read 2026-12-26:
 * - Red cabbage colours (pH 1 red, 2 pink, 4 violet, 6 purple, 8 indigo, 10 blue, 12 green, 14 yellow): Royal Horticultural Society,
 *   "Red Cabbage Indicator Colour Chart", https://www.rhs.org.uk/getmedia/386dd481-7d8c-43c0-b64e-ff66bf02dbe9/Res-L-Red-Cabbage-Indicator-Colour-Chart.pdf
 * - All alkalis are bases, not all bases are alkalis: University of Warwick, "Cabbage pH Indicator Experiment",
 *   https://warwick.ac.uk/fac/sci/chemistry/outreach/primary/cabbageindicator/cabbage_ph_indicator_experiment_instructions.pdf
 * - Sodium hydroxide: wash skin or eyes with water, keep washing until medical help comes; do not mix with other chemicals, with acids it reacts strongly and
 *   gives heat: UK Government, https://www.gov.uk/chemical-risks-to-human-health/sodium-hydroxide
 * - Chemical burn: running water 15 minutes or more, do not try to neutralise the chemical: MedlinePlus (US National Library of Medicine),
 *   https://medlineplus.gov/ency/article/000059.htm . The lesson says "at least 20 minutes": longer than this minimum, in line with "keep washing" above.
 * - Magnesium hydroxide, antacid; children only with the right product and dose, ask a doctor: MedlinePlus, https://medlineplus.gov/druginfo/meds/a601073.html
 * - Concrete: CO₂ reacts with Ca(OH)₂, pH falls to about 9, the steel is no longer protected: Concrete Society,
 *   https://www.concrete.org.uk/fingertips/carbonation-of-concrete/ . The three cores in the question are invented ("giả sử").
 * Mg(OH)₂ dissolves a little and its suspension is weakly basic, so Cu(OH)₂ and Fe(OH)₃ are the examples for "no colour". */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, T = S.t, card = S.card, arrow = S.arrow;
  var INK = '#1e293b', MUTED = '#475569', GREEN = '#0f766e', RED = '#b91c1c', BLUE = '#1d4ed8', ROSE = '#be185d';
  var PINK = '#f9a8d4', CLEAR = '#e8f1fb', COPPER = '#38bdf8';
  function q(vi, en) { return { vi: vi, en: en }; }
  function lab(x, y, vi, en, fill, anchor, size) { return T(x, y, vi, en, { size: size || 22, weight: 700, fill: fill || INK, anchor: anchor }); }
  function same(x, y, s, fill, anchor, size) { return lab(x, y, s, s, fill, anchor, size); }
  function rect(x, y, w, h, fill, stroke, cls) {
    return '<rect' + (cls ? ' class="' + cls + '"' : '') + ' x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="6" fill="' + fill + '" stroke="' + (stroke || 'none') + '" stroke-width="2"/>';
  }
  function line(d, color, w, fill) { return '<path d="' + d + '" fill="' + (fill || 'none') + '" stroke="' + (color || MUTED) + '" stroke-width="' + (w || 4) + '" stroke-linecap="round" stroke-linejoin="round"/>'; }
  /** beaker 2·w wide, liquid from top + 30 to top + 96 */
  function cup(cx, top, fluid, w) { w = w || 56; return rect(cx - w + 2, top + 30, 2 * w - 4, 66, fluid, null, 'liquid') + line('M' + (cx - w) + ',' + top + ' V' + (top + 98) + ' H' + (cx + w) + ' V' + top); }
  function dropper(cx, y, fill) { return line('M' + (cx - 7) + ',' + y + ' h14 v24 l-7,12 l-7,-12 Z', MUTED, 2.5, fill || '#fff') + '<circle cx="' + cx + '" cy="' + (y + 46) + '" r="4" fill="' + (fill || '#93c5fd') + '" stroke="' + MUTED + '" stroke-width="1.5"/>'; }
  function chip(x, y, w, s, fill) { return rect(x, y, w, 42, fill, MUTED) + same(x + w / 2, y + 29, s); }

  /* ---------- what a base is ---------- */
  var ionPic = card(rect(20, 52, 62, 42, '#fde68a', MUTED) + same(51, 81, 'Na⁺') + rect(82, 52, 62, 42, '#fbcfe8', MUTED) + same(113, 81, 'OH⁻') + lab(82, 128, 'NaOH rắn', 'Solid NaOH') + arrow(158, 74, 200, 74, GREEN) +
    rect(218, 40, 166, 118, '#e0f2fe', BLUE) + chip(230, 52, 62, 'Na⁺', '#fde68a') + chip(308, 104, 62, 'OH⁻', '#fbcfe8') + lab(301, 184, 'Trong nước', 'In water', BLUE), 214);
  var chargePic = card([['Na⁺', 1, 'NaOH'], ['Ca²⁺', 2, 'Ca(OH)₂'], ['Fe³⁺', 3, 'Fe(OH)₃']].map(function (r, i) {
    var y = 18 + i * 60, s = chip(14, y, 70, r[0], '#fde68a');
    for (var k = 0; k < r[1]; k++) s += chip(94 + k * 62, y, 58, 'OH⁻', '#fbcfe8');
    return s + same(338, y + 29, r[2]);
  }).join(''), 204);

  /* ---------- soluble or not ---------- */
  var solublePic = card(cup(105, 40, PINK) + cup(295, 40, CLEAR) + rect(241, 118, 108, 18, COPPER, null, 'solid') + same(105, 28, 'NaOH') + same(295, 28, 'Cu(OH)₂') +
    lab(105, 168, 'Hồng', 'Pink', ROSE) + lab(295, 168, 'Không màu', 'Colourless'), 204);
  var listPic = card(rect(12, 12, 184, 222, '#fce7f3', ROSE) + rect(204, 12, 184, 222, '#e2e8f0', MUTED) + lab(104, 42, 'Tan (kiềm)', 'Soluble', ROSE) + lab(296, 42, 'Không tan', 'Insoluble') +
    same(104, 98, 'NaOH, KOH') + same(104, 132, 'Ba(OH)₂') + same(104, 166, 'Ca(OH)₂') + lab(104, 194, '(tan ít)', '(slightly)') +
    ['Mg(OH)₂', 'Cu(OH)₂', 'Fe(OH)₂', 'Fe(OH)₃'].map(function (f, i) { return same(296, 98 + i * 34, f); }).join(''), 246);
  function strip(x, y, fill) { return rect(x, y, 74, 28, fill, INK); }
  var witnessPic = card(lab(285, 30, 'Phenolphthalein', 'Phenolphthalein dye') + line('M285,64 V100', MUTED, 3) + lab(186, 78, 'Quỳ tím', 'Litmus') +
    [['Acid', 'Acidic', '#dc2626', '#ffffff'], ['Trung tính', 'Neutral', '#7c3aed', '#ffffff'], ['Kiềm', 'Alkali', '#2563eb', PINK]].map(function (r, i) {
      var y = 112 + i * 58;
      return lab(12, y + 20, r[0], r[1], INK, 'start') + strip(160, y, r[2]) + strip(248, y, r[3]);
    }).join(''), 280);

  /* ---------- red cabbage scale: the eight colours of the RHS chart ---------- */
  var CAB = [[1, 'Đỏ', 'Red', '#ef4444'], [2, 'Hồng', 'Pink', '#f472b6'], [4, 'Tím hồng', 'Violet', '#c084fc'], [6, 'Tím', 'Purple', '#9333ea'],
    [8, 'Chàm', 'Indigo', '#4f46e5'], [10, 'Lam', 'Blue', '#0ea5e9'], [12, 'Lục', 'Green', '#22c55e'], [14, 'Vàng', 'Yellow', '#facc15']];
  var cabbagePic = card(CAB.map(function (c, i) {
    var x = 8 + (i % 4) * 97, y = i < 4 ? 12 : 124;
    return '<g data-ph="' + c[0] + '">' + rect(x, y, 93, 24, c[3], INK) + same(x + 46, y + 52, 'pH ' + c[0]) + lab(x + 46, y + 78, c[1], c[2], INK, null, 22) + '</g>';
  }).join(''), 236);

  /* ---------- a base meets an acid ---------- */
  var antacidPic = card(cup(100, 36, '#ffffff') + [[66, 84], [84, 104], [104, 80], [124, 100], [136, 78], [72, 118], [112, 120]].map(function (p) { return '<circle cx="' + p[0] + '" cy="' + p[1] + '" r="6" fill="#cbd5e1" stroke="' + MUTED + '" stroke-width="1.5"/>'; }).join('') +
    arrow(178, 92, 222, 92, GREEN) + same(200, 76, 'HCl') + cup(300, 36, CLEAR) + lab(100, 160, 'Trắng đục', 'Cloudy white') + lab(300, 160, 'Trong suốt', 'Clear') + same(200, 216, 'Mg(OH)₂ + 2HCl → MgCl₂ + 2H₂O', INK, null, 21), 232);
  var dropsPic = card([[70, PINK, 'Hồng', 'Pink'], [200, '#fce7f3', 'Hồng nhạt', 'Pale pink'], [330, CLEAR, 'Hết hồng', 'No pink']].map(function (c) {
    return dropper(c[0], 20) + cup(c[0], 58, c[1], 46) + lab(c[0], 186, c[2], c[3]);
  }).join('') + arrow(124, 122, 146, 122, GREEN) + arrow(254, 122, 276, 122, GREEN), 220);

  var summaryPic = card(rect(12, 12, 376, 60, '#fef3c7', '#b45309') + lab(200, 38, 'Kim loại nối với nhóm OH', 'A metal joined to OH') + arrow(200, 78, 200, 100, GREEN) +
    rect(12, 108, 184, 112, '#fce7f3', ROSE) + rect(204, 108, 184, 112, '#e2e8f0', MUTED) + lab(104, 136, 'Tan', 'Soluble', ROSE) + lab(104, 186, 'Có OH⁻', 'Gives OH⁻') + lab(296, 136, 'Không tan', 'Insoluble') + lab(296, 186, 'Màu y nguyên', 'No change') +
    arrow(104, 226, 104, 250, GREEN) + arrow(296, 226, 296, 250, GREEN) + rect(12, 258, 376, 64, '#dcfce7', GREEN) + lab(200, 284, 'Gặp acid: muối và nước', 'With acid: salt and water'), 334);

  /* ---------- hook and questions ---------- */
  var hookPic = card(cup(110, 52, '#9333ea', 62) + line('M250,56 q38,-26 76,0 l-8,26 h-60 Z', MUTED, 3, '#ffffff') + same(110, 32, '?', RED, null, 28) + lab(110, 176, 'Nước bắp cải', 'Cabbage water') + lab(292, 112, 'Baking soda', 'Baking soda powder'), 212);
  var cabbageCup = card(cup(200, 70, '#cbd5e1', 70) + same(200, 140, '?', INK, null, 28) + dropper(200, 22, '#ffffff') + lab(78, 48, 'Giấm', 'Vinegar') + lab(330, 140, 'pH 12', 'pH 12 now') , 190);
  /** cores: depth 1 cm = 20 units; colourless part first, then pink; steel bar at its own depth */
  var CORES = [['A', 3, 5], ['B', 4, 6], ['C', 2.5, 2]];
  var corePic = card(lab(200, 30, 'Mặt ngoài cột', 'Outside surface', BLUE) + CORES.map(function (c, i) {
    var x = 30 + i * 125, y = 64;
    return rect(x, y, 90, c[1] * 20, '#cbd5e1', null, 'plain') + rect(x, y + c[1] * 20, 90, 160 - c[1] * 20, PINK, null, 'pink') + rect(x, y, 90, 160, 'none', INK) +
      '<circle class="steel" cx="' + (x + 45) + '" cy="' + (y + c[2] * 20) + '" r="9" fill="#334155" stroke="#ffffff" stroke-width="2"/>' + same(x + 45, 254, c[0]);
  }).join(''), 270);

  function mc(id, kind, place, prompt, correct, good, distractors, explain, figure) {
    var options = distractors.map(function (o) { return { text: o[0], feedback: o[1] }; });
    options.splice(place, 0, { text: correct, correct: true, feedback: good });
    var out = { id: id, type: 'mcq', kind: kind, prompt: prompt, explain: explain, options: options };
    if (figure) out.figure = figure;
    return out;
  }

  var chargeAlt = q('Ba hàng: một Na⁺ với một OH⁻ là NaOH; một Ca²⁺ với hai OH⁻ là Ca(OH)₂; một Fe³⁺ với ba OH⁻ là Fe(OH)₃.', 'Three rows: one Na⁺ with one OH⁻ is NaOH; one Ca²⁺ with two OH⁻ is Ca(OH)₂; one Fe³⁺ with three OH⁻ is Fe(OH)₃.');
  var solubleAlt = q('Hai cốc đều có phenolphthalein. Cốc NaOH màu hồng. Cốc Cu(OH)₂ có chất rắn xanh lam ở đáy, nước phía trên không màu.', 'Two beakers, both with phenolphthalein. The NaOH one is pink. The Cu(OH)₂ one has blue solid at the bottom and colourless water above.');
  var witnessAlt = q('Bảng màu. Acid: quỳ đỏ, phenolphthalein không màu. Trung tính: quỳ tím, phenolphthalein không màu. Kiềm: quỳ xanh, phenolphthalein hồng.', 'Colour table. Acid: litmus red, phenolphthalein colourless. Neutral: litmus purple, phenolphthalein colourless. Alkali: litmus blue, phenolphthalein pink.');
  var antacidAlt = q('Cốc Mg(OH)₂ trắng đục, thêm HCl thì thành trong suốt. Phương trình Mg(OH)₂ + 2HCl → MgCl₂ + 2H₂O.', 'A cloudy white beaker of Mg(OH)₂ turns clear when HCl is added. Equation Mg(OH)₂ + 2HCl → MgCl₂ + 2H₂O.');
  var dropsAlt = q('Ba cốc nối tiếp nhau khi nhỏ dần HCl: hồng, hồng nhạt, rồi hết màu hồng.', 'Three beakers in a row as HCl is dripped in: pink, pale pink, then no pink.');

  KL.registerLesson({
    id: 'c8-base-properties', version: 1, minutes: 25,
    summary: q('Thuốc dạ dày và bột thông cống đều có base. Con học cách nhận ra base bằng công thức, bằng màu và bằng phản ứng với acid.',
      'Stomach tablets and drain cleaner both contain a base. Learn to spot a base by its formula, by colour and by its reaction with acid.'),
    terms: [q('base', 'base'), q('kiềm (base tan)', 'alkali (soluble base)'), q('nhóm hydroxide', 'hydroxide group'), q('chất chỉ thị màu', 'indicator'), q('phản ứng trung hoà', 'neutralisation')],
    videos: [
      { kind: 'video', lang: 'vi', source: 'Học trực tuyến OLM', verified: '2026-12-26', title: q('Base và thang pH, phần 1', 'Bases and the pH scale, part 1'), url: 'https://www.youtube.com/watch?v=5zmePD6JMAc' },
      { kind: 'video', lang: 'vi', source: 'Hóa học ABC', verified: '2026-12-26', title: q('Thí nghiệm HCl tác dụng với NaOH', 'Experiment: HCl reacts with NaOH'), url: 'https://www.youtube.com/watch?v=GyVuMJD4_Is' },
      { kind: 'video', lang: 'en', source: 'BeardedScienceGuy', verified: '2026-12-26', title: q('Nước bắp cải tím làm chất chỉ thị', 'Red cabbage juice as an indicator'), url: 'https://www.youtube.com/watch?v=4phd0XRMKHU' }
    ],
    steps: {
      hook: {
        scenario: q('Mẹ luộc bắp cải tím, nước luộc có màu tím. Con múc một cốc để nguội, rồi khuấy vào nửa thìa baking soda, thứ bột mẹ vẫn dùng làm bánh.',
          'Mum boils red cabbage and the water turns purple. You let a cup of it cool, then stir in half a spoon of baking soda, the powder she bakes with.'),
        figure: { svg: hookPic, alt: q('Cốc nước bắp cải màu tím có dấu hỏi phía trên, cạnh đó là một bát bột baking soda trắng.', 'A cup of purple cabbage water with a question mark above it, next to a bowl of white baking soda.') },
        prompt: q('Con đoán xem, nước trong cốc sẽ thế nào?', 'What do you think happens to the water?'),
        options: [{ text: q('Đỏ hơn trước', 'It turns redder') }, { text: q('Ngả sang xanh', 'It turns bluish') }, { text: q('Vẫn tím, chỉ nhạt đi', 'It stays purple, only paler') }],
        answer: 1,
        reveal: q('Nước ngả sang xanh. Bắp cải tím có chất màu đổi theo môi trường, nên dùng làm chất chỉ thị được. Baking soda tan ra tạo môi trường base. Vậy base là gì, và base nào cũng làm đổi màu như thế sao?',
          'The water turns bluish. The dye in red cabbage changes with its surroundings, so it works as an indicator. Dissolved baking soda makes the water basic. So what is a base, and does every base change colours like this?')
      },
      explore: {
        intro: q('Có hai trò. **Hai nhân chứng**: đoán màu của quỳ tím và phenolphthalein. **Đếm H⁺ và OH⁻**: đoán màu hồng còn hay hết. Con chọn một câu, đoán, rồi mới thấy kết quả. Mỗi câu chỉ tính lần đoán đầu tiên.',
          'There are two games. **Two witnesses**: guess the colours of litmus and phenolphthalein. **Count H⁺ and OH⁻**: guess whether the pink stays or goes. Pick one, guess, then see the result. Only the first guess of each one counts.'),
        widget: 'c8-base-properties/base-lab',
        tasks: [
          { id: 'pair-four', auto: true, text: q('Hai nhân chứng: đoán đúng ngay lần đầu 4 chất.', 'Two witnesses: guess 4 substances right the first time.') },
          { id: 'pair-all', auto: true, text: q('Vẫn trò đó: từ 4 câu đúng trở lên, có đủ cả ba loại kết quả.', 'Same game: 4 or more right, with all three kinds of result among them.') },
          { id: 'mix-four', auto: true, text: q('Đếm H⁺ và OH⁻: đoán đúng ngay lần đầu 4 cốc.', 'Count H⁺ and OH⁻: guess 4 beakers right the first time.') },
          { id: 'mix-all', auto: true, text: q('Vẫn trò đó: từ 4 câu đúng trở lên, có đủ cả ba loại kết quả.', 'Same game: 4 or more right, with all three kinds of result among them.') }
        ]
      },
      why: {
        blocks: [
          { type: 'chain', title: q('Nhìn công thức', 'Look at the formula'), items: [
            { svg: ionPic, alt: q('Bên trái, NaOH rắn gồm Na⁺ đứng cạnh OH⁻. Bên phải, trong nước, Na⁺ và OH⁻ tách rời nhau.', 'Left: solid NaOH, with Na⁺ next to OH⁻. Right: in water, Na⁺ and OH⁻ are apart.'),
              text: q('Base có nguyên tử kim loại liên kết với nhóm OH (hydroxide). Khi tan trong nước, base tạo ra ion OH⁻.', 'A base has metal atoms joined to OH (hydroxide) groups. When it dissolves in water, it gives OH⁻ ions.') },
            { svg: chargePic, alt: chargeAlt, text: q('Mỗi OH⁻ mang một điện tích âm. Ion kim loại mang mấy điện tích dương thì cần bấy nhiêu OH⁻.', 'Each OH⁻ carries one negative charge. A metal ion needs as many OH⁻ as it has positive charges.') }
          ] },
          { type: 'text', text: q('Đọc tên thì lấy tên kim loại rồi thêm hydroxide. NaOH là sodium hydroxide. Kim loại nhiều hoá trị phải ghi thêm hoá trị, như Fe(OH)₃ là iron(III) hydroxide.',
            'To name a base, say the metal, then hydroxide. NaOH is sodium hydroxide. If the metal has several valences, state which one: Fe(OH)₃ is iron(III) hydroxide.') },
          { type: 'check', question: mc('c8bs-c1', 'explain', 2, q('Ba nhãn lọ dưới đây có một base. Biết K và Ni là kim loại, công thức nào là base?', 'One of these three jar labels is a base. K and Ni are metals. Which formula is the base?'),
            q('Ni(OH)₂', 'Ni(OH)₂'), q('Có kim loại Ni, và Ni nối với nhóm OH.', 'It has the metal Ni, joined to OH groups.'), [
              [q('K₂CO₃', 'K₂CO₃'), q('Có kim loại K thật. Nhưng con tìm thử xem nhóm hydroxide nằm ở đâu.', 'It does have the metal K. But try to find the hydroxide group.')],
              [q('C₂H₄(OH)₂', 'C₂H₄(OH)₂'), q('Có chữ OH thật. Nhưng con xem nhóm OH đang nối với nguyên tố nào.', 'It does show OH. But check which element the OH is joined to.')]
            ], q('Base cần đủ cả hai phần, kim loại và nhóm OH. C₂H₄(OH)₂ có OH nối với carbon nên là một alcohol. K₂CO₃ là muối.', 'A base needs both parts, a metal and OH groups. In C₂H₄(OH)₂ the OH is joined to carbon, so it is an alcohol. K₂CO₃ is a salt.')) },
          { type: 'chain', title: q('Nhìn màu chất chỉ thị', 'Look at the indicator'), items: [
            { svg: solublePic, alt: solubleAlt, text: q('Base tan gọi là kiềm. Kiềm thả nhiều OH⁻ vào nước nên chỉ thị đổi màu. Cu(OH)₂ không tan nên nước vẫn không màu.', 'A soluble base is called an alkali. It puts plenty of OH⁻ in the water, so indicators change. Cu(OH)₂ does not dissolve, so nothing changes.') },
            { svg: listPic, alt: q('Hai cột. Tan: NaOH, KOH, Ba(OH)₂, còn Ca(OH)₂ tan ít. Không tan: Mg(OH)₂, Cu(OH)₂, Fe(OH)₂, Fe(OH)₃.', 'Two columns. Soluble: NaOH, KOH, Ba(OH)₂, with Ca(OH)₂ only slightly. Insoluble: Mg(OH)₂, Cu(OH)₂, Fe(OH)₂, Fe(OH)₃.'),
              text: q('Phần lớn base không tan. Con chỉ cần nhớ vài kiềm hay gặp ở cột bên trái.', 'Most bases do not dissolve. Just remember the few common alkalis on the left.') },
            { svg: witnessPic, alt: witnessAlt, text: q('Phenolphthalein chỉ báo được kiềm. Quỳ tím báo được cả acid, trung tính và kiềm.', 'Phenolphthalein only signals an alkali. Litmus tells acid, neutral and alkali apart.') },
            { svg: cabbagePic, alt: q('Tám màu của nước bắp cải tím: pH 1 đỏ, 2 hồng, 4 tím hồng, 6 tím, 8 chàm, 10 lam, 12 lục, 14 vàng.', 'Eight colours of red cabbage water: pH 1 red, 2 pink, 4 violet, 6 purple, 8 indigo, 10 blue, 12 green, 14 yellow.'),
              text: q('Nước bắp cải tím có nhiều màu nên cho biết pH vào khoảng nào. Màu ngoài đời có thể lệch một chút.', 'Red cabbage water has many colours, so it gives a rough pH. Real colours can be slightly different.') }
          ] },
          { type: 'callout', kind: 'myth', text: q('Phenolphthalein không màu thì là acid? Chưa chắc. Nước muối, nước lọc cũng không làm nó đổi màu. Con hỏi thêm quỳ tím.', 'Phenolphthalein stays colourless, so it is an acid? Not always. Salt water and plain water do not change it either. Ask litmus too.') },
          { type: 'callout', kind: 'myth', text: q('Làm quỳ hoá xanh thì là base? Chưa chắc. Baking soda NaHCO₃ là muối, nhưng dung dịch của nó vẫn có môi trường base.', 'It turns litmus blue, so it is a base? Not always. Baking soda, NaHCO₃, is a salt, yet its solution is basic.') },
          { type: 'chain', title: q('Cho gặp acid', 'Let it meet an acid'), items: [
            { svg: antacidPic, alt: antacidAlt, text: q('Base nào gặp acid cũng tạo muối và nước, kể cả Mg(OH)₂ không tan. Thuốc dạ dày làm bớt HCl nhờ vậy.', 'Soluble or not, a base reacts with an acid to give salt and water. Mg(OH)₂ in stomach medicine removes HCl this way.') },
            { svg: dropsPic, alt: dropsAlt, text: q('Mỗi giọt HCl lấy bớt OH⁻. Màu hồng mất hẳn khi kiềm vừa hết. Nhỏ thêm thì acid dư mà màu không báo.', 'Each drop of HCl removes some OH⁻. The pink goes when the alkali is used up. Extra drops leave acid, and no colour warns you.') }
          ] },
          { type: 'check', question: mc('c8bs-c2', 'explain', 0, q('Ống nghiệm dính cặn Cu(OH)₂ xanh lam. Cô tráng nước mấy lần vẫn không sạch. Cô nên ngâm ống vào đâu?', 'Blue Cu(OH)₂ is stuck inside a test tube. Rinsing with water several times does not help. What should the teacher soak it in?'),
            q('Dung dịch HCl loãng', 'Dilute HCl solution'), q('Cặn biến thành muối tan, tráng nước là trôi.', 'The solid becomes a soluble salt that rinses away.'), [
              [q('Dung dịch NaOH loãng', 'Dilute NaOH solution'), q('Cặn đã là base rồi. Con nghĩ xem base phản ứng với loại chất nào.', 'The solid is already a base. Think about what kind of substance bases react with.')],
              [q('Nước cất đun nóng', 'Hot distilled water'), q('Con xem Cu(OH)₂ nằm ở cột nào trong bảng tan và không tan.', 'See which column Cu(OH)₂ is in, soluble or insoluble.')]
            ], q('Cu(OH)₂ + 2HCl → CuCl₂ + 2H₂O. CuCl₂ tan trong nước nên trôi đi. Việc này để thầy cô làm.', 'Cu(OH)₂ + 2HCl → CuCl₂ + 2H₂O. CuCl₂ dissolves in water and washes away. This is a job for the teacher.')) },
          { type: 'callout', kind: 'warning', text: q('NaOH dính da, mắt: xả nước sạch ngay, ít nhất 20 phút, gọi người lớn và 115. Đừng bôi giấm lên. Con không đụng vào bột thông cống.', 'NaOH on skin or in eyes: rinse with clean water at once, at least 20 minutes, call an adult and 115. No vinegar on it. Do not touch drain cleaner.') },
          { type: 'callout', kind: 'model', text: q('“Không tan” là cách nói gọn. Mg(OH)₂ vẫn tan rất ít, nên cốc Mg(OH)₂ có thể làm phenolphthalein hơi hồng.', '“Insoluble” is a short way to say it. A tiny bit of Mg(OH)₂ does dissolve, so it can turn phenolphthalein faintly pink.') }
        ]
      },
      summary: {
        figure: { svg: summaryPic, alt: q('Base là kim loại nối với nhóm OH. Base tan cho OH⁻, base không tan thì chất chỉ thị không đổi màu. Cả hai gặp acid đều tạo muối và nước.', 'A base is a metal joined to OH. A soluble base gives OH⁻; with an insoluble one the indicator does not change. Both react with acid to give salt and water.') },
        keyPoints: [
          { svg: chargePic, alt: chargeAlt, text: q('Base gồm kim loại và nhóm OH, số OH bằng hoá trị kim loại.', 'A base is a metal plus OH groups, as many as its valence.') },
          { svg: solublePic, alt: solubleAlt, text: q('Chỉ base tan (kiềm) mới làm đổi màu chất chỉ thị.', 'Only soluble bases (alkalis) change an indicator.') },
          { svg: witnessPic, alt: witnessAlt, text: q('Phenolphthalein không màu thì hỏi thêm quỳ tím.', 'If phenolphthalein is colourless, ask litmus too.') },
          { svg: antacidPic, alt: antacidAlt, text: q('Base nào gặp acid cũng tạo muối và nước.', 'Any base with an acid gives salt and water.') },
          { svg: dropsPic, alt: dropsAlt, text: q('Màu hồng vừa mất là lúc kiềm vừa hết.', 'The pink goes just when the alkali runs out.') }
        ],
        links: [
          { lesson: 'c8-acids-bases', note: q('Ở đó con dùng quỳ tím và thang pH. Ở đây con biết thêm vì sao có base không làm quỳ đổi màu.', 'There you used litmus and the pH scale. Here you learn why some bases leave litmus unchanged.') },
          { lesson: 'c8-salts', note: q('Base gặp acid tạo ra muối. Bài Muối cho con biết muối đó còn làm được gì.', 'A base and an acid make a salt. The Salts lesson shows what that salt can do next.') }
        ]
      },
      practice: {
        questions: [
          mc('c8bs-p1', 'find-error', 1, q('Thanh lắc bột Fe(OH)₃ nâu đỏ với nước rồi nhúng quỳ tím. Quỳ vẫn tím. Thanh viết: “Fe(OH)₃ không phải base.” Thanh đã bỏ qua điều gì?', 'Thanh shakes red-brown Fe(OH)₃ powder with water and dips in litmus. It stays purple. Thanh writes: “Fe(OH)₃ is not a base.” What did Thanh overlook?'),
            q('Quỳ chỉ thử được base đã tan', 'Litmus only tests a dissolved base'), q('Fe(OH)₃ nằm yên ở dạng bột, nên quỳ không gặp OH⁻.', 'Fe(OH)₃ stays as powder, so litmus meets no OH⁻.'), [
              [q('Quỳ phải ngâm lâu hơn mới hoá xanh', 'Litmus needs a longer dip to turn blue'), q('Ngâm lâu thì trong nước có thêm ion OH⁻ nào không?', 'Would waiting put any more OH⁻ ions into the water?')],
              [q('Phải thử bằng phenolphthalein mới đúng', 'Phenolphthalein is the right test here'), q('Phenolphthalein cũng cần gặp OH⁻ trong nước. Con nhớ lại cốc Cu(OH)₂.', 'Phenolphthalein also needs OH⁻ in the water. Remember the Cu(OH)₂ beaker.')]
            ], q('Công thức Fe(OH)₃ có kim loại nối với OH nên đây là base. Muốn thử bằng phản ứng, cô cho bột vào acid, bột tan dần thành muối.', 'Fe(OH)₃ has a metal joined to OH, so it is a base. To test it by reaction, a teacher adds acid and the powder slowly turns into a dissolved salt.')),
          { id: 'c8bs-p2', type: 'order', kind: 'connect',
            prompt: q('Nối với bài thang pH. Cốc NaOH rất loãng pha nước bắp cải tím. Cô nhỏ giấm từ từ cho đến dư. Con xếp các màu theo thứ tự nhìn thấy.', 'Linked to the pH scale. Red cabbage water is in a very dilute NaOH solution. The teacher slowly drips in vinegar until there is too much. Put the colours in the order you would see them.'),
            figure: { svg: cabbageCup, alt: q('Một cốc nước có dấu hỏi về màu, nhãn pH 12, phía trên là ống nhỏ giọt đựng giấm.', 'A cup of water with a question mark for its colour, labelled pH 12, with a dropper of vinegar above it.') },
            items: [{ text: q('Xanh lục', 'Green') }, { text: q('Xanh lam', 'Blue') }, { text: q('Tím', 'Purple') }, { text: q('Hồng', 'Pink') }],
            wrongFeedback: q('Con xem lúc đầu cốc ở pH nào, rồi giấm kéo pH đi về phía nào. Màu đi lần lượt qua từng nấc.', 'Check the starting pH, then which way vinegar pulls it. The colour passes through each step in turn.'),
            explain: q('Giấm trung hoà bớt base nên pH giảm dần từ 12. Màu đi ngược bảng, từ lục qua lam, tím rồi tới hồng khi giấm dư.', 'Vinegar neutralises the base, so the pH falls from 12. The colours run backwards along the chart: green, blue, purple, then pink when vinegar is in excess.') },
          mc('c8bs-p3', 'explain', 2, q('Ba ống mất nhãn là HCl, NaCl và KOH loãng. Cô chỉ có phenolphthalein. Nhỏ vào cả ba, một ống hoá hồng. Làm gì tiếp để biết hai ống kia?', 'Three unlabelled tubes hold dilute HCl, NaCl and KOH. The teacher has only phenolphthalein. Added to all three, it turns one pink. What next, to identify the other two?'),
            q('Nhỏ ít dung dịch hồng vào từng ống kia', 'Add a little pink liquid to each of them'), q('Dung dịch hồng vừa tìm ra giờ thành thuốc thử.', 'The pink liquid you found is now a test liquid.'), [
              [q('Nhỏ thật nhiều phenolphthalein vào từng ống kia', 'Add much more phenolphthalein to each of them'), q('Phenolphthalein gặp HCl hay NaCl đều không màu. Thêm nữa có khác đi không?', 'Phenolphthalein is colourless in both HCl and NaCl. Would more of it change that?')],
              [q('Đổ hai ống kia vào nhau rồi xem màu', 'Mix the two with each other and look'), q('Đổ chung rồi thì còn biết ống nào là ống nào không?', 'Once they are mixed, can you still tell which was which?')]
            ], q('Ống hồng là KOH. Nhỏ vài giọt sang ống HCl thì màu hồng mất vì KOH bị trung hoà. Nhỏ sang ống NaCl thì màu hồng nhạt vẫn còn.', 'The pink one is KOH. A few drops lose their pink in HCl, because the KOH is neutralised. In NaCl a pale pink stays.')),
          mc('c8bs-p4', 'find-error', 1, q('Bảo viết phản ứng của một thuốc dạ dày: Al(OH)₃ + HCl → AlCl₃ + H₂O. Các chất đều đúng nhưng phương trình chưa cân bằng. Phải sửa thế nào?', 'A pupil writes the reaction of a stomach medicine: Al(OH)₃ + HCl → AlCl₃ + H₂O. All the substances are right, but it is not balanced. How should it be fixed?'),
            q('Đặt 3 trước HCl và đặt 3 trước H₂O', 'Put 3 before HCl and 3 before H₂O'), q('Ba nhóm OH cần ba H⁺, tạo ba phân tử nước.', 'Three OH groups need three H⁺ and make three waters.'), [
              [q('Đặt 3 trước HCl, giữ nguyên một H₂O', 'Put 3 before HCl and keep one H₂O'), q('Cl đã đủ. Giờ con đếm lại O ở hai bên.', 'Cl is fine now. Count the O atoms on both sides again.')],
              [q('Đổi AlCl₃ thành AlCl cho bớt Cl đi', 'Change AlCl₃ to AlCl to lose some Cl'), q('Khi cân bằng, con chỉ thêm hệ số. Đổi chỉ số là đổi sang chất khác.', 'Balancing only adds numbers in front. Changing a subscript makes a different substance.')]
            ], q('Al(OH)₃ + 3HCl → AlCl₃ + 3H₂O. Cứ nhìn số nhóm OH trong base là biết cần bao nhiêu H⁺.', 'Al(OH)₃ + 3HCl → AlCl₃ + 3H₂O. The number of OH groups in the base tells you how many H⁺ are needed.')),
          { id: 'c8bs-p5', type: 'numeric', kind: 'compute',
            prompt: q('Giả sử một viên thuốc dạ dày chứa 0,58 g Mg(OH)₂ (M = 58 g/mol). Viên thuốc này phản ứng hết được với bao nhiêu mol HCl?', 'Suppose a stomach tablet contains 0.58 g of Mg(OH)₂ (M = 58 g/mol). How many moles of HCl can it react with?'),
            answer: 0.02, tolerance: 0, unit: q('mol', 'mol'),
            commonErrors: [
              { value: 0.01, feedback: q('Đây là số mol Mg(OH)₂. Con xem một Mg(OH)₂ có mấy nhóm OH.', 'That is the moles of Mg(OH)₂. See how many OH groups one Mg(OH)₂ has.') },
              { value: 0.005, feedback: q('Con đang chia đôi. Mỗi Mg(OH)₂ cần nhiều hơn hay ít hơn một HCl?', 'You halved it. Does each Mg(OH)₂ need more or less than one HCl?') }
            ],
            wrongFeedback: q('Con làm hai bước: đổi gam Mg(OH)₂ ra mol, rồi dùng tỉ lệ trong phương trình.', 'Two steps: change grams of Mg(OH)₂ to moles, then use the ratio in the equation.'),
            explain: q('0,58 : 58 = 0,01 mol Mg(OH)₂. Mỗi Mg(OH)₂ cần 2 HCl nên cần 0,01 · 2 = 0,02 mol HCl.', '0.58 : 58 = 0.01 mol of Mg(OH)₂. Each Mg(OH)₂ needs 2 HCl, so 0.01 · 2 = 0.02 mol of HCl.') },
          mc('c8bs-p6', 'what-if', 0, q('Một cốc NaOH có phenolphthalein cần 20 giọt HCl thì hết hồng. Nếu cô đổ thêm nước cất cho đầy gấp đôi rồi mới nhỏ HCl, cần khoảng bao nhiêu giọt?', 'A beaker of NaOH with phenolphthalein needs 20 drops of HCl to lose its pink. If the teacher first doubles the volume with distilled water, about how many drops are needed?'),
            q('Vẫn khoảng 20 giọt', 'Still about 20 drops'), q('Thêm nước không thêm cũng không bớt OH⁻.', 'Water neither adds nor removes OH⁻.'), [
              [q('Chỉ khoảng 10 giọt', 'Only about 10 drops'), q('Dung dịch loãng hơn thật. Nhưng lượng NaOH trong cả cốc có bớt đi không?', 'It is more dilute. But is there any less NaOH in the whole beaker?')],
              [q('Phải khoảng 40 giọt', 'As many as 40 drops'), q('Thể tích gấp đôi, nhưng phần đổ thêm có chứa NaOH không?', 'The volume doubled, but does the added part contain any NaOH?')]
            ], q('HCl phản ứng với NaOH, không phản ứng với nước thêm vào. Lượng NaOH như cũ thì cần lượng HCl như cũ, chỉ có màu hồng nhạt hơn.', 'HCl reacts with the NaOH, not with the added water. The same NaOH needs the same HCl; only the pink looks paler.'))
        ]
      },
      apply: {
        intro: q('Giờ con dùng chất chỉ thị và phản ứng của base để ra quyết định.', 'Now use indicators and the reactions of bases to make decisions.'),
        questions: [
          mc('c8bs-a1', 'real-world', 2, q('Ca(OH)₂ trong bê tông giữ cho cốt thép khỏi gỉ. Kĩ sư khoan ba lõi, xịt phenolphthalein, được hình này (giả sử). Phải sửa nơi nào trước?', 'Ca(OH)₂ in concrete protects the steel from rust. An engineer drills three cores and sprays phenolphthalein, giving this picture (made-up data). Which place must be repaired first?'),
            q('Lõi C', 'Core C'), q('Thanh thép ở đây nằm trong phần không màu.', 'The steel here lies in the colourless part.'), [
              [q('Lõi A', 'Core A'), q('Con tìm chấm tròn là thanh thép. Quanh nó là màu gì?', 'Find the dot that is the steel. What colour is around it?')],
              [q('Lõi B', 'Core B'), q('Phần không màu ở đây dày nhất. Nhưng nó đã tới thanh thép chưa?', 'The colourless part is thickest here. But has it reached the steel?')]
            ], q('Chỗ hồng còn Ca(OH)₂, thép còn được bảo vệ. CO₂ trong không khí ngấm vào, phản ứng hết Ca(OH)₂ từ ngoài vào trong. Ở lõi C, phần mất base tuy mỏng nhưng đã chạm tới thép.', 'Pink areas still have Ca(OH)₂, so the steel is protected. CO₂ from the air seeps in and uses up the Ca(OH)₂ from the outside. In core C that layer is thin, yet it has reached the steel.'),
            { svg: corePic, alt: q('Ba lõi bê tông, mặt ngoài ở trên. A: phần xám không màu dày 3 cm, thép sâu 5 cm. B: không màu 4 cm, thép sâu 6 cm. C: không màu 2,5 cm, thép sâu 2 cm. Phần dưới màu hồng.', 'Three concrete cores, outside surface at the top. A: grey colourless part 3 cm, steel at 5 cm. B: colourless 4 cm, steel at 6 cm. C: colourless 2.5 cm, steel at 2 cm. The lower part is pink.') }),
          mc('c8bs-a2', 'real-world', 1, q('Chậu rửa tắc, chú đã đổ bột thông cống chứa NaOH mà chưa thông. Chú định rót thêm chai tẩy bồn cầu chứa HCl để trung hoà. Con khuyên thế nào?', 'The sink is blocked. Your uncle has poured in drain cleaner with NaOH, but it is still blocked. Now he wants to add a toilet cleaner with HCl to neutralise it. What do you advise?'),
            q('Đừng rót, hỗn hợp dễ nóng và bắn lên', 'Do not: it may heat up and splash'), q('Trung hoà lượng nhiều, đặc thì toả nhiệt rất mạnh.', 'Neutralising a lot of strong stuff gives off much heat.'), [
              [q('Cứ rót, vì chỉ tạo ra muối và nước thôi', 'Go on: it only makes salt and water'), q('Sản phẩm thì hiền. Nhưng lúc phản ứng đang xảy ra trong ống hẹp thì sao?', 'The products are mild. But what happens while they react in a narrow pipe?')],
              [q('Rót từ từ, khi nào thông thì dừng tay', 'Pour slowly and stop when the pipe clears'), q('Trong ống cống kín, chú có biết còn bao nhiêu NaOH không?', 'Inside a closed pipe, can he tell how much NaOH is left?')]
            ], q('NaOH đặc gặp acid toả nhiều nhiệt, có thể bắn vào mặt. Không trộn hai chất tẩy rửa. Con đứng xa, nhắc chú đọc hướng dẫn trên nhãn hoặc gọi thợ và báo thợ biết đã đổ gì.', 'Strong NaOH and an acid give off a lot of heat and may splash into a face. Never mix two cleaners. Stand back, and remind him to read the label, or to call a plumber and say what was poured in.')),
          { id: 'c8bs-a3', type: 'open', kind: 'real-world',
            prompt: q('Bạn con nói: “NaOH trong bột thông cống và Mg(OH)₂ trong thuốc dạ dày đều là base, nên như nhau cả. Ợ chua thì cứ tự lấy thuốc uống.” Con trả lời bạn thế nào?', 'A friend says: “NaOH in drain cleaner and Mg(OH)₂ in stomach medicine are both bases, so they are the same. If you have heartburn, just take some.” What do you answer?'),
            points: [
              q('Giống nhau: đều có kim loại nối với OH, đều trung hoà HCl.', 'Same: both have a metal joined to OH and neutralise HCl.'),
              q('Khác nhau: NaOH tan hết, rất nhiều OH⁻, gây bỏng; Mg(OH)₂ hầu như không tan.', 'Different: NaOH dissolves, gives much OH⁻ and burns; Mg(OH)₂ hardly dissolves.'),
              q('Thuốc phải do người lớn đưa, đúng loại, đúng liều. Đau nhiều thì đi khám.', 'An adult gives medicine, right kind, right dose. If it hurts a lot, see a doctor.')
            ],
            model: q('Cả hai là base và đều trung hoà HCl. Nhưng NaOH tan hết, có rất nhiều OH⁻ nên gây bỏng nặng. Mg(OH)₂ hầu như không tan, phản ứng dần với acid. Dù vậy đó vẫn là thuốc, phải để người lớn đưa đúng loại, đúng liều. Hay ợ chua thì đi khám.',
              'Both are bases and neutralise HCl. But NaOH dissolves fully and gives so much OH⁻ that it burns badly. Mg(OH)₂ hardly dissolves and reacts bit by bit. It is still a medicine: an adult must give the right kind and dose. See a doctor if it keeps happening.'),
            explain: q('Cùng là base nhưng độ tan khác nhau nên tác dụng lên cơ thể khác hẳn. Bài làm tốt nói được cả hai điều đó.', 'Both are bases, but they dissolve very differently, so they affect the body differently. A good answer says both.') }
        ],
        mission: q('Nhờ người lớn ngâm bắp cải tím thái nhỏ trong nước nóng rồi lọc, để nguội. Rót vào ba cốc riêng, thêm vào mỗi cốc một thứ: nước baking soda, giấm, nước xà phòng. Con đoán màu trước, rồi xếp ba cốc theo pH. Không uống, không dùng chất tẩy mạnh.',
          'Ask an adult to soak chopped red cabbage in hot water, strain it and let it cool. Pour it into three separate cups and add one thing to each: baking soda water, vinegar, soapy water. Guess the colours first, then line the cups up by pH. Do not drink it, and use no strong cleaners.')
      },
      review: {
        cards: [
          { id: 'c8bs-r1', front: q('Nhìn công thức, làm sao nhận ra một base?', 'How do you spot a base from its formula?'), back: q('Có kim loại liên kết với nhóm OH.', 'It has a metal joined to OH groups.') },
          { id: 'c8bs-r2', front: q('Kiềm là gì?', 'What is an alkali?'), back: q('Là base tan được trong nước, như NaOH, KOH.', 'A base that dissolves in water, such as NaOH or KOH.') },
          { id: 'c8bs-r3', front: q('Phenolphthalein không màu cho biết điều gì?', 'What does colourless phenolphthalein tell you?'), back: q('Dung dịch không phải kiềm. Muốn biết acid hay trung tính thì dùng quỳ tím.', 'The solution is not an alkali. Use litmus to tell acid from neutral.') },
          { id: 'c8bs-r4', front: q('Base tác dụng với acid tạo ra gì?', 'What do a base and an acid make?'), back: q('Muối và nước, kể cả khi base không tan.', 'Salt and water, even if the base is insoluble.') },
          { id: 'c8bs-r5', front: q('NaOH bắn vào da thì làm gì trước tiên?', 'NaOH splashes on skin. What comes first?'), back: q('Xả nước sạch ngay, ít nhất 20 phút, gọi người lớn và 115.', 'Rinse with clean water at once, at least 20 minutes, and call an adult and 115.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
