(function (root) {
  'use strict';
  var KL = root.KL, T = KL.svg.t;
  function q(vi, en) { return { vi: vi, en: en }; }
  function search(text) { return 'https://www.youtube.com/results?search_query=' + encodeURIComponent(text); }

  function figHook() {
    var inner = [
      '<rect x="14" y="14" width="156" height="184" rx="12" fill="#eff6ff" stroke="#2563eb" stroke-width="2"/>',
      T(92, 40, 'Đứng yên giữ tạ', 'Holding bar still', { size: 16, weight: 700, fill: '#1e40af' }),
      '<line x1="48" y1="104" x2="136" y2="104" stroke="#1e293b" stroke-width="6"/>',
      '<rect x="40" y="88" width="14" height="32" rx="3" fill="#475569"/>',
      '<rect x="130" y="88" width="14" height="32" rx="3" fill="#475569"/>',
      T(92, 168, 's = 0 -> A = 0', 's = 0 -> A = 0', { size: 15, weight: 700, fill: '#1d4ed8' }),

      '<rect x="190" y="14" width="156" height="184" rx="12" fill="#ecfdf5" stroke="#10b981" stroke-width="2"/>',
      T(268, 40, 'Nâng tạ lên cao', 'Lifting bar up', { size: 16, weight: 700, fill: '#065f46' }),
      '<line x1="224" y1="86" x2="312" y2="86" stroke="#1e293b" stroke-width="6"/>',
      '<rect x="216" y="70" width="14" height="32" rx="3" fill="#16a34a"/>',
      '<rect x="306" y="70" width="14" height="32" rx="3" fill="#16a34a"/>',
      '<line x1="268" y1="138" x2="268" y2="104" stroke="#16a34a" stroke-width="4"/>',
      '<polygon points="268,96 260,108 276,108" fill="#16a34a"/>',
      T(268, 168, 's > 0 -> A = F·s', 's > 0 -> A = F·s', { size: 15, weight: 700, fill: '#047857' })
    ];
    return '<svg viewBox="0 0 360 212" xmlns="http://www.w3.org/2000/svg">' + inner.join('') + '</svg>';
  }

  function figWorkFormula() {
    var inner = [
      '<rect x="14" y="14" width="332" height="180" rx="12" fill="#f8fafc" stroke="#2563eb" stroke-width="2"/>',
      '<rect x="44" y="80" width="70" height="46" rx="6" fill="#93c5fd" stroke="#1d4ed8" stroke-width="2.5"/>',
      '<line x1="114" y1="103" x2="226" y2="103" stroke="#dc2626" stroke-width="4"/>',
      '<polygon points="232,103 218,95 218,111" fill="#dc2626"/>',
      T(170, 80, 'Lực F', 'Force F', { size: 16, weight: 700, fill: '#b91c1c' }),
      '<line x1="44" y1="142" x2="286" y2="142" stroke="#0f172a" stroke-width="2.5" stroke-dasharray="6,4"/>',
      T(180, 168, 'Quãng đường s -> A = F · s (J)', 'Distance s -> A = F · s (J)', { size: 16, weight: 700, fill: '#0f172a' })
    ];
    return '<svg viewBox="0 0 360 208" xmlns="http://www.w3.org/2000/svg">' + inner.join('') + '</svg>';
  }

  function figPowerFormula() {
    var inner = [
      '<rect x="14" y="14" width="156" height="174" rx="12" fill="#fef3c7" stroke="#d97706" stroke-width="2"/>',
      T(92, 42, 'Xe 1: 500 J / 10 s', 'Lift 1: 500 J / 10 s', { size: 15, weight: 700, fill: '#92400e' }),
      '<rect x="42" y="96" width="100" height="24" rx="5" fill="#fbbf24"/>',
      T(92, 156, '50 J mỗi giây', '50 J per second', { size: 15, weight: 700, fill: '#78350f' }),

      '<rect x="190" y="14" width="156" height="174" rx="12" fill="#ecfdf5" stroke="#10b981" stroke-width="2"/>',
      T(268, 42, 'Xe 2: 700 J / 15 s', 'Lift 2: 700 J / 15 s', { size: 15, weight: 700, fill: '#065f46' }),
      '<rect x="218" y="96" width="94" height="24" rx="5" fill="#34d399"/>',
      T(268, 156, '~46,7 J mỗi giây', '~46.7 J per second', { size: 15, weight: 700, fill: '#047857' })
    ];
    return '<svg viewBox="0 0 360 202" xmlns="http://www.w3.org/2000/svg">' + inner.join('') + '</svg>';
  }

  function figUnits() {
    var inner = [
      '<rect x="14" y="14" width="332" height="78" rx="10" fill="#eff6ff" stroke="#2563eb" stroke-width="2"/>',
      T(180, 40, 'Công A: 1 J = 1 N·m', 'Work A: 1 J = 1 N·m', { size: 16, weight: 700, fill: '#1e40af' }),
      T(180, 70, '1 kJ = 1 000 J · 1 cal = 4,186 J', '1 kJ = 1,000 J · 1 cal = 4.186 J', { size: 15, fill: '#1d4ed8' }),

      '<rect x="14" y="106" width="332" height="78" rx="10" fill="#fef3c7" stroke="#d97706" stroke-width="2"/>',
      T(180, 132, 'Công suất P: 1 W = 1 J/s', 'Power P: 1 W = 1 J/s', { size: 16, weight: 700, fill: '#92400e' }),
      T(180, 162, '1 kW = 1 000 W · 1 HP = 746 W', '1 kW = 1,000 W · 1 HP = 746 W', { size: 15, fill: '#78350f' })
    ];
    return '<svg viewBox="0 0 360 198" xmlns="http://www.w3.org/2000/svg">' + inner.join('') + '</svg>';
  }

  function figSummaryMap() {
    var inner = [
      '<rect x="92" y="12" width="176" height="52" rx="12" fill="#e0e7ff" stroke="#4f46e5" stroke-width="2.5"/>',
      T(180, 34, 'Truyền năng lượng', 'Energy transfer', { size: 16, weight: 700, fill: '#312e81' }),

      '<line x1="130" y1="64" x2="88" y2="112" stroke="#475569" stroke-width="2.5"/>',
      '<line x1="230" y1="64" x2="272" y2="112" stroke="#475569" stroke-width="2.5"/>',

      '<rect x="14" y="114" width="148" height="86" rx="10" fill="#eff6ff" stroke="#2563eb" stroke-width="2"/>',
      T(88, 144, 'Công A = F · s', 'Work A = F · s', { size: 16, weight: 700, fill: '#1e40af' }),
      T(88, 174, 'Đơn vị: jun (J)', 'Unit: joule (J)', { size: 15, fill: '#1d4ed8' }),

      '<rect x="198" y="114" width="148" height="86" rx="10" fill="#fef3c7" stroke="#d97706" stroke-width="2"/>',
      T(272, 144, 'Công suất P = A / t', 'Power P = A / t', { size: 16, weight: 700, fill: '#92400e' }),
      T(272, 174, 'Đơn vị: oát (W)', 'Unit: watt (W)', { size: 15, fill: '#78350f' })
    ];
    return '<svg viewBox="0 0 360 214" xmlns="http://www.w3.org/2000/svg">' + inner.join('') + '</svg>';
  }

  function figKpCard(bg, st, vi, en) {
    return '<svg viewBox="0 0 320 140" xmlns="http://www.w3.org/2000/svg">' +
      '<rect x="12" y="12" width="296" height="116" rx="14" fill="' + bg + '" stroke="' + st + '" stroke-width="2.5"/>' +
      T(160, 62, vi, en, { size: 17, weight: 700, fill: '#0f172a' }) +
      '</svg>';
  }

  function figConnectEnergy() {
    var inner = [
      '<rect x="14" y="16" width="148" height="162" rx="12" fill="#eff6ff" stroke="#2563eb" stroke-width="2"/>',
      T(88, 48, 'Thực hiện công', 'Doing work', { size: 16, weight: 700, fill: '#1e40af' }),
      T(88, 112, 'Đẩy xe đi đoạn s', 'Push cart by s', { size: 15, fill: '#1d4ed8' }),

      '<line x1="166" y1="97" x2="192" y2="97" stroke="#334155" stroke-width="3"/>',
      '<polygon points="195,97 185,91 185,103" fill="#334155"/>',

      '<rect x="198" y="16" width="148" height="162" rx="12" fill="#ecfdf5" stroke="#10b981" stroke-width="2"/>',
      T(272, 48, 'Cơ năng tăng', 'Energy increases', { size: 16, weight: 700, fill: '#065f46' }),
      T(272, 112, 'Xe có động năng', 'Cart gains KE', { size: 15, fill: '#047857' })
    ];
    return '<svg viewBox="0 0 360 194" xmlns="http://www.w3.org/2000/svg">' + inner.join('') + '</svg>';
  }

  KL.registerLesson({
    id: 'p9-work-power',
    version: 1,
    minutes: 30,
    summary: q(
      'Khi nào một lực thực hiện công cơ học và vì sao máy làm nhiều công hơn chưa chắc có công suất lớn hơn?',
      'When does a force do mechanical work, and why can more work still mean lower power?'
    ),
    terms: [
      { vi: 'công cơ học', en: 'mechanical work' },
      { vi: 'jun (J)', en: 'joule (J)' },
      { vi: 'công suất', en: 'power' },
      { vi: 'oát (W)', en: 'watt (W)' },
      { vi: 'mã lực (HP)', en: 'horsepower (HP)' }
    ],
    videos: [
      { kind: 'video', lang: 'vi', source: 'Thầy Nguyễn Chí Sơn', verified: '2026-12-17', title: { vi: 'Công và công suất', en: 'Work and power' }, url: 'https://www.youtube.com/watch?v=9C46Jk4DYUo' },
      { kind: 'video', lang: 'vi', source: 'VietJack Tiểu học & THCS', verified: '2026-12-17', title: { vi: 'Tính công, công suất', en: 'Computing work and power' }, url: 'https://www.youtube.com/watch?v=JiVxrDYL5KM' },
      { kind: 'video', lang: 'vi', source: 'Học trực tuyến OLM', verified: '2026-12-17', title: { vi: 'Công suất trong đời sống', en: 'Power in daily life' }, url: 'https://www.youtube.com/watch?v=GK83XaGbLi0' },
      { kind: 'search', lang: 'en', source: 'YouTube', title: q('Công cơ học và công suất (tiếng Anh)', 'Mechanical work and power (English)'), url: search('physics mechanical work and power explained middle school') },
      { kind: 'search', lang: 'en', source: 'YouTube', title: q('Phân biệt công và công suất (tiếng Anh)', 'Work joules vs power watts (English)'), url: search('difference between work joules and power watts') }
    ],
    steps: {
      hook: {
        scenario: q(
          'Một vận động viên nâng thanh tạ lên cao rồi đứng yên giữ nguyên trên vai suốt 10 giây.',
          'A weightlifter lifts a barbell and then holds it completely still on their shoulders for 10 seconds.'
        ),
        figure: {
          svg: figHook(),
          alt: q('Bên trái: đứng yên giữ tạ (s = 0, công A = 0). Bên phải: nâng tạ lên cao (s > 0, công A = F·s).', 'Left: holding bar still (s = 0, A = 0). Right: lifting bar up (s > 0, A = F·s).')
        },
        prompt: q('Trong 10 giây đứng yên giữ tạ đó, lực giữ tạ có thực hiện công cơ học không?', 'During those 10 seconds of holding still, does the holding force do mechanical work?'),
        options: [
          { text: q('Không, vì thanh tạ không dịch chuyển (s = 0)', 'No, because the barbell does not move (s = 0)') },
          { text: q('Có, vì vận động viên phải dùng lực rất lớn và mỏi tay', 'Yes, because the lifter uses a huge force and tires') },
          { text: q('Có, và công tăng dần theo thời gian giữ tạ', 'Yes, and the work grows with holding time') }
        ],
        answer: 0,
        reveal: q(
          'Đúng rồi! Trong vật lí, công cơ học chỉ có khi lực làm vật dịch chuyển theo hướng của lực; khi đứng yên thì s = 0 nên A = 0.',
          'Right! In physics, mechanical work requires displacement along the force; when stationary, s = 0 so A = 0.'
        )
      },
      explore: {
        intro: q(
          'Kéo các thanh trượt lực F, độ cao nâng s và thời gian t để xem công A và công suất P thay đổi thế nào.',
          'Drag the force F, height s, and time t sliders to explore how work A and power P change.'
        ),
        widget: 'p9-work-power/lift-crate',
        tasks: [
          { id: 'p9wp-t1', auto: true, text: q('Chỉnh lực F và độ cao s để tạo ra công A ≥ 2 000 J.', 'Adjust F and s to produce work A ≥ 2,000 J.') },
          { id: 'p9wp-t2', auto: true, text: q('Giảm thời gian xuống t ≤ 4 s sao cho công suất P ≥ 400 W.', 'Lower time to t ≤ 4 s so that power P ≥ 400 W.') }
        ]
      },
      why: {
        blocks: [
          {
            type: 'chain',
            title: q('Từ công cơ học đến công suất', 'From mechanical work to power'),
            items: [
              {
                svg: figWorkFormula(),
                alt: q('Lực F kéo vật dịch chuyển đoạn s theo hướng lực: A = F·s (J).', 'Force F moves an object distance s along the force: A = F·s (J).'),
                text: q('Công là số đo năng lượng truyền qua tương tác. Khi lực cùng hướng dịch chuyển: A = F · s.', 'Work measures energy transferred by interaction. Along the force direction: A = F · s.')
              },
              {
                svg: figPowerFormula(),
                alt: q('So sánh 2 xe nâng SGK: 500 J trong 10 s (50 W) lớn hơn 700 J trong 15 s (~46,7 W).', 'Comparing two lifts: 500 J in 10 s (50 W) beats 700 J in 15 s (~46.7 W).'),
                text: q('Công suất là tốc độ thực hiện công: P = A / t. Làm cùng công nhanh hơn thì công suất lớn hơn.', 'Power is the rate of doing work: P = A / t. Doing the same work faster means higher power.')
              },
              {
                svg: figUnits(),
                alt: q('Đơn vị công J, kJ, cal và đơn vị công suất W, kW, HP (1 HP = 746 W).', 'Work units J, kJ, cal and power units W, kW, HP (1 HP = 746 W).'),
                text: q('Công đo bằng J, kJ, cal, BTU; công suất đo bằng W, kW, HP (1 HP = 746 W).', 'Work uses J, kJ, cal, BTU; power uses W, kW, HP (1 HP = 746 W).')
              }
            ]
          },
          {
            type: 'text',
            text: q(
              'Lực vuông góc hướng dịch chuyển có công bằng 0. Công suất cũng đo tốc độ chuyển hoá năng lượng (đèn 50 W chuyển 50 J/s).',
              'A force perpendicular to motion does zero work. Power also measures energy rate (a 50 W bulb uses 50 J/s).'
            )
          },
          {
            type: 'check',
            question: {
              id: 'p9wp-c1',
              type: 'mcq',
              prompt: q(
                'Một người xách xô nước đi đều trên sân nằm ngang. Lực nâng thẳng đứng của tay có thực hiện công cơ học không?',
                'A person carries a bucket steadily across a flat yard. Does the upward force do mechanical work?'
              ),
              options: [
                { text: q('Không, vì lực nâng vuông góc hướng đi ngang', 'No, upward force is perpendicular to motion'), correct: true, feedback: q('Chính xác! Lực vuông góc với phương dịch chuyển thì công của lực đó bằng 0.', 'Correct! A force perpendicular to displacement does zero work.') },
                { text: q('Có, bằng trọng lượng xô nước nhân quãng đường đi ngang', 'Yes, equal to bucket weight times the horizontal distance'), feedback: q('Công thức A = F · s chỉ dùng khi vật dịch chuyển theo hướng của lực.', 'A = F · s only applies when displacement is along the force.') },
                { text: q('Có, miễn là người đó đi thật nhanh trên sân', 'Yes, as long as the person walks very fast'), feedback: q('Đi nhanh hay chậm vẫn vuông góc phương thẳng đứng nên công lực nâng vẫn bằng 0.', 'Speed does not change the 90-degree angle; upward work stays zero.') },
                { text: q('Chỉ bằng 0 khi chiếc xô rỗng không có nước', 'Only zero when the bucket is empty'), feedback: q('Dù xô nặng hay nhẹ, lực thẳng đứng vuông góc dịch chuyển ngang đều cho công bằng 0.', 'Heavy or light, a vertical force perpendicular to horizontal motion does zero work.') }
              ],
              explain: q('Khi phương của lực vuông góc với phương dịch chuyển thì công của lực đó bằng 0.', 'When a force is perpendicular to the direction of motion, its work is zero.')
            }
          }
        ]
      },
      summary: {
        figure: {
          svg: figSummaryMap(),
          alt: q('Sơ đồ nối Truyền năng lượng với Công A = F·s (J) và Công suất P = A/t (W).', 'Diagram linking Energy transfer to Work A = F·s (J) and Power P = A/t (W).'),
          caption: q('Công đo năng lượng truyền; công suất đo tốc độ thực hiện công.', 'Work measures energy transferred; power measures how fast.')
        },
        keyPoints: [
          {
            svg: figKpCard('#eff6ff', '#2563eb', 'A = F · s (J)', 'A = F · s (J)'),
            alt: q('Công thức công cơ học A = F·s.', 'Formula A = F·s.'),
            text: q('Công cơ học: A = F·s, đơn vị jun (J).', 'Mechanical work: A = F·s, unit joule (J).')
          },
          {
            svg: figKpCard('#f1f5f9', '#64748b', 'Đứng yên / vuông góc', 'Still / perpendicular'),
            alt: q('Trường hợp công bằng 0.', 'Zero work cases.'),
            text: q('Vật đứng yên hoặc đi vuông góc phương lực thì A = 0.', 'Still or perpendicular motion gives A = 0.')
          },
          {
            svg: figKpCard('#fef3c7', '#d97706', 'P = A / t (W)', 'P = A / t (W)'),
            alt: q('Công thức công suất P = A/t.', 'Formula P = A/t.'),
            text: q('Công suất: P = A/t, đơn vị oát (W).', 'Power: P = A/t, unit watt (W).')
          },
          {
            svg: figKpCard('#ecfdf5', '#10b981', '1 HP = 746 W', '1 HP = 746 W'),
            alt: q('Quy đổi đơn vị công suất.', 'Power unit conversions.'),
            text: q('Đổi đơn vị: 1 kJ=1000 J, 1 kW=1000 W, 1 HP=746 W.', 'Units: 1 kJ=1000 J, 1 kW=1000 W, 1 HP=746 W.')
          }
        ],
        links: [
          {
            lesson: 'p9-mechanical-energy',
            note: q(
              'Thực hiện công là cách truyền năng lượng làm thay đổi động năng và thế năng đã học ở Bài 2–3 (Động năng, Thế năng và Cơ năng).',
              'Doing work transfers energy, changing kinetic and potential energy from Mechanical Energy.'
            )
          }
        ]
      },
      practice: {
        questions: [
          {
            id: 'p9wp-p1',
            type: 'mcq',
            kind: 'explain',
            prompt: q('Trường hợp nào sau đây có thực hiện công cơ học?', 'In which situation is mechanical work being done?'),
            options: [
              { text: q('Xe nâng đưa thùng hàng lên sàn xe tải', 'A forklift lifts a crate onto a truck'), correct: true, feedback: q('Chuẩn xác! Lực nâng hướng lên làm thùng hàng dịch chuyển lên trên.', 'Spot on! The upward force moves the crate upward.') },
              { text: q('Học sinh ngồi yên đọc sách trên ghế', 'A student sits still reading a book'), feedback: q('Không có quãng đường dịch chuyển nên không có công cơ học.', 'No displacement occurs, so no mechanical work is done.') },
              { text: q('Người đẩy mạnh hết sức vào bức tường gạch đứng im', 'Someone pushes hard against a solid brick wall'), feedback: q('Tường không dịch chuyển (s = 0) nên công cơ học bằng 0.', 'The wall does not move (s = 0), so work is zero.') },
              { text: q('Vận động viên đứng yên giữ tạ trên cao', 'A lifter stands motionless holding a barbell'), feedback: q('Thanh tạ đứng yên nên lực giữ không thực hiện công.', 'The barbell does not move, so no mechanical work is done.') }
            ],
            explain: q('Chỉ có công cơ học khi có lực tác dụng làm vật dịch chuyển theo hướng của lực.', 'Mechanical work occurs only when a force moves an object along its direction.')
          },
          {
            id: 'p9wp-p2',
            type: 'numeric',
            kind: 'compute',
            prompt: q(
              'Ví dụ minh hoạ: Một người kéo thùng hàng bằng lực không đổi 300 N đi được 4 m theo hướng của lực. Tính công đã thực hiện (đơn vị J).',
              'Example: A worker pulls a crate with a steady 300 N force over 4 m along the force direction. Find the work done (in J).'
            ),
            answer: 1200,
            unit: q('J', 'J'),
            wrongFeedback: q('Áp dụng công thức A = F · s = 300 · 4 = 1 200 J.', 'Use A = F · s = 300 · 4 = 1,200 J.'),
            explain: q('A = F · s = 300 · 4 = 1 200 J.', 'A = F · s = 300 · 4 = 1,200 J.')
          },
          {
            id: 'p9wp-p3',
            type: 'mcq',
            kind: 'find-error',
            prompt: q(
              'Nam nói: "Xe nâng 2 làm công 700 J lớn hơn xe nâng 1 làm công 500 J, nên chắc chắn xe nâng 2 có công suất lớn hơn." Lỗi sai ở đâu?',
              'Nam says: "Forklift 2 does 700 J while Forklift 1 does 500 J, so Forklift 2 must have higher power." What is the error?'
            ),
            options: [
              { text: q('Chưa chia cho thời gian (P = A / t)', 'Ignored time taken (P = A / t)'), correct: true, feedback: q('Đúng! Ví dụ 500 J trong 10 s (50 W) lại có công suất lớn hơn 700 J trong 15 s (~46,7 W).', 'Right! For example, 500 J in 10 s (50 W) beats 700 J in 15 s (~46.7 W).') },
              { text: q('Công suất chỉ phụ thuộc lực nâng, không phụ thuộc công', 'Power depends only on force, not on work'), feedback: q('Công suất P = A / t phụ thuộc cả công A lẫn thời gian t.', 'Power P = A / t depends on both work A and time t.') },
              { text: q('Đơn vị công suất là jun (J), không cần chia thời gian', 'Power is measured in joules without dividing by time'), feedback: q('Jun là đơn vị công; công suất đo bằng oát (1 W = 1 J/s).', 'Joules measure work; power is measured in watts (1 W = 1 J/s).') },
              { text: q('Hai xe nâng luôn cùng công suất nếu nâng cùng độ cao', 'Two lifts always have equal power at the same height'), feedback: q('Khác trọng lượng và thời gian sẽ cho công suất khác nhau.', 'Different weights and times give different powers.') }
            ],
            explain: q('Muốn so sánh công suất phải xét cả công A và thời gian t qua P = A / t.', 'Comparing power requires both work A and time t via P = A / t.')
          },
          {
            id: 'p9wp-p4',
            type: 'numeric',
            kind: 'compute',
            prompt: q(
              'Ví dụ minh hoạ: Một động cơ thực hiện công 2 400 J trong thời gian 8 s. Tính công suất của động cơ (đơn vị W).',
              'Example: A motor performs 2,400 J of work in 8 s. Calculate its power (in W).'
            ),
            answer: 300,
            unit: q('W', 'W'),
            wrongFeedback: q('Tính theo công thức P = A / t = 2 400 : 8 = 300 W.', 'Use P = A / t = 2,400 / 8 = 300 W.'),
            explain: q('P = A / t = 2 400 : 8 = 300 W.', 'P = A / t = 2,400 / 8 = 300 W.')
          },
          {
            id: 'p9wp-p5',
            type: 'mcq',
            kind: 'what-if',
            prompt: q('Nếu một cần cẩu thực hiện cùng một công A nhưng rút ngắn thời gian xuống còn một nửa, công suất thay đổi thế nào?', 'If a crane does the same work A in half the time, how does its power change?'),
            options: [
              { text: q('Tăng gấp đôi', 'Doubles'), correct: true, feedback: q('Đúng rồi! Vì P = A / t, giữ nguyên A và giảm t một nửa thì P tăng gấp 2 lần.', 'Right! Since P = A / t, halving t for the same A doubles P.') },
              { text: q('Giảm một nửa', 'Halves'), feedback: q('Thời gian t ở mẫu số nên t giảm thì P phải tăng.', 'Time t is in the denominator, so shorter time means higher power.') },
              { text: q('Không đổi', 'Stays unchanged'), feedback: q('Làm cùng công nhanh gấp đôi nghĩa là công suất tăng gấp đôi.', 'Doing the same work twice as fast requires twice the power.') },
              { text: q('Tăng gấp bốn lần', 'Quadruples'), feedback: q('Công suất tỉ lệ nghịch bậc nhất với t nên chỉ tăng gấp đôi.', 'Power is inversely proportional to t, so it doubles.') }
            ],
            explain: q('Theo P = A / t, cùng công A mà thời gian giảm một nửa thì công suất tăng gấp đôi.', 'By P = A / t, halving time for the same work doubles the power.')
          },
          {
            id: 'p9wp-p6',
            type: 'mcq',
            kind: 'connect',
            figure: {
              svg: figConnectEnergy(),
              alt: q('Sơ đồ nối Thực hiện công đẩy xe đi đoạn s với Cơ năng tăng (xe có động năng).', 'Diagram linking Doing work pushing a cart over s to increased kinetic energy.')
            },
            prompt: q('Một người đẩy xe hàng đứng yên chạy trên sàn ngang một đoạn s. Vì sao xe hàng có động năng?', 'A person pushes a still cart across a flat floor over distance s. Why does the cart gain kinetic energy?'),
            options: [
              { text: q('Người đã thực hiện công truyền năng lượng', 'Work transferred energy to the cart'), correct: true, feedback: q('Chính xác! Thực hiện công truyền năng lượng từ người sang xe, làm tăng động năng của xe.', 'Correct! Doing work transfers energy to the cart, increasing its kinetic energy.') },
              { text: q('Xe hàng tự sinh ra động năng khi bánh xe chạm sàn', 'The cart creates kinetic energy on its own'), feedback: q('Năng lượng không tự sinh ra mà truyền từ người đẩy qua thực hiện công.', 'Energy is not created from nothing; it transfers via work.') },
              { text: q('Do trọng lực hướng xuống thực hiện công trên sàn ngang', 'Because downward gravity did work along the flat floor'), feedback: q('Trọng lực vuông góc với sàn ngang nên công của trọng lực bằng 0.', 'Gravity is perpendicular to the horizontal floor and does zero work.') },
              { text: q('Vì động năng không liên quan gì đến công cơ học', 'Because kinetic energy is unrelated to mechanical work'), feedback: q('Công cơ học chính là số đo phần năng lượng truyền cho vật.', 'Mechanical work directly measures the energy transferred.') }
            ],
            explain: q('Thực hiện công là hình thức truyền năng lượng giúp vật tăng động năng hoặc thế năng.', 'Doing work transfers energy, increasing an object\'s kinetic or potential energy.')
          }
        ]
      },
      apply: {
        intro: q('Vận dụng công thức công và công suất để so sánh thiết bị và đọc thông số thực tế.', 'Apply work and power formulas to compare machines and read real ratings.'),
        questions: [
          {
            id: 'p9wp-a1',
            type: 'mcq',
            kind: 'real-world',
            prompt: q(
              'Ví dụ minh hoạ: Hai máy kéo nâng vật: máy I làm công 600 J trong 12 s, máy II làm công 400 J trong 5 s. Máy nào có công suất lớn hơn?',
              'Example: Machine I does 600 J in 12 s; Machine II does 400 J in 5 s. Which machine has higher power?'
            ),
            options: [
              { text: q('Máy II (80 W lớn hơn 50 W của máy I)', 'Machine II (80 W exceeds Machine I\'s 50 W)'), correct: true, feedback: q('Rất chính xác! P1 = 600 : 12 = 50 W, còn P2 = 400 : 5 = 80 W.', 'Spot on! P1 = 600 / 12 = 50 W, whereas P2 = 400 / 5 = 80 W.') },
              { text: q('Máy I vì thực hiện công 600 J lớn hơn', 'Machine I because 600 J is more work'), feedback: q('Máy I làm nhiều công hơn nhưng mất tới 12 s nên tốc độ sinh công nhỏ hơn.', 'Machine I does more work but takes 12 s, giving a lower rate.') },
              { text: q('Hai máy có công suất bằng nhau', 'Both machines have equal power'), feedback: q('600 : 12 = 50 W khác với 400 : 5 = 80 W.', '600 / 12 = 50 W is not equal to 400 / 5 = 80 W.') },
              { text: q('Không so sánh được vì thiếu khối lượng vật', 'Cannot compare without knowing mass'), feedback: q('Đã biết đủ công A và thời gian t nên tính trực tiếp P = A / t.', 'Both work A and time t are given, so P = A / t applies directly.') }
            ],
            explain: q('So sánh P = A / t: máy I đạt 50 W, máy II đạt 80 W nên máy II mạnh hơn.', 'Comparing P = A / t: Machine I is 50 W and Machine II is 80 W.')
          },
          {
            id: 'p9wp-a2',
            type: 'mcq',
            kind: 'real-world',
            prompt: q('Trên một bóng đèn ghi công suất 50 W. Con số đó cho biết điều gì?', 'A light bulb is rated at 50 W. What does this rating mean?'),
            options: [
              { text: q('Mỗi giây chuyển hoá 50 J điện năng', 'Converts 50 J of energy each second'), correct: true, feedback: q('Đúng chuẩn! 1 W = 1 J/s nên 50 W nghĩa là chuyển hoá 50 J năng lượng mỗi giây.', 'Exactly! 1 W = 1 J/s, so 50 W means 50 J of energy converted every second.') },
              { text: q('Bóng đèn chỉ dùng được tối đa 50 giây rồi tự hỏng', 'The bulb lasts only 50 seconds before burning out'), feedback: q('Oát (W) là đơn vị công suất, không phải thời gian sử dụng.', 'Watts measure power, not lifespan in seconds.') },
              { text: q('Bóng đèn chịu được lực đẩy tối đa 50 N', 'The bulb withstands a maximum push of 50 N'), feedback: q('Lực đo bằng niutơn (N), còn W là tốc độ chuyển hoá năng lượng.', 'Force is in newtons (N); watts measure energy rate.') },
              { text: q('Mỗi phút bóng đèn tiêu thụ đúng 50 J điện năng', 'It uses 50 J of electrical energy each minute'), feedback: q('1 W = 1 J/s tính theo mỗi giây chứ không phải mỗi phút.', '1 W = 1 J/s is per second, not per minute.') }
            ],
            explain: q('Công suất 50 W nghĩa là thiết bị chuyển hoá 50 J năng lượng trong mỗi giây.', 'A 50 W rating means 50 J of energy converted every second.')
          },
          {
            id: 'p9wp-a3',
            type: 'mcq',
            kind: 'real-world',
            prompt: q('Biết mỗi lần đập tim người thực hiện công khoảng 1 J. Dùng đồng hồ bấm giây, em ước lượng công suất của tim thế nào?', 'Each heartbeat does about 1 J of work. Using a stopwatch, how can you estimate the heart\'s power?'),
            options: [
              { text: q('Đếm N nhịp trong t giây, tính P = N / t', 'Count N beats in t s, find P = N / t'), correct: true, feedback: q('Rất hay! Tổng công N · 1 J chia cho thời gian đo t (giây) ra công suất tính bằng W.', 'Clever! Total work N · 1 J divided by t seconds gives power in watts.') },
              { text: q('Lấy tổng số nhịp đập N nhân với thời gian đo t (giây)', 'Multiply the total number of beats N by time t'), feedback: q('Công suất bằng công chia cho thời gian, không phải nhân.', 'Power equals work divided by time, not multiplied.') },
              { text: q('Lấy thời gian t chia cho số nhịp đập N', 'Divide time t by the number of beats N'), feedback: q('t / N là thời gian một nhịp đập (giây), không phải công suất (W).', 't / N is the period of one beat in seconds, not power.') },
              { text: q('Đo nhiệt độ cơ thể thay vì đếm nhịp tim', 'Measure body temperature instead of counting beats'), feedback: q('Nhiệt độ không cho biết số lần tim thực hiện công mỗi giây.', 'Temperature does not give heartbeats per second.') }
            ],
            explain: q('Tổng công tim thực hiện trong t giây là N · 1 J, nên công suất P = N / t (W).', 'Total work in t seconds is N · 1 J, so power is P = N / t (W).')
          },
          {
            id: 'p9wp-a4',
            type: 'open',
            kind: 'explain',
            prompt: q('Giải thích vì sao hai bạn có trọng lượng như nhau leo cùng cầu thang thì làm công bằng nhau, nhưng bạn chạy nhanh hơn lại có công suất lớn hơn.', 'Explain why two equal-weight students climbing the same stairs do equal work, yet the faster one has higher power.'),
            points: [
              q('Cùng trọng lượng và độ cao h nên công A = F · h bằng nhau', 'Same weight and height h mean equal work A = F · h'),
              q('Bạn chạy nhanh hơn có thời gian t nhỏ hơn nên P = A / t lớn hơn', 'The faster student has smaller time t, so P = A / t is larger')
            ],
            model: q(
              'Hai bạn có cùng trọng lượng và cùng leo lên độ cao như nhau nên công cơ học thực hiện là bằng nhau (A = F · s). Tuy nhiên, bạn chạy lên nhanh hơn tốn ít thời gian t hơn, nên theo P = A / t công suất của bạn đó lớn hơn.',
              'Both students have the same weight and climb the same height, so they do equal work (A = F · s). Because the faster student takes less time t, P = A / t gives them higher power.'
            ),
            explain: q('Công suất phụ thuộc cả công đã làm và thời gian thực hiện công đó.', 'Power depends on both the work done and the time taken.')
          }
        ],
        mission: q(
          'Đọc nhãn công suất (ghi theo W) trên 3 thiết bị điện trong nhà (ví dụ bóng đèn, quạt máy, nồi cơm điện) và thử ước lượng xem mỗi thiết bị chuyển hoá bao nhiêu jun điện năng trong 1 giây.',
          'Read the watt (W) rating on 3 home appliances (such as a lamp, fan, or rice cooker) to see how many joules each converts per second.'
        )
      },
      review: {
        cards: [
          { id: 'p9wp-r1', front: q('Công thức tính công cơ học khi lực cùng hướng dịch chuyển?', 'Formula for work when force is along motion?'), back: q('A = F · s (F tính bằng N, s tính bằng m, A tính bằng J).', 'A = F · s (F in N, s in m, A in J).') },
          { id: 'p9wp-r2', front: q('Khi nào lực tác dụng không thực hiện công cơ học?', 'When does a force do zero mechanical work?'), back: q('Khi vật đứng yên (s = 0) hoặc vật dịch chuyển vuông góc với phương của lực.', 'When the object does not move (s = 0) or moves perpendicular to the force.') },
          { id: 'p9wp-r3', front: q('Công suất là gì và tính bằng công thức nào?', 'What is power and its formula?'), back: q('Công suất là tốc độ thực hiện công: P = A / t (đơn vị oát, 1 W = 1 J/s).', 'Power is the rate of doing work: P = A / t (unit watt, 1 W = 1 J/s).') },
          { id: 'p9wp-r4', front: q('Quy đổi 1 kJ, 1 kW và 1 HP sang đơn vị chuẩn?', 'Convert 1 kJ, 1 kW, and 1 HP to SI units?'), back: q('1 kJ = 1 000 J; 1 kW = 1 000 W; 1 HP = 746 W.', '1 kJ = 1,000 J; 1 kW = 1,000 W; 1 HP = 746 W.') },
          { id: 'p9wp-r5', front: q('Bóng đèn ghi 50 W có ý nghĩa gì?', 'What does a 50 W rating on a bulb mean?'), back: q('Mỗi giây bóng đèn chuyển hoá 50 J điện năng thành quang năng và nhiệt năng.', 'Each second the bulb converts 50 J of electrical energy into light and heat.') },
          { id: 'p9wp-r6', front: q('Máy làm nhiều công hơn có luôn có công suất lớn hơn không?', 'Does doing more work always mean higher power?'), back: q('Không; cần chia công A cho thời gian t để biết tốc độ thực hiện công.', 'No; you must divide work A by time t to compare power.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
