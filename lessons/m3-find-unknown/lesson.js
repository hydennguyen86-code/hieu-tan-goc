/* Lesson: m3-find-unknown — Tìm thành phần chưa biết trong phép tính (Toán 3 tập một · Bài 3 và Bài 13) */
(function (root) {
  'use strict';
  var KL = root.KL, card = KL.svg.card, t = KL.svg.t;
  var INK = '#1e293b', BLUE = '#1d4ed8', GREEN = '#15803d', ORANGE = '#c2410c', PURPLE = '#6d28d9', MUTED = '#64748b';

  function q(vi, en) { return { vi: vi, en: en }; }
  function search(term) { return 'https://www.youtube.com/results?search_query=' + encodeURIComponent(term); }

  function bar(x, y, w, h, fill, stroke, label, textColor) {
    return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="6" fill="' + fill + '" stroke="' + stroke + '" stroke-width="2.5"/>' +
      '<text x="' + (x + w / 2) + '" y="' + (y + h / 2 + 7) + '" text-anchor="middle" font-size="20" font-weight="800" fill="' + (textColor || INK) + '">' + label + '</text>';
  }

  function figHook() {
    /* ? + 27 = 65 -> scaled 4.4 px/unit: 38*4.4 = 167.2, 27*4.4 = 118.8, total = 286 */
    var x0 = 57, sc = 4.4, w1 = Math.round(38 * sc), w2 = Math.round(27 * sc);
    return card(
      '<rect x="10" y="10" width="380" height="218" rx="14" fill="#f8fafc" stroke="#94a3b8" stroke-width="2"/>' +
      t(200, 34, 'HỘP KẸO CÓ 65 VIÊN', 'CANDY BOX: 65 PIECES', { size: 19, weight: 800, fill: INK, anchor: 'middle' }) +
      bar(x0, 90, w1, 42, '#dbeafe', BLUE, '?', BLUE) +
      bar(x0 + w1, 90, w2, 42, '#fed7aa', ORANGE, '27', ORANGE) +
      '<path d="M' + x0 + ',140 V150 H' + (x0 + w1 + w2) + ' V140" fill="none" stroke="' + GREEN + '" stroke-width="3"/>' +
      '<text x="200" y="176" text-anchor="middle" font-size="22" font-weight="800" fill="' + GREEN + '">? + 27 = 65</text>',
      238
    );
  }

  function figChainMinuend() {
    /* ? - 34 = 48 -> total 82, scale 3.5 px/unit: 48*3.5=168, 34*3.5=119, sum=287 */
    var x0 = 56, sc = 3.5, w1 = Math.round(48 * sc), w2 = Math.round(34 * sc);
    return card(
      '<rect x="10" y="10" width="380" height="218" rx="14" fill="#fff7ed" stroke="#fb923c" stroke-width="2"/>' +
      t(200, 34, 'SỐ BỊ TRỪ: ? − 34 = 48', 'MINUEND: ? − 34 = 48', { size: 19, weight: 800, fill: ORANGE, anchor: 'middle' }) +
      bar(x0, 88, w1, 40, '#dcfce7', GREEN, '48', GREEN) +
      bar(x0 + w1, 88, w2, 40, '#fed7aa', ORANGE, '34', ORANGE) +
      '<path d="M' + x0 + ',136 V146 H' + (x0 + w1 + w2) + ' V136" fill="none" stroke="' + ORANGE + '" stroke-width="3"/>' +
      '<text x="200" y="178" text-anchor="middle" font-size="22" font-weight="800" fill="' + ORANGE + '">? = 48 + 34 = 82</text>',
      238
    );
  }

  function figChainSubtrahend() {
    /* 90 - ? = 36 -> total 90, scale 3.2 px/unit: 36*3.2=115, 54*3.2=173, sum=288 */
    var x0 = 56, sc = 3.2, w1 = Math.round(36 * sc), w2 = Math.round(54 * sc);
    return card(
      '<rect x="10" y="10" width="380" height="218" rx="14" fill="#eff6ff" stroke="#60a5fa" stroke-width="2"/>' +
      t(200, 34, 'SỐ TRỪ: 90 − ? = 36', 'SUBTRAHEND: 90 − ? = 36', { size: 19, weight: 800, fill: BLUE, anchor: 'middle' }) +
      bar(x0, 88, w1, 40, '#dbeafe', BLUE, '36', BLUE) +
      bar(x0 + w1, 88, w2, 40, '#e2e8f0', MUTED, '?', INK) +
      '<path d="M' + x0 + ',136 V146 H' + (x0 + w1 + w2) + ' V136" fill="none" stroke="' + BLUE + '" stroke-width="3"/>' +
      '<text x="200" y="178" text-anchor="middle" font-size="22" font-weight="800" fill="' + BLUE + '">? = 90 − 36 = 54</text>',
      238
    );
  }

  function figChainMulDiv() {
    /* ? : 4 = 6 -> 4 equal bars of 70 px = 280 px */
    var x0 = 60, u = 70;
    return card(
      '<rect x="10" y="10" width="380" height="218" rx="14" fill="#f0fdf4" stroke="#4ade80" stroke-width="2"/>' +
      t(200, 34, 'SỐ BỊ CHIA: ? : 4 = 6', 'DIVIDEND: ? ÷ 4 = 6', { size: 19, weight: 800, fill: GREEN, anchor: 'middle' }) +
      bar(x0, 88, u, 40, '#bbf7d0', GREEN, '6', GREEN) +
      bar(x0 + u, 88, u, 40, '#bbf7d0', GREEN, '6', GREEN) +
      bar(x0 + 2 * u, 88, u, 40, '#bbf7d0', GREEN, '6', GREEN) +
      bar(x0 + 3 * u, 88, u, 40, '#bbf7d0', GREEN, '6', GREEN) +
      '<path d="M' + x0 + ',136 V146 H' + (x0 + 4 * u) + ' V136" fill="none" stroke="' + GREEN + '" stroke-width="3"/>' +
      '<text x="200" y="178" text-anchor="middle" font-size="22" font-weight="800" fill="' + GREEN + '">? = 6 × 4 = 24</text>',
      238
    );
  }

  function figSummary() {
    return card(
      '<rect x="10" y="10" width="380" height="250" rx="14" fill="#f8fafc" stroke="#94a3b8" stroke-width="2"/>' +
      '<rect x="24" y="24" width="168" height="96" rx="12" fill="#dbeafe" stroke="' + BLUE + '" stroke-width="2.5"/>' +
      t(108, 48, 'SỐ HẠNG', 'ADDEND', { size: 18, weight: 800, fill: BLUE, anchor: 'middle' }) +
      '<text x="108" y="106" text-anchor="middle" font-size="18" font-weight="800" fill="' + INK + '">? = b − a</text>' +
      '<rect x="208" y="24" width="168" height="96" rx="12" fill="#fff7ed" stroke="' + ORANGE + '" stroke-width="2.5"/>' +
      t(292, 48, 'PHÉP TRỪ', 'SUBTRACTION', { size: 18, weight: 800, fill: ORANGE, anchor: 'middle' }) +
      '<text x="292" y="106" text-anchor="middle" font-size="18" font-weight="800" fill="' + INK + '">SBT:+ | ST:−</text>' +
      '<rect x="24" y="138" width="168" height="96" rx="12" fill="#dcfce7" stroke="' + GREEN + '" stroke-width="2.5"/>' +
      t(108, 162, 'THỪA SỐ', 'FACTOR', { size: 18, weight: 800, fill: GREEN, anchor: 'middle' }) +
      '<text x="108" y="220" text-anchor="middle" font-size="18" font-weight="800" fill="' + INK + '">? = b : a</text>' +
      '<rect x="208" y="138" width="168" height="96" rx="12" fill="#f3e8ff" stroke="' + PURPLE + '" stroke-width="2.5"/>' +
      t(292, 162, 'PHÉP CHIA', 'DIVISION', { size: 18, weight: 800, fill: PURPLE, anchor: 'middle' }) +
      '<text x="292" y="220" text-anchor="middle" font-size="18" font-weight="800" fill="' + INK + '">SBC:× | SC::</text>',
      270
    );
  }

  function figPracticeDivisor() {
    /* 56 : ? = 7 -> 8 groups of 7, each bar 36 px (8*36 = 288) */
    var x0 = 56, u = 36, bars = '';
    for (var i = 0; i < 8; i++) {
      bars += bar(x0 + i * u, 88, u, 38, '#f3e8ff', PURPLE, '7', PURPLE);
    }
    return card(
      '<rect x="10" y="10" width="380" height="218" rx="14" fill="#faf5ff" stroke="#a855f7" stroke-width="2"/>' +
      t(200, 34, 'CHIA 56 THÀNH NHÓM 7', 'SPLIT 56 INTO 7s', { size: 19, weight: 800, fill: PURPLE, anchor: 'middle' }) +
      bars +
      '<path d="M' + x0 + ',134 V144 H' + (x0 + 8 * u) + ' V134" fill="none" stroke="' + PURPLE + '" stroke-width="3"/>' +
      '<text x="200" y="176" text-anchor="middle" font-size="22" font-weight="800" fill="' + PURPLE + '">56 : ? = 7</text>',
      238
    );
  }

  function figConnectMulDiv() {
    /* ? x 7 = 63 -> 7 equal bars of 42 px = 294 px */
    var x0 = 53, u = 42, bars = '';
    for (var i = 0; i < 7; i++) {
      bars += bar(x0 + i * u, 88, u, 38, '#dcfce7', GREEN, '?', GREEN);
    }
    return card(
      '<rect x="10" y="10" width="380" height="218" rx="14" fill="#f0fdf4" stroke="#16a34a" stroke-width="2"/>' +
      t(200, 34, '7 PHẦN BẰNG NHAU = 63', '7 EQUAL PARTS = 63', { size: 19, weight: 800, fill: GREEN, anchor: 'middle' }) +
      bars +
      '<path d="M' + x0 + ',134 V144 H' + (x0 + 7 * u) + ' V134" fill="none" stroke="' + GREEN + '" stroke-width="3"/>' +
      '<text x="200" y="176" text-anchor="middle" font-size="22" font-weight="800" fill="' + GREEN + '">? × 7 = 63</text>',
      238
    );
  }

  function figConnectTwoStep() {
    /* Step 1: ? + 15 = 40 (25*7=175, 15*7=105, sum=280); Step 2: 25 : 5 = 5 */
    var x0 = 60, sc = 7;
    return card(
      '<rect x="10" y="10" width="380" height="222" rx="14" fill="#eff6ff" stroke="#2563eb" stroke-width="2"/>' +
      t(200, 34, 'BƯỚC 1: ? + 15 = 40', 'STEP 1: ? + 15 = 40', { size: 19, weight: 800, fill: BLUE, anchor: 'middle' }) +
      bar(x0, 86, 25 * sc, 36, '#dbeafe', BLUE, '?', BLUE) +
      bar(x0 + 25 * sc, 86, 15 * sc, 36, '#fed7aa', ORANGE, '15', ORANGE) +
      t(200, 146, 'BƯỚC 2: CHIA ĐỀU 5 TÚI', 'STEP 2: SHARE INTO 5 BAGS', { size: 18, weight: 800, fill: GREEN, anchor: 'middle' }),
      242
    );
  }

  KL.registerLesson({
    id: 'm3-find-unknown',
    version: 2,
    minutes: 25,
    summary: q(
      'Khi một con số bị che mất trong phép cộng, trừ, nhân hay chia, làm sao con tìm ra nó và chắc chắn đúng?',
      'When a number is hidden in an addition, subtraction, multiplication, or division, how can you find and check it?'
    ),
    terms: [
      {
        vi: 'Phép tính ngược',
        en: 'Inverse operation',
        note: q('Phép tính đi ngược lại để tìm số bị che: cộng ngược với trừ, nhân ngược với chia.', 'The opposite operation used to uncover a hidden number: + with −, × with ÷.')
      },
      {
        vi: 'Số bị trừ và số trừ',
        en: 'Minuend and subtrahend',
        note: q('Trong a − b = c: a là số bị trừ (số lớn nhất), b là số trừ, c là hiệu.', 'In a − b = c: a is the minuend (whole), b is the subtrahend, c is the difference.')
      },
      {
        vi: 'Số bị chia và số chia',
        en: 'Dividend and divisor',
        note: q('Trong a : b = c: a là số bị chia (tổng ban đầu), b là số chia, c là thương.', 'In a ÷ b = c: a is the dividend (total), b is the divisor, c is the quotient.')
      }
    ],
    videos: [
      { kind: 'video', lang: 'vi', source: 'Học trực tuyến OLM', verified: '2026-12-16', title: q('Tìm số hạng, số bị trừ, số trừ và thử lại', 'Finding a missing addend or subtrahend and checking'), url: 'https://www.youtube.com/watch?v=iwxBZx_k-58' },
      { kind: 'video', lang: 'vi', source: 'Toán Trực Quan', verified: '2026-12-16', title: q('Phép tính ngược tìm thừa số, số chia', 'Using the inverse to find a missing factor or divisor'), url: 'https://www.youtube.com/watch?v=mPPS6IVKuD8' },
      { kind: 'video', lang: 'vi', source: 'Lớp Cô Giang', verified: '2026-12-16', title: q('Tìm số bị che trong phép cộng, phép trừ', 'Finding the hidden number in adding and subtracting'), url: 'https://www.youtube.com/watch?v=WXMZM1N4L_s' },
      { kind: 'search', lang: 'en', source: 'YouTube', title: q('Tìm số chưa biết bằng phép tính ngược (EN)', 'Finding missing numbers with inverse operations Grade 3'), url: search('finding missing numbers inverse operations 3rd grade') },
      { kind: 'search', lang: 'en', source: 'YouTube', title: q('Tìm thừa số và số bị chia chưa biết (EN)', 'Find unknown in multiplication and division 3rd grade'), url: search('unknown numbers multiplication division grade 3') }
    ],
    steps: {
      hook: {
        scenario: q(
          'Hộp kẹo ban đầu có một số viên. Mẹ bỏ thêm 27 viên nữa thì hộp có tất cả 65 viên kẹo. Con muốn biết ban đầu trong hộp có bao nhiêu viên.',
          'A box starts with some candies. Mum adds 27 more, making 65 candies in total. You want to know how many candies were in the box at first.'
        ),
        figure: {
          svg: figHook(),
          alt: q('Sơ đồ đoạn thẳng: phần xanh chưa biết dấu hỏi ghép với phần cam 27 thành tổng 65.', 'Bar diagram showing unknown blue part plus orange 27 making a total of 65.')
        },
        prompt: q('Phép tính nào tìm đúng số viên kẹo ban đầu trong hộp?', 'Which calculation finds the starting number of candies?'),
        options: [
          { text: q('65 + 27 = 92 (viên).', '65 + 27 = 92 candies.') },
          { text: q('65 − 27 = 38 (viên).', '65 − 27 = 38 candies.') },
          { text: q('65 − 20 = 45 (viên).', '65 − 20 = 45 candies.') }
        ],
        answer: 1,
        reveal: q(
          'Ta lấy tổng trừ số hạng đã biết: **65 − 27 = 38**. Thử lại: 38 + 27 = 65 (đúng!). Nếu cộng thành 92 thì nhiều hơn cả tổng 65.',
          'Subtract the known addend from the sum: **65 − 27 = 38**. Check: 38 + 27 = 65 (true!). Adding 92 would exceed the total 65.'
        )
      },
      explore: {
        intro: q('Con hãy mở từng thẻ để tìm số bị che trong 6 dạng phép tính và bấm Thử lại xem kết quả có khớp không nhé.', 'Open each tab to uncover the hidden number across all 6 operation types, then press Check to verify.'),
        widget: 'm3-find-unknown/missing-box',
        tasks: [
          { id: 't-add', auto: true, text: q('Tìm đúng số hạng chưa biết (? + 27 = 65)', 'Find the missing addend (? + 27 = 65)') },
          { id: 't-sub', auto: true, text: q('Tìm đúng cả số bị trừ và số trừ trong phép trừ', 'Find both the minuend and subtrahend') },
          { id: 't-mul', auto: true, text: q('Tìm đúng thừa số chưa biết (? × 6 = 42)', 'Find the missing factor (? × 6 = 42)') },
          { id: 't-div', auto: true, text: q('Tìm đúng cả số bị chia và số chia trong phép chia', 'Find both the dividend and divisor') }
        ]
      },
      why: {
        blocks: [
          { type: 'text', text: q('Xem số bị che là **cả thanh** hay **một phần**, rồi thay ngược thử lại.', 'Use a **bar model** to see if the hidden number is the **whole** or a **part**, then substitute back.') },
          {
            type: 'chain',
            title: q('Ba quy tắc dễ nhầm nhất khi tìm số chưa biết', 'Three trickiest rules for finding unknowns'),
            items: [
              {
                svg: figChainMinuend(),
                alt: q('Sơ đồ số bị trừ: thanh lớn chia thành 48 và 34 nên số bị trừ bằng 48 cộng 34 là 82.', 'Minuend bar model: whole splits into 48 and 34, so minuend = 48 + 34 = 82.'),
                text: q('Số bị trừ là cả thanh: 48 + 34 = 82.', 'Minuend is the whole: 48 + 34 = 82.')
              },
              {
                svg: figChainSubtrahend(),
                alt: q('Sơ đồ số trừ: tổng 90 trừ đi hiệu 36 còn số trừ 54.', 'Subtrahend bar model: whole 90 minus difference 36 equals 54.'),
                text: q('Số trừ là một phần: 90 − 36 = 54.', 'Subtrahend is a part: 90 − 36 = 54.')
              },
              {
                svg: figChainMulDiv(),
                alt: q('Sơ đồ số bị chia: 4 phần bằng nhau mỗi phần 6 ghép lại thành 24.', 'Dividend bar model: 4 equal parts of 6 combine to 24.'),
                text: q('Số bị chia là tổng các phần: 6 × 4 = 24.', 'Dividend is all parts combined: 6 × 4 = 24.')
              }
            ]
          },
          {
            type: 'callout',
            kind: 'myth',
            text: q('**“Thấy dấu chia là luôn nhân ngược.”** Sai! Số bị chia thì nhân, nhưng **số chia** phải chia: 42 : 7 = 6.', '**“Division always flips to multiply.”** No! Dividend multiplies, but **divisor** divides: 42 ÷ 7 = 6.')
          },
          {
            type: 'check',
            question: {
              id: 'm3fu-c1',
              type: 'mcq',
              kind: 'explain',
              prompt: q('Tìm số bị trừ trong ? − 25 = 47, phép tính nào đúng?', 'To find the minuend in ? − 25 = 47, which calculation works?'),
              options: [
                {
                  text: q('47 + 25 = 72', '47 + 25 = 72'),
                  feedback: q('Chính xác! Thử lại: 72 − 25 = 47 (đúng!).', 'Right! Check: 72 − 25 = 47 (true!).'),
                  correct: true
                },
                {
                  text: q('47 − 25 = 22', '47 − 25 = 22'),
                  feedback: q('Nếu thay 22 vào: 22 − 25 không trừ được trong số tự nhiên. Số bị trừ phải lớn nhất.', 'Putting 22 in gives 22 − 25, which cannot be 47. The minuend must be the whole.'),
                  correct: false
                },
                {
                  text: q('47 + 20 = 67', '47 + 20 = 67'),
                  feedback: q('Thử lại: 67 − 25 = 42, chưa bằng 47. Con nhớ cộng đủ 25 nhé.', 'Check: 67 − 25 = 42, not 47. Make sure to add all 25.'),
                  correct: false
                }
              ],
              explain: q('Muốn tìm số bị trừ, ta lấy hiệu cộng với số trừ: 47 + 25 = 72.', 'To find the minuend, add the difference and subtrahend: 47 + 25 = 72.')
            }
          }
        ]
      },
      summary: {
        figure: {
          svg: figSummary(),
          alt: q('Bảng 4 ô quy tắc tìm thành phần chưa biết trong cộng, trừ, nhân, chia.', 'Four-box summary of inverse rules for addition, subtraction, multiplication, and division.')
        },
        links: [
          {
            lesson: 'm3-mul-div',
            note: q('Thuộc bảng nhân, bảng chia giúp con tìm thừa số, số bị chia và số chia rất nhanh.', 'Knowing times tables makes finding missing factors, dividends, and divisors fast.')
          },
          {
            lesson: 'm3-two-step',
            note: q('Tìm số chưa biết ở bước 1 rồi dùng ngay kết quả đó để giải tiếp bước 2.', 'Finding a hidden number in Step 1 often feeds directly into Step 2.')
          }
        ],
        keyPoints: [
          { svg: figChainMinuend(), alt: q('Số bị trừ bằng hiệu cộng số trừ', 'Minuend equals difference plus subtrahend'), text: q('Số bị trừ = Hiệu + Số trừ.', 'Minuend = Difference + Subtrahend.') },
          { svg: figChainSubtrahend(), alt: q('Số trừ bằng số bị trừ trừ hiệu', 'Subtrahend equals minuend minus difference'), text: q('Số trừ = Số bị trừ − Hiệu.', 'Subtrahend = Minuend − Difference.') },
          { svg: figChainMulDiv(), alt: q('Số bị chia bằng thương nhân số chia', 'Dividend equals quotient times divisor'), text: q('Số bị chia = Thương × Số chia.', 'Dividend = Quotient × Divisor.') }
        ]
      },
      practice: {
        questions: [
          {
            id: 'm3fu-p1',
            type: 'mcq',
            kind: 'find-error',
            prompt: q('Nam làm bài “Tìm số chia: 18 : ? = 6”. Nam tính 18 × 6 = 108 rồi kết luận số cần tìm là 108. Nam sai ở đâu?', 'Nam solves “18 ÷ ? = 6” by computing 18 × 6 = 108. Where did Nam go wrong?'),
            options: [
              {
                text: q('Nhầm quy tắc số chia; đúng ra phải lấy 18 : 6 = 3.', 'Mixed up divisor rule; should divide 18 ÷ 6 = 3.'),
                feedback: q('Chính xác! Thử lại: 18 : 3 = 6 (đúng). Còn 18 không thể chia cho 108 để ra 6.', 'Right! Check: 18 ÷ 3 = 6. Dividing 18 by 108 cannot give 6.'),
                correct: true
              },
              {
                text: q('Nam nhân sai 18 × 6; đúng phải là 98 chứ không phải 108.', 'Nam multiplied 18 × 6 wrong; it should be 98 instead.'),
                feedback: q('18 × 6 = 108 không sai phép nhân, mà sai ở việc chọn phép nhân thay vì phép chia.', '18 × 6 = 108 is right arithmetically, but the wrong operation was chosen.'),
                correct: false
              },
              {
                text: q('Nam nên lấy 18 − 6 = 12 để tìm số chia mới đúng.', 'Nam should have subtracted 18 − 6 = 12 instead.'),
                feedback: q('Thử lại: 18 : 12 không bằng 6. Muốn tìm số chia, ta lấy số bị chia chia cho thương.', 'Check: 18 ÷ 12 is not 6. To find the divisor, divide dividend by quotient.'),
                correct: false
              }
            ],
            explain: q('Muốn tìm số chia, lấy số bị chia chia cho thương: 18 : 6 = 3. Thử lại: 18 : 3 = 6.', 'Divisor = Dividend ÷ Quotient: 18 ÷ 6 = 3. Check: 18 ÷ 3 = 6.')
          },
          {
            id: 'm3fu-p2',
            type: 'numeric',
            kind: 'compute',
            prompt: q('Nhìn sơ đồ: chia 56 quả táo thành các nhóm, mỗi nhóm 7 quả (56 : ? = 7). Số bị che là bao nhiêu?', 'Look at the diagram: 56 apples are split into groups of 7 (56 ÷ ? = 7). What is the hidden number?'),
            figure: {
              svg: figPracticeDivisor(),
              alt: q('Sơ đồ chia 56 thành các ô bằng nhau mỗi ô 7 quả.', 'Bar model splitting 56 into equal groups of 7.')
            },
            answer: 8,
            tolerance: 0,
            unit: q('nhóm', 'groups'),
            commonErrors: [
              { value: 49, feedback: q('Con lấy 56 − 7 rồi. Phép chia cần dùng 56 : 7 = 8.', 'You subtracted 56 − 7. Use division: 56 ÷ 7 = 8.') },
              { value: 392, feedback: q('392 là 56 × 7 (số bị chia). Ở đây ta tìm số chia nên lấy 56 : 7 = 8.', '392 is 56 × 7. Here we need the divisor: 56 ÷ 7 = 8.') }
            ],
            wrongFeedback: q('Muốn tìm số chia, con lấy 56 : 7 rồi thử lại bằng phép nhân 7 × ? = 56.', 'Divide 56 by 7, then check with 7 × ? = 56.'),
            explain: q('Số chia = 56 : 7 = 8. Thử lại: 56 : 8 = 7 (đúng).', 'Divisor = 56 ÷ 7 = 8. Check: 56 ÷ 8 = 7 (true).')
          },
          {
            id: 'm3fu-p3',
            type: 'numeric',
            kind: 'compute',
            prompt: q('Quyển truyện có một số trang. An đã đọc 128 trang thì còn lại 75 trang chưa đọc (? − 128 = 75). Hỏi quyển truyện có tất cả bao nhiêu trang?', 'A storybook has some pages. After reading 128 pages, An has 75 pages left (? − 128 = 75). How many pages are in the book?'),
            answer: 203,
            tolerance: 0,
            unit: q('trang', 'pages'),
            commonErrors: [
              { value: 53, feedback: q('Con lấy 128 − 75 rồi! Tổng số trang phải lớn hơn 128, nên lấy 128 + 75 = 203.', 'You subtracted 128 − 75! Total pages must exceed 128, so add 128 + 75 = 203.') },
              { value: 193, feedback: q('Con quên nhớ 1 ở hàng chục khi cộng 8 + 5 = 13: 128 + 75 = 203.', 'You forgot to carry 1 from 8 + 5 = 13: 128 + 75 = 203.') }
            ],
            wrongFeedback: q('Tổng số trang là số bị trừ: lấy số trang còn lại cộng số trang đã đọc (75 + 128).', 'Total pages is the minuend: add remaining pages and read pages (75 + 128).'),
            explain: q('Số bị trừ = 75 + 128 = 203 (trang). Thử lại: 203 − 128 = 75 (đúng).', 'Minuend = 75 + 128 = 203 pages. Check: 203 − 128 = 75 (true).')
          },
          {
            id: 'm3fu-p4',
            type: 'mcq',
            kind: 'what-if',
            prompt: q('Trong phép tính 80 − ? = 35, ta tìm được ? = 45. Nếu hiệu đổi từ 35 tăng lên 40 (80 − ? = 40) thì số trừ thay đổi thế nào?', 'In 80 − ? = 35, the unknown is 45. If the difference rises from 35 to 40 (80 − ? = 40), how does the subtrahend change?'),
            options: [
              {
                text: q('Giảm đi 5 đơn vị, còn 40.', 'It decreases by 5, down to 40.'),
                feedback: q('Đúng! Bớt đi ít hơn thì phần còn lại mới nhiều hơn: 80 − 40 = 40.', 'Right! Taking away less leaves more behind: 80 − 40 = 40.'),
                correct: true
              },
              {
                text: q('Tăng thêm 5 đơn vị, thành 50.', 'It increases by 5, up to 50.'),
                feedback: q('Thử lại: 80 − 50 = 30, hiệu giảm chứ không tăng lên 40.', 'Check: 80 − 50 = 30, so the difference went down, not up to 40.'),
                correct: false
              },
              {
                text: q('Không đổi, vẫn là 45.', 'It stays the same at 45.'),
                feedback: q('Nếu giữ 45 thì 80 − 45 vẫn là 35, không thể thành 40.', 'Keeping 45 still gives 80 − 45 = 35, not 40.'),
                correct: false
              }
            ],
            explain: q('Khi số bị trừ giữ nguyên (80), hiệu tăng thêm 5 thì số trừ phải giảm đi 5 (từ 45 xuống 40).', 'With the minuend fixed at 80, raising the difference by 5 lowers the subtrahend by 5 (45 to 40).')
          },
          {
            id: 'm3fu-p5',
            type: 'mcq',
            kind: 'connect',
            prompt: q('Kết nối bài Nhân, chia trong bảng: 7 túi kẹo giống nhau có tất cả 63 viên (? × 7 = 63). Mỗi túi có bao nhiêu viên kẹo?', 'Connecting to Times Tables: 7 equal candy bags hold 63 candies in total (? × 7 = 63). How many candies are in each bag?'),
            figure: {
              svg: figConnectMulDiv(),
              alt: q('Sơ đồ 7 phần bằng nhau chưa biết ghép lại thành tổng 63.', 'Bar diagram of 7 equal unknown parts totalling 63.')
            },
            options: [
              {
                text: q('9 viên, vì 63 : 7 = 9.', '9 candies, because 63 ÷ 7 = 9.'),
                feedback: q('Chính xác! Thử lại bằng bảng nhân 7: 9 × 7 = 63 (đúng!).', 'Right! Check with the 7 times table: 9 × 7 = 63.'),
                correct: true
              },
              {
                text: q('8 viên, vì 63 : 7 = 8.', '8 candies, because 63 ÷ 7 = 8.'),
                feedback: q('Thử lại: 8 × 7 = 56, chưa đủ 63 viên. Con nhẩm lại bảng nhân 7 nhé.', 'Check: 8 × 7 = 56, which is less than 63. Recheck the 7 times table.'),
                correct: false
              },
              {
                text: q('56 viên, vì 63 − 7 = 56.', '56 candies, because 63 − 7 = 56.'),
                feedback: q('Tìm thừa số chưa biết ta phải chia tích cho thừa số đã biết, không trừ.', 'To find a missing factor, divide the product by the known factor, do not subtract.'),
                correct: false
              }
            ],
            explain: q('Thừa số chưa biết = 63 : 7 = 9 (viên). Thử lại: 9 × 7 = 63.', 'Missing factor = 63 ÷ 7 = 9 candies. Check: 9 × 7 = 63.')
          }
        ]
      },
      apply: {
        intro: q('Con hãy dùng cách tìm số chưa biết để giải quyết các tình huống hằng ngày nhé.', 'Use inverse operations to solve real-world problems.'),
        questions: [
          {
            id: 'm3fu-a1',
            type: 'mcq',
            kind: 'real-world',
            prompt: q('Theo khuyến nghị của Tổ chức Y tế Thế giới (WHO), học sinh nên vận động thể lực ít nhất 60 phút mỗi ngày để khoẻ mạnh. Sáng nay Minh đã chạy bộ và nhảy dây 25 phút. Chiều nay Minh cần chơi thể thao thêm ít nhất bao nhiêu phút để đạt 60 phút (25 + ? = 60)?', 'WHO recommends children get at least 60 minutes of daily physical activity. Minh exercised for 25 minutes this morning. At least how many more minutes does he need this afternoon (25 + ? = 60)?'),
            options: [
              {
                text: q('35 phút, vì 60 − 25 = 35.', '35 minutes, because 60 − 25 = 35.'),
                feedback: q('Chính xác! Thử lại: 25 + 35 = 60 phút, đủ mức vận động WHO khuyên cho trẻ em.', 'Right! Check: 25 + 35 = 60 minutes, meeting the WHO daily target for children.'),
                correct: true
              },
              {
                text: q('45 phút, vì 60 − 25 = 45.', '45 minutes, because 60 − 25 = 45.'),
                feedback: q('Thử lại: 25 + 45 = 70 phút; con đặt tính trừ có nhớ 60 − 25 lại nhé.', 'Check: 25 + 45 = 70 minutes; work out 60 − 25 with borrowing again.'),
                correct: false
              },
              {
                text: q('85 phút, vì 60 + 25 = 85.', '85 minutes, because 60 + 25 = 85.'),
                feedback: q('Tìm số hạng chưa biết ta lấy tổng trừ số hạng đã biết: tính 60 − 25 nhé.', 'To find a missing addend, subtract the known part from the total: work out 60 − 25.'),
                correct: false
              }
            ],
            explain: q('Số phút cần vận động thêm là 60 − 25 = 35 phút. Thử lại: 25 + 35 = 60 phút.', 'Remaining activity needed: 60 − 25 = 35 minutes. Check: 25 + 35 = 60 minutes.')
          },
          {
            id: 'm3fu-a2',
            type: 'mcq',
            kind: 'connect',
            prompt: q('Kết nối bài Toán hai bước: Một thùng cam sau khi thêm 15 quả thì có 40 quả (? + 15 = 40). Nếu đem số cam ban đầu chia đều vào 5 túi thì mỗi túi có mấy quả?', 'Connecting to Two-Step Problems: Adding 15 oranges to a crate makes 40 (? + 15 = 40). If the starting oranges are shared equally into 5 bags, how many per bag?'),
            figure: {
              svg: figConnectTwoStep(),
              alt: q('Sơ đồ hai bước: bước 1 tìm số cam ban đầu từ ? + 15 = 40, bước 2 chia đều vào 5 túi.', 'Two-step diagram: Step 1 solves ? + 15 = 40, Step 2 divides equally into 5 bags.')
            },
            options: [
              {
                text: q('5 quả mỗi túi.', '5 oranges per bag.'),
                feedback: q('Đúng! Bước 1 tìm số cam ban đầu: 40 − 15 = 25 quả. Bước 2 chia 5 túi: 25 : 5 = 5 quả.', 'Right! Step 1 starting oranges: 40 − 15 = 25. Step 2 share into 5 bags: 25 ÷ 5 = 5.'),
                correct: true
              },
              {
                text: q('8 quả mỗi túi.', '8 oranges per bag.'),
                feedback: q('8 quả là lấy 40 : 5 (chia cả 15 quả thêm vào); đề hỏi chia **số cam ban đầu** (25 quả).', '8 is 40 ÷ 5; the problem asks to share the **starting** oranges (25).'),
                correct: false
              },
              {
                text: q('11 quả mỗi túi.', '11 oranges per bag.'),
                feedback: q('Con cộng 40 + 15 = 55 rồi chia 5. Tìm số hạng ban đầu phải trừ: 40 − 15 = 25.', 'You added 40 + 15 = 55 then divided. Find the starting addend by subtracting: 40 − 15 = 25.'),
                correct: false
              }
            ],
            explain: q('Bước 1: 40 − 15 = 25 (quả cam ban đầu). Bước 2: 25 : 5 = 5 (quả mỗi túi).', 'Step 1: 40 − 15 = 25 starting oranges. Step 2: 25 ÷ 5 = 5 oranges per bag.')
          },
          {
            id: 'm3fu-a3',
            type: 'open',
            kind: 'real-world',
            prompt: q('Một cửa hàng có một số hộp sữa (? : 6 = 9). Sau khi xếp đều vào 6 thùng thì mỗi thùng có 9 hộp. Con hãy tìm số hộp sữa ban đầu và viết phép tính thử lại để chứng minh đáp số đúng.', 'A shop packs all its milk cartons equally into 6 boxes, with 9 cartons per box (? ÷ 6 = 9). Find the starting number of cartons and write a check step.'),
            points: [
              { vi: 'Nhận ra số cần tìm là số bị chia nên dùng phép nhân: 9 × 6 = 54 (hộp).', en: 'Recognise the unknown is the dividend, so multiply: 9 × 6 = 54 cartons.' },
              { vi: 'Viết bước thử lại bằng phép chia: 54 : 6 = 9 (khớp với đề bài).', en: 'Write the check step by substituting back: 54 ÷ 6 = 9 (matches).' }
            ],
            model: q(
              'Số hộp sữa ban đầu là số bị chia: 9 × 6 = 54 (hộp). Thử lại: 54 : 6 = 9 (hộp mỗi thùng), đúng với đề bài. Đáp số: 54 hộp sữa.',
              'Starting milk cartons (dividend): 9 × 6 = 54 cartons. Check: 54 ÷ 6 = 9 cartons per box, matching the problem. Answer: 54 cartons.'
            ),
            explain: q('Lấy thương nhân số chia (9 × 6 = 54) rồi thay ngược lại vào phép chia (54 : 6 = 9) để chắc chắn đúng.', 'Multiply quotient by divisor (9 × 6 = 54), then substitute back (54 ÷ 6 = 9) to be certain.')
          }
        ]
      },
      review: {
        cards: [
          { id: 'm3fu-r1', front: q('Muốn tìm một số hạng chưa biết ta làm thế nào?', 'How do you find a missing addend?'), back: q('Lấy tổng trừ đi số hạng đã biết.', 'Subtract the known addend from the sum.') },
          { id: 'm3fu-r2', front: q('Muốn tìm số bị trừ ta làm thế nào?', 'How do you find a missing minuend?'), back: q('Lấy hiệu cộng với số trừ (vì số bị trừ là cả thanh lớn nhất).', 'Add the difference and subtrahend (the minuend is the whole).') },
          { id: 'm3fu-r3', front: q('Muốn tìm số trừ ta làm thế nào?', 'How do you find a missing subtrahend?'), back: q('Lấy số bị trừ trừ đi hiệu.', 'Subtract the difference from the minuend.') },
          { id: 'm3fu-r4', front: q('Muốn tìm thừa số chưa biết ta làm thế nào?', 'How do you find a missing factor?'), back: q('Lấy tích chia cho thừa số đã biết.', 'Divide the product by the known factor.') },
          { id: 'm3fu-r5', front: q('Tìm số bị chia và tìm số chia khác nhau ở phép tính nào?', 'How do finding a dividend and finding a divisor differ?'), back: q('Số bị chia = Thương × Số chia; còn Số chia = Số bị chia : Thương.', 'Dividend = Quotient × Divisor; Divisor = Dividend ÷ Quotient.') },
          { id: 'm3fu-r6', front: q('Làm cách nào để tự kiểm tra kết quả tìm số chưa biết ngay lập tức?', 'How can you instantly check your answer for an unknown?'), back: q('Thay số vừa tìm vào vị trí dấu ? trong phép tính ban đầu xem hai vế có bằng nhau không.', 'Substitute your number back into ? in the original equation and see if both sides match.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
