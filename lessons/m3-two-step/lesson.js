/* Lesson: m3-two-step — Bài toán giải bằng hai bước tính (Toán 3 tập một · Bài 28) */
(function (root) {
  'use strict';
  var KL = root.KL, card = KL.svg.card, t = KL.svg.t;
  var INK = '#1e293b', BLUE = '#1d4ed8', GREEN = '#15803d', ORANGE = '#c2410c', PURPLE = '#6d28d9', MUTED = '#64748b';

  function q(vi, en) { return { vi: vi, en: en }; }
  function bi(x, y, vi, en, o) {
    o = o || {};
    var sz = o.size || 18, enSz = Math.max(18, Math.round(sz * 0.8));
    var a = 'x="' + x + '" text-anchor="' + (o.anchor || 'middle') + '"' + (o.weight ? ' font-weight="' + o.weight + '"' : '') + (o.fill ? ' fill="' + o.fill + '"' : '');
    return '<g class="bi-svg"><text class="vi" ' + a + ' y="' + y + '" font-size="' + sz + '">' + KL.svg.esc(vi) + '</text><text class="en" ' + a + ' y="' + (y + sz + 5) + '" font-size="' + enSz + '">' + KL.svg.esc(en) + '</text></g>';
  }
  function search(term) { return 'https://www.youtube.com/results?search_query=' + encodeURIComponent(term); }

  /* Helper: vẽ thanh đoạn thẳng đúng tỉ lệ từ giá trị số */
  function bar(x, y, w, h, fill, stroke, label) {
    return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="6" fill="' + fill + '" stroke="' + stroke + '" stroke-width="2.5"/>' +
      '<text x="' + (x + w / 2) + '" y="' + (y + h / 2 + 7) + '" text-anchor="middle" font-size="18" font-weight="800" fill="' + INK + '">' + label + '</text>';
  }

  function figHook() {
    /* Can 1 = 12 L (138 px, 11.5 px/L), Can 2 = 12 L + 5 L (138 + 57.5 = 195.5 px) */
    var x0 = 104, pxPerL = 11.5;
    var w1 = 12 * pxPerL, wExtra = 5 * pxPerL;
    return card(
      '<rect x="10" y="10" width="380" height="222" rx="14" fill="#f8fafc" stroke="#94a3b8" stroke-width="2"/>' +
      bi(58, 52, 'CAN 1', 'CAN 1', { size: 18, weight: 800, fill: BLUE, anchor: 'middle' }) +
      bar(x0, 40, w1, 36, '#dbeafe', BLUE, '12 L') +
      bi(58, 112, 'CAN 2', 'CAN 2', { size: 18, weight: 800, fill: ORANGE, anchor: 'middle' }) +
      bar(x0, 100, w1, 36, '#dbeafe', BLUE, '12 L') +
      bar(x0 + w1, 100, wExtra, 36, '#fed7aa', ORANGE, '+5 L') +
      /* Móc tổng bên phải */
      '<path d="M312,44 H324 V132 H312" fill="none" stroke="' + GREEN + '" stroke-width="3.5"/>' +
      '<text x="352" y="96" text-anchor="middle" font-size="24" font-weight="800" fill="' + GREEN + '">? L</text>' +
      bi(200, 178, 'CẢ HAI CAN = ? L', 'BOTH CANS = ? L', { size: 20, weight: 800, fill: GREEN, anchor: 'middle' }),
      242
    );
  }

  function figChainStep1() {
    var x0 = 98, pxPerL = 12;
    var w1 = 12 * pxPerL, wExtra = 5 * pxPerL;
    return card(
      '<rect x="10" y="10" width="380" height="202" rx="14" fill="#fff7ed" stroke="#fb923c" stroke-width="2"/>' +
      bi(200, 36, 'BƯỚC 1: TÌM CAN 2', 'STEP 1: FIND CAN 2', { size: 20, weight: 800, fill: ORANGE, anchor: 'middle' }) +
      bar(x0 - 30, 88, w1, 38, '#dbeafe', BLUE, '12 L') +
      bar(x0 - 30 + w1, 88, wExtra, 38, '#fed7aa', ORANGE, '+5 L') +
      '<text x="200" y="168" text-anchor="middle" font-size="24" font-weight="800" fill="' + ORANGE + '">12 + 5 = 17 (L)</text>',
      222
    );
  }

  function figChainStep2() {
    /* 12 L (108 px) + 17 L (153 px) = 29 L (9 px/L) */
    var x0 = 70, sc = 9;
    return card(
      '<rect x="10" y="10" width="380" height="202" rx="14" fill="#f0fdf4" stroke="#4ade80" stroke-width="2"/>' +
      bi(200, 36, 'BƯỚC 2: TÌM CẢ HAI CAN', 'STEP 2: FIND TOTAL', { size: 20, weight: 800, fill: GREEN, anchor: 'middle' }) +
      bar(x0, 88, 12 * sc, 38, '#dbeafe', BLUE, '12 L') +
      bar(x0 + 12 * sc, 88, 17 * sc, 38, '#bbf7d0', GREEN, '17 L') +
      '<text x="200" y="168" text-anchor="middle" font-size="24" font-weight="800" fill="' + GREEN + '">12 + 17 = 29 (L)</text>',
      222
    );
  }

  function figChainTimes() {
    /* Ngăn trên = 1 phần (8 -> 64 px), Ngăn dưới = 3 phần (24 -> 3 x 64 px) */
    var x0 = 116, u = 64;
    return card(
      '<rect x="10" y="10" width="380" height="212" rx="14" fill="#eff6ff" stroke="#60a5fa" stroke-width="2"/>' +
      bi(58, 52, 'NGĂN 1', 'SHELF 1', { size: 18, weight: 800, fill: BLUE, anchor: 'middle' }) +
      bar(x0, 38, u, 34, '#dbeafe', BLUE, '8') +
      bi(58, 110, 'NGĂN 2', 'SHELF 2', { size: 18, weight: 800, fill: PURPLE, anchor: 'middle' }) +
      bar(x0, 96, u, 34, '#ede9fe', PURPLE, '8') +
      bar(x0 + u, 96, u, 34, '#ede9fe', PURPLE, '8') +
      bar(x0 + 2 * u, 96, u, 34, '#ede9fe', PURPLE, '8') +
      '<text x="200" y="168" text-anchor="middle" font-size="20" font-weight="800" fill="' + PURPLE + '">1) 8 × 3 = 24   2) 8 + 24 = 32</text>',
      232
    );
  }

  function figSummary() {
    return card(
      '<rect x="10" y="10" width="380" height="236" rx="14" fill="#f8fafc" stroke="#94a3b8" stroke-width="2"/>' +
      '<rect x="26" y="28" width="164" height="82" rx="12" fill="#dbeafe" stroke="' + BLUE + '" stroke-width="2.5"/>' +
      bi(108, 62, '1. SƠ ĐỒ', '1. BAR MODEL', { size: 20, weight: 800, fill: BLUE, anchor: 'middle' }) +
      '<rect x="210" y="28" width="164" height="82" rx="12" fill="#fff7ed" stroke="' + ORANGE + '" stroke-width="2.5"/>' +
      bi(292, 62, '2. BƯỚC 1', '2. STEP 1', { size: 20, weight: 800, fill: ORANGE, anchor: 'middle' }) +
      '<rect x="26" y="132" width="164" height="82" rx="12" fill="#dcfce7" stroke="' + GREEN + '" stroke-width="2.5"/>' +
      bi(108, 166, '3. BƯỚC 2', '3. STEP 2', { size: 20, weight: 800, fill: GREEN, anchor: 'middle' }) +
      '<rect x="210" y="132" width="164" height="82" rx="12" fill="#f3e8ff" stroke="' + PURPLE + '" stroke-width="2.5"/>' +
      bi(292, 166, '4. THỬ LẠI', '4. CHECK', { size: 20, weight: 800, fill: PURPLE, anchor: 'middle' }),
      256
    );
  }

  function figPracticeLess() {
    /* Sáng = 25 (250 px, 10 px/cốc), Chiều = 25 - 7 = 18 (180 px) */
    var x0 = 112, sc = 10;
    return card(
      '<rect x="10" y="10" width="380" height="202" rx="14" fill="#f8fafc" stroke="#94a3b8" stroke-width="2"/>' +
      bi(58, 52, 'SÁNG', 'AM', { size: 18, weight: 800, fill: BLUE, anchor: 'middle' }) +
      bar(x0, 38, 25 * sc, 34, '#dbeafe', BLUE, '25') +
      bi(58, 112, 'CHIỀU', 'PM', { size: 18, weight: 800, fill: ORANGE, anchor: 'middle' }) +
      bar(x0, 98, 18 * sc, 34, '#fed7aa', ORANGE, '?') +
      '<rect x="' + (x0 + 18 * sc) + '" y="98" width="' + (7 * sc) + '" height="34" rx="6" fill="none" stroke="' + MUTED + '" stroke-width="2.5" stroke-dasharray="6 4"/>' +
      '<text x="' + (x0 + 21.5 * sc) + '" y="122" text-anchor="middle" font-size="18" font-weight="800" fill="' + MUTED + '">−7</text>' +
      bi(200, 166, 'CẢ NGÀY = ?', 'ALL DAY = ?', { size: 20, weight: 800, fill: GREEN, anchor: 'middle' }),
      222
    );
  }

  function figConnectMulDiv() {
    /* Tổ 1 = 28 cây, 4 phần bằng nhau (4 x 54 = 216 px), số 28 ghi ngay sau thanh; Tổ 2 = giảm đi 4 lần = 1 phần (54 px), chưa ghi số */
    var x0 = 108, u = 54;
    return card(
      '<rect x="10" y="10" width="380" height="202" rx="14" fill="#f0fdf4" stroke="#16a34a" stroke-width="2"/>' +
      bi(56, 52, 'TỔ 1', 'TEAM 1', { size: 18, weight: 800, fill: BLUE, anchor: 'middle' }) +
      bar(x0, 38, u, 34, '#dbeafe', BLUE, '') + bar(x0 + u, 38, u, 34, '#dbeafe', BLUE, '') +
      bar(x0 + 2 * u, 38, u, 34, '#dbeafe', BLUE, '') + bar(x0 + 3 * u, 38, u, 34, '#dbeafe', BLUE, '') +
      '<text x="' + (x0 + 4 * u + 26) + '" y="62" text-anchor="middle" font-size="18" font-weight="800" fill="' + INK + '">28</text>' +
      bi(56, 112, 'TỔ 2', 'TEAM 2', { size: 18, weight: 800, fill: GREEN, anchor: 'middle' }) +
      bar(x0, 98, u, 34, '#bbf7d0', GREEN, '?') +
      bi(200, 166, 'CẢ HAI TỔ = ? CÂY', 'BOTH TEAMS = ? TREES', { size: 20, weight: 800, fill: GREEN, anchor: 'middle' }),
      222
    );
  }

  function figConnectExpr() {
    return card(
      '<rect x="10" y="10" width="380" height="212" rx="14" fill="#eff6ff" stroke="#2563eb" stroke-width="2"/>' +
      '<rect x="24" y="28" width="174" height="106" rx="12" fill="#ffffff" stroke="' + BLUE + '" stroke-width="2.5"/>' +
      '<text x="111" y="72" text-anchor="middle" font-size="18" font-weight="800" fill="' + BLUE + '">1) 15 + 13 = 28</text>' +
      '<text x="111" y="108" text-anchor="middle" font-size="18" font-weight="800" fill="' + GREEN + '">2) 28 : 4 = ?</text>' +
      '<path d="M206,80 L232,80 M224,73 L232,80 L224,87" fill="none" stroke="' + MUTED + '" stroke-width="3.5" stroke-linecap="round"/>' +
      '<rect x="240" y="28" width="136" height="106" rx="12" fill="#f3e8ff" stroke="' + PURPLE + '" stroke-width="2.5"/>' +
      '<text x="308" y="94" text-anchor="middle" font-size="34" font-weight="800" fill="' + PURPLE + '">?</text>' +
      bi(200, 166, 'HAI BƯỚC → BIỂU THỨC', 'TWO STEPS → EXPRESSION', { size: 20, weight: 800, fill: INK, anchor: 'middle' }),
      232
    );
  }

  KL.registerLesson({
    id: 'm3-two-step',
    version: 2,
    minutes: 25,
    summary: q(
      'Vì sao có bài toán con không thể tính ra đáp số ngay bằng một phép tính mà phải qua bước trung gian?',
      'Why do some word problems need a hidden first step before you can find the final answer?'
    ),
    terms: [
      {
        vi: 'Bài toán hai bước tính',
        en: 'Two-step word problem',
        note: q('Bài toán phải tính một số trung gian ở bước 1 rồi mới tìm đáp số ở bước 2.', 'A problem where step 1 finds a missing value needed for step 2.')
      },
      {
        vi: 'Sơ đồ đoạn thẳng',
        en: 'Bar / segment diagram',
        note: q('Hình vẽ các đoạn thẳng theo đúng tỉ lệ để nhìn rõ mối quan hệ giữa các số.', 'Scaled bars that show how the numbers relate to each other.')
      },
      {
        vi: 'Bước trung gian (câu hỏi phụ)',
        en: 'Intermediate step',
        note: q('Điều đề bài chưa cho sẵn nhưng cần tính trước khi trả lời câu hỏi chính.', 'The hidden value you must find first before answering the main question.')
      }
    ],
    videos: [
      { kind: 'video', lang: 'vi', source: 'Toán Trực Quan', verified: '2026-12-16', title: q('Sơ đồ đoạn thẳng cho bài toán hai bước', 'Bar models for two-step problems'), url: 'https://www.youtube.com/watch?v=Lnn7gWIWJjg' },
      { kind: 'video', lang: 'vi', source: 'Học trực tuyến OLM', verified: '2026-12-16', title: q('Tìm câu hỏi phụ và trình bày lời giải', 'Finding the middle question and writing the solution'), url: 'https://www.youtube.com/watch?v=SkUGOUgsvpc' },
      { kind: 'video', lang: 'vi', source: 'VietJack Tiểu học & THCS', verified: '2026-12-16', title: q('Tóm tắt và giải các dạng toán hai bước', 'Summarising and solving two-step problems'), url: 'https://www.youtube.com/watch?v=3lmuFXEDFto' },
      { kind: 'search', lang: 'en', source: 'YouTube', title: q('Giải toán hai bước bằng sơ đồ thanh (EN)', 'Two-step word problems with bar models Grade 3'), url: search('two step word problems bar model grade 3') },
      { kind: 'search', lang: 'en', source: 'YouTube', title: q('Chiến lược giải toán có lời văn lớp 3 (EN)', 'How to solve two-step math word problems'), url: search('how to solve two step word problems 3rd grade') }
    ],
    steps: {
      hook: {
        scenario: q(
          'Can thứ nhất đựng 12 lít nước. Can thứ hai đựng nhiều hơn can thứ nhất 5 lít. Mẹ hỏi cả hai can đựng tất cả bao nhiêu lít nước.',
          'Can 1 holds 12 L of water. Can 2 holds 5 L more than Can 1. Mum asks how many litres both cans hold in total.'
        ),
        figure: {
          svg: figHook(),
          alt: q('Sơ đồ đoạn thẳng: Can 1 dài 12 L, Can 2 dài hơn 5 L, dấu móc hỏi tổng cả hai can.', 'Bar model showing Can 1 as 12 L, Can 2 as 12 L plus 5 L, and a bracket asking for the total.')
        },
        prompt: q('Trước khi tính tổng số lít nước của cả hai can, con cần tìm điều gì trước?', 'Before finding the total litres in both cans, what must you find first?'),
        options: [
          { text: q('Tính ngay 12 + 5 = 17 lít là ra tổng cả hai can.', 'Compute 12 + 5 = 17 L to get both cans right away.') },
          { text: q('Tìm số lít nước ở can thứ hai trước (12 + 5 = 17 lít).', 'Find the water in Can 2 first (12 + 5 = 17 L).') },
          { text: q('Lấy 12 trừ đi 5 để biết can thứ nhất còn lại bao nhiêu.', 'Subtract 5 from 12 to see what is left in Can 1.') }
        ],
        answer: 1,
        reveal: q(
          '12 + 5 = 17 lít mới chỉ là số lít nước của **can thứ hai** (bước 1). Muốn biết cả hai can, con phải làm tiếp bước 2: 12 + 17 = 29 lít.',
          '12 + 5 = 17 L is only **Can 2** (step 1). To find both cans, you still need step 2: 12 + 17 = 29 L.'
        )
      },
      explore: {
        intro: q('Con hãy chọn từng đề toán, tìm câu hỏi phụ rồi ghép đúng phép tính cho Bước 1 và Bước 2 nhé.', 'Pick each problem, choose the hidden first question, then match the right operations for Step 1 and Step 2.'),
        widget: 'm3-two-step/two-step-builder',
        tasks: [
          { id: 't-more', auto: true, text: q('Xếp đúng 2 bước bài “Hai can nước” (nhiều hơn)', 'Solve the “Two water cans” (more than) problem') },
          { id: 't-times', auto: true, text: q('Xếp đúng 2 bước bài “Hai ngăn sách” (gấp lên)', 'Solve the “Two bookshelves” (times as many) problem') },
          { id: 't-less', auto: true, text: q('Xếp đúng 2 bước bài “Bán bánh mì” (ít hơn)', 'Solve the “Selling buns” (fewer than) problem') },
          { id: 't-share', auto: true, text: q('Xếp đúng 2 bước bài “Chia đều nhãn dán” (gộp rồi chia)', 'Solve the “Sharing stickers” (combine then share) problem') }
        ]
      },
      why: {
        blocks: [
          { type: 'text', text: q('Vẽ **sơ đồ đoạn thẳng** để tìm phần ẩn ở **bước 1**, rồi tính đáp số ở **bước 2**.', 'Draw a **bar model** to find the hidden value in **Step 1**, then solve **Step 2**.') },
          {
            type: 'chain',
            title: q('Quy trình giải bài toán bằng hai bước tính', 'Step-by-step plan for two-step problems'),
            items: [
              {
                svg: figChainStep1(),
                alt: q('Bước 1 tìm số lít nước ở can thứ hai: 12 + 5 = 17 lít.', 'Step 1 finds Can 2: 12 + 5 = 17 L.'),
                text: q('Bước 1 tìm số ẩn: 12 + 5 = 17 L.', 'Step 1 finds Can 2: 12 + 5 = 17 L.')
              },
              {
                svg: figChainStep2(),
                alt: q('Bước 2 cộng can 1 và can 2: 12 + 17 = 29 lít.', 'Step 2 adds Can 1 and Can 2: 12 + 17 = 29 L.'),
                text: q('Bước 2 tìm tổng: 12 + 17 = 29 L.', 'Step 2 finds total: 12 + 17 = 29 L.')
              },
              {
                svg: figChainTimes(),
                alt: q('Sơ đồ gấp 3 lần: ngăn trên 8 quyển, ngăn dưới 3 phần bằng nhau là 24 quyển, tổng 32 quyển.', 'Times-3 bar model: top shelf 8 books, bottom shelf 3 equal parts of 8 = 24, total 32.'),
                text: q('Bài “gấp lên”: bước 1 nhân, bước 2 cộng.', 'For “times as many”: multiply first, then add.')
              }
            ]
          },
          {
            type: 'callout',
            kind: 'myth',
            text: q('**“Xong bước 1 là ghi Đáp số.”** Sai! Luôn đọc lại câu hỏi xem con đã tính bước 2 chưa.', '**“Stop after Step 1.”** No! Always re-read the question to make sure you finished Step 2.')
          },
          {
            type: 'check',
            question: {
              id: 'm3ts-c1',
              type: 'mcq',
              kind: 'explain',
              prompt: q('Rổ A có 15 cam, rổ B ít hơn 4 cam. Hai bước nào tìm tổng số cam?', 'Basket A has 15 oranges, Basket B has 4 fewer. Which two steps find the total?'),
              options: [
                {
                  text: q('Bước 1: 15 − 4 = 11 (quả); Bước 2: 15 + 11 = 26 (quả).', 'Step 1: 15 − 4 = 11; Step 2: 15 + 11 = 26.'),
                  feedback: q('Chính xác! Rổ B có 11 quả, rồi cộng với 15 quả ở rổ A được 26 quả.', 'Right! Basket B has 11 oranges, plus 15 in Basket A makes 26.'),
                  correct: true
                },
                {
                  text: q('Bước 1: 15 + 4 = 19 (quả); Bước 2: 15 + 19 = 34 (quả).', 'Step 1: 15 + 4 = 19; Step 2: 15 + 19 = 34.'),
                  feedback: q('Đề nói rổ B **ít hơn** rổ A 4 quả nên bước 1 phải trừ (15 − 4), không phải cộng.', 'Basket B has 4 **fewer**, so Step 1 subtracts (15 − 4), not adds.'),
                  correct: false
                },
                {
                  text: q('Bước 1: 15 − 4 = 11 (quả); Bước 2: 11 + 4 = 15 (quả).', 'Step 1: 15 − 4 = 11; Step 2: 11 + 4 = 15.'),
                  feedback: q('Lấy 11 + 4 chỉ quay lại số cam của rổ A; muốn tính cả hai rổ phải lấy 15 + 11.', '11 + 4 just goes back to Basket A; total of both baskets is 15 + 11.'),
                  correct: false
                }
              ],
              explain: q('Tìm số cam rổ B bằng phép trừ (15 − 4 = 11), rồi cộng hai rổ (15 + 11 = 26).', 'Find Basket B by subtracting (15 − 4 = 11), then add both baskets (15 + 11 = 26).')
            }
          }
        ]
      },
      summary: {
        figure: {
          svg: figSummary(),
          alt: q('Bốn bước giải toán hai bước: 1 vẽ sơ đồ, 2 tính bước 1, 3 tính bước 2, 4 thử lại đáp số.', 'Four-step guide: 1 bar model, 2 step 1, 3 step 2, 4 check.')
        },
        links: [
          {
            lesson: 'm3-mul-div',
            note: q('Phép nhân và chia trong bảng giúp con tính nhanh bước “gấp lên” hoặc “chia đều”.', 'Times tables help you compute the “times as many” or “share equally” step smoothly.')
          },
          {
            lesson: 'm3-expressions',
            note: q('Con có thể gộp hai bước tính thành một biểu thức số có dấu ngoặc khi cần.', 'You can combine two steps into a single numeric expression with brackets.')
          }
        ],
        keyPoints: [
          { svg: figChainStep1(), alt: q('Bước 1 tìm số trung gian', 'Step 1 hidden value'), text: q('Tìm số chưa biết ở Bước 1.', 'Find the missing value in Step 1.') },
          { svg: figChainStep2(), alt: q('Bước 2 tìm đáp số chính', 'Step 2 final answer'), text: q('Dùng Bước 1 để tính Bước 2.', 'Use Step 1 to solve Step 2.') },
          { svg: figChainTimes(), alt: q('Sơ đồ đoạn thẳng', 'Bar diagram'), text: q('Vẽ sơ đồ để chọn đúng phép tính.', 'Draw bars to pick the right sign.') }
        ]
      },
      practice: {
        questions: [
          {
            id: 'm3ts-p1',
            type: 'mcq',
            kind: 'explain',
            prompt: q('Hộp xanh có 14 viên bi. Hộp đỏ có nhiều hơn hộp xanh 6 viên bi. Vì sao phép tính 14 + 6 chưa trả lời được câu hỏi “Cả hai hộp có bao nhiêu viên bi?”?', 'The blue box has 14 marbles. The red box has 6 more than the blue box. Why does 14 + 6 not answer “How many marbles in both boxes?”?'),
            options: [
              {
                text: q('Vì 14 + 6 mới là số bi của riêng hộp đỏ.', 'Because 14 + 6 only gives the red box.'),
                feedback: q('Đúng! 20 mới là số bi hộp đỏ; còn phải cộng thêm 14 viên của hộp xanh thành 34 viên.', 'Right! 20 is just the red box; you still add 14 from the blue box to get 34.'),
                correct: true
              },
              {
                text: q('Vì đề bài có chữ “nhiều hơn” nên phải dùng phép nhân.', 'Because “more than” requires multiplication.'),
                feedback: q('“Nhiều hơn 6 viên” dùng phép cộng (+ 6), còn “gấp 6 lần” mới dùng phép nhân.', '“6 more” uses addition (+ 6); only “6 times” uses multiplication.'),
                correct: false
              },
              {
                text: q('Vì 14 + 6 bằng 20 là số chẵn nên chưa đúng.', 'Because 14 + 6 = 20 is an even number.'),
                feedback: q('Đáp số có thể là số chẵn hay lẻ; lỗi ở đây là mới làm xong Bước 1.', 'Answers can be even or odd; the issue is stopping after Step 1.'),
                correct: false
              }
            ],
            explain: q('14 + 6 = 20 mới là bước 1 (số bi hộp đỏ); bước 2 cần tính 14 + 20 = 34 viên bi.', '14 + 6 = 20 is only Step 1 (red box); Step 2 computes 14 + 20 = 34 marbles.')
          },
          {
            id: 'm3ts-p2',
            type: 'mcq',
            kind: 'find-error',
            prompt: q('Minh giải bài: “Thùng 1 có 16 kg gạo, thùng 2 có ít hơn thùng 1 là 5 kg. Hỏi cả hai thùng có bao nhiêu ki-lô-gam gạo?” Minh viết: 16 − 5 = 11 (kg) rồi ghi ngay Đáp số: 11 kg. Minh mắc lỗi gì?', 'Minh solves: “Bin 1 has 16 kg rice, Bin 2 has 5 kg less than Bin 1. Total kg in both bins?” Minh writes 16 − 5 = 11 kg and stops. What is his mistake?'),
            options: [
              {
                text: q('Minh trừ sai: 16 − 5 phải bằng 12 kg.', 'Minh subtracted wrong: 16 − 5 is 12 kg.'),
                feedback: q('16 − 5 = 11 là đúng rồi. Con đọc lại đề xem Minh còn thiếu bước nào nữa nhé.', '16 − 5 = 11 is right. Reread the question to see which step Minh left out.'),
                correct: false
              },
              {
                text: q('Minh quên Bước 2: chưa cộng hai thùng.', 'Minh skipped Step 2: adding both bins.'),
                feedback: q('Chính xác! 11 kg mới là gạo ở thùng 2; cả hai thùng có 16 + 11 = 27 kg.', 'Exactly! 11 kg is only Bin 2; both bins have 16 + 11 = 27 kg.'),
                correct: true
              },
              {
                text: q('Minh phải lấy 16 + 5 ở bước 1 mới đúng.', 'Minh should have added 16 + 5 in step 1.'),
                feedback: q('Thùng 2 ít hơn thùng 1 là 5 kg nên bước 1 lấy 16 − 5 là đúng rồi.', 'Bin 2 has 5 kg less, so 16 − 5 in Step 1 was right.'),
                correct: false
              }
            ],
            explain: q('Minh mới tìm được số gạo thùng 2 (11 kg) mà quên cộng với thùng 1 (16 + 11 = 27 kg).', 'Minh only found Bin 2 (11 kg) and forgot to add Bin 1 (16 + 11 = 27 kg).')
          },
          {
            id: 'm3ts-p3',
            type: 'numeric',
            kind: 'compute',
            prompt: q('Nhìn sơ đồ: buổi sáng quán bán được 25 cốc nước mía, buổi chiều bán ít hơn buổi sáng 7 cốc. Hỏi cả ngày quán bán được bao nhiêu cốc?', 'Look at the diagram: a stand sells 25 cups in the morning and 7 fewer in the afternoon. How many cups are sold all day?'),
            figure: {
              svg: figPracticeLess(),
              alt: q('Sơ đồ đoạn thẳng: buổi sáng 25 cốc, buổi chiều ngắn hơn 7 cốc, hỏi tổng cả ngày.', 'Bar model: morning 25 cups, afternoon 7 fewer, asking for the all-day total.')
            },
            answer: 43,
            tolerance: 0,
            unit: q('cốc', 'cups'),
            commonErrors: [
              { value: 18, feedback: q('18 cốc mới là số cốc bán buổi chiều (Bước 1). Con cộng thêm 25 cốc buổi sáng nhé.', '18 cups is only the afternoon (Step 1). Add the 25 morning cups.') },
              { value: 32, feedback: q('Con lấy 25 + 7 rồi. Buổi chiều bán **ít hơn** nên Bước 1 là 25 − 7 = 18, rồi 25 + 18 = 43.', 'You added 25 + 7. Afternoon had **fewer**, so Step 1 is 25 − 7 = 18, then 25 + 18 = 43.') }
            ],
            wrongFeedback: q('Bước 1 tìm buổi chiều: 25 − 7 = 18. Bước 2 tìm cả ngày: 25 + 18.', 'Step 1 afternoon: 25 − 7 = 18. Step 2 all day: 25 + 18.'),
            explain: q('Buổi chiều bán: 25 − 7 = 18 (cốc). Cả ngày bán: 25 + 18 = 43 (cốc).', 'Afternoon: 25 − 7 = 18 cups. All day: 25 + 18 = 43 cups.')
          },
          {
            id: 'm3ts-p4',
            type: 'mcq',
            kind: 'what-if',
            prompt: q('Hàng 1 trồng 9 cây, hàng 2 trồng gấp 3 lần hàng 1 (tổng 36 cây). Nếu đổi đề thành “hàng 2 trồng nhiều hơn hàng 1 là 3 cây”, tổng số cây thay đổi thế nào?', 'Row 1 has 9 trees and Row 2 has 3 times as many (36 in all). If we change “3 times” to “3 more”, how does the total change?'),
            options: [
              {
                text: q('Giảm xuống còn 21 cây.', 'It drops to 21 trees.'),
                feedback: q('Đúng! Khi đổi thành “nhiều hơn 3 cây”, hàng 2 có 9 + 3 = 12 cây, tổng là 9 + 12 = 21 cây.', 'Right! With “3 more”, Row 2 has 9 + 3 = 12 trees, so total is 9 + 12 = 21 trees.'),
                correct: true
              },
              {
                text: q('Vẫn giữ nguyên là 36 cây.', 'It stays at 36 trees.'),
                feedback: q('“Gấp 3 lần” là nhân 3 (27 cây), còn “nhiều hơn 3 cây” là cộng 3 (12 cây), nên tổng giảm đi.', '“3 times” multiplies by 3 (27), while “3 more” adds 3 (12), so the total drops.'),
                correct: false
              },
              {
                text: q('Tăng lên thành 39 cây.', 'It increases to 39 trees.'),
                feedback: q('12 cây ít hơn 27 cây nên tổng không thể tăng lên 39.', '12 is less than 27, so the total cannot increase to 39.'),
                correct: false
              }
            ],
            explain: q('Đổi “gấp 3 lần” thành “nhiều hơn 3 cây” làm hàng 2 còn 9 + 3 = 12 cây, tổng cả hai hàng là 9 + 12 = 21 cây.', 'Changing “3 times” to “3 more” gives Row 2 = 12 trees and total 9 + 12 = 21 trees.')
          },
          {
            id: 'm3ts-p5',
            type: 'mcq',
            kind: 'connect',
            prompt: q('Kết nối bài Nhân, chia trong bảng: Tổ 1 trồng 28 cây, Tổ 2 trồng số cây giảm đi 4 lần so với Tổ 1. Hỏi cả hai tổ trồng bao nhiêu cây?', 'Connecting to Times Tables: Team 1 plants 28 trees, and Team 2 plants 4 times fewer trees than Team 1. How many trees do both teams plant?'),
            figure: {
              svg: figConnectMulDiv(),
              alt: q('Sơ đồ đoạn thẳng: Tổ 1 là 4 phần bằng nhau, tất cả 28 cây; Tổ 2 là 1 phần, có dấu hỏi; hỏi tổng cả hai tổ.', 'Bar model: Team 1 is 4 equal parts, 28 trees in all; Team 2 is 1 part with a question mark; asking for the total.')
            },
            options: [
              {
                text: q('7 cây.', '7 trees.'),
                feedback: q('7 cây mới là số cây của riêng Tổ 2 (28 : 4 = 7). Con cộng thêm 28 cây của Tổ 1 nhé.', '7 is only Team 2 (28 ÷ 4 = 7). Add Team 1’s 28 trees too.'),
                correct: false
              },
              {
                text: q('35 cây.', '35 trees.'),
                feedback: q('Đúng! Tổ 2 trồng 28 : 4 = 7 cây; cả hai tổ trồng 28 + 7 = 35 cây.', 'Right! Team 2 plants 28 ÷ 4 = 7 trees; both teams plant 28 + 7 = 35 trees.'),
                correct: true
              },
              {
                text: q('52 cây.', '52 trees.'),
                feedback: q('Con lấy 28 − 4 = 24 rồi cộng 28. “Giảm đi 4 lần” phải chia cho 4 nhé.', 'You did 28 − 4 = 24 and added 28. “4 times fewer” means dividing by 4.'),
                correct: false
              }
            ],
            explain: q('Bước 1: 28 : 4 = 7 (cây của Tổ 2). Bước 2: 28 + 7 = 35 (cây của cả hai tổ).', 'Step 1: 28 ÷ 4 = 7 (Team 2). Step 2: 28 + 7 = 35 (both teams).')
          }
        ]
      },
      apply: {
        intro: q('Con hãy dùng cách giải hai bước để xử lí những việc thật ở lớp và ở nhà nhé.', 'Use two-step problem solving for real tasks at school and at home.'),
        questions: [
          {
            id: 'm3ts-a1',
            type: 'mcq',
            kind: 'real-world',
            prompt: q('Chuẩn bị đi dã ngoại, nhóm 1 mang 16 chai nước uống, nhóm 2 mang nhiều hơn nhóm 1 là 8 chai. Cả lớp có 38 bạn, mỗi bạn cần 1 chai để giữ đủ nước khi vận động ngoài trời. Cả hai nhóm mang có đủ không?', 'For a class outing, Group 1 brings 16 water bottles and Group 2 brings 8 more than Group 1. There are 38 students needing 1 bottle each to stay hydrated outdoors. Are there enough bottles?'),
            options: [
              {
                text: q('Đủ, vì có tất cả 40 chai (dư 2 chai).', 'Yes, there are 40 bottles in all (2 extra).'),
                feedback: q('Chính xác! Nhóm 2 mang 16 + 8 = 24 chai; cả hai nhóm có 16 + 24 = 40 chai, đủ cho 38 bạn.', 'Right! Group 2 brings 16 + 8 = 24; total is 16 + 24 = 40 bottles, enough for 38 students.'),
                correct: true
              },
              {
                text: q('Thiếu, vì chỉ có 24 chai cho 38 bạn.', 'No, there are only 24 bottles for 38 students.'),
                feedback: q('24 chai mới là số nước của nhóm 2; con quên cộng 16 chai của nhóm 1 rồi.', '24 bottles is only Group 2; do not forget Group 1’s 16 bottles.'),
                correct: false
              },
              {
                text: q('Thiếu, vì chỉ có 32 chai cho 38 bạn.', 'No, there are only 32 bottles for 38 students.'),
                feedback: q('Con kiểm tra lại phép cộng hai bước để tìm đúng tổng số chai của cả hai nhóm nhé.', 'Recheck your two-step addition to find the true total number of bottles for both groups.'),
                correct: false
              }
            ],
            explain: q('Nhóm 2 mang 16 + 8 = 24 chai. Cả hai nhóm mang 16 + 24 = 40 chai > 38 bạn, nên đủ nước uống.', 'Group 2 brings 16 + 8 = 24 bottles. Total 16 + 24 = 40 bottles > 38 students, so enough.')
          },
          {
            id: 'm3ts-a2',
            type: 'mcq',
            kind: 'connect',
            prompt: q('Kết nối bài Biểu thức số: Mai có 15 quyển vở, mẹ mua thêm 13 quyển nữa rồi chia đều tất cả cho 4 em nhỏ. Biểu thức nào gộp đúng hai bước giải của bài toán này?', 'Connecting to Expressions: Mai has 15 notebooks, Mum buys 13 more, and they share all of them equally among 4 younger cousins. Which expression matches the two steps?'),
            figure: {
              svg: figConnectExpr(),
              alt: q('Hai bước 15 + 13 = 28 rồi 28 : 4 = ?; mũi tên chỉ sang ô dấu hỏi: biểu thức cần tìm.', 'Two steps 15 + 13 = 28, then 28 ÷ 4 = ?; an arrow points to the question-mark box: the expression to find.')
            },
            options: [
              {
                text: q('(15 + 13) : 4', '(15 + 13) ÷ 4'),
                feedback: q('Đúng! Phải có dấu ngoặc để gộp tổng số vở (28 quyển) trước rồi mới chia cho 4.', 'Right! Brackets make sure we add all the notebooks (28) first, then divide by 4.'),
                correct: true
              },
              {
                text: q('15 + 13 : 4', '15 + 13 ÷ 4'),
                feedback: q('Không có ngoặc thì phép chia 13 : 4 làm trước, sai với đề bài chia tất cả vở.', 'Without brackets, 13 ÷ 4 happens first, which does not share all the notebooks.'),
                correct: false
              },
              {
                text: q('(15 − 13) : 4', '(15 − 13) ÷ 4'),
                feedback: q('Mẹ mua **thêm** 13 quyển nên bước 1 phải cộng (15 + 13), không phải trừ.', 'Mum buys 13 **more**, so Step 1 adds (15 + 13), not subtracts.'),
                correct: false
              }
            ],
            explain: q('Gộp hai bước 15 + 13 = 28 và 28 : 4 = 7 thành biểu thức (15 + 13) : 4 = 7 (quyển).', 'Combining 15 + 13 = 28 and 28 ÷ 4 = 7 gives (15 + 13) ÷ 4 = 7 notebooks.')
          },
          {
            id: 'm3ts-a3',
            type: 'open',
            kind: 'real-world',
            prompt: q('Con hãy viết đầy đủ bài giải gồm 2 bước tính cho đề sau: “Vườn nhà bà có 14 khóm hoa hồng. Số khóm hoa cúc gấp 2 lần số khóm hoa hồng. Hỏi vườn nhà bà có tất cả bao nhiêu khóm hoa?”', 'Write a complete two-step solution for: “Grandma’s garden has 14 rose bushes. There are twice as many daisy bushes as rose bushes. How many flower bushes are there in all?”'),
            points: [
              { vi: 'Bước 1 viết lời giải và phép tính số khóm hoa cúc: 14 × 2 = 28 (khóm).', en: 'Step 1 finds daisy bushes: 14 × 2 = 28 bushes.' },
              { vi: 'Bước 2 viết lời giải và phép tính tổng cả hai loại hoa: 14 + 28 = 42 (khóm).', en: 'Step 2 finds total flower bushes: 14 + 28 = 42 bushes.' },
              { vi: 'Ghi rõ Đáp số: 42 khóm hoa.', en: 'State the final answer clearly: 42 flower bushes.' }
            ],
            model: q(
              'Số khóm hoa cúc trong vườn nhà bà là: 14 × 2 = 28 (khóm). Số khóm hoa trong vườn nhà bà có tất cả là: 14 + 28 = 42 (khóm). Đáp số: 42 khóm hoa.',
              'Daisy bushes in the garden: 14 × 2 = 28 bushes. Total flower bushes in the garden: 14 + 28 = 42 bushes. Answer: 42 flower bushes.'
            ),
            explain: q('Trình bày rõ 2 dòng lời giải tương ứng với 2 bước tính và ghi đáp số ở cuối giúp bài giải mạch lạc, dễ kiểm tra.', 'Writing two clear lines for the two steps plus a final answer keeps the solution neat and easy to check.')
          }
        ]
      },
      review: {
        cards: [
          { id: 'm3ts-r1', front: q('Bước đầu tiên nên làm khi gặp bài toán hai bước là gì?', 'What should you do first for a two-step word problem?'), back: q('Đọc kĩ đề, vẽ sơ đồ đoạn thẳng và tìm câu hỏi phụ (bước trung gian).', 'Read carefully, draw a bar model, and spot the hidden first question.') },
          { id: 'm3ts-r2', front: q('“Nhiều hơn a đơn vị” và “Gấp a lần” khác nhau phép tính nào?', 'How do “a more” and “a times as many” differ?'), back: q('“Nhiều hơn” dùng phép cộng (+); “gấp lên” dùng phép nhân (×).', '“More” uses addition (+); “times as many” uses multiplication (×).') },
          { id: 'm3ts-r3', front: q('“Ít hơn a đơn vị” và “Giảm đi a lần” khác nhau phép tính nào?', 'How do “a fewer” and “a times less” differ?'), back: q('“Ít hơn” dùng phép trừ (−); “giảm đi … lần” dùng phép chia (:).', '“Fewer” uses subtraction (−); “times less” uses division (÷).') },
          { id: 'm3ts-r4', front: q('Lỗi hay gặp nhất khi giải bài toán hai bước là gì?', 'What is the most common mistake in two-step problems?'), back: q('Dừng lại ngay sau Bước 1 và ghi kết quả bước 1 làm đáp số.', 'Stopping after Step 1 and writing Step 1 as the final answer.') },
          { id: 'm3ts-r5', front: q('Can 1 có 12 L, can 2 nhiều hơn 5 L. Tổng hai can bằng mấy?', 'Can 1 has 12 L, Can 2 has 5 L more. What is the total?'), back: q('Bước 1: 12 + 5 = 17 L. Bước 2: 12 + 17 = 29 L.', 'Step 1: 12 + 5 = 17 L. Step 2: 12 + 17 = 29 L.') },
          { id: 'm3ts-r6', front: q('Muốn gộp hai bước “cộng trước rồi chia” thành biểu thức thì cần gì?', 'What do you need to combine “add first, then divide” into one expression?'), back: q('Đặt phép cộng vào trong dấu ngoặc, ví dụ (12 + 8) : 5.', 'Put the addition inside brackets, like (12 + 8) ÷ 5.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
