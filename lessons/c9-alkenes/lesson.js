(function (root) {
  'use strict';
  var KL = root.KL, T = KL.svg.t;
  function q(vi, en) { return { vi: vi, en: en }; }
  function search(text) { return 'https://www.youtube.com/results?search_query=' + encodeURIComponent(text); }

  function figHook() {
    var inner = [
      '<rect x="14" y="14" width="156" height="184" rx="12" fill="#fef3c7" stroke="#d97706" stroke-width="2"/>',
      T(92, 42, 'Ethylene (C₂H₄)', 'Ethylene (C₂H₄)', { size: 15, weight: 700, fill: '#92400e' }),
      T(92, 102, 'CH₂ = CH₂', 'CH₂ = CH₂', { size: 17, weight: 700, fill: '#b45309' }),
      T(92, 162, 'Có 1 liên kết đôi', 'Has 1 double bond', { size: 15, fill: '#78350f' }),

      '<rect x="190" y="14" width="156" height="184" rx="12" fill="#ecfdf5" stroke="#10b981" stroke-width="2"/>',
      T(268, 42, 'Ứng dụng quen thuộc', 'Everyday uses', { size: 15, weight: 700, fill: '#065f46' }),
      T(268, 102, 'Quả mau chín', 'Ripens fruit', { size: 15, weight: 700, fill: '#047857' }),
      T(268, 162, 'Nhựa PE, cồn', 'PE plastic, ethanol', { size: 15, fill: '#047857' })
    ];
    return '<svg viewBox="0 0 360 212" xmlns="http://www.w3.org/2000/svg">' + inner.join('') + '</svg>';
  }

  function figStructure() {
    var inner = [
      '<rect x="14" y="14" width="332" height="184" rx="12" fill="#eff6ff" stroke="#2563eb" stroke-width="2"/>',
      T(180, 42, 'Alkene: CₙH₂ₙ (n ≥ 2)', 'Alkenes: CₙH₂ₙ (n ≥ 2)', { size: 16, weight: 700, fill: '#1e40af' }),
      '<rect x="28" y="68" width="144" height="112" rx="10" fill="#ffffff" stroke="#2563eb" stroke-width="2"/>',
      T(100, 102, 'CH₂=CH₂', 'CH₂=CH₂', { size: 16, weight: 700, fill: '#1d4ed8' }),
      T(100, 152, 'Ethylene (khí)', 'Ethylene (gas)', { size: 15, fill: '#334155' }),
      '<rect x="188" y="68" width="144" height="112" rx="10" fill="#ffffff" stroke="#0f766e" stroke-width="2"/>',
      T(260, 102, 'CH₃–CH=CH₂', 'CH₃–CH=CH₂', { size: 15, weight: 700, fill: '#0f766e' }),
      T(260, 152, 'Propylene', 'Propylene', { size: 15, fill: '#334155' })
    ];
    return '<svg viewBox="0 0 360 212" xmlns="http://www.w3.org/2000/svg">' + inner.join('') + '</svg>';
  }

  function figReactions() {
    var inner = [
      '<rect x="14" y="14" width="332" height="184" rx="12" fill="#f8fafc" stroke="#0f766e" stroke-width="2"/>',
      T(180, 40, '3 phản ứng của ethylene', '3 reactions of ethylene', { size: 15, weight: 700, fill: '#0f172a' }),
      '<rect x="26" y="64" width="96" height="118" rx="8" fill="#fff7ed" stroke="#ea580c" stroke-width="2"/>',
      T(74, 96, 'Cháy', 'Burn', { size: 15, weight: 700, fill: '#9a3412' }),
      T(74, 144, 'CO₂ + H₂O', 'CO₂ + H₂O', { size: 15, fill: '#c2410c' }),
      '<rect x="132" y="64" width="96" height="118" rx="8" fill="#fef3c7" stroke="#d97706" stroke-width="2"/>',
      T(180, 96, 'Cộng Br₂', 'Add Br₂', { size: 15, weight: 700, fill: '#92400e' }),
      T(180, 144, 'Mất màu', 'Decolorize', { size: 15, fill: '#78350f' }),
      '<rect x="238" y="64" width="96" height="118" rx="8" fill="#ecfdf5" stroke="#10b981" stroke-width="2"/>',
      T(286, 96, 'Trùng hợp', 'Polymerize', { size: 15, weight: 700, fill: '#065f46' }),
      T(286, 144, 'Nhựa PE', 'PE plastic', { size: 15, fill: '#047857' })
    ];
    return '<svg viewBox="0 0 360 212" xmlns="http://www.w3.org/2000/svg">' + inner.join('') + '</svg>';
  }

  function figUses() {
    var inner = [
      '<rect x="14" y="14" width="332" height="184" rx="12" fill="#ecfdf5" stroke="#10b981" stroke-width="2"/>',
      T(180, 42, 'Ứng dụng của ethylene', 'Uses of ethylene', { size: 15, weight: 700, fill: '#065f46' }),
      '<rect x="28" y="68" width="144" height="48" rx="8" fill="#ffffff" stroke="#10b981" stroke-width="2"/>',
      T(100, 92, 'Nhựa PE, PVC', 'PE, PVC plastics', { size: 15, weight: 700, fill: '#047857' }),
      '<rect x="188" y="68" width="144" height="48" rx="8" fill="#ffffff" stroke="#2563eb" stroke-width="2"/>',
      T(260, 92, 'Cồn & acetic acid', 'Ethanol & acid', { size: 15, weight: 700, fill: '#1d4ed8' }),
      '<rect x="28" y="132" width="144" height="48" rx="8" fill="#ffffff" stroke="#d97706" stroke-width="2"/>',
      T(100, 156, 'Kích quả chín', 'Ripen fruit', { size: 15, weight: 700, fill: '#92400e' }),
      '<rect x="188" y="132" width="144" height="48" rx="8" fill="#ffffff" stroke="#475569" stroke-width="2"/>',
      T(260, 156, 'Sản xuất dung môi', 'Make solvents', { size: 15, weight: 700, fill: '#334155' })
    ];
    return '<svg viewBox="0 0 360 212" xmlns="http://www.w3.org/2000/svg">' + inner.join('') + '</svg>';
  }

  function figSummaryMap() {
    var inner = [
      '<rect x="92" y="12" width="176" height="50" rx="12" fill="#fef3c7" stroke="#d97706" stroke-width="2.5"/>',
      T(180, 34, 'Alkene (CₙH₂ₙ)', 'Alkenes (CₙH₂ₙ)', { size: 16, weight: 700, fill: '#92400e' }),
      '<line x1="130" y1="62" x2="88" y2="110" stroke="#475569" stroke-width="2.5"/>',
      '<line x1="230" y1="62" x2="272" y2="110" stroke="#475569" stroke-width="2.5"/>',
      '<rect x="14" y="112" width="148" height="86" rx="10" fill="#eff6ff" stroke="#2563eb" stroke-width="2"/>',
      T(88, 142, 'Nối đôi C=C', 'Double bond C=C', { size: 15, weight: 700, fill: '#1e40af' }),
      T(88, 174, '1 liên kết kém bền', '1 weaker bond', { size: 15, fill: '#1d4ed8' }),
      '<rect x="198" y="112" width="148" height="86" rx="10" fill="#ecfdf5" stroke="#10b981" stroke-width="2"/>',
      T(272, 142, 'Phản ứng chính', 'Key reactions', { size: 15, weight: 700, fill: '#065f46' }),
      T(272, 174, 'Cháy · Cộng · Trùng hợp', 'Burn · Add · Polymer', { size: 15, fill: '#047857' })
    ];
    return '<svg viewBox="0 0 360 212" xmlns="http://www.w3.org/2000/svg">' + inner.join('') + '</svg>';
  }

  function figKpCard(bg, st, vi, en) {
    return '<svg viewBox="0 0 320 140" xmlns="http://www.w3.org/2000/svg">' +
      '<rect x="12" y="12" width="296" height="116" rx="14" fill="' + bg + '" stroke="' + st + '" stroke-width="2.5"/>' +
      T(160, 62, vi, en, { size: 17, weight: 700, fill: '#0f172a' }) +
      '</svg>';
  }

  function figConnectAlkane() {
    var inner = [
      '<rect x="14" y="16" width="148" height="162" rx="12" fill="#eff6ff" stroke="#2563eb" stroke-width="2"/>',
      T(88, 48, 'Alkane (Bài 23)', 'Alkanes (L23)', { size: 15, weight: 700, fill: '#1e40af' }),
      T(88, 112, 'Toàn nối đơn C–C', 'All single bonds', { size: 15, fill: '#1d4ed8' }),
      '<line x1="166" y1="97" x2="192" y2="97" stroke="#334155" stroke-width="3"/>',
      '<polygon points="195,97 185,91 185,103" fill="#334155"/>',
      '<rect x="198" y="16" width="148" height="162" rx="12" fill="#fef3c7" stroke="#d97706" stroke-width="2"/>',
      T(272, 48, 'Alkene (Bài 24)', 'Alkenes (L24)', { size: 15, weight: 700, fill: '#92400e' }),
      T(272, 112, '1 nối đôi C=C', '1 double bond C=C', { size: 15, fill: '#78350f' })
    ];
    return '<svg viewBox="0 0 360 194" xmlns="http://www.w3.org/2000/svg">' + inner.join('') + '</svg>';
  }

  KL.registerLesson({
    id: 'c9-alkenes',
    version: 1,
    minutes: 25,
    summary: q(
      'Vì sao khí ethylene làm mất màu nước bromine, giúp quả mau chín và tạo ra túi nhựa PE?',
      'Why does ethylene decolorize bromine water, ripen fruit faster, and form PE plastic?'
    ),
    terms: [
      { vi: 'alkene', en: 'alkene' },
      { vi: 'liên kết đôi', en: 'double bond' },
      { vi: 'ethylene', en: 'ethylene' },
      { vi: 'phản ứng cộng', en: 'addition reaction' },
      { vi: 'phản ứng trùng hợp', en: 'polymerization' }
    ],
    videos: [
      { kind: 'video', lang: 'vi', source: 'VietJack Tiểu học & THCS', verified: '2026-12-17', title: { vi: 'Alkene', en: 'Alkenes' }, url: 'https://www.youtube.com/watch?v=Tp3V2Jfcux4' },
      { kind: 'video', lang: 'vi', source: 'Học trực tuyến OLM', verified: '2026-12-17', title: { vi: 'Ethylene và phản ứng cộng', en: 'Ethylene and addition reactions' }, url: 'https://www.youtube.com/watch?v=9zz9mjyhQZ4' },
      { kind: 'video', lang: 'vi', source: 'THẦY QUANG', verified: '2026-12-17', title: { vi: 'Ứng dụng của ethylene', en: 'Uses of ethylene' }, url: 'https://www.youtube.com/watch?v=7h6cwysYqls' },
      { kind: 'search', lang: 'en', source: 'YouTube', title: q('Alkene và phép thử nước bromine (tiếng Anh)', 'Alkenes and bromine water test (English)'), url: search('alkenes ethylene bromine water test polymerization') },
      { kind: 'search', lang: 'en', source: 'YouTube', title: q('Trùng hợp ethylene thành nhựa PE (tiếng Anh)', 'Polymerization of ethylene into PE (English)'), url: search('addition polymerization ethene to polyethene chemistry') }
    ],
    steps: {
      hook: {
        scenario: q(
          'Xếp một quả chín cạnh giỏ chuối xanh, cả giỏ chuối sẽ chín nhanh hơn nhờ khí ethylene (C₂H₄) tự nhiên. Khí này còn là nguyên liệu làm túi nhựa PE.',
          'Placing one ripe fruit next to green bananas ripens the whole bunch faster via natural ethylene gas (C₂H₄), which also makes PE plastic.'
        ),
        figure: {
          svg: figHook(),
          alt: q('Ethylene (CH₂=CH₂) có một liên kết đôi, giúp kích thích quả mau chín và tổng hợp nhựa PE, cồn.', 'Ethylene (CH₂=CH₂) has one double bond, ripening fruit and forming PE plastic and ethanol.')
        },
        prompt: q('Đặc điểm cấu tạo nào khiến ethylene (CH₂=CH₂) khác với ethane (CH₃–CH₃)?', 'Which structural feature makes ethylene (CH₂=CH₂) different from ethane (CH₃–CH₃)?'),
        options: [
          { text: q('Có một liên kết đôi C=C', 'Has one C=C double bond') },
          { text: q('Chứa thêm nguyên tử oxygen', 'Contains an extra oxygen atom') },
          { text: q('Có cấu tạo mạch vòng khép kín', 'Forms a closed carbon ring') }
        ],
        answer: 0,
        reveal: q(
          'Đúng rồi! Alkene là hydrocarbon mạch hở có một liên kết đôi C=C; trong liên kết đôi có một liên kết kém bền dễ tham gia phản ứng.',
          'Right! Alkenes are open-chain hydrocarbons with one C=C double bond containing a weaker bond that reacts readily.'
        )
      },
      explore: {
        intro: q(
          'Chọn từng hydrocarbon rồi thử với nước bromine để xem chất nào làm mất màu nước bromine và vì sao.',
          'Select each hydrocarbon and test with bromine water to see which one decolorizes it and why.'
        ),
        widget: 'c9-alkenes/bromine-test',
        tasks: [
          { id: 'c9al-t1', auto: true, text: q('Thử nhỏ nước bromine vào ít nhất một chất để quan sát màu ống nghiệm.', 'Test at least one substance with bromine water to observe the tube color.') },
          { id: 'c9al-t2', auto: true, text: q('So sánh ít nhất một alkane và một alkene để thấy sự khác biệt.', 'Compare at least one alkane and one alkene to see the contrast.') }
        ]
      },
      why: {
        blocks: [
          {
            type: 'chain',
            title: q('Từ nối đôi C=C đến phản ứng cộng, trùng hợp và ứng dụng', 'From C=C double bond to addition, polymerization, and uses'),
            items: [
              {
                svg: figStructure(),
                alt: q('Alkene có công thức chung CₙH₂ₙ (n ≥ 2) như ethylene CH₂=CH₂ và propylene CH₃–CH=CH₂.', 'Alkenes follow CₙH₂ₙ (n ≥ 2) such as ethylene and propylene.'),
                text: q('Alkene là hydrocarbon mạch hở có một nối đôi C=C, công thức chung CₙH₂ₙ (n ≥ 2).', 'Alkenes are open-chain hydrocarbons with one C=C double bond, formula CₙH₂ₙ (n ≥ 2).')
              },
              {
                svg: figReactions(),
                alt: q('Ba phản ứng đặc trưng của ethylene: cháy tạo CO₂ và H₂O, cộng Br₂ làm mất màu, trùng hợp tạo PE.', 'Three reactions of ethylene: combustion, bromine addition, and PE polymerization.'),
                text: q('Liên kết kém bền trong nối đôi C=C dễ đứt ra, giúp ethylene cộng Br₂ và trùng hợp tạo PE.', 'The weaker bond in C=C breaks easily, letting ethylene add Br₂ and polymerize into PE.')
              },
              {
                svg: figUses(),
                alt: q('Ứng dụng ethylene: nhựa PE, PVC, tổng hợp ethylic alcohol, acetic acid, dung môi, kích thích quả chín.', 'Ethylene uses: PE, PVC, ethylic alcohol, acetic acid, solvents, fruit ripening.'),
                text: q('Ethylene là nguyên liệu công nghiệp để làm nhựa PE, PVC, cồn, acetic acid và kích thích quả chín.', 'Ethylene is an industrial feedstock for PE, PVC, ethanol, acetic acid, and fruit ripening.')
              }
            ]
          },
          {
            type: 'text',
            text: q(
              'Ở điều kiện thường, ethylene là chất khí không màu, không mùi, hầu như không tan trong nước (hoá lỏng ở -104 °C, hoá rắn ở -169 °C).',
              'At room temperature, ethylene is a colorless, odorless gas almost insoluble in water (liquefies at -104 °C, solidifies at -169 °C).'
            )
          },
          {
            type: 'callout',
            kind: 'warning',
            text: q(
              'Nước bromine độc và H₂SO₄ đặc gây bỏng nặng; thí nghiệm điều chế và đốt ethylene chỉ thực hiện trong phòng thí nghiệm có giáo viên hướng dẫn.',
              'Bromine water is toxic and concentrated H₂SO₄ causes severe burns; only perform ethylene experiments in a supervised school lab.'
            )
          },
          {
            type: 'check',
            question: {
              id: 'c9al-c1',
              type: 'mcq',
              prompt: q('Tại sao ethylene (CH₂=CH₂) dễ tham gia phản ứng cộng với bromine hơn so với ethane (CH₃–CH₃)?', 'Why does ethylene (CH₂=CH₂) undergo addition with bromine much more easily than ethane (CH₃–CH₃)?'),
              options: [
                { text: q('Trong nối đôi C=C có một liên kết kém bền dễ bị phá vỡ', 'Its C=C double bond has one weaker bond that breaks easily'), correct: true, feedback: q('Chính xác! Khi cộng Br₂, liên kết kém bền trong C=C đứt ra để gắn hai nguyên tử Br vào hai nguyên tử C.', 'Correct! The weaker bond in C=C breaks so two Br atoms add to the two carbons.') },
                { text: q('Vì phân tử ethylene có nhiều nguyên tử hydrogen hơn phân tử ethane', 'Because ethylene has more hydrogen atoms than ethane'), feedback: q('Ngược lại, ethylene (C₂H₄) có ít hơn ethane (C₂H₆) 2 nguyên tử hydrogen.', 'Ethylene (C₂H₄) actually has 2 fewer hydrogen atoms than ethane (C₂H₆).') },
                { text: q('Vì ethylene tan vô hạn trong nước bromine còn ethane không tan', 'Because ethylene dissolves completely in bromine water while ethane does not'), feedback: q('Ethylene hầu như không tan trong nước; phản ứng xảy ra nhờ liên kết kém bền trong nối đôi C=C.', 'Ethylene barely dissolves in water; the reaction happens because of the C=C double bond.') },
                { text: q('Vì nguyên tử carbon trong ethylene có hoá trị II thay vì hoá trị IV', 'Because carbon has valence II in ethylene instead of valence IV'), feedback: q('Trong mọi hợp chất hữu cơ, carbon luôn có hoá trị IV.', 'Carbon always has valence IV in organic compounds.') }
              ],
              explain: q('Phân tử ethylene có liên kết đôi C=C gồm một liên kết kém bền, dễ bị phá vỡ trong phản ứng cộng.', 'Ethylene\'s C=C double bond includes one weaker bond that readily breaks during addition.')
            }
          }
        ]
      },
      summary: {
        figure: {
          svg: figSummaryMap(),
          alt: q('Sơ đồ tóm tắt công thức chung alkene CₙH₂ₙ, nối đôi C=C và 3 phản ứng chính.', 'Concept map of alkenes CₙH₂ₙ, C=C double bond, and 3 key reactions.'),
          caption: q('Cấu tạo nối đôi quyết định tính chất đặc trưng của alkene.', 'The double bond governs alkene reactions.')
        },
        keyPoints: [
          {
            svg: figKpCard('#eff6ff', '#2563eb', 'Alkene: CₙH₂ₙ (n ≥ 2)', 'Alkene: CₙH₂ₙ (n ≥ 2)'),
            alt: q('Công thức chung của alkene.', 'General formula of alkenes.'),
            text: q('Hydrocarbon mạch hở, có 1 liên kết đôi C=C.', 'Open-chain hydrocarbons with one C=C double bond.')
          },
          {
            svg: figKpCard('#fef3c7', '#d97706', 'Cộng Br₂: mất màu', 'Add Br₂: decolorizes'),
            alt: q('Phản ứng cộng C₂H₄ + Br₂ → C₂H₄Br₂.', 'Addition C₂H₄ + Br₂ → C₂H₄Br₂.'),
            text: q('C₂H₄ + Br₂ → C₂H₄Br₂ (nhận biết alkene).', 'C₂H₄ + Br₂ → C₂H₄Br₂ (tests for alkenes).')
          },
          {
            svg: figKpCard('#ecfdf5', '#10b981', 'Trùng hợp → Nhựa PE', 'Polymerize → PE plastic'),
            alt: q('Phản ứng trùng hợp ethylene tạo polyethylene.', 'Polymerization of ethylene to polyethylene.'),
            text: q('nCH₂=CH₂ → (–CH₂–CH₂–)ₙ (nhựa PE khó phân huỷ).', 'nCH₂=CH₂ → (–CH₂–CH₂–)ₙ (slow-degrading PE).')
          },
          {
            svg: figKpCard('#fff7ed', '#ea580c', 'Cháy: CO₂ + H₂O', 'Burn: CO₂ + H₂O'),
            alt: q('Phản ứng cháy C₂H₄ + 3O₂ → 2CO₂ + 2H₂O.', 'Combustion C₂H₄ + 3O₂ → 2CO₂ + 2H₂O.'),
            text: q('C₂H₄ + 3O₂ → 2CO₂ + 2H₂O (t°, toả nhiệt).', 'C₂H₄ + 3O₂ → 2CO₂ + 2H₂O (exothermic).')
          }
        ],
        links: [
          {
            lesson: 'c9-organic-alkanes',
            note: q(
              'Khác với alkane (Bài 23) chỉ có liên kết đơn bền, alkene có thêm một liên kết đôi C=C nên làm mất màu nước bromine và tham gia trùng hợp.',
              'Unlike alkanes (Lesson 23) with only single bonds, alkenes have a C=C double bond that decolorizes bromine water and polymerizes.'
            )
          }
        ]
      },
      practice: {
        questions: [
          {
            id: 'c9al-p1',
            type: 'mcq',
            kind: 'find-error',
            prompt: q(
              'Hùng nói: "Liên kết đôi C=C có tới hai gạch nối nên chắc chắn bền gấp đôi liên kết đơn, vì vậy ethylene khó phản ứng hơn ethane." Hùng sai ở đâu?',
              'Hung says: "A C=C double bond has two dashes so it must be twice as unreactive, making ethylene less reactive than ethane." Where is Hung wrong?'
            ),
            options: [
              { text: q('Trong nối đôi có một liên kết kém bền, dễ đứt khi phản ứng', 'One bond in C=C is weaker and breaks easily in reactions'), correct: true, feedback: q('Chính xác! Chính liên kết kém bền đó khiến ethylene dễ dàng cộng bromine và trùng hợp.', 'Correct! That weaker bond lets ethylene readily undergo addition and polymerization.') },
              { text: q('Ethylene thực tế không hề có liên kết đôi mà chỉ có liên kết đơn', 'Ethylene actually has no double bond at all, only single bonds'), feedback: q('Ethylene có công thức CH₂=CH₂ với đúng 1 liên kết đôi C=C.', 'Ethylene (CH₂=CH₂) definitely has one C=C double bond.') },
              { text: q('Ethane mới là chất có liên kết đôi nên phản ứng mạnh hơn ethylene', 'Ethane is the one with a double bond and reacts faster than ethylene'), feedback: q('Ethane (CH₃–CH₃) là alkane chỉ có liên kết đơn.', 'Ethane (CH₃–CH₃) is an alkane with single bonds only.') },
              { text: q('Cả ethylene và ethane đều không bao giờ tham gia phản ứng hoá học', 'Neither ethylene nor ethane ever participates in chemical reactions'), feedback: q('Cả hai đều cháy được; riêng ethylene còn tham gia phản ứng cộng và trùng hợp.', 'Both burn, and ethylene also undergoes addition and polymerization.') }
            ],
            explain: q('Trong liên kết đôi C=C có một liên kết kém bền dễ bị phá vỡ, nên alkene hoạt động hoá học hơn alkane.', 'A C=C double bond contains one weaker bond that breaks readily, making alkenes more reactive than alkanes.')
          },
          {
            id: 'c9al-p2',
            type: 'mcq',
            kind: 'what-if',
            prompt: q('Có hai bình khí không màu mất nhãn: một bình đựng methane (CH₄), một bình đựng ethylene (C₂H₄). Nếu dẫn từng khí qua nước bromine, hiện tượng ra sao?', 'Two unlabeled flasks hold colorless methane (CH₄) and ethylene (C₂H₄). What happens when each is bubbled through bromine water?'),
            options: [
              { text: q('Ethylene làm mất màu nước bromine; methane không làm mất màu', 'Ethylene decolorizes bromine water; methane does not'), correct: true, feedback: q('Chuẩn xác! Đây là phản ứng hoá học đặc trưng giúp phân biệt alkene với alkane.', 'Spot on! This addition test cleanly distinguishes alkenes from alkanes.') },
              { text: q('Cả hai khí đều làm mất màu nước bromine ngay lập tức như nhau', 'Both gases decolorize bromine water immediately in the same way'), feedback: q('Methane là alkane chỉ có liên kết đơn nên không làm mất màu nước bromine.', 'Methane is an alkane with single bonds only, so it does not decolorize bromine water.') },
              { text: q('Methane làm mất màu nước bromine; ethylene giữ nguyên màu da cam', 'Methane decolorizes bromine water; ethylene keeps the orange color'), feedback: q('Ngược rồi: ethylene có nối đôi C=C mới cộng hợp với Br₂ làm mất màu.', 'Reversed: ethylene has the C=C double bond that adds Br₂.') },
              { text: q('Cả hai khí đều không có hiện tượng gì với nước bromine', 'Neither gas causes any visible change in bromine water'), feedback: q('Ethylene phản ứng C₂H₄ + Br₂ → C₂H₄Br₂ làm nước bromine mất màu.', 'Ethylene reacts (C₂H₄ + Br₂ → C₂H₄Br₂), turning bromine water colorless.') }
            ],
            explain: q('Ethylene cộng bromine (C₂H₄ + Br₂ → C₂H₄Br₂) làm mất màu nước bromine, còn methane không phản ứng.', 'Ethylene adds bromine (C₂H₄ + Br₂ → C₂H₄Br₂) to decolorize bromine water, whereas methane does not.')
          },
          {
            id: 'c9al-p3',
            type: 'mcq',
            kind: 'connect',
            figure: {
              svg: figConnectAlkane(),
              alt: q('So sánh Alkane Bài 23 (toàn liên kết đơn) với Alkene Bài 24 (có một liên kết đôi C=C).', 'Comparing Lesson 23 Alkanes (single bonds) with Lesson 24 Alkenes (one C=C double bond).')
            },
            prompt: q('Kết nối với Bài 23 (Alkane), vì sao công thức chung của alkene là CₙH₂ₙ (n ≥ 2) mà không phải CₙH₂ₙ₊₂ như alkane?', 'Connecting to Lesson 23 (Alkanes), why is the general formula of alkenes CₙH₂ₙ (n ≥ 2) instead of CₙH₂ₙ₊₂?'),
            options: [
              { text: q('Có 1 nối đôi C=C nên bớt đi 2 nguyên tử H và cần ít nhất 2 C', 'One C=C double bond removes 2 H atoms and needs at least 2 C'), correct: true, feedback: q('Tuyệt vời! Hình thành 1 liên kết đôi giữa 2 nguyên tử C giảm đi 2 liên kết với H, đồng thời cần tối thiểu 2 C.', 'Great! Forming one C=C double bond uses 2 valences (2 fewer H atoms) and requires at least 2 carbons.') },
              { text: q('Vì trong phân tử alkene luôn có thêm 2 nguyên tử oxygen ở đầu mạch', 'Because alkene molecules always have 2 oxygen atoms at the chain end'), feedback: q('Alkene là hydrocarbon nên chỉ chứa C và H, không chứa oxygen.', 'Alkenes are hydrocarbons containing only C and H.') },
              { text: q('Vì alkene chỉ tồn tại với duy nhất n = 1 giống như methane', 'Because alkenes exist only for n = 1 just like methane'), feedback: q('Phải có ít nhất 2 nguyên tử C mới tạo được liên kết đôi C=C, nên n ≥ 2.', 'At least 2 carbon atoms are needed to form C=C, so n ≥ 2.') },
              { text: q('Vì mỗi nguyên tử carbon trong alkene chỉ tạo tối đa 3 liên kết', 'Because each carbon atom in an alkene forms at most 3 bonds'), feedback: q('Mỗi nguyên tử carbon vẫn luôn có hoá trị IV (đủ 4 liên kết, tính nối đôi là 2).', 'Each carbon still has valence IV (4 bonds total, counting the double bond as 2).') }
            ],
            explain: q('Một liên kết đôi C=C cần ít nhất 2 nguyên tử C (n ≥ 2) và làm giảm 2 nguyên tử H so với alkane cùng số C.', 'A C=C double bond requires at least 2 carbons (n ≥ 2) and reduces H count by 2 compared to alkanes.')
          },
          {
            id: 'c9al-p4',
            type: 'numeric',
            kind: 'compute',
            prompt: q(
              'Ví dụ minh hoạ: Theo công thức chung CₙH₂ₙ của alkene, một phân tử alkene mạch hở có 4 nguyên tử carbon sẽ có bao nhiêu nguyên tử hydrogen?',
              'Example: Using the alkene formula CₙH₂ₙ, how many hydrogen atoms are in an open-chain alkene with 4 carbon atoms?'
            ),
            answer: 8,
            unit: q('nguyên tử H', 'H atoms'),
            wrongFeedback: q('Thay n = 4 vào 2n: 2 × 4 = 8 nguyên tử hydrogen (C₄H₈).', 'Substitute n = 4 into 2n: 2 × 4 = 8 hydrogen atoms (C₄H₈).'),
            explain: q('Với n = 4, số nguyên tử H của alkene CₙH₂ₙ là 2 × 4 = 8 (công thức C₄H₈).', 'For n = 4, hydrogen count is 2 × 4 = 8 (C₄H₈).')
          },
          {
            id: 'c9al-p5',
            type: 'numeric',
            kind: 'compute',
            prompt: q(
              'Ví dụ minh hoạ: Trong phản ứng đốt cháy ethylene C₂H₄ + 3O₂ → 2CO₂ + 2H₂O (t°), để đốt cháy hoàn toàn 5 mol C₂H₄ cần bao nhiêu mol khí O₂?',
              'Example: In C₂H₄ + 3O₂ → 2CO₂ + 2H₂O (heat), how many moles of O₂ are needed to burn 5 mol of C₂H₄ completely?'
            ),
            answer: 15,
            unit: q('mol', 'mol'),
            wrongFeedback: q('Theo phương trình, 1 mol C₂H₄ cần 3 mol O₂. Vậy 5 mol C₂H₄ cần 5 × 3 = 15 mol O₂.', 'By the equation, 1 mol C₂H₄ needs 3 mol O₂, so 5 mol needs 5 × 3 = 15 mol O₂.'),
            explain: q('Tỉ lệ mol O₂ : C₂H₄ = 3 : 1, nên 5 mol C₂H₄ cần 5 × 3 = 15 mol O₂.', 'The O₂ : C₂H₄ mole ratio is 3 : 1, so 5 mol C₂H₄ requires 5 × 3 = 15 mol O₂.')
          },
          {
            id: 'c9al-p6',
            type: 'mcq',
            kind: 'explain',
            prompt: q('Propylene (CH₃–CH=CH₂) có tham gia phản ứng cộng bromine và phản ứng trùng hợp tương tự ethylene không?', 'Does propylene (CH₃–CH=CH₂) undergo bromine addition and polymerization like ethylene?'),
            options: [
              { text: q('Có, vì propylene cũng có một liên kết đôi C=C', 'Yes, because propylene also has a C=C double bond'), correct: true, feedback: q('Đúng rồi! Mọi alkene có liên kết đôi C=C đều có tính chất hoá học tương tự ethylene.', 'Right! All alkenes share C=C double-bond reactions similar to ethylene.') },
              { text: q('Không, vì propylene có 3 nguyên tử carbon nên mất liên kết đôi', 'No, because having 3 carbons cancels out the double bond'), feedback: q('Propylene vẫn còn nguyên một nối đôi C=C trong phân tử CH₃–CH=CH₂.', 'Propylene still has a C=C double bond in CH₃–CH=CH₂.') },
              { text: q('Chỉ cháy được chứ không thể phản ứng với nước bromine', 'It only burns and cannot react with bromine water'), feedback: q('Liên kết đôi C=C trong propylene vẫn cộng Br₂ làm mất màu nước bromine.', 'The C=C bond in propylene still adds Br₂ and decolorizes bromine water.') },
              { text: q('Không, vì propylene là chất vô cơ không phải hydrocarbon', 'No, because propylene is inorganic rather than a hydrocarbon'), feedback: q('Propylene (C₃H₆) là hydrocarbon thuộc dãy alkene.', 'Propylene (C₃H₆) is an alkene hydrocarbon.') }
            ],
            explain: q('Propylene (CH₃–CH=CH₂) là alkene có nối đôi C=C nên có các phản ứng cháy, cộng và trùng hợp tương tự ethylene.', 'Propylene (CH₃–CH=CH₂) is an alkene with a C=C bond, so it burns, adds Br₂, and polymerizes like ethylene.')
          }
        ]
      },
      apply: {
        intro: q('Vận dụng kiến thức về ethylene và nhựa polyethylene (PE) vào thực tế đời sống và môi trường.', 'Apply knowledge of ethylene and polyethylene (PE) to daily life and environmental protection.'),
        questions: [
          {
            id: 'c9al-a1',
            type: 'mcq',
            kind: 'real-world',
            prompt: q('Nhựa PE (polyethylene) được tổng hợp từ phản ứng trùng hợp ethylene có ưu điểm gì và vì sao cần giảm thiểu thải túi PE ra môi trường?', 'What makes PE plastic from ethylene polymerization useful, and why must we reduce PE bag waste?'),
            options: [
              { text: q('Không độc, không tan nước, nhưng rất khó phân huỷ sinh học', 'Non-toxic and water-insoluble, yet very hard to biodegrade'), correct: true, feedback: q('Chính xác! SGK nêu nhựa PE tồn tại bền trong môi trường hàng trăm năm nên cần giảm thiểu rác thải PE.', 'Correct! PE persists in the environment for hundreds of years, so we must cut PE waste.') },
              { text: q('Tan nhanh trong nước mưa nên gây ô nhiễm nguồn nước ngọt ngay lập tức', 'Dissolves rapidly in rainwater, instantly polluting freshwater'), feedback: q('Nhựa PE không tan trong nước; vấn đề lớn là nó rất khó phân huỷ sinh học.', 'PE is insoluble in water; its environmental problem is very slow biodegradation.') },
              { text: q('Tự phân huỷ hết sau vài ngày ngoài trời nắng nên không cần tái chế', 'Decomposes completely in a few sunny days so recycling is unneeded'), feedback: q('Ngược lại, nhựa PE tồn tại bền trong môi trường hàng trăm năm.', 'On the contrary, PE plastic lasts for hundreds of years in nature.') },
              { text: q('Rất độc ngay khi chạm vào nên không thể dùng làm màng bọc hay chai lọ', 'Highly toxic to touch, so it cannot be used for wraps or bottles'), feedback: q('Nhựa PE không độc nên mới được dùng làm túi đựng, màng bọc, chai bình.', 'PE is non-toxic, which is why it is used for bags, wraps, and bottles.') }
            ],
            explain: q('Nhựa PE không tan trong nước, không độc nhưng rất khó phân huỷ sinh học (tồn tại hàng trăm năm), cần giảm thiểu rác thải nhựa.', 'PE is non-toxic and insoluble, yet persists for hundreds of years, so reducing plastic waste is vital.')
          },
          {
            id: 'c9al-a2',
            type: 'mcq',
            kind: 'real-world',
            prompt: q('Tại sao đặt vài quả chín (như chuối chín, táo chín) vào giỏ hoa quả xanh rồi đậy kín vừa phải sẽ giúp quả xanh chín đều và nhanh hơn?', 'Why does placing a few ripe fruits (like bananas or apples) with green fruit help the green fruit ripen faster?'),
            options: [
              { text: q('Quả chín sinh khí ethylene kích thích quá trình chín của quả xanh', 'Ripe fruit releases ethylene gas that speeds up ripening'), correct: true, feedback: q('Đúng chuẩn! Khí ethylene có tác dụng thúc đẩy quá trình chín tự nhiên của trái cây.', 'Spot on! Ethylene gas naturally accelerates fruit ripening.') },
              { text: q('Quả chín toả ra khí bromine làm mềm vỏ của các quả xanh xung quanh', 'Ripe fruit releases bromine gas that softens green peels'), feedback: q('Quả chín sinh ra khí ethylene, không phải khí bromine độc hại.', 'Ripe fruit emits ethylene, never toxic bromine.') },
              { text: q('Quả chín làm tăng nhiệt độ trong giỏ lên trên 100 °C để luộc quả', 'Ripe fruit heats the basket above 100 °C to cook the green fruit'), feedback: q('Quá trình chín diễn ra ở nhiệt độ thường nhờ tác dụng sinh học của khí ethylene.', 'Ripening happens at room temperature via ethylene signaling.') },
              { text: q('Quả chín hút hết khí oxygen để biến quả xanh thành nhựa PE', 'Ripe fruit absorbs oxygen to turn green fruit into PE plastic'), feedback: q('Ethylene kích thích chín tự nhiên, không biến trái cây thành nhựa.', 'Ethylene triggers natural ripening, not plastic formation.') }
            ],
            explain: q('Một số quả chín giải phóng khí ethylene, thúc đẩy quá trình chín của các quả xanh xung quanh.', 'Ripening fruits release ethylene gas, which promotes ripening in nearby unripe fruits.')
          },
          {
            id: 'c9al-a3',
            type: 'mcq',
            kind: 'real-world',
            prompt: q('Ngoài sản xuất nhựa PE và kích thích quả chín, ethylene còn là nguyên liệu công nghiệp để tổng hợp chất hữu cơ nào sau đây (học ở Chương VIII)?', 'Besides making PE plastic and ripening fruit, ethylene is an industrial feedstock for which organic compound (studied in Chapter VIII)?'),
            options: [
              { text: q('Ethylic alcohol (cồn) và acetic acid', 'Ethylic alcohol (ethanol) and acetic acid'), correct: true, feedback: q('Chính xác! SGK Hình 24.2 nêu ethylene dùng tổng hợp ethylic alcohol, acetic acid, nhựa PE, PVC và dung môi.', 'Correct! Ethylene is used to synthesize ethylic alcohol, acetic acid, PE, PVC, and solvents.') },
              { text: q('Đá vôi (CaCO₃) và quặng sắt hematite (Fe₂O₃)', 'Limestone (CaCO₃) and hematite iron ore (Fe₂O₃)'), feedback: q('Đá vôi và quặng sắt là khoáng vật vô cơ khai thác tự nhiên, không tổng hợp từ ethylene.', 'Limestone and hematite are mined inorganic minerals.') },
              { text: q('Kim loại nhôm (Al) và hợp kim thép không gỉ inox', 'Aluminium metal (Al) and stainless steel alloy'), feedback: q('Ethylene là hydrocarbon hữu cơ chỉ gồm C và H, không tạo được kim loại.', 'Ethylene contains only C and H and cannot form metals.') },
              { text: q('Khí oxygen (O₂) để nạp vào bình thở y tế', 'Oxygen gas (O₂) for medical breathing tanks'), feedback: q('Ethylene (C₂H₄) không chứa nguyên tố oxygen.', 'Ethylene (C₂H₄) contains no oxygen.') }
            ],
            explain: q('Trong công nghiệp hoá chất, ethylene là nguyên liệu tổng hợp ethylic alcohol, acetic acid, nhựa PE, PVC và dung môi.', 'Industrially, ethylene is a feedstock for ethylic alcohol, acetic acid, PE, PVC, and solvents.')
          },
          {
            id: 'c9al-a4',
            type: 'open',
            kind: 'explain',
            prompt: q('Nêu cách phân biệt hai khí không màu methane và ethylene bằng phương pháp hoá học, và đề xuất một việc làm giảm rác thải nhựa PE hằng ngày.', 'Explain how to chemically distinguish colorless methane and ethylene, and suggest one daily habit to reduce PE plastic waste.'),
            points: [
              q('Dẫn qua nước bromine: ethylene làm mất màu, methane không làm mất màu', 'Bubble through bromine water: ethylene decolorizes it; methane does not'),
              q('Giảm nhựa PE: mang túi vải tái sử dụng, hạn chế túi nilon dùng một lần', 'Cut PE waste: bring reusable cloth bags and avoid single-use plastic bags')
            ],
            model: q(
              'Dẫn từng khí qua ống nghiệm đựng nước bromine: khí làm mất màu nước bromine là ethylene (C₂H₄ + Br₂ → C₂H₄Br₂), khí không làm mất màu là methane. Hằng ngày em mang túi vải khi đi chợ và tái sử dụng hộp nhựa để giảm thải túi PE.',
              'Bubble each gas into bromine water: ethylene decolorizes it (C₂H₄ + Br₂ → C₂H₄Br₂), while methane does not. Daily, I can bring reusable cloth bags and reuse containers to cut PE waste.'
            ),
            explain: q('Dùng nước bromine nhận biết nối đôi C=C của ethylene và giảm sử dụng túi nhựa PE dùng một lần.', 'Bromine water detects ethylene\'s C=C bond, and reusable bags cut persistent PE waste.')
          }
        ],
        mission: q(
          'Kiểm tra các bao bì nhựa ở nhà có kí hiệu tái chế PE (LDPE/HDPE) và thử dùng túi vải thay túi nilon trong lần đi mua đồ tiếp theo.',
          'Check home packaging for PE recycling symbols (LDPE/HDPE) and bring a reusable cloth bag on your next shopping trip.'
        )
      },
      review: {
        cards: [
          { id: 'c9al-r1', front: q('Alkene là gì? Công thức chung của alkene?', 'What is an alkene? Give its general formula.'), back: q('Hydrocarbon mạch hở có một liên kết đôi C=C; công thức chung CₙH₂ₙ (n ≥ 2).', 'Open-chain hydrocarbons with one C=C double bond; general formula CₙH₂ₙ (n ≥ 2).') },
          { id: 'c9al-r2', front: q('Tính chất vật lí cơ bản của ethylene?', 'Key physical properties of ethylene?'), back: q('Chất khí không màu, không mùi, hầu như không tan trong nước (hoá lỏng -104 °C, hoá rắn -169 °C).', 'Colorless, odorless gas almost insoluble in water (liquefies -104 °C, solidifies -169 °C).') },
          { id: 'c9al-r3', front: q('Vì sao ethylene dễ tham gia phản ứng cộng?', 'Why does ethylene readily undergo addition?'), back: q('Vì trong liên kết đôi C=C có một liên kết kém bền, dễ bị phá vỡ khi phản ứng.', 'Because one bond in the C=C double bond is weaker and breaks easily.') },
          { id: 'c9al-r4', front: q('Viết phương trình cháy và phản ứng cộng bromine của ethylene.', 'Write the combustion and bromine addition equations of ethylene.'), back: q('C₂H₄ + 3O₂ → 2CO₂ + 2H₂O (t°); C₂H₄ + Br₂ → C₂H₄Br₂ (làm mất màu nước bromine).', 'C₂H₄ + 3O₂ → 2CO₂ + 2H₂O; C₂H₄ + Br₂ → C₂H₄Br₂ (decolorizes bromine water).') },
          { id: 'c9al-r5', front: q('Phản ứng trùng hợp ethylene tạo ra sản phẩm nào?', 'What does ethylene polymerization produce?'), back: q('nCH₂=CH₂ → (–CH₂–CH₂–)ₙ (t°, p, xúc tác) tạo nhựa polyethylene (PE).', 'nCH₂=CH₂ → (–CH₂–CH₂–)ₙ (heat, pressure, catalyst) forming polyethylene (PE).') },
          { id: 'c9al-r6', front: q('Kể 4 ứng dụng chính của ethylene trong SGK.', 'Name 4 main textbook applications of ethylene.'), back: q('Sản xuất nhựa PE và PVC, tổng hợp ethylic alcohol, tổng hợp acetic acid, kích thích quả mau chín, làm dung môi.', 'Making PE and PVC plastics, synthesizing ethanol and acetic acid, ripening fruit, making solvents.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
