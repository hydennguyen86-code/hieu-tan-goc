/* b7-metabolism · Khái quát về trao đổi chất và chuyển hoá năng lượng (KHTN 7 Bài 21, k7 100–101)
 * Không có tiền đề. Liên hệ: b7-photosynthesis, b7-respiration.
 */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg;

  function q(vi, en) { return { vi: vi, en: en }; }
  function search(text) { return 'https://www.youtube.com/results?search_query=' + encodeURIComponent(text); }
  function pic(inner, h) { return S.card(inner, h || 230); }

  var INK = '#1e293b', MUTED = '#64748b', GREEN = '#15803d', LEAF = '#4ade80', BLUE = '#2563eb',
    AMBER = '#f59e0b', ORANGE = '#ea580c', RED = '#dc2626', TEAL = '#0d9488';

  function T(x, y, vi, en, o) { return S.t(x, y, vi, en, Object.assign({ size: 20, weight: 700, fill: INK }, o || {})); }
  function box(x, y, w, h, fill, stroke, rx) {
    return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="' + (rx || 12) + '" fill="' + fill + '" stroke="' + stroke + '" stroke-width="2.5"/>';
  }
  function arr(x1, y1, x2, y2, c, w) { return S.arrow(x1, y1, x2, y2, c || MUTED, w || 4); }

  /* 1. Hook: running child warms up, sweats, breathes faster, gets thirsty */
  var figHook = pic(
    '<circle cx="110" cy="68" r="22" fill="#fde68a" stroke="#b45309" stroke-width="2.5"/>' +
    '<path d="M110,90 L102,140 L78,176 M102,140 L132,174 M108,104 L138,118 M108,104 L80,122" fill="none" stroke="' + BLUE + '" stroke-width="6" stroke-linecap="round"/>' +
    '<circle cx="136" cy="60" r="4" fill="#38bdf8"/><circle cx="144" cy="72" r="4" fill="#38bdf8"/>' +
    T(272, 62, 'Thở nhanh hơn', 'Breathing faster', { size: 19, weight: 800, fill: BLUE }) +
    T(272, 114, 'Ra nhiều mồ hôi', 'More sweat', { size: 19, weight: 800, fill: TEAL }) +
    T(272, 166, 'Nóng lên, khát nước', 'Warmer and thirsty', { size: 19, weight: 800, fill: ORANGE }), 210);

  /* 2. Human exchange in/out */
  var figHuman = pic(
    box(16, 36, 126, 148, '#ecfdf5', GREEN, 12) +
    T(79, 68, 'Lấy vào', 'Take in', { size: 20, weight: 800, fill: GREEN }) +
    T(79, 102, 'Thức ăn', 'Food', { size: 18 }) +
    T(79, 134, 'Nước, O₂', 'Water, O₂', { size: 18 }) +
    arr(144, 110, 174, 110, GREEN, 4) +
    '<circle cx="200" cy="84" r="18" fill="#fde68a" stroke="#b45309" stroke-width="2.5"/>' +
    '<rect x="182" y="106" width="36" height="52" rx="10" fill="#60a5fa" stroke="' + BLUE + '" stroke-width="2"/>' +
    arr(226, 110, 256, 110, ORANGE, 4) +
    box(258, 36, 126, 148, '#fff7ed', ORANGE, 12) +
    T(321, 68, 'Thải ra', 'Give out', { size: 20, weight: 800, fill: ORANGE }) +
    T(321, 102, 'CO₂, mồ hôi', 'CO₂, sweat', { size: 18 }) +
    T(321, 134, 'Nước tiểu, phân', 'Urine, faeces', { size: 18 }), 210);

  /* 3. Plant exchange in/out */
  var figPlant = pic(
    box(16, 36, 126, 148, '#ecfdf5', GREEN, 12) +
    T(79, 68, 'Cây lấy vào', 'Plant takes in', { size: 19, weight: 800, fill: GREEN }) +
    T(79, 102, 'Ánh sáng', 'Light', { size: 18 }) +
    T(79, 134, 'Nước, CO₂, khoáng', 'Water, CO₂, salts', { size: 18 }) +
    arr(144, 110, 174, 110, GREEN, 4) +
    '<line x1="200" y1="158" x2="200" y2="86" stroke="' + GREEN + '" stroke-width="5" stroke-linecap="round"/>' +
    '<ellipse cx="182" cy="112" rx="18" ry="9" transform="rotate(-25 182 112)" fill="' + LEAF + '" stroke="' + GREEN + '" stroke-width="2"/>' +
    '<ellipse cx="218" cy="100" rx="18" ry="9" transform="rotate(25 218 100)" fill="' + LEAF + '" stroke="' + GREEN + '" stroke-width="2"/>' +
    arr(226, 110, 256, 110, ORANGE, 4) +
    box(258, 36, 126, 148, '#fff7ed', ORANGE, 12) +
    T(321, 68, 'Cây thải ra', 'Plant gives out', { size: 19, weight: 800, fill: ORANGE }) +
    T(321, 106, 'Oxygen (O₂)', 'Oxygen (O₂)', { size: 18 }) +
    T(321, 140, 'Hơi nước', 'Water vapour', { size: 18 }), 210);

  /* 4. Energy conversion */
  var figEnergy = pic(
    box(18, 56, 104, 88, '#fef3c7', AMBER, 12) +
    T(70, 96, 'Quang năng', 'Light energy', { size: 18, weight: 800, fill: '#b45309' }) +
    T(70, 126, 'Mặt Trời', 'Sunlight', { size: 18 }) +
    arr(124, 100, 148, 100, MUTED, 4) +
    box(150, 56, 100, 88, '#dcfce7', GREEN, 12) +
    T(200, 96, 'Hoá năng', 'Chemical', { size: 18, weight: 800, fill: GREEN }) +
    T(200, 126, 'Thức ăn', 'In food', { size: 18 }) +
    arr(252, 100, 276, 100, MUTED, 4) +
    box(278, 56, 104, 88, '#fee2e2', RED, 12) +
    T(330, 96, 'Cơ, nhiệt', 'Kinetic, heat', { size: 18, weight: 800, fill: RED }) +
    T(330, 126, 'Vận động', 'Movement', { size: 18 }), 196);

  /* 5. Roles: growth & reproduction (potato + chicken from SGK Hình 21.1, 21.2) */
  var figRoles = pic(
    box(20, 32, 170, 152, '#f0fdf4', GREEN, 12) +
    T(105, 62, 'Lớn lên, phát triển', 'Grow and develop', { size: 18, weight: 800, fill: GREEN }) +
    '<circle cx="72" cy="124" r="14" fill="#d6a76c" stroke="#92400e" stroke-width="2"/>' +
    arr(92, 124, 118, 124, GREEN, 3.5) +
    '<line x1="146" y1="146" x2="146" y2="98" stroke="' + GREEN + '" stroke-width="4"/>' +
    '<ellipse cx="132" cy="112" rx="14" ry="7" transform="rotate(-25 132 112)" fill="' + LEAF + '" stroke="' + GREEN + '" stroke-width="2"/>' +
    '<ellipse cx="160" cy="108" rx="14" ry="7" transform="rotate(25 160 108)" fill="' + LEAF + '" stroke="' + GREEN + '" stroke-width="2"/>' +
    box(210, 32, 170, 152, '#eff6ff', BLUE, 12) +
    T(295, 62, 'Cảm ứng, sinh sản', 'Respond, reproduce', { size: 18, weight: 800, fill: BLUE }) +
    '<ellipse cx="256" cy="126" rx="14" ry="18" fill="#fef3c7" stroke="#b45309" stroke-width="2"/>' +
    arr(276, 126, 304, 126, BLUE, 3.5) +
    '<circle cx="336" cy="118" r="16" fill="#fde047" stroke="#ca8a04" stroke-width="2"/>' +
    '<circle cx="348" cy="104" r="9" fill="#fde047" stroke="#ca8a04" stroke-width="2"/>', 210);

  /* 6. Summary map */
  var figSummary = pic(
    box(22, 26, 356, 54, '#ecfdf5', GREEN, 12) +
    T(200, 58, 'Trao đổi chất: lấy chất, biến đổi, thải chất', 'Metabolism: take in, transform, release waste', { size: 18, weight: 800, fill: GREEN }) +
    arr(200, 82, 200, 108, MUTED, 4) +
    box(22, 110, 356, 54, '#fff7ed', ORANGE, 12) +
    T(200, 142, 'Chuyển hoá năng lượng: đổi dạng năng lượng', 'Energy conversion: change energy forms', { size: 18, weight: 800, fill: ORANGE }) +
    arr(200, 166, 200, 192, MUTED, 4) +
    box(22, 194, 356, 54, '#eff6ff', BLUE, 12) +
    T(200, 226, 'Giúp sinh vật tồn tại, lớn lên, cảm ứng, sinh sản', 'Keeps organisms alive, growing, responding, reproducing', { size: 18, weight: 800, fill: BLUE }), 270);

  KL.registerLesson({
    id: 'b7-metabolism',
    version: 1,
    minutes: 30,
    summary: q('Vì sao khi chạy nhanh, người con nóng lên, đổ mồ hôi và thở gấp hơn lúc ngồi yên?',
      'Why do you warm up, sweat and breathe faster when running than when sitting still?'),

    terms: [
      { vi: 'trao đổi chất', en: 'metabolism', note: q('lấy chất từ môi trường, biến đổi và thải chất thải', 'taking substances from the environment, changing them, and releasing waste') },
      { vi: 'chuyển hoá năng lượng', en: 'energy conversion', note: q('biến đổi năng lượng từ dạng này sang dạng khác', 'changing energy from one form to another') },
      { vi: 'quang năng', en: 'light energy', note: q('năng lượng từ ánh sáng Mặt Trời', 'energy from sunlight') },
      { vi: 'hoá năng', en: 'chemical energy', note: q('năng lượng tích trữ trong thức ăn, chất hữu cơ', 'energy stored inside food and organic matter') }
    ],

    videos: [
      { kind: 'search', lang: 'vi', source: 'YouTube', title: q('Khái quát về trao đổi chất và chuyển hoá năng lượng (KHTN 7)', 'Overview of metabolism and energy conversion (Vietnamese)'),
        url: search('KHTN 7 bài 21 khái quát về trao đổi chất và chuyển hoá năng lượng') },
      { kind: 'search', lang: 'en', source: 'YouTube', title: q('Năng lượng trong cơ thể sống', 'Energy in living organisms (English)'),
        url: search('energy conversion in living organisms middle school science') }
    ],

    steps: {
      hook: {
        scenario: q('Sau khi chạy quanh sân trường, con thấy người nóng bừng, trán lấm tấm mồ hôi, tim đập nhanh, thở gấp và rất khát nước.',
          'After running around the schoolyard, you feel hot, sweaty, out of breath and thirsty.'),
        figure: { svg: figHook,
          alt: q('Hình một bạn đang chạy, bên cạnh ghi thở nhanh hơn, ra nhiều mồ hôi, nóng lên và khát nước.',
            'A running student next to three labels: breathing faster, more sweat, warmer and thirsty.') },
        prompt: q('Những thay đổi ấy cho thấy cơ thể đang làm gì mạnh hơn?', 'What do those changes show your body is doing more intensely?'),
        options: [
          { text: q('Chỉ mất nước, không liên quan đến năng lượng', 'Only losing water, unrelated to energy') },
          { text: q('Trao đổi chất và chuyển hoá năng lượng diễn ra mạnh hơn', 'Metabolism and energy conversion are running faster') },
          { text: q('Cơ thể ngừng lấy chất mới để giữ nhiệt', 'The body stops taking in new substances to save heat') }
        ],
        answer: 1,
        reveal: q('Khi chạy, cơ bắp cần nhiều năng lượng nên cơ thể lấy thêm oxygen để phân giải chất dinh dưỡng, đồng thời toả nhiệt, ra mồ hôi và thải nhiều CO₂ hơn.',
          'Running muscles need extra energy, so the body takes in more oxygen to break down nutrients, releasing heat, sweat and more CO₂.')
      },

      explore: {
        intro: q('Con dùng bảng tương tác để xếp chất vào nhóm “Vào” hoặc “Ra” cho người và cây, rồi ghép chuỗi biến đổi năng lượng.',
          'Use the widget to sort substances into “In” or “Out” for a human and a plant, then build the energy chain.'),
        widget: 'b7-metabolism/exchange-lab',
        tasks: [
          { id: 'sort-human', auto: true, text: q('Xếp đúng tất cả các thẻ Vào và Ra cho cơ thể người.', 'Sort all In and Out cards for the human body.') },
          { id: 'sort-plant', auto: true, text: q('Chuyển sang Cây xanh và xếp đúng các thẻ Vào và Ra.', 'Switch to Plant and sort its In and Out cards.') },
          { id: 'chain', auto: true, text: q('Chuyển sang Chuỗi năng lượng và ghép đúng thứ tự một ví dụ.', 'Switch to Energy chain and order one example.') }
        ]
      },

      why: {
        blocks: [
          { type: 'text', text: q('**Trao đổi chất** là quá trình sinh vật lấy chất từ môi trường, biến đổi thành chất cần thiết, tạo năng lượng và trả lại chất thải.',
            '**Metabolism** is how organisms take in substances, turn them into needed materials and energy, and return waste.') },
          { type: 'chain', title: q('Sinh vật luôn trao đổi chất và năng lượng', 'Organisms always exchange matter and energy'), items: [
            { svg: figHuman,
              alt: q('Người lấy vào thức ăn, nước, oxygen và thải ra carbon dioxide, mồ hôi, nước tiểu, phân.',
                'A human takes in food, water and oxygen, and gives out carbon dioxide, sweat, urine and faeces.'),
              text: q('Người lấy thức ăn, nước, oxygen và thải CO₂, mồ hôi, nước tiểu.', 'Humans take in food, water, O₂ and release CO₂, sweat, urine.') },
            { svg: figPlant,
              alt: q('Cây xanh lấy vào ánh sáng, nước, khí CO₂, chất khoáng và thải ra khí oxygen, hơi nước.',
                'A green plant takes in light, water, CO₂ and minerals, and gives out oxygen and water vapour.'),
              text: q('Cây xanh cũng trao đổi chất: hút nước, khoáng, CO₂ và thải O₂, hơi nước.', 'Plants also exchange matter: taking water, minerals, CO₂ and releasing O₂, vapour.') },
            { svg: figEnergy,
              alt: q('Quang năng từ Mặt Trời chuyển thành hoá năng trong thức ăn, rồi thành cơ năng và nhiệt năng khi vận động.',
                'Light energy turns into chemical energy in food, then into kinetic and heat energy during movement.'),
              text: q('**Chuyển hoá năng lượng** là đổi năng lượng từ dạng này sang dạng khác.', '**Energy conversion** changes energy from one form to another.') },
            { svg: figRoles,
              alt: q('Khoai tây nảy mầm lớn lên và gà con lớn thành gà trưởng thành đẻ trứng.',
                'A sprouting potato grows into a plant and a chick grows into an adult hen laying eggs.'),
              text: q('Hai quá trình luôn đi cùng nhau giúp sinh vật tồn tại, lớn lên, sinh sản.', 'Both processes always work together to keep organisms alive, growing and reproducing.') }
          ] },
          { type: 'check', question: { id: 'c-energy', type: 'mcq',
            prompt: q('Khi con chạy bộ, hoá năng từ thức ăn biến đổi chủ yếu thành những dạng năng lượng nào?',
              'When you jog, chemical energy from food changes mainly into which forms of energy?'),
            options: [
              { text: q('Quang năng và điện năng trong cơ thể', 'Light energy and electrical energy inside'),
                feedback: q('Cơ thể người không phát sáng như đèn khi chạy.', 'The human body does not shine light when running.') },
              { text: q('Cơ năng và nhiệt năng', 'Kinetic and heat energy'), correct: true,
                feedback: q('Đúng. Cơ bắp co duỗi tạo cơ năng để chạy và toả nhiệt năng làm người nóng lên.', 'Right. Muscles produce kinetic energy for movement and heat that warms you up.') },
              { text: q('Năng lượng tự biến mất hoàn toàn', 'Energy simply disappears completely'),
                feedback: q('Năng lượng không tự mất đi, nó chỉ chuyển sang dạng khác.', 'Energy does not vanish; it changes from one form to another.') }
            ],
            explain: q('Khi vận động, hoá năng trong thức ăn chuyển thành cơ năng (giúp di chuyển) và nhiệt năng (làm ấm cơ thể).',
              'During movement, chemical energy in food becomes mechanical energy and heat energy.') } },
          { type: 'callout', kind: 'myth', text: q('**“Cây xanh không ăn nên không trao đổi chất.”** Sai. Cây lấy nước, chất khoáng qua rễ và CO₂ qua lá để tự tạo chất hữu cơ, rồi thải O₂ và hơi nước.',
            '"Plants do not eat, so they have no metabolism." Wrong. Plants take in water, minerals and CO₂ to make organic matter, and release O₂ and water vapour.') },
          { type: 'callout', kind: 'model', text: q('Sơ đồ và thẻ phân loại trong bài là mô hình rút gọn các chất chính để con dễ nhìn chiều vào và ra.',
            'The diagrams and sorting cards are simplified models showing the main inputs and outputs.') }
        ]
      },

      summary: {
        figure: { svg: figSummary,
          alt: q('Ba khối nối tiếp: Trao đổi chất và Chuyển hoá năng lượng giúp sinh vật tồn tại, lớn lên, cảm ứng, sinh sản.',
            'Three connected boxes: Metabolism and Energy conversion keep organisms alive, growing, responding and reproducing.') },
        keyPoints: [
          { svg: figHuman, alt: q('Người lấy chất vào và thải chất ra.', 'Humans take substances in and release waste.'),
            text: q('Trao đổi chất giúp cơ thể lấy nguyên liệu và thải chất thải.', 'Metabolism brings in materials and removes waste.') },
          { svg: figEnergy, alt: q('Biến đổi quang năng, hoá năng, cơ năng, nhiệt năng.', 'Light, chemical, kinetic and heat energy.'),
            text: q('Chuyển hoá năng lượng đổi năng lượng từ dạng này sang dạng khác.', 'Energy conversion changes energy from one form to another.') },
          { svg: figRoles, alt: q('Sinh trưởng, phát triển, cảm ứng, sinh sản.', 'Growth, development, responses and reproduction.'),
            text: q('Không có trao đổi chất, sinh vật không thể tồn tại.', 'Without metabolism, no organism can survive.') }
        ],
        links: [
          { lesson: 'b7-photosynthesis', note: q('Ở bài Quang hợp, con sẽ thấy cụ thể cách lá cây chuyển quang năng thành hoá năng.',
            'In Photosynthesis, you will see exactly how leaves turn light energy into chemical energy.') },
          { lesson: 'b7-respiration', note: q('Ở bài Hô hấp tế bào, con sẽ học cách tế bào giải phóng năng lượng từ chất hữu cơ.',
            'In Cellular respiration, you will learn how cells release energy from organic matter.') }
        ]
      },

      practice: {
        questions: [
          { id: 'p-stop', type: 'mcq', kind: 'what-if',
            prompt: q('Điều gì xảy ra nếu quá trình trao đổi chất ở một sinh vật dừng lại hoàn toàn?',
              'What happens if metabolism stops completely in a living organism?'),
            options: [
              { text: q('Sinh vật sẽ ngủ đông chờ khoẻ lại', 'It hibernates until it recovers'),
                feedback: q('Khi ngủ đông, trao đổi chất chỉ chậm lại chứ không dừng hẳn.', 'During hibernation, metabolism slows down; it does not stop completely.') },
              { text: q('Sinh vật sẽ chết', 'The organism will die'), correct: true,
                feedback: q('Đúng. Mọi cơ thể sống đều phải trao đổi chất liên tục để tồn tại.', 'Right. Every living organism needs continuous metabolism to stay alive.') },
              { text: q('Sinh vật chỉ ngừng lớn nhưng vẫn sống bình thường', 'It stops growing but lives normally'),
                feedback: q('Không chỉ ngừng lớn, tế bào cũng không còn năng lượng để hoạt động.', 'Without metabolism, cells also lack energy to stay alive.') }
            ],
            explain: q('Trao đổi chất dừng lại thì tế bào không có nguyên liệu và năng lượng, nên sinh vật sẽ chết.',
              'If metabolism stops, cells lose both building materials and energy, so the organism dies.') },

          { id: 'p-plant-in', type: 'mcq', kind: 'explain',
            prompt: q('Trong quá trình trao đổi chất, cây xanh lấy những chất nào từ môi trường?',
              'During metabolism, which substances does a green plant take in from its environment?'),
            options: [
              { text: q('Thức ăn nấu chín và phân bón', 'Cooked food and fertiliser'),
                feedback: q('Cây tự tổng hợp chất hữu cơ, không ăn thức ăn như động vật.', 'Plants make their own organic food rather than eating like animals.') },
              { text: q('Nước, chất khoáng, CO₂ và O₂', 'Water, minerals, CO₂ and O₂'), correct: true,
                feedback: q('Đúng. Cây lấy nước, khoáng qua rễ; CO₂ để quang hợp và O₂ để hô hấp.', 'Right. Roots take water and minerals; leaves take CO₂ for photosynthesis and O₂ for respiration.') },
              { text: q('Chỉ lấy nước sạch, không cần chất khí', 'Only plain water, no gases'),
                feedback: q('Nếu thiếu CO₂ và O₂, cây không thể quang hợp hay hô hấp.', 'Without CO₂ and O₂, plants cannot photosynthesise or respire.') }
            ],
            explain: q('Cây xanh lấy nước, chất khoáng từ đất và trao đổi khí CO₂, O₂ với không khí.',
              'Green plants absorb water and minerals from soil and exchange CO₂ and O₂ with air.') },

          { id: 'p-run-hungry', type: 'mcq', kind: 'real-world',
            prompt: q('Vì sao sau một buổi lao động hay chạy nhảy nhiều, con thường thấy nhanh đói hơn?',
              'Why do you get hungry sooner after hard work or running?'),
            options: [
              { text: q('Dạ dày co bóp nhanh đẩy thức ăn ra ngoài', 'The stomach pushes food out much faster'),
                feedback: q('Không phải đẩy bỏ thức ăn, mà chất dinh dưỡng đã được dùng để tạo năng lượng.', 'Food is not wasted; nutrients are used up to release energy.') },
              { text: q('Cơ thể tốn nhiều năng lượng hơn', 'The body used more energy'), correct: true,
                feedback: q('Đúng. Vận động mạnh cần nhiều năng lượng nên cơ thể cần nạp thêm thức ăn.', 'Right. Heavy activity burns more energy, so the body signals hunger to refuel.') },
              { text: q('Mồ hôi mang hết chất bột đường ra ngoài da', 'Sweat carries all carbohydrates out through skin'),
                feedback: q('Mồ hôi chủ yếu là nước và một ít muối khoáng, không phải chất bột đường.', 'Sweat is mostly water and salts, not carbohydrates.') }
            ],
            explain: q('Khi vận động mạnh, tốc độ chuyển hoá năng lượng tăng cao nên cơ thể mau đói và khát hơn.',
              'Vigorous activity speeds up energy conversion, making you hungry and thirsty sooner.') },

          { id: 'p-error-pair', type: 'mcq', kind: 'find-error',
            prompt: q('Bạn Nam nói: “Trao đổi chất và chuyển hoá năng lượng là hai việc tách rời nhau.” Nam sai ở đâu?',
              'Nam says: “Metabolism and energy conversion are two separate things.” Where is he wrong?'),
            options: [
              { text: q('Hai quá trình luôn gắn liền nhau', 'Both processes are always linked'), correct: true,
                feedback: q('Đúng. Biến đổi chất luôn đi kèm tích luỹ hoặc giải phóng năng lượng.', 'Right. Transforming matter always stores or releases energy.') },
              { text: q('Chỉ thực vật mới gắn liền hai quá trình này', 'Only plants link these two processes together'),
                feedback: q('Cả thực vật và động vật đều gắn liền hai quá trình này.', 'Both plants and animals link these two processes.') },
              { text: q('Nam nói đúng, vì năng lượng không nằm trong chất', 'Nam is right, because energy is never in matter'),
                feedback: q('Thức ăn là chất nhưng lại chứa hoá năng dự trữ bên trong.', 'Food is matter that stores chemical energy inside it.') }
            ],
            explain: q('Trao đổi chất cung cấp nguyên liệu để chuyển hoá năng lượng, nên hai quá trình luôn đi cùng nhau.',
              'Metabolism supplies the matter for energy conversion, so they are always linked.') },

          { id: 'p-connect-photo', type: 'mcq', kind: 'connect',
            figure: {
              svg: '<svg viewBox="0 0 400 214" xmlns="http://www.w3.org/2000/svg"><rect width="400" height="214" rx="16" fill="#f8fafc"/>' +
                '<rect x="12" y="22" width="108" height="122" rx="14" fill="#fef3c7" stroke="#d97706" stroke-width="2.5"/>' +
                KL.svg.t(66, 66, 'Ánh sáng', 'Sunlight', { size: 18, weight: 700, fill: '#b45309' }) +
                KL.svg.t(66, 106, 'Quang năng', 'Light energy', { size: 18, weight: 700, fill: '#1e293b' }) +
                KL.svg.arrow(124, 83, 144, 83, '#d97706', 4) +
                '<rect x="148" y="22" width="106" height="122" rx="14" fill="#dcfce7" stroke="#15803d" stroke-width="2.5"/>' +
                KL.svg.t(201, 66, 'Lá xanh', 'Green leaf', { size: 18, weight: 700, fill: '#15803d' }) +
                KL.svg.t(201, 106, 'Quang hợp', 'Photosynth.', { size: 18, weight: 700, fill: '#1e293b' }) +
                KL.svg.arrow(258, 83, 278, 83, '#15803d', 4) +
                '<rect x="282" y="22" width="106" height="122" rx="14" fill="#e0f2fe" stroke="#0369a1" stroke-width="2.5"/>' +
                KL.svg.t(335, 66, 'Chất hữu cơ', 'Organic food', { size: 18, weight: 700, fill: '#0369a1' }) +
                KL.svg.t(335, 106, 'Hoá năng', 'Chemical E', { size: 18, weight: 700, fill: '#1e293b' }) +
                KL.svg.t(200, 188, 'Quang hợp chuyển năng lượng ánh sáng thành hoá năng', 'Photosynthesis stores light energy as chemical energy', { size: 18, weight: 700, fill: '#1e293b' }) +
                '</svg>',
              alt: q('Sơ đồ nối bài Quang hợp: ánh sáng (quang năng) qua lá xanh quang hợp chuyển thành hoá năng trong chất hữu cơ.', 'Bridge diagram to Photosynthesis: sunlight (light energy) becomes chemical energy in organic matter inside green leaves.')
            },
            prompt: q('Trong quang hợp ở lá cây, dạng năng lượng nào được chuyển thành hoá năng?',
              'In plant photosynthesis, which form of energy is turned into chemical energy?'),
            options: [
              { text: q('Quang năng', 'Light energy'), correct: true,
                feedback: q('Đúng. Diệp lục hấp thụ quang năng để tổng hợp chất hữu cơ.', 'Right. Chlorophyll absorbs light energy to build organic matter.') },
              { text: q('Cơ năng từ gió thổi qua lá', 'Kinetic energy from blowing wind'),
                feedback: q('Gió làm rung lá nhưng không tạo ra chất hữu cơ cho cây.', 'Wind moves leaves but does not build organic matter.') },
              { text: q('Âm năng từ tiếng ồn xung quanh', 'Sound energy from surrounding noise'),
                feedback: q('Âm thanh không phải nguồn năng lượng của quang hợp.', 'Sound is not the energy source for photosynthesis.') }
            ],
            explain: q('Quang hợp chuyển quang năng thành hoá năng tích trữ trong glucose và tinh bột.',
              'Photosynthesis converts light energy into chemical energy stored in glucose and starch.') }
        ]
      },

      apply: {
        intro: q('Con hãy quan sát thói quen ăn uống và vận động hằng ngày của mình.',
          'Observe your daily eating and exercise habits.'),
        questions: [
          { id: 'a-water-sport', type: 'mcq', kind: 'real-world',
            prompt: q('Sau giờ đá bóng trời nắng, việc nào giúp cơ thể bù lại phần đã mất qua mồ hôi và hơi thở?',
              'After playing football in the sun, what helps replace what was lost in sweat and breath?'),
            options: [
              { text: q('Uống nước đun sôi để nguội', 'Sip boiled, cooled water'), correct: true,
                feedback: q('Đúng. Uống nước giúp bù lượng nước mất và hỗ trợ trao đổi chất.', 'Right. Drinking water replaces lost fluid and supports metabolism.') },
              { text: q('Nhịn uống để cơ thể tự giữ nước lại bên trong', 'Avoid drinking so the body keeps water inside'),
                feedback: q('Nhịn uống làm cơ thể thiếu nước và dễ mệt lả.', 'Skipping water causes dehydration and fatigue.') },
              { text: q('Chỉ ăn thật nhiều đồ ngọt thay cho uống nước', 'Eat only sweet snacks instead of drinking water'),
                feedback: q('Đồ ngọt không thay thế được nước cho tế bào.', 'Sweets cannot replace water for your cells.') }
            ],
            explain: q('Vận động làm mất nhiều nước và năng lượng nên cần uống đủ nước và ăn uống hợp lí.',
              'Exercise loses water and energy, so proper hydration and balanced food are essential.') },

          { id: 'a-sort-role', type: 'classify', kind: 'explain',
            prompt: q('Mỗi hiện tượng dưới đây thuộc về trao đổi chất hay chuyển hoá năng lượng?',
              'Does each example show metabolism (matter) or energy conversion?'),
            buckets: [
              { id: 'matter', label: { vi: 'Trao đổi chất', en: 'Metabolism (matter)' } },
              { id: 'energy', label: { vi: 'Chuyển hoá năng lượng', en: 'Energy conversion' } }
            ],
            items: [
              { text: q('Rễ cây hút nước từ đất', 'Roots absorb water from soil'), bucket: 'matter',
                feedback: q('Lấy nước từ môi trường vào cơ thể là trao đổi chất.', 'Taking water from the environment is metabolism.') },
              { text: q('Quang năng đổi thành hoá năng ở lá', 'Light energy becomes chemical energy in leaves'), bucket: 'energy',
                feedback: q('Biến đổi dạng năng lượng là chuyển hoá năng lượng.', 'Changing from light to chemical energy is energy conversion.') },
              { text: q('Thải khí CO₂ khi thở ra', 'Breathing out CO₂'), bucket: 'matter',
                feedback: q('Đưa chất thải ra môi trường là trao đổi chất.', 'Releasing waste gas to the environment is metabolism.') },
              { text: q('Hoá năng đổi thành nhiệt làm ấm người', 'Chemical energy becomes heat warming the body'), bucket: 'energy',
                feedback: q('Hoá năng chuyển sang nhiệt năng là chuyển hoá năng lượng.', 'Chemical energy turning into heat is energy conversion.') }
            ],
            explain: q('Trao đổi chất nói về đường đi của các chất; chuyển hoá năng lượng nói về sự đổi dạng năng lượng.',
              'Metabolism tracks substances moving and changing; energy conversion tracks energy changing forms.') }
        ],
        mission: q('Hôm nay khi chạy nhảy hoặc đi bộ cùng bố mẹ, con để ý xem nhịp thở và mồ hôi thay đổi ra sao, rồi giải thích cho bố mẹ nghe vì sao mình cần uống thêm nước.',
          'Today while walking or exercising with a parent, notice how your breathing and sweat change, and explain why you need extra water.')
      },

      review: {
        cards: [
          { id: 'def-metab', front: q('Trao đổi chất là gì?', 'What is metabolism?'),
            back: q('Là quá trình cơ thể lấy chất từ môi trường, biến đổi thành chất cần thiết, tạo năng lượng và thải chất thải.',
              'Taking substances from the environment, turning them into needed materials and energy, and releasing waste.') },
          { id: 'def-energy', front: q('Chuyển hoá năng lượng là gì?', 'What is energy conversion?'),
            back: q('Là sự biến đổi năng lượng từ dạng này sang dạng khác, như quang năng thành hoá năng, hoá năng thành cơ năng và nhiệt năng.',
              'Changing energy from one form to another, such as light to chemical energy, or chemical to kinetic and heat energy.') },
          { id: 'roles', front: q('Vai trò của trao đổi chất và chuyển hoá năng lượng?', 'Why are metabolism and energy conversion needed?'),
            back: q('Giúp sinh vật tồn tại, sinh trưởng, phát triển, cảm ứng, vận động và sinh sản.',
              'They keep organisms alive and enable growth, development, responses, movement and reproduction.') },
          { id: 'human-in-out', front: q('Cơ thể người lấy vào và thải ra những gì?', 'What does the human body take in and release?'),
            back: q('Lấy thức ăn, nước, oxygen; thải carbon dioxide, mồ hôi, nước tiểu và phân.',
              'Takes in food, water and oxygen; releases carbon dioxide, sweat, urine and faeces.') },
          { id: 'plant-in-out', front: q('Cây xanh trao đổi những chất gì với môi trường?', 'What does a green plant exchange with its environment?'),
            back: q('Lấy ánh sáng, nước, chất khoáng, CO₂ và O₂; thải khí oxygen, hơi nước và CO₂.',
              'Takes in light, water, minerals, CO₂ and O₂; releases oxygen, water vapour and CO₂.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
