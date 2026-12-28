/* [Gemini] m2-numbers-1000 · Các số đến 1 000 (grade 2, Toán).
 * Based on Chương trình GDPT 2018 môn Toán (Thông tư 32/2018/TT-BGDĐT), topic "Các số trong phạm vi 1 000" (lớp 2).
 * CHỜ ĐỐI CHIẾU SGK: tên bài, số bài và cách diễn đạt cụ thể chưa đối chiếu bản in SGK Toán 2 Kết nối tri thức.
 * Formatting: 1 000 with space in Vietnamese, 1,000 with comma in English.
 * Counting rule for tests: obj-cube, obj-rod, obj-flat, obj-bundle, obj-box, obj-seat.
 * All text, drawings and widget code are 100% original.
 */
(function (root) {
  'use strict';
  var KL = root.KL, T = KL.svg.t, card = KL.svg.card, arrow = KL.svg.arrow;
  var INK = '#1e293b', GREY = '#475569', GREEN = '#15803d', BLUE = '#2563eb', RED = '#dc2626', ORANGE = '#ea580c';

  function q(vi, en, sayBi) {
    var o = { vi: vi, en: en };
    if (sayBi) o.say = sayBi;
    return o;
  }
  function searchUrl(s) { return 'https://www.youtube.com/results?search_query=' + encodeURIComponent(s); }
  function pic(inner) { return '<svg viewBox="0 0 160 120" xmlns="http://www.w3.org/2000/svg"><rect width="160" height="120" rx="14" fill="#f8fafc"/>' + inner + '</svg>'; }
  function say(x, y, s, size, fill) { return T(x, y, String(s), String(s), { size: size || 34, weight: 800, fill: fill || INK }); }
  function label(x, y, vi, en, size, fill) { return T(x, y, vi, en, { size: size || 26, weight: 800, fill: fill || INK }); }
  function numCard(vi, en) {
    if (!en || en === vi) return pic(say(80, 74, vi, String(vi).length > 5 ? 30 : 40));
    return pic(T(80, 62, vi, en, { size: 30, weight: 800, fill: INK }));
  }

  /* ---------- drawing kit ---------- */
  function cube(x, y, sz) {
    sz = sz || 18;
    return '<g class="obj-cube"><rect x="' + x + '" y="' + y + '" width="' + sz + '" height="' + sz + '" rx="3" fill="#fbbf24" stroke="#b45309" stroke-width="2"/></g>';
  }
  function rod(x, y, w, h) {
    w = w || 12; h = h || 66;
    return '<g class="obj-rod"><rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="2" fill="#34d399" stroke="#047857" stroke-width="2"/></g>';
  }
  function flat(x, y, w, h) {
    w = w || 48; h = h || 44;
    return '<g class="obj-flat"><rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="4" fill="#60a5fa" stroke="#1d4ed8" stroke-width="2.2"/>' +
      '<line x1="' + (x + w / 2) + '" y1="' + y + '" x2="' + (x + w / 2) + '" y2="' + (y + h) + '" stroke="#bfdbfe" stroke-width="1.5"/>' +
      '<line x1="' + x + '" y1="' + (y + h / 2) + '" x2="' + (x + w) + '" y2="' + (y + h / 2) + '" stroke="#bfdbfe" stroke-width="1.5"/></g>';
  }
  function bundle100(cx, cy) {
    return '<g class="obj-bundle"><rect x="' + (cx - 26) + '" y="' + (cy - 24) + '" width="52" height="48" rx="8" fill="#dbeafe" stroke="#2563eb" stroke-width="2.5"/>' +
      '<line x1="' + (cx - 26) + '" y1="' + (cy + 10) + '" x2="' + (cx + 26) + '" y2="' + (cy + 10) + '" stroke="#ef4444" stroke-width="4"/>' +
      '<text x="' + cx + '" y="' + (cy - 4) + '" text-anchor="middle" font-size="20" font-weight="800" fill="#1e3a8a">100</text></g>';
  }
  function chalkBox(x, y) {
    return '<g class="obj-box"><rect x="' + x + '" y="' + y + '" width="54" height="36" rx="6" fill="#fef3c7" stroke="#d97706" stroke-width="2.2"/>' +
      '<text x="' + (x + 27) + '" y="' + (y + 26) + '" text-anchor="middle" font-size="22" font-weight="800" fill="#92400e">10</text></g>';
  }
  function seatIcon(cx, cy, num) {
    return '<g class="obj-seat"><rect x="' + (cx - 34) + '" y="' + (cy - 34) + '" width="68" height="44" rx="10" fill="#e0e7ff" stroke="#4338ca" stroke-width="2.5"/>' +
      '<rect x="' + (cx - 40) + '" y="' + (cy + 10) + '" width="80" height="16" rx="6" fill="#c7d2fe" stroke="#4338ca" stroke-width="2.5"/>' +
      '<text x="' + cx + '" y="' + (cy - 3) + '" text-anchor="middle" font-size="24" font-weight="800" fill="#1e1b4b">' + num + '</text></g>';
  }

  /* ---------- figures ---------- */
  // Hook: room door sign with "?" and speech bubble "ba trăm linh năm"
  var figHook = card(
    '<rect x="46" y="24" width="110" height="166" rx="10" fill="#fef3c7" stroke="#b45309" stroke-width="3"/>' +
    '<rect x="64" y="42" width="74" height="44" rx="8" fill="#ffffff" stroke="#1e293b" stroke-width="2.5"/>' +
    say(101, 76, '?', 34, BLUE) +
    '<circle cx="138" cy="120" r="6" fill="#92400e"/>' +
    '<rect x="176" y="40" width="204" height="142" rx="16" fill="#eff6ff" stroke="#2563eb" stroke-width="2.5"/>' +
    T(278, 84, ['ba trăm', 'linh năm'], ['three hundred', 'and five'], { size: 24, weight: 800, fill: BLUE }),
    210
  );

  // Why chain 1: 10 ones -> 1 ten, 10 tens -> 1 hundred, 10 hundreds -> 1 000
  var chainOnes = (function () {
    var s = '';
    for (var i = 0; i < 10; i++) {
      var r = Math.floor(i / 5), c = i % 5;
      s += cube(34 + c * 24, 54 + r * 28, 18);
    }
    s += arrow(172, 82, 232, 82, GREY, 4) + rod(284, 34, 24, 96);
    s += label(200, 166, '10 đơn vị = 1 chục', '10 ones = 1 ten', 26);
    return card(s, 208);
  })();
  var chainTens = (function () {
    var s = '';
    for (var i = 0; i < 10; i++) s += rod(26 + i * 15, 44, 10, 74);
    s += arrow(190, 82, 238, 82, GREY, 4) + flat(262, 42, 84, 78);
    s += label(200, 166, '10 chục = 1 trăm', '10 tens = 1 hundred', 26);
    return card(s, 208);
  })();
  var chainHundreds = (function () {
    var s = '';
    for (var i = 0; i < 10; i++) {
      var r = Math.floor(i / 5), c = i % 5;
      s += flat(20 + c * 36, 36 + r * 42, 30, 34);
    }
    s += arrow(208, 76, 246, 76, GREY, 4);
    s += '<rect x="264" y="34" width="106" height="86" rx="12" fill="#dbeafe" stroke="#1d4ed8" stroke-width="3"/>';
    s += T(317, 78, '1 000', '1,000', { size: 32, weight: 800, fill: BLUE });
    s += label(200, 166, '10 trăm = 1 nghìn', '10 hundreds = 1,000', 26);
    return card(s, 208);
  })();

  // Check 1: 5 hundred-flats and 6 unit-cubes (0 tens) -> 506
  var fig506 = (function () {
    var s = '<rect x="18" y="18" width="144" height="132" rx="10" fill="#eff6ff" stroke="#93c5fd" stroke-width="2"/>';
    s += '<rect x="172" y="18" width="84" height="132" rx="10" fill="#ecfdf5" stroke="#86efac" stroke-width="2"/>';
    s += '<rect x="266" y="18" width="116" height="132" rx="10" fill="#fffbeb" stroke="#fcd34d" stroke-width="2"/>';
    for (var i = 0; i < 5; i++) {
      var r = Math.floor(i / 3), c = i % 3;
      s += flat(28 + c * 42, 32 + r * 48, 36, 38);
    }
    for (var j = 0; j < 6; j++) {
      var cr = Math.floor(j / 3), cc = j % 3;
      s += cube(284 + cc * 28, 44 + cr * 36, 20);
    }
    s += label(90, 180, 'trăm', 'hundreds', 24, BLUE) + label(214, 180, 'chục', 'tens', 24, GREEN) + label(324, 180, 'đơn vị', 'ones', 24, ORANGE);
    return card(s, 218);
  })();

  // Why chain 2: comparing 3-digit numbers
  var chainCmpH = card(
    '<rect x="34" y="42" width="136" height="80" rx="12" fill="#eff6ff" stroke="#2563eb" stroke-width="3"/>' +
    '<rect x="230" y="42" width="136" height="80" rx="12" fill="#f8fafc" stroke="#94a3b8" stroke-width="2.5"/>' +
    say(102, 96, '612', 40, BLUE) + say(200, 96, '>', 40, RED) + say(298, 96, '489', 40) +
    label(200, 166, '6 trăm > 4 trăm', '6 hundreds > 4 hundreds', 26),
    208
  );
  var chainCmpT = card(
    '<rect x="34" y="42" width="136" height="80" rx="12" fill="#ecfdf5" stroke="#15803d" stroke-width="3"/>' +
    '<rect x="230" y="42" width="136" height="80" rx="12" fill="#f8fafc" stroke="#94a3b8" stroke-width="2.5"/>' +
    say(102, 96, '751', 40, GREEN) + say(200, 96, '>', 40, RED) + say(298, 96, '728', 40) +
    label(200, 166, '5 chục > 2 chục', '5 tens > 2 tens', 26),
    208
  );
  var chainCmpO = card(
    '<rect x="34" y="42" width="136" height="80" rx="12" fill="#fffbeb" stroke="#d97706" stroke-width="3"/>' +
    '<rect x="230" y="42" width="136" height="80" rx="12" fill="#f8fafc" stroke="#94a3b8" stroke-width="2.5"/>' +
    say(102, 96, '834', 40, ORANGE) + say(200, 96, '>', 40, RED) + say(298, 96, '831', 40) +
    label(200, 166, '4 đơn vị > 1 đơn vị', '4 ones > 1 one', 26),
    208
  );

  // Check 2: compare 629 and 598 (neutral boxes — no hint!)
  var figCmp629 = card(
    '<rect x="32" y="48" width="140" height="84" rx="14" fill="#ffffff" stroke="#475569" stroke-width="3"/>' +
    '<rect x="228" y="48" width="140" height="84" rx="14" fill="#ffffff" stroke="#475569" stroke-width="3"/>' +
    say(102, 104, '629', 42) + say(200, 102, '?', 38, BLUE) + say(298, 104, '598', 42) +
    label(200, 174, 'Số nào lớn hơn?', 'Which is greater?', 26),
    214
  );

  // Summary figure (4 boxes) & 4 keyPoints
  var figSummary = (function () {
    var b = function (x, y) { return '<rect x="' + x + '" y="' + y + '" width="180" height="176" rx="14" fill="#fff" stroke="#cbd5e1" stroke-width="2.5"/>'; };
    var s = b(14, 14) + T(104, 60, '1 000', '1,000', { size: 36, weight: 800, fill: BLUE }) + label(104, 144, '10 trăm', '10 hundreds', 26);
    s += b(206, 14) + say(296, 86, '1 · 2 · 3', 34, GREEN) + label(296, 144, '3 hàng số', '3 places', 26);
    s += b(14, 204) + say(104, 278, '305', 40, ORANGE) + label(104, 336, 'số 0 giữ chỗ', '0 holds place', 26);
    s += b(206, 204) + say(296, 278, '612 > 489', 30, RED) + label(296, 336, 'so hàng trăm', 'hundreds first', 26);
    return card(s, 396);
  })();

  var kpThousand = card(T(200, 74, '1 000', '1,000', { size: 44, weight: 800, fill: BLUE }) + label(200, 160, '10 trăm = 1 nghìn', '10 hundreds = 1,000', 26), 204);
  var kpPlaces = card(
    '<rect x="36" y="28" width="96" height="68" rx="10" fill="#eff6ff" stroke="#2563eb" stroke-width="2.5"/>' +
    '<rect x="152" y="28" width="96" height="68" rx="10" fill="#ecfdf5" stroke="#15803d" stroke-width="2.5"/>' +
    '<rect x="268" y="28" width="96" height="68" rx="10" fill="#fffbeb" stroke="#d97706" stroke-width="2.5"/>' +
    say(84, 74, '1', 36, BLUE) + say(200, 74, '2', 36, GREEN) + say(316, 74, '3', 36, ORANGE) +
    label(84, 132, 'trăm', 'hundreds', 24) + label(200, 132, 'chục', 'tens', 24) + label(316, 132, 'đơn vị', 'ones', 24),
    174
  );
  var kpZero = card(say(200, 78, '305', 48, ORANGE) + label(200, 134, '0 giữ hàng chục', '0 holds the tens', 26), 178);
  var kpCompare = card(say(200, 78, '612 > 489', 40, RED) + label(200, 134, 'so từ hàng trăm', 'start at hundreds', 26), 178);

  // Practice 1 (find-error): 397, 398, 399, ? (Na wrote 3100)
  var figAfter399 = card(
    '<line x1="28" y1="98" x2="372" y2="98" stroke="#64748b" stroke-width="4"/>' +
    say(66, 78, '397', 30) + say(150, 78, '398', 30) + say(234, 78, '399', 30) + say(326, 78, '?', 34, BLUE) +
    label(200, 152, 'Na viết: 3 100', 'Na wrote: 3,100', 26),
    194
  );

  // Practice 2 (what-if): 715 sticks + 1 bundle of 100
  var figAdd100 = card(
    '<rect x="28" y="42" width="144" height="90" rx="14" fill="#f1f5f9" stroke="#475569" stroke-width="2.5"/>' +
    say(100, 98, '715', 40) +
    say(206, 98, '+', 40, BLUE) +
    bundle100(296, 86) +
    label(200, 174, 'Thêm 1 bó 100 que', 'Add 1 bundle of 100', 26),
    216
  );

  // Practice 3 (connect): 10 boxes of 10 chalks
  var figChalk10 = (function () {
    var s = '';
    for (var i = 0; i < 10; i++) {
      var r = Math.floor(i / 5), c = i % 5;
      s += chalkBox(34 + c * 68, 30 + r * 52);
    }
    s += label(200, 168, '10 hộp, mỗi hộp 10 viên', '10 boxes of 10 chalks', 26);
    return card(s, 210);
  })();

  // Practice 4 (compute): read 904
  var figRead904 = card(
    '<rect x="92" y="34" width="216" height="92" rx="16" fill="#eff6ff" stroke="#2563eb" stroke-width="3"/>' +
    say(200, 96, '904', 52, BLUE) +
    label(200, 168, 'Đọc số này thế nào?', 'How is this read?', 26),
    210
  );

  // Apply 1 (real-world): book with 472 pages, bookmark at 427
  var figPages = card(
    '<rect x="34" y="32" width="150" height="106" rx="10" fill="#fef3c7" stroke="#b45309" stroke-width="3"/>' +
    '<rect x="216" y="32" width="150" height="106" rx="10" fill="#e0f2fe" stroke="#0369a1" stroke-width="3"/>' +
    say(109, 94, '472', 38) + say(291, 94, '427', 38, BLUE) +
    label(109, 172, 'cả quyển', 'total pages', 24) + label(291, 172, 'đã đọc đến', 'now on page', 24),
    212
  );

  // Apply 2 (real-world): ticket says "tám trăm linh chín", 3 seats shown with "?"
  var figSeats = card(
    '<rect x="52" y="22" width="296" height="62" rx="12" fill="#fef3c7" stroke="#d97706" stroke-width="2.5"/>' +
    label(200, 52, 'tám trăm linh chín', 'eight hundred and nine', 24, ORANGE) +
    seatIcon(84, 152, '?') + seatIcon(200, 152, '?') + seatIcon(316, 152, '?'),
    194
  );

  /* ---------- small option pictures ---------- */
  var picMarkDone = pic('<circle cx="80" cy="60" r="34" fill="#dcfce7" stroke="#15803d" stroke-width="5"/><path d="M64,60 l11,12 l22,-24" fill="none" stroke="#15803d" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>');
  var picMarkNot = pic('<circle cx="80" cy="60" r="34" fill="#fee2e2" stroke="#dc2626" stroke-width="5"/><path d="M66,46 l28,28 M94,46 l-28,28" stroke="#dc2626" stroke-width="6" stroke-linecap="round"/>');

  var lesson = {
    id: 'm2-numbers-1000',
    version: 1,
    minutes: 15,
    summary: q('Số 0 ở giữa trong 305 để làm gì?', 'What does the middle 0 in 305 do?'),
    terms: [
      { vi: 'hàng trăm', en: 'hundreds place' },
      { vi: 'hàng chục', en: 'tens place' },
      { vi: 'hàng đơn vị', en: 'ones place' },
      { vi: 'một nghìn', en: 'one thousand' },
      { vi: 'so sánh', en: 'compare' }
    ],
    videos: [
      { kind: 'search', lang: 'vi', source: 'YouTube', title: q('Các số trong phạm vi 1 000 lớp 2', 'Numbers to 1,000 grade 2 (Vietnamese)'), url: searchUrl('Toán lớp 2 các số trong phạm vi 1000 Kết nối tri thức') },
      { kind: 'search', lang: 'vi', source: 'YouTube', title: q('So sánh các số có ba chữ số lớp 2', 'Comparing 3-digit numbers (Vietnamese)'), url: searchUrl('Toán lớp 2 so sánh các số có ba chữ số Kết nối tri thức') },
      { kind: 'search', lang: 'en', source: 'YouTube', title: q('Hàng trăm chục đơn vị đến 1,000 (tiếng Anh)', 'Place value hundreds tens ones to 1,000 for kids'), url: searchUrl('place value hundreds tens ones to 1000 for kids') }
    ],
    steps: {
      hook: {
        scenario: q('Cô đọc số phòng: ba trăm linh năm.', 'The teacher reads a room number: three hundred and five.'),
        figure: { svg: figHook, alt: q('Cánh cửa có biển số dấu hỏi và lời đọc ba trăm linh năm.', 'A door with a question-mark sign and the words three hundred and five.') },
        prompt: q('Số phòng đó viết thế nào?', 'How do you write that room number?'),
        options: [
          { text: q('35', '35'), svg: numCard('35'), alt: q('Số 35.', 'Number 35.') },
          { text: q('3 005', '3,005'), svg: numCard('3 005', '3,005'), alt: q('Số 3 005.', 'Number 3,005.') },
          { text: q('305', '305'), svg: numCard('305'), alt: q('Số 305.', 'Number 305.') }
        ],
        answer: 2,
        reveal: q('Viết là 305. Chữ số 0 giữ chỗ hàng chục vì không có chục nào.', 'It is 305. The digit 0 holds the tens place because there are no tens.')
      },
      explore: {
        intro: q('Con thêm khối trăm, chục, đơn vị, bấm Đổi khi đủ 10 rồi thử Đoán số.', 'Add hundreds, tens and ones, tap Trade at 10, then try Guess.'),
        widget: 'm2-numbers-1000/blocks',
        tasks: [
          { id: 'trade-ten', text: q('Thêm đủ 10 khối đơn vị rồi bấm Đổi.', 'Add 10 unit cubes and tap Trade.'), auto: true },
          { id: 'make-zero', text: q('Xếp số 204 có chữ số 0 ở giữa.', 'Build 204 with a 0 in the tens place.'), auto: true },
          { id: 'guess-read', text: q('Bấm Đoán số, chọn số rồi bấm Nghe.', 'Tap Guess, pick the number, then tap Listen.'), auto: true }
        ]
      },
      why: {
        blocks: [
          { type: 'chain', title: q('Đổi đủ 10 lên hàng lớn hơn', 'Trade 10 for the next place'), items: [
            { text: q('10 khối đơn vị đổi thành 1 thanh chục.', '10 ones trade for 1 ten.'), svg: chainOnes, alt: q('10 khối đơn vị đổi thành 1 thanh chục.', '10 unit cubes trade for 1 ten rod.') },
            { text: q('10 thanh chục đổi thành 1 tấm trăm.', '10 tens trade for 1 hundred.'), svg: chainTens, alt: q('10 thanh chục đổi thành 1 tấm trăm.', '10 ten rods trade for 1 hundred flat.') },
            { text: q('10 tấm trăm đổi thành 1 nghìn: 1 000.', '10 hundreds make 1 thousand: 1,000.'), svg: chainHundreds, alt: q('10 tấm trăm đổi thành số 1 000.', '10 hundred flats make 1,000.') }
          ] },
          { type: 'callout', kind: 'myth', text: q('Một trăm là 10 chục, tức 100 đơn vị, không phải 10 đơn vị. Chữ số 0 giữ chỗ cho hàng trống.', 'One hundred is 10 tens, or 100 ones, not 10 ones. Zero holds an empty place.') },
          { type: 'check', question: {
            id: 'w-place-zero', type: 'mcq',
            prompt: q('Có 5 tấm trăm và 6 khối đơn vị. Đó là số nào?', 'There are 5 hundred flats and 6 ones. Which number is it?'),
            figure: { svg: fig506, alt: q('Bảng có 5 tấm trăm, cột chục trống và 6 khối đơn vị.', 'Board with 5 hundred flats, empty tens column and 6 unit cubes.') },
            options: [
              { text: q('560', '560'), svg: numCard('560'), alt: q('Số 560.', 'Number 560.'), feedback: q('Con nhìn cột chục ở giữa xem có thanh chục nào không nhé.', 'Look at the middle tens column: are there any ten rods?') },
              { text: q('506', '506'), svg: numCard('506'), alt: q('Số 506.', 'Number 506.'), correct: true, feedback: q('Đúng rồi. 5 trăm, 0 chục và 6 đơn vị viết là 506.', 'Right. 5 hundreds, 0 tens and 6 ones is written 506.') },
              { text: q('56', '56'), svg: numCard('56'), alt: q('Số 56.', 'Number 56.'), feedback: q('56 chỉ có 5 chục thôi. Hình có 5 tấm trăm nên cần số 0 ở giữa.', '56 has only 5 tens. Here we have 5 hundreds, so 0 must hold the tens.') }
            ],
            explain: q('Hàng chục trống thì viết chữ số 0 giữ chỗ: 506.', 'When the tens column is empty, write 0 to hold its place: 506.')
          } },
          { type: 'chain', title: q('So sánh số có ba chữ số', 'Comparing 3-digit numbers'), items: [
            { text: q('So hàng trăm trước: 612 lớn hơn 489.', 'Compare hundreds first: 612 is greater than 489.'), svg: chainCmpH, alt: q('612 lớn hơn 489 vì 6 trăm lớn hơn 4 trăm.', '612 is greater than 489 because 6 hundreds beat 4 hundreds.') },
            { text: q('Trăm bằng nhau thì so hàng chục.', 'Equal hundreds: compare the tens next.'), svg: chainCmpT, alt: q('751 lớn hơn 728 vì 5 chục lớn hơn 2 chục.', '751 is greater than 728 because 5 tens beat 2 tens.') },
            { text: q('Trăm và chục bằng thì so đơn vị.', 'Equal hundreds and tens: compare the ones.'), svg: chainCmpO, alt: q('834 lớn hơn 831 vì 4 đơn vị lớn hơn 1 đơn vị.', '834 is greater than 831 because 4 ones beat 1 one.') }
          ] },
          { type: 'check', question: {
            id: 'w-compare-place', type: 'mcq',
            prompt: q('Hai số 629 và 598, số nào lớn hơn?', 'Between 629 and 598, which number is greater?'),
            figure: { svg: figCmp629, alt: q('Hai thẻ số 629 và 598 đặt cạnh nhau, giữa có dấu hỏi.', 'Two number cards 629 and 598 with a question mark between them.') },
            options: [
              { text: q('Số 629', '629'), svg: numCard('629'), alt: q('Số 629.', 'Number 629.'), correct: true, feedback: q('Đúng rồi. 6 trăm lớn hơn 5 trăm nên 629 lớn hơn 598.', 'Right. 6 hundreds is more than 5 hundreds, so 629 is greater.') },
              { text: q('Số 598', '598'), svg: numCard('598'), alt: q('Số 598.', 'Number 598.'), feedback: q('Đừng nhìn chữ số 9 và 8 ở cuối. Con so chữ số hàng trăm đầu tiên nhé.', 'Do not look at 9 and 8 at the end. Compare the hundreds digit first.') },
              { text: q('Bằng nhau', 'Equal'), svg: numCard('='), alt: q('Dấu bằng.', 'Equals sign.'), feedback: q('Con nhìn chữ số hàng trăm của hai số xem có giống nhau không.', 'Look at the hundreds digit of each number: are they the same?') }
            ],
            explain: q('Luôn so hàng trăm trước: 6 trăm lớn hơn 5 trăm.', 'Always check the hundreds first: 6 hundreds is greater than 5 hundreds.')
          } }
        ]
      },
      summary: {
        figure: { svg: figSummary, alt: q('Bốn khung: 10 trăm là 1 000; ba hàng trăm chục đơn vị; số 0 giữ chỗ như 305; so sánh từ hàng trăm.', 'Four boxes: 10 hundreds make 1,000; three places; zero holds place as in 305; compare from hundreds.') },
        keyPoints: [
          { text: q('10 trăm là 1 nghìn.', '10 hundreds make 1 thousand.'), svg: kpThousand, alt: q('10 trăm bằng 1 000.', '10 hundreds equal 1,000.') },
          { text: q('Mỗi chữ số một hàng.', 'Each digit has a place.'), svg: kpPlaces, alt: q('Ba ô trăm, chục, đơn vị.', 'Three boxes: hundreds, tens, ones.') },
          { text: q('Thiếu hàng chục viết 0.', 'Write 0 for empty tens.'), svg: kpZero, alt: q('Số 305 có số 0 giữ hàng chục.', '305 has 0 holding the tens place.') },
          { text: q('So sánh từ hàng trăm.', 'Compare from the hundreds.'), svg: kpCompare, alt: q('612 lớn hơn 489.', '612 is greater than 489.') }
        ],
        links: [{ lesson: 'm2-add-sub-20', note: q('Mười đơn vị đổi thành một chục, giống như gộp đủ 10 ở bài cộng qua 10.', 'Ten ones trade for one ten, just like making 10 when adding across 10.') }]
      },
      practice: {
        questions: [
          { id: 'p-after-399', type: 'mcq', kind: 'find-error',
            prompt: q('Na đếm tiếp sau 399 rồi viết 3 100. Sửa thế nào?', 'Na counts on after 399 and writes 3,100. How do you fix it?'),
            figure: { svg: figAfter399, alt: q('Tia số 397, 398, 399 rồi dấu hỏi. Chú thích Na viết 3 100.', 'Number line 397, 398, 399, then ?. Note: Na wrote 3,100.') },
            options: [
              { text: q('Phải viết là 390', 'It should be 390'), svg: numCard('390'), alt: q('Số 390.', 'Number 390.'), feedback: q('390 bé hơn 399. Đếm thêm 1 thì số phải lớn hơn 399 chứ.', '390 is smaller than 399. Counting on by 1 must give a larger number.') },
              { text: q('Phải viết là 310', 'It should be 310'), svg: numCard('310'), alt: q('Số 310.', 'Number 310.'), feedback: q('310 bé hơn 399. Con nghĩ xem 99 thêm 1 được mấy, rồi gộp với 3 trăm.', '310 is smaller than 399. What is 99 and 1 more? Join that to the 3 hundreds.') },
              { text: q('Phải viết là 400', 'It should be 400'), svg: numCard('400'), alt: q('Số 400.', 'Number 400.'), correct: true, feedback: q('Đúng rồi. 99 thêm 1 thành 1 trăm mới, 3 trăm thêm 1 trăm thành 400.', 'Right. 99 plus 1 makes 1 new hundred, so 3 hundreds become 400.') }
            ],
            explain: q('99 thêm 1 được 1 trăm, gộp với 3 trăm thành 400.', '99 plus 1 makes 1 hundred, joining 3 hundreds to make 400.') },
          { id: 'p-add-hundred', type: 'mcq', kind: 'what-if',
            prompt: q('Có 715 que tính. Thêm 1 bó 100 que nữa thành mấy que?', 'You have 715 sticks. Add 1 bundle of 100: how many now?'),
            figure: { svg: figAdd100, alt: q('Số 715 cộng thêm một bó 100 que tính.', '715 plus one bundle of 100 sticks.') },
            options: [
              { text: q('815 que', '815 sticks'), svg: numCard('815'), alt: q('815 que tính.', '815 sticks.'), correct: true, feedback: q('Đúng rồi. Thêm 1 trăm thì chữ số hàng trăm tăng từ 7 lên 8 thành 815.', 'Right. Adding 1 hundred raises the hundreds digit from 7 to 8: 815.') },
              { text: q('725 que', '725 sticks'), svg: numCard('725'), alt: q('725 que tính.', '725 sticks.'), feedback: q('725 chỉ tăng thêm 1 chục. Con xem lại bó thêm vào là 100 que nhé.', '725 only adds 1 ten. Check the bundle again: it holds 100 sticks.') },
              { text: q('716 que', '716 sticks'), svg: numCard('716'), alt: q('716 que tính.', '716 sticks.'), feedback: q('716 mới thêm 1 que lẻ. Đây là thêm cả 1 bó 100 que tính.', '716 adds only 1 stick. Here we add a whole bundle of 100 sticks.') }
            ],
            explain: q('Thêm 1 trăm thì hàng trăm tăng 1, hàng chục và đơn vị giữ nguyên.', 'Adding 1 hundred increases the hundreds by 1; tens and ones stay the same.') },
          { id: 'p-connect-tens', type: 'mcq', kind: 'connect',
            prompt: q('Mỗi hộp có 10 viên phấn. 10 hộp phấn có bao nhiêu viên?', 'Each box holds 10 chalks. How many chalks are in 10 boxes?'),
            figure: { svg: figChalk10, alt: q('Mười hộp phấn, mỗi hộp ghi số 10.', 'Ten boxes of chalk, each marked 10.') },
            options: [
              { text: q('20 viên', '20 chalks'), svg: numCard('20'), alt: q('20 viên phấn.', '20 chalks.'), feedback: q('20 mới chỉ là 2 hộp phấn. Con đếm tròn chục đủ cả 10 hộp xem.', '20 is only 2 boxes. Count by tens across all 10 boxes.') },
              { text: q('100 viên', '100 chalks'), svg: numCard('100'), alt: q('100 viên phấn.', '100 chalks.'), correct: true, feedback: q('Đúng rồi. 10 chục bằng 1 trăm, nên 10 hộp có tất cả 100 viên phấn.', 'Right. 10 tens make 1 hundred, so 10 boxes hold 100 chalks.') },
              { text: q('110 viên', '110 chalks'), svg: numCard('110'), alt: q('110 viên phấn.', '110 chalks.'), feedback: q('Con chỉ tay đếm từng hộp 10, 20, 30… cho đủ 10 hộp trên hình nhé.', 'Point to each box and count 10, 20, 30… for all 10 boxes.') }
            ],
            explain: q('10 hộp, mỗi hộp 1 chục viên phấn là 10 chục = 100 viên.', '10 boxes of 1 ten each make 10 tens, which equals 100 chalks.') },
          { id: 'p-read-num', type: 'mcq', kind: 'compute',
            prompt: q('Số 904 đọc là gì?', 'How do you read the number 904?'),
            figure: { svg: figRead904, alt: q('Khung xanh ghi số 904.', 'Blue box showing the number 904.') },
            options: [
              { text: q('Chín trăm bốn mươi', 'Nine hundred and forty'), svg: numCard('940'), alt: q('940.', '940.'), feedback: q('Chín trăm bốn mươi là 4 ở hàng chục. Con nhìn xem chữ số 4 đứng hàng nào.', 'Nine hundred and forty puts 4 in the tens. Look at where 4 sits here.') },
              { text: q('Chín trăm linh bốn', 'Nine hundred and four'), svg: numCard('904'), alt: q('904.', '904.'), correct: true, feedback: q('Đúng rồi. Có 0 ở hàng chục nên đọc là chín trăm linh bốn.', 'Right. With 0 in the tens place, it is read nine hundred and four.') },
              { text: q('Chín mươi tư', 'Ninety-four'), svg: numCard('94'), alt: q('94.', '94.'), feedback: q('Chín mươi tư chỉ có hai chữ số. Số 904 có tới 9 trăm.', 'Ninety-four has only two digits. 904 has 9 in the hundreds place.') }
            ],
            explain: q('Số có chữ số 0 ở hàng chục thì đọc chữ "linh" trước hàng đơn vị.', 'With 0 in the tens place, read hundreds and then ones.') }
        ]
      },
      apply: {
        intro: q('Đọc và so sánh số có ba chữ số ở sách và rạp chiếu phim.', 'Reading and comparing 3-digit numbers in books and seats.'),
        questions: [
          { id: 'a-pages', type: 'mcq', kind: 'real-world',
            prompt: q('Truyện có 472 trang. Minh đọc đến trang 427. Đọc hết chưa?', 'The book has 472 pages. Minh is on page 427. Is he done?'),
            figure: { svg: figPages, alt: q('Thẻ cả quyển ghi 472 và thẻ đã đọc đến ghi 427.', 'Card for total pages 472 and card for current page 427.') },
            options: [
              { text: q('Chưa, vì 427 < 472', 'No, because 427 < 472'), svg: picMarkNot, alt: q('Chưa đọc hết.', 'Not finished.'), correct: true, feedback: q('Đúng rồi. Cùng 4 trăm, nhưng 2 chục bé hơn 7 chục nên chưa đọc hết.', 'Right. Same 4 hundreds, yet 2 tens is less than 7 tens, so not done.') },
              { text: q('Rồi, vì 427 > 472', 'Yes, since 427 > 472'), svg: picMarkDone, alt: q('Đã đọc hết.', 'Finished.'), feedback: q('Hai số đều 4 trăm, con so chữ số hàng chục ở giữa chứ đừng nhìn số cuối.', 'Both have 4 hundreds; compare the middle tens digits, not the last digit.') },
              { text: q('Đúng trang cuối rồi', 'Yes, on the last page'), svg: numCard('='), alt: q('Bằng nhau.', 'Equal.'), feedback: q('Hai số có cùng chữ số 4, 2, 7 nhưng vị trí chục và đơn vị khác nhau.', 'Both use digits 4, 2 and 7, yet the tens and ones places are swapped.') }
            ],
            explain: q('427 và 472 cùng 4 trăm, 2 chục bé hơn 7 chục nên 427 < 472.', '427 and 472 share 4 hundreds, and 2 tens is less than 7 tens, so 427 < 472.') },
          { id: 'a-seats', type: 'mcq', kind: 'real-world',
            prompt: q('Vé ghi ghế tám trăm linh chín. Con chọn chiếc ghế nào?', 'The ticket says seat eight hundred and nine. Which seat?'),
            figure: { svg: figSeats, alt: q('Vé ghi tám trăm linh chín và ba chiếc ghế có dấu hỏi.', 'Ticket reading eight hundred and nine above three seats with question marks.') },
            options: [
              { text: q('Ghế 890', 'Seat 890'), svg: pic(seatIcon(80, 68, '890')), alt: q('Ghế 890.', 'Seat 890.'), feedback: q('890 đọc là tám trăm chín mươi. Con tìm ghế có 0 chục và 9 đơn vị.', '890 is eight hundred and ninety. Find the seat with 0 tens and 9 ones.') },
              { text: q('Ghế 89', 'Seat 89'), svg: pic(seatIcon(80, 68, '89')), alt: q('Ghế 89.', 'Seat 89.'), feedback: q('89 chỉ là tám mươi chín. Ghế tám trăm linh chín phải có ba chữ số.', '89 is eighty-nine. Eight hundred and nine must have three digits.') },
              { text: q('Ghế 809', 'Seat 809'), svg: pic(seatIcon(80, 68, '809')), alt: q('Ghế 809.', 'Seat 809.'), correct: true, feedback: q('Đúng rồi. 8 trăm, 0 chục và 9 đơn vị là ghế 809.', 'Right. 8 hundreds, 0 tens and 9 ones is seat 809.') }
            ],
            explain: q('Tám trăm linh chín có 8 trăm, 0 chục, 9 đơn vị nên viết 809.', 'Eight hundred and nine has 8 hundreds, 0 tens and 9 ones: 809.') }
        ],
        mission: q('Con mở một quyển sách dày, đọc to ba số trang có ba chữ số rồi chỉ đâu là hàng trăm, hàng chục, hàng đơn vị.', 'Open a thick book, read three 3-digit page numbers aloud, and point to the hundreds, tens and ones.')
      },
      review: {
        cards: [
          { id: 'r-thousand', front: q('Số 1 000 gồm bao nhiêu trăm?', 'How many hundreds make 1,000?'), back: q('Gồm 10 trăm, đọc là một nghìn.', '10 hundreds, read one thousand.'), figure: { svg: kpThousand, alt: q('10 trăm bằng 1 000.', '10 hundreds equal 1,000.') } },
          { id: 'r-zero', front: q('Vì sao 305 phải có chữ số 0 ở giữa?', 'Why does 305 need a 0 in the middle?'), back: q('Để giữ chỗ hàng chục; bỏ 0 sẽ thành 35.', 'To hold the tens place; without it, it becomes 35.'), figure: { svg: kpZero, alt: q('Số 305.', 'Number 305.') } },
          { id: 'r-linh', front: q('Khi nào đọc chữ "linh" trong số ba chữ số?', 'Why do we say 305 as three hundred and five, with no tens word?'), back: q('Khi hàng chục bằng 0 và hàng đơn vị khác 0.', 'Because it has 0 tens, so we go straight to the ones.') },
          { id: 'r-compare', front: q('So sánh hai số ba chữ số bắt đầu từ hàng nào?', 'Which place do you check first when comparing 3-digit numbers?'), back: q('So từ hàng trăm trước, rồi chục, rồi đơn vị.', 'Check hundreds first, then tens, then ones.'), figure: { svg: kpCompare, alt: q('612 lớn hơn 489.', '612 is greater than 489.') } },
          { id: 'r-hundred-ones', front: q('1 trăm bằng mấy chục và mấy đơn vị?', '1 hundred equals how many tens and how many ones?'), back: q('Bằng 10 chục và bằng 100 đơn vị.', '10 tens and 100 ones.') }
        ]
      }
    }
  };

  KL.registerLesson(lesson);
})(typeof window !== 'undefined' ? window : globalThis);
