/* [Gemini] Lô LO-4 — KHTN 8 KNTT, Chương I Bài 6 (Tính theo phương trình hoá học). Tự soạn 100%.
 * Version 3 (2026-12-26): new hook, three guess-first games, shorter "why" with one picture per idea.
 * Sources, opened 2026-12-26:
 * - Space Shuttle external tank: 616,496 kg liquid oxygen in 541,541 L, 102,619 kg liquid hydrogen in 1,450,063 L (6 : 1 by mass, volumes 1 : 2.7):
 *   "Space Shuttle External Tank" technical reference, https://rdataspace.github.io/space_shuttle/sts-tech-ext-tank.html ;
 *   6 : 1 engine mixture ratio: Wikipedia, https://en.wikipedia.org/wiki/Space_Shuttle_external_tank . The equation alone gives 32 : 4 = 8 : 1.
 * - Older airbags: 2NaN₃ → 2Na + 3N₂, typically 130 g of NaN₃ for about 70 L of nitrogen at 0 °C, 1 atm; most makers have moved to guanidine nitrate; the azide is
 *   very toxic: American Chemical Society, ChemMatters (April/May 2018), "The story behind defective airbags",
 *   https://teachchemistry.org/pdf/2021/11/23/14/57/21/53524b03-0cd7-468a-91d5-9688ef155ba7/the-story-behind-defective-airbags.pdf ;
 *   CDC, "Sodium Azide", https://www.cdc.gov/chemical-emergencies/chemical-fact-sheets/sodium-azide.html . The 104 g of this lesson is made up (59.5 L at 25 °C, 1 bar).
 * - Less product because of spilling or an unfinished reaction, "more than 100%" when the product is wet or impure: LibreTexts, "Other Practical Matters in Reactions",
 *   https://chem.libretexts.org/Under_Construction/Purgatory/Dependency_Depot/Unit_II%3A_Chemical_Reactions/4%3A_Chemical_Reactions/4.5%3A_Other_Practical_Matters_in_Reactions
 * All pictures are our own drawings. */
