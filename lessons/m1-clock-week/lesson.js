/* [Gemini] m1-clock-week · Giờ đúng và các ngày trong tuần (grade 1, Toán).
 * CHỜ ĐỐI CHIẾU SGK: viết theo Chương trình GDPT 2018 (Thông tư 32/2018/TT-BGDĐT). Tên bài, số bài và cách diễn đạt
 * chi tiết chưa đối chiếu với sách giáo khoa Toán 1 (Kết nối tri thức với cuộc sống).
 * Viết cho học sinh 6–7 tuổi chưa đọc trôi: máy đọc to mọi màn hình, mỗi câu có đúng 2 thẻ đáp án có hình.
 * Phạm vi: CHỈ giờ đúng (không nửa giờ, không phút, không "kém"), 7 ngày trong tuần (Thứ Hai đến Chủ nhật),
 * hôm qua liền trước và ngày mai liền sau. Không dùng 12 giờ trong câu hỏi. Không chê giờ ngủ hay giờ dậy.
 * Mọi đồng hồ vẽ bằng công thức góc hình học chính xác từ KL.widgets['m1-clock-week/day'].art.clock.
 * Toàn bộ lời văn, câu hỏi, mô phỏng và hình vẽ SVG đều tự soạn mới hoàn toàn.
 */
