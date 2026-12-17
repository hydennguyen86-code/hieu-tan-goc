(function (root) {
  'use strict';
  var KL = root.KL, T = KL.svg.t;
  function q(vi, en) { return { vi: vi, en: en }; }
  function search(text) { return 'https://www.youtube.com/results?search_query=' + encodeURIComponent(text); }

  function figHook() {
    var inner = [
      '<rect x="14" y="16" width="156" height="176" rx="12" fill="#eff6ff" stroke="#3b82f6" stroke-width="2"/>',
      T(92, 42, 'Trong tự nhiên', 'In nature', { size: 16, weight: 700, fill: '#1d4ed8' }),
      '<circle cx="92" cy="108" r="24" fill="#fde047" stroke="#ca8a04" stroke-width="2"/>',
      '<path d="M52 162 Q92 132 132 162" fill="#bbf7d0" stroke="#16a34a" stroke-width="2"/>',
      T(92, 178, 'Nảy mầm, mưa nắng', 'Sprouts, weather', { size: 15, fill: '#1e3a8a' }),

      '<rect x="190" y="16" width="156" height="176" rx="12" fill="#fef3c7" stroke="#d97706" stroke-width="2"/>',
      T(268, 42, 'Phòng thực hành', 'Science lab', { size: 16, weight: 700, fill: '#92400e' }),
      '<polygon points="268,78 302,138 234,138" fill="#fef08a" stroke="#b45309" stroke-width="3"/>',
      '<rect x="264" y="96" width="8" height="22" rx="3" fill="#92400e"/>',
      '<circle cx="268" cy="128" r="4" fill="#92400e"/>',
      T(268, 178, 'Cần quy tắc an toàn', 'Safety rules first', { size: 15, fill: '#78350f' })
    ];
    return '<svg viewBox="0 0 360 210" xmlns="http://www.w3.org/2000/svg">' + inner.join('') + '</svg>';
  }

  function figLivingVsNon() {
    var inner = [
      '<rect x="14" y="14" width="158" height="174" rx="12" fill="#ecfdf5" stroke="#10b981" stroke-width="2"/>',
      T(93, 40, 'Vật sống', 'Living things', { size: 16, weight: 700, fill: '#065f46' }),
      '<circle cx="93" cy="94" r="20" fill="#86efac" stroke="#16a34a" stroke-width="2"/>',
      '<line x1="93" y1="114" x2="93" y2="142" stroke="#16a34a" stroke-width="4"/>',
      T(93, 168, 'Lớn lên, sinh sản', 'Grow, reproduce', { size: 15, fill: '#047857' }),

      '<rect x="188" y="14" width="158" height="174" rx="12" fill="#f1f5f9" stroke="#64748b" stroke-width="2"/>',
      T(267, 40, 'Vật không sống', 'Non-living things', { size: 16, weight: 700, fill: '#334155' }),
      '<rect x="234" y="88" width="66" height="40" rx="6" fill="#cbd5e1" stroke="#475569" stroke-width="2"/>',
      T(267, 168, 'Không trao đổi chất', 'No metabolism', { size: 15, fill: '#475569' })
    ];
    return '<svg viewBox="0 0 360 202" xmlns="http://www.w3.org/2000/svg">' + inner.join('') + '</svg>';
  }

  function figBranches() {
    var boxes = [
      { x: 16, y: 14, w: 156, h: 66, fill: '#ecfdf5', st: '#10b981', vi: 'Sinh học', en: 'Biology' },
      { x: 188, y: 14, w: 156, h: 66, fill: '#eff6ff', st: '#3b82f6', vi: 'Vật lí học', en: 'Physics' },
      { x: 16, y: 92, w: 156, h: 66, fill: '#fef3c7', st: '#d97706', vi: 'Hoá học', en: 'Chemistry' },
      { x: 188, y: 92, w: 156, h: 66, fill: '#f3e8ff', st: '#9333ea', vi: 'Khoa học Trái Đất', en: 'Earth science' },
      { x: 86, y: 170, w: 188, h: 56, fill: '#e0e7ff', st: '#4f46e5', vi: 'Thiên văn học', en: 'Astronomy' }
    ];
    var inner = boxes.map(function (b) {
      return '<rect x="' + b.x + '" y="' + b.y + '" width="' + b.w + '" height="' + b.h + '" rx="10" fill="' + b.fill + '" stroke="' + b.st + '" stroke-width="2"/>' +
        T(b.x + b.w / 2, b.y + 28, b.vi, b.en, { size: 16, weight: 700, fill: '#0f172a' });
    });
    return '<svg viewBox="0 0 360 238" xmlns="http://www.w3.org/2000/svg">' + inner.join('') + '</svg>';
  }

  function figSafetyRules() {
    var inner = [
      '<rect x="16" y="14" width="328" height="54" rx="10" fill="#ecfdf5" stroke="#16a34a" stroke-width="2"/>',
      T(180, 36, '1. Mặc gọn, đeo kính và găng tay', '1. Neat clothes, goggles, gloves', { size: 16, weight: 700, fill: '#166534' }),
      '<rect x="16" y="80" width="328" height="54" rx="10" fill="#eff6ff" stroke="#2563eb" stroke-width="2"/>',
      T(180, 102, '2. Chỉ làm khi có giáo viên hướng dẫn', '2. Work only with teacher guidance', { size: 16, weight: 700, fill: '#1e40af' }),
      '<rect x="16" y="146" width="328" height="54" rx="10" fill="#fef2f2" stroke="#dc2626" stroke-width="2"/>',
      T(180, 168, '3. Không nếm ngửi, dọn sạch, rửa tay', '3. Never taste/smell, clean, wash', { size: 16, weight: 700, fill: '#991b1b' })
    ];
    return '<svg viewBox="0 0 360 214" xmlns="http://www.w3.org/2000/svg">' + inner.join('') + '</svg>';
  }

  function figSummaryMap() {
    var inner = [
      '<rect x="92" y="12" width="176" height="54" rx="12" fill="#e0e7ff" stroke="#4f46e5" stroke-width="2.5"/>',
      T(180, 34, 'Khoa học tự nhiên', 'Natural science', { size: 16, weight: 700, fill: '#312e81' }),

      '<line x1="130" y1="66" x2="88" y2="112" stroke="#475569" stroke-width="2.5"/>',
      '<line x1="230" y1="66" x2="272" y2="112" stroke="#475569" stroke-width="2.5"/>',

      '<rect x="14" y="114" width="148" height="84" rx="10" fill="#ecfdf5" stroke="#10b981" stroke-width="2"/>',
      T(88, 144, '5 lĩnh vực chính', '5 main branches', { size: 16, weight: 700, fill: '#065f46' }),
      T(88, 174, 'Quy luật tự nhiên', 'Laws of nature', { size: 15, fill: '#047857' }),

      '<rect x="198" y="114" width="148" height="84" rx="10" fill="#fef3c7" stroke="#d97706" stroke-width="2"/>',
      T(272, 144, 'An toàn thực hành', 'Lab safety', { size: 16, weight: 700, fill: '#92400e' }),
      T(272, 174, 'Biển báo & nội quy', 'Signs & rules', { size: 15, fill: '#78350f' })
    ];
    return '<svg viewBox="0 0 360 212" xmlns="http://www.w3.org/2000/svg">' + inner.join('') + '</svg>';
  }

  function figKpCard(bg, st, vi, en) {
    return '<svg viewBox="0 0 320 140" xmlns="http://www.w3.org/2000/svg">' +
      '<rect x="12" y="12" width="296" height="116" rx="14" fill="' + bg + '" stroke="' + st + '" stroke-width="2.5"/>' +
      T(160, 62, vi, en, { size: 17, weight: 700, fill: '#0f172a' }) +
      '</svg>';
  }

  function figConnectMicroscope() {
    var inner = [
      '<rect x="16" y="18" width="146" height="162" rx="12" fill="#fef3c7" stroke="#d97706" stroke-width="2"/>',
      T(89, 48, 'An toàn phòng lab', 'Lab safety', { size: 16, weight: 700, fill: '#92400e' }),
      T(89, 108, 'Tay khô, bàn phẳng', 'Dry hands, flat desk', { size: 15, fill: '#78350f' }),

      '<line x1="166" y1="99" x2="194" y2="99" stroke="#334155" stroke-width="3"/>',
      '<polygon points="196,99 186,93 186,105" fill="#334155"/>',

      '<rect x="198" y="18" width="146" height="162" rx="12" fill="#eff6ff" stroke="#2563eb" stroke-width="2"/>',
      T(271, 48, 'Kính hiển vi', 'Microscope', { size: 16, weight: 700, fill: '#1e40af' }),
      T(271, 108, 'Dùng điện & thuỷ tinh', 'Uses power & glass', { size: 15, fill: '#1d4ed8' })
    ];
    return '<svg viewBox="0 0 360 198" xmlns="http://www.w3.org/2000/svg">' + inner.join('') + '</svg>';
  }

  KL.registerLesson({
    id: 'p6-intro-safety',
    version: 1,
    minutes: 25,
    summary: q(
      'Khoa học tự nhiên nghiên cứu điều gì và vì sao vào phòng thực hành phải tuân thủ quy tắc an toàn?',
      'What does natural science study and why must we follow safety rules in the science lab?'
    ),
    terms: [
      { vi: 'khoa học tự nhiên', en: 'natural science' },
      { vi: 'vật sống', en: 'living thing' },
      { vi: 'vật không sống', en: 'non-living thing' },
      { vi: 'kí hiệu cảnh báo', en: 'warning symbol' },
      { vi: 'phòng thực hành', en: 'science laboratory' }
    ],
    videos: [
      { kind: 'video', lang: 'vi', source: 'Thầy Nguyễn Chí Sơn', verified: '2026-12-17', title: { vi: 'Giới thiệu về khoa học tự nhiên', en: 'Introducing natural science' }, url: 'https://www.youtube.com/watch?v=-RQJaRLgvM8' },
      { kind: 'video', lang: 'vi', source: 'Học trực tuyến OLM', verified: '2026-12-17', title: { vi: 'An toàn trong phòng thực hành', en: 'Lab safety' }, url: 'https://www.youtube.com/watch?v=XGq88Fcf48I' },
      { kind: 'video', lang: 'vi', source: 'VietJack Tiểu học & THCS', verified: '2026-12-17', title: { vi: 'Kí hiệu cảnh báo, quy định an toàn', en: 'Warning signs and safety rules' }, url: 'https://www.youtube.com/watch?v=8hu1zdXjSqo' },
      { kind: 'search', lang: 'en', source: 'YouTube', title: q('Quy tắc an toàn phòng thí nghiệm (tiếng Anh)', 'Science lab safety rules (English)'), url: search('middle school science lab safety rules and hazard symbols') },
      { kind: 'search', lang: 'en', source: 'YouTube', title: q('Vật sống và các lĩnh vực KHTN (tiếng Anh)', 'Living things and branches of science (English)'), url: search('living vs non living things branches of natural science') }
    ],
    steps: {
      hook: {
        scenario: q(
          'Bước vào phòng thực hành lần đầu, con thấy trên nhiều lọ hoá chất và thiết bị có hình tam giác cảnh báo.',
          'Entering a science lab for the first time, you see warning triangles on bottles and equipment.'
        ),
        figure: {
          svg: figHook(),
          alt: q('Hai khung so sánh thế giới tự nhiên bên trái và biển cảnh báo an toàn phòng thực hành bên phải.', 'Two panels comparing nature on the left with a lab safety warning sign on the right.')
        },
        prompt: q('Các biển cảnh báo trong phòng thực hành dùng để làm gì?', 'What are the warning signs in a science lab for?'),
        options: [
          { text: q('Báo trước mối nguy để phòng tránh tai nạn', 'Warn of hazards to prevent accidents') },
          { text: q('Trang trí cho lọ hoá chất dễ phân biệt màu', 'Decorate bottles by color') },
          { text: q('Cho biết lọ nào được phép tự mở xem', 'Show which bottles you may open freely') }
        ],
        answer: 0,
        reveal: q(
          'Đúng rồi! Mỗi kí hiệu cảnh báo cho biết một mối nguy (cháy, độc, điện, sắc nhọn, ăn mòn...) để con biết cách bảo vệ mình trước khi làm thí nghiệm.',
          'Right! Each warning symbol shows a specific hazard (fire, poison, electricity, sharp tools, corrosives) so you can protect yourself before starting.'
        )
      },
      explore: {
        intro: q(
          'Chọn từng kí hiệu cảnh báo bên dưới để xem mối nguy và việc cần làm trong phòng thực hành.',
          'Select each warning symbol below to see its hazard and the safe action in the lab.'
        ),
        widget: 'p6-intro-safety/safety-signs',
        tasks: [
          { id: 'p6is-t1', auto: true, text: q('Xem ít nhất 3 kí hiệu cảnh báo khác nhau.', 'Inspect at least 3 different warning signs.') },
          { id: 'p6is-t2', auto: true, text: q('Đọc kĩ cả hai biển Nguồn điện nguy hiểm và Chất ăn mòn.', 'Read both Electrical hazard and Corrosive signs.') }
        ]
      },
      why: {
        blocks: [
          {
            type: 'chain',
            title: q('Khoa học tự nhiên và phòng thực hành', 'Natural science and the lab'),
            items: [
              {
                svg: figLivingVsNon(),
                alt: q('Vật sống lớn lên và sinh sản; vật không sống không trao đổi chất.', 'Living things grow and reproduce; non-living things do not metabolize.'),
                text: q('KHTN nghiên cứu hiện tượng tự nhiên. Vật sống trao đổi chất, lớn lên, sinh sản; vật không sống thì không.', 'Natural science studies nature. Living things metabolize, grow, and reproduce; non-living things do not.')
              },
              {
                svg: figBranches(),
                alt: q('Năm lĩnh vực chính của KHTN: Sinh học, Vật lí học, Hoá học, Khoa học Trái Đất, Thiên văn học.', 'Five main branches: Biology, Physics, Chemistry, Earth science, Astronomy.'),
                text: q('5 lĩnh vực chính: Sinh học, Hoá học, Vật lí học, Khoa học Trái Đất và Thiên văn học.', 'Five main branches: Biology, Chemistry, Physics, Earth science, and Astronomy.')
              },
              {
                svg: figSafetyRules(),
                alt: q('Ba quy tắc an toàn: mặc gọn và đeo bảo hộ, làm theo giáo viên, không nếm ngửi và rửa tay.', 'Three safety rules: neat gear, teacher guidance, never taste or smell and wash hands.'),
                text: q('Phòng thực hành có điện, nhiệt, hoá chất và vật sắc nhọn nên phải tuân thủ nội quy.', 'Labs have power, heat, chemicals, and sharp tools, so following rules is essential.')
              }
            ]
          },
          {
            type: 'text',
            text: q(
              'Thành tựu KHTN giúp công nghệ phục vụ đời sống tốt hơn, nhưng dùng sai mục đích có thể gây hại con người và môi trường.',
              'Science powers helpful technology, yet misusing it can harm people and the environment.'
            )
          },
          {
            type: 'callout',
            kind: 'warning',
            text: q(
              'Tuyệt đối không ăn uống, không nếm hoặc ngửi trực tiếp hoá chất, không chạm tay kiểm tra vật đang đun và không tự ý cắm điện khi chưa có giáo viên hướng dẫn.',
              'Never eat, drink, taste, or directly smell chemicals, never touch heated objects bare-handed, and never plug in power without teacher guidance.'
            )
          },
          {
            type: 'check',
            question: {
              id: 'p6is-c1',
              type: 'mcq',
              prompt: q(
                'Đun nóng đường thấy đường chuyển màu nâu và biến thành chất khác. Hiện tượng này thuộc lĩnh vực nào?',
                'Heating sugar turns it brown into a new substance. Which branch studies this?'
              ),
              options: [
                { text: q('Hoá học', 'Chemistry'), correct: true, feedback: q('Chính xác! Hoá học nghiên cứu các chất và sự biến đổi của chúng.', 'Correct! Chemistry studies substances and how they change.') },
                { text: q('Sinh học', 'Biology'), feedback: q('Sinh học nghiên cứu vật sống, còn đường bị đun nóng là biến đổi chất.', 'Biology studies living things; heating sugar is a chemical change.') },
                { text: q('Thiên văn học', 'Astronomy'), feedback: q('Thiên văn học nghiên cứu các thiên thể, không phải phản ứng chất.', 'Astronomy studies celestial bodies, not substance changes.') },
                { text: q('Khoa học Trái Đất', 'Earth science'), feedback: q('Khoa học Trái Đất nghiên cứu cấu tạo Trái Đất và khí quyển.', 'Earth science studies Earth structure and atmosphere.') }
              ],
              explain: q('Hoá học nghiên cứu các chất và sự biến đổi của chất.', 'Chemistry studies substances and their transformations.')
            }
          }
        ]
      },
      summary: {
        figure: {
          svg: figSummaryMap(),
          alt: q('Sơ đồ nối Khoa học tự nhiên với 5 lĩnh vực chính và An toàn phòng thực hành.', 'Concept map linking Natural science to 5 main branches and Lab safety.'),
          caption: q('Tóm tắt KHTN và an toàn phòng thực hành.', 'Summary of natural science and lab safety.')
        },
        keyPoints: [
          {
            svg: figKpCard('#e0e7ff', '#4f46e5', 'Tìm quy luật tự nhiên', 'Find nature laws'),
            alt: q('Khoa học tự nhiên tìm quy luật tự nhiên.', 'Natural science finds laws of nature.'),
            text: q('KHTN nghiên cứu hiện tượng tự nhiên để tìm quy luật.', 'Natural science studies nature to find its laws.')
          },
          {
            svg: figKpCard('#ecfdf5', '#10b981', 'Trao đổi chất, lớn lên', 'Metabolize and grow'),
            alt: q('Vật sống trao đổi chất và lớn lên.', 'Living things metabolize and grow.'),
            text: q('Vật sống trao đổi chất, lớn lên và sinh sản.', 'Living things metabolize, grow, and reproduce.')
          },
          {
            svg: figKpCard('#eff6ff', '#2563eb', 'Dùng đúng mục đích', 'Use responsibly'),
            alt: q('Dùng công nghệ đúng mục đích.', 'Use technology responsibly.'),
            text: q('Công nghệ giúp đời sống tốt hơn khi dùng đúng cách.', 'Technology helps life when used properly.')
          },
          {
            svg: figKpCard('#fef3c7', '#d97706', 'An toàn trước hết', 'Safety comes first'),
            alt: q('An toàn phòng thực hành.', 'Lab safety first.'),
            text: q('Đọc biển cảnh báo, nghe giáo viên, dọn sạch, rửa tay.', 'Read signs, follow teacher, clean up, wash hands.')
          }
        ],
        links: [
          {
            lesson: 'p6-magnifier-microscope',
            note: q(
              'Nắm vững quy tắc an toàn điện và thuỷ tinh giúp con dùng đúng kính lúp và kính hiển vi quang học ở bài tiếp theo.',
              'Knowing electrical and glass safety prepares you to use magnifying glasses and microscopes safely next.'
            )
          }
        ]
      },
      practice: {
        questions: [
          {
            id: 'p6is-p1',
            type: 'mcq',
            kind: 'explain',
            prompt: q('Nhóm nào sau đây chỉ gồm các vật sống?', 'Which group contains only living things?'),
            options: [
              { text: q('Cây lúa, con voi, con người', 'Rice plant, elephant, human'), correct: true, feedback: q('Chuẩn xác! Cả ba đều trao đổi chất, lớn lên và sinh sản.', 'Spot on! All three metabolize, grow, and reproduce.') },
              { text: q('Cây lúa, Trái Đất, cái bàn', 'Rice plant, Earth, table'), feedback: q('Trái Đất và cái bàn không trao đổi chất hay sinh sản.', 'Earth and a table do not metabolize or reproduce.') },
              { text: q('Con voi, cây cầu, cái bàn', 'Elephant, bridge, table'), feedback: q('Cây cầu và cái bàn là vật không sống.', 'A bridge and a table are non-living objects.') },
              { text: q('Trái Đất, cây cầu, Mặt Trăng', 'Earth, bridge, Moon'), feedback: q('Cả ba đều là vật không sống.', 'All three are non-living.') }
            ],
            explain: q('Vật sống có khả năng trao đổi chất, lớn lên và sinh sản.', 'Living things metabolize, grow, and reproduce.')
          },
          {
            id: 'p6is-p2',
            type: 'mcq',
            kind: 'explain',
            prompt: q('Hiện tượng hai thanh nam châm hút hoặc đẩy nhau thuộc lĩnh vực nào?', 'Two bar magnets attracting or repelling belong to which branch?'),
            options: [
              { text: q('Vật lí học', 'Physics'), correct: true, feedback: q('Tuyệt vời! Vật lí học nghiên cứu chuyển động, lực và năng lượng.', 'Great! Physics studies motion, forces, and energy.') },
              { text: q('Sinh học', 'Biology'), feedback: q('Nam châm là vật không sống, không thuộc Sinh học.', 'Magnets are non-living, not studied by Biology.') },
              { text: q('Hoá học', 'Chemistry'), feedback: q('Nam châm không biến đổi thành chất mới mà tương tác bằng lực.', 'No new substance forms; magnets interact via force.') },
              { text: q('Thiên văn học', 'Astronomy'), feedback: q('Thiên văn học nghiên cứu các thiên thể ngoài Trái Đất.', 'Astronomy studies celestial bodies.') }
            ],
            explain: q('Lực hút, lực đẩy của nam châm thuộc lĩnh vực Vật lí học.', 'Magnetic attraction and repulsion belong to Physics.')
          },
          {
            id: 'p6is-p3',
            type: 'mcq',
            kind: 'find-error',
            prompt: q(
              'Minh nói: "Thấy lọ hoá chất trong suốt không mùi, mình cứ ngửi sát miệng lọ và nếm thử một giọt." Lỗi sai ở đâu?',
              'Minh says: "If a lab liquid looks clear, I can smell closely and taste a drop." What is wrong?'
            ),
            options: [
              { text: q('Tuyệt đối không nếm hoặc ngửi trực tiếp hoá chất', 'Never taste or directly smell any lab chemical'), correct: true, feedback: q('Đúng! Nhiều chất độc không màu, không mùi vẫn gây nguy hiểm ngay lập tức.', 'Right! Many toxic chemicals are colorless and odorless yet dangerous.') },
              { text: q('Chỉ nên nếm thử khi có bạn cùng bàn đứng xem', 'Only taste it when a partner watches'), feedback: q('Dù có ai đứng xem cũng tuyệt đối không được nếm hoá chất.', 'Never taste lab chemicals even when watched.') },
              { text: q('Đeo găng tay rồi mới được ngửi trực tiếp miệng lọ', 'Wear gloves before smelling straight from the bottle'), feedback: q('Găng tay bảo vệ da tay, không ngăn được khí độc vào phổi.', 'Gloves protect hands, not lungs from toxic fumes.') },
              { text: q('Rót ra cốc sạch rồi mới nếm thử cho an toàn', 'Pour into a clean cup before tasting'), feedback: q('Cốc sạch không làm hoá chất hết độc; cấm nếm trong mọi tình huống.', 'A clean cup does not make chemicals safe; tasting is forbidden.') }
            ],
            explain: q('Quy định phòng thực hành cấm tuyệt đối nếm hoặc ngửi trực tiếp hoá chất.', 'Lab safety rules strictly forbid tasting or directly smelling chemicals.')
          },
          {
            id: 'p6is-p4',
            type: 'mcq',
            kind: 'what-if',
            prompt: q('Nếu lỡ làm vỡ ống nghiệm thuỷ tinh khi thực hành, con cần làm gì ngay?', 'What should you do right away if a glass test tube breaks in the lab?'),
            options: [
              { text: q('Báo ngay cho giáo viên xử lí an toàn', 'Report to the teacher right away'), correct: true, feedback: q('Rất đúng! Giáo viên sẽ hướng dẫn thu gom mảnh vỡ và xử lí tràn đổ an toàn.', 'Correct! The teacher guides safe cleanup of glass and spills.') },
              { text: q('Dùng tay trần nhặt nhanh mảnh vỡ giấu đi', 'Pick up shards bare-handed to hide them'), feedback: q('Nhặt mảnh thuỷ tinh bằng tay trần dễ đứt tay và dính hoá chất.', 'Bare hands risk cuts and chemical exposure.') },
              { text: q('Kệ mảnh vỡ dưới sàn rồi tiếp tục thí nghiệm', 'Leave shards on the floor and keep working'), feedback: q('Để mảnh vỡ lại gây nguy hiểm cho cả lớp.', 'Leaving shards endangers everyone nearby.') },
              { text: q('Đổ thêm nước rồi dùng chổi quét mảnh vỡ xuống cống', 'Pour water and sweep glass shards into a drain'), feedback: q('Không bỏ thuỷ tinh xuống cống và hoá chất có thể phản ứng với nước.', 'Never put glass in drains; chemicals may react with water.') }
            ],
            explain: q('Khi có sự cố vỡ thuỷ tinh hoặc tràn hoá chất, phải báo ngay cho giáo viên.', 'Always report broken glass or chemical spills to the teacher immediately.')
          },
          {
            id: 'p6is-p5',
            type: 'mcq',
            kind: 'explain',
            prompt: q('Nhận xét nào đúng về ứng dụng của khoa học tự nhiên trong đời sống?', 'Which statement about applying natural science in daily life is correct?'),
            options: [
              { text: q('Có nhiều tiện ích, dùng sai sẽ gây hại', 'Helps life, but misuse can cause harm'), correct: true, feedback: q('Chính xác! Khoa học và công nghệ cần được dùng đúng phương pháp và mục đích.', 'Right! Science and technology must be used properly.') },
              { text: q('Mọi ứng dụng công nghệ đều chỉ có lợi, không hề có hại', 'Every technology only helps and never harms anyone'), feedback: q('Dùng sai mục đích có thể gây ô nhiễm và hại sức khoẻ.', 'Misuse can cause pollution and health harm.') },
              { text: q('KHTN chỉ ở phòng thí nghiệm, không gắn với đời sống', 'Science stays only in labs, unrelated to daily life'), feedback: q('Giao thông, liên lạc và sản xuất đều ứng dụng KHTN.', 'Transport, communication, and production all apply natural science.') },
              { text: q('Mọi hoạt động thường ngày đều là nghiên cứu khoa học', 'Every daily chore counts as scientific research'), feedback: q('Nghiên cứu khoa học tìm ra tính chất và quy luật tự nhiên.', 'Scientific research discovers properties and laws of nature.') }
            ],
            explain: q('Thành tựu KHTN phục vụ đời sống nhưng phải dùng đúng mục đích để tránh tác hại.', 'Science serves life but must be applied responsibly to avoid harm.')
          },
          {
            id: 'p6is-p6',
            type: 'mcq',
            kind: 'connect',
            figure: {
              svg: figConnectMicroscope(),
              alt: q('Sơ đồ nối An toàn phòng lab (tay khô, bàn phẳng) sang Kính hiển vi (dùng điện và thuỷ tinh).', 'Diagram linking Lab safety (dry hands, flat desk) to Microscope (power and glass).')
            },
            prompt: q('Trước khi dùng kính hiển vi quang học có đèn điện và lam kính thuỷ tinh, quy tắc an toàn nào cần áp dụng trước?', 'Before using an electric microscope with glass slides, which safety rule applies first?'),
            options: [
              { text: q('Tay khô, bàn phẳng, cầm lam kính nhẹ', 'Dry hands, flat desk, gentle slides'), correct: true, feedback: q('Chính xác! Tay khô tránh điện giật, còn cầm nhẹ tránh vỡ thuỷ tinh.', 'Correct! Dry hands avoid shock and gentle handling prevents broken glass.') },
              { text: q('Vừa ăn bánh vừa chỉnh đèn chiếu sáng cho nhanh xong', 'Eat snacks while adjusting the microscope lamp'), feedback: q('Không được ăn uống trong phòng thực hành.', 'Never eat or drink in the science lab.') },
              { text: q('Tự tháo dây nguồn đèn xem bên trong có gì', 'Open the lamp cord to look inside'), feedback: q('Tự ý tháo thiết bị điện rất nguy hiểm vì dễ điện giật.', 'Opening electrical gear risks electric shock.') },
              { text: q('Đặt kính sát mép bàn để dễ xoay qua lại', 'Put the microscope on the table edge'), feedback: q('Đặt sát mép bàn dễ làm rơi vỡ kính hiển vi.', 'Near the edge risks dropping and breaking the microscope.') }
            ],
            explain: q('Quy tắc an toàn điện và thuỷ tinh được áp dụng trực tiếp khi sử dụng kính hiển vi.', 'Electrical and glass safety rules apply directly when using a microscope.')
          }
        ]
      },
      apply: {
        intro: q('Vận dụng kiến thức về vật sống và an toàn phòng thực hành vào các tình huống thực tế.', 'Apply living-thing traits and lab safety rules to real situations.'),
        questions: [
          {
            id: 'p6is-a1',
            type: 'mcq',
            kind: 'real-world',
            prompt: q('Khi làm thí nghiệm với lọ có biển báo Chất ăn mòn, con cần trang bị gì trước?', 'Before working with a bottle marked Corrosive, what protection should you wear?'),
            options: [
              { text: q('Đeo kính bảo hộ, găng tay, mặc gọn', 'Wear goggles, gloves, neat clothes'), correct: true, feedback: q('Đúng rồi! Kính và găng tay bảo vệ mắt và da khỏi hoá chất bắn vào.', 'Right! Goggles and gloves shield eyes and skin from splashes.') },
              { text: q('Chỉ cần xắn tay áo lên cao, không cần kính hay găng', 'Just roll up your sleeves, no goggles or gloves'), feedback: q('Chất ăn mòn có thể làm tổn thương da và mắt nếu thiếu đồ bảo hộ.', 'Corrosive chemicals can harm skin and eyes without protective gear.') },
              { text: q('Để tóc xoã tự nhiên và ghé sát miệng lọ', 'Leave long hair loose and lean close to the bottle'), feedback: q('Tóc dài cần buộc gọn và giữ khoảng cách an toàn với miệng lọ.', 'Tie back long hair and keep your face away from bottles.') },
              { text: q('Mở sẵn mọi nắp lọ trên bàn cho tiện lấy', 'Leave every bottle cap open on the bench'), feedback: q('Mở sẵn nắp dễ đổ tràn hoặc bay hơi hoá chất nguy hiểm.', 'Open bottles spill or release harmful fumes easily.') }
            ],
            explain: q('Khi thao tác hoá chất ăn mòn cần đeo kính bảo vệ mắt, găng tay và mặc gọn gàng.', 'Wear safety goggles, gloves, and neat clothes around corrosive chemicals.')
          },
          {
            id: 'p6is-a2',
            type: 'mcq',
            kind: 'real-world',
            prompt: q('Sau tiết thực hành có chạm vào lá cây và dụng cụ thuỷ tinh, cần làm gì trước khi rời phòng?', 'After a lab handling plant leaves and glassware, what must you do before leaving?'),
            options: [
              { text: q('Thu gom chất thải, dọn đồ và rửa tay', 'Dispose waste, tidy up, wash hands'), correct: true, feedback: q('Tuyệt vời! Đó là thói quen an toàn bắt buộc sau mọi buổi thực hành.', 'Great! That is an essential safety habit after every lab.') },
              { text: q('Để nguyên dụng cụ trên bàn rồi ra sân ăn quà ngay lập tức', 'Leave all tools on the bench and go eat snacks right away'), feedback: q('Không rửa tay dễ đưa chất bẩn hoặc vi sinh vật vào cơ thể.', 'Skipping handwashing can transfer residues when eating.') },
              { text: q('Lau tay vào áo đồng phục là đủ sạch', 'Wipe hands on your uniform to clean them'), feedback: q('Lau vào áo không sạch hoá chất hay nhựa cây; phải rửa xà phòng.', 'Wiping on clothes does not remove residues; use soap.') },
              { text: q('Đổ hết lá cây và hoá chất thừa vào chung bồn rửa', 'Dump leaves and leftover chemicals into one sink'), feedback: q('Chất thải thí nghiệm phải thu gom đúng nơi quy định.', 'Lab waste must go into designated containers.') }
            ],
            explain: q('Cuối buổi thực hành luôn thu gom chất thải đúng chỗ, dọn gọn và rửa tay xà phòng.', 'Always dispose of waste properly, clean up, and wash hands with soap.')
          },
          {
            id: 'p6is-a3',
            type: 'mcq',
            kind: 'explain',
            prompt: q('Bạn nói: "Rô-bốt hút bụi tự di chuyển quanh nhà nên nó là vật sống." Giải thích thế nào cho đúng?', 'A friend says: "A robot vacuum moves by itself, so it is alive." How do you reply?'),
            options: [
              { text: q('Không, vì không trao đổi chất hay sinh sản', 'No, it cannot metabolize or reproduce'), correct: true, feedback: q('Chính xác! Tự chuyển động chưa đủ để kết luận là vật sống.', 'Correct! Moving on its own does not make something alive.') },
              { text: q('Đúng rồi, hễ vật nào tự di chuyển được đều là vật sống', 'Yes, anything that moves by itself is a living thing'), feedback: q('Ô tô, quạt máy hay rô-bốt chuyển động nhờ năng lượng nhưng là vật không sống.', 'Cars, fans, and robots move using energy yet are non-living.') },
              { text: q('Rô-bốt là vật sống khi đang cắm sạc pin', 'It is alive only while charging its battery'), feedback: q('Sạc pin không phải là trao đổi chất hay sinh trưởng sinh học.', 'Charging a battery is not biological metabolism or growth.') },
              { text: q('Rô-bốt là vật sống vì do con người chế tạo ra', 'It is alive because humans built it'), feedback: q('Đồ vật do con người chế tạo đều là vật không sống.', 'Human-made machines are non-living things.') }
            ],
            explain: q('Vật sống phải có trao đổi chất, lớn lên và sinh sản; rô-bốt là vật không sống.', 'Living things metabolize, grow, and reproduce; a robot is non-living.')
          },
          {
            id: 'p6is-a4',
            type: 'open',
            kind: 'explain',
            prompt: q('Kể 2 việc nên làm và 2 việc không nên làm để giữ an toàn khi học trong phòng thực hành.', 'Name 2 safe actions and 2 unsafe actions to avoid in the science lab.'),
            points: [
              q('Nêu 2 việc nên làm (đeo bảo hộ, nghe giáo viên, dọn sạch, rửa tay)', 'Gives 2 safe actions (wear gear, follow teacher, clean up, wash hands)'),
              q('Nêu 2 việc không nên làm (ăn uống, nếm ngửi hoá chất, chạm vật nóng)', 'Gives 2 unsafe actions (eating, tasting/smelling chemicals, touching hot items)')
            ],
            model: q(
              'Nên làm: đeo kính và găng tay bảo hộ khi cần, tuân theo hướng dẫn giáo viên và rửa tay xà phòng sau thí nghiệm. Không nên làm: ăn uống đùa nghịch, nếm hoặc ngửi trực tiếp hoá chất hay chạm tay vào vật đang đun.',
              'Safe: wear goggles and gloves when needed, follow teacher instructions, and wash hands with soap after labs. Unsafe: eating or horseplay, tasting or smelling chemicals directly, or touching heated objects.'
            ),
            explain: q('Tuân thủ quy tắc phòng thực hành giúp tránh bỏng, ngộ độc và tai nạn điện.', 'Following lab safety rules prevents burns, poisoning, and electrical accidents.')
          }
        ],
        mission: q(
          'Quan sát quanh nhà và liệt kê 3 vật sống cùng 3 vật không sống; tìm trên chai nước tẩy rửa xem có kí hiệu cảnh báo nào không (chỉ xem nhãn, không tự mở chai).',
          'Look around home to list 3 living and 3 non-living things; check household cleaner labels for warning symbols (read labels only, do not open).'
        )
      },
      review: {
        cards: [
          { id: 'p6is-r1', front: q('Khoa học tự nhiên là gì?', 'What is natural science?'), back: q('Nhánh khoa học nghiên cứu hiện tượng tự nhiên, tìm ra tính chất và quy luật của chúng.', 'A branch of science studying natural phenomena to find their properties and laws.') },
          { id: 'p6is-r2', front: q('5 lĩnh vực chính của KHTN?', '5 main branches of natural science?'), back: q('Sinh học, Hoá học, Vật lí học, Khoa học Trái Đất và Thiên văn học.', 'Biology, Chemistry, Physics, Earth science, and Astronomy.') },
          { id: 'p6is-r3', front: q('Dấu hiệu nhận biết vật sống?', 'How to recognize a living thing?'), back: q('Có khả năng trao đổi chất với môi trường, lớn lên và sinh sản.', 'Able to exchange matter with the environment, grow, and reproduce.') },
          { id: 'p6is-r4', front: q('Biển báo Chất dễ cháy nhắc ta điều gì?', 'What does the Flammable sign warn?'), back: q('Chất dễ bắt lửa; đặt xa nguồn nhiệt, ngọn lửa và đậy kín nắp.', 'Catches fire easily; keep away from heat or flames and cap tightly.') },
          { id: 'p6is-r5', front: q('Việc đầu tiên khi làm vỡ thuỷ tinh hay đổ hoá chất?', 'First step if glass breaks or chemicals spill?'), back: q('Báo ngay cho giáo viên để xử lí an toàn, không tự nhặt bằng tay trần.', 'Report immediately to the teacher for safe cleanup; never touch bare-handed.') },
          { id: 'p6is-r6', front: q('Xong thí nghiệm cần làm gì trước khi rời phòng?', 'What to do before leaving after a lab?'), back: q('Thu gom chất thải đúng quy định, dọn gọn dụng cụ và rửa sạch tay bằng xà phòng.', 'Dispose of waste properly, tidy up tools, and wash hands with soap.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
