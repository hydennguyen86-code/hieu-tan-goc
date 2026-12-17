(function (root) {
  'use strict';
  var KL = root.KL, T = KL.svg.t;
  function q(vi, en) { return { vi: vi, en: en }; }
  function search(text) { return 'https://www.youtube.com/results?search_query=' + encodeURIComponent(text); }

  function figHook() {
    var inner = [
      '<rect x="14" y="14" width="156" height="184" rx="12" fill="#fef3c7" stroke="#d97706" stroke-width="2"/>',
      T(92, 42, 'Bóng đèn', 'Light bulb', { size: 16, weight: 700, fill: '#92400e' }),
      '<circle cx="92" cy="104" r="24" fill="#fde047" stroke="#ca8a04" stroke-width="2.5"/>',
      T(92, 168, '220 V - 60 W', '220 V - 60 W', { size: 16, weight: 700, fill: '#78350f' }),

      '<rect x="190" y="14" width="156" height="184" rx="12" fill="#eff6ff" stroke="#2563eb" stroke-width="2"/>',
      T(268, 42, 'Bàn là điện', 'Electric iron', { size: 16, weight: 700, fill: '#1e40af' }),
      '<path d="M232,120 L304,120 L292,92 L248,92 Z" fill="#93c5fd" stroke="#1d4ed8" stroke-width="2.5"/>',
      T(268, 168, '220 V - 1 000 W', '220 V - 1,000 W', { size: 15, weight: 700, fill: '#1d4ed8' })
    ];
    return '<svg viewBox="0 0 360 212" xmlns="http://www.w3.org/2000/svg">' + inner.join('') + '</svg>';
  }

  function figEnergyFormulas() {
    var inner = [
      '<rect x="14" y="14" width="332" height="80" rx="10" fill="#eff6ff" stroke="#2563eb" stroke-width="2"/>',
      T(180, 42, 'Năng lượng điện: W = U · I · t', 'Electrical energy: W = U · I · t', { size: 16, weight: 700, fill: '#1e40af' }),
      T(180, 74, 'Đơn vị: J (V · A · s)', 'Unit: J (V · A · s)', { size: 15, fill: '#1d4ed8' }),

      '<rect x="14" y="108" width="332" height="80" rx="10" fill="#fef3c7" stroke="#d97706" stroke-width="2"/>',
      T(180, 136, 'Công suất điện: P = U · I', 'Electric power: P = U · I', { size: 16, weight: 700, fill: '#92400e' }),
      T(180, 168, 'Đơn vị: W (1 W = 1 J/s)', 'Unit: W (1 W = 1 J/s)', { size: 15, fill: '#78350f' })
    ];
    return '<svg viewBox="0 0 360 202" xmlns="http://www.w3.org/2000/svg">' + inner.join('') + '</svg>';
  }

  function figMeter() {
    var inner = [
      '<rect x="14" y="14" width="332" height="178" rx="12" fill="#ecfdf5" stroke="#10b981" stroke-width="2"/>',
      T(180, 44, 'Công tơ điện đo điện năng', 'Electric meter measures energy', { size: 16, weight: 700, fill: '#065f46' }),
      '<rect x="70" y="64" width="220" height="46" rx="8" fill="#0f172a"/>',
      '<text x="180" y="95" text-anchor="middle" font-size="22" font-weight="700" fill="#4ade80">1 kWh</text>',
      T(180, 146, '1 số đếm = 1 kWh', '1 meter unit = 1 kWh', { size: 16, weight: 700, fill: '#047857' }),
      T(180, 176, '1 kWh = 3,6 · 10⁶ J', '1 kWh = 3.6 × 10⁶ J', { size: 15, fill: '#065f46' })
    ];
    return '<svg viewBox="0 0 360 206" xmlns="http://www.w3.org/2000/svg">' + inner.join('') + '</svg>';
  }

  function figConvert() {
    var inner = [
      '<rect x="14" y="14" width="332" height="54" rx="10" fill="#fef3c7" stroke="#d97706" stroke-width="2"/>',
      T(180, 38, 'Bàn là, nồi cơm -> Nhiệt năng', 'Iron, cooker -> Thermal energy', { size: 15, weight: 700, fill: '#92400e' }),
      '<rect x="14" y="78" width="332" height="54" rx="10" fill="#eff6ff" stroke="#2563eb" stroke-width="2"/>',
      T(180, 102, 'Đèn điện -> Quang năng + Nhiệt', 'Lamps -> Light + Thermal energy', { size: 15, weight: 700, fill: '#1e40af' }),
      '<rect x="14" y="142" width="332" height="54" rx="10" fill="#ecfdf5" stroke="#10b981" stroke-width="2"/>',
      T(180, 166, 'Quạt điện -> Cơ năng + Nhiệt', 'Fan -> Mechanical + Thermal', { size: 15, weight: 700, fill: '#065f46' })
    ];
    return '<svg viewBox="0 0 360 210" xmlns="http://www.w3.org/2000/svg">' + inner.join('') + '</svg>';
  }

  function figSummaryMap() {
    var inner = [
      '<rect x="86" y="12" width="188" height="50" rx="12" fill="#e0e7ff" stroke="#4f46e5" stroke-width="2.5"/>',
      T(180, 34, 'Điện năng & Công suất', 'Energy & Power', { size: 16, weight: 700, fill: '#312e81' }),
      '<line x1="130" y1="62" x2="88" y2="110" stroke="#475569" stroke-width="2.5"/>',
      '<line x1="230" y1="62" x2="272" y2="110" stroke="#475569" stroke-width="2.5"/>',
      '<rect x="14" y="112" width="148" height="86" rx="10" fill="#eff6ff" stroke="#2563eb" stroke-width="2"/>',
      T(88, 142, 'W = U·I·t (J)', 'W = U·I·t (J)', { size: 16, weight: 700, fill: '#1e40af' }),
      T(88, 174, 'Công tơ: kWh', 'Meter: kWh', { size: 15, fill: '#1d4ed8' }),
      '<rect x="198" y="112" width="148" height="86" rx="10" fill="#fef3c7" stroke="#d97706" stroke-width="2"/>',
      T(272, 142, 'P = U·I (W)', 'P = U·I (W)', { size: 16, weight: 700, fill: '#92400e' }),
      T(272, 174, 'Giá trị định mức', 'Rated power', { size: 15, fill: '#78350f' })
    ];
    return '<svg viewBox="0 0 360 212" xmlns="http://www.w3.org/2000/svg">' + inner.join('') + '</svg>';
  }

  function figKpCard(bg, st, vi, en) {
    return '<svg viewBox="0 0 320 140" xmlns="http://www.w3.org/2000/svg">' +
      '<rect x="12" y="12" width="296" height="116" rx="14" fill="' + bg + '" stroke="' + st + '" stroke-width="2.5"/>' +
      T(160, 62, vi, en, { size: 17, weight: 700, fill: '#0f172a' }) +
      '</svg>';
  }

  function figConnectOhm() {
    var inner = [
      '<rect x="14" y="16" width="148" height="162" rx="12" fill="#eff6ff" stroke="#2563eb" stroke-width="2"/>',
      T(88, 48, 'Định luật Ohm', 'Ohm\'s law', { size: 16, weight: 700, fill: '#1e40af' }),
      T(88, 112, 'I = U / R (Bài 11)', 'I = U / R (L11)', { size: 15, fill: '#1d4ed8' }),
      '<line x1="166" y1="97" x2="192" y2="97" stroke="#334155" stroke-width="3"/>',
      '<polygon points="195,97 185,91 185,103" fill="#334155"/>',
      '<rect x="198" y="16" width="148" height="162" rx="12" fill="#fef3c7" stroke="#d97706" stroke-width="2"/>',
      T(272, 48, 'Công suất (Bài 13)', 'Power (L13)', { size: 15, weight: 700, fill: '#92400e' }),
      T(272, 112, 'P = U · I -> W = P·t', 'P = U · I -> W = P·t', { size: 15, fill: '#78350f' })
    ];
    return '<svg viewBox="0 0 360 194" xmlns="http://www.w3.org/2000/svg">' + inner.join('') + '</svg>';
  }

  KL.registerLesson({
    id: 'p9-electric-power',
    version: 1,
    minutes: 25,
    summary: q(
      'Con số "220 V - 60 W" trên bóng đèn và "số điện kWh" trên công tơ điện cho biết điều gì?',
      'What do "220 V - 60 W" on a bulb and "kWh" on a home electric meter actually measure?'
    ),
    terms: [
      { vi: 'năng lượng điện (điện năng)', en: 'electrical energy' },
      { vi: 'công suất điện', en: 'electric power' },
      { vi: 'công suất điện định mức', en: 'rated electric power' },
      { vi: 'công tơ điện', en: 'electric meter' },
      { vi: 'kilô oát giờ (kWh)', en: 'kilowatt-hour (kWh)' }
    ],
    videos: [
      { kind: 'video', lang: 'vi', source: 'Thầy Nguyễn Chí Sơn', verified: '2026-12-17', title: { vi: 'Năng lượng của dòng điện, công suất điện', en: 'Electrical energy and power' }, url: 'https://www.youtube.com/watch?v=A4GbvKE2F74' },
      { kind: 'video', lang: 'vi', source: 'VietJack Tiểu học & THCS', verified: '2026-12-17', title: { vi: 'Tính công suất, điện năng', en: 'Computing power and energy' }, url: 'https://www.youtube.com/watch?v=nuAvQFev5_0' },
      { kind: 'video', lang: 'vi', source: 'THẦY QUANG', verified: '2026-12-17', title: { vi: 'Công tơ điện, kWh', en: 'Electricity meters and kWh' }, url: 'https://www.youtube.com/watch?v=TkHJRpX1B3s' },
      { kind: 'search', lang: 'en', source: 'YouTube', title: q('Công suất điện và kWh (tiếng Anh)', 'Electric power and kilowatt-hours (English)'), url: search('electric power P=VI and kilowatt hours kWh explained') },
      { kind: 'search', lang: 'en', source: 'YouTube', title: q('Chuyển hoá năng lượng điện (tiếng Anh)', 'Electrical energy conversion (English)'), url: search('electrical energy conversion in household appliances physics') }
    ],
    steps: {
      hook: {
        scenario: q(
          'Trên bóng đèn ghi "220 V - 60 W", còn trên bàn là điện ghi "220 V - 1 000 W". Cả hai cùng cắm vào nguồn 220 V trong 1 giờ.',
          'A light bulb is labeled "220 V - 60 W" and an iron is labeled "220 V - 1,000 W". Both run at 220 V for 1 hour.'
        ),
        figure: {
          svg: figHook(),
          alt: q('Bóng đèn ghi 220 V - 60 W và bàn là điện ghi 220 V - 1 000 W.', 'Light bulb labeled 220 V - 60 W and electric iron labeled 220 V - 1,000 W.')
        },
        prompt: q('Thiết bị nào tiêu thụ nhiều năng lượng điện hơn trong 1 giờ đó?', 'Which appliance consumes more electrical energy during that 1 hour?'),
        options: [
          { text: q('Bàn là điện (1 000 W lớn hơn 60 W nhiều lần)', 'The electric iron (1,000 W is far higher than 60 W)') },
          { text: q('Bóng đèn vì bóng đèn phát ra ánh sáng mạnh hơn', 'The bulb because it gives off bright light') },
          { text: q('Hai thiết bị tiêu thụ như nhau vì cùng dùng nguồn 220 V', 'Both use the same energy since both plug into 220 V') }
        ],
        answer: 0,
        reveal: q(
          'Đúng rồi! Công suất điện định mức cho biết lượng điện năng tiêu thụ mỗi giây khi hoạt động bình thường: bàn là 1 000 W tiêu thụ 1 kWh/giờ, gấp gần 17 lần bóng đèn 60 W.',
          'Right! Rated power shows how much energy is used per second at normal voltage: the 1,000 W iron uses 1 kWh per hour, nearly 17 times the 60 W bulb.'
        )
      },
      explore: {
        intro: q(
          'Chọn từng thiết bị điện và kéo số giờ sử dụng để xem đồng hồ công tơ đo được bao nhiêu kWh (số điện).',
          'Choose an appliance and drag the usage hours to see how many kWh register on the electric meter.'
        ),
        widget: 'p9-electric-power/mini-bill',
        tasks: [
          { id: 'p9ep-t1', auto: true, text: q('Kéo thời gian sử dụng lên ít nhất 4 giờ để xem điện năng tăng theo thời gian.', 'Drag usage time to at least 4 hours to see energy grow with time.') },
          { id: 'p9ep-t2', auto: true, text: q('Chọn Bàn là điện (1 000 W) để thấy dùng 1 giờ tốn đúng 1 kWh (1 số điện).', 'Pick Electric iron (1,000 W) to see 1 hour uses 1 kWh.') }
        ]
      },
      why: {
        blocks: [
          {
            type: 'chain',
            title: q('Điện năng, công suất điện và công tơ điện', 'Electrical energy, power, and electric meters'),
            items: [
              {
                svg: figEnergyFormulas(),
                alt: q('Công thức năng lượng điện W = U·I·t (J) và công suất điện P = U·I (W).', 'Electrical energy W = U·I·t (J) and electric power P = U·I (W).'),
                text: q('Năng lượng điện W = U · I · t (J); công suất điện P = U · I (W).', 'Electrical energy W = U · I · t (J); electric power P = U · I (W).')
              },
              {
                svg: figMeter(),
                alt: q('Công tơ điện đo năng lượng điện theo kilô oát giờ: 1 số đếm = 1 kWh = 3,6·10⁶ J.', 'Electric meter measures energy in kWh: 1 unit = 1 kWh = 3.6e6 J.'),
                text: q('Công tơ điện đo điện năng theo kWh; mỗi số đếm ứng với 1 kWh = 3,6 · 10⁶ J.', 'Meters measure energy in kWh; each unit equals 1 kWh = 3.6 × 10⁶ J.')
              },
              {
                svg: figConvert(),
                alt: q('Điện năng chuyển hoá thành nhiệt năng, quang năng, cơ năng trong các thiết bị gia đình.', 'Electrical energy converts into thermal, light, and mechanical energy in home devices.'),
                text: q('Điện năng chuyển hoá thành nhiệt, quang, cơ, hoá năng. Tắt thiết bị khi không dùng để tiết kiệm.', 'Electrical energy converts into heat, light, motion, or chemical energy. Switch off unused devices.')
              }
            ]
          },
          {
            type: 'text',
            text: q(
              'Công suất điện định mức ghi trên nhãn là công suất khi thiết bị mắc đúng hiệu điện thế định mức. Nếu mắc sai hiệu điện thế, thiết bị hoạt động yếu hoặc cháy hỏng.',
              'Rated power on a label applies only at the rated voltage. Using the wrong voltage makes the device dim or burns it out.'
            )
          },
          {
            type: 'callout',
            kind: 'warning',
            text: q(
              'Thiết bị công suất lớn (bàn là 1 000 W, ấm siêu tốc) sinh dòng điện lớn và toả nhiệt mạnh: không cắm chung quá nhiều thiết bị vào một ổ cắm, không chạm tay ướt vào phích cắm.',
              'High-power appliances (1,000 W iron, kettle) draw large currents and heat up: never overload one outlet or touch plugs with wet hands.'
            )
          },
          {
            type: 'check',
            question: {
              id: 'p9ep-c1',
              type: 'mcq',
              prompt: q('Trên một bóng đèn sợi đốt ghi "220 V - 60 W". Số 60 W cho biết điều gì?', 'An incandescent bulb is labeled "220 V - 60 W". What does 60 W tell you?'),
              options: [
                { text: q('Công suất định mức khi mắc đúng vào nguồn 220 V', 'Rated power when connected to 220 V'), correct: true, feedback: q('Chính xác! Khi mắc đúng hiệu điện thế 220 V, đèn sáng bình thường với công suất 60 W.', 'Correct! At 220 V, the bulb operates normally at 60 W.') },
                { text: q('Điện trở dây tóc bóng đèn luôn cố định bằng 60 Ω', 'Filament resistance is fixed at 60 Ω'), feedback: q('W (oát) là đơn vị công suất, còn điện trở đo bằng Ω (ôm).', 'Watts measure power, while resistance is measured in ohms.') },
                { text: q('Đèn luôn tiêu thụ đúng 60 W dù cắm vào pin 1,5 V', 'It uses 60 W even when powered by a 1.5 V battery'), feedback: q('60 W chỉ đạt được khi mắc đúng hiệu điện thế định mức 220 V.', '60 W occurs only at the rated 220 V supply.') },
                { text: q('Năng lượng điện bóng đèn dùng suốt một ngày đêm', 'Total electrical energy used in a full day'), feedback: q('60 W là công suất (60 J mỗi giây), không phải tổng năng lượng cả ngày.', '60 W is power (60 J per second), not daily total energy.') }
              ],
              explain: q('Công suất định mức 60 W là công suất bóng đèn tiêu thụ khi mắc vào đúng hiệu điện thế định mức 220 V.', 'Rated power 60 W is the power consumed at its rated voltage of 220 V.')
            }
          }
        ]
      },
      summary: {
        figure: {
          svg: figSummaryMap(),
          alt: q('Sơ đồ nối Điện năng W = U·I·t (J, kWh) với Công suất điện P = U·I (W).', 'Diagram linking Electrical energy W = U·I·t (J, kWh) and Electric power P = U·I (W).'),
          caption: q('Phân biệt điện năng (W) và công suất điện (P).', 'Distinguish electrical energy (W) from electric power (P).')
        },
        keyPoints: [
          {
            svg: figKpCard('#eff6ff', '#2563eb', 'W = U · I · t (J)', 'W = U · I · t (J)'),
            alt: q('Công thức năng lượng điện.', 'Electrical energy formula.'),
            text: q('Điện năng: W=U·I·t, đơn vị jun (J).', 'Energy: W=U·I·t, unit joule (J).')
          },
          {
            svg: figKpCard('#fef3c7', '#d97706', 'P = U · I (W)', 'P = U · I (W)'),
            alt: q('Công thức công suất điện.', 'Electric power formula.'),
            text: q('Công suất: P=U·I, đơn vị oát (W).', 'Power: P=U·I, unit watt (W).')
          },
          {
            svg: figKpCard('#ecfdf5', '#10b981', '1 kWh = 3,6·10⁶ J', '1 kWh = 3.6×10⁶ J'),
            alt: q('Số đếm công tơ điện.', 'Electric meter unit.'),
            text: q('1 số điện=1 kWh=3,6·10⁶ J.', '1 meter unit=1 kWh=3.6×10⁶ J.')
          },
          {
            svg: figKpCard('#f3e8ff', '#9333ea', 'Giá trị định mức', 'Rated values'),
            alt: q('Công suất định mức.', 'Rated power.'),
            text: q('Định mức là công suất khi chạy bình thường.', 'Rated power applies during normal operation.')
          }
        ],
        links: [
          {
            lesson: 'p9-ohm',
            note: q(
              'Kết hợp định luật Ohm I = U / R (Bài 11) giúp tìm cường độ dòng điện trước khi tính P = U · I và W = U · I · t.',
              'Combining Ohm\'s law I = U / R (Lesson 11) gives current I before computing P = U · I and W = U · I · t.'
            )
          }
        ]
      },
      practice: {
        questions: [
          {
            id: 'p9ep-p1',
            type: 'mcq',
            kind: 'find-error',
            prompt: q(
              'Khoa nhìn hoá đơn tiền điện rồi nói: "Tháng này nhà mình dùng hết 150 kWh, vậy công suất điện của cả nhà là 150 kWh." Lỗi sai ở đâu?',
              'Khoa looks at the electric bill and says: "Our home used 150 kWh, so our home\'s electric power is 150 kWh." What is wrong?'
            ),
            options: [
              { text: q('kWh là đơn vị năng lượng điện, không phải công suất', 'kWh measures electrical energy, not power'), correct: true, feedback: q('Đúng! kWh (kilô oát giờ) là đơn vị năng lượng điện (1 kWh = 3,6 · 10⁶ J), còn công suất đo bằng W hoặc kW.', 'Right! kWh measures energy (1 kWh = 3.6 × 10⁶ J), whereas power is in W or kW.') },
              { text: q('kWh là đơn vị đo cường độ dòng điện trong nhà', 'kWh is the unit of electric current in a home'), feedback: q('Cường độ dòng điện đo bằng ampe (A), còn kWh đo điện năng tiêu thụ.', 'Current is in amperes (A); kWh measures electrical energy.') },
              { text: q('150 kWh là hiệu điện thế của lưới điện gia đình', '150 kWh is the voltage of the home power grid'), feedback: q('Hiệu điện thế đo bằng vôn (V), còn kWh là điện năng đo trên công tơ.', 'Voltage is in volts (V); kWh is energy on the meter.') },
              { text: q('Công tơ điện chỉ đo thời gian bật đèn theo giờ', 'Electric meters only count hours lamps stay on'), feedback: q('Công tơ điện đo tổng năng lượng điện (tích của công suất và thời gian).', 'Electric meters measure total energy (power times time).') }
            ],
            explain: q('kWh là đơn vị đo năng lượng điện (1 kWh = 3,6 · 10⁶ J), còn đơn vị công suất điện là W hoặc kW.', 'kWh is an energy unit (1 kWh = 3.6 × 10⁶ J); power is measured in W or kW.')
          },
          {
            id: 'p9ep-p2',
            type: 'numeric',
            kind: 'compute',
            prompt: q(
              'Ví dụ minh hoạ: Một động cơ nhỏ hoạt động ở hiệu điện thế 12 V với cường độ dòng điện 0,5 A. Tính công suất điện của động cơ (đơn vị W).',
              'Example: A small motor runs at 12 V with a current of 0.5 A. Calculate its electric power (in W).'
            ),
            answer: 6,
            unit: q('W', 'W'),
            wrongFeedback: q('Áp dụng công thức P = U · I = 12 · 0,5 = 6 W.', 'Use P = U · I = 12 × 0.5 = 6 W.'),
            explain: q('P = U · I = 12 · 0,5 = 6 W.', 'P = U · I = 12 × 0.5 = 6 W.')
          },
          {
            id: 'p9ep-p3',
            type: 'numeric',
            kind: 'compute',
            prompt: q(
              'Ví dụ minh hoạ: Bàn là điện ghi 220 V - 1 000 W hoạt động đúng định mức trong 2 giờ. Tính điện năng tiêu thụ theo số đếm công tơ (đơn vị kWh).',
              'Example: A 220 V - 1,000 W electric iron runs at rated power for 2 hours. Find the energy used (in kWh).'
            ),
            answer: 2,
            unit: q('kWh', 'kWh'),
            wrongFeedback: q('Đổi 1 000 W = 1 kW, suy ra W = 1 kW · 2 h = 2 kWh.', 'Convert 1,000 W = 1 kW, so W = 1 kW × 2 h = 2 kWh.'),
            explain: q('P = 1 000 W = 1 kW -> W = P · t = 1 · 2 = 2 kWh.', 'P = 1,000 W = 1 kW -> W = P · t = 1 × 2 = 2 kWh.')
          },
          {
            id: 'p9ep-p4',
            type: 'mcq',
            kind: 'what-if',
            prompt: q('Có bóng đèn A ghi 220 V - 100 W và bóng đèn B ghi 110 V - 40 W. Nếu mắc đèn A vào nguồn 110 V, đèn A có đạt công suất 100 W không?', 'Bulb A is rated 220 V - 100 W and Bulb B is 110 V - 40 W. If Bulb A connects to 110 V, does it reach 100 W?'),
            options: [
              { text: q('Không, đèn A sáng yếu hơn và công suất nhỏ hơn 100 W', 'No, Bulb A glows dim and uses less than 100 W'), correct: true, feedback: q('Chính xác! Hiệu điện thế đặt vào (110 V) thấp hơn định mức (220 V) nên công suất thực tế nhỏ hơn 100 W.', 'Correct! Supplying 110 V instead of 220 V gives much less than 100 W.') },
              { text: q('Có, đèn A luôn đạt đúng 100 W ở mọi hiệu điện thế', 'Yes, Bulb A always delivers 100 W at any voltage'), feedback: q('100 W chỉ là công suất định mức khi mắc đúng 220 V.', '100 W is only achieved at its rated 220 V.') },
              { text: q('Đèn A sáng chói hơn bình thường rồi cháy ngay lập tức', 'Bulb A glows overly bright and burns out at once'), feedback: q('Cháy do quá áp xảy ra khi U nguồn lớn hơn U định mức (ví dụ mắc đèn 110 V vào 220 V).', 'Burnout happens when supply voltage exceeds rated voltage.') },
              { text: q('Công suất đèn A tăng gấp đôi thành 200 W vì U giảm nửa', 'Bulb A power doubles to 200 W when U is halved'), feedback: q('U giảm làm I giảm nên công suất P = U · I giảm mạnh.', 'Lower U lowers I, sharply reducing power P = U · I.') }
            ],
            explain: q('Khi mắc dưới hiệu điện thế định mức, thiết bị hoạt động yếu hơn công suất định mức ghi trên nhãn.', 'Below rated voltage, an appliance runs below its rated power.')
          },
          {
            id: 'p9ep-p5',
            type: 'mcq',
            kind: 'connect',
            figure: {
              svg: figConnectOhm(),
              alt: q('Sơ đồ nối Định luật Ohm (Bài 11: I = U/R) với Công suất điện (Bài 13: P = U·I).', 'Diagram linking Lesson 11 Ohm\'s law (I = U/R) to Lesson 13 Power (P = U·I).')
            },
            prompt: q('Ví dụ minh hoạ: Một điện trở R = 10 Ω mắc vào nguồn U = 20 V. Kết hợp định luật Ohm (Bài 11) và công thức công suất, tính P của điện trở.', 'Example: A resistor R = 10 Ω connects to U = 20 V. Using Ohm\'s law (Lesson 11) and P = U·I, find P.'),
            options: [
              { text: q('40 W (vì I = 2 A)', '40 W (since I = 2 A)'), correct: true, feedback: q('Tuyệt vời! I = U : R = 20 : 10 = 2 A, suy ra P = U · I = 20 · 2 = 40 W.', 'Great! I = 20 / 10 = 2 A, so P = 20 × 2 = 40 W.') },
              { text: q('200 W (lấy U nhân với R)', '200 W (multiplying U by R)'), feedback: q('Nhớ P = U · I chứ không phải U · R; phải tính I = U : R trước.', 'Remember P = U · I, not U · R; compute I = U / R first.') },
              { text: q('2 W (chỉ lấy U chia cho R)', '2 W (just dividing U by R)'), feedback: q('20 : 10 = 2 A là cường độ dòng điện I, chưa nhân với U để ra công suất.', '20 / 10 = 2 A is current I; multiply by U for power.') },
              { text: q('10 W (bằng đúng giá trị điện trở R)', '10 W (equal to resistance R)'), feedback: q('Điện trở 10 Ω không phải là công suất 10 W.', 'Resistance in ohms is not power in watts.') }
            ],
            explain: q('Tính I = U : R = 20 : 10 = 2 A, sau đó P = U · I = 20 · 2 = 40 W.', 'Find I = 20 / 10 = 2 A, then P = 20 × 2 = 40 W.')
          },
          {
            id: 'p9ep-p6',
            type: 'mcq',
            kind: 'explain',
            prompt: q('Trong quạt điện đang chạy bình thường, phần lớn năng lượng điện đã chuyển hoá thành dạng năng lượng có ích nào?', 'In a running electric fan, most electrical energy converts into which useful form of energy?'),
            options: [
              { text: q('Cơ năng làm quay cánh quạt', 'Mechanical energy spinning the blades'), correct: true, feedback: q('Chuẩn xác! Phần lớn điện năng biến thành cơ năng quay cánh quạt, một phần nhỏ toả nhiệt.', 'Spot on! Most becomes mechanical energy turning the blades, with a little heat.') },
              { text: q('Quang năng chiếu sáng căn phòng', 'Light energy illuminating the room'), feedback: q('Đèn điện mới chuyển điện năng thành quang năng.', 'Lamps convert electrical energy into light.') },
              { text: q('Hoá năng tích trữ trong cánh quạt nhựa', 'Chemical energy stored in plastic blades'), feedback: q('Quạt điện không thực hiện phản ứng hoá học để tích trữ năng lượng.', 'A fan does not store chemical energy.') },
              { text: q('Hoàn toàn thành nhiệt năng làm nóng phòng', 'Entirely into heat warming the room'), feedback: q('Nhiệt toả ra ở động cơ quạt chỉ là phần hao phí nhỏ.', 'Heat in the fan motor is only minor waste energy.') }
            ],
            explain: q('Quạt điện chuyển hoá điện năng chủ yếu thành cơ năng (cùng một phần nhiệt năng hao phí).', 'An electric fan mainly converts electrical energy into mechanical energy.')
          }
        ]
      },
      apply: {
        intro: q('Vận dụng kiến thức điện năng và công suất vào đọc công tơ và tiết kiệm điện gia đình.', 'Apply electrical energy and power to reading meters and saving energy at home.'),
        questions: [
          {
            id: 'p9ep-a1',
            type: 'mcq',
            kind: 'real-world',
            prompt: q('Tháng trước công tơ điện nhà An chỉ 1 250 kWh, tháng này chỉ 1 410 kWh. Trong tháng này gia đình An đã dùng bao nhiêu số điện?', 'Last month An\'s meter read 1,250 kWh; this month it reads 1,410 kWh. How many kWh did the family use?'),
            options: [
              { text: q('160 số điện (160 kWh)', '160 units (160 kWh)'), correct: true, feedback: q('Đúng chuẩn! Lấy chỉ số mới trừ chỉ số cũ: 1 410 − 1 250 = 160 kWh.', 'Spot on! Subtract old reading from new: 1,410 − 1,250 = 160 kWh.') },
              { text: q('2 660 số điện (cộng hai chỉ số công tơ lại)', '2,660 units (adding both meter readings)'), feedback: q('Công tơ cộng dồn từ lúc lắp đặt, nên phải lấy hiệu chỉ số mới trừ cũ.', 'Meters are cumulative; subtract the previous reading from the new one.') },
              { text: q('1 410 số điện (lấy nguyên chỉ số hiện tại)', '1,410 units (the current reading itself)'), feedback: q('1 410 kWh là tổng tích luỹ từ trước đến nay, không phải riêng tháng này.', '1,410 kWh is the cumulative total, not just this month.') },
              { text: q('140 số điện (trừ nhầm hàng chục của chỉ số)', '140 units (subtracting the tens digit wrong)'), feedback: q('Kiểm tra lại phép trừ: 1 410 − 1 250 = 160 kWh.', 'Recheck the subtraction: 1,410 − 1,250 = 160 kWh.') }
            ],
            explain: q('Số đếm công tơ điện trong tháng bằng hiệu chỉ số hiện tại và chỉ số cũ: 1 410 − 1 250 = 160 kWh.', 'Monthly usage equals new reading minus old reading: 1,410 − 1,250 = 160 kWh.')
          },
          {
            id: 'p9ep-a2',
            type: 'mcq',
            kind: 'real-world',
            prompt: q('Ví dụ minh hoạ: Một gia đình bật 1 bóng đèn 60 W trong 5 giờ mỗi tối. Điện năng bóng đèn tiêu thụ trong 1 tối là bao nhiêu kWh?', 'Example: A family keeps one 60 W bulb on for 5 hours each evening. How many kWh does it use in one evening?'),
            options: [
              { text: q('0,3 kWh', '0.3 kWh'), correct: true, feedback: q('Chính xác! 60 W = 0,06 kW -> W = 0,06 · 5 = 0,3 kWh.', 'Correct! 60 W = 0.06 kW -> W = 0.06 × 5 = 0.3 kWh.') },
              { text: q('300 kWh (quên đổi W sang kW trước khi nhân)', '300 kWh (forgot to convert W to kW first)'), feedback: q('60 W · 5 h = 300 Wh = 0,3 kWh (chia cho 1 000).', '60 W × 5 h = 300 Wh = 0.3 kWh (divide by 1,000).') },
              { text: q('12 kWh (lấy công suất 60 chia cho 5 giờ)', '12 kWh (dividing 60 W by 5 hours)'), feedback: q('Điện năng bằng công suất nhân thời gian (đổi W sang kW), không phải chia.', 'Energy equals power (in kW) times hours, not divided.') },
              { text: q('3 kWh (chia nhầm cho 100 thay vì 1 000)', '3 kWh (dividing by 100 instead of 1,000)'), feedback: q('1 kW = 1 000 W nên 60 W = 0,06 kW, nhân 5 h được 0,3 kWh.', '1 kW = 1,000 W, so 0.06 kW × 5 h = 0.3 kWh.') }
            ],
            explain: q('Đổi 60 W = 0,06 kW, điện năng tiêu thụ W = 0,06 · 5 = 0,3 kWh.', 'Convert 60 W = 0.06 kW, so energy W = 0.06 × 5 = 0.3 kWh.')
          },
          {
            id: 'p9ep-a3',
            type: 'mcq',
            kind: 'real-world',
            prompt: q('Biện pháp nào sau đây giúp gia đình tiết kiệm điện năng hiệu quả theo công thức W = P · t?', 'Which habit best saves household electrical energy according to W = P · t?'),
            options: [
              { text: q('Tắt đèn, quạt khi ra khỏi phòng và chọn đèn công suất phù hợp', 'Turn off unused devices and pick efficient power ratings'), correct: true, feedback: q('Rất đúng! Giảm thời gian dùng vô ích t và giảm công suất hao phí P đều làm giảm điện năng W.', 'Spot on! Reducing idle time t and wasted power P directly lowers energy W.') },
              { text: q('Bật tất cả đèn cùng lúc để công tơ quay chậm lại', 'Turn on all lights together so the meter slows down'), feedback: q('Bật càng nhiều thiết bị, tổng công suất P càng lớn và công tơ quay càng nhanh.', 'More devices mean larger total power P and faster meter spin.') },
              { text: q('Mở cửa tủ lạnh liên tục cho mát cả phòng bếp', 'Keep the fridge door open to cool the kitchen'), feedback: q('Mở cửa tủ lạnh làm máy nén chạy liên tục, tốn rất nhiều điện năng.', 'An open fridge forces the compressor to run nonstop, wasting energy.') },
              { text: q('Cắm bàn là điện 1 000 W sẵn cả buổi dù chưa là quần áo', 'Leave a 1,000 W iron plugged in before ironing'), feedback: q('Bàn là có công suất rất lớn, cắm chờ vừa tốn điện vừa nguy cơ cháy.', 'Leaving a 1,000 W iron on wastes huge energy and risks fire.') }
            ],
            explain: q('Vì W = P · t, tiết kiệm điện bằng cách chọn thiết bị công suất hợp lí và tắt khi không sử dụng.', 'Since W = P · t, save energy by using efficient power ratings and turning off idle devices.')
          },
          {
            id: 'p9ep-a4',
            type: 'open',
            kind: 'explain',
            prompt: q('Phân biệt năng lượng điện (W) và công suất điện (P) về ý nghĩa, công thức tính và đơn vị đo.', 'Distinguish electrical energy (W) from electric power (P) in meaning, formula, and units.'),
            points: [
              q('W = U·I·t là năng lượng chuyển hoá trong thời gian t (đơn vị J hoặc kWh)', 'W = U·I·t is energy converted over time t (units J or kWh)'),
              q('P = U·I là năng lượng tiêu thụ trong 1 giây (đơn vị W hoặc kW)', 'P = U·I is energy used per second (units W or kW)')
            ],
            model: q(
              'Năng lượng điện W = U·I·t là tổng năng lượng dòng điện chuyển hoá trong thời gian t, đo bằng jun (J) hoặc kWh (1 kWh = 3,6·10⁶ J). Công suất điện P = U·I là tốc độ tiêu thụ điện năng trong một đơn vị thời gian, đo bằng oát (W) hoặc kW.',
              'Electrical energy W = U·I·t is the total energy converted over time t, measured in joules (J) or kWh (1 kWh = 3.6×10⁶ J). Electric power P = U·I is the energy consumed per unit time, measured in watts (W) or kW.'
            ),
            explain: q('Công suất P cho biết tốc độ dùng điện mỗi giây, còn điện năng W = P · t phụ thuộc thêm thời gian dùng.', 'Power P is the rate per second, while energy W = P · t also depends on duration.')
          }
        ],
        mission: q(
          'Cùng bố mẹ xem chỉ số công tơ điện (hoặc hoá đơn điện gần nhất) và đọc nhãn công suất (W) trên 2 thiết bị trong nhà để ước tính mỗi ngày chúng tiêu thụ khoảng bao nhiêu kWh.',
          'With your parents, check the latest electric bill and read the watt (W) labels on 2 home appliances to estimate their daily kWh usage.'
        )
      },
      review: {
        cards: [
          { id: 'p9ep-r1', front: q('Công thức tính năng lượng điện và đơn vị chuẩn?', 'Formula and SI unit for electrical energy?'), back: q('W = U · I · t, đơn vị chuẩn là jun (J).', 'W = U · I · t, SI unit is joule (J).') },
          { id: 'p9ep-r2', front: q('Công thức tính công suất điện và đơn vị chuẩn?', 'Formula and SI unit for electric power?'), back: q('P = U · I, đơn vị chuẩn là oát (W).', 'P = U · I, SI unit is watt (W).') },
          { id: 'p9ep-r3', front: q('Công suất điện định mức là gì?', 'What is rated electric power?'), back: q('Là công suất mà thiết bị tiêu thụ khi hoạt động bình thường ở hiệu điện thế định mức.', 'The power an appliance consumes when operating normally at its rated voltage.') },
          { id: 'p9ep-r4', front: q('Mỗi số đếm trên công tơ điện tương ứng với bao nhiêu jun?', 'How many joules equal one unit on an electric meter?'), back: q('1 số đếm = 1 kWh = 3,6 · 10⁶ J.', '1 meter unit = 1 kWh = 3.6 × 10⁶ J.') },
          { id: 'p9ep-r5', front: q('kWh là đơn vị của đại lượng nào?', 'Which quantity is measured in kWh?'), back: q('Là đơn vị đo năng lượng điện (điện năng), không phải công suất điện.', 'Electrical energy, not electric power.') },
          { id: 'p9ep-r6', front: q('Hai cách chính để tiết kiệm điện năng theo W = P · t?', 'Two main ways to save electrical energy via W = P · t?'), back: q('Chọn thiết bị công suất tiết kiệm (giảm P) và tắt khi không sử dụng (giảm t).', 'Choose efficient power ratings (lower P) and switch off unused devices (lower t).') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
