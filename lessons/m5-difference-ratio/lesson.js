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

  /* ---------- Hook: Red = 1 part (?), Blue = 3 parts, gap = 12 marbles (does NOT show 6 or 2 parts) ---------- */
  var picHook = card(
    T(200, 30, 'Xanh gấp 3 lần Đỏ, hơn 12 viên', 'Blue is 3× Red, 12 more', { size: 22, weight: 800, fill: INK }) +
    T(54, 96, 'Đỏ', 'Red', { size: 22, weight: 800, fill: RED }) +
    segRow(100, 74, 1, 76, 40, 'hook-s', '#fee2e2', RED) +
    '<text x="138" y="102" text-anchor="middle" font-size="24" font-weight="800" fill="' + RED + '">?</text>' +
    T(54, 152, 'Xanh', 'Blue', { size: 22, weight: 800, fill: BLUE }) +
    segRow(100, 130, 3, 76, 40, 'hook-b', '#dbeafe', BLUE, 1) +
    '<path d="M176,176 V186 H328 V176" fill="none" stroke="' + ORANGE + '" stroke-width="3"/>' +
    T(252, 212, '12 viên', '12 marbles', { size: 22, weight: 800, fill: ORANGE }),
    244
  );

  /* ---------- Chain 1: Reading ratios & bar diagrams (uses 2:5 and 1:3 — no 4 parts!) ---------- */
  var picRatioDef = card(
    T(200, 30, 'Tỉ số 2 : 5 (hay 2/5)', 'Ratio 2 : 5 (or 2/5)', { size: 22, weight: 800, fill: INK }) +
    T(54, 98, 'Bé', 'Small', { size: 22, weight: 800, fill: BLUE }) +
    segRow(104, 76, 2, 50, 40, 'c1-s', '#dbeafe', BLUE) +
    T(54, 154, 'Lớn', 'Large', { size: 22, weight: 800, fill: PURPLE }) +
    segRow(104, 132, 5, 50, 40, 'c1-b', '#ede9fe', PURPLE) +
    T(200, 198, 'Các phần đều bằng nhau', 'All parts are equal', { size: 22, weight: 700, fill: MUTED }),
    236
  );

  var picTimesDef = card(
    T(200, 30, '“Gấp 3 lần” là tỉ số 1 : 3', '“3 times” means 1 : 3', { size: 22, weight: 800, fill: INK }) +
    T(54, 98, 'Bé', 'Small', { size: 22, weight: 800, fill: BLUE }) +
    segRow(104, 76, 1, 76, 40, 'c1-t-s', '#dbeafe', BLUE) +
    T(54, 154, 'Lớn', 'Large', { size: 22, weight: 800, fill: PURPLE }) +
    segRow(104, 132, 3, 76, 40, 'c1-t-b', '#ede9fe', PURPLE, 1) +
    T(200, 198, 'Số bé vẫn là 1 phần!', 'Small is still 1 part!', { size: 22, weight: 800, fill: ORANGE }),
    236
  );

  var picDiffGap = card(
    T(200, 30, 'Phần chênh ứng với hiệu', 'Extra parts = the gap', { size: 22, weight: 800, fill: INK }) +
    segRow(70, 74, 2, 52, 38, 'c1-g-s', '#dbeafe', BLUE) +
    segRow(70, 126, 5, 52, 38, 'c1-g-b', '#ede9fe', PURPLE, 2) +
    '<line x1="174" y1="74" x2="174" y2="170" stroke="' + ORANGE + '" stroke-width="2.5" stroke-dasharray="5 4"/>' +
    '<path d="M174,170 V180 H330 V170" fill="none" stroke="' + ORANGE + '" stroke-width="3"/>' +
    T(252, 206, '5 − 2 = 3 phần', '5 − 2 = 3 parts', { size: 22, weight: 800, fill: ORANGE }),
    240
  );

  /* ---------- Chain 2: Worked example (gap = 21, ratio = 2 : 5 -> unit = 7, small = 14, big = 35) ---------- */
  var picStep1 = card(
    T(200, 30, 'Bước 1: Hiệu số phần', 'Step 1: Gap in parts', { size: 22, weight: 800, fill: BLUE }) +
    segRow(70, 72, 2, 52, 36, 's1-s', '#dbeafe', BLUE) +
    segRow(70, 120, 5, 52, 36, 's1-b', '#ede9fe', PURPLE, 2) +
    '<path d="M174,162 V172 H330 V162" fill="none" stroke="' + ORANGE + '" stroke-width="3"/>' +
    T(252, 196, '21 ứng với 3 phần', '21 fills 3 parts', { size: 22, weight: 800, fill: ORANGE }),
    232
  );

  var picStep2 = card(
    T(200, 30, 'Bước 2: Giá trị 1 phần', 'Step 2: Value of 1 part', { size: 22, weight: 800, fill: PURPLE }) +
    segRow(110, 76, 3, 60, 44, 's2-p', '#fed7aa', ORANGE) +
    '<text x="140" y="106" text-anchor="middle" font-size="22" font-weight="800" fill="' + ORANGE + '">7</text>' +
    '<text x="200" y="106" text-anchor="middle" font-size="22" font-weight="800" fill="' + ORANGE + '">7</text>' +
    '<text x="260" y="106" text-anchor="middle" font-size="22" font-weight="800" fill="' + ORANGE + '">7</text>' +
    '<text x="200" y="168" text-anchor="middle" font-size="24" font-weight="800" fill="' + INK + '">21 : 3 = 7</text>',
    206
  );

  var picStep3 = card(
    T(200, 30, 'Bước 3: Tìm hai số', 'Step 3: Find both numbers', { size: 22, weight: 800, fill: GREEN }) +
    '<rect x="28" y="70" width="344" height="52" rx="10" fill="#eff6ff" stroke="' + BLUE + '" stroke-width="2"/>' +
    T(200, 96, 'Số bé: 7 × 2 = 14', 'Small: 7 × 2 = 14', { size: 22, weight: 800, fill: BLUE }) +
    '<rect x="28" y="132" width="344" height="52" rx="10" fill="#f5f3ff" stroke="' + PURPLE + '" stroke-width="2"/>' +
    T(200, 158, 'Số lớn: 14 + 21 = 35', 'Large: 14 + 21 = 35', { size: 22, weight: 800, fill: PURPLE }),
    206
  );

  var picStep4 = card(
    T(200, 30, 'Bước 4: Thử lại cả hai', 'Step 4: Check both', { size: 22, weight: 800, fill: GREEN }) +
    '<rect x="28" y="70" width="344" height="52" rx="10" fill="#f0fdf4" stroke="' + GREEN + '" stroke-width="2.5"/>' +
    T(200, 96, 'Hiệu: 35 − 14 = 21', 'Gap: 35 − 14 = 21', { size: 22, weight: 800, fill: GREEN }) +
    '<rect x="28" y="132" width="344" height="52" rx="10" fill="#f0fdf4" stroke="' + GREEN + '" stroke-width="2.5"/>' +
    T(200, 158, 'Tỉ số: 14 : 35 = 2 : 5', 'Ratio: 14 : 35 = 2 : 5', { size: 22, weight: 800, fill: GREEN }),
    206
  );

  /* ---------- Practice 1 figure (m5dr-p1): ratio 3/5, gap = 32 books (50 px/part) ---------- */
  var picShelf = card(
    T(200, 30, 'Tỉ số sách 3/5 · Hơn 32 quyển', 'Book ratio 3/5 · Gap 32', { size: 22, weight: 800, fill: INK }) +
    T(54, 98, 'Trên', 'Top', { size: 22, weight: 800, fill: BLUE }) +
    segRow(110, 76, 3, 50, 40, 'p1-s', '#dbeafe', BLUE) +
    T(54, 154, 'Dưới', 'Low', { size: 22, weight: 800, fill: PURPLE }) +
    segRow(110, 132, 5, 50, 40, 'p1-b', '#ede9fe', PURPLE, 3) +
    '<path d="M260,178 V188 H360 V178" fill="none" stroke="' + ORANGE + '" stroke-width="3"/>' +
    T(310, 214, '32 quyển', '32 books', { size: 22, weight: 800, fill: ORANGE }),
    248
  );

  /* ---------- Connect figure (m5dr-p5): Difference 33 vs Sum 49 at ratio 2 : 5 (36 px/part) ---------- */
  var picConnect = (function () {
    var s = '<svg viewBox="0 0 400 300" xmlns="http://www.w3.org/2000/svg"><rect width="400" height="300" rx="16" fill="#f8fafc"/>';
    // Box 1: Difference 33 (3 extra parts)
    s += '<rect x="14" y="14" width="372" height="128" rx="12" fill="#fff7ed" stroke="' + ORANGE + '" stroke-width="2.5"/>';
    s += T(200, 42, 'Biết hiệu = 33 (tỉ số 2 : 5)', 'Gap = 33 (ratio 2 : 5)', { size: 22, weight: 800, fill: ORANGE });
    s += segRow(110, 72, 2, 36, 22, 'cn-ds', '#dbeafe', BLUE);
    s += segRow(110, 100, 5, 36, 22, 'cn-db', '#ede9fe', PURPLE, 2);
    s += '<text x="60" y="106" text-anchor="middle" font-size="22" font-weight="800" fill="' + ORANGE + '">33</text>';
    // Box 2: Sum 49 (7 total parts)
    s += '<rect x="14" y="156" width="372" height="128" rx="12" fill="#eff6ff" stroke="' + BLUE + '" stroke-width="2.5"/>';
    s += T(200, 184, 'Biết tổng = 49 (tỉ số 2 : 5)', 'Sum = 49 (ratio 2 : 5)', { size: 22, weight: 800, fill: BLUE });
    s += segRow(110, 214, 2, 36, 22, 'cn-ss', '#bfdbfe', BLUE);
    s += segRow(110, 242, 5, 36, 22, 'cn-sb', '#bfdbfe', BLUE);
    s += '<text x="60" y="248" text-anchor="middle" font-size="22" font-weight="800" fill="' + BLUE + '">49</text>';
    return s + '</svg>';
  })();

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
      s += T(200, st.y + 40, st.vi, st.en, { size: 22, weight: 800, fill: st.bd });
      if (i < stepsData.length - 1) {
        var ay = st.y + 88;
        s += '<path d="M200,' + ay + ' V' + (ay + 24) + ' M193,' + (ay + 16) + ' L200,' + (ay + 24) + ' L207,' + (ay + 16) +
          '" fill="none" stroke="' + MUTED + '" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/>';
      }
    }
    return s + '</svg>';
  })();

  /* Key point badges (viewBox 400x160, size 22) */
  var kpBar = card(segRow(80, 34, 2, 46, 30, 'kp-s', '#dbeafe', BLUE) + segRow(80, 74, 5, 46, 30, 'kp-b', '#ede9fe', PURPLE, 2) +
    T(200, 134, 'Vẽ sơ đồ trước', 'Draw bars first', { size: 22, weight: 800, fill: BLUE }), 160);
  var kpSub = card(T(200, 56, 'Hiệu → trừ số phần', 'Gap → subtract parts', { size: 22, weight: 800, fill: ORANGE }) +
    T(200, 114, 'Hiệu : hiệu số phần', 'Gap ÷ gap parts', { size: 22, weight: 700, fill: RED }), 160);
  var kpOne = card(T(200, 56, 'Tìm 1 phần trước', 'Find 1 part first', { size: 22, weight: 800, fill: PURPLE }) +
    T(200, 114, 'Rồi nhân tìm 2 số', 'Then find both', { size: 22, weight: 700, fill: INK }), 160);
  var kpChk = card(T(200, 56, 'Thử lại hai điều', 'Check both rules', { size: 22, weight: 800, fill: GREEN }) +
    T(200, 114, 'Đúng hiệu, đúng tỉ', 'Right gap & ratio', { size: 22, weight: 700, fill: INK }), 160);

  KL.registerLesson({
    id: 'm5-difference-ratio',
    version: 1,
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
          'Dùng **Sơ đồ đoạn thẳng** dưới đây: bấm **+/−** để đổi số phần của số bé và số lớn, chọn **Hiệu** rồi quan sát phần chênh tô cam.',
          'Use the **Bar Diagram** below: tap **+/−** to adjust parts for the smaller and larger numbers, pick a **Gap**, and watch the orange difference.'
        ),
        widget: 'm5-difference-ratio/bar-ratio',
        tasks: [
          { id: 't-build-2-5', auto: true, text: q('Dựng sơ đồ cho đề giả sử có tỉ số 2 : 5 và hiệu bằng 30 (chỉnh số bé 2 phần, số lớn 5 phần, hiệu 30).', 'Build the diagram for ratio 2 : 5 and gap 30 (set small to 2 parts, large to 5 parts, gap 30).') },
          { id: 't-change-diff', auto: true, text: q('Giữ nguyên tỉ số 2 : 5, bấm đổi hiệu sang 42 để xem giá trị một phần đổi thành mấy.', 'Keep ratio 2 : 5 and switch the gap to 42 to see the new value of one part.') }
        ]
      },

      why: {
        blocks: [
          { type: 'text', text: q('Khi biết hiệu và tỉ số, vẽ sơ đồ giúp thấy ngay phần chênh ứng với mấy phần.', 'Given a gap and ratio, a bar diagram shows immediately how many parts make up the gap.') },

          { type: 'chain', title: q('Đọc tỉ số và vẽ phần chênh', 'Reading a ratio and spotting the gap'), items: [
            { svg: picRatioDef, alt: q('Tỉ số 2 : 5 gồm thanh bé 2 phần, thanh lớn 5 phần bằng nhau.', 'Ratio 2 : 5 shows 2 equal parts for small and 5 for large.'),
              text: q('Tỉ số 2 : 5 cho biết bé 2 phần, lớn 5 phần.', 'Ratio 2 : 5 means small has 2 parts, large has 5.') },
            { svg: picTimesDef, alt: q('Gấp 3 lần vẽ số bé 1 phần, số lớn 3 phần, phần chênh 2 phần.', '3 times as much draws 1 part for small, 3 parts for large.'),
              text: q('“Gấp 3 lần” là tỉ 1 : 3, bé chiếm 1 phần.', '“3 times” is ratio 1 : 3; the small number is 1 part.') },
            { svg: picDiffGap, alt: q('Thanh lớn 5 phần dài hơn thanh bé 2 phần đúng 3 phần tô cam.', 'The 5-part bar sticks out by 3 orange parts past the 2-part bar.'),
              text: q('Phần dài hơn ứng với hiệu: 5 − 2 = 3 phần.', 'The overhanging strip matches the gap: 5 − 2 = 3 parts.') }
          ] },

          { type: 'check', question: { id: 'm5dr-c1', type: 'mcq',
            prompt: q('Giả sử dây dài gấp 5 lần dây ngắn và dài hơn 36 m. Hiệu 36 m ứng với mấy phần?', 'Suppose a long rope is 5 times a short rope and 36 m longer. How many parts match the 36 m gap?'),
            options: [
              { text: q('5 phần, vì dây dài gấp 5 lần nên có đủ 5 phần', '5 parts, because the long rope is 5 times as long'), feedback: q('5 phần là cả chiều dài dây dài. Trừ đi 1 phần của dây ngắn thì phần chênh chỉ còn 4 phần.', '5 parts is the whole long rope. Subtracting the short rope’s 1 part leaves 4 parts for the gap.') },
              { text: q('4 phần, vì dây dài 5 phần còn dây ngắn 1 phần', '4 parts, since the long rope has 5 and short has 1'), correct: true, feedback: q('Đúng rồi. “Gấp 5 lần” là tỉ số 1 : 5, nên hiệu số phần là 5 − 1 = 4 phần.', 'Yes! “5 times” is ratio 1 : 5, so the difference of parts is 5 − 1 = 4 parts.') },
              { text: q('6 phần, vì cộng 5 phần dây dài với 1 phần dây ngắn', '6 parts, from adding 5 long parts and 1 short part'), feedback: q('Cộng 5 + 1 = 6 là tổng số phần, dùng khi biết tổng hai dây chứ không phải hiệu.', 'Adding 5 + 1 = 6 gives total parts, used when you know the sum, not the difference.') }
            ],
            explain: q('Dây ngắn 1 phần, dây dài 5 phần → hiệu 36 m ứng với 5 − 1 = 4 phần bằng nhau.', 'Short rope is 1 part, long rope is 5 parts → the 36 m gap matches 5 − 1 = 4 equal parts.') } },

          { type: 'callout', kind: 'myth', text: q('**“Gấp 4 lần, hơn 24 thì lấy 24 : 4.”** Sai! Số bé là 1 phần, nên hiệu là 4 − 1 = 3 phần, không chia 4.', '**“4 times as much, 24 more: divide 24 ÷ 4.”** No! The smaller number is 1 part, so the gap is 4 − 1 = 3 parts, not 4.') },

          { type: 'chain', title: q('Bốn bước giải hiệu – tỉ (ví dụ hiệu 21, tỉ số 2 : 5)', 'Four steps to solve (example: gap 21, ratio 2 : 5)'), items: [
            { svg: picStep1, alt: q('Sơ đồ 2 phần và 5 phần, hiệu 21 ứng với 3 phần chênh.', '2 parts and 5 parts; gap 21 matches 3 extra parts.'),
              text: q('Tìm hiệu số phần: 5 − 2 = 3 phần ứng với 21.', 'Find the gap in parts: 5 − 2 = 3 parts match 21.') },
            { svg: picStep2, alt: q('3 phần bằng 21 nên mỗi phần ghi 7: 21 : 3 = 7.', '3 parts make 21 so each part holds 7: 21 ÷ 3 = 7.'),
              text: q('Tìm giá trị một phần: 21 : 3 = 7.', 'Find one part: 21 ÷ 3 = 7.') },
            { svg: picStep3, alt: q('Số bé 7 × 2 = 14; số lớn 14 + 21 = 35.', 'Small: 7 × 2 = 14; Large: 14 + 21 = 35.'),
              text: q('Số bé 7 × 2 = 14, số lớn 14 + 21 = 35.', 'Find both: small 7 × 2 = 14, large 14 + 21 = 35.') },
            { svg: picStep4, alt: q('Thử lại: 35 − 14 = 21 và 14 : 35 = 2 : 5.', 'Check: 35 − 14 = 21 and 14 : 35 = 2 : 5.'),
              text: q('Thử lại đủ hai điều: đúng hiệu 21, đúng tỉ 2 : 5.', 'Check both conditions: gap is 21 and ratio is 2 : 5.') }
          ] },

          { type: 'callout', kind: 'myth', text: q('**“Tính xong một phần là xong bài.”** Chưa đâu! Giá trị 1 phần chỉ là bước trung gian; phải nhân số phần tương ứng để ra số bé và số lớn.', '**“Finding one part finishes the problem.”** Not yet! One part is only an intermediate step; multiply by each number’s parts to get both answers.') }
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
            prompt: q('Giả sử tỉ số số sách kệ trên và kệ dưới là 3/5, kệ dưới nhiều hơn kệ trên 32 quyển. Chọn dòng ghi đúng giá trị 1 phần và số sách kệ trên.', 'Suppose the ratio of books on the top to lower shelf is 3/5, and the lower shelf has 32 more books. Pick the right value of 1 part and top-shelf books.'),
            options: [
              { text: q('Mỗi phần 16 quyển; kệ trên có 80 quyển sách', '16 books per part; top shelf holds 80 books'), feedback: q('80 quyển là 5 phần của kệ dưới. Với tỉ số 3/5, kệ trên đứng trước nên ứng với 3 phần (số bé).', '80 books is 5 parts (the lower shelf). In ratio 3/5, the top shelf comes first and has 3 parts.') },
              { text: q('Mỗi phần 16 quyển; kệ trên có 48 quyển sách', '16 books per part; top shelf holds 48 books'), correct: true, feedback: q('Đúng rồi. Hiệu số phần 5 − 3 = 2; mỗi phần 32 : 2 = 16 quyển; kệ trên (3 phần) có 16 × 3 = 48 quyển.', 'Yes! Gap parts 5 − 3 = 2; one part is 32 ÷ 2 = 16 books; top shelf (3 parts) has 16 × 3 = 48 books.') },
              { text: q('Mỗi phần 4 quyển; kệ trên có 12 quyển sách', '4 books per part; top shelf holds 12 books'), feedback: q('Con đã chia 32 cho tổng 8 phần (gộp 3 với 5) rồi. Đề cho hiệu 32 nên phải chia cho hiệu 2 phần.', 'You divided 32 by all 8 parts (adding 3 and 5). Since 32 is the gap, divide by 5 − 3 = 2.') },
              { text: q('Mỗi phần 16 quyển; kệ trên có 16 quyển sách', '16 books per part; top shelf holds 16 books'), feedback: q('16 quyển mới là giá trị của 1 phần, còn kệ trên có tới 3 phần (16 × 3 = 48 quyển).', '16 books is only 1 part, while the top shelf has 3 parts (16 × 3 = 48 books).') }
            ],
            explain: q('Kệ trên 3 phần, kệ dưới 5 phần → hiệu 2 phần = 32 → 1 phần = 16 → kệ trên = 16 × 3 = 48 quyển.', 'Top 3 parts, lower 5 parts → 2 gap parts = 32 → 1 part = 16 → top = 16 × 3 = 48 books.') },

          { id: 'm5dr-p2', type: 'mcq', kind: 'find-error',
            prompt: q('Đề giả sử: tấm vải xanh dài hơn tấm vải trắng 40 m, tỉ số độ dài vải trắng và vải xanh là 3 : 5. Lan lấy 3 + 5 = 8 phần rồi tính 40 : 8 = 5 m cho một phần. Lan sai ở đâu?', 'Assumed problem: blue cloth is 40 m longer than white cloth, ratio white : blue is 3 : 5. Lan adds 3 + 5 = 8 parts and computes 40 ÷ 8 = 5 m per part. Where is Lan wrong?'),
            options: [
              { text: q('Phải chia hiệu 40 cho 5 để tìm độ dài tấm vải xanh', 'Must divide the gap 40 by 5 to find the blue cloth'), feedback: q('Chia cho 5 là chia cho số phần của vải xanh, không phải hiệu số phần 5 − 3 = 2.', 'Dividing by 5 uses the blue cloth’s parts rather than the gap of 5 − 3 = 2 parts.') },
              { text: q('Phải lấy hiệu số phần 5 − 3 = 2, không cộng 3 + 5', 'Must take gap parts 5 − 3 = 2, not add 3 + 5'), correct: true, feedback: q('Chính xác. 40 m là phần hơn kém (hiệu), nên phải chia cho hiệu số phần 5 − 3 = 2 để ra 20 m một phần.', 'Right! 40 m is the difference, so divide by 5 − 3 = 2 parts to get 20 m per part.') },
              { text: q('Lan đúng bước tìm một phần, chỉ sai ở bước nhân tiếp', 'Lan got one part right and only erred in multiplying'), feedback: q('Nếu 1 phần là 5 m thì vải trắng 15 m, vải xanh 25 m, hiệu chỉ 10 m chứ không phải 40 m.', 'If 1 part were 5 m, white is 15 m and blue is 25 m — a gap of only 10 m, not 40 m.') },
              { text: q('Phải đổi tỉ số 3 : 5 thành 5 : 3 trước khi cộng phần', 'Must flip ratio 3 : 5 to 5 : 3 before adding parts'), feedback: q('Đổi thứ tự rồi vẫn cộng thì vẫn ra 8 phần (tổng số phần), không khớp hiệu 40 m.', 'Flipping and still adding still gives 8 total parts, which does not match the 40 m gap.') }
            ],
            explain: q('Hiệu 40 m ứng với 5 − 3 = 2 phần, nên 1 phần = 40 : 2 = 20 m (vải trắng 60 m, vải xanh 100 m).', 'Gap 40 m matches 5 − 3 = 2 parts, so 1 part = 40 ÷ 2 = 20 m (white 60 m, blue 100 m).') },

          { id: 'm5dr-p3', type: 'mcq', kind: 'what-if',
            prompt: q('Giả sử tỉ số số cây tổ A và tổ B luôn là 2 : 5. Ban đầu tổ B trồng hơn tổ A 27 cây. Nếu tháng sau mức chênh tăng gấp đôi lên 54 cây mà tỉ số vẫn 2 : 5 thì số cây hai tổ đổi thế nào?', 'Suppose Team A and Team B keep a 2 : 5 tree ratio. First, Team B has 27 more trees. If next month the gap doubles to 54 trees at the same 2 : 5 ratio, how do both counts change?'),
            options: [
              { text: q('Chỉ tổ B tăng gấp đôi, còn tổ A giữ nguyên số cũ', 'Only Team B doubles while Team A stays the same'), feedback: q('Nếu chỉ tổ B gấp đôi thì tỉ số đổi thành 2 : 10, không còn là 2 : 5 nữa.', 'If only Team B doubled, the ratio would become 2 : 10 instead of 2 : 5.') },
              { text: q('Cả hai tổ chỉ cộng thêm đúng 27 cây so với trước', 'Both teams just add 27 trees to their old counts'), feedback: q('Cộng cùng 27 cây vào cả hai tổ thì hiệu vẫn giữ nguyên là 27 chứ không tăng lên 54.', 'Adding 27 to both keeps the difference at 27 instead of doubling it to 54.') },
              { text: q('Cả hai tổ đều có số cây tăng gấp đôi so với trước', 'Both teams now have twice as many trees as before'), correct: true, feedback: q('Chuẩn rồi. Hiệu số phần vẫn là 3, hiệu tăng gấp đôi (27 → 54) nên 1 phần gấp đôi (9 → 18), kéo cả hai số tăng gấp đôi.', 'Spot on! Gap parts stay 3, so doubling the gap (27 → 54) doubles 1 part (9 → 18), doubling both counts.') },
              { text: q('Giá trị mỗi phần giữ nguyên, chỉ số phần tăng đôi', 'One part stays the same and the ratio parts double'), feedback: q('Tỉ số vẫn là 2 : 5 nên số phần không đổi; chính giá trị của mỗi phần tăng gấp đôi.', 'The ratio is still 2 : 5 so the number of parts stays the same; each part doubles in value.') }
            ],
            explain: q('Giữ nguyên tỉ số 2 : 5 mà tăng hiệu gấp đôi thì giá trị 1 phần và cả hai số đều tăng gấp đôi.', 'Keeping ratio 2 : 5 while doubling the gap doubles one part and therefore doubles both numbers.') },

          { id: 'm5dr-p4', type: 'numeric', kind: 'compute',
            prompt: q('Giả sử hai thùng gạo có tỉ số khối lượng là 3 : 7 và thùng lớn nặng hơn thùng nhỏ 36 kg. Hỏi thùng lớn nặng bao nhiêu ki-lô-gam?', 'Suppose two rice bins have a mass ratio of 3 : 7 and the larger bin is 36 kg heavier. How many kg does the larger bin weigh?'),
            answer: 63, tolerance: 0, unit: q('kg', 'kg'),
            commonErrors: [
              { value: 9, feedback: q('9 kg mới là giá trị của 1 phần (36 : 4). Thùng lớn chiếm 7 phần nên lấy 9 × 7.', '9 kg is only 1 part (36 ÷ 4). The larger bin has 7 parts, so compute 9 × 7.') },
              { value: 27, feedback: q('27 kg là khối lượng thùng nhỏ (9 × 3). Đề hỏi thùng lớn: 27 + 36 = 63 kg.', '27 kg is the smaller bin (9 × 3). The question asks for the larger bin: 27 + 36 = 63 kg.') },
              { value: 99, feedback: q('Con tìm được thùng lớn 63 kg rồi lại cộng thêm hiệu 36 kg lần nữa. Chỉ cộng hiệu vào số bé thôi.', 'You found 63 kg and added 36 kg again. Only add the gap to the smaller number.') },
              { value: 4, feedback: q('4 là hiệu số phần (7 − 3), chưa phải số ki-lô-gam của thùng lớn.', '4 is the difference of parts (7 − 3), not the weight of the larger bin.') }
            ],
            wrongFeedback: q('Hiệu số phần 7 − 3 = 4; tìm 1 phần = 36 : 4 = 9 kg, rồi nhân với 7 phần.', 'Gap parts 7 − 3 = 4; one part = 36 ÷ 4 = 9 kg, then multiply by 7 parts.'),
            explain: q('Hiệu số phần: 7 − 3 = 4; 1 phần: 36 : 4 = 9 kg; thùng lớn: 9 × 7 = 63 kg (thùng nhỏ 27 kg).', 'Gap parts: 7 − 3 = 4; 1 part: 36 ÷ 4 = 9 kg; larger bin: 9 × 7 = 63 kg (smaller 27 kg).') },

          { id: 'm5dr-p5', type: 'mcq', kind: 'connect',
            figure: {
              svg: picConnect,
              alt: q('Hai khung so sánh cùng tỉ số 2 : 5: khung trên hiệu 33 ứng với 3 phần chênh; khung dưới tổng 49 ứng với cả 7 phần.', 'Two panels for ratio 2 : 5: top shows gap 33 over 3 extra parts; bottom shows sum 49 over all 7 parts.')
            },
            prompt: q('Nối bài Gấp lên, giảm đi và Tỉ lệ thức: giả sử hai số có tỉ số 2 : 5. Một đề cho hiệu 33, đề kia cho tổng 49. Khi tìm giá trị 1 phần, hai đề chọn phép chia nào?', 'Linking Scaling and Proportions: suppose two numbers have ratio 2 : 5. One gives gap 33; the other gives sum 49. Which divisions find 1 part?'),
            options: [
              { text: q('Cả hai đề đều lấy số đã cho chia cho 3 phần', 'Both problems divide the given number by 3 parts'), feedback: q('Chỉ đề cho hiệu mới chia cho 5 − 2 = 3 phần; đề cho tổng gồm cả 2 + 5 = 7 phần.', 'Only the difference problem divides by 5 − 2 = 3; the sum covers all 2 + 5 = 7 parts.') },
              { text: q('Đề hiệu lấy 33 : 3; đề tổng lấy 49 : 7', 'Gap uses 33 ÷ 3; sum uses 49 ÷ 7'), correct: true, feedback: q('Đúng rồi. Hiệu ứng với hiệu số phần (5 − 2 = 3 → 33 : 3), còn tổng ứng với tổng số phần (2 + 5 = 7 → 49 : 7).', 'Yes! Gap matches 5 − 2 = 3 parts (33 ÷ 3), while sum matches 2 + 5 = 7 parts (49 ÷ 7).') },
              { text: q('Cả hai đề đều lấy số đã cho chia cho 7 phần', 'Both problems divide the given number by 7 parts'), feedback: q('33 là phần chênh (3 phần), không phải tổng của cả 7 phần (33 cũng không chia hết cho 7).', '33 is the gap (3 parts), not all 7 parts together.') },
              { text: q('Đề hiệu lấy 33 : 5; đề tổng lấy 49 : 2', 'Gap uses 33 ÷ 5; sum uses 49 ÷ 2'), feedback: q('Không chia cho số phần của riêng một số; phải chia cho hiệu số phần (3) hoặc tổng số phần (7).', 'Do not divide by one number’s parts alone; use gap parts (3) or total parts (7).') }
            ],
            explain: q('Biết hiệu thì chia cho hiệu số phần (33 : 3 = 11); biết tổng thì chia cho tổng số phần (49 : 7 = 7).', 'With a gap, divide by gap parts (33 ÷ 3 = 11); with a sum, divide by total parts (49 ÷ 7 = 7).') }
        ]
      },

      apply: {
        intro: q(
          'Vận dụng sơ đồ hiệu – tỉ để quyết định mua đồ, chọn số can đựng nước, kiểm tra tuổi và soát đáp số nhé.',
          'Use difference–ratio bar diagrams to decide what to buy, how many jugs to bring, age eligibility, and answer checks.'
        ),
        questions: [
          { id: 'm5dr-a1', type: 'mcq', kind: 'real-world',
            prompt: q('Giả sử tiền tiết kiệm của anh gấp 4 lần của em và nhiều hơn em 135 000 đồng. Cửa hàng bán bộ cờ 40 000 đồng, hộp màu 50 000 đồng và ba lô 160 000 đồng. Em mua được món nào?', 'Suppose an older brother saved 4 times as much as his younger sibling and 135 000 dong more. Prices: chess set 40 000, paints 50 000, backpack 160 000 dong. What can the younger sibling buy?'),
            options: [
              { text: q('Không mua được món nào, vì em chỉ có 33 750 đ', 'Cannot buy anything, with only 33 750 dong'), feedback: q('33 750 đ là lấy nhầm 135 000 : 4. Gấp 4 lần có hiệu số phần là 4 − 1 = 3 phần, nên em có 45 000 đ.', '33 750 came from dividing 135 000 ÷ 4. Ratio 1 : 4 has 4 − 1 = 3 gap parts, giving 45 000 dong.') },
              { text: q('Không mua được món nào, vì em chỉ có 27 000 đ', 'Cannot buy anything, with only 27 000 dong'), feedback: q('27 000 đ là chia cho tổng số phần 4 + 1 = 5 rồi. Phải chia cho hiệu số phần 4 − 1 = 3.', '27 000 divided by total parts 4 + 1 = 5. Divide by gap parts 4 − 1 = 3 instead.') },
              { text: q('Chỉ mua được bộ cờ (40 000 đ), vì em có 45 000 đ', 'Only the chess set (40 000), having 45 000 dong'), correct: true, feedback: q('Chuẩn rồi. Hiệu 3 phần = 135 000 đ nên em (1 phần) có 45 000 đ: đủ mua bộ cờ 40 000 đ, thiếu 5 000 đ để mua hộp màu.', 'Right! 3 gap parts = 135 000 dong, so the younger sibling has 45 000 dong: enough for the 40 000 chess set only.') },
              { text: q('Mua được cả ba lô (160 000 đ), vì em có 180 000 đ', 'Can buy the backpack (160 000), having 180 000 dong'), feedback: q('180 000 đ là số tiền của anh (4 phần), còn đề hỏi em (1 phần = 45 000 đ) mua được món nào.', '180 000 dong belongs to the older brother (4 parts); the question asks about the younger sibling (45 000 dong).') }
            ],
            explain: q('4 − 1 = 3 phần = 135 000 đ → em có 45 000 đ (anh 180 000 đ) → em chỉ mua được bộ cờ 40 000 đ.', '4 − 1 = 3 parts = 135 000 → younger has 45 000 (older 180 000) → can buy only the 40 000 chess set.') },

          { id: 'm5dr-a2', type: 'numeric', kind: 'real-world',
            prompt: q('Giả sử thùng lớn chứa lượng nước gấp 3 lần thùng nhỏ và nhiều hơn thùng nhỏ 72 lít. Dùng can loại 5 lít để múc hết nước ở thùng nhỏ, cần ít nhất bao nhiêu can?', 'Suppose a large tank holds 3 times as much water as a small tank and 72 litres more. Using 5-litre jugs to empty the small tank, how many jugs are needed at least?'),
            answer: 8, tolerance: 0, unit: q('can', 'jugs'),
            commonErrors: [
              { value: 7, feedback: q('36 : 5 = 7 can dư 1 lít. 1 lít nước còn lại vẫn cần thêm 1 can nữa, nên cần ít nhất 8 can.', '36 ÷ 5 = 7 jugs remainder 1 litre. That last litre still needs one more jug: 8 jugs.') },
              { value: 5, feedback: q('Con đã chia nhầm 72 : 3 = 24 lít. Đúng ra hiệu số phần là 3 − 1 = 2, nên thùng nhỏ có 36 lít.', 'You divided 72 ÷ 3 = 24 L. The gap is 3 − 1 = 2 parts, so the small tank holds 36 litres.') },
              { value: 4, feedback: q('Con đã chia nhầm 72 : 4 = 18 lít (tổng số phần). Phải lấy 72 : 2 = 36 lít rồi chia cho 5.', 'You divided 72 ÷ 4 = 18 L (total parts). Use 72 ÷ 2 = 36 L, then divide by 5.') }
            ],
            wrongFeedback: q('Bước 1: tìm thùng nhỏ = 72 : (3 − 1) = 36 lít. Bước 2: 36 : 5 = 7 dư 1 → cần thêm 1 can.', 'Step 1: small tank = 72 ÷ (3 − 1) = 36 L. Step 2: 36 ÷ 5 = 7 rem 1 → round up to 8 jugs.'),
            explain: q('Thùng nhỏ có 72 : (3 − 1) = 36 lít. Vì 36 : 5 = 7 (dư 1 lít) nên cần làm tròn lên thành 8 can.', 'Small tank holds 72 ÷ 2 = 36 L. Since 36 ÷ 5 = 7 rem 1 L, round up to 8 jugs.') },

          { id: 'm5dr-a3', type: 'mcq', kind: 'real-world',
            prompt: q('Giả sử hiện nay tuổi cô gấp 3 lần tuổi cháu và cô hơn cháu 24 tuổi. Câu lạc bộ khoa học (giả sử) nhận bạn từ 10 tuổi trở lên. Cháu đã đủ tuổi tham gia chưa?', 'Suppose an aunt is 3 times as old as her niece and 24 years older. A science club (assumed) accepts ages 10 and up. Is the niece old enough to join?'),
            options: [
              { text: q('Chưa đủ, vì lấy 24 : 3 thì cháu mới 8 tuổi', 'Not yet, since 24 ÷ 3 makes her only 8'), feedback: q('24 : 3 là chia cho số lần. Hiệu số phần là 3 − 1 = 2, nên cháu 24 : 2 = 12 tuổi (đã đủ).', '24 ÷ 3 divides by the multiplier. The gap is 3 − 1 = 2 parts, so she is 24 ÷ 2 = 12 (old enough).') },
              { text: q('Đủ tuổi, vì cháu hiện 12 tuổi (lớn hơn 10)', 'Old enough, because she is 12 (above 10)'), correct: true, feedback: q('Đúng rồi. Hiệu 3 − 1 = 2 phần = 24 tuổi → cháu (1 phần) là 12 tuổi, cô 36 tuổi. 12 ≥ 10 nên đủ tuổi.', 'Yes! 3 − 1 = 2 parts = 24 years → niece is 12, aunt is 36. Since 12 ≥ 10, she can join.') },
              { text: q('Chưa đủ, vì lấy 24 : 4 thì cháu mới 6 tuổi', 'Not yet, since 24 ÷ 4 makes her only 6'), feedback: q('24 : 4 là chia cho tổng số phần (3 + 1). Biết hiệu 24 tuổi thì phải chia cho 3 − 1 = 2.', '24 ÷ 4 uses total parts (3 + 1). With a 24-year gap, divide by 3 − 1 = 2.') }
            ],
            explain: q('Tuổi cháu = 24 : (3 − 1) = 12 tuổi (tuổi cô 36). Vì 12 ≥ 10 nên cháu đủ tuổi tham gia.', 'Niece’s age = 24 ÷ (3 − 1) = 12 (aunt is 36). Since 12 ≥ 10, she is old enough.') },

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
            back: q('Nhân giá trị 1 phần với số phần của số bé để tìm số bé, rồi cộng thêm hiệu (hoặc nhân số phần số lớn) để tìm số lớn.', 'Multiply one part by the smaller number’s parts, then add the gap (or multiply by the larger’s parts).') },
          { id: 'm5dr-r5', front: q('Muốn chắc chắn đáp số hiệu – tỉ không bị nhầm, con thử lại những gì?', 'How do you verify a difference–ratio answer?'),
            back: q('Thử lại đủ hai điều kiện: lấy số lớn trừ số bé ra đúng hiệu, và chia hai số ra đúng tỉ số đề cho.', 'Check both: large minus small gives the exact gap, and their ratio matches the given ratio.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
