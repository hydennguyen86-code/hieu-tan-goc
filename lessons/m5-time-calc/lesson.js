/* m5-time-calc — Nhân, chia thời gian: mỗi phần dài bao lâu? (Toán 5, CT GDPT 2018: tính toán với số đo thời gian).
 * Chỉ phủ phần số đo thời gian; không phủ phần thể tích (cm³, dm³, m³).
 * Khuôn riêng L-AGY-03 bài 1: hook.answer = 2 (trong 4 phương án), bố cục 2 + 5 + 3, summary 3 băng ngang xếp chồng. */
(function (root) {
  'use strict';
  var KL = root.KL, T = KL.svg.t, card = KL.svg.card;
  var INK = '#1e293b', MUTED = '#64748b', BLUE = '#1d4ed8', PURPLE = '#6d28d9', GREEN = '#15803d', ORANGE = '#c2410c', RED = '#dc2626';

  function q(vi, en) { return { vi: vi, en: en }; }
  function search(text) { return 'https://www.youtube.com/results?search_query=' + encodeURIComponent(text); }

  /* Small drawing helpers: a block of a time strip, a number shared by both languages, a real clock face */
  function blk(cls, x, y, w, h, fill, stroke) {
    return '<rect class="' + cls + '" x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="5" fill="' + fill + '" stroke="' + stroke + '" stroke-width="2.5"/>';
  }
  function num(x, y, s, fill, size) {
    return '<text x="' + x + '" y="' + y + '" text-anchor="middle" font-size="' + (size || 23) + '" font-weight="800" fill="' + fill + '">' + s + '</text>';
  }
  function lab(x, y, vi, en, fill) { return T(x, y, vi, en, { size: 23, weight: 800, fill: fill }); }
  /** Both hands are worked out from the hour and the minute. */
  function clock(x, y, r, h, m) {
    var s = '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="#ffffff" stroke="' + INK + '" stroke-width="4"/>';
    function ray(cls, a, r1, r2, w, c) {
      return '<line class="' + cls + '" x1="' + (x + Math.sin(a) * r1).toFixed(2) + '" y1="' + (y - Math.cos(a) * r1).toFixed(2) + '" x2="' + (x + Math.sin(a) * r2).toFixed(2) + '" y2="' + (y - Math.cos(a) * r2).toFixed(2) + '" stroke="' + c + '" stroke-width="' + w + '" stroke-linecap="round"/>';
    }
    for (var i = 0; i < 12; i++) s += ray('clock-tick', i * Math.PI / 6, r - (i % 3 ? 9 : 14), r - 5, i % 3 ? 2 : 3.5, INK);
    s += ray('hand-hour', (h % 12 + m / 60) * Math.PI / 6, 0, r * 0.5, 6, INK) + ray('hand-minute', m * Math.PI / 30, 0, r * 0.74, 4, BLUE);
    return s + '<circle cx="' + x + '" cy="' + y + '" r="4" fill="' + INK + '"/>';
  }

  /* ---------- Hook: 1 h 20 min x 3 = ? (does NOT reveal 4 h) ---------- */
  // 3 equal session bars of 80 px each (1 px = 1 min), numbered 1, 2, 3
  var picHook = card(
    lab(200, 32, '3 buổi bơi giống nhau', '3 equal swim sessions', INK) +
    [0, 1, 2].map(function (i) { return blk('hook-bar', 40 + 88 * i, 76, 80, 44, '#dbeafe', BLUE) + num(80 + 88 * i, 106, String(i + 1), BLUE); }).join('') +
    num(342, 108, '= ?', ORANGE, 28) +
    lab(200, 160, 'Mỗi buổi 1 giờ 20 phút', '1 h 20 min each', PURPLE),
    204
  );

  /* ---------- Chain 1: Multiply time (1 h 35 min x 2 = 3 h 10 min; 2 min 40 s x 2 = 5 min 20 s) ---------- */
  // 1.6 px per min: 60 min = 96 px, 35 min = 56 px
  var picMulSplit = card(
    lab(200, 32, '1 giờ 35 phút × 2', '1 h 35 min × 2', INK) +
    [40, 208].map(function (x) {
      return blk('mul-h', x, 74, 96, 60, '#bfdbfe', BLUE) + lab(x + 48, 100, '1 giờ', '1 h', BLUE) + blk('mul-m', x + 96, 74, 56, 60, '#fed7aa', ORANGE) + num(x + 124, 112, '35', ORANGE);
    }).join('') +
    lab(200, 170, 'Ra 2 giờ 70 phút', 'Gives 2 h 70 min', PURPLE),
    212
  );

  // Carry: 70 min = 60 min (252 px) + 10 min (42 px) -> exact 6:1 ratio
  var picMulCarry = card(
    lab(200, 32, 'Gom 60 phút thành 1 giờ', 'Trade 60 min for 1 h', INK) +
    blk('carry-60', 26, 76, 252, 62, '#bbf7d0', GREEN) + lab(152, 102, '60 phút = 1 giờ', '60 min = 1 h', GREEN) +
    blk('carry-10', 286, 76, 42, 62, '#fed7aa', ORANGE) + lab(307, 168, '10 phút', '10 min', ORANGE) +
    lab(140, 168, '2 giờ 70 phút', '2 h 70 min', MUTED) +
    lab(200, 226, 'Thành 3 giờ 10 phút', 'Becomes 3 h 10 min', BLUE),
    268
  );

  // Seconds: 1.1 px per second. Top strip 2 x (2 min + 40 s), bottom strip 5 whole minutes + 20 s: the same 352 px
  var picMulSec = card(
    lab(200, 32, '2 phút 40 giây × 2', '2 min 40 s × 2', INK) +
    [24, 200].map(function (x) {
      return blk('sec-min', x, 72, 132, 60, '#ede9fe', PURPLE) + lab(x + 66, 98, '2 phút', '2 min', PURPLE) + blk('sec-40', x + 132, 72, 44, 60, '#fed7aa', ORANGE) + num(x + 154, 110, '40', ORANGE);
    }).join('') +
    lab(200, 166, '80 giây = 1 phút 20 giây', '80 s = 1 min 20 s', ORANGE) +
    [0, 1, 2, 3, 4].map(function (i) { return blk('sec-one', 24 + 66 * i, 206, 66, 44, i < 4 ? '#ede9fe' : '#fed7aa', i < 4 ? PURPLE : ORANGE) + num(57 + 66 * i, 236, String(i + 1), i < 4 ? PURPLE : ORANGE); }).join('') +
    blk('sec-20', 354, 206, 22, 44, '#fed7aa', ORANGE) +
    lab(200, 286, 'Thành 5 phút 20 giây', 'Becomes 5 min 20 s', BLUE),
    328
  );

  /* ---------- Chain 2: Divide time (5 h 24 min : 4 = 1 h 21 min) ---------- */
  // 5 equal hour blocks: one for each of the 4 parts, 1 left over
  var picDivHours = card(
    lab(200, 32, '5 giờ 24 phút : 4', '5 h 24 min ÷ 4', INK) +
    [16, 88, 160, 232].map(function (x) { return blk('dh-blk', x, 76, 68, 60, '#dbeafe', BLUE) + lab(x + 34, 102, '1 giờ', '1 h', BLUE); }).join('') +
    blk('dh-rem', 316, 76, 68, 60, '#fee2e2', RED) + lab(350, 102, '1 giờ', '1 h', RED) +
    lab(158, 170, '4 phần, mỗi phần 1 giờ', '4 parts, 1 h each', BLUE) + lab(350, 170, 'dư', 'left', RED),
    212
  );

  // 4 px per min: the leftover hour = 60 min = 240 px, 24 min = 96 px
  var picDivTrade = card(
    lab(200, 32, 'Đổi giờ dư ra phút', 'Trade the leftover hour', INK) +
    blk('dt-60', 32, 76, 240, 62, '#fee2e2', RED) + lab(152, 102, '1 giờ = 60 phút', '1 h = 60 min', RED) +
    blk('dt-24', 272, 76, 96, 62, '#ffedd5', ORANGE) + num(320, 115, '24', ORANGE) +
    lab(200, 174, '60 + 24 = 84 phút', '60 + 24 = 84 min', PURPLE),
    216
  );

  var picDivDone = card(
    lab(200, 32, 'Chia nốt phần phút', 'Divide the minutes', INK) +
    [28, 114, 200, 286].map(function (x) { return blk('dm-part', x, 76, 82, 44, '#bbf7d0', GREEN) + num(x + 41, 106, '21', GREEN); }).join('') +
    lab(200, 160, '84 : 4 = 21 → 1 giờ 21 phút', '84 ÷ 4 = 21 → 1 h 21 min', GREEN),
    204
  );

  /* ---------- Connect figure (m5tc-p4): two equal films, start 9:00, room free 10:17 (no finishing time) ---------- */
  var picConnect = card(
    blk('film', 24, 16, 352, 58, '#dbeafe', BLUE) + lab(200, 42, 'Phim 1: 38 phút 45 giây', 'Film 1: 38 min 45 s', BLUE) +
    blk('film', 24, 82, 352, 58, '#ede9fe', PURPLE) + lab(200, 108, 'Phim 2: 38 phút 45 giây', 'Film 2: 38 min 45 s', PURPLE) +
    clock(100, 204, 46, 9, 0) + clock(300, 204, 46, 10, 17) +
    '<path d="M166,204 H232 M222,196 L232,204 L222,212" fill="none" stroke="' + MUTED + '" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>' +
    lab(100, 280, 'Bắt đầu 9:00', 'Start 9:00', BLUE) + lab(294, 280, 'Trả phòng 10:17', 'Room free 10:17', ORANGE),
    320
  );

  /* ---------- Summary map: 3 stacked horizontal bands (400 x 460) ---------- */
  var figMap = (function () {
    var s = '<svg viewBox="0 0 400 460" xmlns="http://www.w3.org/2000/svg"><rect width="400" height="460" rx="16" fill="#f8fafc"/>';
    // Band 1: Multiply
    s += '<rect class="sum-band" x="14" y="14" width="372" height="128" rx="14" fill="#eff6ff" stroke="' + BLUE + '" stroke-width="2.5"/>';
    s += T(200, 44, '1. Nhân thời gian', '1. Multiply time', { size: 23, weight: 800, fill: BLUE });
    s += T(200, 96, 'Nhân từng đơn vị → đổi 60', 'Multiply parts → trade 60', { size: 23, weight: 700, fill: INK });
    // Band 2: Divide
    s += '<rect class="sum-band" x="14" y="156" width="372" height="128" rx="14" fill="#f0fdf4" stroke="' + GREEN + '" stroke-width="2.5"/>';
    s += T(200, 186, '2. Chia thời gian', '2. Divide time', { size: 23, weight: 800, fill: GREEN });
    s += T(200, 238, 'Chia giờ → đổi dư × 60', 'Divide h → trade left × 60', { size: 23, weight: 700, fill: INK });
    // Band 3: Split 2 bottom boxes (24 h = 1 day | 3 h 60 min = 4 h)
    s += '<rect class="sum-box" x="14" y="298" width="178" height="148" rx="14" fill="#fff7ed" stroke="' + ORANGE + '" stroke-width="2.5"/>';
    s += T(103, 346, '24 giờ', '24 hours', { size: 23, weight: 800, fill: ORANGE });
    s += T(103, 402, 'là 1 ngày', 'make 1 day', { size: 23, weight: 800, fill: INK });

    s += '<rect class="sum-box" x="208" y="298" width="178" height="148" rx="14" fill="#fef2f2" stroke="' + RED + '" stroke-width="2.5"/>';
    s += T(297, 346, '3 giờ 60 phút', '3 h 60 min', { size: 23, weight: 800, fill: RED });
    s += T(297, 402, 'là 4 giờ', 'is 4 hours', { size: 23, weight: 800, fill: INK });
    return s + '</svg>';
  })();

  /* Key point badges (viewBox 400x160, size 23) */
  var kpMul = card(T(200, 56, '60 phút = 1 giờ', '60 min = 1 h', { size: 24, weight: 800, fill: BLUE }) +
    T(200, 114, '60 giây = 1 phút', '60 s = 1 min', { size: 24, weight: 800, fill: PURPLE }), 160);
  var kpDiv = card(T(200, 56, 'Chia giờ trước', 'Divide hours first', { size: 24, weight: 800, fill: GREEN }) +
    T(200, 114, 'Dư giờ → đổi phút', 'Left hours → min', { size: 24, weight: 800, fill: ORANGE }), 160);
  var kpDay = card(T(200, 56, '1 ngày = 24 giờ', '1 day = 24 hours', { size: 24, weight: 800, fill: ORANGE }) +
    T(200, 114, 'Không đổi theo 60', 'Never by 60', { size: 23, weight: 700, fill: MUTED }), 160);
  var kpEst = card(T(200, 56, 'Ước lượng trước', 'Estimate first', { size: 24, weight: 800, fill: PURPLE }) +
    T(200, 114, 'Sát mốc → tính đúng', 'Close → exact', { size: 23, weight: 700, fill: RED }), 160);

  KL.registerLesson({
    id: 'm5-time-calc',
    version: 2,
    minutes: 30,
    summary: q(
      'Nhân hay chia giờ, phút, ngày thế nào để không nhầm mốc 60 và 24 khi lập lịch?',
      'How do we multiply and divide hours, minutes and days without mixing up 60 and 24?'
    ),

    terms: [
      { vi: 'nhân số đo thời gian', en: 'multiplying time', note: q('nhân từng đơn vị rồi đổi theo mốc 60 hoặc 24', 'multiply each unit, then regroup by 60 or 24') },
      { vi: 'chia số đo thời gian', en: 'dividing time', note: q('chia đơn vị lớn trước, đổi phần dư ra đơn vị nhỏ rồi chia tiếp', 'divide larger units first, convert leftovers to smaller units') },
      { vi: 'đổi đơn vị thời gian', en: 'regrouping time units', note: q('1 ngày = 24 giờ; 1 giờ = 60 phút; 1 phút = 60 giây', '1 day = 24 h; 1 h = 60 min; 1 min = 60 s') },
      { vi: 'phần giờ dư', en: 'leftover hours', note: q('số giờ còn thừa sau khi chia, đổi sang phút bằng cách nhân 60', 'hours left after dividing, multiplied by 60 to become minutes') },
      { vi: 'ước lượng thời gian', en: 'time estimation', note: q('nhẩm gần đúng để kiểm kết quả, nhưng sát mốc phải tính chính xác', 'rough check for reasonableness; compute exactly when values are close') }
    ],

    videos: [
      { kind: 'video', lang: 'vi', source: 'THẦY LIÊM', verified: '2026-12-21',
        title: q('Toán Lớp 5 Bài 58 | Nhân Chia Số Đo Thời Gian Với Một Số | Trang 71 - 72 | Kết Nối Tri Thức | Tiết 1', 'Grade 5 Maths Lesson 58: Multiplying and dividing time by a number, Part 1 (Ket noi tri thuc)'),
        url: 'https://www.youtube.com/watch?v=WNJ84wx4qyc' },
      { kind: 'video', lang: 'vi', source: 'THẦY LIÊM', verified: '2026-12-21',
        title: q('Toán Lớp 5 Bài 58 | Nhân Chia Số Đo Thời Gian Với Một Số | Trang 73 - 74 | Kết Nối Tri Thức | Tiết 2', 'Grade 5 Maths Lesson 58: Multiplying and dividing time by a number, Part 2 (Ket noi tri thuc)'),
        url: 'https://www.youtube.com/watch?v=JClyAJI3Q8c' },
      { kind: 'search', lang: 'en', source: 'YouTube',
        title: q('Nhân và đổi giờ phút cho tiểu học (tiếng Anh)', 'Multiplying hours and minutes for kids (English)'),
        url: search('multiplying hours and minutes regrouping grade 5') },
      { kind: 'search', lang: 'en', source: 'YouTube',
        title: q('Chia số đo thời gian có dư giờ (tiếng Anh)', 'Dividing hours and minutes with remainder (English)'),
        url: search('dividing hours and minutes word problems grade 5') }
    ],

    steps: {
      hook: {
        scenario: q(
          'Giả sử mỗi buổi tập bơi kéo dài 1 giờ 20 phút, tuần này An tập 3 buổi giống nhau.',
          'Suppose each swim session lasts 1 hour 20 minutes, and An swims 3 sessions this week.'
        ),
        figure: {
          svg: picHook,
          alt: q('Ba thanh bằng nhau đánh số 1, 2, 3, mỗi buổi 1 giờ 20 phút, bên cạnh là dấu hỏi.', 'Three equal bars numbered 1, 2, 3, each session 1 h 20 min, beside a question mark.')
        },
        prompt: q('Tổng thời gian tập bơi trong tuần là bao nhiêu?', 'What is the total swim time for the week?'),
        options: [
          { text: q('3 giờ 20 phút', '3 hours 20 minutes') },
          { text: q('4 giờ 20 phút', '4 hours 20 minutes') },
          { text: q('4 giờ', '4 hours') },
          { text: q('3 giờ 40 phút', '3 hours 40 minutes') }
        ],
        answer: 2,
        reveal: q(
          'Tổng là **4 giờ**. Nhân từng đơn vị được 3 giờ 60 phút, rồi đổi 60 phút thành 1 giờ nên thành 4 giờ tròn.',
          'The total is **4 hours**. Multiplying each unit gives 3 h 60 min, and trading 60 min for 1 h makes 4 hours.'
        )
      },

      explore: {
        intro: q(
          'Dùng **Băng giờ xếp khối** để xếp nhiều buổi nối nhau (Nhân) hoặc cắt băng thành các phần đều nhau (Chia). Con đoán trước rồi băng giờ mới hiện kết quả.',
          'Use the **Time Strip** to join sessions end to end (Multiply) or cut a strip into equal parts (Divide). Predict first, then the strip shows the result.'
        ),
        widget: 'm5-time-calc/time-strip',
        tasks: [
          { id: 't-mul-carry', auto: true, text: q('Ở chế độ **Nhân**, chỉnh để số phút đạt từ 60 trở lên, rồi đoán gom được mấy giờ.', 'In **Multiply** mode, make the minutes reach 60 or more, then predict how many hours they make.') },
          { id: 't-div-rem', auto: true, text: q('Sang chế độ **Chia**, chỉnh để có giờ dư, rồi đoán mỗi phần có mấy phút lẻ.', 'In **Divide** mode, make some hours left over, then predict the extra minutes in each part.') }
        ]
      },

      why: {
        blocks: [
          { type: 'text', text: q('Thời gian không đổi theo 100. Phút, giây đổi theo 60; giờ sang ngày đổi theo 24.', 'Time does not trade by 100. Minutes and seconds trade by 60; hours to days by 24.') },

          { type: 'chain', title: q('Nhân thời gian rồi gom theo mốc 60', 'Multiply time and regroup by 60'), items: [
            { svg: picMulSplit, alt: q('Hai thanh 1 giờ 35 phút gộp thành 2 giờ 70 phút.', 'Two bars of 1 h 35 min combine into 2 h 70 min.'),
              text: q('1 giờ 35 phút × 2 cho ra 2 giờ 70 phút.', '1 h 35 min × 2 gives 2 h 70 min.') },
            { svg: picMulCarry, alt: q('Tách 70 phút thành 60 phút bằng 1 giờ và 10 phút lẻ, được 3 giờ 10 phút.', 'Split 70 min into 60 min (1 h) and 10 min left, giving 3 h 10 min.'),
              text: q('Đổi 60 phút thành 1 giờ: được 3 giờ 10 phút.', 'Trade 60 min for 1 h to get 3 h 10 min.') },
            { svg: picMulSec, alt: q('Hai đoạn 2 phút 40 giây dài bằng 5 đoạn 1 phút và thêm 20 giây.', 'Two strips of 2 min 40 s are as long as 5 one-minute blocks plus 20 s.'),
              text: q('Phút và giây cũng vậy: 80 giây thành 1 phút 20 giây.', 'Minutes and seconds work the same: 80 s becomes 1 min 20 s.') }
          ] },

          { type: 'check', question: { id: 'm5tc-c1', type: 'mcq',
            prompt: q('Ba buổi hát, mỗi buổi 1 giờ 45 phút. An nhân được 3 giờ 135 phút. Đổi thế nào cho gọn nhất?', 'Three choir sessions last 1 h 45 min each. An gets 3 h 135 min. Which trade finishes the job?'),
            options: [
              { text: q('Đổi 120 phút thành 2 giờ, còn 15 phút', 'Trade 120 min for 2 h, leaving 15 min'), correct: true, feedback: q('Đúng rồi. 135 phút có 2 lần 60 phút, nên tổng là 5 giờ 15 phút.', 'Right. 135 min holds two lots of 60 min, so the total is 5 h 15 min.') },
              { text: q('Đổi 100 phút thành 1 giờ, còn 35 phút', 'Trade 100 min for 1 h, leaving 35 min'), feedback: q('Một giờ không phải 100 phút. Con nhớ lại một giờ có bao nhiêu phút.', 'One hour is not 100 min. Recall how many minutes make an hour.') },
              { text: q('Đổi 60 phút thành 1 giờ, còn 75 phút', 'Trade 60 min for 1 h, leaving 75 min'), feedback: q('Đổi vậy không sai nhưng chưa gọn nhất: 75 phút vẫn nhiều hơn 60 phút.', 'That trade is allowed but not finished: 75 min is still more than 60 min.') },
              { text: q('Để nguyên 135 phút, vì nhân đã xong rồi', 'Leave 135 min, as multiplying is done'), feedback: q('Nhân đúng rồi, nhưng số phút phải nhỏ hơn 60 thì số đo mới gọn.', 'The multiplying is right, but the minutes should end up below 60.') }
            ],
            explain: q('135 phút = 120 phút + 15 phút = 2 giờ 15 phút. Tổng: 3 giờ + 2 giờ 15 phút = 5 giờ 15 phút.', '135 min = 120 min + 15 min = 2 h 15 min. Total: 3 h + 2 h 15 min = 5 h 15 min.') } },

          { type: 'chain', title: q('Chia thời gian khi có giờ dư', 'Divide time when hours remain'), items: [
            { svg: picDivHours, alt: q('5 giờ chia 4 được 4 khối 1 giờ và dư 1 khối giờ màu đỏ.', '5 h divided by 4 gives four 1 h blocks and 1 red leftover hour.'),
              text: q('Chia giờ trước: 5 giờ : 4 được 1 giờ, dư 1 giờ.', 'Divide hours first: 5 h ÷ 4 gives 1 h, 1 h left.') },
            { svg: picDivTrade, alt: q('Đổi 1 giờ dư thành 60 phút rồi cộng 24 phút có sẵn thành 84 phút.', 'Convert 1 leftover hour to 60 min and add 24 min to get 84 min.'),
              text: q('Đổi giờ dư ra phút rồi gộp vào: 60 + 24 = 84 phút.', 'Trade leftover hours to minutes and add: 60 + 24 = 84 min.') },
            { svg: picDivDone, alt: q('Chia 84 phút thành 4 phần bằng nhau, mỗi phần 21 phút.', 'Split 84 min into 4 equal parts of 21 min each.'),
              text: q('Chia tiếp 84 : 4 = 21 phút, được 1 giờ 21 phút.', 'Divide 84 ÷ 4 = 21 min, giving 1 h 21 min.') }
          ] },

          { type: 'check', question: { id: 'm5tc-c2', type: 'mcq',
            prompt: q('Lan chia 5 giờ 30 phút cho 3 tiết, ra mỗi tiết 1 giờ 10 phút. Nhân thử lại, con thấy gì?', 'Lan splits 5 h 30 min into 3 sessions and gets 1 h 10 min each. Multiply back: what do you see?'),
            options: [
              { text: q('Ra 3 giờ 10 phút, Lan quên chia số phút', 'It gives 3 h 10 min; Lan forgot the minutes'), feedback: q('Con mới nhân số giờ. Số phút cũng phải nhân với 3.', 'You multiplied only the hours. The minutes must be multiplied by 3 too.') },
              { text: q('Ra 3 giờ 30 phút, Lan bỏ quên giờ dư', 'It gives 3 h 30 min; Lan lost leftover hours'), correct: true, feedback: q('Đúng rồi. Thiếu 2 giờ so với 5 giờ 30 phút: đó là 2 giờ dư chưa được chia.', 'Right. It is 2 h short of 5 h 30 min: those are the leftover hours Lan never shared.') },
              { text: q('Ra 5 giờ 30 phút, vậy là Lan chia đúng rồi', 'It gives 5 h 30 min, so Lan divided correctly'), feedback: q('Con nhân thử 1 giờ 10 phút với 3 xem có ra 5 giờ 30 phút không.', 'Try multiplying 1 h 10 min by 3 and see whether it makes 5 h 30 min.') },
              { text: q('Ra 4 giờ 30 phút, Lan chia thiếu một giờ', 'It gives 4 h 30 min; Lan is short by one hour'), feedback: q('10 phút × 3 chưa đủ 60 phút, nên không nhớ thêm giờ nào.', '10 min × 3 does not reach 60 min, so no extra hour is carried.') }
            ],
            explain: q('5 giờ : 3 được 1 giờ, dư 2 giờ = 120 phút. (120 + 30) : 3 = 50 phút. Mỗi tiết 1 giờ 50 phút.', '5 h ÷ 3 gives 1 h, 2 h left = 120 min. (120 + 30) ÷ 3 = 50 min. Each session lasts 1 h 50 min.') } },

          { type: 'callout', kind: 'tip', text: q('Với **ngày và giờ**, nhớ mốc **24 giờ = 1 ngày**, không phải 60. Ví dụ 20 giờ × 2 = 40 giờ = 1 ngày 16 giờ.', 'For **days and hours**, trade by **24 h = 1 day**, never 60. For example, 20 h × 2 = 40 h = 1 day 16 h.') },

        ]
      },

      summary: {
        figure: {
          svg: figMap,
          alt: q('Sơ đồ 3 băng ngang: Nhân thời gian đổi theo 60, Chia thời gian đổi phần dư sang phút, mốc 24 giờ bằng 1 ngày và ví dụ 3 giờ 60 phút đổi thành 4 giờ.', 'Three horizontal bands: Multiply and regroup by 60, Divide and convert leftover hours, 24 h = 1 day, and 3 h 60 min becoming 4 h.'),
          caption: q('Nhân, chia thời gian và hai mốc đổi 60 – 24.', 'Multiplying, dividing time and the 60 and 24 trade rules.')
        },
        keyPoints: [
          { svg: kpMul, alt: q('Đổi 60 phút thành 1 giờ, 60 giây thành 1 phút.', 'Trade 60 min for 1 h, 60 s for 1 min.'), text: q('Nhân từng đơn vị, đổi theo 60.', 'Multiply units, regroup by 60.') },
          { svg: kpDiv, alt: q('Chia giờ trước, đổi giờ dư sang phút rồi chia tiếp.', 'Divide hours first, convert leftover hours to minutes.'), text: q('Chia lớn trước, đổi dư ra phút.', 'Divide big first, trade leftovers.') },
          { svg: kpDay, alt: q('24 giờ bằng 1 ngày, không đổi theo 60.', '24 hours equal 1 day, never 60.'), text: q('Ngày và giờ đổi theo mốc 24.', 'Days and hours trade by 24.') },
          { svg: kpEst, alt: q('Ước lượng để kiểm, sát mốc phải tính chính xác.', 'Estimate to check; compute exactly when close.'), text: q('Ước lượng kiểm nhanh, sát mốc tính kĩ.', 'Estimate to check; compute if close.') }
        ],
        links: [
          { lesson: 's3-museum-visit', note: q('Ở lớp 3 con đã học cộng giờ phút có nhớ 60 phút thành 1 giờ. Bài này mở rộng sang nhân và chia nhiều phần bằng nhau.', 'In grade 3 you added hours and minutes by trading 60 min for 1 h. This lesson extends that to multiplying and dividing.') },
          { lesson: 'p6-time', note: q('Lên lớp 6 con sẽ gặp lại mốc 60 khi đổi giờ thập phân và đọc đồng hồ bấm giây trong thí nghiệm.', 'In grade 6 you will reuse base 60 for decimal hours and timing experiments with a stopwatch.') }
        ]
      },

      practice: {
        questions: [
          { id: 'm5tc-p1', type: 'mcq', kind: 'find-error',
            prompt: q('Giả sử có 4 tiết đọc sách, mỗi tiết 2 giờ 15 phút. Minh đổi thành 2,15 giờ rồi nhân 4 ra 8,6 giờ. Minh sai ở đâu?', 'Suppose 4 reading sessions take 2 h 15 min each. Minh writes 2.15 h × 4 = 8.6 h. Where is Minh wrong?'),
            options: [
              { text: q('Đổi 2 giờ 15 phút thành 2,15 giờ là sai, vì 1 giờ có 60 phút', 'Writing 2 h 15 min as 2.15 h is wrong since 1 h has 60 min'), correct: true, feedback: q('Chính xác. 15 phút là 1/4 giờ (0,25 giờ), nên 2 giờ 15 phút = 2,25 giờ. Nhân 4 đúng bằng 9 giờ.', 'Exactly! 15 min is a quarter hour (0.25 h), so 2 h 15 min = 2.25 h, and × 4 gives 9 hours.') },
              { text: q('Nhân nhầm 2,15 với 4 thành 8,6; đúng ra tích đó bằng 8,4 giờ', 'Multiplied 2.15 × 4 wrongly as 8.6; the product should be 8.4'), feedback: q('Con nhân lại 2,15 × 4 xem. Phép nhân ấy không sai, con tìm ở bước trước đó.', 'Work out 2.15 × 4 again. That product is fine, so look at the step before it.') },
              { text: q('Không được nhân số đo thời gian với 4 mà phải cộng bốn lần', 'You cannot multiply time by 4 and must add four times instead'), feedback: q('Nhân với 4 cũng chính là cộng bốn lần. Số đo thời gian vẫn nhân được.', 'Multiplying by 4 is the same as adding four times. Times can be multiplied.') },
              { text: q('Đổi đúng 2,15 giờ, chỉ sai vì quên cộng thêm 15 phút vào cuối', '2.15 h is right; the mistake was forgetting to add 15 min at the end'), feedback: q('Trước khi cộng thêm, con xem lại bước đổi: phần “,15” có đúng là 15 phút không?', 'Before adding more, check the first step: is the “.15” really 15 min?') }
            ],
            explain: q('2 giờ 15 phút không bằng 2,15 giờ. Nhân trực tiếp từng đơn vị: 2 giờ 15 phút × 4 = 8 giờ 60 phút = 9 giờ.', '2 h 15 min is not 2.15 h. Multiply each unit: 2 h 15 min × 4 = 8 h 60 min = 9 h.') },

          { id: 'm5tc-p2', type: 'mcq', kind: 'what-if',
            prompt: q('Giả sử máy bơm chạy 18 giờ mỗi tuần. Tổng thời gian chạy đủ 2 ngày đêm thì phải kiểm tra máy. Sau 3 tuần đã tới lúc chưa?', 'Suppose a pump runs 18 h a week. It needs a check once its running time reaches 2 full days. Is it due after 3 weeks?'),
            options: [
              { text: q('Chưa, 54 giờ chưa đủ 60 giờ của một ngày', 'No, 54 h is short of the 60 h in one day'), feedback: q('Con lấy mốc 60 của phút. Một ngày đêm có bao nhiêu giờ?', 'You used the 60 from minutes. How many hours are in a full day?') },
              { text: q('Rồi, máy đã chạy 2 ngày và 6 giờ', 'Yes, it has run for 2 days and 6 h'), correct: true, feedback: q('Đúng rồi. 18 × 3 = 54 giờ, nhiều hơn 48 giờ của 2 ngày đêm.', 'Right. 18 × 3 = 54 h, more than the 48 h in 2 full days.') },
              { text: q('Chưa, máy mới chạy 1 ngày 30 giờ', 'No, it has only run for 1 day 30 h'), feedback: q('30 giờ vẫn còn đủ để đổi thêm một ngày nữa.', '30 h is still enough to trade for one more day.') },
              { text: q('Rồi, máy đã chạy 4 ngày và 6 giờ', 'Yes, it has run for 4 days and 6 h'), feedback: q('Con đổi 12 giờ thành 1 ngày. “Ngày đêm” gồm cả ban ngày và ban đêm.', 'You traded 12 h for 1 day. A full day includes both daytime and night.') }
            ],
            explain: q('18 × 3 = 54 giờ. 54 = 24 × 2 + 6, tức 2 ngày 6 giờ, nên đã tới lúc kiểm tra.', '18 × 3 = 54 h. 54 = 24 × 2 + 6, which is 2 days 6 h, so the check is due.') },

          { id: 'm5tc-p3', type: 'numeric', kind: 'compute',
            prompt: q('Bốn bạn chia đều 11 phút 16 giây để thuyết trình. Mỗi bạn được 2 phút và bao nhiêu giây?', 'Four pupils share 11 min 16 s equally for a talk. Each gets 2 minutes and how many seconds?'),
            answer: 49, tolerance: 0, unit: q('giây', 'seconds'),
            commonErrors: [
              { value: 4, feedback: q('Con mới chia 16 giây cho 4. Còn mấy phút dư chưa chia? Đổi ra giây rồi gộp vào.', 'You only divided the 16 s by 4. How many minutes are left over? Trade them for seconds and add.') },
              { value: 79, feedback: q('Con đổi 1 phút thành 100 giây rồi. Một phút có bao nhiêu giây?', 'You traded 1 min for 100 s. How many seconds are in a minute?') },
              { value: 19, feedback: q('Con mới đổi 1 phút dư. Chia 11 phút cho 4 thì dư mấy phút?', 'You traded only 1 leftover minute. How many minutes are left when you divide 11 min by 4?') }
            ],
            wrongFeedback: q('Chia số phút trước. Phần phút dư con đổi ra giây, gộp với 16 giây rồi chia tiếp.', 'Divide the minutes first. Trade the leftover minutes for seconds, add the 16 s, then divide again.'),
            explain: q('11 phút : 4 = 2 phút dư 3 phút (= 180 giây); (180 + 16) : 4 = 196 : 4 = 49 giây.', '11 min ÷ 4 = 2 min rem 3 min (180 s); (180 + 16) ÷ 4 = 49 s.') },

          { id: 'm5tc-p4', type: 'mcq', kind: 'connect',
            figure: {
              svg: picConnect,
              alt: q('Phòng chiếu: hai phim nối nhau, mỗi phim 38 phút 45 giây; bắt đầu 9 giờ, trả phòng 10 giờ 17 phút.', 'Screening room: two films in a row, 38 min 45 s each; start 9:00, room free at 10:17.')
            },
            prompt: q('Hai phim ngắn, mỗi phim 38 phút 45 giây, chiếu liền nhau từ 9 giờ. Phòng phải trả lúc 10 giờ 17 phút. Có kịp không?', 'Two short films, 38 min 45 s each, run back to back from 9:00. The room must be free at 10:17. Do they finish in time?'),
            options: [
              { text: q('Kịp, vì hết lúc 10 giờ 16 phút 45 giây', 'Yes, they end at 10:16 and 45 seconds'), feedback: q('Con nhân 38 phút với 2 rồi nhưng để nguyên 45 giây. Có hai phim nên giây cũng nhân 2.', 'You doubled 38 min but left 45 s as it was. There are two films, so double the seconds too.') },
              { text: q('Kịp, vì hết lúc 10 giờ 16 phút 30 giây', 'Yes, they end at 10:16 and 30 seconds'), feedback: q('90 giây có một phút trong đó. Con nhớ cộng phút ấy vào số phút.', '90 s contains one minute. Remember to add it to the minutes.') },
              { text: q('Trễ, vì hết lúc 10 giờ 17 phút 30 giây', 'No, they end at 10:17 and 30 seconds'), correct: true, feedback: q('Đúng rồi. 76 phút 90 giây = 1 giờ 17 phút 30 giây, trễ 30 giây.', 'Right. 76 min 90 s = 1 h 17 min 30 s, which is 30 seconds late.') },
              { text: q('Trễ, vì tới đúng 10 giờ 18 phút mới hết', 'No, they end at exactly 10:18 sharp'), feedback: q('Con làm tròn mỗi phim lên 39 phút. Khi sát giờ thì phải tính cả giây.', 'You rounded each film up to 39 min. When it is this close, count the seconds.') }
            ],
            explain: q('38 phút 45 giây × 2 = 76 phút 90 giây = 1 giờ 17 phút 30 giây. Bắt đầu 9 giờ thì hết lúc 10 giờ 17 phút 30 giây, trễ 30 giây.', '38 min 45 s × 2 = 76 min 90 s = 1 h 17 min 30 s. Starting at 9:00, they end at 10:17:30, 30 seconds late.') },

          { id: 'm5tc-p5', type: 'order', kind: 'explain',
            prompt: q('Xếp 4 bước chia 7 giờ 40 phút : 4 theo đúng thứ tự.', 'Put the 4 steps for dividing 7 h 40 min ÷ 4 in the right order.'),
            items: [
              { text: q('Chia số giờ: 7 giờ : 4 được 1 giờ, dư 3 giờ', 'Divide hours: 7 h ÷ 4 gives 1 h, 3 h left') },
              { text: q('Đổi phần dư: 3 giờ = 180 phút', 'Trade leftovers: 3 h = 180 min') },
              { text: q('Gộp số phút: 180 phút + 40 phút = 220 phút', 'Add minutes: 180 min + 40 min = 220 min') },
              { text: q('Chia số phút: 220 : 4 = 55 phút (được 1 giờ 55 phút)', 'Divide minutes: 220 ÷ 4 = 55 min (gives 1 h 55 min)') }
            ],
            wrongFeedback: q('Con xem lại: mỗi bước dùng con số vừa tìm được ở bước nào? Phần dư phải có trước rồi mới đổi được.', 'Look again: which step produces the number each line uses? You need the leftover before you can trade it.'),
            explain: q('Bốn bước: chia giờ → đổi giờ dư ra phút → cộng số phút → chia tiếp cho 4.', 'Four steps: divide hours → convert leftover hours → add minutes → divide by 4.') }
        ]
      },

      apply: {
        intro: q(
          'Từ chọn lịch tập, hẹn giờ tưới cây đến chia giờ thuyết trình, con hãy tính thật chuẩn để quyết định nhé.',
          'From picking practice plans to timing the garden watering and sharing presentation time, calculate carefully, then decide.'
        ),
        questions: [
          { id: 'm5tc-a1', type: 'mcq', kind: 'real-world',
            prompt: q('Giả sử con có 7 giờ tập đàn. Lịch A: 5 buổi, mỗi buổi 1 giờ 26 phút. Lịch B: 4 buổi, mỗi buổi 1 giờ 44 phút. Lịch nào không quá 7 giờ?', 'Suppose you have 7 h for music. Plan A: 5 sessions of 1 h 26 min. Plan B: 4 sessions of 1 h 44 min. Which plan stays within 7 h?'),
            options: [
              { text: q('Chọn lịch A (6 giờ 30 phút), vì 130 phút đổi ra 1 giờ 30 phút', 'Pick Plan A (6 h 30 min), as 130 min is 1 h 30 min'), feedback: q('130 phút có mấy lần 60 phút? Con đổi lại rồi cộng với 5 giờ.', 'How many lots of 60 min are in 130 min? Trade again, then add 5 h.') },
              { text: q('Chọn lịch nào cũng được, vì cả hai đều ước lượng tròn 7 giờ', 'Either plan works, since both estimate around 7 hours'), feedback: q('Khi hai kết quả rất sát mốc 7 giờ, ước lượng không đủ để quyết; phải tính chính xác từng phút.', 'When two totals are very close to 7 h, estimation cannot decide; you must calculate exactly.') },
              { text: q('Chọn lịch B (6 giờ 56 phút), vì lịch A ra tới 7 giờ 10 phút', 'Plan B (6 h 56 min), because Plan A totals 7 h 10 min'), correct: true, feedback: q('Chính xác. Lịch A = 5 giờ 130 phút = 7 giờ 10 phút (quá 10 phút); lịch B = 4 giờ 176 phút = 6 giờ 56 phút (vừa đủ).', 'Exact! Plan A = 5 h 130 min = 7 h 10 min (10 min over); Plan B = 4 h 176 min = 6 h 56 min (fits).') },
              { text: q('Cả hai đều vượt 7 giờ, vì lịch B làm tròn ra 8 giờ', 'Both exceed 7 hours, because Plan B rounds up to 8 h'), feedback: q('Làm tròn 1 giờ 44 phút lên 2 giờ thì tổng to ra nhiều. Con tính đúng từng phút.', 'Rounding 1 h 44 min up to 2 h adds a lot. Work out the exact minutes.') }
            ],
            explain: q('Lịch A = 7 giờ 10 phút > 7 giờ; lịch B = 6 giờ 56 phút < 7 giờ. Hai số sát nhau nên cần tính chính xác.', 'Plan A = 7 h 10 min > 7 h; Plan B = 6 h 56 min < 7 h. Close numbers need exact calculation.') },

          { id: 'm5tc-a2', type: 'numeric', kind: 'real-world',
            prompt: q('Giả sử máy tưới cây chạy 5 giờ 50 phút mỗi ngày. Sau 6 ngày, máy chạy tổng cộng 1 ngày và bao nhiêu giờ?', 'Suppose a garden sprinkler runs 5 h 50 min every day. After 6 days it has run for 1 day and how many hours in total?'),
            answer: 11, tolerance: 0, unit: q('giờ', 'hours'),
            commonErrors: [
              { value: 6, feedback: q('Con mới nhân số giờ. Mỗi ngày còn 50 phút nữa: 6 ngày được thêm mấy giờ?', 'You multiplied only the hours. Each day has 50 min more: how many extra hours is that in 6 days?') },
              { value: 9, feedback: q('Con đổi 300 phút như thể 100 phút là một giờ. Một giờ có 60 phút, con đổi lại rồi cộng.', 'You traded 300 min as if 100 min made an hour. An hour has 60 min: trade again, then add.') },
              { value: 35, feedback: q('Đó là tổng số giờ. Đề hỏi “1 ngày và bao nhiêu giờ”: một ngày có mấy giờ?', 'That is the total in hours. The question says “1 day and how many hours”: how many hours are in a day?') }
            ],
            wrongFeedback: q('Nhân cả giờ lẫn phút với 6, đổi phút ra giờ, rồi tách riêng 1 ngày ra khỏi tổng số giờ.', 'Multiply both hours and minutes by 6, trade minutes for hours, then take 1 day out of the total hours.'),
            explain: q('5 giờ 50 phút × 6 = 30 giờ 300 phút = 35 giờ = 1 ngày 11 giờ.', '5 h 50 min × 6 = 30 h 300 min = 35 h = 1 day 11 h.') },

          { id: 'm5tc-a3', type: 'mcq', kind: 'real-world',
            prompt: q('Giả sử 3 giờ 15 phút chia đều cho 5 tổ thuyết trình. Tổ 3 định nói 42 phút, tổ 4 định nói 36 phút. Tổ nào phải rút, ít nhất mấy phút?', 'Suppose 3 h 15 min is shared equally by 5 teams. Team 3 plans 42 min, Team 4 plans 36 min. Who must cut, and by at least how much?'),
            options: [
              { text: q('Tổ 3 rút ít nhất 6 phút, vì mỗi tổ chỉ được 36 phút', 'Team 3 cuts at least 6 min, as each gets 36 min'), feedback: q('36 phút mới là 180 : 5, con quên cộng thêm 15 phút vào trước khi chia 5.', '36 min is only 180 ÷ 5; remember to add the extra 15 min before dividing by 5.') },
              { text: q('Không tổ nào cần rút, vì mỗi tổ có tới 63 phút nói', 'Neither team needs to cut, as each gets 63 min'), feedback: q('Con đổi 3 giờ thành 300 phút rồi. Một giờ có bao nhiêu phút?', 'You turned 3 h into 300 min. How many minutes are in an hour?') },
              { text: q('Tổ 3 rút ít nhất 3 phút, vì mỗi tổ chỉ được 39 phút', 'Team 3 cuts at least 3 min, as each gets 39 min'), correct: true, feedback: q('Đúng rồi. 3 giờ 15 phút = 195 phút; 195 : 5 = 39 phút mỗi tổ. Tổ 3 nói 42 phút nên cần rút ít nhất 42 − 39 = 3 phút.', 'Yes! 3 h 15 min = 195 min; 195 ÷ 5 = 39 min per team. Team 3 at 42 min must cut at least 3 min.') },
              { text: q('Cả hai tổ đều vượt giờ, vì bỏ 3 giờ dư chỉ còn 3 phút', 'Both teams exceed time, as skipping 3 h leaves 3 min'), feedback: q('Không được bỏ 3 giờ! Con đổi 3 giờ ra phút rồi gộp với 15 phút, sau đó mới chia.', 'Never drop the 3 hours! Trade them for minutes, add the 15 min, and only then divide.') }
            ],
            explain: q('3 giờ 15 phút = 195 phút; 195 : 5 = 39 phút/tổ. Chỉ tổ 3 (42 phút) vượt 3 phút nên cần rút ngắn.', '3 h 15 min = 195 min; 195 ÷ 5 = 39 min/team. Only Team 3 (42 min) is 3 min over.') }
        ],
        mission: q(
          'Con xem thời khoá biểu ở nhà (ví dụ thời gian tự học hoặc đọc sách mỗi tối), nhân lên cho 5 ngày trong tuần rồi đổi phút thừa ra giờ và kiểm tra với bố mẹ nhé.',
          'Check your daily reading or study time at home, multiply it by 5 weekdays, trade extra minutes into hours, and verify with a parent.'
        )
      },

      review: {
        cards: [
          { id: 'm5tc-r1', front: q('Khi nhân số đo giờ và phút với một số, bước cuối cùng cần kiểm tra gì?', 'When multiplying hours and minutes by a number, what must you check at the end?'),
            back: q('Nếu số phút từ 60 trở lên, phải đổi mỗi 60 phút thành 1 giờ rồi cộng sang cột giờ.', 'If minutes reach 60 or more, trade every 60 minutes for 1 hour and add it to the hours.') },
          { id: 'm5tc-r2', front: q('Khi chia số đo thời gian mà số giờ còn dư, ta xử lí phần giờ dư thế nào?', 'When dividing time leaves leftover hours, what do you do with them?'),
            back: q('Đổi phần giờ dư sang phút (nhân với 60), cộng vào số phút sẵn có rồi mới chia tiếp.', 'Convert leftover hours to minutes (multiply by 60), add the existing minutes, then keep dividing.') },
          { id: 'm5tc-r3', front: q('Đổi giờ sang ngày có dùng mốc 60 như phút sang giờ không?', 'Do hours convert to days by 60 like minutes to hours?'),
            back: q('Không. 1 ngày có 24 giờ, nên cứ 24 giờ đổi thành 1 ngày (ví dụ 28 giờ = 1 ngày 4 giờ).', 'No. 1 day has 24 hours, so every 24 hours makes 1 day (for example, 28 h = 1 day 4 h).') },
          { id: 'm5tc-r4', front: q('Vì sao 3 giờ 30 phút không viết là 3,30 giờ?', 'Why is 3 hours 30 minutes not written as 3.30 hours?'),
            back: q('Vì 1 giờ có 60 phút chứ không phải 100 phút. 30 phút là nửa giờ, tức 0,5 giờ (3,5 giờ).', 'Because 1 hour has 60 minutes, not 100. 30 minutes is half an hour, which is 0.5 h (3.5 h).') },
          { id: 'm5tc-r5', front: q('Khi nào ước lượng thời gian không đủ để chọn lịch?', 'When is estimating time not enough to choose a schedule?'),
            back: q('Khi tổng thời gian hai lịch sát nhau và sát mốc cho phép; khi đó cần tính chính xác từng phút.', 'When two totals are close to each other and near the limit; then you must compute exact minutes.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