(function (root) {
  'use strict';
  var KL = root.KL, T = KL.svg.t, card = KL.svg.card, arrow = KL.svg.arrow;
  var A = KL.widgets['m1-clock-week/day'].art;
  var INK = '#1e293b', GREY = '#475569', BLUE = '#2563eb', ORANGE = '#ea580c', RED = '#dc2626';

  function q(vi, en, say) {
    var o = { vi: vi, en: en };
    if (say) o.say = say;
    return o;
  }
  function searchUrl(s) { return 'https://www.youtube.com/results?search_query=' + encodeURIComponent(s); }
  function pic(inner) { return '<svg viewBox="0 0 160 120" xmlns="http://www.w3.org/2000/svg"><rect width="160" height="120" rx="14" fill="#f8fafc"/>' + inner + '</svg>'; }
  function clockPic(h) {
    return '<svg viewBox="0 0 240 180" xmlns="http://www.w3.org/2000/svg"><rect width="240" height="180" rx="16" fill="#f8fafc"/>' +
      A.clock(120, 90, 82, h, { numSize: 22 }) + '</svg>';
  }
  // Thẻ đồng hồ cho câu "đồng hồ nào": chỉ ghi A, B, không ghi giờ
  function clockAB(h, ch) {
    return '<svg viewBox="0 0 240 180" xmlns="http://www.w3.org/2000/svg"><rect width="240" height="180" rx="16" fill="#f8fafc"/>' +
      A.clock(142, 90, 82, h, { numSize: 22 }) + T(28, 40, ch, ch, { size: 34, weight: 800, fill: BLUE }) + '</svg>';
  }
  function dayCard(vi, en) {
    return pic('<rect x="14" y="16" width="132" height="88" rx="14" fill="#ffffff" stroke="#64748b" stroke-width="3"/>' +
      '<rect x="14" y="16" width="132" height="24" rx="14" fill="#dbeafe"/>' +
      '<rect x="14" y="30" width="132" height="10" fill="#dbeafe"/>' +
      T(80, 70, vi, en, { size: 22, weight: 800, fill: INK }));
  }
  function timeCard(vi, en) {
    return pic('<rect x="14" y="18" width="132" height="84" rx="14" fill="#ffffff" stroke="#64748b" stroke-width="3"/>' +
      T(80, vi === en ? 74 : 62, vi, en, { size: vi === en ? 40 : 26, weight: 800, fill: INK }));
  }
  function kidBook(x, y) {
    // Recognisable child reading a book (head, hair, eyes, smile, torso, arms, open book)
    return '<g class="obj-kid">' +
      '<circle cx="' + x + '" cy="' + (y - 26) + '" r="18" fill="#fcd9b6" stroke="#9a3412" stroke-width="2.2"/>' +
      '<path d="M' + (x - 18) + ',' + (y - 30) + ' Q' + x + ',' + (y - 52) + ' ' + (x + 18) + ',' + (y - 30) + ' Q' + (x + 10) + ',' + (y - 38) + ' ' + (x - 18) + ',' + (y - 30) + ' Z" fill="#1e293b"/>' +
      '<circle cx="' + (x - 6) + '" cy="' + (y - 26) + '" r="2.2" fill="#0f172a"/>' +
      '<circle cx="' + (x + 6) + '" cy="' + (y - 26) + '" r="2.2" fill="#0f172a"/>' +
      '<path d="M' + (x - 5) + ',' + (y - 18) + ' Q' + x + ',' + (y - 13) + ' ' + (x + 5) + ',' + (y - 18) + '" fill="none" stroke="#9a3412" stroke-width="2" stroke-linecap="round"/>' +
      '<rect x="' + (x - 18) + '" y="' + (y - 6) + '" width="36" height="32" rx="10" fill="#60a5fa" stroke="#1d4ed8" stroke-width="2.2"/>' +
      '<path d="M' + (x - 24) + ',' + (y + 18) + ' L' + x + ',' + (y + 24) + ' L' + (x + 24) + ',' + (y + 18) + ' L' + (x + 24) + ',' + (y + 38) + ' L' + x + ',' + (y + 44) + ' L' + (x - 24) + ',' + (y + 38) + ' Z" fill="#fef3c7" stroke="#b45309" stroke-width="2.2"/>' +
      '<line x1="' + x + '" y1="' + (y + 24) + '" x2="' + x + '" y2="' + (y + 44) + '" stroke="#b45309" stroke-width="2"/>' +
      '</g>';
  }

  /* ---------- Figures (400 x H) ---------- */
  // Hook: 3 o'clock afternoon + child reading book
  var figHook = card(
    A.clock(124, 110, 94, 3, { numSize: 22 }) +
    A.sunIcon(312, 50, 18) +
    kidBook(312, 136), 220);

  // Why chain 1: short hand -> hour (2 o'clock), long hand on 12 -> o'clock (10 o'clock)
  var chainShort = card(
    A.clock(114, 110, 92, 2, { numSize: 22 }) +
    arrow(224, 96, 152, 96, ORANGE, 4.5) +
    T(308, 92, 'Kim ngắn', 'Short hand', { size: 26, weight: 800, fill: ORANGE }) +
    T(308, 150, 'chỉ số 2', 'points to 2', { size: 26, weight: 800, fill: INK }), 220);

  var chainLong = card(
    A.clock(114, 110, 92, 10, { numSize: 22 }) +
    arrow(224, 62, 128, 62, BLUE, 4.5) +
    T(308, 86, 'Kim dài', 'Long hand', { size: 26, weight: 800, fill: BLUE }) +
    T(308, 148, 'chỉ số 12', 'points to 12', { size: 26, weight: 800, fill: INK }), 220);

  // Check 1 (w-clock): morning sun + breakfast bowl (no clock leaked!)
  var figCheckMorning = card(
    A.sunIcon(110, 96, 28) +
    '<path d="M236,112 Q240,158 286,158 Q332,158 336,112 Z" fill="#bae6fd" stroke="#475569" stroke-width="3"/>' +
    '<ellipse cx="286" cy="112" rx="50" ry="14" fill="#fef3c7" stroke="#475569" stroke-width="3"/>' +
    '<path d="M272,88 Q266,74 274,62 M294,88 Q288,74 296,62" fill="none" stroke="#94a3b8" stroke-width="3" stroke-linecap="round"/>' +
    T(200, 190, '6 giờ sáng', '6 in the morning', { size: 28, weight: 800, fill: INK }), 236);

  // Why chain 2: 7-day wheel + yesterday / today / tomorrow
  var chainWheel = card(
    A.weekWheel(122, 112, 82, 0, { nodeR: 22 }) +
    T(122, 118, '7 ngày', '7 days', { size: 22, weight: 800, fill: BLUE }) +
    T(308, 92, 'Hết CN', 'After Sun', { size: 26, weight: 800, fill: RED }) +
    T(308, 150, 'lại về T2', 'back to Mon', { size: 26, weight: 800, fill: BLUE }), 224);

  var chainYestTom = card(
    '<rect x="14" y="54" width="110" height="86" rx="12" fill="#f8fafc" stroke="#64748b" stroke-width="2.5"/>' +
    T(69, 94, 'Hôm qua', 'Yesterday', { size: 22, weight: 800, fill: GREY }) +
    '<rect x="145" y="42" width="110" height="108" rx="12" fill="#eff6ff" stroke="#2563eb" stroke-width="3"/>' +
    T(200, 94, 'Hôm nay', 'Today', { size: 24, weight: 800, fill: BLUE }) +
    '<rect x="276" y="54" width="110" height="86" rx="12" fill="#f8fafc" stroke="#64748b" stroke-width="2.5"/>' +
    T(331, 94, 'Ngày mai', 'Tomorrow', { size: 22, weight: 800, fill: GREY }) +
    arrow(143, 98, 126, 98, GREY, 4) + arrow(257, 98, 274, 98, BLUE, 4), 192);

  // Check 2 (w-week): Today Friday -> Tomorrow ?
  var figCheckFri = card(
    '<rect x="26" y="30" width="152" height="138" rx="14" fill="#eff6ff" stroke="#2563eb" stroke-width="3"/>' +
    T(102, 64, 'Hôm nay', 'Today', { size: 22, weight: 700, fill: BLUE }) +
    T(102, 124, 'Thứ Sáu', 'Friday', { size: 26, weight: 800, fill: INK }) +
    arrow(186, 100, 222, 100, BLUE, 5) +
    '<rect x="230" y="30" width="144" height="138" rx="14" fill="#ffffff" stroke="#64748b" stroke-width="3" stroke-dasharray="6 4"/>' +
    T(302, 64, 'Ngày mai', 'Tomorrow', { size: 22, weight: 700, fill: GREY }) +
    T(302, 140, '?', '?', { size: 36, weight: 800, fill: BLUE }), 200);

  // Summary (4 boxes) & 4 keyPoints
  var figSummary = (function () {
    var b = function (x, y) { return '<rect x="' + x + '" y="' + y + '" width="180" height="176" rx="14" fill="#ffffff" stroke="#cbd5e1" stroke-width="2.5"/>'; };
    var s = b(14, 14) +
      '<line x1="56" y1="62" x2="114" y2="62" stroke="' + ORANGE + '" stroke-width="10" stroke-linecap="round"/>' +
      '<line x1="56" y1="94" x2="152" y2="94" stroke="' + BLUE + '" stroke-width="5" stroke-linecap="round"/>' +
      T(104, 146, 'Ngắn chỉ giờ', 'Short: hour', { size: 22, weight: 800, fill: INK });
    s += b(206, 14) +
      '<circle cx="296" cy="72" r="42" fill="#ffffff" stroke="#1e293b" stroke-width="3.5"/>' +
      T(296, 56, '12', '12', { size: 24, weight: 800, fill: BLUE }) +
      '<line x1="296" y1="96" x2="296" y2="62" stroke="' + BLUE + '" stroke-width="5" stroke-linecap="round"/>' +
      '<circle cx="296" cy="96" r="4" fill="#0f172a"/>' +
      T(296, 152, 'Dài ở số 12', 'Long on 12', { size: 22, weight: 800, fill: INK });
    s += b(14, 204) + T(104, 276, '7 ngày', '7 days', { size: 34, weight: 800, fill: BLUE }) +
      T(104, 336, 'một tuần', 'in a week', { size: 22, weight: 800, fill: INK });
    s += b(206, 204) + T(296, 276, 'CN → T2', 'Sun → Mon', { size: 30, weight: 800, fill: RED }) +
      T(296, 336, 'lặp lại vòng', 'loops round', { size: 22, weight: 800, fill: INK });
    return card(s, 396);
  })();

  var kpShort = card(
    A.clock(110, 104, 88, 2, { numSize: 22 }) +
    T(302, 82, 'Kim ngắn', 'Short hand', { size: 26, weight: 800, fill: ORANGE }) +
    T(302, 144, 'chỉ giờ', 'shows hour', { size: 26, weight: 800, fill: INK }), 208);
  var kpTwelve = card(
    A.clock(110, 104, 88, 10, { numSize: 22 }) +
    T(302, 82, 'Kim dài', 'Long hand', { size: 26, weight: 800, fill: BLUE }) +
    T(302, 144, 'ở số 12', 'on 12', { size: 26, weight: 800, fill: INK }), 208);
  var kpSeven = card(
    A.weekWheel(116, 104, 72, 0, { nodeR: 20 }) +
    T(302, 82, 'Một tuần', 'One week', { size: 26, weight: 800, fill: INK }) +
    T(302, 144, 'có 7 ngày', 'has 7 days', { size: 26, weight: 800, fill: BLUE }), 208);
  var kpLoop = card(
    T(200, 66, 'Hôm qua · Hôm nay · Ngày mai', 'Yesterday · Today · Tomorrow', { size: 24, weight: 800, fill: BLUE }) +
    T(200, 140, 'Hết CN lại về T2', 'Sunday loops to Mon', { size: 24, weight: 800, fill: RED }), 186);

  // Practice 1 (compute): 4 o'clock afternoon
  var figP1 = card(
    A.clock(138, 110, 94, 4, { numSize: 22 }) +
    A.sunIcon(316, 76, 22) +
    T(316, 148, 'Buổi chiều', 'Afternoon', { size: 26, weight: 800, fill: '#b45309' }), 220);

  // Practice 2 (find-error): clock at 5 o'clock, Bin reads 12 o'clock
  var figP2 = card(
    A.clock(120, 110, 92, 5, { numSize: 22 }) +
    '<rect x="234" y="34" width="146" height="152" rx="16" fill="#ffffff" stroke="#64748b" stroke-width="3"/>' +
    T(307, 72, 'Bin đọc:', 'Bin says:', { size: 22, weight: 700, fill: GREY }) +
    T(307, 146, '12 giờ', "12 o'clock", { size: 28, weight: 800, fill: INK }), 220);

  // Practice 3 (what-if): 10 o'clock morning + 1 hour later
  var figP3 = card(
    A.clock(138, 110, 94, 10, { numSize: 22 }) +
    T(314, 72, '+ 1 giờ', '+ 1 hour', { size: 30, weight: 800, fill: BLUE }) +
    T(314, 156, 'Buổi sáng', 'Morning', { size: 26, weight: 800, fill: INK }), 220);

  // Practice 4 (connect): Today Wednesday -> Yesterday ?
  var figP4 = card(
    '<rect x="26" y="30" width="144" height="138" rx="14" fill="#ffffff" stroke="#64748b" stroke-width="3" stroke-dasharray="6 4"/>' +
    T(98, 64, 'Hôm qua', 'Yesterday', { size: 22, weight: 700, fill: GREY }) +
    T(98, 140, '?', '?', { size: 36, weight: 800, fill: BLUE }) +
    arrow(214, 100, 178, 100, GREY, 5) +
    '<rect x="222" y="30" width="152" height="138" rx="14" fill="#eff6ff" stroke="#2563eb" stroke-width="3"/>' +
    T(298, 64, 'Hôm nay', 'Today', { size: 22, weight: 700, fill: BLUE }) +
    T(298, 124, 'Thứ Tư', 'Wednesday', { size: 26, weight: 800, fill: INK }), 200);

  // Apply 1 (real-world): evening dinner at 7 o'clock (moon + bowl, no clock!)
  var figA1 = card(
    A.moonIcon(108, 92, 26) +
    '<rect x="218" y="128" width="132" height="14" rx="6" fill="#d97706"/>' +
    '<path d="M242,96 Q246,130 284,130 Q322,130 326,96 Z" fill="#bae6fd" stroke="#475569" stroke-width="3"/>' +
    '<ellipse cx="284" cy="96" rx="42" ry="12" fill="#fef3c7" stroke="#475569" stroke-width="2.5"/>' +
    T(200, 188, '7 giờ tối', '7 in the evening', { size: 28, weight: 800, fill: INK }), 236);

  // Apply 2 (real-world): tomorrow is Thursday -> today?
  var figA2 = card(
    '<rect x="26" y="30" width="144" height="138" rx="14" fill="#ffffff" stroke="#64748b" stroke-width="3" stroke-dasharray="6 4"/>' +
    T(98, 64, 'Hôm nay', 'Today', { size: 22, weight: 700, fill: GREY }) +
    T(98, 140, '?', '?', { size: 36, weight: 800, fill: BLUE }) +
    arrow(178, 100, 214, 100, BLUE, 5) +
    '<rect x="222" y="30" width="152" height="138" rx="14" fill="#eff6ff" stroke="#2563eb" stroke-width="3"/>' +
    T(298, 64, 'Ngày mai', 'Tomorrow', { size: 22, weight: 700, fill: BLUE }) +
    T(298, 124, 'Thứ Năm', 'Thursday', { size: 26, weight: 800, fill: INK }), 200);

  var lesson = {
    id: 'm1-clock-week',
    version: 1,
    minutes: 15,
    summary: q('Xem giờ đúng trên đồng hồ và gọi tên bảy ngày trong tuần.', 'Read o’clock times on a clock and name the seven days of the week.'),
    terms: [
      { vi: 'giờ đúng', en: "o'clock", note: q('Kim dài chỉ đúng số 12, kim ngắn chỉ số giờ.', 'Long hand points to 12; short hand points to the hour.') },
      { vi: 'tuần lễ', en: 'week', note: q('Gồm bảy ngày từ Thứ Hai đến Chủ nhật.', 'Seven days from Monday to Sunday.') },
      { vi: 'hôm qua', en: 'yesterday', note: q('Ngày đứng liền trước hôm nay.', 'The day right before today.') },
      { vi: 'ngày mai', en: 'tomorrow', note: q('Ngày đứng liền sau hôm nay.', 'The day right after today.') }
    ],
    videos: [
      { kind: 'search', lang: 'vi', source: 'YouTube', title: q('Xem giờ đúng và các ngày trong tuần lớp 1', 'O clock times and days of the week Grade 1 (Vietnamese)'), url: searchUrl('toán lớp 1 giờ đúng các ngày trong tuần') },
      { kind: 'search', lang: 'en', source: 'YouTube', title: q('Xem giờ đúng và 7 ngày trong tuần (tiếng Anh)', 'Telling time o’clock and days of the week for kids'), url: searchUrl('telling time o’clock and days of the week grade 1') }
    ],
    steps: {
      hook: {
        scenario: q('Chiều nay Na nhìn đồng hồ lúc đọc truyện.', 'This afternoon Na checks the clock while reading.'),
        figure: { svg: figHook, alt: q('Đồng hồ có kim ngắn chỉ số 3, kim dài chỉ số 12; bên cạnh là bé đọc sách buổi chiều.', 'Clock with short hand on 3 and long hand on 12; beside it a child reading in the afternoon.') },
        prompt: q('Kim ngắn chỉ số 3, kim dài số 12. Mấy giờ?', 'Short hand on 3, long hand on 12. What time?'),
        options: [
          { text: q('12 giờ trưa', '12 noon'), svg: timeCard('12 giờ', '12 noon'), alt: q('Thẻ ghi 12 giờ.', 'Card showing 12 noon.') },
          { text: q('3 giờ chiều', '3 p.m.'), svg: timeCard('3 giờ', '3 p.m.'), alt: q('Thẻ ghi 3 giờ.', 'Card showing 3 p.m.') }
        ],
        answer: 1,
        reveal: q('Là 3 giờ chiều. Kim ngắn chỉ giờ, còn kim dài ở số 12 báo giờ đúng.', 'It is 3 in the afternoon. The short hand shows the hour; long hand on 12 means o’clock.')
      },
      explore: {
        intro: q('Con vặn kim đồng hồ và xoay vòng bảy ngày trong tuần nhé.', 'Turn the clock hand and spin the seven-day wheel.'),
        widget: 'm1-clock-week/day',
        tasks: [
          { id: 'set-school', text: q('Vặn đồng hồ chỉ 8 giờ sáng vào lớp.', 'Set the clock to 8 o’clock for school.'), auto: true },
          { id: 'set-rest', text: q('Vặn đồng hồ chỉ 9 giờ tối nghỉ ngơi.', 'Set the clock to 9 o’clock for bedtime.'), auto: true },
          { id: 'predict-monday', text: q('Mục Vòng 7 ngày: đoán sau Chủ nhật rồi bấm xem.', '7-day wheel: guess after Sunday, then tap Next day.'), auto: true }
        ]
      },
      why: {
        blocks: [
          { type: 'chain', title: q('Xem giờ đúng trên đồng hồ', 'Reading o’clock times'), items: [
            { text: q('Kim ngắn và dày hơn chỉ số giờ.', 'The shorter, thicker hand shows the hour.'), svg: chainShort, alt: q('Đồng hồ chỉ 2 giờ, mũi tên chỉ vào kim ngắn ở số 2.', 'Clock at 2 o’clock with an arrow pointing to the short hand on 2.') },
            { text: q('Kim dài chỉ số 12 là giờ đúng.', 'The long hand on 12 means o’clock.'), svg: chainLong, alt: q('Đồng hồ chỉ 10 giờ, mũi tên chỉ vào kim dài ở số 12.', 'Clock at 10 o’clock with an arrow pointing to the long hand on 12.') }
          ] },
          { type: 'check', question: {
            id: 'w-clock', type: 'mcq',
            prompt: q('Đồng hồ nào chỉ đúng 6 giờ sáng?', 'Which clock shows 6 in the morning?'),
            figure: { svg: figCheckMorning, alt: q('Mặt trời buổi sáng và bát ăn sáng ghi 6 giờ sáng.', 'Morning sun and breakfast bowl labelled 6 in the morning.') },
            options: [
              { text: q('Đồng hồ A', 'Clock A'), svg: clockAB(6, 'A'), alt: q('Đồng hồ có kim ngắn chỉ số 6, kim dài số 12.', 'Clock with short hand on 6 and long hand on 12.'), correct: true, feedback: q('Đúng rồi. Kim ngắn chỉ số 6 và kim dài ở số 12 là 6 giờ sáng.', 'Right. Short hand on 6 and long hand on 12 is 6 o’clock.') },
              { text: q('Đồng hồ B', 'Clock B'), svg: clockAB(5, 'B'), alt: q('Đồng hồ có kim ngắn chỉ số 5, kim dài số 12.', 'Clock with short hand on 5 and long hand on 12.'), feedback: q('Con nhìn mũi kim ngắn màu cam đang chỉ vào số mấy trên mặt đồng hồ nhé.', 'Check which number the orange short hand is pointing to on the dial.') }
            ],
            explain: q('Muốn chỉ 6 giờ đúng, kim ngắn chỉ số 6 và kim dài chỉ số 12.', 'For 6 o’clock, the short hand points to 6 and the long hand to 12.')
          } },
          { type: 'callout', kind: 'myth', text: q('Kim dài ở số 12 chỉ báo giờ đúng. Muốn biết mấy giờ, phải nhìn kim ngắn.', 'Long hand on 12 only means o’clock. Read the hour from the short hand.') },
          { type: 'chain', title: q('Bảy ngày trong một tuần', 'Seven days in a week'), items: [
            { text: q('Hết Chủ nhật, tuần quay về Thứ Hai.', 'After Sunday, the week goes back to Monday.'), svg: chainWheel, alt: q('Vòng tròn bảy ngày từ T2 đến CN, hết CN quay về T2.', 'Seven-day wheel from Monday to Sunday, looping back to Monday.') },
            { text: q('Hôm qua liền trước, ngày mai liền sau.', 'Yesterday is right before; tomorrow is right after.'), svg: chainYestTom, alt: q('Ba ô nối tiếp: Hôm qua bên trái, Hôm nay ở giữa, Ngày mai bên phải.', 'Three boxes: Yesterday on left, Today in middle, Tomorrow on right.') }
          ] },
          { type: 'check', question: {
            id: 'w-week', type: 'mcq',
            prompt: q('Hôm nay là Thứ Sáu. Ngày mai là thứ mấy?', 'Today is Friday. What day is tomorrow?'),
            figure: { svg: figCheckFri, alt: q('Ô Hôm nay ghi Thứ Sáu, mũi tên chỉ sang ô Ngày mai có dấu hỏi.', 'Today box says Friday with an arrow to Tomorrow question mark.') },
            options: [
              { text: q('Thứ Năm', 'Thursday'), svg: dayCard('Thứ Năm', 'Thursday'), alt: q('Thẻ ngày ghi Thứ Năm.', 'Day card showing Thursday.'), feedback: q('Thứ Năm là ngày đứng trước Thứ Sáu. Con đọc tiếp ngày đứng sau Thứ Sáu nhé.', 'Thursday comes before Friday. Name the day right after Friday.') },
              { text: q('Thứ Bảy', 'Saturday'), svg: dayCard('Thứ Bảy', 'Saturday'), alt: q('Thẻ ngày ghi Thứ Bảy.', 'Day card showing Saturday.'), correct: true, feedback: q('Đúng rồi. Ngày liền sau Thứ Sáu là Thứ Bảy.', 'Right. The day right after Friday is Saturday.') }
            ],
            explain: q('Ngày mai là ngày liền sau hôm nay, nên sau Thứ Sáu là Thứ Bảy.', 'Tomorrow is the day right after today, so after Friday comes Saturday.')
          } }
        ]
      },
      summary: {
        figure: { svg: figSummary, alt: q('Bốn ô: kim ngắn chỉ giờ, kim dài số 12 là giờ đúng, tuần có 7 ngày, hết Chủ nhật về Thứ Hai.', 'Four boxes: short hand for hour, long hand on 12 for o’clock, 7 days in a week, Sunday loops to Monday.') },
        keyPoints: [
          { text: q('Kim ngắn chỉ số giờ.', 'Short hand shows the hour.'), svg: kpShort, alt: q('Đồng hồ chỉ 2 giờ, kim ngắn chỉ giờ.', 'Clock at 2 o’clock, short hand shows hour.') },
          { text: q('Kim dài 12: giờ đúng.', 'Long hand 12: o’clock.'), svg: kpTwelve, alt: q('Đồng hồ chỉ 10 giờ, kim dài ở số 12.', 'Clock at 10 o’clock, long hand on 12.') },
          { text: q('Một tuần có 7 ngày.', 'A week has 7 days.'), svg: kpSeven, alt: q('Vòng tròn 7 ngày trong tuần.', 'Wheel of 7 days in a week.') },
          { text: q('Chủ nhật rồi Thứ Hai.', 'Sunday, then Monday.'), svg: kpLoop, alt: q('Hôm qua, hôm nay, ngày mai và hết CN về T2.', 'Yesterday, today, tomorrow and Sunday loops to Monday.') }
        ],
        links: [
          { lesson: 'm1-numbers-10', note: q('Ôn nhận biết các số từ 1 đến 12 trên mặt đồng hồ.', 'Review numbers to read 1 to 12 on the clock dial.') }
        ]
      },
      practice: {
        questions: [
          { id: 'p-clock-pick', type: 'mcq', kind: 'compute',
            prompt: q('Đồng hồ buổi chiều này chỉ mấy giờ?', 'What afternoon time does this clock show?'),
            figure: { svg: figP1, alt: q('Đồng hồ có kim ngắn chỉ số 4, kim dài chỉ số 12 và mặt trời buổi chiều.', 'Clock with short hand on 4, long hand on 12 and afternoon sun.') },
            options: [
              { text: q('4 giờ chiều', '4 p.m.'), svg: timeCard('4 giờ', '4 p.m.'), alt: q('Thẻ ghi 4 giờ.', 'Card showing 4 p.m.'), correct: true, feedback: q('Đúng rồi. Kim ngắn chỉ số 4 và kim dài số 12 là 4 giờ chiều.', 'Right. Short hand on 4 and long hand on 12 is 4 in the afternoon.') },
              { text: q('5 giờ chiều', '5 p.m.'), svg: timeCard('5 giờ', '5 p.m.'), alt: q('Thẻ ghi 5 giờ.', 'Card showing 5 p.m.'), feedback: q('Con nhìn thật kĩ đầu kim ngắn màu cam đang chỉ đúng số mấy nhé.', 'Look closely at which number the orange short hand points to.') }
            ],
            explain: q('Kim ngắn chỉ đúng số 4 và kim dài ở số 12 là 4 giờ chiều.', 'Short hand on 4 and long hand on 12 shows 4 in the afternoon.') },
          { id: 'p-error', type: 'mcq', kind: 'find-error',
            prompt: q('Đồng hồ như hình, Bin đọc 12 giờ. Bin đúng chưa?', 'On this clock, Bin reads 12 o’clock. Is Bin right?'),
            figure: { svg: figP2, alt: q('Đồng hồ có kim ngắn chỉ số 5, kim dài chỉ số 12; bảng ghi Bin đọc 12 giờ.', 'Clock with short hand on 5, long hand on 12; box says Bin reads 12 o’clock.') },
            options: [
              { text: q('Đúng, 12 giờ', 'Yes, 12 o’clock'), svg: timeCard('12 giờ', '12 o’clock'), alt: q('Thẻ ghi 12 giờ.', 'Card showing 12.'), feedback: q('Bin đang nhìn kim dài ở số 12. Con nhìn kim ngắn chỉ số mấy nhé.', 'Bin looked at the long hand on 12. Check which number the short hand points to.') },
              { text: q('Sai, là 5 giờ', 'No, 5 o’clock'), svg: timeCard('5 giờ', '5 o’clock'), alt: q('Thẻ ghi 5 giờ.', 'Card showing 5.'), correct: true, feedback: q('Đúng rồi. Kim ngắn chỉ số 5 nên là 5 giờ đúng, không phải 12 giờ.', 'Right. The short hand is on 5, so it is 5 o’clock, not 12.') }
            ],
            explain: q('Đọc giờ phải nhìn kim ngắn: kim ngắn chỉ số 5 là 5 giờ đúng.', 'Read the hour from the short hand: short hand on 5 means 5 o’clock.') },
          { id: 'p-whatif', type: 'mcq', kind: 'what-if',
            prompt: q('Đang là 10 giờ sáng. Một giờ sau là mấy giờ?', 'It is 10 in the morning. What time is 1 hour later?'),
            figure: { svg: figP3, alt: q('Đồng hồ chỉ 10 giờ sáng, bên cạnh ghi cộng 1 giờ.', 'Clock at 10 in the morning, with plus 1 hour written beside it.') },
            options: [
              { text: q('11 giờ', "11 o'clock"), svg: clockPic(11), alt: q('Đồng hồ chỉ 11 giờ đúng.', 'Clock showing 11 o’clock.'), correct: true, feedback: q('Đúng rồi. Sau 10 giờ thêm 1 giờ là 11 giờ sáng.', 'Right. One hour after 10 is 11 in the morning.') },
              { text: q('9 giờ', "9 o'clock"), svg: clockPic(9), alt: q('Đồng hồ chỉ 9 giờ đúng.', 'Clock showing 9 o’clock.'), feedback: q('Một giờ sau thì kim ngắn đi tới, không đi lùi. Con đọc tiếp các số trên đồng hồ nhé.', 'One hour later, the short hand moves forward, not back. Count on around the clock.') }
            ],
            explain: q('Thêm 1 giờ, kim ngắn đi từ số 10 sang số 11 nên là 11 giờ sáng.', 'One hour later, the short hand moves from 10 to 11: 11 in the morning.') },
          { id: 'p-connect', type: 'mcq', kind: 'connect',
            prompt: q('Hôm nay là Thứ Tư. Hôm qua là thứ mấy?', 'Today is Wednesday. What day was yesterday?'),
            figure: { svg: figP4, alt: q('Ô Hôm nay ghi Thứ Tư, mũi tên lùi sang ô Hôm qua có dấu hỏi.', 'Today box says Wednesday with an arrow back to Yesterday question mark.') },
            options: [
              { text: q('Thứ Năm', 'Thursday'), svg: dayCard('Thứ Năm', 'Thursday'), alt: q('Thẻ ngày ghi Thứ Năm.', 'Day card showing Thursday.'), feedback: q('Thứ Năm là ngày mai sau Thứ Tư. Con tìm ngày đứng liền trước Thứ Tư nhé.', 'Thursday is tomorrow after Wednesday. Find the day right before Wednesday.') },
              { text: q('Thứ Ba', 'Tuesday'), svg: dayCard('Thứ Ba', 'Tuesday'), alt: q('Thẻ ngày ghi Thứ Ba.', 'Day card showing Tuesday.'), correct: true, feedback: q('Đúng rồi. Hôm qua đứng liền trước Thứ Tư là Thứ Ba.', 'Right. Yesterday right before Wednesday was Tuesday.') }
            ],
            explain: q('Hôm qua là ngày liền trước hôm nay, nên trước Thứ Tư là Thứ Ba.', 'Yesterday is right before today, so before Wednesday comes Tuesday.') }
        ]
      },
      apply: {
        intro: q('Xem giờ đúng và thứ ngày cho các việc hằng ngày của con.', 'Use o’clock times and weekdays for your daily routine.'),
        questions: [
          { id: 'a-dinner', type: 'mcq', kind: 'real-world',
            prompt: q('7 giờ tối cả nhà ăn cơm. Kim ngắn ở đâu?', 'Dinner is at 7 in the evening. Where is the short hand?'),
            figure: { svg: figA1, alt: q('Trăng buổi tối và bát cơm trên bàn ghi 7 giờ tối.', 'Evening moon and dinner bowl on a table labelled 7 in the evening.') },
            options: [
              { text: q('Ở số 7', 'On the 7'), svg: timeCard('7', '7'), alt: q('Thẻ số 7.', 'Card with number 7.'), correct: true, feedback: q('Đúng rồi. Kim ngắn chỉ giờ nên ở số 7, kim dài ở số 12.', 'Right. The short hand shows the hour, so it is on 7. The long hand is on 12.') },
              { text: q('Ở số 12', 'On the 12'), svg: timeCard('12', '12'), alt: q('Thẻ số 12.', 'Card with number 12.'), feedback: q('Con nhớ lại xem kim nào chỉ giờ, kim nào ở số 12 khi là giờ đúng.', 'Which hand shows the hour, and which one stays on 12 at o’clock times?') }
            ],
            explain: q('7 giờ tối thì kim ngắn chỉ số 7 và kim dài chỉ số 12.', 'At 7 in the evening, the short hand points to 7 and the long hand to 12.') },
          { id: 'a-singing', type: 'mcq', kind: 'real-world',
            prompt: q('Mai là Thứ Năm, lớp học hát. Hôm nay thứ mấy?', 'Singing is tomorrow, on Thursday. What day is today?'),
            figure: { svg: figA2, alt: q('Ô Hôm nay có dấu hỏi, mũi tên chỉ sang ô Ngày mai ghi Thứ Năm.', 'Today box has a question mark, with an arrow to Tomorrow, which says Thursday.') },
            options: [
              { text: q('Thứ Sáu', 'Friday'), svg: dayCard('Thứ Sáu', 'Friday'), alt: q('Thẻ ngày ghi Thứ Sáu.', 'Day card showing Friday.'), feedback: q('Con đọc các ngày từ Thứ Hai xem Thứ Sáu đứng trước hay sau Thứ Năm.', 'Say the days from Monday. Is Friday before or after Thursday?') },
              { text: q('Thứ Tư', 'Wednesday'), svg: dayCard('Thứ Tư', 'Wednesday'), alt: q('Thẻ ngày ghi Thứ Tư.', 'Day card showing Wednesday.'), correct: true, feedback: q('Đúng rồi. Hôm nay liền trước ngày mai, nên là Thứ Tư.', 'Right. Today is right before tomorrow, so it is Wednesday.') }
            ],
            explain: q('Ngày mai là Thứ Năm thì hôm nay là ngày liền trước: Thứ Tư.', 'Tomorrow is Thursday, so today is the day right before: Wednesday.') }
        ],
        mission: q('Sáng mai con nhìn đồng hồ lúc ăn sáng và nói to hôm nay là thứ mấy nhé.', 'Tomorrow morning, check the clock at breakfast and say what day it is.')
      },
      review: {
        cards: [
          { id: 'c-short', front: q('Kim ngắn trên đồng hồ chỉ gì?', 'What does the short hand show?'), back: q('Chỉ số giờ.', 'It shows the hour.'), figure: { svg: kpShort, alt: q('Đồng hồ chỉ 2 giờ.', 'Clock at 2 o’clock.') } },
          { id: 'c-twelve', front: q('Khi là giờ đúng, kim dài chỉ số mấy?', 'At o’clock, where does the long hand point?'), back: q('Chỉ đúng số 12.', 'Straight to 12.'), figure: { svg: kpTwelve, alt: q('Đồng hồ chỉ 10 giờ.', 'Clock at 10 o’clock.') } },
          { id: 'c-seven', front: q('Một tuần có bao nhiêu ngày?', 'How many days are in a week?'), back: q('Có 7 ngày, từ Thứ Hai đến Chủ nhật.', '7 days, from Monday to Sunday.'), figure: { svg: kpSeven, alt: q('Vòng 7 ngày.', '7-day wheel.') } },
          { id: 'c-loop', front: q('Hết ngày Chủ nhật thì đến thứ mấy?', 'What day comes after Sunday?'), back: q('Quay lại Thứ Hai.', 'Back to Monday.'), figure: { svg: kpLoop, alt: q('Hết CN lại về T2.', 'Sunday loops to Monday.') } },
          { id: 'c-yest', front: q('Hôm qua và ngày mai khác nhau thế nào?', 'How are yesterday and tomorrow different?'), back: q('Hôm qua là ngày liền trước; ngày mai là ngày liền sau.', 'Yesterday is right before; tomorrow is right after.') }
        ]
      }
    }
  };

  KL.registerLesson(lesson);
})(typeof window !== 'undefined' ? window : globalThis);
