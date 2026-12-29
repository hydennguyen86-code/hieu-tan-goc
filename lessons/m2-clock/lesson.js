/* [Gemini] m2-clock · Xem đồng hồ và tờ lịch (grade 2, Toán).
 * CHỜ ĐỐI CHIẾU SGK: viết theo Chương trình GDPT 2018 (Thông tư 32/2018/TT-BGDĐT). Tên bài, số bài và thuật ngữ
 * chưa đối chiếu với sách giáo khoa Toán 2 (Kết nối tri thức với cuộc sống).
 * Nội dung lớp 2: chỉ dùng kim dài ở số 12 (giờ đúng), số 3 (15 phút), số 6 (30 phút / rưỡi); giờ chiều 24 giờ;
 * xem thứ và ngày trên tờ lịch (tháng giả định không ghi năm).
 * Mọi đồng hồ vẽ bằng công thức góc hình học chính xác từ KL.widgets['m2-clock/hands'].art.clock.
 * Mọi lời văn và hình vẽ đều tự soạn hoàn toàn mới.
 */
(function (root) {
  'use strict';
  var KL = root.KL, T = KL.svg.t, card = KL.svg.card, arrow = KL.svg.arrow;
  var A = KL.widgets['m2-clock/hands'].art;
  var INK = '#1e293b', GREY = '#475569';

  function q(vi, en, say) {
    var o = { vi: vi, en: en };
    if (say) o.say = say;
    return o;
  }
  function searchUrl(s) { return 'https://www.youtube.com/results?search_query=' + encodeURIComponent(s); }
  function pic(inner) { return '<svg viewBox="0 0 160 120" xmlns="http://www.w3.org/2000/svg"><rect width="160" height="120" rx="14" fill="#f8fafc"/>' + inner + '</svg>'; }
  function badge(x, y, w, h, vi, en, fill, stroke, ink) {
    return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="12" fill="' + (fill || '#ffffff') + '" stroke="' + (stroke || '#cbd5e1') + '" stroke-width="2.5"/>' +
      T(x + w / 2, y + h / 2 + (vi === en ? 8 : 2), vi, en, { size: 22, weight: 800, fill: ink || INK });
  }
  function mark(x, y, r, kind) {
    if (kind === 'tick') return '<path d="M' + (x - r) + ',' + y + ' L' + (x - r * 0.3) + ',' + (y + r * 0.7) + ' L' + (x + r) + ',' + (y - r * 0.8) + '" stroke="' + GREY + '" stroke-width="7" fill="none" stroke-linecap="round" stroke-linejoin="round"/>';
    return '<path d="M' + (x - r) + ',' + (y - r) + ' L' + (x + r) + ',' + (y + r) + ' M' + (x + r) + ',' + (y - r) + ' L' + (x - r) + ',' + (y + r) + '" stroke="' + GREY + '" stroke-width="7" stroke-linecap="round"/>';
  }
  function calBadge(textVi, textEn) {
    return pic('<rect x="20" y="14" width="120" height="92" rx="12" fill="#ffffff" stroke="#64748b" stroke-width="3"/>' +
      '<rect x="20" y="14" width="120" height="24" rx="12" fill="#dbeafe"/>' +
      '<rect x="20" y="28" width="120" height="10" fill="#dbeafe"/>' +
      T(80, 68, textVi, textEn, { size: 20, weight: 800, fill: INK }));
  }

  /* ---------- Figures (400 x H) ---------- */
  var figHook = card(A.clock(200, 110, 94, 7, 0, { numSize: 22 }), 220);

  var figHandHour = card(
    A.clock(106, 110, 84, 1, 0, { numSize: 18 }) +
    arrow(212, 92, 126, 92, '#ea580c', 4) +
    T(296, 86, 'Kim ngắn', 'Short hand', { size: 26, weight: 800, fill: '#c2410c' }) +
    T(296, 154, '24 giờ / ngày', '24 h / day', { size: 22, weight: 700, fill: GREY }), 220);

  var figHandMin = card(
    A.clock(106, 110, 84, 1, 0, { numSize: 18 }) +
    arrow(212, 66, 114, 66, '#2563eb', 4) +
    T(296, 76, 'Kim dài', 'Long hand', { size: 26, weight: 800, fill: '#1d4ed8' }) +
    T(296, 152, '60 phút / giờ', '60 min / h', { size: 22, weight: 700, fill: GREY }), 220);

  var figOclock = card(
    A.clock(125, 110, 88, 11, 0, { numSize: 19 }) +
    T(305, 96, '11 giờ đúng', "11 o'clock", { size: 28, weight: 800, fill: INK }) +
    T(305, 166, 'Số 12', 'On 12', { size: 24, weight: 700, fill: '#2563eb' }), 220);

  var figQuarterHalf = card(
    A.clock(104, 96, 78, 11, 15, { numSize: 18 }) +
    T(104, 198, '15 phút', '15 min', { size: 24, weight: 800, fill: '#2563eb' }) +
    A.clock(296, 96, 78, 11, 30, { numSize: 18 }) +
    T(296, 198, '30 phút', '30 min', { size: 24, weight: 800, fill: '#2563eb' }), 232);

  var figCheckQuarter = card(A.clock(200, 110, 94, 10, 15, { numSize: 20 }), 220);

  var figPmRule = card(
    A.clock(98, 108, 78, 1, 0, { numSize: 18 }) +
    arrow(188, 108, 232, 108, '#ea580c', 5) +
    badge(244, 62, 140, 92, '13 giờ', '13:00', '#ffedd5', '#ea580c', '#9a3412') +
    T(200, 206, '1 + 12 = 13', '1 + 12 = 13', { size: 26, weight: 800, fill: '#9a3412' }), 224);

  var figCalExample = card(A.calendar('Tháng 4', 'April', 2, 30, null), 268);

  var figMonthDays = card(
    '<rect x="20" y="54" width="80" height="100" rx="12" fill="#e0f2fe" stroke="#0284c7" stroke-width="3"/>' +
    T(60, 116, '28', '28', { size: 36, weight: 800, fill: '#0369a1' }) +
    '<rect x="114" y="54" width="80" height="100" rx="12" fill="#e0f2fe" stroke="#0284c7" stroke-width="3"/>' +
    T(154, 116, '29', '29', { size: 36, weight: 800, fill: '#0369a1' }) +
    '<rect x="208" y="54" width="80" height="100" rx="12" fill="#dcfce7" stroke="#16a34a" stroke-width="3"/>' +
    T(248, 116, '30', '30', { size: 36, weight: 800, fill: '#15803d' }) +
    '<rect x="302" y="54" width="80" height="100" rx="12" fill="#fef3c7" stroke="#d97706" stroke-width="3"/>' +
    T(342, 116, '31', '31', { size: 36, weight: 800, fill: '#b45309' }) +
    T(200, 190, 'Số ngày trong tháng', 'Days in a month', { size: 24, weight: 700, fill: GREY }), 224);

  var figCheckAfternoon = card(
    A.clock(140, 110, 88, 4, 0, { numSize: 22 }) +
    A.sunIcon(316, 78, 22) +
    T(316, 148, '4 giờ chiều', '4 p.m.', { size: 26, weight: 800, fill: '#b45309' }), 220);

  var figSummary = (function () {
    var box = function (x, y) { return '<rect x="' + x + '" y="' + y + '" width="180" height="176" rx="14" fill="#ffffff" stroke="#cbd5e1" stroke-width="2.5"/>'; };
    var o = '';
    o += box(14, 14) +
      '<line x1="56" y1="60" x2="116" y2="60" stroke="#ea580c" stroke-width="10" stroke-linecap="round"/>' +
      '<line x1="56" y1="92" x2="152" y2="92" stroke="#2563eb" stroke-width="5" stroke-linecap="round"/>' +
      T(104, 148, 'Ngắn: giờ', 'Short: hour', { size: 24, weight: 800, fill: INK });
    o += box(206, 14) +
      '<rect x="226" y="34" width="64" height="64" rx="10" fill="#dbeafe" stroke="#2563eb" stroke-width="2.5"/>' +
      T(258, 78, '15', '15', { size: 34, weight: 800, fill: '#1d4ed8' }) +
      '<rect x="302" y="34" width="64" height="64" rx="10" fill="#dbeafe" stroke="#2563eb" stroke-width="2.5"/>' +
      T(334, 78, '30', '30', { size: 34, weight: 800, fill: '#1d4ed8' }) +
      T(296, 148, 'Số 3 và số 6', 'On 3 and 6', { size: 24, weight: 800, fill: INK });
    o += box(14, 204) + A.sunIcon(104, 260, 22) + T(104, 338, 'Chiều: + 12', 'PM: add 12', { size: 24, weight: 800, fill: '#b45309' });
    o += box(206, 204) + '<rect x="256" y="224" width="80" height="68" rx="10" fill="#dbeafe" stroke="#2563eb" stroke-width="2.5"/>' +
      T(296, 270, '31', '31', { size: 34, weight: 800, fill: '#1e3a8a' }) +
      T(296, 338, 'Thứ và ngày', 'Day & date', { size: 24, weight: 800, fill: INK });
    return card(o, 396);
  })();

  var kpHands = card(A.clock(200, 90, 82, 1, 0, { numSize: 18 }), 180);
  var kpQuarter = card(A.clock(200, 90, 82, 1, 15, { numSize: 18 }), 180);
  var kpPm = card(A.sunIcon(110, 90, 26) + arrow(162, 90, 214, 90, '#ea580c', 5) + badge(228, 52, 130, 76, '+ 12', '+ 12', '#ffedd5', '#ea580c', '#9a3412'), 180);
  var kpCal = card('<rect x="130" y="24" width="140" height="132" rx="14" fill="#ffffff" stroke="#2563eb" stroke-width="3"/><rect x="130" y="24" width="140" height="36" rx="14" fill="#dbeafe"/>' + T(200, 118, '30', '30', { size: 42, weight: 800, fill: '#1e3a8a' }), 180);

  var figPracticeHalf = card(A.clock(200, 110, 94, 8, 30, { numSize: 20 }), 220);

  var figPracticeError = card(
    A.clock(120, 110, 88, 4, 30, { numSize: 19 }) +
    '<path d="M226,46 H376 Q388,46 388,58 V142 Q388,154 376,154 H254 L224,174 L234,154 Q226,154 226,142 Z" fill="#ffffff" stroke="#64748b" stroke-width="3"/>' +
    T(306, 94, '5 giờ rưỡi', 'Half past 5', { size: 26, weight: 800, fill: GREY }), 220);

  var figPracticeWhatIf = card(
    A.clock(200, 110, 94, 5, 0, { numSize: 20, arrowFromDeg: 6, arrowToDeg: 174 }), 220);

  var figPracticeCal = card(A.calendar('Tháng 6', 'June', 0, 30, null), 268);

  var figApplyFootball = card(
    '<rect x="34" y="24" width="332" height="172" rx="16" fill="#ecfdf5" stroke="#16a34a" stroke-width="3"/>' +
    A.sunIcon(94, 82, 20) +
    T(230, 68, 'Đá bóng', 'Football', { size: 28, weight: 800, fill: '#166534' }) +
    T(200, 142, '18 giờ', '18:00', { size: 38, weight: 800, fill: '#15803d' }), 220);

  var figApplyCal = card(A.calendar('Tháng 8', 'August', 2, 31, null), 268);

  /* ---------- Option pictures (160 x 120) ---------- */
  function timeCard(h, m) { return pic(A.clock(80, 60, 52, h, m, { numSize: 10 })); }
  function numCard(vi, en, bg, stroke, ink) {
    return pic('<rect x="16" y="18" width="128" height="84" rx="14" fill="' + (bg || '#ffffff') + '" stroke="' + (stroke || '#64748b') + '" stroke-width="3"/>' +
      T(80, 62, vi, en, { size: 24, weight: 800, fill: ink || INK }));
  }

  var lesson = {
    id: 'm2-clock',
    version: 1,
    minutes: 15,
    summary: q('Cách xem đồng hồ đến 15 phút, 30 phút, giờ chiều và tờ lịch.', 'How to read clocks to 15 and 30 minutes, afternoon hours and calendars.'),
    terms: [
      { vi: 'kim ngắn', en: 'hour hand', note: q('Kim ngắn và dày hơn, chỉ số giờ.', 'The shorter, thicker hand showing the hour.') },
      { vi: 'kim dài', en: 'minute hand', note: q('Kim dài và mảnh hơn, chỉ số phút.', 'The longer, thinner hand showing minutes.') },
      { vi: 'giờ rưỡi', en: 'half past', note: q('Lúc 30 phút, kim dài chỉ số 6.', '30 minutes past, long hand on 6.') },
      { vi: 'tờ lịch', en: 'calendar', note: q('Bảng ghi các thứ và ngày trong tháng.', 'A chart showing days and dates in a month.') }
    ],
    videos: [
      { kind: 'search', lang: 'vi', source: 'YouTube', title: q('Xem đồng hồ toán lớp 2', 'Reading clocks Grade 2 (Vietnamese)'), url: searchUrl('toán lớp 2 xem đồng hồ tờ lịch') },
      { kind: 'search', lang: 'en', source: 'YouTube', title: q('Xem đồng hồ tiếng Anh', 'Telling time to half and quarter hour'), url: searchUrl('telling time quarter past half past kids') }
    ],
    steps: {
      hook: {
        scenario: q('Sáng nay An nhìn đồng hồ trước khi đi học.', 'This morning, An looks at the clock before school.'),
        figure: { svg: figHook, alt: q('Đồng hồ có kim ngắn chỉ số 7, kim dài chỉ số 12.', 'A clock with the short hand on 7 and the long hand on 12.') },
        prompt: q('Kim ngắn chỉ số 7, kim dài chỉ số 12. Mấy giờ rồi?', 'The short hand is on 7, the long hand on 12. What time is it?'),
        options: [
          { text: q('12 giờ', "12 o'clock"), svg: numCard('12 giờ', "12 o'clock", '#f1f5f9', '#64748b', INK), alt: q('Thẻ ghi 12 giờ.', 'Card showing 12 o clock.') },
          { text: q('7 giờ đúng', "7 o'clock"), svg: numCard('7 giờ', "7 o'clock", '#f1f5f9', '#64748b', INK), alt: q('Thẻ ghi 7 giờ.', 'Card showing 7 o clock.') },
          { text: q('7 giờ 12 phút', '7:12', { vi: '7 giờ 12 phút', en: 'seven twelve' }), svg: numCard('7 giờ 12', '7 and 12', '#f1f5f9', '#64748b', INK), alt: q('Thẻ ghi 7 giờ 12.', 'Card showing 7 and 12.') }
        ],
        answer: 1,
        reveal: q('Là 7 giờ đúng. Kim ngắn chỉ giờ, còn kim dài chỉ số 12 báo hiệu giờ đúng.', "It is 7 o'clock. The short hand shows the hour, and the long hand on 12 means o'clock.")
      },
      explore: {
        intro: q('Con xoay kim đồng hồ, đoán vị trí kim ngắn và đổi giờ chiều.', 'Turn the clock hands, predict the short hand and match afternoon hours.'),
        widget: 'm2-clock/hands',
        tasks: [
          { id: 'set-clock', text: q('Mục 1: đặt đồng hồ chỉ 2 giờ 15 phút.', 'Tab 1: set the clock to quarter past 2.'), auto: true },
          { id: 'predict-half', text: q('Mục 2: đoán kim ngắn lúc 9 giờ 30 phút rồi bấm xem.', 'Tab 2: predict the short hand at half past 9, then show.'), auto: true },
          { id: 'match-24h', text: q('Mục 3: chọn cách gọi 24 giờ của 3 giờ chiều.', 'Tab 3: match 3 in the afternoon to 24-hour time.'), auto: true }
        ]
      },
      why: {
        blocks: [
          { type: 'chain', title: q('Hai kim trên mặt đồng hồ', 'Two hands on the clock'), items: [
            { text: q('Kim ngắn chỉ giờ. Một ngày có 24 giờ.', 'The short hand shows hours. A day has 24 hours.'), svg: figHandHour, alt: q('Đồng hồ chỉ 1 giờ, mũi tên chỉ vào kim ngắn.', 'Clock at 1 o clock with an arrow to the short hand.') },
            { text: q('Kim dài chỉ phút. Một giờ có 60 phút.', 'The long hand shows minutes. An hour has 60 minutes.'), svg: figHandMin, alt: q('Đồng hồ chỉ 1 giờ, mũi tên chỉ vào kim dài.', 'Clock at 1 o clock with an arrow to the long hand.') },
            { text: q('Kim dài chỉ số 12 là giờ đúng.', 'Long hand on 12 means o clock.'), svg: figOclock, alt: q('Đồng hồ chỉ 11 giờ đúng.', 'Clock showing 11 o clock.') },
            { text: q('Số 3 là 15 phút, số 6 là rưỡi.', '3 means 15 minutes; 6 means half past.'), svg: figQuarterHalf, alt: q('Hai đồng hồ: 11 giờ 15 phút và 11 giờ 30 phút.', 'Two clocks: quarter past 11 and half past 11.') }
          ] },
          { type: 'check', question: {
            id: 'w-quarter', type: 'mcq',
            prompt: q('Đồng hồ này đang chỉ mấy giờ?', 'What time does this clock show?'),
            figure: { svg: figCheckQuarter, alt: q('Đồng hồ có kim ngắn qua số 10 một chút, kim dài chỉ số 3.', 'Clock with short hand just past 10 and long hand on 3.') },
            options: [
              { text: q('10 giờ 3 phút', '3 minutes past 10'), svg: numCard('10 giờ 3', '3 past 10', '#f1f5f9', '#64748b', INK), alt: q('Thẻ ghi 10 giờ 3 phút.', 'Card showing 3 minutes past 10.'), feedback: q('Kim dài chỉ số 3 không phải 3 phút. Con nhớ lại xem từ số 12 tới số 3 là bao nhiêu phút?', 'The long hand on 3 is not 3 minutes. How many minutes from 12 to 3?') },
              { text: q('10 giờ 30 phút', '30 minutes past 10'), svg: numCard('10 giờ 30', '30 past 10', '#f1f5f9', '#64748b', INK), alt: q('Thẻ ghi 10 giờ 30 phút.', 'Card showing 30 minutes past 10.'), feedback: q('30 phút là lúc kim dài chỉ số 6. Con nhìn lại kim dài đang chỉ số mấy?', '30 minutes is when the long hand points to 6. Which number is it on now?') },
              { text: q('10 giờ 15 phút', '15 minutes past 10'), svg: numCard('10 giờ 15', '15 past 10', '#f1f5f9', '#64748b', INK), alt: q('Thẻ ghi 10 giờ 15 phút.', 'Card showing 15 minutes past 10.'), correct: true, feedback: q('Đúng rồi. Kim ngắn qua số 10, kim dài chỉ số 3 là 10 giờ 15 phút.', 'Right. Short hand past 10 and long hand on 3 is 15 minutes past 10.') }
            ],
            explain: q('Kim dài chỉ số 3 là 15 phút, nên đồng hồ chỉ 10 giờ 15 phút.', 'Long hand on 3 means 15 minutes, so the clock shows 15 minutes past 10.')
          } },
          { type: 'callout', kind: 'myth', text: q('Thấy kim dài chỉ số 3, nhiều bạn đọc là 3 phút. Từ số 12 tới số 3 là 15 phút.', 'Seeing the long hand on 3, many read 3 minutes. From 12 to 3 is 15 minutes.') },
          { type: 'chain', title: q('Giờ chiều và tờ lịch', 'Afternoon hours and calendars'), items: [
            { text: q('Sau 12 giờ trưa, giờ chiều cộng thêm 12.', 'After 12 noon, add 12 for afternoon hours.'), svg: figPmRule, alt: q('Đồng hồ 1 giờ mũi tên sang thẻ 13 giờ, ghi 1 + 12 = 13.', 'Clock at 1 with arrow to 13:00, showing 1 + 12 = 13.') },
            { text: q('Tờ lịch cho biết thứ và ngày trong tháng.', 'A calendar shows the day and date in a month.'), svg: figCalExample, alt: q('Tờ lịch tháng 4 gồm 30 ngày, từ thứ Hai đến Chủ nhật.', 'An April calendar with 30 days, Monday to Sunday.') },
            { text: q('Mỗi tháng có 28, 29, 30 hoặc 31 ngày.', 'A month has 28, 29, 30 or 31 days.'), svg: figMonthDays, alt: q('Bốn thẻ ghi số 28, 29, 30 và 31.', 'Four cards showing 28, 29, 30 and 31.') }
          ] },
          { type: 'check', question: {
            id: 'w-afternoon', type: 'mcq',
            prompt: q('4 giờ chiều còn gọi là mấy giờ?', 'What is 4 in the afternoon on a 24-hour clock?'),
            figure: { svg: figCheckAfternoon, alt: q('Đồng hồ chỉ 4 giờ cùng mặt trời buổi chiều.', 'Clock at 4 with an afternoon sun.') },
            options: [
              { text: q('16 giờ', '16:00'), svg: numCard('16 giờ', '16:00', '#f1f5f9', '#64748b', INK), alt: q('Thẻ ghi 16 giờ.', 'Card showing 16:00.'), correct: true, feedback: q('Đúng rồi. 4 cộng 12 bằng 16, nên 4 giờ chiều là 16 giờ.', 'Right. 4 plus 12 is 16, so 4 in the afternoon is 16:00.') },
              { text: q('14 giờ', '14:00'), svg: numCard('14 giờ', '14:00', '#f1f5f9', '#64748b', INK), alt: q('Thẻ ghi 14 giờ.', 'Card showing 14:00.'), feedback: q('Con đừng chỉ thêm số 1 phía trước số 4 nhé. Giờ chiều cần cộng thêm 12.', 'Do not just put a 1 in front of 4. Add 12 for afternoon hours.') },
              { text: q('20 giờ', '20:00'), svg: numCard('20 giờ', '20:00', '#f1f5f9', '#64748b', INK), alt: q('Thẻ ghi 20 giờ.', 'Card showing 20:00.'), feedback: q('Con tính lại phép cộng 4 cộng 12 xem ra bao nhiêu nhé.', 'Check 4 plus 12 again to find the afternoon hour.') }
            ],
            explain: q('4 giờ chiều cộng thêm 12 bằng 16 giờ.', '4 in the afternoon plus 12 equals 16:00.')
          } }
        ]
      },
      summary: {
        figure: { svg: figSummary, alt: q('Bốn ô tóm tắt: kim ngắn chỉ giờ, số 6 là 30 phút, giờ chiều cộng 12, tờ lịch ghi thứ và ngày.', 'Four summary boxes: short hand for hour, 6 for 30 min, afternoon add 12, calendar for day and date.') },
        keyPoints: [
          { text: q('Kim ngắn giờ, kim dài phút.', 'Short hand hour, long minute.'), svg: kpHands, alt: q('Mặt đồng hồ có kim ngắn cam và kim dài xanh.', 'Clock with orange short hand and blue long hand.') },
          { text: q('Số 3 là 15 phút.', '3 means 15 minutes.'), svg: kpQuarter, alt: q('Đồng hồ có kim dài chỉ số 3.', 'Clock with long hand on 3.') },
          { text: q('Giờ chiều cộng thêm 12.', 'Add 12 for afternoon.'), svg: kpPm, alt: q('Mặt trời chiều mũi tên sang ô cộng 12.', 'Afternoon sun with arrow to plus 12.') },
          { text: q('Tờ lịch ghi thứ và ngày.', 'Calendars show days and dates.'), svg: kpCal, alt: q('Tờ lịch ghi ngày 30.', 'Calendar card showing 30.') }
        ],
        links: [
          { lesson: 'm2-add-sub-20', note: q('Ôn cộng qua 10 để đổi giờ chiều thật nhanh.', 'Review adding across 10 to convert afternoon hours.') }
        ]
      },
      practice: {
        questions: [
          { id: 'p-half', type: 'mcq', kind: 'compute',
            prompt: q('Đồng hồ trên bảng đang chỉ mấy giờ?', 'What time does the clock show?'),
            figure: { svg: figPracticeHalf, alt: q('Đồng hồ có kim ngắn giữa số 8 và số 9, kim dài chỉ số 6.', 'Clock with short hand between 8 and 9, long hand on 6.') },
            options: [
              { text: q('9 giờ 30 phút', 'Half past 9'), svg: numCard('9 giờ 30', 'Half past 9', '#f1f5f9', '#64748b', INK), alt: q('Thẻ ghi 9 giờ 30 phút.', 'Card showing half past 9.'), feedback: q('Con nhìn kĩ kim ngắn: nó đã đi qua số 9 chưa hay mới ở giữa 8 và 9?', 'Look closely at the short hand: has it passed 9, or is it between 8 and 9?') },
              { text: q('8 giờ 30 phút', 'Half past 8'), svg: numCard('8 giờ 30', 'Half past 8', '#f1f5f9', '#64748b', INK), alt: q('Thẻ ghi 8 giờ 30 phút.', 'Card showing half past 8.'), correct: true, feedback: q('Đúng rồi. Kim ngắn qua số 8, kim dài chỉ số 6 là 8 giờ 30 phút.', 'Right. Short hand past 8 and long hand on 6 is half past 8.') },
              { text: q('8 giờ 6 phút', '6 minutes past 8'), svg: numCard('8 giờ 6', '6 past 8', '#f1f5f9', '#64748b', INK), alt: q('Thẻ ghi 8 giờ 6 phút.', 'Card showing 6 minutes past 8.'), feedback: q('Kim dài chỉ số 6 không phải 6 phút. Con nhớ lại xem số 6 là bao nhiêu phút?', 'Long hand on 6 is not 6 minutes. How many minutes does 6 stand for?') }
            ],
            explain: q('Kim ngắn ở giữa 8 và 9, kim dài chỉ số 6 là 8 giờ 30 phút.', 'Short hand between 8 and 9 and long hand on 6 is half past 8.') },
          { id: 'p-error', type: 'mcq', kind: 'find-error',
            prompt: q('Bạn Nam đọc là 5 giờ rưỡi. Bạn đọc đúng chưa?', 'Nam reads half past 5. Is Nam right?'),
            figure: { svg: figPracticeError, alt: q('Đồng hồ có kim ngắn giữa số 4 và số 5, kim dài chỉ số 6; bóng nói ghi 5 giờ rưỡi.', 'Clock with short hand between 4 and 5, long hand on 6; speech bubble says half past 5.') },
            options: [
              { text: q('Sai, mới 4 giờ rưỡi', 'No, it is half past 4'), svg: pic(mark(44, 60, 20, 'cross') + A.clock(114, 60, 40, 4, 30, { numSize: 8 })), alt: q('Dấu chéo xám và đồng hồ chỉ 4 giờ rưỡi.', 'Grey cross and clock at half past 4.'), correct: true, feedback: q('Đúng rồi. Kim ngắn mới đi qua số 4, chưa tới số 5 nên là 4 giờ rưỡi.', 'Right. The short hand passed 4 and has not reached 5, so it is half past 4.') },
              { text: q('Đúng, kim gần số 5', 'Yes, hand is near 5'), svg: pic(mark(44, 60, 20, 'tick') + A.clock(114, 60, 40, 5, 30, { numSize: 8 })), alt: q('Dấu tích xám và đồng hồ chỉ 5 giờ rưỡi.', 'Grey tick and clock at half past 5.'), feedback: q('Con nhìn lại kim ngắn: nó đứng trước số 5 hay sau số 5?', 'Look again at the short hand: is it before 5 or past 5?') },
              { text: q('Sai, kim dài mới chỉ giờ', 'No, the long hand is hour'), svg: pic(mark(44, 60, 20, 'cross') + A.clock(114, 60, 40, 6, 0, { numSize: 8 })), alt: q('Dấu chéo xám và đồng hồ có kim chỉ số 6.', 'Grey cross and clock pointing to 6.'), feedback: q('Con xem lại kim nào ngắn, kim nào dài nhé. Kim ngắn chỉ giờ, kim dài chỉ phút.', 'Check which hand is short and which is long. Short shows hour, long shows minutes.') }
            ],
            explain: q('Kim ngắn giữa số 4 và số 5 nghĩa là đã qua 4 giờ, chưa tới 5 giờ.', 'Short hand between 4 and 5 means past 4, not yet 5.') },
          { id: 'p-whatif', type: 'mcq', kind: 'what-if',
            prompt: q('Từ 5 giờ, kim dài quay tới số 6. Kim ngắn đi tới đâu?', 'From 5 o clock, the long hand moves to 6. Where does the short hand go?'),
            figure: { svg: figPracticeWhatIf, alt: q('Đồng hồ chỉ 5 giờ, có mũi tên cong từ số 12 xuống số 6.', 'Clock at 5 o clock with a curved arrow from 12 down to 6.') },
            options: [
              { text: q('Đứng yên số 5', 'Stays on 5'), svg: timeCard(5, 0), alt: q('Đồng hồ có kim ngắn đứng ở số 5.', 'Clock with short hand on 5.'), feedback: q('Khi kim dài quay nửa vòng, kim ngắn cũng nhích dần theo. Nó có đứng yên không?', 'As the long hand turns half way, the short hand also moves. Does it stay still?') },
              { text: q('Đi thẳng tới số 6', 'Moves right to 6'), svg: timeCard(6, 0), alt: q('Đồng hồ có kim ngắn đứng ở số 6.', 'Clock with short hand on 6.'), feedback: q('Kim dài mới đi nửa vòng, chưa hết một giờ. Kim ngắn đã tới số 6 chưa?', 'The long hand only went half a turn, not a full hour. Has the short hand reached 6?') },
              { text: q('Giữa số 5 và số 6', 'Between 5 and 6'), svg: timeCard(5, 30), alt: q('Đồng hồ có kim ngắn ở giữa số 5 và số 6.', 'Clock with short hand between 5 and 6.'), correct: true, feedback: q('Đúng rồi. Kim dài đi nửa vòng thì kim ngắn cũng đi nửa khoảng tới giữa 5 và 6.', 'Right. Half a turn for the long hand moves the short hand halfway between 5 and 6.') }
            ],
            explain: q('Khi kim dài quay tới số 6 (nửa giờ), kim ngắn nằm giữa số 5 và số 6.', 'When the long hand reaches 6 (half an hour), the short hand sits between 5 and 6.') },
          { id: 'p-calendar', type: 'mcq', kind: 'connect',
            prompt: q('Nhìn tờ lịch tháng 6, ngày 18 là thứ mấy?', 'Look at the June calendar. What day is the 18th?'),
            figure: { svg: figPracticeCal, alt: q('Tờ lịch tháng 6 có 30 ngày, ngày 1 vào thứ Hai.', 'June calendar with 30 days, starting on Monday.') },
            options: [
              { text: q('Thứ Năm', 'Thursday'), svg: calBadge('Thứ 5', 'Thu'), alt: q('Thẻ lịch ghi Thứ 5.', 'Calendar card showing Thursday.'), correct: true, feedback: q('Đúng rồi. Dóng thẳng từ số 18 lên đầu cột là T5, tức Thứ Năm.', 'Right. Follow 18 straight up to the top row: Thursday.') },
              { text: q('Thứ Tư', 'Wednesday'), svg: calBadge('Thứ 4', 'Wed'), alt: q('Thẻ lịch ghi Thứ 4.', 'Calendar card showing Wednesday.'), feedback: q('Con tìm số 18 trên tờ lịch rồi dóng thẳng lên dòng chữ T2 đến CN nhé.', 'Find 18 on the calendar and follow that column straight up to the header.') },
              { text: q('Thứ Sáu', 'Friday'), svg: calBadge('Thứ 6', 'Fri'), alt: q('Thẻ lịch ghi Thứ 6.', 'Calendar card showing Friday.'), feedback: q('Số 19 mới ở cột Thứ Sáu. Con xem lại số 18 đứng ở cột nào nhé.', '19 is in the Friday column. Check which column 18 sits in.') }
            ],
            explain: q('Trên tờ lịch tháng 6, số 18 nằm ở cột T5 nên là Thứ Năm.', 'On the June calendar, 18 is in the Thursday column.') }
        ]
      },
      apply: {
        intro: q('Dùng đồng hồ và tờ lịch trong sinh hoạt hằng ngày.', 'Use clocks and calendars in everyday life.'),
        questions: [
          { id: 'a-football', type: 'mcq', kind: 'real-world',
            prompt: q('Đội bóng tập lúc 18 giờ. Đó là mấy giờ chiều?', 'Football starts at 18:00. What afternoon time is that?'),
            figure: { svg: figApplyFootball, alt: q('Bảng thông báo đá bóng lúc 18 giờ có hình mặt trời chiều.', 'Football notice showing 18:00 with an afternoon sun.') },
            options: [
              { text: q('8 giờ chiều', '8 in the afternoon'), svg: timeCard(8, 0), alt: q('Đồng hồ chỉ 8 giờ.', 'Clock at 8 o clock.'), feedback: q('Con đừng chỉ bỏ chữ số 1 ở đầu số 18 nhé. Hãy lấy 18 trừ đi 12.', 'Do not just drop the 1 from 18. Subtract 12 from 18.') },
              { text: q('5 giờ chiều', '5 in the afternoon'), svg: timeCard(5, 0), alt: q('Đồng hồ chỉ 5 giờ.', 'Clock at 5 o clock.'), feedback: q('Con tính lại 18 trừ 12 xem bằng mấy nhé.', 'Check 18 minus 12 again.') },
              { text: q('6 giờ chiều', '6 in the afternoon'), svg: timeCard(6, 0), alt: q('Đồng hồ chỉ 6 giờ.', 'Clock at 6 o clock.'), correct: true, feedback: q('Đúng rồi. 18 trừ 12 bằng 6, nên 18 giờ là 6 giờ chiều.', 'Right. 18 minus 12 is 6, so 18:00 is 6 in the afternoon.') }
            ],
            explain: q('Muốn đổi từ 18 giờ sang giờ chiều, lấy 18 trừ 12 được 6 giờ chiều.', 'To convert 18:00 to afternoon time, subtract 12 to get 6 in the afternoon.') },
          { id: 'a-trip', type: 'mcq', kind: 'real-world',
            prompt: q('Nhìn tờ lịch tháng 8, ngày cuối tháng là thứ mấy?', 'Look at the August calendar. What day is the last date?'),
            figure: { svg: figApplyCal, alt: q('Tờ lịch tháng 8 có 31 ngày, ngày 1 vào thứ Tư.', 'August calendar with 31 days, starting on Wednesday.') },
            options: [
              { text: q('Thứ Năm', 'Thursday'), svg: calBadge('Thứ 5', 'Thu'), alt: q('Thẻ lịch ghi Thứ 5.', 'Calendar card showing Thursday.'), feedback: q('Thứ Năm là ngày 30. Con nhìn tiếp xem tháng 8 còn ngày nào sau 30 không?', 'Thursday is the 30th. Check if August has another day after 30.') },
              { text: q('Thứ Sáu', 'Friday'), svg: calBadge('Thứ 6', 'Fri'), alt: q('Thẻ lịch ghi Thứ 6.', 'Calendar card showing Friday.'), correct: true, feedback: q('Đúng rồi. Ngày cuối tháng 8 là ngày 31, nằm ở cột T6 tức Thứ Sáu.', 'Right. The last date is 31, which is in the Friday column.') },
              { text: q('Chủ nhật', 'Sunday'), svg: calBadge('Chủ nhật', 'Sun'), alt: q('Thẻ lịch ghi Chủ nhật.', 'Calendar card showing Sunday.'), feedback: q('Ngày cuối tháng không phải lúc nào cũng là Chủ nhật. Con tìm số 31 trên lịch nhé.', 'The last date is not always Sunday. Find 31 on the calendar.') }
            ],
            explain: q('Tháng 8 có 31 ngày; dóng từ ngày 31 lên đầu cột là Thứ Sáu.', 'August has 31 days; the 31st is in the Friday column.') }
        ],
        mission: q('Tối nay con xem đồng hồ lúc ăn cơm và xem tờ lịch ngày mai nhé.', "Tonight, read the clock at dinner and check tomorrow's date on the calendar.")
      },
      review: {
        cards: [
          { id: 'c-hands', front: q('Kim ngắn và kim dài trên đồng hồ chỉ gì?', 'What do the short and long hands show?'), back: q('Kim ngắn chỉ giờ, kim dài chỉ phút.', 'Short hand shows the hour; long hand shows minutes.'), figure: { svg: kpHands, alt: q('Đồng hồ có kim ngắn và kim dài.', 'Clock with short and long hands.') } },
          { id: 'c-quarter', front: q('Số 3 trên mặt đồng hồ ứng với mấy phút?', 'How many minutes does 3 on the dial mean?'), back: q('15 phút.', '15 minutes.'), figure: { svg: kpQuarter, alt: q('Đồng hồ có kim dài chỉ số 3.', 'Clock with long hand on 3.') } },
          { id: 'c-half', front: q('Lúc giờ rưỡi, kim dài chỉ vào số mấy?', 'At half past, which number does the long hand point to?'), back: q('Chỉ số 6, tức là 30 phút.', 'It points to 6, which is 30 minutes.') },
          { id: 'c-24h', front: q('Đổi giờ chiều sang cách gọi 24 giờ thế nào?', 'How do you convert afternoon hours to 24-hour time?'), back: q('Cộng thêm 12 vào số giờ chiều.', 'Add 12 to the afternoon hour.') },
          { id: 'c-cal', front: q('Một tháng có thể có bao nhiêu ngày?', 'How many days can a month have?'), back: q('28, 29, 30 hoặc 31 ngày.', '28, 29, 30 or 31 days.'), figure: { svg: kpCal, alt: q('Tờ lịch tháng.', 'Calendar card.') } }
        ]
      }
    }
  };

  KL.registerLesson(lesson);
})(typeof window !== 'undefined' ? window : globalThis);
