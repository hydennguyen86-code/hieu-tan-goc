/* p6-time - Đo thời gian (KHTN 6 KNTT, Chương I, Bài 7).
 * Original text, problems and figures; textbook (SGK KHTN 6 KNTT, tr. 22-23) used only for scope, order and terminology.
 */
(function (root) {
  'use strict';
  var KL = root.KL, T = KL.svg.t, card = KL.svg.card;
  var INK = '#1e293b', MUTED = '#64748b', RED = '#dc2626', GREEN = '#15803d', BLUE = '#1d4ed8', ORANGE = '#c2410c', PURPLE = '#6d28d9';
  var FILL = { blue: '#dbeafe', orange: '#ffedd5', green: '#dcfce7', purple: '#ede9fe', yellow: '#fef3c7', grey: '#f1f5f9', red: '#fee2e2' };

  function r1(v) { return Math.round(v * 10) / 10; }
  function F(x, y, text, color, size, anchor) {
    return '<text x="' + r1(x) + '" y="' + r1(y) + '" text-anchor="' + (anchor || 'middle') + '" font-size="' + (size || 20) + '" font-weight="800" fill="' + (color || INK) +
      '" stroke="#fff" stroke-width="4" paint-order="stroke" stroke-linejoin="round">' + text + '</text>';
  }
  function B(x, y, vi, en, size, color) { return T(x, y, vi, en, { size: size || 18, weight: 800, fill: color || INK }); }
  function seg(x1, y1, x2, y2, color, w, dash) {
    return '<line x1="' + r1(x1) + '" y1="' + r1(y1) + '" x2="' + r1(x2) + '" y2="' + r1(y2) + '" stroke="' + color + '" stroke-width="' + (w || 2) + '"' +
      (dash ? ' stroke-dasharray="' + dash + '"' : '') + ' stroke-linecap="round"/>';
  }
  function cross(x, y) { return '<path d="M' + x + ',' + y + ' l16,16 M' + (x + 16) + ',' + y + ' l-16,16" stroke="' + RED + '" stroke-width="4" stroke-linecap="round"/>'; }

  /** Mechanical stopwatch face (0..60 s, 60 ticks, optional minute sub-dial 0..15 min). All coordinates computed from angle. */
  function stopwatchSvg(cx, cy, R, sec, minVal) {
    var s = '<rect x="' + r1(cx - 10) + '" y="' + r1(cy - R - 16) + '" width="20" height="14" rx="4" fill="#64748b"/>' +
      '<circle cx="' + cx + '" cy="' + cy + '" r="' + R + '" fill="#fff" stroke="#334155" stroke-width="3.5"/>';
    for (var i = 0; i < 60; i++) {
      var a = (i / 60) * 2 * Math.PI;
      var major = (i % 5 === 0);
      var rOuter = R - 4, rInner = major ? R - 15 : R - 9;
      s += '<line class="tick" data-v="' + i + '" x1="' + r1(cx + rOuter * Math.sin(a)) + '" y1="' + r1(cy - rOuter * Math.cos(a)) +
        '" x2="' + r1(cx + rInner * Math.sin(a)) + '" y2="' + r1(cy - rInner * Math.cos(a)) +
        '" stroke="' + (major ? INK : MUTED) + '" stroke-width="' + (major ? 2.4 : 1.2) + '"/>';
    }
    var nums = [0, 15, 30, 45];
    for (var k = 0; k < nums.length; k++) {
      var v = nums[k], an = (v / 60) * 2 * Math.PI, rNum = R - 28;
      s += F(cx + rNum * Math.sin(an), cy - rNum * Math.cos(an) + 7, String(v === 0 ? 60 : v), INK, 18);
    }
    if (minVal != null) {
      var mcx = cx, mcy = cy - R * 0.34, mR = R * 0.25;
      s += '<circle cx="' + r1(mcx) + '" cy="' + r1(mcy) + '" r="' + r1(mR) + '" fill="#f8fafc" stroke="#64748b" stroke-width="1.8"/>';
      var ma = (minVal / 15) * 2 * Math.PI;
      s += '<line class="hand-min" data-v="' + minVal + '" x1="' + r1(mcx) + '" y1="' + r1(mcy) +
        '" x2="' + r1(mcx + (mR - 4) * Math.sin(ma)) + '" y2="' + r1(mcy - (mR - 4) * Math.cos(ma)) +
        '" stroke="' + BLUE + '" stroke-width="3" stroke-linecap="round"/>';
      s += '<circle cx="' + r1(mcx) + '" cy="' + r1(mcy) + '" r="3" fill="' + BLUE + '"/>';
    }
    var sa = (sec / 60) * 2 * Math.PI;
    var tipX = cx + (R - 14) * Math.sin(sa), tipY = cy - (R - 14) * Math.cos(sa);
    var tailX = cx - 12 * Math.sin(sa), tailY = cy + 12 * Math.cos(sa);
    s += '<line class="hand-sec" data-v="' + sec + '" x1="' + r1(tailX) + '" y1="' + r1(tailY) +
      '" x2="' + r1(tipX) + '" y2="' + r1(tipY) + '" stroke="' + RED + '" stroke-width="3.2" stroke-linecap="round"/>' +
      '<circle cx="' + cx + '" cy="' + cy + '" r="4.5" fill="' + INK + '"/>';
    return s;
  }

  /* Hook figure: 60 m sprint — wall clock vs stopwatch */
  var figHook = card(
    '<rect x="12" y="12" width="376" height="100" rx="14" fill="' + FILL.orange + '" stroke="' + ORANGE + '" stroke-width="2.5"/>' +
    '<circle cx="72" cy="62" r="36" fill="#fff" stroke="' + ORANGE + '" stroke-width="3"/>' +
    seg(72, 62, 72, 36, INK, 3.2) + seg(72, 62, 92, 62, INK, 4) + '<circle cx="72" cy="62" r="3.5" fill="' + INK + '"/>' +
    B(248, 56, 'Đồng hồ treo tường', 'Wall clock', 18, ORANGE) +
    '<rect x="12" y="122" width="376" height="100" rx="14" fill="' + FILL.green + '" stroke="' + GREEN + '" stroke-width="2.5"/>' +
    '<rect x="24" y="146" width="98" height="52" rx="10" fill="#fff" stroke="' + GREEN + '" stroke-width="3"/>' +
    F(73, 179, '00:09,8', GREEN, 20) +
    B(248, 166, 'Đồng hồ bấm giây', 'Stopwatch', 18, GREEN), 234);

  /* Why chain 1.1: Units of time (SI = second, base-60 conversion) */
  var picUnits = card(
    '<rect x="18" y="16" width="364" height="58" rx="12" fill="' + FILL.blue + '" stroke="' + BLUE + '" stroke-width="2.2"/>' +
    B(200, 40, 'Đơn vị cơ bản (SI): giây (s)', 'SI base unit: second (s)', 18, BLUE) +
    F(200, 106, '1 min = 60 s   ·   1 h = 60 min', INK, 20) +
    F(200, 138, '1 h = 3 600 s', PURPLE, 20) +
    '<rect x="18" y="156" width="364" height="62" rx="12" fill="' + FILL.green + '" stroke="' + GREEN + '" stroke-width="2.2"/>' +
    B(200, 180, '1,5 h = 1 h 30 min (không phải 50)', '1.5 h = 1 h 30 min (not 50)', 18, GREEN), 236);

  /* Why chain 1.2: Choosing the right clock */
  var picToolsTable = card(
    '<rect x="14" y="14" width="372" height="204" rx="12" fill="#fff" stroke="#cbd5e1" stroke-width="2"/>' +
    seg(14, 78, 386, 78, '#cbd5e1', 1.8) + seg(14, 148, 386, 148, '#cbd5e1', 1.8) + seg(192, 14, 192, 218, '#cbd5e1', 2) +
    B(103, 40, 'Chạy 60 m', '60 m sprint', 18, INK) + B(289, 40, 'Bấm giây (0,1 s)', 'Stopwatch (0.1 s)', 18, GREEN) +
    B(103, 106, 'Luộc trứng', 'Boiling eggs', 18, INK) + B(289, 106, 'Đồng hồ điện tử', 'Digital timer', 18, BLUE) +
    B(103, 174, 'Xem giờ học', 'Class schedule', 18, INK) + B(289, 174, 'Đồng hồ treo tường', 'Wall clock', 18, PURPLE), 234);

  /* Why chain 2.1: Mechanical stopwatch reading (1 min 15 s = 75 s) */
  var picStopwatchDial = card(
    stopwatchSvg(124, 122, 86, 15, 1) +
    B(302, 56, 'Kim nhỏ: 1 phút', 'Small hand: 1 min', 18, BLUE) +
    B(302, 118, 'Kim lớn: 15 giây', 'Big hand: 15 s', 18, RED) +
    F(302, 184, '1 min 15 s = 75 s', GREEN, 20), 232);

  /* Why chain 2.2: Reset to 0 before pressing Start */
  var picStepsReset = card(
    '<rect x="16" y="18" width="176" height="190" rx="14" fill="' + FILL.red + '" stroke="' + RED + '" stroke-width="2.5"/>' +
    '<rect x="38" y="42" width="132" height="54" rx="10" fill="#fff" stroke="' + RED + '" stroke-width="2.2"/>' +
    F(104, 77, '00:05,0', RED, 22) + cross(96, 106) +
    B(104, 154, 'Chưa đưa về 0', 'Not reset to 0', 18, RED) +
    '<rect x="208" y="18" width="176" height="190" rx="14" fill="' + FILL.green + '" stroke="' + GREEN + '" stroke-width="2.5"/>' +
    '<rect x="230" y="42" width="132" height="54" rx="10" fill="#fff" stroke="' + GREEN + '" stroke-width="2.2"/>' +
    F(296, 77, '00:00,0', GREEN, 22) +
    F(296, 126, 'Reset → Start', GREEN, 18) +
    B(296, 154, 'Đã hiệu chỉnh 0', 'Zeroed properly', 18, GREEN), 232);

  /* Connect figure to p6-measuring: stopwatch GHĐ 60 s, ĐCNN 1 s, reading 24 s */
  var picConnectGhd = card(
    stopwatchSvg(124, 122, 86, 24, null) +
    B(304, 54, 'GHĐ = 60 s', 'Max = 60 s', 19, BLUE) +
    B(304, 116, 'ĐCNN = 1 s', 'Division = 1 s', 19, PURPLE) +
    B(304, 178, 'Kim chỉ: ? s', 'Hand reads: ? s', 19, RED), 232);

  /* Apply figure: 60 m PE sprint stopwatch reading 12 s */
  var figApply = card(
    stopwatchSvg(124, 122, 86, 12, null) +
    B(302, 58, 'Chạy 60 m thể dục', 'PE 60 m sprint', 19, INK) +
    B(302, 120, 'Đã bấm Reset về 0', 'Reset to 0 first', 18, GREEN) +
    B(302, 178, 'Đọc số chỉ kim đỏ', 'Read the red hand', 18, RED), 232);

  /* Summary concept map (480 x 636) */
  var figMap = (function () {
    var s = '<svg viewBox="0 0 480 636" xmlns="http://www.w3.org/2000/svg"><rect width="480" height="636" fill="#f8fafc"/>';
    function cell(x, y, stroke) { return '<rect x="' + x + '" y="' + y + '" width="225" height="218" rx="18" fill="#fff" stroke="' + stroke + '" stroke-width="3"/>'; }
    s += '<rect x="50" y="10" width="380" height="76" rx="18" fill="#dbeafe" stroke="' + BLUE + '" stroke-width="4"/>' +
      T(240, 42, 'ĐO THỜI GIAN', 'MEASURING TIME', { size: 22, weight: 800, fill: '#1e3a8a' });
    s += cell(10, 100, BLUE) + F(122, 148, 'SI: s (giây)', BLUE, 22) +
      F(122, 194, '1 h = 60 min', INK, 19) +
      B(122, 248, '1 min = 60 s', '1 min = 60 s', 18, INK);
    s += cell(245, 100, GREEN) + B(357, 146, 'Chọn đồng hồ', 'Pick the clock', 19, GREEN) +
      B(357, 204, 'Bấm giây: thể thao', 'Stopwatch: sports', 18, INK) +
      B(357, 260, 'Treo tường: giờ ngày', 'Wall: time of day', 18, MUTED);
    s += cell(10, 334, PURPLE) + B(122, 378, '5 bước đo chuẩn', '5 measuring steps', 19, PURPLE) +
      B(122, 434, 'Ước lượng → Chọn', 'Estimate → Choose', 18, INK) +
      B(122, 490, 'Reset 0 → Đo → Ghi', 'Reset 0 → Time → Note', 18, INK);
    s += cell(245, 334, ORANGE) + B(357, 378, 'Đồng hồ bấm giây', 'Stopwatch dial', 19, ORANGE) +
      B(357, 434, 'Kim nhỏ: phút', 'Small hand: min', 18, BLUE) +
      B(357, 490, 'Kim lớn: giây', 'Big hand: seconds', 18, RED);
    s += '<rect x="34" y="568" width="412" height="54" rx="14" fill="#fef2f2" stroke="' + RED + '" stroke-width="3"/>' +
      cross(52, 587) + F(256, 603, '1,5 h = 1 h 30 min ≠ 1 h 50 min', RED, 20);
    return s + '</svg>';
  })();

  /* Key point cards */
  var kpUnit = card(F(200, 74, 'SI: giây (s)', BLUE, 26) + F(200, 126, '1 min = 60 s, 1 h = 3 600 s', INK, 19) +
    B(200, 174, 'Đơn vị cơ bản đo thời gian', 'Base unit of time', 18, MUTED), 226);
  var kpConvert = card(F(200, 74, '1,5 h = 1 h 30 min', GREEN, 24) + F(200, 126, '0,5 × 60 = 30 min', INK, 21) +
    B(200, 174, 'Hệ 60, không phải hệ 100', 'Base-60, not base-100', 18, MUTED), 226);
  var kpTool = card(B(200, 56, 'Ước lượng trước khi đo', 'Estimate first', 20, PURPLE) +
    B(200, 118, 'Chọn đồng hồ đúng GHĐ, ĐCNN', 'Pick right max & division', 18, INK) +
    B(200, 174, 'Bấm giây cho thí nghiệm, chạy', 'Stopwatch for labs & sprints', 18, GREEN), 226);
  var kpSteps = card(F(200, 72, 'Reset → Start → Stop', GREEN, 23) +
    B(200, 126, 'Hiệu chỉnh về vạch 0 trước', 'Zero the clock first', 18, INK) +
    B(200, 176, 'Đặt mắt vuông góc mặt đồng hồ', 'View dial straight on', 18, MUTED), 226);
  var kpTrap = card(F(168, 72, '1,5 h = 1 h 50 min', RED, 21) + cross(314, 54) +
    B(168, 148, 'Đo khi chưa Reset 0', 'Timing without Reset', 18, RED) + cross(314, 142), 218);

  KL.registerLesson({
    id: 'p6-time',
    version: 1,
    minutes: 25,
    summary: {
      vi: 'Vì sao 1,5 giờ là 1 giờ 30 phút chứ không phải 50 phút, và làm sao bấm giờ chạy 60 m cho thật chính xác?',
      en: 'Why is 1.5 hours equal to 1 hour 30 minutes rather than 50, and how do we time a 60 m sprint accurately?'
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
          vi: 'Phải dùng **đồng hồ bấm giây**! Hai bạn chạy 60 m chỉ chênh nhau vài phần mười giây. Đồng hồ treo tường không có vạch phần mười giây nên không thể phân biệt được.',
          en: 'A **stopwatch**! Two sprinters over 60 m may differ by tenths of a second. A wall clock cannot resolve tenths of a second.'
        }
      },

      explore: {
        intro: {
          vi: 'Thử bấm giờ cho vận động viên trên đường chạy dưới đây: bấm Đưa về 0, chọn quãng đường, bấm Bắt đầu và Dừng đúng lúc chạm vạch đỏ, rồi so sai lệch phản xạ tay.',
          en: 'Time the runner on the track below: reset to 0, pick a distance, press Start and Stop right at the red finish line, and compare your reaction-time error.'
        },
        widget: 'p6-time/sprint-timer',
        tasks: [
          { id: 'run-once', auto: true, text: { vi: 'Bấm Bắt đầu rồi bấm Dừng (hoặc Chạy thử nhanh) để hoàn thành một lượt bấm giờ.', en: 'Press Start then Stop (or Quick demo) to complete one timed run.' } },
          { id: 'change-dist', auto: true, text: { vi: 'Đổi quãng đường sang 30 m hoặc 100 m và bấm giờ thêm một lượt.', en: 'Switch the distance to 30 m or 100 m and time another run.' } },
          { id: 'close-stop', auto: true, text: { vi: 'Thử dừng thật sát vạch đích (sai lệch không quá 0,5 s) hoặc dùng nút Chạy thử nhanh.', en: 'Stop within 0.5 s of the finish line, or use Quick demo.' } },
          { id: 'pick-tool', auto: true, text: { vi: 'Ở phần Chọn đồng hồ, bấm vào một tình huống đo để xem dụng cụ phù hợp.', en: 'In Pick a clock, click a real task to see which clock fits best.' } }
        ]
      },

      why: {
        blocks: [
          { type: 'text', text: {
            vi: 'Đo thời gian cũng giống đo chiều dài hay khối lượng: cần biết đơn vị chuẩn, chọn đúng đồng hồ và làm đúng các bước thao tác.',
            en: 'Measuring time follows the same ideas as length or mass: know the base unit, pick the right clock, and follow the steps carefully.'
          } },
          { type: 'chain', title: { vi: 'Đơn vị đo và cách chọn đồng hồ', en: 'Time units and choosing a clock' }, items: [
            { svg: picUnits, alt: { vi: 'Đơn vị cơ bản SI là giây (s), 1 phút = 60 giây, 1 giờ = 60 phút = 3 600 giây, 1,5 giờ = 1 giờ 30 phút.', en: 'SI base unit is second (s), 1 min = 60 s, 1 h = 60 min = 3 600 s, 1.5 h = 1 h 30 min.' },
              text: { vi: 'Đơn vị cơ bản là **giây (s)**. Đổi đơn vị theo **60**: 1 min = 60 s, 1 h = 60 min.', en: 'The base unit is the **second (s)**. Time uses **60**: 1 min = 60 s, 1 h = 60 min.' } },
            { svg: picToolsTable, alt: { vi: 'Bảng chọn đồng hồ: chạy 60 m dùng bấm giây, luộc trứng dùng đồng hồ điện tử, xem giờ học dùng đồng hồ treo tường.', en: 'Clock table: 60 m sprint uses a stopwatch, boiling eggs uses a digital timer, class schedule uses a wall clock.' },
              text: { vi: 'Trước khi đo, luôn **ước lượng** khoảng thời gian để chọn đồng hồ có GHĐ và ĐCNN phù hợp.', en: 'Always **estimate** the time first so you pick a clock with a suitable range and smallest division.' } }
          ] },
          { type: 'check', question: { id: 'p6tm-c1', type: 'mcq',
            prompt: { vi: '1,5 giờ bằng bao nhiêu giờ và phút?', en: 'What is 1.5 hours in hours and minutes?' },
            options: [
              { text: { vi: '1 giờ 30 phút', en: '1 hour 30 minutes' }, correct: true, feedback: { vi: 'Đúng rồi! Vì 1 giờ = 60 phút nên 0,5 giờ = 0,5 × 60 = 30 phút.', en: 'Right! Since 1 hour = 60 minutes, 0.5 hours = 0.5 × 60 = 30 minutes.' } },
              { text: { vi: '1 giờ 50 phút', en: '1 hour 50 minutes' }, feedback: { vi: 'Con đang đổi theo hệ 100! Một giờ có 60 phút, nên nửa giờ là 30 phút.', en: 'Hours use base 60, not 100, so half an hour is 30 minutes.' } },
              { text: { vi: '1 giờ 5 phút', en: '1 hour 5 minutes' }, feedback: { vi: '0,5 giờ là nửa giờ (30 phút), không phải 5 phút.', en: '0.5 hours is half an hour (30 minutes), not 5 minutes.' } },
              { text: { vi: '1 giờ 15 phút', en: '1 hour 15 minutes' }, feedback: { vi: '15 phút là 0,25 giờ (1/4 giờ), còn 0,5 giờ là 30 phút.', en: '15 minutes is 0.25 hours (a quarter), whereas 0.5 hours is 30 minutes.' } }
            ],
            explain: { vi: 'Vì 1 giờ = 60 phút nên 1,5 giờ = 1 giờ + 0,5 × 60 phút = 1 giờ 30 phút.', en: 'Since 1 h = 60 min, 1.5 h = 1 h + 0.5 × 60 min = 1 h 30 min.' } } },
          { type: 'callout', kind: 'myth', text: {
            vi: '**Ngộ nhận:** "1,5 giờ = 1 giờ 50 phút". Khác với mét hay kilôgam (bội của 10), thời gian đổi theo 60: 0,5 giờ = 30 phút, 0,25 giờ = 15 phút.',
            en: '**Myth:** "1.5 hours = 1 hour 50 minutes". Unlike metres or kilograms (powers of 10), time uses 60: 0.5 h = 30 min, 0.25 h = 15 min.'
          } },
          { type: 'chain', title: { vi: 'Thao tác và cách đọc đồng hồ bấm giây', en: 'Using and reading a stopwatch' }, items: [
            { svg: picStopwatchDial, alt: { vi: 'Mặt đồng hồ bấm giây cơ: kim nhỏ ở 1 phút, kim lớn ở 15 giây, tổng 75 giây.', en: 'Mechanical stopwatch face: small hand at 1 minute, big hand at 15 seconds, total 75 seconds.' },
              text: { vi: 'Trên đồng hồ bấm giây cơ, **vòng nhỏ đếm phút**, **vòng lớn đếm giây**. Ví dụ 1 phút 15 giây = 75 s.', en: 'On a mechanical stopwatch, the **small dial counts minutes** and the **large dial counts seconds** (e.g. 1 min 15 s = 75 s).' } },
            { svg: picStepsReset, alt: { vi: 'So sánh đồng hồ chưa về 0 (hiện 00:05,0) với đồng hồ đã bấm Reset về 00:00,0 trước khi bấm Start.', en: 'Comparing a stopwatch not reset (00:05.0) with one reset to 00:00.0 before pressing Start.' },
              text: { vi: 'Luôn bấm **Reset** đưa về vạch 0 trước khi bấm **Start**, rồi **Stop** đúng lúc và đặt mắt vuông góc khi đọc.', en: 'Always press **Reset** to zero before **Start**, press **Stop** on cue, and read the dial straight on.' } }
          ] },
          { type: 'check', question: { id: 'p6tm-c2', type: 'mcq',
            prompt: { vi: 'Trước khi bấm Start để đo thời gian một thí nghiệm, thao tác nào bắt buộc phải làm với đồng hồ bấm giây?', en: 'Before pressing Start to time an experiment, what must you do with the stopwatch?' },
            options: [
              { text: { vi: 'Bấm Reset đưa số chỉ về 0', en: 'Press Reset to zero it' }, correct: true, feedback: { vi: 'Chuẩn! Không đưa về 0 thì đồng hồ sẽ cộng dồn thêm thời gian lần đo trước.', en: 'Spot on! Without resetting to 0, it adds on time from the previous run.' } },
              { text: { vi: 'Bấm Stop hai lần liên tiếp', en: 'Press Stop twice in a row' }, feedback: { vi: 'Nút Stop chỉ dừng kim tại chỗ chứ không tự đưa số đo về 0.', en: 'Stop only freezes the timer; it does not return the reading to 0.' } },
              { text: { vi: 'Lắc mạnh đồng hồ cho kim chạy đều', en: 'Shake the stopwatch gently' }, feedback: { vi: 'Lắc mạnh dễ làm hỏng cơ cấu bên trong, không giúp đưa về 0.', en: 'Shaking can damage the mechanism and does not zero the display.' } },
              { text: { vi: 'Đổi đơn vị hiển thị sang giờ', en: 'Switch display units to hours' }, feedback: { vi: 'Thí nghiệm ngắn đo theo giây, việc cần làm trước tiên là hiệu chỉnh về 0.', en: 'Short labs are timed in seconds; the required step is resetting to 0.' } }
            ],
            explain: { vi: 'Phải hiệu chỉnh đồng hồ bấm giây về số 0 (nhấn Reset) trước khi bắt đầu đo.', en: 'Always zero the stopwatch (press Reset) before starting a measurement.' } } }
        ]
      },

      summary: {
        figure: {
          svg: figMap,
          alt: { vi: 'Sơ đồ 4 ô tóm tắt bài Đo thời gian: đơn vị SI giây, chọn đồng hồ, 5 bước đo, đọc kim phút giây và cảnh báo 1,5 h ≠ 1 h 50 min.', en: 'Four-box map of Measuring Time: SI unit second, choosing clocks, 5 steps, reading stopwatch hands, and warning 1.5 h ≠ 1 h 50 min.' },
          caption: { vi: 'Toàn bộ kiến thức Đo thời gian trong một sơ đồ.', en: 'All of Measuring Time in one map.' }
        },
        keyPoints: [
          { svg: kpUnit, alt: { vi: 'Đơn vị cơ bản SI đo thời gian là giây (s).', en: 'The SI base unit of time is the second (s).' },
            text: { vi: 'Đơn vị cơ bản đo thời gian (SI) là giây (s).', en: 'The SI base unit of time is the second (s).' } },
          { svg: kpConvert, alt: { vi: '1,5 giờ = 1 giờ 30 phút.', en: '1.5 hours = 1 hour 30 minutes.' },
            text: { vi: 'Đổi giờ theo 60: 1,5 giờ = 1 giờ 30 phút.', en: 'Time uses base 60: 1.5 h = 1 h 30 min.' } },
          { svg: kpTool, alt: { vi: 'Ước lượng trước để chọn đồng hồ phù hợp.', en: 'Estimate first to pick the right clock.' },
            text: { vi: 'Ước lượng thời gian trước để chọn đồng hồ đúng GHĐ và ĐCNN.', en: 'Estimate first to pick a clock with the right range and division.' } },
          { svg: kpSteps, alt: { vi: 'Reset về 0, bấm Start, Stop và nhìn vuông góc.', en: 'Reset to 0, Start, Stop, and view straight on.' },
            text: { vi: 'Hiệu chỉnh về 0 (Reset), bấm Start/Stop đúng lúc, nhìn vuông góc.', en: 'Reset to 0, press Start/Stop on cue, and read straight on.' } },
          { svg: kpTrap, alt: { vi: 'Tránh 1,5 h = 1 h 50 min và quên Reset 0.', en: 'Avoid 1.5 h = 1 h 50 min and forgetting Reset.' },
            text: { vi: 'Không đổi giờ theo hệ 100 và không đo khi chưa Reset về 0.', en: 'Do not convert hours by 100 or time without resetting to 0.' } }
        ],
        links: [
          { lesson: 'p6-measuring', note: { vi: 'Cũng giống thước, cân và nhiệt kế ở Bài 5–6–8, đồng hồ đều có GHĐ, ĐCNN và cần hiệu chỉnh về 0, nhìn vuông góc.', en: 'Just like rulers, scales, and thermometers in Lessons 5–6–8, clocks have a range, smallest division, zeroing, and straight-on reading.' } }
        ]
      },

      practice: {
        questions: [
          { id: 'p6tm-p1', type: 'numeric', kind: 'compute',
            prompt: { vi: 'Đổi 2 phút 25 giây ra đơn vị giây (s).', en: 'Convert 2 minutes 25 seconds into seconds (s).' },
            answer: 145, tolerance: 0, unit: { vi: 's', en: 's' },
            commonErrors: [
              { value: 225, feedback: { vi: '1 phút = 60 giây chứ không phải 100 giây! 2 × 60 + 25 = 145 s.', en: '1 minute is 60 seconds, not 100! 2 × 60 + 25 = 145 s.' } },
              { value: 85, feedback: { vi: 'Con mới nhân 1 phút = 60 s; ở đây là 2 phút = 120 s, cộng 25 s được 145 s.', en: '2 minutes is 120 s, plus 25 s gives 145 s.' } }
            ],
            wrongFeedback: { vi: 'Nhân số phút với 60 rồi cộng thêm 25 giây.', en: 'Multiply the minutes by 60, then add 25 seconds.' },
            explain: { vi: '2 phút 25 giây = 2 × 60 + 25 = 145 s.', en: '2 min 25 s = 2 × 60 + 25 = 145 s.' } },

          { id: 'p6tm-p2', type: 'mcq', kind: 'find-error',
            prompt: { vi: 'Minh bấm giờ chạy 60 m cho bạn nhưng quên bấm Reset; đồng hồ đang ở 00:04,5 nên khi bạn về đích đồng hồ hiện 00:14,2. Kết quả 14,2 s bị sai thế nào?', en: 'Minh forgot to reset a stopwatch showing 00:04.5 before timing a 60 m sprint, so it stopped at 00:14.2. How is 14.2 s wrong?' },
            options: [
              { text: { vi: 'Lớn hơn thật 4,5 s (đúng là 9,7 s)', en: 'Too high by 4.5 s (true time 9.7 s)' }, correct: true, feedback: { vi: 'Chuẩn! Lấy 14,2 − 4,5 = 9,7 s mới là thời gian chạy thật của bạn.', en: 'Right! Subtracting 14.2 − 4.5 gives the true sprint time of 9.7 s.' } },
              { text: { vi: 'Nhỏ hơn thật 4,5 s (đúng là 18,7 s)', en: 'Too low by 4.5 s (true time 18.7 s)' }, feedback: { vi: 'Đồng hồ đã chạy sẵn 4,5 s trước khi xuất phát nên số đọc bị dư, phải trừ đi.', en: 'The clock already had 4.5 s on it, so the reading is too high and needs subtraction.' } },
              { text: { vi: 'Không sai vì đồng hồ vẫn chạy đều', en: 'Not wrong since the clock ran evenly' }, feedback: { vi: 'Số chỉ cuối đã cộng thêm 4,5 s cũ nên không phải thời gian chạy.', en: 'The final display includes the old 4.5 s, so it is not the run time.' } },
              { text: { vi: 'Chỉ sai nếu đồng hồ là loại cơ', en: 'Only wrong on a mechanical dial' }, feedback: { vi: 'Đồng hồ bấm giây điện tử hay cơ đều phải hiệu chỉnh về 0 trước khi đo.', en: 'Both digital and mechanical stopwatches must be zeroed before timing.' } }
            ],
            explain: { vi: 'Chưa Reset về 0 làm kết quả dư 4,5 s; thời gian thật là 14,2 − 4,5 = 9,7 s.', en: 'Not resetting added 4.5 s; true time is 14.2 − 4.5 = 9.7 s.' } },

          { id: 'p6tm-p3', type: 'numeric', kind: 'connect',
            figure: {
              svg: picConnectGhd,
              alt: { vi: 'Mặt đồng hồ bấm giây cơ GHĐ 60 s, ĐCNN 1 s, kim đỏ chỉ đúng vạch thứ 24.', en: 'Mechanical stopwatch face with max 60 s and division 1 s, red hand pointing at 24 s.' }
            },
            prompt: { vi: 'Giống như đọc cân đồng hồ ở bài Đo khối lượng, đồng hồ bấm giây cơ trên có GHĐ 60 s và ĐCNN 1 s. Kim đỏ đang chỉ bao nhiêu giây?', en: 'Just like reading a dial scale in Measuring, this stopwatch has max 60 s and division 1 s. How many seconds does the red hand show?' },
            answer: 24, tolerance: 0, unit: { vi: 's', en: 's' },
            commonErrors: [
              { value: 25, feedback: { vi: 'Kim dừng ở vạch ngay trước vạch 25 (4 vạch sau vạch 20), tức 24 s.', en: 'The hand stops one mark before 25 (4 marks past 20), which is 24 s.' } },
              { value: 20, feedback: { vi: 'Kim đã vượt qua vạch 20 thêm 4 vạch chia nhỏ (mỗi vạch 1 s), nên là 24 s.', en: 'The hand is 4 marks past 20 (each mark is 1 s), so it reads 24 s.' } }
            ],
            wrongFeedback: { vi: 'Đếm từ vạch 15 (3 giờ) thêm 9 vạch chia nhỏ (mỗi vạch 1 s).', en: 'Count 9 small marks (1 s each) clockwise from 15.' },
            explain: { vi: 'Từ vạch 15 đi thêm 9 vạch ĐCNN 1 s (hoặc lùi 6 vạch từ 30) được 24 s.', en: '9 marks of 1 s past 15 (or 6 marks before 30) gives 24 s.' } },

          { id: 'p6tm-p4', type: 'order', kind: 'explain',
            prompt: { vi: 'Sắp xếp 5 bước đo thời gian bằng đồng hồ bấm giây theo đúng thứ tự.', en: 'Put the 5 steps for measuring time with a stopwatch in the right order.' },
            items: [
              { text: { vi: 'Ước lượng khoảng thời gian cần đo', en: 'Estimate the time interval to measure' } },
              { text: { vi: 'Chọn đồng hồ có GHĐ và ĐCNN phù hợp', en: 'Choose a clock with suitable range and division' } },
              { text: { vi: 'Hiệu chỉnh đồng hồ về vạch số 0 (Reset)', en: 'Reset the stopwatch to zero' } },
              { text: { vi: 'Bấm Start khi bắt đầu và Stop khi kết thúc', en: 'Press Start at the beginning and Stop at the end' } },
              { text: { vi: 'Đọc (mắt vuông góc) và ghi kết quả đo', en: 'Read straight on and record the result' } }
            ],
            wrongFeedback: { vi: 'Nhớ trình tự: ước lượng → chọn đồng hồ → hiệu chỉnh về 0 → tiến hành đo → đọc và ghi.', en: 'Remember: estimate → choose clock → zero it → time → read and record.' },
            explain: { vi: 'Quy trình chuẩn gồm 5 bước: ước lượng, chọn đồng hồ, đưa về 0, bấm đo, đọc và ghi kết quả.', en: 'The 5 steps are estimate, choose, reset to 0, time, and read/record.' } },

          { id: 'p6tm-p5', type: 'classify', kind: 'explain',
            prompt: { vi: 'Xếp mỗi công việc vào loại đồng hồ đo phù hợp nhất.', en: 'Sort each task into the most suitable clock.' },
            buckets: [
              { id: 'stopwatch', label: { vi: 'Đồng hồ bấm giây', en: 'Stopwatch' } },
              { id: 'clock', label: { vi: 'Đồng hồ treo tường / đeo tay', en: 'Wall clock / wristwatch' } }
            ],
            items: [
              { text: { vi: 'Đo thời gian chạy 60 m giờ thể dục', en: 'Timing a 60 m sprint in PE' }, bucket: 'stopwatch', feedback: { vi: 'Cần đo chính xác đến 0,1 s nên dùng đồng hồ bấm giây.', en: 'Needs 0.1 s precision, so use a stopwatch.' } },
              { text: { vi: 'Đo 10 dao động của con lắc trong phòng học', en: 'Timing 10 pendulum swings in class' }, bucket: 'stopwatch', feedback: { vi: 'Thí nghiệm ngắn vài giây cần đồng hồ bấm giây.', en: 'Short lab timings need a stopwatch.' } },
              { text: { vi: 'Đo thời gian rơi của quả bóng từ tầng 2', en: 'Timing a ball drop from the 2nd floor' }, bucket: 'stopwatch', feedback: { vi: 'Chỉ mất khoảng 1 giây nên phải dùng đồng hồ bấm giây.', en: 'Takes about 1 second, so a stopwatch is required.' } },
              { text: { vi: 'Xem đã đến giờ tan học 11 giờ 30 phút chưa', en: 'Checking if school ends at 11:30' }, bucket: 'clock', feedback: { vi: 'Xem thời điểm trong ngày dùng đồng hồ treo tường hoặc đeo tay.', en: 'Telling time of day uses a wall clock or wristwatch.' } },
              { text: { vi: 'Canh giờ xe buýt tuyến 08 xuất bến buổi sáng', en: 'Checking morning bus departure time' }, bucket: 'clock', feedback: { vi: 'Theo dõi lịch trình theo giờ, phút dùng đồng hồ đeo tay.', en: 'Tracking scheduled hours and minutes uses a wristwatch.' } }
            ],
            explain: { vi: 'Đồng hồ bấm giây đo khoảng thời gian ngắn cần độ chính xác cao; đồng hồ treo tường/đeo tay theo dõi giờ giấc trong ngày.', en: 'Stopwatches time short intervals accurately; wall clocks and wristwatches track time of day.' } },

          { id: 'p6tm-p6', type: 'mcq', kind: 'what-if',
            prompt: { vi: 'Một bạn đọc nhầm đồng hồ bấm giây cơ: lấy số ở kim nhỏ (2) làm giây và số ở kim lớn (35) làm phút rồi ghi 35 phút 2 giây. Thời gian đúng là bao nhiêu giây?', en: 'A pupil swaps the hands on a mechanical stopwatch: small hand at 2, large hand at 35, writing 35 min 2 s. What is the true time in seconds?' },
            options: [
              { text: { vi: '155 s', en: '155 s' }, correct: true, feedback: { vi: 'Chuẩn! Kim nhỏ là phút (2 min = 120 s), kim lớn là giây (35 s), tổng là 120 + 35 = 155 s.', en: 'Exact! Small hand is minutes (2 min = 120 s), large hand is seconds (35 s), total 155 s.' } },
              { text: { vi: '2 102 s', en: '2 102 s' }, feedback: { vi: '2 102 s là đổi từ 35 phút 2 giây bị đọc ngược kim.', en: '2 102 s converts the swapped reading 35 min 2 s.' } },
              { text: { vi: '37 s', en: '37 s' }, feedback: { vi: 'Con đã cộng 2 + 35 mà quên đổi 2 phút thành 120 giây.', en: 'You added 2 + 35 without converting 2 minutes to 120 seconds.' } },
              { text: { vi: '235 s', en: '235 s' }, feedback: { vi: '2 phút = 120 s, không phải 200 s; 120 + 35 = 155 s.', en: '2 minutes = 120 s, not 200 s; 120 + 35 = 155 s.' } }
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
          alt: { vi: 'Mặt đồng hồ bấm giây cơ đo lượt chạy 60 m giờ thể dục, kim đỏ chỉ đúng vạch 12 giây.', en: 'Mechanical stopwatch dial from a 60 m PE sprint, red hand pointing at 12 seconds.' }
        },
        questions: [
          { id: 'p6tm-a1', type: 'numeric', kind: 'real-world',
            prompt: { vi: 'Quan sát đồng hồ bấm giây ở hình trên (đã Reset về 0 trước khi xuất phát). Bạn Lan chạy hết 60 m trong bao nhiêu giây?', en: 'Look at the stopwatch above (reset to 0 before the start). How many seconds did Lan take to run 60 m?' },
            answer: 12, tolerance: 0, unit: { vi: 's', en: 's' },
            commonErrors: [
              { value: 10, feedback: { vi: 'Kim đã vượt qua vạch 10 thêm 2 vạch nhỏ (ĐCNN 1 s), tức 12 s.', en: 'The hand is 2 small marks past 10 (1 s each), so it reads 12 s.' } },
              { value: 15, feedback: { vi: 'Kim dừng trước vạch 15 đúng 3 vạch chia, tức 12 s.', en: 'The hand stops 3 marks before 15, which is 12 s.' } }
            ],
            wrongFeedback: { vi: 'Đếm từng vạch 1 s từ vạch 10 theo chiều kim đồng hồ.', en: 'Count 1 s marks clockwise starting from 10.' },
            explain: { vi: 'Kim giây vượt qua vạch 10 thêm 2 vạch (mỗi vạch 1 s), nên kết quả là 12 s.', en: 'The second hand is 2 marks past 10 (1 s per mark), so the time is 12 s.' } },

          { id: 'p6tm-a2', type: 'mcq', kind: 'real-world',
            prompt: { vi: 'Mẹ luộc trứng lòng đào cần đúng 6 phút 30 giây. Nếu cài bộ đếm ngược tính bằng giây trên điện thoại, cần nhập bao nhiêu giây?', en: 'Boiling soft-boiled eggs takes 6 minutes 30 seconds. If a timer counts down in seconds, how many seconds should you enter?' },
            options: [
              { text: { vi: '390 s', en: '390 s' }, correct: true, feedback: { vi: 'Chính xác! 6 × 60 + 30 = 360 + 30 = 390 s.', en: 'Exact! 6 × 60 + 30 = 360 + 30 = 390 s.' } },
              { text: { vi: '630 s', en: '630 s' }, feedback: { vi: '6 phút là 360 s chứ không phải 600 s.', en: '6 minutes is 360 s, not 600 s.' } },
              { text: { vi: '360 s', en: '360 s' }, feedback: { vi: '360 s mới là 6 phút, còn thiếu 30 s nữa.', en: '360 s is only 6 minutes; do not forget the extra 30 s.' } },
              { text: { vi: '420 s', en: '420 s' }, feedback: { vi: '420 s là 7 phút (7 × 60), nhiều hơn 30 s.', en: '420 s is 7 minutes (7 × 60), which is 30 s too long.' } }
            ],
            explain: { vi: '6 phút 30 giây = 6 × 60 + 30 = 390 s.', en: '6 min 30 s = 6 × 60 + 30 = 390 s.' } },

          { id: 'p6tm-a3', type: 'mcq', kind: 'real-world',
            prompt: { vi: 'Một chuyến xe khách từ Cần Thơ lên TP. Hồ Chí Minh chạy hết 3,25 giờ. Khoảng thời gian này bằng bao nhiêu giờ và phút?', en: 'A coach from Can Tho to Ho Chi Minh City takes 3.25 hours. How many hours and minutes is that?' },
            options: [
              { text: { vi: '3 giờ 15 phút', en: '3 hours 15 minutes' }, correct: true, feedback: { vi: 'Chuẩn! 0,25 giờ = 0,25 × 60 = 15 phút, nên 3,25 giờ = 3 giờ 15 phút.', en: 'Right! 0.25 h = 0.25 × 60 = 15 min, so 3.25 h = 3 h 15 min.' } },
              { text: { vi: '3 giờ 25 phút', en: '3 hours 25 minutes' }, feedback: { vi: 'Con đang coi 1 giờ = 100 phút. Phải lấy 0,25 × 60 = 15 phút.', en: 'Hours have 60 minutes, not 100: 0.25 × 60 = 15 minutes.' } },
              { text: { vi: '3 giờ 30 phút', en: '3 hours 30 minutes' }, feedback: { vi: '3 giờ 30 phút là 3,5 giờ, còn 0,25 giờ là 1/4 giờ = 15 phút.', en: '3 h 30 min is 3.5 h; 0.25 h is a quarter hour = 15 min.' } },
              { text: { vi: '3 giờ 45 phút', en: '3 hours 45 minutes' }, feedback: { vi: '45 phút tương ứng 0,75 giờ (3/4 giờ), không phải 0,25 giờ.', en: '45 minutes is 0.75 h (three-quarters), not 0.25 h.' } }
            ],
            explain: { vi: '0,25 giờ = 0,25 × 60 = 15 phút, nên 3,25 giờ = 3 giờ 15 phút.', en: '0.25 h = 0.25 × 60 = 15 min, so 3.25 h = 3 h 15 min.' } }
        ],
        mission: {
          vi: 'Cùng bố mẹ hoặc bạn cùng lớp thử ước lượng thời gian đi bộ một vòng quanh phòng học hoặc sân nhà (đếm thầm 1 giây, 2 giây…), rồi dùng đồng hồ bấm giây trên điện thoại đo lại xem ước lượng của con lệch mấy giây.',
          en: 'With a parent or classmate, estimate how long it takes to walk one lap around your room or yard (counting 1, 2, 3…), then check with a phone stopwatch to see how close your estimate was.'
        }
      },

      review: {
        cards: [
          { id: 'p6tm-r1', front: { vi: 'Đơn vị cơ bản đo thời gian trong hệ SI là gì? Kí hiệu?', en: 'What is the SI base unit of time and its symbol?' },
            back: { vi: 'Giây, kí hiệu là s.', en: 'Second, symbol s.' } },
          { id: 'p6tm-r2', front: { vi: 'Đổi 1 phút và 1 giờ ra giây.', en: 'Convert 1 minute and 1 hour to seconds.' },
            back: { vi: '1 phút = 60 s; 1 giờ = 60 phút = 3 600 s.', en: '1 min = 60 s; 1 h = 60 min = 3 600 s.' } },
          { id: 'p6tm-r3', front: { vi: '1,5 giờ bằng bao nhiêu giờ, phút? Vì sao?', en: 'What is 1.5 hours in hours and minutes, and why?' },
            back: { vi: '1 giờ 30 phút, vì 0,5 × 60 = 30 phút (không phải 50 phút).', en: '1 hour 30 minutes, because 0.5 × 60 = 30 minutes (not 50).' } },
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
