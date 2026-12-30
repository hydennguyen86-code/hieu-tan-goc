/* CHỜ ĐỐI CHIẾU SGK
 * m5-mixed-numbers — Hỗn số: mấy cái nguyên và mấy phần (Toán 5, Chương trình GDPT 2018, Thông tư 32/2018/TT-BGDĐT).
 * Nguyên bản 100%: toàn bộ văn bản, hình SVG và mô phỏng tự soạn, không sao chép hay chuyển thể từ nguồn ngoài.
 */
(function (root) {
  'use strict';
  var KL = root.KL, T = KL.svg.t, card = KL.svg.card;
  var INK = '#1e293b', MUTED = '#64748b', BLUE = '#1d4ed8', GREEN = '#15803d', ORANGE = '#c2410c', PURPLE = '#6d28d9', RED = '#dc2626';

  function q(vi, en) { return { vi: vi, en: en }; }
  function search(text) { return 'https://www.youtube.com/results?search_query=' + encodeURIComponent(text); }
  function lbl(fill, size) { return { size: size || 22, weight: 800, fill: fill || INK }; }

  /* Draw one equal wedge slice of a circle cake */
  function wedge(cx, cy, r, i, den, fill, stroke, isFilled) {
    var a1 = -Math.PI / 2 + (i * 2 * Math.PI) / den;
    var a2 = -Math.PI / 2 + ((i + 1) * 2 * Math.PI) / den;
    var x1 = (cx + r * Math.cos(a1)).toFixed(2);
    var y1 = (cy + r * Math.sin(a1)).toFixed(2);
    var x2 = (cx + r * Math.cos(a2)).toFixed(2);
    var y2 = (cy + r * Math.sin(a2)).toFixed(2);
    var large = (a2 - a1) > Math.PI ? 1 : 0;
    var p = '<path d="M' + cx + ',' + cy + ' L' + x1 + ',' + y1 + ' A' + r + ',' + r + ' 0 ' + large + ' 1 ' + x2 + ',' + y2 + ' Z" fill="' + fill + '" stroke="' + stroke + '" stroke-width="2"/>';
    return isFilled ? '<g class="obj-slice">' + p + '</g>' : p;
  }

  /* Draw a whole or partial circular cake of fixed radius r */
  function cake(cx, cy, r, filled, den, fill, stroke) {
    var s = '<g class="obj-cake">';
    for (var i = 0; i < den; i++) {
      var isFill = i < filled;
      s += wedge(cx, cy, r, i, den, isFill ? fill : '#ffffff', isFill ? stroke : '#cbd5e1', isFill);
    }
    return s + '</g>';
  }

  /* Draw a mixed number notation: big whole number beside a stacked fraction with horizontal bar */
  function mixedGlyph(x, y, whole, num, den, fill) {
    var c = fill || INK;
    return '<text x="' + x + '" y="' + (y + 10) + '" text-anchor="middle" font-size="34" font-weight="800" fill="' + c + '">' + whole + '</text>' +
      '<text x="' + (x + 28) + '" y="' + (y - 6) + '" text-anchor="middle" font-size="22" font-weight="800" fill="' + c + '">' + num + '</text>' +
      '<line x1="' + (x + 15) + '" y1="' + (y + 1) + '" x2="' + (x + 41) + '" y2="' + (y + 1) + '" stroke="' + c + '" stroke-width="2.5"/>' +
      '<text x="' + (x + 28) + '" y="' + (y + 23) + '" text-anchor="middle" font-size="22" font-weight="800" fill="' + c + '">' + den + '</text>';
  }

  function fracGlyph(x, y, num, den, fill) {
    var c = fill || INK;
    return '<text x="' + x + '" y="' + (y - 6) + '" text-anchor="middle" font-size="24" font-weight="800" fill="' + c + '">' + num + '</text>' +
      '<line x1="' + (x - 16) + '" y1="' + (y + 1) + '" x2="' + (x + 16) + '" y2="' + (y + 1) + '" stroke="' + c + '" stroke-width="2.5"/>' +
      '<text x="' + x + '" y="' + (y + 24) + '" text-anchor="middle" font-size="24" font-weight="800" fill="' + c + '">' + den + '</text>';
  }

  /* ---------- Hook: 1 full cake + 3/4 cake (no answer printed) ---------- */
  var picHook = card(
    T(200, 30, 'Trên đĩa có bao nhiêu cái bánh?', 'How many cakes on the plate?', lbl(INK)) +
    cake(120, 118, 46, 4, 4, '#fde68a', ORANGE) +
    cake(265, 118, 46, 3, 4, '#fde68a', ORANGE) +
    T(120, 194, '1 cái nguyên', '1 whole cake', lbl(ORANGE)) +
    T(265, 194, '3 miếng lẻ', '3 extra slices', lbl(BLUE)),
    236
  );

  /* ---------- Chain 1: What is a mixed number? (2 and 1/4 = 9/4) ---------- */
  var picParts = card(
    T(200, 30, 'Hai cái nguyên và 1/4 cái', 'Two wholes and 1/4 more', lbl(INK)) +
    cake(72, 108, 36, 4, 4, '#fde68a', ORANGE) +
    cake(156, 108, 36, 4, 4, '#fde68a', ORANGE) +
    cake(240, 108, 36, 1, 4, '#bfdbfe', BLUE) +
    mixedGlyph(328, 106, '2', '1', '4', PURPLE) +
    T(114, 174, 'Phần nguyên: 2', 'Whole part: 2', lbl(ORANGE)) +
    T(296, 174, 'Phần lẻ: 1/4', 'Fraction: 1/4', lbl(BLUE)),
    218
  );

  var picToFrac = card(
    T(200, 30, 'Đếm tất cả các miếng bằng nhau', 'Count all equal slices', lbl(INK)) +
    cake(72, 108, 36, 4, 4, '#fde68a', ORANGE) +
    cake(156, 108, 36, 4, 4, '#fde68a', ORANGE) +
    cake(240, 108, 36, 1, 4, '#bfdbfe', BLUE) +
    '<text x="292" y="116" text-anchor="middle" font-size="28" font-weight="800" fill="' + INK + '">=</text>' +
    fracGlyph(340, 106, '9', '4', GREEN) +
    T(200, 178, '4 + 4 + 1 = 9 miếng phần tư', '4 + 4 + 1 = 9 quarters', lbl(GREEN)),
    220
  );

  /* ---------- Chain 2: Fraction > 1 to mixed number (10/3 = 3 and 1/3) ---------- */
  var picTenThirds = card(
    T(200, 30, '10 miếng, mỗi bánh có 3 miếng', '10 slices, 3 per cake', lbl(INK)) +
    cake(54, 106, 30, 3, 3, '#bfdbfe', BLUE) +
    cake(124, 106, 30, 3, 3, '#bfdbfe', BLUE) +
    cake(194, 106, 30, 3, 3, '#bfdbfe', BLUE) +
    cake(264, 106, 30, 1, 3, '#bfdbfe', BLUE) +
    fracGlyph(344, 106, '10', '3', BLUE) +
    T(200, 172, 'Phân số 10/3 lớn hơn 1', '10/3 is greater than 1', lbl(BLUE)),
    216
  );

  var picToMixed = card(
    T(200, 30, 'Gom đủ 3 miếng thành 1 bánh', 'Pack every 3 slices into 1 cake', lbl(INK)) +
    cake(54, 106, 30, 3, 3, '#bbf7d0', GREEN) +
    cake(124, 106, 30, 3, 3, '#bbf7d0', GREEN) +
    cake(194, 106, 30, 3, 3, '#bbf7d0', GREEN) +
    cake(264, 106, 30, 1, 3, '#bfdbfe', BLUE) +
    mixedGlyph(338, 106, '3', '1', '3', PURPLE) +
    T(200, 172, 'Được 3 cái nguyên và dư 1/3', 'Makes 3 wholes and 1/3 left', lbl(PURPLE)),
    216
  );

  /* ---------- Chain 3: Compare mixed numbers (4 and 1/8 vs 3 and 7/8) ---------- */
  var picCompare = (function () {
    var x0 = 30, x5 = 370, y = 128, step = (x5 - x0) / 5;
    var s = T(200, 30, 'Nhìn phần nguyên trước', 'Check the whole part first', lbl(INK));
    s += '<line x1="' + x0 + '" y1="' + y + '" x2="' + (x5 + 10) + '" y2="' + y + '" stroke="' + INK + '" stroke-width="3"/>';
    for (var i = 0; i <= 5; i++) {
      var tx = x0 + i * step;
      s += '<line x1="' + tx + '" y1="' + (y - 10) + '" x2="' + tx + '" y2="' + (y + 10) + '" stroke="' + INK + '" stroke-width="3"/>';
      s += '<text x="' + tx + '" y="' + (y + 32) + '" text-anchor="middle" font-size="22" font-weight="800" fill="' + INK + '">' + i + '</text>';
    }
    var bx = (x0 + (3 + 7 / 8) * step).toFixed(1);
    var ax = (x0 + (4 + 1 / 8) * step).toFixed(1);
    s += '<circle class="obj-dot" cx="' + bx + '" cy="' + y + '" r="7" fill="' + ORANGE + '"/>';
    s += '<circle class="obj-dot" cx="' + ax + '" cy="' + y + '" r="7" fill="' + GREEN + '"/>';
    s += T(246, 88, '3 và 7/8', '3 and 7/8', lbl(ORANGE));
    s += T(330, 196, '4 và 1/8', '4 and 1/8', lbl(GREEN));
    return card(s, 236);
  })();

  var picCompareSameWhole = card(
    T(200, 30, 'Cùng phần nguyên: so phần lẻ', 'Same whole: compare fractions', lbl(INK)) +
    cake(76, 108, 34, 6, 6, '#fde68a', ORANGE) +
    cake(156, 108, 34, 5, 6, '#bbf7d0', GREEN) +
    '<text x="212" y="116" text-anchor="middle" font-size="28" font-weight="800" fill="' + GREEN + '">&gt;</text>' +
    cake(266, 108, 34, 6, 6, '#fde68a', ORANGE) +
    cake(346, 108, 34, 1, 6, '#bfdbfe', BLUE) +
    T(116, 174, '1 và 5/6', '1 and 5/6', lbl(GREEN)) +
    T(306, 174, '1 và 1/6', '1 and 1/6', lbl(BLUE)),
    218
  );

  /* ---------- Practice p4: Number line (0..3, fifths, dot at 1 and 4/5, no answer printed) ---------- */
  var picNumberLineQ = (function () {
    var x0 = 34, x3 = 364, y = 112, step = (x3 - x0) / 3;
    var s = T(200, 30, 'Mỗi đơn vị chia 5 đoạn bằng nhau', 'Each unit split into 5 parts', lbl(INK));
    s += '<line x1="' + x0 + '" y1="' + y + '" x2="' + (x3 + 12) + '" y2="' + y + '" stroke="' + INK + '" stroke-width="3"/>';
    for (var i = 0; i <= 15; i++) {
      var tx = (x0 + (i / 5) * step).toFixed(1);
      var w = (i % 5 === 0);
      s += '<line x1="' + tx + '" y1="' + (w ? y - 12 : y - 6) + '" x2="' + tx + '" y2="' + (w ? y + 12 : y + 6) + '" stroke="' + (w ? INK : MUTED) + '" stroke-width="' + (w ? 3 : 2) + '"/>';
      if (w) s += '<text x="' + tx + '" y="' + (y + 34) + '" text-anchor="middle" font-size="22" font-weight="800" fill="' + INK + '">' + (i / 5) + '</text>';
    }
    var dotX = (x0 + (1 + 4 / 5) * step).toFixed(1);
    s += '<g class="obj-dot"><circle cx="' + dotX + '" cy="' + y + '" r="8" fill="' + RED + '" stroke="#ffffff" stroke-width="2"/></g>';
    s += '<text x="' + dotX + '" y="' + (y - 22) + '" text-anchor="middle" font-size="26" font-weight="800" fill="' + RED + '">?</text>';
    return card(s, 184);
  })();

  /* ---------- Summary map: 4 stacked horizontal bands ---------- */
  var figMap = (function () {
    var s = '<svg viewBox="0 0 400 472" xmlns="http://www.w3.org/2000/svg"><rect width="400" height="472" rx="16" fill="#f8fafc"/>';
    var bands = [
      { y: 12,  bg: '#eff6ff', bd: BLUE,   vi1: '1. Cấu tạo hỗn số', en1: '1. Mixed number parts', vi2: 'Phần nguyên + phần lẻ (< 1)', en2: 'Whole + fraction (< 1)' },
      { y: 126, bg: '#f0fdf4', bd: GREEN,  vi1: '2. Đổi ra phân số', en1: '2. To a fraction', vi2: 'Đếm đủ mọi phần bằng nhau', en2: 'Count all equal parts' },
      { y: 240, bg: '#fff7ed', bd: ORANGE, vi1: '3. Phân số ra hỗn số', en1: '3. Fraction to mixed', vi2: 'Gom đủ phần nguyên, giữ dư', en2: 'Pack full wholes, keep left' },
      { y: 354, bg: '#f5f3ff', bd: PURPLE, vi1: '4. So sánh hỗn số', en1: '4. Compare mixed numbers', vi2: 'Nhìn phần nguyên trước', en2: 'Check the whole part first' }
    ];
    bands.forEach(function (b) {
      s += '<rect class="sum-band" x="14" y="' + b.y + '" width="372" height="104" rx="14" fill="' + b.bg + '" stroke="' + b.bd + '" stroke-width="2.5"/>';
      s += T(200, b.y + 26, b.vi1, b.en1, { size: 22, weight: 800, fill: b.bd });
      s += T(200, b.y + 70, b.vi2, b.en2, { size: 21, weight: 700, fill: INK });
    });
    return s + '</svg>';
  })();

  /* Key point badges */
  var kp1 = card(mixedGlyph(172, 62, '2', '1', '4', BLUE) + T(200, 124, 'Phần lẻ luôn bé hơn 1', 'Fraction part < 1', lbl(INK)), 156);
  var kp2 = picToFrac, kp3 = picToMixed, kp4 = picCompare;

  KL.registerLesson({
    id: 'm5-mixed-numbers',
    version: 1,
    minutes: 25,
    summary: q(
      'Khi bánh có cả cái nguyên lẫn miếng lẻ, ta viết thành hỗn số và đổi qua lại với phân số thế nào?',
      'When you have whole cakes and extra slices, how do you write a mixed number and convert it?'
    ),

    terms: [
      { vi: 'hỗn số', en: 'mixed number', note: q('gồm phần nguyên và phần phân số bé hơn 1, như 2 và 1/4', 'a whole number and a fraction less than 1, like 2 and 1/4') },
      { vi: 'phần nguyên', en: 'whole part', note: q('số cái nguyên đầy đủ đứng trước phân số', 'the count of complete wholes before the fraction') },
      { vi: 'phần phân số', en: 'fraction part', note: q('phần lẻ đứng sau, luôn bé hơn 1 cái nguyên', 'the leftover part after the whole, always less than 1') },
      { vi: 'phân số lớn hơn 1', en: 'improper fraction', note: q('phân số có tử số lớn hơn mẫu số, gom được thành hỗn số', 'a fraction with top greater than bottom, convertible to a mixed number') }
    ],

    videos: [
      { kind: 'search', lang: 'vi', source: 'YouTube',
        title: q('Hỗn số Toán lớp 5 (tiếng Việt)', 'Mixed numbers Grade 5 Maths (Vietnamese)'),
        url: search('Toán lớp 5 hỗn số Kết nối tri thức') },
      { kind: 'search', lang: 'en', source: 'YouTube',
        title: q('Hỗn số và phân số lớn hơn 1 (tiếng Anh)', 'Mixed numbers and improper fractions (English)'),
        url: search('mixed numbers and improper fractions grade 5 visual') }
    ],

    steps: {
      hook: {
        scenario: q(
          'Mẹ cắt mỗi cái bánh cùng cỡ thành 4 miếng bằng nhau. Trên đĩa có 1 cái nguyên và 3 miếng lẻ.',
          'Mum cuts each equal-sized cake into 4 slices. The plate has 1 whole cake and 3 extra slices.'
        ),
        figure: {
          svg: picHook,
          alt: q('Hai cái bánh cùng cỡ chia 4 miếng: một cái đầy cả 4 miếng và một cái còn 3 miếng.', 'Two equal cakes split into 4 slices: one full cake and 3 extra slices.')
        },
        prompt: q('Cách viết nào đúng với lượng bánh trên đĩa?', 'Which way writes the amount of cake on the plate?'),
        options: [
          { text: q('1 và 4/3', '1 and 4/3') },
          { text: q('1 và 3/4', '1 and 3/4') },
          { text: q('3 và 1/4', '3 and 1/4') }
        ],
        answer: 1,
        reveal: q(
          'Đúng là **1 và 3/4** (đọc là “một và ba phần tư”): 1 cái bánh nguyên đứng trước, thêm 3 trong 4 miếng đứng sau.',
          'It is **1 and 3/4** (“one and three quarters”): 1 whole cake first, plus 3 out of 4 slices after.'
        )
      },

      explore: {
        intro: q(
          'Dùng **Khay bánh hỗn số** để gom các miếng lẻ thành bánh nguyên, rồi sang mục **Đoán trên tia số** so sánh hai hỗn số.',
          'Use **Cake Trays** to pack loose slices into whole cakes, then switch to **Predict on number line** to compare two mixed numbers.'
        ),
        widget: 'm5-mixed-numbers/trays',
        tasks: [
          { id: 't-pack', auto: true, text: q('Gom xong một khay bánh và chọn đúng hỗn số của khay đó.', 'Pack one cake tray and pick its matching mixed number.') },
          { id: 't-more', auto: true, text: q('Giải thêm một khay có cỡ miếng bánh khác.', 'Solve one more tray with a different slice size.') },
          { id: 't-predict', auto: true, text: q('Sang mục **Đoán trên tia số**, đoán 3 và 1/5 với 2 và 4/5 số nào lớn hơn.', 'Open **Predict on number line** and predict whether 3 and 1/5 or 2 and 4/5 is greater.') }
        ]
      },

      why: {
        blocks: [
          { type: 'text', text: q('Mỗi hỗn số có hai phần: phần nguyên ở trước, phần phân số bé hơn 1 ở sau.', 'Every mixed number has a whole part first and a fraction less than 1 after.') },

          { type: 'chain', title: q('Đọc và đổi hỗn số sang phân số', 'Read and convert a mixed number'), items: [
            { svg: picParts, alt: q('Hai bánh nguyên và 1/4 bánh, viết là hỗn số 2 và 1/4.', 'Two whole cakes and 1/4 of a cake, written as 2 and 1/4.'),
              text: q('2 và 1/4 đọc là “hai và một phần tư”.', '2 and 1/4 reads “two and one quarter”.') },
            { svg: picToFrac, alt: q('Hai bánh nguyên là 8 miếng, cộng thêm 1 miếng lẻ thành 9/4.', 'Two full cakes give 8 slices, plus 1 extra slice makes 9/4.'),
              text: q('Đổi ra phân số: đếm tất cả các miếng bằng nhau, được 9/4.', 'To a fraction: count all equal slices to get 9/4.') }
          ] },

          { type: 'chain', title: q('Gom phân số lớn hơn 1 thành hỗn số', 'Pack a fraction over 1 into a mixed number'), items: [
            { svg: picTenThirds, alt: q('10 miếng phần ba nhiều hơn 1 cái bánh nguyên.', '10 thirds make more than 1 whole cake.'),
              text: q('10/3 gồm 10 miếng phần ba, nhiều hơn 1 cái bánh.', '10/3 has 10 thirds, more than one whole cake.') },
            { svg: picToMixed, alt: q('10 miếng phần ba gom được 3 bánh nguyên và dư 1 miếng, thành 3 và 1/3.', '10 thirds pack into 3 whole cakes with 1 left, giving 3 and 1/3.'),
              text: q('Gom đủ 3 bánh nguyên, dư 1 miếng nên thành 3 và 1/3.', 'Pack 3 full cakes, 1 slice left, giving 3 and 1/3.') }
          ] },

          { type: 'check', question: { id: 'm5mn-c1', type: 'mcq',
            prompt: q('Có 19 miếng bánh, mỗi cái bánh gồm 4 miếng. Phân số 19/4 viết thành hỗn số nào?', 'There are 19 slices, 4 per cake. Which mixed number equals 19/4?'),
            options: [
              { text: q('4 và 3/4', '4 and 3/4'), correct: true, feedback: q('Đúng rồi. 4 cái bánh dùng 16 miếng, còn dư 3 miếng phần tư.', 'Right. 4 whole cakes use 16 slices, leaving 3 quarters.') },
              { text: q('3 và 7/4', '3 and 7/4'), feedback: q('7 miếng vẫn còn đủ để gom thêm một cái bánh nguyên nữa.', '7 slices are still enough to pack one more whole cake.') },
              { text: q('4 và 1/4', '4 and 1/4'), feedback: q('Con đếm lại xem sau khi gom 4 cái bánh còn dư mấy miếng.', 'Count again how many slices remain after packing 4 whole cakes.') }
            ],
            explain: q('19 miếng gom được 4 cái bánh (16 miếng), dư 3 miếng nên 19/4 bằng 4 và 3/4.', '19 slices pack into 4 cakes (16 slices) with 3 left, so 19/4 equals 4 and 3/4.') } },

          { type: 'chain', title: q('So sánh hai hỗn số', 'Comparing two mixed numbers'), items: [
            { svg: picCompare, alt: q('Tia số từ 0 đến 5 cho thấy 4 và 1/8 nằm bên phải 3 và 7/8.', 'Number line 0 to 5 showing 4 and 1/8 to the right of 3 and 7/8.'),
              text: q('Nhìn phần nguyên trước: 4 lớn hơn 3 nên 4 và 1/8 lớn hơn.', 'Check wholes first: 4 beats 3, so 4 and 1/8 is greater.') },
            { svg: picCompareSameWhole, alt: q('Hai hình bánh đều có 1 bánh nguyên; 1 và 5/6 nhiều hơn 1 và 1/6.', 'Both show 1 full cake; 1 and 5/6 is more than 1 and 1/6.'),
              text: q('Phần nguyên bằng nhau thì so phần phân số: 1 và 5/6 lớn hơn.', 'Equal wholes? Compare fractions: 1 and 5/6 is greater.') }
          ] },

          { type: 'check', question: { id: 'm5mn-c2', type: 'mcq', kind: 'explain',
            prompt: q('Ba sợi dây dài 2 và 5/6 m, 3 và 1/6 m, 2 và 1/6 m. Xếp từ ngắn đến dài?', 'Three ropes are 2 and 5/6 m, 3 and 1/6 m, 2 and 1/6 m. Order them from short to long.'),
            options: [
              { text: q('2 và 1/6; 3 và 1/6; 2 và 5/6', '2 and 1/6; 3 and 1/6; 2 and 5/6'), feedback: q('Cách này xếp theo phần phân số trước. Con xem sợi 2 và 5/6 m đã đủ 3 m chưa.', 'This orders by the fraction part first. Has the rope of 2 and 5/6 m reached 3 m yet?') },
              { text: q('2 và 5/6; 2 và 1/6; 3 và 1/6', '2 and 5/6; 2 and 1/6; 3 and 1/6'), feedback: q('Hai sợi cùng có 2 m nguyên. Con so tiếp phần lẻ của hai sợi đó.', 'Two ropes both have 2 whole metres. Now compare their fraction parts.') },
              { text: q('2 và 1/6; 2 và 5/6; 3 và 1/6', '2 and 1/6; 2 and 5/6; 3 and 1/6'), correct: true, feedback: q('Đúng rồi! So phần nguyên trước, bằng nhau thì so tiếp phần phân số.', 'Right! Compare the wholes first, then the fraction parts if the wholes are equal.') }
            ],
            explain: q('2 m nguyên thì ngắn hơn 3 m. Hai sợi cùng 2 m thì 1/6 bé hơn 5/6.', 'Two whole metres come before three. For the two ropes with 2 m, 1/6 is less than 5/6.') } },

          { type: 'callout', kind: 'myth', text: q('**“2 và 1/4 nghĩa là 2 × 1/4.”** Sai. Hỗn số là phần nguyên cộng thêm phần lẻ: 2 và 1/4 lớn hơn 2, còn 2 × 1/4 chỉ bằng nửa cái.',
            '**“2 and 1/4 means 2 × 1/4.”** No. A mixed number adds the whole and the fraction: 2 and 1/4 is over 2, while 2 × 1/4 is half.') },

          { type: 'callout', kind: 'tip', text: q('Muốn viết hỗn số, cái bánh nguyên và miếng lẻ phải cùng một cỡ bánh. Hai cái bánh to nhỏ khác nhau không gộp chung được.',
            'To write a mixed number, the wholes and extra slices must come from the same-sized cake.') }
        ]
      },

      summary: {
        figure: {
          svg: figMap,
          alt: q('Sơ đồ 4 băng ngang: cấu tạo hỗn số, đổi ra phân số, gom phân số thành hỗn số và so sánh hai hỗn số.', 'Four horizontal bands: mixed number parts, converting to a fraction, packing into a mixed number and comparing.'),
          caption: q('Bốn ý chính về hỗn số.', 'Four key ideas about mixed numbers.')
        },
        keyPoints: [
          { svg: kp1, alt: q('Hỗn số 2 và 1/4 có phần lẻ bé hơn 1.', 'Mixed number 2 and 1/4 has fraction less than 1.'), text: q('Hỗn số gồm phần nguyên và phần lẻ.', 'A mixed number has whole and fraction.') },
          { svg: kp2, alt: q('Hai bánh nguyên và một miếng, đếm được 9 miếng phần tư, viết 9/4.', 'Two whole cakes and one slice: 9 quarters, written 9/4.'), text: q('Đổi phân số: đếm hết mọi phần.', 'To a fraction: count all equal parts.') },
          { svg: kp3, alt: q('Mười miếng phần ba gom thành 3 bánh nguyên, dư 1 miếng.', 'Ten thirds pack into 3 whole cakes with 1 slice left.'), text: q('Gom đủ phần nguyên, phần dư đứng sau.', 'Pack full wholes; leftovers go after.') },
          { svg: kp4, alt: q('Tia số có 4 và 1/8 nằm bên phải 3 và 7/8.', 'Number line with 4 and 1/8 to the right of 3 and 7/8.'), text: q('So sánh hỗn số: nhìn phần nguyên trước.', 'Compare mixed numbers: check wholes first.') }
        ],
        links: [
          { lesson: 'm4-fractions', note: q('Ở lớp 4 con đã làm quen phân số bé hơn 1, bằng 1 và lớn hơn 1. Bài này dùng hỗn số để viết gọn phân số lớn hơn 1.', 'In grade 4 you met fractions less than, equal to and over 1. This lesson writes fractions over 1 as mixed numbers.') }
        ]
      },

      practice: {
        questions: [
          { id: 'm5mn-p1', type: 'mcq', kind: 'compute',
            prompt: q('Đổi hỗn số 3 và 4/7 thành phân số. Phân số nào đúng?', 'Convert the mixed number 3 and 4/7 to a fraction. Which is right?'),
            options: [
              { text: q('14/7', '14/7'), feedback: q('Con thử đếm xem 3 cái bánh nguyên, mỗi cái 7 miếng, đã có mấy miếng rồi?', 'Count how many slices are in 3 whole cakes of 7 slices each.') },
              { text: q('25/7', '25/7'), correct: true, feedback: q('Đúng rồi. 3 cái nguyên có 21 miếng phần bảy, thêm 4 miếng nữa là 25/7.', 'Right. 3 wholes give 21 sevenths, plus 4 more makes 25/7.') },
              { text: q('34/7', '34/7'), feedback: q('Số 3 là 3 cái nguyên chứ không phải 30 miếng lẻ đâu con.', 'The 3 means 3 whole cakes, not 30 loose slices.') }
            ],
            explain: q('3 cái nguyên bằng 21 miếng phần bảy; cộng thêm 4 miếng lẻ được 25/7.', '3 wholes equal 21 sevenths; adding 4 extra slices gives 25/7.') },

          { id: 'm5mn-p2', type: 'mcq', kind: 'find-error',
            prompt: q('Nam đổi hỗn số 2 và 3/8 thành phân số 23/8. Nam nhầm ở đâu?', 'Nam changes the mixed number 2 and 3/8 into the fraction 23/8. What is the mistake?'),
            options: [
              { text: q('Mẫu số phải là 16 vì có 2 cái nguyên', 'The bottom should be 16 for 2 wholes'), feedback: q('Mỗi miếng vẫn là một phần tám nên mẫu số không đổi. Con đếm số miếng.', 'Each slice is still one eighth, so the bottom number stays. Count the slices.') },
              { text: q('2 cái nguyên không phải là 20 phần tám', '2 wholes are not 20 eighths'), correct: true, feedback: q('Chính xác! 2 cái nguyên có 16 phần tám, thêm 3 là 19/8.', 'Exactly! 2 wholes make 16 eighths, and 3 more gives 19/8.') },
              { text: q('Phải nhân 2 với 3 để được 6/8', 'It should be 2 times 3, giving 6/8'), feedback: q('6/8 còn chưa đủ một cái, mà hỗn số này có 2 cái nguyên. Con vẽ thử hai cái bánh cắt 8 miếng.', '6/8 is less than one whole, but this number has 2 wholes. Draw two cakes cut into 8.') }
            ],
            explain: q('Mỗi cái nguyên có 8 phần tám, nên 2 và 3/8 có 2 × 8 + 3 = 19 phần tám, viết là 19/8.', 'Each whole has 8 eighths, so 2 and 3/8 has 2 × 8 + 3 = 19 eighths, written 19/8.') },

          { id: 'm5mn-p3', type: 'mcq', kind: 'what-if',
            prompt: q('Trên bàn có 3 và 3/4 cái bánh. Nếu đặt thêm 2 miếng, mỗi miếng 1/4 cái, thì có tất cả bao nhiêu?', 'There are 3 and 3/4 cakes on the table. If you add 2 slices of 1/4 cake each, how much is there?'),
            options: [
              { text: q('3 và 5/8 cái bánh', '3 and 5/8 cakes'), feedback: q('Cách này cộng cả mẫu số. Thêm bánh mà lại được ít hơn 3 và 3/4, con kiểm tra lại xem.', 'This also adds the bottom numbers. You added cake but got less than 3 and 3/4. Check again.') },
              { text: q('3 và 5/4 cái bánh', '3 and 5/4 cakes'), feedback: q('Đủ số miếng rồi, nhưng phần phân số của hỗn số phải thế nào so với 1?', 'The slices are all there, but how must the fraction part compare with 1?') },
              { text: q('4 và 1/4 cái bánh', '4 and 1/4 cakes'), correct: true, feedback: q('Đúng rồi! Một miếng làm đầy cái bánh thứ tư, còn dư một miếng.', 'Right! One slice completes the fourth cake and one slice is left over.') }
            ],
            explain: q('3 miếng thêm 2 miếng là 5 miếng phần tư. 4 miếng gom thành một cái, dư 1 miếng: 4 và 1/4.', '3 quarters and 2 quarters make 5 quarters. Four of them make one cake with 1 left: 4 and 1/4.') },

          { id: 'm5mn-p4', type: 'mcq', kind: 'connect',
            figure: {
              svg: picNumberLineQ,
              alt: q('Tia số từ 0 đến 3, mỗi đơn vị chia 5 đoạn bằng nhau; dấu chấm đỏ ở vạch thứ 4 sau số 1.', 'Number line from 0 to 3 split into fifths; red dot at the 4th mark after 1.')
            },
            prompt: q('Dấu chấm đỏ trên tia số chỉ hỗn số nào?', 'Which mixed number does the red dot on the number line show?'),
            options: [
              { text: q('2 và 1/5', '2 and 1/5'), feedback: q('Dấu chấm đỏ vẫn nằm bên trái số 2, chưa tới mốc 2 đâu con.', 'The red dot is still to the left of 2, not past 2 yet.') },
              { text: q('1 và 4/5', '1 and 4/5'), correct: true, feedback: q('Đúng rồi. Dấu chấm đi qua mốc 1 và thêm 4 đoạn trong 5 đoạn.', 'Correct. The dot is past 1 by 4 out of 5 equal steps.') },
              { text: q('1 và 3/5', '1 and 3/5'), feedback: q('Con đếm kĩ từng đoạn nhỏ từ vạch số 1 tới dấu chấm đỏ nhé.', 'Count each small step carefully from 1 to the red dot.') }
            ],
            explain: q('Mỗi đơn vị chia 5 đoạn. Từ mốc 1 đi thêm 4 đoạn là 1 và 4/5.', 'Each unit has 5 steps. Four steps past 1 gives 1 and 4/5.') }
        ]
      },

      apply: {
        intro: q(
          'Ta hay gặp hỗn số khi đo quãng đường và đong bột làm bánh.',
          'You often meet mixed numbers when measuring distances and baking.'
        ),
        questions: [
          { id: 'm5mn-a1', type: 'mcq', kind: 'real-world',
            prompt: q('Từ nhà Linh đến trường có hai đường: qua chợ dài 2 và 1/2 km, dọc bờ kênh dài 2 và 3/10 km. Đường nào ngắn hơn?', 'Linh can go to school two ways: past the market, 2 and 1/2 km, or along the canal, 2 and 3/10 km. Which is shorter?'),
            options: [
              { text: q('Qua chợ, vì 1/2 có các số nhỏ hơn', 'The market, as 1/2 has smaller numbers'), feedback: q('Số viết nhỏ chưa chắc phân số nhỏ. Con đổi 1/2 ra phần mười rồi so.', 'Smaller digits do not always mean a smaller fraction. Change 1/2 into tenths and compare.') },
              { text: q('Dọc bờ kênh, vì 3/10 bé hơn 1/2', 'The canal, as 3/10 is less than 1/2'), correct: true, feedback: q('Đúng rồi! 1/2 bằng 5/10, lớn hơn 3/10.', 'Right! 1/2 equals 5/10, which is more than 3/10.') },
              { text: q('Dài bằng nhau, vì cùng có 2 km', 'The same, as both have 2 km'), feedback: q('Mỗi đường còn thêm một phần lẻ sau 2 km. Con so hai phần lẻ ấy.', 'Each way has an extra part after the 2 km. Compare those two parts.') }
            ],
            explain: q('Hai phần nguyên bằng nhau nên so 1/2 với 3/10. 1/2 = 5/10, vậy đường dọc bờ kênh ngắn hơn.', 'The wholes are equal, so compare 1/2 with 3/10. 1/2 = 5/10, so the canal way is shorter.') },

          { id: 'm5mn-a2', type: 'mcq', kind: 'real-world',
            prompt: q('Công thức bánh cần 2 và 2/5 cốc bột. Mẹ chỉ có ca đong cỡ 1/5 cốc. Mẹ cần đong mấy ca đầy?', 'A cake recipe needs 2 and 2/5 cups of flour. Mum only has a 1/5-cup scoop. How many full scoops?'),
            options: [
              { text: q('12 ca đầy', '12 full scoops'), correct: true, feedback: q('Chính xác. 2 cốc nguyên cần 10 ca, thêm 2 ca lẻ là 12 ca.', 'Exactly. 2 full cups take 10 scoops, plus 2 more makes 12.') },
              { text: q('10 ca đầy', '10 full scoops'), feedback: q('10 ca mới đủ 2 cốc nguyên, con nhớ tính cả phần 2/5 cốc nhé.', '10 scoops only cover 2 full cups; include the extra 2/5 cup.') },
              { text: q('22 ca đầy', '22 full scoops'), feedback: q('Con thử đếm xem 1 cốc nguyên cần mấy ca cỡ 1/5 cốc.', 'Count how many 1/5-cup scoops fill 1 whole cup.') }
            ],
            explain: q('Mỗi cốc nguyên gồm 5 ca cỡ 1/5 cốc. 2 cốc là 10 ca, cộng 2 ca nữa bằng 12 ca đầy.', 'Each whole cup holds 5 scoops of 1/5 cup. 2 cups are 10 scoops, plus 2 gives 12.') }
        ],
        mission: q(
          'Ở nhà, con xem một công thức nấu ăn hoặc gói bột có ghi số cốc nguyên và phần lẻ (như 1 và 1/2 cốc), rồi kể với bố mẹ xem cần mấy nửa cốc nhé.',
          'At home, find a recipe with whole and fraction cups (like 1 and 1/2 cups) and tell a parent how many half-cups that equals.'
        )
      },

      review: {
        cards: [
          { id: 'm5mn-r1', front: q('Hỗn số gồm những phần nào? Phần phân số có đặc điểm gì?', 'What parts make a mixed number, and what is true of the fraction part?'),
            back: q('Gồm phần nguyên ở trước và phần phân số ở sau. Phần phân số luôn bé hơn 1.', 'A whole part first and a fraction part after. The fraction part is always less than 1.') },
          { id: 'm5mn-r2', front: q('Đổi hỗn số sang phân số bằng cách nghĩ thế nào trên hình bánh?', 'How do you convert a mixed number to a fraction using cake slices?'),
            back: q('Đếm xem tất cả các bánh nguyên và phần lẻ gồm bao nhiêu miếng bằng nhau.', 'Count all equal slices across the whole cakes and the extra part.') },
          { id: 'm5mn-r3', front: q('Đổi phân số lớn hơn 1 sang hỗn số thế nào?', 'How do you turn a fraction over 1 into a mixed number?'),
            back: q('Gom đủ số phần bằng nhau thành từng cái nguyên; số phần còn dư là tử của phần phân số.', 'Pack enough equal parts into whole cakes; leftover parts form the fraction numerator.') },
          { id: 'm5mn-r4', front: q('Muốn so sánh hai hỗn số, ta nhìn phần nào trước?', 'To compare two mixed numbers, which part do you check first?'),
            back: q('Nhìn phần nguyên trước. Phần nguyên lớn hơn thì hỗn số đó lớn hơn.', 'Check the whole part first. The greater whole part wins.') },
          { id: 'm5mn-r5', front: q('Vì sao 2 và 1/4 không phải là 2 × 1/4?', 'Why is 2 and 1/4 not equal to 2 × 1/4?'),
            back: q('Hỗn số là phần nguyên cộng thêm phần phân số (lớn hơn 2), còn 2 × 1/4 chỉ bằng 1/2.', 'A mixed number adds whole plus fraction (over 2), while 2 × 1/4 is only 1/2.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
