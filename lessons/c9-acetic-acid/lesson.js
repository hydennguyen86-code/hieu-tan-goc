(function (root) {
  'use strict';
  var KL = root.KL, T = KL.svg.t;
  function q(vi, en) { return { vi: vi, en: en }; }
  function search(text) { return 'https://www.youtube.com/results?search_query=' + encodeURIComponent(text); }

  function figHook() {
    var inner = [
      '<rect x="14" y="14" width="156" height="184" rx="12" fill="#fef2f2" stroke="#dc2626" stroke-width="2"/>',
      T(92, 42, 'Acetic acid', 'Acetic acid', { size: 15, weight: 700, fill: '#991b1b' }),
      T(92, 102, 'CH₃–COOH', 'CH₃–COOH', { size: 16, weight: 700, fill: '#b91c1c' }),
      T(92, 162, 'Nhóm –COOH đặc trưng', 'Characteristic –COOH', { size: 15, fill: '#991b1b' }),

      '<rect x="190" y="14" width="156" height="184" rx="12" fill="#fef3c7" stroke="#d97706" stroke-width="2"/>',
      T(268, 42, 'Giấm ăn (2%–5%)', 'Vinegar (2%–5%)', { size: 15, weight: 700, fill: '#92400e' }),
      T(268, 102, 'Vị chua · Tẩy cặn', 'Sour · Descaling', { size: 15, weight: 700, fill: '#b45309' }),
      T(268, 162, 'Là một acid yếu', 'A weak acid', { size: 15, fill: '#78350f' })
    ];
    return '<svg viewBox="0 0 360 212" xmlns="http://www.w3.org/2000/svg">' + inner.join('') + '</svg>';
  }

  function figAcidProps() {
    var inner = [
      '<rect x="14" y="14" width="332" height="184" rx="12" fill="#fef2f2" stroke="#dc2626" stroke-width="2"/>',
      T(180, 40, 'Tính acid đầy đủ của CH₃COOH', 'Full acidic properties of CH₃COOH', { size: 15, weight: 700, fill: '#991b1b' }),
      '<rect x="28" y="66" width="144" height="48" rx="8" fill="#ffffff" stroke="#dc2626" stroke-width="2"/>',
      T(100, 90, 'Quỳ tím → đỏ', 'Litmus → red', { size: 15, weight: 700, fill: '#b91c1c' }),
      '<rect x="188" y="66" width="144" height="48" rx="8" fill="#ffffff" stroke="#2563eb" stroke-width="2"/>',
      T(260, 90, '+ Mg → H₂↑', '+ Mg → H₂↑', { size: 15, weight: 700, fill: '#1d4ed8' }),
      '<rect x="28" y="130" width="144" height="48" rx="8" fill="#ffffff" stroke="#0284c7" stroke-width="2"/>',
      T(100, 154, '+ CuO, NaOH → muối', '+ CuO, NaOH → salt', { size: 15, weight: 700, fill: '#0369a1' }),
      '<rect x="188" y="130" width="144" height="48" rx="8" fill="#ffffff" stroke="#16a34a" stroke-width="2"/>',
      T(260, 154, '+ CaCO₃ → CO₂↑', '+ CaCO₃ → CO₂↑', { size: 15, weight: 700, fill: '#15803d' })
    ];
    return '<svg viewBox="0 0 360 212" xmlns="http://www.w3.org/2000/svg">' + inner.join('') + '</svg>';
  }

  function figEster() {
    var inner = [
      '<rect x="14" y="14" width="332" height="184" rx="12" fill="#f3e8ff" stroke="#9333ea" stroke-width="2"/>',
      T(180, 42, 'Phản ứng ester hoá (H₂SO₄ đặc, t°)', 'Esterification (conc. H₂SO₄, heat)', { size: 15, weight: 700, fill: '#6b21a8' }),
      T(180, 96, 'CH₃COOH + C₂H₅OH ⇌', 'CH₃COOH + C₂H₅OH ⇌', { size: 16, weight: 700, fill: '#7e22ce' }),
      T(180, 134, 'CH₃COOC₂H₅ + H₂O', 'CH₃COOC₂H₅ + H₂O', { size: 16, weight: 700, fill: '#6b21a8' }),
      T(180, 174, 'Ethyl acetate (mùi thơm nhẹ)', 'Ethyl acetate (pleasant aroma)', { size: 15, fill: '#581c87' })
    ];
    return '<svg viewBox="0 0 360 212" xmlns="http://www.w3.org/2000/svg">' + inner.join('') + '</svg>';
  }

  function figVinegarMake() {
    var inner = [
      '<rect x="14" y="14" width="332" height="184" rx="12" fill="#ecfdf5" stroke="#10b981" stroke-width="2"/>',
      T(180, 42, 'Lên men giấm & Ứng dụng', 'Vinegar fermentation & Uses', { size: 15, weight: 700, fill: '#065f46' }),
      T(180, 96, 'C₂H₅OH + O₂ → CH₃COOH + H₂O', 'C₂H₅OH + O₂ → CH₃COOH + H₂O', { size: 15, weight: 700, fill: '#047857' }),
      T(180, 136, '(Xúc tác men giấm)', '(Vinegar bacteria)', { size: 15, fill: '#047857' }),
      T(180, 174, 'Giấm ăn, tơ, dược phẩm, dung môi', 'Vinegar, fibers, drugs, solvents', { size: 15, fill: '#065f46' })
    ];
    return '<svg viewBox="0 0 360 212" xmlns="http://www.w3.org/2000/svg">' + inner.join('') + '</svg>';
  }

  function figSummaryMap() {
    var inner = [
      '<rect x="86" y="12" width="188" height="50" rx="12" fill="#fef2f2" stroke="#dc2626" stroke-width="2.5"/>',
      T(180, 34, 'Acetic acid', 'Acetic acid', { size: 16, weight: 700, fill: '#991b1b' }),
      '<line x1="130" y1="62" x2="88" y2="110" stroke="#475569" stroke-width="2.5"/>',
      '<line x1="230" y1="62" x2="272" y2="110" stroke="#475569" stroke-width="2.5"/>',
      '<rect x="14" y="112" width="148" height="86" rx="10" fill="#fef3c7" stroke="#d97706" stroke-width="2"/>',
      T(88, 142, 'Nhóm –COOH', '–COOH group', { size: 15, weight: 700, fill: '#92400e' }),
      T(88, 174, 'Tính acid đầy đủ', 'Full acid properties', { size: 15, fill: '#78350f' }),
      '<rect x="198" y="112" width="148" height="86" rx="10" fill="#f3e8ff" stroke="#9333ea" stroke-width="2"/>',
      T(272, 142, 'Ester & Giấm', 'Ester & Vinegar', { size: 15, weight: 700, fill: '#6b21a8' }),
      T(272, 174, 'C₂H₅OH → giấm, ester', 'From ethanol', { size: 15, fill: '#7e22ce' })
    ];
    return '<svg viewBox="0 0 360 212" xmlns="http://www.w3.org/2000/svg">' + inner.join('') + '</svg>';
  }

  function figKpCard(bg, st, vi, en) {
    return '<svg viewBox="0 0 320 140" xmlns="http://www.w3.org/2000/svg">' +
      '<rect x="12" y="12" width="296" height="116" rx="14" fill="' + bg + '" stroke="' + st + '" stroke-width="2.5"/>' +
      T(160, 62, vi, en, { size: 17, weight: 700, fill: '#0f172a' }) +
      '</svg>';
  }

  function figConnectEthanol() {
    var inner = [
      '<rect x="14" y="16" width="148" height="162" rx="12" fill="#eff6ff" stroke="#2563eb" stroke-width="2"/>',
      T(88, 48, 'Alcohol (Bài 26)', 'Ethanol (L26)', { size: 15, weight: 700, fill: '#1e40af' }),
      T(88, 112, 'C₂H₅OH + O₂', 'C₂H₅OH + O₂', { size: 15, fill: '#1d4ed8' }),
      '<line x1="166" y1="97" x2="192" y2="97" stroke="#334155" stroke-width="3"/>',
      '<polygon points="195,97 185,91 185,103" fill="#334155"/>',
      '<rect x="198" y="16" width="148" height="162" rx="12" fill="#fef2f2" stroke="#dc2626" stroke-width="2"/>',
      T(272, 48, 'Acetic acid (B27)', 'Acetic acid (L27)', { size: 15, weight: 700, fill: '#991b1b' }),
      T(272, 112, 'Lên men giấm / Ester', 'Vinegar / Ester', { size: 15, fill: '#b91c1c' })
    ];
    return '<svg viewBox="0 0 360 194" xmlns="http://www.w3.org/2000/svg">' + inner.join('') + '</svg>';
  }

  KL.registerLesson({
    id: 'c9-acetic-acid',
    version: 1,
    minutes: 30,
    summary: q(
      'Vì sao giấm ăn làm sạch được cặn trắng trong ấm đun nước và khi trộn với cồn lại tạo mùi thơm trái cây?',
      'Why does vinegar clear white scale in kettles and create fruity aromas when heated with ethanol?'
    ),
    terms: [
      { vi: 'acetic acid', en: 'acetic acid' },
      { vi: 'nhóm –COOH', en: 'carboxyl group (–COOH)' },
      { vi: 'giấm ăn', en: 'vinegar' },
      { vi: 'phản ứng ester hoá', en: 'esterification' },
      { vi: 'ethyl acetate', en: 'ethyl acetate' }
    ],
    videos: [
      { kind: 'video', lang: 'vi', source: 'VietJack Tiểu học & THCS', verified: '2026-12-17', title: { vi: 'Acetic acid', en: 'Acetic acid' }, url: 'https://www.youtube.com/watch?v=bBNUVqXdI90' },
      { kind: 'video', lang: 'vi', source: 'Học trực tuyến OLM', verified: '2026-12-17', title: { vi: 'Tính chất acetic acid', en: 'Properties of acetic acid' }, url: 'https://www.youtube.com/watch?v=e5u0jZLEIl0' },
      { kind: 'video', lang: 'vi', source: 'Tuyensinh247 - Học trực tuyến', verified: '2026-12-17', title: { vi: 'Giấm ăn, ester hoá', en: 'Vinegar and esterification' }, url: 'https://www.youtube.com/watch?v=JFyNDIQ9c6A' },
      { kind: 'search', lang: 'en', source: 'YouTube', title: q('Tính chất của acetic acid (tiếng Anh)', 'Properties of ethanoic acetic acid (English)'), url: search('ethanoic acetic acid reactions carbonate esterification chemistry') },
      { kind: 'search', lang: 'en', source: 'YouTube', title: q('Phản ứng ester hoá tạo mùi thơm (tiếng Anh)', 'Esterification ethyl acetate chemistry (English)'), url: search('esterification acetic acid ethanol ethyl acetate lab') }
    ],
    steps: {
      hook: {
        scenario: q(
          'Giấm ăn trong bếp có vị chua dịu, làm đỏ quỳ tím và tẩy sạch cặn đá vôi dưới đáy ấm đun nước. Thành phần tạo vị chua đó chính là acetic acid (nồng độ 2%–5%).',
          'Kitchen vinegar tastes pleasantly sour, turns litmus red, and dissolves kettle scale—all thanks to 2%–5% acetic acid.'
        ),
        figure: {
          svg: figHook(),
          alt: q('Acetic acid (CH₃–COOH) có nhóm –COOH đặc trưng; giấm ăn chứa 2%–5% acetic acid, là một acid yếu.', 'Acetic acid (CH₃–COOH) has a –COOH group; vinegar contains 2%–5% acetic acid, a weak acid.')
        },
        prompt: q('Nhóm nguyên tử nào gây nên tính acid đặc trưng của acetic acid (CH₃–COOH)?', 'Which group gives acetic acid (CH₃–COOH) its characteristic acidic properties?'),
        options: [
          { text: q('Nhóm –COOH', 'The –COOH group') },
          { text: q('Nhóm –CH₃', 'The –CH₃ group') },
          { text: q('Liên kết đôi C=C', 'A C=C double bond') }
        ],
        answer: 0,
        reveal: q(
          'Đúng rồi! Nhóm –COOH (gồm nhóm –OH liên kết với C=O) là nhóm nguyên tử gây nên tính chất đặc trưng của acetic acid.',
          'Right! The –COOH group (an –OH bonded to C=O) gives acetic acid its characteristic properties.'
        )
      },
      explore: {
        intro: q(
          'Chọn từng chất thử tác dụng với dung dịch acetic acid (giấm) để quan sát hiện tượng và phương trình hoá học theo SGK.',
          'Select each reagent to test with acetic acid (vinegar) and observe the reaction and textbook equation.'
        ),
        widget: 'c9-acetic-acid/vinegar-lab',
        tasks: [
          { id: 'c9aa-t1', auto: true, text: q('Thử ít nhất một chất tác dụng với acetic acid để xem hiện tượng.', 'Test at least one reagent with acetic acid to see the observation.') },
          { id: 'c9aa-t2', auto: true, text: q('Khám phá ít nhất 3 chất thử khác nhau (quỳ tím, Mg, CuO, NaOH, CaCO₃).', 'Explore at least 3 reagents (litmus, Mg, CuO, NaOH, CaCO₃).') }
        ]
      },
      why: {
        blocks: [
          {
            type: 'chain',
            title: q('Tính acid, phản ứng ester hoá và lên men giấm', 'Acidic properties, esterification, and vinegar fermentation'),
            items: [
              {
                svg: figAcidProps(),
                alt: q('Acetic acid làm đỏ quỳ tím, tác dụng Mg tạo H₂, tác dụng CuO và NaOH tạo muối và nước, tác dụng CaCO₃ tạo CO₂.', 'Acetic acid turns litmus red and reacts with Mg, CuO, NaOH, and CaCO₃.'),
                text: q('Acetic acid là acid yếu có đầy đủ tính acid: làm đỏ quỳ tím, tác dụng kim loại, oxide kim loại, base, muối carbonate.', 'Acetic acid is a weak acid showing full acid properties with litmus, metals, metal oxides, bases, and carbonates.')
              },
              {
                svg: figEster(),
                alt: q('Phản ứng ester hoá: CH₃COOH + C₂H₅OH ⇌ CH₃COOC₂H₅ + H₂O (H₂SO₄ đặc, t°) tạo ethyl acetate mùi thơm.', 'Esterification forms fragrant ethyl acetate and water with conc. H₂SO₄ and heat.'),
                text: q('Đun nóng với ethylic alcohol (xúc tác H₂SO₄ đặc) tạo ester ethyl acetate có mùi thơm nhẹ và nước.', 'Heated with ethanol (conc. H₂SO₄ catalyst), it forms fragrant ethyl acetate ester and water.')
              },
              {
                svg: figVinegarMake(),
                alt: q('Lên men giấm: C₂H₅OH + O₂ → CH₃COOH + H₂O; ứng dụng làm giấm ăn, tơ, dược phẩm, chất kết dính, dung môi.', 'Vinegar fermentation: C₂H₅OH + O₂ → CH₃COOH + H₂O; used in food, fibers, drugs, adhesives.'),
                text: q('Giấm ăn điều chế bằng lên men ethylic alcohol loãng; acetic acid còn làm nguyên liệu công nghiệp.', 'Vinegar is made by fermenting dilute ethanol; acetic acid is also a major industrial raw material.')
              }
            ]
          },
          {
            type: 'text',
            text: q(
              'Acetic acid (C₂H₄O₂) lỏng không màu, vị chua, sôi 118 °C, D = 1,045 g/mL (25 °C), tan vô hạn trong nước; cháy trong oxygen tạo CO₂ và H₂O.',
              'Acetic acid (C₂H₄O₂) is a sour, colorless liquid (b.p. 118 °C, D = 1.045 g/mL at 25 °C), miscible in water, burning to CO₂ and H₂O.'
            )
          },
          {
            type: 'callout',
            kind: 'warning',
            text: q(
              'Phản ứng ester hoá dùng acetic acid đặc và H₂SO₄ đặc dễ gây bỏng nặng; tuyệt đối không tự làm ở nhà mà chỉ thực hiện trong phòng thí nghiệm cùng giáo viên.',
              'Esterification uses concentrated acetic acid and H₂SO₄ that cause severe burns; never attempt at home—only in a supervised school lab.'
            )
          },
          {
            type: 'check',
            question: {
              id: 'c9aa-c1',
              type: 'mcq',
              prompt: q('Theo SGK, chất nào sau đây có nhóm –COOH nên mang tính chất hoá học đặc trưng giống acetic acid?', 'According to the textbook, which compound has a –COOH group and shares acetic acid\'s characteristic properties?'),
              options: [
                { text: q('HCOOH', 'HCOOH'), correct: true, feedback: q('Chính xác! HCOOH chứa nhóm –COOH giống CH₃COOH nên có tính chất hoá học tương tự.', 'Correct! HCOOH contains the –COOH group just like CH₃COOH.') },
                { text: q('CH₃OH', 'CH₃OH'), feedback: q('CH₃OH chỉ có nhóm –OH (nhóm alcohol), không có nhóm –COOH.', 'CH₃OH has only an –OH alcohol group, not –COOH.') },
                { text: q('CH₃CHO', 'CH₃CHO'), feedback: q('CH₃CHO không có nhóm –COOH.', 'CH₃CHO lacks the –COOH group.') },
                { text: q('CH₃COOC₂H₅', 'CH₃COOC₂H₅'), feedback: q('CH₃COOC₂H₅ là ester ethyl acetate, không còn nhóm –COOH.', 'CH₃COOC₂H₅ is the ester ethyl acetate, without –COOH.') }
              ],
              explain: q('Nhóm –COOH quyết định tính chất đặc trưng của acetic acid, nên HCOOH có tính chất hoá học tương tự.', 'The –COOH group defines acetic acid\'s reactivity, so HCOOH behaves similarly.')
            }
          }
        ]
      },
      summary: {
        figure: {
          svg: figSummaryMap(),
          alt: q('Sơ đồ tổng kết nhóm –COOH, tính acid đầy đủ, phản ứng ester hoá và lên men giấm từ ethylic alcohol.', 'Concept map of –COOH group, acid properties, esterification, and vinegar fermentation.'),
          caption: q('Cấu tạo nhóm –COOH, tính acid, phản ứng ester hoá và điều chế giấm.', 'The –COOH group, acidity, esterification, and vinegar making.')
        },
        keyPoints: [
          {
            svg: figKpCard('#fef2f2', '#dc2626', 'CTCT: CH₃–COOH', 'Formula: CH₃–COOH'),
            alt: q('Công thức cấu tạo và tính chất vật lí acetic acid.', 'Formula and physical properties of acetic acid.'),
            text: q('Lỏng không màu, vị chua, sôi 118 °C; giấm 2%–5%.', 'Sour colorless liquid, b.p. 118 °C; vinegar 2%–5%.')
          },
          {
            svg: figKpCard('#fef3c7', '#d97706', 'Tính acid đầy đủ', 'Full acid properties'),
            alt: q('Tác dụng quỳ tím, Mg, CuO, NaOH, CaCO₃.', 'Reacts with litmus, Mg, CuO, NaOH, CaCO₃.'),
            text: q('Đỏ quỳ tím; tác dụng Mg, CuO, NaOH, CaCO₃.', 'Reddens litmus; reacts with Mg, CuO, NaOH, CaCO₃.')
          },
          {
            svg: figKpCard('#f3e8ff', '#9333ea', 'Ester hoá → mùi thơm', 'Esterification → aroma'),
            alt: q('Tác dụng với C₂H₅OH tạo ethyl acetate.', 'Reacts with C₂H₅OH to form ethyl acetate.'),
            text: q('CH₃COOH + C₂H₅OH ⇌ CH₃COOC₂H₅ + H₂O.', 'CH₃COOH + C₂H₅OH ⇌ CH₃COOC₂H₅ + H₂O.')
          },
          {
            svg: figKpCard('#ecfdf5', '#10b981', 'Lên men giấm từ cồn', 'Ferment ethanol → vinegar'),
            alt: q('Lên men giấm C₂H₅OH + O₂ → CH₃COOH + H₂O.', 'Vinegar fermentation from dilute ethanol.'),
            text: q('C₂H₅OH + O₂ → CH₃COOH + H₂O (men giấm).', 'C₂H₅OH + O₂ → CH₃COOH + H₂O (vinegar bacteria).')
          }
        ],
        links: [
          {
            lesson: 'c9-ethanol',
            note: q(
              'Ethylic alcohol loãng (Bài 26) lên men giấm tạo ra acetic acid, và hai chất này đun nóng cùng H₂SO₄ đặc tạo ester ethyl acetate thơm nhẹ.',
              'Dilute ethylic alcohol (Lesson 26) ferments into acetic acid, and both react with conc. H₂SO₄ to form fragrant ethyl acetate.'
            )
          }
        ]
      },
      practice: {
        questions: [
          {
            id: 'c9aa-p1',
            type: 'mcq',
            kind: 'find-error',
            prompt: q(
              'Khoa nói: "Giấm ăn dùng nấu canh chua nên không phải là acid; đã là acid thì chất nào cũng mạnh và ăn mòn dữ dội như HCl." Khoa sai ở đâu?',
              'Khoa says: "Vinegar is used in soup so it cannot be an acid; every acid is strong and corrosive like HCl." Where is Khoa wrong?'
            ),
            options: [
              { text: q('Giấm chứa 2%–5% acetic acid — một acid yếu vẫn có đủ tính acid', 'Vinegar has 2%–5% acetic acid—a weak acid with full acid properties'), correct: true, feedback: q('Chính xác! Acid có acid mạnh và acid yếu; giấm ăn chứa acetic acid loãng (2%–5%) nên an toàn làm gia vị.', 'Correct! Acids can be strong or weak; dilute 2%–5% acetic acid in vinegar is safe for food.') },
              { text: q('Giấm ăn là dung dịch base mạnh giống như NaOH nên mới có vị chua', 'Vinegar is a strong base like NaOH, which makes it sour'), feedback: q('Vị chua và làm đỏ quỳ tím là đặc trưng của acid, không phải base.', 'Sour taste and reddening litmus are acid properties, not base properties.') },
              { text: q('Acetic acid mạnh hơn HCl nhưng bị nước lọc làm mất hoàn toàn tính acid', 'Acetic acid is stronger than HCl but water cancels its acidity'), feedback: q('Acetic acid là acid yếu và vẫn giữ tính acid khi hoà tan trong nước.', 'Acetic acid is a weak acid and remains acidic in water.') },
              { text: q('Giấm ăn chỉ là nước muối ăn pha màu vàng, không chứa chất hữu cơ', 'Vinegar is just yellow saltwater with no organic compounds'), feedback: q('Giấm ăn là dung dịch acetic acid (CH₃COOH) nồng độ thường 2%–5%.', 'Vinegar is a 2%–5% aqueous solution of acetic acid (CH₃COOH).') }
            ],
            explain: q('Acetic acid là acid yếu có đầy đủ tính acid; giấm ăn chứa 2%–5% acetic acid nên dùng an toàn trong thực phẩm.', 'Acetic acid is a weak acid with full acidic properties; vinegar\'s 2%–5% concentration is food-safe.')
          },
          {
            id: 'c9aa-p2',
            type: 'mcq',
            kind: 'what-if',
            prompt: q('Khi nhỏ dung dịch acetic acid 10% vào ống nghiệm chứa bột CuO màu đen rồi đun nhẹ, hiện tượng nào xảy ra?', 'When 10% acetic acid is added to black CuO powder and gently warmed, what happens?'),
            options: [
              { text: q('Bột CuO đen tan dần, dung dịch chuyển sang màu xanh lam', 'Black CuO dissolves and the solution turns blue'), correct: true, feedback: q('Chuẩn xác! 2CH₃COOH + CuO → (CH₃COO)₂Cu + H₂O tạo dung dịch muối đồng màu xanh lam.', 'Spot on! 2CH₃COOH + CuO → (CH₃COO)₂Cu + H₂O forms a blue copper salt solution.') },
              { text: q('Có khí hydrogen bay lên mãnh liệt còn bột CuO không đổi', 'Hydrogen gas bubbles vigorously while CuO stays unchanged'), feedback: q('Oxide kim loại tác dụng acid tạo muối và nước, không giải phóng khí H₂.', 'Metal oxides react with acids to form salt and water, not H₂ gas.') },
              { text: q('Không có phản ứng nào vì acetic acid không tác dụng với oxide kim loại', 'No reaction because acetic acid ignores metal oxides'), feedback: q('Acetic acid có đầy đủ tính acid nên tác dụng tốt với oxide kim loại như CuO.', 'Acetic acid reacts readily with metal oxides like CuO.') },
              { text: q('Bột CuO biến thành kim loại vàng sáng lấp lánh dưới đáy ống', 'CuO turns into shiny gold metal at the bottom'), feedback: q('Sản phẩm là muối đồng (CH₃COO)₂Cu tan tạo màu xanh lam và nước.', 'The product is soluble blue (CH₃COO)₂Cu and water.') }
            ],
            explain: q('2CH₃COOH + CuO → (CH₃COO)₂Cu + H₂O: bột đen CuO tan tạo dung dịch muối đồng màu xanh lam.', '2CH₃COOH + CuO → (CH₃COO)₂Cu + H₂O: black CuO dissolves into a blue solution.')
          },
          {
            id: 'c9aa-p3',
            type: 'mcq',
            kind: 'connect',
            figure: {
              svg: figConnectEthanol(),
              alt: q('Liên hệ Bài 26 (Ethylic alcohol) với Bài 27 (lên men giấm và phản ứng ester hoá tạo ethyl acetate).', 'Linking Lesson 26 (Ethanol) with Lesson 27 (vinegar fermentation and esterification).')
            },
            prompt: q('Kết nối với Bài 26 (Ethylic alcohol), vì sao rượu có độ cồn thấp (rượu vang, rượu mơ) khi để mở nắp tiếp xúc không khí lâu ngày lại có vị chua?', 'Connecting to Lesson 26 (Ethanol), why does low-degree wine left open to air turn sour over time?'),
            options: [
              { text: q('Ethylic alcohol bị lên men giấm với O₂ tạo acetic acid', 'Ethanol ferments with O₂ into acetic acid'), correct: true, feedback: q('Đúng rồi! C₂H₅OH + O₂ → CH₃COOH + H₂O (men giấm) tạo ra acetic acid có vị chua.', 'Right! C₂H₅OH + O₂ → CH₃COOH + H₂O (vinegar bacteria) produces sour acetic acid.') },
              { text: q('Ethylic alcohol tự phản ứng với khí nitrogen tạo thành muối ăn', 'Ethanol reacts with nitrogen gas to make table salt'), feedback: q('Vị chua là do acetic acid sinh ra từ quá trình lên men giấm với oxygen.', 'The sour taste comes from acetic acid formed via fermentation with oxygen.') },
              { text: q('Khí CO₂ trong không khí biến rượu thành nhựa polyethylene', 'Airborne CO₂ turns wine into polyethylene plastic'), feedback: q('Không có phản ứng tạo nhựa; đó là phản ứng lên men giấm.', 'No plastic forms; it is vinegar fermentation.') },
              { text: q('Nước trong chai rượu bay hơi hết chỉ còn lại khí methane', 'Water evaporates leaving behind methane gas'), feedback: q('Methane là khí không mùi không vị chua; vị chua là của acetic acid.', 'Methane is not sour; acetic acid causes the sour taste.') }
            ],
            explain: q('Nhờ men giấm và oxygen không khí, ethylic alcohol loãng chuyển hoá thành acetic acid (C₂H₅OH + O₂ → CH₃COOH + H₂O) có vị chua.', 'Vinegar bacteria oxidize dilute ethanol with air O₂ into sour acetic acid.')
          },
          {
            id: 'c9aa-p4',
            type: 'mcq',
            kind: 'explain',
            prompt: q('Dấu hiệu nào trong thí nghiệm ester hoá (đun nóng CH₃COOH + C₂H₅OH có H₂SO₄ đặc rồi đổ vào nước muối bão hoà) khẳng định có ester tạo thành?', 'In the esterification experiment (heating CH₃COOH + C₂H₅OH with conc. H₂SO₄, then pouring into brine), what proves an ester formed?'),
            options: [
              { text: q('Xuất hiện lớp chất lỏng không màu nổi phía trên, có mùi thơm nhẹ', 'A colorless liquid layer floats on top with a pleasant aroma'), correct: true, feedback: q('Chính xác! Đó là ethyl acetate (CH₃COOC₂H₅) nhẹ hơn, ít tan trong nước muối và có mùi thơm nhẹ.', 'Correct! That floating fragrant layer is ethyl acetate (CH₃COOC₂H₅).') },
              { text: q('Xuất hiện chất rắn màu đen không tan chìm xuống đáy ống nghiệm', 'A black insoluble solid sinks to the bottom'), feedback: q('Ethyl acetate là chất lỏng không màu, nổi lên phía trên dung dịch nước muối bão hoà.', 'Ethyl acetate is a colorless liquid that floats above saturated brine.') },
              { text: q('Hỗn hợp bốc cháy dữ dội ngay khi đổ vào dung dịch nước muối', 'The mixture bursts into flames when poured into brine'), feedback: q('Hỗn hợp được làm nguội rồi mới đổ sang nước muối để tách lớp ester nổi lên.', 'The cooled mixture separates cleanly into a floating ester layer on brine.') },
              { text: q('Dung dịch chuyển sang màu tím đậm và có mùi hắc như lưu huỳnh', 'The solution turns deep purple with a sulfur smell'), feedback: q('Ethyl acetate không màu và có mùi thơm nhẹ dễ chịu.', 'Ethyl acetate is colorless with a mild pleasant aroma.') }
            ],
            explain: q('Ester ethyl acetate (CH₃COOC₂H₅) ít tan và nhẹ hơn dung dịch muối ăn bão hoà nên nổi thành lớp chất lỏng không màu, có mùi thơm nhẹ.', 'Ethyl acetate floats on saturated brine as a colorless layer with a pleasant fruity scent.')
          },
          {
            id: 'c9aa-p5',
            type: 'numeric',
            kind: 'compute',
            prompt: q(
              'Ví dụ minh hoạ: Trong phản ứng 2CH₃COOH + CaCO₃ → (CH₃COO)₂Ca + CO₂ + H₂O, để hoà tan hết 3 mol CaCO₃ cần tối thiểu bao nhiêu mol CH₃COOH?',
              'Example: In 2CH₃COOH + CaCO₃ → (CH₃COO)₂Ca + CO₂ + H₂O, what is the minimum moles of CH₃COOH needed to dissolve 3 mol of CaCO₃?'
            ),
            answer: 6,
            unit: q('mol', 'mol'),
            wrongFeedback: q('Theo phương trình, 1 mol CaCO₃ cần 2 mol CH₃COOH. Vậy 3 mol CaCO₃ cần 3 × 2 = 6 mol CH₃COOH.', 'By the equation, 1 mol CaCO₃ needs 2 mol CH₃COOH, so 3 mol needs 3 × 2 = 6 mol.'),
            explain: q('Tỉ lệ mol CH₃COOH : CaCO₃ = 2 : 1, nên 3 mol CaCO₃ cần 3 × 2 = 6 mol CH₃COOH.', 'The CH₃COOH : CaCO₃ ratio is 2 : 1, so 3 mol CaCO₃ requires 6 mol CH₃COOH.')
          },
          {
            id: 'c9aa-p6',
            type: 'mcq',
            kind: 'explain',
            prompt: q('Theo SGK, acetic acid KHÔNG tác dụng với chất nào trong nhóm Zn, KOH, ZnO, Cu?', 'According to the textbook, acetic acid does NOT react with which substance among Zn, KOH, ZnO, and Cu?'),
            options: [
              { text: q('Cu (đồng)', 'Cu (copper)'), correct: true, feedback: q('Chuẩn xác! Cu đứng sau H trong dãy hoạt động hoá học nên không tác dụng với dung dịch acetic acid.', 'Spot on! Copper sits below H in the activity series and does not react with acetic acid.') },
              { text: q('Zn (kẽm)', 'Zn (zinc)'), feedback: q('Zn đứng trước H nên tác dụng với CH₃COOH giải phóng khí H₂.', 'Zinc is above H and reacts with CH₃COOH to release H₂.') },
              { text: q('KOH (base)', 'KOH (base)'), feedback: q('Acetic acid trung hoà base KOH tạo muối CH₃COOK và nước.', 'Acetic acid neutralizes KOH to form CH₃COOK and water.') },
              { text: q('ZnO (oxide kim loại)', 'ZnO (metal oxide)'), feedback: q('Acetic acid tác dụng với oxide kim loại ZnO tạo muối và nước.', 'Acetic acid reacts with ZnO to form salt and water.') }
            ],
            explain: q('Acetic acid tác dụng với kim loại đứng trước H (như Mg, Zn), base (KOH), oxide kim loại (ZnO), không tác dụng với Cu.', 'Acetic acid reacts with metals above H (Mg, Zn), bases (KOH), and metal oxides (ZnO), not Cu.')
          }
        ]
      },
      apply: {
        intro: q('Vận dụng tính chất của acetic acid, giấm ăn và ester vào đời sống hằng ngày.', 'Apply acetic acid, vinegar, and ester chemistry to everyday situations.'),
        questions: [
          {
            id: 'c9aa-a1',
            type: 'mcq',
            kind: 'real-world',
            prompt: q('Ấm đun nước dùng lâu ngày hay có lớp cặn trắng (chứa CaCO₃) bám dưới đáy. Vì sao đun hoặc ngâm ấm với giấm ăn lại tẩy sạch được lớp cặn này?', 'Kettles build up white scale (containing CaCO₃) over time. Why does soaking or warming with vinegar remove this scale?'),
            options: [
              { text: q('Acetic acid phản ứng với CaCO₃ tạo muối tan, khí CO₂ và H₂O', 'Acetic acid reacts with CaCO₃ to form soluble salt, CO₂, and H₂O'), correct: true, feedback: q('Chính xác! 2CH₃COOH + CaCO₃ → (CH₃COO)₂Ca + CO₂↑ + H₂O biến cặn rắn không tan thành muối tan dễ rửa trôi.', 'Correct! 2CH₃COOH + CaCO₃ → (CH₃COO)₂Ca + CO₂↑ + H₂O turns insoluble scale into soluble salt.') },
              { text: q('Giấm ăn làm nóng chảy CaCO₃ ở nhiệt độ phòng thành chất lỏng', 'Vinegar melts solid CaCO₃ into liquid at room temperature'), feedback: q('CaCO₃ không nóng chảy ở nhiệt độ phòng; nó bị hoà tan nhờ phản ứng hoá học với acetic acid.', 'CaCO₃ does not melt at room temperature; it dissolves chemically with acetic acid.') },
              { text: q('Giấm ăn phủ thêm một lớp sơn trắng lên trên lớp cặn để che đi', 'Vinegar paints a white coating over the scale to hide it'), feedback: q('Giấm ăn hoà tan hoàn toàn lớp cặn CaCO₃, không phải che phủ.', 'Vinegar chemically dissolves the CaCO₃ scale.') },
              { text: q('Giấm ăn hút hết nước trong ấm làm lớp cặn tự bốc hơi', 'Vinegar absorbs water so the solid scale evaporates'), feedback: q('CaCO₃ là chất rắn không tự bay hơi; phản ứng hoá học mới phá tan lớp cặn.', 'CaCO₃ does not evaporate; a chemical reaction dissolves it.') }
            ],
            explain: q('Acetic acid trong giấm ăn tác dụng với cặn CaCO₃ tạo muối (CH₃COO)₂Ca tan trong nước, khí CO₂ và H₂O.', 'Acetic acid in vinegar converts insoluble CaCO₃ scale into soluble (CH₃COO)₂Ca, CO₂, and H₂O.')
          },
          {
            id: 'c9aa-a2',
            type: 'mcq',
            kind: 'real-world',
            prompt: q('Nhiều loài hoa và trái cây chín (như lê, chuối, táo, dứa) có mùi thơm dễ chịu đặc trưng. Nhóm hợp chất hữu cơ nào góp phần tạo nên mùi thơm đó?', 'Many flowers and ripe fruits (pears, bananas, apples, pineapples) have pleasant aromas. Which class of organic compounds creates these scents?'),
            options: [
              { text: q('Các hợp chất ester dễ bay hơi', 'Volatile ester compounds'), correct: true, feedback: q('Đúng chuẩn! SGK nêu các ester thường có mùi thơm dễ chịu nên được dùng làm hương liệu thực phẩm, mĩ phẩm.', 'Spot on! Volatile esters create floral and fruity aromas used in food and cosmetics.') },
              { text: q('Các muối carbonate rắn như đá vôi CaCO₃', 'Solid carbonate salts like limestone CaCO₃'), feedback: q('Đá vôi là chất rắn vô cơ không mùi.', 'Limestone is an odorless inorganic solid.') },
              { text: q('Khí carbon dioxide và khí nitrogen', 'Carbon dioxide and nitrogen gases'), feedback: q('CO₂ và N₂ đều là khí không mùi.', 'Both CO₂ and N₂ are odorless gases.') },
              { text: q('Hợp kim thép và nhựa đường đen', 'Steel alloys and black bitumen'), feedback: q('Mùi thơm trái cây đến từ các hợp chất ester hữu cơ dễ bay hơi.', 'Fruity aromas come from volatile organic esters.') }
            ],
            explain: q('Nhiều hợp chất ester dễ bay hơi tạo mùi thơm đặc trưng của hoa và trái cây, ứng dụng làm hương liệu trong mĩ phẩm và thực phẩm.', 'Volatile esters give flowers and fruits their scents and are used as flavorings and fragrances.')
          },
          {
            id: 'c9aa-a3',
            type: 'mcq',
            kind: 'real-world',
            prompt: q('Ngoài sản xuất giấm ăn trong công nghiệp thực phẩm, acetic acid còn là nguyên liệu đầu để sản xuất nhóm sản phẩm nào sau đây theo SGK?', 'Besides food vinegar, acetic acid is a starting material for which industrial products in the textbook?'),
            options: [
              { text: q('Dược phẩm, phẩm nhuộm, tơ nhân tạo, chất kết dính, dung môi', 'Medicines, dyes, synthetic fibers, adhesives, solvents'), correct: true, feedback: q('Chính xác! Hình 27.4 SGK liệt kê đủ các ứng dụng lớn của acetic acid trong công nghiệp và đời sống.', 'Correct! Textbook Figure 27.4 lists medicines, dyes, fibers, adhesives, solvents, and vinegar.') },
              { text: q('Quặng bauxite và kim loại đồng nguyên chất', 'Bauxite ore and pure copper metal'), feedback: q('Quặng bauxite và đồng là tài nguyên vô cơ, không sản xuất từ acetic acid.', 'Bauxite and copper are inorganic resources.') },
              { text: q('Xăng máy bay và dầu diesel cho tàu thuỷ', 'Jet fuel and ship diesel'), feedback: q('Dầu hoả và diesel thu được từ chưng cất dầu mỏ, không sản xuất từ acetic acid.', 'Jet fuel and diesel come from crude oil distillation.') },
              { text: q('Lớp nước mặn dưới đáy các mỏ dầu', 'Saltwater layers beneath oil deposits'), feedback: q('Acetic acid là nguyên liệu hoá chất hữu cơ, không tạo nước mặn.', 'Acetic acid is an organic feedstock, not saltwater.') }
            ],
            explain: q('Acetic acid được dùng làm giấm ăn và là nguyên liệu sản xuất dược phẩm, tơ nhân tạo, phẩm nhuộm, chất kết dính, dung môi.', 'Acetic acid makes vinegar and serves as feedstock for drugs, fibers, dyes, adhesives, and solvents.')
          },
          {
            id: 'c9aa-a4',
            type: 'open',
            kind: 'explain',
            prompt: q('Giải thích vì sao dùng giấm ăn tẩy được cặn trắng (CaCO₃) trong ấm đun nước (kèm phương trình), và nêu cách điều chế giấm ăn từ ethylic alcohol loãng.', 'Explain why vinegar removes kettle CaCO₃ scale (with equation), and state how vinegar is made from dilute ethanol.'),
            points: [
              q('2CH₃COOH + CaCO₃ → (CH₃COO)₂Ca + CO₂ + H₂O (tạo muối tan)', '2CH₃COOH + CaCO₃ → (CH₃COO)₂Ca + CO₂ + H₂O (soluble salt)'),
              q('Lên men giấm: C₂H₅OH + O₂ → CH₃COOH + H₂O (men giấm)', 'Vinegar fermentation: C₂H₅OH + O₂ → CH₃COOH + H₂O (vinegar bacteria)')
            ],
            model: q(
              'Giấm ăn chứa acetic acid tác dụng với cặn CaCO₃ tạo muối tan dễ rửa sạch: 2CH₃COOH + CaCO₃ → (CH₃COO)₂Ca + CO₂ + H₂O. Giấm ăn được điều chế bằng cách lên men ethylic alcohol loãng: C₂H₅OH + O₂ → CH₃COOH + H₂O (men giấm).',
              'Vinegar\'s acetic acid dissolves CaCO₃ scale into soluble salt: 2CH₃COOH + CaCO₃ → (CH₃COO)₂Ca + CO₂ + H₂O. Vinegar is produced by fermenting dilute ethanol: C₂H₅OH + O₂ → CH₃COOH + H₂O (vinegar bacteria).'
            ),
            explain: q('Viết đúng hai phương trình SGK cho tẩy cặn CaCO₃ và lên men giấm.', 'Gives both exact textbook equations for descaling CaCO₃ and vinegar fermentation.')
          }
        ],
        mission: q(
          'Cùng bố mẹ thử dùng giấm ăn làm sạch lớp cặn trắng ở vòi nước hoặc đáy ấm đun nước ở nhà rồi rửa lại bằng nước sạch.',
          'With your parents, try using household vinegar to dissolve white limescale on a faucet or kettle base, then rinse thoroughly.'
        )
      },
      review: {
        cards: [
          { id: 'c9aa-r1', front: q('Công thức phân tử và công thức cấu tạo của acetic acid?', 'Molecular and structural formulas of acetic acid?'), back: q('CTPT: C₂H₄O₂; CTCT thu gọn: CH₃–COOH (có nhóm –COOH đặc trưng).', 'Molecular: C₂H₄O₂; Structural: CH₃–COOH (featuring the –COOH group).') },
          { id: 'c9aa-r2', front: q('Tính chất vật lí của acetic acid và nồng độ của giấm ăn?', 'Physical properties of acetic acid and vinegar concentration?'), back: q('Lỏng không màu, vị chua, mùi đặc trưng, sôi 118 °C, D = 1,045 g/mL (25 °C), tan vô hạn nước. Giấm ăn: 2%–5%.', 'Colorless sour liquid, b.p. 118 °C, D = 1.045 g/mL, miscible in water. Vinegar: 2%–5%.') },
          { id: 'c9aa-r3', front: q('Kể 5 phản ứng thể hiện tính acid của acetic acid.', 'List 5 reactions showing acetic acid\'s acidic nature.'), back: q('Làm đỏ quỳ tím; tác dụng kim loại (Mg → H₂), oxide kim loại (CuO), base (NaOH), muối carbonate (CaCO₃ → CO₂).', 'Reddens litmus; reacts with metals (Mg → H₂), metal oxides (CuO), bases (NaOH), carbonates (CaCO₃ → CO₂).') },
          { id: 'c9aa-r4', front: q('Viết phương trình phản ứng ester hoá giữa acetic acid và ethylic alcohol.', 'Write the esterification equation of acetic acid and ethanol.'), back: q('CH₃COOH + C₂H₅OH ⇌ CH₃COOC₂H₅ + H₂O (H₂SO₄ đặc, t°), tạo ethyl acetate có mùi thơm nhẹ.', 'CH₃COOH + C₂H₅OH ⇌ CH₃COOC₂H₅ + H₂O (conc. H₂SO₄, heat), forming fragrant ethyl acetate.') },
          { id: 'c9aa-r5', front: q('Viết phương trình cháy và phương trình lên men giấm.', 'Write the combustion and vinegar fermentation equations.'), back: q('Cháy: CH₃COOH + 2O₂ → 2CO₂ + 2H₂O (t°). Lên men giấm: C₂H₅OH + O₂ → CH₃COOH + H₂O (men giấm).', 'Combustion: CH₃COOH + 2O₂ → 2CO₂ + 2H₂O. Fermentation: C₂H₅OH + O₂ → CH₃COOH + H₂O.') },
          { id: 'c9aa-r6', front: q('Nêu các ứng dụng chính của acetic acid trong đời sống và công nghiệp.', 'Main applications of acetic acid in life and industry?'), back: q('Sản xuất giấm ăn, dược phẩm, phẩm nhuộm, tơ nhân tạo, chất kết dính, dung môi và hoá chất.', 'Making vinegar, pharmaceuticals, dyes, synthetic fibers, adhesives, solvents, and chemicals.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
