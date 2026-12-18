/* s3-day-length - Ngày dài bao nhiêu giờ? Mặt Trời mọc, lặn (Liên môn TNXH 3 Ngày và đêm x Toán 3 Xem đồng hồ).
 * Original text, problems and figures; aligned with CT GDPT 2018 (TT 32/2018/TT-BGDĐT).
 * Hanoi Jun 21 (5:15-18:40) & Dec 21 (6:30-17:20) from timeanddate.com (2026, rounded to 5 min).
 * Other dates and Hue table in practice/apply are assumed illustrative data (số liệu giả sử).
 */
(function (root) {
  'use strict';
  var KL = root.KL, T = KL.svg.t, card = KL.svg.card;
  var INK = '#1e293b', RED = '#dc2626', GREEN = '#15803d', BLUE = '#1d4ed8', ORANGE = '#c2410c', PURPLE = '#6d28d9';
  var FILL = { blue: '#dbeafe', orange: '#ffedd5', green: '#dcfce7', purple: '#ede9fe', yellow: '#fef3c7', grey: '#f1f5f9', red: '#fee2e2' };

  function r1(v) { return Math.round(v * 10) / 10; }
  function F(x, y, text, color, size, anchor) {
    return '<text x="' + r1(x) + '" y="' + r1(y) + '" text-anchor="' + (anchor || 'middle') + '" font-size="' + (size || 20) + '" font-weight="800" fill="' + (color || INK) + '">' + text + '</text>';
  }
  function B(x, y, vi, en, size, color) { return T(x, y, vi, en, { size: size || 18, weight: 800, fill: color || INK }); }
  function seg(x1, y1, x2, y2, color, w) {
    return '<line x1="' + r1(x1) + '" y1="' + r1(y1) + '" x2="' + r1(x2) + '" y2="' + r1(y2) + '" stroke="' + color + '" stroke-width="' + (w || 2) + '" stroke-linecap="round"/>';
  }
  function cross(x, y) { return '<path d="M' + x + ',' + y + ' l16,16 M' + (x + 16) + ',' + y + ' l-16,16" stroke="' + RED + '" stroke-width="4" stroke-linecap="round"/>'; }

  function miniClock(cx, cy, r, h, m, color) {
    var s = '<circle cx="' + cx + '" cy="' + cy + '" r="' + r + '" fill="#fff" stroke="' + color + '" stroke-width="2.5"/>';
    var ha = (((h % 12) + m / 60) * 30 - 90) * Math.PI / 180;
    var ma = (m * 6 - 90) * Math.PI / 180;
    s += seg(cx, cy, cx + r * 0.52 * Math.cos(ha), cy + r * 0.52 * Math.sin(ha), INK, 3.6);
    s += seg(cx, cy, cx + r * 0.78 * Math.cos(ma), cy + r * 0.78 * Math.sin(ma), color, 2.4);
    s += '<circle cx="' + cx + '" cy="' + cy + '" r="3" fill="' + INK + '"/>';
    return s;
  }

  /* Hook figure: Hanoi Jun 21 vs Dec 21 sunrise & sunset (neutral, no c2 leak) */
  var figHook = card(
    '<rect x="12" y="12" width="180" height="232" rx="14" fill="' + FILL.yellow + '" stroke="' + ORANGE + '" stroke-width="2.2"/>' +
    B(102, 38, '21/6 · Hà Nội', 'Jun 21 · Hanoi', 18, ORANGE) +
    B(102, 102, 'Mọc: 5:15', 'Rise: 5:15', 18, INK) +
    B(102, 154, 'Lặn: 18:40', 'Set: 18:40', 18, INK) +
    B(102, 204, 'Dài mấy giờ?', 'How long?', 18, ORANGE) +
    '<rect x="208" y="12" width="180" height="232" rx="14" fill="' + FILL.blue + '" stroke="' + BLUE + '" stroke-width="2.2"/>' +
    B(298, 38, '21/12 · Hà Nội', 'Dec 21 · Hanoi', 18, BLUE) +
    B(298, 102, 'Mọc: 6:30', 'Rise: 6:30', 18, INK) +
    B(298, 154, 'Lặn: 17:20', 'Set: 17:20', 18, INK) +
    B(298, 204, 'Dài mấy giờ?', 'How long?', 18, BLUE), 258);

  /* Why figure 1: Jumping hours + minutes (assumed example 6:05 -> 18:20) */
  var picJump = card(
    '<rect x="12" y="12" width="376" height="114" rx="12" fill="' + FILL.yellow + '" stroke="' + ORANGE + '" stroke-width="2.2"/>' +
    B(200, 40, 'Nhảy giờ tròn rồi cộng phút', 'Jump whole hours, add minutes', 18, ORANGE) +
    F(200, 100, '6:05 → 18:05 (+12 h)', INK, 20) +
    '<rect x="12" y="138" width="376" height="114" rx="12" fill="' + FILL.green + '" stroke="' + GREEN + '" stroke-width="2.2"/>' +
    B(200, 166, 'Cộng thêm 18:05 → 18:20 (+15 ph)', 'Add 18:05 → 18:20 (+15 min)', 18, GREEN) +
    F(200, 228, '12 giờ 15 phút', GREEN, 21), 266);

  /* Why figure 2: Hanoi Jun 21 vs Dec 21 sunrise-sunset milestones without comparative bars (no c2 leak) */
  var picSeasons = card(
    '<rect x="12" y="12" width="376" height="240" rx="12" fill="#fff" stroke="' + BLUE + '" stroke-width="2.2"/>' +
    B(200, 36, 'Mốc mọc–lặn Hà Nội (tròn 5 ph)', 'Hanoi rise–set (rounded 5 min)', 18, BLUE) +
    '<rect x="24" y="84" width="352" height="72" rx="10" fill="' + FILL.yellow + '" stroke="' + ORANGE + '" stroke-width="2"/>' +
    B(200, 108, '21/6: mọc 5:15 · lặn 18:40', 'Jun 21: rise 5:15 · set 18:40', 18, ORANGE) +
    '<rect x="24" y="168" width="352" height="72" rx="10" fill="' + FILL.blue + '" stroke="' + BLUE + '" stroke-width="2"/>' +
    B(200, 192, '21/12: mọc 6:30 · lặn 17:20', 'Dec 21: rise 6:30 · set 17:20', 18, BLUE), 266);

  /* Connect figure: April assumed clocks 5:40 sunrise (East) and 18:10 sunset (West) */
  var picConnect = card(
    '<rect x="12" y="12" width="180" height="210" rx="12" fill="' + FILL.yellow + '" stroke="' + ORANGE + '" stroke-width="2.2"/>' +
    B(102, 36, 'Mọc · 5:40', 'Rise · 5:40', 18, ORANGE) +
    miniClock(102, 134, 42, 5, 40, ORANGE) +
    F(102, 206, '5 giờ 40', ORANGE, 18) +
    '<rect x="208" y="12" width="180" height="210" rx="12" fill="' + FILL.blue + '" stroke="' + BLUE + '" stroke-width="2.2"/>' +
    B(298, 36, 'Lặn · 18:10', 'Set · 18:10', 18, BLUE) +
    miniClock(298, 134, 42, 6, 10, BLUE) +
    F(298, 206, '18 giờ 10', BLUE, 18), 236);

  /* Apply figure: Assumed Hue sunrise & sunset table */
  var figApply = card(
    '<rect x="12" y="12" width="376" height="222" rx="12" fill="#fff" stroke="' + ORANGE + '" stroke-width="2.2"/>' +
    '<rect x="12" y="12" width="376" height="58" rx="10" fill="' + FILL.yellow + '"/>' +
    B(200, 36, 'Bảng mọc–lặn ở Huế (giả sử)', 'Hue sunrise–sunset (assumed)', 18, ORANGE) +
    seg(12, 70, 388, 70, ORANGE, 2) + seg(12, 152, 388, 152, '#cbd5e1', 1.5) +
    B(200, 92, 'Ngày A (tháng 5): 5:25 → 18:15', 'Day A (May): 5:25 → 18:15', 18, ORANGE) +
    B(200, 174, 'Ngày B (tháng 1): 6:15 → 17:35', 'Day B (Jan): 6:15 → 17:35', 18, BLUE), 248);

  /* Summary concept map (480 x 620) */
  var figMap = (function () {
    var s = '<svg viewBox="0 0 480 620" xmlns="http://www.w3.org/2000/svg"><rect width="480" height="620" fill="#f8fafc"/>';
    function cell(x, y, stroke) { return '<rect x="' + x + '" y="' + y + '" width="225" height="208" rx="18" fill="#fff" stroke="' + stroke + '" stroke-width="3"/>'; }
    s += '<rect x="26" y="10" width="428" height="76" rx="18" fill="#fef3c7" stroke="' + ORANGE + '" stroke-width="4"/>' +
      T(240, 42, 'ĐỘ DÀI BAN NGÀY & ĐỒNG HỒ', 'DAY LENGTH & CLOCK', { size: 19, weight: 800, fill: '#9a3412' });
    s += cell(10, 100, ORANGE) + B(122, 140, 'Ngày và đêm', 'Day and night', 18, ORANGE) +
      B(122, 196, 'Trái Đất quay 24 h', 'Earth spins 24 h', 18, INK) +
      B(122, 252, 'Mọc đông, lặn tây', 'Rise east, set west', 18, BLUE);
    s += cell(245, 100, GREEN) + B(357, 140, 'Tính khoảng giờ', 'Elapsed time', 18, GREEN) +
      B(357, 196, 'Nhảy giờ tròn trước', 'Jump whole hours', 18, INK) +
      B(357, 252, '1 giờ = 60 phút', '1 hour = 60 min', 18, GREEN);
    s += cell(10, 322, BLUE) + B(122, 362, 'Mùa hè & mùa đông', 'Summer & winter', 18, BLUE) +
      B(122, 418, 'Hè ngày dài hơn', 'Summer day longer', 18, ORANGE) +
      B(122, 474, 'Đông tối sớm hơn', 'Winter dark early', 18, BLUE);
    s += cell(245, 322, PURPLE) + B(357, 362, 'Trừ có mượn giờ', 'Borrow 1 hour', 18, PURPLE) +
      B(357, 418, 'Mượn 1 h = 60 ph', 'Borrow 1 h = 60 m', 18, INK) +
      B(357, 474, 'Ngày + đêm = 24 h', 'Day + night = 24 h', 18, PURPLE);
    s += '<rect x="24" y="548" width="432" height="58" rx="14" fill="#fef2f2" stroke="' + RED + '" stroke-width="3"/>' +
      cross(38, 569) + B(258, 572, 'KHÔNG phải ngày nào cũng 12 giờ!', 'NOT every day is 12 hours!', 18, RED);
    return s + '</svg>';
  })();

  /* Key point cards (Grade 3: keyPoint <= 8 words) */
  var kpSpin = card(B(200, 64, 'Mặt Trời mọc đông, lặn tây', 'Sun rises east, sets west', 18, ORANGE) +
    B(200, 134, 'Một ngày đêm dài 24 giờ', 'One day-night is 24 hours', 18, INK), 210);
  var kpJump = card(B(200, 64, 'Nhảy giờ tròn rồi cộng phút', 'Jump hours then add minutes', 18, GREEN) +
    B(200, 134, 'Nhớ đổi 1 giờ = 60 phút', 'Remember 1 hour = 60 min', 18, INK), 210);
  var kpSeason = card(B(200, 64, 'Mùa hè ngày dài hơn đông', 'Summer days beat winter days', 18, BLUE) +
    B(200, 134, 'Hà Nội tháng 6 sáng rất sớm', 'June dawns early in Hanoi', 18, INK), 210);
  var kpBorrow = card(B(200, 64, 'Trừ thiếu phút thì mượn 1 giờ', 'Borrow 1 hour when short', 18, PURPLE) +
    B(200, 134, 'Cộng thêm 60 phút rồi trừ', 'Add 60 minutes then subtract', 18, INK), 210);

  KL.registerLesson({
    id: 's3-day-length',
    version: 1,
    minutes: 20,
    summary: {
      vi: 'Vì sao mùa hè ở Hà Nội 18 giờ trời vẫn sáng, còn mùa đông 17 giờ 30 trời đã nhá nhem — và ban ngày dài hơn mấy phút?',
      en: 'Why is Hanoi still bright at 6 pm in June yet already dusk at 5:30 pm in December, and how much longer is summer?'
    },

    terms: [
      { vi: 'độ dài ban ngày', en: 'day length', note: { vi: 'khoảng thời gian từ lúc Mặt Trời mọc đến lúc Mặt Trời lặn', en: 'the time from sunrise to sunset' } },
      { vi: 'mượn 1 giờ', en: 'borrowing 1 hour', note: { vi: 'đổi 1 giờ thành 60 phút khi số phút bị trừ nhỏ hơn số phút trừ', en: 'converting 1 hour into 60 minutes when subtracting times' } },
      { vi: 'ngày và đêm', en: 'day and night', note: { vi: 'hiện tượng sinh ra do Trái Đất tự quay quanh trục hết 24 giờ', en: 'caused by Earth spinning once on its axis every 24 hours' } }
    ],

    videos: [
      { kind: 'video', lang: 'vi', source: 'YouTube', verified: '2026-12-19',
        title: { vi: 'Xem đồng hồ (Toán 3)', en: 'Telling the time (Maths 3)' },
        url: 'https://www.youtube.com/watch?v=8cg6OXq8H2g' },
      { kind: 'video', lang: 'vi', source: 'YouTube', verified: '2026-12-19',
        title: { vi: 'TNXH 3 Bài 29: Mặt Trời, Trái Đất, Mặt Trăng', en: 'Nature & Society 3: Sun, Earth and Moon' },
        url: 'https://www.youtube.com/watch?v=bjmTbJm2NXw' },
      { kind: 'video', lang: 'vi', source: 'YouTube', verified: '2026-12-19',
        title: { vi: 'Toán 3 Bài 66: Xem đồng hồ, tháng, năm', en: 'Maths 3: clocks, months and years' },
        url: 'https://www.youtube.com/watch?v=hu7QJJag7M0' },
      { kind: 'search', lang: 'en', source: 'YouTube',
        title: { vi: 'Tính khoảng thời gian trên đồng hồ lớp 3 (tiếng Anh)', en: 'Elapsed time hours and minutes grade 3' },
        url: 'https://www.youtube.com/results?search_query=' + encodeURIComponent('elapsed time hours and minutes grade 3') },
      { kind: 'search', lang: 'en', source: 'YouTube',
        title: { vi: 'Vì sao ngày hè dài hơn ngày đông (tiếng Anh)', en: 'Why are summer days longer than winter days kids' },
        url: 'https://www.youtube.com/results?search_query=' + encodeURIComponent('why are summer days longer than winter days for kids') }
    ],

    steps: {
      hook: {
        scenario: {
          vi: 'Ở Hà Nội, ngày 21/6 Mặt Trời mọc lúc 5:15, lặn lúc 18:40; còn ngày 21/12 mọc lúc 6:30, lặn lúc 17:20 (làm tròn 5 phút). Minh nói: "Ngày nào cũng dài đúng 12 giờ!"',
          en: 'In Hanoi, Jun 21 has sunrise 5:15 and sunset 18:40, while Dec 21 has 6:30 and 17:20 (rounded to 5 min). Minh says: "Every day has 12 hours of daylight!"'
        },
        figure: {
          svg: figHook,
          alt: { vi: 'Giờ mọc–lặn ở Hà Nội: 21/6 từ 5:15 đến 18:40; 21/12 từ 6:30 đến 17:20.', en: 'Hanoi sunrise–sunset: Jun 21 5:15 to 18:40; Dec 21 6:30 to 17:20.' }
        },
        prompt: { vi: 'Theo con, nhận xét của bạn Minh đúng hay chưa đúng?', en: 'Is Minh’s statement right or not?' },
        options: [
          { text: { vi: 'Chưa đúng, ngày 21/6 dài hơn 12 giờ', en: 'Not right, Jun 21 is over 12 hours' } },
          { text: { vi: 'Đúng, ngày nào cũng có đúng 12 giờ sáng', en: 'Right, every day has 12 hours of light' } },
          { text: { vi: 'Chưa đúng, cả hai ngày đều ngắn hơn 10 giờ', en: 'Not right, both days are under 10 hours' } }
        ],
        answer: 0,
        reveal: {
          vi: '**Chưa đúng!** Không phải ngày nào cũng dài đúng 12 giờ vì giờ mọc và giờ lặn đổi theo tháng. Hãy tự tính độ dài ban ngày 21/6 và 21/12 trong đồng hồ dưới đây!',
          en: '**Not right!** Not every day has 12 hours of light because sunrise and sunset shift across months. Compute Jun 21 and Dec 21 daylight below!'
        }
      },

      explore: {
        intro: {
          vi: 'Bấm chọn ngày 21/6 và 21/12 ở Hà Nội, thử chỉnh kim giờ lặn rồi tính độ dài ban ngày cho hai nhiệm vụ.',
          en: 'Switch between Jun 21 and Dec 21 in Hanoi, try shifting sunset, then compute daylight for both tasks.'
        },
        widget: 's3-day-length/day-clock',
        tasks: [
          { id: 'try-seasons', auto: true, text: { vi: 'Mở xem cả ngày 21/6 và ngày 21/12 ở Hà Nội.', en: 'View both Jun 21 and Dec 21 in Hanoi.' } },
          { id: 'try-adjust', auto: true, text: { vi: 'Thử bấm chỉnh giờ lặn +15 phút xem thanh sáng đổi.', en: 'Shift sunset +15 min to watch the daylight bar change.' } },
          { id: 'check-june', auto: true, text: { vi: 'Tính đúng độ dài ban ngày 21/6 (5:15 → 18:40).', en: 'Find daylight length for Jun 21 (5:15 → 18:40).' } },
          { id: 'check-dec', auto: true, text: { vi: 'Tính đúng độ dài ban ngày 21/12 (6:30 → 17:20).', en: 'Find daylight length for Dec 21 (6:30 → 17:20).' } }
        ]
      },

      why: {
        blocks: [
          { type: 'text', text: {
            vi: 'Đọc đồng hồ mọc–lặn và nhảy giờ tròn giúp con đo chính xác độ dài ban ngày từng mùa.',
            en: 'Reading sunrise–sunset clocks and jumping whole hours measures daylight across seasons.'
          } },
          { type: 'chain', title: { vi: 'Nhảy giờ tròn và so sánh hai mùa', en: 'Jumping hours and comparing seasons' }, items: [
            { svg: picJump, alt: { vi: 'Ví dụ giả sử: từ 6:05 nhảy 12 giờ tới 18:05, cộng 15 phút tới 18:20 được 12 giờ 15 phút.', en: 'Assumed example: jump 12 h from 6:05 to 18:05, add 15 min to 18:20 for 12 h 15 min.' },
              text: { vi: '**Nhảy giờ tròn** trước rồi cộng phút lẻ: 6:05 → 18:20.', en: '**Jump whole hours** first, then add extra minutes: 6:05 → 18:20.' } },
            { svg: picSeasons, alt: { vi: 'Mốc mọc–lặn Hà Nội: 21/6 từ 5:15 đến 18:40; 21/12 từ 6:30 đến 17:20.', en: 'Hanoi rise–set times: Jun 21 5:15 to 18:40; Dec 21 6:30 to 17:20.' },
              text: { vi: 'Giờ mọc và giờ lặn **đổi theo mùa**, làm độ dài ban ngày đổi.', en: 'Sunrise and sunset **shift by season**, changing daylight length.' } }
          ] },
          { type: 'check', question: { id: 's3dl-c1', type: 'mcq',
            prompt: { vi: 'Mặt Trời mọc lúc 5 giờ 20 phút và lặn lúc 17 giờ 55 phút (giả sử). Ban ngày dài bao nhiêu?', en: 'Sunrise is 5:20 and sunset is 17:55 (assumed). How long is daylight?' },
            options: [
              { text: { vi: '12 giờ 35 phút', en: '12 h 35 min' }, correct: true, feedback: { vi: 'Đúng! 17 − 5 = 12 giờ và 55 − 20 = 35 phút.', en: 'Right! 17 − 5 = 12 hours and 55 − 20 = 35 minutes.' } },
              { text: { vi: '12 giờ 15 phút', en: '12 h 15 min' }, feedback: { vi: '55 − 20 = 35 phút, không phải 15 phút nhé.', en: '55 − 20 = 35 minutes, not 15.' } },
              { text: { vi: '13 giờ 35 phút', en: '13 h 35 min' }, feedback: { vi: 'Kiểm lại số giờ: từ 5 giờ đến 17 giờ là 17 − 5 = 12 giờ.', en: 'Check the hours: 17 − 5 = 12 hours, not 13.' } },
              { text: { vi: '11 giờ 35 phút', en: '11 h 35 min' }, feedback: { vi: 'Ở đây 55 > 20 nên không cần mượn 1 giờ; 17 − 5 = 12 giờ.', en: 'Since 55 > 20 no borrowing is needed; 17 − 5 = 12 hours.' } }
            ],
            explain: { vi: 'Từ 5:20 tới 17:20 là 12 giờ, thêm 35 phút tới 17:55 thành 12 giờ 35 phút.', en: '5:20 to 17:20 is 12 h, plus 35 min to 17:55 makes 12 h 35 min.' } } },
          { type: 'callout', kind: 'tip', text: {
            vi: '**Mẹo trừ khi thiếu phút:** Đổi **1 giờ = 60 phút** trước! Ví dụ `17:10 − 6:35` đổi thành `16:70 − 6:35 = 10 giờ 35 phút`.',
            en: '**Borrowing tip:** Convert **1 hour = 60 minutes** first! E.g. `17:10 − 6:35` becomes `16:70 − 6:35 = 10 h 35 min`.'
          } },
          { type: 'check', question: { id: 's3dl-c2', type: 'mcq',
            prompt: { vi: 'Ở Hà Nội (miền Bắc nước ta), ban ngày vào mùa nào dài hơn?', en: 'In Hanoi (northern Vietnam), which season has longer daylight?' },
            options: [
              { text: { vi: 'Mùa hè dài hơn mùa đông', en: 'Summer is longer than winter' }, correct: true, feedback: { vi: 'Chuẩn! Tháng 6 sáng hơn 13 giờ, còn tháng 12 chưa tới 11 giờ.', en: 'Spot on! June has over 13 hours of daylight, December under 11.' } },
              { text: { vi: 'Mùa đông dài hơn mùa hè', en: 'Winter is longer than summer' }, feedback: { vi: 'Mùa đông trời sáng muộn và tối sớm nên ban ngày ngắn hơn mùa hè.', en: 'Winter dawns later and gets dark earlier, so daylight is shorter.' } },
              { text: { vi: 'Cả bốn mùa đều đúng 12 giờ', en: 'All four seasons are 12 hours' }, feedback: { vi: 'Bảng Hà Nội cho thấy tháng 6 và tháng 12 chênh nhau hơn 2 giờ rưỡi.', en: 'Hanoi’s table shows June and December differ by over two and a half hours.' } },
              { text: { vi: 'Chỉ có ban đêm mới đổi độ dài', en: 'Only nighttime changes length' }, feedback: { vi: 'Vì ngày + đêm = 24 giờ nên ban đêm đổi thì ban ngày cũng đổi theo.', en: 'Since day + night = 24 h, both day and night change together.' } }
            ],
            explain: { vi: 'Ở Hà Nội, mùa hè Mặt Trời mọc sớm và lặn muộn nên ban ngày dài hơn mùa đông.', en: 'In Hanoi, summer sunrises are earlier and sunsets later, making daylight longer.' } } }
        ]
      },

      summary: {
        figure: {
          svg: figMap,
          alt: { vi: 'Sơ đồ 4 ô: ngày đêm 24 giờ, nhảy giờ tròn 1 giờ = 60 phút, hè dài hơn đông, mượn 1 giờ khi trừ phút.', en: 'Four-box map: 24h day-night, jump hours 1h=60m, summer longer than winter, borrow 1h when subtracting.' },
          caption: { vi: 'Tóm tắt cách tính độ dài ban ngày từ giờ Mặt Trời mọc và lặn.', en: 'Summary of computing day length from sunrise and sunset times.' }
        },
        keyPoints: [
          { svg: kpSpin, alt: { vi: 'Mặt Trời mọc đông, lặn tây.', en: 'Sun rises east, sets west.' },
            text: { vi: 'Mặt Trời mọc đông, lặn tây.', en: 'Sun rises east, sets west.' } },
          { svg: kpJump, alt: { vi: 'Nhảy giờ tròn rồi cộng phút.', en: 'Jump hours then add minutes.' },
            text: { vi: 'Nhảy giờ tròn rồi cộng phút.', en: 'Jump hours then add minutes.' } },
          { svg: kpSeason, alt: { vi: 'Mùa hè ngày dài hơn đông.', en: 'Summer days beat winter days.' },
            text: { vi: 'Mùa hè ngày dài hơn đông.', en: 'Summer days beat winter days.' } },
          { svg: kpBorrow, alt: { vi: 'Trừ thiếu phút thì mượn 1 giờ.', en: 'Borrow 1 hour when short.' },
            text: { vi: 'Trừ thiếu phút thì mượn 1 giờ.', en: 'Borrow 1 hour when short.' } }
        ],
        links: [
          { lesson: 's3-day-night', note: { vi: 'Bài Ngày và đêm giải thích vì sao Trái Đất tự quay 24 giờ làm Mặt Trời mọc đông, lặn tây.', en: 'Day and night explains how Earth’s 24-hour spin makes the Sun rise east and set west.' } },
          { lesson: 'm3-clock', note: { vi: 'Bài Xem đồng hồ giúp con đọc kim phút theo bội của 5 và nhảy mốc tính khoảng thời gian.', en: 'Telling time practises reading 5-minute marks and jumping to find elapsed time.' } }
        ]
      },

      practice: {
        questions: [
          { id: 's3dl-p1', type: 'mcq', kind: 'connect',
            figure: {
              svg: picConnect,
              alt: { vi: 'Hai đồng hồ giả sử tháng 4: Mặt Trời mọc lúc 5:40 và lặn lúc 18:10.', en: 'Assumed April clocks: sunrise 5:40 and sunset 18:10.' }
            },
            prompt: { vi: 'Nhìn hai đồng hồ nối bài Ngày đêm và Xem đồng hồ (giả sử). Ban ngày hôm đó dài bao nhiêu và Mặt Trời mọc ở phía nào?', en: 'Look at the linked clocks (assumed). How long is daylight and where does the Sun rise?' },
            options: [
              { text: { vi: '12 giờ 30 phút, mọc phía đông', en: '12 h 30 min, rises east' }, correct: true, feedback: { vi: 'Đúng! 5:40 → 17:40 là 12 giờ, thêm 30 phút thành 12 giờ 30 phút; Mặt Trời mọc phía đông.', en: 'Right! 5:40 → 17:40 is 12 h plus 30 min = 12 h 30 min; Sun rises in the east.' } },
              { text: { vi: '13 giờ 30 phút, mọc phía tây', en: '13 h 30 min, rises west' }, feedback: { vi: '18:10 − 5:40 phải mượn 1 giờ nên còn 12 giờ 30 phút, và Mặt Trời mọc phía đông.', en: '18:10 − 5:40 borrows 1 hour to give 12 h 30 min, and Sun rises east.' } },
              { text: { vi: '12 giờ 50 phút, mọc phía bắc', en: '12 h 50 min, rises north' }, feedback: { vi: 'Từ 17:40 đến 18:10 là 30 phút, và Mặt Trời mọc ở phía đông.', en: '17:40 to 18:10 is 30 min, and the Sun rises in the east.' } },
              { text: { vi: '13 giờ 50 phút, mọc phía nam', en: '13 h 50 min, rises south' }, feedback: { vi: 'Con quên mượn 1 giờ khi trừ phút và nhầm hướng mọc (phía đông).', en: 'You forgot to borrow 1 hour and missed the east sunrise direction.' } }
            ],
            explain: { vi: '5:40 → 17:40 là 12 giờ, thêm 30 phút tới 18:10 là 12 giờ 30 phút; Mặt Trời mọc phía đông.', en: '5:40 → 17:40 is 12 h, plus 30 min = 12 h 30 min; the Sun rises in the east.' } },

          { id: 's3dl-p2', type: 'numeric', kind: 'compute',
            prompt: { vi: 'Giả sử một ngày mùa hè Mặt Trời mọc lúc 5 giờ 20 phút và lặn lúc 18 giờ 20 phút. Ban ngày hôm đó dài bao nhiêu giờ?', en: 'Assume a summer day has sunrise at 5:20 and sunset at 18:20. How many hours long is daylight?' },
            answer: 13, tolerance: 0, unit: { vi: 'giờ', en: 'hours' },
            commonErrors: [
              { value: 12, feedback: { vi: 'Lấy 18 − 5 = 13 giờ (cùng 20 phút nên tròn giờ).', en: 'Subtract 18 − 5 = 13 hours (same minutes).' } },
              { value: 23, feedback: { vi: 'Tính khoảng thời gian thì trừ 18 − 5, không cộng.', en: 'Subtract 18 − 5 to find elapsed time, do not add.' } }
            ],
            wrongFeedback: { vi: 'Cùng số phút (20 phút) nên chỉ cần lấy 18 − 5.', en: 'Minutes match (20), so subtract 18 − 5.' },
            explain: { vi: '18 giờ 20 phút − 5 giờ 20 phút = 13 giờ.', en: '18:20 − 5:20 = 13 hours.' } },

          { id: 's3dl-p3', type: 'mcq', kind: 'find-error',
            prompt: { vi: 'Để tính từ 6 giờ 30 phút đến 17 giờ 20 phút, Nam trừ 17 − 6 = 11 giờ và 30 − 20 = 10 phút, ghi "11 giờ 10 phút". Nam sai ở đâu?', en: 'For 6:30 to 17:20, Nam writes 17 − 6 = 11 h and 30 − 20 = 10 min, getting "11 h 10 min". What is Nam’s mistake?' },
            options: [
              { text: { vi: 'Trừ ngược phút, quên mượn 1 giờ = 60 phút', en: 'Reversed minutes, forgot to borrow 60 min' }, correct: true, feedback: { vi: 'Chuẩn! Vì 20 < 30 nên đổi 17:20 thành 16 giờ 80 phút rồi trừ → 10 giờ 50 phút.', en: 'Spot on! Since 20 < 30, rewrite 17:20 as 16:80 then subtract → 10 h 50 min.' } },
              { text: { vi: 'Nam phải đổi 1 giờ thành 100 phút trước', en: 'Nam must convert 1 hour to 100 minutes' }, feedback: { vi: '1 giờ chỉ có 60 phút, không phải 100 phút.', en: '1 hour has 60 minutes, not 100.' } },
              { text: { vi: 'Nam phải cộng 17 + 6 thay vì trừ hai giờ', en: 'Nam should add 17 + 6 instead of subtracting' }, feedback: { vi: 'Tính độ dài ban ngày phải trừ giờ lặn cho giờ mọc, nhưng phải mượn 1 giờ đúng cách.', en: 'Subtract sunset minus sunrise, borrowing 1 hour properly.' } },
              { text: { vi: 'Không tính được vì hai mốc khác buổi sáng chiều', en: 'Cannot subtract across morning and afternoon' }, feedback: { vi: 'Giờ 24h (6:30 và 17:20) cho phép trừ thẳng rất thuận tiện khi biết mượn 60 phút.', en: '24-hour times subtract cleanly once you borrow 60 minutes.' } }
            ],
            explain: { vi: '20 phút < 30 phút nên mượn 1 giờ = 60 phút: 16:80 − 6:30 = 10 giờ 50 phút.', en: '20 < 30, so borrow 1 hour = 60 min: 16:80 − 6:30 = 10 h 50 min.' } },

          { id: 's3dl-p4', type: 'numeric', kind: 'compute',
            prompt: { vi: 'Giả sử ban ngày tháng 7 dài 13 giờ 15 phút, còn tháng 11 dài 11 giờ 05 phút (chênh 2 giờ 10 phút). Đổi 2 giờ 10 phút ra đơn vị phút.', en: 'Assume July daylight is 13 h 15 min and November is 11 h 05 min (a 2 h 10 min gap). Convert 2 h 10 min into minutes.' },
            answer: 130, tolerance: 0, unit: { vi: 'phút', en: 'minutes' },
            commonErrors: [
              { value: 210, feedback: { vi: '1 giờ = 60 phút (không phải 100 phút): 2 × 60 + 10 = 130 phút.', en: '1 hour = 60 min (not 100): 2 × 60 + 10 = 130 min.' } },
              { value: 70, feedback: { vi: '70 phút mới là 1 giờ 10 phút; ở đây là 2 giờ 10 phút.', en: '70 min is 1 h 10 min; convert 2 h 10 min.' } }
            ],
            wrongFeedback: { vi: 'Đổi 2 giờ = 120 phút rồi cộng thêm 10 phút.', en: 'Convert 2 hours = 120 minutes, then add 10.' },
            explain: { vi: '2 giờ 10 phút = 120 phút + 10 phút = 130 phút.', en: '2 h 10 min = 120 + 10 = 130 minutes.' } },

          { id: 's3dl-p5', type: 'mcq', kind: 'what-if',
            prompt: { vi: 'Nếu một ngày mùa đông có 11 giờ ban ngày, thì ban đêm trong ngày 24 giờ đó dài bao nhiêu giờ?', en: 'If a winter day has 11 hours of daylight, how many hours of night are in that 24-hour day?' },
            options: [
              { text: { vi: '13 giờ, vì một ngày đêm có 24 giờ', en: '13 hours, since a full day is 24 hours' }, correct: true, feedback: { vi: 'Đúng! 24 − 11 = 13 giờ ban đêm.', en: 'Right! 24 − 11 = 13 hours of night.' } },
              { text: { vi: '11 giờ, vì ngày và đêm luôn bằng nhau', en: '11 hours, since day and night match' }, feedback: { vi: '11 + 11 mới là 22 giờ; một ngày đêm đủ 24 giờ nên đêm phải là 13 giờ.', en: '11 + 11 is only 22 hours; a full day is 24 hours so night is 13 hours.' } },
              { text: { vi: '12 giờ, vì đêm lúc nào cũng 12 giờ', en: '12 hours, since night is always 12 hours' }, feedback: { vi: '11 + 12 = 23 giờ, chưa đủ 24 giờ của một vòng Trái Đất tự quay.', en: '11 + 12 = 23 hours, short of a 24-hour spin.' } },
              { text: { vi: '1 giờ, vì lấy 12 trừ 11 còn 1 giờ', en: '1 hour, subtracting 11 from 12 hours' }, feedback: { vi: 'Phải lấy tổng cả ngày đêm là 24 giờ trừ 11 giờ, được 13 giờ.', en: 'Subtract 11 from the full 24 hours to get 13 hours.' } }
            ],
            explain: { vi: 'Một ngày đêm dài 24 giờ nên ban đêm dài 24 − 11 = 13 giờ.', en: 'A full day is 24 hours, so night is 24 − 11 = 13 hours.' } }
        ]
      },

      apply: {
        intro: {
          vi: 'Quan sát bảng giờ Mặt Trời mọc và lặn giả sử tại Huế trên hình rồi trả lời 3 câu hỏi.',
          en: 'Read the assumed sunrise and sunset table for Hue above and answer 3 questions.'
        },
        figure: {
          svg: figApply,
          alt: { vi: 'Bảng mọc–lặn giả sử ở Huế: Ngày A (tháng 5) 5:25 → 18:15; Ngày B (tháng 1) 6:15 → 17:35.', en: 'Assumed Hue table: Day A (May) 5:25 → 18:15; Day B (Jan) 6:15 → 17:35.' }
        },
        questions: [
          { id: 's3dl-a1', type: 'numeric', kind: 'real-world',
            prompt: { vi: 'Theo bảng giả sử ở Huế, vào Ngày A Mặt Trời mọc 5:25 và lặn 18:15. Ban ngày dài 12 giờ và thêm bao nhiêu phút?', en: 'From the assumed Hue table, Day A runs 5:25 to 18:15. Daylight is 12 hours plus how many minutes?' },
            answer: 50, tolerance: 0, unit: { vi: 'phút', en: 'minutes' },
            commonErrors: [
              { value: 10, feedback: { vi: 'Từ 17:25 tới 18:15 là 35 + 15 = 50 phút (nhớ mượn 1 giờ = 60 phút).', en: 'From 17:25 to 18:15 is 35 + 15 = 50 min (borrow 60 min).' } },
              { value: 40, feedback: { vi: 'Kiểm lại: 17:25 → 18:00 là 35 phút, cộng 15 phút tới 18:15 bằng 50 phút.', en: 'Check: 17:25 → 18:00 is 35 min, plus 15 min = 50 min.' } }
            ],
            wrongFeedback: { vi: 'Nhảy 5:25 → 17:25 (12 giờ), rồi đếm từ 17:25 tới 18:15.', en: 'Jump 5:25 → 17:25 (12 h), then count 17:25 to 18:15.' },
            explain: { vi: '5:25 → 17:25 là 12 giờ; 17:25 → 18:15 là 50 phút.', en: '5:25 → 17:25 is 12 h; 17:25 → 18:15 is 50 minutes.' } },

          { id: 's3dl-a2', type: 'numeric', kind: 'real-world',
            prompt: { vi: 'Theo bảng giả sử ở Huế trên, vào Ngày B (tháng 1) Mặt Trời mọc 6:15 và lặn 17:35. Ban ngày dài 11 giờ và thêm bao nhiêu phút?', en: 'From the assumed Hue table above, Day B (Jan) runs 6:15 to 17:35. Daylight is 11 hours plus how many minutes?' },
            answer: 20, tolerance: 0, unit: { vi: 'phút', en: 'minutes' },
            commonErrors: [
              { value: 50, feedback: { vi: '35 − 15 = 20 phút (không cộng 35 + 15 = 50).', en: 'Subtract 35 − 15 = 20 min, do not add.' } },
              { value: 15, feedback: { vi: 'Kiểm lại phép trừ phút: 35 − 15 = 20 phút.', en: 'Check minutes: 35 − 15 = 20 minutes.' } }
            ],
            wrongFeedback: { vi: 'Nhảy 6:15 → 17:15 (11 giờ), rồi trừ 35 − 15.', en: 'Jump 6:15 → 17:15 (11 h), then subtract 35 − 15.' },
            explain: { vi: '6:15 → 17:15 là 11 giờ; 17:15 → 17:35 là 20 phút.', en: '6:15 → 17:15 is 11 h; 17:15 → 17:35 is 20 minutes.' } },

          { id: 's3dl-a3', type: 'mcq', kind: 'real-world',
            prompt: { vi: 'Chiều mùa đông ở miền Bắc lúc 17 giờ 30 phút trời đã nhá nhem sớm hơn hẳn mùa hè. Việc nào giúp con đi học về an toàn hơn?', en: 'At 5:30 pm in winter, it is already dusk much earlier than in summer. What keeps you safer heading home?' },
            options: [
              { text: { vi: 'Bật đèn xe, mặc áo sáng màu vì trời nhá nhem sớm', en: 'Use bike lights and bright clothes for early dusk' }, correct: true, feedback: { vi: 'Rất tốt! Biết Mặt Trời lặn sớm vào mùa đông giúp con chủ động bật đèn và dễ nhìn thấy hơn.', en: 'Great! Knowing sunset comes early in winter helps you stay visible and safe.' } },
              { text: { vi: 'Tắt hết đèn vì 17 giờ 30 vẫn là giờ ban ngày', en: 'Keep lights off since 5:30 pm is daytime' }, feedback: { vi: 'Mùa đông Mặt Trời lặn khoảng 17:20 nên 17:30 trời đã nhá nhem rồi.', en: 'In winter the Sun sets around 17:20, so 17:30 is already dusk.' } },
              { text: { vi: 'Chờ Mặt Trời mọc ở phía tây rồi mới đi về', en: 'Wait for the Sun to rise in the west' }, feedback: { vi: 'Mặt Trời lặn ở phía tây và chỉ mọc lại vào sáng hôm sau ở phía đông.', en: 'The Sun sets in the west and rises again next morning in the east.' } },
              { text: { vi: 'Không cần chú ý vì ngày đông dài như ngày hè', en: 'No need since winter days match summer' }, feedback: { vi: 'Ngày mùa đông ngắn hơn mùa hè hơn 2 giờ nên trời nhá nhem sớm hơn nhiều.', en: 'Winter days are over 2 hours shorter, so dusk arrives much earlier.' } }
            ],
            explain: { vi: 'Mùa đông Mặt Trời lặn sớm nên lúc 17:30 trời đã nhá nhem; bật đèn và mặc áo sáng màu giúp an toàn hơn.', en: 'Early winter sunsets make 5:30 pm dusk; lights and bright clothes improve safety.' } }
        ],
        mission: {
          vi: 'Con hãy hỏi bố mẹ hoặc xem dự báo thời tiết hôm nay ở nơi con sống xem Mặt Trời mọc và lặn lúc mấy giờ, rồi tự tính ban ngày hôm nay dài mấy giờ, mấy phút nhé.',
          en: 'Check today’s sunrise and sunset times where you live with a parent and compute today’s daylight in hours and minutes.'
        }
      },

      review: {
        cards: [
          { id: 's3dl-r1', front: { vi: 'Có phải ngày nào trong năm ban ngày cũng dài đúng 12 giờ không?', en: 'Does every day of the year have exactly 12 hours of daylight?' },
            back: { vi: 'Không. Ở miền Bắc, ban ngày mùa hè dài hơn 12 giờ còn ban ngày mùa đông ngắn hơn 12 giờ.', en: 'No. In northern Vietnam, summer daylight exceeds 12 hours while winter daylight is under 12 hours.' } },
          { id: 's3dl-r2', front: { vi: 'Cách nhanh để tính khoảng thời gian từ 6:10 đến 18:25 là gì?', en: 'What is a fast way to find the elapsed time from 6:10 to 18:25?' },
            back: { vi: 'Nhảy giờ tròn từ 6:10 đến 18:10 (12 giờ), rồi cộng thêm 15 phút thành 12 giờ 15 phút.', en: 'Jump whole hours 6:10 → 18:10 (12 h), then add 15 min to get 12 h 15 min.' } },
          { id: 's3dl-r3', front: { vi: 'Khi trừ 17:15 − 6:40 mà 15 phút nhỏ hơn 40 phút, ta làm sao?', en: 'How do you subtract 17:15 − 6:40 when 15 min is less than 40 min?' },
            back: { vi: 'Mượn 1 giờ = 60 phút để đổi 17:15 thành 16 giờ 75 phút, rồi trừ được 10 giờ 35 phút.', en: 'Borrow 1 hour = 60 min to rewrite 17:15 as 16:75, then subtract to get 10 h 35 min.' } },
          { id: 's3dl-r4', front: { vi: 'Giả sử hôm nay Đà Nẵng sáng 12 giờ 45 phút, Hà Nội sáng 13 giờ 15 phút. Hà Nội sáng lâu hơn bao nhiêu phút?', en: 'Assume Da Nang has 12 h 45 min of daylight and Hanoi has 13 h 15 min. How many minutes longer is Hanoi?' },
            back: { vi: 'Đổi 13 giờ 15 phút thành 12 giờ 75 phút rồi trừ 12 giờ 45 phút, được 30 phút.', en: 'Rewrite 13 h 15 min as 12 h 75 min, then subtract 12 h 45 min to get 30 minutes.' } },
          { id: 's3dl-r5', front: { vi: 'Nếu Mặt Trời mọc sớm hơn 15 phút và lặn muộn hơn 15 phút, ban ngày dài thêm mấy phút?', en: 'If sunrise is 15 min earlier and sunset is 15 min later, how much longer is daylight?' },
            back: { vi: 'Ban ngày dài thêm 15 + 15 = 30 phút (nửa giờ).', en: 'Daylight grows by 15 + 15 = 30 minutes (half an hour).' } }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
