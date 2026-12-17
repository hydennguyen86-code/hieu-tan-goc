(function (root) {
  'use strict';
  var KL = root.KL, T = KL.svg.t;
  function q(vi, en) { return { vi: vi, en: en }; }
  function search(text) { return 'https://www.youtube.com/results?search_query=' + encodeURIComponent(text); }

  function figHook() {
    var inner = [
      '<rect x="14" y="14" width="332" height="184" rx="12" fill="#f8fafc" stroke="#475569" stroke-width="2"/>',
      T(180, 40, 'Cấu tạo 3 lớp của mỏ dầu', '3 layers of an oil deposit', { size: 15, weight: 700, fill: '#0f172a' }),
      '<rect x="34" y="58" width="292" height="36" rx="6" fill="#fef3c7" stroke="#d97706" stroke-width="2"/>',
      T(180, 77, '1. Khí mỏ dầu (~75% CH₄)', '1. Oil-field gas (~75% CH₄)', { size: 15, weight: 700, fill: '#92400e' }),
      '<rect x="34" y="102" width="292" height="36" rx="6" fill="#334155" stroke="#0f172a" stroke-width="2"/>',
      T(180, 121, '2. Lớp dầu lỏng (hỗn hợp HC)', '2. Crude oil layer (HC mix)', { size: 15, weight: 700, fill: '#f8fafc' }),
      '<rect x="34" y="146" width="292" height="36" rx="6" fill="#dbeafe" stroke="#2563eb" stroke-width="2"/>',
      T(180, 165, '3. Lớp nước mặn dưới đáy', '3. Saltwater layer at base', { size: 15, weight: 700, fill: '#1e40af' })
    ];
    return '<svg viewBox="0 0 360 212" xmlns="http://www.w3.org/2000/svg">' + inner.join('') + '</svg>';
  }

  function figGasCompare() {
    var inner = [
      '<rect x="14" y="14" width="156" height="184" rx="12" fill="#fef3c7" stroke="#d97706" stroke-width="2"/>',
      T(92, 42, 'Khí mỏ dầu', 'Oil-field gas', { size: 15, weight: 700, fill: '#92400e' }),
      T(92, 102, '~75% methane', '~75% methane', { size: 16, weight: 700, fill: '#b45309' }),
      T(92, 158, 'Nằm trên lớp dầu', 'Above oil layer', { size: 15, fill: '#78350f' }),

      '<rect x="190" y="14" width="156" height="184" rx="12" fill="#eff6ff" stroke="#2563eb" stroke-width="2"/>',
      T(268, 42, 'Khí thiên nhiên', 'Natural gas', { size: 15, weight: 700, fill: '#1e40af' }),
      T(268, 102, '~95% methane', '~95% methane', { size: 16, weight: 700, fill: '#1d4ed8' }),
      T(268, 158, 'Mỏ khí tự phun lên', 'Rises by pressure', { size: 15, fill: '#1d4ed8' })
    ];
    return '<svg viewBox="0 0 360 212" xmlns="http://www.w3.org/2000/svg">' + inner.join('') + '</svg>';
  }

  function figDistill() {
    var inner = [
      '<rect x="14" y="14" width="332" height="184" rx="12" fill="#f8fafc" stroke="#2563eb" stroke-width="2"/>',
      T(180, 40, 'Chưng cất dầu thô thu nhiều sản phẩm', 'Distilling crude oil yields fractions', { size: 15, weight: 700, fill: '#0f172a' }),
      '<rect x="28" y="66" width="144" height="48" rx="8" fill="#e0f2fe" stroke="#0284c7" stroke-width="2"/>',
      T(100, 90, 'Khí gas, xăng', 'LPG, petrol', { size: 15, weight: 700, fill: '#0369a1' }),
      '<rect x="188" y="66" width="144" height="48" rx="8" fill="#fef3c7" stroke="#d97706" stroke-width="2"/>',
      T(260, 90, 'Dầu hoả, diesel', 'Kerosene, diesel', { size: 15, weight: 700, fill: '#92400e' }),
      '<rect x="28" y="130" width="144" height="48" rx="8" fill="#ecfdf5" stroke="#10b981" stroke-width="2"/>',
      T(100, 154, 'Naphtha, bôi trơn', 'Naphtha, lube', { size: 15, weight: 700, fill: '#065f46' }),
      '<rect x="188" y="130" width="144" height="48" rx="8" fill="#e2e8f0" stroke="#475569" stroke-width="2"/>',
      T(260, 154, 'Sáp, nhựa đường', 'Wax, bitumen', { size: 15, weight: 700, fill: '#1e293b' })
    ];
    return '<svg viewBox="0 0 360 212" xmlns="http://www.w3.org/2000/svg">' + inner.join('') + '</svg>';
  }

  function figFuelTypes() {
    var inner = [
      '<rect x="14" y="14" width="332" height="184" rx="12" fill="#fff7ed" stroke="#ea580c" stroke-width="2"/>',
      T(180, 40, '3 dạng nhiên liệu theo thể', '3 fuel types by state', { size: 15, weight: 700, fill: '#9a3412' }),
      '<rect x="26" y="64" width="96" height="118" rx="8" fill="#f1f5f9" stroke="#475569" stroke-width="2"/>',
      T(74, 96, 'Rắn', 'Solid', { size: 15, weight: 700, fill: '#1e293b' }),
      T(74, 144, 'Gỗ, than mỏ', 'Wood, coal', { size: 15, fill: '#475569' }),
      '<rect x="132" y="64" width="96" height="118" rx="8" fill="#fef3c7" stroke="#d97706" stroke-width="2"/>',
      T(180, 96, 'Lỏng', 'Liquid', { size: 15, weight: 700, fill: '#92400e' }),
      T(180, 144, 'Xăng, diesel', 'Petrol, oil', { size: 15, fill: '#78350f' }),
      '<rect x="238" y="64" width="96" height="118" rx="8" fill="#e0f2fe" stroke="#0284c7" stroke-width="2"/>',
      T(286, 96, 'Khí', 'Gas', { size: 15, weight: 700, fill: '#0369a1' }),
      T(286, 144, 'CH₄, gas, H₂', 'CH₄, LPG, H₂', { size: 15, fill: '#0369a1' })
    ];
    return '<svg viewBox="0 0 360 212" xmlns="http://www.w3.org/2000/svg">' + inner.join('') + '</svg>';
  }

  function figSummaryMap() {
    var inner = [
      '<rect x="86" y="12" width="188" height="50" rx="12" fill="#fff7ed" stroke="#ea580c" stroke-width="2.5"/>',
      T(180, 34, 'Nguồn nhiên liệu', 'Fuel sources', { size: 16, weight: 700, fill: '#9a3412' }),
      '<line x1="130" y1="62" x2="88" y2="110" stroke="#475569" stroke-width="2.5"/>',
      '<line x1="230" y1="62" x2="272" y2="110" stroke="#475569" stroke-width="2.5"/>',
      '<rect x="14" y="112" width="148" height="86" rx="10" fill="#eff6ff" stroke="#2563eb" stroke-width="2"/>',
      T(88, 142, 'Dầu & Khí', 'Oil & Gas', { size: 15, weight: 700, fill: '#1e40af' }),
      T(88, 174, 'Chưng cất dầu thô', 'Crude distillation', { size: 15, fill: '#1d4ed8' }),
      '<rect x="198" y="112" width="148" height="86" rx="10" fill="#ecfdf5" stroke="#10b981" stroke-width="2"/>',
      T(272, 142, 'Sử dụng hợp lí', 'Wise use', { size: 15, weight: 700, fill: '#065f46' }),
      T(272, 174, 'Tiết kiệm, an toàn', 'Save, stay safe', { size: 15, fill: '#047857' })
    ];
    return '<svg viewBox="0 0 360 212" xmlns="http://www.w3.org/2000/svg">' + inner.join('') + '</svg>';
  }

  function figKpCard(bg, st, vi, en) {
    return '<svg viewBox="0 0 320 140" xmlns="http://www.w3.org/2000/svg">' +
      '<rect x="12" y="12" width="296" height="116" rx="14" fill="' + bg + '" stroke="' + st + '" stroke-width="2.5"/>' +
      T(160, 62, vi, en, { size: 17, weight: 700, fill: '#0f172a' }) +
      '</svg>';
  }

  function figConnectAlkanes() {
    var inner = [
      '<rect x="14" y="16" width="148" height="162" rx="12" fill="#eff6ff" stroke="#2563eb" stroke-width="2"/>',
      T(88, 48, 'Alkane (Bài 23)', 'Alkanes (L23)', { size: 15, weight: 700, fill: '#1e40af' }),
      T(88, 112, 'CH₄, C₃H₈, C₄H₁₀', 'CH₄, C₃H₈, C₄H₁₀', { size: 15, fill: '#1d4ed8' }),
      '<line x1="166" y1="97" x2="192" y2="97" stroke="#334155" stroke-width="3"/>',
      '<polygon points="195,97 185,91 185,103" fill="#334155"/>',
      '<rect x="198" y="16" width="148" height="162" rx="12" fill="#fff7ed" stroke="#ea580c" stroke-width="2"/>',
      T(272, 48, 'Nhiên liệu (B25)', 'Fuels (L25)', { size: 15, weight: 700, fill: '#9a3412' }),
      T(272, 112, 'Khí thiên nhiên, dầu', 'Natural gas, oil', { size: 15, fill: '#c2410c' })
    ];
    return '<svg viewBox="0 0 360 194" xmlns="http://www.w3.org/2000/svg">' + inner.join('') + '</svg>';
  }

  KL.registerLesson({
    id: 'c9-fuels',
    version: 1,
    minutes: 25,
    summary: q(
      'Từ dầu thô đen sánh dưới lòng đất, làm sao tách ra cả gas, xăng, dầu hoả lẫn nhựa đường?',
      'How does thick black crude oil underground yield gas, petrol, kerosene, and bitumen?'
    ),
    terms: [
      { vi: 'dầu mỏ', en: 'crude oil (petroleum)' },
      { vi: 'khí mỏ dầu', en: 'oil-field gas' },
      { vi: 'khí thiên nhiên', en: 'natural gas' },
      { vi: 'chưng cất dầu mỏ', en: 'fractional distillation' },
      { vi: 'nhiên liệu', en: 'fuel' }
    ],
    videos: [
      { kind: 'video', lang: 'vi', source: 'VietJack Tiểu học & THCS', verified: '2026-12-17', title: { vi: 'Nguồn nhiên liệu', en: 'Fuel sources' }, url: 'https://www.youtube.com/watch?v=ziljRrHcN4s' },
      { kind: 'video', lang: 'vi', source: 'Học trực tuyến OLM', verified: '2026-12-17', title: { vi: 'Dầu mỏ và khí thiên nhiên', en: 'Petroleum and natural gas' }, url: 'https://www.youtube.com/watch?v=aQa02tCEXW8' },
      { kind: 'video', lang: 'vi', source: 'THẦY QUANG', verified: '2026-12-17', title: { vi: 'Dùng nhiên liệu an toàn', en: 'Using fuels safely' }, url: 'https://www.youtube.com/watch?v=adkvVBMJmxM' },
      { kind: 'search', lang: 'en', source: 'YouTube', title: q('Tháp chưng cất dầu mỏ (tiếng Anh)', 'Fractional distillation of crude oil (English)'), url: search('fractional distillation of crude oil fractions chemistry') },
      { kind: 'search', lang: 'en', source: 'YouTube', title: q('Sử dụng nhiên liệu tiết kiệm và an toàn (tiếng Anh)', 'Using fossil fuels safely and efficiently (English)'), url: search('fossil fuels crude oil natural gas efficiency safety') }
    ],
    steps: {
      hook: {
        scenario: q(
          'Một giếng khoan dầu mỏ xuyên qua lòng đất gặp ba tầng rõ rệt: trên cùng là khí, ở giữa là dầu lỏng đen sánh, dưới đáy là nước mặn.',
          'An oil well drilled underground hits three distinct layers: gas on top, dark liquid crude oil in the middle, and saltwater at the bottom.'
        ),
        figure: {
          svg: figHook(),
          alt: q('Cấu tạo mỏ dầu gồm 3 lớp từ trên xuống: khí mỏ dầu, lớp dầu lỏng ở giữa và lớp nước mặn dưới đáy.', 'An oil deposit has 3 layers top to bottom: oil-field gas, crude oil, and saltwater.')
        },
        prompt: q('Dầu thô khai thác từ lớp dầu lỏng là chất tinh khiết hay hỗn hợp nhiều chất?', 'Is crude oil pumped from the middle layer a pure substance or a mixture?'),
        options: [
          { text: q('Hỗn hợp phức tạp của nhiều hydrocarbon', 'A complex mixture of many hydrocarbons') },
          { text: q('Một đơn chất carbon tinh khiết duy nhất', 'A single pure carbon element') },
          { text: q('Một hợp chất tinh khiết giống nước cất', 'One pure compound like distilled water') }
        ],
        answer: 0,
        reveal: q(
          'Chính xác! Dầu mỏ là hỗn hợp phức tạp của nhiều loại hydrocarbon và một lượng nhỏ hợp chất khác, nên cần chưng cất để tách thành từng sản phẩm.',
          'Exactly! Crude oil is a complex mixture of many hydrocarbons plus minor compounds, so distillation separates it into useful products.'
        )
      },
      explore: {
        intro: q(
          'Kéo thanh trượt khoảng nhiệt độ định tính trên tháp chưng cất dầu mỏ để khám phá sản phẩm và ứng dụng theo Bảng 25.1 SGK.',
          'Drag the qualitative temperature slider on the distillation tower to explore crude oil fractions and their textbook uses.'
        ),
        widget: 'c9-fuels/distillation-tower',
        tasks: [
          { id: 'c9fu-t1', auto: true, text: q('Kéo thanh trượt để xem sản phẩm và ứng dụng của một phân đoạn chưng cất.', 'Move the slider to inspect one distillation fraction and its uses.') },
          { id: 'c9fu-t2', auto: true, text: q('So sánh phân đoạn ở vùng nhiệt độ thấp (đỉnh tháp) với vùng nhiệt độ cao (đáy tháp).', 'Compare a low-temperature fraction (top) with a high-temperature one (base).') }
        ]
      },
      why: {
        blocks: [
          {
            type: 'chain',
            title: q('Từ mỏ dầu và mỏ khí đến các dạng nhiên liệu', 'From oil and gas deposits to everyday fuels'),
            items: [
              {
                svg: figGasCompare(),
                alt: q('Khí mỏ dầu chứa khoảng 75% methane; khí thiên nhiên chứa khoảng 95% methane và tự phun lên khi khoan.', 'Oil-field gas has ~75% methane; natural gas has ~95% methane and rises under pressure.'),
                text: q('Khí mỏ dầu chứa khoảng 75% methane; khí thiên nhiên chứa khoảng 95% methane và tự phun lên khi khoan.', 'Oil-field gas is ~75% methane; natural gas is ~95% methane and rises naturally when drilled.')
              },
              {
                svg: figDistill(),
                alt: q('Chưng cất dầu thô ở các khoảng nhiệt độ khác nhau thu khí hoá lỏng, xăng, dầu hoả, diesel, naphtha, sáp, nhựa đường.', 'Distilling crude oil yields LPG, petrol, kerosene, diesel, naphtha, wax, and bitumen.'),
                text: q('Tại nhà máy lọc dầu, dầu thô được chưng cất ở các khoảng nhiệt độ khác nhau thành nhiều sản phẩm.', 'Refineries distill crude oil across temperature ranges to collect many distinct fractions.')
              },
              {
                svg: figFuelTypes(),
                alt: q('Nhiên liệu gồm 3 dạng: rắn (gỗ, than mỏ), lỏng (xăng, diesel, ethanol) và khí (H₂, CH₄, gas).', 'Fuels split into solid (wood, coal), liquid (petrol, diesel, ethanol), and gas (H₂, CH₄, LPG).'),
                text: q('Nhiên liệu là chất cháy được, toả nhiệt và phát sáng; chia thành rắn, lỏng và khí.', 'Fuels burn to release heat and light, grouped as solid, liquid, and gaseous fuels.')
              }
            ]
          },
          {
            type: 'text',
            text: q(
              'Naphtha là hỗn hợp hydrocarbon lỏng dùng sản xuất xăng, làm dung môi hoặc nguyên liệu điều chế ethylene. Nhiên liệu hoá thạch có hạn nên cần dùng tiết kiệm.',
              'Naphtha is a liquid hydrocarbon mix used for petrol, solvents, or making ethylene. Fossil fuels are finite and must be used wisely.'
            )
          },
          {
            type: 'callout',
            kind: 'warning',
            text: q(
              'Nhiên liệu rất dễ cháy nổ: xăng phải đựng trong bình đúng chuẩn, bình gas đặt nơi thông thoáng xa nguồn nhiệt, không đốt than hay gas trong phòng kín để tránh ngộ độc khí.',
              'Fuels are highly flammable: store petrol in approved containers, keep gas cylinders ventilated away from heat, and never burn coal or gas indoors.'
            )
          },
          {
            type: 'check',
            question: {
              id: 'c9fu-c1',
              type: 'mcq',
              prompt: q('Theo SGK, khi khoan xuống mỏ khí thiên nhiên, vì sao khí thiên nhiên tự phun lên mặt đất?', 'According to the textbook, why does natural gas rise to the surface on its own when a gas well is drilled?'),
              options: [
                { text: q('Do áp suất ở các mỏ khí lớn hơn áp suất khí quyển', 'Because pressure inside gas deposits exceeds atmospheric pressure'), correct: true, feedback: q('Chính xác! Áp suất lớn dưới mỏ khí đẩy khí thiên nhiên tự phun lên qua giếng khoan.', 'Correct! Higher underground pressure pushes natural gas up the well.') },
                { text: q('Do khí thiên nhiên nặng hơn không khí nên bị đẩy ngược lên trên', 'Because natural gas is heavier than air and gets pushed up'), feedback: q('Khí thiên nhiên chứa chủ yếu methane nhẹ hơn không khí, và cơ chế phun lên là do chênh lệch áp suất.', 'Natural gas is mainly methane (lighter than air) and rises due to high deposit pressure.') },
                { text: q('Do người ta luôn đốt lửa ngay dưới đáy mỏ khí để thổi khí lên', 'Because workers ignite a fire at the bottom of the gas well'), feedback: q('Đốt lửa dưới mỏ khí sẽ gây cháy nổ cực kì nguy hiểm, hoàn toàn không làm vậy.', 'Lighting a gas deposit would cause a catastrophic explosion.') },
                { text: q('Do nam châm khổng lồ trên mặt đất hút các phân tử khí methane', 'Because giant surface magnets pull methane molecules upward'), feedback: q('Khí methane không có từ tính; khí tự phun lên nhờ áp suất mỏ khí cao hơn khí quyển.', 'Methane is non-magnetic; it rises because underground pressure exceeds air pressure.') }
              ],
              explain: q('Khí thiên nhiên tự phun lên khi khoan vì áp suất trong mỏ khí lớn hơn áp suất khí quyển.', 'Natural gas rises naturally when drilled because reservoir pressure is higher than atmospheric pressure.')
            }
          }
        ]
      },
      summary: {
        figure: {
          svg: figSummaryMap(),
          alt: q('Sơ đồ tổng kết dầu mỏ, khí thiên nhiên, chưng cất dầu thô và sử dụng nhiên liệu an toàn, tiết kiệm.', 'Concept map of oil, natural gas, crude distillation, and safe efficient fuel use.'),
          caption: q('Khai thác, chưng cất dầu mỏ và sử dụng nhiên liệu hợp lí.', 'Extracting, distilling crude oil, and using fuels wisely.')
        },
        keyPoints: [
          {
            svg: figKpCard('#fef3c7', '#d97706', 'Mỏ dầu: 3 lớp', 'Oil deposit: 3 layers'),
            alt: q('Ba lớp của mỏ dầu: khí, dầu lỏng, nước mặn.', 'Three layers: gas, crude oil, saltwater.'),
            text: q('Khí mỏ dầu (~75% CH₄), dầu lỏng, nước mặn.', 'Oil-field gas (~75% CH₄), crude oil, saltwater.')
          },
          {
            svg: figKpCard('#eff6ff', '#2563eb', 'Khí thiên nhiên ~95% CH₄', 'Natural gas ~95% CH₄'),
            alt: q('Khí thiên nhiên giàu methane.', 'Natural gas is rich in methane.'),
            text: q('Thành phần chính là methane (~95%), tự phun lên.', 'Mostly methane (~95%), rises under high pressure.')
          },
          {
            svg: figKpCard('#ecfdf5', '#10b981', 'Chưng cất dầu thô', 'Crude oil distillation'),
            alt: q('Chưng cất thu nhiều sản phẩm ở các khoảng nhiệt độ.', 'Distillation separates products by temperature.'),
            text: q('Thu khí gas, xăng, dầu hoả, diesel, sáp, nhựa đường.', 'Yields LPG, petrol, kerosene, diesel, wax, bitumen.')
          },
          {
            svg: figKpCard('#fff7ed', '#ea580c', 'Tiết kiệm & an toàn', 'Save & stay safe'),
            alt: q('Sử dụng nhiên liệu tiết kiệm và phòng cháy nổ.', 'Use fuels efficiently and prevent fires.'),
            text: q('Trữ lượng có hạn; dùng tiết kiệm, phòng cháy nổ.', 'Finite supply; conserve fuel and prevent fires.')
          }
        ],
        links: [
          {
            lesson: 'c9-organic-alkanes',
            note: q(
              'Các alkane (Bài 23) như methane, ethane, propane, butane là thành phần chính của khí thiên nhiên, khí mỏ dầu và dầu mỏ.',
              'Alkanes (Lesson 23) like methane, ethane, propane, and butane form the main components of natural gas, oil-field gas, and crude oil.'
            )
          }
        ]
      },
      practice: {
        questions: [
          {
            id: 'c9fu-p1',
            type: 'mcq',
            kind: 'find-error',
            prompt: q(
              'Minh nói: "Dầu mỏ hút từ giếng khoan lên là một chất lỏng tinh khiết duy nhất nên chỉ cần đổ thẳng vào bình xăng xe máy là chạy được." Minh sai ở đâu?',
              'Minh says: "Crude oil from a well is one pure liquid, so you can pour it straight into a motorbike tank." Where is Minh wrong?'
            ),
            options: [
              { text: q('Dầu mỏ là hỗn hợp nhiều hydrocarbon, phải lọc và chưng cất', 'Crude oil is a hydrocarbon mixture that must be refined and distilled'), correct: true, feedback: q('Chính xác! Cần loại tạp chất và chưng cất dầu thô ở nhà máy lọc dầu mới thu được xăng cho động cơ.', 'Correct! Crude oil must be cleaned and distilled at a refinery to separate petrol.') },
              { text: q('Dầu mỏ là chất khí ở điều kiện thường nên không đổ vào bình được', 'Crude oil is a gas at room temperature so it cannot be poured'), feedback: q('Dầu mỏ là hỗn hợp lỏng sánh, còn khí ở lớp trên mới gọi là khí mỏ dầu.', 'Crude oil is a thick liquid mixture; only the top layer is gas.') },
              { text: q('Dầu mỏ chỉ chứa toàn nước mặn không có chất cháy được', 'Crude oil contains only saltwater and nothing flammable'), feedback: q('Nước mặn là lớp nằm riêng dưới đáy mỏ dầu; lớp dầu giàu hydrocarbon cháy được.', 'Saltwater sits in a separate layer below the hydrocarbon-rich crude oil.') },
              { text: q('Dầu mỏ chỉ tạo ra được nhựa đường, không tách được xăng', 'Crude oil only yields bitumen and cannot produce petrol'), feedback: q('Chưng cất dầu thô thu được cả khí hoá lỏng, xăng, dầu hoả, diesel lẫn nhựa đường.', 'Distilling crude oil yields LPG, petrol, kerosene, diesel, and bitumen.') }
            ],
            explain: q('Dầu mỏ là hỗn hợp phức tạp nhiều hydrocarbon và tạp chất, phải xử lí và chưng cất mới tách ra xăng và các sản phẩm khác.', 'Crude oil is a complex hydrocarbon mixture requiring refining and distillation to yield petrol.')
          },
          {
            id: 'c9fu-p2',
            type: 'mcq',
            kind: 'what-if',
            prompt: q('Nếu một tàu chở dầu thô gặp sự cố tràn dầu trên biển, vì sao dầu thô nổi loang thành váng trên mặt nước biển?', 'If a crude oil tanker spills oil at sea, why does crude oil spread as a slick on top of seawater?'),
            options: [
              { text: q('Dầu nhẹ hơn nước mặn và không tan trong nước', 'Oil is less dense than saltwater and insoluble in water'), correct: true, feedback: q('Đúng rồi! Chính vì vậy trong mỏ dầu tự nhiên, lớp dầu lỏng cũng nằm phía trên lớp nước mặn.', 'Right! For the same reason, crude oil sits above the saltwater layer inside an oil deposit.') },
              { text: q('Vì dầu mỏ tan vô hạn trong nước biển tạo dung dịch đồng nhất', 'Because crude oil dissolves completely in seawater'), feedback: q('Dầu mỏ không tan trong nước nên mới tạo lớp váng nổi trên mặt biển.', 'Crude oil is insoluble in water, which is why it forms a surface slick.') },
              { text: q('Vì dầu mỏ nặng hơn nước biển nhưng bị sóng thổi bay lên', 'Because crude oil is denser than seawater but waves lift it'), feedback: q('Dầu mỏ có khối lượng riêng nhỏ hơn nước nên tự nổi lên trên.', 'Crude oil is less dense than water, so it floats naturally.') },
              { text: q('Vì dầu mỏ phản ứng với muối biển biến thành đá vôi nổi lên', 'Because oil reacts with sea salt to form floating limestone'), feedback: q('Hydrocarbon trong dầu không phản ứng với muối tạo đá vôi.', 'Oil hydrocarbons do not react with salt to make limestone.') }
            ],
            explain: q('Dầu mỏ không tan trong nước và nhẹ hơn nước mặn, giống trật tự lớp dầu nằm trên lớp nước mặn trong mỏ dầu.', 'Crude oil is insoluble and less dense than saltwater, matching the layer order in oil deposits.')
          },
          {
            id: 'c9fu-p3',
            type: 'mcq',
            kind: 'connect',
            figure: {
              svg: figConnectAlkanes(),
              alt: q('Liên hệ Bài 23 (Alkane: CH₄, C₃H₈, C₄H₁₀) với Bài 25 (thành phần khí thiên nhiên và dầu mỏ).', 'Linking Lesson 23 (Alkanes) with Lesson 25 (natural gas and crude oil components).')
            },
            prompt: q('Kết nối với Bài 23 (Alkane), thành phần chiếm tỉ lệ lớn nhất trong cả khí mỏ dầu (~75%) và khí thiên nhiên (~95%) là alkane nào?', 'Connecting to Lesson 23 (Alkanes), which alkane makes up the largest share of both oil-field gas (~75%) and natural gas (~95%)?'),
            options: [
              { text: q('Methane (CH₄)', 'Methane (CH₄)'), correct: true, feedback: q('Chính xác! Khí thiên nhiên chứa khoảng 95% methane, khí mỏ dầu chứa khoảng 75% methane.', 'Correct! Natural gas is ~95% methane and oil-field gas is ~75% methane.') },
              { text: q('Butane (C₄H₁₀)', 'Butane (C₄H₁₀)'), feedback: q('Butane chỉ chiếm tỉ lệ nhỏ hơn trong khí thiên nhiên; thành phần chính là methane.', 'Butane is a smaller component; methane is the main component.') },
              { text: q('Sáp paraffin rắn', 'Solid paraffin wax'), feedback: q('Sáp paraffin là chất rắn thu từ chưng cất dầu mỏ, không phải khí thiên nhiên.', 'Paraffin wax is a solid petroleum fraction, not natural gas.') },
              { text: q('Nhựa đường (bitumen)', 'Bitumen (asphalt)'), feedback: q('Nhựa đường là cặn nặng dùng trải đường, không phải thành phần khí thiên nhiên.', 'Bitumen is a heavy paving residue, not natural gas.') }
            ],
            explain: q('Thành phần chủ yếu của khí mỏ dầu (~75%) và khí thiên nhiên (~95%) là khí methane (CH₄).', 'Methane (CH₄) is the primary component of oil-field gas (~75%) and natural gas (~95%).')
          },
          {
            id: 'c9fu-p4',
            type: 'mcq',
            kind: 'explain',
            prompt: q('Theo Bảng 25.1 SGK, phân đoạn nào từ chưng cất dầu mỏ được dùng làm nhiên liệu cho động cơ phản lực (máy bay)?', 'According to Textbook Table 25.1, which crude oil distillation fraction fuels jet engines?'),
            options: [
              { text: q('Dầu hoả', 'Kerosene'), correct: true, feedback: q('Chuẩn xác! Bảng 25.1 ghi rõ dầu hoả dùng làm nhiên liệu cho động cơ phản lực.', 'Spot on! Table 25.1 lists kerosene as fuel for jet engines.') },
              { text: q('Nhựa đường', 'Bitumen'), feedback: q('Nhựa đường dùng làm bề mặt đường nhựa và giấy dầu lợp mái.', 'Bitumen is used for road surfaces and roofing felt.') },
              { text: q('Dầu bôi trơn', 'Lubricating oil'), feedback: q('Dầu bôi trơn dùng giảm ma sát máy móc, không làm nhiên liệu phản lực.', 'Lubricating oil reduces friction rather than fueling jet engines.') },
              { text: q('Sáp paraffin', 'Paraffin wax'), feedback: q('Sáp paraffin dùng làm sáp bóng, sáp dầu khoáng hoặc nến.', 'Paraffin wax is used for polishing wax and candles.') }
            ],
            explain: q('Trong Bảng 25.1 SGK, dầu hoả là phân đoạn dùng làm nhiên liệu cho động cơ phản lực.', 'In Textbook Table 25.1, kerosene is the fraction used for jet engines.')
          },
          {
            id: 'c9fu-p5',
            type: 'mcq',
            kind: 'explain',
            prompt: q('Nhóm nào sau đây xếp ĐÚNG ba dạng nhiên liệu theo thứ tự: rắn — lỏng — khí?', 'Which group correctly lists solid — liquid — gaseous fuels in order?'),
            options: [
              { text: q('Than mỏ — xăng — khí methane', 'Coal — petrol — methane gas'), correct: true, feedback: q('Chính xác! Than mỏ (rắn), xăng (lỏng), methane (khí) đúng theo phân loại SGK.', 'Correct! Coal (solid), petrol (liquid), and methane (gas) match the textbook.') },
              { text: q('Xăng — gỗ — dầu diesel', 'Petrol — wood — diesel'), feedback: q('Xăng và diesel là nhiên liệu lỏng, còn gỗ là nhiên liệu rắn.', 'Petrol and diesel are liquid fuels, while wood is solid.') },
              { text: q('Khí propane — than đá — ethanol', 'Propane — coal — ethanol'), feedback: q('Propane là khí, than đá là rắn, ethanol là lỏng — sai thứ tự rắn–lỏng–khí.', 'Propane is gas, coal is solid, ethanol is liquid—wrong order.') },
              { text: q('Dầu hoả — khí butane — gỗ', 'Kerosene — butane — wood'), feedback: q('Dầu hoả là lỏng, butane là khí, gỗ là rắn — sai thứ tự.', 'Kerosene is liquid, butane is gas, wood is solid—wrong order.') }
            ],
            explain: q('Nhiên liệu rắn gồm gỗ, than mỏ; lỏng gồm xăng, diesel, ethanol; khí gồm H₂, CH₄, propane, butane.', 'Solid: wood, coal; liquid: petrol, diesel, ethanol; gas: H₂, CH₄, propane, butane.')
          },
          {
            id: 'c9fu-p6',
            type: 'mcq',
            kind: 'explain',
            prompt: q('Ngoài làm nhiên liệu đốt, dầu mỏ còn đóng vai trò quan trọng nào cho ngành công nghiệp hoá dầu?', 'Besides serving as burning fuel, what other major role does crude oil play in the petrochemical industry?'),
            options: [
              { text: q('Làm nguyên liệu (như naphtha điều chế ethylene) và vật liệu', 'Feedstock (like naphtha to make ethylene) and materials'), correct: true, feedback: q('Đúng rồi! Naphtha từ dầu mỏ dùng sản xuất xăng, dung môi và điều chế ethylene; nhựa đường dùng trải đường.', 'Right! Naphtha makes petrol, solvents, and ethylene; bitumen paves roads.') },
              { text: q('Trực tiếp thay thế hoàn toàn nước uống sinh hoạt hằng ngày', 'Directly replaces daily drinking water'), feedback: q('Dầu mỏ độc hại và không thể uống được.', 'Crude oil is toxic and undrinkable.') },
              { text: q('Dùng để bón trực tiếp lên ruộng lúa thay cho nước tưới', 'Applied directly onto rice fields instead of irrigation water'), feedback: q('Dầu mỏ gây ô nhiễm đất và chết cây trồng, không dùng tưới cây.', 'Crude oil pollutes soil and kills crops.') },
              { text: q('Chế tạo trực tiếp các tấm pin mặt trời silicon', 'Directly forms silicon solar panels'), feedback: q('Pin mặt trời làm từ bán dẫn silicon, không làm từ dầu mỏ.', 'Solar panels use silicon semiconductors, not crude oil.') }
            ],
            explain: q('Dầu mỏ và khí thiên nhiên vừa là nguồn nhiên liệu vừa là nguyên liệu quý cho ngành hoá dầu và làm vật liệu.', 'Crude oil and natural gas provide fuels, petrochemical feedstocks (like naphtha), and materials.')
          }
        ]
      },
      apply: {
        intro: q('Vận dụng kiến thức về sử dụng nhiên liệu tiết kiệm, hiệu quả và an toàn cháy nổ trong đời sống.', 'Apply fuel conservation, efficiency, and fire safety principles to everyday situations.'),
        questions: [
          {
            id: 'c9fu-a1',
            type: 'mcq',
            kind: 'real-world',
            prompt: q('Việc làm nào sau đây giúp gia đình tiết kiệm nhiên liệu và giảm ô nhiễm môi trường theo SGK?', 'Which habit helps a family save fuel and reduce pollution according to the textbook?'),
            options: [
              { text: q('Đi phương tiện công cộng và bảo dưỡng xe định kì', 'Use public transit and service vehicles regularly'), correct: true, feedback: q('Chính xác! SGK nêu rõ: tắt thiết bị khi không dùng, đi phương tiện công cộng và bảo dưỡng xe định kì.', 'Correct! Switching off unused devices, using transit, and regular engine maintenance save fuel.') },
              { text: q('Để xe máy nổ máy liên tục khi dừng chờ đèn đỏ hoặc đứng nói chuyện', 'Leave a motorbike idling continuously during long stops'), feedback: q('Để động cơ chạy không tải gây lãng phí xăng và tăng khí thải vô ích.', 'Idling wastes petrol and increases exhaust pollution.') },
              { text: q('Chở thật quá tải để giảm số chuyến đi bằng xe máy', 'Overload a motorbike to cut the number of trips'), feedback: q('Chở quá tải vừa mất an toàn giao thông vừa làm động cơ tốn nhiên liệu và nhanh hỏng.', 'Overloading is unsafe and strains the engine, burning extra fuel.') },
              { text: q('Không bao giờ bảo dưỡng xe để tiết kiệm tiền sửa chữa', 'Never maintain vehicles to avoid repair bills'), feedback: q('Động cơ thiếu bảo dưỡng đốt nhiên liệu kém hiệu quả và thải nhiều khói bụi hơn.', 'Poorly maintained engines burn fuel inefficiently and pollute more.') }
            ],
            explain: q('Đi phương tiện công cộng, tắt thiết bị khi không dùng và bảo dưỡng xe thường xuyên giúp tiết kiệm nhiên liệu và bảo vệ môi trường.', 'Public transit, turning off unused devices, and regular maintenance conserve fuel and cut emissions.')
          },
          {
            id: 'c9fu-a2',
            type: 'mcq',
            kind: 'real-world',
            prompt: q('Trong các cách bảo quản và sử dụng bình gas bếp ăn sau đây, cách nào ĐÚNG nguyên tắc an toàn?', 'Which practice follows proper safety rules for storing and using a kitchen gas cylinder?'),
            options: [
              { text: q('Đặt bình nơi thông thoáng, xa nguồn nhiệt, kiểm tra rò rỉ', 'Place in a ventilated spot away from heat and check for leaks'), correct: true, feedback: q('Đúng chuẩn! Bình gas dễ cháy nổ nên phải đặt thông thoáng, tránh nguồn nhiệt và kiểm tra dây dẫn thường xuyên.', 'Spot on! Keep cylinders ventilated, away from heat, and check hoses regularly for leaks.') },
              { text: q('Đặt bình gas sát bên cạnh bếp than đang cháy cho gọn gian bếp', 'Place the gas cylinder right next to a burning coal stove'), feedback: q('Đặt gần nguồn nhiệt làm tăng áp suất bình gas và có nguy cơ cháy nổ rất cao.', 'Heat raises cylinder pressure and creates a severe explosion hazard.') },
              { text: q('Đóng kín cửa phòng nhỏ rồi đốt than sưởi ấm suốt đêm mùa đông', 'Shut all doors and windows to burn coal indoors overnight'), feedback: q('Đốt than trong phòng kín sinh khí độc CO gây ngạt và nguy hiểm tính mạng.', 'Burning coal indoors produces lethal CO gas.') },
              { text: q('Chiết xăng dự trữ vào chai nhựa mỏng rồi đặt gần bếp đun', 'Store spare petrol in thin plastic bottles near the stove'), feedback: q('Xăng phải bảo quản trong bình đúng tiêu chuẩn và tuyệt đối tránh xa nguồn nhiệt.', 'Petrol must stay in approved containers far from heat.') }
            ],
            explain: q('Bình gas cần đặt nơi thông thoáng, cách xa nguồn nhiệt, kiểm tra rò rỉ định kì và không đốt nhiên liệu trong phòng kín.', 'Keep gas cylinders ventilated away from heat, check for leaks, and never burn fuel in closed rooms.')
          },
          {
            id: 'c9fu-a3',
            type: 'mcq',
            kind: 'real-world',
            prompt: q('Tại sao khi đun bếp than hoặc bếp gas, cần cung cấp đủ không khí (oxygen) chứ không bịt kín luồng khí vào bếp?', 'Why must a coal or gas stove receive enough air (oxygen) instead of blocking the air intake?'),
            options: [
              { text: q('Để nhiên liệu cháy hoàn toàn, toả nhiều nhiệt và tránh khí độc CO', 'So fuel burns completely, gives full heat, and avoids toxic CO'), correct: true, feedback: q('Chính xác! Thiếu không khí làm cháy không hoàn toàn, gây lãng phí nhiên liệu, tạo muội đen và khí độc CO.', 'Correct! Too little air causes incomplete combustion, wasting fuel and creating soot and toxic CO.') },
              { text: q('Để ngọn lửa chuyển sang màu vàng nhiều khói đen cho đẹp mắt', 'So the flame turns smoky yellow for better looks'), feedback: q('Ngọn lửa vàng nhiều muội đen là dấu hiệu cháy thiếu oxygen, kém hiệu quả.', 'A smoky yellow flame signals incomplete combustion and wasted fuel.') },
              { text: q('Vì không khí là nhiên liệu lỏng giúp tăng khối lượng khí gas', 'Because air is a liquid fuel that adds extra gas mass'), feedback: q('Không khí cung cấp khí oxygen duy trì sự cháy, không phải nhiên liệu lỏng.', 'Air supplies oxygen for combustion, not liquid fuel.') },
              { text: q('Để hạ nhiệt độ ngọn lửa xuống thật thấp khi nấu thức ăn', 'To cool the flame temperature down while cooking'), feedback: q('Cháy đủ oxygen giúp phản ứng cháy hoàn toàn và toả nhiệt hiệu quả hơn.', 'Adequate oxygen supports complete combustion and efficient heating.') }
            ],
            explain: q('Cung cấp đủ không khí giúp nhiên liệu cháy hoàn toàn, tận dụng tối đa nhiệt lượng và hạn chế sinh khí độc CO.', 'Sufficient air ensures complete combustion, maximizing heat output and preventing toxic CO.')
          },
          {
            id: 'c9fu-a4',
            type: 'open',
            kind: 'explain',
            prompt: q('Nêu hai sản phẩm thu được khi chưng cất dầu mỏ kèm ứng dụng, và đề xuất hai biện pháp sử dụng nhiên liệu an toàn, tiết kiệm tại nhà.', 'Name two crude oil distillation products with their uses, and suggest two safe, fuel-saving habits at home.'),
            points: [
              q('2 sản phẩm đúng Bảng 25.1 (như khí hoá lỏng, xăng, dầu hoả, diesel, nhựa đường)', '2 products from Table 25.1 (e.g., LPG, petrol, kerosene, diesel, bitumen)'),
              q('An toàn & tiết kiệm: đặt bình gas thoáng xa nhiệt, bảo dưỡng xe, đi xe đạp/công cộng', 'Safe & efficient: ventilate gas cylinder away from heat, maintain vehicles, use transit')
            ],
            model: q(
              'Chưng cất dầu mỏ thu được xăng (chạy xe máy, ô tô) và dầu hoả (động cơ phản lực) hoặc khí hoá lỏng (bếp gas). Tại nhà cần đặt bình gas nơi thoáng xa nguồn nhiệt, khoá van sau khi nấu, bảo dưỡng xe định kì và đi xe đạp cho quãng ngắn.',
              'Crude oil distillation yields petrol (cars, motorbikes) and kerosene (jet engines) or LPG (stoves). At home, keep gas cylinders ventilated away from heat, close valves after cooking, service vehicles, and bike short trips.'
            ),
            explain: q('Nêu đúng sản phẩm chưng cất dầu mỏ theo SGK và biện pháp tiết kiệm, phòng cháy nổ.', 'Matches textbook distillation fractions plus practical conservation and safety steps.')
          }
        ],
        mission: q(
          'Cùng người lớn kiểm tra vị trí đặt bình gas hoặc bếp nấu ở nhà xem đã thông thoáng, xa nguồn nhiệt và dễ khoá van chưa.',
          'With an adult, check that your home gas cylinder or stove area is ventilated, away from heat, and has an accessible shut-off valve.'
        )
      },
      review: {
        cards: [
          { id: 'c9fu-r1', front: q('Mỏ dầu trong tự nhiên thường có mấy lớp? Kể từ trên xuống.', 'How many layers does an oil deposit have? List top to bottom.'), back: q('3 lớp: trên cùng là khí mỏ dầu, ở giữa là lớp dầu lỏng, dưới đáy là lớp nước mặn.', '3 layers: oil-field gas on top, liquid crude oil in the middle, saltwater at the bottom.') },
          { id: 'c9fu-r2', front: q('So sánh hàm lượng methane trong khí mỏ dầu và khí thiên nhiên?', 'Compare methane content in oil-field gas and natural gas?'), back: q('Khí mỏ dầu chứa khoảng 75% methane; khí thiên nhiên chứa khoảng 95% methane.', 'Oil-field gas has ~75% methane; natural gas has ~95% methane.') },
          { id: 'c9fu-r3', front: q('Tại nhà máy lọc dầu, người ta chế biến dầu thô bằng phương pháp chính nào?', 'What main process refines crude oil at a refinery?'), back: q('Chưng cất ở các khoảng nhiệt độ khác nhau để tách thành khí hoá lỏng, xăng, dầu hoả, diesel, dầu bôi trơn, sáp, nhựa đường.', 'Distillation across temperature ranges to separate LPG, petrol, kerosene, diesel, lube oil, wax, and bitumen.') },
          { id: 'c9fu-r4', front: q('Nhiên liệu là gì và được phân loại thế nào theo trạng thái?', 'What is a fuel and how is it classified by state?'), back: q('Chất cháy được, toả nhiệt và phát sáng; gồm nhiên liệu rắn (gỗ, than mỏ), lỏng (xăng, diesel, ethanol) và khí (CH₄, gas, H₂).', 'Combustible substances releasing heat and light: solid (wood, coal), liquid (petrol, diesel, ethanol), and gas (CH₄, LPG, H₂).') },
          { id: 'c9fu-r5', front: q('Nêu 3 biện pháp sử dụng nhiên liệu tiết kiệm và hiệu quả?', 'Name 3 ways to use fuels efficiently?'), back: q('Tắt thiết bị khi không dùng, ưu tiên phương tiện công cộng, bảo dưỡng xe thường xuyên.', 'Turn off unused devices, use public transit, and maintain vehicles regularly.') },
          { id: 'c9fu-r6', front: q('Nguyên tắc an toàn cháy nổ quan trọng khi lưu trữ xăng và bình gas?', 'Key fire-safety rules for storing petrol and gas cylinders?'), back: q('Xăng đựng trong bình đúng chuẩn; bình gas đặt nơi thoáng, xa nguồn nhiệt, kiểm tra rò rỉ; không đốt than/gas trong phòng kín.', 'Store petrol in standard containers; keep gas cylinders ventilated away from heat; never burn coal/gas indoors.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
