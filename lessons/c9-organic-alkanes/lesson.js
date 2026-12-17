(function (root) {
  'use strict';
  var KL = root.KL, T = KL.svg.t;
  function q(vi, en) { return { vi: vi, en: en }; }
  function search(text) { return 'https://www.youtube.com/results?search_query=' + encodeURIComponent(text); }

  function figHook() {
    var inner = [
      '<rect x="14" y="14" width="156" height="184" rx="12" fill="#ecfdf5" stroke="#10b981" stroke-width="2"/>',
      T(92, 42, 'Hợp chất hữu cơ', 'Organic compounds', { size: 15, weight: 700, fill: '#065f46' }),
      T(92, 102, 'CH₄, C₄H₁₀', 'CH₄, C₄H₁₀', { size: 16, weight: 700, fill: '#047857' }),
      T(92, 158, 'C₂H₅OH, CH₃COOH', 'C₂H₅OH, CH₃COOH', { size: 15, fill: '#047857' }),

      '<rect x="190" y="14" width="156" height="184" rx="12" fill="#fef3c7" stroke="#d97706" stroke-width="2"/>',
      T(268, 42, 'Vô cơ chứa C', 'Inorganic with C', { size: 15, weight: 700, fill: '#92400e' }),
      T(268, 102, 'CO, CO₂', 'CO, CO₂', { size: 16, weight: 700, fill: '#b45309' }),
      T(268, 158, 'H₂CO₃, CaCO₃', 'H₂CO₃, CaCO₃', { size: 15, fill: '#78350f' })
    ];
    return '<svg viewBox="0 0 360 212" xmlns="http://www.w3.org/2000/svg">' + inner.join('') + '</svg>';
  }

  function figOrganicTypes() {
    var inner = [
      '<rect x="14" y="14" width="332" height="184" rx="12" fill="#f8fafc" stroke="#0f766e" stroke-width="2"/>',
      T(180, 42, 'Phân loại hợp chất hữu cơ', 'Classifying organic compounds', { size: 15, weight: 700, fill: '#0f172a' }),
      '<rect x="28" y="66" width="144" height="114" rx="10" fill="#ecfdf5" stroke="#10b981" stroke-width="2"/>',
      T(100, 96, 'Hydrocarbon', 'Hydrocarbons', { size: 15, weight: 700, fill: '#065f46' }),
      T(100, 142, 'Chỉ C và H (CH₄)', 'Only C & H (CH₄)', { size: 15, fill: '#047857' }),
      '<rect x="188" y="66" width="144" height="114" rx="10" fill="#eff6ff" stroke="#2563eb" stroke-width="2"/>',
      T(260, 96, 'Dẫn xuất HC', 'Derivatives', { size: 15, weight: 700, fill: '#1e40af' }),
      T(260, 142, 'Thêm O, N, Cl…', 'Plus O, N, Cl…', { size: 15, fill: '#1d4ed8' })
    ];
    return '<svg viewBox="0 0 360 212" xmlns="http://www.w3.org/2000/svg">' + inner.join('') + '</svg>';
  }

  function figAlkaneSeries() {
    var inner = [
      '<rect x="14" y="14" width="332" height="184" rx="12" fill="#eff6ff" stroke="#2563eb" stroke-width="2"/>',
      T(180, 40, '4 alkane đầu tiên (CₙH₂ₙ₊₂)', 'First 4 alkanes (CₙH₂ₙ₊₂)', { size: 15, weight: 700, fill: '#1e40af' }),
      '<rect x="28" y="64" width="144" height="50" rx="8" fill="#ffffff" stroke="#2563eb" stroke-width="2"/>',
      T(100, 90, 'CH₄ · Methane', 'CH₄ · Methane', { size: 15, weight: 700, fill: '#1d4ed8' }),
      '<rect x="188" y="64" width="144" height="50" rx="8" fill="#ffffff" stroke="#2563eb" stroke-width="2"/>',
      T(260, 90, 'C₂H₆ · Ethane', 'C₂H₆ · Ethane', { size: 15, weight: 700, fill: '#1d4ed8' }),
      '<rect x="28" y="128" width="144" height="50" rx="8" fill="#ffffff" stroke="#0f766e" stroke-width="2"/>',
      T(100, 154, 'C₃H₈ · Propane', 'C₃H₈ · Propane', { size: 15, weight: 700, fill: '#0f766e' }),
      '<rect x="188" y="128" width="144" height="50" rx="8" fill="#ffffff" stroke="#0f766e" stroke-width="2"/>',
      T(260, 154, 'C₄H₁₀ · Butane', 'C₄H₁₀ · Butane', { size: 15, weight: 700, fill: '#0f766e' })
    ];
    return '<svg viewBox="0 0 360 212" xmlns="http://www.w3.org/2000/svg">' + inner.join('') + '</svg>';
  }

  function figCombustion() {
    var inner = [
      '<rect x="14" y="14" width="332" height="184" rx="12" fill="#fff7ed" stroke="#ea580c" stroke-width="2"/>',
      T(180, 42, 'Phản ứng cháy toả nhiệt mạnh', 'Strongly exothermic combustion', { size: 15, weight: 700, fill: '#9a3412' }),
      T(180, 96, 'C₃H₈ + 5O₂ → 3CO₂ + 4H₂O', 'C₃H₈ + 5O₂ → 3CO₂ + 4H₂O', { size: 16, weight: 700, fill: '#c2410c' }),
      T(180, 146, 'Làm mờ bình (H₂O) · Đục nước vôi (CO₂)', 'Mists glass (H₂O) · Cloudy limewater', { size: 15, fill: '#7c2d12' })
    ];
    return '<svg viewBox="0 0 360 212" xmlns="http://www.w3.org/2000/svg">' + inner.join('') + '</svg>';
  }

  function figSummaryMap() {
    var inner = [
      '<rect x="86" y="12" width="188" height="50" rx="12" fill="#ecfdf5" stroke="#10b981" stroke-width="2.5"/>',
      T(180, 34, 'Hợp chất hữu cơ', 'Organic compounds', { size: 16, weight: 700, fill: '#065f46' }),
      '<line x1="130" y1="62" x2="88" y2="110" stroke="#475569" stroke-width="2.5"/>',
      '<line x1="230" y1="62" x2="272" y2="110" stroke="#475569" stroke-width="2.5"/>',
      '<rect x="14" y="112" width="148" height="86" rx="10" fill="#eff6ff" stroke="#2563eb" stroke-width="2"/>',
      T(88, 142, 'Alkane (CₙH₂ₙ₊₂)', 'Alkanes (CₙH₂ₙ₊₂)', { size: 15, weight: 700, fill: '#1e40af' }),
      T(88, 174, 'Mạch hở, liên kết đơn', 'Open, single bonds', { size: 15, fill: '#1d4ed8' }),
      '<rect x="198" y="112" width="148" height="86" rx="10" fill="#fff7ed" stroke="#ea580c" stroke-width="2"/>',
      T(272, 142, 'Ứng dụng nhiên liệu', 'Fuel applications', { size: 15, weight: 700, fill: '#9a3412' }),
      T(272, 174, 'Gas, xăng, dầu, nến', 'LPG, petrol, wax', { size: 15, fill: '#c2410c' })
    ];
    return '<svg viewBox="0 0 360 212" xmlns="http://www.w3.org/2000/svg">' + inner.join('') + '</svg>';
  }

  function figKpCard(bg, st, vi, en) {
    return '<svg viewBox="0 0 320 140" xmlns="http://www.w3.org/2000/svg">' +
      '<rect x="12" y="12" width="296" height="116" rx="14" fill="' + bg + '" stroke="' + st + '" stroke-width="2.5"/>' +
      T(160, 62, vi, en, { size: 17, weight: 700, fill: '#0f172a' }) +
      '</svg>';
  }

  function figConnectNonmetals() {
    var inner = [
      '<rect x="14" y="16" width="148" height="162" rx="12" fill="#fef3c7" stroke="#d97706" stroke-width="2"/>',
      T(88, 48, 'Phi kim (Bài 21)', 'Non-metals (L21)', { size: 15, weight: 700, fill: '#92400e' }),
      T(88, 112, 'C, H, O, N, Cl', 'C, H, O, N, Cl', { size: 15, fill: '#78350f' }),
      '<line x1="166" y1="97" x2="192" y2="97" stroke="#334155" stroke-width="3"/>',
      '<polygon points="195,97 185,91 185,103" fill="#334155"/>',
      '<rect x="198" y="16" width="148" height="162" rx="12" fill="#ecfdf5" stroke="#10b981" stroke-width="2"/>',
      T(272, 48, 'Hữu cơ (Bài 22)', 'Organic (L22)', { size: 15, weight: 700, fill: '#065f46' }),
      T(272, 112, 'Liên kết cộng hoá trị', 'Covalent bonds', { size: 15, fill: '#047857' })
    ];
    return '<svg viewBox="0 0 360 194" xmlns="http://www.w3.org/2000/svg">' + inner.join('') + '</svg>';
  }

  KL.registerLesson({
    id: 'c9-organic-alkanes',
    version: 1,
    minutes: 30,
    summary: q(
      'Vì sao CO₂ và CaCO₃ có carbon mà không phải chất hữu cơ, và vì sao alkane là nguồn nhiên liệu quen thuộc?',
      'Why are CO₂ and CaCO₃ not organic despite having carbon, and why are alkanes such common fuels?'
    ),
    terms: [
      { vi: 'hợp chất hữu cơ', en: 'organic compound' },
      { vi: 'công thức phân tử', en: 'molecular formula' },
      { vi: 'công thức cấu tạo', en: 'structural formula' },
      { vi: 'hydrocarbon', en: 'hydrocarbon' },
      { vi: 'alkane', en: 'alkane' }
    ],
    videos: [
      { kind: 'video', lang: 'vi', source: 'VietJack Tiểu học & THCS', verified: '2026-12-17', title: { vi: 'Giới thiệu hợp chất hữu cơ', en: 'Organic compounds' }, url: 'https://www.youtube.com/watch?v=hEm6Tew46mA' },
      { kind: 'video', lang: 'vi', source: 'VietJack Tiểu học & THCS', verified: '2026-12-17', title: { vi: 'Alkane', en: 'Alkanes' }, url: 'https://www.youtube.com/watch?v=thDcSdqDd38' },
      { kind: 'video', lang: 'vi', source: 'Học trực tuyến OLM', verified: '2026-12-17', title: { vi: 'Tính chất, ứng dụng alkane', en: 'Alkane properties and uses' }, url: 'https://www.youtube.com/watch?v=VbA41p0KVds' },
      { kind: 'search', lang: 'en', source: 'YouTube', title: q('Công thức cấu tạo và alkane C1–C4 (tiếng Anh)', 'Structural formulas and C1–C4 alkanes (English)'), url: search('alkanes methane ethane propane butane structural formula') },
      { kind: 'search', lang: 'en', source: 'YouTube', title: q('Phản ứng cháy của hydrocarbon (tiếng Anh)', 'Combustion of alkanes chemistry (English)'), url: search('combustion of alkanes butane propane products chemistry') }
    ],
    steps: {
      hook: {
        scenario: q(
          'Khí gas nấu ăn (butane C₄H₁₀), giấm ăn (CH₃COOH), khí thải CO₂ và đá vôi (CaCO₃) đều chứa nguyên tố carbon. Nhưng hoá học lại chia chúng vào hai nhóm khác nhau!',
          'Cooking gas (butane C₄H₁₀), vinegar (CH₃COOH), exhaust CO₂, and limestone (CaCO₃) all contain carbon—yet chemistry puts them in two different groups!'
        ),
        figure: {
          svg: figHook(),
          alt: q('CH₄, C₄H₁₀, C₂H₅OH, CH₃COOH là hợp chất hữu cơ; còn CO, CO₂, H₂CO₃, CaCO₃ là hợp chất vô cơ chứa carbon.', 'CH₄, C₄H₁₀, C₂H₅OH, CH₃COOH are organic; CO, CO₂, H₂CO₃, CaCO₃ are inorganic carbon compounds.')
        },
        prompt: q('Chất nào sau đây tuy có nguyên tố carbon nhưng thuộc nhóm hợp chất vô cơ?', 'Which substance contains carbon yet belongs to inorganic compounds?'),
        options: [
          { text: q('CO₂ và muối carbonate như CaCO₃', 'CO₂ and carbonate salts like CaCO₃') },
          { text: q('Methane (CH₄) và butane (C₄H₁₀)', 'Methane (CH₄) and butane (C₄H₁₀)') },
          { text: q('Ethylic alcohol (C₂H₅OH) và acetic acid (CH₃COOH)', 'Ethylic alcohol (C₂H₅OH) and acetic acid (CH₃COOH)') }
        ],
        answer: 0,
        reveal: q(
          'Đúng rồi! Hợp chất của carbon là hợp chất hữu cơ, trừ carbon monoxide (CO), carbon dioxide (CO₂), acid H₂CO₃ và các muối carbonate (như CaCO₃).',
          'Right! Carbon compounds are organic except CO, CO₂, carbonic acid (H₂CO₃), and carbonate salts (like CaCO₃).'
        )
      },
      explore: {
        intro: q(
          'Kéo thanh trượt số nguyên tử carbon (n từ 1 đến 4) để tự lắp phân tử methane, ethane, propane, butane và kiểm tra công thức CₙH₂ₙ₊₂.',
          'Drag the carbon count slider (n = 1 to 4) to build methane, ethane, propane, and butane and verify CₙH₂ₙ₊₂.'
        ),
        widget: 'c9-organic-alkanes/alkane-builder',
        tasks: [
          { id: 'c9oa-t1', auto: true, text: q('Tăng n lên 3 hoặc 4 để xem mạch carbon và công thức cấu tạo của propane hoặc butane.', 'Increase n to 3 or 4 to view the carbon chain of propane or butane.') },
          { id: 'c9oa-t2', auto: true, text: q('So sánh phân tử nhỏ nhất (n = 1) và butane (n = 4) xem mỗi carbon luôn có mấy liên kết đơn.', 'Compare the smallest alkane (n = 1) with butane (n = 4) to see each carbon\'s 4 single bonds.') }
        ]
      },
      why: {
        blocks: [
          {
            type: 'chain',
            title: q('Hợp chất hữu cơ, dãy alkane và phản ứng cháy', 'Organic compounds, alkanes, and combustion'),
            items: [
              {
                svg: figOrganicTypes(),
                alt: q('Hợp chất hữu cơ chia làm 2 loại: hydrocarbon (chỉ C và H) và dẫn xuất hydrocarbon (thêm O, N, Cl…).', 'Organic compounds split into hydrocarbons (C and H only) and hydrocarbon derivatives (plus O, N, Cl…).'),
                text: q('Hợp chất hữu cơ chia thành hydrocarbon (chỉ C, H) và dẫn xuất hydrocarbon (thêm O, N, Cl…).', 'Organic compounds split into hydrocarbons (C and H only) and derivatives (also containing O, N, Cl…).')
              },
              {
                svg: figAlkaneSeries(),
                alt: q('Bốn alkane đầu: CH₄ methane, C₂H₆ ethane, C₃H₈ propane, C₄H₁₀ butane theo công thức CₙH₂ₙ₊₂.', 'First 4 alkanes: methane CH₄, ethane C₂H₆, propane C₃H₈, butane C₄H₁₀ following CₙH₂ₙ₊₂.'),
                text: q('Alkane là hydrocarbon mạch hở chỉ có liên kết đơn, công thức chung CₙH₂ₙ₊₂ (n ≥ 1).', 'Alkanes are open-chain hydrocarbons with only single bonds and general formula CₙH₂ₙ₊₂ (n ≥ 1).')
              },
              {
                svg: figCombustion(),
                alt: q('Đốt alkane toả nhiệt mạnh tạo CO₂ làm đục nước vôi trong và H₂O làm mờ thành bình.', 'Burning alkanes releases strong heat, forming CO₂ (clouds limewater) and H₂O (mists glass).'),
                text: q('Alkane cháy toả nhiệt mạnh tạo chủ yếu CO₂ và H₂O nên được dùng rộng rãi làm nhiên liệu.', 'Alkanes burn exothermically to form mainly CO₂ and H₂O, making them widely used fuels.')
              }
            ]
          },
          {
            type: 'text',
            text: q(
              'Trong hợp chất hữu cơ, carbon luôn hoá trị IV, tạo mạch thẳng, nhánh hoặc vòng. Khác cấu tạo cho tính chất khác hẳn.',
              'In organic compounds, carbon always has valence IV and links into unbranched, branched, or ring chains. Different structures with the same formula yield very different properties.'
            )
          },
          {
            type: 'callout',
            kind: 'warning',
            text: q(
              'Khí gas (propane, butane) rất dễ cháy nổ; khi ngửi thấy mùi gas rò rỉ trong bếp, tuyệt đối không bật công tắc điện hay đánh lửa mà phải khoá van và mở thoáng cửa.',
              'LPG gas (propane, butane) is highly flammable; if you smell a leak, never flip switches or light sparks—shut the valve and ventilate immediately.'
            )
          },
          {
            type: 'check',
            question: {
              id: 'c9oa-c1',
              type: 'mcq',
              prompt: q('Tại sao ethylic alcohol (CH₃–CH₂–OH) và dimethyl ether (CH₃–O–CH₃) đều có công thức phân tử C₂H₆O nhưng tính chất lại khác hẳn nhau?', 'Why do ethylic alcohol (CH₃–CH₂–OH) and dimethyl ether (CH₃–O–CH₃) share formula C₂H₆O yet have very different properties?'),
              options: [
                { text: q('Vì trật tự liên kết các nguyên tử (công thức cấu tạo) khác nhau', 'Because the bonding order of atoms (structural formula) differs'), correct: true, feedback: q('Chính xác! Tính chất hợp chất hữu cơ phụ thuộc đồng thời vào thành phần phân tử và cấu tạo hoá học.', 'Correct! Organic properties depend on both molecular composition and structural arrangement.') },
                { text: q('Vì ethylic alcohol chứa nhiều nguyên tử carbon hơn dimethyl ether', 'Because ethylic alcohol has more carbon atoms than dimethyl ether'), feedback: q('Cả hai đều có đúng 2 nguyên tử C, 6 nguyên tử H và 1 nguyên tử O.', 'Both have exactly 2 C, 6 H, and 1 O atoms.') },
                { text: q('Vì một chất là hợp chất vô cơ còn chất kia là kim loại', 'Because one is inorganic and the other is a metal'), feedback: q('Cả hai đều là dẫn xuất của hydrocarbon thuộc nhóm hợp chất hữu cơ.', 'Both are organic hydrocarbon derivatives.') },
                { text: q('Vì trong dimethyl ether nguyên tử carbon có hoá trị II', 'Because carbon has valence II in dimethyl ether'), feedback: q('Trong mọi hợp chất hữu cơ, carbon luôn có hoá trị IV.', 'Carbon always has valence IV in organic compounds.') }
              ],
              explain: q('Cùng công thức phân tử C₂H₆O nhưng trật tự liên kết khác nhau nên tạo hai chất hữu cơ có tính chất vật lí và hoá học khác hẳn nhau.', 'Sharing formula C₂H₆O with different bonding orders produces two distinct compounds with different properties.')
            }
          }
        ]
      },
      summary: {
        figure: {
          svg: figSummaryMap(),
          alt: q('Sơ đồ tổng kết hợp chất hữu cơ, dãy alkane CₙH₂ₙ₊₂ và các dạng nhiên liệu.', 'Concept map of organic compounds, CₙH₂ₙ₊₂ alkanes, and fuel applications.'),
          caption: q('Hợp chất hữu cơ, cấu tạo alkane và ứng dụng nhiên liệu.', 'Organic compounds, alkane structure, and fuel uses.')
        },
        keyPoints: [
          {
            svg: figKpCard('#ecfdf5', '#10b981', 'HCHC: chứa C (trừ CO₂…)', 'Organic: C (not CO₂…)'),
            alt: q('Định nghĩa hợp chất hữu cơ và phân loại.', 'Definition and classification of organic compounds.'),
            text: q('HCHC chứa C (trừ CO, CO₂, muối carbonate).', 'Organic has C (except CO, CO₂, carbonates).')
          },
          {
            svg: figKpCard('#eff6ff', '#2563eb', 'Hoá trị IV · Mạch C', 'Valence IV · C chains'),
            alt: q('Carbon luôn hoá trị IV và tạo mạch carbon.', 'Carbon always has valence IV and forms chains.'),
            text: q('Carbon hoá trị IV, tạo mạch thẳng, nhánh, vòng.', 'Carbon has valence IV, forming open or ring chains.')
          },
          {
            svg: figKpCard('#fef3c7', '#d97706', 'Alkane: CₙH₂ₙ₊₂', 'Alkane: CₙH₂ₙ₊₂'),
            alt: q('Công thức chung của alkane mạch hở liên kết đơn.', 'General formula of single-bonded open-chain alkanes.'),
            text: q('Alkane mạch hở liên kết đơn: CH₄, C₂H₆, C₃H₈, C₄H₁₀.', 'Single-bond open alkanes: CH₄, C₂H₆, C₃H₈, C₄H₁₀.')
          },
          {
            svg: figKpCard('#fff7ed', '#ea580c', 'Cháy → CO₂ + H₂O', 'Burns → CO₂ + H₂O'),
            alt: q('Phản ứng cháy toả nhiệt mạnh dùng làm nhiên liệu.', 'Exothermic combustion powers fuels.'),
            text: q('Cháy toả nhiệt mạnh → dùng làm gas, xăng, dầu, nến.', 'Exothermic burning powers LPG, petrol, diesel, wax.')
          }
        ],
        links: [
          {
            lesson: 'c9-nonmetals',
            note: q(
              'Hợp chất hữu cơ được tạo thành chủ yếu từ các nguyên tố phi kim (C, H, O, N, Cl…) nên liên kết chủ yếu là liên kết cộng hoá trị.',
              'Organic compounds are built mainly from non-metals (C, H, O, N, Cl…), so their bonds are predominantly covalent.'
            )
          }
        ]
      },
      practice: {
        questions: [
          {
            id: 'c9oa-p1',
            type: 'mcq',
            kind: 'find-error',
            prompt: q(
              'An nhìn công thức ethylene CH₂=CH₂ và nói: "Vì chỉ chứa carbon và hydrogen nên ethylene cũng là một alkane." An sai ở đâu?',
              'An sees ethylene CH₂=CH₂ and says: "Since it only has carbon and hydrogen, ethylene is also an alkane." What is wrong?'
            ),
            options: [
              { text: q('Ethylene có nối đôi (=), alkane toàn nối đơn', 'Ethylene has a double bond; alkanes have single bonds'), correct: true, feedback: q('Chính xác! Ethylene là hydrocarbon nhưng thuộc loại alkene, không phải alkane.', 'Correct! Ethylene is a hydrocarbon, specifically an alkene, not an alkane.') },
              { text: q('Ethylene là dẫn xuất của hydrocarbon vì có chứa nguyên tố oxygen', 'Ethylene is a hydrocarbon derivative containing oxygen'), feedback: q('Ethylene (C₂H₄) chỉ gồm C và H nên vẫn là hydrocarbon.', 'Ethylene (C₂H₄) contains only C and H, so it is a hydrocarbon.') },
              { text: q('Ethylene là hợp chất vô cơ giống như khí CO₂', 'Ethylene is an inorganic compound like CO₂'), feedback: q('Ethylene là hợp chất hữu cơ sinh ra từ một số quả chín.', 'Ethylene is an organic compound released by ripening fruit.') },
              { text: q('Alkane bắt buộc phải có ít nhất một liên kết đôi trong phân tử', 'Alkanes must contain at least one double bond'), feedback: q('Ngược lại, alkane là hydrocarbon mạch hở chỉ chứa toàn liên kết đơn.', 'Alkanes are open-chain hydrocarbons with single bonds only.') }
            ],
            explain: q('Alkane chỉ gồm hydrocarbon mạch hở có toàn liên kết đơn; ethylene (CH₂=CH₂) có liên kết đôi nên không phải alkane.', 'Alkanes have only single bonds; ethylene (CH₂=CH₂) has a double bond so it is not an alkane.')
          },
          {
            id: 'c9oa-p2',
            type: 'numeric',
            kind: 'compute',
            prompt: q(
              'Ví dụ minh hoạ: Theo công thức chung CₙH₂ₙ₊₂ của alkane, một phân tử alkane mạch hở có 5 nguyên tử carbon sẽ có bao nhiêu nguyên tử hydrogen?',
              'Example: Using the alkane general formula CₙH₂ₙ₊₂, how many hydrogen atoms are in an alkane molecule with 5 carbon atoms?'
            ),
            answer: 12,
            unit: q('nguyên tử H', 'H atoms'),
            wrongFeedback: q('Thay n = 5 vào 2n + 2: 2 × 5 + 2 = 12 nguyên tử hydrogen (C₅H₁₂).', 'Substitute n = 5 into 2n + 2: 2 × 5 + 2 = 12 hydrogen atoms (C₅H₁₂).'),
            explain: q('Với n = 5, số nguyên tử H là 2 × 5 + 2 = 12 (công thức C₅H₁₂).', 'For n = 5, hydrogen count is 2 × 5 + 2 = 12 (C₅H₁₂).')
          },
          {
            id: 'c9oa-p3',
            type: 'mcq',
            kind: 'what-if',
            prompt: q('Trong thí nghiệm đốt bật lửa gas (butane) úp ngược bình tam giác rồi rót nước vôi trong vào lắc đều, hiện tượng nào chứng tỏ sản phẩm có cả hơi nước và khí CO₂?', 'In burning a butane lighter under an inverted flask and then shaking with limewater, what proves both water vapor and CO₂ formed?'),
            options: [
              { text: q('Thành bình mờ (H₂O) và nước vôi hoá đục (CO₂)', 'Walls mist (H₂O) and limewater turns cloudy (CO₂)'), correct: true, feedback: q('Tuyệt vời! Hơi nước ngưng tụ làm mờ thành bình, còn CO₂ phản ứng nước vôi trong tạo kết tủa trắng làm đục.', 'Great! Water condenses to mist the glass, while CO₂ turns limewater milky.') },
              { text: q('Bình tam giác chuyển sang màu xanh lam và không có khí nào sinh ra', 'The flask turns bright blue with no gas produced'), feedback: q('Đốt butane tạo hơi nước làm mờ thành bình và khí CO₂ làm đục nước vôi trong.', 'Burning butane forms misting water vapor and CO₂ that clouds limewater.') },
              { text: q('Nước vôi trong sôi bùng lên còn thành bình vẫn hoàn toàn khô ráo', 'Limewater boils violently while the flask stays totally dry'), feedback: q('Hơi nước sinh ra làm mờ ẩm thành bình trước khi rót nước vôi trong.', 'Water vapor mists the dry flask wall before limewater is added.') },
              { text: q('Thành bình bám đầy kim loại trắng sáng còn nước vôi trong suốt', 'Shiny white metal coats the glass while limewater stays clear'), feedback: q('Butane chỉ gồm C và H nên khi cháy không tạo kim loại.', 'Butane contains only C and H, so combustion cannot produce metal.') }
            ],
            explain: q('Đốt butane sinh H₂O làm mờ thành bình tam giác và CO₂ làm đục dung dịch nước vôi trong.', 'Butane combustion yields H₂O (misting the flask) and CO₂ (turning limewater cloudy).')
          },
          {
            id: 'c9oa-p4',
            type: 'mcq',
            kind: 'connect',
            figure: {
              svg: figConnectNonmetals(),
              alt: q('Sơ đồ nối Phi kim Bài 21 (C, H, O, N, Cl) với Hợp chất hữu cơ Bài 22 (liên kết cộng hoá trị).', 'Diagram linking Lesson 21 Non-metals (C, H, O, N, Cl) with Lesson 22 Organic compounds (covalent bonds).')
            },
            prompt: q('Kết nối với Bài 21 (Phi kim), vì hợp chất hữu cơ được tạo thành chủ yếu từ các nguyên tố phi kim (C, H, O, N, Cl…), loại liên kết hoá học chủ yếu trong phân tử là gì?', 'Connecting to Lesson 21 (Non-metals), since organic molecules are built mainly from non-metals (C, H, O, N, Cl…), what is their primary chemical bond type?'),
            options: [
              { text: q('Liên kết cộng hoá trị (dùng chung cặp electron)', 'Covalent bonds (shared electron pairs)'), correct: true, feedback: q('Chính xác! Các phi kim liên kết với nhau bằng cách dùng chung cặp electron tạo liên kết đơn (-) hoặc đôi (=).', 'Correct! Non-metals share electron pairs to form single (-) or double (=) covalent bonds.') },
              { text: q('Liên kết ion giữa kim loại kiềm và phi kim', 'Ionic bonds between alkali metals and non-metals'), feedback: q('Liên kết ion là đặc trưng của hợp chất giữa kim loại và phi kim như NaCl.', 'Ionic bonding typifies metal–non-metal salts like NaCl.') },
              { text: q('Liên kết kim loại giúp dẫn điện tốt như dây đồng', 'Metallic bonds giving copper-like conductivity'), feedback: q('Hợp chất hữu cơ chủ yếu từ phi kim, không có liên kết kim loại.', 'Organic molecules are made of non-metals, not metallic lattices.') },
              { text: q('Không có liên kết nào giữa các nguyên tử carbon', 'No bonds between carbon atoms at all'), feedback: q('Các nguyên tử carbon liên kết cộng hoá trị trực tiếp với nhau tạo nên mạch carbon.', 'Carbon atoms covalently bond directly to one another forming carbon chains.') }
            ],
            explain: q('Vì cấu tạo chủ yếu từ phi kim nên liên kết hoá học chủ yếu trong hợp chất hữu cơ là liên kết cộng hoá trị.', 'Because they are built mostly from non-metals, organic compounds feature predominantly covalent bonds.')
          },
          {
            id: 'c9oa-p5',
            type: 'numeric',
            kind: 'compute',
            prompt: q(
              'Ví dụ minh hoạ: Trong phương trình đốt cháy hoàn toàn propane C₃H₈ + 5O₂ → 3CO₂ + 4H₂O (t°), nếu đốt cháy hết 2 mol C₃H₈ thì thu được bao nhiêu mol khí CO₂?',
              'Example: In complete combustion C₃H₈ + 5O₂ → 3CO₂ + 4H₂O (heat), how many moles of CO₂ form when 2 mol of C₃H₈ burn completely?'
            ),
            answer: 6,
            unit: q('mol', 'mol'),
            wrongFeedback: q('Theo phương trình, 1 mol C₃H₈ tạo ra 3 mol CO₂. Vậy 2 mol C₃H₈ tạo ra 2 × 3 = 6 mol CO₂.', 'From the equation, 1 mol C₃H₈ yields 3 mol CO₂, so 2 mol C₃H₈ yields 2 × 3 = 6 mol CO₂.'),
            explain: q('Tỉ lệ mol CO₂ : C₃H₈ = 3 : 1, nên 2 mol C₃H₈ tạo 2 × 3 = 6 mol CO₂.', 'The CO₂ : C₃H₈ ratio is 3 : 1, so 2 mol C₃H₈ produces 2 × 3 = 6 mol CO₂.')
          },
          {
            id: 'c9oa-p6',
            type: 'mcq',
            kind: 'explain',
            prompt: q('Nhóm chất nào sau đây chỉ gồm các dẫn xuất của hydrocarbon?', 'Which group contains ONLY hydrocarbon derivatives?'),
            options: [
              { text: q('CH₃Cl, C₂H₅OH, CH₃COOH', 'CH₃Cl, C₂H₅OH, CH₃COOH'), correct: true, feedback: q('Chuẩn xác! Cả ba đều là hợp chất hữu cơ ngoài C và H còn có Cl hoặc O.', 'Spot on! All three are organic compounds containing Cl or O besides C and H.') },
              { text: q('CH₄, C₂H₆, C₃H₈', 'CH₄, C₂H₆, C₃H₈'), feedback: q('Cả ba chất này chỉ gồm C và H nên là hydrocarbon (alkane), không phải dẫn xuất.', 'All three contain only C and H, so they are hydrocarbons (alkanes).') },
              { text: q('CO₂, CaCO₃, H₂SO₄', 'CO₂, CaCO₃, H₂SO₄'), feedback: q('Đây đều là các hợp chất vô cơ, không phải hợp chất hữu cơ.', 'These are all inorganic compounds.') },
              { text: q('C₄H₁₀, CH₂=CH₂, CH₃–CH₃', 'C₄H₁₀, CH₂=CH₂, CH₃–CH₃'), feedback: q('Cả ba đều chỉ chứa C và H nên thuộc nhóm hydrocarbon.', 'All three contain only C and H, so they are hydrocarbons.') }
            ],
            explain: q('Dẫn xuất của hydrocarbon là hợp chất hữu cơ mà ngoài C (và thường có H) còn có nguyên tố khác như O, N, Cl…', 'Hydrocarbon derivatives contain C (usually H) plus other elements such as O, N, or Cl.')
          }
        ]
      },
      apply: {
        intro: q('Vận dụng kiến thức về alkane và phản ứng cháy vào sử dụng nhiên liệu an toàn, hiệu quả.', 'Apply alkane combustion and fuel properties to safe, practical everyday situations.'),
        questions: [
          {
            id: 'c9oa-a1',
            type: 'mcq',
            kind: 'real-world',
            prompt: q('Khí gas hoá lỏng (LPG) nạp trong bình bếp gas và bật lửa có thành phần chính là hai alkane nào?', 'Liquefied petroleum gas (LPG) in kitchen gas cylinders and lighters consists mainly of which two alkanes?'),
            options: [
              { text: q('Propane (C₃H₈) và butane (C₄H₁₀)', 'Propane (C₃H₈) and butane (C₄H₁₀)'), correct: true, feedback: q('Đúng chuẩn! Propane và butane dễ nén thành lỏng trong bình, khi mở van hoá hơi và cháy toả nhiệt lớn.', 'Spot on! Propane and butane liquefy easily under pressure and burn with strong heat.') },
              { text: q('Nến paraffin rắn và đá vôi CaCO₃ nghiền mịn', 'Solid paraffin wax and crushed CaCO₃ limestone'), feedback: q('Nến paraffin là alkane rắn, còn CaCO₃ là chất vô cơ không cháy.', 'Paraffin is a solid alkane, and CaCO₃ is non-flammable inorganic limestone.') },
              { text: q('Khí carbon dioxide (CO₂) và khí nitrogen (N₂)', 'Carbon dioxide (CO₂) and nitrogen (N₂)'), feedback: q('CO₂ và N₂ không cháy được, thậm chí CO₂ còn dùng để dập lửa.', 'CO₂ and N₂ do not burn; CO₂ is actually used to extinguish fires.') },
              { text: q('Giấm ăn (CH₃COOH) và phân đạm urea CO(NH₂)₂', 'Vinegar (CH₃COOH) and urea fertilizer CO(NH₂)₂'), feedback: q('Đó là các dẫn xuất hydrocarbon không dùng làm khí gas đun nấu.', 'Those are hydrocarbon derivatives, not cooking gas fuels.') }
            ],
            explain: q('Khí propane (C₃H₈) và butane (C₄H₁₀) dễ hoá lỏng và cháy toả nhiệt mạnh nên dùng làm nhiên liệu cho bật lửa và bếp gas.', 'Propane and butane liquefy easily and burn exothermically, powering lighters and gas stoves.')
          },
          {
            id: 'c9oa-a2',
            type: 'mcq',
            kind: 'real-world',
            prompt: q('Khi bếp gas bị thiếu không khí (thiếu oxygen), ngọn lửa chuyển màu vàng và làm đen đáy nồi. Lớp muội đen đó là gì và còn nguy cơ sinh khí độc nào?', 'When a gas stove lacks air (oxygen), the flame turns yellow and blackens pot bottoms. What is that black soot and what toxic gas may form?'),
            options: [
              { text: q('Muội than (C) và khí độc CO (cháy thiếu O₂)', 'Carbon soot (C) and toxic CO gas'), correct: true, feedback: q('Chính xác! SGK lưu ý alkane cháy không hoàn toàn tạo một lượng nhỏ muội than (C) và khí độc CO.', 'Correct! Incomplete alkane combustion creates carbon soot (C) and toxic CO gas.') },
              { text: q('Oxide sắt màu đen và khí oxygen dư thừa', 'Black iron oxide and excess oxygen gas'), feedback: q('Gas là alkane chỉ gồm C và H, không tạo oxide sắt và đang thiếu oxygen chứ không dư.', 'LPG contains only C and H, and soot signals oxygen shortage, not excess.') },
              { text: q('Hơi nước tinh khiết đóng băng dưới đáy nồi', 'Pure water vapor freezing under the pot'), feedback: q('Đáy nồi đang rất nóng, lớp đen bám là muội than (đơn chất carbon).', 'The hot pot bottom cannot freeze water; the black deposit is carbon soot.') },
              { text: q('Muối ăn NaCl kết tinh từ ngọn lửa gas', 'Table salt NaCl crystallizing from the flame'), feedback: q('Khí gas không chứa Na hay Cl nên không thể tạo NaCl.', 'LPG contains neither Na nor Cl.') }
            ],
            explain: q('Khi thiếu oxygen, một phần alkane cháy không hoàn toàn tạo muội than (C) làm đen nồi và khí độc CO.', 'With insufficient oxygen, incomplete combustion produces carbon soot (C) and toxic CO gas.')
          },
          {
            id: 'c9oa-a3',
            type: 'mcq',
            kind: 'real-world',
            prompt: q('Dựa vào bảng SGK (nhiệt lượng đốt 1 mol: CH₄ 891 kJ / 16 g; C₄H₁₀ 2 878 kJ / 58 g), nếu đốt cùng 1 gam mỗi chất thì methane hay butane toả nhiều nhiệt hơn?', 'From the textbook table (1 mol heat: CH₄ 891 kJ / 16 g; C₄H₁₀ 2 878 kJ / 58 g), does burning 1 g of methane or 1 g of butane release more heat?'),
            options: [
              { text: q('Methane (~55,7 kJ/g) cao hơn butane (~49,6 kJ/g)', 'Methane (~55.7 kJ/g) beats butane (~49.6 kJ/g)'), correct: true, feedback: q('Chuẩn xác! 891 : 16 ≈ 55,7 kJ/g lớn hơn 2 878 : 58 ≈ 49,6 kJ/g.', 'Spot on! 891 / 16 ≈ 55.7 kJ/g beats 2 878 / 58 ≈ 49.6 kJ/g.') },
              { text: q('Butane toả nhiều nhiệt hơn tính trên 1 gam vì 2 878 lớn hơn 891', 'Butane releases more heat per gram since 2 878 > 891'), feedback: q('2 878 kJ là cho 58 g butane (1 mol), cần chia cho khối lượng mol mới so được theo 1 gam.', '2 878 kJ is for 58 g (1 mol); divide by molar mass to compare per gram.') },
              { text: q('Hai chất toả ra nhiệt lượng trên 1 gam hoàn toàn bằng nhau', 'Both release the exact same heat per gram'), feedback: q('Tỉ số 891 : 16 và 2 878 : 58 khác nhau rõ rệt (~55,7 so với ~49,6 kJ/g).', 'The ratios 891/16 and 2878/58 differ clearly (~55.7 vs ~49.6 kJ/g).') },
              { text: q('Cả hai chất không toả nhiệt khi đốt cháy trong không khí', 'Neither releases heat when burned in air'), feedback: q('Cả methane và butane đều cháy toả nhiệt rất mạnh.', 'Both methane and butane burn strongly exothermically.') }
            ],
            explain: q('Tính trên 1 gam: CH₄ toả 891 : 16 ≈ 55,7 kJ/g, cao hơn C₄H₁₀ (2 878 : 58 ≈ 49,6 kJ/g).', 'Per gram: CH₄ yields 891 / 16 ≈ 55.7 kJ/g, higher than C₄H₁₀ (2 878 / 58 ≈ 49.6 kJ/g).')
          },
          {
            id: 'c9oa-a4',
            type: 'open',
            kind: 'explain',
            prompt: q('Trình bày ba dạng nhiên liệu chính ứng dụng từ alkane trong đời sống và nêu một lưu ý an toàn khi sử dụng bếp gas ở nhà.', 'List the three main fuel forms made from alkanes in daily life and give one safety rule for using a gas stove at home.'),
            points: [
              q('Ba dạng: khí hoá lỏng (gas, bật lửa), lỏng (xăng, dầu diesel), rắn (nến paraffin)', 'Three forms: liquefied gas (LPG, lighters), liquid (petrol, diesel), solid (paraffin wax)'),
              q('An toàn: giữ bếp thoáng, khoá van sau khi nấu, không bật điện khi ngửi mùi gas', 'Safety: ventilate kitchen, shut valve after cooking, never flip switches if smelling gas')
            ],
            model: q(
              'Alkane làm ba dạng nhiên liệu: khí hoá lỏng (propane, butane cho bếp gas, bật lửa), lỏng (xăng, dầu hoả, diesel, phản lực) và rắn (nến paraffin). Dùng bếp gas cần giữ thoáng khí và khoá van sau khi nấu.',
              'Alkanes serve as three fuel forms: liquefied gas (propane, butane for stoves and lighters), liquid fuels (petrol, kerosene, diesel, jet fuel), and solid fuel (paraffin candles). Keep kitchens ventilated for complete combustion and always close the gas valve after cooking.'
            ),
            explain: q('Đủ 3 trạng thái nhiên liệu (khí hoá lỏng, lỏng, rắn) và biện pháp an toàn khi dùng gas.', 'Covers all 3 fuel states (gas, liquid, solid) plus practical gas stove safety.')
          }
        ],
        mission: q(
          'Cùng bố mẹ kiểm tra vị trí van khoá bình gas và độ thông thoáng của gian bếp nhà em, đồng thời quan sát màu ngọn lửa bếp gas (xanh chứng tỏ cháy đủ oxygen).',
          'With your parents, check the gas cylinder shut-off valve and kitchen ventilation, and observe the blue flame indicating complete combustion.'
        )
      },
      review: {
        cards: [
          { id: 'c9oa-r1', front: q('Hợp chất hữu cơ là gì? Ngoại lệ nào tuy có carbon vẫn là vô cơ?', 'What is an organic compound, and which carbon exceptions are inorganic?'), back: q('Hợp chất của carbon là hợp chất hữu cơ, trừ CO, CO₂, H₂CO₃ và các muối carbonate (CaCO₃…).', 'Carbon compounds are organic, except CO, CO₂, H₂CO₃, and carbonate salts (like CaCO₃).') },
          { id: 'c9oa-r2', front: q('Phân biệt hydrocarbon và dẫn xuất của hydrocarbon?', 'Distinguish hydrocarbons from hydrocarbon derivatives?'), back: q('Hydrocarbon chỉ gồm C và H; dẫn xuất ngoài C (và thường H) còn có nguyên tố khác như O, N, Cl…', 'Hydrocarbons contain only C and H; derivatives also contain elements like O, N, or Cl.') },
          { id: 'c9oa-r3', front: q('Công thức phân tử và công thức cấu tạo khác nhau thế nào?', 'How do molecular and structural formulas differ?'), back: q('CTPT cho biết thành phần và số nguyên tử mỗi nguyên tố; CTCT cho biết thêm trật tự và cách thức liên kết.', 'Molecular formula gives atom counts; structural formula also shows bonding order and bond types.') },
          { id: 'c9oa-r4', front: q('Alkane là gì? Viết công thức chung và tên 4 alkane đầu tiên.', 'What is an alkane? Give the general formula and first 4 names.'), back: q('Hydrocarbon mạch hở chỉ có liên kết đơn, CₙH₂ₙ₊₂ (n ≥ 1): CH₄ methane, C₂H₆ ethane, C₃H₈ propane, C₄H₁₀ butane.', 'Open-chain single-bond hydrocarbons, CₙH₂ₙ₊₂ (n ≥ 1): methane, ethane, propane, butane.') },
          { id: 'c9oa-r5', front: q('Sản phẩm chính của phản ứng cháy hoàn toàn alkane là gì?', 'Main products of complete alkane combustion?'), back: q('Khí CO₂ và hơi nước H₂O, toả nhiều nhiệt. VD: C₃H₈ + 5O₂ → 3CO₂ + 4H₂O (t°).', 'CO₂ gas and H₂O vapor with strong heat release. Ex: C₃H₈ + 5O₂ → 3CO₂ + 4H₂O.') },
          { id: 'c9oa-r6', front: q('Nêu ba dạng nhiên liệu ứng dụng từ alkane?', 'Name the three fuel forms of alkanes?'), back: q('Khí hoá lỏng (propane, butane trong bếp gas), nhiên liệu lỏng (xăng, dầu diesel) và nhiên liệu rắn (nến paraffin).', 'Liquefied gas (LPG propane/butane), liquid fuels (petrol, diesel), and solid fuel (paraffin wax).') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
