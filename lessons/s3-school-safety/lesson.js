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

  /** S.t for these cards: Vietnamese 22, English 18, line gap 25 (at least 1.1 x 22). */
  function T(x, y, vi, en, opts) {
    return S.t(x, y, vi, en, opts).replace(/(<text class="en"[^>]*?) y="[^"]*" font-size="[^"]*"/, '$1 y="' + (y + 25) + '" font-size="18"');
  }
  /** A small child: feet at (x, y); swing = how wide the legs are. */
  function kid(x, y, shirt, hair, swing) {
    return '<path d="M' + x + ',' + (y - 22) + ' L' + (x - swing) + ',' + y + ' M' + x + ',' + (y - 22) + ' L' + (x + swing) + ',' + y + '" stroke="#334155" stroke-width="5" stroke-linecap="round"/>' +
      '<path d="M' + (x - 5) + ',' + (y - 38) + ' L' + (x - 14) + ',' + (y - 27) + ' M' + (x + 5) + ',' + (y - 38) + ' L' + (x + 14) + ',' + (y - 29) + '" stroke="#fdba74" stroke-width="4" stroke-linecap="round"/>' +
      '<rect x="' + (x - 8) + '" y="' + (y - 43) + '" width="16" height="23" rx="5" fill="' + shirt + '"/>' +
      '<circle cx="' + x + '" cy="' + (y - 53) + '" r="10" fill="#fed7aa" stroke="#9a3412" stroke-width="2"/>' +
      '<path d="M' + (x - 10) + ',' + (y - 54) + ' A10,10 0 0 1 ' + (x + 10) + ',' + (y - 54) + ' Z" fill="' + hair + '"/>';
  }
  function askMark(x, y) {
    return '<circle cx="' + x + '" cy="' + y + '" r="30" fill="#fff" stroke="' + BLUE + '" stroke-width="4"/>' +
      T(x, y + 14, '?', null, { size: 40, weight: 800, fill: BLUE, anchor: 'middle' });
  }

  /* --- SVG figures (400-wide card, font-size >= 22 for vi) --- */
  function figSchoolMap() {
    var inner =
      '<rect x="12" y="12" width="376" height="278" rx="14" fill="#f8fafc" stroke="#cbd5e1" stroke-width="2.5"/>' +
      '<rect x="24" y="24" width="168" height="118" rx="10" fill="#fef3c7" stroke="#f59e0b" stroke-width="2.5"/>' +
      D.spotPin(50, 50, '#d97706') +
      T(108, 96, 'Cầu thang', 'Stairs', { size: 22, weight: 800, fill: AMBER, anchor: 'middle' }) +
      '<rect x="208" y="24" width="168" height="118" rx="10" fill="#dbeafe" stroke="#3b82f6" stroke-width="2.5"/>' +
      D.spotPin(234, 50, '#2563eb') +
      T(292, 96, 'Lớp học', 'Classroom', { size: 22, weight: 800, fill: BLUE, anchor: 'middle' }) +
      '<rect x="24" y="158" width="168" height="118" rx="10" fill="#dcfce7" stroke="#22c55e" stroke-width="2.5"/>' +
      D.spotPin(50, 184, '#15803d') +
      T(108, 230, 'Sân chơi', 'Playground', { size: 22, weight: 800, fill: GREEN, anchor: 'middle' }) +
      '<rect x="208" y="158" width="168" height="118" rx="10" fill="#e0f2fe" stroke="#0284c7" stroke-width="2.5"/>' +
      D.spotPin(234, 184, '#0284c7') +
      T(292, 230, 'Nhà vệ sinh', 'Restroom', { size: 22, weight: 800, fill: '#0369a1', anchor: 'middle' });
    return S.card(inner, 302);
  }

  /* Hook: crowded stairs, no tick, no cross, no label (must not answer the hook). */
  function figCrowdedStairs() {
    var i, d = 'M12,96', kids = '', shirts = ['#2563eb', '#f59e0b', '#16a34a', '#db2777', '#7c3aed', '#0891b2'];
    for (i = 0; i < 6; i++) d += ' H' + (66 + i * 54) + ' V' + (118 + i * 22);
    d += ' H388 V244 H12 Z';
    for (i = 0; i < 12; i++) kids += kid(27 + i * 27, 96 + Math.floor(i / 2) * 22, shirts[(i * 5) % 6], i % 3 ? '#1f2937' : '#78350f', i % 2 ? 9 : 6);   // two on each step: crowded
    return S.card(
      '<path d="' + d + '" fill="#cbd5e1" stroke="#64748b" stroke-width="3" stroke-linejoin="round"/>' +
      kids + askMark(330, 60), 256);
  }

  /* Fire alarm on floor 3: no stairs, no lift in the picture (must not answer the question). */
  function figFireAlarm() {
    var inner = '<polygon points="24,48 160,14 296,48" fill="#f87171" stroke="#b91c1c" stroke-width="3" stroke-linejoin="round"/>';
    for (var f = 3; f >= 1; f--) {
      var y = 48 + (3 - f) * 66;
      inner += '<rect x="36" y="' + y + '" width="248" height="66" fill="' + (f === 3 ? '#fef3c7' : '#f1f5f9') + '" stroke="#64748b" stroke-width="3"/>' +
        T(92, y + 28, 'Tầng ' + f, 'Floor ' + f, { size: 22, weight: 800, fill: '#334155', anchor: 'middle' });
      for (var k = 0; k < 3; k++) inner += '<rect x="' + (154 + k * 42) + '" y="' + (y + 15) + '" width="32" height="36" rx="4" fill="#bae6fd" stroke="#0284c7" stroke-width="2.5"/>' +
        (f === 3 ? '<circle cx="' + (170 + k * 42) + '" cy="' + (y + 32) + '" r="8" fill="#fed7aa" stroke="#9a3412" stroke-width="2"/>' +
          '<path d="M' + (160 + k * 42) + ',' + (y + 50) + ' A10,9 0 0 1 ' + (180 + k * 42) + ',' + (y + 50) + ' Z" fill="#2563eb"/>' : '');
    }
    inner += '<path d="M318,84 Q322,78 322,66 A18,18 0 0 1 358,66 Q358,78 362,84 Z" fill="' + RED + '" stroke="#7f1d1d" stroke-width="2.5" stroke-linejoin="round"/>' +
      '<circle cx="340" cy="90" r="6" fill="#7f1d1d"/>' +
      '<path d="M310,52 Q304,64 310,76 M370,52 Q376,64 370,76" fill="none" stroke="' + RED + '" stroke-width="4" stroke-linecap="round"/>' +
      askMark(340, 170);
    return S.card(inner, 258);
  }

  function figStairsCompare() {
    var inner =
      '<rect x="12" y="14" width="180" height="226" rx="12" fill="#f0fdf4" stroke="#86efac" stroke-width="2.5"/>' +
      D.okMark(42, 42) +
      '<path d="M34,146 L68,146 L68,124 L102,124 L102,102 L136,102 L136,80 L170,80" fill="none" stroke="#64748b" stroke-width="4"/>' +
      '<line x1="42" y1="112" x2="162" y2="54" stroke="#15803d" stroke-width="5" stroke-linecap="round"/>' +
      '<circle cx="102" cy="70" r="10" fill="#fed7aa" stroke="#9a3412" stroke-width="2"/>' +
      '<path d="M102,80 L102,100 M102,86 L116,78" stroke="#15803d" stroke-width="4" stroke-linecap="round"/>' +
      T(102, 188, 'Bám tay vịn', 'Hold the rail', { size: 22, weight: 800, fill: GREEN, anchor: 'middle' }) +
      '<rect x="208" y="14" width="180" height="226" rx="12" fill="#fef2f2" stroke="#fca5a5" stroke-width="2.5"/>' +
      D.noMark(238, 42, 15) +
      '<path d="M230,146 L264,146 L264,124 L298,124 L298,102 L332,102 L332,80 L366,80" fill="none" stroke="#64748b" stroke-width="4"/>' +
      '<line x1="238" y1="112" x2="358" y2="54" stroke="#dc2626" stroke-width="5" stroke-linecap="round"/>' +
      '<circle cx="312" cy="60" r="10" fill="#fed7aa" stroke="#9a3412" stroke-width="2"/>' +
      '<path d="M304,68 L280,82" stroke="#dc2626" stroke-width="5" stroke-linecap="round"/>' +
      T(298, 188, 'Trượt lan can', 'Slide on rail', { size: 22, weight: 800, fill: RED, anchor: 'middle' });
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
      T(102, 180, 'Chơi hoà đồng', 'Play safely', { size: 22, weight: 800, fill: GREEN, anchor: 'middle' }) +
      '<rect x="208" y="14" width="180" height="220" rx="12" fill="#fef2f2" stroke="#fca5a5" stroke-width="2.5"/>' +
      D.noMark(238, 42, 15) +
      '<circle cx="272" cy="86" r="11" fill="#fed7aa" stroke="#9a3412" stroke-width="2"/>' +
      '<path d="M272,97 L278,122 M274,104 L302,100" stroke="#dc2626" stroke-width="4" stroke-linecap="round"/>' +
      '<circle cx="328" cy="96" r="11" fill="#fed7aa" stroke="#9a3412" stroke-width="2"/>' +
      '<path d="M324,106 L312,128" stroke="#64748b" stroke-width="4" stroke-linecap="round"/>' +
      T(298, 180, 'Không xô đẩy', 'Do not push', { size: 22, weight: 800, fill: RED, anchor: 'middle' });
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
      T(200, 164, 'Thấy hỏng → Báo thầy cô', 'Broken? Tell a teacher', { size: 22, weight: 800, fill: BLUE, anchor: 'middle' });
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
      T(200, 164, 'Bỏ rác · Rửa tay · Giữ sạch', 'Bin rubbish · Wash · Stay clean', { size: 22, weight: 800, fill: GREEN, anchor: 'middle' });
    return S.card(inner, 238);
  }

  var ALT_MAP = b('Sơ đồ 4 khu vực cần giữ an toàn và vệ sinh ở trường: cầu thang, lớp học, sân chơi và nhà vệ sinh.', 'School floor plan marking 4 safety and hygiene areas: stairs, classroom, playground, and restroom.');
  var ALT_CROWD = b('Cầu thang trường đông học sinh giờ ra chơi, có dấu hỏi.', 'Crowded school stairs at recess, with a question mark.');
  var ALT_ALARM = b('Trường học 3 tầng, các bạn đang ở tầng 3, chuông báo cháy màu đỏ đang reo, có dấu hỏi.', 'A 3-floor school with children on floor 3, a red fire alarm ringing, and a question mark.');
  var ALT_STAIRS = b('So sánh đúng sai trên cầu thang: đi chậm vịn tay có dấu tích xanh, trượt lan can có dấu gạch đỏ.', 'Side-by-side stair comparison: walking slowly with handrail checked green, sliding on railing crossed red.');
  var ALT_YARD = b('So sánh đúng sai trên sân chơi: chơi hoà đồng được đánh dấu xanh, xô đẩy bị gạch đỏ.', 'Playground comparison: playing safely marked green, pushing classmates marked red.');
  var ALT_CLEAN = b('Ba biểu tượng giữ vệ sinh trường lớp: thùng rác, giọt nước rửa tay và chổi quét.', 'Three school hygiene icons: rubbish bin, handwashing water droplet, and broom.');
  var ALT_REPORT = b('Cửa sổ bị nứt kính nối mũi tên sang thầy cô để báo sửa chữa an toàn.', 'A cracked window with an arrow pointing to a teacher to report broken fixtures.');

  KL.registerLesson({
    id: 's3-school-safety',
    version: 2,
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
        figure: { svg: figCrowdedStairs(), alt: ALT_CROWD },
        options: [
          { text: b('Trượt dọc tay vịn lan can cho nhanh', 'Slide down the railing to go fast') },
          { text: b('Đi chậm từng bậc, bám tay vịn', 'Walk slowly and hold the railing') },
          { text: b('Nhảy cóc hai ba bậc một lúc', 'Jump two or three steps at once') }
        ],
        answer: 1,
        reveal: b(
          'Cầu thang đông người rất dễ vấp ngã. Đi chậm bên phải, từng bậc một và bám tay vịn giúp con và các bạn đều an toàn.',
          'Crowded stairs make tripping easy. Walking slowly on the right, one step at a time, while holding the rail keeps everyone safe.'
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
              prompt: b('Vì sao không được đùa nghịch hay chồm người ra cửa sổ tầng cao?', 'Why should you never play around at upper-floor windows or lean out of them?'),
              options: [
                { text: b('Dễ mất thăng bằng và rơi ngã', 'Easy to lose balance and fall'), correct: true,
                  feedback: b('Ngã từ tầng cao gây thương tích rất nặng nên luôn đứng cách xa mép cửa sổ.', 'Falling from upper floors causes severe injury, so always stay back.') },
                { text: b('Thầy cô nhìn thấy sẽ phạt con', 'The teacher may punish you'), correct: false,
                  feedback: b('Dù không ai thấy, chồm ra ngoài vẫn có thể ngã.', 'Even if nobody sees, you can still fall.') },
                { text: b('Gió mạnh dễ làm con bị cảm', 'Strong wind may give you a cold'), correct: false,
                  feedback: b('Chuyện nguy hiểm nhất không phải bị cảm mà là ngã từ trên cao.', 'The worst danger is not a cold but a fall from high up.') }
              ],
              explain: b('Đứng cách xa mép cửa sổ và lan can tầng cao để tránh mất thăng bằng bị rơi ngã.', 'Stay back from upper-floor windows and balconies so you cannot lose balance and fall.')
            }
          },
          {
            type: 'chain',
            items: [
              { svg: figYardCompare(), alt: ALT_YARD, text: b('Sân chơi không xô đẩy, tránh chỗ sàn ướt trơn.', 'Do not push on the playground and avoid wet floors.') },
              { svg: figCleanSchool(), alt: ALT_CLEAN, text: b('Bỏ rác đúng thùng, xả nước, rửa tay sạch.', 'Use rubbish bins, flush toilets, and wash hands.') },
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
                { text: b('Cứ ngồi tạm vì sắp hết tiết học rồi', 'Sit on it until class ends'), correct: false,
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
          { lesson: 's3-fire-safety', note: { vi: 'Bài Phòng tránh hoả hoạn: con đã học cách thoát ra khi có cháy. Con nhớ lại để dùng ở trường nhé.', en: 'Fire safety lesson: you learned how to get out in a fire. Remember it for school too.' } },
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
            prompt: b('Minh bảo: "Mình bám tay vịn rồi nên chạy xuống cầu thang cũng không sao." Minh quên điều gì?', 'Minh says: "I hold the rail, so running down the stairs is fine." What did Minh forget?'),
            options: [
              { text: b('Phải chạy sát tường thì mới không ngã', 'You must run close to the wall to be safe'), correct: false,
                feedback: b('Chạy sát tường vẫn có thể hụt bậc. Con đi chậm từng bậc nhé.', 'Even by the wall you can miss a step. Walk one step at a time.') },
              { text: b('Chạy nhanh dễ hụt bậc, vịn không kịp', 'If you run, you can miss a step and lose grip'), correct: true,
                feedback: b('Tay vịn chỉ giúp khi con đi chậm. Chạy nhanh thì tay dễ tuột.', 'The rail helps only when you walk slowly. If you run, your hand slips off.') },
              { text: b('Chỉ nên chạy khi cầu thang vắng người', 'You should only run when the stairs are empty'), correct: false,
                feedback: b('Cầu thang vắng, người chạy vẫn tự ngã được.', 'Even on empty stairs, a runner can fall.') }
            ],
            explain: b('Trên cầu thang, con vừa bám tay vịn vừa đi chậm từng bậc.', 'On stairs, hold the rail and also walk slowly, one step at a time.')
          },
          {
            id: 's3ss-p2',
            type: 'mcq',
            kind: 'find-error',
            prompt: b('Nam vừa ngồi xuống thì Hùng kéo ghế ra sau, cười bảo: "Đùa thôi mà." Lí do chính khiến việc này sai là gì?', 'As Nam sits down, Hung pulls the chair away and laughs: "Just joking." What is the main reason this is wrong?'),
            options: [
              { text: b('Bạn ngã bất ngờ, dễ đau lưng, đau đầu', 'A sudden fall can hurt his back or head'), correct: true,
                feedback: b('Bạn không kịp chống tay nên ngã rất đau.', 'He has no time to catch himself, so the fall hurts.') },
              { text: b('Nam sẽ giận và không chơi với Hùng nữa', 'Nam may get angry and stop playing with him'), correct: false,
                feedback: b('Bạn giận thì còn làm lành được. Bạn ngã bị thương mới đáng lo nhất.', 'Friends can make up again. A friend getting hurt is the biggest worry.') },
              { text: b('Kéo ghế mạnh sẽ làm xước sàn lớp học', 'Dragging the chair scratches the floor'), correct: false,
                feedback: b('Sàn xước không đáng lo bằng bạn bị thương.', 'A scratched floor matters less than a hurt friend.') }
            ],
            explain: b('Không đùa kiểu làm bạn ngã, dù chỉ là kéo ghế.', 'Never play jokes that make a friend fall, even just moving a chair.')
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
              { text: b('Quét rác vào gầm bàn cuối lớp cho khuất', 'Sweep rubbish under the back desks'), correct: false,
                feedback: b('Quét giấu rác làm lớp vẫn bẩn và thu hút kiến, gián.', 'Hiding rubbish leaves the room dirty and attracts ants and roaches.') },
              { text: b('Quét gọn, bỏ rác đúng thùng, xếp bàn ngay ngắn', 'Sweep, bin rubbish, and tidy desks'), correct: true,
                feedback: b('Lớp gọn gàng giúp lối đi thông thoáng, không vấp ngã và sạch đẹp.', 'A tidy room keeps walkways clear and prevents tripping.') },
              { text: b('Trèo lên bàn để lau cửa kính trên cao', 'Climb on a desk to wipe high windows'), correct: false,
                feedback: b('Trèo cao dễ ngã. Việc đó để người lớn làm.', 'Climbing high can make you fall. Leave that to adults.') }
            ],
            explain: b('Trực nhật an toàn là làm việc vừa sức như quét lớp, bỏ rác đúng thùng, xếp bàn ghế gọn.', 'Safe classroom chores match your age: sweeping, binning rubbish, and tidying desks.')
          },
          {
            id: 's3ss-p5',
            type: 'mcq',
            kind: 'explain',
            prompt: b('Đi vệ sinh xong, vì sao nên xả nước trước rồi mới rửa tay?', 'After using the toilet, why should you flush first and then wash your hands?'),
            options: [
              { text: b('Nút xả có vi khuẩn, chạm xong mới rửa', 'The flush button has germs, so wash after'), correct: true,
                feedback: b('Rửa tay sau cùng thì tay mới sạch khi ra ngoài.', 'Washing last means your hands are clean when you leave.') },
              { text: b('Rửa tay trước thì bồn không còn nước xả', 'Washing first leaves no water to flush'), correct: false,
                feedback: b('Con rửa tay không làm bồn hết nước xả.', 'Washing your hands does not use up the flush water.') },
              { text: b('Thứ tự nào cũng sạch, miễn là làm đủ', 'Any order is clean if you do both'), correct: false,
                feedback: b('Rửa tay rồi mới bấm nút xả thì tay lại dính bẩn.', 'If you wash and then press the button, your hands get dirty again.') }
            ],
            explain: b('Xả nước, rồi rửa tay bằng xà phòng, rồi lau khô.', 'Flush, then wash with soap, then dry.')
          },
          {
            id: 's3ss-p6',
            type: 'mcq',
            kind: 'what-if',
            prompt: b('Sân trường vừa mưa xong còn đọng nhiều vũng nước trơn. Nếu các bạn vẫn chạy đuổi nhau thì sao?', 'After rain, the schoolyard has slippery puddles. What happens if kids still play tag?'),
            options: [
              { text: b('Chạy nhanh hơn vì mặt sân trơn láng hơn', 'They run faster because the yard is smooth'), correct: false,
                feedback: b('Sân trơn thì giày không bám được, càng dễ trượt ngã.', 'On a slick yard shoes cannot grip, so falls are more likely.') },
              { text: b('Dễ trượt chân ngã và làm ướt bẩn quần áo', 'They may slip, fall and get wet and dirty'), correct: true,
                feedback: b('Khi sân ướt, con nên đi bộ cẩn thận ở chỗ khô và chơi trò nhẹ nhàng.', 'When the yard is wet, walk carefully on dry areas and play calm games.') },
              { text: b('Không sao, vì giày thể thao bám sân rất chắc', 'Nothing, because sports shoes grip very well'), correct: false,
                feedback: b('Giày nào cũng có thể trượt trên sân ướt. Con đừng chạy đuổi ở đó.', 'Any shoes can slip on a wet yard. Do not play tag there.') }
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
            prompt: b('Hành lang đổ đầy nước. Một nhóm em lớp 1 đang chạy tới. Con làm gì trước tiên?', 'Water is all over the hallway. A group of first graders is running towards it. What do you do first?'),
            options: [
              { text: b('Chạy sang phòng bên để tìm thầy cô trước', 'Run to the room next door to find a teacher'), correct: false,
                feedback: b('Báo thầy cô là cần, nhưng các em sắp tới nơi. Con gọi các em dừng trước.', 'Telling a teacher matters, but they are almost there. Call them to stop first.') },
              { text: b('Đứng chỗ khô, gọi các em dừng lại ngay', 'Stand on a dry spot and call them to stop'), correct: true,
                feedback: b('Các em dừng lại rồi, con báo thầy cô để lau khô sàn.', 'Once they stop, tell a teacher so the floor gets dried.') },
              { text: b('Tự lấy giẻ lau hết nước trên sàn ngay', 'Grab a cloth and mop it all up yourself'), correct: false,
                feedback: b('Bước vào vũng nước, con cũng dễ trượt ngã.', 'Stepping into the water, you could slip too.') }
            ],
            explain: b('Ngăn người sắp gặp nguy trước, rồi báo người lớn.', 'First stop anyone about to get hurt, then tell an adult.')
          },
          {
            id: 's3ss-a2',
            type: 'mcq',
            kind: 'real-world',
            prompt: b('Giờ ra chơi, con thấy ổ cắm điện ở góc lớp bị nứt vỏ nhựa, lộ dây bên trong. Con làm gì?', 'At recess, you spot a cracked wall outlet in the classroom corner with exposed wires. What do you do?'),
            options: [
              { text: b('Tránh xa, nhắc bạn không chạm và báo thầy cô', 'Stay away, warn friends, tell teacher'), correct: true,
                feedback: b('Điện rất nguy hiểm; tuyệt đối không tự chạm mà phải báo người lớn ngay.', 'Electricity is dangerous; never touch it and report to an adult right away.') },
              { text: b('Lấy băng dính giấy dán tạm lên chỗ nứt đó', 'Tape over the cracked cover'), correct: false,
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
                feedback: b('Nhét rác vào bụi cây gây ô nhiễm và làm bẩn vườn trường.', 'Hiding rubbish in bushes pollutes the school garden.') }
            ],
            explain: b('Luôn bỏ rác vào thùng còn chỗ trống để giữ sân trường sạch sẽ, văn minh.', 'Always place litter inside a bin with space to keep the schoolyard clean.')
          },
          { id: 's3ss-a-connect', type: 'mcq', kind: 'connect',
            figure: { svg: figFireAlarm(), alt: ALT_ALARM },
            prompt: { vi: 'Ở bài Phòng tránh hoả hoạn, con đã học lối thoát khi có cháy. Lớp con ở tầng 3, chuông báo cháy reo. Con xuống bằng lối nào?', en: 'In the fire safety lesson, you learned how to escape a fire. Your class is on floor 3 and the fire alarm rings. How do you go down?' },
            options: [
              { text: { vi: 'Cầu thang bộ, đi theo hàng và theo cô', en: 'The stairs, in line, following your teacher' }, feedback: { vi: 'Đúng. Khi cháy, thang máy có thể mất điện. Đi cầu thang bộ theo hàng là an toàn nhất.', en: 'Right. In a fire the lift can lose power. Walking down the stairs in line is safest.' }, correct: true },
              { text: { vi: 'Thang máy, vì xuống sân nhanh hơn', en: 'The lift, because it goes down faster' }, feedback: { vi: 'Khi cháy, thang máy có thể dừng giữa chừng và đầy khói. Không đi thang máy.', en: 'In a fire a lift can stop halfway and fill with smoke. Never take the lift.' } },
              { text: { vi: 'Ở lại trong lớp, trốn dưới gầm bàn học', en: 'Stay in the classroom and hide under a desk' }, feedback: { vi: 'Trốn trong lớp thì khói tràn vào rất khó thoát. Phải theo cô ra ngoài.', en: 'Hiding in class traps you as smoke comes in. Follow your teacher outside.' } }
            ],
            explain: { vi: 'Khi có cháy: theo thầy cô, đi cầu thang bộ ra nơi an toàn, không dùng thang máy.', en: 'In a fire: follow your teacher down the stairs to a safe place, never the lift.' } },
          {
            id: 's3ss-a4',
            type: 'open',
            kind: 'real-world',
            prompt: b('Kể 2 việc con sẽ làm để giữ an toàn và sạch sẽ khi ở trường học.', 'Name 2 things you will do to stay safe and keep your school clean.'),
            points: [
              b('Đi cầu thang chậm, bám tay vịn, không xô đẩy hay chồm ra cửa sổ', 'Walk on stairs holding the rail; no pushing or leaning out windows'),
              b('Bỏ rác đúng thùng, xả nước và rửa tay xà phòng sau khi đi vệ sinh', 'Bin rubbish, flush toilets, and wash hands with soap'),
              b('Thấy đồ hỏng, sàn ướt hay ổ điện nứt thì tránh xa và báo thầy cô', 'Stay clear of broken items, wet floors, or cracked outlets and tell a teacher')
            ],
            model: b(
              'Ở trường con sẽ đi cầu thang chậm, bám tay vịn và không xô đẩy bạn. Con cũng bỏ rác đúng thùng, rửa tay xà phòng sau khi đi vệ sinh và báo ngay thầy cô nếu thấy đồ hỏng.',
              'At school I will walk slowly on stairs holding the rail and never push friends. I will also bin rubbish, wash hands with soap after the restroom, and tell a teacher if anything is broken.'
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
          { id: 's3ss-r5', front: b('Đi vệ sinh ở trường xong, con làm gì trước khi ra ngoài?', 'What do you do before leaving the school restroom?'),
            back: b('Xả nước sau khi dùng, không té nước ra sàn, bỏ giấy đúng thùng và rửa tay xà phòng.', 'Flush after use, keep the floor dry, bin paper properly, and wash with soap.') },
          { id: 's3ss-r6', front: b('Ở lớp học tầng cao cần nhớ quy tắc an toàn nào?', 'What safety rule matters in upper-floor classrooms?'),
            back: b('Không leo lên bàn ghế sát cửa sổ và không chồm người ra ngoài lan can.', 'Never climb furniture near windows or lean over balconies.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
