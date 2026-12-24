/* [Gemini] Lô LO-4 — KHTN 8 KNTT, Chương I Bài 6 (Tính theo phương trình hoá học). Tự soạn 100%. */
(function (root) {
  'use strict';
  var T = root.KL.svg.t, card = root.KL.svg.card;

  function bubbles(list, r) {
    return list.map(function (p) { return '<circle class="bubble" cx="' + p[0] + '" cy="' + p[1] + '" r="' + r + '" fill="#ffffff" stroke="#0284c7" stroke-width="1.6"/>'; }).join('');
  }
  /* 1. Hook figure: Zn + 2HCl -> ZnCl2 + H2, gas collected over water (tube upside down, mouth below the water of the trough).
   *    6.5 g Zn = 0.1 mol -> 0.1 mol H2 = 2.479 L at 25 C, 1 bar: the picture only shows "? L H₂". */
  var picHook = card(
    '<text x="200" y="32" text-anchor="middle" fill="#0f172a" font-size="23" font-weight="800">Zn + 2HCl → ZnCl₂ + H₂</text>' +
    /* flask: acid, zinc granules, bubbles, stopper */
    '<path d="M57,190 L43.5,212.5 H136.5 L123,190 Z" fill="#dbeafe"/>' +
    '<path d="M82,118 V146 L42,214 H138 L98,146 V118" fill="none" stroke="#475569" stroke-width="3"/>' +
    [[68, 206], [84, 207], [100, 206], [114, 207]].map(function (p) { return '<circle class="zinc" cx="' + p[0] + '" cy="' + p[1] + '" r="4.5" fill="#64748b"/>'; }).join('') +
    bubbles([[78, 197], [94, 195], [108, 197]], 3) +
    '<rect x="80" y="108" width="20" height="16" rx="3" fill="#92400e"/>' +
    /* delivery tube, trough, collecting tube: gas above, water below */
    '<path d="M202,160 V216 H338 V160" fill="none" stroke="#475569" stroke-width="3"/>' +
    '<rect x="204" y="172" width="132" height="42" fill="#bae6fd"/>' +
    '<rect class="gas" x="243" y="62" width="38" height="66" fill="#fef9c3"/>' +
    '<rect class="water" x="243" y="128" width="38" height="72" fill="#7dd3fc"/>' +
    '<path class="collector" d="M241,200 V66 Q241,60 247,60 H277 Q283,60 283,66 V200" fill="none" stroke="#475569" stroke-width="3"/>' +
    '<path class="delivery" d="M90,120 V84 H219 V207 H262 V192" fill="none" stroke="#0f766e" stroke-width="4"/>' +
    bubbles([[262, 182], [258, 164], [265, 146]], 3.5) +
    T(292, 98, '? L H₂', '? L H₂', { size: 23, weight: 800, fill: '#b91c1c', anchor: 'start' }) +
    T(90, 242, '6,5 g Zn', '6.5 g Zn', { size: 23, weight: 700, fill: '#334155' }) +
    T(270, 242, '25 °C, 1 bar', '25 °C, 1 bar', { size: 23, weight: 700, fill: '#0f766e' }),
    276
  );
  var HOOK_ALT = {
    vi: 'Bình đựng 6,5 g kẽm và HCl dư; khí H₂ theo ống dẫn vào ống thu úp ngược trong chậu nước. Thể tích ghi dấu hỏi.',
    en: 'A flask with 6.5 g of zinc and excess HCl; H₂ gas passes through a tube into an upturned collecting tube in a trough of water. The volume is a question mark.'
  };

  /* 2. Why chain 1: 3-step stoichiometry ladder with lab icons */
  var picSteps = card(
    /* Step 1: digital balance icon + text */
    '<rect x="14" y="12" width="372" height="62" rx="10" fill="#eff6ff" stroke="#2563eb" stroke-width="2"/>' +
    '<rect x="26" y="34" width="34" height="24" rx="4" fill="#dbeafe" stroke="#1d4ed8" stroke-width="2"/>' +
    '<line x1="22" y1="34" x2="64" y2="34" stroke="#1d4ed8" stroke-width="2.5"/>' +
    T(224, 38, '1. Đổi ra mol (m/M, V)', '1. To moles (m/M, V)', { size: 23, weight: 700, fill: '#1d4ed8' }) +
    /* Step 2: ratio arrows + text */
    '<rect x="14" y="84" width="372" height="62" rx="10" fill="#fff7ed" stroke="#ea580c" stroke-width="2"/>' +
    '<path d="M26,115 H58 M50,107 L60,115 L50,123" fill="none" stroke="#c2410c" stroke-width="3" stroke-linecap="round"/>' +
    T(224, 110, '2. Nhân tỉ lệ hệ số PTHH', '2. Apply equation mole ratio', { size: 23, weight: 700, fill: '#c2410c' }) +
    /* Step 3: beaker icon + text */
    '<rect x="14" y="156" width="372" height="62" rx="10" fill="#dcfce7" stroke="#15803d" stroke-width="2"/>' +
    '<path d="M28,172 H58 V204 H28 Z" fill="#bbf7d0" stroke="#15803d" stroke-width="2"/>' +
    T(224, 182, '3. Đổi ra m hoặc V khí', '3. Convert to mass or gas V', { size: 23, weight: 700, fill: '#15803d' }),
    232
  );

  /* 3. Why chain 2: Yield bar using 6.0 g / 10.0 g = 60% (no leak of 75% or 80%).
   *    Old version of this bar: Single-scale yield bar (SGK p.30: Fe theory 5.6 g = 224 px vs actual 4.2 g = 168 px -> 75%) */
  var picYield = card(
    T(200, 28, 'Hiệu suất H = (m′ / m) × 100%', 'Yield H = (actual / theory) × 100%', { size: 23, weight: 800, fill: '#1e293b' }) +
    /* Theory: 10.0 g -> 190 px */
    T(118, 94, 'Lí thuyết', 'Theory', { size: 23, weight: 700, fill: '#334155', anchor: 'end' }) +
    '<rect class="bar-theory" x="128" y="82" width="190" height="26" rx="5" fill="#94a3b8"/>' +
    '<text x="326" y="102" fill="#334155" font-size="23" font-weight="700">10 g</text>' +
    /* Actual: 6.0 g -> 114 px (exact 60% of 190 px) */
    T(118, 152, 'Thực tế', 'Actual', { size: 23, weight: 700, fill: '#15803d', anchor: 'end' }) +
    '<rect class="bar-actual" x="128" y="140" width="114" height="26" rx="5" fill="#16a34a"/>' +
    '<text x="250" y="160" fill="#15803d" font-size="23" font-weight="700">6 g</text>' +
    T(200, 212, 'H = (6 / 10) × 100% = 60%', 'H = (6 / 10) × 100% = 60%', { size: 23, weight: 800, fill: '#b45309' }),
    264
  );

  /* 4. Summary map: Balance + Flask + Yield bar */
  var picSummary = card(
    '<rect x="34" y="12" width="332" height="58" rx="12" fill="#eff6ff" stroke="#2563eb" stroke-width="2"/>' +
    T(200, 38, 'Cầu nối: Số mol (n)', 'Bridge: Moles (n)', { size: 23, weight: 800, fill: '#1d4ed8' }) +
    '<rect x="12" y="84" width="182" height="134" rx="10" fill="#fff7ed" stroke="#ea580c" stroke-width="2"/>' +
    '<path d="M88,96 H118 L128,124 H78 Z" fill="#fed7aa" stroke="#c2410c" stroke-width="2"/>' +
    T(103, 150, 'Theo PTHH', 'Stoichiometry', { size: 23, weight: 700, fill: '#c2410c' }) +
    '<text x="103" y="206" text-anchor="middle" fill="#334155" font-size="21" font-weight="700">m/V → n → m/V</text>' +
    '<rect x="206" y="84" width="182" height="134" rx="10" fill="#f0fdf4" stroke="#15803d" stroke-width="2"/>' +
    '<rect x="248" y="102" width="98" height="10" rx="3" fill="#bbf7d0"/><rect x="248" y="102" width="60" height="10" rx="3" fill="#16a34a"/>' +
    T(297, 150, 'Hiệu suất H%', 'Yield H%', { size: 23, weight: 700, fill: '#15803d' }) +
    '<text x="297" y="206" text-anchor="middle" fill="#334155" font-size="21" font-weight="700">H ≤ 100%</text>',
    232
  );

  /* 5. Connect figure for c8st-p1: 4Li + O2 -> 2Li2O, 0.4 mol Li on the left, "? mol Li₂O" on the right (0.2 mol is never printed) */
  var picConnect = card(
    '<text x="200" y="38" text-anchor="middle" fill="#0f172a" font-size="26" font-weight="800">4Li + O₂ → 2Li₂O</text>' +
    '<rect x="16" y="62" width="150" height="118" rx="10" fill="#f1f5f9" stroke="#64748b" stroke-width="2"/>' +
    '<path d="M44,92 H138 L128,108 H34 Z" fill="#cbd5e1" stroke="#475569" stroke-width="2"/>' +
    T(91, 138, '0,4 mol Li', '0.4 mol Li', { size: 23, weight: 700, fill: '#334155' }) +
    root.KL.svg.arrow(178, 120, 222, 120, '#64748b', 4) +
    '<rect x="234" y="62" width="150" height="118" rx="10" fill="#fff7ed" stroke="#ea580c" stroke-width="2"/>' +
    '<path d="M268,110 Q309,76 350,110 Z" fill="#ffffff" stroke="#94a3b8" stroke-width="2"/>' +
    T(309, 142, '? mol Li₂O', '? mol Li₂O', { size: 23, weight: 800, fill: '#c2410c' }),
    196
  );

  root.KL.registerLesson({
    id: 'c8-stoichiometry',
    version: 2,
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
          vi: 'Trong phòng thí nghiệm, thầy cho hoà tan hết 6,5 g kẽm (Zn, M = 65 g/mol) vào dung dịch hydrochloric acid dư: Zn + 2HCl → ZnCl₂ + H₂.',
          en: 'In the school lab, a teacher dissolves 6.5 g of zinc (Zn, M = 65 g/mol) completely in excess hydrochloric acid: Zn + 2HCl → ZnCl₂ + H₂.'
        },
        prompt: {
          vi: 'Ở điều kiện chuẩn (chất khí, 25 °C, 1 bar), thể tích khí hydrogen (H₂) thu được là bao nhiêu?',
          en: 'At standard conditions (gas, 25 °C, 1 bar), what volume of hydrogen gas (H₂) is produced?'
        },
        figure: {
          svg: picHook,
          alt: HOOK_ALT
        },
        options: [
          { text: { vi: '2,479 L khí H₂', en: '2.479 L of H₂ gas' } },
          { text: { vi: '6,5 L khí H₂', en: '6.5 L of H₂ gas' } },
          { text: { vi: '24,79 L khí H₂', en: '24.79 L of H₂ gas' } }
        ],
        answer: 0,
        reveal: {
          vi: 'Bước 1: n(Zn) = 6,5 / 65 = 0,1 mol. Bước 2: tỉ lệ 1 : 1 nên n(H₂) = 0,1 mol. Bước 3: ở 25 °C, 1 bar, V(H₂) = 0,1 × 24,79 = 2,479 L.',
          en: 'Step 1: n(Zn) = 6.5 / 65 = 0.1 mol. Step 2: 1 : 1 ratio gives n(H₂) = 0.1 mol. Step 3: at 25 °C, 1 bar, V(H₂) = 0.1 × 24.79 = 2.479 L.'
        }
      },
      explore: {
        intro: {
          vi: 'Chọn từng phản ứng mẫu, kéo thanh số mol và hiệu suất H% để xem ba bước: đổi sang mol → nhân tỉ lệ phương trình → tính lượng thực tế.',
          en: 'Pick each sample reaction and adjust moles and yield H% to watch the three steps: moles → ratio → actual yield.'
        },
        widget: 'c8-stoichiometry/stoich-calc',
        tasks: [
          { id: 't-zn', text: { vi: 'Ở phản ứng Zn → H₂, kéo thanh số mol và xem thể tích khí thay đổi (24,79 L/mol, 25 °C, 1 bar).', en: 'In Zn → H₂, drag the moles slider and watch the gas volume (24.79 L/mol, 25 °C, 1 bar).' }, auto: true },
          { id: 't-fe', text: { vi: 'Chọn Fe₂O₃ → Fe, rồi kéo thanh số mol. So số mol Fe với số mol Fe₂O₃.', en: 'Choose Fe₂O₃ → Fe, then drag the moles slider. Compare the moles of Fe with the moles of Fe₂O₃.' }, auto: true },
          { id: 't-yield', text: { vi: 'Kéo thanh hiệu suất xuống 85% hoặc thấp hơn rồi thả tay. So lượng thực tế với lí thuyết.', en: 'Drag the yield slider to 85% or lower and let go. Compare the actual amount with the theoretical amount.' }, auto: true }
        ]
      },
      why: {
        blocks: [
          {
            type: 'chain',
            items: [
              {
                text: { vi: 'Tính theo phương trình luôn qua số mol: đổi sang mol → tỉ lệ hệ số → đổi kết quả.', en: 'Always go through moles: convert to moles → apply ratio → convert to target unit.' },
                alt: { vi: 'Ba bước tính theo phương trình hoá học qua cầu nối số mol.', en: 'Three-step stoichiometry ladder using moles as the bridge.' },
                svg: picSteps
              },
              {
                text: { vi: 'Hiệu suất H = (m′ / m) × 100%, luôn so với lượng lí thuyết của chất thiếu (phản ứng hết).', en: 'Yield H = (actual / theory) × 100%, always based on the limiting reactant.' },
                alt: { vi: 'Thanh so sánh lượng sản phẩm lí thuyết 10 g và thực tế 6 g cho hiệu suất 60%.', en: 'Bar chart comparing 10 g theoretical product vs 6 g actual product giving 60% yield.' },
                svg: picYield
              }
            ]
          },
          {
            type: 'callout',
            kind: 'warning',
            text: {
              vi: '**An toàn phòng thí nghiệm:** Cho kim loại vào acid (HCl, H₂SO₄) sinh khí H₂ dễ cháy; phản ứng này, phản ứng đốt cháy và nung nóng chỉ thầy cô làm. Con đeo kính, đứng cách xa để quan sát.',
              en: '**Lab safety:** Metals in acid (HCl, H₂SO₄) give off flammable H₂ gas. Only the teacher does this, burning or strong heating. Wear goggles and watch from a distance.'
            }
          },
          {
            type: 'callout',
            kind: 'myth',
            text: {
              vi: '**"Cho dư một chất thì hiệu suất vượt 100%."** Sai. Phần lấy dư không sinh thêm sản phẩm nên lượng thu thực tế không bao giờ vượt mức tối đa lí thuyết và H luôn ≤ 100%.',
              en: '**"Adding extra reactant pushes yield above 100%."** Wrong. Leftover excess reactant creates no extra product, so actual output never beats the theoretical maximum and H ≤ 100%.'
            }
          },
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
                  feedback: { vi: 'Đúng: tỉ lệ 1 : 1, mà 0,3 mol ít hơn 0,35 mol, nên Fe hết trước và S còn dư.', en: 'Right: the ratio is 1 : 1 and 0.3 mol is less than 0.35 mol, so Fe runs out first and some S is left.' },
                  correct: true
                },
                {
                  text: { vi: 'Theo S, vì S ít gam hơn', en: 'S, because its mass is smaller' },
                  feedback: { vi: '11,2 g nhỏ hơn 16,8 g thật, nhưng phản ứng đi theo số mol: S có 0,35 mol, nhiều hơn Fe.', en: '11.2 g is indeed less than 16.8 g, but the reaction goes by moles: there are 0.35 mol of S, more than Fe.' }
                },
                {
                  text: { vi: 'Theo tổng khối lượng Fe và S', en: 'The total mass of Fe and S' },
                  feedback: { vi: 'Một phần S còn dư không vào FeS, nên cộng cả 28 g là quá nhiều.', en: 'Some S is left over and never becomes FeS, so adding up all 28 g gives too much.' }
                }
              ]
            }
          }
        ]
      },
      summary: {
        figure: {
          svg: picSummary,
          alt: {
            vi: 'Sơ đồ cầu nối số mol trong tính toán theo phương trình hoá học và công thức hiệu suất H ≤ 100%.',
            en: 'Summary map showing moles as the bridge for stoichiometry and yield H ≤ 100%.'
          }
        },
        keyPoints: [
          { text: { vi: 'Đổi gam hoặc lít sang mol trước khi dùng tỉ lệ phương trình.', en: 'Convert grams or litres to moles before applying ratios.' }, svg: picSteps, alt: { vi: 'Ba bước tính theo phương trình hoá học.', en: 'Three steps for stoichiometry calculations.' } },
          { text: { vi: 'Ở 25 °C, 1 bar: 1 mol chất khí chiếm 24,79 L.', en: 'At 25 °C and 1 bar, 1 mol gas is 24.79 L.' }, svg: picHook, alt: HOOK_ALT },
          { text: { vi: 'Hiệu suất H = (m′ / m) × 100% luôn tính theo chất thiếu.', en: 'Percent yield H = (actual / theory) × 100% uses limiting reactant.' }, svg: picYield, alt: { vi: 'So sánh 6 g thực tế và 10 g lí thuyết đạt hiệu suất 60%.', en: '6 g actual vs 10 g theoretical giving 60% yield.' } }
        ],
        links: [
          {
            lesson: 'c8-conservation',
            note: {
              vi: 'Phương trình hoá học cân bằng ở Bài 5 cung cấp đúng tỉ lệ số mol giữa chất tham gia và sản phẩm để tính toán ở Bài 6.',
              en: 'Balanced equations from Lesson 5 provide the exact mole ratios needed for all calculations in Lesson 6.'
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
                feedback: { vi: 'Đúng: 4 mol Li cho 2 mol Li₂O, nên số mol Li₂O bằng một nửa số mol Li.', en: 'Right: 4 mol of Li give 2 mol of Li₂O, so there is half as much Li₂O as Li.' },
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
                feedback: { vi: 'Rất tinh ý: 24 g Mg = 1 mol → 0,5 mol O₂ = 16 g O₂.', en: 'Sharp catch: 24 g Mg = 1 mol → 0.5 mol O₂ = 16 g O₂.' },
                correct: true
              },
              {
                text: { vi: 'Cân bằng sai hệ số của Mg và MgO trong PTHH', en: 'Balanced the Mg and MgO coefficients wrongly' },
                feedback: { vi: 'Phương trình 2Mg + O₂ → 2MgO đã cân bằng đúng; lỗi là áp dụng tỉ lệ hệ số trực tiếp cho gam.', en: '2Mg + O₂ → 2MgO is properly balanced; the error is treating coefficients as gram ratios.' }
              },
              {
                text: { vi: 'Quên nhân với 24,79 để đổi Mg ra lít', en: 'Forgot to multiply by 24.79 to get litres of Mg' },
                feedback: { vi: 'Mg là chất rắn nên không dùng 24,79 L/mol; chỉ cần đổi 24 g Mg ra 1 mol.', en: 'Mg is a solid, so 24.79 L/mol does not apply; just convert 24 g of Mg to 1 mol.' }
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
                feedback: { vi: 'Đúng: hiệu suất giữ nguyên nên lượng O₂ thực tế cũng tăng gấp ba: 1,2 × 3 = 3,6 mol.', en: 'Right: the yield is unchanged, so the actual O₂ triples too: 1.2 × 3 = 3.6 mol.' },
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
                feedback: { vi: 'Đúng: 0,4 mol HCl chỉ đủ cho 0,2 mol Mg, nên có 0,2 mol H₂.', en: 'Right: 0.4 mol of HCl is only enough for 0.2 mol of Mg, so 0.2 mol of H₂ forms.' },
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
                feedback: { vi: 'Chính xác: 64 g lí thuyết nhân với hiệu suất 70% bằng 44,8 g.', en: 'Spot on: 64 g theoretical times 70% equals 44.8 g.' },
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
                feedback: { vi: 'Đúng: 0,2 mol CuO cho lí thuyết 0,2 × 64 = 12,8 g Cu, và 9,6 / 12,8 = 75%.', en: 'Right: 0.2 mol of CuO gives 0.2 × 64 = 12.8 g of Cu in theory, and 9.6 / 12.8 = 75%.' },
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
  });
})(typeof window === 'undefined' ? globalThis : window);
