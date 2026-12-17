(function (root) {
  'use strict';
  var KL = root.KL, T = KL.svg.t;
  function q(vi, en) { return { vi: vi, en: en }; }
  function search(text) { return 'https://www.youtube.com/results?search_query=' + encodeURIComponent(text); }

  function figHook() {
    var inner = [
      '<rect x="14" y="14" width="156" height="184" rx="12" fill="#f1f5f9" stroke="#64748b" stroke-width="2"/>',
      T(92, 42, 'Nam châm đứng yên', 'Magnet still', { size: 15, weight: 700, fill: '#334155' }),
      '<circle cx="92" cy="106" r="26" fill="#ffffff" stroke="#334155" stroke-width="2.5"/>',
      '<line x1="92" y1="106" x2="92" y2="86" stroke="#dc2626" stroke-width="3"/>',
      T(92, 168, 'Kim ở vạch 0', 'Needle at 0', { size: 15, fill: '#475569' }),

      '<rect x="190" y="14" width="156" height="184" rx="12" fill="#ecfdf5" stroke="#10b981" stroke-width="2"/>',
      T(268, 42, 'Đưa vào / Kéo ra', 'Move in / out', { size: 15, weight: 700, fill: '#065f46' }),
      '<circle cx="268" cy="106" r="26" fill="#ffffff" stroke="#10b981" stroke-width="2.5"/>',
      '<line x1="268" y1="106" x2="284" y2="90" stroke="#dc2626" stroke-width="3"/>',
      T(268, 168, 'Kim lệch -> có dòng', 'Deflects -> current', { size: 15, fill: '#047857' })
    ];
    return '<svg viewBox="0 0 360 212" xmlns="http://www.w3.org/2000/svg">' + inner.join('') + '</svg>';
  }

  function figInduction() {
    var inner = [
      '<rect x="14" y="14" width="332" height="180" rx="12" fill="#eff6ff" stroke="#2563eb" stroke-width="2"/>',
      T(180, 44, 'Điều kiện dòng điện cảm ứng', 'Condition for induced current', { size: 16, weight: 700, fill: '#1e40af' }),
      '<rect x="34" y="72" width="110" height="54" rx="8" fill="#dbeafe" stroke="#2563eb" stroke-width="2"/>',
      T(89, 102, 'Đường sức từ', 'Field lines', { size: 15, weight: 700, fill: '#1e3a8a' }),
      '<line x1="150" y1="99" x2="196" y2="99" stroke="#dc2626" stroke-width="3.5"/>',
      '<polygon points="200,99 188,92 188,106" fill="#dc2626"/>',
      '<rect x="206" y="72" width="120" height="54" rx="8" fill="#dcfce7" stroke="#16a34a" stroke-width="2"/>',
      T(266, 102, 'Biến thiên', 'Changing', { size: 15, weight: 700, fill: '#14532d' }),
      T(180, 166, 'Tăng hoặc giảm -> xuất hiện dòng', 'Rising or falling -> induced current', { size: 15, weight: 700, fill: '#1d4ed8' })
    ];
    return '<svg viewBox="0 0 360 208" xmlns="http://www.w3.org/2000/svg">' + inner.join('') + '</svg>';
  }

  function figAcWave() {
    var inner = [
      '<rect x="14" y="14" width="332" height="180" rx="12" fill="#fef3c7" stroke="#d97706" stroke-width="2"/>',
      T(180, 42, 'Dòng điện xoay chiều (50 Hz)', 'Alternating current (50 Hz)', { size: 16, weight: 700, fill: '#92400e' }),
      '<line x1="36" y1="108" x2="324" y2="108" stroke="#64748b" stroke-width="2"/>',
      '<path d="M40,108 Q75,54 110,108 T180,108 T250,108 T320,108" fill="none" stroke="#dc2626" stroke-width="3.5"/>',
      T(180, 168, 'Luân phiên đổi chiều (100 lần/s)', 'Alternates direction (100 times/s)', { size: 15, weight: 700, fill: '#78350f' })
    ];
    return '<svg viewBox="0 0 360 208" xmlns="http://www.w3.org/2000/svg">' + inner.join('') + '</svg>';
  }

  function figAcEffects() {
    var inner = [
      '<rect x="14" y="14" width="156" height="82" rx="10" fill="#fef3c7" stroke="#d97706" stroke-width="2"/>',
      T(92, 46, 'Tác dụng nhiệt', 'Thermal effect', { size: 15, weight: 700, fill: '#92400e' }),
      T(92, 76, 'Máy sấy, ấm đun', 'Dryer, kettle', { size: 15, fill: '#78350f' }),

      '<rect x="190" y="14" width="156" height="82" rx="10" fill="#eff6ff" stroke="#2563eb" stroke-width="2"/>',
      T(268, 46, 'Tác dụng sáng', 'Light effect', { size: 15, weight: 700, fill: '#1e40af' }),
      T(268, 76, 'Đèn sợi đốt, ống', 'Bulbs, tubes', { size: 15, fill: '#1d4ed8' }),

      '<rect x="14" y="110" width="156" height="82" rx="10" fill="#ecfdf5" stroke="#10b981" stroke-width="2"/>',
      T(92, 142, 'Tác dụng từ', 'Magnetic effect', { size: 15, weight: 700, fill: '#065f46' }),
      T(92, 172, 'Nam châm, động cơ', 'Magnets, motors', { size: 15, fill: '#047857' }),

      '<rect x="190" y="110" width="156" height="82" rx="10" fill="#fef2f2" stroke="#dc2626" stroke-width="2"/>',
      T(268, 142, 'Tác dụng sinh lí', 'Physiological', { size: 15, weight: 700, fill: '#991b1b' }),
      T(268, 172, 'Giật, khử rung tim', 'Shock, defibrillator', { size: 15, fill: '#b91c1c' })
    ];
    return '<svg viewBox="0 0 360 206" xmlns="http://www.w3.org/2000/svg">' + inner.join('') + '</svg>';
  }

  function figSummaryMap() {
    var inner = [
      '<rect x="86" y="12" width="188" height="50" rx="12" fill="#e0e7ff" stroke="#4f46e5" stroke-width="2.5"/>',
      T(180, 34, 'Cảm ứng điện từ & AC', 'Induction & AC', { size: 16, weight: 700, fill: '#312e81' }),
      '<line x1="130" y1="62" x2="88" y2="110" stroke="#475569" stroke-width="2.5"/>',
      '<line x1="230" y1="62" x2="272" y2="110" stroke="#475569" stroke-width="2.5"/>',
      '<rect x="14" y="112" width="148" height="86" rx="10" fill="#eff6ff" stroke="#2563eb" stroke-width="2"/>',
      T(88, 142, 'Tạo dòng AC', 'Generate AC', { size: 15, weight: 700, fill: '#1e40af' }),
      T(88, 174, 'Đường sức biến thiên', 'Changing field lines', { size: 15, fill: '#1d4ed8' }),
      '<rect x="198" y="112" width="148" height="86" rx="10" fill="#fef3c7" stroke="#d97706" stroke-width="2"/>',
      T(272, 142, '4 tác dụng AC', '4 AC effects', { size: 15, weight: 700, fill: '#92400e' }),
      T(272, 174, 'Nhiệt, sáng, từ, sinh lí', 'Heat, light, mag, bio', { size: 15, fill: '#78350f' })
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
      T(88, 48, 'Máy phát điện AC', 'AC generator', { size: 15, weight: 700, fill: '#1e40af' }),
      T(88, 112, 'Cảm ứng điện từ', 'EM induction', { size: 15, fill: '#1d4ed8' }),
      '<line x1="166" y1="97" x2="192" y2="97" stroke="#334155" stroke-width="3"/>',
      '<polygon points="195,97 185,91 185,103" fill="#334155"/>',
      '<rect x="198" y="16" width="148" height="162" rx="12" fill="#fef3c7" stroke="#d97706" stroke-width="2"/>',
      T(272, 48, 'Thiết bị (Bài 13)', 'Devices (L13)', { size: 15, weight: 700, fill: '#92400e' }),
      T(272, 112, 'Nhiệt, sáng, cơ năng', 'Heat, light, motion', { size: 15, fill: '#78350f' })
    ];
    return '<svg viewBox="0 0 360 194" xmlns="http://www.w3.org/2000/svg">' + inner.join('') + '</svg>';
  }

  KL.registerLesson({
    id: 'p9-induction-ac',
    version: 1,
    minutes: 30,
    summary: q(
      'Vì sao nam châm đứng yên trong cuộn dây không tạo ra điện, nhưng chỉ cần quay đều lại phát ra dòng điện xoay chiều?',
      'Why does a still magnet inside a coil make no current, yet spinning it generates alternating current?'
    ),
    terms: [
      { vi: 'cảm ứng điện từ', en: 'electromagnetic induction' },
      { vi: 'dòng điện cảm ứng', en: 'induced current' },
      { vi: 'dòng điện xoay chiều', en: 'alternating current (AC)' },
      { vi: 'máy phát điện xoay chiều', en: 'AC generator' },
      { vi: 'tác dụng từ', en: 'magnetic effect' },
      { vi: 'tác dụng sinh lí', en: 'physiological effect' }
    ],
    videos: [
      { kind: 'video', lang: 'vi', source: 'Thầy Nguyễn Chí Sơn', verified: '2026-12-17', title: { vi: 'Cảm ứng điện từ', en: 'Electromagnetic induction' }, url: 'https://www.youtube.com/watch?v=g8_hYVISNA0' },
      { kind: 'video', lang: 'vi', source: 'Thầy Nguyễn Chí Sơn', verified: '2026-12-17', title: { vi: 'Tác dụng của dòng điện xoay chiều', en: 'Effects of alternating current' }, url: 'https://www.youtube.com/watch?v=zHuN3hxPsjc' },
      { kind: 'video', lang: 'vi', source: 'VietJack Tiểu học & THCS', verified: '2026-12-17', title: { vi: 'Máy phát điện xoay chiều', en: 'AC generators' }, url: 'https://www.youtube.com/watch?v=AHER9q0p1Zo' },
      { kind: 'search', lang: 'en', source: 'YouTube', title: q('Thí nghiệm cảm ứng điện từ (tiếng Anh)', 'Electromagnetic induction magnet and coil (English)'), url: search('electromagnetic induction magnet coil galvanometer explained') },
      { kind: 'search', lang: 'en', source: 'YouTube', title: q('Nguyên lí máy phát điện xoay chiều (tiếng Anh)', 'How an AC generator works (English)'), url: search('how an AC generator works slip rings physics') }
    ],
    steps: {
      hook: {
        scenario: q(
          'Nối một cuộn dây dẫn với điện kế. Đặt thanh nam châm mạnh nằm yên trong lòng cuộn dây thì kim chỉ 0, nhưng vừa đẩy vào hay rút ra là kim lệch ngay!',
          'Wire a coil to a galvanometer. Holding a strong magnet still inside shows 0, yet pushing it in or pulling it out makes the needle swing!'
        ),
        figure: {
          svg: figHook(),
          alt: q('Nam châm đứng yên kim điện kế chỉ vạch 0; đưa vào hoặc kéo ra kim điện kế lệch.', 'Stationary magnet leaves needle at 0; moving in or out deflects the needle.')
        },
        prompt: q('Yếu tố nào làm xuất hiện dòng điện cảm ứng trong cuộn dây kín?', 'What causes an induced current to appear in the closed coil?'),
        options: [
          { text: q('Sự biến thiên (tăng hoặc giảm) số đường sức từ qua cuộn dây', 'Changing (increasing or decreasing) magnetic field lines through the coil') },
          { text: q('Chỉ cần có nam châm nằm yên càng lâu trong cuộn dây', 'Simply keeping a magnet still inside the coil longer') },
          { text: q('Cuộn dây tự sinh điện nhờ nhiệt độ phòng tăng lên', 'The coil generates current from room temperature') }
        ],
        answer: 0,
        reveal: q(
          'Đúng rồi! Dòng điện cảm ứng chỉ xuất hiện khi số đường sức từ xuyên qua tiết diện cuộn dây dẫn kín biến thiên (tăng hoặc giảm).',
          'Right! An induced current appears only when the number of magnetic field lines through the closed coil changes (increases or decreases).'
        )
      },
      explore: {
        intro: q(
          'Bấm các nút hoặc kéo thanh trượt để đưa nam châm vào, giữ đứng yên rồi kéo ra khỏi cuộn dây và quan sát chiều lệch kim điện kế.',
          'Click the buttons or drag the slider to push, hold still, and pull the magnet while watching the galvanometer needle.'
        ),
        widget: 'p9-induction-ac/magnet-coil',
        tasks: [
          { id: 'p9ia-t1', auto: true, text: q('Đẩy nam châm lại gần rồi kéo ra xa để thấy kim điện kế lệch sang cả hai phía.', 'Push closer then pull away to see the needle swing both ways.') },
          { id: 'p9ia-t2', auto: true, text: q('Bấm Giữ đứng yên để kiểm chứng khi đường sức không đổi thì kim trở về 0.', 'Click Hold still to verify the needle stays at 0 when field lines do not change.') }
        ]
      },
      why: {
        blocks: [
          {
            type: 'chain',
            title: q('Cảm ứng điện từ, dòng điện xoay chiều và 4 tác dụng', 'Induction, alternating current, and its 4 effects'),
            items: [
              {
                svg: figInduction(),
                alt: q('Số đường sức từ qua tiết diện cuộn dây kín biến thiên thì xuất hiện dòng điện cảm ứng.', 'Changing field lines through a closed coil produces an induced current.'),
                text: q('Khi số đường sức từ xuyên qua tiết diện cuộn dây kín biến thiên, trong cuộn dây xuất hiện dòng điện cảm ứng.', 'When magnetic field lines through a closed coil change, an induced current appears.')
              },
              {
                svg: figAcWave(),
                alt: q('Dòng điện xoay chiều 50 Hz có cường độ tăng giảm tuần tự và đổi chiều 100 lần mỗi giây.', '50 Hz AC rises, falls, and reverses direction 100 times per second.'),
                text: q('Quay cuộn dây trong từ trường (hay quay nam châm) làm đường sức tăng giảm luân phiên, tạo dòng xoay chiều.', 'Rotating a coil in a magnetic field (or spinning a magnet) alternates field lines to generate AC.')
              },
              {
                svg: figAcEffects(),
                alt: q('Bốn tác dụng của dòng điện xoay chiều: nhiệt, phát sáng, từ và sinh lí.', 'Four effects of alternating current: thermal, light, magnetic, and physiological.'),
                text: q('Dòng xoay chiều có 4 tác dụng: nhiệt, phát sáng, từ và sinh lí.', 'Alternating current has 4 effects: thermal, light, magnetic, and physiological.')
              }
            ]
          },
          {
            type: 'text',
            text: q(
              'Trong máy phát điện có cuộn dây quay, dòng xoay chiều được dẫn ra ngoài qua hai vành khuyên và hai chổi quét. Dòng xoay chiều lưới điện 50 Hz đổi chiều 100 lần mỗi giây.',
              'In a rotating-coil generator, two slip rings and brushes carry AC out. Household 50 Hz AC reverses direction 100 times every second.'
            )
          },
          {
            type: 'callout',
            kind: 'warning',
            text: q(
              'Dòng điện xoay chiều đi qua cơ thể gây co giật, ngạt thở, tim ngừng đập, nguy hiểm tính mạng. Luôn thận trọng khi dùng điện gia đình và không lại gần trạm biến thế.',
              'AC passing through the body causes muscle spasms, suffocation, and cardiac arrest. Always use home electricity carefully and stay away from power substations.'
            )
          },
          {
            type: 'check',
            question: {
              id: 'p9ia-c1',
              type: 'mcq',
              prompt: q('Cách nào sau đây KHÔNG làm xuất hiện dòng điện cảm ứng trong một cuộn dây dẫn kín?', 'Which action does NOT produce an induced current in a closed wire coil?'),
              options: [
                { text: q('Đặt thanh nam châm nằm yên hẳn trong lòng cuộn dây', 'Hold a bar magnet completely still inside the coil'), correct: true, feedback: q('Chính xác! Khi đứng yên, số đường sức từ không biến thiên nên không có dòng điện cảm ứng.', 'Correct! When stationary, the field lines do not change, so no current is induced.') },
                { text: q('Đưa cực Bắc của thanh nam châm lại gần hoặc ra xa cuộn dây', 'Move the magnet\'s north pole closer to or away from the coil'), feedback: q('Di chuyển nam châm làm số đường sức từ tăng giảm nên có dòng cảm ứng.', 'Moving the magnet changes field lines and induces current.') },
                { text: q('Đóng hoặc mở công tắc của nam châm điện đặt gần cuộn dây', 'Open or close the switch of a nearby electromagnet'), feedback: q('Đóng mở công tắc làm từ trường nam châm điện biến thiên, sinh dòng cảm ứng.', 'Switching the electromagnet changes its field and induces current.') },
                { text: q('Bóp cuộn dây dẫn mềm đặt trong từ trường để thay đổi tiết diện', 'Squeeze a flexible coil in a magnetic field to change its area'), feedback: q('Thay đổi tiết diện làm thay đổi số đường sức từ xuyên qua cuộn dây (Thí nghiệm 4 SGK).', 'Changing coil area changes field lines through it (SGK Experiment 4).') }
              ],
              explain: q('Khi nam châm và cuộn dây đều đứng yên và từ trường không đổi thì số đường sức từ không biến thiên.', 'When magnet, coil, and field all stay fixed, field lines do not change.')
            }
          }
        ]
      },
      summary: {
        figure: {
          svg: figSummaryMap(),
          alt: q('Sơ đồ nối Cảm ứng điện từ, nguyên tắc tạo dòng xoay chiều và 4 tác dụng của dòng xoay chiều.', 'Summary map linking Electromagnetic induction, AC generation, and the 4 effects of AC.'),
          caption: q('Từ cảm ứng điện từ đến ứng dụng dòng điện xoay chiều.', 'From electromagnetic induction to AC applications.')
        },
        keyPoints: [
          {
            svg: figKpCard('#eff6ff', '#2563eb', 'Đường sức biến thiên', 'Changing field lines'),
            alt: q('Điều kiện dòng điện cảm ứng.', 'Condition for induced current.'),
            text: q('Số đường sức biến thiên sinh dòng cảm ứng.', 'Changing field lines produce induced current.')
          },
          {
            svg: figKpCard('#fef3c7', '#d97706', 'Đổi chiều luân phiên', 'Alternating direction'),
            alt: q('Dòng điện xoay chiều.', 'Alternating current.'),
            text: q('Dòng xoay chiều 50 Hz đổi chiều 100 lần/s.', '50 Hz AC reverses direction 100 times/s.')
          },
          {
            svg: figKpCard('#ecfdf5', '#10b981', 'Nhiệt · Sáng · Từ', 'Heat · Light · Mag'),
            alt: q('Tác dụng nhiệt, phát sáng, từ.', 'Thermal, light, magnetic effects.'),
            text: q('AC có tác dụng nhiệt, phát sáng và từ.', 'AC has thermal, light, and magnetic effects.')
          },
          {
            svg: figKpCard('#fef2f2', '#dc2626', 'Tác dụng sinh lí', 'Physiological effect'),
            alt: q('Tác dụng sinh lí và an toàn điện.', 'Physiological effect and safety.'),
            text: q('AC có tác dụng sinh lí; tránh xa trạm điện.', 'AC affects the body; stay away from substations.')
          }
        ],
        links: [
          {
            lesson: 'p9-electric-power',
            note: q(
              'Dòng điện xoay chiều tạo ra từ máy phát điện chính là nguồn cấp điện năng cho các thiết bị gia đình học ở Bài 13.',
              'AC from generators supplies the electrical energy used by the home appliances studied in Lesson 13.'
            )
          }
        ]
      },
      practice: {
        questions: [
          {
            id: 'p9ia-p1',
            type: 'mcq',
            kind: 'find-error',
            prompt: q(
              'Bình nói: "Vì dòng điện xoay chiều đổi chiều liên tục nên nó chỉ làm nóng và phát sáng, chứ không có tác dụng từ như dòng một chiều." Lỗi sai ở đâu?',
              'Binh says: "Because AC constantly reverses, it only heats and lights up, with no magnetic effect like DC." What is wrong?'
            ),
            options: [
              { text: q('Dòng xoay chiều vẫn sinh từ trường và có tác dụng từ', 'AC still creates a magnetic field and magnetic effect'), correct: true, feedback: q('Đúng! Cuộn dây có dòng xoay chiều vẫn hút đinh sắt và được dùng trong nam châm điện, động cơ điện, rơ le.', 'Right! An AC coil attracts iron nails and powers electromagnets, motors, and relays.') },
              { text: q('Dòng điện xoay chiều không hề có tác dụng nhiệt hay sáng', 'Alternating current has neither thermal nor light effects'), feedback: q('Máy sấy tóc, ấm đun nước và đèn điện trong nhà đều dùng tác dụng nhiệt và phát sáng của AC.', 'Hair dryers, kettles, and lamps all rely on AC thermal and light effects.') },
              { text: q('Dòng điện xoay chiều không bao giờ đổi chiều theo thời gian', 'Alternating current never changes direction over time'), feedback: q('Đặc trưng của dòng xoay chiều chính là luân phiên đổi chiều theo thời gian.', 'Alternating direction over time is the defining feature of AC.') },
              { text: q('Chỉ nam châm vĩnh cửu mới tạo được từ trường, dòng điện thì không', 'Only permanent magnets create magnetic fields, not currents'), feedback: q('Cả dòng một chiều lẫn dòng xoay chiều đều sinh ra từ trường quanh dây dẫn.', 'Both DC and AC produce magnetic fields around conductors.') }
            ],
            explain: q('Dòng điện xoay chiều chạy trong dây dẫn hay cuộn dây vẫn sinh từ trường (có tác dụng từ).', 'AC in a wire or coil still generates a magnetic field (magnetic effect).')
          },
          {
            id: 'p9ia-p2',
            type: 'mcq',
            kind: 'what-if',
            prompt: q('Nối cuộn dây kín với hai đèn LED đỏ và vàng mắc song song, ngược cực rồi quay đều thanh nam châm trước cuộn dây. Hiện tượng gì xảy ra?', 'Connect two LEDs (red and yellow) in parallel with opposite polarity to a coil, then spin a magnet nearby. What happens?'),
            options: [
              { text: q('Hai đèn LED đỏ và vàng sáng luân phiên nhau', 'Red and yellow LEDs blink alternately'), correct: true, feedback: q('Tuyệt vời! Dòng xoay chiều đổi chiều liên tục nên lúc đi đúng chiều LED đỏ, lúc đi đúng chiều LED vàng.', 'Great! As AC reverses, it lights the red LED one half-cycle and the yellow LED the next.') },
              { text: q('Chỉ có duy nhất đèn LED đỏ sáng liên tục không tắt', 'Only the red LED stays lit continuously'), feedback: q('Nếu chỉ một đèn sáng liên tục thì dòng điện không đổi chiều.', 'One LED staying on would mean steady one-way current.') },
              { text: q('Cả hai đèn LED đều tắt hoàn toàn vì không có pin', 'Both LEDs stay completely off without a battery'), feedback: q('Nam châm quay làm số đường sức từ biến thiên nên sinh dòng điện cảm ứng thắp sáng LED.', 'Spinning the magnet changes field lines, inducing current to light the LEDs.') },
              { text: q('Cả hai đèn LED cùng sáng đồng thời tại mọi thời điểm', 'Both LEDs glow together at every instant'), feedback: q('Vì mắc ngược cực nên tại mỗi thời điểm dòng điện chỉ đi đúng chiều qua một LED.', 'Because they are wired oppositely, current flows forward through only one LED at a time.') }
            ],
            explain: q('Mỗi đèn LED chỉ cho dòng đi theo một chiều, nên khi có dòng xoay chiều hai đèn mắc ngược cực sẽ sáng luân phiên.', 'Each LED conducts one way, so opposite-polarity LEDs light alternately under AC.')
          },
          {
            id: 'p9ia-p3',
            type: 'numeric',
            kind: 'compute',
            prompt: q(
              'Dòng điện xoay chiều lưới điện gia đình có tần số 50 Hz. Theo SGK, dòng điện này thay đổi chiều bao nhiêu lần trong 1 giây?',
              'Household AC has a frequency of 50 Hz. How many times does it reverse direction in 1 second?'
            ),
            answer: 100,
            unit: q('lần', 'times'),
            wrongFeedback: q('Mỗi chu kì dòng điện đổi chiều 2 lần nên tần số 50 Hz đổi chiều 2 · 50 = 100 lần/giây.', 'Each cycle reverses twice, so 50 Hz reverses 2 × 50 = 100 times per second.'),
            explain: q('Dòng điện xoay chiều tần số 50 Hz thay đổi chiều 100 lần trong 1 giây.', '50 Hz alternating current reverses direction 100 times every second.')
          },
          {
            id: 'p9ia-p4',
            type: 'mcq',
            kind: 'explain',
            prompt: q('Trong mô hình máy phát điện có khung dây quay trong từ trường, bộ phận nào dẫn dòng điện xoay chiều từ khung dây quay ra mạch ngoài?', 'In a generator with a spinning coil, which parts carry AC from the spinning coil to the external circuit?'),
            options: [
              { text: q('Hai vành khuyên và hai chổi quét', 'Two slip rings and two brushes'), correct: true, feedback: q('Chuẩn xác! Hai đầu khung dây gắn hai vành khuyên đồng tì vào hai chổi quét để nối ra mạch ngoài.', 'Spot on! Both coil ends connect to slip rings rubbing against brushes to feed the outer circuit.') },
              { text: q('Một thanh thuỷ tinh cách điện bọc kín khung dây', 'An insulating glass rod sealing the coil'), feedback: q('Thuỷ tinh cách điện không thể dẫn dòng điện ra mạch ngoài.', 'Glass is an insulator and cannot conduct current out.') },
              { text: q('Một pin khô 1,5 V gắn nối tiếp trên trục quay', 'A 1.5 V dry cell mounted on the shaft'), feedback: q('Máy phát điện tự tạo dòng điện nhờ cảm ứng điện từ, không cần pin.', 'A generator produces current via induction without a battery.') },
              { text: q('Màn chắn bằng nhựa màu đen chắn quanh nam châm', 'A black plastic screen around the magnet'), feedback: q('Nhựa không dẫn điện và không tham gia lấy điện ra mạch ngoài.', 'Plastic does not conduct electricity.') }
            ],
            explain: q('Hai vành khuyên đồng nối với hai chổi quét dẫn dòng xoay chiều từ khung dây quay ra mạch ngoài.', 'Two copper slip rings contacting two brushes carry AC from the spinning coil to the outer circuit.')
          },
          {
            id: 'p9ia-p5',
            type: 'mcq',
            kind: 'connect',
            figure: {
              svg: figConnectPower(),
              alt: q('Sơ đồ nối Máy phát điện AC (cảm ứng điện từ) cung cấp điện năng cho thiết bị gia đình (Bài 13).', 'Diagram linking AC generator (induction) supplying energy to home appliances (Lesson 13).')
            },
            prompt: q('Máy sấy tóc cắm vào ổ điện xoay chiều thổi ra luồng khí nóng. Điện năng (Bài 13) đã chuyển hoá thành những dạng năng lượng nào và thể hiện tác dụng gì?', 'A hair dryer on AC blows hot air. Into which energies (Lesson 13) does electrical energy convert, and which AC effect heats the air?'),
            options: [
              { text: q('Nhiệt năng và cơ năng; khí nóng do tác dụng nhiệt', 'Thermal and mechanical energy; hot air from thermal effect'), correct: true, feedback: q('Chính xác! Dây đốt nóng thể hiện tác dụng nhiệt, còn quạt thổi khí chuyển điện năng thành cơ năng.', 'Correct! The heater shows the thermal effect while the fan converts energy into motion.') },
              { text: q('Chỉ chuyển thành quang năng nhờ tác dụng phát sáng', 'Only into light energy via the light effect'), feedback: q('Máy sấy tóc không dùng để chiếu sáng mà để thổi gió nóng.', 'A hair dryer blows hot air rather than lighting a room.') },
              { text: q('Chỉ chuyển thành hoá năng nhờ tác dụng sinh lí', 'Only into chemical energy via physiological effect'), feedback: q('Máy sấy tóc không dùng tác dụng sinh lí hay phản ứng hoá học.', 'Hair dryers do not rely on chemical or physiological effects.') },
              { text: q('Không có sự chuyển hoá năng lượng nào xảy ra', 'No energy conversion takes place at all'), feedback: q('Mọi thiết bị điện đang hoạt động đều chuyển hoá điện năng thành dạng năng lượng khác.', 'Every running appliance converts electrical energy into other forms.') }
            ],
            explain: q('Máy sấy tóc chuyển điện năng thành nhiệt năng (tác dụng nhiệt) và cơ năng (quay cánh quạt).', 'A hair dryer converts electrical energy into thermal energy (thermal effect) and mechanical energy.')
          },
          {
            id: 'p9ia-p6',
            type: 'mcq',
            kind: 'explain',
            prompt: q('Nhóm thiết bị nào sau đây ứng dụng chủ yếu tác dụng từ của dòng điện xoay chiều?', 'Which group of devices mainly applies the magnetic effect of alternating current?'),
            options: [
              { text: q('Nam châm điện, rơ le điện từ, động cơ điện', 'Electromagnets, relays, electric motors'), correct: true, feedback: q('Đúng chuẩn! Ngoài ra còn có máy chụp cộng hưởng từ (MRI) và tàu đệm từ.', 'Spot on! MRI scanners and maglev trains also use the magnetic effect.') },
              { text: q('Ấm đun nước, bình nước nóng, bàn là điện', 'Electric kettles, water heaters, irons'), feedback: q('Nhóm này ứng dụng chủ yếu tác dụng nhiệt của dòng điện xoay chiều.', 'These devices mainly apply the thermal effect.') },
              { text: q('Đèn sợi đốt và đèn huỳnh quang chiếu sáng', 'Incandescent bulbs and fluorescent tubes'), feedback: q('Các loại đèn này ứng dụng chủ yếu tác dụng phát sáng.', 'These lamps mainly apply the light effect.') },
              { text: q('Máy khử rung tim và máy xung điện giảm đau cơ', 'Defibrillators and muscle-pulse therapy units'), feedback: q('Các thiết bị y tế này ứng dụng tác dụng sinh lí của dòng điện.', 'Those medical devices apply the physiological effect.') }
            ],
            explain: q('Tác dụng từ của dòng xoay chiều được ứng dụng trong nam châm điện, rơ le điện từ, động cơ điện, máy chụp MRI, tàu đệm từ.', 'AC magnetic effect powers electromagnets, relays, motors, MRI machines, and maglev trains.')
          }
        ]
      },
      apply: {
        intro: q('Vận dụng kiến thức cảm ứng điện từ và các tác dụng dòng xoay chiều vào y học và an toàn điện.', 'Apply induction and AC effects to medicine and electrical safety.'),
        questions: [
          {
            id: 'p9ia-a1',
            type: 'mcq',
            kind: 'real-world',
            prompt: q('Trong y học, máy khử rung tim phát ra xung điện ngắn giúp khôi phục nhịp đập bình thường của tim. Thiết bị này ứng dụng tác dụng nào của dòng điện?', 'In medicine, a defibrillator sends short electric pulses to restore normal heartbeat. Which effect does it use?'),
            options: [
              { text: q('Tác dụng sinh lí', 'Physiological effect'), correct: true, feedback: q('Chính xác! Khi kiểm soát đúng cường độ và dạng xung ngắn, tác dụng sinh lí cứu sống người bệnh.', 'Correct! Carefully controlled pulses use the physiological effect to save lives.') },
              { text: q('Tác dụng phát sáng chiếu rõ quả tim', 'Light effect illuminating the heart'), feedback: q('Máy khử rung tim không dùng ánh sáng để chỉnh nhịp tim.', 'A defibrillator does not use light to reset heartbeat.') },
              { text: q('Tác dụng nhiệt làm nóng ấm lồng ngực', 'Thermal effect warming the chest'), feedback: q('Mục tiêu là kích thích hoặc khử rối loạn nhịp cơ tim, không phải sưởi ấm.', 'Its goal is resetting heart rhythm, not heating the chest.') },
              { text: q('Tác dụng từ hút các mạch máu lại gần nhau', 'Magnetic effect pulling blood vessels'), feedback: q('Máu không bị hút bởi nam châm điện; máy dùng xung điện tác động lên cơ tim.', 'It uses electrical pulses on heart muscle, not magnetic attraction.') }
            ],
            explain: q('Máy khử rung tim và máy xung điện trị liệu ứng dụng tác dụng sinh lí có kiểm soát của dòng điện.', 'Defibrillators and pulse therapy apply controlled physiological effects of electric current.')
          },
          {
            id: 'p9ia-a2',
            type: 'mcq',
            kind: 'real-world',
            prompt: q('Khi đi ngang qua trạm biến thế điện cao áp có biển cảnh báo nguy hiểm, hành vi nào sau đây là an toàn?', 'When walking past a high-voltage power substation with warning signs, which behavior is safe?'),
            options: [
              { text: q('Tránh xa hàng rào, không thả diều hay trèo gần', 'Stay well clear; never fly kites or climb nearby'), correct: true, feedback: q('Rất đúng! Dòng điện xoay chiều điện áp cao cực kì nguy hiểm tới tính mạng, phải giữ khoảng cách an toàn.', 'Right! High-voltage AC is life-threatening; always keep a safe distance.') },
              { text: q('Đứng tựa lưng vào hàng rào trạm biến thế để nghỉ chân', 'Lean against the substation fence to rest'), feedback: q('Không bao giờ lại gần hay chạm vào hàng rào trạm biến thế.', 'Never approach or touch a substation fence.') },
              { text: q('Thả diều ngay cạnh đường dây điện cho thoáng gió', 'Fly a kite right next to power lines'), feedback: q('Dây diều vướng dây điện có thể dẫn điện giật gây tai nạn nghiêm trọng.', 'Kite strings tangled in power lines can cause fatal electric shock.') },
              { text: q('Dùng gậy gỗ tươi chọc thử vào dây dẫn bị võng thấp', 'Poke a low-hanging wire with a wet wooden stick'), feedback: q('Gỗ tươi ẩm vẫn dẫn điện ở điện áp cao; phải tránh xa và báo người lớn.', 'Green wet wood conducts at high voltage; stay back and alert adults.') }
            ],
            explain: q('Dòng điện xoay chiều có thể gây nguy hiểm tính mạng nên tuyệt đối không lại gần trạm biến thế hay đường dây cao áp.', 'AC can be fatal; never approach substations or high-voltage lines.')
          },
          {
            id: 'p9ia-a3',
            type: 'mcq',
            kind: 'real-world',
            prompt: q('Đinamô xe đạp có một nam châm quay gần cuộn dây dẫn kín khi bánh xe lăn. Vì sao xe dừng lại thì đèn đinamô tắt ngay?', 'A bicycle dynamo spins a magnet near a closed coil as the wheel rolls. Why does the headlight turn off when the bike stops?'),
            options: [
              { text: q('Nam châm ngừng quay nên đường sức từ không còn biến thiên', 'Magnet stops spinning, so field lines stop changing'), correct: true, feedback: q('Chuẩn xác! Không còn sự biến thiên số đường sức từ qua cuộn dây thì dòng điện cảm ứng biến mất.', 'Spot on! Without changing magnetic field lines through the coil, induced current stops.') },
              { text: q('Vì nam châm trong đinamô bị mất hết từ tính khi xe dừng', 'Because the magnet loses all magnetism when stopped'), feedback: q('Nam châm vĩnh cửu vẫn giữ từ tính, chỉ là nó đứng yên nên không sinh dòng cảm ứng.', 'The permanent magnet keeps its magnetism; it just stops moving.') },
              { text: q('Vì bóng đèn xe đạp tự cháy hỏng mỗi lần phanh xe', 'Because the bulb burns out every time you brake'), feedback: q('Khi đạp xe trở lại, đèn lại sáng bình thường.', 'As soon as you pedal again, the light comes right back on.') },
              { text: q('Vì dây đồng trong cuộn dây bị đứt khi bánh xe ngừng quay', 'Because the copper coil breaks when the wheel stops'), feedback: q('Cuộn dây vẫn nguyên vẹn; hết dòng điện chỉ vì đường sức từ không biến thiên.', 'The coil stays intact; current stops only because field lines stop changing.') }
            ],
            explain: q('Khi bánh xe dừng, nam châm đứng yên nên số đường sức từ qua cuộn dây không biến thiên, hết dòng điện cảm ứng.', 'When the wheel stops, the magnet stops moving, field lines stop changing, and induced current ceases.')
          },
          {
            id: 'p9ia-a4',
            type: 'open',
            kind: 'explain',
            prompt: q('Nêu điều kiện xuất hiện dòng điện cảm ứng trong cuộn dây dẫn kín và kể tên 2 cách tạo ra dòng điện xoay chiều.', 'State the condition for induced current in a closed coil and name 2 ways to generate alternating current.'),
            points: [
              q('Điều kiện: số đường sức từ xuyên qua tiết diện cuộn dây dẫn kín biến thiên', 'Condition: magnetic field lines through the closed coil cross-section change'),
              q('Hai cách tạo AC: quay cuộn dây trong từ trường hoặc quay nam châm trước cuộn dây', 'Two ways: spin a coil in a magnetic field or spin a magnet near a coil')
            ],
            model: q(
              'Dòng điện cảm ứng xuất hiện trong cuộn dây dẫn kín khi số đường sức từ xuyên qua tiết diện của nó biến thiên (tăng hoặc giảm). Có 2 cách tạo dòng điện xoay chiều: cho cuộn dây quay trong từ trường của nam châm, hoặc cho nam châm quay trước cuộn dây dẫn kín.',
              'An induced current appears in a closed coil when the number of magnetic field lines through it changes. Two ways to generate AC are spinning a coil inside a magnetic field or spinning a magnet in front of a closed coil.'
            ),
            explain: q('Cảm ứng điện từ đòi hỏi số đường sức từ biến thiên; tăng giảm luân phiên tạo ra dòng điện xoay chiều.', 'Induction requires changing field lines; alternating increases and decreases generate AC.')
          }
        ],
        mission: q(
          'Quan sát 4 thiết bị điện xoay chiều trong nhà (ví dụ ấm đun, đèn học, quạt máy...) và phân loại xem mỗi thiết bị ứng dụng tác dụng nhiệt, phát sáng hay tác dụng từ (không tự tháo thiết bị hay chạm ổ điện).',
          'Observe 4 AC appliances at home (such as a kettle, desk lamp, or fan) and classify whether each uses thermal, light, or magnetic effects (never open appliances or touch outlets).'
        )
      },
      review: {
        cards: [
          { id: 'p9ia-r1', front: q('Điều kiện xuất hiện dòng điện cảm ứng trong cuộn dây dẫn kín?', 'Condition for induced current in a closed coil?'), back: q('Số đường sức từ xuyên qua tiết diện cuộn dây dẫn kín biến thiên (tăng hoặc giảm).', 'The number of magnetic field lines through the closed coil changes (increases or decreases).') },
          { id: 'p9ia-r2', front: q('Dòng điện xoay chiều có đặc điểm gì?', 'What characterizes alternating current (AC)?'), back: q('Có cường độ tăng, giảm tuần tự và chiều luân phiên thay đổi theo thời gian.', 'Its magnitude rises and falls periodically and its direction reverses alternately.') },
          { id: 'p9ia-r3', front: q('Hai cách tạo ra dòng điện xoay chiều?', 'Two ways to generate alternating current?'), back: q('Cho cuộn dây quay trong từ trường hoặc cho nam châm quay trước cuộn dây dẫn kín.', 'Rotate a coil in a magnetic field or rotate a magnet near a closed coil.') },
          { id: 'p9ia-r4', front: q('Dòng điện xoay chiều 50 Hz đổi chiều bao nhiêu lần mỗi giây?', 'How many times per second does 50 Hz AC reverse?'), back: q('100 lần trong 1 giây.', '100 times per second.') },
          { id: 'p9ia-r5', front: q('Kể tên 4 tác dụng của dòng điện xoay chiều?', 'Name the 4 effects of alternating current?'), back: q('Tác dụng nhiệt, tác dụng phát sáng, tác dụng từ và tác dụng sinh lí.', 'Thermal, light, magnetic, and physiological effects.') },
          { id: 'p9ia-r6', front: q('Ứng dụng y học của tác dụng từ và tác dụng sinh lí dòng xoay chiều?', 'Medical uses of AC magnetic and physiological effects?'), back: q('Tác dụng từ: máy chụp cộng hưởng từ (MRI). Tác dụng sinh lí: máy khử rung tim, xung điện trị liệu.', 'Magnetic: MRI scanner. Physiological: defibrillator and pulse therapy.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
