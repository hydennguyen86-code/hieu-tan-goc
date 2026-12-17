(function (root) {
  'use strict';
  var KL = root.KL, T = KL.svg.t;
  function q(vi, en) { return { vi: vi, en: en }; }
  function search(text) { return 'https://www.youtube.com/results?search_query=' + encodeURIComponent(text); }

  function figHook() {
    var inner = [
      '<rect x="14" y="14" width="332" height="184" rx="12" fill="#fffbeb" stroke="#d97706" stroke-width="2"/>',
      '<circle cx="72" cy="84" r="28" fill="#fbbf24" stroke="#d97706" stroke-width="2.5"/>',
      T(72, 146, 'Mặt Trời', 'The Sun', { size: 15, weight: 700, fill: '#92400e' }),
      '<line x1="108" y1="84" x2="150" y2="84" stroke="#475569" stroke-width="3"/>',
      '<polygon points="154,84 144,78 144,90" fill="#475569"/>',
      '<rect x="160" y="34" width="170" height="44" rx="8" fill="#ecfdf5" stroke="#10b981" stroke-width="2"/>',
      T(245, 56, 'Cây, gió, mưa, sóng', 'Plants, wind, rain', { size: 15, weight: 700, fill: '#065f46' }),
      '<rect x="160" y="96" width="170" height="44" rx="8" fill="#f1f5f9" stroke="#475569" stroke-width="2"/>',
      T(245, 118, 'Than, dầu mỏ (triệu năm)', 'Coal, oil (millions yrs)', { size: 15, weight: 700, fill: '#334155' }),
      T(180, 174, 'Đều bắt nguồn từ Mặt Trời', 'All originate from the Sun', { size: 15, fill: '#b45309' })
    ];
    return '<svg viewBox="0 0 360 212" xmlns="http://www.w3.org/2000/svg">' + inner.join('') + '</svg>';
  }

  function figCycles() {
    var inner = [
      '<rect x="14" y="14" width="156" height="184" rx="12" fill="#ecfdf5" stroke="#10b981" stroke-width="2"/>',
      T(92, 42, 'Vòng vật sống', 'Living cycle', { size: 15, weight: 700, fill: '#065f46' }),
      T(92, 92, 'Nắng → Quang hợp', 'Sun → Photosynthesis', { size: 15, fill: '#047857' }),
      T(92, 136, 'Đường → Hô hấp', 'Sugar → Respiration', { size: 15, fill: '#047857' }),
      T(92, 176, 'CO₂, H₂O, ATP', 'CO₂, H₂O, ATP', { size: 15, weight: 700, fill: '#065f46' }),

      '<rect x="190" y="14" width="156" height="184" rx="12" fill="#eff6ff" stroke="#2563eb" stroke-width="2"/>',
      T(268, 42, 'Vòng tuần hoàn nước', 'Water cycle', { size: 15, weight: 700, fill: '#1e40af' }),
      T(268, 92, 'Nắng → Bốc hơi', 'Sun → Evaporation', { size: 15, fill: '#1d4ed8' }),
      T(268, 136, 'Mây mưa → Dòng chảy', 'Rain → River flow', { size: 15, fill: '#1d4ed8' }),
      T(268, 176, 'Gió và sóng biển', 'Wind and sea waves', { size: 15, weight: 700, fill: '#1e40af' })
    ];
    return '<svg viewBox="0 0 360 212" xmlns="http://www.w3.org/2000/svg">' + inner.join('') + '</svg>';
  }

  function figFossil() {
    var inner = [
      '<rect x="14" y="14" width="332" height="184" rx="12" fill="#f8fafc" stroke="#475569" stroke-width="2"/>',
      T(180, 42, 'Năng lượng hoá thạch (than, dầu, khí)', 'Fossil fuels (coal, oil, gas)', { size: 15, weight: 700, fill: '#0f172a' }),
      '<rect x="28" y="66" width="144" height="114" rx="10" fill="#ecfdf5" stroke="#16a34a" stroke-width="2"/>',
      T(100, 96, 'Ưu điểm', 'Pros', { size: 15, weight: 700, fill: '#065f46' }),
      T(100, 136, 'Sẵn có, dễ tích trữ', 'Easy to store', { size: 15, fill: '#15803d' }),
      '<rect x="188" y="66" width="144" height="114" rx="10" fill="#fef2f2" stroke="#dc2626" stroke-width="2"/>',
      T(260, 96, 'Nhược điểm', 'Cons', { size: 15, weight: 700, fill: '#991b1b' }),
      T(260, 136, 'Cạn kiệt, khí thải', 'Depletes, pollutes', { size: 15, fill: '#b91c1c' })
    ];
    return '<svg viewBox="0 0 360 212" xmlns="http://www.w3.org/2000/svg">' + inner.join('') + '</svg>';
  }

  function figRenewable() {
    var inner = [
      '<rect x="14" y="14" width="332" height="184" rx="12" fill="#ecfeff" stroke="#0891b2" stroke-width="2"/>',
      T(180, 42, '4 nguồn tái tạo chính', '4 main renewables', { size: 15, weight: 700, fill: '#155e75' }),
      '<rect x="28" y="68" width="144" height="48" rx="8" fill="#fef3c7" stroke="#d97706" stroke-width="2"/>',
      T(100, 92, 'Mặt Trời', 'Solar', { size: 15, weight: 700, fill: '#92400e' }),
      '<rect x="188" y="68" width="144" height="48" rx="8" fill="#e0f2fe" stroke="#0284c7" stroke-width="2"/>',
      T(260, 92, 'Gió', 'Wind', { size: 15, weight: 700, fill: '#0369a1' }),
      '<rect x="28" y="132" width="144" height="48" rx="8" fill="#ccfbf1" stroke="#0f766e" stroke-width="2"/>',
      T(100, 156, 'Sóng biển', 'Ocean waves', { size: 15, weight: 700, fill: '#115e59' }),
      '<rect x="188" y="132" width="144" height="48" rx="8" fill="#dbeafe" stroke="#2563eb" stroke-width="2"/>',
      T(260, 156, 'Dòng sông', 'Rivers', { size: 15, weight: 700, fill: '#1e40af' })
    ];
    return '<svg viewBox="0 0 360 212" xmlns="http://www.w3.org/2000/svg">' + inner.join('') + '</svg>';
  }

  function figSummaryMap() {
    var inner = [
      '<rect x="92" y="12" width="176" height="50" rx="12" fill="#fef3c7" stroke="#d97706" stroke-width="2.5"/>',
      T(180, 34, 'Năng lượng Trái Đất', 'Earth energy', { size: 16, weight: 700, fill: '#92400e' }),
      '<line x1="130" y1="62" x2="88" y2="110" stroke="#475569" stroke-width="2.5"/>',
      '<line x1="230" y1="62" x2="272" y2="110" stroke="#475569" stroke-width="2.5"/>',
      '<rect x="14" y="112" width="148" height="86" rx="10" fill="#f1f5f9" stroke="#475569" stroke-width="2"/>',
      T(88, 142, 'Hoá thạch', 'Fossil fuels', { size: 15, weight: 700, fill: '#1e293b' }),
      T(88, 174, 'Cạn kiệt, ô nhiễm', 'Finite, polluting', { size: 15, fill: '#475569' }),
      '<rect x="198" y="112" width="148" height="86" rx="10" fill="#ecfdf5" stroke="#10b981" stroke-width="2"/>',
      T(272, 142, 'Tái tạo', 'Renewable', { size: 15, weight: 700, fill: '#065f46' }),
      T(272, 174, 'Bổ sung liên tục', 'Self-replenishing', { size: 15, fill: '#047857' })
    ];
    return '<svg viewBox="0 0 360 212" xmlns="http://www.w3.org/2000/svg">' + inner.join('') + '</svg>';
  }

  function figKpCard(bg, st, vi, en) {
    return '<svg viewBox="0 0 320 140" xmlns="http://www.w3.org/2000/svg">' +
      '<rect x="12" y="12" width="296" height="116" rx="14" fill="' + bg + '" stroke="' + st + '" stroke-width="2.5"/>' +
      T(160, 62, vi, en, { size: 17, weight: 700, fill: '#0f172a' }) +
      '</svg>';
  }

  function figConnectMech() {
    var inner = [
      '<rect x="14" y="16" width="148" height="162" rx="12" fill="#eff6ff" stroke="#2563eb" stroke-width="2"/>',
      T(88, 48, 'Cơ năng (Bài 3)', 'Mech. energy (L3)', { size: 15, weight: 700, fill: '#1e40af' }),
      T(88, 112, 'Nước cao → dòng chảy', 'High water → flow', { size: 15, fill: '#1d4ed8' }),
      '<line x1="166" y1="97" x2="192" y2="97" stroke="#334155" stroke-width="3"/>',
      '<polygon points="195,97 185,91 185,103" fill="#334155"/>',
      '<rect x="198" y="16" width="148" height="162" rx="12" fill="#ecfdf5" stroke="#10b981" stroke-width="2"/>',
      T(272, 48, 'Thuỷ điện (Bài 17)', 'Hydropower (L17)', { size: 15, weight: 700, fill: '#065f46' }),
      T(272, 112, 'Quay tua-bin phát điện', 'Spins generator', { size: 15, fill: '#047857' })
    ];
    return '<svg viewBox="0 0 360 194" xmlns="http://www.w3.org/2000/svg">' + inner.join('') + '</svg>';
  }

  KL.registerLesson({
    id: 'p9-energy-sources',
    version: 1,
    minutes: 25,
    summary: q(
      'Vì sao cả gió, mưa lẫn than đá đều bắt nguồn từ Mặt Trời, và chọn nguồn điện tái tạo nào cho từng vùng?',
      'Why do wind, rain, and coal all trace back to the Sun, and which renewable fits each region?'
    ),
    terms: [
      { vi: 'vòng năng lượng', en: 'energy cycle' },
      { vi: 'năng lượng hoá thạch', en: 'fossil energy' },
      { vi: 'năng lượng tái tạo', en: 'renewable energy' },
      { vi: 'hiệu ứng nhà kính', en: 'greenhouse effect' },
      { vi: 'sử dụng hiệu quả năng lượng', en: 'energy efficiency' }
    ],
    videos: [
      { kind: 'video', lang: 'vi', source: 'Thầy Nguyễn Chí Sơn', verified: '2026-12-17', title: { vi: 'Vòng năng lượng, năng lượng hoá thạch', en: 'Energy cycle and fossil energy' }, url: 'https://www.youtube.com/watch?v=eGqY5FXwsyI' },
      { kind: 'video', lang: 'vi', source: 'VietJack Tiểu học & THCS', verified: '2026-12-17', title: { vi: 'Năng lượng tái tạo', en: 'Renewable energy' }, url: 'https://www.youtube.com/watch?v=w4pK6406mfQ' },
      { kind: 'video', lang: 'vi', source: 'Học trực tuyến OLM', verified: '2026-12-17', title: { vi: 'Năng lượng hoá thạch và môi trường', en: 'Fossil energy and the environment' }, url: 'https://www.youtube.com/watch?v=jvSYTd_iO0o' },
      { kind: 'search', lang: 'en', source: 'YouTube', title: q('So sánh năng lượng tái tạo và hoá thạch (tiếng Anh)', 'Renewable vs fossil energy (English)'), url: search('renewable energy vs fossil fuels pros cons physics') },
      { kind: 'search', lang: 'en', source: 'YouTube', title: q('Mặt Trời nuôi vòng năng lượng Trái Đất (tiếng Anh)', 'How the Sun drives Earth energy cycles (English)'), url: search('sun drives water cycle wind fossil fuels science') }
    ],
    steps: {
      hook: {
        scenario: q(
          'Mỗi sáng, nắng làm ấm biển tạo gió và mưa, cây xanh quang hợp, còn sâu dưới đất là những mỏ than và dầu đã nằm hàng triệu năm.',
          'Every morning, sunlight warms oceans to drive wind and rain, fuels green plants, while coal and oil sit underground from millions of years ago.'
        ),
        figure: {
          svg: figHook(),
          alt: q('Mặt Trời là nguồn gốc của cây xanh, gió, mưa, sóng biển và cả nhiên liệu hoá thạch hình thành qua hàng triệu năm.', 'The Sun is the origin of plants, wind, rain, waves, and fossil fuels formed over millions of years.')
        },
        prompt: q('Điểm chung sâu xa nhất giữa năng lượng gió, thuỷ điện và than mỏ là gì?', 'What is the deepest common link between wind, hydropower, and coal?'),
        options: [
          { text: q('Đều có nguồn gốc ban đầu từ năng lượng Mặt Trời', 'All originally derive from solar energy') },
          { text: q('Đều tự bổ sung lại đầy đủ chỉ sau vài ngày', 'All replenish themselves within a few days') },
          { text: q('Đều không gây bất kì tác động nào tới môi trường', 'All have zero impact on the environment') }
        ],
        answer: 0,
        reveal: q(
          'Đúng rồi! Ánh sáng Mặt Trời nuôi vòng tuần hoàn nước, tạo gió, nuôi cây xanh và qua hàng triệu năm xác sinh vật vùi lấp tạo thành than mỏ, dầu mỏ.',
          'Right! Sunlight drives the water cycle, winds, and photosynthesis, and buried ancient organisms became coal and oil over millions of years.'
        )
      },
      explore: {
        intro: q(
          'Thử chọn các kiểu địa hình khác nhau cho ngôi làng để xem nguồn năng lượng tái tạo nào phù hợp cùng ưu và nhược điểm.',
          'Try different village terrains to see which renewable energy source fits best, along with its pros and cons.'
        ),
        widget: 'p9-energy-sources/village-power',
        tasks: [
          { id: 'p9es-t1', auto: true, text: q('Chọn địa hình nắng nhiều hoặc gió mạnh để xem ưu và nhược điểm của nguồn điện gợi ý.', 'Select sunny or windy terrain to inspect the suggested source pros and cons.') },
          { id: 'p9es-t2', auto: true, text: q('Khám phá ít nhất 3 loại địa hình khác nhau để so sánh 3 dạng năng lượng tái tạo.', 'Explore at least 3 terrains to compare 3 renewable energy sources.') }
        ]
      },
      why: {
        blocks: [
          {
            type: 'chain',
            title: q('Từ vòng năng lượng Mặt Trời đến hoá thạch và tái tạo', 'From solar energy cycles to fossil and renewable energy'),
            items: [
              {
                svg: figCycles(),
                alt: q('Vòng năng lượng giữa vật sống qua quang hợp và hô hấp; vòng tuần hoàn nước tạo mưa, dòng chảy, gió, sóng.', 'Living cycle via photosynthesis and respiration; water cycle drives rain, rivers, wind, and waves.'),
                text: q('Năng lượng Trái Đất chủ yếu đến từ Mặt Trời qua vòng vật sống và vòng tuần hoàn nước.', 'Earth\'s energy mainly comes from the Sun through living and water cycles.')
              },
              {
                svg: figFossil(),
                alt: q('Năng lượng hoá thạch sẵn có dễ tích trữ nhưng dần cạn kiệt và phát thải khí nhà kính.', 'Fossil fuels are easy to store but deplete and emit greenhouse gases.'),
                text: q('Nhiên liệu hoá thạch dễ tích trữ nhưng mất hàng triệu năm tạo thành, đốt gây khí thải ô nhiễm.', 'Fossil fuels store easily but take millions of years to form and emit pollutants.')
              },
              {
                svg: figRenewable(),
                alt: q('Bốn nguồn tái tạo chính: Mặt Trời, gió, sóng biển và dòng sông.', 'Four main renewables: solar, wind, ocean waves, and rivers.'),
                text: q('Năng lượng tái tạo được tự nhiên bổ sung liên tục nhưng vẫn có nhược điểm riêng khi khai thác.', 'Renewables replenish naturally yet still carry specific practical and environmental trade-offs.')
              }
            ]
          },
          {
            type: 'text',
            text: q(
              'Giá nhiên liệu hoá thạch phụ thuộc lớn vào chi phí khai thác (thăm dò, khoan, vận chuyển, lưu kho, xử lí môi trường) và cung cầu thị trường.',
              'Fossil fuel prices depend heavily on extraction costs (exploration, drilling, transport, storage, environmental cleanup) and market supply-demand.'
            )
          },
          {
            type: 'callout',
            kind: 'warning',
            text: q(
              'Đốt than, củi hay chạy máy phát trong phòng kín sinh khí CO độc hại và gây ngạt; luôn giữ thông thoáng và không tự ý chạm vào thiết bị điện năng lượng.',
              'Burning coal or running generators indoors produces toxic CO gas; always ventilate and never touch power equipment.'
            )
          },
          {
            type: 'check',
            question: {
              id: 'p9es-c1',
              type: 'mcq',
              prompt: q('Theo vòng tuần hoàn nước, vì sao nói năng lượng gió và năng lượng dòng sông đều bắt nguồn từ Mặt Trời?', 'In the water cycle, why do wind and river energy both trace back to the Sun?'),
              options: [
                { text: q('Nắng làm nóng khí, nước tạo gió và mưa', 'Solar heating drives wind and rain'), correct: true, feedback: q('Chính xác! Bức xạ Mặt Trời tạo chênh lệch nhiệt độ sinh gió và làm nước bốc hơi, mưa xuống tạo dòng chảy.', 'Correct! Solar heating creates temperature differences for wind and evaporates water that falls as rain.') },
                { text: q('Vì Mặt Trời trực tiếp thổi gió và đẩy nước chảy trên sông', 'Because the Sun directly blows air and pushes river water'), feedback: q('Mặt Trời truyền nhiệt năng làm nóng không khí và nước, không thổi gió trực tiếp.', 'The Sun heats air and water unevenly rather than physically blowing them.') },
                { text: q('Vì các đập thuỷ điện chỉ hoạt động được vào ban ngày có nắng', 'Because hydropower dams can only operate during sunny daytime'), feedback: q('Thuỷ điện chạy nhờ dòng chảy tích nước cả ngày lẫn đêm.', 'Hydropower runs day and night using stored river flow.') },
                { text: q('Vì nước sông chảy ra biển nhờ lực hấp dẫn riêng của Mặt Trời', 'Because river water flows downhill due to the Sun\'s gravity'), feedback: q('Nước chảy từ cao xuống thấp do trọng lực Trái Đất sau khi nắng đưa hơi nước lên cao.', 'Gravity pulls rain downhill after sunlight lifts water vapor up.') }
              ],
              explain: q('Ánh sáng Mặt Trời làm nóng nước và khí quyển không đều, tạo gió và làm nước bốc hơi, ngưng tụ thành mưa nuôi dòng sông.', 'Sunlight unevenly heats air and water, creating winds and lifting vapor that rains down to feed rivers.')
            }
          }
        ]
      },
      summary: {
        figure: {
          svg: figSummaryMap(),
          alt: q('Sơ đồ so sánh năng lượng hoá thạch (cạn kiệt, ô nhiễm) và năng lượng tái tạo (bổ sung liên tục).', 'Concept map comparing fossil fuels (finite, polluting) and renewables (self-replenishing).'),
          caption: q('Phân biệt năng lượng hoá thạch và năng lượng tái tạo.', 'Comparing fossil and renewable energy.')
        },
        keyPoints: [
          {
            svg: figKpCard('#fef3c7', '#d97706', 'Nguồn gốc: Mặt Trời', 'Origin: The Sun'),
            alt: q('Mặt Trời là nguồn năng lượng chính của Trái Đất.', 'The Sun is Earth\'s main energy source.'),
            text: q('Năng lượng Trái Đất chủ yếu đến từ Mặt Trời.', 'Earth\'s energy mainly comes from the Sun.')
          },
          {
            svg: figKpCard('#f1f5f9', '#475569', 'Hoá thạch: cạn, ô nhiễm', 'Fossil: finite, polluting'),
            alt: q('Nhiên liệu hoá thạch dần cạn và gây hiệu ứng nhà kính.', 'Fossil fuels deplete and cause greenhouse effect.'),
            text: q('Than, dầu, khí dễ trữ nhưng cạn kiệt, thải CO₂.', 'Coal, oil, gas store well yet deplete and emit CO₂.')
          },
          {
            svg: figKpCard('#ecfdf5', '#10b981', 'Tái tạo: có ưu & nhược', 'Renewables: pros & cons'),
            alt: q('Năng lượng tái tạo sạch hơn nhưng vẫn có hạn chế.', 'Renewables are cleaner yet still have trade-offs.'),
            text: q('Mặt Trời, gió, sóng, sông sạch hơn nhưng tốn đầu tư.', 'Solar, wind, wave, river are cleaner yet costly to build.')
          },
          {
            svg: figKpCard('#eff6ff', '#2563eb', 'Dùng hiệu quả (đèn LED)', 'Use efficiently (LED)'),
            alt: q('Sử dụng hiệu quả năng lượng giúp bảo vệ môi trường.', 'Energy efficiency protects the environment.'),
            text: q('Dùng đèn LED, tiết kiệm điện giảm ô nhiễm.', 'Using LEDs and saving power reduces pollution.')
          }
        ],
        links: [
          {
            lesson: 'p9-induction-ac',
            note: q(
              'Năng lượng gió, sóng biển và dòng sông làm quay tua-bin máy phát điện xoay chiều nhờ cảm ứng điện từ (Bài 14).',
              'Wind, waves, and rivers spin AC generator turbines using electromagnetic induction (Lesson 14).'
            )
          },
          {
            lesson: 'p9-mechanical-energy',
            note: q(
              'Nước tích trên hồ đập có thế năng trọng trường lớn; khi xả qua tua-bin chuyển thành động năng quay máy phát điện (Bài 3).',
              'Water stored behind a dam holds gravitational potential energy that turns into kinetic energy spinning turbines (Lesson 3).'
            )
          }
        ]
      },
      practice: {
        questions: [
          {
            id: 'p9es-p1',
            type: 'mcq',
            kind: 'find-error',
            prompt: q(
              'Nam nói: "Năng lượng tái tạo như điện mặt trời, điện gió hay thuỷ điện hoàn toàn không có nhược điểm nào với môi trường." Nam sai ở đâu?',
              'Nam says: "Renewables like solar, wind, and hydro have zero environmental drawbacks." Where is Nam wrong?'
            ),
            options: [
              { text: q('Vẫn có nhược điểm: rác pin, tiếng ồn, ngập rừng', 'Still has drawbacks: panel waste, noise, flooding'), correct: true, feedback: q('Chính xác! Pin mặt trời hết hạn tạo rác điện tử, điện gió gây ồn/ảnh hưởng chim, thuỷ điện làm ngập rừng và cản động vật.', 'Correct! Old panels create e-waste, turbines add noise/affect birds, and dams flood forests and block wildlife.') },
              { text: q('Điện mặt trời và điện gió phát thải rất nhiều khí CO₂ khi hoạt động', 'Solar and wind emit huge amounts of CO₂ while running'), feedback: q('Khi vận hành, điện mặt trời và điện gió không phát thải khí nhà kính.', 'During operation, solar and wind do not emit greenhouse gases.') },
              { text: q('Năng lượng gió và sóng biển sẽ cạn kiệt hoàn toàn trong vài năm tới', 'Wind and ocean waves will run out completely in a few years'), feedback: q('Gió và sóng biển liên tục được tự nhiên bổ sung nên không cạn kiệt.', 'Wind and waves are continuously replenished by nature.') },
              { text: q('Thuỷ điện không thể tạo ra dòng điện phục vụ cho sinh hoạt gia đình', 'Hydropower cannot generate electricity for household use'), feedback: q('Thuỷ điện là nguồn phát điện quan trọng cung cấp điện cho sinh hoạt và sản xuất.', 'Hydropower is a major electricity source for homes and industry.') }
            ],
            explain: q('Năng lượng tái tạo sạch hơn hoá thạch nhưng vẫn có nhược điểm riêng (rác thải pin, chiếm diện tích, tiếng ồn, tác động hệ sinh thái).', 'Renewables are cleaner than fossil fuels yet still carry drawbacks like panel waste, land use, noise, and ecosystem impacts.')
          },
          {
            id: 'p9es-p2',
            type: 'mcq',
            kind: 'what-if',
            prompt: q('Nếu các mỏ dầu dễ khai thác trên đất liền cạn dần, phải khoan sâu ngoài đại dương và vùng hẻo lánh, giá nhiên liệu sẽ ra sao?', 'If easy onshore oil fields deplete and drilling shifts to deep oceans and remote areas, what happens to fuel prices?'),
            options: [
              { text: q('Giá tăng do chi phí thăm dò, khoan, vận chuyển tăng', 'Prices rise as drilling and transport costs grow'), correct: true, feedback: q('Đúng rồi! Chi phí khai thác chiếm tỉ lệ rất lớn trong giá nhiên liệu hoá thạch.', 'Right! Extraction cost makes up a major share of fossil fuel prices.') },
              { text: q('Giá nhiên liệu giảm mạnh vì ngoài đại dương có nhiều nước hơn', 'Fuel prices drop sharply because the ocean has more water'), feedback: q('Khoan ngoài biển sâu đòi hỏi giàn khoan và vận chuyển tốn kém hơn nhiều.', 'Deep-sea drilling rigs and offshore transport are far more expensive.') },
              { text: q('Giá nhiên liệu đứng yên vì chỉ phụ thuộc duy nhất vào tiền thuế', 'Fuel prices stay flat because they depend only on taxes'), feedback: q('Ngoài thuế, giá còn phụ thuộc lớn vào chi phí khai thác, lọc dầu và cung cầu.', 'Prices depend on extraction, refining, and supply-demand, not just taxes.') },
              { text: q('Dầu mỏ sẽ tự tái tạo nhanh hơn khi khoan ở độ sâu lớn', 'Oil will regenerate much faster when drilled at great depths'), feedback: q('Dầu mỏ cần hàng triệu năm hình thành, không tái tạo nhanh khi khai thác.', 'Oil takes millions of years to form and cannot replenish rapidly.') }
            ],
            explain: q('Khi phải khai thác ở biển sâu hoặc vùng hẻo lánh, chi phí khai thác tăng cao làm giá nhiên liệu hoá thạch tăng theo.', 'Drilling in deep seas or remote regions raises extraction costs, pushing fossil fuel prices higher.')
          },
          {
            id: 'p9es-p3',
            type: 'mcq',
            kind: 'connect',
            figure: {
              svg: figConnectMech(),
              alt: q('Sơ đồ nối Cơ năng Bài 3 (nước trên cao chảy xuống) với Thuỷ điện Bài 17 (làm quay tua-bin phát điện).', 'Diagram linking Lesson 3 Mechanical Energy (elevated water flowing) with Lesson 17 Hydropower (spinning turbines).')
            },
            prompt: q('Kết nối với Bài 3 (Cơ năng), nhà máy thuỷ điện biến đổi dạng năng lượng nào của nước trên hồ đập thành điện năng?', 'Connecting to Lesson 3 (Mechanical energy), which energy of dammed river water converts into electricity?'),
            options: [
              { text: q('Thế năng → động năng → điện năng', 'Potential → kinetic → electrical energy'), correct: true, feedback: q('Chính xác! Nước tích trên cao có thế năng, chảy xuống tăng động năng làm quay tua-bin phát điện.', 'Correct! Stored high water holds potential energy that becomes kinetic energy spinning the generator.') },
              { text: q('Hoá năng của nước bị đốt cháy trong lò cao tạo hơi nước', 'Chemical energy of water burned inside a furnace'), feedback: q('Nước không cháy; thuỷ điện tận dụng cơ năng của dòng nước chảy từ cao xuống thấp.', 'Water does not burn; hydropower harvests mechanical energy of falling water.') },
              { text: q('Quang năng chiếu trực tiếp vào lòng hồ để tạo ra dòng điện', 'Light energy shining directly on the reservoir to make current'), feedback: q('Chuyển trực tiếp quang năng thành điện năng là nguyên lí của pin mặt trời, không phải thuỷ điện.', 'Direct light-to-electricity conversion is solar panels, not hydropower.') },
              { text: q('Năng lượng hạt nhân từ các nguyên tử nước trong hồ chứa', 'Nuclear energy from water atoms in the reservoir'), feedback: q('Thuỷ điện chỉ dùng cơ năng dòng chảy, không có phản ứng hạt nhân.', 'Hydropower uses mechanical flow energy, not nuclear reactions.') }
            ],
            explain: q('Đập thuỷ điện tích nước trên cao (thế năng), xả xuống làm quay tua-bin (động năng) để máy phát tạo điện năng.', 'Dams store water at height (potential energy) and release it to spin turbines (kinetic energy) generating electricity.')
          },
          {
            id: 'p9es-p4',
            type: 'mcq',
            kind: 'explain',
            prompt: q('Tại sao các trang trại điện gió ngoài khơi (trên biển) thường được đánh giá có triển vọng phát triển lớn hơn trên đất liền?', 'Why do offshore wind farms at sea often have stronger development potential than onshore ones?'),
            options: [
              { text: q('Tốc độ gió trên đại dương thường mạnh hơn và ổn định hơn', 'Ocean winds are usually stronger and steadier than onshore'), correct: true, feedback: q('Chuẩn xác! Mặt biển rộng ít vật cản nên gió thổi mạnh và đều hơn trên đất liền.', 'Spot on! Open sea has fewer obstacles, giving stronger and steadier winds.') },
              { text: q('Tua-bin đặt ngoài biển có chi phí lắp đặt và bảo trì rẻ hơn nhiều', 'Offshore turbines are far cheaper to install and maintain'), feedback: q('Lắp đặt và kéo cáp ngoài biển thực tế đòi hỏi chi phí đầu tư ban đầu cao.', 'Offshore construction and undersea cables actually require high upfront investment.') },
              { text: q('Nước biển tự quay trực tiếp cánh quạt gió mà không cần gió', 'Seawater directly spins the wind turbine blades without wind'), feedback: q('Cánh quạt điện gió quay nhờ chuyển động của không khí (gió), không phải nước biển.', 'Wind turbine blades are driven by moving air, not seawater.') },
              { text: q('Ngoài khơi không bao giờ xảy ra bão hay thời tiết xấu', 'Offshore areas never experience storms or harsh weather'), feedback: q('Ngoài biển vẫn chịu ảnh hưởng bão và thiên tai nên kết cấu phải rất bền vững.', 'Offshore sites still face storms and require sturdy engineering.') }
            ],
            explain: q('Gió trên biển ít bị địa hình cản trở nên tốc độ thường mạnh và ổn định hơn so với trên đất liền.', 'Without terrain obstacles, offshore winds are typically stronger and steadier than on land.')
          },
          {
            id: 'p9es-p5',
            type: 'mcq',
            kind: 'explain',
            prompt: q('Việc đốt cháy nhiên liệu hoá thạch như than đá và xăng dầu gây hại cho môi trường chủ yếu vì lí do nào?', 'Why does burning fossil fuels like coal and gasoline harm the environment most directly?'),
            options: [
              { text: q('Thải chất rắn và khí CO₂, CO, SO₂, NO₂ gây ô nhiễm', 'Emits solid waste and CO₂, CO, SO₂, NO₂'), correct: true, feedback: q('Đúng! Khí thải làm ô nhiễm không khí, tăng hiệu ứng nhà kính và gây biến đổi khí hậu.', 'Right! Emissions pollute air, intensify the greenhouse effect, and drive climate change.') },
              { text: q('Làm tăng quá mức lượng khí oxygen trong khí quyển Trái Đất', 'Causes too much oxygen gas to build up in Earth\'s atmosphere'), feedback: q('Sự cháy tiêu thụ khí oxygen chứ không tạo thêm oxygen.', 'Combustion consumes oxygen rather than producing it.') },
              { text: q('Làm ngừng hoàn toàn sự quay của Trái Đất quanh trục', 'Stops Earth from rotating on its axis'), feedback: q('Đốt nhiên liệu ảnh hưởng khí quyển và khí hậu, không làm ngừng chuyển động quay Trái Đất.', 'Burning fuel affects the atmosphere and climate, not Earth\'s rotation.') },
              { text: q('Biến toàn bộ nước biển thành nước ngọt trong thời gian ngắn', 'Turns all ocean water into fresh water rapidly'), feedback: q('Biến đổi khí hậu làm tan băng cực và dâng mực nước biển, không biến biển thành nước ngọt.', 'Warming melts polar ice and raises sea levels rather than turning seas fresh.') }
            ],
            explain: q('Đốt nhiên liệu hoá thạch thải chất rắn và các khí CO₂, CO, NO, NO₂, SO₂ gây ô nhiễm không khí và biến đổi khí hậu.', 'Burning fossil fuels emits solid waste and gases like CO₂, CO, NOₓ, and SO₂, causing pollution and climate change.')
          },
          {
            id: 'p9es-p6',
            type: 'mcq',
            kind: 'explain',
            prompt: q('Trong các việc sau, việc nào thể hiện đúng khái niệm "sử dụng hiệu quả năng lượng" theo SGK?', 'Which action best illustrates "efficient energy use" as defined in the textbook?'),
            options: [
              { text: q('Thay đèn sợi đốt bằng đèn LED sáng như cũ, ít điện', 'Switch to LEDs for equal light with less power'), correct: true, feedback: q('Tuyệt vời! Sử dụng hiệu quả năng lượng là dùng ít năng lượng hơn cho cùng một công việc hoặc chức năng.', 'Great! Energy efficiency means using less energy to perform the same task or function.') },
              { text: q('Tắt toàn bộ đèn trong phòng rồi học bài trong bóng tối', 'Turning off every light and studying in complete darkness'), feedback: q('Học trong bóng tối hại mắt và không giữ nguyên chức năng chiếu sáng cần thiết.', 'Studying in the dark harms eyes and does not fulfill the lighting task.') },
              { text: q('Mở điều hoà thật lạnh rồi mở rộng hết cửa sổ cho thoáng', 'Running air conditioning on max while leaving windows wide open'), feedback: q('Mở cửa sổ khi bật điều hoà gây thất thoát nhiệt và lãng phí rất nhiều điện.', 'Open windows waste large amounts of cooling energy.') },
              { text: q('Cắm sạc điện thoại suốt đêm dù pin đã báo đầy từ tối', 'Leaving a phone charger plugged in all night after full charge'), feedback: q('Cắm sạc không cần thiết gây tiêu hao điện vô ích và giảm tuổi thọ pin.', 'Unnecessary charging wastes electricity and wears out batteries.') }
            ],
            explain: q('Sử dụng hiệu quả năng lượng là dùng ít năng lượng hơn để thực hiện cùng một công việc, như thay đèn sợi đốt bằng đèn LED.', 'Efficient energy use means using less energy for the same task, such as replacing incandescent lamps with LEDs.')
          }
        ]
      },
      apply: {
        intro: q('Vận dụng kiến thức vòng năng lượng, năng lượng tái tạo và tiết kiệm năng lượng vào thực tế Việt Nam.', 'Apply energy cycles, renewables, and efficiency to real-world situations in Vietnam.'),
        questions: [
          {
            id: 'p9es-a1',
            type: 'mcq',
            kind: 'real-world',
            prompt: q('Các tỉnh Tây Nguyên và Nam Bộ có cường độ bức xạ nắng cao nhất nước ta. Nguồn năng lượng tái tạo nào đặc biệt giàu tiềm năng ở vùng này?', 'Vietnam\'s Central Highlands and Southern provinces receive the highest solar radiation. Which renewable has huge potential there?'),
            options: [
              { text: q('Năng lượng mặt trời (pin, máy nước nóng)', 'Solar energy (panels, water heaters)'), correct: true, feedback: q('Đúng chuẩn! SGK nêu Đắk Lắk, Gia Lai, Khánh Hoà, Lâm Đồng, Tây Ninh, Đồng Nai có cường độ bức xạ rất cao.', 'Spot on! High solar radiation makes solar panels and thermal heaters ideal in these regions.') },
              { text: q('Năng lượng sóng biển đặt ngay giữa các cao nguyên đất liền', 'Ocean wave energy installed in the middle of inland plateaus'), feedback: q('Tây Nguyên nằm sâu trong đất liền, không có bờ biển để đặt máy phát điện sóng biển.', 'The Central Highlands are inland and have no coastline for wave generators.') },
              { text: q('Năng lượng thuỷ triều lấy từ đỉnh núi cao trên đất liền', 'Tidal energy harvested from inland mountain peaks'), feedback: q('Thuỷ triều chỉ có ở vùng ven biển, không thể khai thác trên núi cao.', 'Tidal energy requires coastal waters, not mountain peaks.') },
              { text: q('Năng lượng gió ngoài khơi xây dựng giữa vùng đồng bằng khô', 'Offshore wind farms built across dry inland plains'), feedback: q('Điện gió ngoài khơi phải lắp đặt trên vùng biển rộng.', 'Offshore wind farms must be built at sea.') }
            ],
            explain: q('Vùng có cường độ bức xạ mặt trời cao như Tây Nguyên và Nam Bộ rất thuận lợi khai thác năng lượng mặt trời.', 'Regions with intense solar radiation like the Central Highlands and South are ideal for solar energy.')
          },
          {
            id: 'p9es-a2',
            type: 'mcq',
            kind: 'real-world',
            prompt: q('Theo báo cáo trích trong SGK, vùng bờ biển miền Trung Việt Nam (Đà Nẵng đến Khánh Hoà) thuận lợi khai thác năng lượng sóng biển nhất vào mùa nào?', 'According to the textbook report, which season is most favorable for wave energy along Vietnam\'s central coast (Da Nang to Khanh Hoa)?'),
            options: [
              { text: q('Mùa đông nhờ gió mùa đông bắc tạo vùng sóng biển mạnh', 'Winter, when the northeast monsoon drives strong sea waves'), correct: true, feedback: q('Chính xác! Gió mùa đông bắc thổi mạnh tạo nguồn năng lượng sóng dồi dào trên Biển Đông vào mùa đông.', 'Correct! The northeast monsoon generates strong waves in the East Sea during winter.') },
              { text: q('Mùa lặng gió hoàn toàn vì mặt biển phẳng lặng nhất', 'Completely calm seasons when the sea surface is flat'), feedback: q('Biển phẳng lặng không có sóng lên xuống nên không làm quay được máy phát điện sóng.', 'A flat sea has no wave motion to drive wave generators.') },
              { text: q('Chỉ khai thác được vào những ngày trời nắng gắt không có gió', 'Only on blazing sunny days with zero wind'), feedback: q('Sóng biển hình thành chủ yếu do gió, không phải do nắng gắt không gió.', 'Ocean waves are driven mainly by wind, not windless sunshine.') },
              { text: q('Đều nhau tuyệt đối mọi ngày trong năm, không phụ thuộc mùa', 'Identical every single day of the year regardless of season'), feedback: q('Năng lượng sóng biển phụ thuộc rất lớn vào các mùa gió trong năm.', 'Wave energy depends strongly on seasonal wind patterns.') }
            ],
            explain: q('Sóng biển do gió tạo nên; ở miền Trung Việt Nam, gió mùa đông bắc mùa đông tạo nguồn năng lượng sóng mạnh nhất.', 'Waves are wind-driven; along central Vietnam, the winter northeast monsoon produces the strongest wave energy.')
          },
          {
            id: 'p9es-a3',
            type: 'mcq',
            kind: 'real-world',
            prompt: q('Khi giá xăng dầu tính thêm thuế bảo vệ môi trường làm giá bán tăng nhẹ, lợi ích dài hạn đối với xã hội là gì?', 'When fuel prices include an environmental protection tax, raising the price slightly, what is the long-term benefit for society?'),
            options: [
              { text: q('Có quỹ xử lí ô nhiễm và khuyến khích dùng năng lượng sạch', 'Funds cleanup and encourages clean energy'), correct: true, feedback: q('Rất chuẩn! Thuế môi trường giúp bù đắp chi phí xử lí ô nhiễm và thúc đẩy dùng năng lượng tái tạo.', 'Spot on! Environmental taxes fund remediation and incentivize conservation and renewables.') },
              { text: q('Giúp các mỏ than và dầu mỏ trong lòng đất tái sinh nhanh hơn', 'Makes underground coal and oil deposits regenerate faster'), feedback: q('Thuế không thể thay đổi tốc độ hình thành địa chất kéo dài hàng triệu năm.', 'Taxes cannot speed up geological formation over millions of years.') },
              { text: q('Làm biến mất hoàn toàn khí CO₂ khi đốt xăng trong động cơ', 'Eliminates CO₂ emissions completely when gasoline burns'), feedback: q('Đốt xăng vẫn sinh CO₂; lợi ích nằm ở việc giảm tiêu thụ và có quỹ bảo vệ môi trường.', 'Burning gasoline still produces CO₂; the benefit is reducing use and funding cleanup.') },
              { text: q('Khiến mọi thiết bị điện trong nhà tự động giảm công suất xuống một nửa', 'Automatically cuts every home appliance\'s power in half'), feedback: q('Công suất thiết bị do thiết kế quyết định, không tự đổi theo giá xăng.', 'Appliance power depends on design, not fuel taxes.') }
            ],
            explain: q('Tính thêm chi phí môi trường giúp có nguồn lực xử lí ô nhiễm, đồng thời khuyến khích tiết kiệm nhiên liệu và dùng năng lượng tái tạo.', 'Factoring in environmental costs funds cleanup and motivates fuel conservation and renewable adoption.')
          },
          {
            id: 'p9es-a4',
            type: 'open',
            kind: 'explain',
            prompt: q('Đề xuất hai việc làm cụ thể tại gia đình em để sử dụng hiệu quả năng lượng và góp phần bảo vệ môi trường.', 'Suggest two concrete actions your family can take at home to use energy efficiently and protect the environment.'),
            points: [
              q('Thay đèn sợi đốt bằng đèn LED, tắt thiết bị điện khi không dùng', 'Swap incandescent bulbs for LEDs and turn off unused appliances'),
              q('Tận dụng ánh sáng tự nhiên, dùng bình nước nóng mặt trời hoặc đi xe đạp gần', 'Use daylight, solar water heating, or bike for short trips')
            ],
            model: q(
              'Gia đình em có thể thay bóng đèn sợi đốt bằng đèn LED và tắt quạt, đèn khi ra khỏi phòng. Ngoài ra, tận dụng ánh sáng tự nhiên ban ngày, dùng máy nước nóng mặt trời và đi xe đạp quãng ngắn giúp giảm đốt nhiên liệu hoá thạch.',
              'My family can replace incandescent bulbs with LEDs and switch off lights and fans when leaving rooms. Using natural daylight, a solar water heater, and walking or biking short trips also cuts fossil fuel use.'
            ),
            explain: q('Dùng thiết bị hiệu suất cao (đèn LED), tránh lãng phí và tận dụng năng lượng tái tạo giúp tiết kiệm năng lượng và giảm ô nhiễm.', 'High-efficiency devices (LEDs), cutting waste, and using renewables save energy and reduce pollution.')
          }
        ],
        mission: q(
          'Cùng bố mẹ rà soát các bóng đèn và thói quen tắt thiết bị điện trong nhà tuần này xem có thể chuyển sang đèn LED hoặc giảm lãng phí điện ở chỗ nào.',
          'Check your home\'s bulbs and power habits with your parents this week to spot places to switch to LEDs or cut wasted electricity.'
        )
      },
      review: {
        cards: [
          { id: 'p9es-r1', front: q('Nguồn gốc chủ yếu của năng lượng trên Trái Đất là gì?', 'What is the main origin of Earth\'s energy?'), back: q('Mặt Trời (truyền năng lượng qua vòng vật sống và vòng tuần hoàn nước).', 'The Sun (driving both living energy cycles and the water cycle).') },
          { id: 'p9es-r2', front: q('Kể tên các nhiên liệu hoá thạch chính?', 'Name the main fossil fuels?'), back: q('Than mỏ, dầu mỏ, khí thiên nhiên và khí mỏ dầu.', 'Coal, petroleum (oil), natural gas, and oil-field gas.') },
          { id: 'p9es-r3', front: q('Ưu và nhược điểm chính của năng lượng hoá thạch?', 'Main pros and cons of fossil fuels?'), back: q('Ưu: sẵn có, dễ khai thác, tích trữ, chi phí rẻ. Nhược: cạn kiệt, đốt thải CO₂, CO, SO₂, NO₂ gây ô nhiễm.', 'Pros: abundant, easy to store, affordable. Cons: finite, burning emits CO₂, CO, SO₂, NO₂.') },
          { id: 'p9es-r4', front: q('Giá nhiên liệu hoá thạch phụ thuộc lớn vào yếu tố nào?', 'What heavily drives fossil fuel prices?'), back: q('Chi phí khai thác (thăm dò, khoan, vận chuyển, lưu kho, xử lí môi trường) và cung cầu thị trường.', 'Extraction costs (drilling, transport, storage, cleanup) and market supply-demand.') },
          { id: 'p9es-r5', front: q('Năng lượng tái tạo là gì? Nêu 4 dạng chính trong SGK.', 'What is renewable energy? Name 4 textbook types.'), back: q('Nguồn sẵn có trong tự nhiên, liên tục được bổ sung: Mặt Trời, gió, sóng biển, dòng sông (cùng sinh khối, địa nhiệt).', 'Natural sources continuously replenished: solar, wind, ocean waves, rivers (plus biomass, geothermal).') },
          { id: 'p9es-r6', front: q('Thế nào là sử dụng hiệu quả năng lượng?', 'What does efficient energy use mean?'), back: q('Dùng ít năng lượng hơn để thực hiện cùng một công việc, ví dụ thay đèn sợi đốt bằng đèn LED.', 'Using less energy for the same task, such as replacing incandescent bulbs with LEDs.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
