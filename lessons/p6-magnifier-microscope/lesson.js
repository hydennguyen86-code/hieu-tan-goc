(function (root) {
  'use strict';
  var KL = root.KL, T = KL.svg.t;
  function q(vi, en) { return { vi: vi, en: en }; }
  function search(text) { return 'https://www.youtube.com/results?search_query=' + encodeURIComponent(text); }

  function figHook() {
    var inner = [
      '<rect x="14" y="14" width="156" height="184" rx="12" fill="#ecfdf5" stroke="#10b981" stroke-width="2"/>',
      T(92, 40, 'Gân lá, con kiến', 'Leaf veins, ants', { size: 16, weight: 700, fill: '#065f46' }),
      '<circle cx="92" cy="108" r="26" fill="#d1fae5" stroke="#059669" stroke-width="3"/>',
      '<line x1="110" y1="126" x2="132" y2="148" stroke="#059669" stroke-width="6" stroke-linecap="round"/>',
      T(92, 174, 'Phóng 3–20 lần', '3–20x zoom', { size: 15, fill: '#047857' }),

      '<rect x="190" y="14" width="156" height="184" rx="12" fill="#eff6ff" stroke="#2563eb" stroke-width="2"/>',
      T(268, 40, 'Tế bào lá cây', 'Plant cells', { size: 16, weight: 700, fill: '#1e40af' }),
      '<rect x="242" y="84" width="52" height="48" rx="6" fill="#bbf7d0" stroke="#15803d" stroke-width="2"/>',
      '<circle cx="268" cy="108" r="8" fill="#15803d"/>',
      T(268, 174, 'Phóng 40–3 000 lần', '40–3,000x zoom', { size: 15, fill: '#1d4ed8' })
    ];
    return '<svg viewBox="0 0 360 212" xmlns="http://www.w3.org/2000/svg">' + inner.join('') + '</svg>';
  }

  function figMagnifier() {
    var inner = [
      '<rect x="14" y="14" width="332" height="182" rx="12" fill="#f8fafc" stroke="#64748b" stroke-width="2"/>',
      '<ellipse cx="110" cy="96" rx="22" ry="48" fill="#bae6fd" stroke="#0284c7" stroke-width="3"/>',
      T(110, 168, 'Giữa dày, rìa mỏng', 'Thick center, thin edge', { size: 15, weight: 700, fill: '#0369a1' }),
      '<line x1="158" y1="96" x2="212" y2="96" stroke="#0f172a" stroke-width="3"/>',
      '<polygon points="216,96 204,89 204,103" fill="#0f172a"/>',
      '<rect x="226" y="54" width="104" height="84" rx="10" fill="#fef3c7" stroke="#d97706" stroke-width="2"/>',
      T(278, 86, '3 đến 20 lần', '3 to 20 times', { size: 16, weight: 700, fill: '#92400e' }),
      T(278, 118, 'Dịch ra từ từ', 'Move back slowly', { size: 15, fill: '#78350f' })
    ];
    return '<svg viewBox="0 0 360 210" xmlns="http://www.w3.org/2000/svg">' + inner.join('') + '</svg>';
  }

  function figMicroscopeParts() {
    var inner = [
      '<rect x="12" y="12" width="336" height="214" rx="12" fill="#f8fafc" stroke="#3b82f6" stroke-width="2"/>',
      '<rect x="134" y="30" width="22" height="34" rx="4" fill="#1e293b"/>',
      '<rect x="130" y="64" width="30" height="44" rx="4" fill="#64748b"/>',
      '<rect x="136" y="108" width="18" height="20" rx="2" fill="#0284c7"/>',
      '<rect x="116" y="140" width="60" height="10" rx="3" fill="#334155"/>',
      '<path d="M160 80 Q206 96 196 184" fill="none" stroke="#475569" stroke-width="10" stroke-linecap="round"/>',
      '<circle cx="192" cy="144" r="12" fill="#f59e0b" stroke="#92400e" stroke-width="2"/>',
      '<circle cx="192" cy="166" r="7" fill="#38bdf8" stroke="#0369a1" stroke-width="2"/>',
      '<rect x="110" y="186" width="106" height="16" rx="5" fill="#1e293b"/>',
      '<circle cx="145" cy="172" r="9" fill="#fde047" stroke="#ca8a04" stroke-width="2"/>',
      T(62, 46, 'Thị kính', 'Eyepiece', { size: 15, weight: 700, fill: '#0f172a' }),
      T(62, 118, 'Vật kính', 'Objective', { size: 15, weight: 700, fill: '#0369a1' }),
      T(62, 158, 'Bàn kính', 'Stage', { size: 15, weight: 700, fill: '#334155' }),
      T(278, 134, 'Ốc to', 'Coarse knob', { size: 15, weight: 700, fill: '#92400e' }),
      T(278, 174, 'Ốc nhỏ', 'Fine knob', { size: 15, weight: 700, fill: '#0369a1' })
    ];
    return '<svg viewBox="0 0 360 238" xmlns="http://www.w3.org/2000/svg">' + inner.join('') + '</svg>';
  }

  function figCare() {
    var inner = [
      '<rect x="14" y="14" width="332" height="58" rx="10" fill="#ecfdf5" stroke="#16a34a" stroke-width="2"/>',
      T(180, 38, 'Bê bằng 2 tay: cầm thân, đỡ chân đế', 'Carry with 2 hands: arm & base', { size: 16, weight: 700, fill: '#166534' }),
      '<rect x="14" y="84" width="332" height="58" rx="10" fill="#eff6ff" stroke="#2563eb" stroke-width="2"/>',
      T(180, 108, 'Lau kính bằng khăn mềm / giấy chuyên dụng', 'Clean lenses with soft cloth / paper', { size: 16, weight: 700, fill: '#1e40af' }),
      '<rect x="14" y="154" width="332" height="58" rx="10" fill="#fef2f2" stroke="#dc2626" stroke-width="2"/>',
      T(180, 178, 'Không nhìn Mặt Trời qua kính lúp', 'Never look at Sun through magnifier', { size: 16, weight: 700, fill: '#991b1b' })
    ];
    return '<svg viewBox="0 0 360 226" xmlns="http://www.w3.org/2000/svg">' + inner.join('') + '</svg>';
  }

  function figSummaryMap() {
    var inner = [
      '<rect x="86" y="12" width="188" height="54" rx="12" fill="#e0e7ff" stroke="#4f46e5" stroke-width="2.5"/>',
      T(180, 34, 'Dụng cụ quan sát vật nhỏ', 'Tools for tiny objects', { size: 16, weight: 700, fill: '#312e81' }),

      '<line x1="130" y1="66" x2="88" y2="112" stroke="#475569" stroke-width="2.5"/>',
      '<line x1="230" y1="66" x2="272" y2="112" stroke="#475569" stroke-width="2.5"/>',

      '<rect x="14" y="114" width="148" height="86" rx="10" fill="#ecfdf5" stroke="#10b981" stroke-width="2"/>',
      T(88, 144, 'Kính lúp', 'Magnifying glass', { size: 16, weight: 700, fill: '#065f46' }),
      T(88, 176, '3–20 lần (vật nhỏ)', '3–20x (small items)', { size: 15, fill: '#047857' }),

      '<rect x="198" y="114" width="148" height="86" rx="10" fill="#eff6ff" stroke="#2563eb" stroke-width="2"/>',
      T(272, 144, 'Kính hiển vi', 'Light microscope', { size: 16, weight: 700, fill: '#1e40af' }),
      T(272, 176, '40–3 000 lần (tế bào)', '40–3,000x (cells)', { size: 15, fill: '#1d4ed8' })
    ];
    return '<svg viewBox="0 0 360 214" xmlns="http://www.w3.org/2000/svg">' + inner.join('') + '</svg>';
  }

  function figKpCard(bg, st, vi, en) {
    return '<svg viewBox="0 0 320 140" xmlns="http://www.w3.org/2000/svg">' +
      '<rect x="12" y="12" width="296" height="116" rx="14" fill="' + bg + '" stroke="' + st + '" stroke-width="2.5"/>' +
      T(160, 62, vi, en, { size: 17, weight: 700, fill: '#0f172a' }) +
      '</svg>';
  }

  function figConnectCells() {
    var inner = [
      '<rect x="14" y="16" width="150" height="162" rx="12" fill="#eff6ff" stroke="#2563eb" stroke-width="2"/>',
      T(89, 46, 'Kính hiển vi', 'Microscope', { size: 16, weight: 700, fill: '#1e40af' }),
      T(89, 108, 'Phóng 40–3 000 lần', '40–3,000x zoom', { size: 15, fill: '#1d4ed8' }),

      '<line x1="168" y1="97" x2="192" y2="97" stroke="#334155" stroke-width="3"/>',
      '<polygon points="195,97 185,91 185,103" fill="#334155"/>',

      '<rect x="196" y="16" width="150" height="162" rx="12" fill="#ecfdf5" stroke="#10b981" stroke-width="2"/>',
      T(271, 46, 'Tế bào sinh vật', 'Living cells', { size: 16, weight: 700, fill: '#065f46' }),
      T(271, 108, 'Không thấy bằng mắt', 'Invisible to bare eye', { size: 15, fill: '#047857' })
    ];
    return '<svg viewBox="0 0 360 194" xmlns="http://www.w3.org/2000/svg">' + inner.join('') + '</svg>';
  }

  KL.registerLesson({
    id: 'p6-magnifier-microscope',
    version: 1,
    minutes: 25,
    summary: q(
      'Khi nào dùng kính lúp, khi nào cần kính hiển vi quang học và chỉnh ốc thế nào để không vỡ tiêu bản?',
      'When do we use a magnifier versus a light microscope, and how do we focus safely?'
    ),
    terms: [
      { vi: 'kính lúp', en: 'magnifying glass' },
      { vi: 'kính hiển vi quang học', en: 'light microscope' },
      { vi: 'thị kính', en: 'eyepiece' },
      { vi: 'vật kính', en: 'objective lens' },
      { vi: 'ốc to, ốc nhỏ', en: 'coarse and fine focus knobs' }
    ],
    videos: [
      { kind: 'video', lang: 'vi', source: 'VietJack Tiểu học & THCS', verified: '2026-12-17', title: { vi: 'Sử dụng kính lúp', en: 'Using a magnifier' }, url: 'https://www.youtube.com/watch?v=BZKW9z2pwJk' },
      { kind: 'video', lang: 'vi', source: 'Học trực tuyến OLM', verified: '2026-12-17', title: { vi: 'Sử dụng kính hiển vi quang học', en: 'Using a light microscope' }, url: 'https://www.youtube.com/watch?v=0SFBvX6Rlpo' },
      { kind: 'video', lang: 'vi', source: 'VietJack Tiểu học & THCS', verified: '2026-12-17', title: { vi: 'Các bước dùng kính hiển vi', en: 'Microscope steps' }, url: 'https://www.youtube.com/watch?v=RdG243UGCec' },
      { kind: 'search', lang: 'en', source: 'YouTube', title: q('Cách dùng kính hiển vi (tiếng Anh)', 'How to use a light microscope (English)'), url: search('how to use a light microscope steps for middle school') },
      { kind: 'search', lang: 'en', source: 'YouTube', title: q('So sánh kính lúp và kính hiển vi (tiếng Anh)', 'Magnifier vs light microscope (English)'), url: search('magnifying glass vs compound light microscope') }
    ],
    steps: {
      hook: {
        scenario: q(
          'Con muốn quan sát gân của một chiếc lá rồi sau đó quan sát các tế bào bên trong chiếc lá đó.',
          'You want to view the veins of a leaf and then observe the tiny cells inside it.'
        ),
        figure: {
          svg: figHook(),
          alt: q('Bên trái kính lúp phóng 3–20 lần xem gân lá; bên phải kính hiển vi phóng 40–3 000 lần xem tế bào.', 'Left: magnifier zooming 3–20x for leaf veins; right: microscope zooming 40–3,000x for cells.')
        },
        prompt: q('Một chiếc kính lúp cầm tay có giúp con xem rõ cả gân lá lẫn tế bào lá không?', 'Can one handheld magnifier clearly show both leaf veins and leaf cells?'),
        options: [
          { text: q('Chỉ xem được gân lá; muốn xem tế bào phải dùng kính hiển vi quang học', 'Only leaf veins; cells require a light microscope') },
          { text: q('Được cả hai nếu đưa kính lúp thật xa chiếc lá', 'Yes for both if you hold the magnifier far away') },
          { text: q('Cả gân lá lẫn tế bào đều phải dùng kính hiển vi', 'Both leaf veins and cells require a microscope') }
        ],
        answer: 0,
        reveal: q(
          'Đúng rồi! Kính lúp chỉ phóng to khoảng 3–20 lần nên xem rất rõ gân lá, còn tế bào nhỏ hơn nhiều nên phải dùng kính hiển vi quang học phóng to 40–3 000 lần.',
          'Right! A magnifier zooms 3–20x (great for leaf veins), while tiny cells need a light microscope zooming 40–3,000x.'
        )
      },
      explore: {
        intro: q(
          'Bấm chọn lần lượt 5 thao tác để xếp đúng trình tự sử dụng kính hiển vi quang học.',
          'Click the 5 actions in order to build the safe sequence for using a light microscope.'
        ),
        widget: 'p6-magnifier-microscope/microscope-steps',
        tasks: [
          { id: 'p6mm-t1', auto: true, text: q('Chọn đủ cả 5 bước và bấm Kiểm tra thứ tự.', 'Select all 5 steps and click Check order.') },
          { id: 'p6mm-t2', auto: true, text: q('Xếp chính xác toàn bộ 5 bước sử dụng kính hiển vi.', 'Get all 5 microscope steps in the exact order.') }
        ]
      },
      why: {
        blocks: [
          {
            type: 'chain',
            title: q('Từ kính lúp đến kính hiển vi', 'From magnifier to microscope'),
            items: [
              {
                svg: figMagnifier(),
                alt: q('Kính lúp giữa dày rìa mỏng, phóng to 3 đến 20 lần, dịch ra xa vật từ từ.', 'Magnifier thicker at center than edge, zooms 3–20x, move back slowly.'),
                text: q('Kính lúp có phần rìa mỏng hơn phần giữa, phóng to 3–20 lần. Đặt sát vật rồi dịch ra xa từ từ.', 'A magnifier is thicker at the center, zooms 3–20x. Hold near object then move back slowly.')
              },
              {
                svg: figMicroscopeParts(),
                alt: q('Sơ đồ các bộ phận kính hiển vi: thị kính, vật kính, bàn kính, ốc to, ốc nhỏ.', 'Diagram of microscope parts: eyepiece, objective, stage, coarse knob, fine knob.'),
                text: q('Kính hiển vi phóng to 40–3 000 lần; gồm thị kính, vật kính, bàn kính, đèn, ốc to và ốc nhỏ.', 'A microscope zooms 40–3,000x; main parts are eyepiece, objectives, stage, lamp, coarse and fine knobs.')
              },
              {
                svg: figCare(),
                alt: q('Ba quy tắc bảo quản: bê 2 tay, lau khăn mềm hoặc giấy chuyên dụng, không nhìn Mặt Trời qua kính lúp.', 'Three care rules: carry with 2 hands, use soft cloth or lens paper, never look at the Sun.'),
                text: q('Bê kính hiển vi bằng 2 tay, để mặt phẳng, lau bằng giấy chuyên dụng và giữ tay khô sạch.', 'Carry microscope with 2 hands, keep flat, clean with lens paper using dry hands.')
              }
            ]
          },
          {
            type: 'text',
            text: q(
              'Khi dùng kính hiển vi, mắt nhìn thị kính chỉ vặn ốc to nâng vật kính lên từ từ tới khi thấy mẫu, sau đó vặn ốc nhỏ thật chậm cho rõ nét để tránh làm vỡ tiêu bản.',
              'While looking in the eyepiece, only raise the objective slowly with the coarse knob until the sample appears, then turn the fine knob slowly so the slide never breaks.'
            )
          },
          {
            type: 'callout',
            kind: 'warning',
            text: q(
              'Tuyệt đối không nhìn Mặt Trời qua kính lúp để tránh tổn thương mắt. Không để tay ướt hay bẩn chạm vào kính hiển vi.',
              'Never look at the Sun through a magnifying glass to avoid eye injury. Never touch a microscope with wet or dirty hands.'
            )
          },
          {
            type: 'check',
            question: {
              id: 'p6mm-c1',
              type: 'mcq',
              prompt: q('Để dùng kính lúp cầm tay quan sát một con bọ nhỏ rõ nét, thao tác nào đúng?', 'To view a tiny beetle clearly with a handheld magnifier, which action is right?'),
              options: [
                { text: q('Đặt gần vật rồi dịch ra xa từ từ', 'Hold near object, pull back slowly'), correct: true, feedback: q('Chính xác! Dịch từ từ ra xa cho đến khi thấy ảnh vật rõ nét thì dừng lại.', 'Correct! Move it back slowly until the image becomes sharp.') },
                { text: q('Đặt kính sát mắt rồi cúi đầu sát con bọ', 'Press lens to your eye and lean toward the beetle'), feedback: q('Cần đặt kính gần sát vật mẫu trước rồi dịch kính ra xa dần.', 'Start with the lens close to the object, then pull slowly away.') },
                { text: q('Đưa kính ra thật xa vật để phóng to hết cỡ', 'Hold the lens very far from the object'), feedback: q('Đưa kính ra quá xa sẽ khiến ảnh bị mờ đi.', 'Holding it too far makes the image blurry.') },
                { text: q('Giữ mặt kính chạm dính vào con bọ không dịch chuyển', 'Keep the lens touching the beetle without moving'), feedback: q('Cần dịch kính ra xa từ từ mới thấy ảnh phóng to rõ nét.', 'You must move the lens back slowly to see a clear magnified image.') }
              ],
              explain: q('Đặt kính lúp gần sát vật, mắt nhìn vào mặt kính rồi dịch kính ra xa từ từ đến khi rõ nét.', 'Place the magnifier near the object, look through it, and move back slowly until sharp.')
            }
          }
        ]
      },
      summary: {
        figure: {
          svg: figSummaryMap(),
          alt: q('Sơ đồ so sánh kính lúp (3–20 lần) và kính hiển vi quang học (40–3 000 lần).', 'Diagram comparing magnifying glass (3–20x) and light microscope (40–3,000x).'),
          caption: q('Chọn đúng dụng cụ theo kích thước vật.', 'Choose the right tool for the object size.')
        },
        keyPoints: [
          {
            svg: figKpCard('#ecfdf5', '#10b981', 'Phóng to 3–20 lần', 'Magnifies 3–20x'),
            alt: q('Kính lúp phóng to 3 đến 20 lần.', 'Magnifier zooms 3 to 20x.'),
            text: q('Kính lúp phóng to 3–20 lần, xem gân lá, côn trùng.', 'Magnifier zooms 3–20x for leaf veins and insects.')
          },
          {
            svg: figKpCard('#eff6ff', '#2563eb', 'Phóng to 40–3 000 lần', 'Magnifies 40–3,000x'),
            alt: q('Kính hiển vi phóng to 40 đến 3 000 lần.', 'Microscope zooms 40 to 3,000x.'),
            text: q('Kính hiển vi phóng to 40–3 000 lần, xem tế bào.', 'Light microscope zooms 40–3,000x to view cells.')
          },
          {
            svg: figKpCard('#fef3c7', '#d97706', 'Ốc to tìm, ốc nhỏ nét', 'Coarse finds, fine sharpens'),
            alt: q('Ốc to tìm mẫu, ốc nhỏ lấy nét.', 'Coarse knob finds sample, fine knob sharpens.'),
            text: q('Ốc to tìm mẫu, ốc nhỏ chỉnh ảnh thật rõ nét.', 'Coarse knob finds sample; fine knob sharpens focus.')
          },
          {
            svg: figKpCard('#fef2f2', '#dc2626', 'Bảo quản kính sạch', 'Keep lenses clean'),
            alt: q('Bảo quản kính lúp và kính hiển vi.', 'Care for magnifiers and microscopes.'),
            text: q('Bê 2 tay, lau giấy chuyên dụng, cấm soi Mặt Trời.', 'Carry with 2 hands, lens paper, never view Sun.')
          }
        ],
        links: [
          {
            lesson: 'p6-intro-safety',
            note: q(
              'Áp dụng quy tắc an toàn điện và thuỷ tinh từ bài Mở đầu khi thao tác với đèn và tiêu bản kính hiển vi.',
              'Apply electrical and glass safety rules from the Intro lesson when using microscope lamps and slides.'
            )
          },
          {
            lesson: 'b6-cells',
            note: q(
              'Kính hiển vi quang học là công cụ chính giúp con quan sát tế bào thực vật và động vật.',
              'The light microscope is your main tool for observing plant and animal cells.'
            )
          }
        ]
      },
      practice: {
        questions: [
          {
            id: 'p6mm-p1',
            type: 'mcq',
            kind: 'explain',
            prompt: q('Bộ phận nào của kính hiển vi quang học dùng để đặt tiêu bản và giữ cố định bằng kẹp?', 'Which part of a light microscope holds the slide in place with clips?'),
            options: [
              { text: q('Bàn kính', 'Stage'), correct: true, feedback: q('Chuẩn xác! Bàn kính là nơi đặt tiêu bản và có kẹp giữ cố định.', 'Spot on! The stage holds the slide with clips.') },
              { text: q('Thị kính', 'Eyepiece'), feedback: q('Thị kính là nơi đặt mắt vào để quan sát ở đầu trên.', 'The eyepiece is at the top where you place your eye.') },
              { text: q('Đĩa quay', 'Nosepiece'), feedback: q('Đĩa quay gắn các vật kính để xoay chọn độ phóng đại.', 'The nosepiece holds the objective lenses.') },
              { text: q('Chân kính', 'Base'), feedback: q('Chân kính ở dưới cùng làm giá đỡ vững cho kính.', 'The base sits at the bottom to support the microscope.') }
            ],
            explain: q('Bàn kính là nơi đặt và kẹp giữ tiêu bản cần quan sát.', 'The stage holds and clips the specimen slide.')
          },
          {
            id: 'p6mm-p2',
            type: 'mcq',
            kind: 'find-error',
            prompt: q(
              'Lan nhìn vào thị kính ở vật kính 40x rồi vặn nhanh ốc to để hạ vật kính xuống sát tiêu bản. Lỗi sai ở đâu?',
              'Lan looks in the eyepiece at 40x and turns the coarse knob fast to lower the lens. What is wrong?'
            ),
            options: [
              { text: q('Dễ vỡ tiêu bản; nhìn thị kính chỉ nâng lên', 'Crushes slide; only raise while viewing'), correct: true, feedback: q('Đúng! Hạ vật kính phải nhìn bên ngoài; khi nhìn thị kính chỉ nâng lên rồi chỉnh ốc nhỏ.', 'Right! Watch from the side when lowering; while viewing, only raise and use fine focus.') },
              { text: q('Không được bật đèn khi đang dùng vật kính 40x', 'The lamp must stay off at 40x'), feedback: q('Vật kính lớn càng cần ánh sáng đèn đầy đủ.', 'Higher magnification needs proper lamp light.') },
              { text: q('Phải tháo kẹp giữ tiêu bản ra trước khi vặn ốc', 'Remove slide clips before focusing'), feedback: q('Kẹp giữ giúp tiêu bản không trượt lệch khi soi.', 'Clips keep the slide steady during viewing.') },
              { text: q('Vật kính 40x không dùng được trên kính hiển vi quang học', '40x objectives are not made for light microscopes'), feedback: q('Kính hiển vi quang học thường có vật kính 10x, 40x, 100x.', 'Light microscopes commonly have 10x, 40x, and 100x objectives.') }
            ],
            explain: q('Luôn nhìn bên ngoài khi hạ vật kính; khi nhìn thị kính chỉ nâng lên từ từ rồi chỉnh ốc nhỏ.', 'Always watch from the side while lowering; only raise upward when looking in the eyepiece.')
          },
          {
            id: 'p6mm-p3',
            type: 'mcq',
            kind: 'what-if',
            prompt: q('Nếu đã thấy mờ mờ hình mẫu vật qua thị kính, cần vặn ốc nào để ảnh thật sắc nét?', 'Once you see a blurry outline of the sample, which knob sharpens the image?'),
            options: [
              { text: q('Vặn ốc nhỏ thật chậm đến khi ảnh rõ nét', 'Turn the fine focus knob slowly until sharp'), correct: true, feedback: q('Tuyệt vời! Ốc nhỏ dịch chuyển rất tinh giúp lấy nét chuẩn xác.', 'Great! The fine knob moves in tiny steps for sharp focus.') },
              { text: q('Vặn ốc to thật nhanh xuống dưới', 'Turn the coarse knob fast downward'), feedback: q('Vặn ốc to sẽ làm mất ảnh và có thể đụng vỡ tiêu bản.', 'Turning the coarse knob loses the image and risks breaking the slide.') },
              { text: q('Tắt đèn chiếu sáng để ảnh đỡ chói', 'Turn off the lamp completely'), feedback: q('Tắt đèn sẽ không còn ánh sáng đi qua tiêu bản.', 'Without light through the slide, you cannot see the sample.') },
              { text: q('Nhấc tiêu bản lên gần sát vật kính bằng tay', 'Lift the slide closer to the lens by hand'), feedback: q('Tiêu bản phải nằm yên trên bàn kính và được kẹp chặt.', 'Keep the slide clipped flat on the stage.') }
            ],
            explain: q('Sau khi thấy mẫu nhờ ốc to, dùng ốc nhỏ vặn thật chậm để lấy nét sắc.', 'After finding the sample with the coarse knob, use the fine knob slowly to sharpen.')
          },
          {
            id: 'p6mm-p4',
            type: 'mcq',
            kind: 'explain',
            prompt: q('Khi di chuyển kính hiển vi quang học sang bàn khác, cách cầm nào đúng?', 'What is the proper way to carry a light microscope to another table?'),
            options: [
              { text: q('Một tay cầm thân, tay kia đỡ chân đế', 'Grip the arm, support the base'), correct: true, feedback: q('Chính xác! Cầm hai tay giữ kính thăng bằng và không bị rơi.', 'Correct! Two-handed support keeps the microscope steady.') },
              { text: q('Cầm một tay vào thị kính cho nhẹ', 'Carry it with one hand by the eyepiece'), feedback: q('Thị kính có thể tuột rời khiến kính rơi vỡ.', 'The eyepiece can slip out and drop the microscope.') },
              { text: q('Kéo lê chân đế trượt dài trên mặt bàn cho đỡ mỏi', 'Drag the base all the way across the table surface'), feedback: q('Kéo lê gây rung mạnh, dễ lệch hệ thấu kính.', 'Dragging causes vibrations that misalign lenses.') },
              { text: q('Ôm ngang vào đĩa quay vật kính', 'Hold it by the revolving nosepiece'), feedback: q('Đĩa quay là bộ phận tinh xảo, không dùng để xách kính.', 'The nosepiece is delicate and not for carrying.') }
            ],
            explain: q('Di chuyển kính hiển vi bằng 2 tay: một tay cầm thân, một tay đỡ chân đế.', 'Carry a microscope with two hands: one on the arm, one under the base.')
          },
          {
            id: 'p6mm-p5',
            type: 'mcq',
            kind: 'connect',
            figure: {
              svg: figConnectCells(),
              alt: q('Sơ đồ nối kính hiển vi phóng 40–3 000 lần với tế bào sinh vật không thấy bằng mắt thường.', 'Diagram linking 40–3,000x microscope to microscopic living cells.')
            },
            prompt: q('Mẫu vật nào sau đây bắt buộc phải dùng kính hiển vi quang học chứ không thể quan sát rõ bằng kính lúp?', 'Which specimen requires a light microscope and cannot be seen clearly with a magnifier?'),
            options: [
              { text: q('Tế bào thực vật, động vật', 'Plant and animal cells'), correct: true, feedback: q('Đúng rồi! Tế bào cực kì nhỏ, cần độ phóng đại 40–3 000 lần của kính hiển vi.', 'Right! Cells are microscopic and need a microscope\'s 40–3,000x zoom.') },
              { text: q('Con kiến và con ong', 'Ants and bees'), feedback: q('Côn trùng nhỏ có thể quan sát rõ bằng kính lúp.', 'Small insects can be viewed clearly with a magnifier.') },
              { text: q('Các tép cam, tép bưởi chín mọng', 'Ripe orange and pomelo vesicles'), feedback: q('Tép cam, tép bưởi nhìn rõ bằng mắt thường hoặc kính lúp.', 'Citrus vesicles are visible to the eye or magnifier.') },
              { text: q('Gân của một chiếc lá', 'Veins on a leaf'), feedback: q('Gân lá quan sát rất rõ bằng kính lúp cầm tay.', 'Leaf veins are easily seen with a handheld magnifier.') }
            ],
            explain: q('Tế bào thực vật, động vật quá nhỏ đối với kính lúp nên phải dùng kính hiển vi quang học.', 'Plant and animal cells are too small for a magnifier and require a light microscope.')
          },
          {
            id: 'p6mm-p6',
            type: 'mcq',
            kind: 'explain',
            prompt: q('Cách bảo quản kính lúp nào sau đây là đúng?', 'Which practice is correct for caring for a magnifying glass?'),
            options: [
              { text: q('Lau khăn mềm, nước sạch, tránh vật nhám', 'Soft cloth, clean water, no rough dirt'), correct: true, feedback: q('Chính xác! Làm vậy giữ mặt kính trong suốt và không trầy xước.', 'Correct! This keeps the lens clear and scratch-free.') },
              { text: q('Đặt úp mặt kính xuống bàn gỗ nhám cho khỏi bám bụi', 'Lay the glass face-down on a rough wooden desk'), feedback: q('Đặt chạm vật nhám sẽ làm xước mặt kính ngay.', 'Rough surfaces quickly scratch the glass lens.') },
              { text: q('Chùi kính bằng giấy ráp mỏng cho sạch vết ố', 'Scrub stains off with fine sandpaper'), feedback: q('Giấy ráp làm mờ và hỏng hoàn toàn mặt kính.', 'Sandpaper permanently ruins the lens.') },
              { text: q('Đem ra nắng soi thẳng vào Mặt Trời cho sáng', 'Point it straight at the Sun outdoors'), feedback: q('Nhìn Mặt Trời qua kính lúp gây tổn thương mắt nghiêm trọng.', 'Viewing the Sun through a magnifier harms your eyes.') }
            ],
            explain: q('Lau kính lúp bằng khăn mềm, nước sạch và tránh để chạm vật nhám bẩn.', 'Clean magnifiers with a soft cloth and clean water; avoid rough dirt.')
          }
        ]
      },
      apply: {
        intro: q('Chọn đúng loại kính và cách bảo quản cho các tình huống thực tế.', 'Choose the right optical tool and care steps for real tasks.'),
        questions: [
          {
            id: 'p6mm-a1',
            type: 'mcq',
            kind: 'real-world',
            prompt: q('Bác thợ sửa đồng hồ cần rảnh cả hai tay để cầm nhíp và tua-vít nhỏ. Loại kính lúp nào hợp nhất?', 'A watchmaker needs both hands free for tweezers and tiny screwdrivers. Which magnifier fits best?'),
            options: [
              { text: q('Kính lúp đeo mắt hoặc để bàn có đèn', 'Eyeglass or desk lamp magnifier'), correct: true, feedback: q('Rất thực tế! Hai loại kính này giúp bác thợ rảnh cả hai tay và có đủ ánh sáng.', 'Very practical! Both keep both hands free with good lighting.') },
              { text: q('Kính lúp cầm tay không có giá đỡ', 'Handheld magnifying glass with no stand'), feedback: q('Kính cầm tay chiếm mất một tay nên khó sửa đồng hồ.', 'A handheld lens occupies one hand, making repairs hard.') },
              { text: q('Kính hiển vi quang học phóng to 1 000 lần cho rõ', 'A 1,000x compound light microscope'), feedback: q('Đồng hồ không phải tiêu bản mỏng trong suốt và không cần phóng tới mức tế bào.', 'Watch parts are opaque and do not need cell-level zoom.') },
              { text: q('Không cần kính gì, chỉ cần nheo mắt lại', 'No magnifier needed, just squint'), feedback: q('Bánh răng đồng hồ rất nhỏ, cần kính lúp để tránh mỏi mắt và sai sót.', 'Tiny gears need magnification for accuracy.') }
            ],
            explain: q('Kính lúp đeo mắt hoặc để bàn có đèn giúp rảnh hai tay khi sửa đồng hồ, vi mạch.', 'Headband or desk magnifiers free both hands for watch and circuit repair.')
          },
          {
            id: 'p6mm-a2',
            type: 'mcq',
            kind: 'real-world',
            prompt: q('Sau tiết soi tế bào lá cây, mặt vật kính hơi bám bụi. Con nên xử lí thế nào?', 'After viewing plant cells, the objective lens looks slightly dusty. What should you do?'),
            options: [
              { text: q('Lau nhẹ bằng giấy chuyên dụng, tay khô', 'Gently use lens paper, dry hands'), correct: true, feedback: q('Đúng chuẩn! Giấy chuyên dụng làm sạch bụi mà không làm xước thấu kính.', 'Spot on! Lens paper removes dust without scratching.') },
              { text: q('Dùng vạt áo đang mặc chùi mạnh cho nhanh', 'Rub it hard with your shirt hem'), feedback: q('Vải áo bám bụi cát nhỏ dễ làm trầy xước mặt kính.', 'Shirt fabric often traps grit that scratches lenses.') },
              { text: q('Rửa toàn bộ kính hiển vi dưới vòi nước máy cho sạch', 'Rinse the entire microscope under a running water tap'), feedback: q('Nước làm hỏng đèn điện, rỉ sét và mốc thấu kính.', 'Water ruins electrical parts, metal, and lenses.') },
              { text: q('Dùng ngón tay ướt quệt qua mặt vật kính', 'Wipe the lens with a wet finger'), feedback: q('Tay ướt hay bẩn để lại dầu mỡ làm mờ kính.', 'Wet or oily fingers leave smudges that blur the lens.') }
            ],
            explain: q('Luôn lau thị kính và vật kính bằng giấy chuyên dụng với tay khô sạch.', 'Always clean eyepiece and objective lenses with lens paper and dry hands.')
          },
          {
            id: 'p6mm-a3',
            type: 'mcq',
            kind: 'connect',
            prompt: q('Chuẩn bị học bài Tế bào ở Chương V, tại sao cần thành thạo bước hạ vật kính không chạm tiêu bản trước khi nhìn thị kính?', 'Before studying Cells in Chapter V, why master lowering the objective without touching the slide first?'),
            options: [
              { text: q('Bảo vệ lam kính mỏng và tránh hỏng vật kính', 'Protects thin slides and avoids damaging the lens'), correct: true, feedback: q('Chính xác! Sau khi hạ gần sát, con chỉ vặn ốc to nâng lên nên không ép vỡ lam kính.', 'Correct! Once lowered close, you only focus upward so the slide never cracks.') },
              { text: q('Vì đèn chỉ bật được khi vật kính chạm tiêu bản', 'The lamp only turns on when the lens touches'), feedback: q('Đèn bật bằng công tắc riêng và không bao giờ để vật kính chạm tiêu bản.', 'The lamp has its own switch and the lens must never touch the slide.') },
              { text: q('Để tế bào tự di chuyển nhanh hơn trên bàn kính', 'So cells move faster on the stage'), feedback: q('Hạ vật kính là thao tác lấy nét an toàn, không làm đổi tế bào.', 'Lowering prepares safe focus and does not alter cell motion.') },
              { text: q('Để tăng độ phóng đại vượt quá 3 000 lần', 'To boost magnification past 3,000x'), feedback: q('Độ phóng đại do thị kính và vật kính quyết định.', 'Magnification depends on the lenses, not pressing closer.') }
            ],
            explain: q('Hạ vật kính gần sát từ bên ngoài rồi nâng lên khi nhìn thị kính giúp tránh vỡ tiêu bản.', 'Lowering from outside then focusing upward prevents cracked slides.')
          },
          {
            id: 'p6mm-a4',
            type: 'open',
            kind: 'explain',
            prompt: q('So sánh kính lúp và kính hiển vi quang học về độ phóng đại và loại vật quan sát.', 'Compare a magnifying glass and a light microscope in magnification and what they observe.'),
            points: [
              q('Kính lúp phóng to 3–20 lần, xem gân lá, côn trùng, chữ nhỏ', 'Magnifier zooms 3–20x for leaf veins, insects, fine print'),
              q('Kính hiển vi phóng to 40–3 000 lần, xem vật siêu nhỏ như tế bào', 'Microscope zooms 40–3,000x for microscopic specimens like cells')
            ],
            model: q(
              'Kính lúp phóng to khoảng 3 đến 20 lần, dùng quan sát vật nhỏ như gân lá, côn trùng, chữ nhỏ. Kính hiển vi quang học phóng to khoảng 40 đến 3 000 lần, dùng quan sát vật rất nhỏ mà mắt thường và kính lúp không thấy như tế bào.',
              'A magnifying glass magnifies 3 to 20 times for small objects like leaf veins, insects, and tiny print. A light microscope magnifies 40 to 3,000 times for microscopic things like cells.'
            ),
            explain: q('Chọn kính lúp hay kính hiển vi phụ thuộc vào kích thước vật cần quan sát.', 'Choosing a magnifier or microscope depends on how small the specimen is.')
          }
        ],
        mission: q(
          'Nếu ở nhà có kính lúp cầm tay, con thử đặt kính gần sát một chiếc lá rồi dịch ra xa từ từ để quan sát gân lá (nhớ tuyệt đối không soi Mặt Trời).',
          'If you have a handheld magnifier at home, hold it close to a leaf and pull back slowly to inspect leaf veins (never look at the Sun).'
        )
      },
      review: {
        cards: [
          { id: 'p6mm-r1', front: q('Độ phóng đại của kính lúp thông dụng?', 'Magnification range of common magnifying glasses?'), back: q('Khoảng từ 3 đến 20 lần.', 'About 3 to 20 times.') },
          { id: 'p6mm-r2', front: q('Độ phóng đại của kính hiển vi quang học?', 'Magnification range of a light microscope?'), back: q('Khoảng từ 40 đến 3 000 lần.', 'About 40 to 3,000 times.') },
          { id: 'p6mm-r3', front: q('Cách dùng kính lúp cầm tay?', 'How to use a handheld magnifier?'), back: q('Đặt kính gần sát vật, mắt nhìn vào mặt kính rồi dịch kính ra xa từ từ đến khi rõ nét.', 'Hold near the object, look through the lens, and slowly move it away until sharp.') },
          { id: 'p6mm-r4', front: q('Ốc to và ốc nhỏ trên kính hiển vi khác nhau thế nào?', 'How do coarse and fine knobs differ?'), back: q('Ốc to đưa vật kính lên xuống tìm mẫu; ốc nhỏ vặn thật chậm để ảnh sắc nét.', 'Coarse knob moves the lens to find the sample; fine knob sharpens the image slowly.') },
          { id: 'p6mm-r5', front: q('Cảnh báo an toàn quan trọng nhất khi dùng kính lúp ngoài trời?', 'Key outdoor safety rule for magnifying glasses?'), back: q('Không nhìn Mặt Trời qua kính lúp để tránh bị tổn thương mắt.', 'Never look at the Sun through a magnifying glass to avoid eye injury.') },
          { id: 'p6mm-r6', front: q('Cách di chuyển và lau kính hiển vi quang học?', 'How to carry and clean a light microscope?'), back: q('Một tay cầm thân, tay kia đỡ chân đế; lau thị kính và vật kính bằng giấy chuyên dụng.', 'Hold arm with one hand, support base with the other; clean lenses with lens paper.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
