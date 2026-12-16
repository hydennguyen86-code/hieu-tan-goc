/* Lesson: s3-school-tradition — Truyền thống trường em (TN&XH 3 · Bài 6) */
(function (root) {
  'use strict';
  var KL = root.KL, card = KL.svg.card, t = KL.svg.t;
  var INK = '#1e293b', BLUE = '#1d4ed8', GREEN = '#15803d', ORANGE = '#c2410c', PURPLE = '#6d28d9';

  function q(vi, en) { return { vi: vi, en: en }; }
  function search(term) { return 'https://www.youtube.com/results?search_query=' + encodeURIComponent(term); }

  function figHook() {
    /* Dòng thời gian trường giả định (Ví dụ) */
    return card(
      '<rect x="10" y="10" width="380" height="222" rx="14" fill="#f8fafc" stroke="#94a3b8" stroke-width="2"/>' +
      t(200, 36, 'TRƯỜNG HOA MAI (VÍ DỤ)', 'HOA MAI SCHOOL (EXAMPLE)', { size: 18, weight: 800, fill: BLUE, anchor: 'middle' }) +
      '<line x1="48" y1="118" x2="352" y2="118" stroke="' + BLUE + '" stroke-width="4" stroke-linecap="round"/>' +
      '<circle cx="76" cy="118" r="8" fill="' + BLUE + '"/>' +
      '<circle cx="200" cy="118" r="8" fill="' + ORANGE + '"/>' +
      '<circle cx="324" cy="118" r="8" fill="' + GREEN + '"/>' +
      '<text x="76" y="102" text-anchor="middle" font-size="18" font-weight="800" fill="' + BLUE + '">1995</text>' +
      '<text x="200" y="102" text-anchor="middle" font-size="18" font-weight="800" fill="' + ORANGE + '">2010</text>' +
      '<text x="324" y="102" text-anchor="middle" font-size="18" font-weight="800" fill="' + GREEN + '">2026</text>' +
      t(76, 152, 'MỞ TRƯỜNG', 'FOUNDED', { size: 18, weight: 800, fill: BLUE, anchor: 'middle' }) +
      t(200, 152, 'ĐẠT CHUẨN', 'AWARDED', { size: 18, weight: 800, fill: ORANGE, anchor: 'middle' }) +
      t(324, 152, 'TIẾP NỐI', 'YOUR TURN', { size: 18, weight: 800, fill: GREEN, anchor: 'middle' }),
      242
    );
  }

  function figChainFind() {
    return card(
      '<rect x="10" y="10" width="380" height="202" rx="14" fill="#eff6ff" stroke="#60a5fa" stroke-width="2"/>' +
      '<rect x="28" y="34" width="156" height="86" rx="12" fill="#ffffff" stroke="' + BLUE + '" stroke-width="2.5"/>' +
      t(106, 70, 'HỎI THẦY CÔ', 'ASK TEACHERS', { size: 18, weight: 800, fill: BLUE, anchor: 'middle' }) +
      '<rect x="216" y="34" width="156" height="86" rx="12" fill="#ffffff" stroke="' + ORANGE + '" stroke-width="2.5"/>' +
      t(294, 70, 'BẢNG VÀNG', 'HONOR BOARD', { size: 18, weight: 800, fill: ORANGE, anchor: 'middle' }) +
      t(200, 160, 'TÌM HIỂU LỊCH SỬ TRƯỜNG', 'EXPLORE SCHOOL HISTORY', { size: 18, weight: 800, fill: INK, anchor: 'middle' }),
      222
    );
  }

  function figChainYear() {
    return card(
      '<rect x="10" y="10" width="380" height="202" rx="14" fill="#fff7ed" stroke="#fb923c" stroke-width="2"/>' +
      '<rect x="24" y="38" width="106" height="78" rx="10" fill="#ffffff" stroke="' + BLUE + '" stroke-width="2.5"/>' +
      t(77, 72, 'THÁNG 9', 'SEP', { size: 18, weight: 800, fill: BLUE, anchor: 'middle' }) +
      '<rect x="147" y="38" width="106" height="78" rx="10" fill="#ffffff" stroke="' + ORANGE + '" stroke-width="2.5"/>' +
      t(200, 72, '20/11', 'NOV 20', { size: 18, weight: 800, fill: ORANGE, anchor: 'middle' }) +
      '<rect x="270" y="38" width="106" height="78" rx="10" fill="#ffffff" stroke="' + GREEN + '" stroke-width="2.5"/>' +
      t(323, 72, 'THÁNG 3–5', 'MAR–MAY', { size: 18, weight: 800, fill: GREEN, anchor: 'middle' }) +
      t(200, 158, 'HOẠT ĐỘNG HẰNG NĂM', 'ANNUAL EVENTS', { size: 18, weight: 800, fill: INK, anchor: 'middle' }),
      222
    );
  }

  function figChainKeep() {
    return card(
      '<rect x="10" y="10" width="380" height="202" rx="14" fill="#f0fdf4" stroke="#4ade80" stroke-width="2"/>' +
      '<rect x="28" y="34" width="156" height="86" rx="12" fill="#ffffff" stroke="' + GREEN + '" stroke-width="2.5"/>' +
      t(106, 70, 'HỌC CHĂM', 'STUDY WELL', { size: 18, weight: 800, fill: GREEN, anchor: 'middle' }) +
      '<rect x="216" y="34" width="156" height="86" rx="12" fill="#ffffff" stroke="' + PURPLE + '" stroke-width="2.5"/>' +
      t(294, 70, 'GIỮ TRƯỜNG SẠCH', 'KEEP TIDY', { size: 18, weight: 800, fill: PURPLE, anchor: 'middle' }) +
      t(200, 160, 'MỖI BẠN ĐỀU GÓP SỨC', 'EVERY STUDENT HELPS', { size: 18, weight: 800, fill: INK, anchor: 'middle' }),
      222
    );
  }

  function figSummary() {
    return card(
      '<rect x="10" y="10" width="380" height="236" rx="14" fill="#f8fafc" stroke="#94a3b8" stroke-width="2"/>' +
      '<rect x="26" y="28" width="164" height="86" rx="12" fill="#dbeafe" stroke="' + BLUE + '" stroke-width="2.5"/>' +
      t(108, 66, 'LỊCH SỬ TRƯỜNG', 'SCHOOL STORY', { size: 18, weight: 800, fill: BLUE, anchor: 'middle' }) +
      '<rect x="210" y="28" width="164" height="86" rx="12" fill="#fff7ed" stroke="' + ORANGE + '" stroke-width="2.5"/>' +
      t(292, 66, 'LỊCH NĂM HỌC', 'YEAR EVENTS', { size: 18, weight: 800, fill: ORANGE, anchor: 'middle' }) +
      '<rect x="26" y="134" width="348" height="88" rx="12" fill="#dcfce7" stroke="' + GREEN + '" stroke-width="2.5"/>' +
      t(200, 170, 'GIỮ GÌN TRUYỀN THỐNG', 'KEEP TRADITIONS', { size: 18, weight: 800, fill: GREEN, anchor: 'middle' }),
      256
    );
  }

  function figConnectSafety() {
    return card(
      '<rect x="10" y="10" width="380" height="202" rx="14" fill="#f0fdf4" stroke="#16a34a" stroke-width="2"/>' +
      '<rect x="30" y="34" width="154" height="86" rx="12" fill="#ffffff" stroke="' + BLUE + '" stroke-width="2.5"/>' +
      t(107, 70, 'HỘI KHOẺ', 'SPORTS DAY', { size: 18, weight: 800, fill: BLUE, anchor: 'middle' }) +
      '<rect x="216" y="34" width="154" height="86" rx="12" fill="#ffffff" stroke="' + GREEN + '" stroke-width="2.5"/>' +
      t(293, 70, 'KHỞI ĐỘNG', 'WARM UP', { size: 18, weight: 800, fill: GREEN, anchor: 'middle' }) +
      t(200, 160, 'VUI HỘI TRƯỜNG AN TOÀN', 'SAFE SCHOOL FESTIVALS', { size: 18, weight: 800, fill: INK, anchor: 'middle' }),
      222
    );
  }

  function figConnectComm() {
    return card(
      '<rect x="10" y="10" width="380" height="202" rx="14" fill="#eff6ff" stroke="#2563eb" stroke-width="2"/>' +
      '<rect x="30" y="34" width="154" height="86" rx="12" fill="#ffffff" stroke="' + ORANGE + '" stroke-width="2.5"/>' +
      t(107, 70, 'NGÀY HỘI SÁCH', 'BOOK DAY', { size: 18, weight: 800, fill: ORANGE, anchor: 'middle' }) +
      '<rect x="216" y="34" width="154" height="86" rx="12" fill="#ffffff" stroke="' + GREEN + '" stroke-width="2.5"/>' +
      t(293, 70, 'TẶNG SÁCH BẠN', 'SHARE BOOKS', { size: 18, weight: 800, fill: GREEN, anchor: 'middle' }) +
      t(200, 160, 'TRUYỀN THỐNG GẮN CỘNG ĐỒNG', 'TRADITION & COMMUNITY', { size: 18, weight: 800, fill: INK, anchor: 'middle' }),
      222
    );
  }

  KL.registerLesson({
    id: 's3-school-tradition',
    version: 1,
    minutes: 20,
    summary: q(
      'Truyền thống của trường có phải chỉ là chuyện ngày xưa, hay chính con hôm nay cũng góp phần tạo nên?',
      'Are school traditions only about the past, or do your actions today help build them too?'
    ),
    terms: [
      { vi: 'Truyền thống nhà trường', en: 'School tradition', note: q('Những nét đẹp, thành tích và hoạt động tốt được giữ gìn qua nhiều năm.', 'Good habits, awards, and annual events kept across many years.') },
      { vi: 'Phòng truyền thống', en: 'School history room', note: q('Nơi trưng bày ảnh, giấy khen, cúp và kỉ vật của trường.', 'A room displaying school photos, awards, and keepsakes.') },
      { vi: 'Hoạt động thường niên', en: 'Annual school event', note: q('Các ngày hội diễn ra hằng năm như khai giảng, 20/11, hội khoẻ.', 'Yearly celebrations like Opening Day, Teachers’ Day, and Sports Day.') }
    ],
    videos: [
      { kind: 'video', lang: 'vi', source: 'THẦY LIÊM', verified: '2026-12-16', title: q('Phòng truyền thống và hoạt động của trường', 'The school history room and school events'), url: 'https://www.youtube.com/watch?v=-zKFMXMDyzU' },
      { kind: 'video', lang: 'vi', source: 'Ông Giáo Vlog', verified: '2026-12-16', title: q('Tên trường, năm thành lập và thành tích', 'School name, founding year and achievements'), url: 'https://www.youtube.com/watch?v=RUm63L7wVyY' },
      { kind: 'video', lang: 'vi', source: 'THẦY KIỆT', verified: '2026-12-16', title: q('Ngày hội trong năm học và giữ gìn truyền thống', 'School-year festivals and keeping traditions'), url: 'https://www.youtube.com/watch?v=vmvaYh3xPJk' },
      { kind: 'search', lang: 'en', source: 'YouTube', title: q('Truyền thống và lễ hội trường học (EN)', 'School traditions and spirit days for kids'), url: search('school traditions and community for kids grade 3') },
      { kind: 'search', lang: 'en', source: 'YouTube', title: q('Cách trở thành học sinh tích cực ở trường (EN)', 'Being a good citizen at school for kids'), url: search('being a good citizen at school for kids') }
    ],
    steps: {
      hook: {
        scenario: q(
          'Tham quan phòng truyền thống của Trường Tiểu học Hoa Mai (ví dụ), Hùng thấy ảnh khai giảng từ năm 1995 và nhiều giấy khen. Hùng nghĩ truyền thống chỉ là chuyện của các anh chị ngày xưa.',
          'Visiting the history room of Hoa Mai Primary School (example), Hung sees 1995 photos and awards. He thinks traditions are only about past students.'
        ),
        figure: {
          svg: figHook(),
          alt: q('Dòng thời gian ví dụ của Trường Hoa Mai từ năm thành lập 1995, đạt chuẩn 2010 đến năm 2026 học sinh hôm nay tiếp nối.', 'Example timeline of Hoa Mai School from founding in 1995 to awards in 2010 and today’s students continuing it in 2026.')
        },
        prompt: q('Theo con, học sinh lớp 3 hôm nay có góp phần vào truyền thống của trường không?', 'Do Grade 3 students today help build their school’s traditions?'),
        options: [
          { text: q('Không, truyền thống chỉ gồm các giấy khen từ ngày xưa.', 'No, traditions only include old awards from the past.') },
          { text: q('Có, qua việc học chăm, giữ trường sạch và tham gia hoạt động.', 'Yes, by studying well, keeping school clean, and joining events.') },
          { text: q('Chỉ những bạn đoạt huy chương vàng mới được góp phần.', 'Only students who win gold medals can contribute.') }
        ],
        answer: 1,
        reveal: q(
          'Truyền thống là dòng chảy nối tiếp từ trước đến nay: mỗi việc tốt con làm hằng ngày đều góp phần làm đẹp thêm truyền thống trường.',
          'Traditions flow from the past into today: every good habit you practise helps keep your school proud.'
        )
      },
      explore: {
        intro: q('Con hãy xếp 5 hoạt động truyền thống quen thuộc của năm học vào đúng tháng diễn ra nhé.', 'Match all 5 annual school events to the month when they take place.'),
        widget: 's3-school-tradition/school-calendar',
        tasks: [
          { id: 't-sem1', auto: true, text: q('Xếp đúng 2 hoạt động học kì I (Tháng 9 và Tháng 11)', 'Place both Term 1 events (Sep and Nov) right') },
          { id: 't-sem2', auto: true, text: q('Xếp đúng 3 hoạt động học kì II (Tháng 3, 4, 5)', 'Place all 3 Term 2 events (Mar, Apr, May) right') },
          { id: 't-all', auto: true, text: q('Hoàn thành đủ lịch 5 hoạt động năm học', 'Complete all 5 school-year events correctly') }
        ]
      },
      why: {
        blocks: [
          { type: 'text', text: q('**Truyền thống trường em** là lịch sử, thành tích và việc tốt thầy trò giữ gìn.', '**School traditions** include history, awards, and positive events kept alive across generations.') },
          {
            type: 'chain',
            title: q('Tìm hiểu và giữ gìn truyền thống trường', 'Learning about and keeping school traditions'),
            items: [
              {
                svg: figChainFind(),
                alt: q('Hỏi thầy cô và xem bảng thành tích, phòng truyền thống để biết lịch sử trường.', 'Asking teachers and reading the honor board to learn school history.'),
                text: q('Tìm hiểu bằng cách hỏi thầy cô và xem bảng thành tích.', 'Learn by asking teachers and checking the honor board.')
              },
              {
                svg: figChainYear(),
                alt: q('Các mốc sự kiện trong năm học: Khai giảng tháng 9, 20/11, Hội khoẻ và Tổng kết tháng 3 đến tháng 5.', 'Annual milestones: Sep Opening, Nov 20 Teachers’ Day, and Mar to May events.'),
                text: q('Trường có nhiều ngày hội hằng năm như khai giảng, 20/11.', 'Schools celebrate annual days like Opening Day and Nov 20.')
              },
              {
                svg: figChainKeep(),
                alt: q('Học sinh học chăm và giữ gìn sân trường sạch đẹp.', 'Students studying well and keeping the schoolyard tidy.'),
                text: q('Mỗi học sinh đều góp sức khi học chăm, giữ trường sạch.', 'Every student contributes by learning well and keeping school clean.')
              }
            ]
          },
          {
            type: 'callout',
            kind: 'myth',
            text: q('**“Chỉ học sinh giỏi nhất mới góp vào truyền thống.”** Sai! Giữ vệ sinh, lễ phép và đoàn kết đều là truyền thống quý.', '**“Only top-scoring students build traditions.”** No! Kindness, tidiness, and teamwork are valued traditions too.')
          },
          {
            type: 'check',
            question: {
              id: 's3st-c1',
              type: 'mcq',
              kind: 'explain',
              prompt: q('Cách nào giúp con tìm hiểu chính xác năm thành lập và thành tích của trường?', 'How can you accurately learn your school’s founding year and achievements?'),
              options: [
                {
                  text: q('Hỏi thầy cô hoặc xem bảng thành tích.', 'Ask teachers or read the honor board.'),
                  feedback: q('Đúng! Thầy cô, phòng truyền thống và bảng thành tích là nguồn thông tin tin cậy.', 'Right! Teachers, the history room, and honor boards give reliable facts.'),
                  correct: true
                },
                {
                  text: q('Tự đoán đại một con số năm bất kì rồi ghi ngay vào vở bài tập.', 'Guess any random year by yourself and write it into your notebook.'),
                  feedback: q('Đoán mò sẽ sai sự thật lịch sử của trường.', 'Guessing gives inaccurate history.'),
                  correct: false
                },
                {
                  text: q('Chờ đến khi lên lớp 5 mới được tìm hiểu về trường.', 'Wait until Grade 5 before learning about your school.'),
                  feedback: q('Ngay từ lớp 3 con đã có thể tìm hiểu và tự hào về truyền thống trường mình.', 'You can learn about and take pride in your school right now in Grade 3.'),
                  correct: false
                }
              ],
              explain: q('Hỏi thầy cô, xem phòng truyền thống hoặc bảng tin nhà trường là cách tìm hiểu chính xác nhất.', 'Asking teachers or checking the school history room is the most reliable way.')
            }
          }
        ]
      },
      summary: {
        figure: {
          svg: figSummary(),
          alt: q('Tóm tắt ba nội dung: lịch sử trường, lịch hoạt động năm học và giữ gìn phát huy truyền thống.', 'Summary of school story, annual events, and keeping traditions alive.')
        },
        links: [
          {
            lesson: 's3-school-safety',
            note: q('Khi tham gia Hội khoẻ Phù Đổng hay văn nghệ trường, con luôn tuân thủ nội quy an toàn.', 'During school sports days and performances, always follow safety rules.')
          },
          {
            lesson: 's3-community-action',
            note: q('Các phong trào quyên góp sách, trồng cây ở trường cũng là cầu nối đẹp với cộng đồng.', 'School book drives and tree-planting events also connect your school with the community.')
          }
        ],
        keyPoints: [
          { svg: figChainFind(), alt: q('Tìm hiểu truyền thống trường', 'Learn school history'), text: q('Hỏi thầy cô, xem phòng truyền thống.', 'Ask teachers, visit history room.') },
          { svg: figChainYear(), alt: q('Hoạt động hằng năm', 'Annual events'), text: q('Nhớ khai giảng, 20/11, hội khoẻ.', 'Remember key school events.') },
          { svg: figChainKeep(), alt: q('Giữ gìn truyền thống', 'Keep traditions'), text: q('Học chăm, lễ phép, giữ sạch trường.', 'Study well, stay polite and tidy.') }
        ]
      },
      practice: {
        questions: [
          {
            id: 's3st-p1',
            type: 'mcq',
            kind: 'explain',
            prompt: q('Hoạt động nào sau đây là nét truyền thống diễn ra vào ngày 20/11 hằng năm tại các trường học Việt Nam?', 'Which traditional event happens every year on November 20 in Vietnamese schools?'),
            options: [
              {
                text: q('Ngày Nhà giáo Việt Nam, tri ân thầy cô.', 'Vietnamese Teachers’ Day, thanking teachers.'),
                feedback: q('Đúng! Ngày 20/11 là dịp học sinh bày tỏ lòng biết ơn thầy cô giáo.', 'Right! November 20 celebrates and thanks teachers.'),
                correct: true
              },
              {
                text: q('Lễ Khai giảng toàn trường đón học sinh lớp 1 vào đầu năm học mới.', 'School Opening Ceremony welcoming Grade 1 students at the start of the year.'),
                feedback: q('Lễ Khai giảng diễn ra vào đầu tháng 9 (ngày 5/9), không phải tháng 11.', 'Opening Day is in early September, not November.'),
                correct: false
              },
              {
                text: q('Lễ Tổng kết năm học và bắt đầu kì nghỉ hè.', 'End-of-Year Ceremony starting summer break.'),
                feedback: q('Lễ Tổng kết năm học diễn ra vào cuối tháng 5.', 'The Closing Ceremony takes place in late May.'),
                correct: false
              }
            ],
            explain: q('Ngày 20/11 hằng năm là Ngày Nhà giáo Việt Nam, truyền thống tôn sư trọng đạo của trường học.', 'November 20 is Vietnamese Teachers’ Day, a cherished school tradition.')
          },
          {
            id: 's3st-p2',
            type: 'mcq',
            kind: 'find-error',
            prompt: q('Khi lớp đi thăm phòng truyền thống, Toàn nói: “Cúp và giấy khen cũ rồi, chạm tay vào viết tên mình lên cho vui.” Toàn sai ở đâu?', 'During a history room visit, Toan says: “These trophies are old, let’s write our names on them for fun.” What is wrong?'),
            options: [
              {
                text: q('Hiện vật truyền thống phải giữ nguyên vẹn, không vẽ bậy.', 'School keepsakes must stay intact with no writing on them.'),
                feedback: q('Chính xác! Giữ gìn hiện vật thể hiện sự tôn trọng công sức của các thế hệ thầy trò.', 'Right! Preserving exhibits shows respect for past teachers and students.'),
                correct: true
              },
              {
                text: q('Toàn nên mượn bút màu đẹp hơn thay vì bút bi để viết tên mình lên chiếc cúp.', 'Toan should borrow bright colored markers instead of pens to sign the old trophy.'),
                feedback: q('Dù dùng bút nào cũng tuyệt đối không được viết vẽ lên hiện vật của trường.', 'You must never write on school displays with any pen or marker.'),
                correct: false
              },
              {
                text: q('Toàn chỉ được phép viết tên lên giấy khen chứ không viết lên cúp.', 'Toan may write on certificates but not on trophies.'),
                feedback: q('Cả giấy khen, ảnh và cúp đều là kỉ vật chung cần bảo vệ.', 'Certificates, photos, and trophies are all shared keepsakes to protect.'),
                correct: false
              }
            ],
            explain: q('Khi tham quan phòng truyền thống, con cần giữ trật tự, quan sát và không tự ý chạm hay làm hỏng hiện vật.', 'In a history room, stay orderly and never touch or damage exhibits.')
          },
          {
            id: 's3st-p3',
            type: 'mcq',
            kind: 'what-if',
            prompt: q('Trường phát động tuần lễ “Trường em xanh – sạch – đẹp” chào mừng ngày thành lập trường. Nếu con thấy vỏ hộp sữa rơi trên sân trường, con nên làm gì?', 'During a “Green, Clean School” week for the school anniversary, you spot a milk carton on the yard. What should you do?'),
            options: [
              {
                text: q('Nhặt bỏ đúng thùng rác rồi rửa tay sạch sẽ.', 'Pick it up into the trash bin and wash your hands.'),
                feedback: q('Đúng! Hành động nhỏ này trực tiếp góp phần giữ truyền thống trường sạch đẹp.', 'Right! This small habit directly keeps the school clean and proud.'),
                correct: true
              },
              {
                text: q('Đá vỏ hộp sang góc sân lớp khác để sân lớp mình trông sạch.', 'Kick the carton toward another class’s area.'),
                feedback: q('Đá rác sang chỗ khác vẫn làm bẩn sân trường chung.', 'Kicking litter elsewhere still dirties the shared schoolyard.'),
                correct: false
              },
              {
                text: q('Để nguyên vì đó không phải vỏ hộp sữa do con vứt ra.', 'Leave it there because you did not drop it.'),
                feedback: q('Giữ trường sạch là việc chung của mọi học sinh.', 'Keeping the school clean is everyone’s shared pride.'),
                correct: false
              }
            ],
            explain: q('Nhặt rác bỏ đúng nơi quy định và rửa tay sạch là cách thiết thực để giữ gìn truyền thống trường.', 'Putting litter in the bin and washing hands keeps the school clean and healthy.')
          },
          {
            id: 's3st-p4',
            type: 'numeric',
            kind: 'compute',
            prompt: q('Trường Tiểu học Hoa Mai (ví dụ) thành lập năm 1995. Đến năm 2025, trường đã tròn bao nhiêu năm thành lập?', 'Hoa Mai Primary School (example) was founded in 1995. By 2025, how many years old is the school?'),
            answer: 30,
            tolerance: 0,
            unit: q('năm', 'years'),
            commonErrors: [
              { value: 20, feedback: q('Con trừ lại nhé: 2025 − 1995 = 30 năm.', 'Subtract again: 2025 − 1995 = 30 years.') },
              { value: 40, feedback: q('2025 − 1995 = 30 năm, chưa đến 40 năm.', '2025 − 1995 = 30 years, not 40.') }
            ],
            wrongFeedback: q('Lấy năm sau trừ năm thành lập: 2025 − 1995.', 'Subtract founding year from 2025: 2025 − 1995.'),
            explain: q('2025 − 1995 = 30 năm thành lập.', '2025 − 1995 = 30 years.')
          },
          {
            id: 's3st-p5',
            type: 'mcq',
            kind: 'connect',
            prompt: q('Kết nối bài Giữ an toàn ở trường: trong Hội khoẻ Phù Đổng của trường, việc nào giúp con tham gia thi chạy an toàn?', 'Connecting to School Safety: during School Sports Day, what keeps you safe before running a race?'),
            figure: {
              svg: figConnectSafety(),
              alt: q('Tham gia Hội khoẻ Phù Đổng cần khởi động kĩ và tuân theo hướng dẫn an toàn.', 'Joining School Sports Day safely by warming up and following rules.')
            },
            options: [
              {
                text: q('Khởi động kĩ theo thầy cô, đi giày vừa chân và không chen lấn.', 'Warm up with teachers, wear proper shoes, and avoid pushing.'),
                feedback: q('Đúng! Khởi động và giữ trật tự giúp tránh bong gân, té ngã khi vận động.', 'Right! Warming up and staying orderly prevents sprains and falls.'),
                correct: true
              },
              {
                text: q('Chạy ngay hết tốc lực mà không cần khởi động cho khỏi tốn sức.', 'Sprint at full speed without warming up to save energy.'),
                feedback: q('Không khởi động rất dễ bị chuột rút hoặc chấn thương cơ khớp.', 'Skipping warm-ups easily causes cramps or muscle injuries.'),
                correct: false
              },
              {
                text: q('Chen lấn xô đẩy bạn bên cạnh để giành vị trí xuất phát đầu tiên.', 'Push classmates aside to get the front starting spot.'),
                feedback: q('Chen lấn gây té ngã và trái với tinh thần thể thao đoàn kết.', 'Pushing causes falls and breaks fair-play spirit.'),
                correct: false
              }
            ],
            explain: q('Khởi động kĩ, đi giày phù hợp và giữ trật tự giúp ngày hội thể thao vừa vui vừa an toàn.', 'Warming up, wearing good shoes, and staying orderly keep sports day fun and safe.')
          }
        ]
      },
      apply: {
        intro: q('Con hãy áp dụng tinh thần giữ gìn truyền thống trường vào các hoạt động thực tế nhé.', 'Apply school pride and safety to real school events.'),
        questions: [
          {
            id: 's3st-a1',
            type: 'mcq',
            kind: 'real-world',
            prompt: q('Kết thúc buổi lễ kỉ niệm đông người trên sân trường, cả trường di chuyển ra về qua cầu thang và cổng. Con nên làm gì để giữ an toàn?', 'After a crowded school celebration in the yard, everyone heads out via stairs and gates. What keeps you safe?'),
            options: [
              {
                text: q('Xếp hàng theo lớp, đi chậm và bám tay vịn.', 'Line up with your class and hold the handrail.'),
                feedback: q('Chính xác! Đi hàng ngũ trật tự giúp phòng tránh xô đẩy và trượt ngã nơi đông người.', 'Right! Walking calmly in line prevents crowding and falls.'),
                correct: true
              },
              {
                text: q('Chạy thật nhanh lách qua dòng bạn đang đi để ra khỏi cổng trường trước tiên.', 'Run fast and weave through the crowded line of classmates to reach the gate first.'),
                feedback: q('Chạy chen lấn lúc đông người rất dễ vấp ngã dây chuyền nguy hiểm.', 'Running through crowds risks dangerous falls.'),
                correct: false
              },
              {
                text: q('Ngồi trượt dọc theo tay vịn cầu thang cho nhanh xuống sân.', 'Slide down the stair handrail to get downstairs faster.'),
                feedback: q('Trượt tay vịn cầu thang có thể ngã từ trên cao gây thương tích nặng.', 'Sliding on handrails risks serious falls from height.'),
                correct: false
              }
            ],
            explain: q('Đi theo hàng ngũ, không chen lấn khi dự lễ hội đông người là quy tắc an toàn quan trọng ở trường.', 'Staying in line and never pushing during crowded events is a vital school safety rule.')
          },
          {
            id: 's3st-a2',
            type: 'mcq',
            kind: 'connect',
            prompt: q('Kết nối bài Hoạt động kết nối với cộng đồng: nhân Ngày hội Đọc sách của trường, lớp phát động quyên góp sách truyện cũ tặng các bạn vùng xa. Con nên chuẩn bị thế nào?', 'Connecting to Community Action: on School Book Day, your class collects used storybooks for students in remote areas. How should you prepare?'),
            figure: {
              svg: figConnectComm(),
              alt: q('Ngày hội Đọc sách gắn kết với hoạt động tặng sách cho các bạn nhỏ.', 'School Book Day connecting with sharing books for other children.')
            },
            options: [
              {
                text: q('Chọn sách sạch, nguyên vẹn và xin phép bố mẹ.', 'Pick clean, intact books with parents’ consent.'),
                feedback: q('Đúng! Tặng sách sạch đẹp thể hiện sự trân trọng người nhận và tiếp nối truyền thống nhân ái.', 'Right! Donating clean, intact books shows respect and continues a caring tradition.'),
                correct: true
              },
              {
                text: q('Gom những quyển vở đã viết kín chữ và rách nhiều trang mang lên lớp nộp.', 'Gather old notebooks that are completely filled in and torn to hand in to class.'),
                feedback: q('Sách tặng cần còn đọc được và sạch sẽ để các bạn dùng thật sự hữu ích.', 'Donated books should be readable and clean so others can truly enjoy them.'),
                correct: false
              },
              {
                text: q('Lấy sách mới mua của anh chị ở nhà đem tặng mà không hỏi ý kiến.', 'Take siblings’ new books to donate without asking them.'),
                feedback: q('Con cần xin phép chủ sở hữu và người lớn trước khi quyên góp đồ dùng.', 'Always ask permission from owners and parents before donating.'),
                correct: false
              }
            ],
            explain: q('Quyên góp sách sạch, nguyên vẹn với sự đồng ý của người lớn vừa giữ truyền thống trường vừa sẻ chia với cộng đồng.', 'Donating clean, intact books with parents’ consent honors both school tradition and community care.')
          },
          {
            id: 's3st-a3',
            type: 'open',
            kind: 'real-world',
            prompt: q('Con hãy kể 2 việc làm cụ thể mà một học sinh lớp 3 có thể thực hiện hằng tuần để giữ gìn và làm đẹp thêm truyền thống trường em.', 'Describe 2 specific weekly actions a Grade 3 student can do to keep and strengthen school traditions.'),
            points: [
              { vi: 'Nêu ít nhất 2 việc thiết thực (đi học đúng giờ, giữ sạch lớp, lễ phép).', en: 'Name at least 2 practical actions (punctuality, studying well, binning trash, politeness, helping peers).' },
              { vi: 'Giải thích ngắn gọn vì sao việc đó làm trường thêm đẹp hoặc đáng tự hào.', en: 'Briefly explain how those actions make the school better or prouder.' }
            ],
            model: q(
              'Hằng tuần con có thể đi học đúng giờ, giữ gìn sách vở và trực nhật lớp sạch sẽ; ngoài ra con lễ phép chào hỏi thầy cô và hoà đồng giúp đỡ bạn bè. Những việc nhỏ đều đặn giúp lớp học văn minh và giữ đẹp truyền thống của trường.',
              'Each week I can arrive on time, keep my class tidy during cleaning duty, greet teachers politely, and help classmates kindly. Steady small habits keep our school proud and welcoming.'
            ),
            explain: q('Truyền thống nhà trường được nuôi dưỡng từ chính những thói quen tốt hằng ngày của mỗi học sinh.', 'School traditions grow from every student’s daily positive habits.')
          }
        ]
      },
      review: {
        cards: [
          { id: 's3st-r1', front: q('Truyền thống nhà trường gồm những gì?', 'What makes up school traditions?'), back: q('Lịch sử thành lập, các thành tích và hoạt động tốt đẹp được giữ gìn qua nhiều năm.', 'Founding history, achievements, and positive events kept across years.') },
          { id: 's3st-r2', front: q('Con tìm hiểu truyền thống trường bằng cách nào?', 'How can you learn about your school’s traditions?'), back: q('Hỏi thầy cô, tham quan phòng truyền thống, đọc bảng thành tích.', 'Ask teachers, visit the history room, and read the honor board.') },
          { id: 's3st-r3', front: q('Lễ Khai giảng và Ngày Nhà giáo diễn ra vào tháng mấy?', 'Which months are Opening Day and Teachers’ Day?'), back: q('Khai giảng vào Tháng 9; Ngày Nhà giáo Việt Nam vào Tháng 11 (20/11).', 'Opening Day in September; Teachers’ Day in November (Nov 20).') },
          { id: 's3st-r4', front: q('Khi thăm phòng truyền thống, con cần giữ thái độ thế nào?', 'How should you behave in the school history room?'), back: q('Giữ trật tự, lắng nghe và không tự ý chạm hay vẽ lên hiện vật.', 'Stay orderly, listen carefully, and never touch or mark exhibits.') },
          { id: 's3st-r5', front: q('Học sinh lớp 3 góp phần giữ gìn truyền thống bằng cách nào?', 'How do Grade 3 students keep school traditions alive?'), back: q('Học chăm, lễ phép, giữ trường sạch và tích cực tham gia hoạt động.', 'Study well, stay polite, keep school clean, and join events.') },
          { id: 's3st-r6', front: q('Khi dự lễ hội đông người ở trường, quy tắc an toàn là gì?', 'What is the safety rule at crowded school events?'), back: q('Xếp hàng ngay ngắn theo lớp, không chạy chen lấn hay trượt tay vịn.', 'Line up with your class, never push or slide on stair rails.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
