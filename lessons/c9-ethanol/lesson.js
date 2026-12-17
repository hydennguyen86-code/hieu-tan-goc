(function (root) {
  'use strict';
  var KL = root.KL, T = KL.svg.t;
  function q(vi, en) { return { vi: vi, en: en }; }
  function search(text) { return 'https://www.youtube.com/results?search_query=' + encodeURIComponent(text); }

  function figHook() {
    var inner = [
      '<rect x="14" y="14" width="156" height="184" rx="12" fill="#eff6ff" stroke="#2563eb" stroke-width="2"/>',
      T(92, 42, 'Ethylic alcohol', 'Ethylic alcohol', { size: 15, weight: 700, fill: '#1e40af' }),
      T(92, 102, 'CH₃–CH₂–OH', 'CH₃–CH₂–OH', { size: 16, weight: 700, fill: '#1d4ed8' }),
      T(92, 162, 'Nhóm –OH đặc trưng', 'Characteristic –OH', { size: 15, fill: '#1d4ed8' }),

      '<rect x="190" y="14" width="156" height="184" rx="12" fill="#ecfdf5" stroke="#10b981" stroke-width="2"/>',
      T(268, 42, 'Cồn y tế 70°', '70° medical alcohol', { size: 15, weight: 700, fill: '#065f46' }),
      T(268, 102, '70 mL / 100 mL dd', '70 mL / 100 mL sol.', { size: 15, weight: 700, fill: '#047857' }),
      T(268, 162, 'Không phải 70 °C!', 'Not 70 °C!', { size: 15, fill: '#047857' })
    ];
    return '<svg viewBox="0 0 360 212" xmlns="http://www.w3.org/2000/svg">' + inner.join('') + '</svg>';
  }

  function figPhysical() {
    var inner = [
      '<rect x="14" y="14" width="332" height="184" rx="12" fill="#eff6ff" stroke="#2563eb" stroke-width="2"/>',
      T(180, 42, 'Tính chất vật lí & Độ cồn', 'Physical properties & Degree', { size: 15, weight: 700, fill: '#1e40af' }),
      '<rect x="28" y="66" width="144" height="114" rx="10" fill="#ffffff" stroke="#2563eb" stroke-width="2"/>',
      T(100, 96, 'Lỏng, không màu', 'Colorless liquid', { size: 15, weight: 700, fill: '#1d4ed8' }),
      T(100, 134, 'Sôi 78,3 °C · D 0,789', 'b.p. 78.3 °C · D 0.789', { size: 15, fill: '#334155' }),
      T(100, 166, 'Tan vô hạn nước', 'Miscible in water', { size: 15, fill: '#334155' }),
      '<rect x="188" y="66" width="144" height="114" rx="10" fill="#ecfdf5" stroke="#10b981" stroke-width="2"/>',
      T(260, 96, 'Độ cồn (X°)', 'Alcohol degree', { size: 15, weight: 700, fill: '#065f46' }),
      T(260, 134, 'mL cồn / 100 mL dd', 'mL / 100 mL sol.', { size: 15, fill: '#047857' }),
      T(260, 166, 'Sát khuẩn 60–85%', 'Antiseptic 60–85%', { size: 15, fill: '#047857' })
    ];
    return '<svg viewBox="0 0 360 212" xmlns="http://www.w3.org/2000/svg">' + inner.join('') + '</svg>';
  }

  function figChemical() {
    var inner = [
      '<rect x="14" y="14" width="156" height="184" rx="12" fill="#fff7ed" stroke="#ea580c" stroke-width="2"/>',
      T(92, 42, 'Phản ứng cháy', 'Combustion', { size: 15, weight: 700, fill: '#9a3412' }),
      T(92, 98, 'C₂H₅OH + 3O₂', 'C₂H₅OH + 3O₂', { size: 15, weight: 700, fill: '#c2410c' }),
      T(92, 146, '→ 2CO₂ + 3H₂O', '→ 2CO₂ + 3H₂O', { size: 15, fill: '#7c2d12' }),

      '<rect x="190" y="14" width="156" height="184" rx="12" fill="#f3e8ff" stroke="#9333ea" stroke-width="2"/>',
      T(268, 42, 'Với natri (Na)', 'With sodium (Na)', { size: 15, weight: 700, fill: '#6b21a8' }),
      T(268, 98, '2C₂H₅OH + 2Na', '2C₂H₅OH + 2Na', { size: 15, weight: 700, fill: '#7e22ce' }),
      T(268, 146, '→ 2C₂H₅ONa + H₂↑', '→ 2C₂H₅ONa + H₂↑', { size: 15, fill: '#581c87' })
    ];
    return '<svg viewBox="0 0 360 212" xmlns="http://www.w3.org/2000/svg">' + inner.join('') + '</svg>';
  }

  function figMakeUse() {
    var inner = [
      '<rect x="14" y="14" width="332" height="184" rx="12" fill="#ecfdf5" stroke="#10b981" stroke-width="2"/>',
      T(180, 42, 'Điều chế & Ứng dụng', 'Production & Uses', { size: 15, weight: 700, fill: '#065f46' }),
      '<rect x="28" y="66" width="144" height="114" rx="10" fill="#ffffff" stroke="#10b981" stroke-width="2"/>',
      T(100, 96, '2 cách điều chế', '2 ways to make', { size: 15, weight: 700, fill: '#065f46' }),
      T(100, 134, 'Lên men tinh bột', 'Ferment starch', { size: 15, fill: '#047857' }),
      T(100, 166, 'C₂H₄ + H₂O (H⁺)', 'C₂H₄ + H₂O (H⁺)', { size: 15, fill: '#047857' }),
      '<rect x="188" y="66" width="144" height="114" rx="10" fill="#ffffff" stroke="#2563eb" stroke-width="2"/>',
      T(260, 96, 'Ứng dụng chính', 'Main uses', { size: 15, weight: 700, fill: '#1e40af' }),
      T(260, 134, 'Sát khuẩn, dung môi', 'Antiseptic, solvent', { size: 15, fill: '#1d4ed8' }),
      T(260, 166, 'Xăng sinh học E5', 'E5 biofuel', { size: 15, fill: '#1d4ed8' })
    ];
    return '<svg viewBox="0 0 360 212" xmlns="http://www.w3.org/2000/svg">' + inner.join('') + '</svg>';
  }

  function figSummaryMap() {
    var inner = [
      '<rect x="86" y="12" width="188" height="50" rx="12" fill="#eff6ff" stroke="#2563eb" stroke-width="2.5"/>',
      T(180, 34, 'Ethylic alcohol', 'Ethylic alcohol', { size: 16, weight: 700, fill: '#1e40af' }),
      '<line x1="130" y1="62" x2="88" y2="110" stroke="#475569" stroke-width="2.5"/>',
      '<line x1="230" y1="62" x2="272" y2="110" stroke="#475569" stroke-width="2.5"/>',
      '<rect x="14" y="112" width="148" height="86" rx="10" fill="#f3e8ff" stroke="#9333ea" stroke-width="2"/>',
      T(88, 142, 'Nhóm –OH', '–OH group', { size: 15, weight: 700, fill: '#6b21a8' }),
      T(88, 174, 'Cháy · Tác dụng Na', 'Burns · Reacts Na', { size: 15, fill: '#7e22ce' }),
      '<rect x="198" y="112" width="148" height="86" rx="10" fill="#ecfdf5" stroke="#10b981" stroke-width="2"/>',
      T(272, 142, 'Đời sống', 'Daily life', { size: 15, weight: 700, fill: '#065f46' }),
      T(272, 174, 'Cồn 70°, E5, tránh rượu', '70°, E5, no alcohol', { size: 15, fill: '#047857' })
    ];
    return '<svg viewBox="0 0 360 212" xmlns="http://www.w3.org/2000/svg">' + inner.join('') + '</svg>';
  }

  function figKpCard(bg, st, vi, en) {
    return '<svg viewBox="0 0 320 140" xmlns="http://www.w3.org/2000/svg">' +
      '<rect x="12" y="12" width="296" height="116" rx="14" fill="' + bg + '" stroke="' + st + '" stroke-width="2.5"/>' +
      T(160, 62, vi, en, { size: 17, weight: 700, fill: '#0f172a' }) +
      '</svg>';
  }

  function figConnectEthane() {
    var inner = [
      '<rect x="14" y="16" width="148" height="162" rx="12" fill="#fef3c7" stroke="#d97706" stroke-width="2"/>',
      T(88, 48, 'Ethane (Bài 23)', 'Ethane (L23)', { size: 15, weight: 700, fill: '#92400e' }),
      T(88, 112, 'CH₃–CH₃ (không Na)', 'CH₃–CH₃ (no Na)', { size: 15, fill: '#78350f' }),
      '<line x1="166" y1="97" x2="192" y2="97" stroke="#334155" stroke-width="3"/>',
      '<polygon points="195,97 185,91 185,103" fill="#334155"/>',
      '<rect x="198" y="16" width="148" height="162" rx="12" fill="#eff6ff" stroke="#2563eb" stroke-width="2"/>',
      T(272, 48, 'Alcohol (Bài 26)', 'Ethanol (L26)', { size: 15, weight: 700, fill: '#1e40af' }),
      T(272, 112, 'CH₃–CH₂–OH (+ Na)', 'CH₃–CH₂–OH (+ Na)', { size: 15, fill: '#1d4ed8' })
    ];
    return '<svg viewBox="0 0 360 194" xmlns="http://www.w3.org/2000/svg">' + inner.join('') + '</svg>';
  }

  KL.registerLesson({
    id: 'c9-ethanol',
    version: 1,
    minutes: 30,
    summary: q(
      'Cồn y tế 70° có phải nhiệt độ 70 °C không, vì sao cồn phản ứng được với Na và vì sao học sinh tuyệt đối tránh rượu bia?',
      'Does 70° medical alcohol mean 70 °C, why does ethanol react with Na, and why must students avoid alcoholic drinks?'
    ),
    terms: [
      { vi: 'ethylic alcohol (ethanol)', en: 'ethylic alcohol (ethanol)' },
      { vi: 'nhóm –OH', en: 'hydroxyl group (–OH)' },
      { vi: 'độ cồn', en: 'alcohol degree (% vol)' },
      { vi: 'xăng sinh học E5', en: 'E5 bio-petrol' },
      { vi: 'lên men', en: 'fermentation' }
    ],
    videos: [
      { kind: 'video', lang: 'vi', source: 'VietJack Tiểu học & THCS', verified: '2026-12-17', title: { vi: 'Ethylic alcohol', en: 'Ethanol' }, url: 'https://www.youtube.com/watch?v=OQRVerxJ6l0' },
      { kind: 'video', lang: 'vi', source: 'BÀI GIẢNG KHOA HỌC TỰ NHIÊN', verified: '2026-12-17', title: { vi: 'Độ cồn, tính chất', en: 'Alcohol content and properties' }, url: 'https://www.youtube.com/watch?v=DY8FNteVaeo' },
      { kind: 'video', lang: 'vi', source: 'THẦY QUANG', verified: '2026-12-17', title: { vi: 'Điều chế, ứng dụng', en: 'Making and using ethanol' }, url: 'https://www.youtube.com/watch?v=Fs0QcK80E3s' },
      { kind: 'search', lang: 'en', source: 'YouTube', title: q('Ethanol: cấu tạo, phản ứng và lên men (tiếng Anh)', 'Ethanol structure, reactions, fermentation (English)'), url: search('ethanol combustion sodium fermentation chemistry') },
      { kind: 'search', lang: 'en', source: 'YouTube', title: q('Nhiên liệu sinh học ethanol (tiếng Anh)', 'Bioethanol fuel and fermentation (English)'), url: search('bioethanol fuel fermentation starch ethylene hydration') }
    ],
    steps: {
      hook: {
        scenario: q(
          'Trên chai cồn sát khuẩn ở tủ thuốc gia đình ghi "Cồn 70°" (hay 70% vol), còn trên nhãn xăng ở trạm xăng có loại "Xăng E5". Những kí hiệu này nghĩa là gì?',
          'A medicine-cabinet bottle says "70° Alcohol" (70% vol), and gas stations sell "E5 petrol." What do those labels mean?'
        ),
        figure: {
          svg: figHook(),
          alt: q('Ethylic alcohol (CH₃–CH₂–OH) có nhóm –OH đặc trưng; cồn 70° nghĩa là 70 mL cồn nguyên chất trong 100 mL dung dịch, không phải nhiệt độ.', 'Ethylic alcohol (CH₃–CH₂–OH) has an –OH group; 70° means 70 mL pure ethanol per 100 mL solution, not temperature.')
        },
        prompt: q('Kí hiệu "cồn y tế 70°" (ở 20 °C) cho ta biết điều gì?', 'What does the label "70° medical alcohol" (at 20 °C) tell us?'),
        options: [
          { text: q('Trong 100 mL dung dịch có 70 mL cồn nguyên chất', '100 mL of solution contains 70 mL pure ethanol') },
          { text: q('Chai cồn đó đang nóng ở nhiệt độ 70 °C', 'The bottle is heated to 70 °C') },
          { text: q('Chai cồn có thể tích đúng bằng 70 mL', 'The bottle holds exactly 70 mL total') }
        ],
        answer: 0,
        reveal: q(
          'Chuẩn xác! Độ cồn là số mililít ethylic alcohol nguyên chất có trong 100 mL dung dịch ở 20 °C (kí hiệu X° hoặc X% vol), không phải nhiệt độ.',
          'Spot on! Alcohol degree is the milliliters of pure ethylic alcohol in 100 mL of solution at 20 °C (X° or X% vol), never temperature.'
        )
      },
      explore: {
        intro: q(
          'Kéo thanh trượt thể tích ethylic alcohol nguyên chất và nước để tính độ cồn và kiểm tra ngưỡng sát khuẩn (60%–85% vol theo SGK).',
          'Drag the pure ethanol and water sliders to compute alcohol degree and check the textbook antiseptic range (60%–85% vol).'
        ),
        widget: 'c9-ethanol/alcohol-degree',
        tasks: [
          { id: 'c9et-t1', auto: true, text: q('Thay đổi thể tích cồn hoặc nước để xem độ cồn thay đổi thế nào.', 'Adjust ethanol or water volume to see how alcohol degree changes.') },
          { id: 'c9et-t2', auto: true, text: q('Pha thử một dung dịch nằm trong ngưỡng cồn sát khuẩn (60°–85°).', 'Mix a solution inside the 60°–85° antiseptic range.') }
        ]
      },
      why: {
        blocks: [
          {
            type: 'chain',
            title: q('Tính chất vật lí, hoá học và điều chế ethylic alcohol', 'Physical properties, reactions, and production of ethanol'),
            items: [
              {
                svg: figPhysical(),
                alt: q('Ethylic alcohol lỏng không màu, sôi 78,3 °C, D = 0,789 g/mL (20 °C), tan vô hạn trong nước; độ cồn sát khuẩn 60–85%.', 'Colorless liquid, b.p. 78.3 °C, D = 0.789 g/mL, miscible in water; antiseptic 60–85%.'),
                text: q('Ethylic alcohol (C₂H₆O) lỏng không màu, sôi 78,3 °C, tan vô hạn trong nước; độ cồn tính theo 100 mL dung dịch.', 'Ethanol is a colorless liquid (b.p. 78.3 °C), miscible with water; degree is mL ethanol per 100 mL solution.')
              },
              {
                svg: figChemical(),
                alt: q('Phản ứng cháy C₂H₅OH + 3O₂ → 2CO₂ + 3H₂O và tác dụng Na: 2C₂H₅OH + 2Na → 2C₂H₅ONa + H₂.', 'Combustion C₂H₅OH + 3O₂ → 2CO₂ + 3H₂O and sodium reaction 2C₂H₅OH + 2Na → 2C₂H₅ONa + H₂.'),
                text: q('Ethylic alcohol dễ cháy toả nhiều nhiệt; nhóm –OH giúp phản ứng với Na, K giải phóng khí H₂.', 'Ethanol burns exothermically; its –OH group reacts with Na or K to release H₂ gas.')
              },
              {
                svg: figMakeUse(),
                alt: q('Điều chế từ lên men tinh bột hoặc cộng nước vào ethylene; dùng làm dung môi, cồn sát khuẩn, xăng sinh học E5.', 'Made by starch fermentation or ethylene hydration; used as solvent, antiseptic, and E5 fuel.'),
                text: q('Điều chế bằng lên men tinh bột hoặc cộng nước vào ethylene; ứng dụng làm dung môi, sát khuẩn, xăng sinh học.', 'Produced via starch fermentation or ethylene hydration; used as solvent, antiseptic, and biofuel.')
              }
            ]
          },
          {
            type: 'text',
            text: q(
              'Lạm dụng rượu bia gây viêm gan, viêm loét dạ dày, tăng huyết áp, tổn thương thần kinh, tai nạn giao thông. Học sinh tuyệt đối không uống rượu bia.',
              'Abusing alcohol causes liver and stomach disease, hypertension, nerve damage, and traffic accidents. Students must not drink alcohol.'
            )
          },
          {
            type: 'callout',
            kind: 'warning',
            text: q(
              'Ethylic alcohol dễ bay hơi và dễ cháy gây bỏng, hoả hoạn; kim loại Na phản ứng mạnh nên không tự thử thí nghiệm ở nhà. Tuyệt đối không dùng diêm, bật lửa đốt trực tiếp cồn.',
              'Ethanol is volatile and flammable, and sodium reacts vigorously; never test at home or ignite alcohol directly with matches or lighters.'
            )
          },
          {
            type: 'check',
            question: {
              id: 'c9et-c1',
              type: 'mcq',
              prompt: q('Nhóm nguyên tử nào trong phân tử CH₃–CH₂–OH gây nên phản ứng đặc trưng với kim loại natri (Na) giải phóng khí H₂?', 'Which group in CH₃–CH₂–OH causes its characteristic reaction with sodium (Na) releasing H₂ gas?'),
              options: [
                { text: q('Nhóm –OH', 'The –OH group'), correct: true, feedback: q('Chính xác! Nguyên tử H trong nhóm –OH bị nguyên tử Na thay thế tạo C₂H₅ONa và khí H₂.', 'Correct! Sodium replaces the H atom in the –OH group, forming C₂H₅ONa and H₂.') },
                { text: q('Nhóm –CH₃ ở đầu mạch', 'The –CH₃ end group'), feedback: q('Các nguyên tử H gắn trực tiếp với C trong –CH₃ không bị Na thay thế.', 'Hydrogens bonded to carbon in –CH₃ are not replaced by sodium.') },
                { text: q('Liên kết đôi C=C trong phân tử', 'A C=C double bond in the molecule'), feedback: q('Ethylic alcohol (CH₃–CH₂–OH) chỉ có các liên kết đơn, không có nối đôi C=C.', 'Ethanol has only single bonds, no C=C double bond.') },
                { text: q('Nguyên tử nitrogen nằm giữa mạch', 'A nitrogen atom inside the chain'), feedback: q('Ethylic alcohol (C₂H₆O) chỉ gồm C, H và O, không chứa nitrogen.', 'Ethanol (C₂H₆O) contains only C, H, and O.') }
              ],
              explain: q('Nhóm –OH là nhóm nguyên tử gây nên tính chất hoá học đặc trưng của ethylic alcohol, trong đó có phản ứng với Na, K.', 'The –OH group gives ethanol its characteristic reactions, including reacting with Na and K.')
            }
          }
        ]
      },
      summary: {
        figure: {
          svg: figSummaryMap(),
          alt: q('Sơ đồ tổng kết nhóm –OH, tính chất cháy/tác dụng Na và ứng dụng cồn 70°, xăng E5, tránh rượu bia.', 'Concept map of ethanol –OH group, reactions, and uses/safety.'),
          caption: q('Cấu tạo nhóm –OH, độ cồn, tính chất và ứng dụng an toàn.', 'The –OH group, alcohol degree, reactions, and safe uses.')
        },
        keyPoints: [
          {
            svg: figKpCard('#eff6ff', '#2563eb', 'CTCT: CH₃–CH₂–OH', 'Formula: CH₃–CH₂–OH'),
            alt: q('Công thức cấu tạo ethylic alcohol.', 'Structural formula of ethanol.'),
            text: q('Chất lỏng không màu, sôi 78,3 °C, tan vô hạn nước.', 'Colorless liquid, b.p. 78.3 °C, miscible in water.')
          },
          {
            svg: figKpCard('#ecfdf5', '#10b981', 'Độ cồn: mL / 100 mL', 'Degree: mL / 100 mL'),
            alt: q('Khái niệm độ cồn và cồn sát khuẩn 60–85%.', 'Alcohol degree and 60–85% antiseptic.'),
            text: q('Số mL cồn nguyên chất trong 100 mL dd ở 20 °C.', 'mL pure ethanol in 100 mL solution at 20 °C.')
          },
          {
            svg: figKpCard('#f3e8ff', '#9333ea', 'Cháy & Tác dụng Na', 'Burns & Reacts with Na'),
            alt: q('Phản ứng cháy và tác dụng Na giải phóng H₂.', 'Combustion and Na reaction releasing H₂.'),
            text: q('Cháy tạo CO₂, H₂O; tác dụng Na tạo H₂.', 'Burns to CO₂ + H₂O; reacts with Na for H₂.')
          },
          {
            svg: figKpCard('#fef2f2', '#dc2626', 'Tránh lạm dụng rượu bia', 'Avoid alcohol abuse'),
            alt: q('Tác hại của rượu bia với sức khoẻ và giao thông.', 'Harms of alcohol to health and traffic.'),
            text: q('Gây bệnh gan, dạ dày, thần kinh và tai nạn.', 'Causes liver, stomach, nerve harm and accidents.')
          }
        ],
        links: [
          {
            lesson: 'c9-organic-alkanes',
            note: q(
              'Thay 1 nguyên tử H trong ethane (Bài 23) bằng nhóm –OH tạo ra ethylic alcohol (CH₃–CH₂–OH), làm xuất hiện phản ứng với Na mà alkane không có.',
              'Replacing one H in ethane (Lesson 23) with –OH gives ethylic alcohol (CH₃–CH₂–OH), enabling its reaction with Na.'
            )
          }
        ]
      },
      practice: {
        questions: [
          {
            id: 'c9et-p1',
            type: 'mcq',
            kind: 'find-error',
            prompt: q(
              'Tuấn nhìn chai rượu ghi "40% vol" (40°) và nói: "Rượu này có nhiệt độ 40 °C, uống một ít ở tuổi học sinh thì không sao." Tuấn sai ở hai điểm nào?',
              'Tuan sees "40% vol" (40°) on a liquor bottle and says: "It is 40 °C warm, and a little bit is fine for students." What two mistakes did Tuan make?'
            ),
            options: [
              { text: q('40° là độ cồn (40 mL/100 mL), và học sinh không được uống rượu bia', '40° is alcohol degree (40 mL/100 mL), and students must not drink alcohol'), correct: true, feedback: q('Chính xác! Độ cồn không phải nhiệt độ, và rượu bia gây hại nghiêm trọng cho sức khoẻ, thần kinh học sinh.', 'Correct! Alcohol degree is not temperature, and alcohol harms developing health and nervous systems.') },
              { text: q('40° là khối lượng riêng 40 g/mL và rượu không chứa ethylic alcohol', '40° is density 40 g/mL and liquor contains no ethanol'), feedback: q('40° là thể tích cồn nguyên chất trong 100 mL dung dịch ở 20 °C, không phải khối lượng riêng.', '40° is volume percentage at 20 °C, not density.') },
              { text: q('40° là nhiệt độ sôi của nước và học sinh chỉ nên tránh bia', '40° is water\'s boiling point and students should only avoid beer'), feedback: q('Độ cồn là tỉ lệ thể tích ethylic alcohol; học sinh không được dùng bất kì đồ uống có cồn nào.', 'Alcohol degree is volume ratio; students must avoid all alcoholic drinks.') },
              { text: q('40° nghĩa là có 40 mL nước trong 100 mL dung dịch cồn', '40° means 40 mL of water per 100 mL of solution'), feedback: q('Độ cồn tính theo số mL ethylic alcohol nguyên chất, không phải số mL nước.', 'Alcohol degree measures pure ethylic alcohol volume, not water.') }
            ],
            explain: q('40° (40% vol) nghĩa là 100 mL dung dịch có 40 mL ethylic alcohol nguyên chất ở 20 °C; học sinh tuyệt đối không dùng đồ uống có cồn.', '40° means 40 mL pure ethanol per 100 mL solution at 20 °C; students must not consume alcoholic beverages.')
          },
          {
            id: 'c9et-p2',
            type: 'numeric',
            kind: 'compute',
            prompt: q(
              'Ví dụ minh hoạ: Hoà tan 60 mL ethylic alcohol nguyên chất vào nước để thu được đúng 200 mL dung dịch ở 20 °C. Độ cồn của dung dịch thu được là bao nhiêu độ?',
              'Example: Mixing 60 mL of pure ethylic alcohol with water makes exactly 200 mL of solution at 20 °C. What is its alcohol degree?'
            ),
            answer: 30,
            unit: q('độ (°)', '°'),
            wrongFeedback: q('Độ cồn = (60 : 200) × 100 = 30° (30% vol).', 'Alcohol degree = (60 / 200) × 100 = 30° (30% vol).'),
            explain: q('Trong 200 mL có 60 mL cồn nguyên chất nên trong 100 mL có (60 : 200) × 100 = 30 mL → độ cồn 30°.', '60 mL in 200 mL equals (60 / 200) × 100 = 30 mL per 100 mL → 30°.')
          },
          {
            id: 'c9et-p3',
            type: 'mcq',
            kind: 'connect',
            figure: {
              svg: figConnectEthane(),
              alt: q('So sánh Ethane Bài 23 (CH₃–CH₃ không phản ứng Na) với Ethylic alcohol Bài 26 (CH₃–CH₂–OH phản ứng Na giải phóng H₂).', 'Comparing Lesson 23 Ethane (no Na reaction) with Lesson 26 Ethanol (reacts with Na).')
            },
            prompt: q('Kết nối với Bài 23 (Alkane), trong các chất CH₃–CH₃, CH₂=CH₂ và CH₃–CH₂–OH, chất nào tác dụng được với kim loại natri (Na)?', 'Connecting to Lesson 23 (Alkanes), among CH₃–CH₃, CH₂=CH₂, and CH₃–CH₂–OH, which reacts with sodium (Na)?'),
            options: [
              { text: q('Chỉ có CH₃–CH₂–OH (vì có nhóm –OH)', 'Only CH₃–CH₂–OH (due to its –OH group)'), correct: true, feedback: q('Chuẩn xác! Ethane và ethylene không có nhóm –OH nên không tác dụng với Na.', 'Spot on! Neither ethane nor ethylene has an –OH group to react with Na.') },
              { text: q('Cả ba chất đều phản ứng mãnh liệt với Na giải phóng khí H₂', 'All three react vigorously with Na to release H₂'), feedback: q('Chỉ chất có nhóm –OH (như CH₃–CH₂–OH) mới phản ứng với Na giải phóng H₂.', 'Only compounds with an –OH group react with Na to release H₂.') },
              { text: q('Chỉ có CH₃–CH₃ vì ethane có nhiều nguyên tử H nhất', 'Only CH₃–CH₃ because ethane has the most H atoms'), feedback: q('Các nguyên tử H trong alkane gắn trực tiếp với C nên không bị Na thay thế.', 'Hydrogens bonded directly to carbon in alkanes are not displaced by Na.') },
              { text: q('Chỉ có CH₂=CH₂ vì ethylene có liên kết đôi C=C', 'Only CH₂=CH₂ because ethylene has a C=C double bond'), feedback: q('Liên kết đôi C=C cộng Br₂ chứ không phản ứng với Na giải phóng H₂.', 'The C=C bond adds Br₂ rather than reacting with Na to release H₂.') }
            ],
            explain: q('Nhóm –OH trong CH₃–CH₂–OH có nguyên tử H bị Na thay thế: 2C₂H₅OH + 2Na → 2C₂H₅ONa + H₂.', 'Sodium replaces the H in ethanol\'s –OH group: 2C₂H₅OH + 2Na → 2C₂H₅ONa + H₂.')
          },
          {
            id: 'c9et-p4',
            type: 'mcq',
            kind: 'what-if',
            prompt: q('Nếu ủ nước quả chín giàu đường glucose (như nho, táo) ở điều kiện thích hợp trong một thời gian, tại sao nước quả lại có mùi đặc trưng của ethylic alcohol?', 'If ripe fruit juice rich in glucose (like grapes or apples) ferments under suitable conditions, why does it develop ethanol\'s characteristic smell?'),
            options: [
              { text: q('Enzyme lên men chuyển glucose thành ethylic alcohol và CO₂', 'Enzymes ferment glucose into ethylic alcohol and CO₂'), correct: true, feedback: q('Đúng rồi! Quá trình lên men sinh học biến đổi đường glucose thành ethylic alcohol và khí CO₂.', 'Right! Fermentation converts glucose into ethylic alcohol and CO₂.') },
              { text: q('Nước trong quả tự phản ứng với khí nitrogen tạo thành cồn', 'Water in the fruit reacts with nitrogen gas to form ethanol'), feedback: q('Ethylic alcohol không chứa nitrogen; nó được tạo ra từ lên men glucose nhờ enzyme.', 'Ethanol contains no nitrogen; it forms from enzymatic fermentation of glucose.') },
              { text: q('Vỏ quả chín tự chuyển trực tiếp thành xăng dầu hoá thạch', 'Ripe fruit peels turn directly into fossil petrol'), feedback: q('Lên men tạo ethylic alcohol (nhiên liệu sinh học), không phải xăng hoá thạch.', 'Fermentation produces ethylic alcohol, not fossil petrol.') },
              { text: q('Do muối khoáng trong quả phản ứng với khí oxygen tạo cồn', 'Because minerals in fruit react with oxygen to form ethanol'), feedback: q('Nguyên liệu tạo ethylic alcohol khi ủ quả chín là đường glucose.', 'Glucose sugar is what ferments into ethylic alcohol.') }
            ],
            explain: q('Nhờ enzyme, đường glucose trong quả chín lên men tạo thành ethylic alcohol và khí carbon dioxide.', 'Under enzyme catalysis, glucose in ripe fruit ferments into ethylic alcohol and CO₂.')
          },
          {
            id: 'c9et-p5',
            type: 'numeric',
            kind: 'compute',
            prompt: q(
              'Ví dụ minh hoạ: Trong phản ứng 2C₂H₅OH + 2Na → 2C₂H₅ONa + H₂, nếu cho 4 mol C₂H₅OH phản ứng hết với lượng Na dư thì thu được bao nhiêu mol khí H₂?',
              'Example: In 2C₂H₅OH + 2Na → 2C₂H₅ONa + H₂, how many moles of H₂ gas form when 4 mol of C₂H₅OH react with excess Na?'
            ),
            answer: 2,
            unit: q('mol', 'mol'),
            wrongFeedback: q('Theo phương trình, 2 mol C₂H₅OH tạo 1 mol H₂. Vậy 4 mol C₂H₅OH tạo 4 : 2 = 2 mol H₂.', 'By the equation, 2 mol C₂H₅OH yields 1 mol H₂, so 4 mol yields 4 / 2 = 2 mol H₂.'),
            explain: q('Tỉ lệ mol H₂ : C₂H₅OH = 1 : 2, nên 4 mol C₂H₅OH tạo 4 : 2 = 2 mol H₂.', 'The H₂ : C₂H₅OH mole ratio is 1 : 2, so 4 mol C₂H₅OH produces 2 mol H₂.')
          },
          {
            id: 'c9et-p6',
            type: 'mcq',
            kind: 'explain',
            prompt: q('Ngoài phương pháp lên men tinh bột (gạo, ngô, sắn…), trong công nghiệp người ta còn điều chế ethylic alcohol bằng phản ứng nào?', 'Besides fermenting starch (rice, corn, cassava…), how else is ethylic alcohol produced industrially?'),
            options: [
              { text: q('Cộng nước vào ethylene (xúc tác H⁺, đun nóng)', 'Hydrating ethylene with water (H⁺ catalyst, heat)'), correct: true, feedback: q('Chính xác! CH₂=CH₂ + H₂O → C₂H₅OH (t°, H⁺) là phương pháp sản xuất ethylic alcohol trong công nghiệp.', 'Correct! CH₂=CH₂ + H₂O → C₂H₅OH (heat, H⁺) is the industrial synthesis route.') },
              { text: q('Đốt cháy hoàn toàn khí methane trong bình chứa oxygen dư', 'Completely burning methane in excess oxygen'), feedback: q('Đốt cháy methane chỉ tạo CO₂ và H₂O, không tạo ethylic alcohol.', 'Burning methane produces only CO₂ and H₂O.') },
              { text: q('Điện phân nóng chảy đá vôi CaCO₃ ở nhiệt độ cao', 'Molten electrolysis of limestone CaCO₃'), feedback: q('Đá vôi là muối vô cơ, không điều chế ra ethylic alcohol bằng điện phân nóng chảy.', 'Limestone is an inorganic salt and does not yield ethanol.') },
              { text: q('Hoà tan bột than gỗ vào nước lạnh rồi lọc qua giấy', 'Stirring charcoal powder into cold water and filtering'), feedback: q('Than gỗ không tan và không phản ứng với nước lạnh tạo cồn.', 'Charcoal is insoluble and does not react with cold water.') }
            ],
            explain: q('Trong công nghiệp, ethylic alcohol còn được điều chế bằng phản ứng cộng nước vào ethylene (t°, H⁺).', 'Industrially, ethylic alcohol is also made by adding water to ethylene (heat, H⁺).')
          }
        ]
      },
      apply: {
        intro: q('Vận dụng kiến thức về cồn sát khuẩn, xăng sinh học E5 và phòng tránh tác hại rượu bia vào thực tế.', 'Apply antiseptic alcohol, E5 biofuel, and alcohol-harm awareness to real life.'),
        questions: [
          {
            id: 'c9et-a1',
            type: 'mcq',
            kind: 'real-world',
            prompt: q('Theo SGK, vì sao cồn y tế và nước rửa tay chứa 60%–85% ethylic alcohol về thể tích lại có tác dụng diệt khuẩn?', 'According to the textbook, why do medical alcohol and hand sanitizers with 60%–85% ethanol by volume kill bacteria?'),
            options: [
              { text: q('Gây đông tụ protein, phá vỡ cấu trúc làm vi khuẩn chết', 'Coagulates proteins and breaks bacterial structure'), correct: true, feedback: q('Đúng chuẩn! Ở nồng độ 60%–85% vol, ethylic alcohol gây đông tụ protein làm vi khuẩn chết.', 'Spot on! At 60%–85% vol, ethanol coagulates proteins and destroys bacteria.') },
              { text: q('Vì cồn tự bốc cháy trên da tay để thiêu đốt mọi vi khuẩn', 'Because alcohol ignites on skin to burn away bacteria'), feedback: q('Cồn sát khuẩn diệt khuẩn ở nhiệt độ thường nhờ đông tụ protein, tuyệt đối không đốt cồn trên da.', 'Sanitizers act at room temperature via protein coagulation—never ignite alcohol.') },
              { text: q('Vì cồn đóng băng vi khuẩn ở nhiệt độ -104 °C', 'Because alcohol freezes bacteria at -104 °C'), feedback: q('-104 °C là nhiệt độ hoá lỏng của ethylene, không phải cơ chế diệt khuẩn của cồn.', '-104 °C is ethylene\'s liquefaction point, not how alcohol kills bacteria.') },
              { text: q('Vì cồn biến vi khuẩn thành khí carbon dioxide bay hết', 'Because alcohol turns bacteria into carbon dioxide gas'), feedback: q('Cồn phá vỡ cấu trúc vi khuẩn bằng cơ chế gây đông tụ protein.', 'Ethanol kills bacteria by coagulating their proteins.') }
            ],
            explain: q('Khi tiếp xúc vi khuẩn, ethylic alcohol (60%–85% vol) gây đông tụ protein, phá vỡ cấu trúc và tiêu diệt vi khuẩn.', 'At 60%–85% vol, ethanol coagulates bacterial proteins and disrupts their structure.')
          },
          {
            id: 'c9et-a2',
            type: 'mcq',
            kind: 'real-world',
            prompt: q('Xăng sinh học E5 (chứa 5% ethylic alcohol về thể tích điều chế từ lên men nông sản) mang lại lợi ích môi trường nào?', 'What environmental benefit does E5 bio-petrol (5% ethanol by volume fermented from organic crops) bring?'),
            options: [
              { text: q('Giảm tiêu thụ nhiên liệu hoá thạch và giảm khí nhà kính', 'Cuts fossil fuel use and lowers greenhouse emissions'), correct: true, feedback: q('Chính xác! Xăng sinh học giúp tiết kiệm nhiên liệu hoá thạch và góp phần bảo vệ môi trường.', 'Correct! Bio-petrol reduces fossil fuel consumption and greenhouse gas emissions.') },
              { text: q('Giúp động cơ xe chạy mà không cần bất kì khí oxygen nào', 'Lets engines run without any oxygen at all'), feedback: q('Cả xăng và ethylic alcohol khi cháy trong động cơ đều cần khí oxygen.', 'Both petrol and ethanol still require oxygen to burn.') },
              { text: q('Hoàn toàn không sinh ra khí CO₂ hay hơi nước khi đốt cháy', 'Produces zero CO₂ or water vapor when burned'), feedback: q('Đốt cháy ethylic alcohol vẫn tạo CO₂ và H₂O nhưng nguồn cồn sinh học tái tạo được từ cây trồng.', 'Burning ethanol still yields CO₂ and H₂O, but its bio-origin lowers net fossil emissions.') },
              { text: q('Làm xe máy tự động chuyển sang chạy hoàn toàn bằng điện mặt trời', 'Converts motorbikes to run purely on solar electricity'), feedback: q('Xăng E5 vẫn dùng cho động cơ đốt trong, không biến xe thành xe điện mặt trời.', 'E5 fuels internal combustion engines rather than converting them to solar.') }
            ],
            explain: q('Xăng sinh học E5 phối trộn 5% ethylic alcohol lên men, giúp giảm tiêu thụ nhiên liệu hoá thạch và giảm khí nhà kính.', 'E5 blends 5% fermented ethanol, reducing fossil fuel demand and greenhouse emissions.')
          },
          {
            id: 'c9et-a3',
            type: 'mcq',
            kind: 'real-world',
            prompt: q('Vì sao pháp luật nghiêm cấm uống rượu bia khi lái xe và học sinh tuyệt đối không được sử dụng đồ uống có cồn?', 'Why is drunk driving strictly banned and why must students never consume alcoholic beverages?'),
            options: [
              { text: q('Gây tổn thương thần kinh, hại gan dạ dày và tăng tai nạn', 'Damages nerves, liver, stomach, and causes accidents'), correct: true, feedback: q('Chuẩn xác! SGK nhấn mạnh rượu bia gây viêm gan, loét dạ dày, tổn thương thần kinh, tai nạn giao thông và bạo lực.', 'Spot on! Alcohol harms liver, stomach, and nervous system, and drives traffic accidents.') },
              { text: q('Chỉ vì đồ uống có cồn có giá bán cao hơn nước lọc đóng chai', 'Only because alcoholic drinks cost more than bottled water'), feedback: q('Lí do cốt lõi là tác hại nghiêm trọng tới sức khoẻ, hệ thần kinh và an toàn xã hội.', 'The core reason is severe harm to health, brain function, and public safety.') },
              { text: q('Vì rượu bia làm xe cộ tự động tắt máy ngay khi người lái lên xe', 'Because alcohol automatically shuts off car engines'), feedback: q('Rượu bia làm suy giảm phản xạ và nhận thức của người lái, gây tai nạn giao thông.', 'Alcohol impairs driver reflexes and judgment, causing crashes.') },
              { text: q('Vì rượu bia chỉ ảnh hưởng khi uống trên 10 lít trong một ngày', 'Because alcohol only harms people who drink over 10 liters a day'), feedback: q('Với học sinh đang phát triển và người lái xe, ngay cả lượng nhỏ cũng gây hại và mất an toàn.', 'Even small amounts impair driving and harm developing students.') }
            ],
            explain: q('Rượu bia gây nhiều bệnh nguy hiểm (viêm gan, loét dạ dày, tăng huyết áp, tổn thương thần kinh) và gây tai nạn giao thông.', 'Alcohol causes liver, stomach, blood pressure, and nerve damage as well as traffic accidents.')
          },
          {
            id: 'c9et-a4',
            type: 'open',
            kind: 'explain',
            prompt: q('Giải thích ý nghĩa của kí hiệu "cồn 70°" và nêu hai ứng dụng có ích của ethylic alcohol trong đời sống.', 'Explain what "70° alcohol" means and give two beneficial everyday uses of ethylic alcohol.'),
            points: [
              q('Cồn 70°: có 70 mL ethylic alcohol nguyên chất trong 100 mL dung dịch (20 °C)', '70° means 70 mL pure ethylic alcohol per 100 mL solution at 20 °C'),
              q('2 ứng dụng có ích: dung dịch sát khuẩn, dung môi, xăng sinh học E5, điều chế acetic acid', '2 useful apps: antiseptic, solvent, E5 biofuel, or making acetic acid')
            ],
            model: q(
              'Cồn 70° nghĩa là trong 100 mL dung dịch ở 20 °C có chứa 70 mL ethylic alcohol nguyên chất. Trong đời sống, ethylic alcohol dùng làm dung dịch sát khuẩn y tế, làm dung môi trong mĩ phẩm/dược phẩm và phối trộn xăng sinh học E5.',
              '70° alcohol means 100 mL of solution at 20 °C contains 70 mL of pure ethanol. Ethylic alcohol is used in medical antiseptics, as a solvent in cosmetics/medicines, and blended into E5 biofuel.'
            ),
            explain: q('Nêu đúng định nghĩa độ cồn theo SGK và các ứng dụng tích cực của ethylic alcohol.', 'Gives the exact textbook alcohol degree definition and beneficial uses.')
          }
        ],
        mission: q(
          'Đọc nhãn chai cồn sát khuẩn hoặc nước rửa tay ở nhà để kiểm tra độ cồn (X° hoặc X% vol) và kiểm tra xem chai đã được đậy kín, đặt xa bếp lửa chưa.',
          'Read the label on home rubbing alcohol or hand sanitizer to check its % vol and verify it is tightly capped away from flames.'
        )
      },
      review: {
        cards: [
          { id: 'c9et-r1', front: q('Công thức phân tử và công thức cấu tạo của ethylic alcohol?', 'Molecular and structural formulas of ethylic alcohol?'), back: q('CTPT: C₂H₆O; CTCT thu gọn: CH₃–CH₂–OH (hay C₂H₅OH), có nhóm –OH đặc trưng.', 'Molecular: C₂H₆O; Structural: CH₃–CH₂–OH (C₂H₅OH), featuring the –OH group.') },
          { id: 'c9et-r2', front: q('Tính chất vật lí nổi bật của ethylic alcohol?', 'Key physical properties of ethylic alcohol?'), back: q('Chất lỏng không màu, mùi đặc trưng, vị cay, sôi 78,3 °C, D = 0,789 g/mL (20 °C), tan vô hạn trong nước.', 'Colorless liquid, distinct smell, b.p. 78.3 °C, D = 0.789 g/mL (20 °C), miscible in water.') },
          { id: 'c9et-r3', front: q('Độ cồn là gì? Cồn sát khuẩn thường có độ cồn bao nhiêu?', 'What is alcohol degree? What range is antiseptic?'), back: q('Số mL ethylic alcohol nguyên chất trong 100 mL dung dịch ở 20 °C. Cồn sát khuẩn: 60%–85% vol.', 'mL pure ethanol per 100 mL solution at 20 °C. Antiseptic range: 60%–85% vol.') },
          { id: 'c9et-r4', front: q('Viết phương trình cháy và phản ứng với Na của ethylic alcohol.', 'Write ethanol\'s combustion and sodium reaction equations.'), back: q('C₂H₅OH + 3O₂ → 2CO₂ + 3H₂O (t°); 2C₂H₅OH + 2Na → 2C₂H₅ONa + H₂.', 'C₂H₅OH + 3O₂ → 2CO₂ + 3H₂O; 2C₂H₅OH + 2Na → 2C₂H₅ONa + H₂.') },
          { id: 'c9et-r5', front: q('Hai phương pháp điều chế ethylic alcohol trong SGK?', 'Two textbook methods to produce ethylic alcohol?'), back: q('Lên men nguyên liệu chứa tinh bột (tinh bột → glucose → ethylic alcohol) và cộng nước vào ethylene (t°, H⁺).', 'Fermenting starch (starch → glucose → ethanol) and hydrating ethylene (heat, H⁺).') },
          { id: 'c9et-r6', front: q('Nêu các ứng dụng chính và tác hại của lạm dụng rượu bia.', 'Main uses of ethanol and harms of alcohol abuse?'), back: q('Ứng dụng: dung môi, sát khuẩn, xăng sinh học E5, điều chế acetic acid. Lạm dụng gây bệnh gan, dạ dày, thần kinh và tai nạn.', 'Uses: solvent, antiseptic, E5 fuel, making acetic acid. Abuse causes liver, stomach, nerve harm and accidents.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
