/* p6-time - Đo thời gian (KHTN 6 KNTT, Chương I, Bài 7).
 * Original text, problems and figures; textbook (SGK KHTN 6 KNTT, tr. 22-23) used only for scope, order and terminology.
 */
(function (root) {
  'use strict';
  var KL = root.KL, card = KL.svg.card;
  /* ---------- picture kit: type 23 (Vietnamese and shared), English 18; hands and marks computed from their angles ---------- */
  var INK = '#0f172a', GREY = '#475569', RED = '#b91c1c', GREEN = '#15803d', BLUE = '#1d4ed8', ORANGE = '#c2410c', PURPLE = '#6d28d9';

  function t(x, y, vi, en, fill, anchor) { return KL.svg.t(x, y, vi, en, { size: 23, weight: 800, fill: fill || INK, anchor: anchor || 'middle' }); }
  function rect(x, y, w, h, fill, stroke, r) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="' + (r == null ? 12 : r) + '" fill="' + fill + '"' + (stroke ? ' stroke="' + stroke + '" stroke-width="3"' : '') + '/>'; }
  function circle(x, y, r, fill, stroke, w) { return '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + fill + '"' + (stroke ? ' stroke="' + stroke + '" stroke-width="' + (w || 3) + '"' : '') + '/>'; }
  function line(x1, y1, x2, y2, color, w) { return '<line x1="' + x1 + '" y1="' + y1 + '" x2="' + x2 + '" y2="' + y2 + '" stroke="' + color + '" stroke-width="' + (w || 3) + '" stroke-linecap="round"/>'; }
  function cross(x, y) { return line(x - 9, y - 9, x + 9, y + 9, RED, 5) + line(x - 9, y + 9, x + 9, y - 9, RED, 5); }
  function arrow(x1, x2, y) { return line(x1, y, x2, y, GREY, 4) + '<path d="M' + (x2 - 9) + ',' + (y - 8) + ' L' + x2 + ',' + y + ' L' + (x2 - 9) + ',' + (y + 8) + '" fill="none" stroke="' + GREY + '" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>'; }
  /** point at distance d from the centre on the ray of value v (0 at the top, clockwise, max parts in a turn) */
  function ray(cx, cy, d, v, max) { var a = v * 2 * Math.PI / max; return [(cx + d * Math.sin(a)).toFixed(2), (cy - d * Math.cos(a)).toFixed(2)]; }

  /** round scale: max marks, a long one every `long`, one hand on value v */
  function dial(cx, cy, r, max, long, v, color, cls, hand) {
    var s = circle(cx, cy, r, '#fff', INK, 3), i, a, b;
    for (i = 0; i < max; i++) {
      a = ray(cx, cy, r - 4, i, max); b = ray(cx, cy, r - (i % long ? 9 : 15), i, max);
      s += '<line class="vach" data-v="' + i + '" x1="' + a[0] + '" y1="' + a[1] + '" x2="' + b[0] + '" y2="' + b[1] + '" stroke="' + (i % long ? GREY : INK) + '" stroke-width="' + (i % long ? 1.5 : 3) + '"/>';
    }
    a = ray(cx, cy, hand, v, max);
    return s + '<line class="' + cls + '" data-v="' + v + '" x1="' + cx + '" y1="' + cy + '" x2="' + a[0] + '" y2="' + a[1] + '" stroke="' + color + '" stroke-width="4.5" stroke-linecap="round"/>' + circle(cx, cy, 6, color);
  }
  function numbers(cx, cy, d, max, list) {
    return list.map(function (v) { var p = ray(cx, cy, d, v, max); return t(p[0], (+p[1] + 8.3).toFixed(1), String(v || max), String(v || max)); }).join('');
  }
  /** stopwatch with one seconds dial: numbers every 5 outside the ring, so the hand never covers them */
  function stopwatch(sec) {
    return rect(118, 6, 24, 18, GREY, null, 4) + circle(130, 146, 122, '#f1f5f9', INK, 4) + dial(130, 146, 86, 60, 5, sec, RED, 'kim-giay', 68) +
      numbers(130, 146, 103, 60, [0, 5, 10, 15, 20, 25, 30, 35, 40, 45, 50, 55]);
  }
  /* small drawn clocks */
  function iconWatch(x, y) { return rect(x - 5, y - 32, 10, 9, GREY, null, 2) + circle(x, y, 23, '#fff', GREEN, 4) + line(x, y, x + 9, y - 12, RED, 3.5); }
  function iconWall(x, y) { return circle(x, y, 25, '#fff', PURPLE, 4) + line(x, y, x, y - 16, INK, 3) + line(x, y, x + 11, y, INK, 4); }
  function iconTimer(x, y) { return rect(x - 25, y - 25, 50, 50, '#fff', BLUE, 10) + '<path d="M' + x + ',' + y + ' L' + x + ',' + (y - 16) + ' A16,16 0 1 1 ' + (x - 16) + ',' + y + ' Z" fill="#93c5fd"/>'; }

  /* Hook: wall clock and stopwatch */
  var figHook = card(
    rect(12, 12, 376, 96, '#ffedd5', ORANGE) + circle(66, 60, 36, '#fff', ORANGE) + line(66, 60, 66, 34, INK, 3) + line(66, 60, 84, 60, INK, 5) + circle(66, 60, 4, INK) +
    t(245, 56, 'Đồng hồ treo tường', 'Wall clock', ORANGE) +
    rect(12, 122, 376, 104, '#dcfce7', GREEN) + rect(24, 138, 118, 72, '#fff', GREEN, 10) + t(83, 168, '00:09,8', '00:09.8', GREEN) +
    t(264, 168, 'Đồng hồ bấm giây', 'Stopwatch', GREEN), 238);

  /* 0,2 h: a 60-minute bar in 10 parts of 6 min, 2 shaded */
  var tenth = '';
  for (var i = 0; i < 10; i++) tenth += '<rect class="o6" x="' + (20 + i * 36) + '" y="64" width="36" height="40" fill="' + (i < 2 ? '#93c5fd' : '#fff') + '" stroke="' + GREY + '" stroke-width="2.5"/>';
  var haiPhanMuoi = card(t(200, 26, '60 phút chia 10 phần', '60 min in 10 parts') + tenth +
    line(20, 116, 92, 116, BLUE, 4) + line(20, 111, 20, 121, BLUE, 4) + line(92, 111, 92, 121, BLUE, 4) +
    t(20, 152, '0,2 giờ = 2 phần = 12 phút', '0.2 h = 2 parts = 12 min', BLUE, 'start') + t(20, 208, '2,2 giờ = 2 giờ 12 phút', '2.2 h = 2 h 12 min', GREEN, 'start'), 244);

  /* Which clock for which job */
  function job(y, vi, en, icon, cvi, cen, color) { return t(16, y + 2, vi, en, INK, 'start') + icon(210, y + 4) + t(246, y + 2, cvi, cen, color, 'start'); }
  var picTools = card(job(42, 'chạy 60 m', '60 m sprint', iconWatch, 'bấm giây', 'stopwatch', GREEN) + line(14, 84, 386, 84, '#cbd5e1', 2) +
    job(122, 'nấu ăn', 'cooking', iconTimer, 'hẹn giờ', 'timer', BLUE) + line(14, 164, 386, 164, '#cbd5e1', 2) +
    job(202, 'giờ vào lớp', 'school starts', iconWall, 'treo tường', 'wall clock', PURPLE), 242);

  /* 1 min 15 s: minute dial of 15 parts with the hand at 1,25; seconds dial of 60 parts with the hand at 15 */
  var bamGio75 = card(rect(265, 6, 18, 16, GREY, null, 3) + dial(86, 122, 76, 15, 5, 1.25, BLUE, 'kim-phut', 32) + numbers(86, 122, 44, 15, [0, 5, 10]) +
    dial(274, 122, 98, 60, 5, 15, RED, 'kim-giay', 48) + numbers(274, 122, 68, 60, [0, 15, 30, 45]) +
    t(86, 250, 'vòng phút: 1', 'minutes: 1', BLUE) + t(282, 250, 'vòng giây: 15', 'seconds: 15', RED) + t(200, 314, '60 + 15 = 75 s', '60 + 15 = 75 s', GREEN), 332);

  /* Not at 0 / set to 0 */
  var chuaVe0 = card(rect(14, 14, 178, 170, '#fee2e2', RED, 14) + rect(208, 14, 178, 170, '#dcfce7', GREEN, 14) + rect(30, 30, 146, 72, '#fff', RED, 8) + rect(224, 30, 146, 72, '#fff', GREEN, 8) +
    t(103, 60, '00:06,2', '00:06.2', RED) + t(297, 60, '00:00,0', '00:00.0', GREEN) + t(103, 136, 'chưa về 0', 'not at 0', RED) + t(297, 136, 'đã về 0', 'set to 0', GREEN), 198);

  /* Dial to read in practice (24 s) and in apply (12 s): the text never says the reading */
  var picConnect = card(stopwatch(24) + t(326, 84, 'GHĐ 60 s', 'max 60 s', BLUE) + t(326, 144, 'ĐCNN 1 s', 'division 1 s', PURPLE) + t(326, 204, 'kim: ? s', 'hand: ? s', RED), 278);
  var figApply = card(stopwatch(12) + t(326, 84, 'chạy 60 m', '60 m run') + t(326, 144, 'đã về 0', 'was set to 0', GREEN) + t(326, 204, 'kim: ? s', 'hand: ? s', RED), 278);

  /* Map */
  function box(y, h, color) { return rect(12, y, 376, h, '#fff', color, 14); }
  var figMap = '<svg viewBox="0 0 400 816" xmlns="http://www.w3.org/2000/svg"><rect width="400" height="816" fill="#f8fafc"/>' +
    rect(12, 10, 376, 66, '#dbeafe', BLUE, 14) + t(200, 38, 'ĐO THỜI GIAN', 'MEASURING TIME', BLUE) +
    box(90, 110, BLUE) + t(200, 120, 'Đơn vị SI: giây (s)', 'SI unit: second (s)', BLUE) + t(108, 184, '1 min = 60 s', '1 min = 60 s') + t(292, 184, '1 h = 60 min', '1 h = 60 min') +
    box(214, 252, GREEN) + t(200, 244, 'Chọn đồng hồ', 'Pick the clock', GREEN) +
    iconWatch(52, 308) + t(92, 300, 'chạy đua, thí nghiệm', 'races, experiments', INK, 'start') + iconTimer(52, 368) + t(92, 362, 'nấu ăn', 'cooking', INK, 'start') + iconWall(52, 430) + t(92, 424, 'giờ trong ngày', 'time of day', INK, 'start') +
    box(480, 124, PURPLE) + t(200, 510, 'ước lượng → chọn → về 0', 'estimate → choose → set to 0', PURPLE) + t(200, 568, '→ đo → đọc và ghi', '→ time → read and record', PURPLE) +
    box(618, 98, ORANGE) + circle(48, 666, 16, '#fff', BLUE) + line(48, 666, 48, 655, BLUE, 3.5) + t(76, 656, 'nhỏ: phút', 'small: min', BLUE, 'start') +
    circle(226, 666, 26, '#fff', RED) + line(226, 666, 226, 646, RED, 3.5) + t(262, 656, 'lớn: giây', 'big: s', RED, 'start') +
    rect(12, 730, 376, 74, '#fef2f2', RED, 14) + t(200, 762, '2,2 giờ ≠ 2 giờ 20 phút', '2.2 h ≠ 2 h 20 min', RED) + '</svg>';

  /* Key points */
  var kpUnit = card(circle(78, 92, 60, '#fff', INK, 4) + '<path d="M78,48 A44,44 0 1 1 47,61" fill="none" stroke="' + RED + '" stroke-width="5" stroke-linecap="round"/><path d="M45,75 L47,61 L60,62" fill="none" stroke="' + RED + '" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>' +
    t(78, 88, '60 s', '60 s', RED) + t(162, 44, 'SI: giây (s)', 'SI: second (s)', BLUE, 'start') + t(162, 108, '1 min = 60 s', '1 min = 60 s', INK, 'start') + t(162, 150, '1 h = 3 600 s', '1 h = 3 600 s', INK, 'start'), 174);
  var kpTool = card(t(92, 28, 'ước lượng', 'estimate', PURPLE) + t(322, 28, 'ĐCNN', 'division', PURPLE) + line(14, 62, 386, 62, '#cbd5e1', 2) +
    t(92, 100, 'khoảng 10 s', 'about 10 s') + arrow(184, 208, 100) + iconWatch(246, 104) + t(330, 100, '0,1 s', '0.1 s', GREEN) +
    t(92, 172, 'vài giờ', 'a few hours') + arrow(184, 208, 172) + iconWall(246, 174) + t(330, 172, '1 phút', '1 min', PURPLE), 210);
  var kpTrap = card(t(14, 40, '2,2 giờ = 2 giờ 20 phút', '2.2 h = 2 h 20 min', RED, 'start') + cross(372, 34) +
    t(14, 116, 'đo khi chưa về 0', 'timing when not at 0', RED, 'start') + cross(372, 110), 154);

  KL.registerLesson({
    id: 'p6-time',
    version: 2,
    minutes: 25,
    summary: {
      vi: 'Vì sao 2,2 giờ không phải là 2 giờ 20 phút, và làm sao bấm giờ chạy 60 m cho thật chính xác?',
      en: 'Why is 2.2 hours not 2 hours 20 minutes, and how do we time a 60 m sprint accurately?'
    },

    terms: [
      { vi: 'giây (s)', en: 'second (s)', note: { vi: 'đơn vị cơ bản đo thời gian trong hệ đo lường hợp pháp (hệ SI)', en: 'the SI base unit for measuring time' } },
      { vi: 'đồng hồ bấm giây', en: 'stopwatch', note: { vi: 'đồng hồ đo khoảng thời gian ngắn với độ chính xác cao, dùng trong thể thao và thí nghiệm', en: 'a clock for timing short intervals accurately in sports and lab experiments' } },
      { vi: 'ước lượng thời gian', en: 'estimating time', note: { vi: 'đoán khoảng thời gian trước khi đo để chọn đồng hồ có GHĐ và ĐCNN phù hợp', en: 'judging an interval beforehand to choose a suitable clock' } },
      { vi: 'hiệu chỉnh về 0 (Reset)', en: 'resetting to zero', note: { vi: 'đưa kim hoặc số chỉ của đồng hồ bấm giây về đúng vạch 0 trước khi đo', en: 'returning a stopwatch to 0 before starting a measurement' } }
    ],

    videos: [
      { kind: 'video', lang: 'vi', source: "VietJack Tiểu học & THCS", verified: '2026-12-17',
        title: { vi: "Bài 7: Đo thời gian - KHTN 6 KNTT (VietJack)", en: "Lesson 7: Measuring time - Science 6 (VietJack)" },
        url: 'https://www.youtube.com/watch?v=f8IhXvsQyAM' },
      { kind: 'video', lang: 'vi', source: "Học trực tuyến OLM", verified: '2026-12-17',
        title: { vi: "Bài 7: Đo thời gian - KHTN 6 (OLM.VN)", en: "Lesson 7: Measuring time - Science 6 (OLM.VN)" },
        url: 'https://www.youtube.com/watch?v=r92u0ERi1II' },
      { kind: 'video', lang: 'vi', source: "Thầy Nguyễn Chí Sơn", verified: '2026-12-17',
        title: { vi: "Bài 7: Đo thời gian ngắn gọn (Thầy Nguyễn Chí Sơn)", en: "Lesson 7: Measuring time summary (Mr. Chi Son)" },
        url: 'https://www.youtube.com/watch?v=tChaxPOnOxY' },
      { kind: 'search', lang: 'en', source: 'YouTube',
        title: { vi: 'Cách đọc đồng hồ bấm giây và đơn vị thời gian (tiếng Anh)', en: 'How to read a stopwatch and convert time units' },
        url: 'https://www.youtube.com/results?search_query=' + encodeURIComponent('how to read a stopwatch science middle school') },
      { kind: 'search', lang: 'en', source: 'YouTube',
        title: { vi: 'Sai số phản xạ khi bấm giờ (tiếng Anh)', en: 'Reaction time and stopwatch errors in physics' },
        url: 'https://www.youtube.com/results?search_query=' + encodeURIComponent('stopwatch reaction time error physics experiment') }
    ],

    steps: {
      hook: {
        scenario: {
          vi: 'Trong giờ thể dục lớp 6, cô giáo cho hai bạn thi chạy cự li 60 m. Bạn Nam chạy về đích chỉ khoảng 10 giây.',
          en: 'In Year 6 PE class, two pupils race a 60 m sprint. Nam crosses the finish line in about 10 seconds.'
        },
        figure: {
          svg: figHook,
          alt: { vi: 'So sánh đồng hồ treo tường chỉ có kim giờ phút với đồng hồ bấm giây điện tử hiện 00:09,8.', en: 'Comparing a wall clock with hour and minute hands against a digital stopwatch showing 00:09.8.' }
        },
        prompt: { vi: 'Cô giáo nên dùng đồng hồ nào để phân định ai chạy nhanh hơn?', en: 'Which clock should the teacher use to tell who finished faster?' },
        options: [
          { text: { vi: 'Đồng hồ bấm giây (ĐCNN 0,1 s)', en: 'Stopwatch (division 0.1 s)' } },
          { text: { vi: 'Đồng hồ treo tường (ĐCNN 1 phút)', en: 'Wall clock (division 1 min)' } },
          { text: { vi: 'Đồng hồ cát loại 3 phút', en: '3-minute sandglass' } }
        ],
        answer: 0,
        reveal: {
          vi: 'Phải dùng **đồng hồ bấm giây**! Hai bạn chạy 60 m có thể chỉ chênh nhau vài phần mười giây. Đồng hồ treo tường không có vạch phần mười giây nên không thể phân biệt được.',
          en: 'A **stopwatch**! Two sprinters over 60 m may differ by tenths of a second. A wall clock cannot resolve tenths of a second.'
        }
      },

      explore: {
        intro: {
          vi: 'Con bấm giờ cho chấm xanh chạy trên đường đua. Thấy nhanh quá thì chọn 3 m/s. Sau đó con chọn đồng hồ cho từng tình huống.',
          en: 'Time the blue dot as it runs along the track. If it is too fast, pick 3 m/s. Then choose a clock for each task.'
        },
        widget: 'p6-time/sprint-timer',
        tasks: [
          { id: 'run-once', auto: true, text: { vi: 'Đưa đồng hồ về 0, bấm Bắt đầu rồi bấm Dừng khi chấm xanh gần vạch đích (lệch không quá 1,5 s).', en: 'Set the stopwatch to 0, press Start, then press Stop when the dot is near the finish line (within 1.5 s).' } },
          { id: 'change-dist', auto: true, text: { vi: 'Đổi quãng đường sang 30 m hoặc 100 m, đưa về 0 rồi bấm giờ một lượt, lệch không quá 1,5 s.', en: 'Switch to 30 m or 100 m, set to 0 and time one run, within 1.5 s.' } },
          { id: 'close-stop', auto: true, text: { vi: 'Bấm giờ một lượt từ 0,0 s, tự bấm Dừng thật sát vạch đích: lệch không quá 0,5 s.', en: 'Time one run from 0.0 s and press Stop yourself very close to the line: within 0.5 s.' } },
          { id: 'pick-tool', auto: true, text: { vi: 'Ở phần Chọn đồng hồ, chọn đúng ngay lần đầu hai tình huống liền nhau cần hai loại đồng hồ khác nhau.', en: 'In Pick a clock, choose right on the first try for two tasks in a row that need two different clocks.' } }
        ]
      },

      why: {
        blocks: [
          { type: 'text', text: {
            vi: 'Đo thời gian cũng giống đo chiều dài hay khối lượng: cần biết đơn vị chuẩn, chọn đúng đồng hồ và làm đúng các bước thao tác.',
            en: 'Measuring time follows the same ideas as length or mass: know the base unit, pick the right clock, and follow the steps carefully.'
          } },
          { type: 'chain', title: { vi: 'Đơn vị đo và cách chọn đồng hồ', en: 'Time units and choosing a clock' }, items: [
            { svg: haiPhanMuoi, alt: { vi: 'Thanh 60 phút chia 10 phần, tô 2 phần: 0,2 giờ là 12 phút, nên 2,2 giờ = 2 giờ 12 phút.', en: 'A 60-minute bar in 10 parts, 2 shaded: 0.2 h is 12 min, so 2.2 h = 2 h 12 min.' },
              text: { vi: 'Đơn vị cơ bản là **giây (s)**. Đổi đơn vị theo **60**: 1 min = 60 s, 1 h = 60 min.', en: 'The base unit is the **second (s)**. Time uses **60**: 1 min = 60 s, 1 h = 60 min.' } },
            { svg: picTools, alt: { vi: 'Chạy 60 m dùng đồng hồ bấm giây, nấu ăn dùng đồng hồ hẹn giờ, xem giờ vào lớp dùng đồng hồ treo tường.', en: 'A stopwatch for a 60 m sprint, a timer for cooking, a wall clock to see when school starts.' },
              text: { vi: 'Trước khi đo, luôn **ước lượng** khoảng thời gian để chọn đồng hồ có GHĐ và ĐCNN phù hợp.', en: 'Always **estimate** the time first so you pick a clock with a suitable range and smallest division.' } }
          ] },
          { type: 'check', question: { id: 'p6tm-c1', type: 'mcq',
            prompt: { vi: '1,5 giờ bằng bao nhiêu giờ và phút?', en: 'What is 1.5 hours in hours and minutes?' },
            options: [
              { text: { vi: '1 giờ 30 phút', en: '1 hour 30 minutes' }, correct: true, feedback: { vi: 'Đúng rồi! Vì 1 giờ = 60 phút nên 0,5 giờ = 0,5 × 60 = 30 phút.', en: 'Right! Since 1 hour = 60 minutes, 0.5 hours = 0.5 × 60 = 30 minutes.' } },
              { text: { vi: '1 giờ 50 phút', en: '1 hour 50 minutes' }, feedback: { vi: 'Con đang đổi theo hệ 100. Một giờ có bao nhiêu phút?', en: 'You are using 100. How many minutes are in one hour?' } },
              { text: { vi: '1 giờ 5 phút', en: '1 hour 5 minutes' }, feedback: { vi: 'Số 5 đứng sau dấu phẩy là 5 phần mười của một giờ, chưa phải 5 phút.', en: 'The 5 after the point means 5 tenths of an hour, not 5 minutes.' } },
              { text: { vi: '1 giờ 15 phút', en: '1 hour 15 minutes' }, feedback: { vi: 'Con lấy phần sau dấu phẩy nhân với 60 để kiểm lại.', en: 'Multiply the part after the point by 60 to check.' } }
            ],
            explain: { vi: 'Vì 1 giờ = 60 phút nên 1,5 giờ = 1 giờ + 0,5 × 60 phút = 1 giờ 30 phút.', en: 'Since 1 h = 60 min, 1.5 h = 1 h + 0.5 × 60 min = 1 h 30 min.' } } },
          { type: 'callout', kind: 'myth', text: {
            vi: '**“2,2 giờ = 2 giờ 20 phút.”** Sai. Mét và kilôgam đổi theo 10, 100, 1 000; giờ và phút đổi theo **60**. Phần 0,2 giờ là 0,2 × 60, tức 12 phút.',
            en: '**“2.2 hours = 2 hours 20 minutes.”** Wrong. Metres and kilograms go by 10, 100, 1 000; hours and minutes go by **60**. The 0.2 hour part is 0.2 × 60, that is 12 minutes.'
          } },
          { type: 'chain', title: { vi: 'Thao tác và cách đọc đồng hồ bấm giây', en: 'Using and reading a stopwatch' }, items: [
            { svg: bamGio75, alt: { vi: 'Vòng phút chia 15, kim vừa qua vạch 1. Vòng giây chia 60, kim ở 15. Tổng 75 giây.', en: 'Minute dial in 15 parts, hand just past 1. Seconds dial in 60 parts, hand at 15. Total 75 seconds.' },
              text: { vi: 'Trên đồng hồ bấm giây cơ, **vòng nhỏ đếm phút**, **vòng lớn đếm giây**. Ví dụ 1 phút 15 giây = 75 s.', en: 'On a mechanical stopwatch, the **small dial counts minutes** and the **large dial counts seconds** (e.g. 1 min 15 s = 75 s).' } },
            { svg: chuaVe0, alt: { vi: 'So sánh đồng hồ chưa về 0 (hiện 00:06,2) với đồng hồ đã bấm Reset về 00:00,0 trước khi bấm Start.', en: 'Comparing a stopwatch not reset (00:06.2) with one reset to 00:00.0 before pressing Start.' },
              text: { vi: 'Luôn bấm **Reset** đưa về vạch 0 trước khi bấm **Start**, rồi **Stop** đúng lúc và đặt mắt vuông góc khi đọc.', en: 'Always press **Reset** to zero before **Start**, press **Stop** on cue, and read the dial straight on.' } }
          ] },
          { type: 'check', question: { id: 'p6tm-c2', type: 'mcq',
            prompt: { vi: 'Hùng đang chạy thì Lan nhớ ra: lúc xuất phát đồng hồ chưa về 0, và Lan không nhớ khi ấy nó chỉ bao nhiêu. Nhóm nên làm gì?', en: 'While Hung is running, Lan realises the stopwatch was not at 0 at the start, and she cannot remember what it showed. What should the group do?' },
            options: [
              { text: { vi: 'Dừng lại, đưa về 0 rồi đo một lượt mới', en: 'Stop, set it to 0 and time a new run' }, correct: true, feedback: { vi: 'Đúng. Không biết số cũ thì không sửa kết quả được, nên phải đo lại từ 0.', en: 'Right. Without the old number the result cannot be repaired, so time it again from 0.' } },
              { text: { vi: 'Đo tiếp, lấy số cuối cùng làm kết quả', en: 'Go on and use the final number as it is' }, feedback: { vi: 'Số cuối gồm cả phần có sẵn lúc xuất phát. Phần ấy là bao nhiêu, con có biết không?', en: 'The final number includes what was there at the start. Do you know how much that was?' } },
              { text: { vi: 'Bấm về 0 ngay lúc Hùng đang chạy', en: 'Set it to 0 while Hung is still running' }, feedback: { vi: 'Vậy quãng Hùng đã chạy trước lúc bấm có được tính giờ không?', en: 'Then is the part Hung has already run timed at all?' } },
              { text: { vi: 'Trừ đi khoảng 5 giây cho gần đúng', en: 'Take off about 5 seconds as a guess' }, feedback: { vi: '5 giây ấy ở đâu ra? Hai bạn chạy có khi chỉ hơn nhau chưa tới 1 giây.', en: 'Where do those 5 seconds come from? Two runners may differ by less than 1 second.' } }
            ],
            explain: { vi: 'Biết số có sẵn thì trừ được. Không biết thì phải đưa về 0 và đo lại.', en: 'If you know the starting number you can subtract it. If not, reset and measure again.' } } }
        ]
      },

      summary: {
        figure: {
          svg: figMap,
          alt: { vi: 'Sơ đồ 4 ô tóm tắt bài Đo thời gian: đơn vị SI giây, chọn đồng hồ, 5 bước đo, đọc kim phút giây và cảnh báo 2,2 giờ ≠ 2 giờ 20 phút.', en: 'Four-box map of Measuring Time: SI unit second, choosing clocks, 5 steps, reading stopwatch hands, and warning 2.2 h ≠ 2 h 20 min.' },
          caption: { vi: 'Toàn bộ kiến thức Đo thời gian trong một sơ đồ.', en: 'All of Measuring Time in one map.' }
        },
        keyPoints: [
          { svg: kpUnit, alt: { vi: 'Đơn vị cơ bản SI đo thời gian là giây (s).', en: 'The SI base unit of time is the second (s).' },
            text: { vi: 'Đơn vị cơ bản đo thời gian (SI) là giây (s).', en: 'The SI base unit of time is the second (s).' } },
          { svg: haiPhanMuoi, alt: { vi: 'Thanh 60 phút tô 2 trong 10 phần: 12 phút.', en: 'A 60-minute bar with 2 of 10 parts shaded: 12 minutes.' },
            text: { vi: 'Đổi giờ theo 60: 2,2 giờ = 2 giờ 12 phút.', en: 'Time goes by 60: 2.2 h = 2 h 12 min.' } },
          { svg: kpTool, alt: { vi: 'Ước lượng trước để chọn đồng hồ phù hợp.', en: 'Estimate first to pick the right clock.' },
            text: { vi: 'Ước lượng thời gian trước để chọn đồng hồ đúng GHĐ và ĐCNN.', en: 'Estimate first to pick a clock with the right range and division.' } },
          { svg: chuaVe0, alt: { vi: 'Đồng hồ còn 00:06,2 là chưa về 0; 00:00,0 là đã về 0.', en: 'A stopwatch at 00:06.2 is not at 0; at 00:00.0 it is.' },
            text: { vi: 'Hiệu chỉnh về 0 (Reset), bấm Start/Stop đúng lúc, nhìn vuông góc.', en: 'Reset to 0, press Start/Stop on cue, and read straight on.' } },
          { svg: kpTrap, alt: { vi: 'Hai lỗi: viết 2,2 giờ = 2 giờ 20 phút và đo khi chưa về 0.', en: 'Two mistakes: writing 2.2 h = 2 h 20 min and timing when not at 0.' },
            text: { vi: 'Không đổi giờ theo hệ 100 và không đo khi chưa Reset về 0.', en: 'Do not convert hours by 100 or time without resetting to 0.' } }
        ],
        links: [
          { lesson: 'p6-measuring', note: { vi: 'Cũng giống thước, cân và nhiệt kế ở bài đo chiều dài, khối lượng, nhiệt độ, đồng hồ đều có GHĐ, ĐCNN và cần hiệu chỉnh về 0, nhìn vuông góc.', en: 'Just like rulers, scales, and thermometers in the lesson on length, mass and temperature, clocks have a range, smallest division, zeroing, and straight-on reading.' } }
        ]
      },

      practice: {
        questions: [
          { id: 'p6tm-p1', type: 'numeric', kind: 'compute',
            prompt: { vi: 'Đổi 2 phút 25 giây ra đơn vị giây (s).', en: 'Convert 2 minutes 25 seconds into seconds (s).' },
            answer: 145, tolerance: 0, unit: { vi: 's', en: 's' },
            commonErrors: [
              { value: 225, feedback: { vi: 'Một phút có bao nhiêu giây? Con đang lấy 100.', en: 'How many seconds are in a minute? You used 100.' } },
              { value: 85, feedback: { vi: '85 s là 1 phút 25 giây. Đề cho mấy phút?', en: '85 s is 1 minute 25 seconds. How many minutes does the question give?' } }
            ],
            wrongFeedback: { vi: 'Đổi riêng phần phút ra giây trước, rồi mới ghép với phần giây.', en: 'Change the minutes into seconds first, then join them with the seconds.' },
            explain: { vi: '2 phút 25 giây = 2 × 60 + 25 = 145 s.', en: '2 min 25 s = 2 × 60 + 25 = 145 s.' } },

          { id: 'p6tm-p2', type: 'mcq', kind: 'find-error',
            prompt: { vi: 'Minh bấm giờ chạy 60 m cho bạn nhưng quên bấm Reset; đồng hồ đang ở 00:04,5 nên khi bạn về đích đồng hồ hiện 00:14,2. Kết quả 14,2 s bị sai thế nào?', en: 'Minh forgot to reset a stopwatch showing 00:04.5 before timing a 60 m sprint, so it stopped at 00:14.2. How is 14.2 s wrong?' },
            options: [
              { text: { vi: 'Lớn hơn thật 4,5 s (đúng là 9,7 s)', en: 'Too high by 4.5 s (true time 9.7 s)' }, correct: true, feedback: { vi: 'Chuẩn! Lấy 14,2 − 4,5 = 9,7 s mới là thời gian chạy thật của bạn.', en: 'Right! Subtracting 14.2 − 4.5 gives the true sprint time of 9.7 s.' } },
              { text: { vi: 'Nhỏ hơn thật 4,5 s (đúng là 18,7 s)', en: 'Too low by 4.5 s (true time 18.7 s)' }, feedback: { vi: 'Lúc xuất phát đồng hồ đã ở 4,5 s. Số cuối gồm những phần nào?', en: 'The clock was already at 4.5 s at the start. What is the final number made of?' } },
              { text: { vi: 'Không sai vì đồng hồ vẫn chạy đều', en: 'Not wrong since the clock ran evenly' }, feedback: { vi: 'Đồng hồ chạy đều, nhưng nó bắt đầu từ số nào?', en: 'It ran evenly, but from which number did it start?' } },
              { text: { vi: 'Chỉ sai nếu đó là đồng hồ bấm cơ', en: 'Only wrong on a mechanical stopwatch' }, feedback: { vi: 'Đồng hồ bấm giây điện tử hay cơ đều phải hiệu chỉnh về 0 trước khi đo.', en: 'Both digital and mechanical stopwatches must be zeroed before timing.' } }
            ],
            explain: { vi: 'Chưa Reset về 0 làm kết quả dư 4,5 s; thời gian thật là 14,2 − 4,5 = 9,7 s.', en: 'Not resetting added 4.5 s; true time is 14.2 − 4.5 = 9.7 s.' } },

          { id: 'p6tm-p3', type: 'numeric', kind: 'connect',
            figure: {
              svg: picConnect,
              alt: { vi: 'Mặt đồng hồ bấm giây cơ GHĐ 60 s, ĐCNN 1 s, kim đỏ ở giữa số 20 và số 25.', en: 'Mechanical stopwatch face with max 60 s and division 1 s, red hand between 20 and 25.' }
            },
            prompt: { vi: 'Giống như đọc cân đồng hồ ở bài Đo khối lượng, đồng hồ bấm giây cơ trên có GHĐ 60 s và ĐCNN 1 s. Kim đỏ đang chỉ bao nhiêu giây?', en: 'Just like reading a dial scale in Measuring, this stopwatch has max 60 s and division 1 s. How many seconds does the red hand show?' },
            answer: 24, tolerance: 0, unit: { vi: 's', en: 's' },
            commonErrors: [
              { value: 25, feedback: { vi: 'Con nhìn kĩ: kim đã tới vạch dài 25 chưa?', en: 'Look closely: has the hand reached the long mark at 25?' } },
              { value: 20, feedback: { vi: 'Kim đã qua vạch 20. Còn thêm mấy vạch nhỏ nữa?', en: 'The hand is past 20. How many more small marks?' } }
            ],
            wrongFeedback: { vi: 'Tìm vạch dài ngay trước kim, rồi đếm thêm từng vạch nhỏ, mỗi vạch 1 s.', en: 'Find the long mark just before the hand, then count on small marks, 1 s each.' },
            explain: { vi: 'Từ vạch 15 đi thêm 9 vạch ĐCNN 1 s (hoặc lùi 6 vạch từ 30) được 24 s.', en: '9 marks of 1 s past 15 (or 6 marks before 30) gives 24 s.' } },

          { id: 'p6tm-p4', type: 'order', kind: 'explain',
            prompt: { vi: 'Nhóm con cần đo thời gian một viên bi lăn từ đầu đến cuối máng nghiêng dài 1 m trong phòng thí nghiệm. Xếp 5 việc cần làm theo đúng thứ tự.', en: 'Your group wants to time a marble rolling down a 1 m ramp in the lab. Put the 5 steps in the right order.' },
            items: [
              { text: { vi: 'Ước lượng viên bi lăn hết máng mất vài giây', en: 'Estimate the marble takes a few seconds' } },
              { text: { vi: 'Chọn đồng hồ bấm giây có ĐCNN 0,1 s', en: 'Pick a stopwatch with a 0.1 s division' } },
              { text: { vi: 'Bấm Reset đưa đồng hồ về đúng 0,0 s', en: 'Press Reset to zero the stopwatch at 0.0 s' } },
              { text: { vi: 'Bấm Start khi thả bi và Stop khi chạm đáy', en: 'Press Start on release and Stop at the end' } },
              { text: { vi: 'Nhìn vuông góc mặt đồng hồ, đọc và ghi kết quả', en: 'Read straight on and record the result' } }
            ],
            wrongFeedback: { vi: 'Con nghĩ: việc nào phải xong trước khi viên bi được thả, việc nào chỉ làm được sau khi bi dừng?', en: 'Think: which steps must be done before the marble is released, and which only after it stops?' },
            explain: { vi: 'Trình tự chuẩn cho thí nghiệm: ước lượng, chọn đồng hồ bấm giây, đưa về 0, bấm đo lúc thả và dừng, rồi đọc và ghi.', en: 'The 5 steps: estimate, choose the stopwatch, reset to 0, time the roll, then read and record.' } },

          { id: 'p6tm-p5', type: 'classify', kind: 'explain',
            prompt: { vi: 'Xếp mỗi công việc vào loại đồng hồ đo phù hợp nhất.', en: 'Sort each task into the most suitable clock.' },
            buckets: [
              { id: 'stopwatch', label: { vi: 'Đồng hồ bấm giây', en: 'Stopwatch' } },
              { id: 'clock', label: { vi: 'Đồng hồ treo tường / đeo tay', en: 'Wall clock / wristwatch' } }
            ],
            items: [
              { text: { vi: 'Đo thời gian một bạn bơi hết 25 m', en: 'Timing a 25 m swim' }, bucket: 'stopwatch', feedback: { vi: 'Các bạn bơi có thể hơn nhau vài phần mười giây.', en: 'Swimmers may differ by tenths of a second.' } },
              { text: { vi: 'Đo xem xe đồ chơi chạy hết 2 m mất bao lâu', en: 'Finding how long a toy car takes to go 2 m' }, bucket: 'stopwatch', feedback: { vi: 'Chỉ vài giây, cần bấm đúng lúc bắt đầu và kết thúc.', en: 'Only a few seconds: you must catch the start and the end.' } },
              { text: { vi: 'Đo xem con quay quay được bao lâu', en: 'Finding how long a spinning top keeps spinning' }, bucket: 'stopwatch', feedback: { vi: 'Cần đo một khoảng ngắn từ lúc thả tới lúc đổ.', en: 'It is a short interval, from letting go to falling over.' } },
              { text: { vi: 'Ghi lại lúc mấy giờ thì trời tối hẳn', en: 'Noting at what time it gets fully dark' }, bucket: 'clock', feedback: { vi: 'Cần biết một thời điểm trong ngày, không phải một khoảng ngắn.', en: 'You need a time of day, not a short interval.' } },
              { text: { vi: 'Canh giờ xe buýt tuyến 08 xuất bến buổi sáng', en: 'Checking morning bus departure time' }, bucket: 'clock', feedback: { vi: 'Xe chạy theo giờ trong ngày. Con cần biết bây giờ là mấy giờ.', en: 'Buses run by the time of day. You need to know what time it is now.' } }
            ],
            explain: { vi: 'Đồng hồ bấm giây đo khoảng thời gian ngắn cần độ chính xác cao; đồng hồ treo tường/đeo tay theo dõi giờ giấc trong ngày.', en: 'Stopwatches time short intervals accurately; wall clocks and wristwatches track time of day.' } },

          { id: 'p6tm-p6', type: 'mcq', kind: 'what-if',
            prompt: { vi: 'Một bạn đọc nhầm đồng hồ bấm giây cơ: lấy số ở kim nhỏ (2) làm giây và số ở kim lớn (35) làm phút rồi ghi 35 phút 2 giây. Thời gian đúng là bao nhiêu giây?', en: 'A pupil swaps the hands on a mechanical stopwatch: small hand at 2, large hand at 35, writing 35 min 2 s. What is the true time in seconds?' },
            options: [
              { text: { vi: '155 s', en: '155 s' }, correct: true, feedback: { vi: 'Chuẩn! Kim nhỏ là phút (2 min = 120 s), kim lớn là giây (35 s), tổng là 120 + 35 = 155 s.', en: 'Exact! Small hand is minutes (2 min = 120 s), large hand is seconds (35 s), total 155 s.' } },
              { text: { vi: '2 102 s', en: '2 102 s' }, feedback: { vi: '2 102 s là đổi từ 35 phút 2 giây bị đọc ngược kim.', en: '2 102 s converts the swapped reading 35 min 2 s.' } },
              { text: { vi: '37 s', en: '37 s' }, feedback: { vi: 'Con đã cộng 2 + 35 mà quên đổi 2 phút thành 120 giây.', en: 'You added 2 + 35 without converting 2 minutes to 120 seconds.' } },
              { text: { vi: '235 s', en: '235 s' }, feedback: { vi: 'Con lấy mỗi phút là 100 giây. Một phút có bao nhiêu giây?', en: 'You took 100 seconds for each minute. How many seconds are in a minute?' } }
            ],
            explain: { vi: 'Kim nhỏ chỉ 2 phút = 120 s, kim lớn chỉ 35 s, nên tổng là 155 s.', en: 'Small hand = 2 min = 120 s, large hand = 35 s, giving 155 s.' } }
        ]
      },

      apply: {
        intro: {
          vi: 'Từ sân tập thể dục đến căn bếp gia đình, chọn đúng đồng hồ và đọc đúng vạch chia giúp con đo thời gian thật chính xác.',
          en: 'From the PE track to the kitchen, picking the right clock and reading the marks cleanly keeps your timings accurate.'
        },
        figure: {
          svg: figApply,
          alt: { vi: 'Mặt đồng hồ bấm giây cơ đo lượt chạy 60 m giờ thể dục, kim đỏ ở giữa số 10 và số 15.', en: 'Mechanical stopwatch dial from a 60 m PE sprint, red hand between 10 and 15.' }
        },
        questions: [
          { id: 'p6tm-a1', type: 'numeric', kind: 'real-world',
            prompt: { vi: 'Quan sát đồng hồ bấm giây ở hình trên (đã Reset về 0 trước khi xuất phát). Bạn Lan chạy hết 60 m trong bao nhiêu giây?', en: 'Look at the stopwatch above (reset to 0 before the start). How many seconds did Lan take to run 60 m?' },
            answer: 12, tolerance: 0, unit: { vi: 's', en: 's' },
            commonErrors: [
              { value: 10, feedback: { vi: 'Kim đã qua vạch 10. Con đếm thêm các vạch nhỏ.', en: 'The hand is past 10. Count on the small marks.' } },
              { value: 15, feedback: { vi: 'Kim chưa tới số 15. Con đếm lại từ vạch dài ngay trước kim.', en: 'The hand has not reached 15. Count again from the long mark just before it.' } }
            ],
            wrongFeedback: { vi: 'Tìm vạch dài ngay trước kim rồi đếm thêm từng vạch 1 s.', en: 'Find the long mark just before the hand, then count on in 1 s steps.' },
            explain: { vi: 'Kim giây vượt qua vạch 10 thêm 2 vạch (mỗi vạch 1 s), nên kết quả là 12 s.', en: 'The second hand is 2 marks past 10 (1 s per mark), so the time is 12 s.' } },

          { id: 'p6tm-a2', type: 'mcq', kind: 'real-world',
            prompt: { vi: 'Bố cần luộc bắp thêm đúng 6 phút 30 giây nữa cho chín đều. Nếu cài bộ đếm ngược tính bằng giây trên đồng hồ bếp, cần nhập bao nhiêu giây?', en: 'Dad needs to boil corn for 6 minutes 30 seconds more. If the kitchen timer counts down in seconds, how many seconds should he enter?' },
            options: [
              { text: { vi: '390 s', en: '390 s' }, correct: true, feedback: { vi: 'Chính xác! 6 × 60 + 30 = 360 + 30 = 390 s.', en: 'Exact! 6 × 60 + 30 = 360 + 30 = 390 s.' } },
              { text: { vi: '630 s', en: '630 s' }, feedback: { vi: 'Con đang lấy mỗi phút là 100 giây. Một phút có bao nhiêu giây?', en: 'You took 100 seconds for each minute. How many seconds are in a minute?' } },
              { text: { vi: '360 s', en: '360 s' }, feedback: { vi: '360 s mới là phần phút. Đề còn cho phần nào nữa?', en: '360 s is only the minutes. What else does the question give?' } },
              { text: { vi: '420 s', en: '420 s' }, feedback: { vi: '420 s là tròn 7 phút. Đề có cho đủ 7 phút không?', en: '420 s is exactly 7 minutes. Does the question give a full 7 minutes?' } }
            ],
            explain: { vi: '6 phút 30 giây = 6 × 60 + 30 = 390 s.', en: '6 min 30 s = 6 × 60 + 30 = 390 s.' } },

          { id: 'p6tm-a3', type: 'mcq', kind: 'real-world',
            prompt: { vi: 'Xe khách từ Cần Thơ đi TP. Hồ Chí Minh xuất bến lúc 7 giờ sáng, giả sử chạy hết 3,25 giờ. Khách muốn đón xe buýt lúc 10 giờ 20. Xe chạy bao lâu, có kịp không?', en: 'A coach leaves Can Tho for Ho Chi Minh City at 7 a.m. and takes 3.25 hours (assumed). A passenger wants a bus at 10:20. How long is the ride, and is it in time?' },
            options: [
              { text: { vi: '3 giờ 15 phút, kịp vì tới lúc 10 giờ 15', en: '3 h 15 min, on time as it arrives at 10:15' }, correct: true, feedback: { vi: 'Đúng. 0,25 × 60 = 15 phút. 7 giờ 00 thêm 3 giờ 15 phút là 10 giờ 15, còn 5 phút.', en: 'Right. 0.25 × 60 = 15 minutes. 7:00 plus 3 h 15 min is 10:15, with 5 minutes to spare.' } },
              { text: { vi: '3 giờ 25 phút, lỡ vì tới lúc 10 giờ 25', en: '3 h 25 min, too late as it arrives at 10:25' }, feedback: { vi: 'Con đang coi một giờ là 100 phút. Một phần tư của 60 phút là bao nhiêu?', en: 'You are treating an hour as 100 minutes. What is a quarter of 60 minutes?' } },
              { text: { vi: '3 giờ 4 phút, kịp vì tới lúc 10 giờ 04', en: '3 h 4 min, on time as it arrives at 10:04' }, feedback: { vi: '0,25 đúng là 1/4. Nhưng 1/4 giờ là mấy phút, có phải 4 phút không?', en: '0.25 is indeed 1/4. But how many minutes is 1/4 of an hour: is it 4?' } },
              { text: { vi: '3 giờ 45 phút, lỡ vì tới lúc 10 giờ 45', en: '3 h 45 min, too late as it arrives at 10:45' }, feedback: { vi: '45 phút là ba phần tư giờ. 0,25 giờ là mấy phần tư?', en: '45 minutes is three quarters of an hour. How many quarters is 0.25 h?' } }
            ],
            explain: { vi: '0,25 giờ = 0,25 × 60 = 15 phút, nên 3,25 giờ = 3 giờ 15 phút; xuất bến 7 giờ 00 thì tới lúc 10 giờ 15, kịp chuyến 10 giờ 20.', en: '0.25 h = 15 min, so 3.25 h = 3 h 15 min; leaving at 7:00 arrives at 10:15, in time for 10:20.' } }
        ],
        mission: {
          vi: 'Con đoán xem mình đánh răng mất bao lâu, ghi lại. Nhờ bố mẹ bấm giờ một lần đánh răng thật. Con đoán lệch bao nhiêu giây?',
          en: 'Guess how long you take to brush your teeth and write it down. Ask a parent to time you once. How many seconds off was your guess?'
        }
      },

      review: {
        cards: [
          { id: 'p6tm-r1', front: { vi: 'Đơn vị cơ bản đo thời gian trong hệ SI là gì? Kí hiệu?', en: 'What is the SI base unit of time and its symbol?' },
            back: { vi: 'Giây, kí hiệu là s.', en: 'Second, symbol s.' } },
          { id: 'p6tm-r2', front: { vi: 'Đổi 1 phút và 1 giờ ra giây.', en: 'Convert 1 minute and 1 hour to seconds.' },
            back: { vi: '1 phút = 60 s; 1 giờ = 60 phút = 3 600 s.', en: '1 min = 60 s; 1 h = 60 min = 3 600 s.' } },
          { id: 'p6tm-r3', front: { vi: '2,2 giờ bằng bao nhiêu giờ, phút? Vì sao?', en: 'What is 2.2 hours in hours and minutes, and why?' },
            back: { vi: '2 giờ 12 phút, vì 0,2 × 60 là 12 phút (không phải 20 phút).', en: '2 hours 12 minutes, because 0.2 × 60 is 12 minutes (not 20).' } },
          { id: 'p6tm-r4', front: { vi: 'Vì sao cần ước lượng thời gian trước khi đo?', en: 'Why estimate the time before measuring?' },
            back: { vi: 'Để chọn đúng loại đồng hồ có GHĐ và ĐCNN phù hợp.', en: 'To pick a clock with a suitable range and smallest division.' } },
          { id: 'p6tm-r5', front: { vi: 'Nêu 5 bước đo thời gian bằng đồng hồ bấm giây.', en: 'Name the 5 steps for timing with a stopwatch.' },
            back: { vi: 'Ước lượng → Chọn đồng hồ → Reset về 0 → Bấm Start/Stop → Đọc vuông góc và ghi.', en: 'Estimate → Choose clock → Reset to 0 → Start/Stop → Read straight on and record.' } },
          { id: 'p6tm-r6', front: { vi: 'Trên đồng hồ bấm giây cơ, kim nhỏ và kim lớn chỉ gì?', en: 'On a mechanical stopwatch, what do the small and large hands show?' },
            back: { vi: 'Kim nhỏ chỉ phút, kim lớn chỉ giây.', en: 'The small hand shows minutes; the large hand shows seconds.' } }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
