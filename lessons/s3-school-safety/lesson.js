/* s3-school-safety: Giữ an toàn và vệ sinh ở trường (TNXH 3 · Bài 7).
 * Grade 3, science, HK I. Visual-first SVG + school-tour widget.
 */
(function (root) {
  'use strict';
  var KL = root.KL;
  var S = KL.svg;
  var D = KL.widgets['s3-school-safety/school-tour'].draw;

  function b(vi, en) { return { vi: vi, en: en }; }
  function term(vi, en, noteVi, noteEn) { return { vi: vi, en: en, note: b(noteVi, noteEn) }; }
  var GREEN = '#15803d', RED = '#dc2626', BLUE = '#1d4ed8', AMBER = '#b45309';

  /* --- SVG figures (400-wide card, font-size >= 22 for vi) --- */
  function figSchoolMap() {
    var inner =
      '<rect x="12" y="12" width="376" height="278" rx="14" fill="#f8fafc" stroke="#cbd5e1" stroke-width="2.5"/>' +
      '<rect x="24" y="24" width="168" height="118" rx="10" fill="#fef3c7" stroke="#f59e0b" stroke-width="2.5"/>' +
      D.spotPin(50, 50, '#d97706') +
      S.t(108, 96, 'Cầu thang', 'Stairs', { size: 22, weight: 800, fill: AMBER, anchor: 'middle' }) +
      '<rect x="208" y="24" width="168" height="118" rx="10" fill="#dbeafe" stroke="#3b82f6" stroke-width="2.5"/>' +
      D.spotPin(234, 50, '#2563eb') +
      S.t(292, 96, 'Lớp học', 'Classroom', { size: 22, weight: 800, fill: BLUE, anchor: 'middle' }) +
      '<rect x="24" y="158" width="168" height="118" rx="10" fill="#dcfce7" stroke="#22c55e" stroke-width="2.5"/>' +
      D.spotPin(50, 184, '#15803d') +
      S.t(108, 230, 'Sân chơi', 'Playground', { size: 22, weight: 800, fill: GREEN, anchor: 'middle' }) +
      '<rect x="208" y="158" width="168" height="118" rx="10" fill="#e0f2fe" stroke="#0284c7" stroke-width="2.5"/>' +
      D.spotPin(234, 184, '#0284c7') +
      S.t(292, 230, 'Nhà vệ sinh', 'Restroom', { size: 22, weight: 800, fill: '#0369a1', anchor: 'middle' });
    return S.card(inner, 302);
  }

  function figStairsCompare() {
    var inner =
      '<rect x="12" y="14" width="180" height="226" rx="12" fill="#f0fdf4" stroke="#86efac" stroke-width="2.5"/>' +
      D.okMark(42, 42) +
      '<path d="M34,146 L68,146 L68,124 L102,124 L102,102 L136,102 L136,80 L170,80" fill="none" stroke="#64748b" stroke-width="4"/>' +
      '<line x1="42" y1="112" x2="162" y2="54" stroke="#15803d" stroke-width="5" stroke-linecap="round"/>' +
      '<circle cx="102" cy="70" r="10" fill="#fed7aa" stroke="#9a3412" stroke-width="2"/>' +
      '<path d="M102,80 L102,100 M102,86 L116,78" stroke="#15803d" stroke-width="4" stroke-linecap="round"/>' +
      S.t(102, 188, 'Bám tay vịn', 'Hold the rail', { size: 22, weight: 800, fill: GREEN, anchor: 'middle' }) +
      '<rect x="208" y="14" width="180" height="226" rx="12" fill="#fef2f2" stroke="#fca5a5" stroke-width="2.5"/>' +
      D.noMark(238, 42, 15) +
      '<path d="M230,146 L264,146 L264,124 L298,124 L298,102 L332,102 L332,80 L366,80" fill="none" stroke="#64748b" stroke-width="4"/>' +
      '<line x1="238" y1="112" x2="358" y2="54" stroke="#dc2626" stroke-width="5" stroke-linecap="round"/>' +
      '<circle cx="312" cy="60" r="10" fill="#fed7aa" stroke="#9a3412" stroke-width="2"/>' +
      '<path d="M304,68 L280,82" stroke="#dc2626" stroke-width="5" stroke-linecap="round"/>' +
      S.t(298, 188, 'Trượt lan can', 'Slide on rail', { size: 22, weight: 800, fill: RED, anchor: 'middle' });
    return S.card(inner, 252);
  }

  function figYardCompare() {
    var inner =
      '<rect x="12" y="14" width="180" height="220" rx="12" fill="#f0fdf4" stroke="#86efac" stroke-width="2.5"/>' +
      D.okMark(42, 42) +
      '<circle cx="78" cy="84" r="11" fill="#fed7aa" stroke="#9a3412" stroke-width="2"/>' +
      '<path d="M78,95 L78,122 M78,104 L94,110" stroke="#2563eb" stroke-width="4" stroke-linecap="round"/>' +
      '<circle cx="132" cy="84" r="11" fill="#fed7aa" stroke="#9a3412" stroke-width="2"/>' +
      '<path d="M132,95 L132,122 M132,104 L116,110" stroke="#16a34a" stroke-width="4" stroke-linecap="round"/>' +
      '<circle cx="105" cy="112" r="11" fill="#fbbf24" stroke="#b45309" stroke-width="2.5"/>' +
      S.t(102, 180, 'Chơi hoà đồng', 'Play safely', { size: 22, weight: 800, fill: GREEN, anchor: 'middle' }) +
      '<rect x="208" y="14" width="180" height="220" rx="12" fill="#fef2f2" stroke="#fca5a5" stroke-width="2.5"/>' +
      D.noMark(238, 42, 15) +
      '<circle cx="272" cy="86" r="11" fill="#fed7aa" stroke="#9a3412" stroke-width="2"/>' +
      '<path d="M272,97 L278,122 M274,104 L302,100" stroke="#dc2626" stroke-width="4" stroke-linecap="round"/>' +
      '<circle cx="328" cy="96" r="11" fill="#fed7aa" stroke="#9a3412" stroke-width="2"/>' +
      '<path d="M324,106 L312,128" stroke="#64748b" stroke-width="4" stroke-linecap="round"/>' +
      S.t(298, 180, 'Không xô đẩy', 'Do not push', { size: 22, weight: 800, fill: RED, anchor: 'middle' });
    return S.card(inner, 246);
  }

  function figReportTeacher() {
    var inner =
      '<rect x="12" y="12" width="376" height="214" rx="14" fill="#eff6ff" stroke="#93c5fd" stroke-width="2.5"/>' +
      '<rect x="40" y="34" width="84" height="84" rx="6" fill="#e0f2fe" stroke="#64748b" stroke-width="3.5"/>' +
      '<path d="M62,36 L84,74 L106,56 M84,74 L74,116" stroke="#dc2626" stroke-width="3" fill="none"/>' +
      '<path d="M148,76 L212,76" stroke="#2563eb" stroke-width="5" stroke-linecap="round"/>' +
      '<polygon points="218,76 206,68 206,84" fill="#2563eb"/>' +
      '<circle cx="294" cy="56" r="18" fill="#fed7aa" stroke="#9a3412" stroke-width="2.5"/>' +
      '<path d="M264,116 Q294,82 324,116 Z" fill="#2563eb"/>' +
      S.t(200, 164, 'Thấy hỏng → Báo thầy cô', 'Broken? Tell a teacher', { size: 22, weight: 800, fill: BLUE, anchor: 'middle' });
    return S.card(inner, 238);
  }

  function figCleanSchool() {
    var inner =
      '<rect x="12" y="12" width="376" height="214" rx="14" fill="#f0fdf4" stroke="#86efac" stroke-width="2.5"/>' +
      '<rect x="70" y="54" width="52" height="62" rx="6" fill="#4ade80" stroke="#15803d" stroke-width="3"/>' +
      '<rect x="64" y="44" width="64" height="10" rx="4" fill="#15803d"/>' +
      '<circle cx="200" cy="82" r="32" fill="#e0f2fe" stroke="#0284c7" stroke-width="3"/>' +
      '<path d="M200,58 Q186,82 200,100 Q214,82 200,58 Z" fill="#38bdf8"/>' +
      '<line x1="308" y1="36" x2="308" y2="90" stroke="#b45309" stroke-width="6" stroke-linecap="round"/>' +
      '<path d="M286,90 L330,90 L338,118 L278,118 Z" fill="#fbbf24" stroke="#b45309" stroke-width="2.5"/>' +
      S.t(200, 164, 'Bỏ rác · Rửa tay · Giữ sạch', 'Bin trash · Wash · Stay clean', { size: 22, weight: 800, fill: GREEN, anchor: 'middle' });
    return S.card(inner, 238);
  }

  var ALT_MAP = b('Sơ đồ 4 khu vực cần giữ an toàn và vệ sinh ở trường: cầu thang, lớp học, sân chơi và nhà vệ sinh.', 'School floor plan marking 4 safety and hygiene areas: stairs, classroom, playground, and restroom.');
  var ALT_STAIRS = b('So sánh đúng sai trên cầu thang: đi chậm vịn tay có dấu tích xanh, trượt lan can có dấu gạch đỏ.', 'Side-by-side stair comparison: walking slowly with handrail checked green, sliding on railing crossed red.');
  var ALT_YARD = b('So sánh đúng sai trên sân chơi: chơi hoà đồng được đánh dấu xanh, xô đẩy bị gạch đỏ.', 'Playground comparison: playing safely marked green, pushing classmates marked red.');
  var ALT_CLEAN = b('Ba biểu tượng giữ vệ sinh trường lớp: thùng rác, giọt nước rửa tay và chổi quét.', 'Three school hygiene icons: trash bin, handwashing water droplet, and broom.');
  var ALT_REPORT = b('Cửa sổ bị nứt kính nối mũi tên sang thầy cô để báo sửa chữa an toàn.', 'A cracked window with an arrow pointing to a teacher to report broken fixtures.');

  KL.registerLesson({
    id: 's3-school-safety',
    version: 1,
    minutes: 20,
    summary: b(
      'Ở cầu thang, sân chơi hay lớp học đều có chỗ dễ ngã. Con biết cách giữ an toàn và sạch sẽ ở trường chưa?',
      'Stairs, playgrounds, and classrooms can hide hazards. Do you know how to stay safe and clean at school?'
    ),
    terms: [
      term('lan can', 'railing', 'Thanh chắn dọc cầu thang hoặc hành lang giúp ngăn bị ngã.', 'A barrier along stairs or hallways to prevent falls.'),
      term('sàn trơn trượt', 'slippery floor', 'Mặt sàn dính nước hoặc xà phòng rất dễ làm trượt chân.', 'A floor with water or soap that makes slipping easy.'),
      term('vệ sinh trường lớp', 'school hygiene', 'Giữ lớp học, sân trường, nhà vệ sinh sạch gọn, bỏ rác đúng nơi.', 'Keeping classrooms, yards, and restrooms clean and litter-free.'),
      term('báo thầy cô', 'report to teachers', 'Nói ngay với giáo viên khi thấy đồ hỏng hoặc bạn bị đau.', 'Tell a teacher right away about broken items or injured friends.')
    ],
    videos: [
      { kind: 'video', lang: 'vi', source: 'ZUZU KIDS', verified: '2026-12-16',
        title: { vi: 'Nhận ra chỗ chơi nguy hiểm, tránh tai nạn', en: 'Spotting unsafe places to play' },
        url: 'https://www.youtube.com/watch?v=Iu9N-kx1MDI' },
      { kind: 'video', lang: 'vi', source: 'Kỹ năng sống Sasuke', verified: '2026-12-16',
        title: { vi: 'Việc nhỏ giữ lớp học, sân trường sạch', en: 'Small jobs that keep class and yard clean' },
        url: 'https://www.youtube.com/watch?v=TVoIu47OFNg' },
      { kind: 'video', lang: 'vi', source: 'SanchoiKNS', verified: '2026-12-16',
        title: { vi: 'Nên và không nên khi dọn trường lớp', en: 'Dos and do nots when cleaning school' },
        url: 'https://www.youtube.com/watch?v=Xs-OnTNuUXQ' },
      { kind: 'search', lang: 'en', source: 'YouTube',
        title: b('An toàn ở trường học cho trẻ em (tiếng Anh)', 'School safety rules for kids'),
        url: 'https://www.youtube.com/results?search_query=school+safety+rules+for+kids+primary' },
      { kind: 'search', lang: 'en', source: 'YouTube',
        title: b('Giữ vệ sinh trường học cho thiếu nhi (tiếng Anh)', 'Keeping school clean for kids'),
        url: 'https://www.youtube.com/results?search_query=keeping+school+clean+for+kids' }
    ],
    steps: {
      hook: {
        scenario: b(
          'Chuông ra chơi vừa reo vang, nhiều bạn học sinh chạy ào xuống cầu thang cùng lúc.',
          'The recess bell rings and many students rush down the school stairs at once.'
        ),
        prompt: b(
          'Khi xuống cầu thang đông người, con nên đi thế nào cho an toàn?',
          'How should you go down crowded stairs safely?'
        ),
        figure: { svg: figStairsCompare(), alt: ALT_STAIRS },
        options: [
          { text: b('Trượt dọc tay vịn lan can cho nhanh', 'Slide down the railing to go fast') },
          { text: b('Đi chậm từng bậc, bám tay vịn', 'Walk slowly and hold the railing') },
          { text: b('Nhảy cóc hai ba bậc một lúc', 'Jump two or three steps at once') }
        ],
        answer: 1,
        reveal: b(
          'Cầu thang đông người rất dễ vấp ngã. Đi chậm bên phải, từng bậc một và bám tay vịn giúp con và các bạn đều an toàn.',
          'Crowded stairs make tripping easy. Walking slowly one step at a time while holding the rail keeps everyone safe.'
        )
      },
      explore: {
        intro: b(
          'Con hãy đi qua 4 khu vực trong trường và chọn hành động an toàn, sạch sẽ cho từng nơi nhé.',
          'Visit 4 areas of the school and pick the safe, clean action for each place.'
        ),
        widget: 's3-school-safety/school-tour',
        tasks: [
          { id: 'safe-stairs', auto: true, text: b('Chọn cách đi an toàn ở cầu thang', 'Pick the safe way on the stairs') },
          { id: 'safe-hygiene', auto: true, text: b('Chọn đúng ở cả nhà vệ sinh và lớp học', 'Pick right in both restroom and classroom') },
          { id: 'safe-all', auto: true, text: b('Hoàn thành an toàn cả 4 khu vực trong trường', 'Complete all 4 school areas safely') }
        ]
      },
      why: {
        blocks: [
          {
            type: 'chain',
            items: [
              { svg: figSchoolMap(), alt: ALT_MAP, text: b('Cầu thang, sân chơi, lớp học, nhà vệ sinh đều cần chú ý.', 'Stairs, playgrounds, classrooms, and restrooms all need care.') },
              { svg: figStairsCompare(), alt: ALT_STAIRS, text: b('Đi từng bậc, bám tay vịn, không trượt lan can.', 'Walk step by step, hold the rail, never slide.') }
            ]
          },
          {
            type: 'check',
            question: {
              id: 's3ss-c1',
              type: 'mcq',
              kind: 'explain',
              prompt: b('Vì sao không được đùa nghịch hay chồm người ra cửa sổ tầng cao?', 'Why should you never lean out of upper-floor windows?'),
              options: [
                { text: b('Dễ mất thăng bằng và rơi ngã', 'Easy to lose balance and fall'), correct: true,
                  feedback: b('Ngã từ tầng cao gây thương tích rất nặng nên luôn đứng cách xa mép cửa sổ.', 'Falling from upper floors causes severe injury, so always stay back.') },
                { text: b('Sợ làm bẩn khung cửa sổ mới sơn', 'It might smudge freshly painted frames'), correct: false,
                  feedback: b('Lí do quan trọng nhất là nguy cơ rơi ngã nguy hiểm đến tính mạng.', 'The real reason is the serious danger of falling.') },
                { text: b('Làm lớp học bị tối đi một chút', 'It makes the classroom a bit darker'), correct: false,
                  feedback: b('Nguy cơ thật sự là mất thăng bằng và ngã xuống sân trường.', 'The real danger is losing balance and falling down.') }
              ],
              explain: b('Đứng cách xa mép cửa sổ và lan can tầng cao để tránh mất thăng bằng bị rơi ngã.', 'Stay back from upper-floor windows and balconies so you cannot lose balance and fall.')
            }
          },
          {
            type: 'chain',
            items: [
              { svg: figYardCompare(), alt: ALT_YARD, text: b('Sân chơi không xô đẩy, tránh chỗ sàn ướt trơn.', 'Do not push on the playground and avoid wet floors.') },
              { svg: figCleanSchool(), alt: ALT_CLEAN, text: b('Bỏ rác đúng thùng, xả nước, rửa tay sạch.', 'Use trash bins, flush toilets, and wash hands.') },
              { svg: figReportTeacher(), alt: ALT_REPORT, text: b('Thấy đồ hỏng, báo ngay thầy cô xử lí.', 'Report broken fixtures to a teacher right away.') }
            ]
          },
          {
            type: 'callout',
            kind: 'tip',
            text: b(
              'Khi thấy kính vỡ, chốt cửa sổ hỏng hay sàn nước trơn, con đứng tránh xa, nhắc bạn cẩn thận và báo ngay thầy cô hoặc bác bảo vệ.',
              'If you spot broken glass, a loose latch, or a wet floor, stay clear, warn friends, and tell a teacher or guard.'
            )
          },
          {
            type: 'check',
            question: {
              id: 's3ss-c2',
              type: 'mcq',
              kind: 'explain',
              prompt: b('Con thấy chiếc ghế gỗ trong lớp bị lung lay, sắp gãy chân. Con làm gì?', 'You notice a wooden classroom chair is wobbly and about to break. What do you do?'),
              options: [
                { text: b('Cứ ngồi tạm vì sắp hết tiết học rồi', 'Sit on it anyway since class is almost over'), correct: false,
                  feedback: b('Ghế gãy bất ngờ có thể làm con ngã đập lưng hoặc kẹt tay.', 'A breaking chair can make you fall hard or pinch your fingers.') },
                { text: b('Đặt gọn sang bên và báo thầy cô', 'Set it aside and tell the teacher'), correct: true,
                  feedback: b('Để riêng chiếc ghế hỏng và báo thầy cô giúp không ai ngồi nhầm bị ngã.', 'Setting it aside and telling the teacher keeps everyone from falling.') },
                { text: b('Đổi sang chỗ bạn khác mà không nói gì', 'Swap it with a classmate without saying anything'), correct: false,
                  feedback: b('Đổi ghế mà không báo sẽ làm bạn khác gặp nguy hiểm thay mình.', 'Swapping without reporting puts your classmate in danger.') }
              ],
              explain: b('Thấy bàn ghế hỏng cần tách riêng và báo thầy cô sửa để không ai bị ngã.', 'Set broken furniture aside and tell a teacher so nobody gets hurt.')
            }
          }
        ]
      },
      summary: {
        links: [
          { lesson: 's3-fire-safety', note: { vi: 'Bài Phòng tránh hoả hoạn: thoát bằng cầu thang bộ. Ở trường con cũng làm như vậy, theo thầy cô.', en: 'Fire safety lesson: escape by the stairs. At school you do the same, with your teacher.' } },
          { lesson: 's3-home-hygiene', note: { vi: 'Bài Vệ sinh quanh nhà: bỏ rác đúng chỗ, rửa tay. Ở trường con giữ thói quen đó.', en: 'Home hygiene lesson: bin rubbish, wash hands. Keep the same habits at school.' } }
        ],
        figure: { svg: figSchoolMap(), alt: ALT_MAP },
        keyPoints: [
          { svg: figStairsCompare(), alt: ALT_STAIRS, text: b('Cầu thang đi chậm, bám tay vịn.', 'Walk slowly and hold stair rails.') },
          { svg: figYardCompare(), alt: ALT_YARD, text: b('Không xô đẩy, tránh sàn ướt.', 'No pushing; avoid wet floors.') },
          { svg: figCleanSchool(), alt: ALT_CLEAN, text: b('Giữ sạch lớp và nhà vệ sinh.', 'Keep classrooms and restrooms clean.') },
          { svg: figReportTeacher(), alt: ALT_REPORT, text: b('Thấy hỏng báo thầy cô ngay.', 'Tell teachers about broken items.') }
        ]
      },
      practice: {
        questions: [
          {
            id: 's3ss-p1',
            type: 'mcq',
            kind: 'find-error',
            prompt: b('Minh bảo: "Trượt lan can cầu thang vừa vui vừa xuống sân nhanh hơn." Theo con, bạn nói đúng hay sai?', 'Minh says: "Sliding on the stair rail is fun and faster." Is Minh right or wrong?'),
            options: [
              { text: b('Đúng nếu chỉ trượt một tầng thấp thôi', 'Right if it is only one floor high'), correct: false,
                feedback: b('Dù chỉ một tầng, ngã từ lan can xuống bậc đá vẫn rất nguy hiểm.', 'Even a one-floor fall onto stone steps is very dangerous.') },
              { text: b('Sai vì rất dễ mất thăng bằng ngã nặng', 'Wrong, you can easily lose balance'), correct: true,
                feedback: b('Lan can trơn và hẹp, trượt lên đó rất dễ lộn ngược ngã xuống cầu thang.', 'Railings are narrow and slick, making severe falls very likely.') },
              { text: b('Đúng khi cầu thang không có bạn nào đi', 'Right when no other students are around'), correct: false,
                feedback: b('Dù cầu thang vắng, người trượt vẫn có thể tự trượt tay và ngã nặng.', 'Even on empty stairs, you can still slip and get badly hurt.') }
            ],
            explain: b('Không bao giờ trượt trên lan can cầu thang; hãy đi chậm từng bậc và vịn tay.', 'Never slide on stair railings; walk slowly step by step holding the rail.')
          },
          {
            id: 's3ss-p2',
            type: 'mcq',
            kind: 'find-error',
            prompt: b('Hùng vừa đẩy vai bạn ngã xuống sân vừa cười bảo: "Mình chỉ đùa thôi." Việc làm này sai ở đâu?', 'Hung shoves a friend down and laughs: "Just joking." Why is this wrong?'),
            options: [
              { text: b('Xô đẩy dễ gây trầy xước hoặc chấn thương', 'Shoving can cause scrapes or injuries'), correct: true,
                feedback: b('Trò đùa xô đẩy làm bạn mất đà, dễ đập đầu hoặc chống tay gãy xương.', 'Shoving makes friends fall hard and risk head or wrist injuries.') },
              { text: b('Làm áo đồng phục của bạn bị dính chút bụi', 'It gets a little dust on the uniform'), correct: false,
                feedback: b('Điều đáng lo nhất không phải bẩn áo mà là bạn có thể bị thương nặng.', 'The biggest worry is injury, not just dusty clothes.') },
              { text: b('Chỉ sai khi đẩy bạn ngay gần bồn hoa', 'Only wrong near the flower beds'), correct: false,
                feedback: b('Xô đẩy ở bất kỳ đâu trên sân trường đều nguy hiểm và không nên làm.', 'Pushing anywhere on the school grounds is unsafe.') }
            ],
            explain: b('Không chơi trò xô đẩy hay kéo ngã bạn vì rất dễ gây thương tích.', 'Never push or trip classmates, even as a joke, because it causes real injuries.')
          },
          {
            id: 's3ss-p3',
            type: 'mcq',
            kind: 'what-if',
            prompt: b('Nếu con tự lấy tay kéo lại cánh cửa sổ bị bung bản lề trên tầng 2, chuyện gì dễ xảy ra?', 'What could happen if you try to fix a loose second-floor window hinge yourself?'),
            options: [
              { text: b('Cánh cửa tự khớp chặt lại như ban đầu', 'The window snaps back neatly on its own'), correct: false,
                feedback: b('Bản lề hỏng cần thợ có dụng cụ sửa, tự kéo dễ làm bung nặng hơn.', 'A broken hinge needs tools and an adult; pulling it can make it worse.') },
              { text: b('Kẹt tay, rơi kính hoặc ngã nguy hiểm', 'Pinched fingers, falling glass, or a fall'), correct: true,
                feedback: b('Cửa sổ hỏng rất nặng và sắc; con phải tránh xa và báo thầy cô ngay.', 'Broken windows are heavy and sharp; step back and tell a teacher.') },
              { text: b('Chỉ làm cửa sổ hơi khó đóng lại hơn', 'It only makes the window slightly harder to shut'), correct: false,
                feedback: b('Cửa bung bản lề có thể rơi sập xuống rất nguy hiểm cho người bên dưới.', 'A loose window can drop and hurt someone badly.') }
            ],
            explain: b('Không tự sửa cửa sổ hay thiết bị hỏng; hãy đứng tránh xa và báo thầy cô.', 'Do not try to repair broken windows yourself; step away and report to a teacher.')
          },
          {
            id: 's3ss-p4',
            type: 'mcq',
            kind: 'explain',
            prompt: b('Trong giờ trực nhật lớp, việc nào giúp lớp học vừa sạch vừa an toàn?', 'During classroom duty, which habit keeps the room clean and safe?'),
            options: [
              { text: b('Quét rác vào gầm bàn cuối lớp cho khuất', 'Sweep trash under the back desks out of sight'), correct: false,
                feedback: b('Quét giấu rác làm lớp vẫn bẩn và thu hút kiến, gián.', 'Hiding trash leaves the room dirty and attracts ants and roaches.') },
              { text: b('Quét gọn, bỏ rác đúng thùng, xếp bàn ngay ngắn', 'Sweep, bin trash, and tidy desks'), correct: true,
                feedback: b('Lớp gọn gàng giúp lối đi thông thoáng, không vấp ngã và sạch đẹp.', 'A tidy room keeps walkways clear and prevents tripping.') },
              { text: b('Trèo lên bàn cao để lau quạt trần đang quay', 'Climb on desks to wipe a spinning ceiling fan'), correct: false,
                feedback: b('Tuyệt đối không trèo cao hay chạm vào quạt điện, việc đó do người lớn làm.', 'Never climb high or touch fans; leave that to adults.') }
            ],
            explain: b('Trực nhật an toàn là làm việc vừa sức như quét lớp, bỏ rác đúng thùng, xếp bàn ghế gọn.', 'Safe classroom chores match your age: sweeping, binning trash, and tidying desks.')
          },
          {
            id: 's3ss-p5',
            type: 'mcq',
            kind: 'explain',
            prompt: b('Sau khi đi nhà vệ sinh ở trường, thứ tự việc nên làm là gì?', 'After using the school restroom, what is the right order of actions?'),
            options: [
              { text: b('Xả nước → Rửa tay xà phòng → Lau khô', 'Flush -> Wash with soap -> Dry hands'), correct: true,
                feedback: b('Làm đủ ba bước giúp nhà vệ sinh sạch và tay con không còn vi khuẩn.', 'Doing all three steps keeps the restroom clean and hands germ-free.') },
              { text: b('Chạy thẳng về lớp cho kịp giờ vào học', 'Run straight back to class right away'), correct: false,
                feedback: b('Quên xả nước và rửa tay vừa mất vệ sinh vừa dễ gây đau bụng.', 'Skipping flushing and handwashing spreads germs and stomach bugs.') },
              { text: b('Chỉ rửa qua đầu ngón tay bằng nước lạnh', 'Only rinse fingertips with plain water'), correct: false,
                feedback: b('Rửa tay cần có xà phòng và chà kỹ mới sạch vi khuẩn.', 'Hands need soap and thorough rubbing to remove germs.') }
            ],
            explain: b('Luôn xả nước, rửa tay bằng xà phòng và lau khô sau khi đi vệ sinh ở trường.', 'Always flush, wash hands with soap, and dry them after using the school restroom.')
          },
          {
            id: 's3ss-p6',
            type: 'mcq',
            kind: 'what-if',
            prompt: b('Sân trường vừa mưa xong còn đọng nhiều vũng nước trơn. Nếu các bạn vẫn chạy đuổi nhau thì sao?', 'After rain, the schoolyard has slippery puddles. What happens if kids still play tag?'),
            options: [
              { text: b('Chạy nhanh hơn vì mặt sân bớt ma sát', 'They run faster with less friction'), correct: false,
                feedback: b('Ít ma sát làm giày mất bám nên càng dễ trượt ngã mạnh hơn.', 'Less grip makes shoes slip and causes hard falls.') },
              { text: b('Dễ trượt chân ngã và làm ướt bẩn quần áo', 'Easy to slip, fall, and get hurt'), correct: true,
                feedback: b('Khi sân ướt, con nên đi bộ cẩn thận ở chỗ khô và chơi trò nhẹ nhàng.', 'When the yard is wet, walk carefully on dry areas and play calm games.') },
              { text: b('Nước văng lên giúp sân nhanh khô hơn nhiều', 'Splashing water helps the yard dry much faster'), correct: false,
                feedback: b('Chạy trên sân trơn rất dễ trượt ngã trầy gối hoặc đập đầu.', 'Running on wet ground easily causes scraped knees or head bumps.') }
            ],
            explain: b('Tránh chạy nhảy trên sân ướt trơn để phòng trượt ngã chấn thương.', 'Avoid running on wet, slippery schoolyards to prevent falls and injuries.')
          }
        ]
      },
      apply: {
        intro: b(
          'Hôm nay ở trường có vài tình huống bất ngờ. Con hãy chọn cách xử lí an toàn và văn minh nhất nhé.',
          'Several unexpected things happen at school today. Pick the safest and most responsible choice.'
        ),
        questions: [
          {
            id: 's3ss-a1',
            type: 'mcq',
            kind: 'real-world',
            prompt: b('Con thấy hành lang trước cửa lớp bị đổ đầy nước từ bình uống nước. Con nên làm gì ngay?', 'Water spilled from the dispenser all over the hallway outside class. What should you do first?'),
            options: [
              { text: b('Bước qua luôn vì mình đi giày không sợ trơn', 'Step right over since your shoes have grip'), correct: false,
                feedback: b('Các bạn đi sau không để ý vẫn có thể trượt ngã rất đau.', 'Classmates coming behind may not see it and slip hard.') },
              { text: b('Nhắc bạn tránh và báo thầy cô hoặc cô lao công', 'Warn friends and tell a teacher or cleaner'), correct: true,
                feedback: b('Báo ngay giúp sàn được lau khô kịp thời, không ai bị trượt chân.', 'Reporting right away gets the floor dried so nobody slips.') },
              { text: b('Lấy vở nháp trải lên mặt nước cho hết trơn', 'Spread notebook pages over the puddle'), correct: false,
                feedback: b('Giấy ướt dính xuống sàn còn làm mặt sàn trơn trượt hơn nữa.', 'Wet paper makes the floor even more slippery.') }
            ],
            explain: b('Khi thấy sàn ướt trơn ở trường, hãy nhắc bạn tránh và báo thầy cô hoặc cô lao công lau khô.', 'When a school floor is wet, warn classmates and tell a teacher or cleaner right away.')
          },
          {
            id: 's3ss-a2',
            type: 'mcq',
            kind: 'real-world',
            prompt: b('Giờ ra chơi, con thấy ổ cắm điện ở góc lớp bị nứt vỏ nhựa, lộ dây bên trong. Con làm gì?', 'At recess, you spot a cracked wall outlet in the classroom corner with exposed wires. What do you do?'),
            options: [
              { text: b('Tránh xa, nhắc bạn không chạm và báo thầy cô', 'Stay away, warn friends, tell teacher'), correct: true,
                feedback: b('Điện rất nguy hiểm; tuyệt đối không tự chạm mà phải báo người lớn ngay.', 'Electricity is dangerous; never touch it and report to an adult right away.') },
              { text: b('Lấy băng dính giấy dán tạm lên chỗ nứt đó', 'Put paper tape over the crack temporarily'), correct: false,
                feedback: b('Chạm gần ổ điện hở có thể bị điện giật rất nguy hiểm.', 'Going near an exposed outlet risks a dangerous electric shock.') },
              { text: b('Đợi đến cuối buổi chiều mới nói với bạn lớp trưởng', 'Wait until afternoon dismissal to tell a monitor'), correct: false,
                feedback: b('Đợi lâu dễ có bạn vô tình chạm vào ổ điện hỏng ngay trong giờ học.', 'Waiting gives someone a chance to accidentally touch the broken outlet.') }
            ],
            explain: b('Gặp ổ điện hỏng hay dây điện hở, tuyệt đối tránh xa và báo người lớn ngay lập tức.', 'Stay away from damaged outlets or exposed wires and alert an adult immediately.')
          },
          {
            id: 's3ss-a3',
            type: 'mcq',
            kind: 'real-world',
            prompt: b('Ăn sữa chua xong trên sân trường, con thấy thùng rác gần nhất đã đầy tràn. Con xử lí vỏ hộp thế nào?', 'After eating yogurt in the yard, the nearest bin is overflowing. What do you do with the cup?'),
            options: [
              { text: b('Đặt tạm dưới chân thùng rác rồi chạy đi chơi', 'Leave it on the ground beside the bin'), correct: false,
                feedback: b('Vỏ sữa chua để dưới đất sẽ thu hút kiến, ruồi và làm bẩn sân trường.', 'Leaving it on the ground attracts ants and flies and litters the yard.') },
              { text: b('Cầm mang tới thùng rác khác còn trống gần đó', 'Carry it to another bin with space'), correct: true,
                feedback: b('Bỏ vào thùng còn trống giữ sân trường sạch đẹp và không để rác rơi vãi.', 'Using another bin keeps the yard clean and free of scattered litter.') },
              { text: b('Nhét vào bụi cây ở góc sân cho khỏi ai thấy', 'Tuck it into a bush in the corner'), correct: false,
                feedback: b('Nhét rác vào bụi cây gây ô nhiễm và làm bẩn vườn trường.', 'Hiding trash in bushes pollutes the school garden.') }
            ],
            explain: b('Luôn bỏ rác vào thùng còn chỗ trống để giữ sân trường sạch sẽ, văn minh.', 'Always place litter inside a bin with space to keep the schoolyard clean.')
          },
          { id: 's3ss-a-connect', type: 'mcq', kind: 'connect',
            figure: { svg: figSchoolMap(), alt: ALT_MAP },
            prompt: { vi: 'Ở bài Phòng tránh hoả hoạn, con đã học lối thoát khi có cháy. Lớp con ở tầng 3, chuông báo cháy reo. Con xuống bằng lối nào?', en: 'In the fire safety lesson, you learned how to escape a fire. Your class is on floor 3 and the fire alarm rings. How do you go down?' },
            options: [
              { text: { vi: 'Cầu thang bộ, đi theo hàng và theo cô', en: 'The stairs, in line, following your teacher' }, feedback: { vi: 'Đúng. Khi cháy, thang máy có thể mất điện. Đi cầu thang bộ theo hàng là an toàn nhất.', en: 'Right. In a fire the lift can lose power. Walking down the stairs in line is safest.' }, correct: true },
              { text: { vi: 'Thang máy cho nhanh hơn', en: 'The lift, because it is faster' }, feedback: { vi: 'Khi cháy, thang máy có thể dừng giữa chừng và đầy khói. Không đi thang máy.', en: 'In a fire a lift can stop halfway and fill with smoke. Never take the lift.' } },
              { text: { vi: 'Ở lại lớp, trốn dưới gầm bàn', en: 'Stay in class under a desk' }, feedback: { vi: 'Trốn trong lớp thì khói tràn vào rất khó thoát. Phải theo cô ra ngoài.', en: 'Hiding in class traps you as smoke comes in. Follow your teacher outside.' } }
            ],
            explain: { vi: 'Khi có cháy: theo thầy cô, đi cầu thang bộ ra nơi an toàn, không dùng thang máy.', en: 'In a fire: follow your teacher down the stairs to a safe place, never the lift.' } },
          {
            id: 's3ss-a4',
            type: 'open',
            kind: 'real-world',
            prompt: b('Kể 2 việc con sẽ làm để giữ an toàn và sạch sẽ khi ở trường học.', 'Name 2 things you will do to stay safe and keep your school clean.'),
            points: [
              b('Đi cầu thang chậm, bám tay vịn, không xô đẩy hay chồm ra cửa sổ', 'Walk on stairs holding the rail; no pushing or leaning out windows'),
              b('Bỏ rác đúng thùng, xả nước và rửa tay xà phòng sau khi đi vệ sinh', 'Bin trash, flush toilets, and wash hands with soap'),
              b('Thấy đồ hỏng, sàn ướt hay ổ điện nứt thì tránh xa và báo thầy cô', 'Stay clear of broken items, wet floors, or cracked outlets and tell a teacher')
            ],
            model: b(
              'Ở trường con sẽ đi cầu thang chậm, bám tay vịn và không xô đẩy bạn. Con cũng bỏ rác đúng thùng, rửa tay xà phòng sau khi đi vệ sinh và báo ngay thầy cô nếu thấy đồ hỏng.',
              'At school I will walk slowly on stairs holding the rail and never push friends. I will also bin trash, wash hands with soap after the restroom, and tell a teacher if anything is broken.'
            ),
            explain: b('Đi lại cẩn thận, giữ vệ sinh chung và báo thầy cô khi thấy nguy cơ giúp trường học luôn an toàn.', 'Moving carefully, keeping shared spaces clean, and reporting hazards keep school safe.')
          }
        ]
      },
      review: {
        cards: [
          { id: 's3ss-r1', front: b('Đi cầu thang ở trường thế nào cho an toàn?', 'How do you use school stairs safely?'),
            back: b('Đi chậm từng bậc bên phải, bám tay vịn, không trượt lan can hay chen lấn.', 'Walk slowly on the right, hold the rail, never slide or push.') },
          { id: 's3ss-r2', front: b('Vì sao không được xô đẩy đùa trên sân chơi?', 'Why should you never shove friends as a joke?'),
            back: b('Dễ làm bạn ngã mạnh xuống sân cứng, gây trầy xước hoặc chấn thương.', 'A hard fall on the schoolyard can cause scrapes or serious injury.') },
          { id: 's3ss-r3', front: b('Cần làm gì khi thấy cửa sổ, bàn ghế hay ổ điện ở trường bị hỏng?', 'What should you do if a window, desk, or outlet is broken?'),
            back: b('Không tự sửa, đứng tránh xa, nhắc bạn và báo ngay thầy cô.', 'Do not fix it yourself; stay back, warn friends, and tell a teacher.') },
          { id: 's3ss-r4', front: b('Gặp sàn hành lang bị ướt nước con làm gì?', 'What should you do when a hallway floor is wet?'),
            back: b('Đi tránh chỗ ướt, nhắc bạn cẩn thận và báo thầy cô hoặc cô lao công lau khô.', 'Avoid the puddle, warn friends, and tell a teacher or cleaner.') },
          { id: 's3ss-r5', front: b('Làm sao giữ nhà vệ sinh ở trường luôn sạch sẽ?', 'How do we keep school restrooms clean?'),
            back: b('Xả nước sau khi dùng, không té nước ra sàn, bỏ giấy đúng thùng và rửa tay xà phòng.', 'Flush after use, keep the floor dry, bin paper properly, and wash with soap.') },
          { id: 's3ss-r6', front: b('Ở lớp học tầng cao cần nhớ quy tắc an toàn nào?', 'What safety rule matters in upper-floor classrooms?'),
            back: b('Không leo lên bàn ghế sát cửa sổ và không chồm người ra ngoài lan can.', 'Never climb furniture near windows or lean over balconies.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
