/* m5-sum-ratio — Biết tổng và tỉ số: chia thế nào cho đúng? (Toán 5, CT GDPT 2018: tìm hai số khi biết tổng và tỉ số).
 * CHỜ ĐỐI CHIẾU SGK.
 * Tự biên soạn 100% nội dung, câu hỏi, hình vẽ SVG và mã nguồn (không sao chép hay chuyển thể từ nguồn ngoài). */
(function (root) {
  'use strict';
  var KL = root.KL, T = KL.svg.t, card = KL.svg.card;
  var INK = '#1e293b', MUTED = '#64748b', BLUE = '#1d4ed8', PURPLE = '#6d28d9', GREEN = '#15803d', ORANGE = '#c2410c', RED = '#dc2626';

  function q(vi, en) { return { vi: vi, en: en }; }
  function search(text) { return 'https://www.youtube.com/results?search_query=' + encodeURIComponent(text); }
  function B(size, fill) { return { size: size || 22, weight: 800, fill: fill || INK }; }

  function segRow(x0, y, n, u, h, cls, fill, stroke) {
    var s = '';
    for (var i = 0; i < n; i++) {
      s += '<rect class="' + cls + '" x="' + (x0 + i * u) + '" y="' + y + '" width="' + u + '" height="' + h +
        '" fill="' + fill + '" stroke="' + stroke + '" stroke-width="2.5"/>';
    }
    return s;
  }

  /* ---------- Hook: oranges (4 parts) & tangerines (5 parts), total 45 fruits (does NOT print 9) ---------- */
  var picHook = card(
    /* Orange icon */
    '<g class="obj-orange"><circle cx="34" cy="64" r="14" fill="#fb923c" stroke="' + ORANGE + '" stroke-width="2.5"/>' +
    '<path d="M34,48 Q40,40 46,46" fill="none" stroke="' + GREEN + '" stroke-width="3" stroke-linecap="round"/></g>' +
    segRow(64, 44, 4, 46, 38, 'hk-a', '#ffedd5', ORANGE) +
    /* Tangerine icon */
    '<g class="obj-tang"><circle cx="34" cy="128" r="12" fill="#facc15" stroke="#ca8a04" stroke-width="2.5"/>' +
    '<path d="M34,114 Q40,108 45,113" fill="none" stroke="' + GREEN + '" stroke-width="3" stroke-linecap="round"/></g>' +
    segRow(64, 108, 5, 46, 38, 'hk-b', '#fef9c3', '#ca8a04') +
    /* Curly total bracket on right */
    '<path d="M302,44 H314 V146 H302" fill="none" stroke="' + BLUE + '" stroke-width="3"/>' +
    T(354, 88, '45 quả', '45 fruits', B(22, BLUE)) +
    T(200, 186, 'Cam 4 phần · Quýt 5 phần', 'Orange 4 · Tang. 5', B(22, INK)),
    242
  );

  /* ---------- Chain 1: worked example sum = 40, ratio 3 : 5 -> 8 parts, 1 part = 5, 15 & 25 ---------- */
  var picSumParts = card(
    T(48, 62, 'Bên 1', 'Side 1', B(20, BLUE)) +
    segRow(102, 40, 3, 48, 38, 'c1-a', '#dbeafe', BLUE) +
    T(48, 122, 'Bên 2', 'Side 2', B(20, PURPLE)) +
    segRow(102, 100, 5, 48, 38, 'c1-b', '#ede9fe', PURPLE) +
    T(200, 178, 'Tổng: 3 + 5 = 8 phần', 'Total: 3 + 5 = 8 parts', B(22, INK)),
    232
  );

  var picOnePart = card(
    segRow(24, 44, 8, 44, 44, 'c2-p', '#dcfce7', GREEN) +
    [0, 1, 2, 3, 4, 5, 6, 7].map(function (i) {
      return '<text x="' + (46 + i * 44) + '" y="74" text-anchor="middle" font-size="22" font-weight="800" fill="' + GREEN + '">5</text>';
    }).join('') +
    T(200, 134, '40 : 8 = 5 (một phần)', '40 ÷ 8 = 5 (one part)', B(22, GREEN)),
    190
  );

  var picFindCheck = card(
    '<rect x="24" y="20" width="352" height="68" rx="12" fill="#eff6ff" stroke="' + BLUE + '" stroke-width="2.5"/>' +
    T(200, 61, '5 × 3 = 15  ·  5 × 5 = 25', '5 × 3 = 15  ·  5 × 5 = 25', B(22, BLUE)) +
    '<rect x="24" y="102" width="352" height="68" rx="12" fill="#f0fdf4" stroke="' + GREEN + '" stroke-width="2.5"/>' +
    T(200, 143, '15 + 25 = 40  ·  15 : 25 = 3 : 5', '15 + 25 = 40  ·  15 : 25 = 3 : 5', B(20, GREEN)),
    188
  );

  /* ---------- Check 1 figure: Problem A (sum 66 m, ratio 4 : 7) vs Problem B (gap 18 m, ratio 4 : 7) ---------- */
  var picSumVsDiff = card(
    '<rect x="14" y="16" width="372" height="106" rx="12" fill="#eff6ff" stroke="' + BLUE + '" stroke-width="2.5"/>' +
    T(200, 46, 'Đề A: Tổng 66 m · Tỉ số 4 : 7', 'Task A: Sum 66 m · Ratio 4 : 7', B(20, BLUE)) +
    segRow(66, 84, 4, 34, 16, 'sd-a1', '#bfdbfe', BLUE) +
    segRow(66, 104, 7, 34, 14, 'sd-a2', '#93c5fd', BLUE) +

    '<rect x="14" y="136" width="372" height="106" rx="12" fill="#fff7ed" stroke="' + ORANGE + '" stroke-width="2.5"/>' +
    T(200, 166, 'Đề B: Hơn 18 m · Tỉ số 4 : 7', 'Task B: Gap 18 m · Ratio 4 : 7', B(20, ORANGE)) +
    segRow(66, 204, 4, 34, 16, 'sd-b1', '#fed7aa', ORANGE) +
    segRow(66, 224, 7, 34, 14, 'sd-b2', '#fdba74', ORANGE),
    258
  );

  /* ---------- Chain 2: 1/5 bar model + two-check shield ---------- */
  var picFracBar = card(
    T(50, 56, 'Bé', 'Small', B(22, BLUE)) +
    segRow(96, 36, 1, 52, 38, 'fb-a', '#dbeafe', BLUE) +
    T(50, 114, 'Lớn', 'Large', B(22, PURPLE)) +
    segRow(96, 94, 5, 52, 38, 'fb-b', '#ede9fe', PURPLE) +
    T(200, 172, '1/5 → tổng 1 + 5 = 6 phần', '1/5 → total 1 + 5 = 6 parts', B(22, INK)),
    226
  );

  var picCheckTwo = card(
    '<circle cx="94" cy="70" r="34" fill="#dcfce7" stroke="' + GREEN + '" stroke-width="3"/>' +
    '<path d="M78,70 L90,82 L112,56" fill="none" stroke="' + GREEN + '" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>' +
    T(94, 134, 'Đúng tổng', 'Right sum', B(22, GREEN)) +
    '<circle cx="306" cy="70" r="34" fill="#dbeafe" stroke="' + BLUE + '" stroke-width="3"/>' +
    '<path d="M290,70 L302,82 L324,56" fill="none" stroke="' + BLUE + '" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>' +
    T(306, 134, 'Đúng tỉ số', 'Right ratio', B(22, BLUE)),
    190
  );

  /* ---------- Summary 4-panel map & 4 illustrated keyPoints ---------- */
  var figMap = card(
    '<rect x="14" y="14" width="180" height="156" rx="12" fill="#eff6ff" stroke="' + BLUE + '" stroke-width="2.5"/>' +
    segRow(36, 36, 2, 34, 24, 'fm-a', '#bfdbfe', BLUE) +
    segRow(36, 66, 3, 34, 24, 'fm-b', '#93c5fd', BLUE) +
    T(104, 122, '1. Vẽ sơ đồ', '1. Draw bars', B(20, BLUE)) +

    '<rect x="206" y="14" width="180" height="156" rx="12" fill="#fff7ed" stroke="' + ORANGE + '" stroke-width="2.5"/>' +
    '<circle cx="296" cy="60" r="28" fill="#fed7aa" stroke="' + ORANGE + '" stroke-width="2.5"/>' +
    '<text x="296" y="69" text-anchor="middle" font-size="28" font-weight="800" fill="' + ORANGE + '">+</text>' +
    T(296, 122, '2. Cộng phần', '2. Add parts', B(20, ORANGE)) +

    '<rect x="14" y="184" width="180" height="156" rx="12" fill="#f5f3ff" stroke="' + PURPLE + '" stroke-width="2.5"/>' +
    '<circle cx="104" cy="228" r="26" fill="#ede9fe" stroke="' + PURPLE + '" stroke-width="2.5"/>' +
    '<text x="104" y="237" text-anchor="middle" font-size="28" font-weight="800" fill="' + PURPLE + '">1</text>' +
    T(104, 290, '3. Tìm 1 phần', '3. Find 1 part', B(20, PURPLE)) +

    '<rect x="206" y="184" width="180" height="156" rx="12" fill="#f0fdf4" stroke="' + GREEN + '" stroke-width="2.5"/>' +
    '<circle cx="296" cy="228" r="26" fill="#dcfce7" stroke="' + GREEN + '" stroke-width="2.5"/>' +
    '<path d="M284,228 L293,237 L310,218" fill="none" stroke="' + GREEN + '" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>' +
    T(296, 290, '4. Thử lại 2 điều', '4. Check both', B(20, GREEN)),
    356
  );

  var kpRatio = card(segRow(96, 28, 2, 52, 28, 'kr-a', '#dbeafe', BLUE) + segRow(96, 62, 3, 52, 28, 'kr-b', '#ede9fe', PURPLE) +
    T(200, 124, 'Các phần bằng nhau', 'Equal parts', B(22, BLUE)), 180);
  var kpAdd = card(segRow(70, 38, 2, 52, 34, 'ka-a', '#fed7aa', ORANGE) + segRow(174, 38, 3, 52, 34, 'ka-b', '#fde68a', ORANGE) +
    T(200, 118, 'Tổng → cộng số phần', 'Sum → add parts', B(22, ORANGE)), 174);
  var kpMul = card(
    segRow(72, 30, 1, 48, 36, 'km-a', '#ede9fe', PURPLE) +
    '<path d="M134,48 H164 M154,38 L166,48 L154,58" fill="none" stroke="' + INK + '" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>' +
    segRow(180, 30, 3, 48, 36, 'km-b', '#ede9fe', PURPLE) +
    T(200, 114, '1 phần → nhiều phần', '1 part → many parts', B(22, PURPLE)), 170);
  var kpVerify = card(
    '<circle cx="150" cy="52" r="22" fill="#dcfce7" stroke="' + GREEN + '" stroke-width="2.5"/>' +
    '<path d="M140,52 L147,59 L160,44" fill="none" stroke="' + GREEN + '" stroke-width="4" stroke-linecap="round"/>' +
    '<circle cx="250" cy="52" r="22" fill="#dbeafe" stroke="' + BLUE + '" stroke-width="2.5"/>' +
    '<path d="M240,52 L247,59 L260,44" fill="none" stroke="' + BLUE + '" stroke-width="4" stroke-linecap="round"/>' +
    T(200, 114, 'Khớp tổng và tỉ số', 'Match sum & ratio', B(22, GREEN)), 170);

  /* ---------- Practice 4 figure: two target badges (data NOT repeated in prompt) ---------- */
  var picPairCheck = card(
    '<rect x="24" y="24" width="166" height="120" rx="14" fill="#eff6ff" stroke="' + BLUE + '" stroke-width="3"/>' +
    T(107, 62, 'Tổng = 50', 'Sum = 50', B(22, BLUE)) +
    '<rect x="210" y="24" width="166" height="120" rx="14" fill="#f5f3ff" stroke="' + PURPLE + '" stroke-width="3"/>' +
    T(293, 62, 'Tỉ số = 2 : 3', 'Ratio = 2 : 3', B(22, PURPLE)),
    168
  );

  /* ---------- Apply 1 figure: rectangular flower garden (perimeter 60 m, ratio 2 : 3) ---------- */
  var picGarden = card(
    /* Flower bed rectangle (ratio 3:2 -> 210 x 140) */
    '<rect x="95" y="24" width="210" height="118" rx="8" fill="#dcfce7" stroke="' + GREEN + '" stroke-width="4"/>' +
    /* Little flowers inside */
    '<circle cx="140" cy="64" r="8" fill="#facc15"/><circle cx="200" cy="96" r="8" fill="#fb923c"/><circle cx="258" cy="62" r="8" fill="#f472b6"/>' +
    /* Side labels */
    T(200, 166, 'Chiều dài: 3 phần', 'Length: 3 parts', B(20, GREEN)) +
    T(44, 72, 'Rộng', 'Width', B(20, BLUE)) +
    T(44, 120, '2 phần', '2 parts', B(20, BLUE)) +
    '<rect x="116" y="216" width="168" height="58" rx="10" fill="#fef3c7" stroke="' + ORANGE + '" stroke-width="2.5"/>' +
    T(200, 240, 'Chu vi: 60 m', 'Perimeter: 60 m', B(20, ORANGE)),
    290
  );

  /* ---------- Apply 2 figure: potting soil & coir bags (total 85 kg, ratio 3 : 2) ---------- */
  var picSoil = card(
    /* Soil bag (3 parts) */
    '<g class="obj-soil-bag">' +
      '<rect x="34" y="34" width="110" height="96" rx="14" fill="#d6c0a1" stroke="#78350f" stroke-width="3"/>' +
      '<path d="M56,34 L48,18 L128,18 L120,34 Z" fill="#b45309"/>' +
      T(89, 74, 'Đất', 'Soil', B(22, '#431407')) +
    '</g>' +
    T(89, 158, '3 phần', '3 parts', B(20, '#78350f')) +
    /* Coir bag (2 parts) */
    '<g class="obj-coir-bag">' +
      '<rect x="166" y="48" width="96" height="82" rx="14" fill="#fde68a" stroke="' + ORANGE + '" stroke-width="3"/>' +
      '<path d="M184,48 L178,34 L250,34 L244,48 Z" fill="' + ORANGE + '"/>' +
      T(214, 82, 'Xơ dừa', 'Coir', B(20, ORANGE)) +
    '</g>' +
    T(214, 158, '2 phần', '2 parts', B(20, ORANGE)) +
    /* Total pot */
    '<g class="obj-pot">' +
      '<path d="M294,64 L374,64 L362,130 L306,130 Z" fill="#fdba74" stroke="' + ORANGE + '" stroke-width="3"/>' +
      '<rect x="288" y="54" width="92" height="14" rx="4" fill="#ea580c"/>' +
    '</g>' +
    T(334, 158, 'Tổng 85 kg', 'Total 85 kg', B(20, BLUE)),
    210
  );

  KL.registerLesson({
    id: 'm5-sum-ratio',
    version: 1,
    minutes: 25,
    summary: q(
      'Biết tổng và tỉ số của hai số, làm sao chia đúng từng phần? Con sẽ dựng sơ đồ, rải hạt giống và kiểm tra cả hai điều kiện.',
      'Given the sum and ratio of two numbers, how do you split them fairly? Build bar models, deal seeds and check both conditions.'
    ),

    terms: [
      { vi: 'tổng số phần bằng nhau', en: 'total equal parts', note: q('cộng số phần của cả hai số trên sơ đồ đoạn thẳng', 'the sum of both numbers’ equal parts on the bar diagram') },
      { vi: 'giá trị một phần', en: 'value of one part', note: q('lấy tổng hai số chia cho tổng số phần bằng nhau', 'the total divided by the total number of equal parts') },
      { vi: 'nửa chu vi', en: 'half-perimeter', note: q('tổng của một chiều dài và một chiều rộng hình chữ nhật, bằng chu vi chia 2', 'the sum of one length and one width of a rectangle, equal to perimeter ÷ 2') }
    ],

    videos: [
      { kind: 'search', lang: 'vi', source: 'YouTube',
        title: q('Toán lớp 5: Tìm hai số khi biết tổng và tỉ số', 'Grade 5 Maths: Finding two numbers from sum and ratio'),
        url: search('toan lop 5 tim hai so khi biet tong va ti so') },
      { kind: 'search', lang: 'en', source: 'YouTube',
        title: q('Sơ đồ thanh giải toán tổng và tỉ số (tiếng Anh)', 'Bar models for sum and ratio problems (English)'),
        url: search('bar model ratio total word problems grade 5') }
    ],

    steps: {
      hook: {
        scenario: q(
          'Giả sử hai rổ cam và quýt có tổng cộng **45 quả**, số phần của mỗi rổ vẽ như sơ đồ đoạn thẳng trên hình.',
          'Suppose a basket of oranges and a basket of tangerines hold **45 fruits** in total, shown on the bar diagram.'
        ),
        figure: {
          svg: picHook,
          alt: q('Sơ đồ đoạn thẳng: cam 4 phần bằng nhau, quýt 5 phần bằng nhau, móc ngoặc ghi tổng 45 quả.', 'Bar diagram: oranges have 4 equal parts, tangerines have 5 equal parts, bracket labelled 45 fruits.')
        },
        prompt: q('Nhìn sơ đồ, tổng **45 quả** ứng với tất cả bao nhiêu phần bằng nhau?', 'Looking at the bars, how many equal parts make up the **45 fruits**?'),
        options: [
          { text: q('5 phần bằng nhau', '5 equal parts') },
          { text: q('9 phần bằng nhau', '9 equal parts') },
          { text: q('1 phần bằng nhau', '1 equal part') }
        ],
        answer: 1,
        reveal: q(
          'Tổng ứng với **9 phần bằng nhau**. Vì đề cho tổng hai rổ nên ta cộng số phần: 4 + 5 = 9 phần.',
          'The total matches **9 equal parts**. Because we know the sum of both baskets, we add the parts: 4 + 5 = 9 parts.'
        )
      },

      explore: {
        intro: q(
          'Dùng **Sơ đồ chia hạt giống**: tự thêm bớt số phần cho hai luống, bấm **Rải một lượt**, rồi nhập đáp số và kiểm tra.',
          'Use the **Seed Bar Model**: set the parts for both beds, press **Deal 1 round**, then enter both answers and check.'
        ),
        widget: 'm5-sum-ratio/bars',
        tasks: [
          { id: 't-ratio-ab', auto: true, text: q('Ở mục 1, dựng sơ đồ và tìm đúng số hạt hai luống cho tỉ số 2 : 3.', 'In tab 1, build the bars and solve the 2 : 3 seed problem.') },
          { id: 't-ratio-frac', auto: true, text: q('Ở mục 2, giải đúng đề Luống A bằng 1/3 Luống B.', 'In tab 2, solve the problem where Bed A is 1/3 of Bed B.') },
          { id: 't-predict', auto: true, text: q('Ở mục 3, đoán tỉ số đổi ra sao khi thêm cùng 2 hạt vào mỗi luống.', 'In tab 3, predict what happens to the ratio when adding 2 seeds to each bed.') }
        ]
      },

      why: {
        blocks: [
          { type: 'text', text: q('Khi biết **tổng** và **tỉ số**, sơ đồ đoạn thẳng giúp ta gộp đúng tất cả số phần.', 'Given a **sum** and **ratio**, a bar diagram shows how all equal parts add up.') },

          { type: 'chain', title: q('Ba bước giải tổng – tỉ (ví dụ tổng 40, tỉ số 3 : 5)', 'Three steps (example: sum 40, ratio 3 : 5)'), items: [
            { svg: picSumParts,
              alt: q('Thanh bên 1 có 3 phần, bên 2 có 5 phần, cộng lại thành 8 phần bằng nhau.', 'Side 1 has 3 parts and Side 2 has 5 parts, totalling 8 equal parts.'),
              text: q('Biết tổng thì cộng số phần: 3 + 5 = 8 phần.', 'Given the sum, add the parts: 3 + 5 = 8 parts.') },
            { svg: picOnePart,
              alt: q('8 ô bằng nhau ghi số 5, bên dưới ghi 40 chia 8 bằng 5.', '8 equal boxes each holding 5, with 40 ÷ 8 = 5 below.'),
              text: q('Tìm một phần: lấy tổng chia tổng số phần.', 'Find one part: divide the sum by total parts.') },
            { svg: picFindCheck,
              alt: q('Tính hai số 15 và 25, rồi thử lại 15 cộng 25 bằng 40 và tỉ số 3 : 5.', 'Find 15 and 25, then check 15 + 25 = 40 and ratio 3 : 5.'),
              text: q('Nhân tìm từng bên, rồi thử lại tổng và tỉ số.', 'Multiply for each side, then check sum and ratio.') }
          ] },

          { type: 'check', question: {
            id: 'm5sr-c1', type: 'mcq',
            figure: {
              svg: picSumVsDiff,
              alt: q('Hai khung so sánh: Đề A cho tổng 66 m và tỉ số 4 : 7; Đề B cho hơn 18 m và tỉ số 4 : 7.', 'Two cards: Task A gives sum 66 m with ratio 4 : 7; Task B gives gap 18 m with ratio 4 : 7.')
            },
            prompt: q('Hai đề đều nói về hai cuộn dây. Ở **Đề A**, muốn tìm một phần thì chia 66 cho mấy?', 'Both tasks are about two rolls of string. In **Task A**, what do we divide 66 by to find one part?'),
            options: [
              { text: q('Chia cho 3 phần', 'Divide by 3 parts'),
                feedback: q('3 là 7 − 4, số phần hơn kém. 66 m ở Đề A là phần hơn kém hay là cả hai cuộn?', '3 is 7 − 4, the extra parts. Is the 66 m in Task A the extra, or both rolls?') },
              { text: q('Chia cho 7 phần', 'Divide by 7 parts'),
                feedback: q('7 phần là của cuộn dài. Còn cuộn ngắn thì sao?', '7 parts are the longer roll. What about the shorter one?') },
              { text: q('Chia cho 11 phần', 'Divide by 11 parts'), correct: true,
                feedback: q('Đúng rồi. Đề A cho tổng hai cuộn nên cộng số phần: 4 + 7 = 11 phần.', 'Right. Task A gives the sum of both rolls, so add the parts: 4 + 7 = 11 parts.') }
            ],
            explain: q('Đề A cho tổng 66 m nên tổng số phần là 4 + 7 = 11 phần. Chỉ Đề B (cho hiệu) mới trừ 7 − 4 = 3 phần.', 'Task A gives the sum 66 m, so total parts = 4 + 7 = 11. Only Task B (a gap) subtracts 7 − 4 = 3 parts.')
          } },

          { type: 'callout', kind: 'myth', text: q(
            '**“Số bé bằng 1/4 số lớn thì tổng có 4 phần.”** Không phải. Số bé 1 phần, số lớn 4 phần, nên tổng có 1 + 4 = 5 phần.',
            '**“If the small number is 1/4 of the large, the sum has 4 parts.”** Not so. Small is 1 part and large is 4 parts, making 1 + 4 = 5 parts.'
          ) },

          { type: 'chain', title: q('Số bé bằng một phần mấy số lớn, và bước thử lại', 'When one number is a fraction of the other, and how to check'), items: [
            { svg: picFracBar,
              alt: q('Thanh bé 1 phần và thanh lớn 5 phần, tổng cộng 1 cộng 5 bằng 6 phần.', 'Small bar has 1 part, large bar has 5 parts, total 1 + 5 = 6 parts.'),
              text: q('“Bằng 1/5” nghĩa là 1 phần và 5 phần, tổng 6 phần.', '“1/5 of” means 1 part and 5 parts, total 6 parts.') },
            { svg: picCheckTwo,
              alt: q('Hai dấu tích kiểm tra: một ô ghi Đúng tổng, một ô ghi Đúng tỉ số.', 'Two checkmarks: one for Right sum and one for Right ratio.'),
              text: q('Đáp số đúng phải khớp cả tổng lẫn tỉ số.', 'A right answer must match both sum and ratio.') }
          ] },

          { type: 'check', question: {
            id: 'm5sr-c2', type: 'mcq',
            prompt: q('Hai hộp có tổng **39** nhãn vở (giả sử), hộp nhỏ bằng **1/2** hộp lớn. Hộp nhỏ có mấy nhãn?', 'Two boxes hold **39** labels in total (assumed); the small box is **1/2** of the large box. How many labels in the small box?'),
            options: [
              { text: q('13 nhãn vở', '13 labels'), correct: true,
                feedback: q('Đúng rồi. Hộp nhỏ 1 phần, hộp lớn 2 phần, tổng 3 phần. Hộp nhỏ có 39 : 3 = 13 nhãn.', 'Right. Small is 1 part, large is 2 parts, total 3 parts. Small box has 39 ÷ 3 = 13 labels.') },
              { text: q('19 nhãn vở', '19 labels'),
                feedback: q('19 gần bằng một nửa của 39. Nhưng 1/2 ở đây là một nửa của cái gì?', '19 is about half of 39. But the 1/2 here is half of what?') },
              { text: q('26 nhãn vở', '26 labels'),
                feedback: q('26 nhãn vở là số nhãn của hộp nào? Con đọc lại xem đề hỏi hộp lớn hay hộp nhỏ.', 'Which box has 26 stickers? Re-read the question to see which box it asks for.') }
            ],
            explain: q('Hộp nhỏ 1 phần, hộp lớn 2 phần → tổng 1 + 2 = 3 phần → hộp nhỏ có 39 : 3 = 13 nhãn vở.', 'Small is 1 part, large is 2 parts → 1 + 2 = 3 parts → small box has 39 ÷ 3 = 13 labels.')
          } },

          { type: 'callout', kind: 'tip', text: q(
            'Luôn xem đề cho **tổng** hay **hiệu**: biết tổng thì **cộng** số phần, biết hiệu thì **trừ** số phần, rồi thử lại cả hai điều.',
            'Check if the problem gives a **sum** or **gap**: add parts for a sum, subtract for a gap, then verify both conditions.'
          ) }
        ]
      },

      summary: {
        figure: {
          svg: figMap,
          alt: q('Sơ đồ 4 bước: 1 vẽ sơ đồ đoạn thẳng, 2 cộng tổng số phần, 3 tìm một phần rồi nhân, 4 thử lại cả tổng và tỉ số.', 'Four-step map: 1 draw bars, 2 add parts, 3 find 1 part and multiply, 4 check both sum and ratio.'),
          caption: q('Bốn bước giải bài toán tổng và tỉ số.', 'Four steps for sum-and-ratio problems.')
        },
        keyPoints: [
          { svg: kpRatio, alt: q('Hai thanh 2 phần và 3 phần bằng nhau.', 'Bars of 2 and 3 equal parts.'), text: q('Tỉ số cho biết số phần bằng nhau.', 'A ratio shows equal parts.') },
          { svg: kpAdd, alt: q('Gộp 2 phần và 3 phần thành tổng.', 'Combining 2 parts and 3 parts.'), text: q('Biết tổng thì cộng hết số phần.', 'Given a sum, add the parts.') },
          { svg: kpMul, alt: q('Một ô, mũi tên, rồi ba ô như thế.', 'One block, an arrow, then three of the same blocks.'), text: q('Tìm một phần rồi nhân từng bên.', 'Find one part, then multiply.') },
          { svg: kpVerify, alt: q('Hai dấu tích kiểm tra tổng và tỉ số.', 'Two checkmarks for sum and ratio.'), text: q('Thử lại đủ cả tổng và tỉ số.', 'Check both sum and ratio.') }
        ],
        links: [
          { lesson: 'm5-difference-ratio', note: q('Bài Hiệu và tỉ số trừ số phần; bài này cộng số phần vì biết tổng.', 'Difference and ratio subtracts parts; this lesson adds parts because the sum is given.') },
          { lesson: 'm4-sum-difference', note: q('Lớp 4 con đã giải bài biết tổng và hiệu; nay con thay hiệu bằng tỉ số.', 'In grade 4 you solved sum-and-difference problems; now ratio replaces the difference.') }
        ]
      },

      practice: {
        questions: [
          {
            id: 'm5sr-p1', type: 'mcq', kind: 'find-error',
            prompt: q('Tổng hai số là **56**, tỉ số **3 : 4**. Minh giải: (1) 3 + 4 = 7; (2) 56 : 7 = 8; (3) Số bé là 8. Minh sai ở đâu?', 'Two numbers have sum **56** and ratio **3 : 4**. Minh writes: (1) 3 + 4 = 7; (2) 56 ÷ 7 = 8; (3) Small number = 8. What is wrong?'),
            options: [
              { text: q('Bước 1 phải trừ số phần', 'Step 1 must subtract parts'),
                feedback: q('Đề cho tổng 56 nên tổng ấy gồm mấy phần?', 'The sum is 56. How many parts are in that sum?') },
              { text: q('Bước 3 quên nhân với 3 phần', 'Step 3 forgot to multiply by 3'), correct: true,
                feedback: q('Đúng rồi. 8 mới là giá trị 1 phần; số bé có 3 phần nên phải lấy 8 × 3 = 24.', 'Right. 8 is just 1 part; the small number has 3 parts, so 8 × 3 = 24.') },
              { text: q('Bước 2 phải chia 56 cho 4', 'Step 2 must divide 56 by 4'),
                feedback: q('4 phần là của số lớn. 56 có phải chỉ là số lớn không?', '4 parts are the larger number. Is 56 only the larger number?') }
            ],
            explain: q('56 : 7 = 8 mới là 1 phần. Số bé có 3 phần là 8 × 3 = 24, số lớn có 4 phần là 8 × 4 = 32.', '56 ÷ 7 = 8 is only 1 part. The small number is 8 × 3 = 24 and the large number is 8 × 4 = 32.')
          },

          {
            id: 'm5sr-p2', type: 'mcq', kind: 'what-if',
            prompt: q('Hai rổ táo có tỉ số **2 : 3** (giả sử). Nếu tổng số táo gấp đôi mà tỉ số giữ nguyên, mỗi rổ thế nào?', 'Two apple baskets have ratio **2 : 3** (assumed). If the total apples double while the ratio stays 2 : 3, what happens to each basket?'),
            options: [
              { text: q('Chỉ rổ nhiều táo tăng gấp đôi', 'Only the fuller basket doubles'),
                feedback: q('Thử với 2 và 3 quả. Rổ 3 quả gấp đôi, rổ kia giữ nguyên thì tỉ số là bao nhiêu?', 'Try 2 and 3 apples. If the 3 doubles and the 2 stays, what is the ratio?') },
              { text: q('Mỗi rổ thêm số táo bằng nhau', 'Each basket gains the same number'),
                feedback: q('Thử với 2 và 3 quả, tổng 5. Tổng mới là 10. Thêm hai rổ bằng nhau thì tỉ số còn 2 : 3 không?', 'Try 2 and 3 apples, 5 in all. The new total is 10. If both baskets gain the same, is the ratio still 2 : 3?') },
              { text: q('Cả hai rổ đều tăng gấp đôi', 'Both baskets double in number'), correct: true,
                feedback: q('Đúng rồi. Tổng số phần vẫn là 5, tổng gấp đôi thì mỗi phần gấp đôi, nên cả hai rổ cùng gấp đôi.', 'Right. Total parts stay 5, so doubling the sum doubles each part and doubles both baskets.') }
            ],
            explain: q('Khi tổng số phần giữ nguyên mà tổng tăng gấp đôi, giá trị 1 phần gấp đôi nên cả hai rổ đều gấp đôi.', 'With the same total parts, doubling the sum doubles one part, so both baskets double.')
          },

          { id: 'm5sr-p3', type: 'mcq', kind: 'connect',
            prompt: q('Nối với bài Biết hơn kém và tỉ số: hai số có hiệu là 12, tỉ số 2 : 5. Tổng hai số là bao nhiêu?', 'Connecting to Knowing the gap and the ratio: two numbers have a difference of 12 and a ratio of 2 : 5. What is their sum?'),
            options: [
              { text: q('28', '28'), correct: true, feedback: q('Đúng rồi. Hiệu 3 phần là 12 nên một phần là 4. Tổng 7 phần là 28.', 'Right. The difference is 3 parts = 12, so one part is 4. The sum is 7 parts = 28.') },
              { text: q('20', '20'), feedback: q('20 là 5 phần. Tổng gồm cả hai số thì có mấy phần?', '20 is 5 parts. How many parts are there with both numbers?') },
              { text: q('84', '84'), feedback: q('84 là 12 × 7. Số 12 là một phần hay là mấy phần?', '84 is 12 × 7. Is 12 one part, or more than one?') }
            ],
            explain: q('Biết hiệu: 5 − 2 = 3 phần, một phần là 12 : 3 = 4. Tổng có 2 + 5 = 7 phần: 4 × 7 = 28.', 'From the difference: 5 − 2 = 3 parts, so one part is 12 ÷ 3 = 4. The sum has 2 + 5 = 7 parts: 4 × 7 = 28.') },

          {
            id: 'm5sr-p4', type: 'mcq', kind: 'explain',
            figure: {
              svg: picPairCheck,
              alt: q('Hai thẻ điều kiện: Tổng bằng 50 và Tỉ số bằng 2 : 3.', 'Two target cards: Sum = 50 and Ratio = 2 : 3.')
            },
            prompt: q('Cặp số nào thoả mãn **đồng thời** cả hai điều kiện trên hình?', 'Which pair of numbers satisfies **both** conditions in the picture?'),
            options: [
              { text: q('10 và 40', '10 and 40'),
                feedback: q('10 + 40 đúng bằng 50, nhưng con rút gọn tỉ số 10 : 40 xem có khớp 2 : 3 không.', '10 + 40 equals 50, but simplify 10 : 40 to see if it matches 2 : 3.') },
              { text: q('20 và 30', '20 and 30'), correct: true,
                feedback: q('Đúng rồi. 20 + 30 = 50 và rút gọn 20 : 30 = 2 : 3, khớp cả hai điều kiện.', 'Right. 20 + 30 = 50 and 20 : 30 simplifies to 2 : 3, matching both.') },
              { text: q('16 và 24', '16 and 24'),
                feedback: q('16 : 24 đúng bằng 2 : 3, nhưng con cộng 16 + 24 xem có đúng tổng trên hình không.', '16 : 24 equals 2 : 3, but add 16 + 24 to check if it matches the sum.') }
            ],
            explain: q('Thử lại cả hai điều: 20 + 30 = 50 và 20 : 30 = 2 : 3. Hai cặp kia đều thiếu một điều kiện.', 'Check both: 20 + 30 = 50 and 20 : 30 = 2 : 3. Each other pair fails one condition.')
          }
        ]
      },

      apply: {
        intro: q(
          'Biết tổng và tỉ số, con tính được cạnh mảnh vườn và lượng đất cần trộn.', 'With a sum and a ratio you can find the sides of a garden or how much soil to mix.'
        ),
        questions: [
          {
            id: 'm5sr-a1', type: 'mcq', kind: 'real-world',
            figure: {
              svg: picGarden,
              alt: q('Mảnh vườn hình chữ nhật có chiều dài 3 phần, chiều rộng 2 phần và tấm biển ghi Chu vi 60 m.', 'Rectangular flower bed with length 3 parts, width 2 parts, and a sign reading Perimeter 60 m.')
            },
            prompt: q('Mảnh vườn hình chữ nhật có chu vi và tỉ số hai cạnh như hình (giả sử). Chiều rộng dài mấy mét?', 'The rectangular flower bed has the perimeter and side ratio shown (assumed). How many metres is its width?'),
            options: [
              { text: q('24 m', '24 m'),
                feedback: q('Đi hết một vòng quanh vườn thì qua mấy chiều dài, mấy chiều rộng?', 'Walk once around the garden. How many lengths and how many widths do you pass?') },
              { text: q('18 m', '18 m'),
                feedback: q('Con xem lại 18 m ứng với mấy phần. Trên hình, chiều rộng có mấy phần?', 'How many parts is 18 m? How many parts does the width have in the picture?') },
              { text: q('12 m', '12 m'), correct: true,
                feedback: q('Đúng rồi. Nửa chu vi là 60 : 2 = 30 m. Tổng 5 phần → 1 phần = 6 m → chiều rộng 6 × 2 = 12 m.', 'Right. Half-perimeter is 60 ÷ 2 = 30 m. 5 parts → 1 part = 6 m → width 6 × 2 = 12 m.') }
            ],
            explain: q('Nửa chu vi = 60 : 2 = 30 m (tổng dài và rộng). Tổng 2 + 3 = 5 phần → 1 phần = 6 m → rộng = 6 × 2 = 12 m.', 'Half-perimeter = 60 ÷ 2 = 30 m. Total 2 + 3 = 5 parts → 1 part = 6 m → width = 6 × 2 = 12 m.')
          },

          { id: 'm5sr-a2', type: 'mcq', kind: 'real-world',
            prompt: q('Lớp em trộn đất và xơ dừa như hình để trồng hoa. Trong kho đã có 40 kg đất. Cần mua thêm bao nhiêu đất?', 'A class mixes soil and coir as shown to grow flowers. There are 40 kg of soil in the shed. How much more soil is needed?'),
            figure: { svg: picSoil, alt: q('Bao đất ghi 3 phần, bao xơ dừa ghi 2 phần, chậu ghi tổng 85 kg.', 'A soil bag marked 3 parts, a coir bag marked 2 parts and a pot marked total 85 kg.') },
            options: [
              { text: q('11 kg', '11 kg'), correct: true, feedback: q('Đúng rồi. Cần 51 kg đất, đã có 40 kg nên mua thêm 11 kg.', 'Right. 51 kg of soil is needed and there are 40 kg, so 11 kg more.') },
              { text: q('45 kg', '45 kg'), feedback: q('45 là 85 − 40. Cả 85 kg có phải đều là đất không?', '45 is 85 − 40. Are all 85 kg soil?') },
              { text: q('51 kg', '51 kg'), feedback: q('Con so 51 kg với số đất đã có trong kho.', 'Compare 51 kg with the soil already in the shed.') }
            ],
            explain: q('Tổng 3 + 2 = 5 phần, một phần là 85 : 5 = 17 kg. Đất cần 17 × 3 = 51 kg, mua thêm 51 − 40 = 11 kg.', 'There are 3 + 2 = 5 parts, so one part is 85 ÷ 5 = 17 kg. Soil needed: 17 × 3 = 51 kg. Buy 51 − 40 = 11 kg more.') }
        ],
        mission: q(
          'Ở nhà, con thử lấy 18 hạt đậu (hoặc cúc áo) chia thành hai nhóm theo tỉ số 1 : 2, rồi thử lại xem tổng có đúng 18 và nhóm lớn gấp đôi nhóm nhỏ không nhé.',
          'At home, split 18 beans (or buttons) into two groups in the ratio 1 : 2, then check that they total 18 and the larger is twice the smaller.'
        )
      },

      review: {
        cards: [
          { id: 'm5sr-r1',
            front: q('Biết tổng và tỉ số 2 : 3, tổng ứng với mấy phần bằng nhau?', 'Given a sum and ratio 2 : 3, how many equal parts make the sum?'),
            back: q('Cộng số phần hai bên: 2 + 3 = 5 phần bằng nhau.', 'Add both sides’ parts: 2 + 3 = 5 equal parts.') },
          { id: 'm5sr-r2',
            front: q('Số bé bằng 1/4 số lớn thì tổng hai số ứng với mấy phần?', 'If the small number is 1/4 of the large, how many parts in the sum?'),
            back: q('1 + 4 = 5 phần (không phải 4 phần).', '1 + 4 = 5 parts (not 4 parts).') },
          { id: 'm5sr-r3',
            front: q('Bài cho chu vi hình chữ nhật và tỉ số hai cạnh: bước đầu tiên phải làm gì?', 'Given a rectangle’s perimeter and side ratio, what is the first step?'),
            back: q('Chia chu vi cho 2 để tìm nửa chu vi (tổng chiều dài và chiều rộng).', 'Divide the perimeter by 2 to find the half-perimeter (length + width).') },
          { id: 'm5sr-r4',
            front: q('Bài tổng – tỉ khác bài hiệu – tỉ ở bước nào?', 'How does sum–ratio differ from difference–ratio?'),
            back: q('Biết tổng thì cộng số phần; biết hiệu thì trừ số phần.', 'Given a sum, add the parts; given a difference, subtract the parts.') },
          { id: 'm5sr-r5',
            front: q('Làm sao biết cặp số vừa tìm giải đúng bài tổng – tỉ?', 'How can you tell a pair of numbers solves a sum–ratio problem?'),
            back: q('Cộng hai số ra đúng tổng ban đầu, đồng thời rút gọn tỉ số khớp đề bài.', 'Their sum equals the original total, and their simplified ratio matches the prompt.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
