/* [Gemini] s1-school · Trường học của em (grade 1, Tự nhiên và Xã hội).
 * CHỜ ĐỐI CHIẾU SGK: viết theo Chương trình GDPT 2018 (Thông tư 32/2018/TT-BGDĐT), chủ đề "Trường học".
 * Tên bài, số bài và cách diễn đạt chi tiết chưa đối chiếu với sách giáo khoa Tự nhiên và Xã hội 1 (Kết nối tri thức).
 * Viết cho học sinh 6–7 tuổi chưa đọc trôi: máy đọc to mọi màn hình, mỗi câu có đúng 2 thẻ đáp án có hình.
 * Tôn trọng: không gắn nghề với nam hay nữ, không chê bạn, không nói về điểm số, dùng "thường có" khi nêu các phòng.
 * Toàn bộ lời văn, câu hỏi, mô phỏng và hình vẽ SVG đều tự soạn mới hoàn toàn.
 */
(function (root) {
  'use strict';
  var KL = root.KL, T = KL.svg.t, card = KL.svg.card, arrow = KL.svg.arrow;
  var A = KL.widgets['s1-school/map'].art;
  var INK = '#1e293b', GREY = '#475569', BLUE = '#2563eb', GREEN = '#15803d', ORANGE = '#ea580c', RED = '#dc2626';

  function q(vi, en) { return { vi: vi, en: en }; }
  function searchUrl(s) { return 'https://www.youtube.com/results?search_query=' + encodeURIComponent(s); }
  function pic(inner) { return '<svg viewBox="0 0 160 120" xmlns="http://www.w3.org/2000/svg"><rect width="160" height="120" rx="14" fill="#f8fafc"/>' + inner + '</svg>'; }

  function gateArt(x, y, s) {
    var sc = s || 1;
    return '<g transform="translate(' + x + ' ' + y + ') scale(' + sc + ')">' +
      '<rect x="-56" y="-26" width="14" height="58" rx="3" fill="#94a3b8" stroke="#334155" stroke-width="2.4"/>' +
      '<rect x="42" y="-26" width="14" height="58" rx="3" fill="#94a3b8" stroke="#334155" stroke-width="2.4"/>' +
      '<path d="M-56,-26 Q0,-46 56,-26" fill="none" stroke="#2563eb" stroke-width="6" stroke-linecap="round"/>' +
      '<line x1="-42" y1="-8" x2="42" y2="-8" stroke="#475569" stroke-width="3"/>' +
      '<line x1="-42" y1="14" x2="42" y2="14" stroke="#475569" stroke-width="3"/>' +
      '<line x1="-20" y1="-8" x2="-20" y2="30" stroke="#475569" stroke-width="3"/>' +
      '<line x1="0" y1="-8" x2="0" y2="30" stroke="#475569" stroke-width="3"/>' +
      '<line x1="20" y1="-8" x2="20" y2="30" stroke="#475569" stroke-width="3"/>' +
      '</g>';
  }

  // cầu thang nhìn từ trước: các bậc ngang và hai tay vịn
  function stepsFront() {
    return [20, 38, 56, 74, 92].map(function (y) { return '<rect x="20" y="' + y + '" width="120" height="16" fill="#e2e8f0" stroke="#94a3b8" stroke-width="1.5"/>'; }).join('') +
      '<line x1="18" y1="16" x2="18" y2="110" stroke="#92400e" stroke-width="5" stroke-linecap="round"/><line x1="142" y1="16" x2="142" y2="110" stroke="#92400e" stroke-width="5" stroke-linecap="round"/>';
  }

  function deskArt(x, y, s) {
    var sc = s || 1;
    return '<g transform="translate(' + x + ' ' + y + ') scale(' + sc + ')">' +
      '<rect x="-42" y="-14" width="84" height="16" rx="4" fill="#fde68a" stroke="#92400e" stroke-width="2.6"/>' +
      '<rect x="-34" y="2" width="8" height="28" fill="#b45309"/>' +
      '<rect x="26" y="2" width="8" height="28" fill="#b45309"/>' +
      '</g>';
  }

  function puddleArt(x, y, s) {
    return '<ellipse class="obj-puddle" cx="' + x + '" cy="' + y + '" rx="' + (28 * s) + '" ry="' + (6 * s) + '" fill="#7dd3fc" stroke="#0284c7" stroke-width="2"/>';
  }

  function pencilArt(x, y, s) {
    var sc = s || 1;
    return '<g transform="translate(' + x + ' ' + y + ') rotate(-30) scale(' + sc + ')">' +
      '<rect x="-6" y="-22" width="12" height="36" rx="2" fill="#f59e0b" stroke="#92400e" stroke-width="2"/>' +
      '<polygon points="-6,14 6,14 0,26" fill="#fcd9b6" stroke="#92400e" stroke-width="1.8"/>' +
      '<circle cx="0" cy="24" r="2" fill="#1e293b"/>' +
      '</g>';
  }

  /* ---------- Main Figures (400 x H) ---------- */
  // Hook: open library storybook with crayon hovering above + '?'
  var figHook = card(
    A.book(150, 114, 1.8) +
    pencilArt(224, 72, 1.1) +
    T(316, 118, '?', '?', { size: 52, weight: 800, fill: BLUE }), 204);

  // Why Chain 1: places at school + people at school
  var chainPlaces = card(
    '<rect x="14" y="16" width="176" height="80" rx="10" fill="#f0fdf4" stroke="#15803d" stroke-width="2.2"/>' +
    A.board(38, 56, 0.6) + T(124, 52, 'Lớp học', 'Classroom', { size: 22, weight: 800, fill: GREEN }) +
    '<rect x="210" y="16" width="176" height="80" rx="10" fill="#fffbeb" stroke="#d97706" stroke-width="2.2"/>' +
    A.book(236, 56, 0.6) + T(320, 52, 'Thư viện', 'Library', { size: 22, weight: 800, fill: '#b45309' }) +
    '<rect x="14" y="108" width="176" height="80" rx="10" fill="#eff6ff" stroke="#2563eb" stroke-width="2.2"/>' +
    A.yard(38, 148, 0.6) + T(124, 144, 'Sân trường', 'Playground', { size: 22, weight: 800, fill: BLUE }) +
    '<rect x="210" y="108" width="176" height="80" rx="10" fill="#fef2f2" stroke="#dc2626" stroke-width="2.2"/>' +
    A.nurse(234, 148, 0.6) + T(318, 144, 'Phòng y tế', 'Medical room', { size: 22, weight: 800, fill: RED }), 204);

  var chainStaff = card(
    A.person(66, 98, 0.92, { shirt: '#2563eb' }) +
    A.person(154, 98, 0.92, { shirt: '#0f766e', cap: '#1e3a8a' }) +
    A.person(246, 98, 0.92, { shirt: '#ffffff', cross: true }) +
    A.person(334, 98, 0.92, { shirt: '#16a34a' }) +
    T(200, 178, 'Mỗi người một việc', 'Everyone helps', { size: 26, weight: 800, fill: INK }), 212);

  // Check 1 (w-places): PE time with teacher + 2 pupils + sports cone + '?'
  var figCheckPE = card(
    A.person(88, 108, 1.0, { shirt: '#2563eb' }) +
    A.person(174, 120, 0.82, { shirt: '#f59e0b' }) +
    A.person(236, 120, 0.82, { shirt: '#16a34a' }) +
    '<polygon points="296,154 316,104 336,154" fill="#f97316" stroke="#9a3412" stroke-width="2.5"/>' +
    '<rect x="290" y="154" width="52" height="8" rx="3" fill="#ea580c"/>' +
    T(316, 62, '?', '?', { size: 46, weight: 800, fill: BLUE }), 196);

  // Why Chain 2: shared property, queuing, asking teacher for help
  var chainQueue = card(
    A.person(76, 108, 0.85, { shirt: '#f59e0b' }) +
    A.person(144, 108, 0.85, { shirt: '#2563eb' }) +
    A.person(212, 108, 0.85, { shirt: '#16a34a' }) +
    arrow(264, 104, 336, 104, BLUE, 5) +
    T(200, 180, 'Xếp hàng ngay ngắn', 'Queue neatly', { size: 26, weight: 800, fill: INK }), 214);

  var chainHelp = card(
    A.person(118, 102, 1.04, { shirt: '#2563eb' }) +
    A.person(210, 116, 0.84, { shirt: '#f59e0b' }) +
    A.nurse(316, 102, 0.96) +
    T(200, 180, 'Đau hay lạc: tìm thầy cô', 'Hurt or lost: tell a teacher', { size: 26, weight: 800, fill: RED }), 222);

  // Check 2 (w-people): school gate with '?'
  var figCheckGate = card(
    gateArt(152, 114, 1.35) +
    T(316, 118, '?', '?', { size: 52, weight: 800, fill: BLUE }), 204);

  // Summary (4 boxes) & 4 keyPoints
  var figSummary = (function () {
    var b = function (x, y) { return '<rect x="' + x + '" y="' + y + '" width="180" height="176" rx="14" fill="#ffffff" stroke="#cbd5e1" stroke-width="2.5"/>'; };
    var s = b(14, 14) + A.board(68, 72, 0.72) + A.book(140, 72, 0.72) +
      T(104, 148, 'Nhiều nơi', 'Many places', { size: 22, weight: 800, fill: INK });
    s += b(206, 14) + A.person(266, 72, 0.7, { shirt: '#2563eb' }) + A.person(328, 72, 0.7, { shirt: '#0f766e', cap: '#1e3a8a' }) +
      T(296, 148, 'Quý mọi người', 'Respect all', { size: 22, weight: 800, fill: INK });
    s += b(14, 204) + A.person(74, 266, 0.65, { shirt: '#f59e0b' }) + A.person(134, 266, 0.65, { shirt: '#16a34a' }) +
      T(104, 340, 'Xếp hàng', 'Queue up', { size: 22, weight: 800, fill: INK });
    s += b(206, 204) + A.nurse(296, 268, 0.92) +
      T(296, 340, 'Báo thầy cô', 'Tell a teacher', { size: 22, weight: 800, fill: RED });
    return card(s, 396);
  })();

  var kpPlaces = card(A.board(82, 98, 0.92) + A.book(164, 98, 0.92) + T(304, 86, 'Mỗi phòng', 'Each room', { size: 26, weight: 800, fill: GREEN }) + T(304, 144, 'một việc', 'has a job', { size: 26, weight: 800, fill: INK }), 194);
  var kpPeople = card(A.person(88, 100, 0.85, { shirt: '#2563eb' }) + A.person(164, 100, 0.85, { shirt: '#0f766e', cap: '#1e3a8a' }) + T(304, 86, 'Mọi người', 'Everyone', { size: 26, weight: 800, fill: BLUE }) + T(304, 144, 'đều đáng quý', 'matters', { size: 24, weight: 800, fill: INK }), 194);
  var kpSafe = card(A.yard(116, 102, 1.15) + T(296, 86, 'Xếp hàng', 'Queue up', { size: 26, weight: 800, fill: ORANGE }) + T(296, 144, 'chơi an toàn', 'play safely', { size: 24, weight: 800, fill: INK }), 194);
  var kpHelp = card(A.nurse(114, 100, 1.15) + T(296, 86, 'Đau hay lạc', 'Hurt or lost', { size: 24, weight: 800, fill: RED }) + T(296, 144, 'tìm thầy cô', 'tell a teacher', { size: 24, weight: 800, fill: INK }), 194);

  // Practice 1 (explain): crumpled paper near bin in hallway
  var figP1 = card(
    '<rect x="16" y="138" width="368" height="44" rx="8" fill="#e2e8f0"/>' +
    A.bin(120, 118, 1.2) +
    '<circle cx="222" cy="146" r="14" fill="#ffffff" stroke="#64748b" stroke-width="2.5"/>' +
    '<path d="M214,144 L222,138 L228,150" fill="none" stroke="#94a3b8" stroke-width="2"/>' +
    T(318, 104, '?', '?', { size: 50, weight: 800, fill: BLUE }), 200);

  // Practice 2 (find-error): child with a sore hand in the playground
  var figP2 = card(
    '<rect x="16" y="142" width="368" height="40" rx="8" fill="#dcfce7"/>' +
    A.person(150, 104, 1.15, { shirt: '#f59e0b' }) +
    '<circle cx="178" cy="123" r="7" fill="#fecaca" stroke="#dc2626" stroke-width="2.5"/>' +
    T(306, 108, '?', '?', { size: 46, weight: 800, fill: BLUE }), 200);

  // Practice 3 (what-if): classroom doorway with pushing arrows from both sides
  var figP3 = card(
    '<rect x="150" y="28" width="100" height="148" rx="8" fill="#fef3c7" stroke="#92400e" stroke-width="4"/>' +
    arrow(58, 108, 136, 108, RED, 5) +
    arrow(342, 108, 264, 108, RED, 5) +
    T(200, 116, '?', '?', { size: 50, weight: 800, fill: BLUE }), 200);

  // Practice 4 (connect): busy stairs, some go up and some go down + '?'
  var figP4 = card(
    A.stairs(146, 112, 1.45) + arrow(60, 66, 100, 40, BLUE, 5) + arrow(236, 60, 236, 104, ORANGE, 5) +
    T(312, 112, '?', '?', { size: 52, weight: 800, fill: BLUE }), 200);

  // Apply 1 (real-world): school gate at home time, one child still there
  var figA1 = card(
    gateArt(128, 114, 1.15) +
    A.person(240, 112, 0.9, { shirt: '#f59e0b' }) +
    T(336, 104, '?', '?', { size: 50, weight: 800, fill: BLUE }), 200);

  // Apply 2 (real-world): clean wooden desk with notebook + '?'
  var figA2 = card(
    deskArt(150, 124, 1.6) + puddleArt(150, 108, 1.3) +
    '<g transform="translate(108 88) rotate(-70)"><path d="M-12,-15 L12,-15 L9,15 L-9,15 Z" fill="#e0f2fe" stroke="#0369a1" stroke-width="2.5"/></g>' +
    T(316, 116, '?', '?', { size: 52, weight: 800, fill: BLUE }), 200);

  /* ---------- Option Pictures (160 x 120) ---------- */
  var optDrawBook = pic(A.book(74, 66, 1.15) + pencilArt(114, 44, 0.85));
  var optCleanBook = pic(A.book(80, 62, 1.3));
  var optYard = pic(A.yard(80, 66, 1.25));
  var optLibrary = pic(A.book(80, 62, 1.3));
  var optLibrarian = pic(A.person(58, 64, 0.85, { shirt: '#d97706' }) + A.book(114, 66, 0.72));
  var optGuard = pic(A.person(80, 64, 0.92, { shirt: '#0f766e', cap: '#1e3a8a' }));
  var optBin = pic(A.bin(80, 62, 1.25));
  var optLeavePaper = pic('<rect x="16" y="76" width="128" height="24" rx="5" fill="#e2e8f0"/><path d="M66,74 L70,60 L84,56 L95,66 L92,81 L77,87 Z" fill="#ffffff" stroke="#64748b" stroke-width="2.5" stroke-linejoin="round"/><path d="M70,60 L80,71 L95,66 M80,71 L77,87" fill="none" stroke="#94a3b8" stroke-width="2"/>');
  var optHide = pic(A.person(80, 64, 0.92, { shirt: '#f59e0b' }));
  var optTellTeacher = pic(A.person(54, 60, 0.88, { shirt: '#2563eb' }) + A.person(110, 68, 0.72, { shirt: '#f59e0b' }));
  var optBump = pic(arrow(26, 60, 70, 60, RED, 5) + arrow(134, 60, 90, 60, RED, 5));
  var optFastOut = pic(arrow(30, 60, 130, 60, BLUE, 5));
  var optSideBySide = pic(stepsFront() + A.person(48, 58, 0.72, { shirt: '#f59e0b' }) + A.person(80, 58, 0.72, { shirt: '#2563eb' }) + A.person(112, 58, 0.72, { shirt: '#16a34a' }));
  var optOneSide = pic(stepsFront() + A.person(112, 58, 0.72, { shirt: '#16a34a' }));
  var optWaitTeacher = pic(A.person(54, 60, 0.88, { shirt: '#2563eb' }) + A.person(110, 68, 0.72, { shirt: '#f59e0b' }));
  var optWalkAlone = pic(A.person(54, 66, 0.82, { shirt: '#f59e0b' }) + arrow(84, 64, 134, 64, GREY, 4.5));
  var optWetDesk = pic(deskArt(80, 68, 1.05) + puddleArt(80, 57, 0.9));
  var optWipeDesk = pic(deskArt(80, 68, 1.05) + '<rect x="58" y="42" width="40" height="17" rx="5" fill="#fbcfe8" stroke="#be185d" stroke-width="2.5"/>');

  var lesson = {
    id: 's1-school',
    version: 1,
    minutes: 15,
    summary: q('Biết các nơi, các cô chú ở trường, chơi an toàn và giữ gìn đồ chung.', 'Know places and helpers at school, play safely and care for shared things.'),
    terms: [
      { vi: 'thư viện', en: 'library', note: q('Nơi đọc sách yên lặng và mượn sách truyện ở trường.', 'The quiet room at school for reading and borrowing books.') },
      { vi: 'phòng y tế', en: 'medical room', note: q('Nơi nghỉ ngơi và chăm sóc khi bị đau hay mệt ở trường.', 'The room for rest and care if you feel hurt or unwell.') },
      { vi: 'đồ dùng chung', en: 'shared property', note: q('Bàn ghế, sách truyện của trường mà mọi bạn cùng dùng.', 'Desks and books at school that everyone shares.') }
    ],
    videos: [
      { kind: 'search', lang: 'vi', source: 'YouTube', title: q('Trường học của em tự nhiên xã hội lớp 1', 'My school Grade 1 (Vietnamese)'), url: searchUrl('tự nhiên xã hội lớp 1 trường học của em') },
      { kind: 'search', lang: 'en', source: 'YouTube', title: q('Các phòng và người giúp ở trường (tiếng Anh)', 'Places and helpers at school for kids'), url: searchUrl('places and people at school for kids grade 1') }
    ],
    steps: {
      hook: {
        scenario: q('Na mượn một quyển truyện tranh ở thư viện trường.', 'Na borrows a picture book from the school library.'),
        figure: { svg: figHook, alt: q('Quyển sách mở ra, chiếc bút chì ở phía trên và dấu hỏi.', 'An open storybook, a pencil above it and a question mark.') },
        prompt: q('Với sách mượn của thư viện, Na nên làm gì?', 'What should Na do with a library book?'),
        options: [
          { text: q('Vẽ lên trang', 'Draw on pages'), svg: optDrawBook, alt: q('Bút chì vẽ lên trang sách mở.', 'A pencil drawing on an open book.') },
          { text: q('Giữ sạch sẽ', 'Keep it clean'), svg: optCleanBook, alt: q('Quyển sách mở sạch sẽ phẳng phiu.', 'A clean, neat open book.') }
        ],
        answer: 1,
        reveal: q('Giữ sạch trang sách. Sách thư viện là đồ chung để nhiều bạn khác cùng đọc.', 'Keep the pages clean. Library books are shared so many other children can read them too.')
      },
      explore: {
        intro: q('Con tìm đúng nơi trên bản đồ trường và đoán chỗ chơi an toàn nhé.', 'Find the right places on the school map and guess where play is safer.'),
        widget: 's1-school/map',
        tasks: [
          { id: 'find-two', text: q('Tìm đúng nơi cho 2 việc cần làm trên bản đồ.', 'Match 2 needs to the right place on the map.'), auto: true },
          { id: 'visit-nurse', text: q('Khi bị trầy đầu gối, chọn đúng Phòng y tế.', 'For a scraped knee, tap the Medical room.'), auto: true },
          { id: 'predict-stairs', text: q('Mục Đoán trước: đoán rồi bấm Xem thử.', 'Predict tab: make a guess, then tap Show.'), auto: true }
        ]
      },
      why: {
        blocks: [
          { type: 'chain', title: q('Nơi chốn và người làm việc ở trường', 'Places and people at school'), items: [
            { text: q('Trường thường có nhiều nơi khác nhau.', 'Schools usually have many different places.'), svg: chainPlaces, alt: q('Bốn nơi ở trường: lớp học, thư viện, sân trường và phòng y tế.', 'Four school places: classroom, library, playground and medical room.') },
            { text: q('Mọi người làm ở trường đều đáng quý.', 'Everyone who works at school matters.'), svg: chainStaff, alt: q('Bốn người làm việc ở trường: thầy cô, bảo vệ, y tế và lao công.', 'Four school staff: teacher, security guard, nurse and cleaner.') }
          ] },
          { type: 'check', question: {
            id: 'w-places', type: 'mcq',
            prompt: q('Giờ thể dục cần chỗ rộng. Cả lớp đến đâu?', 'PE needs lots of space. Where does the class go?'),
            figure: { svg: figCheckPE, alt: q('Thầy cô cùng hai bạn nhỏ cạnh chóp thể dục và dấu hỏi.', 'Teacher and two pupils next to a sports cone and a question mark.') },
            options: [
              { text: q('Ra sân trường', 'The playground'), svg: optYard, alt: q('Sân trường rộng có bóng và cây xanh.', 'Open playground with a ball and tree.'), correct: true, feedback: q('Đúng rồi. Sân trường rộng rãi là nơi học thể dục và vui chơi.', 'Right. The open playground is the place for PE and games.') },
              { text: q('Vào thư viện', 'The library'), svg: optLibrary, alt: q('Quyển sách trong thư viện yên lặng.', 'A book in the quiet library.'), feedback: q('Thư viện có nhiều kệ sách và cần yên lặng. Chạy nhảy ở đó được không?', 'The library has many shelves and must be quiet. Can you run there?') }
            ],
            explain: q('Mỗi nơi trong trường có một việc riêng: sân trường để vận động và vui chơi.', 'Each place at school has a job: the playground is for exercise and play.')
          } },
          { type: 'callout', kind: 'myth', text: q('Có bạn nghĩ chỉ thầy cô làm việc ở trường. Còn nhiều cô chú khác giúp con mỗi ngày.', 'Some think only teachers work at school. Many other people help you every day.') },
          { type: 'chain', title: q('Giữ an toàn và tìm người giúp', 'Stay safe and ask for help'), items: [
            { text: q('Xếp hàng, giữ đồ chung, chơi an toàn.', 'Queue neatly, care for things, play safely.'), svg: chainQueue, alt: q('Ba bạn nhỏ xếp hàng thẳng lối đi theo mũi tên.', 'Three pupils standing in a neat queue.') },
            { text: q('Bị đau hay lạc, tìm người lớn giúp.', 'If hurt or lost, tell a teacher right away.'), svg: chainHelp, alt: q('Bạn nhỏ đứng cạnh thầy cô và biểu tượng phòng y tế.', 'A child standing with a teacher beside the medical sign.') }
          ] },
          { type: 'check', question: {
            id: 'w-people', type: 'mcq',
            prompt: q('Ai trông giữ cổng trường để các bạn vào an toàn?', 'Who watches the school gate to keep pupils safe?'),
            figure: { svg: figCheckGate, alt: q('Cổng trường học có dấu hỏi bên cạnh.', 'A school gate with a question mark beside it.') },
            options: [
              { text: q('Cán bộ thư viện', 'School librarian'), svg: optLibrarian, alt: q('Người quản lí sách ở thư viện.', 'Person caring for books in the library.'), feedback: q('Cán bộ thư viện giúp con tìm và mượn sách. Ai làm việc ở cổng trường?', 'The librarian helps you with books. Who works at the school gate?') },
              { text: q('Cô chú bảo vệ', 'Security guard'), svg: optGuard, alt: q('Cô chú bảo vệ đội mũ đứng trực cổng.', 'Security guard wearing a cap at the gate.'), correct: true, feedback: q('Đúng rồi. Cô chú bảo vệ trông giữ cổng trường cho các bạn yên tâm học tập.', 'Right. The security guard watches the gate so pupils stay safe.') }
            ],
            explain: q('Cô chú bảo vệ giữ an ninh ở cổng trường; mỗi người ở trường đều đáng quý.', 'Security guards keep the school gate safe; every helper at school matters.')
          } }
        ]
      },
      summary: {
        figure: { svg: figSummary, alt: q('Bốn ô: trường có nhiều nơi, quý mọi người, xếp hàng, đau thì báo thầy cô.', 'Four boxes: many places at school, respect everyone, queue up, tell a teacher when hurt.') },
        keyPoints: [
          { text: q('Mỗi phòng có một việc.', 'Each room has a job.'), svg: kpPlaces, alt: q('Lớp học và thư viện.', 'Classroom and library.') },
          { text: q('Quý mọi người ở trường.', 'Respect everyone at school.'), svg: kpPeople, alt: q('Thầy cô và bảo vệ.', 'Teacher and guard.') },
          { text: q('Xếp hàng, chơi an toàn.', 'Queue up, play safely.'), svg: kpSafe, alt: q('Sân trường rộng rãi.', 'Open playground.') },
          { text: q('Đau, lạc: báo thầy cô.', 'Hurt or lost: tell a teacher.'), svg: kpHelp, alt: q('Biểu tượng phòng y tế.', 'Medical room sign.') }
        ],
        links: [
          { lesson: 's1-senses', note: q('Lắng nghe thầy cô hướng dẫn và quan sát xung quanh khi vui chơi.', 'Listen to teachers and look around carefully while playing.') }
        ]
      },
      practice: {
        questions: [
          { id: 'p-cleaner', type: 'mcq', kind: 'explain',
            prompt: q('Con thấy giấy vụn ở hành lang. Con làm gì?', 'You see scrap paper in the hallway. What do you do?'),
            figure: { svg: figP1, alt: q('Mẩu giấy vo tròn trên sàn hành lang, gần thùng rác, và dấu hỏi.', 'A crumpled piece of paper on the hallway floor near a bin, and a question mark.') },
            options: [
              { text: q('Bỏ vào thùng rác', 'Put it in the bin'), svg: optBin, alt: q('Thùng rác có nắp.', 'A bin with a lid.'), correct: true, feedback: q('Đúng rồi. Trường sạch hơn và cô chú lao công đỡ vất vả.', 'Right. School is cleaner and the cleaners have less to do.') },
              { text: q('Để cô chú dọn', 'Leave it for others'), svg: optLeavePaper, alt: q('Mẩu giấy vẫn nằm trên sàn.', 'The paper still on the floor.'), feedback: q('Nếu bạn nào cũng để lại một mẩu giấy thì hành lang sẽ thế nào?', 'If every child left one piece of paper, what would the hallway look like?') }
            ],
            explain: q('Bỏ rác vào thùng là một cách quý trọng công việc của cô chú lao công.', 'Using the bin is one way to respect the cleaners’ work.') },
          { id: 'p-error', type: 'mcq', kind: 'find-error',
            prompt: q('Bin ngã đau tay, định không nói với ai. Đúng không?', 'Bin fell and has a sore hand, but plans to tell no one. Is that right?'),
            figure: { svg: figP2, alt: q('Bạn nhỏ đứng trên sân trường, một bàn tay bị đau, và dấu hỏi.', 'A child in the playground with one sore hand, and a question mark.') },
            options: [
              { text: q('Đúng, sẽ tự hết', 'Yes, it will heal'), svg: optHide, alt: q('Bạn nhỏ đứng một mình giữ im lặng.', 'Child standing alone staying silent.'), feedback: q('Nếu không ai biết Bin đau thì có ai giúp Bin được không?', 'If no one knows Bin is hurt, can anyone help?') },
              { text: q('Không, báo thầy cô', 'No, tell a teacher'), svg: optTellTeacher, alt: q('Bạn nhỏ tới báo cho thầy cô biết.', 'Child going to tell a teacher.'), correct: true, feedback: q('Đúng rồi. Báo ngay thầy cô để được đưa tới phòng y tế chăm sóc.', 'Right. Tell a teacher at once so you get care at the medical room.') }
            ],
            explain: q('Bị ngã hay đau ở trường không bao giờ giấu đi, hãy báo ngay cho thầy cô.', 'Never hide an injury at school; tell a teacher right away.') },
          { id: 'p-whatif', type: 'mcq', kind: 'what-if',
            prompt: q('Nếu mọi bạn cùng chen qua cửa một lúc thì sao?', 'What if everyone pushes through the door at the same time?'),
            figure: { svg: figP3, alt: q('Cửa lớp học có hai mũi tên chen nhau từ hai phía và dấu hỏi.', 'Classroom doorway with arrows pushing from both sides and a question mark.') },
            options: [
              { text: q('Dễ va, dễ ngã', 'Bumps and falls'), svg: optBump, alt: q('Hai mũi tên va chạm nhau ở giữa.', 'Two arrows colliding in the middle.'), correct: true, feedback: q('Đúng rồi. Chen lấn làm cửa bị kẹt và rất dễ va ngã, nên cần xếp hàng.', 'Right. Pushing blocks the doorway and causes bumps, so queue neatly.') },
              { text: q('Ra nhanh hơn', 'Out more quickly'), svg: optFastOut, alt: q('Một mũi tên đi thẳng qua nhanh.', 'One arrow passing straight through.'), feedback: q('Nhìn hai mũi tên cùng đẩy vào khung cửa hẹp xem có đi nhanh được không nhé.', 'Look at both arrows pushing into the narrow door. Can people move fast?') }
            ],
            explain: q('Xếp hàng lần lượt qua cửa vừa an toàn lại vừa ra nhanh hơn chen lấn.', 'Queuing through the doorway is safer and smoother than pushing.') },
          { id: 'p-stairs', type: 'mcq', kind: 'connect',
            prompt: q('Cầu thang đông bạn lên, bạn xuống. Con đi thế nào?', 'The stairs are busy, with children going up and down. How do you walk?'),
            figure: { svg: figP4, alt: q('Cầu thang có tay vịn, một mũi tên đi lên, một mũi tên đi xuống, và dấu hỏi.', 'Stairs with a handrail, one arrow going up, one going down, and a question mark.') },
            options: [
              { text: q('Dàn hàng ngang', 'Side by side'), svg: optSideBySide, alt: q('Ba bạn đi ngang nhau, kín cả cầu thang.', 'Three children side by side, filling the stairs.'), feedback: q('Ba bạn đi ngang nhau thì bạn đi ngược lại còn chỗ không?', 'With three children side by side, is there room for someone coming the other way?') },
              { text: q('Đi sát một bên', 'Keep to one side'), svg: optOneSide, alt: q('Một bạn đi sát một bên, bên kia còn trống.', 'One child on one side, with the other side free.'), correct: true, feedback: q('Đúng rồi. Đi sát một bên, bám tay vịn thì không va vào nhau.', 'Right. Keep to one side and hold the rail, and no one bumps.') }
            ],
            explain: q('Trên cầu thang, con đi chậm, sát một bên và bám tay vịn.', 'On stairs, walk slowly, keep to one side and hold the rail.') }
        ]
      },
      apply: {
        intro: q('Ứng xử an toàn và lịch sự mỗi ngày ở trường.', 'Act safely and kindly every day at school.'),
        questions: [
          { id: 'a-lost', type: 'mcq', kind: 'real-world',
            prompt: q('Tan học, chưa thấy người nhà đón. Con làm gì?', 'School is over, but your family is not here yet. What do you do?'),
            figure: { svg: figA1, alt: q('Một bạn nhỏ đứng cạnh cổng trường và dấu hỏi.', 'A child by the school gate, and a question mark.') },
            options: [
              { text: q('Chờ cùng thầy cô', 'Wait with a teacher'), svg: optWaitTeacher, alt: q('Bạn nhỏ đứng chờ trong sân cùng thầy cô.', 'Child waiting safely with a teacher.'), correct: true, feedback: q('Đúng rồi. Đứng chờ trong sân cùng thầy cô hoặc bảo vệ sẽ rất an toàn.', 'Right. Waiting inside with a teacher or guard keeps you safe.') },
              { text: q('Tự đi ra ngoài', 'Walk out alone'), svg: optWalkAlone, alt: q('Bạn nhỏ bước một mình ra ngoài đường.', 'Child walking out onto the street alone.'), feedback: q('Tự đi ra phố một mình rất dễ lạc đường. Người nhà tới trường có tìm thấy con không?', 'Walking out alone, you could get lost. Would your family find you when they arrive?') }
            ],
            explain: q('Chưa thấy người nhà đón, con ở yên trong sân trường chờ cùng thầy cô.', 'If your family is not there yet, stay inside school with a teacher.') },
          { id: 'a-desk', type: 'mcq', kind: 'real-world',
            prompt: q('Con lỡ làm đổ nước ra bàn của lớp. Con làm gì?', 'You spill water on a classroom desk by accident. What do you do?'),
            figure: { svg: figA2, alt: q('Vũng nước và chiếc cốc nằm nghiêng trên bàn học, và dấu hỏi.', 'A puddle and a tipped cup on a desk, and a question mark.') },
            options: [
              { text: q('Để nước tự khô', 'Let it dry'), svg: optWetDesk, alt: q('Bàn học vẫn còn vũng nước.', 'The desk with the puddle still on it.'), feedback: q('Bạn khác đặt vở xuống bàn ướt thì vở sẽ thế nào?', 'What happens if a classmate puts a notebook on the wet desk?') },
              { text: q('Lấy khăn lau bàn', 'Wipe it up'), svg: optWipeDesk, alt: q('Bàn học và chiếc khăn lau.', 'The desk and a cloth.'), correct: true, feedback: q('Đúng rồi. Lau khô ngay thì bạn nào cũng dùng bàn được.', 'Right. Wipe it dry and everyone can use the desk.') }
            ],
            explain: q('Bàn ghế ở lớp là đồ dùng chung, nên con giữ khô, giữ sạch cho cả lớp.', 'Classroom desks are shared, so keep them dry and clean for everyone.') }
        ],
        mission: q('Ngày mai đi học, con mỉm cười chào cô chú bảo vệ và thầy cô ở trường nhé.', 'Tomorrow at school, smile and greet the security guard and your teachers.')
      },
      review: {
        cards: [
          { id: 'c-places', front: q('Thư viện ở trường dùng để làm gì?', 'What is the school library for?'), back: q('Để đọc sách yên lặng và mượn truyện.', 'For quiet reading and borrowing books.'), figure: { svg: kpPlaces, alt: q('Lớp học và thư viện.', 'Classroom and library.') } },
          { id: 'c-people', front: q('Ngoài thầy cô, còn ai làm việc giúp con ở trường?', 'Besides teachers, who else helps you at school?'), back: q('Bảo vệ, thư viện, y tế và lao công.', 'Guards, librarians, nurses and cleaners.'), figure: { svg: kpPeople, alt: q('Mọi người ở trường.', 'All school staff.') } },
          { id: 'c-stairs', front: q('Có nên chạy nhảy trên cầu thang trường không?', 'Should you run on the school stairs?'), back: q('Không, đi chậm bám tay vịn để khỏi ngã.', 'No, walk slowly and hold the rail.'), figure: { svg: kpSafe, alt: q('Chơi an toàn.', 'Play safely.') } },
          { id: 'c-hurt', front: q('Bị ngã đau hay lạc ở trường, con làm gì?', 'If hurt or lost at school, what do you do?'), back: q('Báo ngay cho thầy cô để được giúp.', 'Tell a teacher right away for help.'), figure: { svg: kpHelp, alt: q('Tìm thầy cô và phòng y tế.', 'Tell teacher and medical room.') } },
          { id: 'c-shared', front: q('Với sách thư viện và bàn lớp, con giữ gìn thế nào?', 'How do you care for library books and desks?'), back: q('Không vẽ bậy, giữ sạch để mọi bạn cùng dùng.', 'Do not scribble; keep them clean for everyone.') }
        ]
      }
    }
  };

  KL.registerLesson(lesson);
})(typeof window !== 'undefined' ? window : globalThis);
