/* m5-difference-ratio — Biết hơn kém và tỉ số: tìm hai số thế nào? (Toán 5, CT GDPT 2018: tìm hai số khi biết hiệu và tỉ số).
 * Chỉ phủ tỉ số và dạng hiệu–tỉ; không phủ tỉ số phần trăm và dạng tổng–tỉ.
 * Khuôn riêng L-AGY-03 bài 2: hook.answer = 1 (trong 3 phương án), bố cục 1 + 5 + 4, summary lưu đồ 4 bước dọc. */
(function (root) {
  'use strict';
  var KL = root.KL, T = KL.svg.t, card = KL.svg.card;
  var INK = '#1e293b', MUTED = '#64748b', BLUE = '#1d4ed8', PURPLE = '#6d28d9', GREEN = '#15803d', ORANGE = '#c2410c', RED = '#dc2626';

  function q(vi, en) { return { vi: vi, en: en }; }
  function search(text) { return 'https://www.youtube.com/results?search_query=' + encodeURIComponent(text); }

  /* Helper: draw n equal segments starting at x0, y, each of width u and height h */
  function segRow(x0, y, n, u, h, cls, fill, stroke, hiFrom) {
    var s = '';
    for (var i = 0; i < n; i++) {
      var hi = hiFrom != null && i >= hiFrom;
      s += '<rect class="' + cls + (hi ? ' seg-diff' : '') + '" x="' + (x0 + i * u) + '" y="' + y + '" width="' + u + '" height="' + h +
        '" fill="' + (hi ? '#fed7aa' : fill) + '" stroke="' + (hi ? ORANGE : stroke) + '" stroke-width="2.5"/>';
    }
    return s;
  }

  function lab(x, y, vi, en, fill) { return T(x, y, vi, en, { size: 23, weight: 800, fill: fill }); }
  function num(x, y, s, fill) { return '<text x="' + x + '" y="' + y + '" text-anchor="middle" font-size="23" font-weight="800" fill="' + fill + '">' + s + '</text>'; }

  /* ---------- Hook: Red = 1 part (?), Blue = 3 parts, gap = 12 marbles (does NOT show 6 or 2 parts) ---------- */
  var picHook = card(
    T(200, 30, 'Xanh gấp 3 Đỏ, hơn 12 viên', 'Blue is 3× Red, 12 more', { size: 23, weight: 800, fill: INK }) +
    T(54, 96, 'Đỏ', 'Red', { size: 23, weight: 800, fill: RED }) +
    segRow(100, 74, 1, 76, 40, 'hook-s', '#fee2e2', RED) +
    '<text x="138" y="102" text-anchor="middle" font-size="24" font-weight="800" fill="' + RED + '">?</text>' +
    T(54, 152, 'Xanh', 'Blue', { size: 23, weight: 800, fill: BLUE }) +
    segRow(100, 130, 3, 76, 40, 'hook-b', '#dbeafe', BLUE, 1) +
    '<path class="hook-bracket" d="M176,176 V186 H328 V176" fill="none" stroke="' + ORANGE + '" stroke-width="3"/>' +
    T(252, 212, '12 viên', '12 marbles', { size: 23, weight: 800, fill: ORANGE }),
    248
  );

  /* ---------- Chain 1: Reading ratios & bar diagrams (uses 2:5 and 1:3 — no 4 parts!) ---------- */
  var picRatioDef = card(
    lab(200, 32, 'Tỉ số 2 : 5', 'Ratio 2 : 5', INK) +
    lab(52, 98, 'Bé', 'Small', BLUE) + segRow(104, 74, 2, 54, 46, 'c1-s', '#dbeafe', BLUE) +
    lab(52, 156, 'Lớn', 'Large', PURPLE) + segRow(104, 132, 5, 54, 46, 'c1-b', '#ede9fe', PURPLE) +
    lab(200, 214, 'Các phần đều bằng nhau', 'All parts are equal', MUTED),
    256
  );

  var picTimesDef = card(
    lab(200, 32, '“Gấp 3 lần” là tỉ số 1 : 3', '“3 times” means 1 : 3', INK) +
    lab(52, 98, 'Bé', 'Small', BLUE) + segRow(104, 74, 1, 84, 46, 'c1-t-s', '#dbeafe', BLUE) +
    lab(52, 156, 'Lớn', 'Large', PURPLE) + segRow(104, 132, 3, 84, 46, 'c1-t-b', '#ede9fe', PURPLE, 1) +
    lab(200, 214, 'Số bé vẫn là 1 phần', 'Small is still 1 part', ORANGE),
    256
  );

  var picDiffGap = card(
    T(200, 30, 'Phần chênh ứng với hiệu', 'Extra parts = the gap', { size: 23, weight: 800, fill: INK }) +
    segRow(70, 74, 2, 52, 38, 'c1-g-s', '#dbeafe', BLUE) +
    segRow(70, 126, 5, 52, 38, 'c1-g-b', '#ede9fe', PURPLE, 2) +
    '<line x1="174" y1="74" x2="174" y2="170" stroke="' + ORANGE + '" stroke-width="2.5" stroke-dasharray="5 4"/>' +
    '<path class="c1-bracket" d="M174,170 V180 H330 V170" fill="none" stroke="' + ORANGE + '" stroke-width="3"/>' +
    T(252, 206, '5 − 2 = 3 phần', '5 − 2 = 3 parts', { size: 23, weight: 800, fill: ORANGE }),
    244
  );

  /* ---------- Chain 2: Worked example (gap = 21, ratio = 2 : 5 -> unit = 7, small = 14, big = 35) ---------- */
  var picStep1 = card(
    T(200, 30, 'Bước 1: Hiệu số phần', 'Step 1: Gap in parts', { size: 23, weight: 800, fill: BLUE }) +
    segRow(70, 72, 2, 52, 36, 's1-s', '#dbeafe', BLUE) +
    segRow(70, 120, 5, 52, 36, 's1-b', '#ede9fe', PURPLE, 2) +
    '<path class="s1-bracket" d="M174,162 V172 H330 V162" fill="none" stroke="' + ORANGE + '" stroke-width="3"/>' +
    T(252, 196, '21 ứng với 3 phần', '21 fills 3 parts', { size: 23, weight: 800, fill: ORANGE }),
    236
  );

  var picStep2 = card(
    T(200, 30, 'Bước 2: Giá trị 1 phần', 'Step 2: Value of 1 part', { size: 23, weight: 800, fill: PURPLE }) +
    segRow(110, 76, 3, 60, 44, 's2-p', '#fed7aa', ORANGE) +
    '<text x="140" y="106" text-anchor="middle" font-size="23" font-weight="800" fill="' + ORANGE + '">7</text>' +
    '<text x="200" y="106" text-anchor="middle" font-size="23" font-weight="800" fill="' + ORANGE + '">7</text>' +
    '<text x="260" y="106" text-anchor="middle" font-size="23" font-weight="800" fill="' + ORANGE + '">7</text>' +
    lab(200, 162, '21 : 3 = 7', '21 ÷ 3 = 7', INK),
    204
  );

  /* every part holds 7: 2 parts for the small number, 5 parts for the large one */
  var picStep3 = card(
    lab(200, 32, 'Bước 3: tìm hai số', 'Step 3: find both numbers', GREEN) +
    segRow(24, 74, 2, 50, 42, 's3-s', '#dbeafe', BLUE) + num(49, 103, '7', BLUE) + num(99, 103, '7', BLUE) +
    lab(240, 98, '7 × 2 = 14 (bé)', '7 × 2 = 14 (small)', BLUE) +
    segRow(24, 136, 5, 50, 42, 's3-b', '#ede9fe', PURPLE, 2) + [0, 1, 2, 3, 4].map(function (i) { return num(49 + 50 * i, 165, '7', i < 2 ? PURPLE : ORANGE); }).join('') +
    '<path class="s3-bracket" d="M124,184 V194 H274 V184" fill="none" stroke="' + ORANGE + '" stroke-width="3"/>' + num(199, 220, '21', ORANGE) +
    lab(200, 252, '14 + 21 = 35 (lớn)', '14 + 21 = 35 (large)', PURPLE),
    292
  );

  var picStep4 = card(
    lab(200, 32, 'Bước 4: thử lại cả hai', 'Step 4: check both', GREEN) +
    '<rect x="26" y="74" width="348" height="66" rx="12" fill="#f0fdf4" stroke="' + GREEN + '" stroke-width="2.5"/>' +
    lab(200, 102, 'Hiệu: 35 − 14 = 21', 'Gap: 35 − 14 = 21', GREEN) +
    '<rect x="26" y="150" width="348" height="66" rx="12" fill="#f0fdf4" stroke="' + GREEN + '" stroke-width="2.5"/>' +
    lab(200, 178, 'Tỉ số: 14 : 35 = 2 : 5', 'Ratio: 14 : 35 = 2 : 5', GREEN),
    230
  );

  /* ---------- Practice 1 figure (m5dr-p1): ratio 3/5, gap = 32 books (50 px/part) ---------- */
  var picShelf = card(
    T(200, 30, 'Tỉ số sách 3/5 · Hơn 32 quyển', 'Book ratio 3/5 · Gap 32', { size: 23, weight: 800, fill: INK }) +
    T(54, 98, 'Trên', 'Top', { size: 23, weight: 800, fill: BLUE }) +
    segRow(110, 76, 3, 50, 40, 'p1-s', '#dbeafe', BLUE) +
    T(54, 154, 'Dưới', 'Low', { size: 23, weight: 800, fill: PURPLE }) +
    segRow(110, 132, 5, 50, 40, 'p1-b', '#ede9fe', PURPLE, 3) +
    '<path class="p1-bracket" d="M260,178 V188 H360 V178" fill="none" stroke="' + ORANGE + '" stroke-width="3"/>' +
    T(310, 214, '32 quyển', '32 books', { size: 23, weight: 800, fill: ORANGE }),
    252
  );

  /* ---------- Connect figure (m5dr-p5): ratio 2 : 7, one difference and one sum; the extra parts are not coloured ---------- */
  var picConnect = card(
    '<rect x="12" y="12" width="376" height="146" rx="12" fill="#fff7ed" stroke="' + ORANGE + '" stroke-width="2.5"/>' +
    lab(200, 40, 'Bài 1: hiệu là 35', 'Problem 1: difference 35', ORANGE) +
    segRow(60, 80, 2, 40, 26, 'cn-ds', '#dbeafe', BLUE) + segRow(60, 116, 7, 40, 26, 'cn-db', '#ede9fe', PURPLE) +
    '<rect x="12" y="170" width="376" height="146" rx="12" fill="#eff6ff" stroke="' + BLUE + '" stroke-width="2.5"/>' +
    lab(200, 198, 'Bài 2: tổng là 90', 'Problem 2: sum 90', BLUE) +
    segRow(60, 238, 2, 40, 26, 'cn-ss', '#dbeafe', BLUE) + segRow(60, 274, 7, 40, 26, 'cn-sb', '#ede9fe', PURPLE),
    328
  );

  /* ---------- Summary map: 4-step vertical flowchart (400 x 470) ---------- */
  var figMap = (function () {
    var s = '<svg viewBox="0 0 400 470" xmlns="http://www.w3.org/2000/svg"><rect width="400" height="470" rx="16" fill="#f8fafc"/>';
    var stepsData = [
      { y: 16,  bg: '#eff6ff', bd: BLUE,   vi: '1. Vẽ sơ đồ đoạn thẳng', en: '1. Draw equal-part bars' },
      { y: 130, bg: '#fff7ed', bd: ORANGE, vi: '2. Hiệu số phần = Lớn − Bé', en: '2. Gap parts = Large − Small' },
      { y: 244, bg: '#f5f3ff', bd: PURPLE, vi: '3. 1 phần = Hiệu : số phần', en: '3. 1 part = Gap ÷ parts' },
      { y: 358, bg: '#f0fdf4', bd: GREEN,  vi: '4. Tìm 2 số rồi thử lại', en: '4. Find both & check' }
    ];
    for (var i = 0; i < stepsData.length; i++) {
      var st = stepsData[i];
      s += '<rect class="flow-step" x="20" y="' + st.y + '" width="360" height="86" rx="14" fill="' + st.bg + '" stroke="' + st.bd + '" stroke-width="2.5"/>';
      s += T(200, st.y + 40, st.vi, st.en, { size: 23, weight: 800, fill: st.bd });
      if (i < stepsData.length - 1) {
        var ay = st.y + 88;
        s += '<path d="M200,' + ay + ' V' + (ay + 24) + ' M193,' + (ay + 16) + ' L200,' + (ay + 24) + ' L207,' + (ay + 16) +
          '" fill="none" stroke="' + MUTED + '" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/>';
      }
    }
    return s + '</svg>';
  })();

  /* Key point badges (viewBox 400x160, size 23) */
  var kpBar = card(segRow(80, 34, 2, 46, 30, 'kp-s', '#dbeafe', BLUE) + segRow(80, 74, 5, 46, 30, 'kp-b', '#ede9fe', PURPLE, 2) +
    T(200, 134, 'Vẽ sơ đồ trước', 'Draw bars first', { size: 23, weight: 800, fill: BLUE }), 166);
  var kpSub = card(T(200, 56, 'Hiệu → trừ số phần', 'Gap → subtract parts', { size: 23, weight: 800, fill: ORANGE }) +
    T(200, 114, 'Hiệu : hiệu số phần', 'Gap ÷ gap parts', { size: 23, weight: 700, fill: RED }), 160);
  var kpOne = card(T(200, 56, 'Tìm 1 phần trước', 'Find 1 part first', { size: 23, weight: 800, fill: PURPLE }) +
    T(200, 114, 'Rồi nhân tìm 2 số', 'Then find both', { size: 23, weight: 700, fill: INK }), 160);
  var kpChk = card(T(200, 56, 'Thử lại hai điều', 'Check both rules', { size: 23, weight: 800, fill: GREEN }) +
    T(200, 114, 'Đúng hiệu, đúng tỉ số', 'Right gap & ratio', { size: 23, weight: 700, fill: INK }), 160);

  KL.registerLesson({
    id: 'm5-difference-ratio',
    version: 2,
    minutes: 30,
    summary: q(
      'Biết hai số hơn kém nhau bao nhiêu và gấp nhau mấy lần, làm sao vẽ sơ đồ để tìm đúng cả hai số?',
      'Given how far apart two numbers are and their ratio, how do bar models find both numbers?'
    ),

    terms: [
      { vi: 'tỉ số', en: 'ratio', note: q('so sánh hai số bằng phép chia, viết a : b hoặc a/b', 'comparing two numbers by division, written a : b or a/b') },
      { vi: 'sơ đồ đoạn thẳng', en: 'bar diagram', note: q('vẽ các đoạn bằng nhau biểu thị số phần của mỗi số', 'drawing equal segments to represent each number’s parts') },
      { vi: 'hiệu số phần bằng nhau', en: 'difference of parts', note: q('số phần của số lớn trừ đi số phần của số bé', 'the larger number’s parts minus the smaller number’s parts') },
      { vi: 'giá trị một phần', en: 'value of one part', note: q('lấy hiệu chia cho hiệu số phần bằng nhau', 'the gap divided by the difference of parts') },
      { vi: 'thử lại kết quả', en: 'checking the answer', note: q('kiểm tra cả hai điều kiện: đúng hiệu và đúng tỉ số', 'verify both conditions: exact gap and exact ratio') }
    ],

    videos: [
      { kind: 'video', lang: 'vi', source: 'THẦY LIÊM', verified: '2026-12-21',
        title: q('Toán Lớp 5 Bài 39 | Tìm Hai Số Khi Biết Hiệu Và Tỉ Số Của Hai Số Đó Trang 15 Kết Nối Tri Thức Tiết 1', 'Grade 5 Maths Lesson 39: Finding two numbers from their difference and ratio, Part 1 (Ket noi tri thuc)'),
        url: 'https://www.youtube.com/watch?v=DNrzGMkrIk0' },
      { kind: 'video', lang: 'vi', source: 'THẦY LIÊM', verified: '2026-12-21',
        title: q('Toán Lớp 5 Bài 39 Tìm Hai Số Khi Biết Hiệu Và Tỉ Số Của Hai Số Đó Trang 16 Kết Nối Tri Thức Tiết 2', 'Grade 5 Maths Lesson 39: Finding two numbers from their difference and ratio, Part 2 (Ket noi tri thuc)'),
        url: 'https://www.youtube.com/watch?v=M4gmsZ5Qflw' },
      { kind: 'search', lang: 'en', source: 'YouTube',
        title: q('Dùng sơ đồ đoạn thẳng giải toán hiệu và tỉ số (tiếng Anh)', 'Bar models for difference and ratio problems (English)'),
        url: search('bar model difference and ratio word problems grade 5') },
      { kind: 'search', lang: 'en', source: 'YouTube',
        title: q('Sơ đồ thanh so sánh tỉ số cho tiểu học (tiếng Anh)', 'Tape diagrams for ratios grade 5 (English)'),
        url: search('tape diagrams ratio difference word problems math') }
    ],

    steps: {
      hook: {
        scenario: q(
          'Giả sử túi bi xanh nhiều hơn túi bi đỏ 12 viên, và số bi xanh gấp 3 lần số bi đỏ.',
          'Suppose the blue bag has 12 more marbles than the red bag, and 3 times as many marbles.'
        ),
        figure: {
          svg: picHook,
          alt: q('Sơ đồ hai thanh: Đỏ 1 phần ghi dấu hỏi, Xanh 3 phần, phần chênh 2 đoạn tô cam ghi 12 viên.', 'Two-bar diagram: Red has 1 part marked ?, Blue has 3 parts, extra 2 parts shaded orange labelled 12 marbles.')
        },
        prompt: q('Túi bi đỏ có bao nhiêu viên?', 'How many marbles are in the red bag?'),
        options: [
          { text: q('4 viên', '4 marbles') },
          { text: q('6 viên', '6 marbles') },
          { text: q('3 viên', '3 marbles') }
        ],
        answer: 1,
        reveal: q(
          'Túi bi đỏ có **6 viên**. Đỏ là 1 phần, Xanh là 3 phần nên phần nhiều hơn chỉ là 3 − 1 = 2 phần. Mỗi phần là 12 : 2 = 6 viên.',
          'The red bag has **6 marbles**. Red is 1 part and Blue is 3 parts, so the gap is 3 − 1 = 2 parts. One part is 12 ÷ 2 = 6 marbles.'
        )
      },

      explore: {
        intro: q(
          'Dùng **Sơ đồ đoạn thẳng**: chỉnh số phần của hai số, chọn **hiệu**, rồi đoán **giá trị 1 phần** trước khi xem kết quả.',
          'Use the **Bar Diagram**: set the parts of both numbers, pick a **gap**, then predict **the value of 1 part** before seeing the result.'
        ),
        widget: 'm5-difference-ratio/bar-ratio',
        tasks: [
          { id: 't-build-2-5', auto: true, text: q('Dựng sơ đồ tỉ số **2 : 5**, hiệu **30**, rồi đoán đúng giá trị 1 phần ngay lần đầu.', 'Build ratio **2 : 5** with gap **30**, then get the value of 1 part right on the first guess.') },
          { id: 't-change-diff', auto: true, text: q('Giữ tỉ số **2 : 5**, đổi hiệu sang **42**, rồi đoán đúng giá trị 1 phần ngay lần đầu.', 'Keep ratio **2 : 5**, change the gap to **42**, then get 1 part right on the first guess.') }
        ]
      },

      why: {
        blocks: [
          { type: 'text', text: q('Khi biết hiệu và tỉ số, vẽ sơ đồ giúp thấy ngay phần chênh ứng với mấy phần.', 'Given a gap and ratio, a bar diagram shows immediately how many parts make up the gap.') },

          { type: 'chain', title: q('Đọc tỉ số và vẽ phần chênh', 'Reading a ratio and spotting the gap'), items: [
            { svg: picRatioDef, alt: q('Tỉ số 2 : 5 gồm thanh bé 2 phần, thanh lớn 5 phần bằng nhau.', 'Ratio 2 : 5 shows 2 equal parts for small and 5 for large.'),
              text: q('Tỉ số 2 : 5 cho biết bé 2 phần, lớn 5 phần.', 'Ratio 2 : 5 means small has 2 parts, large has 5.') },
            { svg: picTimesDef, alt: q('Gấp 3 lần vẽ số bé 1 phần, số lớn 3 phần, phần chênh 2 phần.', '3 times as much draws 1 part for small, 3 parts for large.'),
              text: q('“Gấp 3 lần” là tỉ số 1 : 3, bé chiếm 1 phần.', '“3 times” is ratio 1 : 3; the small number is 1 part.') },
            { svg: picDiffGap, alt: q('Thanh lớn 5 phần dài hơn thanh bé 2 phần đúng 3 phần tô cam.', 'The 5-part bar sticks out by 3 orange parts past the 2-part bar.'),
              text: q('Phần dài hơn ứng với hiệu: 5 − 2 = 3 phần.', 'The overhanging strip matches the gap: 5 − 2 = 3 parts.') }
          ] },

          { type: 'check', question: { id: 'm5dr-c1', type: 'mcq',
            prompt: q('Giả sử dây dài gấp 5 lần dây ngắn và dài hơn 36 m. Hiệu 36 m ứng với mấy phần?', 'Suppose a long rope is 5 times a short rope and 36 m longer. How many parts match the 36 m gap?'),
            options: [
              { text: q('5 phần, vì sợi dây dài gấp 5 lần sợi dây ngắn', '5 parts, because the long rope is 5 times as long'), feedback: q('5 phần là cả sợi dây dài. Con bỏ đi đoạn bằng dây ngắn rồi đếm lại.', '5 parts is the whole long rope. Take away a piece as long as the short rope, then count.') },
              { text: q('4 phần, vì dây dài 5 phần còn dây ngắn 1 phần', '4 parts, since the long rope has 5 and short has 1'), correct: true, feedback: q('Đúng rồi. “Gấp 5 lần” là tỉ số 1 : 5, nên hiệu số phần là 5 − 1 = 4 phần.', 'Yes! “5 times” is ratio 1 : 5, so the difference of parts is 5 − 1 = 4 parts.') },
              { text: q('6 phần, vì cộng 5 phần dây dài với 1 phần dây ngắn', '6 parts, from adding 5 long parts and 1 short part'), feedback: q('Cộng 5 + 1 = 6 là tổng số phần, dùng khi biết tổng hai dây chứ không phải hiệu.', 'Adding 5 + 1 = 6 gives total parts, used when you know the sum, not the difference.') }
            ],
            explain: q('Dây ngắn 1 phần, dây dài 5 phần → hiệu 36 m ứng với 5 − 1 = 4 phần bằng nhau.', 'Short rope is 1 part, long rope is 5 parts → the 36 m gap matches 5 − 1 = 4 equal parts.') } },

          { type: 'callout', kind: 'myth', text: q('**“Gấp 6 lần, hơn 25 thì lấy 25 : 6.”** Sai! Số bé là 1 phần, nên hiệu là 6 − 1 = 5 phần, không chia 6.', '**“6 times as much, 25 more: divide 25 ÷ 6.”** No! The smaller number is 1 part, so the gap is 6 − 1 = 5 parts, not 6.') },

          { type: 'chain', title: q('Bốn bước giải hiệu – tỉ (ví dụ hiệu 21, tỉ số 2 : 5)', 'Four steps to solve (example: gap 21, ratio 2 : 5)'), items: [
            { svg: picStep1, alt: q('Sơ đồ 2 phần và 5 phần, hiệu 21 ứng với 3 phần chênh.', '2 parts and 5 parts; gap 21 matches 3 extra parts.'),
              text: q('Tìm hiệu số phần: 5 − 2 = 3 phần ứng với 21.', 'Find the gap in parts: 5 − 2 = 3 parts match 21.') },
            { svg: picStep2, alt: q('3 phần bằng 21 nên mỗi phần ghi 7: 21 : 3 = 7.', '3 parts make 21 so each part holds 7: 21 ÷ 3 = 7.'),
              text: q('Tìm giá trị một phần: 21 : 3 = 7.', 'Find one part: 21 ÷ 3 = 7.') },
            { svg: picStep3, alt: q('Mỗi phần ghi 7: thanh bé 2 phần là 14, thanh lớn 5 phần là 35, dài hơn 21.', 'Each part holds 7: the small bar has 2 parts, 14; the large bar has 5 parts, 35, which is 21 more.'),
              text: q('Số bé 7 × 2 = 14, số lớn 14 + 21 = 35.', 'Find both: small 7 × 2 = 14, large 14 + 21 = 35.') },
            { svg: picStep4, alt: q('Thử lại: 35 − 14 = 21 và 14 : 35 = 2 : 5.', 'Check: 35 − 14 = 21 and 14 : 35 = 2 : 5.'),
              text: q('Thử lại đủ hai điều: đúng hiệu 21, đúng tỉ số 2 : 5.', 'Check both conditions: gap is 21 and ratio is 2 : 5.') }
          ] }
        ]
      },

      summary: {
        figure: {
          svg: figMap,
          alt: q('Lưu đồ 4 bước dọc: 1 vẽ sơ đồ đoạn thẳng, 2 tìm hiệu số phần, 3 tìm giá trị 1 phần bằng hiệu chia hiệu số phần, 4 tìm hai số rồi thử lại.', 'Four-step vertical flowchart: 1 draw bars, 2 subtract parts, 3 divide gap by gap parts, 4 find both numbers and check.'),
          caption: q('Quy trình 4 bước giải bài toán hiệu – tỉ.', 'The 4-step workflow for difference and ratio problems.')
        },
        keyPoints: [
          { svg: kpBar, alt: q('Sơ đồ 2 phần và 5 phần bằng nhau.', 'Bar diagram of 2 and 5 equal parts.'), text: q('Vẽ sơ đồ đoạn thẳng bằng nhau.', 'Draw equal-part bar diagrams.') },
          { svg: kpSub, alt: q('Hiệu ứng với hiệu số phần, không cộng.', 'Gap uses difference of parts, not sum.'), text: q('Biết hiệu thì trừ số phần.', 'With a gap, subtract the parts.') },
          { svg: kpOne, alt: q('Tìm 1 phần trước rồi nhân tìm hai số.', 'Find 1 part first, then both numbers.'), text: q('Tính 1 phần rồi tìm hai số.', 'Find 1 part, then both numbers.') },
          { svg: kpChk, alt: q('Kiểm lại cả hiệu lẫn tỉ số.', 'Verify both the gap and the ratio.'), text: q('Thử lại cả hiệu và tỉ số.', 'Check both the gap and ratio.') }
        ],
        links: [
          { lesson: 'm3-times-more-less', note: q('Ở lớp 3 con đã quen ý “gấp mấy lần”. Bài này chuyển “gấp n lần” thành tỉ số 1 : n trên sơ đồ để tìm cả hai số khi biết hiệu.', 'In grade 3 you learned “n times as much”. Here “n times” becomes a 1 : n bar model to find both numbers from their gap.') },
          { lesson: 'm7-proportion', note: q('Lên lớp 7 con sẽ dùng sơ đồ phần bằng nhau và tỉ lệ thức để chia theo tổng và tỉ số cho hai hay nhiều số.', 'In grade 7 you will extend equal-part models and proportions to split totals in ratios among two or more parts.') }
        ]
      },

      practice: {
        questions: [
          { id: 'm5dr-p1', type: 'mcq', kind: 'explain',
            figure: {
              svg: picShelf,
              alt: q('Sơ đồ sách: kệ trên 3 phần, kệ dưới 5 phần, phần chênh 2 đoạn ghi 32 quyển.', 'Book diagram: top shelf 3 parts, lower shelf 5 parts, 2 extra parts labelled 32 books.')
            },
            prompt: q('Giả sử tỉ số sách của kệ trên và kệ dưới là 3/5, kệ dưới nhiều hơn 32 quyển. Dòng nào đúng cả giá trị 1 phần và số sách kệ trên?', 'Suppose the ratio of books on the top shelf to the lower shelf is 3/5, and the lower one has 32 more. Which line gives both 1 part and the top shelf correctly?'),
            options: [
              { text: q('Mỗi phần 16 quyển; kệ trên có 80 quyển sách', '16 books per part; top shelf holds 80 books'), feedback: q('80 quyển là số sách kệ dưới. Trong tỉ số 3/5, số nào chỉ kệ trên?', '80 books is the lower shelf. In the ratio 3/5, which number stands for the top shelf?') },
              { text: q('Mỗi phần 16 quyển; kệ trên có 48 quyển sách', '16 books per part; top shelf holds 48 books'), correct: true, feedback: q('Đúng rồi. Hiệu số phần 5 − 3 = 2; mỗi phần 32 : 2 = 16 quyển; kệ trên (3 phần) có 16 × 3 = 48 quyển.', 'Yes! Gap parts 5 − 3 = 2; one part is 32 ÷ 2 = 16 books; top shelf (3 parts) has 16 × 3 = 48 books.') },
              { text: q('Mỗi phần 4 quyển; kệ trên có 12 quyển sách', '4 books per part; top shelf holds 12 books'), feedback: q('Con đã chia 32 cho cả 8 phần rồi. 32 quyển chỉ là phần nhiều hơn: con đếm lại số phần ấy.', 'You divided 32 by all 8 parts. The 32 books are only the extra: count those parts again.') },
              { text: q('Mỗi phần 16 quyển; kệ trên có 16 quyển sách', '16 books per part; top shelf holds 16 books'), feedback: q('16 quyển mới là một phần. Con xem kệ trên có mấy phần trên sơ đồ.', '16 books is just one part. Look at how many parts the top shelf has.') }
            ],
            explain: q('Kệ trên 3 phần, kệ dưới 5 phần → hiệu 2 phần = 32 → 1 phần = 16 → kệ trên = 16 × 3 = 48 quyển.', 'Top 3 parts, lower 5 parts → 2 gap parts = 32 → 1 part = 16 → top = 16 × 3 = 48 books.') },

          { id: 'm5dr-p2', type: 'mcq', kind: 'find-error',
            prompt: q('Vải trắng và vải xanh dài theo tỉ số 4 : 7, xanh dài hơn 45 m. Lan tính: (1) 7 − 4 = 3; (2) 45 : 3 = 15; (3) vải trắng 15 × 3 = 45 m. Lan sai ở đâu?', 'White and blue cloth have lengths in ratio 4 : 7; blue is 45 m longer. Lan writes: (1) 7 − 4 = 3; (2) 45 ÷ 3 = 15; (3) white 15 × 3 = 45 m. Where is Lan wrong?'),
            options: [
              { text: q('Bước 1: phải cộng số phần, 4 + 7 = 11', 'Step 1: the parts must be added, 4 + 7 = 11'), feedback: q('45 m là phần vải xanh dài hơn, không phải cả hai tấm gộp lại.', '45 m is how much longer the blue cloth is, not both cloths together.') },
              { text: q('Bước 3: vải trắng có 4 phần, không phải 3', 'Step 3: white cloth has 4 parts, not 3 parts'), correct: true, feedback: q('Đúng rồi. 3 là hiệu số phần. Vải trắng dài 15 × 4 = 60 m.', 'Right. 3 is the difference of parts. The white cloth is 15 × 4 = 60 m.') },
              { text: q('Bước 2: phải lấy 45 chia cho 7 phần', 'Step 2: the 45 must be divided by 7 parts'), feedback: q('7 phần là cả tấm vải xanh. 45 m chỉ ứng với phần dài hơn.', '7 parts is the whole blue cloth. 45 m matches only the extra length.') },
              { text: q('Không sai: vải trắng dài đúng 45 m', 'Nothing is wrong: the white cloth is 45 m'), feedback: q('Thử lại: trắng 45 m thì xanh 90 m, gấp đôi. Tỉ số ấy có phải 4 : 7 không?', 'Check: if white is 45 m, blue is 90 m, twice as long. Is that the ratio 4 : 7?') }
            ],
            explain: q('Một phần là 45 : 3 = 15 m. Vải trắng 15 × 4 = 60 m, vải xanh 15 × 7 = 105 m, hiệu đúng 45 m.', 'One part is 45 ÷ 3 = 15 m. White is 15 × 4 = 60 m and blue is 15 × 7 = 105 m, a gap of 45 m.') },

          { id: 'm5dr-p3', type: 'mcq', kind: 'what-if',
            prompt: q('Số cây tổ A và tổ B luôn có tỉ số 2 : 5. Tháng trước B hơn A 27 cây, tháng này hơn 54 cây. Số cây hai tổ đổi thế nào?', 'Trees of Team A and Team B always have ratio 2 : 5. Last month B had 27 more, this month 54 more. How did both counts change?'),
            options: [
              { text: q('Chỉ tổ B tăng gấp đôi, còn tổ A giữ nguyên số cũ', 'Only Team B doubles while Team A stays the same'), feedback: q('Nếu chỉ tổ B gấp đôi thì tỉ số thành 2 : 10. Tỉ số ấy có còn là 2 : 5 không?', 'If only Team B doubled, the ratio would become 2 : 10. Is that still 2 : 5?') },
              { text: q('Cả hai tổ chỉ cộng thêm đúng 27 cây so với trước', 'Both teams just add 27 trees to their old counts'), feedback: q('Cộng cùng 27 cây vào cả hai tổ thì hiệu vẫn giữ nguyên là 27 chứ không tăng lên 54.', 'Adding 27 to both keeps the difference at 27 instead of doubling it to 54.') },
              { text: q('Cả hai tổ đều có số cây tăng gấp đôi so với trước', 'Both teams now have twice as many trees as before'), correct: true, feedback: q('Chuẩn rồi. Hiệu số phần vẫn là 3, hiệu tăng gấp đôi (27 → 54) nên 1 phần gấp đôi (9 → 18), kéo cả hai số tăng gấp đôi.', 'Spot on! Gap parts stay 3, so doubling the gap (27 → 54) doubles 1 part (9 → 18), doubling both counts.') },
              { text: q('Cả hai tổ giữ nguyên số cây, vì tỉ số không đổi', 'Both counts stay the same, as the ratio is fixed'), feedback: q('Tỉ số giữ nguyên không có nghĩa là số cây giữ nguyên. Hiệu đã khác thì số cây phải khác.', 'A fixed ratio does not mean fixed counts. The gap has changed, so the counts must change.') }
            ],
            explain: q('Giữ nguyên tỉ số 2 : 5 mà tăng hiệu gấp đôi thì giá trị 1 phần và cả hai số đều tăng gấp đôi.', 'Keeping ratio 2 : 5 while doubling the gap doubles one part and therefore doubles both numbers.') },

          { id: 'm5dr-p4', type: 'numeric', kind: 'compute',
            prompt: q('Giả sử hai thùng gạo có tỉ số khối lượng là 3 : 7, thùng lớn nặng hơn 36 kg. Thùng lớn nặng bao nhiêu ki-lô-gam?', 'Suppose two rice bins have masses in ratio 3 : 7, and the larger bin is 36 kg heavier. How many kg does the larger bin weigh?'),
            answer: 63, tolerance: 0, unit: q('kg', 'kg'),
            commonErrors: [
              { value: 9, feedback: q('9 kg mới là một phần. Thùng lớn có mấy phần?', '9 kg is just one part. How many parts does the larger bin have?') },
              { value: 27, feedback: q('27 kg là thùng nhỏ. Con đọc lại xem đề hỏi thùng nào.', '27 kg is the smaller bin. Read again which bin the question asks about.') },
              { value: 99, feedback: q('Con cộng 36 kg thừa một lần rồi. 36 kg đã nằm sẵn trong thùng lớn.', 'You added the 36 kg once too often. It is already inside the larger bin.') },
              { value: 4, feedback: q('4 là hiệu số phần (7 − 3), chưa phải số ki-lô-gam của thùng lớn.', '4 is the difference of parts (7 − 3), not the weight of the larger bin.') }
            ],
            wrongFeedback: q('Con vẽ sơ đồ: 36 kg ứng với mấy phần? Tìm một phần trước, rồi đếm số phần của thùng lớn.', 'Draw the bars: how many parts match 36 kg? Find one part first, then count the larger bin’s parts.'),
            explain: q('Hiệu số phần: 7 − 3 = 4; 1 phần: 36 : 4 = 9 kg; thùng lớn: 9 × 7 = 63 kg (thùng nhỏ 27 kg).', 'Gap parts: 7 − 3 = 4; 1 part: 36 ÷ 4 = 9 kg; larger bin: 9 × 7 = 63 kg (smaller 27 kg).') },

          { id: 'm5dr-p5', type: 'mcq', kind: 'connect',
            figure: {
              svg: picConnect,
              alt: q('Hai sơ đồ tỉ số 2 : 7. Bài 1 ghi hiệu 35, bài 2 ghi tổng 90.', 'Two bar diagrams with ratio 2 : 7. Problem 1 shows difference 35, problem 2 shows sum 90.')
            },
            prompt: q('Hai bài cùng có tỉ số 2 : 7. Bài 1 cho hiệu hai số là 35. Bài 2 cho tổng hai số là 90. Tìm một phần bằng phép chia nào?', 'Two problems share the ratio 2 : 7. Problem 1 gives a difference of 35. Problem 2 gives a sum of 90. Which divisions find one part?'),
            options: [
              { text: q('Bài 1 lấy 35 : 5; bài 2 lấy 90 : 5', 'Problem 1: 35 ÷ 5; problem 2: 90 ÷ 5'), feedback: q('Bài 2 cho tổng, tức là gộp cả hai số. Con đếm số phần của cả hai số.', 'Problem 2 gives the sum, both numbers together. Count the parts of both.') },
              { text: q('Bài 1 lấy 35 : 5; bài 2 lấy 90 : 9', 'Problem 1: 35 ÷ 5; problem 2: 90 ÷ 9'), correct: true, feedback: q('Đúng rồi. Hiệu ứng với 7 − 2 = 5 phần, tổng ứng với 2 + 7 = 9 phần.', 'Right. The difference matches 7 − 2 = 5 parts, the sum matches 2 + 7 = 9 parts.') },
              { text: q('Bài 1 lấy 35 : 9; bài 2 lấy 90 : 9', 'Problem 1: 35 ÷ 9; problem 2: 90 ÷ 9'), feedback: q('35 chỉ là phần số lớn hơn số bé, không phải cả hai số gộp lại.', '35 is only how much larger one number is, not both numbers together.') },
              { text: q('Bài 1 lấy 35 : 7; bài 2 lấy 90 : 2', 'Problem 1: 35 ÷ 7; problem 2: 90 ÷ 2'), feedback: q('7 và 2 là số phần của riêng từng số. Con xem hiệu và tổng ứng với đoạn nào.', '7 and 2 are the parts of each number alone. See which stretch the difference and the sum cover.') }
            ],
            explain: q('Biết hiệu: 35 : (7 − 2) = 7. Biết tổng: 90 : (2 + 7) = 10. Hai bài khác nhau nên một phần khác nhau.', 'With the difference: 35 ÷ (7 − 2) = 7. With the sum: 90 ÷ (2 + 7) = 10. They are two problems, so one part differs.') }
        ]
      },

      apply: {
        intro: q(
          'Vận dụng sơ đồ hiệu – tỉ để quyết định mua đồ, chọn số can đựng nước, kiểm tra tuổi và soát đáp số nhé.',
          'Use difference–ratio bar diagrams to decide what to buy, how many jugs to bring, age eligibility, and answer checks.'
        ),
        questions: [
          { id: 'm5dr-a1', type: 'mcq', kind: 'real-world',
            prompt: q('Giả sử tiền để dành của anh gấp 4 lần của em và hơn em 135 000 đồng. Bộ cờ 40 000 đồng, hộp màu 50 000 đồng, ba lô 160 000 đồng. Em mua được món nào?', 'Suppose an older brother has saved 4 times as much as the younger child, 135 000 dong more. Chess 40 000, paints 50 000, backpack 160 000 dong. What can the younger child buy?'),
            options: [
              { text: q('Không mua được món nào, vì em chỉ có 33 750 đ', 'Cannot buy anything, with only 33 750 dong'), feedback: q('Con chia 135 000 cho 4. Số tiền hơn ứng với mấy phần?', 'You divided 135 000 by 4. How many parts does the extra money cover?') },
              { text: q('Không mua được món nào, vì em chỉ có 27 000 đ', 'Cannot buy anything, with only 27 000 dong'), feedback: q('Con chia 135 000 cho 5 phần, tức là tiền hai anh em gộp lại. 135 000 đồng chỉ là phần anh hơn em.', 'You divided 135 000 by 5 parts, which is both savings together. The 135 000 dong is only the extra.') },
              { text: q('Chỉ mua được bộ cờ (40 000 đ), vì em có 45 000 đ', 'Only the chess set (40 000), having 45 000 dong'), correct: true, feedback: q('Chuẩn rồi. Hiệu 3 phần = 135 000 đ nên em (1 phần) có 45 000 đ: đủ mua bộ cờ 40 000 đ, thiếu 5 000 đ để mua hộp màu.', 'Right! 3 gap parts = 135 000 dong, so the younger child has 45 000 dong: enough for the 40 000 chess set only.') },
              { text: q('Mua được cả ba lô (160 000 đ), vì em có 180 000 đ', 'Can buy the backpack (160 000), having 180 000 dong'), feedback: q('180 000 đồng là tiền của anh. Đề hỏi em mua được gì.', '180 000 dong is the older brother’s money. The question asks about the younger child.') }
            ],
            explain: q('4 − 1 = 3 phần = 135 000 đ → em có 45 000 đ (anh 180 000 đ) → em chỉ mua được bộ cờ 40 000 đ.', '4 − 1 = 3 parts = 135 000 → younger has 45 000 (older 180 000) → can buy only the 40 000 chess set.') },

          { id: 'm5dr-a2', type: 'numeric', kind: 'real-world',
            prompt: q('Giả sử thùng lớn chứa nước gấp 3 lần thùng nhỏ và hơn 72 lít. Múc hết nước thùng nhỏ bằng các can 5 lít thì cần ít nhất mấy can?', 'Suppose a large tank holds 3 times as much water as a small one, 72 litres more. At least how many 5-litre jugs are needed to empty the small tank?'),
            answer: 8, tolerance: 0, unit: q('can', 'jugs'),
            commonErrors: [
              { value: 7, feedback: q('7 can đầy thì vẫn còn 1 lít trong thùng. Đã múc hết nước chưa?', 'After 7 full jugs there is still 1 litre in the tank. Is it empty yet?') },
              { value: 5, feedback: q('Con chia 72 cho 3. 3 phần là cả thùng lớn, còn 72 lít chỉ là phần hơn. Phần hơn có mấy phần?', 'You divided 72 by 3. All 3 parts make the large tank, but 72 litres is only the extra. How many parts is the extra?') },
              { value: 4, feedback: q('Con chia 72 cho 4 phần, tức là cả hai thùng gộp lại. 72 lít chỉ là phần hơn.', 'You divided 72 by 4 parts, which is both tanks together. The 72 litres is only the extra.') }
            ],
            wrongFeedback: q('Tìm số lít của thùng nhỏ từ phần hơn 72 lít trước. Rồi đếm số can 5 lít, tính cả can cuối chưa đầy.', 'First find the litres in the small tank from the extra 72 litres. Then count 5-litre jugs, including a last one that is not full.'),
            explain: q('Thùng nhỏ có 72 : (3 − 1) = 36 lít. Vì 36 : 5 = 7 (dư 1 lít) nên cần làm tròn lên thành 8 can.', 'Small tank holds 72 ÷ 2 = 36 L. Since 36 ÷ 5 = 7 rem 1 L, round up to 8 jugs.') },

          { id: 'm5dr-a3', type: 'mcq', kind: 'real-world',
            prompt: q('Giả sử cô hơn cháu 24 tuổi và tuổi cô gấp 3 lần tuổi cháu. Câu lạc bộ nhận bạn từ 10 tuổi. Cháu đã đủ tuổi chưa?', 'Suppose an aunt is 24 years older than her niece and 3 times as old. A club takes children from age 10. Is the niece old enough?'),
            options: [
              { text: q('Chưa đủ, vì lấy 24 : 3 thì cháu mới 8 tuổi', 'Not yet, since 24 ÷ 3 makes her only 8'), feedback: q('3 phần là tuổi của cô. 24 tuổi là phần cô hơn cháu: ứng với mấy phần?', '3 parts make the aunt’s age. The 24 years is the extra: how many parts is that?') },
              { text: q('Đủ tuổi, vì cháu hiện 12 tuổi (lớn hơn 10)', 'Old enough, since she is 12 (above 10)'), correct: true, feedback: q('Đúng rồi. Hiệu 3 − 1 = 2 phần = 24 tuổi → cháu (1 phần) là 12 tuổi, cô 36 tuổi. 12 lớn hơn 10 nên đủ tuổi.', 'Yes! 3 − 1 = 2 parts = 24 years → niece is 12, aunt is 36. 12 is more than 10, so she can join.') },
              { text: q('Chưa đủ, vì lấy 24 : 4 thì cháu mới 6 tuổi', 'Not yet, since 24 ÷ 4 makes her only 6'), feedback: q('4 phần là tuổi hai cô cháu gộp lại, mà 24 là hiệu số tuổi.', '4 parts is both ages together, but 24 is the difference.') },
              { text: q('Đủ tuổi, vì hiệu là 24 nên cháu 24 tuổi', 'Old enough, the gap is 24 so she is 24'), feedback: q('24 là số tuổi cô hơn cháu. Nếu cháu 24 tuổi thì cô 48 tuổi, chỉ gấp 2 lần.', '24 is how much older the aunt is. If the niece were 24, the aunt would be 48, only twice as old.') }
            ],
            explain: q('Tuổi cháu = 24 : (3 − 1) = 12 tuổi (tuổi cô 36). 12 lớn hơn 10 nên cháu đủ tuổi tham gia.', 'Niece’s age = 24 ÷ (3 − 1) = 12 (aunt is 36). 12 is more than 10, so she is old enough.') },

          { id: 'm5dr-a4', type: 'classify', kind: 'real-world',
            prompt: q('Thử lại cả hai điều kiện (đúng hiệu VÀ đúng tỉ số) rồi xếp mỗi cặp số giả sử vào nhóm đúng.', 'Check both conditions (right gap AND right ratio), then sort each assumed pair into its group.'),
            buckets: [
              { id: 'ok', label: q('Thử lại đúng cả hai', 'Passes both checks') },
              { id: 'no', label: q('Chưa đúng (loại)', 'Fails a check') }
            ],
            items: [
              { text: q('Hiệu 26, tỉ số 3 : 5 → hai số 39 và 65', 'Gap 26, ratio 3 : 5 → 39 and 65'), bucket: 'ok',
                feedback: q('Đúng cả hai: 65 − 39 = 26 và 39 : 65 = 3 : 5.', 'Passes both: 65 − 39 = 26 and 39 : 65 = 3 : 5.') },
              { text: q('Hiệu 34, tỉ số 1 : 3 → hai số 17 và 51', 'Gap 34, ratio 1 : 3 → 17 and 51'), bucket: 'ok',
                feedback: q('Đúng cả hai: 51 − 17 = 34 và 51 gấp 3 lần 17.', 'Passes both: 51 − 17 = 34 and 51 is 3 times 17.') },
              { text: q('Hiệu 26, tỉ số 3 : 5 → hai số 15 và 25', 'Gap 26, ratio 3 : 5 → 15 and 25'), bucket: 'no',
                feedback: q('Đúng tỉ số 3 : 5 nhưng hiệu chỉ là 25 − 15 = 10, không phải 26.', 'Ratio 3 : 5 matches, but the gap is 25 − 15 = 10, not 26.') },
              { text: q('Hiệu 34, tỉ số 1 : 3 → hai số 10 và 44', 'Gap 34, ratio 1 : 3 → 10 and 44'), bucket: 'no',
                feedback: q('Đúng hiệu 44 − 10 = 34 nhưng 44 không gấp 3 lần 10.', 'Gap 44 − 10 = 34 matches, but 44 is not 3 times 10.') }
            ],
            explain: q('Một đáp số chỉ đúng khi thoả mãn đồng thời cả hiệu và tỉ số của đề bài.', 'An answer is right only when both the gap and the ratio match the problem.') }
        ],
        mission: q(
          'Con dùng dây hoặc băng giấy tự cắt hai đoạn sao cho đoạn dài gấp 4 lần đoạn ngắn. Đo phần dài hơn (hiệu) rồi thử tính lại độ dài đoạn ngắn bằng hiệu chia 3 xem có khớp thước không nhé.',
          'Cut two paper strips so one is 4 times the other. Measure the overhang (gap), divide by 3, and check if it matches the short strip on your ruler.'
        )
      },

      review: {
        cards: [
          { id: 'm5dr-r1', front: q('“Số lớn gấp 4 lần số bé” viết thành tỉ số và sơ đồ mấy phần?', 'How do you write “4 times as large” as a ratio and parts?'),
            back: q('Tỉ số 1 : 4: số bé vẽ 1 phần, số lớn vẽ 4 phần bằng nhau.', 'Ratio 1 : 4: draw 1 part for the smaller number and 4 equal parts for the larger.') },
          { id: 'm5dr-r2', front: q('Vì sao bài toán hiệu – tỉ phải chia hiệu cho hiệu số phần mà không chia cho tổng số phần?', 'Why divide the gap by the difference of parts instead of the sum of parts?'),
            back: q('Vì hiệu hai số chính là phần đoạn thẳng dài hơn của số lớn so với số bé trên sơ đồ.', 'Because the gap equals the extra segments sticking out on the larger bar.') },
          { id: 'm5dr-r3', front: q('Nếu đề ghi tỉ số của số A và số B là 2/7 thì số nào ít phần hơn?', 'If the ratio of A to B is 2/7, which number has fewer parts?'),
            back: q('Số A đứng trước nên ứng với tử số là 2 phần (số bé); số B ứng với mẫu số là 7 phần (số lớn).', 'A comes first, matching the numerator 2 parts (smaller); B matches the denominator 7 parts (larger).') },
          { id: 'm5dr-r4', front: q('Sau khi tính được giá trị một phần, còn cần làm bước nào nữa?', 'After finding the value of one part, what steps remain?'),
            back: q('Nhân một phần với số phần của số bé, rồi cộng thêm hiệu để có số lớn.', 'Multiply one part by the small number’s parts, then add the gap for the large number.') },
          { id: 'm5dr-r5', front: q('Muốn chắc chắn đáp số hiệu – tỉ không bị nhầm, con thử lại những gì?', 'How do you verify a difference–ratio answer?'),
            back: q('Thử lại đủ hai điều kiện: lấy số lớn trừ số bé ra đúng hiệu, và chia hai số ra đúng tỉ số đề cho.', 'Check both: large minus small gives the exact gap, and their ratio matches the given ratio.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
