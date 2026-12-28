/* [Gemini] s2-school-events · Sự kiện ở trường: vui, an toàn, sạch sẽ (grade 2, Tự nhiên và Xã hội).
 * CHỜ ĐỐI CHIẾU SGK: viết theo Chương trình GDPT 2018 (Thông tư 32/2018/TT-BGDĐT), chủ đề "Trường học" lớp 2.
 * Tên bài, số bài và cách diễn đạt chi tiết chưa đối chiếu với sách giáo khoa TN&XH 2 (Kết nối tri thức).
 * Chính xác: khai giảng thường vào ngày 5 tháng 9, Ngày Nhà giáo Việt Nam 20 tháng 11; mỗi trường có sự kiện khác nhau.
 * Tế nhị: không so quà tặng thầy cô, không chê bạn nhút nhát, có bạn ngồi xe lăn cùng tham gia tự nhiên, không chính trị.
 * Toàn bộ lời văn, câu hỏi, mô phỏng và hình vẽ SVG đều tự soạn mới hoàn toàn.
 */
(function (root) {
  'use strict';
  var KL = root.KL, T = KL.svg.t, card = KL.svg.card;
  var A = KL.widgets['s2-school-events/plan'].art;
  var INK = '#1e293b', BLUE = '#2563eb', GREEN = '#15803d', ORANGE = '#ea580c', PURPLE = '#7c3aed';

  function q(vi, en) { return { vi: vi, en: en }; }
  function searchUrl(s) { return 'https://www.youtube.com/results?search_query=' + encodeURIComponent(s); }
  function pic(inner) {
    return '<svg viewBox="0 0 160 120" xmlns="http://www.w3.org/2000/svg"><rect width="160" height="120" rx="14" fill="#f8fafc"/>' + inner + '</svg>';
  }

  function chairArt(x, y, s) {
    var sc = s || 1;
    return '<g transform="translate(' + x + ' ' + y + ') scale(' + sc + ')">' +
      '<rect x="-14" y="-20" width="28" height="18" rx="4" fill="#bfdbfe" stroke="#1d4ed8" stroke-width="2"/>' +
      '<rect x="-16" y="-2" width="32" height="8" rx="3" fill="#93c5fd" stroke="#1d4ed8" stroke-width="2"/>' +
      '<rect x="-14" y="6" width="5" height="16" rx="2" fill="#1d4ed8"/>' +
      '<rect x="9" y="6" width="5" height="16" rx="2" fill="#1d4ed8"/>' +
      '</g>';
  }

  function treeArt(x, y, s, cls) {
    var sc = s || 1;
    var c = cls ? ' class="' + cls + '"' : '';
    return '<g' + c + ' transform="translate(' + x + ' ' + y + ') scale(' + sc + ')">' +
      '<rect x="-5" y="0" width="10" height="22" rx="3" fill="#92400e"/>' +
      '<circle cx="0" cy="-10" r="18" fill="#86efac" stroke="#15803d" stroke-width="2.2"/>' +
      '</g>';
  }

  function calendarArt(x, y, date) {
    return '<g transform="translate(' + x + ' ' + y + ')">' +
      '<rect x="-42" y="-28" width="84" height="60" rx="8" fill="#ffffff" stroke="#2563eb" stroke-width="2.2"/>' +
      '<rect x="-42" y="-28" width="84" height="14" rx="6" fill="#2563eb"/>' +
      '<text x="0" y="18" text-anchor="middle" font-size="26" font-weight="800" fill="#1e293b">' + date + '</text>' +
      '</g>';
  }

  function drumArt(x, y, s) {
    return '<g transform="translate(' + x + ' ' + y + ') scale(' + (s || 1) + ')">' +
      '<path d="M-26,-14 Q-34,6 -26,24 L26,24 Q34,6 26,-14 Z" fill="#dc2626" stroke="#7f1d1d" stroke-width="2.2"/>' +
      '<ellipse cx="0" cy="-14" rx="26" ry="8" fill="#fef3c7" stroke="#7f1d1d" stroke-width="2.2"/>' +
      '<line x1="8" y1="-18" x2="34" y2="-36" stroke="#92400e" stroke-width="4" stroke-linecap="round"/>' +
      '</g>';
  }

  function bottleArt(x, y) {
    return '<g transform="translate(' + x + ' ' + y + ')"><rect x="-7" y="-10" width="14" height="28" rx="4" fill="#e0f2fe" stroke="#0284c7" stroke-width="2"/><rect x="-4" y="-17" width="8" height="7" rx="2" fill="#0284c7"/></g>';
  }

  function binArt(x, y, s) {
    var sc = s || 1;
    return '<g transform="translate(' + x + ' ' + y + ') scale(' + sc + ')">' +
      '<rect x="-16" y="-14" width="32" height="34" rx="5" fill="#dcfce7" stroke="#15803d" stroke-width="2.2"/>' +
      '<line x1="-18" y1="-14" x2="18" y2="-14" stroke="#15803d" stroke-width="3"/>' +
      '</g>';
  }

  /* ---------- Main Figures (400 x H) ---------- */
  // Hook: School book fair table with shy student & wheelchair classmate participating naturally (3 countable students)
  var figHook = card(
    '<rect x="20" y="148" width="360" height="16" rx="5" fill="#e2e8f0"/>' +
    '<rect x="148" y="108" width="104" height="12" rx="4" fill="#fed7aa" stroke="#9a3412" stroke-width="2"/>' +
    A.bookArt(180, 96, 0.85, '#38bdf8') + A.bookArt(220, 96, 0.85, '#fb923c') +
    A.studentArt(90, 126, 0.9, { cls: 'obj-pupil', shirt: '#2563eb', longHair: true }) +
    A.wheelchairStudentArt(298, 124, 0.88, { cls: 'obj-pupil', shirt: '#0d9488' }) +
    T(200, 38, 'Ngày hội đọc sách ở sân trường', 'Book fair in the school yard', { size: 22, weight: 800, fill: INK }), 180);

  // Why Chain 1: School events & purposes (5/9, 20/11, book fair, sports, tree planting)
  var chainEvents = card(
    calendarArt(84, 114, '5/9') +
    calendarArt(200, 114, '20/11') +
    treeArt(316, 122, 1.0, 'obj-tree') +
    T(200, 40, 'Mỗi sự kiện có mục đích riêng', 'Each event has its own purpose', { size: 22, weight: 800, fill: BLUE }), 176);

  var chainPhases = card(
    '<rect x="16" y="70" width="112" height="100" rx="10" fill="#eff6ff" stroke="#2563eb" stroke-width="2"/>' +
    A.taskArt('tables', 72, 138, 0.85) + T(72, 92, 'Trước', 'Before', { size: 20, weight: 800, fill: '#1e40af' }) +
    '<rect x="144" y="70" width="112" height="100" rx="10" fill="#f0fdf4" stroke="#15803d" stroke-width="2"/>' +
    A.taskArt('read', 200, 142, 0.85) + T(200, 92, 'Trong', 'During', { size: 20, weight: 800, fill: '#166534' }) +
    '<rect x="272" y="70" width="112" height="100" rx="10" fill="#fff7ed" stroke="#ea580c" stroke-width="2"/>' +
    A.taskArt('litter', 328, 146, 0.72) + T(328, 92, 'Sau', 'After', { size: 20, weight: 800, fill: '#9a3412' }) +
    T(200, 38, 'Chuẩn bị, tham gia, dọn dẹp', 'Prepare, take part, tidy up', { size: 22, weight: 800, fill: INK }), 186);

  // Check 1 (w-purpose): 20/11 calendar card (neutral)
  var figCheckPurpose = card(
    calendarArt(200, 114, '20/11') +
    T(200, 40, 'Ngày 20 tháng 11 ở trường', '20 November at school', { size: 22, weight: 800, fill: INK }), 176);

  // Why Chain 2: Crowd safety & clean-up after events (wheelchair student in line naturally)
  var chainQueue = card(
    '<rect x="20" y="150" width="360" height="14" rx="5" fill="#e2e8f0"/>' +
    A.studentArt(86, 126, 0.88, { cls: 'obj-pupil', shirt: '#2563eb' }) +
    A.studentArt(162, 126, 0.88, { cls: 'obj-pupil', shirt: '#ea580c', longHair: true }) +
    A.wheelchairStudentArt(246, 122, 0.86, { cls: 'obj-pupil', shirt: '#0d9488' }) +
    A.studentArt(322, 126, 0.88, { cls: 'obj-pupil', shirt: '#7c3aed' }) +
    T(200, 38, 'Đi theo lớp, xếp hàng gọn gàng', 'Stay with class, walk in line', { size: 22, weight: 800, fill: GREEN }), 180);

  var chainTidy = card(
    '<rect x="20" y="150" width="360" height="14" rx="5" fill="#e2e8f0"/>' +
    A.studentArt(110, 126, 0.9, { cls: 'obj-pupil', shirt: '#2563eb', longHair: true }) +
    binArt(200, 128, 1.05) +
    A.studentArt(290, 126, 0.9, { cls: 'obj-pupil', shirt: '#0d9488' }) +
    T(200, 38, 'Hết giờ: nhặt rác và cất đồ', 'Afterwards: bin litter, pack up', { size: 22, weight: 800, fill: ORANGE }), 180);

  // Check 2 (w-lost): Busy sports day yard, child separated from class (neutral)
  var figCheckLost = card(
    '<rect x="20" y="152" width="360" height="14" rx="5" fill="#dcfce7"/>' +
    A.studentArt(120, 128, 0.88, { shirt: '#2563eb' }) +
    A.studentArt(284, 118, 1.05, { shirt: '#0d9488', longHair: true }) +
    T(200, 40, 'Bị lạc lớp giữa sân đông người', 'Separated from class in crowd', { size: 22, weight: 800, fill: INK }), 182);

  // Summary (4 boxes) & 4 keyPoints
  var figSummary = (function () {
    var b = function (x, y) { return '<rect x="' + x + '" y="' + y + '" width="180" height="184" rx="14" fill="#ffffff" stroke="#cbd5e1" stroke-width="2.4"/>'; };
    var s = b(14, 14) + calendarArt(104, 82, '20/11') + T(104, 148, 'Mục đích riêng', 'Own purpose', { size: 22, weight: 800, fill: BLUE });
    s += b(206, 14) + A.studentArt(266, 86, 0.72, { shirt: '#2563eb' }) + A.wheelchairStudentArt(328, 84, 0.7, { shirt: '#0d9488' }) + T(296, 148, 'Cùng góp sức', 'All take part', { size: 22, weight: 800, fill: PURPLE });
    s += b(14, 210) + A.studentArt(74, 284, 0.72, { shirt: '#2563eb' }) + A.studentArt(134, 284, 0.72, { shirt: '#ea580c', longHair: true }) + T(104, 344, 'Xếp hàng gọn', 'Stay in line', { size: 22, weight: 800, fill: GREEN });
    s += b(206, 210) + binArt(296, 282, 1.0) + T(296, 344, 'Nhặt rác sạch', 'Tidy up after', { size: 22, weight: 800, fill: ORANGE });
    return card(s, 412);
  })();

  var kpPurpose = card(calendarArt(92, 98, '5/9') + T(286, 82, 'Mỗi trường có', 'Each school has', { size: 24, weight: 800, fill: BLUE }) + T(286, 138, 'sự kiện riêng', 'its own events', { size: 24, weight: 800, fill: INK }), 196);
  var kpJoin = card(A.wheelchairStudentArt(66, 98, 0.85, { shirt: '#0d9488' }) + A.studentArt(134, 102, 0.85, { shirt: '#2563eb', longHair: true }) + T(286, 82, 'Ai cũng góp', 'Everyone helps', { size: 24, weight: 800, fill: PURPLE }) + T(286, 138, 'việc vừa sức', 'in their way', { size: 24, weight: 800, fill: INK }), 196);
  var kpCrowd = card(A.studentArt(68, 102, 0.85, { shirt: '#2563eb' }) + A.studentArt(132, 102, 0.85, { shirt: '#ea580c', longHair: true }) + T(286, 82, 'Lạc lớp thì', 'Lost? Ask', { size: 24, weight: 800, fill: GREEN }) + T(286, 138, 'hỏi thầy cô', 'a teacher', { size: 24, weight: 800, fill: INK }), 196);
  var kpClean = card(binArt(92, 102, 1.15) + T(286, 82, 'Sau sự kiện:', 'After events:', { size: 24, weight: 800, fill: ORANGE }) + T(286, 138, 'nhặt rác, cất đồ', 'bin and pack up', { size: 24, weight: 800, fill: INK }), 196);

  // Practice 1 (find-error): Plastic chair in yard (neutral, no falling scene)
  var figP1 = card(
    '<rect x="20" y="152" width="360" height="14" rx="5" fill="#e2e8f0"/>' +
    chairArt(146, 130, 1.15) + chairArt(254, 130, 1.15) +
    T(200, 40, 'Hàng ghế nhựa xem văn nghệ', 'Plastic chairs at the show', { size: 22, weight: 800, fill: INK }), 180);

  // Practice 2 (what-if): Book fair just ended, table and litter around yard
  var figP2 = card(
    '<rect x="20" y="152" width="360" height="14" rx="5" fill="#e2e8f0"/>' +
    '<g transform="translate(60 28) scale(.7)"><path d="M150,82 a18,18 0 0,1 34,-8 a22,22 0 0,1 42,2 a15,15 0 0,1 14,24 L156,100 a14,14 0 0,1 -6,-18 Z" fill="#94a3b8"/></g>' +
    [60, 110, 160, 210, 260, 310].map(function (x) { return '<line x1="' + (x + 18) + '" y1="106" x2="' + (x + 10) + '" y2="124" stroke="#0284c7" stroke-width="3" stroke-linecap="round"/>'; }).join('') +
    chairArt(90, 132, 0.85) + chairArt(150, 132, 0.85) + chairArt(250, 132, 0.85) + chairArt(310, 132, 0.85) +
    T(200, 38, 'Đang dự lễ thì mưa to', 'Heavy rain during the event', { size: 22, weight: 800, fill: INK }), 180);

  // Practice 3 (connect): Calendar 5/9
  var figP3 = card(
    calendarArt(200, 114, '5/9') +
    T(200, 40, 'Ngày 5 tháng 9 ở trường', '5 September at school', { size: 22, weight: 800, fill: INK }), 176);

  // Practice 4 (connect): Empty yard before book fair opens
  var figP4 = card(
    '<rect x="20" y="104" width="360" height="62" rx="6" fill="#dcfce7"/>' +
    '<line x1="330" y1="72" x2="330" y2="136" stroke="#475569" stroke-width="4"/><polygon points="332,72 366,84 332,96" fill="#f59e0b"/>' +
    treeArt(70, 100, 0.9) +
    T(200, 38, 'Sân trống, mai là hội thể thao', 'Empty yard, sports day tomorrow', { size: 22, weight: 800, fill: INK }), 180);

  // Apply 1 (real-world): Class + wheelchair classmate heading into school yard (3 countable pupils)
  var figA1 = card(
    '<rect x="20" y="152" width="360" height="14" rx="5" fill="#e2e8f0"/>' +
    A.studentArt(104, 128, 0.88, { cls: 'obj-pupil', shirt: '#2563eb' }) +
    A.wheelchairStudentArt(200, 124, 0.88, { cls: 'obj-pupil', shirt: '#0d9488' }) +
    A.studentArt(296, 128, 0.88, { cls: 'obj-pupil', shirt: '#ea580c', longHair: true }) +
    T(200, 40, 'Cả lớp cùng vào sân dự lễ', 'Whole class entering the yard', { size: 22, weight: 800, fill: INK }), 182);

  // Apply 2 (real-world): School A book fair vs School B tree planting
  var figA2 = card(
    '<rect x="18" y="68" width="174" height="106" rx="12" fill="#eff6ff" stroke="#2563eb" stroke-width="2"/>' +
    A.bookArt(105, 142, 1.1, '#38bdf8') + T(105, 92, 'Hội chợ sách', 'Book fair', { size: 20, weight: 800, fill: '#1e40af' }) +
    '<rect x="208" y="68" width="174" height="106" rx="12" fill="#f0fdf4" stroke="#15803d" stroke-width="2"/>' +
    treeArt(295, 146, 0.75, 'obj-tree') + T(295, 92, 'Tết trồng cây', 'Tree planting', { size: 20, weight: 800, fill: '#166534' }) +
    T(200, 38, 'Hai trường, hai sự kiện vui', 'Two schools, two fun events', { size: 22, weight: 800, fill: INK }), 186);

  /* ---------- Option Pictures (160 x 120, matching captions, neutral style) ---------- */
  var optStageOnly = pic('<rect x="30" y="76" width="100" height="18" rx="4" fill="#cbd5e1"/>' + A.studentArt(80, 56, 0.78, { shirt: '#7c3aed' }));
  var optBooksCheer = pic(A.bookArt(54, 64, 0.9, '#38bdf8') + A.studentArt(108, 66, 0.78, { shirt: '#2563eb', longHair: true }));
  var optNextYear = pic('<rect x="22" y="30" width="116" height="62" rx="8" fill="#ffffff" stroke="#2563eb" stroke-width="2.2"/>' + T(80, 56, 'Năm sau', 'Next year', { size: 24, weight: 800, fill: INK }));

  var optThankCard = pic('<rect x="38" y="34" width="84" height="52" rx="8" fill="#fef3c7" stroke="#b45309" stroke-width="2.2"/><line x1="54" y1="54" x2="106" y2="54" stroke="#b45309" stroke-width="2.4"/><line x1="54" y1="68" x2="94" y2="68" stroke="#b45309" stroke-width="2.2"/>');
  var optNewTerm = pic(drumArt(76, 66, 1));
  var optBigGift = pic('<rect x="44" y="46" width="72" height="44" rx="6" fill="#fbcfe8" stroke="#be185d" stroke-width="2.2"/><line x1="80" y1="46" x2="80" y2="90" stroke="#be185d" stroke-width="2.6"/><line x1="44" y1="68" x2="116" y2="68" stroke="#be185d" stroke-width="2.6"/>');

  var optRunYard = pic(A.studentArt(52, 66, 0.76, { shirt: '#2563eb' }) + '<path d="M84,66 L124,66 M116,58 L124,66 L116,74" fill="none" stroke="#475569" stroke-width="3" stroke-linecap="round"/>');
  var optGate = pic('<rect x="40" y="36" width="80" height="54" rx="4" fill="none" stroke="#475569" stroke-width="3"/><line x1="80" y1="36" x2="80" y2="90" stroke="#475569" stroke-width="2.4"/>');
  var optAskTeacher = pic(A.studentArt(58, 70, 0.72, { shirt: '#2563eb' }) + A.studentArt(104, 62, 0.88, { shirt: '#0d9488', longHair: true }));

  var optTired = pic(A.studentArt(80, 64, 0.95, { shirt: '#2563eb' }));
  var optTipChair = pic('<line x1="24" y1="94" x2="136" y2="94" stroke="#94a3b8" stroke-width="4"/><g transform="rotate(24 80 66)">' + chairArt(80, 66, 1.05) + '</g>');
  var optGuestChair = pic(chairArt(80, 66, 1.0));

  var optShelter = pic('<polygon points="24,48 80,22 136,48" fill="#fca5a5" stroke="#991b1b" stroke-width="2"/><line x1="34" y1="48" x2="34" y2="100" stroke="#475569" stroke-width="4"/><line x1="126" y1="48" x2="126" y2="100" stroke="#475569" stroke-width="4"/>' + A.studentArt(60, 82, 0.66, { shirt: '#2563eb' }) + A.studentArt(100, 82, 0.66, { shirt: '#0d9488', longHair: true }));
  var optRushDoor = pic('<rect x="104" y="28" width="36" height="66" fill="#e0f2fe" stroke="#0284c7" stroke-width="2.4"/>' + A.studentArt(40, 68, 0.66, { shirt: '#ea580c' }) + A.studentArt(62, 72, 0.66, { shirt: '#2563eb' }) + A.studentArt(84, 66, 0.66, { shirt: '#7c3aed' }));
  var optUnderTree = pic(treeArt(94, 62, 1.6) + A.studentArt(50, 78, 0.66, { shirt: '#2563eb' }));

  var optTreeDay = pic(treeArt(80, 72, 1.05));
  var optTeacherDay = optThankCard;
  var optOpening = pic(drumArt(76, 66, 1));

  var optBottles = pic(bottleArt(44, 66) + bottleArt(68, 70) + binArt(112, 64, 1.05));
  var optTrack = pic('<rect x="18" y="34" width="124" height="60" rx="6" fill="#dcfce7" stroke="#15803d" stroke-width="2"/><line x1="18" y1="54" x2="142" y2="54" stroke="#ffffff" stroke-width="5"/><line x1="18" y1="74" x2="142" y2="74" stroke="#ffffff" stroke-width="5"/>');
  var optCheerRun = pic(A.studentArt(48, 68, 0.74, { shirt: '#ea580c' }) + '<path d="M74,68 L98,68 M91,61 L98,68 L91,75" fill="none" stroke="#475569" stroke-width="3" stroke-linecap="round"/>' + A.studentArt(122, 68, 0.74, { shirt: '#2563eb', longHair: true }));

  var optWideLine = pic(A.studentArt(52, 66, 0.72, { shirt: '#2563eb' }) + A.wheelchairStudentArt(108, 64, 0.72, { shirt: '#0d9488' }));
  var optRushSeat = pic(A.studentArt(64, 66, 0.72, { shirt: '#ea580c' }) + A.studentArt(96, 66, 0.72, { shirt: '#2563eb' }));
  var optPushFast = pic(A.studentArt(34, 64, 0.72, { shirt: '#2563eb' }) + A.wheelchairStudentArt(74, 64, 0.72, { shirt: '#0d9488' }) + '<path d="M104,64 L140,64 M131,56 L140,64 L131,72" fill="none" stroke="#475569" stroke-width="3" stroke-linecap="round"/>');

  var optSameEvents = pic(A.bookArt(54, 64, 0.85, '#38bdf8') + A.bookArt(106, 64, 0.85, '#38bdf8'));
  var optMissingFair = pic(A.bookArt(80, 64, 1.05, '#cbd5e1'));
  var optOwnEvents = pic(A.bookArt(54, 64, 0.85, '#38bdf8') + treeArt(108, 70, 0.85));

  var lesson = {
    id: 's2-school-events',
    version: 1,
    minutes: 15,
    summary: q('Mỗi trường có sự kiện riêng với mục đích khác nhau; ai cũng góp được việc vừa sức, xếp hàng an toàn khi đông người và dọn sạch sau sự kiện.', 'Each school holds its own events; everyone can help safely, queue calmly in crowds, and tidy up afterwards.'),
    terms: [
      { vi: 'lễ khai giảng', en: 'opening ceremony', note: q('Buổi lễ đón năm học mới, thường diễn ra vào ngày 5 tháng 9.', 'Ceremony welcoming the new school year, usually on 5 September.') },
      { vi: 'mục đích sự kiện', en: 'event purpose', note: q('Ý nghĩa chính mà sự kiện hướng tới, như tri ân hay rèn luyện.', 'The main aim of an event, such as thanking teachers or staying active.') },
      { vi: 'xếp hàng an toàn', en: 'safe queuing', note: q('Đi theo lớp, nối hàng gọn gàng, không chen lấn khi đông người.', 'Staying with your class in neat lines without pushing in crowds.') }
    ],
    videos: [
      { kind: 'search', lang: 'vi', source: 'YouTube', title: q('Một số sự kiện ở trường em TNXH lớp 2', 'School events Grade 2 Nature and Society (Vietnamese)'), url: searchUrl('tự nhiên và xã hội lớp 2 một số sự kiện ở trường em') },
      { kind: 'search', lang: 'en', source: 'YouTube', title: q('An toàn khi tham gia sự kiện ở trường (tiếng Anh)', 'Staying safe and tidy at school events for kids'), url: searchUrl('school event safety lining up teamwork for kids') }
    ],
    steps: {
      hook: {
        scenario: q('Trường mở hội sách. An ngại lên sân khấu nên lo không tham gia.', 'School holds a book fair. An feels shy on stage and worries about joining in.'),
        figure: { svg: figHook, alt: q('Sân trường có bàn bày sách cùng hai bạn học sinh, trong đó có bạn ngồi xe lăn cùng tham gia.', 'School yard book table with two pupils taking part, including a classmate in a wheelchair.') },
        prompt: q('An không lên sân khấu thì có tham gia sự kiện được không?', 'Can An still take part in the event without going on stage?'),
        options: [
          { text: q('Không, chỉ bạn biểu diễn', 'No, only stage performers'), svg: optStageOnly, alt: q('Một bạn đứng một mình trên sân khấu.', 'One pupil standing alone on a stage.') },
          { text: q('Có, xếp sách và cổ vũ', 'Yes, arrange books and cheer'), svg: optBooksCheer, alt: q('Cuốn sách mở và bạn học sinh vui vẻ cổ vũ.', 'Open book beside a smiling pupil cheering.') },
          { text: q('Chờ năm sau mới tham gia', 'Wait until next school year'), svg: optNextYear, alt: q('Tờ lịch ghi năm sau.', 'Calendar showing next year.') }
        ],
        answer: 1,
        reveal: q('Được chứ! Ai cũng góp được việc vừa sức như bày sách, đón bạn hay cổ vũ, không cần lên sân khấu.', 'Of course! Everyone can help in their own way, like arranging books or cheering, without going on stage.')
      },
      explore: {
        intro: q('Xếp 6 việc hội chợ sách đúng lúc, rồi đoán cách 20 bạn qua cửa hẹp.', 'Sort 6 book-fair tasks into phases, then predict how 20 pupils pass a narrow door.'),
        widget: 's2-school-events/plan',
        tasks: [
          { id: 'plan-fair', text: q('Xếp đúng cả 6 việc hội chợ sách vào 3 cột Trước, Trong và Sau.', 'Sort all 6 book-fair tasks into Before, During and After.'), auto: true },
          { id: 'predict-door', text: q('Mục Đoán trước: chọn cách 20 bạn qua cửa hẹp rồi bấm Xem thử.', 'Predict tab: choose how 20 pupils pass the doorway, then tap See what happens.'), auto: true }
        ]
      },
      why: {
        blocks: [
          { type: 'chain', title: q('Mỗi sự kiện có mục đích và 3 chặng', 'Each event has a purpose and 3 phases'), items: [
            { text: q('5/9 đón năm học mới, 20/11 cảm ơn thầy cô.', '5 September opens the school year; 20 November thanks teachers.'), svg: chainEvents, alt: q('Tờ lịch 5 tháng 9, tờ lịch 20 tháng 11 và một cây xanh.', '5 September calendar, 20 November calendar and a planted tree.') },
            { text: q('Mỗi sự kiện có việc Trước, Trong, Sau vừa sức.', 'Every event has manageable Before, During and After tasks.'), svg: chainPhases, alt: q('Ba ô Trước bày bàn, Trong đọc sách và Sau nhặt rác.', 'Three boxes: Before setting tables, During reading, After picking up litter.') }
          ] },
          { type: 'check', question: {
            id: 'w-purpose', type: 'mcq',
            prompt: q('Sắp tới ngày 20 tháng 11. Việc nào hợp nhất?', '20 November is coming. Which is the best thing to do?'),
            figure: { svg: figCheckPurpose, alt: q('Tờ lịch ghi ngày 20 tháng 11.', 'A calendar showing 20 November.') },
            options: [
              { text: q('Viết thiệp cảm ơn thầy cô', 'Write teachers a thank-you card'), svg: optThankCard, alt: q('Một tấm thiệp.', 'A greeting card.'), correct: true, feedback: q('Đúng rồi. Ngày Nhà giáo Việt Nam là dịp cảm ơn thầy cô bằng lời chúc, tấm thiệp hay việc làm tốt.', 'Right. Vietnamese Teachers\' Day is for thanking teachers with kind words, cards or good deeds.') },
              { text: q('Đánh trống đón năm học mới', 'Beat the drum for new term'), svg: optNewTerm, alt: q('Cái trống trường.', 'A school drum.'), feedback: q('Tháng 11 thì năm học bắt đầu chưa? Con nhớ lại ngày này dành cho ai nhé.', 'Has the school year already started by November? Remember who this day is for.') },
              { text: q('Mua quà thật đắt tiền', 'Buy a very expensive gift'), svg: optBigGift, alt: q('Một hộp quà lớn buộc nơ.', 'A large ribboned gift box.'), feedback: q('Thầy cô vui vì món quà đắt hay vì tấm lòng của con?', 'Are teachers happy because of the price, or because you care?') }
            ],
            explain: q('Ngày Nhà giáo Việt Nam 20 tháng 11 là dịp bày tỏ lòng biết ơn thầy cô, không phải để so sánh quà.', 'Vietnamese Teachers\' Day on 20 November is for thanking teachers, never comparing gifts.')
          } },
          { type: 'callout', kind: 'myth', text: q('Dọn dẹp sau sự kiện là việc chung của mọi người tham gia, không phải việc riêng của cô chú lao công.', 'Tidying up after an event belongs to everyone who took part, not only the school cleaners.') },
          { type: 'chain', title: q('An toàn khi đông và sạch sau sự kiện', 'Safe in crowds and tidy afterwards'), items: [
            { text: q('Đi theo lớp, xếp hàng gọn, không chen ở cửa.', 'Stay with class, queue neatly, never push at doors or stairs.'), svg: chainQueue, alt: q('Bốn bạn học sinh xếp hàng gọn gàng cùng vào sân, có bạn ngồi xe lăn đi cùng.', 'Four pupils queueing neatly together, including a classmate in a wheelchair.') },
            { text: q('Xong sự kiện cùng nhặt rác, phân loại, cất đồ.', 'Afterwards, pick up litter, sort waste and pack up together.'), svg: chainTidy, alt: q('Hai bạn học sinh cùng nhặt rác bỏ vào thùng có nắp.', 'Two pupils placing litter into a lidded bin.') }
          ] },
          { type: 'check', question: {
            id: 'w-lost', type: 'mcq',
            prompt: q('Ở ngày hội thể thao đông người, con bị lạc lớp thì làm gì?', 'At a busy sports day, what should you do if separated from class?'),
            figure: { svg: figCheckLost, alt: q('Một bạn nhỏ đứng trên sân trường đông người, gần đó có cô giáo.', 'A pupil standing on a busy school yard with a teacher nearby.') },
            options: [
              { text: q('Chạy khắp sân trường đi tìm', 'Run across the yard to search'), svg: optRunYard, alt: q('Bạn nhỏ chạy đi theo mũi tên.', 'Pupil running across the yard.'), feedback: q('Chạy khắp sân dễ bị lạc xa hơn và thầy cô khó tìm thấy con. Đứng yên ở đâu sẽ an toàn hơn?', 'Running around makes it harder for your teacher to find you. Where is safer to wait?') },
              { text: q('Tự đi ra cổng trường chờ', 'Walk out to the gate alone'), svg: optGate, alt: q('Cánh cổng trường ở phía ngoài.', 'The outer school gate.'), feedback: q('Không tự ý đi ra ngoài cổng trường một mình khi lạc lớp. Trong sân trường con có thể hỏi ai?', 'Never walk out to the gate alone. Who inside the school yard can help you?') },
              { text: q('Đứng yên, hỏi thầy cô gần', 'Stay visible and ask a teacher'), svg: optAskTeacher, alt: q('Bạn nhỏ đứng hỏi cô giáo gần đó.', 'Pupil staying put and asking a nearby teacher.'), correct: true, feedback: q('Đúng rồi. Đứng yên ở nơi dễ thấy và nhờ thầy cô gần đó giúp sẽ gặp lại lớp rất nhanh.', 'Right. Staying in a clear spot and asking a teacher nearby reunites you with your class safely.') }
            ],
            explain: q('Khi bị lạc lớp ở nơi đông người, hãy đứng yên ở chỗ dễ thấy hoặc nhờ thầy cô gần đó giúp.', 'If separated from your class in a crowd, stay in a visible spot or ask a nearby teacher for help.')
          } }
        ]
      },
      summary: {
        figure: { svg: figSummary, alt: q('Bốn ô: mục đích riêng, cùng góp sức, xếp hàng gọn và nhặt rác sạch.', 'Four boxes: own purpose, all take part, stay in line, tidy up after.') },
        keyPoints: [
          { text: q('Mỗi trường có sự kiện riêng.', 'Each school holds its own events.'), svg: kpPurpose, alt: q('Tờ lịch ngày 5 tháng 9.', '5 September calendar.') },
          { text: q('Ai cũng góp việc vừa sức.', 'Everyone helps in their way.'), svg: kpJoin, alt: q('Hai bạn cùng tham gia sự kiện.', 'Two classmates taking part together.') },
          { text: q('Lạc lớp thì hỏi thầy cô.', 'Lost? Ask a teacher.'), svg: kpCrowd, alt: q('Hai bạn đứng cùng nhau.', 'Two pupils standing together.') },
          { text: q('Tan lễ: nhặt rác, cất đồ.', 'After events, clear up together.'), svg: kpClean, alt: q('Thùng rác sạch có nắp.', 'Clean lidded rubbish bin.') }
        ],
        links: [
          { lesson: 's2-home-safety', note: q('Giữ sạch và giữ an toàn ở nhà hay ở trường đều giúp mọi người khoẻ mạnh, vui vẻ.', 'Keeping both home and school clean and safe helps everyone stay healthy and happy.') }
        ]
      },
      practice: {
        questions: [
          { id: 'p-error', type: 'mcq', kind: 'find-error',
            prompt: q('Minh đứng lên ghế nhựa và nói: Không sao đâu! Vì sao Minh sai?', 'Minh stands on a plastic chair and says: It is fine! Why is Minh wrong?'),
            figure: { svg: figP1, alt: q('Hai chiếc ghế nhựa xếp thành hàng trong sân trường xem văn nghệ.', 'Two plastic chairs lined up in the school yard for a show.') },
            options: [
              { text: q('Vì đứng xem mau mỏi chân', 'Standing makes legs tired'), svg: optTired, alt: q('Một bạn đang đứng.', 'A pupil standing.'), feedback: q('Mỏi chân thì nghỉ được. Điều gì đáng lo hơn khi đứng trên cao?', 'Tired legs can rest. What is more worrying about standing up high?') },
              { text: q('Vì ghế dễ trượt, lật', 'The chair can slip and tip'), svg: optTipChair, alt: q('Chiếc ghế nhựa bị nghiêng.', 'A plastic chair tilting.'), correct: true, feedback: q('Đúng rồi. Ghế nhựa nhẹ, dễ trượt và lật nên đứng lên dễ ngã, lại che các bạn ngồi sau.', 'Right. A light plastic chair can slip and tip, so you may fall, and it blocks pupils behind.') },
              { text: q('Vì ghế chỉ dành cho khách', 'Chairs are only for guests'), svg: optGuestChair, alt: q('Một chiếc ghế nhựa đặt trên sân.', 'One plastic chair on the yard.'), feedback: q('Các bạn học sinh có được ngồi ghế khi xem văn nghệ không? Con nghĩ lại nhé.', 'May pupils sit on chairs to watch a show? Think again.') }
            ],
            explain: q('Không đứng lên ghế khi xem sự kiện vì ghế dễ trượt ngã và che tầm nhìn của các bạn ngồi sau.', 'Never stand on chairs at events because they can tip over and block the view behind you.') },
          { id: 'p-whatif', type: 'mcq', kind: 'what-if',
            prompt: q('Nếu đang dự lễ ngoài sân mà mưa to, lớp con làm gì?', 'If heavy rain starts during an outdoor event, what should your class do?'),
            figure: { svg: figP2, alt: q('Hàng ghế ngoài sân, trên có mây và mưa.', 'Chairs in the yard under a cloud and rain.') },
            options: [
              { text: q('Theo hàng vào chỗ có mái', 'Go under a roof in line'), svg: optShelter, alt: q('Hai bạn đứng dưới mái nhà.', 'Two pupils under a roof.'), correct: true, feedback: q('Đúng rồi. Cả lớp theo thầy cô vào chỗ có mái, đi theo hàng thì không ai bị ngã hay lạc.', 'Right. Follow the teacher to shelter in line, so nobody falls or gets lost.') },
              { text: q('Chạy ùa vào cửa gần nhất', 'Rush through the nearest door'), svg: optRushDoor, alt: q('Ba bạn dồn sát nhau trước cửa.', 'Three pupils bunched up at a door.'), feedback: q('Sân ướt mà ai cũng chạy ùa vào một cửa thì dễ xảy ra chuyện gì?', 'The yard is wet. What could happen if everyone rushes at one door?') },
              { text: q('Đứng chờ dưới gốc cây to', 'Wait under a big tree'), svg: optUnderTree, alt: q('Một bạn đứng cạnh cây to.', 'A pupil beside a big tree.'), feedback: q('Mưa to có thể kèm sấm sét và gió mạnh. Đứng dưới cây có an toàn không?', 'Heavy rain can bring lightning and strong wind. Is it safe under a tree?') }
            ],
            explain: q('Mưa to thì cả lớp theo thầy cô vào chỗ có mái, đi theo hàng, không chen và không đứng dưới cây.', 'In heavy rain, follow your teacher to shelter in line; do not push or stand under trees.') },
          { id: 'p-connect-1', type: 'mcq', kind: 'connect',
            prompt: q('Sự kiện nào thường diễn ra vào ngày 5 tháng 9?', 'Which event usually takes place on 5 September?'),
            figure: { svg: figP3, alt: q('Tờ lịch ghi ngày 5 tháng 9.', 'Calendar showing 5 September.') },
            options: [
              { text: q('Tết trồng cây', 'Tree Planting Festival'), svg: optTreeDay, alt: q('Một cây xanh mới trồng.', 'A newly planted green tree.'), feedback: q('Tết trồng cây thường vào mùa xuân. Tháng 9 đã tới mùa xuân chưa?', 'Tree Planting Festival is usually in spring. Is September in spring?') },
              { text: q('Ngày Nhà giáo Việt Nam', 'Vietnamese Teachers\' Day'), svg: optTeacherDay, alt: q('Một tấm thiệp.', 'A greeting card.'), feedback: q('Ngày Nhà giáo là ngày con chúc mừng thầy cô. Ngày đó ở tháng mấy nhỉ?', 'That is the day you thank your teachers. Which month is it in?') },
              { text: q('Lễ khai giảng', 'School opening ceremony'), svg: optOpening, alt: q('Cái trống trường.', 'A school drum.'), correct: true, feedback: q('Đúng rồi. Lễ khai giảng thường vào ngày 5 tháng 9 để chào đón năm học mới.', 'Right. The opening ceremony is usually on 5 September to welcome the new school year.') }
            ],
            explain: q('Lễ khai giảng thường vào ngày 5 tháng 9, còn Ngày Nhà giáo Việt Nam vào ngày 20 tháng 11.', 'The opening ceremony is usually on 5 September, and Vietnamese Teachers\' Day is on 20 November.') },
          { id: 'p-connect-2', type: 'mcq', kind: 'connect',
            prompt: q('Mai có hội thể thao. Việc nào cần làm xong hôm nay?', 'Sports day is tomorrow. Which job must be finished today?'),
            figure: { svg: figP4, alt: q('Sân trường trống, có một cây xanh và một lá cờ.', 'An empty school yard with a tree and a flag.') },
            options: [
              { text: q('Nhặt vỏ chai trên sân', 'Collect bottles in the yard'), svg: optBottles, alt: q('Hai vỏ chai và thùng rác.', 'Two bottles and a bin.'), feedback: q('Hội chưa diễn ra thì sân đã có vỏ chai chưa? Con chọn lại nhé.', 'Would there be bottles before the event has happened? Choose again.') },
              { text: q('Kẻ vạch đường chạy', 'Mark the running lanes'), svg: optTrack, alt: q('Sân có các vạch trắng.', 'A yard with white lines.'), correct: true, feedback: q('Đúng rồi. Có vạch sẵn thì sáng mai các bạn thi chạy được ngay.', 'Right. With lanes ready, the races can start tomorrow morning.') },
              { text: q('Cổ vũ các bạn thi chạy', 'Cheer for the runners'), svg: optCheerRun, alt: q('Một bạn chạy, một bạn đứng xem.', 'One pupil runs while another watches.'), feedback: q('Hôm nay đã có bạn nào thi chạy để cổ vũ chưa?', 'Is anyone racing today for you to cheer?') }
            ],
            explain: q('Kẻ vạch là việc chuẩn bị, làm trước; cổ vũ làm trong lúc thi; nhặt vỏ chai làm sau khi xong.', 'Marking lines is preparation; cheering happens during the races; collecting bottles comes afterwards.') }
        ]
      },
      apply: {
        intro: q('Vận dụng cách tham gia sự kiện vui, an toàn cùng cả lớp.', 'Use safe, thoughtful habits with your whole class at school events.'),
        questions: [
          { id: 'a-wheelchair', type: 'mcq', kind: 'real-world',
            prompt: q('Lớp và bạn đi xe lăn cùng vào sân lễ. Cả lớp đi thế nào?', 'Your class, with a classmate in a wheelchair, enters the yard. How should everyone go?'),
            figure: { svg: figA1, alt: q('Ba bạn học sinh cùng vào sân dự lễ, trong đó bạn ở giữa ngồi xe lăn đi cùng lớp.', 'Three classmates entering the school yard together, including a pupil in a wheelchair.') },
            options: [
              { text: q('Đi theo hàng, chừa lối rộng', 'Walk in line, keep path wide'), svg: optWideLine, alt: q('Hai bạn cùng đi theo hàng rộng rãi, có bạn ngồi xe lăn.', 'Pupils moving in line with plenty of space, including a wheelchair user.'), correct: true, feedback: q('Đúng rồi. Cả lớp đi theo hàng đều và chừa lối rộng giúp bạn đi xe lăn cùng vào sân an toàn, thoải mái.', 'Right. Walking in line with a clear path lets everyone, including a wheelchair user, enter safely.') },
              { text: q('Chen nhanh lên trước giữ chỗ', 'Rush ahead to grab seats first'), svg: optRushSeat, alt: q('Hai bạn chen sát nhau chạy lên trước.', 'Two pupils pushing close together to rush ahead.'), feedback: q('Chen lấn vừa dễ va chạm vừa chặn lối đi của cả lớp. Cách đi nào để mọi người cùng vào gọn gàng?', 'Pushing causes bumps and blocks the path. How can everyone enter smoothly together?') },
              { text: q('Đẩy xe bạn chạy thật nhanh', 'Push the wheelchair very fast'), svg: optPushFast, alt: q('Một bạn đẩy xe lăn, có mũi tên về phía trước.', 'A pupil pushing a wheelchair, with a forward arrow.'), feedback: q('Chạy nhanh ở chỗ đông có dễ va vào ai không? Bạn có muốn được đẩy không?', 'Could you bump into someone in a crowd? Does your classmate want to be pushed?') }
            ],
            explain: q('Đi theo hàng gọn và chừa lối đi thông thoáng giúp mọi bạn trong lớp cùng dự sự kiện an toàn.', 'Walking in neat lines with a clear path helps every classmate attend the event safely together.') },
          { id: 'a-school-diff', type: 'mcq', kind: 'real-world',
            prompt: q('Trường bạn có hội sách, trường con trồng cây. Câu nào đúng?', 'Your friend\'s school has a book fair; yours has tree planting. Which is true?'),
            figure: { svg: figA2, alt: q('Bên trái là hội chợ sách, bên phải là ngày Tết trồng cây của hai trường khác nhau.', 'Left: book fair; right: tree planting day at two different schools.') },
            options: [
              { text: q('Hai trường phải làm giống nhau', 'Both schools must do the same'), svg: optSameEvents, alt: q('Hai cuốn sách giống hệt nhau.', 'Two identical books.'), feedback: q('Hai trường trong đề có làm giống nhau không? Như thế có sao không?', 'Do the two schools here do the same thing? Is that a problem?') },
              { text: q('Không có hội sách là kém', 'No book fair means worse'), svg: optMissingFair, alt: q('Một cuốn sách màu xám.', 'A grey book.'), feedback: q('Trồng cây có đem lại điều tốt cho trường không? Con nghĩ thêm nhé.', 'Does planting trees do a school good? Think a little more.') },
              { text: q('Mỗi trường có sự kiện riêng', 'Each school has its own events'), svg: optOwnEvents, alt: q('Một bên là sách, một bên là cây xanh.', 'A book on one side and a green tree on the other.'), correct: true, feedback: q('Đúng rồi. Mỗi trường chọn sự kiện hợp với trường mình, trường nào cũng vui theo cách riêng.', 'Right. Each school picks events that suit it, and each is fun in its own way.') }
            ],
            explain: q('Mỗi trường có thể tổ chức các sự kiện khác nhau, miễn vui, ý nghĩa, an toàn và sạch sẽ.', 'Different schools hold different events, all aiming to be enjoyable, meaningful, safe and tidy.') }
        ],
        mission: q('Ở sự kiện sắp tới của trường, con chọn một việc vừa sức trước hoặc sau buổi lễ để làm cùng lớp nhé.', 'At your next school event, pick one manageable task before or after to do with your class.')
      },
      review: {
        cards: [
          { id: 'c-dates', front: q('Lễ khai giảng và Ngày Nhà giáo Việt Nam thường vào ngày nào?', 'When are the opening ceremony and Vietnamese Teachers\' Day?'), back: q('Lễ khai giảng thường vào 5 tháng 9; Ngày Nhà giáo Việt Nam là 20 tháng 11.', 'Opening ceremony is usually 5 September; Vietnamese Teachers\' Day is 20 November.'), figure: { svg: kpPurpose, alt: q('Tờ lịch 5 tháng 9.', '5 September calendar.') } },
          { id: 'c-join', front: q('Bạn không lên sân khấu biểu diễn có tham gia sự kiện được không?', 'Can a pupil who does not perform on stage still take part?'), back: q('Có. Ai cũng góp được việc vừa sức như bày sách, đón bạn, cổ vũ hay dọn dẹp.', 'Yes. Everyone can help by setting up, welcoming, cheering or tidying up.'), figure: { svg: kpJoin, alt: q('Các bạn cùng tham gia.', 'Classmates taking part together.') } },
          { id: 'c-crowd', front: q('Khi dự sự kiện đông người, cần đi và ngồi thế nào cho an toàn?', 'How should you move and sit safely at a crowded event?'), back: q('Đi theo lớp, xếp hàng gọn, không chen lấn ở cửa hay cầu thang, không đứng lên ghế.', 'Stay with class, queue neatly, never push at doors or stairs, never stand on chairs.'), figure: { svg: kpCrowd, alt: q('Xếp hàng an toàn.', 'Safe queuing.') } },
          { id: 'c-lost', front: q('Nếu bị lạc lớp giữa sân trường đông người thì làm gì?', 'What should you do if separated from your class in a crowd?'), back: q('Đứng yên ở chỗ dễ thấy hoặc nhờ thầy cô gần đó giúp, không chạy lung tung.', 'Stay in a visible spot or ask a nearby teacher; do not run around.') },
          { id: 'c-after', front: q('Sau khi sự kiện ở trường kết thúc, cả lớp cần làm gì?', 'What should the class do after a school event ends?'), back: q('Cùng nhặt rác, phân loại rác đúng thùng và cất bàn ghế, đồ dùng gọn gàng.', 'Pick up litter, sort waste into bins and pack tables and items neatly.'), figure: { svg: kpClean, alt: q('Nhặt rác sạch.', 'Tidy up litter.') } }
        ]
      }
    }
  };

  KL.registerLesson(lesson);
})(typeof window !== 'undefined' ? window : globalThis);
