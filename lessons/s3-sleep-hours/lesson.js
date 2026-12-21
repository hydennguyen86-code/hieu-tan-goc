/* s3-sleep-hours - Con ngủ đủ mấy giờ? (Liên môn TNXH 3 Cơ quan thần kinh x Toán 3 Xem đồng hồ).
 * Original text, problems and figures; aligned with CT GDPT 2018 (TT 32/2018/TT-BGDĐT).
 * Sleep recommendation for ages 6-12 (9-12 hours/night): American Academy of Sleep Medicine (AASM, 2016).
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

  function clockFace(cx, cy, r, hour) {
    var s = '<circle cx="' + cx + '" cy="' + cy + '" r="' + r + '" fill="#fff" stroke="' + INK + '" stroke-width="2.6"/>';
    for (var i = 0; i < 12; i++) {
      var a = (i * 30 - 90) * Math.PI / 180;
      var x1 = cx + (r - 8) * Math.cos(a), y1 = cy + (r - 8) * Math.sin(a);
      var x2 = cx + (r - 2) * Math.cos(a), y2 = cy + (r - 2) * Math.sin(a);
      s += seg(x1, y1, x2, y2, INK, i % 3 === 0 ? 2.6 : 1.5);
    }
    var ha = ((hour % 12) * 30 - 90) * Math.PI / 180;
    s += seg(cx, cy, cx, cy - r * 0.72, BLUE, 3);
    s += seg(cx, cy, cx + r * 0.48 * Math.cos(ha), cy + r * 0.48 * Math.sin(ha), RED, 4.2);
    s += '<circle cx="' + cx + '" cy="' + cy + '" r="3.5" fill="' + INK + '"/>';
    return s;
  }

  /* Hook figure: Bedtime 20:00 (8 PM) -> Wake 7:00 AM */
  var figHook = card(
    '<rect x="12" y="12" width="180" height="214" rx="14" fill="' + FILL.purple + '" stroke="' + PURPLE + '" stroke-width="2.2"/>' +
    clockFace(102, 86, 52, 8) +
    B(102, 166, 'Ngủ: 20 giờ', 'Bed: 8:00 PM', 18, PURPLE) +
    '<rect x="208" y="12" width="180" height="214" rx="14" fill="' + FILL.yellow + '" stroke="' + ORANGE + '" stroke-width="2.2"/>' +
    clockFace(298, 86, 52, 7) +
    B(298, 166, 'Dậy: 7 giờ', 'Wake: 7:00 AM', 18, ORANGE), 238);

  /* Why chain 1: Split across midnight (20 -> 24 = 4h, 0 -> 7 = 7h, total 11h) */
  var picSplit = card(
    '<rect x="12" y="14" width="376" height="96" rx="12" fill="' + FILL.blue + '" stroke="' + BLUE + '" stroke-width="2.2"/>' +
    '<rect x="24" y="34" width="150" height="52" rx="8" fill="' + FILL.purple + '" stroke="' + PURPLE + '" stroke-width="2"/>' +
    F(99, 67, '20 → 24: 4h', PURPLE, 18) +
    '<rect x="184" y="34" width="188" height="52" rx="8" fill="' + FILL.green + '" stroke="' + GREEN + '" stroke-width="2"/>' +
    F(278, 67, '0 → 7: 7h', GREEN, 18) +
    '<rect x="12" y="124" width="376" height="98" rx="12" fill="' + FILL.yellow + '" stroke="' + ORANGE + '" stroke-width="2.2"/>' +
    B(200, 154, 'Tách qua 24 giờ rồi cộng:', 'Split at midnight & add:', 18, ORANGE) +
    F(200, 206, '4 + 7 = 11 giờ', INK, 20), 234);

  /* Why chain 2: Ages 6-12 need 9-12 hours for the brain */
  var picBrain = card(
    '<rect x="12" y="10" width="376" height="104" rx="12" fill="' + FILL.green + '" stroke="' + GREEN + '" stroke-width="2.2"/>' +
    B(200, 36, '6–12 tuổi: ngủ 9–12 giờ', 'Ages 6–12: 9–12 hours', 18, GREEN) +
    B(200, 86, 'Não nghỉ ngơi, nhớ bài tốt', 'Brain rests & learns well', 18, INK) +
    '<rect x="12" y="124" width="376" height="104" rx="12" fill="' + FILL.red + '" stroke="' + RED + '" stroke-width="2.2"/>' +
    B(200, 150, 'Thiếu ngủ: mệt, khó tập trung', 'Too little sleep: tired, unfocused', 18, RED) +
    B(200, 200, 'Tắt màn hình trước khi ngủ', 'Turn off screens early', 18, INK), 242);

  /* Connect figure: Binh sleeps 22:00 (10 PM) to 6:00 AM */
  var picConnectClock = card(
    '<rect x="12" y="12" width="180" height="214" rx="14" fill="' + FILL.blue + '" stroke="' + BLUE + '" stroke-width="2.2"/>' +
    clockFace(102, 86, 52, 10) +
    B(102, 166, 'Ngủ: 22 giờ', 'Bed: 10:00 PM', 18, BLUE) +
    '<rect x="208" y="12" width="180" height="214" rx="14" fill="' + FILL.green + '" stroke="' + GREEN + '" stroke-width="2.2"/>' +
    clockFace(298, 86, 52, 6) +
    B(298, 166, 'Dậy: 6 giờ', 'Wake: 6:00 AM', 18, GREEN), 238);

  /* Apply figure: Sleep schedule table of 3 pupils (assumed) */
  var figApply = card(
    '<rect x="12" y="12" width="376" height="222" rx="12" fill="#fff" stroke="' + PURPLE + '" stroke-width="2.2"/>' +
    '<rect x="12" y="12" width="376" height="58" rx="10" fill="' + FILL.purple + '"/>' +
    seg(12, 70, 388, 70, PURPLE, 2) + seg(12, 124, 388, 124, '#cbd5e1', 1.5) + seg(12, 178, 388, 178, '#cbd5e1', 1.5) +
    seg(118, 12, 118, 234, '#cbd5e1', 1.8) + seg(254, 12, 254, 234, '#cbd5e1', 1.8) +
    B(65, 36, 'Bạn', 'Pupil', 18, PURPLE) + B(186, 36, 'Đi ngủ', 'Bedtime', 18, BLUE) + B(321, 36, 'Thức dậy', 'Wake up', 18, ORANGE) +
    F(65, 104, 'An', INK, 20) + F(186, 104, '21:00', BLUE, 20) + F(321, 104, '6:00', ORANGE, 20) +
    F(65, 158, 'Bình', INK, 20) + F(186, 158, '20:00', BLUE, 20) + F(321, 158, '6:00', ORANGE, 20) +
    F(65, 212, 'Chi', INK, 20) + F(186, 212, '22:00', BLUE, 20) + F(321, 212, '6:00', ORANGE, 20), 248);

  /* Summary concept map (480 x 620) */
  var figMap = (function () {
    var s = '<svg viewBox="0 0 480 620" xmlns="http://www.w3.org/2000/svg"><rect width="480" height="620" fill="#f8fafc"/>';
    function cell(x, y, stroke) { return '<rect x="' + x + '" y="' + y + '" width="225" height="208" rx="18" fill="#fff" stroke="' + stroke + '" stroke-width="3"/>'; }
    s += '<rect x="30" y="10" width="420" height="76" rx="18" fill="#ede9fe" stroke="' + PURPLE + '" stroke-width="4"/>' +
      T(240, 42, 'NGỦ ĐỦ GIẤC & ĐỒNG HỒ', 'SLEEP HOURS & CLOCK', { size: 20, weight: 800, fill: '#5b21b6' });
    s += cell(10, 100, PURPLE) + B(122, 140, 'Đếm qua nửa đêm', 'Count past midnight', 18, PURPLE) +
      B(122, 196, 'Đến 24 giờ trước', 'Count to 24:00 first', 18, INK) +
      B(122, 252, 'Rồi cộng giờ sáng', 'Then add morning', 18, BLUE);
    s += cell(245, 100, GREEN) + B(357, 140, 'Mức ngủ 6–12 tuổi', 'Ages 6–12 sleep', 18, GREEN) +
      F(357, 206, '9–12 giờ / đêm', GREEN, 20) +
      B(357, 252, 'Đều đặn mỗi tối', 'Every single night', 18, INK);
    s += cell(10, 322, BLUE) + B(122, 362, 'Bảo vệ hệ thần kinh', 'Protect the brain', 18, BLUE) +
      B(122, 418, 'Não nghỉ, học tốt', 'Brain rests well', 18, INK) +
      B(122, 474, 'Đỡ mệt mỏi', 'Less tired', 18, GREEN);
    s += cell(245, 322, ORANGE) + B(357, 362, 'Thói quen tốt', 'Good habits', 18, ORANGE) +
      B(357, 418, 'Tắt điện thoại sớm', 'Screens off early', 18, INK) +
      B(357, 474, 'Ngủ đúng giờ', 'Regular bedtime', 18, BLUE);
    s += '<rect x="24" y="548" width="432" height="58" rx="14" fill="#fef2f2" stroke="' + RED + '" stroke-width="3"/>' +
      cross(40, 569) + B(258, 572, 'Không lấy 20 − 7 = 13 giờ!', 'Never subtract 20 − 7 = 13 h!', 18, RED);
    return s + '</svg>';
  })();

  /* Key point cards (Grade 3: keyPoint <= 8 words) */
  var kpSplit = card(B(200, 62, 'Tách qua 24 giờ rồi cộng', 'Split at 24:00 then add', 20, PURPLE) +
    B(200, 134, '20→24 (4h) + 0→7 (7h) = 11h', '20→24 (4h) + 0→7 (7h) = 11h', 18, INK), 210);
  var kpNeed = card(B(200, 62, 'Trẻ 6–12 tuổi ngủ 9–12 giờ', 'Ages 6–12 need 9–12 hours', 20, GREEN) +
    B(200, 134, 'Ngủ đều mỗi đêm mới khoẻ', 'Consistent sleep every night', 18, INK), 210);
  var kpBrain = card(B(200, 62, 'Ngủ giúp não nghỉ ngơi', 'Sleep rests the brain', 20, BLUE) +
    B(200, 134, 'Hôm sau tỉnh táo, nhớ lâu', 'Alert and sharp next day', 18, INK), 210);
  var kpScreen = card(B(200, 62, 'Tắt điện thoại trước khi ngủ', 'Screens off before bedtime', 20, RED) +
    B(200, 134, 'Dễ ngủ sâu và dậy đúng giờ', 'Easier deep sleep', 18, INK), 210);

  KL.registerLesson({
    id: 's3-sleep-hours',
    version: 2,
    minutes: 20,
    summary: {
      vi: 'Con đi ngủ lúc 20 giờ và dậy lúc 7 giờ sáng: tính thế nào để biết não đã được ngủ đủ giấc chưa?',
      en: 'You go to bed at 8 PM and wake at 7 AM: how do you count the hours to check if your brain got enough sleep?'
    },

    terms: [
      { vi: 'cơ quan thần kinh', en: 'nervous system', note: { vi: 'não và dây thần kinh cần giấc ngủ để nghỉ ngơi, phục hồi', en: 'brain and nerves that need sleep to rest and recharge' } },
      { vi: 'nửa đêm (24 giờ)', en: 'midnight (24:00)', note: { vi: 'mốc chuyển ngày giúp tách khoảng thời gian ngủ thành hai đoạn', en: 'the turn of the day used to split overnight sleep into two parts' } },
      { vi: 'ngủ đủ giấc', en: 'enough sleep', note: { vi: 'trẻ 6–12 tuổi cần ngủ khoảng 9–12 giờ mỗi đêm (AASM 2016)', en: 'ages 6–12 need about 9–12 hours per night (AASM 2016)' } },
      { vi: 'giờ 24', en: '24-hour clock', note: { vi: '20 giờ là 8 giờ tối, 21 giờ là 9 giờ tối, 22 giờ là 10 giờ tối', en: '20:00 is 8 PM, 21:00 is 9 PM, 22:00 is 10 PM' } }
    ],

    videos: [
      { kind: 'video', lang: 'vi', source: 'YouTube', verified: '2026-12-17',
        title: { vi: 'Lợi ích giấc ngủ đủ đối với não bộ (Vinmec)', en: 'Why enough sleep helps your brain (Vinmec)' },
        url: 'https://www.youtube.com/watch?v=oSrjFejFPp0' },
      { kind: 'video', lang: 'vi', source: 'YouTube', verified: '2026-12-17',
        title: { vi: 'Khám phá hoạt động của hệ thần kinh', en: 'How the nervous system works' },
        url: 'https://www.youtube.com/watch?v=kqgViHyDW9k' },
      { kind: 'video', lang: 'vi', source: 'YouTube', verified: '2026-12-17',
        title: { vi: 'Thói quen tốt để có giấc ngủ ngon (AloBacsi)', en: 'Healthy habits for good sleep (AloBacsi)' },
        url: 'https://www.youtube.com/watch?v=dU7yLBo2iII' },
      { kind: 'search', lang: 'en', source: 'YouTube',
        title: { vi: 'Não bộ làm gì khi chúng ta ngủ? (tiếng Anh)', en: 'Why do we need sleep for kids science' },
        url: 'https://www.youtube.com/results?search_query=' + encodeURIComponent('why do we need sleep kids science brain') },
      { kind: 'search', lang: 'en', source: 'YouTube',
        title: { vi: 'Tính khoảng thời gian qua nửa đêm (tiếng Anh)', en: 'Elapsed time across midnight for kids' },
        url: 'https://www.youtube.com/results?search_query=' + encodeURIComponent('elapsed time across midnight clock math grade 3') }
    ],

    steps: {
      hook: {
        scenario: {
          vi: 'Bạn Nam đi ngủ lúc 20 giờ (8 giờ tối) và thức dậy lúc 7 giờ sáng hôm sau.',
          en: 'Nam goes to bed at 20:00 (8:00 PM) and wakes up at 7:00 AM the next morning.'
        },
        figure: {
          svg: figHook,
          alt: { vi: 'Đồng hồ bên trái chỉ 20 giờ (8 giờ tối), đồng hồ bên phải chỉ 7 giờ sáng.', en: 'Left clock shows 8:00 PM (20:00); right clock shows 7:00 AM.' }
        },
        prompt: { vi: 'Bạn Nam nhẩm nhanh: "20 trừ 7 bằng 13 giờ, tớ ngủ 13 giờ!" Cách tính của Nam có đúng không?', en: 'Nam calculates "20 minus 7 is 13 hours!" Is Nam\'s subtraction correct?' },
        options: [
          { text: { vi: 'Sai, phải đếm qua mốc 24 giờ', en: 'No, count across midnight first' } },
          { text: { vi: 'Đúng, chỉ cần lấy số lớn trừ bé', en: 'Yes, subtract small from large' } },
          { text: { vi: 'Sai, phải lấy 20 cộng 7 bằng 27', en: 'No, add 20 and 7 to get 27' } }
        ],
        answer: 0,
        reveal: {
          vi: '**Sai!** Giấc ngủ đi qua nửa đêm (24 giờ): từ 20 giờ đến 24 giờ là **4 giờ**, từ 0 giờ đến 7 giờ là **7 giờ**. Tổng là `4 + 7 = 11 giờ` — nằm trong mức 9–12 giờ của trẻ 6–12 tuổi!',
          en: '**No!** Sleep crosses midnight (24:00): from 20:00 to 24:00 is **4 hours**, plus **7 hours** after midnight = **11 hours** — right in the 9–12 hour range!'
        }
      },

      explore: {
        intro: {
          vi: 'Chọn giờ đi ngủ và giờ thức dậy để xem số giờ ngủ qua nửa đêm, kiểm tra xem đã đủ 9–12 giờ cho não nghỉ ngơi chưa.',
          en: 'Pick a bedtime and wake-up time to see overnight hours and check if the brain gets 9–12 hours of sleep.'
        },
        widget: 's3-sleep-hours/sleep-clock',
        tasks: [
          { id: 'try-enough', auto: true, text: { vi: 'Chọn một cặp giờ đi ngủ và dậy cho đủ 9–12 giờ.', en: 'Pick a bedtime and wake time giving 9–12 hours.' } },
          { id: 'try-short', auto: true, text: { vi: 'Thử đi ngủ muộn (từ 22 giờ trở đi) để thấy số giờ chưa đủ.', en: 'Try a late bedtime (22:00 or later) to see too few hours.' } },
          { id: 'check-9h', auto: true, text: { vi: 'Trả lời đúng số giờ ngủ từ 20 giờ đến 7 giờ sáng.', en: 'Answer the sleep hours from 20:00 to 7:00 AM.' } },
          { id: 'check-enough', auto: true, text: { vi: 'Kiểm tra xem ngủ từ 23 giờ đến 6 giờ sáng có đủ giấc không.', en: 'Check whether 23:00 to 6:00 AM is enough sleep.' } }
        ]
      },

      why: {
        blocks: [
          { type: 'text', text: {
            vi: 'Đếm giờ qua mốc 24 giờ giúp con biết mình có ngủ đủ 9–12 giờ để bảo vệ não không.',
            en: 'Counting across midnight lets you check if you get 9–12 hours to protect your brain.'
          } },
          { type: 'chain', title: { vi: 'Đếm qua nửa đêm và bảo vệ não', en: 'Count past midnight & protect the brain' }, items: [
            { svg: picSplit, alt: { vi: 'Tách qua 24 giờ: 20 đến 24 là 4 giờ, 0 đến 7 là 7 giờ, tổng 11 giờ.', en: 'Split at 24:00: 4 h before midnight plus 7 h after = 11 h.' },
              text: { vi: 'Tách qua **24 giờ**: đếm đến 24 giờ rồi cộng giờ sáng.', en: 'Split at **midnight**: count to 24:00 then add morning hours.' } },
            { svg: picBrain, alt: { vi: 'Trẻ 6–12 tuổi cần ngủ 9–12 giờ; ngủ ít hơn gây mệt, tắt màn hình sớm.', en: 'Ages 6–12 need 9–12 hours; less causes tiredness; screens off early.' },
              text: { vi: 'Trẻ 6–12 tuổi nên ngủ **9–12 giờ** để não nghỉ ngơi.', en: 'Ages 6–12 need **9–12 hours** so the brain can rest.' } }
          ] },
          { type: 'check', question: { id: 's3sh-c1', type: 'mcq',
            prompt: { vi: 'Bé An đi ngủ lúc 21 giờ và dậy lúc 6 giờ sáng. An đã ngủ mấy giờ?', en: 'An goes to bed at 21:00 and wakes at 6:00 AM. How many hours did An sleep?' },
            options: [
              { text: { vi: '9 giờ', en: '9 hours' }, correct: true, feedback: { vi: 'Chuẩn! 21 → 24 giờ là 3 giờ; 3 + 6 = 9 giờ.', en: 'Right! 21:00 to 24:00 is 3 h; 3 + 6 = 9 hours.' } },
              { text: { vi: '15 giờ', en: '15 hours' }, feedback: { vi: 'Không lấy 21 − 6 = 15 vì giấc ngủ đi qua 24 giờ (nửa đêm).', en: 'Do not subtract 21 − 6; sleep crosses midnight.' } },
              { text: { vi: '6 giờ', en: '6 hours' }, feedback: { vi: '6 giờ mới là phần từ nửa đêm đến sáng; quên 3 giờ trước nửa đêm.', en: '6 hours only counts after midnight; add the 3 hours before.' } },
              { text: { vi: '27 giờ', en: '27 hours' }, feedback: { vi: 'Một ngày đêm chỉ có 24 giờ, không cộng 21 + 6.', en: 'A full day is only 24 hours; do not add 21 + 6.' } }
            ],
            explain: { vi: 'Từ 21 giờ đến 24 giờ là 3 giờ, cộng 6 giờ sáng được 9 giờ.', en: '3 hours before midnight plus 6 hours after equals 9 hours.' } } },
          { type: 'callout', kind: 'tip', text: {
            vi: '**Mẹo ngủ ngon:** Trẻ 6–12 tuổi nên ngủ **9–12 giờ/đêm** (AASM 2016). Tắt điện thoại, ti-vi sớm trước khi ngủ để não dễ nghỉ ngơi.',
            en: '**Sleep tip:** Ages 6–12 need **9–12 hours/night** (AASM 2016). Turn off phones and screens before bed so the brain rests easily.'
          } },
          { type: 'check', question: { id: 's3sh-c2', type: 'mcq',
            prompt: { vi: 'Thói quen nào sau đây giúp cơ quan thần kinh nghỉ ngơi tốt nhất vào ban đêm?', en: 'Which habit best helps your nervous system rest at night?' },
            options: [
              { text: { vi: 'Tắt điện thoại, ngủ đúng giờ', en: 'Screens off, regular bedtime' }, correct: true, feedback: { vi: 'Đúng! Tránh ánh sáng màn hình và ngủ đúng giờ giúp não ngủ sâu.', en: 'Right! Avoiding screens and keeping a regular bedtime helps deep sleep.' } },
              { text: { vi: 'Xem điện thoại đến 23 giờ mới ngủ', en: 'Watch phone until 11 PM nightly' }, feedback: { vi: 'Ánh sáng màn hình làm khó ngủ và gây thiếu giấc.', en: 'Screen light delays sleep and reduces total hours.' } },
              { text: { vi: 'Thức khuya cả tuần rồi ngủ bù', en: 'Stay up late, sleep in weekends' }, feedback: { vi: 'Ngủ bù cuối tuần không thay được giấc ngủ đều đặn mỗi đêm.', en: 'Weekend catch-up does not replace steady nightly sleep.' } },
              { text: { vi: 'Uống nhiều nước ngọt có ga tối muộn', en: 'Drink fizzy soda late at night' }, feedback: { vi: 'Đồ ngọt có ga vào tối muộn làm khó ngủ và hại răng.', en: 'Late sugary drinks make it harder to fall asleep.' } }
            ],
            explain: { vi: 'Tắt màn hình sớm và ngủ đúng giờ giúp não nghỉ ngơi và học tập tốt hơn.', en: 'Turning off screens early and sleeping on time helps the brain rest well.' } } }
        ]
      },

      summary: {
        figure: {
          svg: figMap,
          alt: { vi: 'Sơ đồ 4 ô: đếm qua 24 giờ, mức ngủ 9-12 giờ tuổi 6-12, bảo vệ hệ thần kinh, tắt màn hình sớm.', en: 'Four-box map: count past 24:00, 9-12 h for ages 6-12, protect nervous system, screens off early.' },
          caption: { vi: 'Tóm tắt cách tính giờ ngủ qua nửa đêm và giữ giấc ngủ đủ cho não.', en: 'Summary of counting overnight sleep hours and healthy rest.' }
        },
        keyPoints: [
          { svg: kpSplit, alt: { vi: 'Tách qua 24 giờ rồi cộng.', en: 'Split at midnight then add.' },
            text: { vi: 'Tách qua 24 giờ rồi cộng.', en: 'Split at midnight then add.' } },
          { svg: kpNeed, alt: { vi: 'Trẻ 6-12 tuổi ngủ 9-12 giờ.', en: 'Ages 6-12 need 9-12 hours.' },
            text: { vi: 'Trẻ 6–12 tuổi ngủ 9–12 giờ.', en: 'Ages 6–12 need 9–12 hours.' } },
          { svg: kpBrain, alt: { vi: 'Ngủ đủ giúp não nghỉ ngơi.', en: 'Enough sleep rests the brain.' },
            text: { vi: 'Ngủ đủ giúp não nghỉ ngơi.', en: 'Enough sleep rests the brain.' } },
          { svg: kpScreen, alt: { vi: 'Tắt điện thoại trước khi ngủ.', en: 'Turn off screens before bed.' },
            text: { vi: 'Tắt điện thoại trước khi ngủ.', en: 'Turn off screens before bed.' } }
        ],
        links: [
          { lesson: 's3-nervous', note: { vi: 'Bài Cơ quan thần kinh giải thích vì sao não cần nghỉ ngơi đủ giấc mỗi đêm.', en: 'Nervous system explains why the brain needs enough nightly rest.' } },
          { lesson: 'm3-clock', note: { vi: 'Bài Xem đồng hồ giúp con đọc đúng giờ tối (20, 21, 22 giờ) và tính khoảng thời gian.', en: 'Clocks helps you read evening hours (20:00, 21:00, 22:00) and elapsed time.' } }
        ]
      },

      practice: {
        questions: [
          { id: 's3sh-p1', type: 'mcq', kind: 'connect',
            figure: {
              svg: picConnectClock,
              alt: { vi: 'Đồng hồ trái: ngủ 22 giờ (10 giờ tối). Đồng hồ phải: dậy 6 giờ sáng.', en: 'Left clock: bedtime 22:00 (10 PM). Right clock: wake 6:00 AM.' }
            },
            prompt: { vi: 'Nhìn hai đồng hồ trên: bạn Bình ngủ từ 22 giờ đến 6 giờ sáng. Bình ngủ mấy giờ và có đủ giấc không?', en: 'Look at both clocks: Binh sleeps from 22:00 to 6:00 AM. How many hours, and is it enough?' },
            options: [
              { text: { vi: '8 giờ, chưa đủ giấc', en: '8 hours, not enough' }, correct: true, feedback: { vi: 'Chuẩn! (24 − 22) + 6 = 8 giờ, ít hơn mức khuyến nghị 9–12 giờ.', en: 'Right! (24 − 22) + 6 = 8 hours, below the 9–12 hour range.' } },
              { text: { vi: '16 giờ, thừa giấc rồi', en: '16 hours, too much' }, feedback: { vi: 'Không lấy 22 − 6 = 16; tách qua 24 giờ: 2 + 6 = 8 giờ.', en: 'Do not subtract 22 − 6; count across midnight: 2 + 6 = 8 h.' } },
              { text: { vi: '10 giờ, vừa đủ giấc', en: '10 hours, enough' }, feedback: { vi: 'Từ 22 giờ đến 24 giờ chỉ có 2 giờ; 2 + 6 = 8 giờ.', en: '22:00 to 24:00 is 2 hours; 2 + 6 = 8 hours.' } },
              { text: { vi: '8 giờ, đã đủ giấc rồi', en: '8 hours, enough' }, feedback: { vi: '8 giờ tính đúng nhưng trẻ 6–12 tuổi nên ngủ 9–12 giờ mỗi đêm.', en: '8 hours is right, but ages 6–12 need 9–12 hours.' } }
            ],
            explain: { vi: 'Từ 22 giờ đến 24 giờ là 2 giờ, cộng 6 giờ sáng bằng 8 giờ (< 9 giờ nên chưa đủ).', en: '2 hours before midnight plus 6 after = 8 hours (below 9 hours).' } },

          { id: 's3sh-p2', type: 'numeric', kind: 'compute',
            prompt: { vi: 'Bé Chi đi ngủ lúc 20 giờ (8 giờ tối) và thức dậy lúc 6 giờ sáng hôm sau. Chi ngủ được mấy giờ?', en: 'Chi goes to bed at 20:00 (8 PM) and wakes at 6:00 AM. How many hours did Chi sleep?' },
            answer: 10, tolerance: 0, unit: { vi: 'giờ', en: 'hours' },
            commonErrors: [
              { value: 14, feedback: { vi: 'Không trừ thẳng 20 cho 6! Đếm từ 20 giờ đến nửa đêm là 4 giờ, rồi cộng thêm 6 giờ sáng.', en: 'Do not subtract 20 − 6! Count 4 hours to midnight, then add 6 morning hours.' } }
            ],
            wrongFeedback: { vi: 'Tách qua 24 giờ: từ 20 giờ đến 24 giờ là 4 giờ, rồi cộng thêm 6 giờ.', en: 'Split at 24:00: (24 − 20) + 6.' },
            explain: { vi: 'Từ 20 giờ đến 24 giờ là 4 giờ; cộng thêm 6 giờ sáng cho ra tổng số giờ ngủ.', en: 'Four hours before midnight plus six morning hours give the total sleep.' } },

          { id: 's3sh-p3', type: 'mcq', kind: 'find-error',
            prompt: { vi: 'Minh tính thời gian ngủ từ 21 giờ đến 6 giờ sáng bằng phép trừ: 21 − 6 = 15 giờ. Minh sai ở đâu?', en: 'Minh calculates sleep from 21:00 to 6:00 AM as 21 − 6 = 15 hours. What is the mistake?' },
            options: [
              { text: { vi: 'Trừ thẳng mà quên qua 24 giờ', en: 'Subtracted without crossing 24:00' }, correct: true, feedback: { vi: 'Chính xác! Vì 6 giờ là sáng hôm sau nên phải đếm (24 − 21) + 6 = 9 giờ.', en: 'Exact! 6:00 AM is the next day, so count (24 − 21) + 6 = 9 hours.' } },
              { text: { vi: 'Tính sai phép trừ 21 − 6', en: 'Did 21 − 6 arithmetic wrong' }, feedback: { vi: '21 − 6 = 15 đúng về phép trừ, nhưng chọn sai phép tính khi qua nửa đêm.', en: '21 − 6 = 15 is fine arithmetic, but wrong method across midnight.' } },
              { text: { vi: 'Quên cộng thêm 12 giờ nữa', en: 'Forgot to add 12 more hours' }, feedback: { vi: 'Nếu cộng thêm 12 giờ sẽ ra 27 giờ, dài hơn cả một ngày đêm.', en: 'Adding 12 hours gives 27 hours, longer than a day.' } },
              { text: { vi: 'Không sai, 15 giờ là đúng', en: 'No mistake, 15 hours is right' }, feedback: { vi: 'Từ 9 giờ tối đến 6 giờ sáng chỉ có 9 giờ, không phải 15 giờ.', en: '9 PM to 6 AM is 9 hours, not 15.' } }
            ],
            explain: { vi: 'Khi thời gian đi qua nửa đêm (24 giờ), không trừ thẳng mà tính (24 − 21) + 6 = 9 giờ.', en: 'Across midnight, compute (24 − 21) + 6 = 9 hours instead of 21 − 6.' } },

          { id: 's3sh-p4', type: 'numeric', kind: 'compute',
            prompt: { vi: 'Hoa ngủ 10 giờ mỗi đêm (21 giờ đến 7 giờ sáng), còn Lan ngủ 8 giờ (22 giờ đến 6 giờ sáng). Hoa ngủ nhiều hơn Lan mấy giờ?', en: 'Hoa sleeps 10 hours (21:00 to 7:00 AM) and Lan sleeps 8 hours (22:00 to 6:00 AM). How many more hours does Hoa sleep?' },
            answer: 2, tolerance: 0, unit: { vi: 'giờ', en: 'hours' },
            commonErrors: [
              { value: 18, feedback: { vi: 'Hỏi nhiều hơn mấy giờ thì lấy số giờ của Hoa trừ số giờ của Lan, không cộng lại.', en: 'To find how many more hours, subtract Lan\'s hours from Hoa\'s, do not add.' } }
            ],
            wrongFeedback: { vi: 'Lấy 10 trừ 8.', en: 'Subtract 8 from 10.' },
            explain: { vi: 'Hiệu giữa 10 giờ của Hoa và 8 giờ của Lan cho biết số giờ chênh lệch.', en: 'Subtracting Lan\'s 8 hours from Hoa\'s 10 hours gives the difference.' } },

          { id: 's3sh-p5', type: 'mcq', kind: 'what-if',
            prompt: { vi: 'Ngày đi học Minh chỉ ngủ 7 giờ mỗi đêm rồi định "chủ nhật ngủ bù 12 giờ là đủ cho não". Cách đó có ổn không?', en: 'Minh sleeps only 7 hours on school nights and plans to catch up with 12 hours on Sunday. Is that enough for the brain?' },
            options: [
              { text: { vi: 'Không, não cần ngủ đủ mỗi đêm', en: 'No, the brain needs daily rest' }, correct: true, feedback: { vi: 'Đúng! Thiếu ngủ các ngày đi học làm mệt mỏi, khó tập trung; ngủ bù không thay thế được.', en: 'Right! Weekday sleep loss causes fatigue; weekend catch-up cannot replace nightly rest.' } },
              { text: { vi: 'Ổn, miễn tổng tuần đủ là được', en: 'Yes, weekly total is all needed' }, feedback: { vi: 'Não cần phục hồi đều đặn hằng đêm, không thể dồn vào một ngày.', en: 'The brain needs steady nightly rest, not all packed into one day.' } },
              { text: { vi: 'Rất tốt, học sinh chỉ cần 7 giờ', en: 'Great, kids only need 7 hours' }, feedback: { vi: 'Trẻ 6–12 tuổi nên ngủ 9–12 giờ mỗi đêm.', en: 'Ages 6–12 need 9–12 hours every night.' } },
              { text: { vi: 'Ổn nếu xem điện thoại trước ngủ', en: 'Fine if watching phone in bed' }, feedback: { vi: 'Xem điện thoại trước khi ngủ càng làm khó ngủ hơn.', en: 'Watching screens before bed makes sleep even worse.' } }
            ],
            explain: { vi: 'Cơ quan thần kinh cần được nghỉ ngơi đủ 9–12 giờ đều đặn mỗi đêm, không nên thiếu ngủ rồi ngủ bù.', en: 'The brain needs 9–12 hours consistently each night rather than catching up on weekends.' } }
        ]
      },

      apply: {
        intro: {
          vi: 'Quan sát bảng giờ ngủ giả sử của ba bạn An, Bình, Chi trên hình rồi trả lời 3 câu hỏi.',
          en: 'Read the assumed sleep table for An, Binh, and Chi above and answer 3 questions.'
        },
        figure: {
          svg: figApply,
          alt: { vi: 'Bảng giờ ngủ giả sử: An 21:00-6:00, Bình 20:00-6:00, Chi 22:00-6:00.', en: 'Assumed sleep table: An 21:00-6:00, Binh 20:00-6:00, Chi 22:00-6:00.' }
        },
        questions: [
          { id: 's3sh-a1', type: 'numeric', kind: 'real-world',
            prompt: { vi: 'Theo bảng trên, bạn Bình đi ngủ lúc 20:00 và dậy lúc 6:00 sáng. Bình ngủ được mấy giờ?', en: 'From the table, Binh sleeps from 20:00 to 6:00 AM. How many hours is that?' },
            answer: 10, tolerance: 0, unit: { vi: 'giờ', en: 'hours' },
            commonErrors: [
              { value: 14, feedback: { vi: 'Không trừ thẳng 20 − 6; tính (24 − 20) + 6 = 10 giờ.', en: 'Do not do 20 − 6; compute (24 − 20) + 6 = 10 hours.' } }
            ],
            wrongFeedback: { vi: 'Tính (24 − 20) + 6.', en: 'Compute (24 − 20) + 6.' },
            explain: { vi: '(24 − 20) + 6 = 4 + 6 = 10 (giờ).', en: '(24 − 20) + 6 = 10 hours.' } },

          { id: 's3sh-a2', type: 'numeric', kind: 'real-world',
            prompt: { vi: 'Bạn Bình ngủ 10 giờ, còn bạn Chi ngủ từ 22:00 đến 6:00 (8 giờ). Bình ngủ nhiều hơn Chi mấy giờ?', en: 'Binh sleeps 10 hours and Chi sleeps from 22:00 to 6:00 (8 hours). How many more hours does Binh sleep?' },
            answer: 2, tolerance: 0, unit: { vi: 'giờ', en: 'hours' },
            commonErrors: [
              { value: 18, feedback: { vi: 'Tìm hơn kém thì trừ: 10 − 8 = 2 giờ.', en: 'Subtract 10 − 8 = 2 hours.' } }
            ],
            wrongFeedback: { vi: 'Lấy 10 trừ 8.', en: 'Subtract 8 from 10.' },
            explain: { vi: '10 − 8 = 2 (giờ).', en: '10 − 8 = 2 hours.' } },

          { id: 's3sh-a3', type: 'mcq', kind: 'real-world',
            prompt: { vi: 'Trong ba bạn An (9 giờ), Bình (10 giờ), Chi (8 giờ), bạn nào ngủ CHƯA đủ mức 9–12 giờ?', en: 'Among An (9 h), Binh (10 h), and Chi (8 h), who did NOT get 9–12 hours of sleep?' },
            options: [
              { text: { vi: 'Chi (8 giờ)', en: 'Chi (8 hours)' }, correct: true, feedback: { vi: 'Đúng! 8 giờ nhỏ hơn 9 giờ nên Chi cần đi ngủ sớm hơn (khoảng 21 giờ).', en: 'Right! 8 hours is under 9, so Chi should go to bed earlier.' } },
              { text: { vi: 'An (9 giờ)', en: 'An (9 hours)' }, feedback: { vi: '9 giờ nằm trong khoảng 9–12 giờ nên An đã ngủ đủ.', en: '9 hours is inside the 9–12 hour range.' } },
              { text: { vi: 'Bình (10 giờ)', en: 'Binh (10 hours)' }, feedback: { vi: '10 giờ nằm đẹp trong khoảng 9–12 giờ.', en: '10 hours is comfortably within 9–12 hours.' } },
              { text: { vi: 'Cả ba bạn đều thiếu ngủ', en: 'All three lacked sleep' }, feedback: { vi: 'An (9 giờ) và Bình (10 giờ) đều đạt mức 9–12 giờ.', en: 'An (9 h) and Binh (10 h) both met 9–12 hours.' } }
            ],
            explain: { vi: 'Chỉ có Chi ngủ 8 giờ (< 9 giờ); An (9 giờ) và Bình (10 giờ) đều đủ giấc.', en: 'Only Chi (8 h) is below 9 hours; An and Binh both got enough.' } }
        ],
        mission: {
          vi: 'Tối nay con ghi lại giờ mình đi ngủ và sáng mai ghi giờ thức dậy, tự tách qua mốc 24 giờ để tính xem mình đã ngủ đủ 9–12 giờ chưa nhé.',
          en: 'Tonight, write down your bedtime and tomorrow\'s wake time, split across midnight, and check if you got 9–12 hours of sleep.'
        }
      },

      review: {
        cards: [
          { id: 's3sh-r1', front: { vi: 'Muốn tính giờ ngủ từ 21 giờ tối đến 6 giờ sáng, ta tính thế nào?', en: 'How do you count sleep hours from 21:00 to 6:00 AM?' },
            back: { vi: 'Tách qua 24 giờ: (24 − 21) + 6 = 3 + 6 = 9 giờ.', en: 'Split at midnight: (24 − 21) + 6 = 9 hours.' } },
          { id: 's3sh-r2', front: { vi: 'Trẻ em 6–12 tuổi nên ngủ bao nhiêu giờ mỗi đêm?', en: 'How many hours per night should ages 6–12 sleep?' },
            back: { vi: 'Khoảng 9 đến 12 giờ mỗi đêm (theo AASM 2016).', en: 'About 9 to 12 hours per night (AASM 2016).' } },
          { id: 's3sh-r3', front: { vi: 'Giấc ngủ đủ có ích gì cho cơ quan thần kinh?', en: 'How does enough sleep help the nervous system?' },
            back: { vi: 'Giúp não nghỉ ngơi, phục hồi để hôm sau tỉnh táo và nhớ bài tốt.', en: 'It lets the brain rest and recharge so you stay alert and learn well.' } },
          { id: 's3sh-r4', front: { vi: 'Vì sao không được lấy 21 − 6 = 15 giờ để tính giờ ngủ?', en: 'Why is 21 − 6 = 15 hours wrong for 21:00 to 6:00 AM?' },
            back: { vi: 'Vì 6 giờ là sáng hôm sau (đã đi qua nửa đêm 24 giờ).', en: 'Because 6:00 AM is the next morning, after midnight (24:00).' } },
          { id: 's3sh-r5', front: { vi: 'Trước khi đi ngủ có nên xem điện thoại trên giường không?', en: 'Should you watch a phone in bed before sleeping?' },
            back: { vi: 'Không, nên tắt màn hình sớm để dễ ngủ sâu và ngủ đủ giấc.', en: 'No, turn off screens early for easier, deeper sleep.' } }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
