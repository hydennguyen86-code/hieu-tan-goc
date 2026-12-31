/* Lesson: m3-times-more-less — Gấp lên, giảm đi một số lần; số lớn gấp mấy lần số bé (Toán 3 tập một · Bài 24, 27, 39) */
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

  function bar(x, y, w, h, fill, stroke, label, textColor) {
    return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="6" fill="' + fill + '" stroke="' + stroke + '" stroke-width="2.5"/>' +
      '<text x="' + (x + w / 2) + '" y="' + (y + h / 2 + 7) + '" text-anchor="middle" font-size="18" font-weight="800" fill="' + (textColor || INK) + '">' + label + '</text>';
  }

  function figHook() {
    /* 6 cm (54 px) vs 6 x 3 = 18 cm (3 x 54 = 162 px) vs 6 + 3 = 9 cm (81 px) */
    var x0 = 138, sc = 13;
    return card(
      '<rect x="10" y="10" width="380" height="232" rx="14" fill="#f8fafc" stroke="#94a3b8" stroke-width="2"/>' +
      bi(68, 44, 'BAN ĐẦU', 'START', { size: 18, weight: 800, fill: BLUE, anchor: 'middle' }) +
      bar(x0, 34, 6 * sc, 34, '#dbeafe', BLUE, '6 cm', BLUE) +
      bi(68, 108, 'THÊM 3', 'ADD 3', { size: 18, weight: 800, fill: ORANGE, anchor: 'middle' }) +
      bar(x0, 98, 6 * sc, 34, '#dbeafe', BLUE, '6', BLUE) +
      bar(x0 + 6 * sc, 98, 3 * sc, 34, '#fed7aa', ORANGE, '+3', ORANGE) +
      bi(68, 172, 'GẤP 3 LẦN', '3 TIMES', { size: 18, weight: 800, fill: GREEN, anchor: 'middle' }) +
      bar(x0, 162, 6 * sc, 34, '#bbf7d0', GREEN, '6', GREEN) +
      bar(x0 + 6 * sc, 162, 6 * sc, 34, '#bbf7d0', GREEN, '6', GREEN) +
      bar(x0 + 12 * sc, 162, 6 * sc, 34, '#bbf7d0', GREEN, '6', GREEN),
      252
    );
  }

  function figChainScaleUp() {
    /* 5 -> x 4 = 20 (each part 64 px, 4 parts = 256 px) */
    var x0 = 72, u = 64;
    return card(
      '<rect x="10" y="10" width="380" height="218" rx="14" fill="#f0fdf4" stroke="#4ade80" stroke-width="2"/>' +
      bi(200, 34, 'GẤP 5 LÊN 4 LẦN', 'SCALE 5 UP 4 TIMES', { size: 19, weight: 800, fill: GREEN, anchor: 'middle' }) +
      bar(x0, 88, u, 38, '#bbf7d0', GREEN, '5', GREEN) +
      bar(x0 + u, 88, u, 38, '#bbf7d0', GREEN, '5', GREEN) +
      bar(x0 + 2 * u, 88, u, 38, '#bbf7d0', GREEN, '5', GREEN) +
      bar(x0 + 3 * u, 88, u, 38, '#bbf7d0', GREEN, '5', GREEN) +
      '<text x="200" y="172" text-anchor="middle" font-size="22" font-weight="800" fill="' + GREEN + '">5 × 4 = 20</text>',
      238
    );
  }

  function figChainScaleDown() {
    /* 24 reduced 4 times -> 6 (4 parts of 64 px = 256 px, highlight 1 part) */
    var x0 = 72, u = 64;
    return card(
      '<rect x="10" y="10" width="380" height="218" rx="14" fill="#fff7ed" stroke="#fb923c" stroke-width="2"/>' +
      bi(200, 34, 'GIẢM 24 ĐI 4 LẦN', 'REDUCE 24 BY 4 TIMES', { size: 19, weight: 800, fill: ORANGE, anchor: 'middle' }) +
      bar(x0, 88, u, 38, '#fed7aa', ORANGE, '6', ORANGE) +
      bar(x0 + u, 88, u, 38, '#f1f5f9', MUTED, '6', MUTED) +
      bar(x0 + 2 * u, 88, u, 38, '#f1f5f9', MUTED, '6', MUTED) +
      bar(x0 + 3 * u, 88, u, 38, '#f1f5f9', MUTED, '6', MUTED) +
      '<text x="200" y="172" text-anchor="middle" font-size="22" font-weight="800" fill="' + ORANGE + '">24 : 4 = 6</text>',
      238
    );
  }

  function figChainRatio() {
    /* 32 vs 8 -> 4 equal bars of 64 px vs 1 bar of 64 px */
    var x0 = 110, u = 64;
    return card(
      '<rect x="10" y="10" width="380" height="222" rx="14" fill="#faf5ff" stroke="#a855f7" stroke-width="2"/>' +
      bi(56, 48, 'SỐ BÉ', 'SMALL', { size: 18, weight: 800, fill: BLUE, anchor: 'middle' }) +
      bar(x0, 38, u, 34, '#dbeafe', BLUE, '8', BLUE) +
      bi(56, 110, 'SỐ LỚN', 'BIG', { size: 18, weight: 800, fill: PURPLE, anchor: 'middle' }) +
      bar(x0, 100, u, 34, '#f3e8ff', PURPLE, '8', PURPLE) +
      bar(x0 + u, 100, u, 34, '#f3e8ff', PURPLE, '8', PURPLE) +
      bar(x0 + 2 * u, 100, u, 34, '#f3e8ff', PURPLE, '8', PURPLE) +
      bar(x0 + 3 * u, 100, u, 34, '#f3e8ff', PURPLE, '8', PURPLE) +
      '<text x="200" y="180" text-anchor="middle" font-size="22" font-weight="800" fill="' + PURPLE + '">32 : 8 = 4</text>',
      242
    );
  }

  function figSummary() {
    return card(
      '<rect x="10" y="10" width="380" height="272" rx="14" fill="#f8fafc" stroke="#94a3b8" stroke-width="2"/>' +
      '<rect x="24" y="24" width="168" height="96" rx="12" fill="#dcfce7" stroke="' + GREEN + '" stroke-width="2.5"/>' +
      bi(108, 48, 'GẤP n LẦN', 'TIMES n', { size: 18, weight: 800, fill: GREEN, anchor: 'middle' }) +
      '<text x="108" y="106" text-anchor="middle" font-size="22" font-weight="800" fill="' + GREEN + '">x × n</text>' +
      '<rect x="208" y="24" width="168" height="96" rx="12" fill="#fff7ed" stroke="' + ORANGE + '" stroke-width="2.5"/>' +
      bi(292, 48, 'GIẢM n LẦN', 'DIVIDE BY n', { size: 18, weight: 800, fill: ORANGE, anchor: 'middle' }) +
      '<text x="292" y="106" text-anchor="middle" font-size="22" font-weight="800" fill="' + ORANGE + '">x : n</text>' +
      '<rect x="24" y="138" width="168" height="118" rx="12" fill="#f3e8ff" stroke="' + PURPLE + '" stroke-width="2.5"/>' +
      bi(108, 160, 'GẤP MẤY LẦN', 'HOW MANY ×', { size: 18, weight: 800, fill: PURPLE, anchor: 'middle' }) +
      bi(108, 220, 'LỚN : BÉ', 'BIG : SMALL', { size: 20, weight: 800, fill: PURPLE, anchor: 'middle' }) +
      '<rect x="208" y="138" width="168" height="118" rx="12" fill="#dbeafe" stroke="' + BLUE + '" stroke-width="2.5"/>' +
      bi(292, 160, 'THÊM / BỚT', 'ADD / SUB', { size: 18, weight: 800, fill: BLUE, anchor: 'middle' }) +
      '<text x="292" y="226" text-anchor="middle" font-size="22" font-weight="800" fill="' + BLUE + '">+ n  |  − n</text>',
      292
    );
  }

  function figPracticeRatio() {
    /* 45 vs 9 -> rope B is one solid bar 5 x 48 = 240 px long, no dividers: the child finds how many A fit */
    var x0 = 112, u = 48, bars = bar(x0, 98, 5 * u, 34, '#f3e8ff', PURPLE, '45 m', PURPLE);
    return card(
      '<rect x="10" y="10" width="380" height="218" rx="14" fill="#faf5ff" stroke="#a855f7" stroke-width="2"/>' +
      bi(56, 48, 'DÂY A', 'ROPE A', { size: 18, weight: 800, fill: BLUE, anchor: 'middle' }) +
      bar(x0, 38, u, 34, '#dbeafe', BLUE, '9 m', BLUE) +
      bi(56, 108, 'DÂY B', 'ROPE B', { size: 18, weight: 800, fill: PURPLE, anchor: 'middle' }) +
      bars +
      bi(200, 168, 'B GẤP A ? LẦN', 'B IS ? TIMES A', { size: 22, weight: 800, fill: PURPLE, anchor: 'middle' }),
      238
    );
  }

  function figConnectMulDiv() {
    /* 7 -> x 8 = 56 (8 bars of 36 px = 288 px) */
    var x0 = 56, u = 36, bars = '';
    for (var i = 0; i < 8; i++) {
      bars += bar(x0 + i * u, 88, u, 38, '#dcfce7', GREEN, '7', GREEN);
    }
    return card(
      '<rect x="10" y="10" width="380" height="218" rx="14" fill="#f0fdf4" stroke="#16a34a" stroke-width="2"/>' +
      bi(200, 34, 'GẤP 7 LÊN 8 LẦN', '7 SCALED UP 8 TIMES', { size: 19, weight: 800, fill: GREEN, anchor: 'middle' }) +
      bars +
      bi(200, 166, 'KỆ = ? BÚT', 'SHELF = ? PENCILS', { size: 22, weight: 800, fill: GREEN, anchor: 'middle' }),
      238
    );
  }

  function figConnectTwoStep() {
    /* Tuoi con = 8 (56 px), tuoi bo gap 4 lan = 32 (4 x 56 = 224 px), tong = 40 */
    var x0 = 124, u = 54;
    return card(
      '<rect x="10" y="10" width="380" height="222" rx="14" fill="#eff6ff" stroke="#2563eb" stroke-width="2"/>' +
      bi(66, 48, 'THÙNG A', 'BIN A', { size: 18, weight: 800, fill: BLUE, anchor: 'middle' }) +
      bar(x0, 38, u, 34, '#dbeafe', BLUE, '8', BLUE) +
      bi(66, 108, 'THÙNG B', 'BIN B', { size: 18, weight: 800, fill: GREEN, anchor: 'middle' }) +
      bar(x0, 98, u, 34, '#bbf7d0', GREEN, '8', GREEN) +
      bar(x0 + u, 98, u, 34, '#bbf7d0', GREEN, '8', GREEN) +
      bar(x0 + 2 * u, 98, u, 34, '#bbf7d0', GREEN, '8', GREEN) +
      bar(x0 + 3 * u, 98, u, 34, '#bbf7d0', GREEN, '8', GREEN) +
      bi(200, 162, 'TỔNG CẢ HAI THÙNG = ?', 'TOTAL IN BOTH BINS = ?', { size: 19, weight: 800, fill: INK, anchor: 'middle' }),
      242
    );
  }

  KL.registerLesson({
    id: 'm3-times-more-less',
    version: 3,
    minutes: 25,
    summary: q(
      'Vì sao “gấp 3 lần” lại khác hẳn “thêm 3”, còn “giảm 4 lần” lại khác hẳn “bớt 4”?',
      'Why is “3 times as many” completely different from “3 more”, and “4 times less” different from “4 fewer”?'
    ),
    terms: [
      {
        vi: 'Gấp một số lên một số lần',
        en: 'Scale up by n times',
        note: q('Lấy số đó nhân với số lần (× n), lặp lại cả thanh ban đầu đúng n lần.', 'Multiply the number by n (× n), repeating the whole bar n times.')
      },
      {
        vi: 'Giảm một số đi một số lần',
        en: 'Scale down by n times',
        note: q('Lấy số đó chia cho số lần (: n), chia thanh ban đầu thành n phần bằng nhau rồi lấy 1 phần.', 'Divide the number by n (÷ n), splitting the bar into n equal parts and keeping 1 part.')
      },
      {
        vi: 'Số lớn gấp mấy lần số bé',
        en: 'How many times as many',
        note: q('Lấy số lớn chia cho số bé (số lớn : số bé) để biết số bé nằm gọn mấy lần trong số lớn.', 'Divide the larger number by the smaller number (big ÷ small).')
      }
    ],
    videos: [
      { kind: 'video', lang: 'vi', source: 'Lớp Cô Giang', verified: '2026-12-16', title: q('Gấp một số lên nhiều lần', 'Making a number several times bigger'), url: 'https://www.youtube.com/watch?v=jlKlCtjhU-w' },
      { kind: 'video', lang: 'vi', source: 'Toán Trực Quan', verified: '2026-12-16', title: q('Sơ đồ đoạn thẳng: giảm đi số lần', 'Bar models for making a number smaller'), url: 'https://www.youtube.com/watch?v=-zLAt8-mLpo' },
      { kind: 'video', lang: 'vi', source: 'THẦY LIÊM', verified: '2026-12-16', title: q('Số lớn gấp mấy lần số bé', 'How many times bigger is the larger number'), url: 'https://www.youtube.com/watch?v=zn2Br1v6iu4' },
      { kind: 'search', lang: 'en', source: 'YouTube', title: q('So sánh nhân với so sánh cộng lớp 3 (EN)', 'Multiplicative vs additive comparison Grade 3'), url: search('multiplicative comparison vs additive comparison 3rd grade') },
      { kind: 'search', lang: 'en', source: 'YouTube', title: q('Giải toán gấp mấy lần bằng sơ đồ thanh (EN)', 'How many times as many bar model grade 3'), url: search('how many times as many bar model grade 3') }
    ],
    steps: {
      hook: {
        scenario: q(
          'Băng giấy xanh dài 6 cm. Cô giáo bảo cắt băng giấy đỏ dài **gấp 3 lần** băng giấy xanh. Minh định cộng thêm 3 cm thành 9 cm, còn Lan nhân 3 thành 18 cm.',
          'A blue strip is 6 cm long. The teacher asks for a red strip **3 times as long**. Minh wants to add 3 cm (9 cm), while Lan multiplies by 3 (18 cm).'
        ),
        figure: {
          svg: figHook(),
          alt: q('Sơ đồ so sánh 3 thanh: ban đầu 6 cm, thêm 3 thành 9 cm, gấp 3 lần gồm 3 đoạn 6 cm thành 18 cm.', 'Bar model comparing 6 cm, 6 + 3 = 9 cm, and 3 equal parts of 6 cm = 18 cm.')
        },
        prompt: q('Bạn nào cắt đúng độ dài băng giấy đỏ dài gấp 3 lần 6 cm?', 'Who cut the right length for a strip 3 times as long as 6 cm?'),
        options: [
          { text: q('Minh đúng, vì 6 + 3 = 9 cm.', 'Minh is right, because 6 + 3 = 9 cm.') },
          { text: q('Lan đúng, vì 6 × 3 = 18 cm.', 'Lan is right, because 6 × 3 = 18 cm.') },
          { text: q('Cả hai đều sai, phải lấy 6 : 3 = 2 cm.', 'Both are wrong; it should be 6 ÷ 3 = 2 cm.') }
        ],
        answer: 1,
        reveal: q(
          '**Lan đúng!** “Gấp 3 lần” nghĩa là lặp lại cả đoạn 6 cm đủ 3 lần: **6 × 3 = 18 cm**. Còn 6 + 3 = 9 cm chỉ là “dài thêm 3 cm”.',
          '**Lan is right!** “3 times as long” repeats the whole 6 cm bar 3 times: **6 × 3 = 18 cm**. Adding 6 + 3 = 9 cm is only “3 cm longer”.'
        )
      },
      explore: {
        intro: q('Con hãy chạy Máy gấp, giảm với các lệnh ×, :, +, − và mở tab So sánh để thấy thanh số co giãn khác nhau thế nào nhé.', 'Run the Scale Machine with ×, :, +, − and open the Compare tab to see how the bars stretch and shrink differently.'),
        widget: 'm3-times-more-less/scale-machine',
        tasks: [
          { id: 't-mul', auto: true, text: q('Dùng lệnh “Gấp n lần” (× n) và quan sát sơ đồ', 'Try “Times n” (× n) and watch the bar grow') },
          { id: 't-div', auto: true, text: q('Dùng lệnh “Giảm n lần” (: n) trên một số chia hết', 'Try “Divide by n” (÷ n) on an exact multiple') },
          { id: 't-contrast', auto: true, text: q('Thử lệnh “Thêm n” (+ n) hoặc “Bớt n” (− n) để so sánh', 'Try “Add n” (+ n) or “Subtract n” (− n) to contrast') },
          { id: 't-ratio', auto: true, text: q('Kiểm tra “Số lớn gấp mấy lần số bé” trong tab So sánh', 'Check “How many times as many” in the Compare tab') }
        ]
      },
      why: {
        blocks: [
          { type: 'text', text: q('Chữ **“lần”** gắn với **nhân, chia**; còn **thêm, bớt đơn vị** gắn với **cộng, trừ**.', 'The word **“times”** signals **multiply or divide**; **more or fewer units** signals **add or subtract**.') },
          {
            type: 'chain',
            title: q('Ba phép biến đổi và so sánh theo “số lần”', 'Three “times” operations at a glance'),
            items: [
              {
                svg: figChainScaleUp(),
                alt: q('Sơ đồ gấp 5 lên 4 lần thành 4 phần bằng nhau bằng 20.', 'Bar model scaling 5 up 4 times into 4 equal parts = 20.'),
                text: q('Gấp 5 lên 4 lần: 5 × 4 = 20.', 'Scale 5 up 4 times: 5 × 4 = 20.')
              },
              {
                svg: figChainScaleDown(),
                alt: q('Sơ đồ giảm 24 đi 4 lần bằng cách chia 4 phần lấy 1 phần là 6.', 'Bar model reducing 24 by 4 times into 4 parts, keeping 6.'),
                text: q('Giảm 24 đi 4 lần: 24 : 4 = 6.', 'Reduce 24 by 4 times: 24 ÷ 4 = 6.')
              },
              {
                svg: figChainRatio(),
                alt: q('Sơ đồ so sánh 32 với 8: 32 chứa đúng 4 đoạn 8 nên gấp 4 lần.', 'Bar model comparing 32 and 8: 32 holds four 8s, so 4 times.'),
                text: q('32 gấp 8 mấy lần: 32 : 8 = 4.', '32 compared to 8: 32 ÷ 8 = 4 times.')
              }
            ]
          },
          {
            type: 'callout',
            kind: 'myth',
            text: q('**“Giảm 24 đi 4 lần là 24 − 4 = 20.”** Sai! Có chữ **“lần”** phải chia: 24 : 4 = 6.', '**“Reduce 24 by 4 times is 24 − 4 = 20.”** No! “Times” means divide: 24 ÷ 4 = 6.')
          },
          {
            type: 'check',
            question: {
              id: 'm3tm-c1',
              type: 'mcq',
              kind: 'explain',
              prompt: q('Giảm 36 đi 4 lần được kết quả nào?', 'What do you get when you reduce 36 by 4 times?'),
              options: [
                {
                  text: q('9, vì 36 : 4 = 9.', '9, because 36 ÷ 4 = 9.'),
                  feedback: q('Chính xác! Chia 36 thành 4 phần bằng nhau, mỗi phần là 9.', 'Right! Split 36 into 4 equal parts; each part is 9.'),
                  correct: true
                },
                {
                  text: q('32, vì 36 − 4 = 32.', '32, because 36 − 4 = 32.'),
                  feedback: q('36 − 4 = 32 là “giảm đi 4 đơn vị”, còn “giảm đi 4 lần” phải chia cho 4.', '36 − 4 = 32 is “4 fewer”; “4 times less” divides by 4.'),
                  correct: false
                },
                {
                  text: q('144, vì 36 × 4 = 144.', '144, because 36 × 4 = 144.'),
                  feedback: q('36 × 4 là “gấp lên 4 lần”, ngược với “giảm đi 4 lần”.', '36 × 4 scales up 4 times, the opposite of reducing 4 times.'),
                  correct: false
                }
              ],
              explain: q('Muốn giảm một số đi 4 lần, ta lấy số đó chia cho 4: 36 : 4 = 9.', 'To reduce a number by 4 times, divide by 4: 36 ÷ 4 = 9.')
            }
          }
        ]
      },
      summary: {
        figure: {
          svg: figSummary(),
          alt: q('Bảng 4 ô phân biệt gấp n lần, giảm n lần, số lớn gấp mấy lần số bé, và thêm bớt n đơn vị.', 'Four-box chart contrasting times n, divide by n, big ÷ small, and add/subtract n.')
        },
        links: [
          {
            lesson: 'm3-mul-div',
            note: q('Mọi phép gấp lên, giảm đi hay so sánh gấp mấy lần đều dựa trên bảng nhân và bảng chia.', 'Scaling up, scaling down, and comparing ratios all rely on times tables.')
          },
          {
            lesson: 'm3-two-step',
            note: q('Gấp lên hoặc giảm đi một số lần thường là Bước 1 trong các bài toán hai bước.', 'Scaling up or down by n times is often Step 1 inside two-step problems.')
          }
        ],
        keyPoints: [
          { svg: figChainScaleUp(), alt: q('Gấp lên nhân n', 'Scale up multiplies'), text: q('Gấp n lần: lấy số đó × n.', 'Scale up n times: multiply by n.') },
          { svg: figChainScaleDown(), alt: q('Giảm đi chia n', 'Scale down divides'), text: q('Giảm n lần: lấy số đó : n.', 'Scale down n times: divide by n.') },
          { svg: figChainRatio(), alt: q('So sánh số lớn chia số bé', 'Ratio divides big by small'), text: q('Gấp mấy lần: số lớn : số bé.', 'How many times: big ÷ small.') }
        ]
      },
      practice: {
        questions: [
          {
            id: 'm3tm-p1',
            type: 'mcq',
            kind: 'find-error',
            prompt: q('Đề bài: “Con gà nặng 3 kg, con chó nặng 18 kg. Hỏi con chó nặng gấp mấy lần con gà?” Hùng viết: 18 − 3 = 15 (lần). Hùng sai ở đâu?', 'Problem: “A chicken weighs 3 kg and a dog weighs 18 kg. How many times heavier is the dog?” Hung writes 18 − 3 = 15 times. What is his mistake?'),
            options: [
              {
                text: q('Hùng dùng phép trừ thay vì chia; đúng là 18 : 3 = 6.', 'Hung subtracted, not divided; it is 18 ÷ 3 = 6.'),
                feedback: q('Chính xác! 18 − 3 = 15 kg là “nặng hơn mấy kg”, còn “nặng gấp mấy lần” phải lấy 18 : 3 = 6 lần.', 'Right! 18 − 3 = 15 kg is “how many kg heavier”; “how many times” is 18 ÷ 3 = 6 times.'),
                correct: true
              },
              {
                text: q('Hùng tính sai phép trừ 18 − 3; đúng là 16 (lần).', 'Hung subtracted wrong; 18 − 3 should be 16 times.'),
                feedback: q('18 − 3 = 15 không sai trừ. Con xem lại phép tính cho câu hỏi “gấp mấy lần” nhé.', '18 − 3 = 15 is not a subtraction slip. Check which operation answers how many times heavier.'),
                correct: false
              },
              {
                text: q('Hùng phải lấy 3 : 18 mới tìm được đúng số lần.', 'Hung should compute 3 ÷ 18 to find the times.'),
                feedback: q('Muốn biết số lớn gấp mấy lần số bé, con lấy số lớn chia cho số bé nhé.', 'To find how many times larger a number is, divide the larger number by the smaller one.'),
                correct: false
              }
            ],
            explain: q('Số lớn gấp mấy lần số bé = Số lớn : Số bé = 18 : 3 = 6 (lần).', 'How many times as heavy = Larger ÷ Smaller = 18 ÷ 3 = 6 times.')
          },
          {
            id: 'm3tm-p2',
            type: 'numeric',
            kind: 'compute',
            prompt: q('Nhìn sơ đồ: đoạn dây A dài 9 m, đoạn dây B dài 45 m. Hỏi đoạn dây B dài gấp mấy lần đoạn dây A?', 'Look at the diagram: Rope A is 9 m long and Rope B is 45 m long. How many times longer is Rope B than Rope A?'),
            figure: {
              svg: figPracticeRatio(),
              alt: q('Sơ đồ: dây A là một thanh ngắn 9 m, dây B là một thanh dài 45 m; hỏi B gấp A mấy lần.', 'Bar model: Rope A is a short 9 m bar, Rope B is one long 45 m bar. How many times as long as A is B?')
            },
            answer: 5,
            tolerance: 0,
            unit: q('lần', 'times'),
            commonErrors: [
              { value: 36, feedback: q('36 m là dây B dài **hơn** dây A 36 m (45 − 9). Đề hỏi **gấp mấy lần** nên lấy 45 : 9 = 5.', '36 m is how much **longer** (45 − 9). For **how many times**, divide 45 ÷ 9 = 5.') },
              { value: 6, feedback: q('Con thử lại bằng bảng nhân 9: 9 × 5 = 45, nên kết quả là 5 lần.', 'Check with the 9 times table: 9 × 5 = 45, so the answer is 5 times.') }
            ],
            wrongFeedback: q('Lấy độ dài dây lớn chia độ dài dây bé: 45 : 9.', 'Divide the longer rope by the shorter rope: 45 ÷ 9.'),
            explain: q('Đoạn dây B dài gấp đoạn dây A số lần là: 45 : 9 = 5 (lần).', 'Rope B is 45 ÷ 9 = 5 times as long as Rope A.')
          },
          {
            id: 'm3tm-p3',
            type: 'numeric',
            kind: 'compute',
            prompt: q('Một cửa hàng có 48 kg cam. Sau buổi sáng bán đi, số cam còn lại giảm đi 6 lần so với ban đầu. Hỏi cửa hàng còn lại bao nhiêu ki-lô-gam cam?', 'A shop starts with 48 kg of oranges. After the morning, the remaining oranges are 6 times less than at the start. How many kg remain?'),
            answer: 8,
            tolerance: 0,
            unit: q('kg', 'kg'),
            commonErrors: [
              { value: 42, feedback: q('42 kg là 48 − 6 (giảm 6 kg). Đề nói **giảm đi 6 lần** nên con lấy 48 : 6 = 8 kg.', '42 kg is 48 − 6 (6 kg less). **6 times less** means 48 ÷ 6 = 8 kg.') },
              { value: 288, feedback: q('288 là 48 × 6 (gấp lên 6 lần). Ở đây là **giảm đi 6 lần** nên chia 48 : 6 = 8.', '288 is 48 × 6 (scaling up). Here we **reduce 6 times**, so divide 48 ÷ 6 = 8.') }
            ],
            wrongFeedback: q('Giảm 48 đi 6 lần thì lấy 48 : 6.', 'To reduce 48 by 6 times, divide 48 ÷ 6.'),
            explain: q('Số cam còn lại là: 48 : 6 = 8 (kg).', 'Remaining oranges: 48 ÷ 6 = 8 kg.')
          },
          {
            id: 'm3tm-p4',
            type: 'mcq',
            kind: 'what-if',
            prompt: q('Bắt đầu từ số 12: nếu gấp lên 3 lần ta được 36, còn nếu thêm 3 đơn vị ta được 15. Kết quả “gấp 3 lần” lớn hơn kết quả “thêm 3” bao nhiêu đơn vị?', 'Starting from 12: scaling up 3 times gives 36, while adding 3 gives 15. How much greater is the “3 times” result than the “add 3” result?'),
            options: [
              {
                text: q('Lớn hơn 21 đơn vị (36 − 15 = 21).', 'Greater by 21 (36 − 15 = 21).'),
                feedback: q('Chính xác! Gấp 3 lần tăng nhanh hơn rất nhiều so với chỉ cộng thêm 3.', 'Right! Multiplying by 3 grows much faster than adding 3.'),
                correct: true
              },
              {
                text: q('Bằng nhau vì cả hai đều dùng số 3.', 'Equal because both use the number 3.'),
                feedback: q('12 × 3 = 36 khác hẳn 12 + 3 = 15. Con tìm hiệu hai kết quả này nhé.', '12 × 3 = 36 is very different from 12 + 3 = 15. Find the difference between them.'),
                correct: false
              },
              {
                text: q('Lớn hơn 3 đơn vị.', 'Greater by 3.'),
                feedback: q('Con hãy lấy kết quả gấp 3 lần trừ đi kết quả thêm 3 nhé.', 'Subtract the result of adding 3 from the result of multiplying by 3.'),
                correct: false
              }
            ],
            explain: q('12 × 3 = 36 và 12 + 3 = 15, nên chênh lệch là 36 − 15 = 21 đơn vị.', '12 × 3 = 36 and 12 + 3 = 15, so the difference is 36 − 15 = 21.')
          },
          {
            id: 'm3tm-p5',
            type: 'mcq',
            kind: 'connect',
            prompt: q('Kết nối bài Nhân, chia trong bảng: Một hộp có 7 chiếc bút màu. Số bút màu ở kệ trưng bày gấp 8 lần số bút trong một hộp. Hỏi kệ trưng bày có bao nhiêu chiếc bút màu?', 'Connecting to Times Tables: One box holds 7 coloured pencils. A display shelf holds 8 times as many. How many pencils are on the shelf?'),
            figure: {
              svg: figConnectMulDiv(),
              alt: q('Sơ đồ 8 phần bằng nhau, mỗi phần 7 chiếc bút màu.', 'Bar model showing 8 equal parts of 7 coloured pencils each.')
            },
            options: [
              {
                text: q('56 chiếc, vì 7 × 8 = 56.', '56 pencils, because 7 × 8 = 56.'),
                feedback: q('Đúng! Gấp 7 lên 8 lần dùng phép nhân: 7 × 8 = 56 chiếc.', 'Right! Scaling 7 up 8 times multiplies: 7 × 8 = 56 pencils.'),
                correct: true
              },
              {
                text: q('15 chiếc, vì 7 + 8 = 15.', '15 pencils, because 7 + 8 = 15.'),
                feedback: q('7 + 8 = 15 là “nhiều hơn 8 chiếc”. Với “gấp 8 lần”, con hãy dùng phép nhân nhé.', '7 + 8 = 15 means 8 more. For 8 times as many, use multiplication instead.'),
                correct: false
              },
              {
                text: q('49 chiếc, vì 7 × 7 = 49.', '49 pencils, because 7 × 7 = 49.'),
                feedback: q('Đề bài cho gấp 8 lần chứ không phải 7 lần, con tính lại phép nhân nhé.', 'The question says 8 times as many, not 7 times, so recalculate the multiplication.'),
                correct: false
              }
            ],
            explain: q('Số bút màu trên kệ trưng bày là: 7 × 8 = 56 (chiếc).', 'Pencils on the display shelf: 7 × 8 = 56 pencils.')
          }
        ]
      },
      apply: {
        intro: q('Con hãy áp dụng gấp lên, giảm đi và so sánh gấp mấy lần vào các tình huống thực tế nhé.', 'Apply scaling up, scaling down, and “how many times” comparisons to real life.'),
        questions: [
          {
            id: 'm3tm-a1',
            type: 'mcq',
            kind: 'real-world',
            prompt: q('Theo hướng dẫn vệ sinh phòng bệnh của Bộ Y tế và WHO, mỗi lần rửa tay với xà phòng nên kéo dài ít nhất 20 giây để làm sạch vi khuẩn. Bạn An rửa tay vội chỉ mất 5 giây. Hỏi thời gian rửa tay đúng chuẩn gấp mấy lần thời gian An vừa rửa?', 'Health guidelines from the Ministry of Health and WHO recommend washing hands with soap for at least 20 seconds. An washed quickly in 5 seconds. How many times longer is the recommended time?'),
            options: [
              {
                text: q('4 lần, vì 20 : 5 = 4.', '4 times, because 20 ÷ 5 = 4.'),
                feedback: q('Chính xác! Rửa tay đủ 20 giây dài gấp 4 lần 5 giây và giúp loại bỏ vi khuẩn hiệu quả hơn nhiều.', 'Right! 20 seconds is 4 times as long as 5 seconds and cleans germs far better.'),
                correct: true
              },
              {
                text: q('15 lần, vì 20 − 5 = 15.', '15 times, because 20 − 5 = 15.'),
                feedback: q('15 giây là thời gian dài hơn (20 − 5). Hỏi gấp mấy lần, con dùng phép chia nhé.', '15 seconds is how much longer (20 − 5). For how many times longer, use division.'),
                correct: false
              },
              {
                text: q('5 lần, vì 20 : 4 = 5.', '5 times, because 20 ÷ 4 = 5.'),
                feedback: q('Con chia 20 cho 5 (số giây An rửa) chứ không chia cho 4 nhé.', 'Divide 20 by 5 (An\'s washing time), not by 4.'),
                correct: false
              }
            ],
            explain: q('Thời gian rửa tay chuẩn gấp thời gian An rửa số lần là: 20 : 5 = 4 (lần).', 'Recommended wash time is 20 ÷ 5 = 4 times An’s wash time.')
          },
          {
            id: 'm3tm-a2',
            type: 'mcq',
            kind: 'connect',
            prompt: q('Kết nối bài Toán hai bước: Thùng A đựng 8 kg táo, thùng B đựng số táo gấp 4 lần thùng A. Hỏi cả hai thùng đựng tất cả bao nhiêu ki-lô-gam táo?', 'Connecting to Two-Step Problems: Bin A holds 8 kg of apples, and Bin B holds 4 times as many. How many kg of apples are in both bins?'),
            figure: {
              svg: figConnectTwoStep(),
              alt: q('Sơ đồ hai bước: thùng A là 1 phần 8 kg, thùng B là 4 phần 8 kg, hỏi tổng cả hai thùng.', 'Two-step bar model: Bin A is 1 part of 8 kg, Bin B is 4 parts of 8 kg, asking for total.')
            },
            options: [
              {
                text: q('40 kg.', '40 kg.'),
                feedback: q('Đúng! Bước 1 tìm thùng B: 8 × 4 = 32 kg. Bước 2 tính cả hai thùng: 8 + 32 = 40 kg.', 'Right! Step 1 Bin B: 8 × 4 = 32 kg. Step 2 total: 8 + 32 = 40 kg.'),
                correct: true
              },
              {
                text: q('32 kg.', '32 kg.'),
                feedback: q('32 kg mới là số táo ở riêng thùng B; con nhớ cộng thêm số táo thùng A nữa.', '32 kg is only crate B; remember to add the apples from crate A as well.'),
                correct: false
              },
              {
                text: q('20 kg.', '20 kg.'),
                feedback: q('Con lấy 8 + 4 = 12 rồi cộng 8. “Gấp 4 lần” phải nhân, rồi cộng hai thùng.', 'You did 8 + 4 = 12 then added 8 to get 20. Four times means multiply, then add both crates.'),
                correct: false
              }
            ],
            explain: q('Thùng B đựng: 8 × 4 = 32 (kg). Cả hai thùng đựng: 8 + 32 = 40 (kg).', 'Bin B: 8 × 4 = 32 kg. Both bins: 8 + 32 = 40 kg.')
          },
          {
            id: 'm3tm-a3',
            type: 'open',
            kind: 'real-world',
            prompt: q('Con hãy tự đặt một bài toán thực tế có dùng câu “giảm đi 3 lần” với số ban đầu là 27 (ví dụ số trang sách, số phút, hay số quả) và viết đầy đủ lời giải cho bài toán đó.', 'Write your own real-life word problem using “3 times less” starting from 27 (for example pages, minutes, or fruit), and write its full solution.'),
            points: [
              { vi: 'Đặt đề rõ ràng với số ban đầu 27 và cụm từ “giảm đi 3 lần”.', en: 'State a clear problem starting at 27 with “3 times less”.' },
              { vi: 'Dùng đúng phép chia 27 : 3 = 9 (không nhầm sang 27 − 3 = 24).', en: 'Use division 27 ÷ 3 = 9 (not subtraction 27 − 3 = 24).' },
              { vi: 'Ghi đủ đơn vị và đáp số.', en: 'Include units and the final answer.' }
            ],
            model: q(
              'Đề: Hôm qua Lan đọc 27 trang sách. Hôm nay số trang Lan đọc giảm đi 3 lần so với hôm qua. Hỏi hôm nay Lan đọc mấy trang? Giải: Số trang sách hôm nay Lan đọc là: 27 : 3 = 9 (trang). Đáp số: 9 trang sách.',
              'Problem: Yesterday Lan read 27 pages. Today she read 3 times fewer pages. How many pages did she read today? Solution: 27 ÷ 3 = 9 pages. Answer: 9 pages.'
            ),
            explain: q('Nhận diện đúng chữ “lần” giúp con chọn phép chia 27 : 3 = 9 thay vì phép trừ 27 − 3.', 'Spotting the word “times” ensures you divide 27 ÷ 3 = 9 instead of subtracting 27 − 3.')
          }
        ]
      },
      review: {
        cards: [
          { id: 'm3tm-r1', front: q('Muốn gấp một số lên n lần ta làm phép tính gì?', 'Which operation scales a number up by n times?'), back: q('Lấy số đó nhân với n (× n).', 'Multiply the number by n (× n).') },
          { id: 'm3tm-r2', front: q('Muốn giảm một số đi n lần ta làm phép tính gì?', 'Which operation scales a number down by n times?'), back: q('Lấy số đó chia cho n (: n).', 'Divide the number by n (÷ n).') },
          { id: 'm3tm-r3', front: q('Muốn biết số lớn gấp mấy lần số bé ta làm thế nào?', 'How do you find how many times bigger one number is than another?'), back: q('Lấy số lớn chia cho số bé (số lớn : số bé).', 'Divide the larger number by the smaller number (big ÷ small).') },
          { id: 'm3tm-r4', front: q('“Gấp 4 lần” và “Thêm 4 đơn vị” khác nhau thế nào?', 'How do “4 times as many” and “4 more” differ?'), back: q('“Gấp 4 lần” là × 4; “thêm 4 đơn vị” là + 4.', '“4 times” is × 4; “4 more” is + 4.') },
          { id: 'm3tm-r5', front: q('“Giảm 6 lần” và “Bớt 6 đơn vị” khác nhau thế nào?', 'How do “6 times less” and “6 fewer” differ?'), back: q('“Giảm 6 lần” là : 6; “bớt 6 đơn vị” là − 6.', '“6 times less” is ÷ 6; “6 fewer” is − 6.') },
          { id: 'm3tm-r6', front: q('Số 42 gấp số 7 mấy lần, và lớn hơn số 7 bao nhiêu đơn vị?', '42 is how many times 7, and how much more than 7?'), back: q('Gấp 6 lần (42 : 7 = 6); lớn hơn 35 đơn vị (42 − 7 = 35).', '6 times as big (42 ÷ 7 = 6); 35 more (42 − 7 = 35).') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
