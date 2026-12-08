/* Thi thử tháng 4 · Toán 3 (Kết nối tri thức, tập hai): Chủ đề 13 · Xem đồng hồ. Tháng – năm. Tiền Việt Nam (Bài 66–69) và
 * Chủ đề 14 · Nhân, chia trong phạm vi 100 000 (Bài 70–72).
 * 2 câu mượn từ bài "Xem đồng hồ, tháng – năm" (m3-clock); còn lại viết riêng cho đề.
 * Hình: kim đồng hồ đặt bằng onCircle đúng giờ phút, tờ lịch tháng 3/2027 đúng thứ, tờ tiền và bể nước vẽ đúng số lượng
 * (tests/exams-t3-5.test.js đo góc kim, kiểm lịch và đếm lại).
 */
(function (root) {
  'use strict';
  var KL = root.KL, T = KL.svg.t, card = KL.svg.card, arrow = KL.svg.arrow, onCircle = KL.svg.onCircle;
  var INK = '#1e293b', RED = '#dc2626', BLUE = '#1d4ed8';
  var LBL = { size: 22, weight: 800, fill: INK };

  function o(vi, en, fbVi, fbEn, correct) {
    var x = { text: { vi: vi, en: en }, feedback: { vi: fbVi, en: fbEn } };
    if (correct) x.correct = true;
    return x;
  }
  function q(id, kind, pVi, pEn, options, eVi, eEn, figure) {
    var x = { id: id, type: 'mcq', kind: kind, prompt: { vi: pVi, en: pEn }, options: options, explain: { vi: eVi, en: eEn } };
    if (figure) x.figure = figure;
    return x;
  }
  function fig(svg, altVi, altEn) { return { svg: svg, alt: { vi: altVi, en: altEn } }; }
  function borrow(id) { return { lesson: 'm3-clock', ref: id }; }

  /* ---------- hình t3-mm-milk (bài m3-mental-math): 4 hộp sữa, mỗi hộp 7 000 đ, và tờ tiền 30 000 đ. Không ghi tổng, không lộ đáp án. ---------- */
  var figMilk = (function () {
    var s = '';
    for (var i = 0; i < 4; i++) {
      var x = 14 + (i % 2) * 104, y = 14 + Math.floor(i / 2) * 104;
      s += '<g class="milk"><polygon points="' + (x + 14) + ',' + (y + 22) + ' ' + (x + 30) + ',' + (y + 4) + ' ' + (x + 62) + ',' + (y + 4) + ' ' + (x + 78) + ',' + (y + 22) + '" fill="#e0f2fe" stroke="' + BLUE + '" stroke-width="2"/>' +
        '<rect x="' + (x + 14) + '" y="' + (y + 22) + '" width="64" height="44" fill="#fff" stroke="' + BLUE + '" stroke-width="2"/></g>' +
        T(x + 46, y + 92, '7 000 đ', '', { size: 22, weight: 800, fill: INK });
    }
    s += '<g class="note"><rect x="232" y="60" width="156" height="92" rx="10" fill="#bbf7d0" stroke="#15803d" stroke-width="3"/>' +
      T(310, 114, '30 000 đ', '', { size: 24, weight: 800, fill: '#14532d' }) + '</g>';
    return card(s, 230);
  })();

  /* ---------- hình: đồng hồ ---------- */
  /** Mặt đồng hồ tâm (cx, cy), bán kính r, chỉ h giờ m phút. Kim giờ: (h mod 12)·30 + m·0,5 độ; kim phút: m·6 độ. */
  function clock(cx, cy, r, h, m, numbers) {
    var s = '<circle cx="' + cx + '" cy="' + cy + '" r="' + r + '" fill="#fff" stroke="' + INK + '" stroke-width="4"/>';
    for (var i = 0; i < 60; i++) {
      var a = onCircle(cx, cy, r - 3, i * 6), b = onCircle(cx, cy, r - (i % 5 ? 8 : 14), i * 6);
      s += '<line x1="' + a.x + '" y1="' + a.y + '" x2="' + b.x + '" y2="' + b.y + '" stroke="' + INK + '" stroke-width="' + (i % 5 ? 1.5 : 3) + '"/>';
    }
    (numbers || [12, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11]).forEach(function (n) {   // số vẽ trước, kim vẽ sau nên không che kim
      var p = onCircle(cx, cy, r - 30, n * 30);
      s += T(p.x, p.y + 8, String(n), '', { size: 22, weight: 800, fill: INK });
    });
    var hp = onCircle(cx, cy, r * 0.5, (h % 12) * 30 + m * 0.5), mp = onCircle(cx, cy, r - 12, m * 6);   // kim phút dài tới vòng vạch
    s += '<line class="hand-hour" x1="' + cx + '" y1="' + cy + '" x2="' + hp.x + '" y2="' + hp.y + '" stroke="' + BLUE + '" stroke-width="8" stroke-linecap="round"/>';
    s += '<line class="hand-minute" x1="' + cx + '" y1="' + cy + '" x2="' + mp.x + '" y2="' + mp.y + '" stroke="' + RED + '" stroke-width="5" stroke-linecap="round"/>';
    return s + '<circle cx="' + cx + '" cy="' + cy + '" r="6" fill="' + INK + '"/>';
  }
  var figKem = card(clock(200, 116, 100, 8, 50), 232);
  var figStartEnd = card(clock(105, 104, 88, 3, 10, [12, 3, 6, 9]) + clock(295, 104, 88, 3, 45, [12, 3, 6, 9]) +
    T(105, 222, 'Bắt đầu', 'Start', LBL) + T(295, 222, 'Xong', 'Finish', LBL), 250);
  /** Đồng hồ điện tử chỉ 19:45. */
  var figDigital = card('<rect x="70" y="40" width="260" height="110" rx="18" fill="' + INK + '"/><rect x="88" y="56" width="224" height="78" rx="8" fill="#052e16"/>' +
    T(200, 114, '19:45', '', { size: 56, weight: 900, fill: '#4ade80' }), 190);

  /* ---------- hình: tờ lịch tháng 3 năm 2027 (ngày 1/3/2027 là Thứ Hai) ---------- */
  var CAL_FIRST = 0, CAL_DAYS = 31;   // cột 0 = Thứ Hai
  var figCalendar = (function () {
    var x0 = 18, w = 52, y0 = 112, hgt = 38, s = '<rect x="10" y="10" width="380" height="316" rx="12" fill="#fff" stroke="' + INK + '" stroke-width="3"/>';
    s += '<path d="M10,22 a12,12 0 0 1 12,-12 h356 a12,12 0 0 1 12,12 v6 h-380 Z" fill="' + RED + '"/>' + T(200, 54, 'Tháng 3 năm 2027', 'March 2027', { size: 22, weight: 900, fill: '#b91c1c' });   // dòng tiếng Anh nằm dưới, trên nền trắng
    ['T2', 'T3', 'T4', 'T5', 'T6', 'T7', 'CN'].forEach(function (d, i) { s += T(x0 + w * i + w / 2, y0 - 2, d, '', { size: 22, weight: 900, fill: i === 6 ? RED : BLUE }); });
    for (var d = 1; d <= CAL_DAYS; d++) {
      var cell = CAL_FIRST + d - 1, c = cell % 7, r = Math.floor(cell / 7);
      s += T(x0 + w * c + w / 2, y0 + 36 + r * hgt, String(d), '', { size: 22, weight: 800, fill: c === 6 ? RED : INK });
    }
    return card(s, 336);
  })();
  var calFig = fig(figCalendar, 'Tờ lịch tháng 3 năm 2027. Hàng đầu ghi T2, T3, T4, T5, T6, T7, CN. Ngày 1 nằm ở cột T2, ngày 31 nằm ở cột T4.', 'A calendar for March 2027. The columns are T2 (Monday) to CN (Sunday). The 1st is in the T2 (Monday) column, the 31st in the T4 (Wednesday) column.');

  /* ---------- hình: tiền ---------- */
  var NOTE = { '20 000': '#93c5fd', '10 000': '#fcd34d', '5 000': '#a5b4fc', '2 000': '#d6b98c', '50 000': '#f9a8d4' };
  function note(x, y, value) {
    return '<rect class="note" x="' + x + '" y="' + y + '" width="116" height="62" rx="6" fill="' + NOTE[value] + '" stroke="' + INK + '" stroke-width="2.5"/>' +
      '<rect x="' + (x + 6) + '" y="' + (y + 6) + '" width="104" height="50" rx="4" fill="none" stroke="#fff" stroke-width="2"/>' +
      T(x + 58, y + 40, value, '', { size: 22, weight: 900, fill: INK });
  }
  var WALLET = ['20 000', '10 000', '5 000', '2 000', '2 000'];
  var figWallet = card(note(noteX(0), 20, WALLET[0]) + note(noteX(1), 20, WALLET[1]) + note(noteX(2), 20, WALLET[2]) +
    note(74, 100, WALLET[3]) + note(210, 100, WALLET[4]) + T(200, 196, 'đồng', 'dong', LBL), 222);
  function noteX(i) { return 16 + i * 126; }
  /** Gấu bông gắn nhãn giá 28 000 đồng, bên cạnh tờ 50 000 đồng. */
  var figChange = card('<circle cx="96" cy="60" r="30" fill="#d97706" stroke="#78350f" stroke-width="3"/><circle cx="72" cy="36" r="11" fill="#d97706" stroke="#78350f" stroke-width="3"/><circle cx="120" cy="36" r="11" fill="#d97706" stroke="#78350f" stroke-width="3"/>' +
    '<ellipse cx="96" cy="128" rx="40" ry="44" fill="#d97706" stroke="#78350f" stroke-width="3"/><circle cx="86" cy="56" r="4" fill="' + INK + '"/><circle cx="106" cy="56" r="4" fill="' + INK + '"/>' +
    '<rect x="40" y="180" width="112" height="34" rx="6" fill="#fff" stroke="' + RED + '" stroke-width="3"/>' + T(96, 205, '28 000', '', { size: 22, weight: 900, fill: RED }) +
    arrow(176, 110, 226, 110, '#64748b', 5) + note(240, 80, '50 000'), 230);

  /* ---------- hình: bốn bể nước ---------- */
  function tank(x) {
    return '<rect class="tank" x="' + x + '" y="40" width="84" height="110" rx="8" fill="#e0f2fe" stroke="#0369a1" stroke-width="3"/><rect x="' + (x + 4) + '" y="70" width="76" height="76" rx="4" fill="#38bdf8"/>' +
      T(x + 42, 184, '12 450 l', '', { size: 22, weight: 900, fill: INK });
  }
  var figTanks = card(tank(10) + tank(108) + tank(206) + tank(304), 206);

  /* ---------- câu hỏi ---------- */
  var groups = [
    { title: { vi: 'Phần 1 · Xem đồng hồ (Bài 66–67)', en: 'Part 1 · Telling the time (Lessons 66–67)' }, items: [
      borrow('p-read'),
      q('t3-clock-kem', 'compute', 'Đồng hồ trong hình chỉ mấy giờ?', 'What time does the clock show?', [
        o('9 giờ kém 10 phút', '10 minutes to 9', 'Đúng rồi. Kim dài chỉ số 10 là 50 phút; còn 10 phút nữa là 9 giờ.', 'Right. The long hand on 10 means 50 minutes; 10 more minutes to 9 o’clock.', true),
        o('8 giờ kém 10 phút', '10 minutes to 8', 'Kim ngắn đã qua số 8, gần tới số 9. Sắp tới 9 giờ nên đọc là 9 giờ kém 10 phút.', 'The short hand is past 8, nearly at 9. It is nearly 9 o’clock, so it is 10 minutes to 9.'),
        o('9 giờ 10 phút', '10 minutes past 9', 'Kim dài chỉ số 10 nghĩa là 50 phút, chứ không phải 10 phút. Còn thiếu 10 phút mới tới 9 giờ, nên đọc là "kém".', 'The long hand on 10 means 50 minutes, not 10. It is 10 minutes before 9, so say "to".')
      ], 'Kim ngắn giữa số 8 và số 9, kim dài chỉ số 10 (50 phút), tức 8 giờ 50 phút hay 9 giờ kém 10 phút.', 'Short hand between 8 and 9, long hand on 10 (50 min): 8:50, or 10 minutes to 9.',
        fig(figKem, 'Đồng hồ có kim ngắn màu xanh nằm giữa số 8 và số 9, gần số 9. Kim dài màu đỏ chỉ số 10.', 'A clock: the blue short hand is between 8 and 9, close to 9. The red long hand points at 10.')),
      q('t3-clock-digital', 'compute', 'Đồng hồ điện tử chỉ 19:45. Đó là mấy giờ?', 'The digital clock shows 19:45. What time is that?', [
        o('7 giờ 45 phút tối', '7:45 in the evening', 'Đúng rồi. 19 − 12 = 7, nên 19 giờ là 7 giờ tối.', 'Right. 19 − 12 = 7, so 19:00 is 7 in the evening.', true),
        o('9 giờ 45 phút tối', '9:45 in the evening', 'Con lấy 19 − 10 rồi. Đổi giờ buổi chiều, tối thì trừ 12, tức 19 − 12 = 7.', 'You did 19 − 10. For afternoon and evening times subtract 12: 19 − 12 = 7.'),
        o('7 giờ 45 phút sáng', '7:45 in the morning', 'Con đổi đúng số giờ nhưng nhầm buổi. Số giờ lớn hơn 12 là buổi chiều hoặc tối.', 'Right hour, wrong part of the day. Hours over 12 are afternoon or evening.')
      ], 'Một ngày có 24 giờ. 19 giờ 45 phút là 7 giờ 45 phút tối (19 − 12 = 7).', 'A day has 24 hours. 19:45 is 7:45 pm (19 − 12 = 7).',
        fig(figDigital, 'Đồng hồ điện tử hiện 19:45.', 'A digital clock showing 19:45.')),
      q('t3-clock-duration', 'real-world', 'Hai đồng hồ cho biết lúc An bắt đầu và lúc An làm xong bài tập buổi chiều. An làm bài trong bao lâu?', 'The two clocks show when An starts and finishes her afternoon homework. How long does she take?', [
        o('35 phút', '35 minutes', 'Đúng rồi. Từ 3 giờ 10 phút đến 3 giờ 45 phút là 45 − 10 = 35 phút.', 'Right. From 3:10 to 3:45 is 45 − 10 = 35 minutes.', true),
        o('45 phút', '45 minutes', 'Con đọc số phút của đồng hồ lúc xong. Phải lấy giờ xong trừ giờ bắt đầu.', 'You read the minutes of the finish clock. Subtract the start time from the finish time.'),
        o('55 phút', '55 minutes', 'Con cộng 10 + 45 rồi. Thời gian làm bài là hiệu 45 − 10.', 'You added 10 + 45. The time taken is the difference: 45 − 10.')
      ], 'Bắt đầu 3 giờ 10 phút, xong 3 giờ 45 phút. Cùng 3 giờ nên chỉ cần lấy 45 − 10 = 35 (phút).', 'Start 3:10, finish 3:45. Same hour, so 45 − 10 = 35 minutes.',
        fig(figStartEnd, 'Đồng hồ thứ nhất ghi Bắt đầu: kim ngắn vừa qua số 3, kim dài chỉ số 2 (3 giờ 10 phút). Đồng hồ thứ hai ghi Xong: kim ngắn giữa số 3 và 4, kim dài chỉ số 9 (3 giờ 45 phút).', 'First clock, Start: short hand just past 3, long hand on 2 (3:10). Second clock, Finish: short hand between 3 and 4, long hand on 9 (3:45).')),
      borrow('a-film')
    ] },
    { title: { vi: 'Phần 2 · Tháng – năm (Bài 66–67)', en: 'Part 2 · Months and years (Lessons 66–67)' }, items: [
      q('t3-cal-8', 'compute', 'Xem tờ lịch. Ngày 8 tháng 3 năm 2027 là thứ mấy?', 'Look at the calendar. What day of the week is 8 March 2027?', [
        o('Thứ Hai', 'Monday', 'Đúng rồi. Số 8 nằm ở cột T2.', 'Right. The 8 is in the T2 (Monday) column.', true),
        o('Chủ nhật', 'Sunday', 'Con dò nhầm sang cột bên trái. Từ số 8 dò thẳng lên hàng đầu là T2.', 'You slid into the column on the left. Straight up from 8 is T2 (Monday).'),
        o('Thứ Ba', 'Tuesday', 'Con dò nhầm sang cột bên phải. Từ số 8 dò thẳng lên hàng đầu là T2.', 'You slid into the column on the right. Straight up from 8 is T2 (Monday).')
      ], 'Tìm số 8 trên tờ lịch rồi dò thẳng lên hàng tên thứ sẽ thấy T2, tức Thứ Hai.', 'Find 8 and look straight up to the day row: T2, which is Monday.', calFig),
      q('t3-cal-apr', 'compute', 'Tờ lịch là tháng 3 năm 2027. Tháng 3 có 31 ngày. Ngày 1 tháng 4 năm 2027 là thứ mấy?', 'The calendar shows March 2027, which has 31 days. What day is 1 April 2027?', [
        o('Thứ Năm', 'Thursday', 'Đúng rồi. Ngày 31 tháng 3 là Thứ Tư, hôm sau là Thứ Năm.', 'Right. 31 March is a Wednesday, so the next day is Thursday.', true),
        o('Thứ Tư', 'Wednesday', 'Thứ Tư là ngày 31 tháng 3. Ngày 1 tháng 4 là hôm sau đó.', 'Wednesday is 31 March. 1 April is the day after.'),
        o('Thứ Hai', 'Monday', 'Con nghĩ tháng mới luôn bắt đầu từ Thứ Hai. Ngày 1 của mỗi tháng có thể rơi vào bất kì thứ nào.', 'A new month does not always start on Monday. The 1st can be any day.')
      ], 'Ngày 31 nằm ở cột T4 (Thứ Tư). Ngày tiếp theo, 1 tháng 4, là Thứ Năm.', 'The 31st is in the T4 (Wednesday) column, so 1 April is Thursday.', calFig),
      q('t3-month30', 'explain', 'Trong một năm, có mấy tháng có 30 ngày?', 'How many months of the year have 30 days?', [
        o('4 tháng', '4 months', 'Đúng rồi. Tháng 4, tháng 6, tháng 9 và tháng 11.', 'Right. April, June, September and November.', true),
        o('5 tháng', '5 months', 'Con tính cả tháng 2. Tháng 2 chỉ có 28 hoặc 29 ngày.', 'You counted February. February has only 28 or 29 days.'),
        o('6 tháng', '6 months', 'Con nghĩ mọi tháng chẵn đều có 30 ngày. Tháng 8, tháng 10 và tháng 12 có 31 ngày, tháng 2 có 28 hoặc 29 ngày.', 'You thought every even month has 30 days. August, October and December have 31, February 28 or 29.')
      ], 'Các tháng có 30 ngày: tháng 4, 6, 9, 11. Tháng 2 có 28 hoặc 29 ngày, các tháng còn lại có 31 ngày.', '30 days: April, June, September, November. February has 28 or 29; the rest have 31.'),
      q('t3-august', 'explain', 'Tháng 8 có bao nhiêu ngày?', 'How many days are there in August?', [
        o('31 ngày', '31 days', 'Đúng rồi. Tháng 7 và tháng 8 đứng liền nhau, đều có 31 ngày.', 'Right. July and August are next to each other and both have 31 days.', true),
        o('30 ngày', '30 days', 'Con đếm xen kẽ 31, 30 nên nghĩ tháng 8 có 30 ngày. Tháng 7 và tháng 8 đều có 31 ngày.', 'You alternated 31, 30, 31… so you got 30. July and August both have 31.'),
        o('28 ngày', '28 days', 'Con nhầm với tháng 2. Chỉ tháng 2 mới có 28 hoặc 29 ngày.', 'You mixed it up with February, the only month with 28 or 29 days.')
      ], 'Tháng 8 có 31 ngày. Đếm trên nắm tay, tháng 7 và tháng 8 đều rơi vào chỗ gồ (31 ngày).', 'August has 31 days. On your knuckles, July and August both land on a knuckle (31).')
    ] },
    { title: { vi: 'Phần 3 · Tiền Việt Nam (Bài 68)', en: 'Part 3 · Vietnamese money (Lesson 68)' }, items: [
      q('t3-wallet', 'compute', 'Trong ví có các tờ tiền như hình. Tất cả là bao nhiêu tiền?', 'The purse holds the notes shown. How much money is that?', [
        o('39 000 đồng', '39,000 dong', 'Đúng rồi. 20 000 + 10 000 + 5 000 + 2 000 + 2 000 = 39 000.', 'Right. 20,000 + 10,000 + 5,000 + 2,000 + 2,000 = 39,000.', true),
        o('37 000 đồng', '37,000 dong', 'Con đếm sót một tờ 2 000 đồng. Trong hình có hai tờ 2 000 đồng.', 'You missed one 2,000 note. There are two of them.'),
        o('5 000 đồng', '5,000 dong', 'Con đếm số tờ (5 tờ). Phải cộng số tiền ghi trên từng tờ.', 'You counted the notes (5 notes). Add the value on each note.')
      ], 'Cộng giá trị từng tờ, không đếm số tờ: 20 000 + 10 000 + 5 000 + 2 000 + 2 000 = 39 000 (đồng).', 'Add the value of each note, not the number of notes: 39,000 dong.',
        fig(figWallet, 'Năm tờ tiền: một tờ 20 000, một tờ 10 000, một tờ 5 000 và hai tờ 2 000 đồng.', 'Five notes: one 20,000, one 10,000, one 5,000 and two 2,000 dong notes.')),
      q('t3-change', 'real-world', 'Con mua con gấu bông có giá như hình và đưa cô bán hàng tờ 50 000 đồng. Cô trả lại con bao nhiêu tiền?', 'You buy the teddy at the price shown and pay with a 50,000 dong note. How much change do you get?', [
        o('22 000 đồng', '22,000 dong', 'Đúng rồi. 50 000 − 28 000 = 22 000.', 'Right. 50,000 − 28,000 = 22,000.', true),
        o('78 000 đồng', '78,000 dong', 'Con cộng giá gấu với tờ tiền. Tiền trả lại là phần thừa ra, phải làm phép trừ.', 'You added. Change is what is left over: subtract.'),
        o('32 000 đồng', '32,000 dong', 'Con lấy 10 − 8 = 2 nhưng quên nhớ 1 sang hàng chục nghìn, nên phải là 5 − 3 = 2 chứ không phải 5 − 2.', 'You did 10 − 8 = 2 but forgot to borrow from the ten-thousands: 5 − 3, not 5 − 2.'),
        o('38 000 đồng', '38,000 dong', 'Ở hàng nghìn con lấy 8 − 0. 0 không trừ được 8 thì lấy 10 − 8, rồi nhớ 1.', 'In the thousands you did 8 − 0. 0 − 8 does not work, so do 10 − 8 and borrow 1.')
      ], 'Tiền trả lại bằng tiền đưa trừ giá tiền: 50 000 − 28 000 = 22 000 (đồng).', 'Change = money given − price: 50,000 − 28,000 = 22,000 dong.',
        fig(figChange, 'Con gấu bông gắn nhãn giá 28 000. Mũi tên chỉ sang tờ tiền 50 000 đồng.', 'A teddy bear with a price tag of 28,000. An arrow points to a 50,000 dong note.')),
      q('t3-tickets', 'real-world', 'Mỗi vé xem xiếc giá 30 000 đồng. Mua 3 vé thì hết bao nhiêu tiền?', 'A circus ticket costs 30,000 dong. How much do 3 tickets cost?', [
        o('90 000 đồng', '90,000 dong', 'Đúng rồi. 30 000 × 3 = 90 000.', 'Right. 30,000 × 3 = 90,000.', true),
        o('33 000 đồng', '33,000 dong', 'Con cộng 3 vào 30 000. Ba vé, mỗi vé 30 000 đồng, phải nhân 30 000 × 3.', 'You added 3. Three tickets of 30,000 each: 30,000 × 3.'),
        o('9 000 đồng', '9,000 dong', 'Con viết thiếu một chữ số 0. 3 chục nghìn × 3 = 9 chục nghìn, tức 90 000.', 'You are one 0 short. 3 ten-thousands × 3 = 9 ten-thousands, which is 90,000.')
      ], 'Nhẩm: 3 chục nghìn × 3 = 9 chục nghìn. Mua 3 vé hết 90 000 đồng.', '3 ten-thousands × 3 = 9 ten-thousands: 90,000 dong.')
    ] },
    { title: { vi: 'Phần 4 · Nhân, chia trong phạm vi 100 000 (Bài 70–72)', en: 'Part 4 · Multiplying and dividing within 100,000 (Lessons 70–72)' }, items: [
      q('t3-mul5', 'compute', '12 315 × 4 = ?', '12,315 × 4 = ?', [
        o('49 260', '49,260', 'Đúng rồi. 5 × 4 = 20, viết 0 nhớ 2; 3 × 4 = 12, viết 2 nhớ 1.', 'Right. 5 × 4 = 20: write 0, carry 2; 3 × 4 = 12: write 2, carry 1.', true),
        o('48 240', '48,240', 'Con quên nhớ cả hai lần. 5 × 4 = 20, viết 0 nhớ 2 sang hàng chục.', 'You forgot both carries. 5 × 4 = 20: write 0, carry 2 to the tens.'),
        o('49 240', '49,240', 'Con quên nhớ 2 từ 5 × 4 = 20 sang hàng chục. 1 × 4 thêm 2 bằng 6.', 'You forgot to carry the 2 from 5 × 4 = 20. 1 × 4 plus 2 is 6.')
      ], 'Nhân từ phải sang trái và nhớ: 12 315 × 4 = 49 260.', 'Multiply right to left, carrying: 12,315 × 4 = 49,260.'),
      q('t3-tanks', 'real-world', 'Mỗi bể chứa 12 450 l nước. Các bể trong hình chứa tất cả bao nhiêu lít nước?', 'Each tank holds 12,450 l of water. How much do all the tanks in the picture hold?', [
        o('49 800 l', '49,800 l', 'Đúng rồi. Có 4 bể nên 12 450 × 4 = 49 800.', 'Right. 4 tanks: 12,450 × 4 = 49,800.', true),
        o('12 454 l', '12,454 l', 'Con cộng 4 vào 12 450. Có 4 bể, mỗi bể 12 450 l, phải nhân 12 450 × 4.', 'You added 4. There are 4 tanks of 12,450 l: 12,450 × 4.'),
        o('49 600 l', '49,600 l', 'Con quên nhớ 2 từ 5 × 4 = 20 sang hàng trăm. 4 × 4 thêm 2 bằng 18.', 'You forgot to carry the 2 from 5 × 4 = 20. 4 × 4 plus 2 is 18.')
      ], 'Đếm được 4 bể. Ta tính 12 450 × 4 = 49 800 (l).', 'There are 4 tanks: 12,450 × 4 = 49,800 l.',
        fig(figTanks, 'Bốn bể nước, dưới mỗi bể ghi 12 450 l.', 'Four water tanks, each labelled 12,450 l.')),
      q('t3-div5', 'compute', '24 156 : 6 = ?', '24,156 ÷ 6 = ?', [
        o('4 026', '4,026', 'Đúng rồi. 24 : 6 = 4. Hạ 1, 1 bé hơn 6 nên viết 0. Hạ 5 được 15, 15 : 6 = 2 dư 3. Hạ 6 được 36, 36 : 6 = 6.', 'Right. 24 ÷ 6 = 4; 1 ÷ 6 is 0; 15 ÷ 6 = 2 r 3; 36 ÷ 6 = 6.', true),
        o('426', '426', 'Con quên viết 0 ở thương. Hạ 1 xuống, 1 bé hơn 6 nên phải viết 0.', 'You left out the 0. Bring down 1: it is less than 6, so write 0.'),
        o('24 150', '24,150', 'Con trừ đi 6. Đề bài là phép chia cho 6.', 'You subtracted 6. The question divides by 6.')
      ], '24 156 : 6 = 4 026. Thử lại: 4 026 × 6 = 24 156.', '24,156 ÷ 6 = 4,026. Check: 4,026 × 6 = 24,156.'),
      q('t3-div-rem5', 'compute', '15 437 : 3 = ?', '15,437 ÷ 3 = ?', [
        o('5 145 dư 2', '5,145 r 2', 'Đúng rồi. 5 145 × 3 = 15 435, còn dư 2.', 'Right. 5,145 × 3 = 15,435, remainder 2.', true),
        o('5 145', '5,145', 'Con quên số dư. 5 145 × 3 = 15 435, còn thừa 2.', 'You forgot the remainder. 5,145 × 3 = 15,435, so 2 is left.'),
        o('5 144 dư 5', '5,144 r 5', 'Số dư 5 lớn hơn số chia 3 nên còn chia tiếp được. Số dư phải bé hơn số chia.', 'A remainder of 5 is more than 3, so you can still divide. The remainder must be less than 3.')
      ], '15 437 : 3 = 5 145 dư 2. Thử lại: 5 145 × 3 + 2 = 15 437.', '15,437 ÷ 3 = 5,145 r 2. Check: 5,145 × 3 + 2 = 15,437.'),
      q('t3-seedlings', 'real-world', 'Có 12 480 cây giống, chia đều cho 4 xã. Mỗi xã được bao nhiêu cây giống?', '12,480 seedlings are shared equally among 4 villages. How many does each village get?', [
        o('3 120 cây', '3,120 seedlings', 'Đúng rồi. 12 480 : 4 = 3 120.', 'Right. 12,480 ÷ 4 = 3,120.', true),
        o('312 cây', '312 seedlings', 'Con quên chữ số 0 cuối cùng. Hạ 0 xuống, 0 : 4 = 0, vẫn phải viết 0 vào thương.', 'You dropped the last 0. Bring down 0: 0 ÷ 4 = 0, and that 0 goes in the answer.'),
        o('12 476 cây', '12,476 seedlings', 'Con trừ đi 4. Chia đều cho 4 xã là phép chia cho 4.', 'You subtracted 4. Sharing among 4 villages means dividing by 4.')
      ], 'Chia đều thì làm phép chia, ta có 12 480 : 4 = 3 120 (cây). Thử lại: 3 120 × 4 = 12 480.', 'Sharing equally means dividing: 12,480 ÷ 4 = 3,120. Check: 3,120 × 4 = 12,480.'),
      q('t3-check-div', 'explain', 'Bạn Minh tính 21 035 : 5 = 4 207. Phép tính nào giúp Minh thử lại?', 'Minh works out 21,035 ÷ 5 = 4,207. Which calculation checks it?', [
        o('4 207 × 5', '4,207 × 5', 'Đúng rồi. Thương nhân với số chia phải bằng số bị chia, tức 4 207 × 5 = 21 035.', 'Right. Answer × divisor must give back the number: 4,207 × 5 = 21,035.', true),
        o('4 207 + 5', '4,207 + 5', 'Phép chia thử lại bằng phép nhân, không phải phép cộng.', 'Check a division with a multiplication, not an addition.'),
        o('21 035 × 5', '21,035 × 5', 'Con nhân số bị chia với 5. Phải lấy thương (4 207) nhân với số chia (5).', 'You multiplied the big number by 5. Multiply the answer (4,207) by 5.')
      ], 'Muốn thử lại phép chia, con lấy thương nhân với số chia xem có bằng số bị chia không. 4 207 × 5 = 21 035, vậy Minh tính đúng.', 'To check a division, multiply the answer by the divisor: 4,207 × 5 = 21,035, so Minh is right.'),
      /* ---- Câu đề của bài m3-mental-math (đề 2 thông hiểu, mm-zeros; đề 3 vận dụng, mm-mul-div). Nguồn: Gemini soạn, Claude rà,
       * "Gemini sua tieng Viet/bai-thieu-cau-de/m3-mental-math.md" (ngoài repo). ---- */
      // t3-mm-zeros · từng bước: 3 chục nghìn : 3 = 1 chục nghìn = 10 000. Thử lại: 10 000 × 3 = 30 000.
      q('t3-mm-zeros', 'find-error', 'Lan nhẩm 30 000 : 3 = 1 000. Lan đã sai ở chỗ nào?', 'Lan works out 30,000 ÷ 3 = 1,000 mentally. Where did Lan go wrong?', [
        o('Viết thiếu một chữ số 0, đúng là 10 000', 'Missed one zero; the answer is 10,000', '3 chục nghìn : 3 = 1 chục nghìn, tức 10 000. Thử lại: 10 000 × 3 = 30 000.', '30 thousands ÷ 3 = 10 thousands, or 10,000. Check: 10,000 × 3 = 30,000.', true),
        o('Phải nhân 30 000 với 3', 'Should multiply 30,000 by 3', 'Đề là phép chia cho 3, thương phải nhỏ hơn 30 000.', 'The sign is division by 3, so the answer is less than 30,000.'),   // lỗi: đổi phép chia thành nhân
        o('Viết thừa một chữ số 0, đúng là 100', 'Added an extra zero; it is 100', '3 chục nghìn chia 3 bằng 1 chục nghìn, tức 10 000, không phải 100.', '30 thousands divided by 3 is 10 thousands (10,000), not 100.'),   // lỗi: bỏ bớt quá nhiều số 0
        o('Lan tính đúng rồi', 'Lan is right', 'Thử lại: 1 000 × 3 = 3 000, chưa bằng 30 000.', 'Check: 1,000 × 3 = 3,000, which does not equal 30,000.')   // lỗi: không kiểm lại bằng phép nhân
      ], '3 chục nghìn : 3 = 1 chục nghìn = 10 000. Thử lại: 10 000 × 3 = 30 000.', '30,000 ÷ 3 = 10,000. Check: 10,000 × 3 = 30,000.'),
      // t3-mm-milk · từng bước: 7 000 × 4 = 28 000; 30 000 − 28 000 = 2 000 (đồng).
      q('t3-mm-milk', 'real-world', 'Bác mua 4 hộp sữa, mỗi hộp 7 000 đồng. Bác đưa 30 000 đồng thì được trả lại bao nhiêu?', 'Uncle buys 4 milk cartons at 7,000 dong each and pays 30,000 dong. How much change does he get?', [
        o('28 000 đồng', '28,000 dong', '28 000 đồng mới là tiền 4 hộp sữa. Con cần lấy 30 000 − 28 000.', '28,000 dong is the cost of the milk. Subtract it from 30,000 dong for the change.'),   // lỗi: dừng ở tổng tiền mua sữa
        o('23 000 đồng', '23,000 dong', 'Bác mua 4 hộp chứ không phải 1 hộp. Tiền 4 hộp là 28 000 đồng.', 'He bought 4 cartons, not 1. Four cartons cost 28,000 dong.'),   // lỗi: chỉ trừ tiền 1 hộp sữa
        o('12 000 đồng', '12,000 dong', '30 nghìn trừ 28 nghìn chỉ còn 2 nghìn, tức là 2 000 đồng.', '30 thousands minus 28 thousands leaves 2 thousands, or 2,000 dong.'),   // lỗi: trừ nhầm hàng chục nghìn
        o('2 000 đồng', '2,000 dong', '4 hộp hết 7 000 × 4 = 28 000 đồng, trả lại 30 000 − 28 000 = 2 000 đồng.', '4 cartons cost 7,000 × 4 = 28,000 dong; change: 30,000 − 28,000 = 2,000 dong.', true)
      ], '4 hộp sữa hết 7 000 × 4 = 28 000 đồng. Tiền trả lại là 30 000 − 28 000 = 2 000 đồng.', '4 cartons cost 7,000 × 4 = 28,000 dong. Change: 30,000 − 28,000 = 2,000 dong.',
        fig(figMilk, 'Bên trái 4 hộp sữa, mỗi hộp ghi 7 000 đ. Bên phải một tờ tiền màu xanh ghi 30 000 đ.', 'On the left 4 milk cartons, each marked 7,000 dong. On the right a green note marked 30,000 dong.'))
    ] }
  ];

  /* Xem lại bài: sau khi chấm, câu có link tới bài học dạy đúng phần đó (js/mock-exams.js, trường review). */
  var REVIEW = {
    'm3-muldiv-100000': 't3-mul5 t3-tanks t3-div5 t3-div-rem5 t3-seedlings t3-check-div t3-tickets',
    'm3-clock': 't3-clock-kem t3-clock-digital t3-clock-duration t3-cal-8 t3-cal-apr t3-month30 t3-august',
    'm3-money': 't3-wallet t3-change',
    'm3-mental-math': 't3-mm-zeros t3-mm-milk'
  };
  Object.keys(REVIEW).forEach(function (lesson) {
    REVIEW[lesson].split(' ').forEach(function (qid) {
      var hit = null;
      groups.forEach(function (g) { g.items.forEach(function (it) { if (it.id === qid) hit = it; }); });
      if (!hit) throw new Error('toan3-t4: REVIEW names an unknown question ' + qid);
      hit.review = lesson;
    });
  });

  KL.mockExams.register({
    id: 'toan3-t4', course: 'toan3', grade: 3, month: 4, minutes: 30,
    title: { vi: 'Thi thử tháng 4 · Toán 3', en: 'April practice test · Grade 3 maths' },
    scope: { vi: 'Chủ đề 13 · Xem đồng hồ. Tháng – năm. Tiền Việt Nam (Bài 66–69) và Chủ đề 14 · Nhân, chia trong phạm vi 100 000 (Bài 70–72)', en: 'Topic 13 · Clocks, months and years, Vietnamese money (Lessons 66–69) and Topic 14 · Multiplying and dividing within 100,000 (70–72)' },
    intro: [{ vi: 'Con nhìn kĩ kim đồng hồ, tờ lịch và tờ tiền trong hình. Tính ra giấy nháp rồi mới chọn.', en: 'Look carefully at the clock hands, the calendar and the notes. Work it out on paper, then choose.' }],
    groups: groups
  });
})(typeof window === 'undefined' ? globalThis : window);
