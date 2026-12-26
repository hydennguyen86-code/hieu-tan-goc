/* Lesson: c9-lipid-sugars, v2. Sources read 2026-12-25:
 * - WHO, Healthy diet, fact sheet updated 26 Jan 2026 (unsaturated fats preferred; saturated below 10% and trans below 1% of energy; palm and coconut
 *   oil are named as sources of saturated fat; honey and fruit juice count as free sugars, below 10% of energy): https://www.who.int/news-room/fact-sheets/detail/healthy-diet
 * - FAO, Food and Nutrition Paper 77, chapter 3 (general Atwater factors: fat 9.0 kcal/g, carbohydrate 4.0 kcal/g): https://www.fao.org/4/y5022e/y5022e04.htm
 * - Los Angeles Fire Department, Cooking Safety (never water on burning grease; slide a lid over the pan, turn off the burner, leave it covered; get out if in doubt): https://lafd.org/cooking-safety
 * - University of Washington, Tollens' Test for Aldehydes (leftover reagent can form explosive silver fulminate, dispose of it at once): https://chem.washington.edu/lecture-demos/tollens-test-aldehydes
 * - Wikipedia, Invertase (enzyme of baker's yeast that breaks sucrose into glucose and fructose): https://en.wikipedia.org/wiki/Invertase
 * - Read only as search abstracts: The urinary excretion of sucrose ... after intravenous injection into normal men, 1937 (89-98% leaves in the urine; no enzyme in the
 *   blood that splits sucrose): https://scilit.com/publications/df13b4fe88b74d29e5871e18d90c2caa ; a 1967 study of sucrose infusions, J Clin Invest: https://www.jci.org/articles/view/105552
 * The four products of question a2 are invented ("giả sử").
 */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card;
  var INK = '#0f172a', RED = '#b91c1c', GREEN = '#166534', VIOLET = '#5b21b6', AMBER = '#92400e', SKY = '#0369a1';
  function q(vi, en) { return { vi: vi, en: en }; }
  function lab(x, y, vi, en, fill, size, anchor) { return S.t(x, y, vi, en, { size: size || 22, weight: 700, fill: fill || INK, anchor: anchor }); }
  function same(x, y, s, fill, size, anchor) { return lab(x, y, s, s, fill, size, anchor); }
  function box(x, y, w, h, fill, line) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="10" fill="' + fill + '" stroke="' + line + '" stroke-width="2.5"/>'; }
  function dots(list, cls) { return list.map(function (b) { return '<circle class="' + (cls || 'bubble') + '" cx="' + b[0] + '" cy="' + b[1] + '" r="' + b[2] + '" fill="#ffffff" stroke="#0369a1" stroke-width="2"/>'; }).join(''); }
  function poly(n, cx, cy, r, turn) {
    return Array.from({ length: n }, function (_, i) { var a = (turn + 360 * i / n) * Math.PI / 180; return (cx + r * Math.cos(a)).toFixed(1) + ',' + (cy + r * Math.sin(a)).toFixed(1); }).join(' ');
  }
  /* glucose = yellow hexagon, fructose = green pentagon */
  function glu(cx, cy, r) { return '<polygon class="glu" points="' + poly(6, cx, cy, r, 0) + '" fill="#fde047" stroke="#854d0e" stroke-width="3"/>'; }
  function fru(cx, cy, r) { return '<polygon class="fru" points="' + poly(5, cx, cy, r, -90) + '" fill="#86efac" stroke="#166534" stroke-width="3"/>'; }
  function pair(cx, cy, r) { return '<line x1="' + (cx - r) + '" y1="' + cy + '" x2="' + (cx + r) + '" y2="' + cy + '" stroke="#334155" stroke-width="4"/>' + glu(cx - 1.3 * r, cy, r) + fru(cx + 1.3 * r, cy, r); }

  /* ---------- pictures ---------- */
  var FLAME = 'fill="#fdba74" stroke="#ea580c" stroke-width="3"';
  var picHook = card('<path d="M40,84 H190 V150 A18,18 0 0 1 172,168 H58 A18,18 0 0 1 40,150 Z" fill="#94a3b8" stroke="#334155" stroke-width="3"/><path d="M28,84 H202" stroke="#334155" stroke-width="7" stroke-linecap="round"/>' +
    '<path d="M150,80 L176,20" stroke="#78350f" stroke-width="8" stroke-linecap="round"/>' + same(115, 136, '?', RED, 30) +
    [70, 115, 160].map(function (x) { return '<path d="M' + x + ',176 Q' + (x + 18) + ',198 ' + x + ',206 Q' + (x - 18) + ',198 ' + x + ',176 Z" ' + FLAME + '/>'; }).join('') +
    S.arrow(216, 126, 262, 126, '#64748b') + '<rect x="276" y="96" width="104" height="62" rx="16" fill="#fbcfe8" stroke="#9d174d" stroke-width="3"/><path d="M294,112 H352" stroke="#ffffff" stroke-width="5" stroke-linecap="round"/>' +
    dots([[292, 78, 9], [316, 66, 12], [344, 80, 8]]) + lab(328, 190, 'Xà phòng', 'Soap', '#9d174d'), 220);

  var picLipid = card('<rect x="54" y="20" width="26" height="20" rx="4" fill="#475569"/><path d="M54,42 H80 V58 L96,78 V134 H38 V78 L54,58 Z" fill="#fbbf24" stroke="#92400e" stroke-width="3"/>' + lab(67, 166, 'Dầu lạc', 'Peanut oil', AMBER) +
    '<path d="M150,80 L172,60 H252 L230,80 Z" fill="#fff7ed" stroke="#92400e" stroke-width="3"/><path d="M150,80 H230 V130 H150 Z" fill="#ffedd5" stroke="#92400e" stroke-width="3"/><path d="M230,80 L252,60 V110 L230,130 Z" fill="#fed7aa" stroke="#92400e" stroke-width="3"/>' + lab(200, 166, 'Mỡ lợn', 'Lard', AMBER) +
    '<path d="M280,110 Q330,54 384,110 Q330,146 280,110 Z" fill="#4ade80" stroke="#166534" stroke-width="3"/>' + dots([[318, 84, 9], [346, 88, 8]]) + lab(332, 166, 'Sáp lá', 'Leaf wax', GREEN), 200);

  var picFloat = card('<path d="M50,26 V160 A12,12 0 0 0 62,172 H178 A12,12 0 0 0 190,160 V26" fill="#ffffff" stroke="#334155" stroke-width="3"/><rect x="52" y="56" width="136" height="36" fill="#fbbf24"/><path d="M52,92 H188 V160 A10,10 0 0 1 178,170 H62 A10,10 0 0 1 52,160 Z" fill="#bae6fd"/>' +
    '<line x1="52" y1="92" x2="188" y2="92" stroke="#92400e" stroke-width="2.5"/>' + lab(208, 82, 'Dầu nhẹ hơn', 'Oil is lighter', AMBER, 22, 'start') + lab(208, 142, 'Nước', 'Water', SKY, 22, 'start'), 196);

  /* A fat molecule as a comb: one glycerol part, three –OOC– joints, three long tails R. */
  function tail(x, y, n) { var p = []; for (var i = 0; i <= n; i++) p.push((x + 14 * i) + ',' + (y + (i % 2 ? -7 : 7))); return '<polyline class="tail" points="' + p.join(' ') + '" fill="none" stroke="#92400e" stroke-width="4" stroke-linejoin="round"/>'; }
  var ROWS = [44, 96, 148];
  var picFat = card(box(22, 18, 84, 156, '#ddd6fe', '#6d28d9') + same(64, 104, 'C₃H₅', VIOLET) + ROWS.map(function (y) { return box(112, y - 22, 78, 44, '#fecaca', RED) + same(151, y + 8, 'OOC', RED) + tail(198, y, 9) + same(350, y + 8, 'R', AMBER); }).join('') +
    same(200, 210, '(RCOO)₃C₃H₅'), 226);
  var picSoap = card(box(10, 18, 148, 156, '#ddd6fe', '#6d28d9') + same(84, 104, 'C₃H₅(OH)₃', VIOLET, 21) + ROWS.map(function (y) { return box(168, y - 22, 56, 44, '#bbf7d0', GREEN) + same(196, y + 8, 'Na', GREEN) + box(230, y - 22, 70, 44, '#fecaca', RED) + same(265, y + 8, 'OOC', RED, 21) + tail(306, y, 3) + same(370, y + 8, 'R', AMBER); }).join('') +
    same(200, 208, '(RCOO)₃C₃H₅ + 3NaOH →') + same(200, 240, '3RCOONa + C₃H₅(OH)₃'), 256);

  /* Soap round an oil drop: tails inside the oil, heads in the water. */
  var soaps = Array.from({ length: 12 }, function (_, i) {
    var a = i * Math.PI / 6, c = Math.cos(a), s = Math.sin(a), at = function (r) { return [(120 + r * c).toFixed(1), (100 + r * s).toFixed(1)]; }, u = at(44), v = at(66), w = at(73);
    return '<line class="tail" x1="' + u[0] + '" y1="' + u[1] + '" x2="' + v[0] + '" y2="' + v[1] + '" stroke="#92400e" stroke-width="4"/><circle class="head" cx="' + w[0] + '" cy="' + w[1] + '" r="9" fill="#bbf7d0" stroke="#166534" stroke-width="2.5"/>';
  }).join('');
  var picWash = card('<rect x="8" y="8" width="384" height="184" rx="12" fill="#e0f2fe"/><circle cx="120" cy="100" r="60" fill="#fde68a" stroke="#92400e" stroke-width="2"/>' + soaps + lab(120, 108, 'Dầu', 'Oil', AMBER) +
    lab(226, 62, 'Đầu ưa nước', 'Water side', GREEN, 22, 'start') + lab(226, 112, 'Đuôi ưa dầu', 'Oily tail', AMBER, 22, 'start') + lab(226, 162, 'Nước', 'Water', SKY, 22, 'start'), 200);

  var picEnergy = card(lab(20, 38, '1 g chất béo', '1 g of fat', AMBER, 22, 'start') + '<rect class="bar" x="20" y="74" width="252" height="36" rx="4" fill="#fbbf24" stroke="#92400e" stroke-width="2"/>' + lab(282, 100, '9 kcal', 'is 9 kcal', AMBER, 22, 'start') +
    lab(20, 152, '1 g đường', '1 g of sugar', SKY, 22, 'start') + '<rect class="bar" x="20" y="188" width="112" height="36" rx="4" fill="#bae6fd" stroke="#0369a1" stroke-width="2"/>' + lab(142, 214, '4 kcal', 'is 4 kcal', SKY, 22, 'start'), 250);

  var grapes = [[74, 56], [100, 56], [126, 56], [87, 78], [113, 78], [100, 100]].map(function (p) { return '<circle cx="' + p[0] + '" cy="' + p[1] + '" r="14" fill="#a78bfa" stroke="#5b21b6" stroke-width="2.5"/>'; }).join('');
  var cane = [264, 294, 324].map(function (x, i) { return [22, 50, 78].map(function (y) { return '<rect x="' + x + '" y="' + (y + (i === 1 ? 6 : 0)) + '" width="18" height="28" rx="4" fill="#bef264" stroke="#4d7c0f" stroke-width="2.5"/>'; }).join(''); }).join('');
  var picCarb = card('<path d="M100,42 V18" stroke="#4d7c0f" stroke-width="5"/>' + grapes + cane + lab(100, 142, 'Đường glucose', 'Glucose', VIOLET) + same(100, 192, 'C₆H₁₂O₆') + same(100, 222, 'C₆(H₂O)₆', RED) +
    lab(302, 142, 'Saccharose', 'Sucrose', GREEN) + same(302, 192, 'C₁₂H₂₂O₁₁') + same(302, 222, 'C₁₂(H₂O)₁₁', RED), 240);

  var picSplit = card(pair(94, 60, 30) + S.arrow(172, 60, 226, 60, '#64748b') + same(199, 42, 'H₂O', SKY) + glu(268, 60, 30) + fru(346, 60, 30) +
    same(200, 136, 'C₁₂H₂₂O₁₁ + H₂O →') + same(200, 168, 'C₆H₁₂O₆ + C₆H₁₂O₆'), 186);

  var picSilver = card('<path d="M58,18 V122 A30,30 0 0 0 118,122 V18" fill="#ffffff" stroke="#334155" stroke-width="3"/><path d="M61,46 V122 A27,27 0 0 0 115,122 V46 Z" fill="#94a3b8"/><path d="M70,52 V120" stroke="#ffffff" stroke-width="7" stroke-linecap="round"/><path d="M106,52 V98" stroke="#e2e8f0" stroke-width="4" stroke-linecap="round"/>' +
    lab(148, 62, 'Bạc bám vào kính', 'Silver on the glass', INK, 22, 'start') + lab(148, 112, 'Ngâm nước nóng', 'In hot water', RED, 22, 'start') + same(200, 190, 'C₆H₁₂O₆ + Ag₂O →') + same(200, 222, 'C₆H₁₂O₇ + 2Ag'), 240);

  var picYeast = card('<path d="M84,20 V56 L44,132 A12,12 0 0 0 55,150 H145 A12,12 0 0 0 156,132 L116,56 V20" fill="#ffffff" stroke="#334155" stroke-width="3"/><path d="M67,92 L47,133 A9,9 0 0 0 55,147 H145 A9,9 0 0 0 153,133 L133,92 Z" fill="#fef3c7"/>' +
    [[72, 134], [96, 138], [122, 132], [84, 118]].map(function (p) { return '<ellipse class="yeast" cx="' + p[0] + '" cy="' + p[1] + '" rx="9" ry="6" fill="#fdba74" stroke="#9a3412" stroke-width="2"/>'; }).join('') + dots([[104, 112, 5], [96, 94, 6], [106, 70, 6], [96, 42, 7]]) +
    same(180, 54, 'CO₂↑', SKY, 22, 'start') + lab(180, 124, 'Nấm men', 'Yeast', '#9a3412', 22, 'start') + same(200, 188, 'C₆H₁₂O₆ →') + same(200, 220, '2C₂H₅OH + 2CO₂'), 238);

  var picBody = card('<rect x="10" y="16" width="380" height="76" fill="#ffedd5" stroke="#9a3412" stroke-width="3"/>' + pair(70, 54, 15) + pair(150, 54, 15) + lab(208, 48, 'Ruột non', 'Small intestine', '#9a3412', 22, 'start') +
    S.arrow(70, 98, 70, 144, '#64748b') + S.arrow(150, 98, 150, 144, '#64748b') + lab(176, 118, 'enzyme cắt đôi', 'enzyme cuts it', GREEN, 22, 'start') +
    '<rect x="10" y="150" width="380" height="76" fill="#fecaca" stroke="#b91c1c" stroke-width="3"/>' + glu(44, 188, 15) + fru(88, 188, 15) + glu(132, 188, 15) + fru(176, 188, 15) + lab(208, 182, 'Mạch máu', 'Blood vessel', RED, 22, 'start'), 242);

  var picUses = card('<ellipse cx="68" cy="62" rx="38" ry="46" fill="#e0f2fe" stroke="#64748b" stroke-width="6"/><path d="M50,62 L74,34 M58,80 L88,46" stroke="#ffffff" stroke-width="5" stroke-linecap="round"/>' + lab(68, 142, 'Gương', 'Mirror') +
    '<rect x="172" y="18" width="56" height="66" rx="10" fill="#dbeafe" stroke="#1d4ed8" stroke-width="3"/><path d="M200,84 V116" stroke="#1d4ed8" stroke-width="4"/><path d="M182,50 H218 M200,32 V68" stroke="#1d4ed8" stroke-width="5"/>' + lab(188, 142, 'Dịch truyền', 'IV drip', '#1d4ed8') +
    '<circle cx="332" cy="62" r="24" fill="#f9a8d4" stroke="#9d174d" stroke-width="3"/><path d="M308,62 L286,46 V78 Z M356,62 L378,46 V78 Z" fill="#fbcfe8" stroke="#9d174d" stroke-width="3"/>' + lab(332, 142, 'Bánh kẹo', 'Sweets', '#9d174d'), 176);

  /* p5: glycerol with three –OH, three fatty acids, nothing joined yet. */
  var picJoin = card(box(22, 18, 84, 156, '#ddd6fe', '#6d28d9') + same(64, 104, 'C₃H₅', VIOLET) + ROWS.map(function (y) { return box(112, y - 22, 58, 44, '#ffffff', '#6d28d9') + same(141, y + 8, 'OH', VIOLET) + same(193, y + 8, '+', INK) + box(216, y - 22, 96, 44, '#fecaca', RED) + same(264, y + 8, 'HOOC', RED) + same(338, y + 8, 'R', AMBER) + '<line x1="314" y1="' + y + '" x2="324" y2="' + y + '" stroke="#334155" stroke-width="3"/>'; }).join('') +
    lab(200, 206, 'Glycerol và acid béo', 'Glycerol and fatty acids', INK), 240);

  var picFire = card('<path d="M70,126 H250 L236,166 A10,10 0 0 1 226,172 H94 A10,10 0 0 1 84,166 Z" fill="#475569" stroke="#0f172a" stroke-width="3"/><path d="M250,134 H372" stroke="#0f172a" stroke-width="12" stroke-linecap="round"/>' +
    [[104, 70], [140, 44], [180, 36], [216, 66]].map(function (p) { return '<path d="M' + p[0] + ',' + p[1] + ' Q' + (p[0] + 26) + ',104 ' + p[0] + ',124 Q' + (p[0] - 26) + ',104 ' + p[0] + ',' + p[1] + ' Z" ' + FLAME + '/>'; }).join('') + lab(258, 88, 'Dầu cháy', 'Burning oil', RED, 22, 'start'), 190);

  var TABLE = [['A', 50, 0], ['B', 25, 4], ['C', 15, 0], ['D', 51, 3]];
  var picTable = card('<rect x="14" y="14" width="372" height="222" fill="#ffffff" stroke="#334155" stroke-width="2.5"/><rect x="14" y="14" width="372" height="64" fill="#fef3c7" stroke="#334155" stroke-width="2.5"/>' + lab(66, 42, 'Loại', 'Item') + lab(180, 42, 'Bão hoà', 'Saturated') + lab(308, 42, 'Dạng trans', 'Trans fat') +
    TABLE.map(function (r, i) { var y = 107 + 39 * i; return (i ? '<line x1="14" y1="' + (y - 28) + '" x2="386" y2="' + (y - 28) + '" stroke="#94a3b8" stroke-width="1.5"/>' : '') + same(66, y, r[0]) + same(180, y, r[1] + ' g') + same(308, y, r[2] + ' g'); }).join(''), 250);

  var picSummary = card(box(10, 12, 380, 222, '#fffbeb', AMBER) + lab(200, 44, 'Chất béo, một loại lipid', 'Fat, one kind of lipid', AMBER) + same(200, 100, '(RCOO)₃C₃H₅') + S.arrow(120, 110, 120, 146, '#64748b') + same(136, 136, '+ 3NaOH', RED, 22, 'start') + same(200, 172, '3RCOONa + C₃H₅(OH)₃') + lab(200, 202, 'xà phòng và glycerol', 'soap and glycerol', GREEN) +
    box(10, 248, 380, 318, '#ecfdf5', '#166534') + lab(200, 280, 'Saccharose, đường mía', 'Sucrose, cane sugar', GREEN) + same(200, 334, 'C₁₂H₂₂O₁₁') + S.arrow(90, 344, 90, 390, '#64748b') + lab(104, 362, '+ H₂O, acid/enzyme', '+ H₂O, acid or enzyme', RED, 22, 'start') +
    lab(200, 416, 'Glucose + fructose', 'Glucose and fructose', GREEN) + S.arrow(130, 448, 100, 480, '#64748b') + S.arrow(180, 448, 270, 480, '#64748b') +
    same(90, 506, 'Ag') + lab(90, 534, 'tráng bạc', 'silver mirror', SKY) + same(284, 506, 'C₂H₅OH + CO₂') + lab(284, 534, 'lên men', 'fermentation', SKY), 578);

  KL.registerLesson({
    id: 'c9-lipid-sugars',
    version: 2,
    minutes: 30,
    terms: [{"vi":"lipid","en":"lipid"},{"vi":"chất béo","en":"fat / oil"},{"vi":"phản ứng xà phòng hoá","en":"saponification"},{"vi":"glucose","en":"glucose"},{"vi":"saccharose","en":"saccharose (sucrose)"},{"vi":"phản ứng tráng bạc","en":"silver mirror reaction"}],
    summary: q('Dầu ăn, bánh xà phòng, chùm nho và cây mía có liên quan gì đến nhau? Cùng là đường, vì sao glucose và saccharose lại phản ứng khác nhau?', 'What links cooking oil, a bar of soap, a bunch of grapes and sugar cane? And if glucose and sucrose are both sugars, why do they react differently?'),
    steps: {
      hook: {
        scenario: q('Ngày xưa, nhiều gia đình tự nấu xà phòng trong một nồi lớn. Họ đun một thứ có sẵn trong bếp với nước tro, một chất kiềm.', 'Long ago, many families cooked their own soap in a big pot. They boiled something from the kitchen with ash water, which is alkaline.'),
        figure: { svg: picHook, alt: q('Một nồi đang đun trên lửa, trong nồi có dấu hỏi. Mũi tên chỉ sang bánh xà phòng.', 'A pot over a fire with a question mark in it. An arrow points to a bar of soap.') },
        prompt: q('Xà phòng rửa trôi được dầu mỡ. Vậy ngày xưa người ta nấu xà phòng từ thứ gì?', 'Soap washes grease away. So what did people make it from?'),
        options: [
          { text: q('Từ chính mỡ hoặc dầu ăn', 'From fat or cooking oil itself') },
          { text: q('Từ nước mía cô đặc lại', 'From thick boiled cane juice') },
          { text: q('Từ giấm và muối ăn', 'From vinegar and table salt') }
        ],
        answer: 0,
        reveal: q('Xà phòng làm từ chính mỡ hoặc dầu ăn. Chất kiềm cắt chất béo ra, được một chất mới có một đầu bám dầu, một đầu ưa nước. Nhờ vậy xà phòng kéo được dầu mỡ đi theo nước.', 'Soap is made from fat or cooking oil itself. The alkali cuts the fat apart. The new substance has one end that clings to oil and one end that likes water, so it can pull grease away with the water.')
      },
      explore: {
        intro: q('**Thử đường:** đoán xem glucose và saccharose phản ứng thế nào. **Thử chất béo:** đoán xem dầu, mỡ, sáp gặp chất khác thì sao. Mỗi câu chỉ tính lần đoán đầu. Đây là phòng thí nghiệm trên máy, con không làm thật ở nhà.', '**Test sugars:** guess how glucose and sucrose react. **Test fats:** guess what oil, lard and wax do with other substances. Only the first guess of each case counts. This is a lab on screen, not something to try at home.'),
        widget: 'c9-lipid-sugars/sugar-test',
        tasks: [
          { id: 'c9ls-t1', auto: true, text: q('Mở Thử đường. Đoán đúng ngay lần đầu ở 4 câu khác nhau.', 'Open Test sugars. Guess right the first time in 4 different cases.') },
          { id: 'c9ls-t2', auto: true, text: q('Mở Thử chất béo. Đoán đúng ngay lần đầu ở 4 câu khác nhau.', 'Open Test fats. Guess right the first time in 4 different cases.') }
        ]
      },
      why: {
        blocks: [
          {
            type: 'chain',
            title: q('Lipid và chất béo', 'Lipids and fats'),
            items: [
              { svg: picLipid, alt: q('Chai dầu lạc, miếng mỡ lợn và chiếc lá có lớp sáp đọng giọt nước.', 'A bottle of peanut oil, a piece of lard and a waxy leaf with drops of water.'),
                text: q('Lipid có trong tế bào sống, không tan trong nước, tan trong xăng, dầu hoả. Chất béo và sáp đều là lipid.', 'Lipids are found in living cells. They do not dissolve in water but dissolve in petrol. Fats and waxes are both lipids.') },
              { svg: picFat, alt: q('Phân tử chất béo như chiếc lược: phần C₃H₅ nối với ba nhóm OOC, mỗi nhóm có một đuôi R dài. Công thức (RCOO)₃C₃H₅.', 'A fat molecule like a comb: the C₃H₅ part joins three OOC groups, each with a long tail R. Formula (RCOO)₃C₃H₅.'),
                text: q('Chất béo là triester: một phần glycerol nối với ba acid béo. R là đuôi dài gồm C và H.', 'A fat is a triester: one glycerol part joined to three fatty acids. R is a long tail of C and H.') },
              { svg: picFloat, alt: q('Cốc nước có lớp dầu nằm trên, nước nằm dưới.', 'A glass with a layer of oil on top and water below.'),
                text: q('Các phân tử nước hút nhau mạnh, ít hút đuôi C–H, nên chất béo không tan. Chất béo nhẹ hơn nước nên nổi.', 'Water molecules pull hard on each other and little on C–H tails, so fat does not dissolve. It is lighter, so it floats.') },
              { svg: picSoap, alt: q('Chất béo bị cắt thành C₃H₅(OH)₃ và ba phần Na nối với OOC và R. (RCOO)₃C₃H₅ + 3NaOH → 3RCOONa + C₃H₅(OH)₃.', 'The fat is cut into C₃H₅(OH)₃ and three parts of Na joined to OOC and R. (RCOO)₃C₃H₅ + 3NaOH → 3RCOONa + C₃H₅(OH)₃.'),
                text: q('Xà phòng hoá: đun với NaOH, ba chỗ nối bị cắt, tạo muối của acid béo (xà phòng) và glycerol.', 'Saponification: heated with NaOH, all three joints are cut, giving salts of fatty acids (soap) and glycerol.') },
              { svg: picWash, alt: q('Giọt dầu trong nước có 12 phân tử xà phòng vây quanh, đuôi cắm vào dầu, đầu quay ra nước.', 'An oil drop in water with 12 soap molecules around it, tails in the oil, heads in the water.'),
                text: q('Đuôi xà phòng cắm vào dầu, đầu quay ra nước. Dầu bị chia thành giọt nhỏ rồi trôi theo nước.', 'Soap tails go into the oil and the heads face the water. The oil breaks into small drops and is carried away.') },
              { svg: picEnergy, alt: q('Hai thanh đúng tỉ lệ: 1 g chất béo khoảng 9 kcal, 1 g đường khoảng 4 kcal.', 'Two bars to scale: 1 g of fat gives about 9 kcal, 1 g of sugar about 4 kcal.'),
                text: q('Chất béo dự trữ năng lượng: 1 g cho khoảng 9 kcal, còn đường khoảng 4 kcal. Lipid cũng tạo nên màng tế bào.', 'Fat stores energy compactly: about 9 kcal per gram, against 4 kcal for sugar. Lipids also build cell membranes.') }
            ]
          },
          { type: 'callout', kind: 'warning', text: q('NaOH làm bỏng da và mắt. Thuốc tráng bạc để lâu có thể nổ. Chỉ làm ở phòng thí nghiệm của trường, có thầy cô, đeo kính và găng tay.', 'NaOH burns skin and eyes. Silver-mirror solution can explode if kept. Use them only in the school lab with a teacher, with goggles and gloves.') },
          { type: 'callout', kind: 'myth', text: q('“Dầu ăn và dầu mỏ là một loại.” Sai. Dầu ăn là chất béo, có nhóm –COO–. Dầu mỏ gồm các hydrocarbon, chủ yếu chỉ có C và H.', '“Cooking oil and petroleum are the same kind.” Wrong. Cooking oil is fat and has –COO– groups. Petroleum is mostly hydrocarbons, only C and H.') },
          {
            type: 'check',
            question: {
              id: 'c9ls-chk1', type: 'mcq', kind: 'explain',
              prompt: q('Xà phòng mềm dạng kem nấu bằng KOH thay cho NaOH. Đun chất béo (C₁₇H₃₅COO)₃C₃H₅ với dung dịch KOH dư thì được hai chất nào?', 'Soft, creamy soap is cooked with KOH in place of NaOH. Which two substances form when the fat (C₁₇H₃₅COO)₃C₃H₅ is heated with excess KOH solution?'),
              options: [
                { id: 'a', correct: true, text: q('C₁₇H₃₅COOK và C₃H₅(OH)₃', 'C₁₇H₃₅COOK and C₃H₅(OH)₃'), feedback: q('K đứng vào chỗ của Na, ba nhóm OH về với C₃H₅.', 'K takes the place of Na, and three OH groups go to C₃H₅.') },
                { id: 'b', text: q('C₁₇H₃₅COOH và C₃H₅(OH)₃', 'C₁₇H₃₅COOH and C₃H₅(OH)₃'), feedback: q('KOH còn dư. Một acid gặp base dư thì có còn là acid không?', 'There is KOH left over. Can an acid stay an acid when there is excess base?') },
                { id: 'c', text: q('C₁₇H₃₅OK và C₃H₅(COOH)₃', 'C₁₇H₃₅OK and C₃H₅(COOH)₃'), feedback: q('Con xem trong công thức chất béo, nhóm COO dính với C₁₇H₃₅ hay với C₃H₅.', 'Look at the fat formula: does COO belong with C₁₇H₃₅ or with C₃H₅?') },
                { id: 'd', text: q('C₁₇H₃₅COOK và C₃H₅(OK)₃', 'C₁₇H₃₅COOK and C₃H₅(OK)₃'), feedback: q('Cứ mỗi KOH có một K và một OH. K đã vào một chất, vậy OH đi đâu?', 'Each KOH has one K and one OH. If K goes into one product, where does OH go?') }
              ],
              explain: q('(C₁₇H₃₅COO)₃C₃H₅ + 3KOH → 3C₁₇H₃₅COOK + C₃H₅(OH)₃. Mỗi nhóm –COO– nhận một K, còn ba nhóm OH ghép với C₃H₅ thành glycerol.', '(C₁₇H₃₅COO)₃C₃H₅ + 3KOH → 3C₁₇H₃₅COOK + C₃H₅(OH)₃. Each –COO– group takes one K, and the three OH groups join C₃H₅ to make glycerol.')
            }
          },
          {
            type: 'chain',
            title: q('Glucose và saccharose', 'Glucose and sucrose'),
            items: [
              { svg: picCarb, alt: q('Chùm nho: glucose C₆H₁₂O₆, viết được C₆(H₂O)₆. Cây mía: saccharose C₁₂H₂₂O₁₁, viết được C₁₂(H₂O)₁₁.', 'Grapes: glucose C₆H₁₂O₆, also written C₆(H₂O)₆. Cane: sucrose C₁₂H₂₂O₁₁, also written C₁₂(H₂O)₁₁.'),
                text: q('Carbohydrate gồm C, H, O, thường có công thức chung Cₙ(H₂O)ₘ. Glucose và saccharose đều không màu, ngọt, tan tốt trong nước.', 'Carbohydrates contain C, H and O, usually Cₙ(H₂O)ₘ. Glucose and sucrose are both colourless, sweet and very soluble in water.') },
              { svg: picSplit, alt: q('Hình sáu cạnh nối với hình năm cạnh, gặp nước thì tách rời. C₁₂H₂₂O₁₁ + H₂O → C₆H₁₂O₆ + C₆H₁₂O₆.', 'A hexagon joined to a pentagon comes apart with water. C₁₂H₂₂O₁₁ + H₂O → C₆H₁₂O₆ + C₆H₁₂O₆.'),
                text: q('Saccharose là glucose (vàng) nối với fructose (xanh). Có acid và đun nóng, hoặc có enzyme, nước cắt được chỗ nối.', 'Sucrose is glucose (yellow) joined to fructose (green). With acid and heat, or with an enzyme, water cuts the link.') },
              { svg: picSilver, alt: q('Ống nghiệm có lớp bạc sáng. C₆H₁₂O₆ + Ag₂O → C₆H₁₂O₇ + 2Ag.', 'A test tube with a shiny silver layer. C₆H₁₂O₆ + Ag₂O → C₆H₁₂O₇ + 2Ag.'),
                text: q('Glucose tráng bạc được với AgNO₃ trong dung dịch NH₃, đun nóng nhẹ. Ag₂O là cách viết gọn của thuốc thử này.', 'Glucose gives a silver mirror with AgNO₃ in NH₃ solution, gently heated. Ag₂O is a short way to write this reagent.') },
              { svg: picYeast, alt: q('Bình có nấm men và bọt khí CO₂. C₆H₁₂O₆ → 2C₂H₅OH + 2CO₂.', 'A flask with yeast and CO₂ bubbles. C₆H₁₂O₆ → 2C₂H₅OH + 2CO₂.'),
                text: q('Nấm men làm glucose lên men thành ethylic alcohol. Nước mía cũng lên men, vì enzyme của nấm men cắt saccharose trước.', 'Yeast ferments glucose into ethanol. Cane juice ferments too, because an enzyme from the yeast cuts the sucrose first.') },
              { svg: picBody, alt: q('Trong ruột non, enzyme cắt saccharose thành hai đường nhỏ. Hai đường này đi vào mạch máu.', 'In the small intestine an enzyme cuts sucrose into two small sugars. These enter the blood vessel.'),
                text: q('Glucose theo máu đi nuôi tế bào. Khi con ăn đường mía, enzyme ở ruột non cắt đôi saccharose rồi đường mới vào máu.', 'Blood carries glucose to feed the cells. When you eat cane sugar, an enzyme in the small intestine cuts it before it enters the blood.') },
              { svg: picUses, alt: q('Tấm gương, túi dịch truyền và viên kẹo.', 'A mirror, an IV drip bag and a sweet.'),
                text: q('Glucose dùng để tráng gương, làm thuốc và dịch truyền. Saccharose chủ yếu dùng làm bánh kẹo, nước giải khát.', 'Glucose is used for mirrors, medicines and IV drips. Sucrose mostly goes into sweets and soft drinks.') }
            ]
          },
          { type: 'callout', kind: 'myth', text: q('“Mật ong là đường tự nhiên nên ăn bao nhiêu cũng được.” Chưa đúng. WHO khuyên hạn chế cả đường trong mật ong và nước ép quả.', '“Honey is natural sugar, so eat as much as you like.” Not so. WHO advises limiting the sugars in honey and fruit juice too.') },
          { type: 'callout', kind: 'tip', text: q('Cơ thể cần chất béo. WHO khuyên ưu tiên loại không bão hoà, có trong cá, các loại hạt; bớt loại bão hoà và tránh chất béo trans.', 'Your body needs fat. WHO advises choosing unsaturated fats, found in fish and nuts, with less saturated fat, and avoiding trans fat.') },
          {
            type: 'check',
            question: {
              id: 'c9ls-chk2', type: 'mcq', kind: 'explain',
              prompt: q('Cô có một dung dịch chưa biết là gì. Cô đun nóng nhẹ với AgNO₃ trong dung dịch NH₃, làm đúng cách mà không thấy lớp bạc. Kết luận nào chắc chắn?', 'A teacher has an unknown solution. She warms it with AgNO₃ in NH₃ solution, does it correctly and sees no silver layer. Which conclusion is certain?'),
              options: [
                { id: 'a', correct: true, text: q('Dung dịch không có glucose', 'The solution has no glucose'), feedback: q('Có glucose thì phải thấy bạc, nên con loại được glucose.', 'With glucose there would be silver, so you can rule it out.') },
                { id: 'b', text: q('Dung dịch có saccharose', 'The solution has sucrose'), feedback: q('Nước lã cũng không tạo lớp bạc. Vậy đã chắc trong đó có đường mía chưa?', 'Plain water gives no silver either. So are you sure cane sugar is there?') },
                { id: 'c', text: q('Dung dịch không có đường', 'The solution has no sugar'), feedback: q('Con nhớ lại trong phần Khám phá, có đường nào không tạo lớp bạc không?', 'Think back to the lab on screen. Was there a sugar that gave no silver?') },
                { id: 'd', text: q('Dung dịch có chất béo', 'The solution contains fat'), feedback: q('Chất béo có tan trong nước để thành dung dịch trong suốt không?', 'Does fat dissolve in water to make a clear solution?') }
              ],
              explain: q('Không có lớp bạc thì loại được glucose, nhưng chưa biết đó là gì. Trong đó có thể là saccharose, muối ăn hay chỉ là nước, phải thử thêm mới biết.', 'No silver rules out glucose, but does not tell you what it is. It could be sucrose, table salt or just water. You need more tests to know.')
            }
          }
        ]
      },
      summary: {
        figure: {
          svg: picSummary,
          alt: q('Chất béo (RCOO)₃C₃H₅ với 3NaOH cho xà phòng 3RCOONa và glycerol C₃H₅(OH)₃. Saccharose C₁₂H₂₂O₁₁ với H₂O cho glucose và fructose. Glucose tráng bạc cho Ag, lên men cho C₂H₅OH và CO₂.', 'Fat (RCOO)₃C₃H₅ with 3NaOH gives soap 3RCOONa and glycerol C₃H₅(OH)₃. Sucrose C₁₂H₂₂O₁₁ with H₂O gives glucose and fructose. Glucose gives Ag in the silver mirror test, and C₂H₅OH and CO₂ by fermentation.'),
          caption: q('Mỗi mũi tên là một phản ứng: chất phía trên biến thành chất phía dưới.', 'Each arrow is a reaction: what is above turns into what is below.')
        },
        keyPoints: [
          { svg: picFloat, alt: q('Dầu nằm trên nước.', 'Oil on top of water.'), text: q('Lipid không tan trong nước. Chất béo nhẹ hơn nước.', 'Lipids do not dissolve in water. Fat is lighter than water.') },
          { svg: picFat, alt: q('Phân tử chất béo có ba đuôi R.', 'A fat molecule with three R tails.'), text: q('Chất béo là triester của glycerol và acid béo.', 'Fat is a triester of glycerol and fatty acids.') },
          { svg: picSoap, alt: q('Chất béo và NaOH thành xà phòng và glycerol.', 'Fat and NaOH give soap and glycerol.'), text: q('Đun chất béo với NaOH được xà phòng và glycerol.', 'Heating fat with NaOH gives soap and glycerol.') },
          { svg: picSilver, alt: q('Lớp bạc trong ống nghiệm.', 'Silver layer in a test tube.'), text: q('Glucose tráng bạc được và lên men thành ethylic alcohol.', 'Glucose gives a silver mirror and ferments into ethanol.') },
          { svg: picSplit, alt: q('Saccharose tách làm hai đường.', 'Sucrose splitting into two sugars.'), text: q('Saccharose thuỷ phân thành glucose và fructose.', 'Sucrose is hydrolysed into glucose and fructose.') }
        ],
        links: [
          { lesson: 'c9-acetic-acid', note: q('Acid béo cũng có nhóm –COOH như acetic acid, nên cũng ghép với alcohol thành ester.', 'Fatty acids have a –COOH group like acetic acid, so they also join with alcohols to make esters.') }
        ]
      },
      practice: {
        questions: [
          {
            id: 'c9ls-p1', type: 'mcq', kind: 'explain',
            prompt: q('Bốn chất dưới đây đều có trong cơ thể sinh vật hoặc trong tự nhiên. Chỉ dựa vào công thức phân tử, chất nào có thể là một carbohydrate?', 'These four substances are found in living things or in nature. Going only by the molecular formula, which could be a carbohydrate?'),
            options: [
              { id: 'a', correct: true, text: q('C₅H₁₀O₅', 'C₅H₁₀O₅'), feedback: q('Số H gấp đôi số O, viết gọn được thành C₅(H₂O)₅.', 'H is twice O, so it can be written C₅(H₂O)₅.') },
              { id: 'b', text: q('C₁₈H₃₆O₂', 'C₁₈H₃₆O₂'), feedback: q('Có đủ C, H, O. Nhưng con thử gom H và O thành các nhóm H₂O xem có thừa H không.', 'It has C, H and O. But try grouping H and O into H₂O units: is any H left over?') },
              { id: 'c', text: q('C₃H₈O₃', 'C₃H₈O₃'), feedback: q('Gần giống rồi. Ba nguyên tử O cần mấy nguyên tử H để thành ba nhóm H₂O?', 'Very close. How many H atoms do three O atoms need to make three H₂O units?') },
              { id: 'd', text: q('C₅H₁₂', 'C₅H₁₂'), feedback: q('Con xem chất này còn thiếu nguyên tố nào so với đường.', 'Compare it with sugar: which element is missing?') }
            ],
            explain: q('C₅H₁₀O₅ là ribose, một đường có trong tế bào. C₁₈H₃₆O₂ là một acid béo, C₃H₈O₃ là glycerol, còn C₅H₁₂ là một alkane.', 'C₅H₁₀O₅ is ribose, a sugar found in cells. C₁₈H₃₆O₂ is a fatty acid, C₃H₈O₃ is glycerol and C₅H₁₂ is an alkane.')
          },
          {
            id: 'c9ls-p2', type: 'mcq', kind: 'find-error',
            prompt: q('Nam viết: “Thuỷ phân một phân tử saccharose được hai phân tử C₆H₁₂O₆. Cùng công thức thì cùng một chất, vậy được hai phân tử glucose.” Nam sai ở đâu?', 'Nam wrote: “Hydrolysing one sucrose molecule gives two molecules of C₆H₁₂O₆. Same formula means same substance, so we get two glucose molecules.” Where is the mistake?'),
            options: [
              { id: 'a', correct: true, text: q('Cùng công thức phân tử vẫn có thể là hai chất', 'One molecular formula can belong to two substances'), feedback: q('Các nguyên tử nối với nhau theo cách khác thì thành chất khác.', 'If the atoms are joined in another way, it is another substance.') },
              { id: 'b', text: q('Thuỷ phân 1 phân tử chỉ ra 1 phân tử đường', 'Hydrolysing 1 molecule gives only 1 sugar molecule'), feedback: q('Con đếm nguyên tử C: saccharose có 12, mỗi C₆H₁₂O₆ có 6.', 'Count the C atoms: sucrose has 12 and each C₆H₁₂O₆ has 6.') },
              { id: 'c', text: q('Saccharose không phản ứng được với nước', 'Sucrose cannot react with water at all'), feedback: q('Khi có acid và đun nóng, hoặc có enzyme, saccharose thay đổi thế nào?', 'With acid and heat, or with an enzyme, what happens to sucrose?') },
              { id: 'd', text: q('Công thức phân tử của glucose là C₁₂H₂₂O₁₁', 'The molecular formula of glucose is C₁₂H₂₂O₁₁'), feedback: q('Con xem lại hình chùm nho và cây mía, công thức này thuộc về đường nào.', 'Look back at the grapes and the cane. Which sugar has this formula?') }
            ],
            explain: q('Hai phân tử thu được là một glucose và một fructose. Chúng cùng công thức phân tử C₆H₁₂O₆ nhưng khác công thức cấu tạo.', 'The two molecules are one glucose and one fructose. They share the molecular formula C₆H₁₂O₆ but have different structures.')
          },
          {
            id: 'c9ls-p3', type: 'mcq', kind: 'what-if',
            prompt: q('Cô đun dung dịch saccharose với một ít H₂SO₄ loãng, để nguội, trung hoà hết acid, rồi mới làm phản ứng tráng bạc. Con sẽ thấy gì?', 'A teacher heats sucrose solution with a little dilute H₂SO₄, lets it cool, neutralises all the acid and only then does the silver mirror test. What will you see?'),
            options: [
              { id: 'a', correct: true, text: q('Có lớp bạc, vì trong ống đã có glucose', 'Silver forms, as there is now glucose in the tube'), feedback: q('Con đã nối hai phản ứng lại: thuỷ phân trước, tráng bạc sau.', 'You linked two reactions: hydrolysis first, then the silver mirror.') },
              { id: 'b', text: q('Không có bạc, vì saccharose không tráng bạc', 'No silver, as sucrose gives no silver mirror'), feedback: q('Trước khi thử, ống đã được đun với acid. Lúc này trong ống còn là saccharose không?', 'The tube was heated with acid before the test. Is it still sucrose in there?') },
              { id: 'c', text: q('Không có bạc, vì acid đã phá hết các đường', 'No silver, as the acid destroyed all the sugars'), feedback: q('Con viết phương trình của saccharose với nước. Vế phải có những chất nào?', 'Write the equation of sucrose with water. What is on the right side?') },
              { id: 'd', text: q('Có lớp bạc, vì H₂SO₄ phản ứng với AgNO₃', 'Silver forms, as H₂SO₄ reacts with AgNO₃'), feedback: q('Acid đã được trung hoà hết trước khi thử. Chất nào khác mới tạo ra bạc?', 'All the acid was neutralised before the test. What else could make the silver?') }
            ],
            explain: q('C₁₂H₂₂O₁₁ + H₂O → C₆H₁₂O₆ + C₆H₁₂O₆, cần acid và đun nóng. Glucose sinh ra tạo lớp bạc. Phải trung hoà acid vì phản ứng tráng bạc cần dung dịch NH₃.', 'C₁₂H₂₂O₁₁ + H₂O → C₆H₁₂O₆ + C₆H₁₂O₆, with acid and heat. The glucose formed gives the silver. The acid must be neutralised because the test needs NH₃ solution.')
          },
          {
            id: 'c9ls-p4', type: 'mcq', kind: 'compute',
            prompt: q('Một xưởng làm gương dùng phản ứng C₆H₁₂O₆ + Ag₂O → C₆H₁₂O₇ + 2Ag. Nếu 0,5 mol glucose phản ứng hết thì được bao nhiêu mol Ag?', 'A mirror workshop uses the reaction C₆H₁₂O₆ + Ag₂O → C₆H₁₂O₇ + 2Ag. If 0.5 mol of glucose reacts completely, how many moles of Ag form?'),
            options: [
              { id: 'a', correct: true, text: q('1,0 mol Ag', '1.0 mol Ag'), feedback: q('Cứ 1 mol glucose cho 2 mol Ag.', 'Each mole of glucose gives 2 moles of Ag.') },
              { id: 'b', text: q('0,5 mol Ag', '0.5 mol Ag'), feedback: q('Con nhìn lại hệ số đứng trước Ag trong phương trình.', 'Look again at the number in front of Ag in the equation.') },
              { id: 'c', text: q('0,25 mol Ag', '0.25 mol Ag'), feedback: q('Kết quả này ít hơn cả số mol glucose. Theo phương trình, mol Ag nhiều hơn hay ít hơn mol glucose?', 'This is less than the glucose. By the equation, are there more or fewer moles of Ag than of glucose?') },
              { id: 'd', text: q('2,0 mol Ag', '2.0 mol Ag'), feedback: q('Con đang tính cho 1 mol glucose. Đề cho bao nhiêu?', 'That is for 1 mol of glucose. How much does the question give?') }
            ],
            explain: q('Tỉ lệ mol glucose : Ag là 1 : 2, nên số mol Ag = 0,5 · 2 = 1,0 mol.', 'The mole ratio glucose : Ag is 1 : 2, so moles of Ag = 0.5 · 2 = 1.0 mol.')
          },
          {
            id: 'c9ls-p5', type: 'mcq', kind: 'connect',
            figure: { svg: picJoin, alt: q('Phần C₃H₅ của glycerol mang ba nhóm OH. Đối diện là ba phân tử acid béo HOOC–R, chưa nối với nhau.', 'The C₃H₅ part of glycerol carries three OH groups. Facing them are three fatty acid molecules HOOC–R, not joined yet.') },
            prompt: q('Ở bài Acetic acid, một nhóm –COOH ghép với một nhóm –OH thành ester và tách ra một phân tử nước. Khi một phân tử chất béo được ghép từ glycerol và acid béo thì tách ra mấy phân tử nước?', 'In the acetic acid lesson, one –COOH group and one –OH group join into an ester and one water molecule leaves. How many water molecules leave when one fat molecule is built from glycerol and fatty acids?'),
            options: [
              { id: 'a', correct: true, text: q('3 phân tử', '3 molecules'), feedback: q('Mỗi nhóm –OH của glycerol tạo một chỗ nối ester.', 'Each –OH group of glycerol makes one ester joint.') },
              { id: 'b', text: q('1 phân tử', '1 molecule'), feedback: q('Con đếm trên hình xem glycerol có mấy nhóm –OH cần ghép.', 'Count on the picture how many –OH groups of glycerol must be joined.') },
              { id: 'c', text: q('2 phân tử', '2 molecules'), feedback: q('Con thử vẽ từng chỗ nối. Có nhóm –OH nào còn trống không?', 'Draw each joint. Is any –OH group still free?') },
              { id: 'd', text: q('6 phân tử', '6 molecules'), feedback: q('Mỗi chỗ nối cần cả –COOH và –OH, hai nhóm này góp chung thành mấy phân tử nước?', 'Each joint needs both a –COOH and an –OH. How many water molecules do the two make together?') }
            ],
            explain: q('C₃H₅(OH)₃ + 3RCOOH ⇌ (RCOO)₃C₃H₅ + 3H₂O. Ba chỗ nối ester nên chất béo gọi là triester, “tri” nghĩa là ba.', 'C₃H₅(OH)₃ + 3RCOOH ⇌ (RCOO)₃C₃H₅ + 3H₂O. There are three ester joints, so a fat is called a triester. “Tri” means three.')
          },
          {
            id: 'c9ls-p6', type: 'mcq', kind: 'explain',
            prompt: q('Bác sĩ có thể truyền dung dịch glucose vào tĩnh mạch để nuôi cơ thể, nhưng không dùng saccharose thay thế. Vì sao?', 'Doctors can drip glucose solution into a vein to feed the body, but they do not use sucrose in its place. Why?'),
            options: [
              { id: 'a', correct: true, text: q('Trong máu không có enzyme cắt saccharose', 'Blood has no enzyme that cuts sucrose'), feedback: q('Truyền thẳng vào máu là bỏ qua ruột non, nơi có enzyme ấy.', 'A drip skips the small intestine, where that enzyme is.') },
              { id: 'b', text: q('Saccharose khó tan nên làm tắc mạch máu', 'Sucrose hardly dissolves and blocks the blood'), feedback: q('Con nhớ lại đường kính bỏ vào cốc nước rồi khuấy lên thì sao.', 'Think of stirring table sugar into a glass of water.') },
              { id: 'c', text: q('Saccharose không chứa năng lượng để dùng', 'Sucrose holds no energy that could be used'), feedback: q('Ăn đường mía vẫn có năng lượng. Vậy vào thẳng máu thì thiếu bước nào?', 'Eating cane sugar does give energy. So which step is missing with a drip?') },
              { id: 'd', text: q('Saccharose vào máu thì hoá thành chất béo', 'Sucrose turns into fat as soon as it is in blood'), feedback: q('Muốn cơ thể dùng được, saccharose phải bị cắt trước. Việc cắt xảy ra ở đâu?', 'The body must cut sucrose before using it. Where does the cutting happen?') }
            ],
            explain: q('Tế bào dùng được glucose ngay. Saccharose vào thẳng máu thì không được cắt, phần lớn bị thải qua nước tiểu. Truyền dịch là việc của nhân viên y tế, không tự làm ở nhà.', 'Cells can use glucose at once. Sucrose put straight into blood is not cut, and most of it leaves in the urine. Drips are for medical staff only, never at home.')
          }
        ]
      },
      apply: {
        intro: q('Con dùng điều vừa học để xử lí chảo dầu cháy, đọc nhãn và nhận biết hai loại đường.', 'Use what you have learned to deal with burning oil, read labels and tell two sugars apart.'),
        questions: [
          {
            id: 'c9ls-a1', type: 'mcq', kind: 'real-world',
            figure: { svg: picFire, alt: q('Chảo dầu trên bếp đang bốc cháy.', 'A pan of oil on fire on the stove.') },
            prompt: q('Chảo dầu rán bỗng bốc cháy, lửa còn nhỏ và nằm gọn trong chảo. Con đang đứng cạnh người lớn trong bếp. Cách nào đúng?', 'A frying pan of oil suddenly catches fire. The flames are small and stay in the pan. You are in the kitchen with an adult. Which is the right thing to do?'),
            options: [
              { id: 'a', correct: true, text: q('Tắt bếp, đậy kín chảo bằng nắp kim loại', 'Turn off the stove and cover the pan with a metal lid'), feedback: q('Lửa thiếu oxygen thì tắt, còn dầu vẫn nằm yên trong chảo.', 'Without oxygen the fire dies, and the oil stays in the pan.') },
              { id: 'b', text: q('Tắt bếp, dội ngay một ca nước lạnh vào chảo', 'Turn off the stove and pour cold water into the pan'), feedback: q('Nước nặng hơn dầu nên chìm xuống. Nước gặp dầu nóng vài trăm độ thì thành gì?', 'Water is heavier than oil, so it sinks. What does it turn into in oil at hundreds of degrees?') },
              { id: 'c', text: q('Bưng cả chảo ra bồn rửa rồi mở vòi nước', 'Carry the pan to the sink and turn on the tap'), feedback: q('Dầu đang cháy sóng sánh ra tay, ra sàn thì sao? Con nghĩ cả về vòi nước nữa.', 'What if burning oil spills on hands or the floor? Think about the tap too.') },
              { id: 'd', text: q('Để yên bếp, lấy quạt thổi mạnh cho lửa tắt', 'Leave the stove on and blow the fire out with a fan'), feedback: q('Quạt đưa thêm khí nào vào ngọn lửa? Còn bếp vẫn đang đun dầu.', 'Which gas does the fan bring to the flames? And the stove is still heating the oil.') }
            ],
            explain: q('Nước chìm dưới dầu, sôi bùng lên và hất dầu cháy ra khắp bếp. Đậy nắp xong thì để yên đến khi nguội hẳn. Nếu lửa lớn, cả nhà ra ngoài, đóng cửa và gọi 114.', 'Water sinks under the oil, boils violently and throws burning oil around the kitchen. Once the lid is on, leave it until the pan is cold. If the fire is big, everyone gets out, shuts the door and calls 114.')
          },
          {
            id: 'c9ls-a2', type: 'mcq', kind: 'real-world',
            figure: { svg: picTable, alt: q('Bảng chất béo trong 100 g. A: bão hoà 50 g, trans 0 g. B: 25 g và 4 g. C: 15 g và 0 g. D: 51 g và 3 g.', 'Table of fats in 100 g. A: 50 g saturated, 0 g trans. B: 25 g and 4 g. C: 15 g and 0 g. D: 51 g and 3 g.') },
            prompt: q('Mẹ nhờ con chọn một loại dầu hoặc bơ để nấu ăn hằng ngày. Giả sử trong 100 g mỗi loại có lượng chất béo như bảng. Con chọn loại nào?', 'Mum asks you to pick an oil or spread for everyday cooking. Suppose 100 g of each holds the fats in the table. Which one do you pick?'),
            options: [
              { id: 'a', correct: true, text: q('Loại C, nhãn ghi “Dầu ép từ hạt”', 'Item C, labelled “Pressed from seeds”'), feedback: q('Con đã so số liệu ở cả hai cột chứ không chỉ đọc lời quảng cáo.', 'You compared both columns and did not just read the slogans.') },
              { id: 'b', text: q('Loại A, nhãn ghi “100% từ thực vật”', 'Item A, labelled “100% from plants”'), feedback: q('Có dầu thực vật cũng nhiều chất béo bão hoà, như dầu dừa. Con so cột bão hoà xem.', 'Some plant oils are high in saturated fat, such as coconut oil. Compare the saturated column.') },
              { id: 'c', text: q('Loại B, nhãn ghi “Không cholesterol”', 'Item B, labelled “No cholesterol”'), feedback: q('Lời trên nhãn không nhắc đến chất béo trans. Con nhìn cột ấy trong bảng.', 'The slogan does not mention trans fat. Look at that column in the table.') },
              { id: 'd', text: q('Loại D, nhãn ghi “Thơm ngon vị bơ”', 'Item D, labelled “Rich buttery taste”'), feedback: q('Vị ngon không cho biết loại chất béo. Con xem hai con số của loại này.', 'Taste does not tell you the kind of fat. Check its two numbers.') }
            ],
            explain: q('Loại C ít chất béo bão hoà nhất và không có chất béo trans. Dùng loại nào cũng vừa phải, vì cơ thể cần chất béo nhưng không cần quá nhiều.', 'Item C has the least saturated fat and no trans fat. Use any of them in moderation: the body needs fat, but not too much.')
          },
          {
            id: 'c9ls-a3', type: 'open', kind: 'explain',
            prompt: q('Phòng thí nghiệm có hai lọ mất nhãn, một lọ là dung dịch glucose, một lọ là dung dịch saccharose. Bạn con định nếm xem lọ nào ngọt hơn. Con khuyên bạn thế nào, và cô nên thử bằng cách nào? Viết phương trình.', 'The lab has two bottles without labels: one is glucose solution, the other is sucrose solution. Your friend wants to taste which is sweeter. What do you say, and how should the teacher test them? Write the equation.'),
            points: [
              q('Không nếm bất cứ thứ gì trong phòng thí nghiệm; cả hai đều ngọt nên nếm cũng không chắc', 'Never taste anything in a lab; both are sweet, so tasting would not settle it either'),
              q('Lấy mẫu mỗi lọ, thêm AgNO₃ trong dung dịch NH₃, đặt vào nước nóng', 'Take a sample from each, add AgNO₃ in NH₃ solution and stand the tubes in hot water'),
              q('Ống có lớp bạc là glucose: C₆H₁₂O₆ + Ag₂O → C₆H₁₂O₇ + 2Ag; ống còn lại là saccharose', 'The tube with silver is glucose: C₆H₁₂O₆ + Ag₂O → C₆H₁₂O₇ + 2Ag; the other is sucrose')
            ],
            model: q('Bạn đừng nếm, trong phòng thí nghiệm không được nếm bất cứ thứ gì. Cô lấy một ít ở mỗi lọ vào hai ống nghiệm, thêm AgNO₃ trong dung dịch NH₃ rồi đặt vào cốc nước nóng. Ống có lớp bạc sáng là glucose: C₆H₁₂O₆ + Ag₂O → C₆H₁₂O₇ + 2Ag. Ống không có lớp bạc là saccharose.', 'Do not taste it: nothing in a lab is for tasting. The teacher puts a little from each bottle into two test tubes, adds AgNO₃ in NH₃ solution and stands them in hot water. The tube with a shiny silver layer is glucose: C₆H₁₂O₆ + Ag₂O → C₆H₁₂O₇ + 2Ag. The tube without silver is sucrose.'),
            explain: q('Ở đây biết chắc chỉ có hai chất, nên một phép thử là đủ để dán lại cả hai nhãn.', 'Here we know there are only two substances, so one test is enough to label both bottles again.')
          }
        ],
        mission: q('Cùng người lớn đọc bảng thành phần trên hai gói đồ ăn ở nhà. Con ghi lượng carbohydrate và chất béo trong 100 g mỗi gói. Rồi tìm xem trong thành phần có đường, đường kính hay glucose không.', 'With an adult, read the nutrition tables on two food packets at home. Write down the carbohydrate and the fat in 100 g of each. Then look in the ingredients for sugar, sucrose or glucose.')
      },
      review: {
        cards: [
          {
            id: 'c9ls-r1',
            front: { vi: 'Đặc điểm tính tan của lipid?', en: 'Solubility of lipids?' },
            back: { vi: 'Không tan trong nước, tan trong một số dung môi hữu cơ như xăng, dầu hoả.', en: 'Insoluble in water; soluble in organic solvents like petrol and kerosene.' }
          },
          {
            id: 'c9ls-r2',
            front: { vi: 'Công thức chung của chất béo?', en: 'General formula of fats?' },
            back: { vi: '(RCOO)₃C₃H₅ — triester của glycerol và các acid béo.', en: '(RCOO)₃C₃H₅ — triester of glycerol and fatty acids.' }
          },
          {
            id: 'c9ls-r3',
            front: { vi: 'Phản ứng xà phòng hoá chất béo?', en: 'Saponification of fats?' },
            back: { vi: '(RCOO)₃C₃H₅ + 3NaOH —t°→ 3RCOONa (xà phòng) + C₃H₅(OH)₃ (glycerol).', en: '(RCOO)₃C₃H₅ + 3NaOH —heat→ 3RCOONa (soap) + C₃H₅(OH)₃ (glycerol).' }
          },
          {
            id: 'c9ls-r4',
            front: { vi: 'Công thức và phản ứng đặc trưng của glucose?', en: 'Formula and key reactions of glucose?' },
            back: { vi: 'C₆H₁₂O₆; tham gia phản ứng tráng bạc (AgNO₃/NH₃, t°) và lên men rượu tạo C₂H₅OH.', en: 'C₆H₁₂O₆; gives silver mirror (AgNO₃/NH₃, heat) and ferments to C₂H₅OH.' }
          },
          {
            id: 'c9ls-r5',
            front: { vi: 'Công thức và phản ứng đặc trưng của saccharose?', en: 'Formula and key reaction of sucrose?' },
            back: { vi: 'C₁₂H₂₂O₁₁; không tráng bạc nhưng thuỷ phân (acid/enzyme) tạo glucose và fructose.', en: 'C₁₂H₂₂O₁₁; no silver mirror, hydrolyzes (acid/enzyme) into glucose and fructose.' }
          },
          {
            id: 'c9ls-r6',
            front: { vi: 'Cách ăn chất béo và đường hợp lí?', en: 'How to consume fats and sugars wisely?' },
            back: { vi: 'Ưu tiên dầu thực vật ít chất béo bão hoà, cá giàu omega-3; hạn chế mỡ động vật, đồ chiên và đường thừa.', en: 'Prefer plant oils low in saturated fat and omega-3 fish; limit animal fats, fried foods, and excess sugar.' }
          }
        ]
      }
    },
    videos: [
      { kind: 'video', lang: 'vi', source: 'VietJack Tiểu học & THCS', verified: '2026-12-17', title: { vi: 'Lipid', en: 'Lipids' }, url: 'https://www.youtube.com/watch?v=wEOxXIvjtOc' },
      { kind: 'video', lang: 'vi', source: 'VietJack Tiểu học & THCS', verified: '2026-12-17', title: { vi: 'Glucose và saccharose', en: 'Glucose and sucrose' }, url: 'https://www.youtube.com/watch?v=SE-NunBYxhA' },
      { kind: 'video', lang: 'vi', source: 'THẦY QUANG', verified: '2026-12-17', title: { vi: 'Chất béo', en: 'Fats' }, url: 'https://www.youtube.com/watch?v=X5WA6JemJ08' },
      { kind: 'search', lang: 'en', source: 'YouTube', title: { vi: 'Xem giải thích xà phòng hoá (EN)', en: 'Saponification explained (EN)' }, url: 'https://www.youtube.com/results?search_query=saponification%20reaction%20fat%20soap%20glycerol%20chemistry%20explained' },
      { kind: 'search', lang: 'en', source: 'YouTube', title: { vi: 'Xem thí nghiệm tráng bạc phân biệt đường (EN)', en: 'Silver mirror test glucose vs sucrose (EN)' }, url: 'https://www.youtube.com/results?search_query=Tollens%20test%20silver%20mirror%20glucose%20vs%20sucrose%20chemistry' }
    ]
  });
})(typeof window !== 'undefined' ? window : globalThis);
