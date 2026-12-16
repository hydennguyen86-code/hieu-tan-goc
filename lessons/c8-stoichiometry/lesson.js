/* [Gemini] Lô LO-4 — KHTN 8 KNTT, Chương I Bài 6 (Tính theo phương trình hoá học). Tự soạn 100%. */
(function (root) {
  'use strict';
  var T = root.KL.svg.t, card = root.KL.svg.card;

  /* 1. Hook figure: Zn + 2HCl -> ZnCl2 + H2 (6.5 g Zn = 0.1 mol -> 0.1 mol H2 = 2.479 L at 25 C, 1 bar) */
  var picHook = card(
    '<rect x="24" y="14" width="352" height="44" rx="10" fill="#eff6ff" stroke="#2563eb" stroke-width="2"/>' +
    '<text x="200" y="43" text-anchor="middle" fill="#1d4ed8" font-size="20" font-weight="800">Zn + 2HCl → ZnCl₂ + H₂</text>' +
    '<rect x="24" y="74" width="144" height="84" rx="10" fill="#f1f5f9" stroke="#475569" stroke-width="2"/>' +
    T(96, 102, '6,5 g Zn', '6.5 g Zn', { size: 18, weight: 800, fill: '#334155' }) +
    '<text x="96" y="144" text-anchor="middle" fill="#0369a1" font-size="18" font-weight="700">0,1 mol</text>' +
    '<path d="M178,116 H222 M212,108 L224,116 L212,124" fill="none" stroke="#ea580c" stroke-width="3.5" stroke-linecap="round"/>' +
    '<rect x="232" y="74" width="144" height="84" rx="10" fill="#dcfce7" stroke="#15803d" stroke-width="2"/>' +
    T(304, 102, '0,1 mol H₂', '0.1 mol H₂', { size: 18, weight: 800, fill: '#15803d' }) +
    '<text x="304" y="144" text-anchor="middle" fill="#15803d" font-size="18" font-weight="700">2,479 L</text>' +
    T(200, 184, 'Điều kiện chuẩn: 25 °C, 1 bar', 'Standard: 25 °C, 1 bar', { size: 18, weight: 700, fill: '#475569' }),
    224
  );

  /* 2. Why chain 1: 3-step stoichiometry ladder */
  var picSteps = card(
    '<rect x="18" y="14" width="364" height="52" rx="10" fill="#eff6ff" stroke="#2563eb" stroke-width="2"/>' +
    T(200, 34, '1. Đổi ra mol: n = m / M hoặc V / 24,79', '1. Convert to moles: m / M or V / 24.79', { size: 18, weight: 700, fill: '#1d4ed8' }) +
    '<rect x="18" y="80" width="364" height="52" rx="10" fill="#fff7ed" stroke="#ea580c" stroke-width="2"/>' +
    T(200, 100, '2. Nhân tỉ lệ hệ số theo phương trình', '2. Apply equation mole ratio', { size: 18, weight: 700, fill: '#c2410c' }) +
    '<rect x="18" y="146" width="364" height="52" rx="10" fill="#dcfce7" stroke="#15803d" stroke-width="2"/>' +
    T(200, 166, '3. Đổi ra m = n × M hoặc V = n × 24,79', '3. Convert to m = n × M or V = n × 24.79', { size: 18, weight: 700, fill: '#15803d' }),
    214
  );

  /* 3. Why chain 2: Single-scale yield bar (SGK p.30: Fe theory 5.6 g = 224 px vs actual 4.2 g = 168 px -> 75%) */
  var picYield = card(
    T(200, 24, 'Hiệu suất H = (m′ / m) × 100%', 'Yield H = (actual / theory) × 100%', { size: 18, weight: 800, fill: '#1e293b' }) +
    /* Theory: 5.6 g -> 224 px */
    T(100, 82, 'Lí thuyết', 'Theory', { size: 18, weight: 700, fill: '#334155', anchor: 'end' }) +
    '<rect class="bar-theory" x="110" y="70" width="224" height="24" rx="5" fill="#94a3b8"/>' +
    '<text x="342" y="89" fill="#334155" font-size="18" font-weight="700">5,6 g</text>' +
    /* Actual: 4.2 g -> 168 px (exact 75% of 224 px) */
    T(100, 134, 'Thực tế', 'Actual', { size: 18, weight: 700, fill: '#15803d', anchor: 'end' }) +
    '<rect class="bar-actual" x="110" y="122" width="168" height="24" rx="5" fill="#16a34a"/>' +
    '<text x="286" y="141" fill="#15803d" font-size="18" font-weight="700">4,2 g</text>' +
    T(200, 184, 'H = (4,2 / 5,6) × 100% = 75%', 'H = (4.2 / 5.6) × 100% = 75%', { size: 18, weight: 800, fill: '#b45309' }),
    224
  );

  /* 4. Summary map: 3-step stoichiometry + Reaction yield */
  var picSummary = card(
    '<rect x="44" y="10" width="312" height="52" rx="12" fill="#eff6ff" stroke="#2563eb" stroke-width="2"/>' +
    T(200, 32, 'Cầu nối: Số mol (n)', 'Bridge: Moles (n)', { size: 18, weight: 800, fill: '#1d4ed8' }) +
    '<rect x="12" y="78" width="182" height="120" rx="10" fill="#fff7ed" stroke="#ea580c" stroke-width="2"/>' +
    T(103, 108, 'Tính theo PTHH', 'Stoichiometry', { size: 18, weight: 700, fill: '#c2410c' }) +
    T(103, 158, 'm/V → n → m/V', 'm/V → n → m/V', { size: 18, weight: 700, fill: '#334155' }) +
    '<rect x="206" y="78" width="182" height="120" rx="10" fill="#f0fdf4" stroke="#15803d" stroke-width="2"/>' +
    T(297, 108, 'Hiệu suất H%', 'Yield H%', { size: 18, weight: 700, fill: '#15803d' }) +
    T(297, 158, 'H = m′/m ≤ 100%', 'actual/theory ≤ 100%', { size: 18, weight: 700, fill: '#334155' }),
    212
  );

  /* 5. Connect figure linking c8-conservation & c8-mole to c8-stoichiometry */
  var picConnect = card(
    '<rect x="16" y="14" width="368" height="108" rx="12" fill="#f5f3ff" stroke="#7c3aed" stroke-width="2"/>' +
    T(200, 44, 'Bài 5 (PTHH) + Bài Mol (n = m / M)', 'Lesson 5 (Equation) + Moles (n = m / M)', { size: 18, weight: 800, fill: '#6d28d9' }) +
    T(200, 92, 'Fe₂O₃ + 3H₂ → 2Fe + 3H₂O (tỉ lệ 1 : 2)', 'Fe₂O₃ + 3H₂ → 2Fe + 3H₂O (ratio 1 : 2)', { size: 18, weight: 700, fill: '#334155' }) +
    '<path d="M200 124 V152 M193 143 L200 152 L207 143" fill="none" stroke="#64748b" stroke-width="3" stroke-linecap="round"/>' +
    '<rect x="16" y="156" width="368" height="112" rx="12" fill="#f0fdf4" stroke="#15803d" stroke-width="2"/>' +
    T(200, 188, 'Bài 6: Tính lượng chất sản phẩm', 'Lesson 6: Calculate product amount', { size: 18, weight: 800, fill: '#15803d' }) +
    T(200, 238, '0,1 mol Fe₂O₃ → 0,2 mol Fe (11,2 g)', '0.1 mol Fe₂O₃ → 0.2 mol Fe (11.2 g)', { size: 18, weight: 700, fill: '#166534' }),
    286
  );

  root.KL.registerLesson({
    id: 'c8-stoichiometry',
    version: 1,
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
          vi: 'Ở điều kiện chuẩn (25 °C, 1 bar), thể tích khí hydrogen (H₂) thu được là bao nhiêu?',
          en: 'At standard conditions (25 °C, 1 bar), what volume of hydrogen gas (H₂) is produced?'
        },
        figure: {
          svg: picHook,
          alt: {
            vi: 'Từ 6,5 g kẽm bằng 0,1 mol suy ra 0,1 mol khí H2 chiếm 2,479 lít ở 25 độ C và 1 bar.',
            en: 'From 6.5 g zinc (0.1 mol), stoichiometry gives 0.1 mol H2 occupying 2.479 L at 25 C and 1 bar.'
          }
        },
        options: [
          { text: { vi: '2,479 L', en: '2.479 L' } },
          { text: { vi: '6,5 L, vì tỉ lệ hệ số giữa Zn và H₂ là 1 : 1 nên số lít bằng số gam', en: '6.5 L, because the 1 : 1 ratio makes litres equal grams' } },
          { text: { vi: '24,79 L, vì cứ có phản ứng sinh khí là luôn tạo ra đúng 1 mol khí', en: '24.79 L, because every gas reaction produces exactly 1 mol of gas' } }
        ],
        answer: 0,
        reveal: {
          vi: 'Bước 1: n(Zn) = 6,5 / 65 = 0,1 mol. Bước 2: tỉ lệ 1 : 1 nên n(H₂) = 0,1 mol. Bước 3: V = 0,1 × 24,79 = 2,479 L.',
          en: 'Step 1: n(Zn) = 6.5 / 65 = 0.1 mol. Step 2: 1 : 1 ratio gives n(H₂) = 0.1 mol. Step 3: V = 0.1 × 24.79 = 2.479 L.'
        }
      },
      explore: {
        intro: {
          vi: 'Chọn từng phản ứng mẫu, kéo thanh số mol và hiệu suất H% để xem máy tính đi qua ba bước: đổi sang mol → nhân tỉ lệ phương trình → tính lượng thực tế.',
          en: 'Pick each sample reaction and adjust moles and yield H% to watch the three steps: moles → ratio → actual yield.'
        },
        widget: 'c8-stoichiometry/stoich-calc',
        tasks: [
          { id: 't-zn', text: { vi: 'Thử phản ứng Zn → H₂ và kéo thanh số mol để xem thể tích khí (24,79 L/mol).', en: 'Test Zn → H₂ and adjust moles to inspect gas volume (24.79 L/mol).' }, auto: true },
          { id: 't-fe', text: { vi: 'Chuyển sang phản ứng Fe₂O₃ → Fe (tỉ lệ 1 : 2) để xem số mol Fe gấp đôi.', en: 'Switch to Fe₂O₃ → Fe (1 : 2 ratio) to see Fe moles double.' }, auto: true },
          { id: 't-yield', text: { vi: 'Kéo thanh hiệu suất H% xuống từ 85% trở xuống để so sánh thực tế và lí thuyết.', en: 'Lower yield H% to 85% or below to compare actual vs theoretical amounts.' }, auto: true }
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
                text: { vi: 'Phản ứng thực tế không hoàn toàn nên m′ ≤ m (lí thuyết), H = (m′ / m) × 100%.', en: 'Real reactions are incomplete, so actual m′ ≤ theory m and H = (m′ / m) × 100%.' },
                alt: { vi: 'Thanh so sánh lượng Fe lí thuyết 5,6 g và thực tế 4,2 g cho hiệu suất 75%.', en: 'Bar chart comparing 5.6 g theoretical Fe vs 4.2 g actual Fe giving 75% yield.' },
                svg: picYield
              }
            ]
          },
          {
            type: 'callout',
            kind: 'warning',
            text: {
              vi: '**An toàn phòng thí nghiệm:** Phản ứng giữa kim loại với acid (HCl, H₂SO₄) sinh khí H₂ dễ cháy và phản ứng nhiệt phân ở nhiệt độ cao chỉ tiến hành ở phòng thí nghiệm trường học có giáo viên giám sát.',
              en: '**Lab safety:** Metal-acid reactions producing flammable H₂ gas and high-heat decompositions must only be performed in a school lab supervised by a teacher.'
            }
          },
          {
            type: 'callout',
            kind: 'myth',
            text: {
              vi: '**"Hiệu suất phản ứng có thể đạt 120% nếu cho dư nhiều chất phản ứng."** Sai. Lượng sản phẩm thực tế không thể vượt lượng lí thuyết tối đa tính theo phương trình, nên H luôn ≤ 100%.',
              en: '**"Percent yield can reach 120% if you add extra reactants."** Wrong. Actual product can never exceed the maximum theoretical yield from the equation, so H is always ≤ 100%.'
            }
          },
          {
            type: 'check',
            question: {
              id: 'c8st-chk1',
              type: 'mcq',
              kind: 'explain',
              prompt: {
                vi: 'Khi một phản ứng hoá học có hiệu suất nhỏ hơn 100%, nhận xét nào sau đây là đúng?',
                en: 'When a chemical reaction has a percent yield below 100%, which statement is correct?'
              },
              explain: {
                vi: 'Khi H < 100%, lượng sản phẩm thu thực tế nhỏ hơn lượng lí thuyết, và muốn thu đủ một lượng sản phẩm nhất định phải dùng nhiều chất phản ứng hơn lí thuyết.',
                en: 'With H < 100%, actual product is less than theoretical yield, and producing a target output requires more reactant than theory predicts.'
              },
              options: [
                {
                  text: { vi: 'Lượng sản phẩm thực tế nhỏ hơn lượng tính theo lí thuyết', en: 'Actual product collected is less than the theoretical amount' },
                  feedback: { vi: 'Chính xác: đó là lí do m′ < m và H = (m′ / m) × 100% < 100%.', en: 'Exact: that is why actual < theory and H < 100%.' },
                  correct: true
                },
                {
                  text: { vi: 'Lượng sản phẩm thực tế luôn lớn hơn gấp đôi lượng tính theo phương trình', en: 'Actual product collected is always twice the amount predicted by theory' },
                  feedback: { vi: 'Sản phẩm thực tế không bao giờ vượt quá lượng lí thuyết (m′ ≤ m).', en: 'Actual product can never exceed theoretical yield (actual ≤ theory).' }
                },
                {
                  text: { vi: 'Phản ứng đó vi phạm định luật bảo toàn khối lượng nên không lập được PTHH', en: 'The reaction violates conservation of mass so no equation can be written' },
                  feedback: { vi: 'Định luật bảo toàn khối lượng vẫn đúng; chỉ là một phần chất ban đầu chưa phản ứng hết.', en: 'Mass is still conserved; part of the reactant simply remained unreacted.' }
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
          { text: { vi: 'Ở 25 °C, 1 bar: 1 mol khí chiếm 24,79 L.', en: 'At 25 °C and 1 bar, 1 mol gas is 24.79 L.' }, svg: picHook, alt: { vi: '0,1 mol khí H2 chiếm 2,479 L ở 25 độ C, 1 bar.', en: '0.1 mol H2 gas occupying 2.479 L at 25 C, 1 bar.' } },
          { text: { vi: 'Hiệu suất H = (m′ / m) × 100% luôn ≤ 100%.', en: 'Percent yield H = (actual / theory) × 100% ≤ 100%.' }, svg: picYield, alt: { vi: 'So sánh 4,2 g thực tế và 5,6 g lí thuyết đạt hiệu suất 75%.', en: '4.2 g actual vs 5.6 g theoretical giving 75% yield.' } }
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
              vi: 'Hai công thức n = m / M và V = n × 24,79 (ở 25 °C, 1 bar) từ bài Mol giúp đổi qua lại giữa gam, lít khí và số mol.',
              en: 'Formulas n = m / M and V = n × 24.79 (25 °C, 1 bar) from the Mole lesson convert between grams, gas litres, and moles.'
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
            prompt: {
              vi: 'Nối với Bài 5 và bài Mol: cho phản ứng Fe₂O₃ + 3H₂ → 2Fe + 3H₂O. Nếu 0,1 mol Fe₂O₃ phản ứng hoàn toàn thì thu được bao nhiêu mol Fe?',
              en: 'Connecting to Lesson 5 and Moles: in Fe₂O₃ + 3H₂ → 2Fe + 3H₂O, reacting 0.1 mol of Fe₂O₃ completely yields how many moles of Fe?'
            },
            figure: {
              svg: picConnect,
              alt: {
                vi: 'Sơ đồ nối phương trình Fe2O3 + 3H2 -> 2Fe + 3H2O (tỉ lệ 1:2) cho thấy 0,1 mol Fe2O3 tạo 0,2 mol Fe.',
                en: 'Diagram linking Fe2O3 + 3H2 -> 2Fe + 3H2O (1:2 ratio) showing 0.1 mol Fe2O3 produces 0.2 mol Fe.'
              }
            },
            explain: {
              vi: 'Theo phương trình, tỉ lệ mol Fe₂O₃ : Fe = 1 : 2, nên 0,1 mol Fe₂O₃ tạo ra 0,1 × 2 = 0,2 mol Fe.',
              en: 'From the equation, the mole ratio Fe₂O₃ : Fe is 1 : 2, so 0.1 mol Fe₂O₃ yields 0.1 × 2 = 0.2 mol Fe.'
            },
            options: [
              {
                text: { vi: '0,2 mol Fe', en: '0.2 mol Fe' },
                feedback: { vi: 'Chuẩn xác: hệ số của Fe là 2 nên số mol Fe gấp đôi số mol Fe₂O₃.', en: 'Spot on: Fe has coefficient 2, doubling the moles of Fe₂O₃.' },
                correct: true
              },
              {
                text: { vi: '0,1 mol Fe, vì mọi phản ứng luôn có tỉ lệ chất bằng 1 : 1', en: '0.1 mol Fe, because every reaction has a 1 : 1 ratio' },
                feedback: { vi: 'Con cần nhìn hệ số trước Fe là 2: 1 mol Fe₂O₃ tạo ra 2 mol Fe.', en: 'Check the coefficient 2 in front of Fe: 1 mol Fe₂O₃ yields 2 mol Fe.' }
              },
              {
                text: { vi: '0,05 mol Fe, vì phải chia số mol Fe₂O₃ cho hệ số 2 của Fe', en: '0.05 mol Fe, from dividing Fe₂O₃ moles by Fe’s coefficient 2' },
                feedback: { vi: 'Con chia ngược rồi: cứ 1 mol Fe₂O₃ tạo 2 mol Fe nên phải nhân 2.', en: 'Reversed ratio: 1 mol Fe₂O₃ makes 2 mol Fe, so multiply by 2.' }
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
              vi: 'Tỉ lệ 2 : 1 là tỉ lệ số mol, không phải tỉ lệ gam! 24 g Mg = 1 mol → cần 0,5 mol O₂ = 0,5 × 32 = 16 g O₂.',
              en: '2 : 1 is the mole ratio, not the mass ratio! 24 g Mg = 1 mol → needs 0.5 mol O₂ = 0.5 × 32 = 16 g O₂.'
            },
            options: [
              {
                text: { vi: 'Dùng tỉ lệ 2 : 1 cho gam thay vì số mol (đúng là 16 g O₂)', en: 'Applied the 2 : 1 ratio to grams instead of moles (needs 16 g O₂)' },
                feedback: { vi: 'Rất tinh ý: 24 g Mg = 1 mol → 0,5 mol O₂ = 16 g O₂.', en: 'Sharp catch: 24 g Mg = 1 mol → 0.5 mol O₂ = 16 g O₂.' },
                correct: true
              },
              {
                text: { vi: 'Minh cân bằng sai phương trình, đúng phải là Mg + O₂ → MgO', en: 'Minh balanced the equation wrongly; it should be Mg + O₂ → MgO' },
                feedback: { vi: 'Phương trình 2Mg + O₂ → 2MgO đã cân bằng đúng; lỗi là áp dụng tỉ lệ hệ số trực tiếp cho gam.', en: '2Mg + O₂ → 2MgO is properly balanced; the error is treating coefficients as gram ratios.' }
              },
              {
                text: { vi: 'Quên nhân thêm 24,79 L để đổi khối lượng magie rắn sang thể tích khí', en: 'Forgot to multiply solid magnesium mass by 24.79 L/mol' },
                feedback: { vi: 'Mg là kim loại rắn nên không dùng 24,79 L; chỉ cần đổi 24 g Mg sang 1 mol.', en: 'Mg is a solid metal, so never use 24.79 L; convert 24 g Mg to 1 mol.' }
              }
            ]
          },
          {
            id: 'c8st-p3',
            type: 'mcq',
            kind: 'what-if',
            prompt: {
              vi: 'Khi nhiệt phân 1 mol KClO₃ theo phương trình 2KClO₃ → 2KCl + 3O₂, nếu hiệu suất phản ứng nhỏ hơn 100% thì số mol O₂ thu được sẽ như thế nào so với 1,5 mol?',
              en: 'Heating 1 mol of KClO₃ via 2KClO₃ → 2KCl + 3O₂ with yield below 100% produces how much O₂ compared to 1.5 mol?'
            },
            explain: {
              vi: 'Theo lí thuyết 1 mol KClO₃ tạo 1,5 mol O₂; vì hiệu suất H < 100% nên lượng O₂ thực tế thu được nhỏ hơn 1,5 mol.',
              en: 'Theory predicts 1.5 mol O₂ from 1 mol KClO₃; because H < 100%, actual O₂ is less than 1.5 mol.'
            },
            options: [
              {
                text: { vi: 'Nhỏ hơn 1,5 mol', en: 'Less than 1.5 mol' },
                feedback: { vi: 'Đúng rồi: hiệu suất dưới 100% luôn làm sản phẩm thực tế ít hơn lí thuyết.', en: 'Right: yield below 100% always gives less product than theory.' },
                correct: true
              },
              {
                text: { vi: 'Lớn hơn 1,5 mol vì hiệu suất nhỏ làm khí oxygen thoát ra nhiều hơn', en: 'More than 1.5 mol because lower yield releases extra oxygen gas' },
                feedback: { vi: 'Ngược lại: phản ứng không hoàn toàn nên tạo ít sản phẩm hơn lí thuyết.', en: 'The opposite: an incomplete reaction yields less product than theory.' }
              },
              {
                text: { vi: 'Luôn bằng đúng 1,5 mol bất kể hiệu suất phản ứng là bao nhiêu phần trăm', en: 'Always exactly 1.5 mol regardless of the reaction percent yield' },
                feedback: { vi: 'Chỉ đạt 1,5 mol khi hiệu suất bằng đúng 100%.', en: 'You only get 1.5 mol if the yield is 100%.' }
              }
            ]
          },
          {
            id: 'c8st-p4',
            type: 'mcq',
            kind: 'compute',
            prompt: {
              vi: 'Cho 4,8 g Mg (M = 24 g/mol) tác dụng hoàn toàn với dung dịch H₂SO₄ loãng: Mg + H₂SO₄ → MgSO₄ + H₂. Thể tích khí H₂ thu được ở 25 °C, 1 bar là bao nhiêu?',
              en: 'Reacting 4.8 g of Mg (M = 24 g/mol) completely with dilute H₂SO₄ (Mg + H₂SO₄ → MgSO₄ + H₂) yields what volume of H₂ at 25 °C, 1 bar?'
            },
            explain: {
              vi: 'n(Mg) = 4,8 / 24 = 0,2 mol → n(H₂) = 0,2 mol → V(H₂) = 0,2 × 24,79 = 4,958 L.',
              en: 'n(Mg) = 4.8 / 24 = 0.2 mol → n(H₂) = 0.2 mol → V(H₂) = 0.2 × 24.79 = 4.958 L.'
            },
            options: [
              {
                text: { vi: '4,958 L', en: '4.958 L' },
                feedback: { vi: 'Chính xác: 0,2 mol × 24,79 L/mol = 4,958 L.', en: 'Exact: 0.2 mol × 24.79 L/mol = 4.958 L.' },
                correct: true
              },
              {
                text: { vi: '0,4 L, vì lấy 0,2 mol nhân với khối lượng mol M(H₂) = 2', en: '0.4 L, from multiplying 0.2 mol by H₂ molar mass 2' },
                feedback: { vi: '0,2 × 2 = 0,4 g là khối lượng khí H₂, không phải thể tích; thể tích phải nhân 24,79.', en: '0.2 × 2 = 0.4 g is mass, not volume; multiply moles by 24.79 L/mol.' }
              },
              {
                text: { vi: '24,79 L, vì cứ có khí H₂ bay ra là luôn chiếm đúng 24,79 L', en: '24.79 L, because H₂ gas always occupies exactly 24.79 L' },
                feedback: { vi: '24,79 L là thể tích của 1 mol; ở đây chỉ có 0,2 mol khí H₂.', en: '24.79 L is for 1 mol; here we only have 0.2 mol of H₂.' }
              }
            ]
          }
        ]
      },
      apply: {
        intro: {
          vi: 'Áp dụng tính toán theo phương trình và hiệu suất H% vào lò nung vôi và luyện gang thép trong sản xuất.',
          en: 'Apply stoichiometry and percent yield to lime kilns and iron smelting in real production.'
        },
        questions: [
          {
            id: 'c8st-a1',
            type: 'mcq',
            kind: 'real-world',
            prompt: {
              vi: 'Nung 100 g đá vôi CaCO₃ (M = 100 g/mol) theo phương trình CaCO₃ → CaO + CO₂ (M_CaO = 56 g/mol). Biết hiệu suất lò nung đạt 80%, khối lượng vôi sống CaO thực tế thu được là bao nhiêu?',
              en: 'Heating 100 g of limestone CaCO₃ (M = 100) via CaCO₃ → CaO + CO₂ (M_CaO = 56) at 80% yield produces how many grams of quicklime CaO?'
            },
            explain: {
              vi: 'n(CaCO₃) = 100 / 100 = 1 mol → m(CaO lí thuyết) = 1 × 56 = 56 g → m(CaO thực tế) = 56 × 80% = 44,8 g.',
              en: 'n(CaCO₃) = 1 mol → theoretical CaO = 56 g → actual CaO = 56 × 80% = 44.8 g.'
            },
            options: [
              {
                text: { vi: '44,8 g', en: '44.8 g' },
                feedback: { vi: 'Chuẩn xác: 56 g lí thuyết nhân với hiệu suất 80% bằng 44,8 g.', en: 'Spot on: 56 g theoretical times 80% equals 44.8 g.' },
                correct: true
              },
              {
                text: { vi: '56 g, vì hiệu suất 80% không làm thay đổi lượng vôi sống thu được', en: '56 g, because 80% yield does not reduce the quicklime output' },
                feedback: { vi: '56 g là lượng lí thuyết ứng với H = 100%; cần nhân thêm 80%.', en: '56 g is the 100% theoretical yield; multiply by 80%.' }
              },
              {
                text: { vi: '70 g, vì lấy 56 g chia cho 80% để bù phần hao hụt trong lò nung', en: '70 g, from dividing 56 g by 80% to make up for kiln losses' },
                feedback: { vi: 'Không thể thu thực tế nhiều hơn 56 g lí thuyết! Tính sản phẩm thực tế phải nhân 80%.', en: 'Actual product cannot exceed 56 g theory! Multiply by 80% for actual product.' }
              }
            ]
          },
          {
            id: 'c8st-a2',
            type: 'mcq',
            kind: 'real-world',
            prompt: {
              vi: 'Khử 0,1 mol Fe₂O₃ bằng khí H₂ dư (Fe₂O₃ + 3H₂ → 2Fe + 3H₂O) thu được lí thuyết 11,2 g sắt, nhưng thực tế chỉ cân được 8,4 g sắt. Hiệu suất phản ứng là bao nhiêu?',
              en: 'Reducing 0.1 mol of Fe₂O₃ with excess H₂ theoretically yields 11.2 g of iron, but only 8.4 g is collected. What is the percent yield?'
            },
            explain: {
              vi: 'H = (m′ / m) × 100% = (8,4 / 11,2) × 100% = 75%.',
              en: 'H = (actual / theory) × 100% = (8.4 / 11.2) × 100% = 75%.'
            },
            options: [
              {
                text: { vi: '75%', en: '75%' },
                feedback: { vi: 'Chính xác: (8,4 / 11,2) × 100% = 75%.', en: 'Exact: (8.4 / 11.2) × 100% = 75%.' },
                correct: true
              },
              {
                text: { vi: '133,3%, vì lấy 11,2 chia cho 8,4 rồi nhân với 100%', en: '133.3%, from dividing 11.2 by 8.4 times 100%' },
                feedback: { vi: 'Con chia ngược rồi! Hiệu suất không bao giờ vượt 100%: lấy thực tế (8,4) chia lí thuyết (11,2).', en: 'Inverted fraction! Yield never exceeds 100%: divide actual (8.4) by theory (11.2).' }
              },
              {
                text: { vi: '25%, là phần trăm khối lượng sắt bị thiếu hụt so với lí thuyết', en: '25%, which is the percentage of iron lost compared to theory' },
                feedback: { vi: '25% là phần hao hụt (100% − 75%); hiệu suất là tỉ lệ phần thu được (75%).', en: '25% is the loss (100% − 75%); yield is the recovered portion (75%).' }
              }
            ]
          },
          {
            id: 'c8st-a3',
            type: 'open',
            kind: 'real-world',
            prompt: {
              vi: 'Một nhà máy sản xuất vôi sống có hiệu suất nung đá vôi đạt 80%. Để giao đủ đúng 56 tấn vôi sống cho khách hàng, nhà máy phải nạp nhiều hơn hay ít hơn 100 tấn đá vôi? Giải thích ngắn gọn.',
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
              { vi: 'Khẳng định phải nạp nhiều hơn 100 tấn đá vôi (tính được 125 tấn càng tốt)', en: 'States it must feed more than 100 tonnes of limestone (125 tonnes)' },
              { vi: 'Giải thích vì hiệu suất < 100% nên lượng chất phản ứng thực tế cần lớn hơn lí thuyết', en: 'Explains that H < 100% requires more actual reactant than theory' }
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
            front: { vi: 'Ở điều kiện chuẩn 25 °C, 1 bar, công thức đổi số mol khí sang thể tích là gì?', en: 'At 25 °C and 1 bar, how do you convert moles of gas to volume?' },
            back: { vi: 'V = n × 24,79 (L), và ngược lại n = V / 24,79 (mol).', en: 'V = n × 24.79 (L), and inversely n = V / 24.79 (mol).' }
          },
          {
            id: 'c8st-r3',
            front: { vi: 'Viết công thức tính hiệu suất phản ứng H theo khối lượng và theo số mol.', en: 'Write the percent yield formula H by mass and by moles.' },
            back: { vi: 'H = (m′ / m) × 100% = (n′ / n) × 100% (m′, n′ là thực tế; m, n là lí thuyết).', en: 'H = (actual / theory) × 100% using either mass or moles.' }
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
