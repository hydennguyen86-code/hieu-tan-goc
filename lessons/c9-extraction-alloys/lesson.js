(function (root) {
  'use strict';
  var KL = root.KL, T = KL.svg.t;
  function q(vi, en) { return { vi: vi, en: en }; }
  function search(text) { return 'https://www.youtube.com/results?search_query=' + encodeURIComponent(text); }

  function figHook() {
    var inner = [
      '<rect x="14" y="14" width="156" height="184" rx="12" fill="#fef3c7" stroke="#d97706" stroke-width="2"/>',
      T(92, 42, 'Quặng trong đất đá', 'Ore in Earth\'s crust', { size: 15, weight: 700, fill: '#92400e' }),
      '<polygon points="56,128 92,72 128,128" fill="#cbd5e1" stroke="#475569" stroke-width="2.5"/>',
      T(92, 168, 'Al₂O₃, Fe₂O₃, ZnS', 'Al₂O₃, Fe₂O₃, ZnS', { size: 15, fill: '#78350f' }),

      '<rect x="190" y="14" width="156" height="184" rx="12" fill="#eff6ff" stroke="#2563eb" stroke-width="2"/>',
      T(268, 42, 'Vật dụng hợp kim', 'Alloy products', { size: 15, weight: 700, fill: '#1e40af' }),
      '<rect x="226" y="84" width="84" height="44" rx="8" fill="#93c5fd" stroke="#1d4ed8" stroke-width="2.5"/>',
      T(268, 168, 'Thép, inox, đuy-ra', 'Steel, inox, duralumin', { size: 15, fill: '#1d4ed8' })
    ];
    return '<svg viewBox="0 0 360 212" xmlns="http://www.w3.org/2000/svg">' + inner.join('') + '</svg>';
  }

  function figMethods() {
    var inner = [
      '<rect x="14" y="14" width="332" height="184" rx="12" fill="#f8fafc" stroke="#2563eb" stroke-width="2"/>',
      T(180, 40, '3 phương pháp tách theo độ hoạt động', '3 extraction methods by reactivity', { size: 15, weight: 700, fill: '#0f172a' }),
      '<rect x="26" y="64" width="96" height="118" rx="8" fill="#eff6ff" stroke="#2563eb" stroke-width="2"/>',
      T(74, 96, 'Mạnh (Al)', 'Strong (Al)', { size: 15, weight: 700, fill: '#1e40af' }),
      T(74, 144, 'ĐP nóng chảy', 'Electrolysis', { size: 15, fill: '#1d4ed8' }),
      '<rect x="132" y="64" width="96" height="118" rx="8" fill="#fef3c7" stroke="#d97706" stroke-width="2"/>',
      T(180, 96, 'TB (Fe, Zn)', 'Mid (Fe, Zn)', { size: 15, weight: 700, fill: '#92400e' }),
      T(180, 144, 'Nhiệt luyện', 'Pyro (C, CO)', { size: 15, fill: '#78350f' }),
      '<rect x="238" y="64" width="96" height="118" rx="8" fill="#ecfdf5" stroke="#10b981" stroke-width="2"/>',
      T(286, 96, 'Yếu (Ag)', 'Weak (Ag)', { size: 15, weight: 700, fill: '#065f46' }),
      T(286, 144, 'Thuỷ luyện', 'Hydro', { size: 15, fill: '#047857' })
    ];
    return '<svg viewBox="0 0 360 212" xmlns="http://www.w3.org/2000/svg">' + inner.join('') + '</svg>';
  }

  function figAlloys() {
    var inner = [
      '<rect x="14" y="14" width="332" height="184" rx="12" fill="#eff6ff" stroke="#2563eb" stroke-width="2"/>',
      T(180, 42, 'Các hợp kim phổ biến', 'Common alloys', { size: 15, weight: 700, fill: '#1e40af' }),
      '<rect x="28" y="66" width="144" height="50" rx="8" fill="#ffffff" stroke="#475569" stroke-width="2"/>',
      T(100, 92, 'Gang: 2–5% C', 'Cast iron: 2–5% C', { size: 15, weight: 700, fill: '#1e293b' }),
      '<rect x="188" y="66" width="144" height="50" rx="8" fill="#ffffff" stroke="#2563eb" stroke-width="2"/>',
      T(260, 92, 'Thép: < 2% C', 'Steel: < 2% C', { size: 15, weight: 700, fill: '#1d4ed8' }),
      '<rect x="28" y="130" width="144" height="50" rx="8" fill="#ffffff" stroke="#0f766e" stroke-width="2"/>',
      T(100, 156, 'Inox: + Cr, Ni', 'Inox: + Cr, Ni', { size: 15, weight: 700, fill: '#0f766e' }),
      '<rect x="188" y="130" width="144" height="50" rx="8" fill="#ffffff" stroke="#d97706" stroke-width="2"/>',
      T(260, 156, 'Đuy-ra: nền Al', 'Duralumin: Al base', { size: 15, weight: 700, fill: '#92400e' })
    ];
    return '<svg viewBox="0 0 360 212" xmlns="http://www.w3.org/2000/svg">' + inner.join('') + '</svg>';
  }

  function figBlastFurnace() {
    var inner = [
      '<rect x="14" y="14" width="156" height="184" rx="12" fill="#fef3c7" stroke="#d97706" stroke-width="2"/>',
      T(92, 42, 'Lò cao luyện gang', 'Blast furnace', { size: 15, weight: 700, fill: '#92400e' }),
      T(92, 96, 'Fe₂O₃ + 3CO → Fe', 'Fe₂O₃ + 3CO → Fe', { size: 15, fill: '#78350f' }),
      T(92, 152, 'CaO + SiO₂ → CaSiO₃', 'CaO + SiO₂ → slag', { size: 15, fill: '#78350f' }),

      '<rect x="190" y="14" width="156" height="184" rx="12" fill="#eff6ff" stroke="#2563eb" stroke-width="2"/>',
      T(268, 42, 'Lò thổi luyện thép', 'Steel converter', { size: 15, weight: 700, fill: '#1e40af' }),
      T(268, 96, 'Thổi khí O₂ vào gang', 'Blow O₂ into iron', { size: 15, fill: '#1d4ed8' }),
      T(268, 152, 'Giảm C, Si, Mn', 'Lower C, Si, Mn', { size: 15, fill: '#1d4ed8' })
    ];
    return '<svg viewBox="0 0 360 212" xmlns="http://www.w3.org/2000/svg">' + inner.join('') + '</svg>';
  }

  function figSummaryMap() {
    var inner = [
      '<rect x="86" y="12" width="188" height="50" rx="12" fill="#e0e7ff" stroke="#4f46e5" stroke-width="2.5"/>',
      T(180, 34, 'Tách KL & Hợp kim', 'Extraction & Alloys', { size: 16, weight: 700, fill: '#312e81' }),
      '<line x1="130" y1="62" x2="88" y2="110" stroke="#475569" stroke-width="2.5"/>',
      '<line x1="230" y1="62" x2="272" y2="110" stroke="#475569" stroke-width="2.5"/>',
      '<rect x="14" y="112" width="148" height="86" rx="10" fill="#fef3c7" stroke="#d97706" stroke-width="2"/>',
      T(88, 142, 'Tách kim loại', 'Metal extraction', { size: 15, weight: 700, fill: '#92400e' }),
      T(88, 174, 'ĐP · Nhiệt · Thuỷ', 'Electro · Pyro · Hydro', { size: 15, fill: '#78350f' }),
      '<rect x="198" y="112" width="148" height="86" rx="10" fill="#ecfdf5" stroke="#10b981" stroke-width="2"/>',
      T(272, 142, 'Hợp kim', 'Alloys', { size: 15, weight: 700, fill: '#065f46' }),
      T(272, 174, 'Cứng, bền, khó gỉ', 'Hard, durable', { size: 15, fill: '#047857' })
    ];
    return '<svg viewBox="0 0 360 212" xmlns="http://www.w3.org/2000/svg">' + inner.join('') + '</svg>';
  }

  function figKpCard(bg, st, vi, en) {
    return '<svg viewBox="0 0 320 140" xmlns="http://www.w3.org/2000/svg">' +
      '<rect x="12" y="12" width="296" height="116" rx="14" fill="' + bg + '" stroke="' + st + '" stroke-width="2.5"/>' +
      T(160, 62, vi, en, { size: 17, weight: 700, fill: '#0f172a' }) +
      '</svg>';
  }

  function figConnectSeries() {
    var inner = [
      '<rect x="14" y="16" width="148" height="162" rx="12" fill="#eff6ff" stroke="#2563eb" stroke-width="2"/>',
      T(88, 48, 'Dãy hoạt động (B19)', 'Activity series (L19)', { size: 15, weight: 700, fill: '#1e40af' }),
      T(88, 112, 'Na, Al > Zn, Fe > Ag', 'Na, Al > Zn, Fe > Ag', { size: 15, fill: '#1d4ed8' }),
      '<line x1="166" y1="97" x2="192" y2="97" stroke="#334155" stroke-width="3"/>',
      '<polygon points="195,97 185,91 185,103" fill="#334155"/>',
      '<rect x="198" y="16" width="148" height="162" rx="12" fill="#fef3c7" stroke="#d97706" stroke-width="2"/>',
      T(272, 48, 'Cách tách (Bài 20)', 'Extraction (L20)', { size: 15, weight: 700, fill: '#92400e' }),
      T(272, 112, 'Chọn ĐP / Nhiệt / Thuỷ', 'Pick Electro/Pyro/Hydro', { size: 15, fill: '#78350f' })
    ];
    return '<svg viewBox="0 0 360 194" xmlns="http://www.w3.org/2000/svg">' + inner.join('') + '</svg>';
  }

  KL.registerLesson({
    id: 'c9-extraction-alloys',
    version: 1,
    minutes: 30,
    summary: q(
      'Làm sao tách nhôm, sắt, kẽm ra khỏi quặng đá, và vì sao cầu thép hay vỏ máy bay lại dùng hợp kim?',
      'How do we extract Al, Fe, Zn from rock ores, and why do bridges and planes rely on alloys?'
    ),
    terms: [
      { vi: 'quặng', en: 'ore' },
      { vi: 'điện phân nóng chảy', en: 'molten electrolysis' },
      { vi: 'nhiệt luyện', en: 'pyrometallurgy' },
      { vi: 'thuỷ luyện', en: 'hydrometallurgy' },
      { vi: 'hợp kim', en: 'alloy' },
      { vi: 'gang và thép', en: 'cast iron and steel' }
    ],
    videos: [
      { kind: 'video', lang: 'vi', source: 'vninfographic', verified: '2026-12-17', title: { vi: 'Tách kim loại, hợp kim', en: 'Extracting metals, alloys' }, url: 'https://www.youtube.com/watch?v=V419IaDyDGg' },
      { kind: 'video', lang: 'vi', source: 'VietJack THPT Official', verified: '2026-12-17', title: { vi: 'Gang, thép, hợp kim', en: 'Cast iron, steel, alloys' }, url: 'https://www.youtube.com/watch?v=3D1Kk-Cz4hc' },
      { kind: 'video', lang: 'vi', source: 'Học trực tuyến OLM', verified: '2026-12-17', title: { vi: 'Phương pháp tách kim loại', en: 'Methods of extracting metals' }, url: 'https://www.youtube.com/watch?v=XT0Ky7QWKi8' },
      { kind: 'search', lang: 'en', source: 'YouTube', title: q('Tách kim loại theo dãy hoạt động (tiếng Anh)', 'Extracting metals using reactivity series (English)'), url: search('extracting metals reactivity series electrolysis reduction') },
      { kind: 'search', lang: 'en', source: 'YouTube', title: q('Hợp kim và luyện thép (tiếng Anh)', 'Alloys steel and blast furnace (English)'), url: search('alloys steel duralumin blast furnace chemistry') }
    ],
    steps: {
      hook: {
        scenario: q(
          'Trong tự nhiên, sắt và nhôm nằm lẫn trong quặng đá như hematite hay bauxite. Con người tách chúng ra bằng cách nào, và vì sao ít dùng sắt tinh khiết mà lại dùng gang, thép?',
          'In nature, iron and aluminium sit locked in ores like hematite and bauxite. How do we extract them, and why use steel or cast iron instead of pure iron?'
        ),
        figure: {
          svg: figHook(),
          alt: q('Từ quặng chứa Al₂O₃, Fe₂O₃, ZnS tách ra kim loại rồi pha chế thành hợp kim như thép, inox, đuy-ra.', 'Ores containing Al₂O₃, Fe₂O₃, ZnS yield metals that are made into alloys like steel, inox, and duralumin.')
        },
        prompt: q('Yếu tố nào quyết định việc chọn phương pháp hoá học để tách một kim loại ra khỏi hợp chất trong quặng?', 'What decides which chemical method is used to extract a metal from its ore?'),
        options: [
          { text: q('Mức độ hoạt động hoá học của kim loại đó', 'The chemical reactivity of that metal') },
          { text: q('Màu sắc đậm hay nhạt của hòn đá quặng bên ngoài', 'How dark or light the ore rock looks') },
          { text: q('Độ sâu của mỏ quặng nằm dưới lòng đất', 'How deep underground the ore deposit lies') }
        ],
        answer: 0,
        reveal: q(
          'Chính xác! Kim loại mạnh (Na, Ca, Mg, Al) dùng điện phân nóng chảy; trung bình (Fe, Zn) dùng nhiệt luyện; yếu (Ag, Au) có thể dùng thuỷ luyện.',
          'Exactly! Highly active metals (Na, Ca, Mg, Al) use molten electrolysis; moderate ones (Fe, Zn) use pyrometallurgy; weak ones (Ag, Au) can use hydrometallurgy.'
        )
      },
      explore: {
        intro: q(
          'Chọn từng kim loại trong bảng để xem nhóm hoạt động, quặng, phương pháp tách và phương trình mẫu theo SGK.',
          'Select each metal to see its activity group, ore, extraction method, and textbook reaction equation.'
        ),
        widget: 'c9-extraction-alloys/metal-extractor',
        tasks: [
          { id: 'c9ea-t1', auto: true, text: q('So sánh phương pháp tách Al (mạnh) với Fe hoặc Zn (trung bình).', 'Compare how Al (highly active) is extracted versus Fe or Zn (moderate).') },
          { id: 'c9ea-t2', auto: true, text: q('Thử đủ cả 3 nhóm kim loại (mạnh, trung bình, yếu) để thấy đủ 3 phương pháp.', 'Test all 3 reactivity groups (strong, moderate, weak) to view all 3 methods.') }
        ]
      },
      why: {
        blocks: [
          {
            type: 'chain',
            title: q('Tách kim loại, hợp kim và quy trình luyện gang thép', 'Metal extraction, alloys, and iron-steel production'),
            items: [
              {
                svg: figMethods(),
                alt: q('Ba phương pháp tách: điện phân nóng chảy (Al), nhiệt luyện (Fe, Zn), thuỷ luyện (Ag).', 'Three methods: molten electrolysis (Al), pyrometallurgy (Fe, Zn), hydrometallurgy (Ag).'),
                text: q('Sau làm giàu quặng: điện phân nóng chảy tách Al; nhiệt luyện tách Fe, Zn; thuỷ luyện tách Ag.', 'After ore enrichment: electrolysis yields Al; pyrometallurgy yields Fe, Zn; hydrometallurgy yields Ag.')
              },
              {
                svg: figAlloys(),
                alt: q('Bốn hợp kim phổ biến: gang (2–5% C), thép (<2% C), inox (+Cr, Ni), đuy-ra (nền Al).', 'Four common alloys: cast iron (2–5% C), steel (<2% C), inox (+Cr, Ni), duralumin (Al base).'),
                text: q('Hợp kim chứa kim loại cơ bản cùng nguyên tố khác, thường cứng, bền và chống gỉ tốt hơn.', 'Alloys combine a base metal with other elements, usually harder, stronger, and more rust-resistant.')
              },
              {
                svg: figBlastFurnace(),
                alt: q('Lò cao khử Fe₂O₃ bằng CO và tạo xỉ CaSiO₃ ra gang; lò thổi dùng O₂ giảm C, Si, Mn tạo thép.', 'Blast furnace reduces Fe₂O₃ with CO and forms CaSiO₃ slag for cast iron; converter blows O₂ for steel.'),
                text: q('Luyện gang dùng lò cao với CO khử Fe₂O₃; luyện thép thổi O₂ để giảm bớt tạp chất trong gang.', 'Cast iron uses CO to reduce Fe₂O₃ in a blast furnace; steelmaking blows O₂ to lower impurities.')
              }
            ]
          },
          {
            type: 'text',
            text: q(
              'Điện phân Al₂O₃ thêm cryolite để hạ nhiệt độ nóng chảy, tiết kiệm năng lượng. Tách kẽm từ ZnS cần đốt thành ZnO rồi khử bằng C.',
              'Cryolite lowers the melting point of Al₂O₃ to save energy. Extracting zinc from ZnS roasts it to ZnO first, then reduces with C.'
            )
          },
          {
            type: 'callout',
            kind: 'warning',
            text: q(
              'Khí thải luyện kim có thể chứa CO độc hại, CO₂, SO₂ gây ô nhiễm và mưa acid; tuyệt đối không tự thử phản ứng đốt hoặc nung hoá chất ở nhà.',
              'Smelting exhaust can contain toxic CO, CO₂, and SO₂; never attempt burning or high-heat chemical reactions at home.'
            )
          },
          {
            type: 'check',
            question: {
              id: 'c9ea-c1',
              type: 'mcq',
              prompt: q('Trong sản xuất nhôm từ quặng bauxite (Al₂O₃), vì sao phải thêm cryolite vào bể điện phân nóng chảy?', 'In producing aluminium from bauxite (Al₂O₃), why is cryolite added to the molten electrolysis cell?'),
              options: [
                { text: q('Hạ nhiệt độ nóng chảy của Al₂O₃, tiết kiệm điện', 'Lower Al₂O₃ melting point to save energy'), correct: true, feedback: q('Chính xác! Cryolite giúp hạ nhiệt độ nóng chảy của hỗn hợp Al₂O₃ nên tiết kiệm rất nhiều điện năng.', 'Correct! Cryolite lowers the melting temperature of Al₂O₃, saving substantial energy.') },
                { text: q('Để cryolite khử trực tiếp Al₂O₃ thành nhôm mà không cần điện', 'So cryolite directly reduces Al₂O₃ without electricity'), feedback: q('Vẫn phải điện phân nóng chảy (2Al₂O₃ → 4Al + 3O₂), cryolite không thay thế dòng điện.', 'Molten electrolysis is still required; cryolite does not replace electrical current.') },
                { text: q('Để tạo ra hợp kim đuy-ra ngay bên trong bể điện phân', 'To form duralumin alloy directly inside the cell'), feedback: q('Đuy-ra là hợp kim của Al với Cu, Mn, Mg pha chế riêng, không tạo từ cryolite.', 'Duralumin mixes Al with Cu, Mn, Mg separately, not from cryolite.') },
                { text: q('Để ngăn không cho khí oxygen thoát ra ở cực dương', 'To stop oxygen gas from forming at the anode'), feedback: q('Phản ứng điện phân vẫn giải phóng khí O₂ ở cực dương than chì.', 'Electrolysis still releases O₂ gas at the graphite anode.') }
              ],
              explain: q('Cryolite được thêm vào bể điện phân nóng chảy Al₂O₃ để hạ nhiệt độ nóng chảy, nhờ đó tiết kiệm năng lượng.', 'Cryolite lowers the melting point of Al₂O₃ during electrolysis, saving energy.')
            }
          }
        ]
      },
      summary: {
        figure: {
          svg: figSummaryMap(),
          alt: q('Sơ đồ tóm tắt 3 phương pháp tách kim loại và ưu điểm của hợp kim.', 'Concept map of 3 metal extraction methods and alloy advantages.'),
          caption: q('Tách kim loại từ quặng và ứng dụng hợp kim.', 'Metal extraction and alloy uses.')
        },
        keyPoints: [
          {
            svg: figKpCard('#eff6ff', '#2563eb', 'Al: ĐP nóng chảy', 'Al: Molten electrolysis'),
            alt: q('Tách Al bằng điện phân nóng chảy Al₂O₃.', 'Extract Al by molten electrolysis of Al₂O₃.'),
            text: q('2Al₂O₃ → 4Al + 3O₂ (đpnc, cryolite).', '2Al₂O₃ → 4Al + 3O₂ (molten, cryolite).')
          },
          {
            svg: figKpCard('#fef3c7', '#d97706', 'Fe, Zn: Nhiệt luyện', 'Fe, Zn: Pyrometallurgy'),
            alt: q('Tách Fe từ Fe₂O₃ bằng CO; tách Zn từ ZnS qua ZnO rồi khử bằng C.', 'Extract Fe from Fe₂O₃ with CO; Zn from ZnS via ZnO with C.'),
            text: q('Fe₂O₃ + 3CO → 2Fe + 3CO₂; ZnO + C → Zn + CO.', 'Fe₂O₃ + 3CO → 2Fe + 3CO₂; ZnO + C → Zn + CO.')
          },
          {
            svg: figKpCard('#ecfdf5', '#10b981', 'Hợp kim: bền, khó gỉ', 'Alloys: strong, rust-resistant'),
            alt: q('Hợp kim bền cứng và chống ăn mòn tốt hơn kim loại nguyên chất.', 'Alloys are harder and more corrosion-resistant.'),
            text: q('Gang, thép, inox, đuy-ra bền cứng hơn KL nguyên chất.', 'Cast iron, steel, inox, duralumin beat pure metals.')
          },
          {
            svg: figKpCard('#f3e8ff', '#9333ea', 'Gang (2–5% C) → Thép', 'Cast iron → Steel (<2% C)'),
            alt: q('Luyện gang ở lò cao và thổi oxygen luyện thép.', 'Smelt cast iron in blast furnace and blow O₂ for steel.'),
            text: q('Thổi O₂ vào gang lỏng giảm C (<2%) thu thép.', 'Blowing O₂ lowers C (<2%) to turn cast iron into steel.')
          }
        ],
        links: [
          {
            lesson: 'c9-metals',
            note: q(
              'Vị trí kim loại trong dãy hoạt động hoá học (Bài 19) quyết định trực tiếp phương pháp tách điện phân, nhiệt luyện hay thuỷ luyện.',
              'A metal\'s position in the activity series (Lesson 19) directly determines whether to use electrolysis, pyrometallurgy, or hydrometallurgy.'
            )
          }
        ]
      },
      practice: {
        questions: [
          {
            id: 'c9ea-p1',
            type: 'mcq',
            kind: 'find-error',
            prompt: q(
              'Minh nói: "Vì than cốc khử được Fe₂O₃ thành sắt nên ta cũng dùng than cốc nung với Na₂O ở nhiệt độ cao để tách kim loại natri (Na)." Minh sai ở đâu?',
              'Minh says: "Since coke reduces Fe₂O₃ to iron, we can heat Na₂O with coke to extract sodium (Na)." What is wrong?'
            ),
            options: [
              { text: q('Na hoạt động hoá học mạnh nên phải dùng điện phân nóng chảy', 'Na is highly active and requires molten electrolysis'), correct: true, feedback: q('Chính xác! Nhiệt luyện bằng C/CO chỉ dùng cho kim loại trung bình (Fe, Zn), không tách được kim loại mạnh như Na, Al.', 'Correct! Coke/CO reduction works for moderate metals (Fe, Zn), not highly active ones like Na or Al.') },
              { text: q('Na là kim loại hoạt động yếu nên chỉ cần đãi trong cát như vàng', 'Na is weak so it can simply be panned from sand like gold'), feedback: q('Ngược lại, Na đứng đầu dãy hoạt động hoá học nên không tồn tại tự do trong tự nhiên.', 'Na sits near the top of the activity series and never occurs free in nature.') },
              { text: q('Than cốc không thể khử được bất kì oxide kim loại nào', 'Coke cannot reduce any metal oxide at all'), feedback: q('Than cốc (C) và CO vẫn khử tốt các oxide kim loại trung bình như Fe₂O₃ và ZnO.', 'Carbon and CO effectively reduce moderate metal oxides like Fe₂O₃ and ZnO.') },
              { text: q('Na được tách bằng phương pháp thuỷ luyện trong dung dịch nước', 'Na is extracted by hydrometallurgy in aqueous solution'), feedback: q('Na phản ứng mãnh liệt với nước nên không thể tách bằng thuỷ luyện.', 'Na reacts violently with water, so hydrometallurgy is impossible.') }
            ],
            explain: q('Kim loại hoạt động mạnh (Na, Ca, Mg, Al) không tách được bằng nhiệt luyện mà phải dùng điện phân nóng chảy.', 'Highly active metals (Na, Ca, Mg, Al) require molten electrolysis, not carbon reduction.')
          },
          {
            id: 'c9ea-p2',
            type: 'mcq',
            kind: 'what-if',
            prompt: q('Nếu quặng kẽm là sphalerite (chứa ZnS) được trộn ngay với than cốc để nung mà bỏ qua bước đốt trong không khí, điều gì thiếu?', 'If sphalerite ore (ZnS) is heated directly with carbon without roasting in air first, what step is missing?'),
            options: [
              { text: q('Chưa chuyển ZnS thành ZnO để carbon khử lấy kẽm', 'ZnS has not yet been converted into ZnO for carbon to reduce'), correct: true, feedback: q('Đúng! Cần đốt 2ZnS + 3O₂ → 2ZnO + 2SO₂ trước, rồi mới khử ZnO + C → Zn + CO.', 'Right! Roasting 2ZnS + 3O₂ → 2ZnO + 2SO₂ must happen before ZnO + C → Zn + CO.') },
              { text: q('Chưa thêm cryolite để hạ nhiệt độ nóng chảy của ZnS', 'Cryolite was not added to melt ZnS'), feedback: q('Cryolite dùng cho điện phân nóng chảy Al₂O₃, không dùng cho tách kẽm.', 'Cryolite is for Al₂O₃ electrolysis, not zinc smelting.') },
              { text: q('Chưa hoà tan ZnS trong nước cất để điện phân dung dịch', 'ZnS was not dissolved in pure water for electrolysis'), feedback: q('Tách kẽm từ ZnS trong công nghiệp đi theo hai bước nhiệt luyện: đốt thành ZnO rồi khử bằng C.', 'Industrial zinc extraction uses two pyrometallurgical steps: roast to ZnO, then reduce with C.') },
              { text: q('Chưa thổi khí CO₂ vào lò để tạo lớp xỉ CaSiO₃', 'CO₂ was not blown in to make CaSiO₃ slag'), feedback: q('Tạo xỉ CaSiO₃ từ đá vôi là bước trong lò cao luyện gang từ quặng sắt.', 'CaSiO₃ slag from limestone belongs to blast-furnace cast iron production.') }
            ],
            explain: q('Tách kẽm từ ZnS gồm 2 bước: đốt ZnS trong O₂ tạo ZnO, sau đó khử ZnO bằng C ở nhiệt độ cao.', 'Extracting Zn from ZnS takes two steps: roast ZnS in O₂ to ZnO, then reduce ZnO with C.')
          },
          {
            id: 'c9ea-p3',
            type: 'mcq',
            kind: 'connect',
            figure: {
              svg: figConnectSeries(),
              alt: q('Sơ đồ nối Dãy hoạt động hoá học Bài 19 (Na, Al > Zn, Fe > Ag) với 3 phương pháp tách kim loại Bài 20.', 'Diagram linking Lesson 19 Activity Series with Lesson 20 extraction methods.')
            },
            prompt: q('Kết nối với Bài 19 (Dãy hoạt động hoá học), trong phương pháp thuỷ luyện tách bạc (Ag) khỏi dung dịch muối bạc, ta dùng kim loại nào đẩy Ag ra?', 'Connecting to Lesson 19 (Activity series), in hydrometallurgy to extract silver (Ag) from a silver salt solution, what metal displaces Ag?'),
            options: [
              { text: q('Kim loại mạnh hơn Ag (như Cu, Zn, Fe)', 'A metal more active than Ag (Cu, Zn, Fe)'), correct: true, feedback: q('Tuyệt vời! Kim loại đứng trước Ag đẩy được Ag ra khỏi dung dịch muối tan.', 'Great! A metal above Ag in the series displaces Ag from its soluble salt.') },
              { text: q('Kim loại yếu hơn Ag như vàng (Au) để không làm lẫn tạp chất', 'A weaker metal than Ag such as gold (Au) to avoid impurities'), feedback: q('Vàng đứng sau bạc nên không đẩy được bạc ra khỏi dung dịch muối.', 'Gold is below silver and cannot displace Ag from solution.') },
              { text: q('Kim loại kiềm như Na để đẩy trực tiếp Ag trong dung dịch nước', 'An alkali metal like Na to displace Ag in water'), feedback: q('Na phản ứng ngay với nước trong dung dịch, không dùng để đẩy Ag trong thuỷ luyện.', 'Na reacts directly with water rather than cleanly displacing Ag.') },
              { text: q('Dùng khí carbon dioxide sục vào dung dịch muối bạc', 'Bubbling carbon dioxide gas into the silver salt solution'), feedback: q('CO₂ là phi kim oxide, không đẩy được kim loại bạc ra khỏi dung dịch muối.', 'CO₂ is an acidic oxide and cannot displace silver metal.') }
            ],
            explain: q('Trong thuỷ luyện, hợp chất kim loại yếu (như Ag) được chuyển thành muối tan rồi dùng kim loại mạnh hơn đẩy ra.', 'In hydrometallurgy, a weak metal compound is converted to a soluble salt and displaced by a more active metal.')
          },
          {
            id: 'c9ea-p4',
            type: 'mcq',
            kind: 'explain',
            prompt: q('Trong lò cao sản xuất gang từ quặng hematite (Fe₂O₃), than cốc và đá vôi (CaCO₃), đá vôi có vai trò chính là gì?', 'In a blast furnace producing cast iron from hematite (Fe₂O₃), coke, and limestone (CaCO₃), what is limestone\'s main role?'),
            options: [
              { text: q('Tạo CaO kết hợp SiO₂ thành xỉ CaSiO₃', 'Forms CaO to bind SiO₂ into CaSiO₃ slag'), correct: true, feedback: q('Chuẩn xác! CaO + SiO₂ → CaSiO₃ tạo lớp xỉ nhẹ nổi lên trên gang lỏng để tháo ra ngoài.', 'Spot on! CaO + SiO₂ → CaSiO₃ forms light slag that floats above molten cast iron for removal.') },
              { text: q('Trực tiếp khử Fe₂O₃ thành sắt lỏng ở đáy lò cao', 'Directly reduces Fe₂O₃ into molten iron at the furnace bottom'), feedback: q('Chất khử Fe₂O₃ trong lò cao là khí CO sinh ra từ than cốc.', 'CO gas produced from coke is what reduces Fe₂O₃.') },
              { text: q('Cung cấp nguyên tố chromium để biến gang thành thép inox', 'Supplies chromium to turn cast iron into stainless steel'), feedback: q('Đá vôi là CaCO₃, không chứa chromium.', 'Limestone is CaCO₃ and contains no chromium.') },
              { text: q('Làm nguội lò cao để gang đông đặc ngay trong lò', 'Cools the furnace so cast iron solidifies inside'), feedback: q('Lò cao cần nhiệt độ rất cao để duy trì phản ứng và giữ gang ở trạng thái lỏng.', 'Blast furnaces stay very hot so reactions proceed and cast iron stays molten.') }
            ],
            explain: q('Đá vôi phân huỷ thành CaO, kết hợp với SiO₂ trong quặng tạo xỉ CaSiO₃ nhẹ nổi lên trên để tách bỏ tạp chất.', 'Limestone breaks down to CaO, combining with SiO₂ to form floating CaSiO₃ slag.')
          },
          {
            id: 'c9ea-p5',
            type: 'mcq',
            kind: 'explain',
            prompt: q('So sánh gang và thép về thành phần carbon và tính chất cơ bản theo SGK:', 'Compare cast iron and steel in carbon content and key properties according to the textbook:'),
            options: [
              { text: q('Gang (2–5% C) cứng giòn; thép (< 2% C) chịu lực tốt', 'Cast iron (2–5% C) brittle; steel (< 2% C) strong'), correct: true, feedback: q('Chính xác! Vì vậy gang dùng đúc chi tiết máy, nắp cống; còn thép dùng trong xây dựng, giao thông.', 'Correct! That is why cast iron is cast into pipes/manhole covers while steel builds bridges and frames.') },
              { text: q('Gang chứa dưới 2% C và dẻo; thép chứa 2%–5% C và rất giòn', 'Cast iron has < 2% C and is ductile; steel has 2%–5% C and is brittle'), feedback: q('Em bị đảo ngược hàm lượng carbon giữa gang và thép rồi.', 'You reversed the carbon contents of cast iron and steel.') },
              { text: q('Gang là hợp chất hoá học tinh khiết còn thép là đơn chất sắt nguyên chất', 'Cast iron is a pure chemical compound while steel is pure iron element'), feedback: q('Cả gang và thép đều là hợp kim của sắt với carbon và một số nguyên tố khác.', 'Both cast iron and steel are alloys of iron with carbon and other elements.') },
              { text: q('Gang và thép có thành phần giống hệt nhau, chỉ khác màu sơn bên ngoài', 'Cast iron and steel have identical composition, differing only in paint'), feedback: q('Khác biệt về hàm lượng carbon và tạp chất quyết định sự khác biệt rõ rệt về độ giòn và độ đàn hồi.', 'Different carbon and impurity levels strongly change brittleness and strength.') }
            ],
            explain: q('Gang chứa 2%–5% C nên cứng và giòn; thép chứa dưới 2% C nên cứng, đàn hồi và chịu lực tốt.', 'Cast iron (2%–5% C) is hard and brittle; steel (< 2% C) is strong, elastic, and load-bearing.')
          },
          {
            id: 'c9ea-p6',
            type: 'numeric',
            kind: 'compute',
            prompt: q(
              'Ví dụ minh hoạ: Trong phản ứng nhiệt luyện sắt Fe₂O₃ + 3CO → 2Fe + 3CO₂ (t°), để tách được 6 mol nguyên tử Fe cần tối thiểu bao nhiêu mol khí CO?',
              'Example: In Fe₂O₃ + 3CO → 2Fe + 3CO₂ (heat), what is the minimum number of moles of CO needed to produce 6 mol of Fe?'
            ),
            answer: 9,
            unit: q('mol', 'mol'),
            wrongFeedback: q('Theo phương trình, 3 mol CO tạo ra 2 mol Fe. Vậy để tạo 6 mol Fe cần 6 × 3 : 2 = 9 mol CO.', 'By the equation, 3 mol CO gives 2 mol Fe. For 6 mol Fe, you need 6 × 3 / 2 = 9 mol CO.'),
            explain: q('Tỉ lệ mol CO : Fe = 3 : 2, nên 6 mol Fe cần 6 × 3 : 2 = 9 mol CO.', 'The CO : Fe mole ratio is 3 : 2, so 6 mol Fe requires 6 × 3 / 2 = 9 mol CO.')
          }
        ]
      },
      apply: {
        intro: q('Vận dụng kiến thức về hợp kim và luyện gang thép vào chọn vật liệu thực tế.', 'Apply knowledge of alloys and smelting to real-world material choices.'),
        questions: [
          {
            id: 'c9ea-a1',
            type: 'mcq',
            kind: 'real-world',
            prompt: q('Kĩ sư hàng không cần vật liệu chế tạo vỏ máy bay vừa nhẹ như nhôm vừa bền cứng hơn nhôm nguyên chất nhiều lần. Họ nên chọn hợp kim nào?', 'Aerospace engineers need an aircraft body material as light as aluminium yet much stronger and harder. Which alloy fits?'),
            options: [
              { text: q('Đuy-ra (hợp kim nền nhôm)', 'Duralumin (aluminium alloy)'), correct: true, feedback: q('Đúng chuẩn! Đuy-ra nhẹ tương đương nhôm nhưng bền cứng hơn nhiều, chuyên dùng chế tạo máy bay, ô tô.', 'Spot on! Duralumin matches aluminium\'s lightness while being far stronger, ideal for aircraft and cars.') },
              { text: q('Gang (hợp kim sắt chứa 2%–5% carbon)', 'Cast iron (iron alloy with 2%–5% carbon)'), feedback: q('Gang rất nặng và giòn, chỉ hợp đúc bệ máy, nắp cống, không dùng làm vỏ máy bay.', 'Cast iron is heavy and brittle—good for manhole covers, not aircraft skins.') },
              { text: q('Nhôm nguyên chất hoàn toàn không pha nguyên tố nào', 'Pure unalloyed aluminium'), feedback: q('Nhôm nguyên chất khá mềm, không đủ cứng và chịu lực như hợp kim đuy-ra.', 'Pure aluminium is relatively soft compared with duralumin.') },
              { text: q('Hợp kim Wood nóng chảy ở 55,5 °C', 'Wood\'s metal melting at 55.5 °C'), feedback: q('Hợp kim Wood nóng chảy rất thấp, chỉ dùng cho đầu phun dập lửa tự động, không chịu nhiệt cho máy bay.', 'Wood\'s alloy melts at 55.5 °C for fire sprinklers, never aircraft structures.') }
            ],
            explain: q('Đuy-ra (duralumin) có kim loại cơ bản là nhôm, nhẹ tương đương nhôm nhưng bền và cứng hơn nhiều nên dùng chế tạo máy bay, ô tô.', 'Duralumin is an aluminium alloy nearly as light as Al yet much stronger and harder, used in aircraft and cars.')
          },
          {
            id: 'c9ea-a2',
            type: 'mcq',
            kind: 'real-world',
            prompt: q('Vì sao dao kéo y tế, bồn rửa và nồi gia dụng thường làm bằng inox thay vì thép thường hoặc sắt tinh khiết?', 'Why are medical instruments, sinks, and cookware made of stainless steel (inox) instead of regular steel or pure iron?'),
            options: [
              { text: q('Inox chứa thêm Cr, Ni nên cứng và rất khó bị gỉ sét', 'Inox adds Cr and Ni, making it hard and highly rust-resistant'), correct: true, feedback: q('Chính xác! Inox là thép đặc biệt có thêm chromium và nickel giúp chống ăn mòn, giữ vệ sinh.', 'Correct! Adding chromium and nickel makes stainless steel hard and corrosion-resistant.') },
              { text: q('Inox có nhiệt độ nóng chảy thấp hơn nước sôi nên dễ đúc', 'Inox melts below boiling water so it is easy to cast'), feedback: q('Inox có nhiệt độ nóng chảy rất cao, hoàn toàn không chảy khi đun nấu.', 'Inox has a very high melting point and does not melt during cooking.') },
              { text: q('Inox không chứa nguyên tố sắt nên không bao giờ bị ăn mòn', 'Inox contains no iron at all so it never corrodes'), feedback: q('Kim loại cơ bản của inox vẫn là sắt, chỉ thêm carbon, chromium, nickel.', 'Iron is still the base metal of stainless steel.') },
              { text: q('Inox nhẹ hơn nhôm và nổi được trên mặt nước', 'Inox is lighter than aluminium and floats on water'), feedback: q('Inox có nền sắt nên nặng hơn nhôm nhiều và chìm trong nước.', 'Iron-based inox is much denser than aluminium and sinks in water.') }
            ],
            explain: q('Inox là loại thép đặc biệt có thêm Cr, Ni giúp vật liệu cứng và khó bị gỉ, phù hợp đồ gia dụng và dụng cụ y tế.', 'Stainless steel (inox) adds Cr and Ni to iron and carbon for hardness and rust resistance.')
          },
          {
            id: 'c9ea-a3',
            type: 'mcq',
            kind: 'real-world',
            prompt: q('Trong lò thổi luyện thép từ gang lỏng, người ta thổi khí oxygen vào gang nóng chảy nhằm mục đích chính là gì?', 'In a basic oxygen steel converter, what is the main purpose of blowing oxygen gas into molten cast iron?'),
            options: [
              { text: q('Oxi hoá giảm bớt C, Si, Mn tạo khí và xỉ', 'Oxidizes excess C, Si, Mn into gas and slag'), correct: true, feedback: q('Rất chuẩn! Đốt cháy bớt C, Si, Mn giúp hàm lượng carbon giảm xuống dưới 2% tạo thành thép.', 'Spot on! Burning off excess C, Si, and Mn lowers carbon below 2% to produce steel.') },
              { text: q('Thêm nhiều carbon hơn vào gang để tăng độ giòn của thép', 'Adds more carbon to cast iron to make steel more brittle'), feedback: q('Ngược lại, thép cần ít carbon hơn gang (< 2% C) để tăng độ đàn hồi và chịu lực.', 'Steel needs less carbon than cast iron (< 2% C) for elasticity and strength.') },
              { text: q('Chuyển toàn bộ sắt lỏng thành quặng iron(III) oxide trở lại', 'Turns all molten iron back into iron(III) oxide ore'), feedback: q('Mục tiêu là đốt bớt tạp chất C, Si, Mn chứ không phải biến sắt thành quặng.', 'The goal is removing impurities, not turning the iron back into ore.') },
              { text: q('Làm nguội nhanh gang lỏng thành các tấm sắt nguyên chất', 'Rapidly cools molten cast iron into pure iron sheets'), feedback: q('Phản ứng với oxygen toả nhiệt, giữ kim loại lỏng để tách tạp chất thành thép.', 'Oxidation releases heat, keeping the bath molten while refining it into steel.') }
            ],
            explain: q('Thổi khí O₂ vào gang lỏng đốt cháy bớt các tạp chất C, Si, Mn thành oxide khí (CO₂, SO₂) và xỉ rắn (SiO₂, MnO) để thu được thép.', 'Blowing O₂ oxidizes impurities (C, Si, Mn) into gases and slag, refining cast iron into steel.')
          },
          {
            id: 'c9ea-a4',
            type: 'open',
            kind: 'explain',
            prompt: q('Giải thích vì sao trong thực tế kim loại thường được dùng dưới dạng hợp kim hơn là kim loại nguyên chất, và nêu hai ví dụ hợp kim kèm ứng dụng.', 'Explain why metals are usually used as alloys rather than pure metals in practice, and give two alloy examples with uses.'),
            points: [
              q('Hợp kim cứng hơn, bền hơn, chống ăn mòn và gỉ sét tốt hơn kim loại nguyên chất', 'Alloys are harder, stronger, and resist corrosion better than pure metals'),
              q('Nêu 2 ví dụ đúng SGK: thép (xây dựng), inox (gia dụng/y tế) hoặc đuy-ra (máy bay)', 'Give 2 textbook examples: steel (construction), inox (cookware/medical), or duralumin (planes)')
            ],
            model: q(
              'Hợp kim thường có độ cứng, độ bền và khả năng chống ăn mòn, gỉ sét vượt trội so với kim loại nguyên chất. Ví dụ: thép (nền sắt, < 2% C) cứng, đàn hồi, chịu lực tốt nên dùng làm cầu đường, nhà cửa; đuy-ra (nền nhôm) nhẹ mà rất bền cứng nên dùng chế tạo vỏ máy bay.',
              'Alloys outperform pure metals in hardness, strength, and corrosion resistance. For example, steel (iron with < 2% C) is strong and elastic for bridges and buildings, while duralumin (aluminium base) is light yet tough for aircraft.'
            ),
            explain: q('Hợp kim cải thiện độ cứng, độ bền và khả năng chống gỉ sét so với kim loại nguyên chất.', 'Alloys improve hardness, strength, and rust resistance over pure metals.')
          }
        ],
        mission: q(
          'Quan sát 3 đồ vật kim loại trong nhà (thìa inox, khung cửa thép, nắp cống gang ngoài phố) và ghi chú xem mỗi đồ vật cần đặc tính nào của hợp kim đó.',
          'Observe 3 metal items at home or nearby (inox spoon, steel frame, cast-iron drain cover) and note which alloy property makes each fit its job.'
        )
      },
      review: {
        cards: [
          { id: 'c9ea-r1', front: q('Các bước cơ bản của quy trình tách kim loại từ quặng?', 'Basic steps in extracting metal from ore?'), back: q('Quặng → Làm giàu quặng → Hợp chất chứa kim loại → Phương pháp hoá học → Kim loại.', 'Ore → Ore enrichment → Metal compound → Chemical method → Metal.') },
          { id: 'c9ea-r2', front: q('Phương pháp tách kim loại mạnh (Na, Ca, Mg, Al)?', 'Method for highly active metals (Na, Ca, Mg, Al)?'), back: q('Điện phân nóng chảy. Ví dụ: 2Al₂O₃ → 4Al + 3O₂ (đpnc, cryolite).', 'Molten electrolysis. Example: 2Al₂O₃ → 4Al + 3O₂ (molten, cryolite).') },
          { id: 'c9ea-r3', front: q('Phương pháp và phương trình tách Fe từ hematite, Zn từ sphalerite?', 'Method and equations for Fe from hematite and Zn from sphalerite?'), back: q('Nhiệt luyện: Fe₂O₃ + 3CO → 2Fe + 3CO₂; 2ZnS + 3O₂ → 2ZnO + 2SO₂ rồi ZnO + C → Zn + CO.', 'Pyrometallurgy: Fe₂O₃ + 3CO → 2Fe + 3CO₂; roast ZnS to ZnO then ZnO + C → Zn + CO.') },
          { id: 'c9ea-r4', front: q('Hợp kim là gì và có ưu điểm gì?', 'What is an alloy and why is it useful?'), back: q('Vật liệu kim loại gồm kim loại cơ bản và kim loại/phi kim khác; thường cứng, bền và khó gỉ hơn kim loại nguyên chất.', 'Metallic material with a base metal plus other elements; usually harder, stronger, and less prone to rust.') },
          { id: 'c9ea-r5', front: q('Phân biệt gang, thép, inox và đuy-ra?', 'Distinguish cast iron, steel, inox, and duralumin?'), back: q('Gang: Fe + 2–5% C (cứng giòn); Thép: Fe + <2% C (chịu lực); Inox: + Cr, Ni (khó gỉ); Đuy-ra: nền Al (nhẹ, bền).', 'Cast iron: 2–5% C; Steel: <2% C; Inox: + Cr, Ni (rust-resistant); Duralumin: Al base (light, strong).') },
          { id: 'c9ea-r6', front: q('Sự khác nhau chính giữa sản xuất gang và sản xuất thép?', 'Main difference between making cast iron and steel?'), back: q('Gang: khử Fe₂O₃ bằng CO trong lò cao, tạo xỉ CaSiO₃. Thép: thổi O₂ vào gang lỏng để giảm tạp chất C, Si, Mn.', 'Cast iron: reduce Fe₂O₃ with CO in blast furnace. Steel: blow O₂ into cast iron to cut C, Si, Mn.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
