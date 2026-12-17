(function (root) {
  'use strict';
  var KL = root.KL, T = KL.svg.t;
  function q(vi, en) { return { vi: vi, en: en }; }
  function search(text) { return 'https://www.youtube.com/results?search_query=' + encodeURIComponent(text); }

  function figHook() {
    var inner = [
      '<rect x="14" y="14" width="156" height="184" rx="12" fill="#fef2f2" stroke="#dc2626" stroke-width="2"/>',
      T(92, 40, 'Mắc nối tiếp', 'Series circuit', { size: 16, weight: 700, fill: '#991b1b' }),
      '<line x1="30" y1="106" x2="154" y2="106" stroke="#334155" stroke-width="3"/>',
      '<circle cx="66" cy="106" r="14" fill="#fca5a5" stroke="#dc2626" stroke-width="2.5"/>',
      '<circle cx="118" cy="106" r="14" fill="#e2e8f0" stroke="#64748b" stroke-width="2.5"/>',
      T(92, 168, '1 đèn cháy -> tắt hết', '1 out -> all go off', { size: 15, fill: '#991b1b' }),

      '<rect x="190" y="14" width="156" height="184" rx="12" fill="#ecfdf5" stroke="#10b981" stroke-width="2"/>',
      T(268, 40, 'Mắc song song', 'Parallel circuit', { size: 16, weight: 700, fill: '#065f46' }),
      '<line x1="214" y1="86" x2="322" y2="86" stroke="#334155" stroke-width="3"/>',
      '<line x1="214" y1="126" x2="322" y2="126" stroke="#334155" stroke-width="3"/>',
      '<circle cx="268" cy="86" r="13" fill="#fde047" stroke="#ca8a04" stroke-width="2.5"/>',
      '<circle cx="268" cy="126" r="13" fill="#e2e8f0" stroke="#64748b" stroke-width="2.5"/>',
      T(268, 168, 'Đèn kia vẫn sáng', 'Other stays lit', { size: 15, fill: '#047857' })
    ];
    return '<svg viewBox="0 0 360 212" xmlns="http://www.w3.org/2000/svg">' + inner.join('') + '</svg>';
  }

  function figOhmLaw() {
    var inner = [
      '<rect x="14" y="14" width="332" height="182" rx="12" fill="#eff6ff" stroke="#2563eb" stroke-width="2"/>',
      '<line x1="56" y1="154" x2="178" y2="154" stroke="#0f172a" stroke-width="2.5"/>',
      '<line x1="56" y1="154" x2="56" y2="48" stroke="#0f172a" stroke-width="2.5"/>',
      '<line x1="56" y1="154" x2="164" y2="58" stroke="#dc2626" stroke-width="3.5"/>',
      T(172, 174, 'U (V)', 'U (V)', { size: 15, weight: 700, fill: '#0f172a' }),
      T(40, 56, 'I', 'I', { size: 15, weight: 700, fill: '#0f172a' }),
      '<rect x="196" y="48" width="136" height="106" rx="10" fill="#ffffff" stroke="#2563eb" stroke-width="2"/>',
      T(264, 86, 'I = U / R', 'I = U / R', { size: 18, weight: 700, fill: '#1d4ed8' }),
      T(264, 128, '1 Ω = 1 V / 1 A', '1 Ω = 1 V / 1 A', { size: 15, fill: '#334155' })
    ];
    return '<svg viewBox="0 0 360 210" xmlns="http://www.w3.org/2000/svg">' + inner.join('') + '</svg>';
  }

  function figWireRes() {
    var inner = [
      '<rect x="14" y="14" width="332" height="180" rx="12" fill="#fef3c7" stroke="#d97706" stroke-width="2"/>',
      '<rect x="52" y="66" width="256" height="28" rx="10" fill="#f59e0b" stroke="#92400e" stroke-width="2.5"/>',
      T(180, 46, 'R = ρ · l / S (Ω)', 'R = ρ · l / S (Ω)', { size: 17, weight: 700, fill: '#92400e' }),
      T(180, 134, 'Dây dài -> R lớn · Tiết diện lớn -> R nhỏ', 'Longer -> higher R · Wider -> lower R', { size: 15, weight: 700, fill: '#78350f' }),
      T(180, 168, 'Đồng 1,7·10⁻⁸ · Nhôm 2,8·10⁻⁸ Ωm', 'Cu 1.7e-8 · Al 2.8e-8 Ωm', { size: 15, fill: '#92400e' })
    ];
    return '<svg viewBox="0 0 360 208" xmlns="http://www.w3.org/2000/svg">' + inner.join('') + '</svg>';
  }

  function figSeriesParallel() {
    var inner = [
      '<rect x="14" y="14" width="156" height="180" rx="12" fill="#eff6ff" stroke="#2563eb" stroke-width="2"/>',
      T(92, 42, 'Nối tiếp', 'Series', { size: 16, weight: 700, fill: '#1e40af' }),
      T(92, 98, 'I = I1 = I2', 'I = I1 = I2', { size: 16, weight: 700, fill: '#0f172a' }),
      T(92, 152, 'R_tđ = R1 + R2', 'R_eq = R1 + R2', { size: 15, weight: 700, fill: '#1d4ed8' }),

      '<rect x="190" y="14" width="156" height="180" rx="12" fill="#ecfdf5" stroke="#10b981" stroke-width="2"/>',
      T(268, 42, 'Song song', 'Parallel', { size: 16, weight: 700, fill: '#065f46' }),
      T(268, 98, 'I = I1 + I2', 'I = I1 + I2', { size: 16, weight: 700, fill: '#0f172a' }),
      T(268, 152, '1/R_tđ = 1/R1+1/R2', '1/R_eq = 1/R1+1/R2', { size: 15, weight: 700, fill: '#047857' })
    ];
    return '<svg viewBox="0 0 360 208" xmlns="http://www.w3.org/2000/svg">' + inner.join('') + '</svg>';
  }

  function figSummaryMap() {
    var inner = [
      '<rect x="92" y="12" width="176" height="50" rx="12" fill="#e0e7ff" stroke="#4f46e5" stroke-width="2.5"/>',
      T(180, 34, 'Điện trở & Định luật Ohm', 'Resistance & Ohm\'s law', { size: 15, weight: 700, fill: '#312e81' }),
      '<line x1="130" y1="62" x2="88" y2="110" stroke="#475569" stroke-width="2.5"/>',
      '<line x1="230" y1="62" x2="272" y2="110" stroke="#475569" stroke-width="2.5"/>',
      '<rect x="14" y="112" width="148" height="86" rx="10" fill="#eff6ff" stroke="#2563eb" stroke-width="2"/>',
      T(88, 142, 'I = U / R', 'I = U / R', { size: 16, weight: 700, fill: '#1e40af' }),
      T(88, 174, 'R = ρ · l / S', 'R = ρ · l / S', { size: 15, fill: '#1d4ed8' }),
      '<rect x="198" y="112" width="148" height="86" rx="10" fill="#ecfdf5" stroke="#10b981" stroke-width="2"/>',
      T(272, 142, 'Nối tiếp / Song song', 'Series / Parallel', { size: 15, weight: 700, fill: '#065f46' }),
      T(272, 174, 'R_tđ & dòng điện I', 'R_eq & current I', { size: 15, fill: '#047857' })
    ];
    return '<svg viewBox="0 0 360 212" xmlns="http://www.w3.org/2000/svg">' + inner.join('') + '</svg>';
  }

  function figKpCard(bg, st, vi, en) {
    return '<svg viewBox="0 0 320 140" xmlns="http://www.w3.org/2000/svg">' +
      '<rect x="12" y="12" width="296" height="116" rx="14" fill="' + bg + '" stroke="' + st + '" stroke-width="2.5"/>' +
      T(160, 62, vi, en, { size: 17, weight: 700, fill: '#0f172a' }) +
      '</svg>';
  }

  function figConnectPower() {
    var inner = [
      '<rect x="14" y="16" width="148" height="162" rx="12" fill="#eff6ff" stroke="#2563eb" stroke-width="2"/>',
      T(88, 48, 'Định luật Ohm', 'Ohm\'s law', { size: 16, weight: 700, fill: '#1e40af' }),
      T(88, 112, 'Tìm I = U / R', 'Find I = U / R', { size: 15, fill: '#1d4ed8' }),
      '<line x1="166" y1="97" x2="192" y2="97" stroke="#334155" stroke-width="3"/>',
      '<polygon points="195,97 185,91 185,103" fill="#334155"/>',
      '<rect x="198" y="16" width="148" height="162" rx="12" fill="#fef3c7" stroke="#d97706" stroke-width="2"/>',
      T(272, 48, 'Công suất (Bài 13)', 'Power (Lesson 13)', { size: 15, weight: 700, fill: '#92400e' }),
      T(272, 112, 'Tính P = U · I', 'Compute P = U · I', { size: 15, fill: '#78350f' })
    ];
    return '<svg viewBox="0 0 360 194" xmlns="http://www.w3.org/2000/svg">' + inner.join('') + '</svg>';
  }

  KL.registerLesson({
    id: 'p9-ohm',
    version: 1,
    minutes: 30,
    summary: q(
      'Vì sao mắc thêm điện trở song song lại làm dòng điện mạch chính tăng lên chứ không giảm đi?',
      'Why does adding another resistor in parallel increase main current instead of reducing it?'
    ),
    terms: [
      { vi: 'điện trở R', en: 'resistance R' },
      { vi: 'ôm (Ω)', en: 'ohm (Ω)' },
      { vi: 'định luật Ohm', en: 'Ohm\'s law' },
      { vi: 'điện trở suất ρ', en: 'resistivity ρ' },
      { vi: 'đoạn mạch nối tiếp', en: 'series circuit' },
      { vi: 'đoạn mạch song song', en: 'parallel circuit' }
    ],
    videos: [
      { kind: 'video', lang: 'vi', source: 'Thầy Nguyễn Chí Sơn', verified: '2026-12-17', title: { vi: 'Điện trở, định luật Ohm', en: 'Resistance and Ohm’s law' }, url: 'https://www.youtube.com/watch?v=emlWHSSXv4o' },
      { kind: 'video', lang: 'vi', source: 'Thầy Nguyễn Chí Sơn', verified: '2026-12-17', title: { vi: 'Đoạn mạch nối tiếp, song song', en: 'Series and parallel circuits' }, url: 'https://www.youtube.com/watch?v=SIZhgE2ONtY' },
      { kind: 'video', lang: 'vi', source: 'VietJack Tiểu học & THCS', verified: '2026-12-17', title: { vi: 'Định luật Ohm', en: 'Ohm’s law' }, url: 'https://www.youtube.com/watch?v=uf58k56ThxU' },
      { kind: 'search', lang: 'en', source: 'YouTube', title: q('Định luật Ohm cơ bản (tiếng Anh)', 'Ohm\'s law explained (English)'), url: search('ohms law voltage current resistance explained') },
      { kind: 'search', lang: 'en', source: 'YouTube', title: q('Mạch nối tiếp và song song (tiếng Anh)', 'Series vs parallel resistors (English)'), url: search('series and parallel resistor circuits explained') }
    ],
    steps: {
      hook: {
        scenario: q(
          'Trong phòng học có nhiều bóng đèn dùng chung nguồn điện. Khi một bóng đèn bị cháy, các bóng đèn còn lại vẫn sáng bình thường.',
          'A classroom has several lamps on the same supply. When one bulb burns out, the rest stay brightly lit.'
        ),
        figure: {
          svg: figHook(),
          alt: q('Bên trái: mạch nối tiếp, một đèn hỏng cả mạch tắt. Bên phải: mạch song song, đèn còn lại vẫn sáng.', 'Left: series circuit goes out if one bulb fails. Right: parallel circuit keeps the other bulb lit.')
        },
        prompt: q('Các bóng đèn trong phòng học phải được mắc theo kiểu nào?', 'How must the classroom lamps be wired?'),
        options: [
          { text: q('Mắc song song thành các nhánh riêng', 'Wired in parallel on separate branches') },
          { text: q('Mắc nối tiếp liên tiếp nhau trên một dây', 'Wired in series along one single path') },
          { text: q('Mắc ngẫu nhiên thế nào cũng như nhau', 'Wired either way with the same effect') }
        ],
        answer: 0,
        reveal: q(
          'Đúng rồi! Mắc song song tạo ra các nhánh riêng biệt nên khi một nhánh bị hở (đèn cháy), dòng điện vẫn chạy qua các nhánh còn lại bình thường.',
          'Right! Parallel wiring gives each lamp its own branch, so if one fails, current still flows through the others.'
        )
      },
      explore: {
        intro: q(
          'Chọn kiểu mắc nối tiếp hoặc song song, rồi kéo R1, R2 và U để xem điện trở tương đương R_tđ và cường độ dòng điện I thay đổi thế nào.',
          'Switch between series and parallel, then adjust R1, R2, and U to observe equivalent resistance R_eq and current I.'
        ),
        widget: 'p9-ohm/two-resistors',
        tasks: [
          { id: 'p9oh-t1', auto: true, text: q('Ở chế độ Mắc nối tiếp, đổi R1 hoặc R2 để kiểm tra R_tđ = R1 + R2.', 'In Series mode, change R1 or R2 to check R_eq = R1 + R2.') },
          { id: 'p9oh-t2', auto: true, text: q('Chuyển sang Mắc song song và quan sát R_tđ nhỏ hơn cả R1 lẫn R2.', 'Switch to Parallel mode and observe R_eq is smaller than both R1 and R2.') }
        ]
      },
      why: {
        blocks: [
          {
            type: 'chain',
            title: q('Điện trở, định luật Ohm và cách mắc mạch', 'Resistance, Ohm\'s law, and circuit wiring'),
            items: [
              {
                svg: figOhmLaw(),
                alt: q('Đồ thị I theo U là đường thẳng qua gốc toạ độ; định luật Ohm I = U / R.', 'I vs U graph is a straight line through origin; Ohm\'s law I = U / R.'),
                text: q('Định luật Ohm: I = U / R. Điện trở R đặc trưng cho mức cản trở dòng điện (đơn vị Ω).', 'Ohm\'s law: I = U / R. Resistance R measures opposition to current (unit Ω).')
              },
              {
                svg: figWireRes(),
                alt: q('Công thức R = ρ·l/S và điện trở suất đồng, nhôm theo Bảng 11.3.', 'Formula R = ρ·l/S with copper and aluminum resistivities from Table 11.3.'),
                text: q('Điện trở dây dẫn R = ρ · l / S: tỉ lệ thuận chiều dài l, tỉ lệ nghịch tiết diện S.', 'Wire resistance R = ρ · l / S: proportional to length l, inversely to area S.')
              },
              {
                svg: figSeriesParallel(),
                alt: q('Mạch nối tiếp: I = I1 = I2, R_tđ = R1 + R2. Mạch song song: I = I1 + I2, 1/R_tđ = 1/R1 + 1/R2.', 'Series: I = I1 = I2, R_eq = R1 + R2. Parallel: I = I1 + I2, 1/R_eq = 1/R1 + 1/R2.'),
                text: q('Nối tiếp: I như nhau, R_tđ = R1 + R2. Song song: I = I1 + I2, 1/R_tđ = 1/R1 + 1/R2.', 'Series: equal I, R_eq = R1 + R2. Parallel: I = I1 + I2, 1/R_eq = 1/R1 + 1/R2.')
              }
            ]
          },
          {
            type: 'text',
            text: q(
              'Mắc thêm nhánh song song mở thêm đường cho dòng điện nên R_tđ giảm và I mạch chính tăng. Chập điện làm R giảm rất nhỏ khiến I tăng vọt, dễ gây cháy nổ.',
              'Adding a parallel branch opens another path so R_eq drops and main current rises. A short circuit makes R tiny, spiking current and risking fire.'
            )
          },
          {
            type: 'callout',
            kind: 'warning',
            text: q(
              'Thí nghiệm ở trường chỉ dùng nguồn một chiều điện áp thấp (như 6 V, 12 V) có giáo viên hướng dẫn. Tuyệt đối không chạm tay hay cắm dây trần vào ổ điện lưới 220 V.',
              'School labs use low-voltage DC supplies (6 V, 12 V) under teacher supervision. Never touch or insert bare wires into 220 V mains outlets.'
            )
          },
          {
            type: 'check',
            question: {
              id: 'p9oh-c1',
              type: 'mcq',
              prompt: q('Đồ thị biểu diễn sự phụ thuộc của cường độ dòng điện I vào hiệu điện thế U giữa hai đầu một điện trở có dạng nào?', 'What shape is the graph of current I versus voltage U across a resistor?'),
              options: [
                { text: q('Đường thẳng đi qua gốc toạ độ', 'Straight line through the origin'), correct: true, feedback: q('Chính xác! Vì I tỉ lệ thuận với U nên đồ thị là đường thẳng đi qua gốc toạ độ.', 'Correct! Because I is directly proportional to U, the graph is a straight line through (0, 0).') },
                { text: q('Đường cong parabol hướng lên phía trên trục hoành', 'Upward-curving parabola above the axis'), feedback: q('I tỉ lệ thuận bậc nhất với U chứ không tỉ lệ với U bình phương.', 'I is linearly proportional to U, not U squared.') },
                { text: q('Đường thẳng nằm ngang song song với trục hiệu điện thế', 'Horizontal line parallel to the voltage axis'), feedback: q('Nếu nằm ngang thì I không đổi khi U tăng, trái với định luật Ohm.', 'A flat line means I never changes with U, contradicting Ohm\'s law.') },
                { text: q('Đường thẳng đi xuống vì U tăng thì I giảm dần', 'Downward line since I drops as U rises'), feedback: q('U tăng thì I tăng tỉ lệ thuận, nên đồ thị đi lên từ gốc toạ độ.', 'As U increases, I increases proportionally.') }
              ],
              explain: q('Cường độ dòng điện I tỉ lệ thuận với hiệu điện thế U nên đồ thị là đường thẳng đi qua gốc toạ độ.', 'Current I is proportional to voltage U, giving a straight line through the origin.')
            }
          }
        ]
      },
      summary: {
        figure: {
          svg: figSummaryMap(),
          alt: q('Sơ đồ tổng hợp Định luật Ohm, công thức điện trở dây dẫn và mạch nối tiếp / song song.', 'Summary map of Ohm\'s law, wire resistance, and series/parallel circuits.'),
          caption: q('Bốn công thức cốt lõi của mạch điện một chiều.', 'Four core formulas for DC circuits.')
        },
        keyPoints: [
          {
            svg: figKpCard('#eff6ff', '#2563eb', 'I = U / R', 'I = U / R'),
            alt: q('Định luật Ohm.', 'Ohm\'s law.'),
            text: q('Định luật Ohm: I=U/R (đơn vị A, V, Ω).', 'Ohm\'s law: I=U/R (units A, V, Ω).')
          },
          {
            svg: figKpCard('#fef3c7', '#d97706', 'R = ρ · l / S', 'R = ρ · l / S'),
            alt: q('Điện trở dây dẫn.', 'Wire resistance.'),
            text: q('Dây dẫn: R=ρ·l/S, phụ thuộc chất, l, S.', 'Wire: R=ρ·l/S, depends on material, l, S.')
          },
          {
            svg: figKpCard('#e0e7ff', '#4f46e5', 'Nối tiếp: R1 + R2', 'Series: R1 + R2'),
            alt: q('Đoạn mạch nối tiếp.', 'Series circuit.'),
            text: q('Nối tiếp: I=I1=I2 và R_tđ=R1+R2.', 'Series: I=I1=I2 and R_eq=R1+R2.')
          },
          {
            svg: figKpCard('#ecfdf5', '#10b981', 'Song song: I1 + I2', 'Parallel: I1 + I2'),
            alt: q('Đoạn mạch song song.', 'Parallel circuit.'),
            text: q('Song song: I=I1+I2, 1/R_tđ=1/R1+1/R2.', 'Parallel: I=I1+I2, 1/R_eq=1/R1+1/R2.')
          }
        ],
        links: [
          {
            lesson: 'p9-electric-power',
            note: q(
              'Biết cường độ dòng điện I từ định luật Ohm giúp ta tính ngay năng lượng điện W = U·I·t và công suất điện P = U·I ở Bài 13.',
              'Finding current I via Ohm\'s law lets you compute electrical energy W = U·I·t and power P = U·I in Lesson 13.'
            )
          }
        ]
      },
      practice: {
        questions: [
          {
            id: 'p9oh-p1',
            type: 'mcq',
            kind: 'find-error',
            prompt: q(
              'Tuấn nói: "Trong mạch nối tiếp gồm hai bóng đèn, dòng điện đi qua bóng đèn thứ nhất bị dùng bớt nên dòng qua bóng đèn thứ hai nhỏ hơn." Lỗi sai ở đâu?',
              'Tuan says: "In a series circuit of two bulbs, the first bulb uses up some current, so less current reaches the second." What is wrong?'
            ),
            options: [
              { text: q('Mạch nối tiếp có I bằng nhau tại mọi điểm', 'Series circuits have equal current everywhere'), correct: true, feedback: q('Đúng! I = I1 = I2; bóng đèn chuyển hoá năng lượng điện chứ không làm giảm cường độ dòng điện.', 'Right! I = I1 = I2; bulbs convert energy rather than consuming electric current.') },
              { text: q('Dòng điện đi qua đèn thứ hai luôn lớn gấp đôi đèn thứ nhất', 'Current in the second bulb is always double the first'), feedback: q('Cường độ dòng điện tại mọi điểm trên mạch nối tiếp là như nhau.', 'Current is identical at every point in a series circuit.') },
              { text: q('Mạch nối tiếp không cho dòng điện chạy qua hai bóng đèn', 'Series circuits cannot carry current through two bulbs'), feedback: q('Mạch kín nối tiếp vẫn có dòng điện chạy qua cả hai bóng đèn.', 'A closed series circuit carries current through both bulbs.') },
              { text: q('Bóng đèn thứ nhất làm tăng điện trở của đèn thứ hai', 'The first bulb changes the second bulb\'s resistance'), feedback: q('Mỗi đèn có điện trở riêng; điện trở tương đương cả mạch bằng tổng hai điện trở.', 'Each bulb keeps its resistance; total resistance is their sum.') }
            ],
            explain: q('Trong đoạn mạch nối tiếp, cường độ dòng điện như nhau tại mọi điểm: I = I1 = I2.', 'In a series circuit, current is identical at every point: I = I1 = I2.')
          },
          {
            id: 'p9oh-p2',
            type: 'numeric',
            kind: 'compute',
            prompt: q(
              'Ví dụ minh hoạ: Mắc nối tiếp hai điện trở R1 = 4 Ω và R2 = 8 Ω vào nguồn điện hiệu điện thế 24 V. Tính cường độ dòng điện trong mạch (đơn vị A).',
              'Example: Connect R1 = 4 Ω and R2 = 8 Ω in series across a 24 V source. Calculate the circuit current (in A).'
            ),
            answer: 2,
            unit: q('A', 'A'),
            wrongFeedback: q('R_tđ = 4 + 8 = 12 Ω; I = U : R_tđ = 24 : 12 = 2 A.', 'R_eq = 4 + 8 = 12 Ω; I = U / R_eq = 24 / 12 = 2 A.'),
            explain: q('R_tđ = R1 + R2 = 12 Ω, suy ra I = U : R_tđ = 24 : 12 = 2 A.', 'R_eq = 12 Ω, so I = 24 / 12 = 2 A.')
          },
          {
            id: 'p9oh-p3',
            type: 'numeric',
            kind: 'compute',
            prompt: q(
              'Ví dụ minh hoạ: Mắc song song hai điện trở R1 = 15 Ω và R2 = 30 Ω. Tính điện trở tương đương của đoạn mạch (đơn vị Ω).',
              'Example: Connect R1 = 15 Ω and R2 = 30 Ω in parallel. Find the equivalent resistance (in Ω).'
            ),
            answer: 10,
            unit: q('Ω', 'Ω'),
            wrongFeedback: q('1/R_tđ = 1/15 + 1/30 = 3/30 = 1/10 -> R_tđ = 10 Ω.', '1/R_eq = 1/15 + 1/30 = 3/30 = 1/10 -> R_eq = 10 Ω.'),
            explain: q('1/R_tđ = 1/15 + 1/30 = 1/10, suy ra R_tđ = 10 Ω (nhỏ hơn cả 15 Ω).', '1/R_eq = 1/15 + 1/30 = 1/10, so R_eq = 10 Ω.')
          },
          {
            id: 'p9oh-p4',
            type: 'mcq',
            kind: 'what-if',
            prompt: q('Có hai dây đồng cùng chiều dài nhưng dây A có tiết diện lớn gấp đôi dây B. So sánh điện trở của hai dây.', 'Two copper wires have equal length, but wire A has twice the cross-sectional area of wire B. Compare their resistances.'),
            options: [
              { text: q('Điện trở dây A bằng một nửa dây B', 'Wire A has half the resistance of wire B'), correct: true, feedback: q('Chính xác! Theo R = ρ · l / S, tiết diện S tăng gấp đôi thì R giảm một nửa.', 'Correct! By R = ρ · l / S, doubling area S halves resistance R.') },
              { text: q('Điện trở dây A lớn gấp đôi điện trở dây B', 'Wire A has twice the resistance of wire B'), feedback: q('Tiết diện S nằm ở mẫu số nên S lớn hơn thì R phải nhỏ hơn.', 'Area S is in the denominator, so wider wire means lower resistance.') },
              { text: q('Hai dây có điện trở hoàn toàn bằng nhau vì cùng làm bằng đồng', 'Both have identical resistance since both are copper'), feedback: q('Cùng vật liệu (cùng ρ) nhưng khác tiết diện S thì R vẫn khác nhau.', 'Same material still gives different R when area S differs.') },
              { text: q('Điện trở dây A lớn gấp bốn lần điện trở dây B', 'Wire A has four times the resistance of wire B'), feedback: q('R tỉ lệ nghịch bậc nhất với S, nên S gấp đôi làm R giảm một nửa.', 'R is inversely proportional to S, so doubling S halves R.') }
            ],
            explain: q('R = ρ · l / S tỉ lệ nghịch với tiết diện S nên S gấp đôi thì R giảm đi một nửa.', 'R = ρ · l / S is inversely proportional to S, so doubling S halves R.')
          },
          {
            id: 'p9oh-p5',
            type: 'mcq',
            kind: 'explain',
            prompt: q('Trong đoạn mạch song song gồm hai nhánh có cường độ lần lượt là I1 và I2, cường độ dòng điện mạch chính I bằng gì?', 'In a two-branch parallel circuit with branch currents I1 and I2, what is the main current I?'),
            options: [
              { text: q('Tổng hai nhánh: I = I1 + I2', 'Sum of branches: I = I1 + I2'), correct: true, feedback: q('Tuyệt vời! Dòng điện mạch chính chia ra các nhánh nên I = I1 + I2.', 'Great! Main current splits into the branches, so I = I1 + I2.') },
              { text: q('Bằng nhau trên mọi nhánh: I = I1 = I2', 'Equal everywhere: I = I1 = I2'), feedback: q('I = I1 = I2 là đặc điểm của đoạn mạch nối tiếp, không phải song song.', 'I = I1 = I2 holds for series circuits, not parallel.') },
              { text: q('Hiệu hai nhánh: I = I1 − I2', 'Difference of branches: I = I1 − I2'), feedback: q('Dòng điện mạch chính luôn lớn hơn từng nhánh riêng lẻ.', 'Main current is always larger than each individual branch.') },
              { text: q('Bằng trung bình cộng hai dòng nhánh', 'Equal to the average of the two branches'), feedback: q('Dòng mạch chính là tổng (không chia đôi) của các dòng điện nhánh.', 'Main current is the sum, not the average, of branch currents.') }
            ],
            explain: q('Trong đoạn mạch song song, cường độ dòng điện mạch chính bằng tổng cường độ các mạch nhánh: I = I1 + I2.', 'In parallel circuits, main current equals the sum of branch currents: I = I1 + I2.')
          },
          {
            id: 'p9oh-p6',
            type: 'mcq',
            kind: 'connect',
            figure: {
              svg: figConnectPower(),
              alt: q('Sơ đồ nối Định luật Ohm tìm I = U/R sang Bài 13 Công suất điện P = U·I.', 'Diagram linking Ohm\'s law I = U/R to Lesson 13 Electric power P = U·I.')
            },
            prompt: q('Nếu giữ nguyên hiệu điện thế U của nguồn nhưng thay bằng điện trở R nhỏ hơn một nửa, cường độ dòng điện I thay đổi ra sao?', 'Keeping source voltage U fixed, if you replace R with half the resistance, what happens to current I?'),
            options: [
              { text: q('Tăng gấp đôi', 'Doubles'), correct: true, feedback: q('Đúng rồi! Theo I = U / R, R giảm một nửa thì I tăng gấp đôi (nên công suất tiêu thụ cũng tăng).', 'Right! By I = U / R, halving R doubles I.') },
              { text: q('Giảm đi một nửa so với ban đầu', 'Drops to half its initial value'), feedback: q('I tỉ lệ nghịch với R nên R giảm thì I phải tăng.', 'I is inversely proportional to R, so smaller R means larger I.') },
              { text: q('Giữ nguyên không đổi vì nguồn U không đổi', 'Stays unchanged since voltage U is fixed'), feedback: q('Dòng điện phụ thuộc cả U lẫn R; R nhỏ hơn cản trở dòng ít hơn.', 'Current depends on both U and R; smaller R opposes less.') },
              { text: q('Giảm về bằng 0 A ngay lập tức', 'Drops immediately to 0 A'), feedback: q('Chỉ khi mạch hở dòng điện mới bằng 0 A.', 'Current is zero only in an open circuit.') }
            ],
            explain: q('Theo định luật Ohm I = U / R, khi U không đổi mà R giảm một nửa thì I tăng gấp đôi.', 'By I = U / R, with fixed U, halving R doubles I.')
          }
        ]
      },
      apply: {
        intro: q('Vận dụng kiến thức điện trở, điện trở suất và cách mắc mạch vào thực tế đời sống.', 'Apply resistance, resistivity, and circuit wiring to everyday life.'),
        questions: [
          {
            id: 'p9oh-a1',
            type: 'mcq',
            kind: 'real-world',
            prompt: q('Theo Bảng 11.3, đồng có điện trở suất 1,70·10⁻⁸ Ωm, còn bạc 1,47·10⁻⁸ Ωm và nhôm 2,80·10⁻⁸ Ωm. Vì sao dây điện gia đình thường làm bằng đồng?', 'Copper has resistivity 1.70e-8 Ωm, silver 1.47e-8, aluminum 2.80e-8. Why is household wiring usually copper?'),
            options: [
              { text: q('Dẫn điện tốt và giá hợp lí hơn bạc nhiều', 'Good conductor and far cheaper than silver'), correct: true, feedback: q('Rất thực tế! Bạc dẫn điện tốt hơn một chút nhưng quá đắt; đồng dẫn điện tốt và bền kinh tế.', 'Practical! Silver conducts slightly better but is far too expensive; copper balances performance and cost.') },
              { text: q('Vì đồng có điện trở suất lớn nhất trong mọi kim loại', 'Because copper has the highest resistivity of all metals'), feedback: q('Ngược lại, dây dẫn điện cần điện trở suất nhỏ để ít hao phí năng lượng.', 'Wires need low resistivity to minimize energy loss.') },
              { text: q('Vì nhôm hoàn toàn không dẫn điện nên không làm dây được', 'Because aluminum cannot conduct electricity at all'), feedback: q('Nhôm vẫn dẫn điện tốt và nhẹ nên thường dùng làm đường dây điện cao áp.', 'Aluminum conducts well and is light, so it is used in high-voltage power lines.') },
              { text: q('Vì đồng nhẹ hơn nhôm rất nhiều lần trên cùng kích thước', 'Because copper is much lighter than aluminum'), feedback: q('Nhôm nhẹ hơn đồng, còn đồng dẫn điện tốt hơn nhôm.', 'Aluminum is lighter; copper is chosen indoors for lower resistance.') }
            ],
            explain: q('Đồng có điện trở suất rất nhỏ (chỉ sau bạc) và giá thành hợp lí nên phổ biến cho dây điện gia đình.', 'Copper has very low resistivity (second only to silver) at a reasonable cost.')
          },
          {
            id: 'p9oh-a2',
            type: 'mcq',
            kind: 'real-world',
            prompt: q('Khi dây điện bị hở vỏ làm hai lõi dây chạm thẳng vào nhau ("chập điện"), vì sao dễ gây hoả hoạn?', 'When bare live wires touch directly (a short circuit), why can a fire start easily?'),
            options: [
              { text: q('Điện trở rất nhỏ làm dòng điện tăng vọt, nóng mạnh', 'Tiny resistance makes current spike and overheat'), correct: true, feedback: q('Chính xác! Theo I = U / R, khi R gần bằng 0 thì I tăng rất lớn làm dây nóng đỏ, cháy lớp vỏ.', 'Correct! By I = U / R, near-zero R causes huge current that overheats wires.') },
              { text: q('Điện trở tăng lên vô cùng lớn khiến nguồn điện bị nổ', 'Resistance becomes infinite and explodes the source'), feedback: q('Chập mạch làm điện trở giảm cực nhỏ chứ không tăng lớn.', 'A short circuit drops resistance close to zero, not infinity.') },
              { text: q('Dòng điện giảm ngay về 0 A làm mất điện toàn nhà', 'Current drops immediately to 0 A across the home'), feedback: q('Trước khi cầu chì hoặc aptomat ngắt, dòng điện tăng vọt rất nguy hiểm.', 'Before a breaker trips, current spikes dangerously high.') },
              { text: q('Hiệu điện thế lưới điện tự tăng gấp mười lần', 'Mains voltage jumps ten times higher'), feedback: q('Hiệu điện thế nguồn vẫn giữ khoảng 220 V; chính R giảm đột ngột làm I tăng vọt.', 'Mains voltage stays around 220 V; the sudden drop in R spikes I.') }
            ],
            explain: q('Chập điện làm điện trở mạch giảm cực nhỏ, theo định luật Ohm dòng điện tăng đột biến gây toả nhiệt mạnh và cháy.', 'A short circuit makes R tiny, so Ohm\'s law gives a huge current surge and fire risk.')
          },
          {
            id: 'p9oh-a3',
            type: 'mcq',
            kind: 'real-world',
            prompt: q('Tại sao ti vi, quạt điện, tủ lạnh và bóng đèn trong nhà đều được mắc song song vào mạng điện?', 'Why are TVs, fans, refrigerators, and lamps in a house wired in parallel?'),
            options: [
              { text: q('Hoạt động độc lập, tắt hay hỏng 1 thiết bị không ảnh hưởng thiết bị khác', 'Run independently; turning off or losing one leaves others working'), correct: true, feedback: q('Đúng chuẩn! Mắc song song giúp bật/tắt từng thiết bị độc lập và cùng nhận hiệu điện thế định mức.', 'Spot on! Parallel wiring allows independent switching and proper rated voltage.') },
              { text: q('Để tăng điện trở tương đương của toàn nhà lên thật lớn', 'To maximize the total resistance of the whole house'), feedback: q('Mắc song song thực chất làm giảm điện trở tương đương so với từng nhánh.', 'Parallel wiring actually lowers equivalent resistance.') },
              { text: q('Để mọi thiết bị đều có cùng cường độ dòng điện như nhau', 'So every appliance carries the exact same current'), feedback: q('Tủ lạnh và bóng đèn cần cường độ dòng điện rất khác nhau; cùng I là mạch nối tiếp.', 'Appliances draw different currents; equal current is series wiring.') },
              { text: q('Để khi tắt công tắc bóng đèn thì tủ lạnh cũng tự tắt theo', 'So switching off a lamp also turns off the fridge'), feedback: q('Tủ lạnh phải chạy liên tục ngay cả khi ta tắt hết đèn ngủ.', 'A fridge must stay on even when lights are switched off.') }
            ],
            explain: q('Mắc song song giúp các thiết bị điện gia đình hoạt động độc lập và nhận đúng hiệu điện thế định mức.', 'Parallel wiring lets home appliances operate independently at the same supply voltage.')
          },
          {
            id: 'p9oh-a4',
            type: 'open',
            kind: 'explain',
            prompt: q('So sánh đặc điểm cường độ dòng điện và điện trở tương đương của đoạn mạch hai điện trở mắc nối tiếp với mắc song song.', 'Compare current and equivalent resistance for two resistors in series versus in parallel.'),
            points: [
              q('Nối tiếp: I = I1 = I2 và R_tđ = R1 + R2 (lớn hơn từng điện trở)', 'Series: I = I1 = I2 and R_eq = R1 + R2 (larger than each resistor)'),
              q('Song song: I = I1 + I2 và 1/R_tđ = 1/R1 + 1/R2 (nhỏ hơn từng điện trở)', 'Parallel: I = I1 + I2 and 1/R_eq = 1/R1 + 1/R2 (smaller than each)')
            ],
            model: q(
              'Ở mạch nối tiếp, cường độ dòng điện bằng nhau tại mọi điểm (I = I1 = I2) và điện trở tương đương bằng tổng R_tđ = R1 + R2. Ở mạch song song, dòng mạch chính bằng tổng dòng các nhánh (I = I1 + I2) và 1/R_tđ = 1/R1 + 1/R2 nên R_tđ nhỏ hơn từng điện trở thành phần.',
              'In series, current is identical everywhere (I = I1 = I2) and R_eq = R1 + R2. In parallel, main current equals the sum of branch currents (I = I1 + I2) and 1/R_eq = 1/R1 + 1/R2, so R_eq is smaller than each individual resistor.'
            ),
            explain: q('Mạch nối tiếp cộng điện trở và giữ nguyên I; mạch song song cộng dòng nhánh và giảm R tương đương.', 'Series circuits add resistances with equal I; parallel circuits add branch currents and lower R_eq.')
          }
        ],
        mission: q(
          'Quan sát bảng công tắc đèn trong nhà (không mở nắp ổ điện) để kiểm chứng rằng tắt một đèn không làm quạt hay đèn khác tắt — minh chứng thực tế của cách mắc song song.',
          'Observe wall switches at home (never open outlets) to confirm turning off one lamp leaves other lights or fans running—everyday proof of parallel wiring.'
        )
      },
      review: {
        cards: [
          { id: 'p9oh-r1', front: q('Phát biểu và công thức định luật Ohm?', 'State Ohm\'s law and its formula?'), back: q('I tỉ lệ thuận với U và tỉ lệ nghịch với R: I = U / R (A, V, Ω).', 'I is proportional to U and inversely proportional to R: I = U / R (A, V, Ω).') },
          { id: 'p9oh-r2', front: q('Công thức tính điện trở đoạn dây dẫn?', 'Formula for wire resistance?'), back: q('R = ρ · l / S (ρ: điện trở suất Ωm, l: chiều dài m, S: tiết diện m²).', 'R = ρ · l / S (ρ: resistivity Ωm, l: length m, S: area m²).') },
          { id: 'p9oh-r3', front: q('Cường độ dòng điện và R_tđ của mạch nối tiếp?', 'Current and R_eq in a series circuit?'), back: q('I = I1 = I2 = ... = In và R_tđ = R1 + R2 + ... + Rn.', 'I = I1 = I2 = ... = In and R_eq = R1 + R2 + ... + Rn.') },
          { id: 'p9oh-r4', front: q('Cường độ dòng điện và R_tđ của mạch song song?', 'Current and R_eq in a parallel circuit?'), back: q('I = I1 + I2 + ... + In và 1/R_tđ = 1/R1 + 1/R2 + ... + 1/Rn.', 'I = I1 + I2 + ... + In and 1/R_eq = 1/R1 + 1/R2 + ... + 1/Rn.') },
          { id: 'p9oh-r5', front: q('Vì sao mắc thêm điện trở song song làm R_tđ giảm?', 'Why does adding a parallel resistor lower R_eq?'), back: q('Mở thêm nhánh dẫn cho dòng điện đi qua nên tổng cường độ I tăng và R_tđ giảm.', 'It adds another path for current, raising total current I and lowering R_eq.') },
          { id: 'p9oh-r6', front: q('Quy đổi 1 kΩ và 1 MΩ sang ôm (Ω)?', 'Convert 1 kΩ and 1 MΩ to ohms (Ω)?'), back: q('1 kΩ = 1 000 Ω; 1 MΩ = 1 000 000 Ω.', '1 kΩ = 1,000 Ω; 1 MΩ = 1,000,000 Ω.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