(function (root) {
  'use strict';
  var KL = root.KL, T = KL.svg.t, card = KL.svg.card, arrow = KL.svg.arrow;
  var INK = '#1e293b', MUTED = '#475569', GREEN = '#15803d', BLUE = '#1d4ed8', ORANGE = '#c2410c';

  /** no-break space between a number and its unit, in every bilingual text below o */
  function tie(o) {
    if (!o || typeof o !== 'object') return o;
    Object.keys(o).forEach(function (k) {
      if ((k === 'vi' || k === 'en') && typeof o[k] === 'string') o[k] = o[k].replace(/(\d) (?=(?:g|kg|L|mol|bar|amu|°C|tấn|tonnes)(?![\wÀ-ỹ]))/g, '$1\u00a0');
      else tie(o[k]);
    });
    return o;
  }
  function lab(x, y, vi, en, fill, anchor, size) { return T(x, y, vi, en, { size: size || 22, weight: 700, fill: fill || INK, anchor: anchor }); }
  function same(x, y, s, fill, anchor, size) { return lab(x, y, s, s, fill, anchor, size); }
  function rect(x, y, w, h, fill, stroke, cls, r) { return '<rect' + (cls ? ' class="' + cls + '"' : '') + ' x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="' + (r == null ? 6 : r) + '" fill="' + fill + '" stroke="' + (stroke || 'none') + '" stroke-width="2"/>'; }
  function line(d, color, w, fill) { return '<path d="' + d + '" fill="' + (fill || 'none') + '" stroke="' + (color || MUTED) + '" stroke-width="' + (w || 4) + '" stroke-linecap="round" stroke-linejoin="round"/>'; }
  function dots(list, r, fill, cls) { return list.map(function (p) { return '<circle' + (cls ? ' class="' + cls + '"' : '') + ' cx="' + p[0] + '" cy="' + p[1] + '" r="' + r + '" fill="' + fill + '" stroke="' + MUTED + '" stroke-width="1.5"/>'; }).join(''); }
  function row(x, y, w, k, fill, cls) { var s = ''; for (var i = 0; i < k; i++) s += rect(x + i * w, y, w, 24, fill, '#ffffff', cls, 0); return s; }

  /* Hook: the two tanks have the same width, heights 160 : 60 = volumes 1,450 : 541 m³. Masses stay "?". */
  var picHook = card(same(200, 34, '2H₂ + O₂ → 2H₂O') +
    rect(24, 52, 112, 160, '#dbeafe', BLUE, 'tank-h', 18) + same(80, 140, '? kg', BLUE) +
    rect(264, 152, 112, 60, '#fee2e2', '#b91c1c', 'tank-o', 18) + same(320, 190, '? kg', '#b91c1c') +
    line('M200,58 q24,24 24,56 v66 h-48 v-66 q0,-32 24,-56 Z', MUTED, 3, '#ffffff') + line('M176,150 l-16,30 h16 M224,150 l16,30 h-16', MUTED, 3, '#cbd5e1') + line('M186,184 q-4,20 14,34 q18,-14 14,-34 Z', ORANGE, 3, '#fde68a') +
    lab(80, 240, 'H₂ lỏng', 'Liquid H₂', BLUE) + lab(320, 240, 'O₂ lỏng', 'Liquid O₂', '#b91c1c'), 276);

  /* Why 1-3: 104 g NaN₃ = 1.6 mol -> 2.4 mol N₂ -> 59.5 L */
  var picMol = card(line('M34,84 h112 M90,84 v14', MUTED, 5) + rect(40, 98, 100, 52, '#e2e8f0', MUTED) + same(90, 132, '104 g') + dots([[66, 74], [82, 74], [98, 74], [114, 74], [74, 60], [90, 60], [106, 60], [82, 46], [98, 46]], 8, '#fde68a') +
    arrow(168, 122, 236, 122, GREEN) + same(202, 100, '/ 65', GREEN) + rect(252, 90, 134, 62, '#dcfce7', GREEN) + lab(319, 118, '1,6 mol', '1.6 mol', GREEN) +
    lab(200, 188, 'M(NaN₃) = 65 g/mol', 'M(NaN₃) = 65 g per mol'), 226);
  var picRatio = card(same(200, 34, '2NaN₃ → 2Na + 3N₂') + lab(16, 78, '1,6 mol NaN₃', '1.6 mol NaN₃', BLUE, 'start') + row(16, 112, 100, 2, BLUE, 'part-a') +
    lab(16, 170, '2,4 mol N₂', '2.4 mol N₂', ORANGE, 'start') + row(16, 204, 100, 3, ORANGE, 'part-b'), 244);
  var picBag = card('<circle cx="92" cy="96" r="70" fill="none" stroke="' + INK + '" stroke-width="10"/>' + '<ellipse cx="112" cy="96" rx="66" ry="60" fill="#ffffff" stroke="' + MUTED + '" stroke-width="3"/>' + same(112, 104, 'N₂', ORANGE, null, 26) +
    lab(290, 64, '2,4 × 24,79', '2.4 × 24.79', ORANGE) + lab(290, 124, '≈ 59,5 L', '≈ 59.5 L', ORANGE, null, 26) + lab(200, 200, 'Khí ở 25 °C, 1 bar', 'Gas at 25 °C and 1 bar'), 236);

  /* Why 4: 3 bodies and 8 wheels make 2 cars, one body is left */
  function body(x, y, cls) { return '<path class="' + cls + '" d="M' + x + ',' + (y + 28) + ' v-12 h14 l10,-14 h26 l10,14 h12 v12 Z" fill="#60a5fa" stroke="' + INK + '" stroke-width="2" stroke-linejoin="round"/>'; }
  function wheels(list, cls) { return list.map(function (p) { return '<circle class="' + cls + '" cx="' + p[0] + '" cy="' + p[1] + '" r="9" fill="#334155" stroke="#e2e8f0" stroke-width="3"/>'; }).join(''); }
  function car(x, y) { return body(x, y, 'built') + wheels([[x + 14, y + 30], [x + 32, y + 30], [x + 44, y + 30], [x + 60, y + 30]], 'on'); }
  var picCars = card([24, 64, 104].map(function (y) { return body(16, y - 10, 'part'); }).join('') + wheels([[116, 34], [140, 34], [116, 60], [140, 60], [116, 86], [140, 86], [116, 112], [140, 112]], 'loose') +
    lab(16, 172, '3 thân, 8 bánh', '3 bodies, 8 wheels', INK, 'start') + arrow(172, 74, 222, 74, GREEN) + car(236, 20) + car(236, 82) + body(320, 50, 'left') +
    lab(276, 172, '2 xe', '2 cars', GREEN) + lab(356, 116, 'dư', 'left', ORANGE), 210);

  /* Why 5: 0.5 / 2 = 0.25 < 0.3 / 1 = 0.3; bars 400 px a mole */
  var picShare = card(same(200, 34, '2Na + Cl₂ → 2NaCl') + lab(16, 80, '0,5 mol Na', '0.5 mol Na', BLUE, 'start') + rect(176, 62, 200, 22, BLUE, null, 'na', 0) + lab(16, 132, '0,5 / 2 = 0,25 · hết trước', '0.5 / 2 = 0.25 · runs out first', INK, 'start') +
    lab(16, 194, '0,3 mol Cl₂', '0.3 mol Cl₂', ORANGE, 'start') + rect(176, 176, 120, 22, ORANGE, null, 'cl', 0) + lab(16, 246, '0,3 / 1 = 0,3', '0.3 / 1 = 0.3', INK, 'start'), 282);

  /* Why 6: three ways to lose product */
  var picLoss = card(line('M46,30 V126 q0,20 20,20 q20,0 20,-20 V30', MUTED, 4, '#f1f5f9') + dots([[58, 128], [72, 132], [66, 116], [76, 114]], 6, '#93c5fd') + dots([[57, 104], [70, 98], [62, 84]], 6, '#f97316') +
    line('M156,44 h88 l-44,66 Z M200,110 v34', MUTED, 4, '#ffffff') + dots([[178, 62], [190, 76], [212, 70], [222, 58], [200, 92]], 6, '#f97316', 'stuck') +
    line('M292,118 q42,34 84,0 Z', MUTED, 4, '#ffffff') + dots([[322, 110], [334, 106], [346, 110]], 6, '#f97316') + dots([[290, 150], [306, 158], [370, 154]], 6, '#f97316', 'spilt') +
    lab(66, 196, 'Chưa hết', 'Unfinished') + lab(200, 196, 'Dính lại', 'Stuck') + lab(334, 196, 'Rơi vãi', 'Spilt'), 232);

  /* Why 7: yield bar, 6 g of 10 g = 60%; 30 px a gram */
  var picYield = card(lab(16, 38, 'm theo lí thuyết: 10 g', 'm in theory: 10 g', MUTED, 'start') + rect(16, 70, 300, 26, '#94a3b8', null, 'bar-theory') +
    lab(16, 134, 'm′ cân được: 6 g', 'm′ on the balance: 6 g', GREEN, 'start') + rect(16, 166, 180, 26, '#16a34a', null, 'bar-actual') +
    same(200, 232, 'H = 6 / 10 × 100% = 60%', ORANGE), 252);

  /* Key point: the three steps */
  var picSteps = card(rect(14, 12, 372, 62, '#eff6ff', BLUE) + line('M28,38 h48 M52,38 v8', BLUE) + rect(34, 46, 36, 18, '#dbeafe', BLUE) + lab(230, 38, '1. Đổi ra mol', '1. Change to moles', BLUE) +
    rect(14, 84, 372, 62, '#fff7ed', '#ea580c') + row(28, 90, 14, 2, BLUE) + row(28, 118, 14, 3, ORANGE) + lab(230, 110, '2. Nhân tỉ lệ hệ số', '2. Use the mole ratio', ORANGE) +
    rect(14, 156, 372, 62, '#dcfce7', GREEN) + line('M36,168 v36 h34 v-36', GREEN, 4, '#bbf7d0') + lab(230, 182, '3. Đổi ra g hoặc L', '3. Change to g or L', GREEN), 232);

  /* Summary: what is known -> n -> n -> what is wanted, then the yield */
  function node(x, y, w, vi, en, fill, stroke) { return rect(x, y, w, 58, fill, stroke) + lab(x + w / 2, y + 26, vi, en, stroke); }
  var picSummary = card(node(8, 12, 184, 'm, V đã biết', 'known m or V', '#eff6ff', BLUE) + node(208, 12, 184, 'm, V cần tìm', 'wanted m or V', '#dcfce7', GREEN) +
    arrow(40, 78, 40, 164, BLUE) + same(56, 104, '/ M', BLUE, 'start') + lab(56, 132, '/ 24,79', '/ 24.79', BLUE, 'start') +
    arrow(360, 164, 360, 78, GREEN) + same(344, 104, '× M', GREEN, 'end') + lab(344, 132, '× 24,79', '× 24.79', GREEN, 'end') +
    node(8, 172, 144, 'n đã biết', 'known n', '#ffffff', BLUE) + node(248, 172, 144, 'n cần tìm', 'wanted n', '#ffffff', GREEN) + arrow(162, 201, 236, 201, ORANGE) +
    lab(200, 256, '× tỉ lệ hệ số', '× mole ratio', ORANGE) + rect(8, 292, 384, 62, '#fff7ed', '#ea580c') + lab(200, 318, 'H = thực tế / lí thuyết', 'H = actual / theory', ORANGE), 366);

  /* Connect figure for c8st-p1: 4Li + O₂ → 2Li₂O, 0.4 mol of Li on the left, "? mol Li₂O" on the right (0.2 mol is never printed) */
  var picConnect = card(same(200, 38, '4Li + O₂ → 2Li₂O', '#0f172a', null, 26) + rect(10, 62, 160, 118, '#f1f5f9', '#64748b') + line('M43,92 h94 l-10,16 h-94 Z', MUTED, 2, '#cbd5e1') + lab(90, 138, '0,4 mol Li', '0.4 mol Li', '#334155') +
    arrow(180, 120, 220, 120, '#64748b', 4) + rect(230, 62, 160, 118, '#fff7ed', '#ea580c') + line('M269,110 Q310,76 351,110 Z', '#94a3b8', 2, '#ffffff') + same(310, 142, '? mol Li₂O', ORANGE), 196);

  var LESSON = {
    id: 'c8-stoichiometry',
    version: 3,
    minutes: 30,
    summary: {
      vi: 'Biết khối lượng một chất ban đầu, làm sao tính ra lượng sản phẩm và biết phản ứng đạt hiệu suất bao nhiêu phần trăm?',
      en: 'Given the mass of one reactant, how do you calculate the product amount and find a reaction’s percent yield?'
    },
    terms: [
      { vi: 'tỉ lệ số mol', en: 'mole ratio' },
      { vi: 'điều kiện chuẩn (25 °C, 1 bar)', en: 'standard conditions (25 °C, 1 bar)' },
      { vi: 'lượng lí thuyết', en: 'theoretical yield' },
      { vi: 'hiệu suất phản ứng (H)', en: 'percent yield (H)' }
    ],
    videos: [
      { kind: 'video', lang: 'vi', source: 'Khoa Học Tự Nhiên - THCS', verified: '2026-12-17', title: { vi: 'Tính theo phương trình và hiệu suất', en: 'Calculations from equations and yield' }, url: 'https://www.youtube.com/watch?v=pUtixZpQVZ4' },
      { kind: 'video', lang: 'vi', source: 'Tech12h - Kênh học tập tốt nhất', verified: '2026-12-17', title: { vi: 'Bài giảng tính theo phương trình hoá học', en: 'Lesson on calculating with equations' }, url: 'https://www.youtube.com/watch?v=0CgIQzxZVCA' },
      { kind: 'video', lang: 'vi', source: 'THẦY QUANG', verified: '2026-12-17', title: { vi: 'Các bước tính theo phương trình', en: 'Steps for equation calculations' }, url: 'https://www.youtube.com/watch?v=cuqtkxkuTBQ' },
      {
        kind: 'search', lang: 'en', source: 'YouTube',
        title: { vi: 'Tính toán theo phương trình hoá học từng bước', en: 'Stoichiometry mole ratio step by step chemistry' },
        url: 'https://www.youtube.com/results?search_query=stoichiometry+mole+ratio+step+by+step+middle+school+chemistry'
      },
      {
        kind: 'search', lang: 'en', source: 'YouTube',
        title: { vi: 'Tính hiệu suất phản ứng hoá học', en: 'Percent yield actual vs theoretical chemistry' },
        url: 'https://www.youtube.com/results?search_query=percent+yield+actual+vs+theoretical+chemistry+explained'
      }
    ],
    steps: {
      hook: {
        scenario: {
          vi: 'Tên lửa này đốt hydrogen lỏng với oxygen lỏng: 2H₂ + O₂ → 2H₂O. Cứ 2 phân tử H₂ cần 1 phân tử O₂, và bình hydrogen to gấp gần 3 lần bình oxygen.',
          en: 'This rocket burns liquid hydrogen with liquid oxygen: 2H₂ + O₂ → 2H₂O. Every 2 H₂ molecules need 1 O₂ molecule, and the hydrogen tank is nearly 3 times as big as the oxygen tank.'
        },
        prompt: {
          vi: 'Theo con, chất lỏng trong bình nào nặng hơn?',
          en: 'Which tank do you think holds the heavier liquid?'
        },
        figure: {
          svg: picHook,
          alt: {
            vi: 'Tên lửa ở giữa. Bên trái là bình H₂ lỏng cao, bên phải là bình O₂ lỏng thấp hơn nhiều. Khối lượng hai bình ghi dấu hỏi.',
            en: 'A rocket in the middle. On the left a tall tank of liquid H₂, on the right a much shorter tank of liquid O₂. Both masses are question marks.'
          }
        },
        options: [
          { text: { vi: 'Bình oxygen', en: 'The oxygen tank' } },
          { text: { vi: 'Bình hydrogen', en: 'The hydrogen tank' } },
          { text: { vi: 'Hai bình nặng như nhau', en: 'Both are equally heavy' } }
        ],
        answer: 0,
        reveal: {
          vi: 'Hai phân tử H₂ chỉ nặng 4 amu, một phân tử O₂ nặng tới 32 amu. Vậy đốt hết 4 kg hydrogen phải có 32 kg oxygen. Hệ số đếm phân tử, không cân khối lượng. Tàu con thoi thật chở oxygen nặng gấp khoảng 6 lần hydrogen, nên hydrogen còn dư.',
          en: 'Two H₂ molecules weigh only 4 amu, while one O₂ molecule weighs 32 amu. So burning 4 kg of hydrogen takes 32 kg of oxygen. Coefficients count molecules, not mass. The real Space Shuttle carried about 6 times as much oxygen as hydrogen by mass, so some hydrogen is left over.'
        }
      },
      explore: {
        intro: {
          vi: 'Có ba trò, số liệu đều là giả sử. Ở mỗi câu, con đoán trước rồi mới thấy kết quả. Chỉ lần đoán đầu tiên được tính.',
          en: 'There are three games, all with made-up numbers. In each case, guess first and then see the result. Only your first guess counts.'
        },
        widget: 'c8-stoichiometry/stoich-calc',
        tasks: [
          { id: 't-zn', text: { vi: 'Trò **Bao nhiêu mol?**: đoán đúng ngay lần đầu 4 câu về số mol sản phẩm.', en: 'Game **How many moles?**: get 4 cases about moles of product right on the first guess.' }, auto: true },
          { id: 't-fe', text: { vi: 'Trò **Chất nào hết trước?**: đoán đúng ngay lần đầu 4 câu.', en: 'Game **What runs out first?**: get 4 cases right on the first guess.' }, auto: true },
          { id: 't-yield', text: { vi: 'Trò **Cân được bao nhiêu?**: đoán đúng ngay lần đầu 4 câu về lượng thu được thật.', en: 'Game **What does it weigh?**: get 4 cases about the real amount right on the first guess.' }, auto: true }
        ]
      },
      why: {
        blocks: [
          {
            type: 'chain',
            items: [
              { text: { vi: 'Hệ số đếm hạt, còn cân chỉ số gam. Vì thế bước 1 là đổi 104 g NaN₃ ra **số mol**.', en: 'Coefficients count particles, but a balance gives grams. So step 1 is to change 104 g of NaN₃ into **moles**.' }, alt: { vi: 'Cân chỉ 104 g NaN₃, chia cho 65 được 1,6 mol.', en: 'A balance shows 104 g of NaN₃; dividing by 65 gives 1.6 mol.' }, svg: picMol },
              { text: { vi: 'Bước 2, nhân **tỉ lệ hệ số**. Hệ số là 2 và 3, nên có 1,6 × 3 / 2 = 2,4 mol N₂.', en: 'Step 2: use the **mole ratio**. The coefficients are 2 and 3, so there are 1.6 × 3 / 2 = 2.4 mol of N₂.' }, alt: { vi: 'Hai phần bằng nhau của NaN₃ ứng với ba phần như thế của N₂.', en: 'Two equal parts of NaN₃ match three parts of the same size of N₂.' }, svg: picRatio },
              { text: { vi: 'Bước 3, đổi mol ra lít. Kĩ sư tính như vậy để khí N₂ vừa đủ căng **túi khí** ô tô đời cũ.', en: 'Step 3: change moles into litres. Engineers did this so that the N₂ just filled an older car **airbag**.' }, alt: { vi: 'Túi khí căng trước vô lăng, chứa khoảng 59,5 L khí N₂.', en: 'An inflated airbag in front of a steering wheel, holding about 59.5 L of N₂.' }, svg: picBag },
              { text: { vi: 'Hết bánh thì không lắp thêm được xe, dù còn thân. Phản ứng cũng vậy, chất **hết trước** quyết định lượng sản phẩm.', en: 'No more toy cars once the wheels run out. In a reaction, the reactant that **runs out first** (the limiting reactant) sets the amount of product.' }, alt: { vi: 'Ba thân xe và tám bánh lắp được hai xe bốn bánh, dư một thân xe.', en: 'Three bodies and eight wheels make two four-wheeled cars, with one body left over.' }, svg: picCars },
              { text: { vi: 'Muốn biết chất nào hết trước, con lấy số mol từng chất chia cho hệ số của nó rồi so sánh.', en: 'To find which reactant runs out first, divide the moles of each by its coefficient and compare.' }, alt: { vi: '0,5 mol Na chia 2 được 0,25; 0,3 mol Cl₂ chia 1 được 0,3. Na hết trước.', en: '0.5 mol of Na divided by 2 is 0.25; 0.3 mol of Cl₂ divided by 1 is 0.3. Na runs out first.' }, svg: picShare }
            ]
          },
          { type: 'callout', kind: 'warning', text: { vi: '**Không tháo túi khí ô tô.** Túi đời cũ có NaN₃ rất độc. Túi nào cũng có thể bung ra rất mạnh.', en: '**Never take a car airbag apart.** Older bags hold NaN₃, which is very toxic. Any bag can burst out with great force.' } },
          { type: 'callout', kind: 'myth', text: { vi: '**“Cứ đổ thêm một chất là được thêm sản phẩm.”** Không. Chất kia đã hết thì phần đổ thêm chỉ nằm lại, không thành sản phẩm.', en: '**“Adding more of one reactant always makes more product.”** No. Once the other reactant is used up, the extra just stays there.' } },
          {
            type: 'check',
            question: {
              id: 'c8st-chk1',
              type: 'mcq',
              kind: 'explain',
              prompt: { vi: 'Thầy cô nung 16,8 g Fe (0,3 mol) với 11,2 g S (0,35 mol): Fe + S → FeS. Khối lượng FeS lí thuyết phải tính theo chất nào?', en: 'A teacher heats 16.8 g of Fe (0.3 mol) with 11.2 g of S (0.35 mol): Fe + S → FeS. Which substance should you use to work out the theoretical mass of FeS?' },
              explain: { vi: 'Fe và S phản ứng theo tỉ lệ mol 1 : 1. Fe có 0,3 mol, S có 0,35 mol, nên Fe hết trước. Lí thuyết thu 0,3 mol FeS; còn dư 0,05 mol S.', en: 'Fe and S react in a 1 : 1 mole ratio. With 0.3 mol of Fe and 0.35 mol of S, Fe runs out first. In theory you get 0.3 mol of FeS and 0.05 mol of S is left.' },
              options: [
                {
                  text: { vi: 'Theo Fe, vì Fe hết trước', en: 'Fe, because it runs out first' },
                  feedback: { vi: 'Tỉ lệ 1 : 1, mà 0,3 mol ít hơn 0,35 mol, nên S còn dư.', en: 'The ratio is 1 : 1 and 0.3 mol is less than 0.35 mol, so some S is left.' },
                  correct: true
                },
                {
                  text: { vi: 'Theo S, vì S ít gam hơn', en: 'S, because its mass is smaller' },
                  feedback: { vi: '11,2 g nhỏ hơn 16,8 g thật, nhưng phản ứng đi theo số mol. Con so số mol của hai chất.', en: '11.2 g is indeed less than 16.8 g, but the reaction goes by moles. Compare the moles of the two.' }
                },
                {
                  text: { vi: 'Theo tổng khối lượng Fe và S', en: 'The total mass of Fe and S' },
                  feedback: { vi: 'Có một chất còn dư, phần dư không vào FeS, nên cộng cả 28 g là quá nhiều.', en: 'One reactant is left over and that part never becomes FeS, so adding up all 28 g gives too much.' }
                }
              ]
            }
          },
          {
            type: 'chain',
            items: [
              { text: { vi: 'Ngoài đời thường thu ít hơn tính toán, vì phản ứng chưa hết, sản phẩm dính lại hoặc rơi vãi.', en: 'In real life you usually collect less than calculated: the reaction is unfinished, or product sticks or spills.' }, alt: { vi: 'Ống nghiệm còn chất chưa phản ứng, giấy lọc dính sản phẩm, đĩa cân có hạt rơi ra ngoài.', en: 'A tube with unreacted substance, filter paper with product stuck on it, and a dish with spilt grains.' }, svg: picLoss },
              { text: { vi: '**Hiệu suất** H = (m′ / m) × 100%. m′ là khối lượng cân được, m là khối lượng tính theo chất hết trước.', en: '**Percent yield** H = (m′ / m) × 100%. m′ is the mass you weigh; m is calculated from the reactant that runs out first.' }, alt: { vi: 'Thanh lí thuyết 10 g và thanh cân được 6 g, hiệu suất 60%.', en: 'A theory bar of 10 g and a weighed bar of 6 g: the yield is 60%.' }, svg: picYield }
            ]
          },
          { type: 'callout', kind: 'myth', text: { vi: '**“Tính ra H = 110% là phản ứng quá tốt.”** Không. H tối đa là 100%. Cân thừa thường do sản phẩm còn ướt hoặc lẫn chất khác.', en: '**“H = 110% means a very good reaction.”** No. H is at most 100%. Extra mass usually means the product is wet or not pure.' } },
          { type: 'callout', kind: 'warning', text: { vi: '**An toàn:** Kim loại gặp acid sinh khí H₂ dễ cháy. Phản ứng này, đốt và nung chỉ thầy cô làm; con đeo kính, đứng cách xa.', en: '**Lab safety:** Metals in acid give off flammable H₂. Only the teacher does this, burning or strong heating. Wear goggles and watch from a distance.' } }
        ]
      },
      summary: {
        figure: {
          svg: picSummary,
          alt: {
            vi: 'Từ m, V đã biết đổi ra số mol, nhân tỉ lệ hệ số được số mol cần tìm, rồi đổi ra m, V. Bên dưới là hiệu suất H.',
            en: 'From a known m or V to moles, times the mole ratio to the wanted moles, then to m or V. The yield H is below.'
          }
        },
        keyPoints: [
          { text: { vi: 'Đổi gam hoặc lít sang mol trước khi dùng tỉ lệ phương trình.', en: 'Convert grams or litres to moles before applying ratios.' }, svg: picSteps, alt: { vi: 'Ba bước tính theo phương trình hoá học.', en: 'Three steps for stoichiometry calculations.' } },
          { text: { vi: 'Ở 25 °C, 1 bar, 1 mol chất khí nào cũng chiếm 24,79 L.', en: 'At 25 °C, 1 bar, 1 mol of any gas is 24.79 L.' }, svg: picBag, alt: { vi: 'Túi khí chứa 2,4 mol N₂, khoảng 59,5 L.', en: 'An airbag holding 2.4 mol of N₂, about 59.5 L.' } },
          { text: { vi: 'Chia số mol cho hệ số, số nhỏ hơn là của chất hết trước.', en: 'Divide moles by coefficient: the smaller result runs out first.' }, svg: picShare, alt: { vi: 'Na có 0,25, Cl₂ có 0,3 nên Na hết trước.', en: 'Na has 0.25 and Cl₂ has 0.3, so Na runs out first.' } },
          { text: { vi: 'H = (m′ / m) × 100%, với m tính theo chất hết trước.', en: 'H = (m′ / m) × 100%, with m from the limiting reactant.' }, svg: picYield, alt: { vi: 'Cân được 6 g so với 10 g lí thuyết, hiệu suất 60%.', en: '6 g weighed against 10 g in theory: a 60% yield.' } }
        ],
        links: [
          {
            lesson: 'c8-conservation',
            note: {
              vi: 'Phương trình phải cân bằng đúng thì tỉ lệ hệ số mới cho đúng tỉ lệ số mol để tính.',
              en: 'Only a balanced equation gives the right mole ratio for these calculations.'
            }
          },
          {
            lesson: 'c8-mole',
            note: {
              vi: 'Hai công thức n = m / M và V = n × 24,79 (chất khí, 25 °C, 1 bar) từ bài Mol giúp đổi qua lại giữa gam, lít khí và số mol.',
              en: 'Formulas n = m / M and V = n × 24.79 (gas, 25 °C, 1 bar) from the Mole lesson convert between grams, gas litres, and moles.'
            }
          }
        ]
      },
      practice: {
        questions: [
          {
            id: 'c8st-p1',
            type: 'mcq',
            kind: 'connect',
            prompt: { vi: 'Nối với bài Mol: thầy cô đốt dây lithium theo phương trình 4Li + O₂ → 2Li₂O. Nếu 0,4 mol Li phản ứng hết với O₂ dư thì thu được bao nhiêu mol Li₂O?', en: 'Link to the Moles lesson: a teacher burns lithium wire, 4Li + O₂ → 2Li₂O. If 0.4 mol of Li reacts completely with excess O₂, how many moles of Li₂O form?' },
            figure: {
              svg: picConnect,
              alt: {
                vi: 'Phương trình 4Li + O₂ → 2Li₂O; bên trái là 0,4 mol Li, bên phải là Li₂O với dấu hỏi số mol.',
                en: 'Equation 4Li + O₂ → 2Li₂O; 0.4 mol of Li on the left, Li₂O with an unknown number of moles on the right.'
              }
            },
            explain: { vi: 'Tỉ lệ mol Li : Li₂O = 4 : 2. Vậy n(Li₂O) = 0,4 × 2 / 4 = 0,2 mol.', en: 'The mole ratio Li : Li₂O is 4 : 2, so n(Li₂O) = 0.4 × 2 / 4 = 0.2 mol.' },
            options: [
              {
                text: { vi: '0,2 mol Li₂O', en: '0.2 mol of Li₂O' },
                feedback: { vi: '4 mol Li cho 2 mol Li₂O, nên số mol Li₂O bằng một nửa số mol Li.', en: '4 mol of Li give 2 mol of Li₂O, so there is half as much Li₂O as Li.' },
                correct: true
              },
              {
                text: { vi: '0,4 mol Li₂O', en: '0.4 mol of Li₂O' },
                feedback: { vi: 'Số mol chỉ bằng nhau khi hai hệ số bằng nhau; ở đây là 4 và 2.', en: 'The moles match only when the coefficients match; here they are 4 and 2.' }
              },
              {
                text: { vi: '0,8 mol Li₂O', en: '0.8 mol of Li₂O' },
                feedback: { vi: 'Con nhân 2 theo hệ số của Li₂O nhưng quên chia cho hệ số 4 của Li.', en: 'You multiplied by the 2 in front of Li₂O but forgot to divide by the 4 in front of Li.' }
              }
            ]
          },
          {
            id: 'c8st-p2',
            type: 'mcq',
            kind: 'find-error',
            prompt: {
              vi: 'Xét phương trình 2Mg + O₂ → 2MgO. Minh nói: "Tỉ lệ hệ số là 2 : 1 nên 24 g Mg sẽ phản ứng vừa hết với 12 g O₂". Minh sai ở đâu?',
              en: 'For 2Mg + O₂ → 2MgO, Minh says: "The ratio is 2 : 1, so 24 g of Mg reacts with 12 g of O₂." What is Minh’s mistake?'
            },
            explain: {
              vi: 'Tỉ lệ 2 : 1 là tỉ lệ số mol, không phải tỉ lệ gam. 24 g Mg = 1 mol → cần 0,5 mol O₂ = 0,5 × 32 = 16 g O₂.',
              en: '2 : 1 is the mole ratio, not the mass ratio. 24 g Mg = 1 mol → needs 0.5 mol O₂ = 0.5 × 32 = 16 g O₂.'
            },
            options: [
              {
                text: { vi: 'Dùng tỉ lệ 2 : 1 cho gam thay vì số mol', en: 'Used the 2 : 1 ratio for grams instead of moles' },
                feedback: { vi: '24 g Mg = 1 mol → 0,5 mol O₂ = 16 g O₂.', en: '24 g Mg = 1 mol → 0.5 mol O₂ = 16 g O₂.' },
                correct: true
              },
              {
                text: { vi: 'Cân bằng sai hệ số của Mg và MgO trong PTHH', en: 'Balanced the Mg and MgO coefficients wrongly' },
                feedback: { vi: 'Con đếm lại xem, mỗi vế có 2 Mg và 2 O nên phương trình đã cân bằng.', en: 'Count again: each side has 2 Mg and 2 O, so the equation is balanced.' }
              },
              {
                text: { vi: 'Quên nhân với 24,79 để đổi Mg ra lít', en: 'Forgot to multiply by 24.79 to get litres of Mg' },
                feedback: { vi: '24,79 L/mol chỉ dùng cho chất khí, còn Mg là chất rắn.', en: '24.79 L/mol is only for gases, and Mg is a solid.' }
              }
            ]
          },
          {
            id: 'c8st-p3',
            type: 'mcq',
            kind: 'what-if',
            prompt: { vi: 'Thầy cô nhiệt phân 1 mol KClO₃, chỉ thu 1,2 mol O₂ thay vì 1,5 mol như lí thuyết. Nếu dùng 3 mol KClO₃ và hiệu suất không đổi thì thu được bao nhiêu mol O₂?', en: 'A teacher heats 1 mol of KClO₃ and collects only 1.2 mol of O₂ instead of the theoretical 1.5 mol. With 3 mol of KClO₃ and the same yield, how many moles of O₂ form?' },
            explain: { vi: 'Hiệu suất H = 1,2 / 1,5 = 80%. Với 3 mol KClO₃, lí thuyết có 4,5 mol O₂, thực tế thu 4,5 × 80% = 3,6 mol.', en: 'The yield is 1.2 / 1.5 = 80%. In theory 3 mol of KClO₃ gives 4.5 mol of O₂, so you collect 4.5 × 80% = 3.6 mol.' },
            options: [
              {
                text: { vi: '3,6 mol khí O₂', en: '3.6 mol of O₂' },
                feedback: { vi: 'Hiệu suất giữ nguyên nên lượng O₂ thực tế cũng tăng gấp ba: 1,2 × 3 = 3,6 mol.', en: 'The yield is unchanged, so the actual O₂ triples too: 1.2 × 3 = 3.6 mol.' },
                correct: true
              },
              {
                text: { vi: '4,5 mol khí O₂', en: '4.5 mol of O₂' },
                feedback: { vi: '4,5 mol là lượng lí thuyết của 3 mol KClO₃; lần này hiệu suất vẫn dưới 100%.', en: '4.5 mol is the theoretical amount from 3 mol of KClO₃; the yield is still below 100%.' }
              },
              {
                text: { vi: '1,2 mol khí O₂', en: '1.2 mol of O₂' },
                feedback: { vi: 'Hiệu suất không đổi chứ lượng O₂ thì đổi: KClO₃ gấp ba thì O₂ cũng gấp ba.', en: 'The yield stays the same, but the amount of O₂ does not: three times the KClO₃ gives three times the O₂.' }
              }
            ]
          },
          {
            id: 'c8st-p4',
            type: 'mcq',
            kind: 'compute',
            prompt: { vi: 'Thầy cô cho 7,2 g Mg (0,3 mol) vào dung dịch chứa 0,4 mol HCl: Mg + 2HCl → MgCl₂ + H₂. Thu được tối đa bao nhiêu lít H₂ (25 °C, 1 bar)?', en: 'A teacher adds 7.2 g of Mg (0.3 mol) to a solution holding 0.4 mol of HCl: Mg + 2HCl → MgCl₂ + H₂. What is the maximum volume of H₂ (25 °C, 1 bar)?' },
            explain: { vi: '0,3 mol Mg cần 0,6 mol HCl nhưng chỉ có 0,4 mol, nên HCl hết trước. n(H₂) = 0,4 / 2 = 0,2 mol, V = 0,2 × 24,79 = 4,958 L.', en: '0.3 mol of Mg needs 0.6 mol of HCl but there is only 0.4 mol, so HCl runs out first. n(H₂) = 0.4 / 2 = 0.2 mol and V = 0.2 × 24.79 = 4.958 L.' },
            options: [
              {
                text: { vi: '4,958 L khí H₂', en: '4.958 L of H₂' },
                feedback: { vi: '0,4 mol HCl chỉ đủ cho 0,2 mol Mg, nên có 0,2 mol H₂.', en: '0.4 mol of HCl is only enough for 0.2 mol of Mg, so 0.2 mol of H₂ forms.' },
                correct: true
              },
              {
                text: { vi: '7,437 L khí H₂', en: '7.437 L of H₂' },
                feedback: { vi: 'Con tính theo 0,3 mol Mg. Muốn hết chỗ Mg đó cần 0,6 mol HCl, mà chỉ có 0,4 mol.', en: 'You used 0.3 mol of Mg. Using all of it needs 0.6 mol of HCl, but there is only 0.4 mol.' }
              },
              {
                text: { vi: '9,916 L khí H₂', en: '9.916 L of H₂' },
                feedback: { vi: 'Con lấy 0,4 mol HCl ra luôn 0,4 mol H₂. Phương trình cần 2 HCl cho 1 H₂.', en: 'You turned 0.4 mol of HCl straight into 0.4 mol of H₂. The equation needs 2 HCl for each H₂.' }
              }
            ]
          }
        ]
      },
      apply: {
        intro: {
          vi: 'Áp dụng tính theo phương trình và hiệu suất H% vào thí nghiệm của thầy cô và lò nung vôi.',
          en: 'Apply equation calculations and percent yield to teacher experiments and a lime kiln.'
        },
        questions: [
          {
            id: 'c8st-a1',
            type: 'mcq',
            kind: 'real-world',
            prompt: { vi: 'Trong tủ hút, thầy cô đốt 32 g lưu huỳnh (S = 32) trong O₂ dư: S + O₂ → SO₂ (M = 64 g/mol). Giả sử hiệu suất 70% thì thực tế thu được bao nhiêu gam SO₂?', en: 'In a fume hood, a teacher burns 32 g of sulfur (S = 32) in excess O₂: S + O₂ → SO₂ (M = 64 g/mol). Suppose the yield is 70%. How many grams of SO₂ are actually collected?' },
            explain: { vi: 'n(S) = 32 / 32 = 1 mol và O₂ dư, nên lí thuyết có 1 mol SO₂ = 64 g. Thực tế thu 64 × 70% = 44,8 g.', en: 'n(S) = 32 / 32 = 1 mol and O₂ is in excess, so in theory there is 1 mol of SO₂ = 64 g. The actual amount is 64 × 70% = 44.8 g.' },
            options: [
              {
                text: { vi: '44,8 g khí SO₂', en: '44.8 g of SO₂ gas' },
                feedback: { vi: '64 g lí thuyết nhân với hiệu suất 70% bằng 44,8 g.', en: '64 g in theory times 70% equals 44.8 g.' },
                correct: true
              },
              {
                text: { vi: '64,0 g khí SO₂', en: '64.0 g of SO₂ gas' },
                feedback: { vi: '64 g là lượng lí thuyết ứng với H = 100%; cần nhân thêm hiệu suất 70%.', en: '64 g is the 100% theoretical yield; multiply by 70%.' }
              },
              {
                text: { vi: 'Khoảng 91,4 g khí SO₂', en: 'About 91.4 g of SO₂ gas' },
                feedback: { vi: 'Con lấy 64 chia cho 70%. Lượng thực tế không thể nhiều hơn 64 g lí thuyết, nên phải nhân với 70%.', en: 'You divided 64 by 70%. The actual amount cannot be more than the theoretical 64 g, so multiply by 70%.' }
              }
            ]
          },
          {
            id: 'c8st-a2',
            type: 'mcq',
            kind: 'real-world',
            prompt: { vi: 'Thầy cô khử 16 g CuO (M = 80 g/mol) bằng H₂ dư: CuO + H₂ → Cu + H₂O. Cân được 9,6 g đồng (Cu = 64). Hiệu suất phản ứng là bao nhiêu?', en: 'A teacher reduces 16 g of CuO (M = 80 g/mol) with excess H₂: CuO + H₂ → Cu + H₂O. The copper collected weighs 9.6 g (Cu = 64). What is the percent yield?' },
            explain: { vi: 'n(CuO) = 16 / 80 = 0,2 mol, nên lí thuyết có 0,2 mol Cu = 12,8 g. H = 9,6 / 12,8 × 100% = 75%.', en: 'n(CuO) = 16 / 80 = 0.2 mol, so in theory there is 0.2 mol of Cu = 12.8 g. H = 9.6 / 12.8 × 100% = 75%.' },
            options: [
              {
                text: { vi: 'Hiệu suất 75%', en: '75% yield' },
                feedback: { vi: '0,2 mol CuO cho lí thuyết 0,2 × 64 = 12,8 g Cu, và 9,6 / 12,8 = 75%.', en: '0.2 mol of CuO gives 0.2 × 64 = 12.8 g of Cu in theory, and 9.6 / 12.8 = 75%.' },
                correct: true
              },
              {
                text: { vi: 'Hiệu suất 60%', en: '60% yield' },
                feedback: { vi: 'Con chia 9,6 g Cu cho 16 g CuO. Phải so với lượng Cu lí thuyết, không so với lượng CuO ban đầu.', en: 'You divided 9.6 g of Cu by 16 g of CuO. Compare with the theoretical mass of Cu, not the starting CuO.' }
              },
              {
                text: { vi: 'Hiệu suất 25%', en: '25% yield' },
                feedback: { vi: '25% là phần hụt đi so với lí thuyết; hiệu suất là phần thu được.', en: '25% is the part that went missing; the yield is the part collected.' }
              }
            ]
          },
          {
            id: 'c8st-a3',
            type: 'open',
            kind: 'real-world',
            prompt: {
              vi: 'Một nhà máy nung vôi đạt hiệu suất 80%. Để giao đủ 56 tấn vôi sống (lí thuyết cần 100 tấn đá vôi), nhà máy phải nạp nhiều hơn hay ít hơn 100 tấn đá vôi? Giải thích ngắn gọn.',
              en: 'A lime plant operates at 80% yield. To deliver exactly 56 tonnes of quicklime (theoretical need: 100 tonnes limestone), must it feed MORE or LESS than 100 tonnes of limestone? Explain.'
            },
            explain: {
              vi: 'Phải nạp nhiều hơn 100 tấn đá vôi (cụ thể 100 / 0,8 = 125 tấn), vì hiệu suất nhỏ hơn 100% nên một phần đá vôi không phản ứng hết thành sản phẩm.',
              en: 'It must feed MORE than 100 tonnes (100 / 0.8 = 125 tonnes), because at 80% yield part of the limestone does not convert into quicklime.'
            },
            model: {
              vi: 'Nhà máy phải nạp nhiều hơn 100 tấn đá vôi (cần 100 : 80% = 125 tấn). Vì hiệu suất chỉ đạt 80% nên nếu chỉ nạp 100 tấn sẽ chỉ thu được 44,8 tấn vôi sống, không đủ 56 tấn theo đơn hàng.',
              en: 'The plant must feed MORE than 100 tonnes (100 / 0.8 = 125 tonnes). At 80% yield, 100 tonnes would only produce 44.8 tonnes of quicklime, falling short of the 56-tonne order.'
            },
            points: [
              { vi: 'Khẳng định phải nạp nhiều hơn 100 tấn đá vôi (cụ thể 125 tấn)', en: 'States it must feed more than 100 tonnes of limestone (125 tonnes)' },
              { vi: 'Giải thích hiệu suất < 100% nên lượng chất phản ứng cần lớn hơn lí thuyết', en: 'Explains that H < 100% requires more actual reactant than theory' }
            ]
          }
        ]
      },
      review: {
        cards: [
          {
            id: 'c8st-r1',
            front: { vi: 'Nêu ba bước tính lượng chất theo phương trình hoá học.', en: 'Name the three steps to calculate amounts from a chemical equation.' },
            back: { vi: '1. Đổi dữ kiện sang số mol; 2. Dùng tỉ lệ hệ số tìm số mol chất cần tính; 3. Đổi số mol sang gam hoặc lít.', en: '1. Convert given data to moles; 2. Use coefficient ratios to find target moles; 3. Convert to grams or litres.' }
          },
          {
            id: 'c8st-r2',
            front: { vi: 'Ở điều kiện chuẩn (chất khí, 25 °C, 1 bar), công thức đổi số mol khí sang thể tích là gì?', en: 'At standard conditions (gas, 25 °C, 1 bar), how do you convert moles of gas to volume?' },
            back: { vi: 'V = n × 24,79 (L), và ngược lại n = V / 24,79 (mol).', en: 'V = n × 24.79 (L), and inversely n = V / 24.79 (mol).' }
          },
          {
            id: 'c8st-r3',
            front: { vi: 'Viết công thức tính hiệu suất phản ứng H theo khối lượng và theo số mol.', en: 'Write the percent yield formula H by mass and by moles.' },
            back: { vi: 'H = (m′ / m) × 100% = (n′ / n) × 100%, trong đó m′ và n′ là lượng sản phẩm thu được thực tế.', en: 'H = (actual / theory) × 100% by mass or moles, where actual is the collected product amount.' }
          },
          {
            id: 'c8st-r4',
            front: { vi: 'Khi hiệu suất H < 100%, lượng sản phẩm thực tế và lượng chất phản ứng cần dùng thay đổi thế nào so với lí thuyết?', en: 'When yield H < 100%, how do actual product and required reactant compare to theory?' },
            back: { vi: 'Sản phẩm thực tế NHỎ hơn lí thuyết; chất phản ứng cần dùng thực tế LỚN hơn lí thuyết.', en: 'Actual product is LESS than theory; required reactant is MORE than theory.' }
          },
          {
            id: 'c8st-r5',
            front: { vi: 'Vì sao không được lấy tỉ lệ hệ số phương trình để chia trực tiếp cho khối lượng (gam)?', en: 'Why can you not apply equation coefficients directly to grams?' },
            back: { vi: 'Vì mỗi chất có khối lượng mol M khác nhau; tỉ lệ hệ số chỉ là tỉ lệ số phân tử và tỉ lệ số mol.', en: 'Each substance has a different molar mass M; coefficients represent particle and mole ratios only.' }
          }
        ]
      }
    }
  };
  tie(LESSON.steps);
  KL.registerLesson(LESSON);
})(typeof window === 'undefined' ? globalThis : window);
