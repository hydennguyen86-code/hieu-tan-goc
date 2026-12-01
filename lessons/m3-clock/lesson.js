/* [new-n2] m3-clock - Xem đồng hồ chính xác đến phút, tháng - năm, đọc lịch (lớp 3). Original text and figures. */
(function (root) {
  'use strict';
  var KL = root.KL, T = KL.svg.t, P = KL.svg.polar;
  var INK = '#1e293b', MUTED = '#64748b', PURPLE = '#7c3aed', DPURPLE = '#6d28d9', ORANGE = '#ea580c', DORANGE = '#c2410c', BLUE = '#2563eb', DBLUE = '#1d4ed8', GREEN = '#15803d';

  function box(x, y, w, h, fill, stroke) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="14" fill="' + fill + '" stroke="' + stroke + '" stroke-width="3"/>'; }
  function f1(n) { return Math.round(n * 10) / 10; }
  function line(a, b, color, w, extra) { return '<line x1="' + f1(a.x) + '" y1="' + f1(a.y) + '" x2="' + f1(b.x) + '" y2="' + f1(b.y) + '" stroke="' + color + '" stroke-width="' + w + '" stroke-linecap="round"' + (extra || '') + '/>'; }

  /* Analogue clock as an SVG string. t = minutes since midnight. R = radius of the white face. */
  function clockG(cx, cy, R, t, o) {
    o = o || {};
    var s = '<circle cx="' + cx + '" cy="' + cy + '" r="' + (R + 10) + '" fill="#f1f5f9" stroke="#94a3b8" stroke-width="3"/><circle cx="' + cx + '" cy="' + cy + '" r="' + R + '" fill="#ffffff" stroke="' + INK + '" stroke-width="4"/>';
    var i, a, p1, p2, pt, major;
    for (i = 0; i < 60; i++) {
      a = 90 - i * 6; major = i % 5 === 0;
      p1 = P(cx, cy, R - 2, a); p2 = P(cx, cy, R - (major ? R * 0.12 : R * 0.06), a);
      s += line(p1, p2, major ? INK : MUTED, major ? 4 : 2);
    }
    for (i = 1; i <= 12; i++) {
      pt = P(cx, cy, R * 0.74, 90 - i * 30);
      s += '<text x="' + f1(pt.x) + '" y="' + f1(pt.y + R * 0.07) + '" text-anchor="middle" font-size="' + Math.round(R * 0.19) + '" font-weight="800" fill="' + INK + '">' + i + '</text>';
      if (o.minutes !== false) {
        pt = P(cx, cy, R + R * 0.17 + 8, 90 - i * 30);
        s += '<text x="' + f1(pt.x) + '" y="' + f1(pt.y + 5) + '" text-anchor="middle" font-size="14" font-weight="800" fill="' + BLUE + '">' + (i * 5) + '</text>';
      }
    }
    var ha = 0.5 * (t % 720), ma = 6 * (t % 60);
    s += line({ x: cx, y: cy }, P(cx, cy, R * 0.52, 90 - ha), ORANGE, Math.round(R * 0.075));
    s += line({ x: cx, y: cy }, P(cx, cy, R * 0.9, 90 - ma), BLUE, Math.round(R * 0.04));
    s += '<circle cx="' + cx + '" cy="' + cy + '" r="8" fill="' + INK + '"/>';
    return s;
  }

  /* Figure 1: the face of the clock, 8:45 */
  var figFace = '<svg viewBox="0 0 640 440" xmlns="http://www.w3.org/2000/svg"><rect width="640" height="440" fill="#f8fafc"/>' + clockG(205, 222, 150, 8 * 60 + 45) +
    T(430, 70, 'Kim ngắn chỉ giờ', 'Short hand: hours', { size: 20, weight: 800, fill: DORANGE, anchor: 'start' }) +
    T(430, 140, 'Kim dài chỉ phút', 'Long hand: minutes', { size: 20, weight: 800, fill: DBLUE, anchor: 'start' }) +
    T(430, 215, 'Mỗi số cách 5 phút', 'Each number: 5 minutes', { size: 18, weight: 700, fill: INK, anchor: 'start' }) +
    T(430, 275, 'Mỗi vạch nhỏ: 1 phút', 'Each small tick: 1 minute', { size: 18, weight: 700, fill: INK, anchor: 'start' }) +
    T(430, 365, '8 giờ 45 phút', '8:45', { size: 26, weight: 800, fill: INK, anchor: 'start' }) +
    '</svg>';

  /* Figure 2: 24-hour numbers */
  var dayA = '', dayB = '', k;
  for (k = 0; k < 11; k++) {
    var x = 65 + k * 50, hot = k === 1;
    dayA += '<rect x="' + x + '" y="50" width="46" height="46" rx="8" fill="#e0f2fe" stroke="' + (hot ? ORANGE : '#0284c7') + '" stroke-width="' + (hot ? 5 : 2.5) + '"/><text x="' + (x + 23) + '" y="81" text-anchor="middle" font-size="22" font-weight="800" fill="' + INK + '">' + (k + 1) + '</text>';
    dayB += '<line x1="' + (x + 23) + '" y1="100" x2="' + (x + 23) + '" y2="166" stroke="#94a3b8" stroke-width="2.5" stroke-dasharray="4 6"/>' +
      '<rect x="' + x + '" y="170" width="46" height="46" rx="8" fill="#ede9fe" stroke="' + (hot ? ORANGE : PURPLE) + '" stroke-width="' + (hot ? 5 : 2.5) + '"/><text x="' + (x + 23) + '" y="201" text-anchor="middle" font-size="22" font-weight="800" fill="' + DPURPLE + '">' + (k + 13) + '</text>';
  }
  var figDay = '<svg viewBox="0 0 680 400" xmlns="http://www.w3.org/2000/svg"><rect width="680" height="400" fill="#f8fafc"/>' + dayA + dayB +
    T(340, 24, 'Buổi sáng (trước 12 giờ trưa) giữ nguyên số', 'Morning (before noon): the same numbers', { size: 18, weight: 800, fill: INK }) +
    '<rect x="270" y="112" width="140" height="40" rx="10" fill="#ffffff"/>' + T(340, 138, '+ 12', '+ 12', { size: 24, weight: 800, fill: DPURPLE }) +
    T(340, 246, 'Buổi chiều, tối: cộng thêm 12', 'Afternoon, evening: add 12', { size: 18, weight: 800, fill: INK }) +
    box(190, 274, 300, 62, '#fef9c3', '#ca8a04') + T(340, 302, '12 giờ trưa vẫn là 12 giờ', '12 noon stays 12', { size: 18, weight: 800, fill: INK }) +
    T(340, 366, 'Ví dụ: 2 giờ chiều = 2 + 12 = 14 giờ', 'Example: 2 p.m. = 2 + 12 = 14 hours', { size: 18, weight: 800, fill: DORANGE }) +
    '</svg>';

  /* Figure 3: jumping along a timeline, 7:15 to 7:50 */
  function tx(m) { return Math.round(80 + (m - 15) * 13.14); }
  var figJump = '<svg viewBox="0 0 640 310" xmlns="http://www.w3.org/2000/svg"><rect width="640" height="310" fill="#f8fafc"/>' +
    '<line x1="60" y1="150" x2="590" y2="150" stroke="' + INK + '" stroke-width="4" stroke-linecap="round"/>' +
    [15, 30, 50].map(function (m) { return '<line x1="' + tx(m) + '" y1="136" x2="' + tx(m) + '" y2="164" stroke="' + INK + '" stroke-width="5"/><circle cx="' + tx(m) + '" cy="150" r="9" fill="' + ORANGE + '" stroke="' + INK + '" stroke-width="3"/>'; }).join('') +
    T(tx(15), 196, '7 giờ 15', '7:15', { size: 18, weight: 800, fill: INK }) + T(tx(30), 196, '7 giờ 30', '7:30', { size: 18, weight: 800, fill: INK }) + T(tx(50), 196, '7 giờ 50', '7:50', { size: 18, weight: 800, fill: INK }) +
    '<path d="M' + tx(15) + ',138 Q' + Math.round((tx(15) + tx(30)) / 2) + ',50 ' + tx(30) + ',138" fill="none" stroke="' + BLUE + '" stroke-width="4" stroke-linecap="round"/>' +
    '<path d="M' + tx(30) + ',138 Q' + Math.round((tx(30) + tx(50)) / 2) + ',50 ' + tx(50) + ',138" fill="none" stroke="' + DPURPLE + '" stroke-width="4" stroke-linecap="round"/>' +
    T(Math.round((tx(15) + tx(30)) / 2), 52, '+ 15 phút', '+ 15 min', { size: 19, weight: 800, fill: DBLUE }) +
    T(Math.round((tx(30) + tx(50)) / 2), 52, '+ 20 phút', '+ 20 min', { size: 19, weight: 800, fill: DPURPLE }) +
    '<path d="M' + tx(15) + ',236 L' + tx(15) + ',250 L' + tx(50) + ',250 L' + tx(50) + ',236" fill="none" stroke="' + DORANGE + '" stroke-width="4" stroke-linejoin="round"/>' +
    T(Math.round((tx(15) + tx(50)) / 2), 278, 'Cả hai đoạn: 15 + 20 = 35 phút', 'Both jumps: 15 + 20 = 35 minutes', { size: 19, weight: 800, fill: DORANGE }) +
    '</svg>';

  /* Figure 4: the whole lesson */
  function cell(x, y, color, title, entitle, l1, e1, l2, e2, l3, e3) {
    return box(x, y, 330, 150, '#ffffff', color) + T(x + 165, y + 34, title, entitle, { size: 20, weight: 800, fill: color }) +
      T(x + 165, y + 82, l1, e1, { size: 16.5, weight: 700, fill: INK }) + T(x + 165, y + 124, l2, e2, { size: 16.5, weight: 700, fill: INK }) + (l3 ? '' : '');
  }
  var figMap = '<svg viewBox="0 0 700 600" xmlns="http://www.w3.org/2000/svg"><rect width="700" height="600" fill="#f8fafc"/>' +
    '<g stroke="#94a3b8" stroke-width="3" fill="none"><path d="M350,72 L350,86"/><path d="M175,86 L525,86"/><path d="M175,86 L175,100"/><path d="M525,86 L525,100"/></g>' +
    box(130, 8, 440, 62, '#ede9fe', PURPLE) + T(350, 36, 'XEM GIỜ VÀ ĐỌC LỊCH', 'TELLING THE TIME AND READING A CALENDAR', { size: 22, weight: 800, fill: '#4c1d95' }) +
    cell(10, 100, BLUE, 'HAI KIM', 'TWO HANDS', 'Kim ngắn chỉ giờ', 'The short hand shows hours', 'Kim dài chỉ phút', 'The long hand shows minutes') +
    cell(360, 100, BLUE, 'MỖI SỐ 5 PHÚT', 'EACH NUMBER: 5 MIN', '60 : 12 = 5 phút', '60 ÷ 12 = 5 minutes', 'Mỗi vạch nhỏ là 1 phút', 'Each small tick is 1 minute') +
    cell(10, 270, ORANGE, 'KIM GIỜ TRƯỢT', 'THE HOUR HAND CREEPS', '6 giờ 30 ở giữa số 6 và 7', '6:30: between 6 and 7', 'Chưa tới số 7 thì vẫn 6 giờ', 'Not at 7 yet: still 6 o’clock') +
    cell(360, 270, DPURPLE, 'CHIỀU: CỘNG 12', 'AFTERNOON: ADD 12', '2 giờ chiều = 14 giờ', '2 p.m. = 14 hours', '7 giờ tối = 19 giờ', '7 p.m. = 19 hours') +
    cell(10, 440, GREEN, 'BAO LÂU?', 'HOW LONG?', 'Nhảy mốc từ 7:15 lên 7:50', 'Jump: 7:15 up to 7:50', '15 + 20 = 35 phút', '15 + 20 = 35 minutes') +
    cell(360, 440, DORANGE, 'LỊCH', 'CALENDAR', '1 tuần = 7 ngày. N ngày nữa: N : 7', '1 week = 7 days. N days later: N ÷ 7', 'Tháng 30 hoặc 31; tháng 2: 28, 29', 'Months: 30 or 31; February: 28, 29') +
    '</svg>';

  /* Small clocks used in questions and cards */
  function clockFig(t) {
    return '<svg viewBox="0 0 360 360" xmlns="http://www.w3.org/2000/svg"><rect width="360" height="360" fill="#f8fafc"/>' + clockG(180, 180, 138, t) + '</svg>';
  }

  function q(vi, en) { return { vi: vi, en: en }; }
  function search(text) { return 'https://www.youtube.com/results?search_query=' + encodeURIComponent(text); }

  KL.registerLesson({
    id: 'm3-clock',
    version: 1,
    minutes: 25,
    summary: q('Lúc 6 giờ 30, kim ngắn chỉ ở đâu? Đọc đồng hồ đến từng phút, tính thời gian và đọc lịch.', 'At 6:30, where is the short hand? Read a clock to the minute, work out how long things take, and read a calendar.'),

    terms: [
      { vi: 'giờ', en: 'hour' },
      { vi: 'phút', en: 'minute', note: q('1 giờ có 60 phút', '1 hour has 60 minutes') },
      { vi: 'kim giờ (kim ngắn)', en: 'hour hand', note: q('kim ngắn, chỉ giờ', 'the short hand, shows hours') },
      { vi: 'kim phút (kim dài)', en: 'minute hand', note: q('kim dài, chỉ phút', 'the long hand, shows minutes') },
      { vi: 'buổi sáng, buổi chiều', en: 'morning, afternoon' },
      { vi: 'kiểu 24 giờ', en: '24-hour clock', note: q('2 giờ chiều là 14 giờ', '2 p.m. is 14 hours') },
      { vi: 'khoảng thời gian', en: 'elapsed time', note: q('thời gian từ lúc bắt đầu đến lúc kết thúc', 'the time from the start to the end') },
      { vi: 'tuần', en: 'week', note: q('1 tuần có 7 ngày', '1 week has 7 days') },
      { vi: 'tháng, năm', en: 'month, year', note: q('1 năm có 12 tháng', '1 year has 12 months') },
      { vi: 'năm nhuận', en: 'leap year', note: q('năm mà tháng 2 có 29 ngày', 'a year when February has 29 days') }
    ],

    videos: [
      { kind: 'search', lang: 'vi', source: 'YouTube',
        title: q('Xem đồng hồ chính xác đến phút, toán lớp 3 (tiếng Việt)', 'Telling time to the minute, grade 3 (Vietnamese)'),
        url: search('xem đồng hồ chính xác đến từng phút toán lớp 3') },
      { kind: 'search', lang: 'vi', source: 'YouTube',
        title: q('Tháng, năm và xem lịch, toán lớp 3 (tiếng Việt)', 'Months, years and reading a calendar, grade 3 (Vietnamese)'),
        url: search('tháng năm xem lịch toán lớp 3') },
      { kind: 'search', lang: 'en', source: 'YouTube',
        title: q('Telling time to the minute on an analog clock (tiếng Anh)', 'Telling time to the minute on an analog clock (English)'),
        url: search('telling time to the minute analog clock grade 3') },
      { kind: 'search', lang: 'en', source: 'YouTube',
        title: q('Elapsed time on a number line (tiếng Anh)', 'Elapsed time on a number line (English)'),
        url: search('elapsed time number line grade 3') }
    ],

    steps: {
      hook: {
        scenario: q('Sáng nay Bi dậy lúc 6 giờ 30 phút. Bi nhìn đồng hồ kim trên tường. Kim dài (kim phút) chỉ đúng số 6.', 'This morning Bi got up at 6:30. Bi looked at the clock on the wall. The long hand (minute hand) points exactly at 6.'),
        prompt: q('Lúc này kim ngắn (kim giờ) nằm ở đâu?', 'Where is the short hand (hour hand) now?'),
        options: [
          { text: q('Đúng chỗ số 6', 'Exactly on 6') },
          { text: q('Ở giữa số 6 và số 7', 'Halfway between 6 and 7') },
          { text: q('Ở giữa số 5 và số 6', 'Halfway between 5 and 6') }
        ],
        answer: 1,
        reveal: q('Kim ngắn nằm giữa số 6 và số 7. Kim dài đi được nửa vòng thì kim ngắn cũng đi được nửa quãng. Con sẽ tự kéo kim để thấy.', 'The short hand is between 6 and 7. When the long hand has gone half way round, the short hand has gone half way too. You will see it yourself.')
      },

      explore: {
        intro: q('Kéo **chấm xanh** ở đầu kim dài (kim phút). Kim ngắn (kim giờ) sẽ chạy theo. Con cũng dùng được các nút bấm bên dưới.', 'Drag the **blue dot** at the tip of the long hand (minute hand). The short hand (hour hand) follows. You can also use the buttons below.'),
        widget: 'm3-clock/clock',
        tasks: [
          { id: 'set845', auto: true, text: q('Đặt đồng hồ chỉ 8 giờ 45 phút. Kim dài chỉ số mấy?', 'Set the clock to 8:45. Which number does the long hand point to?') },
          { id: 'set320', auto: true, text: q('Đặt 3 giờ 20 phút chiều. Bấm “Từ 12 giờ trưa” rồi chỉnh kim. Đồng hồ kiểu 24 giờ ghi mấy giờ?', 'Set 3:20 in the afternoon. Press “From noon” and move the hands. What does the 24-hour style say?') },
          { id: 'half630', auto: true, text: q('Đặt 6 giờ 30 phút. Kim ngắn nằm giữa số mấy và số mấy?', 'Set 6:30. Between which two numbers is the short hand?') },
          { id: 'hourmove', auto: true, text: q('Kéo kim dài quay đủ một vòng (60 phút). Nhìn xem kim ngắn nhích đi mấy số.', 'Drag the long hand once all the way round (60 minutes). Watch how many numbers the short hand moves.') }
        ]
      },

      why: {
        blocks: [
          { type: 'figure', svg: figFace,
            alt: q('Đồng hồ kim chỉ 8 giờ 45 phút. Kim ngắn màu cam chỉ giờ, kim dài màu xanh chỉ phút. Mỗi số cách 5 phút, mỗi vạch nhỏ là 1 phút.', 'An analogue clock showing 8:45. The short orange hand shows hours, the long blue hand shows minutes. Each number is 5 minutes, each small tick is 1 minute.'),
            caption: q('Hai kim và các vạch trên mặt đồng hồ.', 'The two hands and the ticks on the clock face.') },
          { type: 'chain', title: q('Vì sao mỗi số cách nhau 5 phút?', 'Why is each number 5 minutes apart?'), items: [
            q('Kim dài đi một vòng quanh mặt đồng hồ hết 60 phút. Đó là 1 giờ.', 'The long hand goes once round the clock in 60 minutes. That is 1 hour.'),
            q('Mặt đồng hồ có 12 số. Chúng chia vòng thành 12 phần bằng nhau.', 'The clock has 12 numbers. They split the circle into 12 equal parts.'),
            q('Vậy mỗi phần là 60 : 12 = 5 phút. Mỗi số cách nhau 5 phút.', 'So each part is 60 ÷ 12 = 5 minutes. Each number is 5 minutes apart.'),
            q('Kim dài chỉ số 3 là 3 × 5 = 15 phút. Chỉ số 9 là 9 × 5 = 45 phút.', 'The long hand on 3 is 3 × 5 = 15 minutes. On 9 it is 9 × 5 = 45 minutes.'),
            q('Giữa hai số có 5 khoảng nhỏ, mỗi khoảng là 1 phút. Cả vòng có 60 vạch.', 'Between two numbers there are 5 small gaps, each 1 minute. The whole circle has 60 ticks.')
          ] },
          { type: 'check', question: { id: 'c-minute', type: 'mcq',
            prompt: q('Kim dài chỉ số 7. Đó là bao nhiêu phút?', 'The long hand points to 7. How many minutes is that?'),
            options: [
              { text: q('35 phút', '35 minutes'), correct: true, feedback: q('Đúng! Mỗi số là 5 phút. 7 × 5 = 35 phút.', 'Yes! Each number is 5 minutes. 7 × 5 = 35 minutes.') },
              { text: q('7 phút', '7 minutes'), feedback: q('Số 7 không có nghĩa là 7 phút. Mỗi số là 5 phút, nên phải nhân với 5.', 'The number 7 does not mean 7 minutes. Each number is 5 minutes, so we multiply by 5.') },
              { text: q('25 phút', '25 minutes'), feedback: q('25 phút là số 5 (5 × 5). Kim đang chỉ số 7, không phải số 5.', '25 minutes is the number 5 (5 × 5). The hand points to 7, not 5.') }
            ],
            explain: q('Lấy số trên đồng hồ nhân 5 thì ra số phút.', 'Number on the clock times 5 gives the minutes.') } },
          { type: 'callout', kind: 'myth', text: q('**“Kim dài chỉ số 5 thì là 5 phút.”** Không đúng! Mỗi số là 5 phút. Kim dài chỉ số 5 là 5 × 5 = 25 phút. Kim chỉ số 1 mới là 5 phút.', '**“The long hand on 5 means 5 minutes.”** Not true! Each number is 5 minutes. The long hand on 5 means 5 × 5 = 25 minutes. The hand on 1 is 5 minutes.') },
          { type: 'chain', title: q('Vì sao kim ngắn không đứng yên ở số?', 'Why does the short hand not stay still on a number?'), items: [
            q('Kim dài đi một vòng thì đủ 1 giờ. Lúc đó kim ngắn đi từ số này sang số kế tiếp.', 'When the long hand goes once round, 1 hour has passed. The short hand then moves from one number to the next.'),
            q('Kim ngắn không nhảy. Kim ngắn trượt chậm và đều trong cả giờ đó.', 'The short hand does not jump. It slides slowly and steadily through the whole hour.'),
            q('Kim dài đi nửa vòng (30 phút) thì kim ngắn đi nửa quãng. Vậy lúc 6 giờ 30, kim ngắn ở chính giữa số 6 và số 7.', 'When the long hand goes half way (30 minutes), the short hand goes half way too. So at 6:30 it is exactly between 6 and 7.'),
            q('Lúc 8 giờ 45, kim dài chỉ số 9. Kim ngắn đã đi gần hết quãng từ số 8 sang số 9, nên nằm sát số 9.', 'At 8:45 the long hand is on 9. The short hand has gone almost all the way from 8 to 9, so it is close to 9.'),
            q('Muốn đọc giờ, nhìn số mà kim ngắn vừa đi qua. Chưa tới số 7 thì vẫn là 6 giờ.', 'To read the hour, look at the number the short hand just passed. Not at 7 yet means it is still 6 o’clock.')
          ] },
          { type: 'callout', kind: 'myth', text: q('**“Lúc 6 giờ 30 kim giờ chỉ đúng số 6.”** Không đúng! Kim giờ chạy chậm và đều. Lúc 6 giờ 30 nó nằm giữa số 6 và số 7. Chỉ lúc đúng 6 giờ, kim giờ mới chỉ đúng số 6.', '**“At 6:30 the hour hand points exactly at 6.”** Not true! The hour hand moves slowly and steadily. At 6:30 it is between 6 and 7. Only at exactly 6 o’clock does it point exactly at 6.') },
          { type: 'check', question: { id: 'c-hour', type: 'mcq',
            prompt: q('Lúc 8 giờ 45 phút, kim ngắn nằm ở đâu?', 'At 8:45, where is the short hand?'),
            options: [
              { text: q('Sát số 9, chưa chạm số 9', 'Close to 9, not touching it'), correct: true, feedback: q('Đúng! Kim dài chỉ số 9, đã đi 45 phút. Kim ngắn đi gần hết quãng từ số 8 sang số 9.', 'Yes! The long hand is on 9, so 45 minutes have passed. The short hand has gone almost all the way from 8 to 9.') },
              { text: q('Đúng chỗ số 8, vì mới 8 giờ', 'Exactly on 8, because it is 8 o’clock'), feedback: q('Chỉ lúc đúng 8 giờ kim ngắn mới chỉ đúng số 8. Đã qua 45 phút thì nó trượt đi rồi.', 'Only at exactly 8 o’clock is it exactly on 8. After 45 minutes it has slid on.') },
              { text: q('Đúng chỗ số 9, vì kim dài chỉ số 9', 'Exactly on 9, because the long hand is on 9'), feedback: q('Kim dài chỉ số 9 là 45 phút, không làm kim ngắn chỉ số 9. Kim ngắn chỉ đúng số 9 lúc đúng 9 giờ.', 'The long hand on 9 means 45 minutes. It does not put the short hand on 9. That happens at exactly 9 o’clock.') }
            ],
            explain: q('Kim ngắn trượt dần từ số này sang số kế tiếp.', 'The short hand slides from one number to the next.') } },
          { type: 'figure', svg: figDay,
            alt: q('Hàng trên: các số 1 đến 11 của buổi sáng. Hàng dưới: các số 13 đến 23 của buổi chiều và tối, mỗi số bằng số hàng trên cộng 12. 12 giờ trưa vẫn là 12 giờ. Ví dụ 2 giờ chiều là 14 giờ.', 'Top row: the numbers 1 to 11 for the morning. Bottom row: 13 to 23 for the afternoon and evening, each the top number plus 12. 12 noon stays 12. For example 2 p.m. is 14.'),
            caption: q('Buổi chiều và tối: cộng thêm 12.', 'Afternoon and evening: add 12.') },
          { type: 'chain', title: q('Vì sao 2 giờ chiều là 14 giờ?', 'Why is 2 p.m. called 14 hours?'), items: [
            q('Một ngày có 24 giờ. Kim ngắn đi hai vòng quanh mặt đồng hồ.', 'A day has 24 hours. The short hand goes round the clock twice.'),
            q('Mặt đồng hồ chỉ có 12 số. Nên các số 1 đến 12 được dùng hai lần, một lần buổi sáng, một lần buổi chiều và tối.', 'The clock has only 12 numbers. So the numbers 1 to 12 are used twice: in the morning, then in the afternoon and evening.'),
            q('Để khỏi nhầm, buổi chiều và tối ta cộng thêm 12. 2 giờ chiều là 2 + 12 = 14 giờ.', 'To avoid mix-ups, we add 12 for the afternoon and evening. 2 p.m. is 2 + 12 = 14.'),
            q('7 giờ tối là 7 + 12 = 19 giờ. Còn 12 giờ trưa vẫn là 12 giờ.', '7 p.m. is 7 + 12 = 19. And 12 noon stays 12.')
          ] },
          { type: 'chain', title: q('Vì sao từ 7 giờ 15 đến 7 giờ 50 là 35 phút?', 'Why is 7:15 to 7:50 exactly 35 minutes?'), items: [
            q('Muốn biết mất bao lâu, ta đếm xem kim dài đi được bao nhiêu phút.', 'To find how long something takes, we count how many minutes the long hand moves.'),
            q('Cả hai lúc đều nằm trong khoảng 7 giờ. Kim dài đi từ số 3 (15 phút) đến số 10 (50 phút).', 'Both times are in the 7 o’clock hour. The long hand goes from 3 (15 minutes) to 10 (50 minutes).'),
            q('Nhảy theo mốc: từ 15 lên 30 là 15 phút. Từ 30 lên 50 là 20 phút.', 'Jump by landmarks: from 15 up to 30 is 15 minutes. From 30 up to 50 is 20 minutes.'),
            q('Cộng lại: 15 + 20 = 35 phút. Hoặc lấy 50 − 15 = 35 phút.', 'Add them: 15 + 20 = 35 minutes. Or take 50 − 15 = 35 minutes.'),
            q('Nếu qua mốc giờ, như từ 7 giờ 45 đến 8 giờ 10, thì từ 45 lên 60 là 15 phút, thêm 10 phút nữa là 25 phút.', 'If you pass the hour, like 7:45 to 8:10: from 45 up to 60 is 15 minutes, plus 10 more is 25 minutes.')
          ] },
          { type: 'check', question: { id: 'c-dur', type: 'mcq',
            prompt: q('Giờ ra chơi bắt đầu lúc 9 giờ 30 phút và hết lúc 9 giờ 50 phút. Ra chơi mấy phút?', 'Break starts at 9:30 and ends at 9:50. How many minutes is break?'),
            options: [
              { text: q('20 phút', '20 minutes'), correct: true, feedback: q('Đúng! Từ 30 lên 50 là 20 phút.', 'Yes! From 30 up to 50 is 20 minutes.') },
              { text: q('80 phút', '80 minutes'), feedback: q('80 là 30 + 50. Ta không cộng hai lúc lại, mà đếm kim dài đi được bao xa.', '80 is 30 + 50. We do not add the two times. We count how far the long hand moves.') },
              { text: q('50 phút', '50 minutes'), feedback: q('50 chỉ là số phút lúc hết giờ. Con còn phải trừ 30 phút lúc bắt đầu: 50 − 30.', '50 is only the minutes at the end. We must take away the minutes at the start: 50 − 30.') }
            ],
            explain: q('Muốn biết mất bao lâu, con đếm từ lúc bắt đầu đến lúc kết thúc.', 'Elapsed time: count from the start to the end.') } },
          { type: 'widget', widget: 'm3-clock/calendar' },
          { type: 'chain', title: q('Hôm nay Thứ Hai. Vì sao 10 ngày nữa là Thứ Năm? (Thử trên lịch phía trên.)', 'Today is Monday. Why is it Thursday in 10 days? (Try it on the calendar above.)'), items: [
            q('Một tuần có 7 ngày: Thứ Hai, Ba, Tư, Năm, Sáu, Bảy, Chủ nhật. Rồi lại về Thứ Hai.', 'A week has 7 days: Monday to Sunday. Then it is Monday again.'),
            q('Sau 7 ngày ta gặp lại đúng thứ cũ. Thứ Hai thì 7 ngày nữa vẫn là Thứ Hai.', 'After 7 days we meet the same weekday. If today is Monday, in 7 days it is Monday again.'),
            q('10 ngày là 1 tuần và 3 ngày. Đó là phép chia có dư: 10 : 7 = 1 (dư 3).', '10 days is 1 week and 3 days. That is division with a remainder: 10 ÷ 7 = 1 remainder 3.'),
            q('Tuần đầy thì thứ không đổi. Con chỉ đếm thêm 3 ngày dư, là Thứ Ba, Thứ Tư, Thứ Năm.', 'Whole weeks do not change the weekday. Only count the 3 left over: Tuesday, Wednesday, Thursday.'),
            q('Vậy 10 ngày nữa là Thứ Năm. Hôm nay không tính, vì ngày mai mới là 1 ngày nữa.', 'So in 10 days it is Thursday. Today does not count: tomorrow is 1 day later.')
          ] },
          { type: 'callout', kind: 'tip', text: q('Tháng 1, 3, 5, 7, 8, 10, 12 có 31 ngày. Tháng 4, 6, 9, 11 có 30 ngày. Tháng 2 có 28 ngày, còn năm nhuận thì có 29 ngày. Năm nhuận thường cứ 4 năm có một lần, ví dụ năm 2028.', 'Months 1, 3, 5, 7, 8, 10 and 12 have 31 days. Months 4, 6, 9 and 11 have 30 days. February has 28 days, and 29 in a leap year. A leap year usually comes every 4 years, for example 2028.') }
        ]
      },

      summary: {
        figure: { svg: figMap,
          alt: q('Sơ đồ xem giờ và đọc lịch. Kim ngắn chỉ giờ, kim dài chỉ phút. Mỗi số là 5 phút, mỗi vạch là 1 phút. Kim giờ trượt chậm, nên 6 giờ 30 nằm giữa số 6 và 7. Buổi chiều cộng 12. Muốn biết bao lâu thì nhảy mốc. Về lịch, 1 tuần có 7 ngày, tháng có 30 hoặc 31 ngày, tháng 2 có 28 hoặc 29 ngày.', 'Diagram: telling the time and reading a calendar. Two hands: short for hours, long for minutes. Each number 5 minutes, each tick 1 minute. The hour hand creeps: 6:30 is between 6 and 7. Afternoon: add 12. How long: jump by landmarks. Calendar: 1 week is 7 days, months have 30 or 31 days, February has 28 or 29.'),
          caption: q('Cả bài trong một hình.', 'The whole lesson in one picture.') },
        keyPoints: [
          q('Kim ngắn chỉ giờ, kim dài chỉ phút. Mỗi số cách 5 phút, mỗi vạch nhỏ là 1 phút.', 'The short hand shows hours, the long hand minutes. Each number is 5 minutes, each small tick is 1 minute.'),
          q('Kim ngắn trượt chậm. Lúc 6 giờ 30, kim ngắn nằm giữa số 6 và số 7. Chưa tới số 7 thì vẫn là 6 giờ.', 'The short hand creeps: at 6:30 it is between 6 and 7. Not at 7 yet means it is still 6 o’clock.'),
          q('Buổi chiều và tối ta cộng 12. Vậy 2 giờ chiều là 14 giờ.', 'In the afternoon and evening we add 12: 2 p.m. is 14.'),
          q('Muốn tính mất bao lâu, con nhảy mốc từ lúc bắt đầu đến lúc kết thúc. Từ 7 giờ 15 đến 7 giờ 50 là 35 phút.', 'Find elapsed time by jumping from the start to the end. 7:15 to 7:50 is 35 minutes.'),
          q('Một tuần có 7 ngày. Tháng có 30 hoặc 31 ngày, tháng 2 có 28 hoặc 29 ngày. Muốn biết N ngày nữa là thứ mấy, chia N cho 7 rồi lấy số dư.', 'A week has 7 days. Months have 30 or 31 days, February 28 or 29. For N days later: divide N by 7 and use the remainder.')
        ],
        links: [
          { lesson: 'm3-mul-div', note: q('Tìm thứ sau N ngày là phép chia có dư. Chia N cho 7, số dư cho biết phải đếm thêm mấy ngày.', 'Finding the weekday N days later is division with a remainder: divide N by 7, and the remainder tells how many more days to count.') }
        ]
      },

      practice: {
        questions: [
          { id: 'p-read', type: 'mcq', kind: 'real-world',
            prompt: q('Đồng hồ trong hình chỉ mấy giờ?', 'What time does the clock in the picture show?'),
            figure: { svg: clockFig(4 * 60 + 12), alt: q('Đồng hồ kim. Kim ngắn vừa qua số 4, kim dài qua số 2 và thêm hai vạch nhỏ.', 'An analogue clock: the short hand just past 4, the long hand past 2 and two more small ticks.') },
            options: [
              { text: q('4 giờ 12 phút', '4:12'), correct: true, feedback: q('Đúng! Kim ngắn vừa qua số 4. Kim dài qua số 2 (10 phút) rồi thêm 2 vạch nhỏ, vậy là 12 phút.', 'Yes! The short hand just passed 4. The long hand passed 2 (10 minutes) plus 2 small ticks: 12 minutes.') },
              { text: q('4 giờ 2 phút', '4:02'), feedback: q('Kim dài chỉ gần số 2, nhưng mỗi số là 5 phút. Số 2 là 10 phút, không phải 2 phút.', 'The long hand is near 2, but each number is 5 minutes. The number 2 is 10 minutes, not 2 minutes.') },
              { text: q('2 giờ 20 phút', '2:20'), feedback: q('Con nhầm hai kim. Kim ngắn chỉ giờ, kim dài chỉ phút. Kim ngắn đang ở gần số 4.', 'The hands are mixed up. The short hand shows hours, the long hand minutes. The short hand is near 4.') }
            ],
            explain: q('Kim ngắn cho biết giờ. Với kim dài, con lấy số nhân 5, rồi cộng thêm các vạch nhỏ.', 'The short hand gives the hour. The long hand gives the minutes: number times 5, then add small ticks.') },

          { id: 'p-error', type: 'mcq', kind: 'find-error',
            prompt: q('Kim dài chỉ số 6. Kim ngắn ở giữa số 5 và số 6. Nam đọc: “6 giờ 30 phút”. Nam sai ở đâu?', 'The long hand is on 6. The short hand is between 5 and 6. Nam reads “6:30”. What is wrong?'),
            options: [
              { text: q('Giờ phải là 5, vì kim ngắn chưa tới số 6', 'The hour must be 5, because the short hand has not reached 6'), correct: true, feedback: q('Đúng! Kim ngắn chưa tới số 6 thì giờ vẫn là 5. Lúc đó là 5 giờ 30 phút.', 'Yes! If the short hand has not reached 6, the hour is still 5. The time is 5:30.') },
              { text: q('Phút phải là 6, vì kim dài đang chỉ số 6', 'The minutes must be 6, because the long hand is on 6'), feedback: q('Kim dài chỉ số 6 là 6 × 5 = 30 phút. Nam đọc phút đúng rồi.', 'The long hand on 6 is 6 × 5 = 30 minutes. Nam read the minutes correctly.') },
              { text: q('Nam đọc đúng, vì kim ngắn đã gần tới số 6 rồi', 'Nam is right, because the short hand is already near 6'), feedback: q('Kim ngắn phải tới hoặc qua số 6 thì mới là 6 giờ. Ở đây kim ngắn chưa tới.', 'The short hand must reach or pass 6 for it to be 6 o’clock. Here it has not reached it yet.') }
            ],
            explain: q('Muốn đọc giờ, con lấy số mà kim ngắn vừa đi qua.', 'To read the hour, take the number the short hand just passed.') },

          { id: 'p-whatif', type: 'mcq', kind: 'what-if',
            prompt: q('Lúc 3 giờ đúng, con kéo kim dài quay đúng một vòng. Kim ngắn sẽ ở đâu?', 'At exactly 3 o’clock you turn the long hand exactly once round. Where will the short hand be?'),
            options: [
              { text: q('Nhích sang đúng số 4', 'It moves on to exactly 4'), correct: true, feedback: q('Đúng! Kim dài đi một vòng là 60 phút, tức là 1 giờ. Kim ngắn nhích sang số kế tiếp.', 'Yes! One turn of the long hand is 60 minutes, which is 1 hour. The short hand moves to the next number.') },
              { text: q('Quay hết một vòng về lại số 3', 'It goes all the way round to 3 again'), feedback: q('Kim ngắn phải mất 12 giờ mới quay hết một vòng. Trong 1 giờ, kim ngắn chỉ đi một số.', 'The short hand takes 12 hours to go all the way round. In 1 hour it moves just one number.') },
              { text: q('Đứng yên ở số 3 vì chưa đủ 1 giờ', 'It stays on 3 because 1 hour is not over')  , feedback: q('Một vòng kim dài chính là đủ 1 giờ. Ở bài khám phá, kim ngắn luôn trượt theo kim dài.', 'One turn of the long hand is a full hour. In the lab the short hand always slides along with the long hand.') }
            ],
            explain: q('Kim dài đi 1 vòng thì kim ngắn đi 1 số.', 'One turn of the long hand moves the short hand one number.') },

          { id: 'p-order', type: 'order', kind: 'real-world',
            prompt: q('Con hãy xếp các việc trong một ngày, từ sớm đến muộn.', 'Put these jobs in the order they happen in a day, earliest first:'),
            items: [
              { text: q('Thức dậy lúc 6 giờ 30 phút sáng', 'Wake up at 6:30 in the morning') },
              { text: q('Ăn cơm trưa lúc 11 giờ 30 phút', 'Lunch at 11:30') },
              { text: q('Vào học buổi chiều lúc 2 giờ chiều', 'Afternoon class starts at 2 p.m.') },
              { text: q('Tan học lúc 16 giờ 30 phút', 'School ends at 16:30') },
              { text: q('Đi ngủ lúc 9 giờ tối', 'Go to bed at 9 p.m.') }
            ],
            wrongFeedback: q('Con hãy đổi mọi giờ sang kiểu 24 giờ. 2 giờ chiều là 14 giờ, 9 giờ tối là 21 giờ. Rồi xếp từ số bé đến số lớn.', 'Change every time to the 24-hour style. 2 p.m. is 14, 9 p.m. is 21. Then order from the smallest number to the biggest.'),
            explain: q('6:30, 11:30, 14:00, 16:30, 21:00. Đổi sang kiểu 24 giờ thì so sánh dễ hơn.', '6:30, 11:30, 14:00, 16:30, 21:00. The 24-hour style makes comparing easy.') },

          { id: 'p-cal', type: 'mcq', kind: 'connect',
            prompt: q('Hôm nay là Thứ Hai. 10 ngày nữa là thứ mấy?', 'Today is Monday. What day will it be in 10 days?'),
            options: [
              { text: q('Thứ Năm, vì 10 là 1 tuần dư 3 ngày', 'Thursday, because 10 is 1 week and 3 days'), correct: true, feedback: q('Đúng! 10 : 7 = 1 dư 3. Thứ Hai đi thêm 3 ngày là Thứ Năm.', 'Yes! 10 ÷ 7 = 1 remainder 3. Three days after Monday is Thursday.') },
              { text: q('Thứ Tư, vì đếm cả hôm nay là ngày 1', 'Wednesday, because today counts as day 1'), feedback: q('Hôm nay không tính. Ngày mai mới là 1 ngày nữa. Đếm 3 ngày từ Thứ Hai: Ba, Tư, Năm.', 'Today does not count. Tomorrow is 1 day later. Count 3 days from Monday: Tuesday, Wednesday, Thursday.') },
              { text: q('Thứ Hai, vì một tuần quay về thứ cũ', 'Monday, because a week comes back to the same day'), feedback: q('7 ngày thì quay về Thứ Hai. Nhưng 10 ngày còn dư 3 ngày nữa.', 'After 7 days it is Monday again. But 10 days has 3 days left over.') }
            ],
            explain: q('Muốn biết N ngày nữa là thứ mấy, chia N cho 7 rồi đếm thêm số dư.', 'N days later: divide N by 7, then move on by the remainder.') },

          { id: 'p-dur', type: 'numeric', kind: 'compute',
            prompt: q('Phim bắt đầu lúc 8 giờ 10 phút và hết lúc 8 giờ 55 phút. Phim dài bao nhiêu phút?', 'A film starts at 8:10 and ends at 8:55. How many minutes long is it?'),
            answer: 45, tolerance: 0, unit: q('phút', 'minutes'),
            commonErrors: [
              { value: 65, feedback: q('65 là 10 + 55. Ta không cộng hai lúc lại, mà đếm kim dài đi từ phút 10 đến phút 55.', '65 is 10 + 55. We do not add the two times. We count the long hand from minute 10 to minute 55.') },
              { value: 55, feedback: q('55 chỉ là phút lúc hết phim. Con còn phải trừ 10 phút đầu: 55 − 10.', '55 is only the minutes at the end. We must take away the first 10: 55 − 10.') }
            ],
            wrongFeedback: q('Con nhảy theo mốc nhé. Từ 10 lên 30 là bao nhiêu phút? Từ 30 lên 55 là bao nhiêu phút? Rồi cộng lại.', 'Jump: how many minutes from 10 up to 30? From 30 up to 55? Add them.'),
            explain: q('20 + 25 = 45 phút. Hoặc 55 − 10 = 45.', '20 + 25 = 45 minutes. Or 55 − 10 = 45.') },

          { id: 'p-month', type: 'classify', kind: 'real-world',
            prompt: q('Mỗi tháng có bao nhiêu ngày? Xếp tháng vào đúng nhóm.', 'How many days does each month have? Put each month in the right group.'),
            buckets: [
              { id: 'd31', label: q('Có 31 ngày', 'Has 31 days') },
              { id: 'd30', label: q('Có 30 ngày', 'Has 30 days') },
              { id: 'feb', label: q('Có 28 hoặc 29 ngày', 'Has 28 or 29 days') }
            ],
            items: [
              { text: q('Tháng 1', 'January'), bucket: 'd31', feedback: q('Tháng 1 có 31 ngày.', 'January has 31 days.') },
              { text: q('Tháng 2', 'February'), bucket: 'feb', feedback: q('Tháng 2 ngắn nhất, có 28 ngày. Năm nhuận thì có 29 ngày.', 'February is the shortest: 28 days, or 29 in a leap year.') },
              { text: q('Tháng 4', 'April'), bucket: 'd30', feedback: q('Tháng 4 có 30 ngày.', 'April has 30 days.') },
              { text: q('Tháng 7', 'July'), bucket: 'd31', feedback: q('Tháng 7 có 31 ngày.', 'July has 31 days.') },
              { text: q('Tháng 9', 'September'), bucket: 'd30', feedback: q('Tháng 9 có 30 ngày.', 'September has 30 days.') },
              { text: q('Tháng 11', 'November'), bucket: 'd30', feedback: q('Tháng 11 có 30 ngày.', 'November has 30 days.') },
              { text: q('Tháng 12', 'December'), bucket: 'd31', feedback: q('Tháng 12 có 31 ngày.', 'December has 31 days.') }
            ],
            explain: q('Tháng 4, 6, 9, 11 có 30 ngày. Tháng 2 có 28 hoặc 29 ngày. Các tháng còn lại có 31 ngày.', 'Months 4, 6, 9 and 11 have 30 days. February has 28 or 29. The other months have 31.') }
        ]
      },

      apply: {
        intro: q('Đồng hồ và lịch giúp con lo giờ đi học, giờ chơi, giờ xem phim. Mỗi lần, con hãy tự hỏi **kim nào chỉ gì, và có qua mốc giờ không?**', 'Clocks and calendars help with school time, play time and film time. Each time ask: **which hand shows what, and do we pass the hour?**'),
        figure: { svg: figJump,
          alt: q('Đường thời gian từ 7 giờ 15 đến 7 giờ 50. Nhảy 15 phút đến 7 giờ 30, rồi nhảy 20 phút đến 7 giờ 50. Tổng 35 phút.', 'A timeline from 7:15 to 7:50. Jump 15 minutes to 7:30, then 20 minutes to 7:50. Total 35 minutes.'),
          caption: q('Nhảy theo mốc để tính bao lâu.', 'Jump by landmarks to find how long.') },
        questions: [
          { id: 'a-school', type: 'numeric', kind: 'real-world',
            prompt: q('Con ra khỏi nhà lúc 6 giờ 45 phút. Con đến trường lúc 7 giờ 10 phút. Con đi mất bao nhiêu phút?', 'You leave home at 6:45. You reach school at 7:10. How many minutes does the trip take?'),
            answer: 25, tolerance: 0, unit: q('phút', 'minutes'),
            commonErrors: [
              { value: 55, feedback: q('55 là 45 + 10. Ta không cộng hai số phút. Kim dài đi từ 45 lên 60, rồi thêm 10.', '55 is 45 + 10. We do not add the two minute numbers. The long hand goes from 45 up to 60, then 10 more.') },
              { value: 35, feedback: q('35 là 45 − 10. Nhưng kim dài đã qua số 12. Từ 45 lên 60 là 15 phút, rồi thêm 10 phút nữa.', '35 is 45 − 10. But the long hand passed 12: from 45 up to 60 is 15 minutes, then 10 more.') }
            ],
            wrongFeedback: q('Con nhảy theo mốc nhé. Từ 6 giờ 45 lên 7 giờ là mấy phút? Từ 7 giờ lên 7 giờ 10 là mấy phút? Rồi cộng lại.', 'Jump: how many minutes from 6:45 up to 7:00? From 7:00 up to 7:10? Add them.'),
            explain: q('15 + 10 = 25 phút. Nếu qua mốc giờ, con nhảy lên giờ tròn trước.', '15 + 10 = 25 minutes. When you pass the hour, jump to the round hour first.') },

          { id: 'a-film', type: 'mcq', kind: 'real-world',
            prompt: q('Phim bắt đầu lúc 3 giờ chiều và chiếu 1 giờ 30 phút. Phim hết lúc mấy giờ?', 'A film starts at 3 p.m. and lasts 1 hour 30 minutes. When does it end?'),
            options: [
              { text: q('Hết lúc 4 giờ 30 phút chiều', 'It ends at 4:30 p.m.'), correct: true, feedback: q('Đúng! 3 giờ cộng 1 giờ là 4 giờ, cộng 30 phút là 4 giờ 30 phút chiều (16 giờ 30).', 'Yes! 3 o’clock plus 1 hour is 4 o’clock, plus 30 minutes is 4:30 p.m. (16:30).') },
              { text: q('Hết lúc 3 giờ 30 phút chiều, vì chỉ thêm 30 phút', 'It ends at 3:30 p.m., because you only add 30 minutes'), feedback: q('Phim chiếu 1 giờ 30 phút, không phải 30 phút. Phải cộng cả 1 giờ.', 'The film lasts 1 hour 30 minutes, not 30 minutes. The whole 1 hour must be added too.') },
              { text: q('Hết lúc 4 giờ 30 phút sáng, vì thêm giờ nữa', 'It ends at 4:30 a.m., because more hours were added'), feedback: q('Phim bắt đầu buổi chiều thì hết cũng buổi chiều (16 giờ 30). Giờ không quay về buổi sáng.', 'A film that starts in the afternoon ends in the afternoon (16:30). The time does not go back to morning.') }
            ],
            explain: q('Cộng giờ trước, rồi cộng phút. Buổi chiều vẫn là buổi chiều.', 'Add the hours first, then the minutes. Afternoon stays afternoon.') },

          { id: 'a-24h', type: 'mcq', kind: 'real-world',
            prompt: q('Bảng giờ xe buýt ghi 14 giờ 20 phút. Đó là mấy giờ?', 'The bus timetable says 14:20. What time is that?'),
            options: [
              { text: q('2 giờ 20 phút chiều, vì 14 − 12 = 2', '2:20 p.m., because 14 − 12 = 2'), correct: true, feedback: q('Đúng! Buổi chiều ta cộng 12, nên muốn đổi lại thì trừ 12. Vậy 14 − 12 = 2.', 'Yes! In the afternoon we add 12, so to go back we take away 12: 14 − 12 = 2.') },
              { text: q('4 giờ 20 phút chiều, vì 14 − 10 = 4', '4:20 p.m., because 14 − 10 = 4'), feedback: q('Ta trừ 12, không trừ 10. Một ngày có 24 giờ, là hai lần 12.', 'We take away 12, not 10. A day has 24 hours, which is two times 12.') },
              { text: q('1 giờ 20 phút chiều, vì 14 − 13 = 1', '1:20 p.m., because 14 − 13 = 1'), feedback: q('13 giờ mới là 1 giờ chiều. 14 hơn 12 là 2, nên 14 giờ là 2 giờ chiều.', '13 is 1 p.m. 14 is 2 more than 12, so it is 2 p.m.') }
            ],
            explain: q('Giờ lớn hơn 12 thì con trừ 12 để đọc trên đồng hồ kim.', 'For hours above 12: take away 12 to read it on an analogue clock.') },

          { id: 'a-feb', type: 'mcq', kind: 'connect',
            prompt: q('Ngày 1 tháng 2 là Thứ Hai. Năm đó tháng 2 có 28 ngày. Ngày 1 tháng 3 là thứ mấy?', 'February 1 is a Monday. That year February has 28 days. What day is March 1?'),
            options: [
              { text: q('Thứ Hai, vì 28 chia hết cho 7', 'Monday, because 28 divides by 7 exactly'), correct: true, feedback: q('Đúng! 28 : 7 = 4, không dư. Đúng 4 tuần nên quay về Thứ Hai.', 'Yes! 28 ÷ 7 = 4 with nothing left. Exactly 4 weeks, so it is Monday again.') },
              { text: q('Thứ Ba, vì sang tháng thì thêm 1 thứ', 'Tuesday, because a new month adds one weekday'), feedback: q('Sang tháng mới không tự thêm 1 thứ. Đếm ngày: 28 ngày là đủ 4 tuần.', 'A new month does not add a weekday by itself. Count days: 28 days is exactly 4 weeks.') },
              { text: q('Chủ nhật, vì tháng hết ngày 28', 'Sunday, because the month ends on the 28th'), feedback: q('Ngày 28 tháng 2 đúng là Chủ nhật. Nhưng ngày 1 tháng 3 là ngày kế tiếp, tức Thứ Hai.', 'February 28 is a Sunday. But March 1 is the next day.') }
            ],
            explain: q('Tháng có 28 ngày là đúng 4 tuần, nên ngày 1 tháng sau cùng thứ với ngày 1 tháng này.', 'A 28-day month is exactly 4 weeks, so the 1st of next month is the same weekday as the 1st of this month.') }
        ],
        mission: q('Tối nay con ghi giờ đi ngủ. Sáng mai ghi giờ thức dậy và giờ ra khỏi nhà đi học. Tính xem từ lúc thức dậy đến lúc ra khỏi nhà là bao nhiêu phút. Nhờ bố mẹ kiểm lại bằng đồng hồ kim thật. Sau đó, nhìn kim giờ vào lúc giờ rưỡi. Kim giờ nằm giữa hai số nào?', 'Tonight write down your bedtime. Tomorrow write down when you wake up and when you leave for school. Work out how many minutes pass from waking up to leaving. Ask a parent to check on a real analogue clock. Then look at the short hand at half past: which two numbers is it between?')
      },

      review: {
        cards: [
          { id: 'hands', front: q('Kim nào chỉ giờ, kim nào chỉ phút?', 'Which hand shows hours and which shows minutes?'),
            back: q('Kim ngắn chỉ giờ. Kim dài chỉ phút.', 'The short hand shows hours. The long hand shows minutes.') },
          { id: 'five', front: q('Vì sao mỗi số trên đồng hồ cách nhau 5 phút?', 'Why is each number on the clock 5 minutes apart?'),
            back: q('Một vòng là 60 phút. Chia cho 12 số, ta có 60 : 12 = 5. Mỗi vạch nhỏ là 1 phút.', 'One turn is 60 minutes, split by 12 numbers: 60 ÷ 12 = 5. Each small tick is 1 minute.') },
          { id: 'myth-five', front: q('Kim dài chỉ số 5 là mấy phút?', 'The long hand points to 5. How many minutes?'),
            back: q('25 phút, vì 5 × 5 = 25. Mỗi số là 5 phút, không phải 1 phút.', '25 minutes, because 5 × 5 = 25. Each number is 5 minutes, not 1 minute.') },
          { id: 'hour-hand', front: q('Lúc 6 giờ 30, kim ngắn nằm ở đâu? Vì sao?', 'At 6:30, where is the short hand? Why?'),
            back: q('Giữa số 6 và số 7. Kim dài đi nửa vòng thì kim ngắn đi nửa quãng.', 'Between 6 and 7. When the long hand goes half way round, the short hand goes half way too.'),
            figure: { svg: clockFig(6 * 60 + 30), alt: q('Đồng hồ chỉ 6 giờ 30 phút: kim ngắn nằm giữa số 6 và số 7, kim dài chỉ số 6.', 'A clock showing 6:30: the short hand is between 6 and 7, the long hand is on 6.') } },
          { id: 'pm', front: q('2 giờ chiều là mấy giờ kiểu 24 giờ? Vì sao?', 'What is 2 p.m. in the 24-hour style? Why?'),
            back: q('14 giờ. Một ngày có 24 giờ, nên buổi chiều và tối ta cộng 12.', '14. A day has 24 hours, so in the afternoon and evening we add 12.') },
          { id: 'jump', front: q('Làm sao tính từ 7 giờ 15 đến 7 giờ 50?', 'How do you work out 7:15 to 7:50?'),
            back: q('Con nhảy theo mốc. Từ 15 lên 30 là 15 phút, từ 30 lên 50 là 20 phút. Tổng cộng là 35 phút.', 'Jump: 15 up to 30 is 15 minutes, 30 up to 50 is 20 minutes. Total 35 minutes.'),
            figure: { svg: figJump, alt: q('Đường thời gian: nhảy 15 phút rồi 20 phút, tổng 35 phút.', 'A timeline: jump 15 minutes then 20 minutes, 35 minutes in all.') } },
          { id: 'week', front: q('Hôm nay Thứ Hai. 10 ngày nữa là thứ mấy? Con tính thế nào?', 'Today is Monday. What day in 10 days? How?'),
            back: q('10 : 7 = 1 dư 3. Thứ Hai đi thêm 3 ngày là Thứ Năm.', '10 ÷ 7 = 1 remainder 3. Three days after Monday is Thursday.') },
          { id: 'month', front: q('Tháng nào có 30 ngày? Tháng nào 31 ngày? Tháng 2 thì sao?', 'Which months have 30 days? Which 31? What about February?'),
            back: q('Tháng 4, 6, 9, 11 có 30 ngày. Tháng 1, 3, 5, 7, 8, 10, 12 có 31 ngày. Tháng 2 có 28 hoặc 29 ngày.', 'Months 4, 6, 9, 11 have 30 days. Months 1, 3, 5, 7, 8, 10, 12 have 31. February has 28 or 29.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
