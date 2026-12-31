/* Lesson: s3-school-tradition — Truyền thống trường em (TN&XH 3 · Bài 6) */
(function (root) {
  'use strict';
  var KL = root.KL, card = KL.svg.card;
  var INK = '#1e293b', BLUE = '#1d4ed8', GREEN = '#15803d', ORANGE = '#c2410c', PURPLE = '#6d28d9';

  function q(vi, en) { return { vi: vi, en: en }; }
  function search(term) { return 'https://www.youtube.com/results?search_query=' + encodeURIComponent(term); }
  function bi(x, y, vi, en, opt) {
    /* tiếng Việt 22, tiếng Anh 18, hai dòng cách nhau 25 */
    opt = opt || {};
    var fill = opt.fill || INK, anc = opt.anchor || 'middle';
    return '<g class="bi-svg"><text class="vi" x="' + x + '" y="' + y + '" text-anchor="' + anc + '" font-size="22" font-weight="800" fill="' + fill + '">' + vi + '</text>' +
      '<text class="en" x="' + x + '" y="' + (y + 25) + '" text-anchor="' + anc + '" font-size="18" font-weight="700" fill="' + fill + '">' + en + '</text></g>';
  }
  function num(x, y, txt, color, size) {
    return '<text x="' + x + '" y="' + y + '" text-anchor="middle" font-size="' + (size || 22) + '" font-weight="800" fill="' + color + '">' + txt + '</text>';
  }
  function frame(x, y, w, h, fill, stroke) {
    return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="12" fill="' + fill + '" stroke="' + stroke + '" stroke-width="2.5"/>';
  }

  /* ---------- hình vẽ nhỏ dùng chung ---------- */
  /* người: tâm đầu ở (x, y), chân ở y + 72; arms là đường vẽ hai tay tính từ (x, y) */
  function person(x, y, shirt, arms, longHair) {
    return '<g class="person" transform="translate(' + x + ' ' + y + ')">' +
      (longHair ? '<path d="M-16,-2 a16,16 0 0 1 32,0 v18 h-32 z" fill="#3f2a1d"/>' : '') +
      '<path d="M-6,48 V72 M6,48 V72" stroke="#334155" stroke-width="7" stroke-linecap="round"/>' +
      '<path d="M-11,16 h22 l5,34 h-32 z" fill="' + shirt + '" stroke="' + INK + '" stroke-width="2" stroke-linejoin="round"/>' +
      '<path d="' + (arms || 'M-10,20 L-20,40 M10,20 L20,40') + '" fill="none" stroke="#f2b98a" stroke-width="6" stroke-linecap="round"/>' +
      '<circle r="14" fill="#fcd9b6" stroke="' + INK + '" stroke-width="2"/>' +
      '<path d="M-14,-2 a14,14 0 0 1 28,0 q-14,-9 -28,0 z" fill="#3f2a1d"/>' +
      '<circle cx="-5" cy="2" r="1.8" fill="' + INK + '"/><circle cx="5" cy="2" r="1.8" fill="' + INK + '"/>' +
      '<path d="M-4,7 q4,4 8,0" fill="none" stroke="' + INK + '" stroke-width="2" stroke-linecap="round"/></g>';
  }
  function trophy(x, y) {   /* cúp: tâm ở (x, y), cao 44 */
    return '<g transform="translate(' + x + ' ' + y + ')" stroke="#a16207" stroke-width="2.5">' +
      '<path d="M-14,-16 h-8 q0,16 11,17 M14,-16 h8 q0,16 -11,17" fill="none"/>' +
      '<path d="M-14,-22 h28 q0,26 -10,29 v7 h-8 v-7 q-10,-3 -10,-29 z" fill="#facc15"/>' +
      '<rect x="-12" y="14" width="24" height="8" rx="2" fill="#d97706"/></g>';
  }
  function award(x, y) {   /* giấy khen: tâm ở (x, y) */
    return '<g transform="translate(' + x + ' ' + y + ')"><rect x="-34" y="-24" width="68" height="48" rx="3" fill="#fffbeb" stroke="#a16207" stroke-width="3"/>' +
      '<path d="M-16,-12 h32 M-24,-2 h48 M-24,8 h24" stroke="#d97706" stroke-width="3" stroke-linecap="round"/><circle cx="18" cy="12" r="7" fill="#dc2626"/></g>';
  }
  function school(x, y) {   /* ngôi trường: chân nhà ở y, rộng 72 */
    return '<g transform="translate(' + x + ' ' + y + ')" stroke="' + INK + '" stroke-width="2" stroke-linejoin="round">' +
      '<path d="M0,-52 V-68" fill="none"/><path d="M1,-68 h16 v10 h-16 z" fill="#dc2626"/>' +
      '<path d="M-36,-30 L0,-52 L36,-30 z" fill="#f97316"/><path d="M-32,-30 h64 v30 h-64 z" fill="#fef3c7"/>' +
      '<path d="M-7,-18 h14 v18 h-14 z" fill="#92400e"/><path d="M-26,-22 h12 v11 h-12 z M14,-22 h12 v11 h-12 z" fill="#7dd3fc"/></g>';
  }
  function book(x, y, color) {   /* quyển sách nằm ngang, rộng 60, cao 14 */
    return '<g transform="translate(' + x + ' ' + y + ')" stroke="' + INK + '" stroke-width="2"><path d="M0,0 h60 v14 h-60 q-6,-7 0,-14 z" fill="' + color + '"/><path d="M6,7 h50" stroke="#ffffff"/></g>';
  }
  function medal(x, y) {
    return '<path d="M' + (x - 12) + ',' + (y - 28) + ' L' + x + ',' + (y - 8) + ' L' + (x + 12) + ',' + (y - 28) + '" fill="none" stroke="#dc2626" stroke-width="7"/>' +
      '<circle cx="' + x + '" cy="' + (y + 6) + '" r="15" fill="#facc15" stroke="#a16207" stroke-width="2.5"/>';
  }
  function broom(x, y) {   /* chổi: cán ở (x, y), đầu chổi ở (x + 30, y + 44) */
    return '<path d="M' + x + ',' + y + ' l26,36" stroke="#92400e" stroke-width="5" stroke-linecap="round"/>' +
      '<path d="M' + (x + 20) + ',' + (y + 38) + ' l12,-8 l16,20 l-18,6 z" fill="#facc15" stroke="#a16207" stroke-width="2" stroke-linejoin="round"/>';
  }
  function asking(x, y) {   /* bạn nhỏ hỏi cô giáo */
    return person(x - 34, y, '#60a5fa', 'M-10,20 L-18,40 M10,20 L22,10') + person(x + 36, y - 8, '#f472b6', 'M-10,20 L-22,30 M10,20 L20,40', true) +
      num(x, y - 14, '?', ORANGE, 28);
  }
  function board(x, y) {   /* bảng vàng: khung có cúp và hai ngôi sao */
    var star = function (sx, sy) { return '<path transform="translate(' + sx + ' ' + sy + ')" d="M0,-9 L2.6,-3 L9,-3 L4,1.5 L6,8 L0,4 L-6,8 L-4,1.5 L-9,-3 L-2.6,-3 z" fill="#facc15" stroke="#a16207" stroke-width="1.5"/>'; };
    return '<rect x="' + (x - 58) + '" y="' + (y - 40) + '" width="116" height="80" rx="6" fill="#b91c1c" stroke="#a16207" stroke-width="5"/>' +
      trophy(x, y) + star(x - 38, y - 4) + star(x + 38, y - 4);
  }
  function sweeping(x, y) {
    return person(x, y, '#c4b5fd', 'M-10,20 L10,34 M10,20 L20,30') + broom(x + 12, y + 20);
  }

  function figHook() {
    /* Dòng thời gian trường giả định; mốc hôm nay chỉ có dấu hỏi */
    return card(
      frame(10, 10, 380, 246, '#f8fafc', '#94a3b8') +
      bi(200, 38, 'Trường Hoa Mai (ví dụ)', 'Hoa Mai School (example)', { fill: BLUE }) +
      school(80, 144) + award(200, 120) + num(320, 136, '?', GREEN, 48) +
      '<line x1="40" y1="162" x2="360" y2="162" stroke="' + BLUE + '" stroke-width="4" stroke-linecap="round"/>' +
      '<circle cx="80" cy="162" r="8" fill="' + BLUE + '"/><circle cx="200" cy="162" r="8" fill="' + ORANGE + '"/><circle cx="320" cy="162" r="8" fill="' + GREEN + '"/>' +
      num(80, 194, '1995', BLUE) + num(200, 194, '2010', ORANGE) + num(320, 194, '2026', GREEN) +
      bi(80, 220, 'Mở trường', 'Opened', { fill: BLUE }) + bi(200, 220, 'Giấy khen', 'Award', { fill: ORANGE }) + bi(320, 220, 'Hôm nay', 'Today', { fill: GREEN }),
      266
    );
  }

  function figChainFind() {
    return card(
      frame(12, 12, 182, 192, '#eff6ff', '#60a5fa') + frame(206, 12, 182, 192, '#fff7ed', '#fb923c') +
      asking(103, 62) + board(297, 86) +
      bi(103, 166, 'Hỏi thầy cô', 'Ask teachers', { fill: BLUE }) + bi(297, 166, 'Xem bảng vàng', 'Honour board', { fill: ORANGE }),
      216
    );
  }

  function page(x, color) {   /* tờ lịch rộng 100 */
    return '<rect x="' + (x - 50) + '" y="24" width="100" height="100" rx="10" fill="#ffffff" stroke="' + color + '" stroke-width="2.5"/>' +
      '<path d="M' + (x - 49) + ',46 v-12 q0,-9 9,-9 h80 q9,0 9,9 v12 z" fill="' + color + '"/>' +
      '<path d="M' + (x - 24) + ',18 v14 M' + (x + 24) + ',18 v14" stroke="' + INK + '" stroke-width="4" stroke-linecap="round"/>';
  }
  function drum(x, y) {
    return '<path d="M' + (x - 24) + ',' + (y - 12) + ' q-8,16 0,32 h48 q8,-16 0,-32 z" fill="#dc2626" stroke="' + INK + '" stroke-width="2"/>' +
      '<ellipse cx="' + x + '" cy="' + (y - 12) + '" rx="24" ry="8" fill="#fef3c7" stroke="' + INK + '" stroke-width="2"/>' +
      '<path d="M' + (x + 4) + ',' + (y - 14) + ' L' + (x + 30) + ',' + (y - 30) + '" stroke="#92400e" stroke-width="4" stroke-linecap="round"/>';
  }
  function flower(x, y) {
    return '<path d="M' + x + ',' + y + ' v34 M' + x + ',' + (y + 22) + ' q12,-2 14,-12" fill="none" stroke="' + GREEN + '" stroke-width="4" stroke-linecap="round"/>' +
      [0, 72, 144, 216, 288].map(function (d) { var p = KL.svg.onCircle(x, y, 10, d); return '<circle cx="' + p.x + '" cy="' + p.y + '" r="8" fill="#fb7185" stroke="#be123c" stroke-width="1.5"/>'; }).join('') +
      '<circle cx="' + x + '" cy="' + y + '" r="6" fill="#facc15"/>';
  }
  function figChainYear() {
    return card(
      page(70, BLUE) + page(200, ORANGE) + page(330, GREEN) +
      drum(70, 86) + flower(200, 72) + medal(308, 86) + '<g transform="translate(326 92) scale(0.7)">' + book(0, 0, '#60a5fa') + '</g>' +
      bi(70, 154, 'Tháng 9', 'Sep', { fill: BLUE }) + bi(200, 154, '20/11', 'Nov 20', { fill: ORANGE }) + bi(330, 154, 'Tháng 3–5', 'Mar–May', { fill: GREEN }),
      196
    );
  }

  function figChainKeep() {
    return card(
      frame(12, 12, 182, 192, '#f0fdf4', '#4ade80') + frame(206, 12, 182, 192, '#faf5ff', '#c4b5fd') +
      person(103, 48, '#86efac', 'M-10,20 L-18,42 M10,20 L18,42') +
      '<path d="M40,98 h126 v10 h-126 z M50,108 v26 M156,108 v26" fill="#d97706" stroke="#92400e" stroke-width="3"/>' +
      '<path d="M103,96 q-16,-9 -32,-2 v-18 q16,-7 32,2 q16,-9 32,-2 v18 q-16,-7 -32,2 z M103,78 v18" fill="#ffffff" stroke="' + INK + '" stroke-width="2"/>' +
      sweeping(284, 48) +
      '<circle cx="348" cy="122" r="3" fill="#94a3b8"/><circle cx="358" cy="116" r="3" fill="#94a3b8"/><circle cx="362" cy="124" r="3" fill="#94a3b8"/>' +
      bi(103, 166, 'Học chăm', 'Study well', { fill: GREEN }) + bi(297, 166, 'Giữ sạch lớp', 'Keep tidy', { fill: PURPLE }),
      216
    );
  }

  function figSummary() {
    return card(
      frame(12, 12, 182, 150, '#dbeafe', BLUE) + school(103, 98) + bi(103, 126, 'Lịch sử', 'History', { fill: BLUE }) +
      frame(206, 12, 182, 150, '#fff7ed', ORANGE) +
      '<path d="M263,30 h68 v66 h-68 z" fill="#ffffff" stroke="' + ORANGE + '" stroke-width="3"/><path d="M263,30 h68 v15 h-68 z" fill="' + ORANGE + '"/>' +
      '<path d="M273,60 h48 M273,72 h48 M273,84 h48" stroke="#fdba74" stroke-width="6" stroke-dasharray="8 12"/>' +
      bi(297, 126, 'Lịch năm học', 'Year events', { fill: ORANGE }) +
      frame(12, 174, 376, 160, '#dcfce7', GREEN) +
      person(120, 198, '#60a5fa') + sweeping(190, 198) + person(280, 198, '#f472b6', 'M-10,20 L-20,40 M10,20 L20,6', true) +
      bi(200, 302, 'Giữ gìn truyền thống', 'Keep traditions', { fill: GREEN }),
      346
    );
  }

  function figConnectSafety() {
    /* chỉ có đường chạy, bạn nhỏ và dấu hỏi: không vẽ việc cần làm */
    return card(
      '<path d="M0,116 H400 V194 q0,16 -16,16 H16 q-16,0 -16,-16 z" fill="#ea8a5c"/>' +
      '<path d="M0,142 H400 M0,176 H400" stroke="#ffffff" stroke-width="3"/>' +
      '<path class="start" d="M150,116 V210" stroke="#ffffff" stroke-width="9"/>' +
      '<path d="M340,40 V116 M384,40 V116" stroke="' + INK + '" stroke-width="4"/><path d="M338,34 h48 v20 h-48 z" fill="#facc15" stroke="' + INK + '" stroke-width="2"/>' +
      person(100, 88, '#60a5fa') + num(230, 88, '?', ORANGE, 56),
      210
    );
  }

  function figConnectComm() {
    return card(
      frame(12, 12, 160, 160, '#ffffff', ORANGE) + frame(228, 12, 160, 160, '#ffffff', GREEN) +
      book(60, 78, '#60a5fa') + book(64, 62, '#fb923c') + book(58, 46, '#4ade80') +
      KL.svg.arrow(180, 78, 220, 78, INK, 5) +
      person(284, 34, '#f472b6', 'M-10,20 L10,36 M10,20 L26,34', true) + '<g transform="translate(296 60) scale(0.8)">' + book(0, 0, '#60a5fa') + '</g>' +
      bi(92, 136, 'Ngày Sách', 'Book Day', { fill: ORANGE }) + bi(308, 136, 'Tặng sách', 'Give books', { fill: GREEN }) +
      bi(200, 202, 'Trường và cộng đồng', 'School and community', { fill: INK }),
      240
    );
  }

  KL.registerLesson({
    id: 's3-school-tradition',
    version: 2,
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
          alt: q('Dòng thời gian ví dụ của Trường Hoa Mai từ năm thành lập 1995, nhận giấy khen năm 2010 đến hôm nay, năm 2026, kèm dấu hỏi.', 'Example timeline of Hoa Mai School: opened in 1995, an award in 2010, and today, 2026, with a question mark.')
        },
        prompt: q('Theo con, học sinh lớp 3 hôm nay có góp phần vào truyền thống của trường không?', 'Do Grade 3 students today help build their school’s traditions?'),
        options: [
          { text: q('Không, truyền thống chỉ gồm các giấy khen và ảnh từ ngày xưa.', 'No, traditions only include old awards and photos from the past.') },
          { text: q('Có, qua việc học chăm, giữ trường sạch và tham gia hoạt động.', 'Yes, by studying well, keeping school clean, and joining events.') },
          { text: q('Chỉ những bạn đoạt giải thưởng lớn cấp tỉnh mới góp phần được.', 'Only students who win big provincial prizes can help build them.') }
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
          { type: 'text', text: q('**Truyền thống trường em** là lịch sử, thành tích và việc tốt thầy trò giữ gìn.', '**School traditions** are the history, awards and good deeds that teachers and students keep alive.') },
          {
            type: 'chain',
            title: q('Tìm hiểu và giữ gìn truyền thống trường', 'Learning about and keeping school traditions'),
            items: [
              {
                svg: figChainFind(),
                alt: q('Một bạn nhỏ hỏi cô giáo; bên cạnh là bảng vàng có cúp và ngôi sao.', 'A child asks a teacher; next to them is an honour board with a cup and stars.'),
                text: q('Tìm hiểu bằng cách hỏi thầy cô và xem bảng thành tích.', 'Learn by asking teachers and checking the honour board.')
              },
              {
                svg: figChainYear(),
                alt: q('Ba tờ lịch: tháng 9 có trống trường, 20/11 có bông hoa, tháng 3 đến tháng 5 có huy chương và sách.', 'Three calendar pages: a school drum for September, a flower for Nov 20, a medal and a book for March to May.'),
                text: q('Trường có nhiều ngày hội hằng năm như khai giảng, 20/11.', 'Schools celebrate annual days like Opening Day and Nov 20.')
              },
              {
                svg: figChainKeep(),
                alt: q('Một bạn ngồi đọc sách, một bạn quét lớp.', 'One child reads at a desk; another sweeps the classroom.'),
                text: q('Mỗi học sinh đều góp sức khi học chăm, giữ trường sạch.', 'Every student contributes by learning well and keeping school clean.')
              }
            ]
          },
          {
            type: 'callout',
            kind: 'myth',
            text: q('**“Chỉ học sinh giỏi nhất mới góp vào truyền thống.”** Sai! Giữ vệ sinh, lễ phép và đoàn kết đều là truyền thống quý.', '**“Only top-scoring students build traditions.”** No! Tidiness, politeness, and teamwork are valued traditions too.')
          },
          {
            type: 'check',
            question: {
              id: 's3st-c1',
              type: 'mcq',
              kind: 'explain',
              prompt: q('Bạn kể trường mở năm 1989. Bảng ở phòng truyền thống ghi 1998. Nhóm Mai nên làm gì?', 'A friend says the school opened in 1989. The history room board says 1998. What should Mai’s group do?'),
              options: [
                {
                  text: q('Tin bảng hơn, rồi hỏi lại cô cho chắc', 'Trust the board, then check with a teacher'),
                  feedback: q('Bảng do trường ghi lại. Hỏi thêm cô thì càng chắc.', 'The school wrote the board. Asking a teacher makes it surer.'),
                  correct: true
                },
                {
                  text: q('Ghi năm 1989, vì bạn kể rất chắc chắn', 'Write 1989, as the friend sounds very sure'),
                  feedback: q('Nói chắc chắn vẫn có thể nhớ nhầm.', 'People can sound sure and still be wrong.'),
                  correct: false
                },
                {
                  text: q('Ghi cả hai năm để người xem tự chọn', 'Write both years and let readers choose'),
                  feedback: q('Trường chỉ có một năm thành lập. Nhóm cần kiểm tra lại.', 'A school has only one founding year. The group must check.'),
                  correct: false
                }
              ],
              explain: q('Khi hai nguồn khác nhau, con xem nơi ghi chép rồi hỏi thêm người biết rõ.', 'When two sources differ, check the written record and ask someone who knows.')
            }
          }
        ]
      },
      summary: {
        figure: {
          svg: figSummary(),
          alt: q('Ba ô hình: ngôi trường, tờ lịch năm học và các bạn nhỏ cùng giữ gìn truyền thống.', 'Three pictures: a school, a school-year calendar, and children keeping traditions together.')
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
          { svg: figChainYear(), alt: q('Hoạt động hằng năm', 'Annual events'), text: q('Nhớ khai giảng, 20/11, hội khoẻ.', 'Remember Opening Day, Nov 20, Sports Day.') },
          { svg: figChainKeep(), alt: q('Giữ gìn truyền thống', 'Keep traditions'), text: q('Học chăm, lễ phép, giữ sạch trường.', 'Study well, stay polite and tidy.') }
        ]
      },
      practice: {
        questions: [
          {
            id: 's3st-p1',
            type: 'mcq',
            kind: 'explain',
            prompt: q('Vì sao nhiều trường tiểu học xây dựng phòng truyền thống trưng bày ảnh xưa, giấy khen và sản phẩm của các khoá học sinh?', 'Why do many primary schools keep a history room displaying old photos, awards, and student keepsakes?'),
            options: [
              {
                text: q('Để học sinh biết chuyện của trường và tự hào.', 'So students know the school’s story and feel proud.'),
                feedback: q('Ảnh, cúp và kỉ vật kể lại chuyện của trường qua nhiều năm.', 'Photos, cups and keepsakes tell the school’s story over the years.'),
                correct: true
              },
              {
                text: q('Để cất gọn đồ dùng cũ của các lớp trong trường.', 'To store old things from all the classrooms.'),
                feedback: q('Phòng này trưng bày kỉ vật đáng nhớ, không phải kho chứa đồ cũ.', 'This room shows special keepsakes; it is not a storeroom.'),
                correct: false
              },
              {
                text: q('Để khách đến xem, còn học sinh không cần vào.', 'For guests to look at; students need not go in.'),
                feedback: q('Học sinh khối nào cũng được vào thăm để hiểu trường mình.', 'Students of every grade visit to learn about their own school.'),
                correct: false
              }
            ],
            explain: q('Phòng truyền thống giữ lại chuyện của trường để học sinh hiểu, tự hào và noi theo.', 'A history room keeps the school’s story so students learn it, feel proud and follow it.')
          },
          {
            id: 's3st-p2',
            type: 'mcq',
            kind: 'find-error',
            prompt: q('Khi lớp đi thăm phòng truyền thống, Toàn nói: “Cúp và giấy khen cũ rồi, chạm tay vào viết tên mình lên cho vui.” Toàn sai ở đâu?', 'During a history room visit, Toan says: “These trophies are old, let’s write our names on them for fun.” What is wrong?'),
            options: [
              {
                text: q('Cúp là đồ chung của trường, phải giữ nguyên vẹn.', 'The cups belong to the whole school and must stay intact.'),
                feedback: q('Đồ cũ vẫn kể chuyện của trường.', 'Old things still tell the school’s story.'),
                correct: true
              },
              {
                text: q('Toàn nên viết tên thật nhỏ ở dưới đáy cúp.', 'Toan should write his name very small under the cup.'),
                feedback: q('Viết nhỏ hay ở đáy thì cúp vẫn bị vẽ bẩn.', 'Small or hidden, it still marks the cup.'),
                correct: false
              },
              {
                text: q('Toàn nên dùng bút chì để sau này còn tẩy được.', 'Toan should use a pencil so it can be rubbed out later.'),
                feedback: q('Viết rồi tẩy vẫn có thể làm hỏng đồ cũ.', 'Writing and rubbing can still damage old things.'),
                correct: false
              }
            ],
            explain: q('Khi thăm phòng truyền thống, con nhìn và nghe, không tự ý chạm hay viết lên đồ trưng bày.', 'In a history room, look and listen. Do not touch or write on the things on display.')
          },
          {
            id: 's3st-p3',
            type: 'mcq',
            kind: 'what-if',
            prompt: q('Trường có truyền thống đoàn kết, yêu thương bạn bè. Đầu tuần, lớp đón một bạn mới chuyển trường còn rụt rè đứng một mình giờ ra chơi. Con nên làm gì?', 'Your school has a tradition of kindness and teamwork. A new transfer student stands shyly alone at recess. What should you do?'),
            options: [
              {
                text: q('Chủ động chào hỏi, giới thiệu lớp và rủ bạn tham gia trò chơi.', 'Greet them warmly, show them around, and invite them to play.'),
                feedback: q('Đúng! Chào đón bạn mới hoà nhập trực tiếp nuôi dưỡng truyền thống đoàn kết, thân thiện của trường.', 'Right! Welcoming a new classmate directly strengthens your school’s caring tradition.'),
                correct: true
              },
              {
                text: q('Đứng nhìn từ xa, chờ bạn tự sang làm quen với nhóm mình.', 'Wait from afar for the new student to walk over first.'),
                feedback: q('Bạn mới còn bỡ ngỡ; một lời chào chủ động sẽ giúp bạn nhanh chóng cảm thấy gần gũi hơn.', 'New students often feel shy; greeting them first helps them feel welcome quickly.'),
                correct: false
              },
              {
                text: q('Chỉ chơi cùng nhóm bạn thân cũ vì ngại phải hướng dẫn luật chơi.', 'Play only with old friends to avoid explaining the game rules.'),
                feedback: q('Giải thích luật chơi rất nhanh và giúp cả lớp gắn kết, vui vẻ hơn.', 'Explaining game rules takes just a moment and helps the whole class bond.'),
                correct: false
              }
            ],
            explain: q('Chủ động chào hỏi và giúp bạn mới hoà nhập là cách thiết thực giữ gìn truyền thống đoàn kết của trường.', 'Welcoming and including new classmates keeps a school’s tradition of kindness alive.')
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
            prompt: q('Kết nối bài Giữ an toàn ở trường: trong Hội khoẻ Phù Đổng của trường, việc nào giúp con thi chạy an toàn?', 'Connecting to School Safety: on School Sports Day, what helps you run a race safely?'),
            figure: {
              svg: figConnectSafety(),
              alt: q('Một bạn nhỏ đứng trước vạch xuất phát của đường chạy, kèm dấu hỏi.', 'A child standing before the start line of a running track, with a question mark.')
            },
            options: [
              {
                text: q('Khởi động kĩ và đi giày vừa chân', 'Warm up well and wear shoes that fit'),
                feedback: q('Cơ nóng lên, giày vừa chân thì chạy đỡ ngã.', 'Warm muscles and shoes that fit help prevent falls.'),
                correct: true
              },
              {
                text: q('Ăn thật no ngay trước khi vào chạy', 'Eat a big meal right before running'),
                feedback: q('Vừa ăn no mà chạy thì dễ đau bụng.', 'Running right after a big meal can make your tummy hurt.'),
                correct: false
              },
              {
                text: q('Đi dép lê cho mát và nhẹ bàn chân', 'Wear slippers so your feet stay cool'),
                feedback: q('Dép lê dễ tuột, chạy dễ ngã.', 'Slippers come off easily and you may fall.'),
                correct: false
              }
            ],
            explain: q('Khởi động kĩ và đi giày vừa chân giúp con chạy vui mà ít bị đau, bị ngã.', 'Warming up and wearing shoes that fit help you enjoy the race with fewer aches and falls.')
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
            prompt: q('Trong lễ kỉ niệm ngày thành lập trường, các thầy cô cũ lên kể chuyện xưa. Con nên làm gì để tỏ lòng tôn trọng?', 'At the school anniversary, retired teachers share stories from the past. What should you do to show respect?'),
            options: [
              {
                text: q('Ngồi ngay ngắn theo hàng, chăm chú lắng nghe và vỗ tay cổ vũ.', 'Sit neatly in line, listen attentively, and clap politely.'),
                feedback: q('Chính xác! Lắng nghe và cổ vũ lịch sự thể hiện lòng biết ơn và giữ trang nghiêm cho buổi lễ.', 'Right! Listening attentively and clapping politely shows gratitude and keeps the ceremony respectful.'),
                correct: true
              },
              {
                text: q('Quay sang nói chuyện riêng và cười đùa vì chưa từng học thầy cô cũ.', 'Chat and laugh with friends since you never met those teachers.'),
                feedback: q('Nói chuyện riêng làm ồn buổi lễ và thiếu tôn trọng các thế hệ thầy cô đã cống hiến cho trường.', 'Chatting disrupts the ceremony and disrespects teachers who helped build the school.'),
                correct: false
              },
              {
                text: q('Mở truyện tranh ra đọc trong lúc chờ tới tiết mục văn nghệ.', 'Read a comic book while waiting for the music show.'),
                feedback: q('Đọc truyện riêng trong giờ lễ khiến con bỏ lỡ câu chuyện truyền thống ý nghĩa của trường.', 'Reading comics during speeches misses meaningful stories about your school’s history.'),
                correct: false
              }
            ],
            explain: q('Giữ trật tự, lắng nghe và vỗ tay cổ vũ lịch sự thể hiện nét đẹp văn hoá học đường trong ngày lễ của trường.', 'Staying attentive and clapping politely honours teachers and upholds school traditions.')
          },
          {
            id: 's3st-a2',
            type: 'mcq',
            kind: 'connect',
            prompt: q('Kết nối bài Hoạt động kết nối với cộng đồng: nhân Ngày hội Đọc sách của trường, lớp phát động quyên góp sách truyện cũ tặng các bạn vùng xa. Con nên chuẩn bị thế nào?', 'Connecting to Community Action: on School Book Day, your class collects used storybooks for students in remote areas. How should you prepare?'),
            figure: {
              svg: figConnectComm(),
              alt: q('Chồng sách của Ngày Sách, mũi tên sang một bạn nhỏ cầm quyển sách được tặng.', 'A pile of books from Book Day, and an arrow to a child holding a donated book.')
            },
            options: [
              {
                text: q('Chọn sách truyện sạch, còn nguyên trang và xin phép bố mẹ trước.', 'Choose clean, intact storybooks and ask your parents first.'),
                feedback: q('Đúng! Tặng sách sạch đẹp thể hiện sự trân trọng người nhận và tiếp nối truyền thống nhân ái.', 'Right! Donating clean, intact books shows respect and continues a caring tradition.'),
                correct: true
              },
              {
                text: q('Gom các quyển vở đã viết kín chữ hoặc rách trang mang nộp cho lớp.', 'Pack old notebooks that are already filled in or torn to donate.'),
                feedback: q('Sách tặng cần còn đọc được và sạch sẽ để các bạn dùng thật sự hữu ích.', 'Donated books should be readable and clean so others can truly enjoy them.'),
                correct: false
              },
              {
                text: q('Lấy sách mới mua của anh chị ở nhà đem tặng mà không hỏi trước.', 'Take a sibling’s new books to donate without asking them.'),
                feedback: q('Con cần xin phép chủ sở hữu và người lớn trước khi quyên góp đồ dùng.', 'Always ask permission from owners and parents before donating.'),
                correct: false
              }
            ],
            explain: q('Quyên góp sách sạch, nguyên vẹn với sự đồng ý của người lớn vừa giữ truyền thống trường vừa sẻ chia với cộng đồng.', 'Donating clean, intact books with parents’ consent honours both school tradition and community care.')
          },
          {
            id: 's3st-a3',
            type: 'open',
            kind: 'real-world',
            prompt: q('Con hãy kể 2 việc làm cụ thể mà một học sinh lớp 3 có thể thực hiện hằng tuần để giữ gìn và làm đẹp thêm truyền thống trường em.', 'Describe 2 specific weekly actions a Grade 3 student can do to keep and strengthen school traditions.'),
            points: [
              { vi: 'Nêu ít nhất 2 việc thiết thực (đi học đúng giờ, giữ sạch lớp, lễ phép).', en: 'Name at least 2 practical actions (being on time, keeping class clean, being polite).' },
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
          { id: 's3st-r2', front: q('Con tìm hiểu truyền thống trường bằng cách nào?', 'How can you learn about your school’s traditions?'), back: q('Hỏi thầy cô, tham quan phòng truyền thống, đọc bảng thành tích.', 'Ask teachers, visit the history room, and read the honour board.') },
          { id: 's3st-r3', front: q('Lễ Khai giảng và Ngày Nhà giáo diễn ra vào tháng mấy?', 'Which months are Opening Day and Teachers’ Day?'), back: q('Khai giảng vào Tháng 9; Ngày Nhà giáo Việt Nam vào Tháng 11 (20/11).', 'Opening Day in September; Teachers’ Day in November (Nov 20).') },
          { id: 's3st-r4', front: q('Khi thăm phòng truyền thống, con cần giữ thái độ thế nào?', 'How should you behave in the school history room?'), back: q('Giữ trật tự, lắng nghe và không tự ý chạm hay vẽ lên hiện vật.', 'Stay orderly, listen carefully, and never touch or mark exhibits.') },
          { id: 's3st-r5', front: q('Học sinh lớp 3 góp phần giữ gìn truyền thống bằng cách nào?', 'How do Grade 3 students keep school traditions alive?'), back: q('Học chăm, lễ phép, giữ trường sạch và tích cực tham gia hoạt động.', 'Study well, stay polite, keep school clean, and join events.') },
          { id: 's3st-r6', front: q('Hai nơi nói khác nhau về chuyện của trường. Con làm gì?', 'Two sources tell the school’s story differently. What do you do?'), back: q('Xem nơi trường ghi chép, rồi hỏi thêm thầy cô cho chắc.', 'Check the school’s written record, then ask a teacher to be sure.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
