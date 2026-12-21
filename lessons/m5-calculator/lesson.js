/* m5-calculator — Máy tính cầm tay hiện số này: tin được không? (Toán 5, CT GDPT 2018: sử dụng máy tính cầm tay).
 * Chỉ phủ cộng, trừ, nhân, chia số tự nhiên; không phủ phím % hay tỉ số phần trăm.
 * Khuôn riêng L-AGY-03 bài 3: hook.answer = 3 (trong 4 phương án), bố cục 2 + 4 + 4, summary lưới 2×2. */
(function (root) {
  'use strict';
  var KL = root.KL, T = KL.svg.t, card = KL.svg.card;
  var INK = '#1e293b', MUTED = '#64748b', BLUE = '#1d4ed8', PURPLE = '#6d28d9', GREEN = '#15803d', ORANGE = '#c2410c', RED = '#dc2626';

  function q(vi, en) { return { vi: vi, en: en }; }
  function search(text) { return 'https://www.youtube.com/results?search_query=' + encodeURIComponent(text); }

  /* ---------- Hook: 28 x 19 000 on calculator shows 5320000 (does NOT reveal 600 000 or 532 000) ---------- */
  var picHook = card(
    T(200, 28, 'Mua 28 quyển × 19 000 đ', '28 books × 19 000 dong', { size: 22, weight: 800, fill: INK }) +
    '<rect class="hook-lcd" x="34" y="68" width="332" height="72" rx="12" fill="#0f172a" stroke="#334155" stroke-width="2.5"/>' +
    '<text x="348" y="114" text-anchor="end" font-size="34" font-weight="800" fill="#86efac">5320000</text>' +
    T(200, 174, 'Tin được không?', 'Can we trust this?', { size: 24, weight: 800, fill: ORANGE }),
    218
  );

  /* ---------- Chain 1: Keys AC vs DEL and dot decimal on LCD ---------- */
  var picKeys = card(
    T(200, 28, 'Hai phím xoá khác nhau', 'Two different clear keys', { size: 22, weight: 800, fill: INK }) +
    '<rect class="key-ac" x="24" y="68" width="166" height="96" rx="12" fill="#fef2f2" stroke="' + RED + '" stroke-width="2.5"/>' +
    '<text x="107" y="104" text-anchor="middle" font-size="24" font-weight="800" fill="' + RED + '">AC / C</text>' +
    T(107, 136, 'Xoá hết về 0', 'Clear all to 0', { size: 22, weight: 700, fill: INK }) +
    '<rect class="key-del" x="210" y="68" width="166" height="96" rx="12" fill="#eff6ff" stroke="' + BLUE + '" stroke-width="2.5"/>' +
    '<text x="293" y="104" text-anchor="middle" font-size="24" font-weight="800" fill="' + BLUE + '">DEL / CE</text>' +
    T(293, 136, 'Xoá số cuối', 'Clear last', { size: 22, weight: 700, fill: INK }),
    194
  );

  var picNoSpace = card(
    T(200, 28, 'Màn hình không có dấu cách', 'Screen hides spaces', { size: 22, weight: 800, fill: INK }) +
    '<rect x="50" y="68" width="300" height="58" rx="10" fill="#0f172a"/>' +
    '<text x="330" y="107" text-anchor="end" font-size="30" font-weight="800" fill="#86efac">15000</text>' +
    T(200, 162, 'Tách 3 số: 15 000', 'Group by 3: 15 000', { size: 22, weight: 800, fill: BLUE }),
    208
  );

  var picDotComma = card(
    T(200, 28, 'Dấu chấm máy = dấu phẩy Việt', 'Screen dot = VN comma', { size: 22, weight: 800, fill: INK }) +
    '<rect x="26" y="72" width="150" height="62" rx="10" fill="#0f172a"/>' +
    '<text x="101" y="113" text-anchor="middle" font-size="30" font-weight="800" fill="#86efac">6.5</text>' +
    '<text x="200" y="112" text-anchor="middle" font-size="28" font-weight="800" fill="' + PURPLE + '">→</text>' +
    '<rect x="224" y="72" width="150" height="62" rx="10" fill="#f5f3ff" stroke="' + PURPLE + '" stroke-width="2.5"/>' +
    T(299, 108, '6,5', '6.5', { size: 30, weight: 800, fill: PURPLE }) +
    T(200, 168, 'Không đọc thành 65!', 'Never read as 65!', { size: 22, weight: 800, fill: RED }),
    214
  );

  /* ---------- Chain 2: Estimate to catch typos & division remainder (19 ÷ 5 = 3.8, rem 4) ---------- */
  // Proportional bars: estimate 800 -> 28 px, typo 7790 -> 272.65 px (exact 10:1 visual shock! 800/8000*280=28, 7790/8000*280=272.65)
  var picEstCheck = card(
    T(200, 28, '41 × 19: ước lượng ~800', '41 × 19: estimate ~800', { size: 22, weight: 800, fill: INK }) +
    T(54, 92, 'Ước', 'Est.', { size: 22, weight: 800, fill: GREEN }) +
    '<rect class="est-bar" x="104" y="70" width="28" height="32" rx="4" fill="#bbf7d0" stroke="' + GREEN + '" stroke-width="2"/>' +
    '<text x="168" y="94" text-anchor="middle" font-size="22" font-weight="800" fill="' + GREEN + '">800</text>' +
    T(54, 148, 'Máy', 'Calc', { size: 22, weight: 800, fill: RED }) +
    '<rect class="err-bar" x="104" y="126" width="272.65" height="32" rx="4" fill="#fee2e2" stroke="' + RED + '" stroke-width="2"/>' +
    '<text x="240" y="150" text-anchor="middle" font-size="22" font-weight="800" fill="' + RED + '">7790 (×10!)</text>',
    194
  );

  var picDivDec = card(
    T(200, 28, '19 : 5 trên máy hiện 3.8', '19 ÷ 5 shows 3.8', { size: 22, weight: 800, fill: INK }) +
    '<rect x="70" y="68" width="260" height="58" rx="10" fill="#0f172a"/>' +
    '<text x="310" y="108" text-anchor="end" font-size="30" font-weight="800" fill="#86efac">3.8</text>' +
    T(200, 162, '.8 không phải là số dư!', '.8 is not the remainder!', { size: 22, weight: 800, fill: RED }),
    208
  );

  var picDivRem = card(
    T(200, 28, 'Tìm số dư bằng nhân ngược', 'Find remainder backwards', { size: 22, weight: 800, fill: GREEN }) +
    '<rect x="26" y="68" width="348" height="52" rx="10" fill="#eff6ff" stroke="' + BLUE + '" stroke-width="2"/>' +
    '<text x="200" y="102" text-anchor="middle" font-size="22" font-weight="800" fill="' + BLUE + '">3 × 5 = 15</text>' +
    '<rect x="26" y="130" width="348" height="52" rx="10" fill="#f0fdf4" stroke="' + GREEN + '" stroke-width="2"/>' +
    T(200, 156, '19 − 15 = 4 (dư 4)', '19 − 15 = 4 (rem 4)', { size: 22, weight: 800, fill: GREEN }),
    204
  );

  /* ---------- Connect figure (m5ca-p3): LCD 14.5 -> Vietnamese notebook ? (NO lesson ID shown! Rule 92) ---------- */
  var picConnect = card(
    T(200, 28, 'Bài trước: Số thập phân', 'Earlier: Decimals', { size: 22, weight: 800, fill: BLUE }) +
    '<rect x="50" y="66" width="300" height="56" rx="10" fill="#0f172a"/>' +
    '<text x="328" y="104" text-anchor="end" font-size="30" font-weight="800" fill="#86efac">14.5</text>' +
    '<path d="M200,128 V154 M193,146 L200,154 L207,146" fill="none" stroke="' + MUTED + '" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/>' +
    '<rect x="50" y="160" width="300" height="54" rx="10" fill="#f5f3ff" stroke="' + PURPLE + '" stroke-width="2.5"/>' +
    T(200, 186, 'Viết vào vở: ?', 'In notebook: ?', { size: 22, weight: 800, fill: PURPLE }),
    234
  );

  /* ---------- Summary map: 2x2 grid of 4 rounded tiles + top title pill (400 x 450) ---------- */
  var figMap = (function () {
    var s = '<svg viewBox="0 0 400 450" xmlns="http://www.w3.org/2000/svg"><rect width="400" height="450" rx="16" fill="#f8fafc"/>';
    s += '<rect x="52" y="14" width="296" height="56" rx="28" fill="#ede9fe" stroke="' + PURPLE + '" stroke-width="3"/>';
    s += T(200, 38, 'Dùng máy tính khéo', 'Smart calculator use', { size: 22, weight: 800, fill: PURPLE });

    // Tile 1 (top-left)
    s += '<rect class="sum-tile" x="14" y="86" width="178" height="168" rx="14" fill="#fef2f2" stroke="' + RED + '" stroke-width="2.5"/>';
    s += T(103, 122, 'Phím xoá', 'Clear keys', { size: 22, weight: 800, fill: RED });
    s += T(103, 178, 'AC: xoá hết', 'AC: all', { size: 22, weight: 700, fill: INK });
    s += T(103, 224, 'DEL: số cuối', 'DEL: last', { size: 22, weight: 700, fill: INK });

    // Tile 2 (top-right)
    s += '<rect class="sum-tile" x="208" y="86" width="178" height="168" rx="14" fill="#eff6ff" stroke="' + BLUE + '" stroke-width="2.5"/>';
    s += T(297, 122, 'Màn hình', 'Display', { size: 22, weight: 800, fill: BLUE });
    s += T(297, 178, '6.5 → 6,5', '6.5 = 6.5', { size: 22, weight: 800, fill: INK });
    s += T(297, 224, 'Đếm đủ số 0', 'Count zeros', { size: 22, weight: 700, fill: INK });

    // Tile 3 (bottom-left)
    s += '<rect class="sum-tile" x="14" y="268" width="178" height="168" rx="14" fill="#f0fdf4" stroke="' + GREEN + '" stroke-width="2.5"/>';
    s += T(103, 304, 'Ước lượng', 'Estimate', { size: 22, weight: 800, fill: GREEN });
    s += T(103, 360, 'So kết quả', 'Check size', { size: 22, weight: 700, fill: INK });
    s += T(103, 406, 'Sai → bấm lại', 'Off → retry', { size: 22, weight: 700, fill: INK });

    // Tile 4 (bottom-right)
    s += '<rect class="sum-tile" x="208" y="268" width="178" height="168" rx="14" fill="#fff7ed" stroke="' + ORANGE + '" stroke-width="2.5"/>';
    s += T(297, 304, 'Chia & thứ tự', 'Div & order', { size: 22, weight: 800, fill: ORANGE });
    s += T(297, 360, 'Dư: nhân trừ', 'Rem: × then −', { size: 22, weight: 700, fill: INK });
    s += T(297, 406, 'Thứ tự bấm', 'Key order', { size: 22, weight: 700, fill: INK });
    return s + '</svg>';
  })();

  /* Key point badges (viewBox 400x160, size 22) */
  var kpClr = card(T(200, 56, 'DEL: xoá số cuối', 'DEL: erase last', { size: 22, weight: 800, fill: BLUE }) +
    T(200, 114, 'AC: xoá sạch về 0', 'AC: clear to 0', { size: 22, weight: 800, fill: RED }), 160);
  var kpDot = card(T(200, 56, 'Dấu chấm trên máy', 'Dot on the LCD', { size: 22, weight: 800, fill: PURPLE }) +
    T(200, 114, '= dấu phẩy tiếng Việt', '= Vietnamese comma', { size: 22, weight: 700, fill: INK }), 160);
  var kpEst = card(T(200, 56, 'Ước lượng trước', 'Estimate first', { size: 22, weight: 800, fill: GREEN }) +
    T(200, 114, 'Bắt lỗi thừa/thiếu 0', 'Catch extra zeros', { size: 22, weight: 700, fill: INK }), 160);
  var kpRem = card(T(200, 56, 'Phần sau chấm ≠ dư', 'Decimal ≠ rem', { size: 22, weight: 800, fill: ORANGE }) +
    T(200, 114, 'Nhân ngược rồi trừ', 'Multiply & subtract', { size: 22, weight: 700, fill: INK }), 160);

  KL.registerLesson({
    id: 'm5-calculator',
    version: 1,
    minutes: 30,
    summary: q(
      'Máy tính cầm tay bấm rất nhanh, nhưng làm sao biết màn hình đang hiện kết quả đúng hay bị bấm nhầm?',
      'A calculator is fast, but how do you know if the screen shows the right answer or a mistyped key?'
    ),

    terms: [
      { vi: 'máy tính cầm tay', en: 'hand-held calculator', note: q('dụng cụ bấm phím để thực hiện và kiểm tra phép tính', 'a pocket device for running and checking calculations') },
      { vi: 'phím xoá hết (AC / C)', en: 'all-clear key (AC / C)', note: q('xoá toàn bộ phép tính hiện tại về 0', 'clears the entire calculation back to 0') },
      { vi: 'phím xoá số vừa nhập (DEL / CE)', en: 'clear-entry key (DEL / CE)', note: q('chỉ xoá chữ số hoặc số vừa gõ nhầm, giữ phần trước', 'erases only the last mistyped digit or number') },
      { vi: 'máy bốn phép tính', en: 'four-function calculator', note: q('loại máy cơ bản tính lần lượt từng phép theo thứ tự bấm', 'basic calculator that evaluates each step in the order pressed') },
      { vi: 'ước lượng kiểm máy', en: 'estimation check', note: q('nhẩm gần đúng trước khi bấm để phát hiện lỗi thừa, thiếu số 0', 'rough mental check to catch extra or missing zeros') }
    ],

    videos: [
      { kind: 'video', lang: 'vi', source: 'THẦY LIÊM', verified: '2026-12-21',
        title: q('Toán Lớp 5 Bài 42 | Máy Tính Cầm Tay | Trang 23 - 25 | Kết Nối Tri Thức | Tiết 1', 'Grade 5 Maths Lesson 42: The hand-held calculator, Part 1 (Ket noi tri thuc)'),
        url: 'https://www.youtube.com/watch?v=s1VrIhhj8V8' },
      { kind: 'video', lang: 'vi', source: 'THẦY LIÊM', verified: '2026-12-21',
        title: q('Toán Lớp 5 Bài 42 | Máy Tính Cầm Tay | Trang 25 - 26 | Kết Nối Tri Thức | Tiết 2', 'Grade 5 Maths Lesson 42: The hand-held calculator, Part 2 (Ket noi tri thuc)'),
        url: 'https://www.youtube.com/watch?v=2zqFPWJjLJA' },
      { kind: 'search', lang: 'en', source: 'YouTube',
        title: q('Cách kiểm tra kết quả máy tính bằng ước lượng (tiếng Anh)', 'Checking calculator answers with estimation (English)'),
        url: search('checking calculator answers with estimation grade 5') },
      { kind: 'search', lang: 'en', source: 'YouTube',
        title: q('Tìm số dư từ số thập phân trên máy tính (tiếng Anh)', 'Finding remainders on a calculator (English)'),
        url: search('how to find remainder on a calculator for kids') }
    ],

    steps: {
      hook: {
        scenario: q(
          'Giả sử lớp 5A góp tiền mua 28 quyển truyện, mỗi quyển 19 000 đồng. An bấm máy thấy màn hình hiện 5320000.',
          'Suppose Class 5A buys 28 storybooks at 19 000 dong each. An\'s calculator shows 5320000.'
        ),
        figure: {
          svg: picHook,
          alt: q('Màn hình máy tính cầm tay hiện 5320000 cho phép tính mua 28 quyển giá 19 000 đồng, kèm câu hỏi tin được không.', 'A calculator screen showing 5320000 for 28 books at 19 000 dong, asking whether to trust it.')
        },
        prompt: q('Ước lượng nhanh trước khi trả tiền, con thấy số 5320000 trên màn hình có tin được không?', 'With a quick estimate before paying, can you trust 5320000 on the screen?'),
        options: [
          { text: q('Tin được, vì máy tính cầm tay không bao giờ tính sai', 'Trust it, because a calculator never makes mistakes') },
          { text: q('Không tin, vì tổng tiền đúng chỉ khoảng 50 000 đồng', 'No, because the right total is only about 50 000 dong') },
          { text: q('Tin được, vì mua 28 quyển chắc chắn vượt 5 triệu', 'Trust it, because 28 books surely cost over 5 million') },
          { text: q('Không tin, vì 30 × 20 000 mới khoảng 600 000 đồng', 'No, because 30 × 20 000 is only about 600 000 dong') }
        ],
        answer: 3,
        reveal: q(
          'Không tin được! Ước lượng 30 × 20 000 = 600 000 đồng, còn 5320000 là hơn 5 triệu (gấp 10 lần). Máy tính không tự sai, nhưng người bấm rất dễ gõ thừa số 0.',
          'Do not trust it! 30 × 20 000 = 600 000 dong, whereas 5320000 is over 5 million (10 times too big). Calculators obey the keys you press, including typos.'
        )
      },

      explore: {
        intro: q(
          'Thử dùng **Máy tính tập bấm** dưới đây để sửa lỗi thừa số 0 bằng phím **DEL**, so sánh **Máy bốn phép** với **Máy khoa học**, và xoá màn hình bằng **AC**.',
          'Use the **Practice Calculator** below to fix an extra zero with **DEL**, compare **4-function** vs **Scientific** mode, and clear with **AC**.'
        ),
        widget: 'm5-calculator/calc-lab',
        tasks: [
          { id: 't-fix-del', auto: true, text: q('Máy đang gõ thừa một số 0 thành 12 × 300 (ước lượng 360). Bấm DEL rồi bấm = để sửa đúng.', 'An extra zero made 12 × 300 (estimate 360). Press DEL then = to fix it.') },
          { id: 't-switch-mode', auto: true, text: q('Bấm “Thử: 6 + 2 × 5” rồi chuyển giữa Máy bốn phép và Máy khoa học để xem hai kết quả.', 'Tap “Try: 6 + 2 × 5” and switch between 4-function and Scientific to compare results.') },
          { id: 't-clear-ac', auto: true, text: q('Bấm phím AC để xoá sạch phép tính và đưa màn hình về 0.', 'Press AC to clear the calculation back to 0.') }
        ]
      },

      why: {
        blocks: [
          { type: 'text', text: q('Máy tính làm theo đúng phím con bấm. Hiểu phím và ước lượng giúp con không tin nhầm.', 'A calculator obeys the exact keys you press. Knowing the keys and estimating keeps you safe.') },

          { type: 'chain', title: q('Làm quen phím xoá và màn hình máy tính', 'Clear keys and reading the screen'), items: [
            { svg: picKeys, alt: q('Phím AC hay C xoá hết về 0; phím DEL hay CE chỉ xoá số vừa nhập.', 'AC or C clears everything to 0; DEL or CE clears only the last entry.'),
              text: q('Phím AC xoá hết về 0; DEL (CE) chỉ xoá số vừa gõ.', 'AC clears everything to 0; DEL (CE) erases only the last entry.') },
            { svg: picNoSpace, alt: q('Màn hình hiện 15000 liền nhau, tách từng lớp 3 chữ số đọc là 15 000.', 'Screen shows 15000 without spaces; grouping by 3 reads 15 000.'),
              text: q('Màn hình không có dấu cách, cần đếm từng lớp 3 số.', 'Screens hide spaces between thousands, so count digits in groups of three.') },
            { svg: picDotComma, alt: q('Màn hình hiện 6.5 chuyển sang tiếng Việt là 6,5, không đọc thành 65.', 'Screen 6.5 translates to Vietnamese 6,5, never 65.'),
              text: q('Dấu chấm trên máy là dấu phẩy thập phân: 6.5 đọc là 6,5.', 'The dot on screen is the decimal mark: 6.5 is written 6,5 in Vietnamese.') }
          ] },

          { type: 'check', question: { id: 'm5ca-c1', type: 'mcq',
            prompt: q('Con định tính 485 + 230 nhưng lỡ bấm thành 485 + 239. Bấm phím nào để sửa nhanh nhất?', 'You meant 485 + 230 but typed 485 + 239. Which key fixes this fastest without starting over?'),
            options: [
              { text: q('Bấm phím AC xoá hết rồi gõ riêng số 230', 'Press AC to clear all, then type only 230'), feedback: q('Bấm AC sẽ xoá mất cả số 485 phía trước; nếu chỉ gõ 230 thì mất phép cộng ban đầu.', 'AC wipes out 485 as well; typing only 230 loses the first number.') },
              { text: q('Bấm DEL xoá chữ số 9 rồi gõ chữ số 0', 'Press DEL to erase the 9, then type 0'), correct: true, feedback: q('Đúng rồi. DEL xoá chữ số cuối (9), giữ nguyên 485 + 23.', 'Yes! DEL erases the last digit (9) and keeps 485 + 23.') },
              { text: q('Bấm phím = ngay rồi cộng thêm 9 vào tổng', 'Press = right away, then add 9 to the sum'), feedback: q('Con gõ 239 tức là thừa 9 đơn vị so với 230; muốn sửa phải trừ 9 chứ không cộng thêm 9.', '239 is 9 too high compared to 230, so adding 9 would make it 18 too high.') },
              { text: q('Bấm số 0 sau 239 để tự đổi thành 230', 'Type 0 after 239 to turn it into 230'), feedback: q('Bấm thêm phím 0 không thay thế chữ số 9 mà biến 239 thành 2390.', 'Pressing 0 appends a digit, turning 239 into 2390 instead of 230.') }
            ],
            explain: q('Phím DEL hoặc CE xoá số vừa nhập sai mà vẫn giữ nguyên các số và dấu đã bấm trước đó.', 'DEL or CE erases only the last mistyped entry while keeping the earlier numbers and sign.') } },

          { type: 'chain', title: q('Ước lượng kiểm máy và tìm số dư khi chia', 'Estimating to check and finding remainders'), items: [
            { svg: picEstCheck, alt: q('41 nhân 19 ước lượng 800, thanh xanh ngắn gấp 10 lần thanh đỏ 7790 trên máy.', '41 × 19 estimates 800; green bar is 10 times shorter than the red 7790 typo.'),
              text: q('41 × 19 ≈ 800, nên thấy 7790 là biết bấm thừa 0.', '41 × 19 ≈ 800, so 7790 clearly has an extra zero.') },
            { svg: picDivDec, alt: q('19 chia 5 trên máy hiện 3.8; phần sau dấu chấm không phải số dư.', '19 divided by 5 shows 3.8; the digits after the dot are not the remainder.'),
              text: q('Phép chia có dư hiện số thập phân, máy không hiện dư.', 'Divisions with remainders show decimals, not the remainder.') },
            { svg: picDivRem, alt: q('Lấy 3 nhân 5 bằng 15 rồi 19 trừ 15 bằng 4 để ra số dư 4.', 'Compute 3 × 5 = 15 then 19 − 15 = 4 to recover remainder 4.'),
              text: q('Tìm số dư bằng nhân ngược rồi trừ: 19 − 15 = 4.', 'Find the remainder by multiplying back and subtracting: 19 − 15 = 4.') }
          ] },

          { type: 'check', question: { id: 'm5ca-c2', type: 'mcq',
            prompt: q('Bấm 25 ÷ 4, màn hình hiện 6.25. Nam nói “25 chia 4 được 6, dư 25”. Nam sai ở đâu?', 'Pressing 25 ÷ 4 shows 6.25. Nam says “25 divided by 4 is 6, remainder 25”. Where is Nam wrong?'),
            options: [
              { text: q('Máy chia sai vì đáng lẽ phải hiện số 6.1', 'The calculator erred and should show 6.1'), feedback: q('Máy tính chia đúng: 25 : 4 = 6,25. Máy luôn viết thương dạng số thập phân, không viết số dư sau dấu chấm.', 'The calculator is right: 25 ÷ 4 = 6.25. Calculators show decimals, not remainders after a dot.') },
              { text: q('Số dư đúng là 2,5 chứ không phải là 25', 'The true remainder is 2.5 instead of 25'), feedback: q('Số dư của phép chia số tự nhiên cho 4 là số tự nhiên bé hơn 4: 25 − 6 × 4 = 1.', 'The remainder of dividing whole numbers by 4 is a whole number under 4: 25 − 6 × 4 = 1.') },
              { text: q('Phần .25 là số thập phân; số dư đúng là 1', 'The .25 is a decimal part; remainder is 1'), correct: true, feedback: q('Chính xác. Phần .25 là 0,25 (tức 1/4). Muốn tìm số dư, tính ngược 25 − 6 × 4 = 1.', 'Spot on! .25 means 0.25 (one quarter). Multiply back and subtract: 25 − 6 × 4 = 1.') },
              { text: q('Số dư đúng bằng 4 vì đang chia đều cho 4 phần', 'The remainder must be 4 since we divide by 4'), feedback: q('Số dư luôn phải bé hơn số chia 4; kiểm tra 6 × 4 = 24 nên 25 − 24 = 1.', 'A remainder is always smaller than the divisor 4; 6 × 4 = 24 leaves 25 − 24 = 1.') }
            ],
            explain: q('Phần sau dấu chấm là phần thập phân, không phải số dư. Số dư = 25 − 6 × 4 = 1.', 'Digits after the dot form the decimal part, not the remainder. Remainder = 25 − 6 × 4 = 1.') } },

          { type: 'callout', kind: 'myth', text: q('**“Bấm liền 2 + 5 × 4 = luôn ra 22.”** Sai! Máy bốn phép tính từ trái sang ra 28.', '**“Typing 2 + 5 × 4 = always gives 22.”** No! A 4-function calculator works left to right to get 28.') },

          { type: 'callout', kind: 'tip', text: q('Tên phím xoá khác nhau tuỳ hãng máy (AC hay C; DEL hay CE), nên con luôn nhìn màn hình sau mỗi phím để kiểm tra.', 'Clear-key names vary by brand (AC or C; DEL or CE), so always watch the display after each keypress.') }
        ]
      },

      summary: {
        figure: {
          svg: figMap,
          alt: q('Lưới 4 thẻ bo tròn tóm tắt cách dùng máy tính cầm tay: phím xoá AC và DEL, đọc màn hình dấu chấm và số 0, ước lượng kiểm máy, tìm số dư và thứ tự bấm máy bốn phép.', '2x2 grid of 4 rounded tiles: AC vs DEL clear keys, reading dot and zeros on LCD, estimating to check, and division remainders plus 4-function order.'),
          caption: q('Bốn thói quen dùng máy tính cầm tay chính xác.', 'Four habits for reliable calculator use.')
        },
        keyPoints: [
          { svg: kpClr, alt: q('DEL xoá số vừa nhập, AC xoá hết về 0.', 'DEL clears last entry; AC clears all to 0.'), text: q('DEL xoá số cuối, AC xoá hết.', 'DEL clears last; AC clears all.') },
          { svg: kpDot, alt: q('Dấu chấm trên máy là dấu phẩy thập phân.', 'The dot on LCD is the decimal comma.'), text: q('Dấu chấm máy là dấu phẩy Việt.', 'Screen dot is the decimal mark.') },
          { svg: kpEst, alt: q('Ước lượng trước để bắt lỗi thừa thiếu số 0.', 'Estimate first to catch extra or missing zeros.'), text: q('Ước lượng trước để bắt lỗi phím.', 'Estimate first to catch typos.') },
          { svg: kpRem, alt: q('Phần sau dấu chấm không phải số dư; nhân ngược rồi trừ.', 'Decimal part is not remainder; multiply back and subtract.'), text: q('Tìm số dư bằng nhân ngược trừ.', 'Find remainders by × then −.') }
        ],
        links: [
          { lesson: 'm5-decimals', note: q('Bài Số thập phân giúp con hiểu 6.5 trên màn hình máy tính chính là 6,5 (6 và 5 phần mười), không phải 65.', 'Decimals explains why 6.5 on a calculator screen means 6 and 5 tenths (6,5 in Vietnamese), not 65.') },
          { lesson: 'm4-compare-round', note: q('Kĩ năng làm tròn số ở lớp 4 là nền tảng để ước lượng nhanh và kiểm tra kết quả máy tính.', 'Grade 4 rounding is the tool behind quick mental estimates that check calculator results.') },
          { lesson: 'm3-expressions', note: q('Thứ tự nhân chia trước, cộng trừ sau cho biết vì sao không bấm liền biểu thức hỗn hợp trên máy bốn phép tính.', 'Order of operations explains why mixed expressions cannot be typed straight through on a 4-function calculator.') }
        ]
      },

      practice: {
        questions: [
          { id: 'm5ca-p1', type: 'mcq', kind: 'find-error',
            prompt: q('Giả sử lớp góp mua 42 quyển vở, mỗi quyển 11 000 đồng. Hà bấm máy thấy hiện 4620000. Dựa vào ước lượng, con chọn tin hay bấm lại?', 'Suppose the class buys 42 notebooks at 11 000 dong each. Ha’s calculator shows 4620000. Using estimation, should you trust it or retry?'),
            options: [
              { text: q('Tin ngay vì ba chữ số 4, 6, 2 đứng đúng chỗ', 'Trust it since digits 4, 6, 2 are in order'), feedback: q('Đúng các chữ số đầu nhưng sai bậc độ lớn! 4620000 là 4 620 000, gấp 10 lần giá thật 462 000 đ.', 'The leading digits match, but the size is off! 4620000 is 4 620 000, ten times the true 462 000 dong.') },
              { text: q('Bấm lại vì 40 × 10 000 là 400 000; thừa số 0', 'Retry: 40 × 10 000 is 400 000; an extra zero'), correct: true, feedback: q('Đúng rồi. Ước lượng khoảng 400 000 đ (đúng là 462 000 đ); màn hình hơn 4,6 triệu chứng tỏ đã bấm thừa một số 0.', 'Yes! Estimate is around 400 000 (exact 462 000); over 4.6 million means an extra zero was pressed.') },
              { text: q('Bấm lại vì ước lượng 40 × 10 000 ra 40 000 000', 'Retry because 40 × 10 000 gives 40 000 000'), feedback: q('40 × 10 000 chỉ có 5 chữ số 0 là 400 000, không phải 40 000 000.', '40 × 10 000 has 5 zeros, which is 400 000, not 40 000 000.') },
              { text: q('Tin ngay vì 4620000 chính là 462 000 đồng', 'Trust it since 4620000 means 462 000 dong'), feedback: q('Con đếm kĩ số chữ số 0: 4620000 có bốn số 0 (4 620 000), không phải ba số 0 (462 000).', 'Count the zeros carefully: 4620000 has four zeros (4 620 000), not three (462 000).') }
            ],
            explain: q('40 × 10 000 = 400 000, còn 4620000 = 4 620 000 (gấp 10 lần) → bấm thừa một chữ số 0, phải bấm lại.', '40 × 10 000 = 400 000, while 4620000 = 4 620 000 (10× too big) → extra zero, retry.') },

          { id: 'm5ca-p2', type: 'mcq', kind: 'what-if',
            prompt: q('Giả sử cần tính 150 + 25 × 8 bằng máy bốn phép tính (tính lần lượt theo thứ tự bấm). Nếu bấm liền 150 + 25 × 8 = thì máy hiện gì, và phải bấm lại thế nào?', 'Suppose you compute 150 + 25 × 8 on a 4-function calculator (left to right). What does pressing 150 + 25 × 8 = show, and how should you press it instead?'),
            options: [
              { text: q('Hiện 350 (đúng); cứ bấm liền từ trái sang phải', 'Shows 350 (right); just press left to right'), feedback: q('Máy bốn phép không tự nhân trước; nó cộng 150 + 25 = 175 trước rồi mới nhân 8 thành 1400.', 'A 4-function calculator does not multiply first; it computes 150 + 25 = 175 then × 8 = 1400.') },
              { text: q('Hiện 1400 (đúng); phải cộng 150 + 25 trước', 'Shows 1400 (right); add 150 + 25 first'), feedback: q('Theo thứ tự thực hiện phép tính, phải nhân 25 × 8 = 200 trước rồi mới cộng 150 để ra 350.', 'By order of operations, multiply 25 × 8 = 200 first, then add 150 to get 350.') },
              { text: q('Hiện 1400 (sai); bấm 25 × 8 = trước rồi + 150', 'Shows 1400 (wrong); do 25 × 8 = then + 150'), correct: true, feedback: q('Chuẩn rồi. Máy bốn phép tính 175 × 8 = 1400 là sai; bấm riêng 25 × 8 = 200 rồi cộng 150 mới ra đúng 350.', 'Spot on! 175 × 8 = 1400 is wrong; press 25 × 8 = 200 first, then add 150 to get 350.') },
              { text: q('Hiện 200 (sai); chỉ cần bấm thêm dấu = lần nữa', 'Shows 200 (wrong); just press = one more time'), feedback: q('Khi bấm liền trên máy bốn phép, máy tính 175 × 8 = 1400 chứ không hiện 200.', 'Pressed straight through on a 4-function machine, it gives 175 × 8 = 1400, not 200.') }
            ],
            explain: q('Máy bốn phép tính lần lượt (150 + 25) × 8 = 1400; muốn đúng giá trị 350 phải bấm 25 × 8 = trước rồi cộng 150.', '4-function machines evaluate (150 + 25) × 8 = 1400; press 25 × 8 = first, then add 150 for 350.') },

          { id: 'm5ca-p3', type: 'mcq', kind: 'connect',
            figure: {
              svg: picConnect,
              alt: q('Nối bài Số thập phân: màn hình máy tính hiện 14.5 có mũi tên chỉ xuống ô viết vào vở mang dấu hỏi.', 'Linking Decimals: calculator LCD displays 14.5 with an arrow down to a notebook box marked ?.')
            },
            prompt: q('Nối bài Số thập phân: khi chia trên máy tính cầm tay, màn hình hiện 14.5. Ghi vào vở tiếng Việt, con viết số nào?', 'Linking Decimals: a calculator screen displays 14.5. How should you write that number in a Vietnamese notebook?'),
            options: [
              { text: q('145 (bỏ qua dấu chấm nhỏ)', '145 (drop the small dot)'), feedback: q('Bỏ dấu chấm làm số gấp 10 lần từ 14,5 thành 145. Dấu chấm trên máy tách phần nguyên và phần thập phân.', 'Dropping the dot makes it 10 times bigger (145). The dot separates the whole and decimal parts.') },
              { text: q('14,5 (mười bốn phẩy năm)', '14.5 (fourteen point five)'), correct: true, feedback: q('Đúng rồi. Màn hình máy tính dùng dấu chấm cho phần thập phân, tương ứng với dấu phẩy 14,5 khi viết tiếng Việt.', 'Yes! Calculators use a dot for the decimal mark, which corresponds to the comma 14,5 in Vietnamese.') },
              { text: q('14 500 (dấu chấm tách lớp nghìn)', '14 500 (dot marks the thousands)'), feedback: q('Dấu chấm trên máy là dấu thập phân, không phải dấu phân cách nghìn; 14 500 có 5 chữ số.', 'The calculator dot is a decimal point, not a thousands separator; 14 500 has 5 digits.') },
              { text: q('1,45 (đẩy dấu phẩy sang trái)', '1.45 (shift point left)'), feedback: q('Chữ số trước dấu chấm là 14 (phần nguyên), nên dấu phẩy đặt ngay sau 14 thành 14,5.', 'The whole part before the dot is 14, so the mark stays right after 14 as 14,5.') }
            ],
            explain: q('Dấu chấm thập phân trên máy tính tương ứng dấu phẩy tiếng Việt: 14.5 ghi là 14,5.', 'The decimal dot on a calculator corresponds to the Vietnamese decimal comma: 14.5 → 14,5.') },

          { id: 'm5ca-p4', type: 'classify', kind: 'explain',
            prompt: q('Ước lượng nhanh từng phép tính rồi xếp mỗi kết quả trên màn hình máy tính vào nhóm phù hợp.', 'Quickly estimate each calculation and sort each calculator screen into the right group.'),
            buckets: [
              { id: 'ok', label: q('Gần ước lượng (hợp lí)', 'Near estimate (reasonable)') },
              { id: 'bad', label: q('Lệch xa (cần bấm lại)', 'Far off (re-enter)') }
            ],
            items: [
              { text: q('39 × 21 → máy hiện 819', '39 × 21 → screen shows 819'), bucket: 'ok',
                feedback: q('Ước lượng 40 × 20 = 800; 819 rất sát 800 nên hợp lí.', '40 × 20 = 800; 819 is very close to 800, so reasonable.') },
              { text: q('52 × 19 → máy hiện 9880', '52 × 19 → screen shows 9880'), bucket: 'bad',
                feedback: q('Ước lượng 50 × 20 = 1 000; 9880 lớn gấp 10 lần (bấm thừa một số 0).', '50 × 20 = 1 000; 9880 is 10 times too large (extra zero).') },
              { text: q('6 120 ÷ 20 → máy hiện 306', '6 120 ÷ 20 → screen shows 306'), bucket: 'ok',
                feedback: q('Ước lượng 6 000 : 20 = 300; 306 rất gần 300 nên hợp lí.', '6 000 ÷ 20 = 300; 306 is right near 300, so reasonable.') },
              { text: q('4 800 + 2 150 → máy hiện 2650', '4 800 + 2 150 → screen shows 2650'), bucket: 'bad',
                feedback: q('Ước lượng gần 7 000; 2650 là do bấm nhầm dấu trừ (4 800 − 2 150).', 'Estimate is near 7 000; 2650 came from pressing minus instead of plus.') }
            ],
            explain: q('So kết quả màn hình với ước lượng giúp bắt nhanh lỗi thừa số 0 và bấm nhầm dấu phép tính.', 'Comparing the screen against an estimate quickly catches extra zeros and wrong signs.') }
        ]
      },

      apply: {
        intro: q(
          'Dùng máy tính cầm tay kết hợp ước lượng để chọn gói hàng rẻ hơn, tìm số tờ giấy còn dư, bắt lỗi hoá đơn và cắt dây đúng cỡ nhé.',
          'Combine the calculator with estimation to pick cheaper packs, find leftover sheets, spot bill typos, and cut exact lengths.'
        ),
        questions: [
          { id: 'm5ca-a1', type: 'mcq', kind: 'real-world',
            prompt: q('Giả sử cửa hàng bán cùng loại vở: gói A gồm 12 quyển giá 102 000 đồng; gói B gồm 15 quyển giá 126 000 đồng. Ước lượng mỗi quyển đều khoảng 8 500 đồng nên chưa quyết được. Bấm máy tính từng quyển, gói nào rẻ hơn?', 'Suppose a shop sells identical notebooks: Pack A has 12 for 102 000 dong; Pack B has 15 for 126 000 dong. Both estimate near 8 500 dong each. Compute unit prices on the calculator: which pack is cheaper?'),
            options: [
              { text: q('Gói A rẻ hơn vì 102 000 đ ít hơn 126 000 đ', 'Pack A is cheaper: 102 000 beats 126 000'), feedback: q('102 000 đ ít hơn vì gói A chỉ có 12 quyển, còn gói B có tới 15 quyển. Phải chia để so giá 1 quyển.', '102 000 is lower only because Pack A has 12 books while Pack B has 15. Divide to compare 1 book.') },
              { text: q('Hai gói bằng giá nhau vì ước lượng đều 8 500 đ', 'Both cost the same since both estimate 8 500'), feedback: q('Khi hai đơn giá rất sát nhau, ước lượng không đủ để chọn; bấm máy sẽ thấy chênh 100 đồng mỗi quyển.', 'When unit prices are close, estimation cannot decide; the calculator shows a 100-dong gap per book.') },
              { text: q('Gói B rẻ hơn (8 400 đ so với 8 500 đ/quyển)', 'Pack B is cheaper (8 400 vs 8 500 per book)'), correct: true, feedback: q('Đúng rồi. Gói A: 102 000 : 12 = 8 500 đ/quyển; gói B: 126 000 : 15 = 8 400 đ/quyển → gói B rẻ hơn.', 'Right! Pack A: 102 000 ÷ 12 = 8 500; Pack B: 126 000 ÷ 15 = 8 400 → Pack B is cheaper.') },
              { text: q('Gói A rẻ hơn đúng 24 000 đ khi trừ hai giá', 'Pack A is cheaper by 24 000 when subtracted'), feedback: q('24 000 đ là tiền của 3 quyển chênh thêm ở gói B (mỗi quyển chỉ 8 000 đ), nên gói B thật ra rẻ hơn.', '24 000 dong buys 3 extra books in Pack B (just 8 000 each), making Pack B cheaper overall.') }
            ],
            explain: q('102 000 : 12 = 8 500 đ/quyển; 126 000 : 15 = 8 400 đ/quyển. Hai số sát nhau nên bấm máy quyết định chọn gói B.', '102 000 ÷ 12 = 8 500; 126 000 ÷ 15 = 8 400. Because they are close, calculating shows Pack B wins.') },

          { id: 'm5ca-a2', type: 'numeric', kind: 'real-world',
            prompt: q('Giả sử cô chia đều 143 tờ giấy màu cho 8 bàn làm thủ công. Bấm máy 143 ÷ 8 hiện 17.875, nên mỗi bàn nhận 17 tờ. Còn dư mấy tờ giấy để cô cất lại vào tủ?', 'Suppose a teacher shares 143 coloured sheets equally among 8 craft tables. Pressing 143 ÷ 8 shows 17.875, so each table gets 17 sheets. How many leftover sheets go back in the cupboard?'),
            answer: 7, tolerance: 0, unit: q('tờ', 'sheets'),
            commonErrors: [
              { value: 875, feedback: q('.875 là phần thập phân, không phải số tờ giấy dư! Tính 17 × 8 = 136 rồi lấy 143 − 136.', '.875 is the decimal part, not 875 leftover sheets! Compute 17 × 8 = 136, then 143 − 136.') },
              { value: 8, feedback: q('8 là số bàn (số chia); số dư luôn phải bé hơn 8. Lấy 143 − 136 = 7 tờ.', '8 is the number of tables (divisor); a remainder must be under 8. Compute 143 − 136 = 7.') },
              { value: 136, feedback: q('136 là số tờ đã phát cho 8 bàn (17 × 8). Lấy 143 − 136 để tìm số tờ còn dư.', '136 is the number of sheets handed out (17 × 8). Subtract 143 − 136 for the leftovers.') }
            ],
            wrongFeedback: q('Nhân ngược 17 × 8 = 136 tờ đã chia, rồi lấy 143 − 136.', 'Multiply back 17 × 8 = 136 sheets used, then subtract 143 − 136.'),
            explain: q('8 bàn nhận 17 × 8 = 136 tờ; số tờ giấy dư để cất lại tủ là 143 − 136 = 7 tờ.', '8 tables get 17 × 8 = 136 sheets; leftover sheets to store = 143 − 136 = 7 sheets.') },

          { id: 'm5ca-a3', type: 'mcq', kind: 'real-world',
            prompt: q('Giả sử lớp đặt 25 suất cơm trưa, mỗi suất 35 000 đồng. Thủ quỹ bấm máy thấy hiện 87500 nên ngạc nhiên vì quá rẻ. Bạn ấy đã bấm nhầm thế nào?', 'Suppose a class orders 25 lunches at 35 000 dong each. The treasurer’s calculator shows 87500, which looks way too cheap. What went wrong?'),
            options: [
              { text: q('Bấm thừa một chữ số 0 làm tổng giảm 10 lần', 'Typed one extra zero, making it 10× smaller'), feedback: q('Bấm thừa một chữ số 0 sẽ làm tích tăng gấp 10 lần (thành 8 750 000), không làm giảm đi.', 'An extra zero makes the product 10 times larger (8 750 000), not smaller.') },
              { text: q('Bấm nhầm dấu nhân thành dấu cộng hai số đó', 'Pressed plus instead of times for the pair'), feedback: q('Nếu bấm nhầm dấu cộng thì 25 + 35 000 = 35 025, không ra 87500.', 'Adding instead gives 25 + 35 000 = 35 025, not 87500.') },
              { text: q('Máy bị hỏng vì không hiện dấu cách lớp nghìn', 'Broken calculator since it hides spaces'), feedback: q('Máy bình thường cũng không hiện dấu cách; lỗi ở đây là 87500 chỉ có 5 chữ số (87 500), kém 10 lần.', 'Normal calculators hide spaces too; the real issue is 87500 has only 5 digits (87 500), 10× too low.') },
              { text: q('Bấm thiếu một số 0 (gõ 3 500 thay 35 000)', 'Missed one zero (typed 3 500 not 35 000)'), correct: true, feedback: q('Chính xác. Ước lượng 25 × 30 000 = 750 000 (đúng là 875 000 đ); hiện 87 500 là bấm thiếu một chữ số 0.', 'Spot on! 25 × 30 000 = 750 000 (exact 875 000); showing 87 500 means one zero was missed.') }
            ],
            explain: q('25 × 35 000 = 875 000 đ; màn hình hiện 87500 (87 500 đ) do bấm thiếu một chữ số 0 thành 3 500.', '25 × 35 000 = 875 000; showing 87500 (87 500) comes from missing a zero (3 500).') },

          { id: 'm5ca-a4', type: 'mcq', kind: 'real-world',
            prompt: q('Giả sử cần cắt đều sợi dây dài 9 m thành 4 đoạn bằng nhau làm khung diều. Bấm máy 9 ÷ 4 hiện 2.25. Con đo cắt mỗi đoạn dài bao nhiêu?', 'Suppose a 9 m string is cut into 4 equal kite-frame pieces. Pressing 9 ÷ 4 shows 2.25. How long should you cut each piece?'),
            options: [
              { text: q('2 m 25 mm, vì dấu chấm tách mét và mi-li-mét', '2 m 25 mm, because the dot splits m and mm'), feedback: q('1 m = 100 cm nên 0,25 m là 25 cm (25 phần trăm mét), không phải 25 mm.', '1 m = 100 cm, so 0.25 m is 25 cm (25 hundredths of a metre), not 25 mm.') },
              { text: q('2 m 25 cm, vì 2.25 trên màn hình là 2,25 m', '2 m 25 cm, since 2.25 on screen is 2.25 m'), correct: true, feedback: q('Đúng rồi. 2.25 trên máy đọc là 2,25 m = 2 m 25 cm; thử lại 2,25 × 4 = 9 m vừa khít.', 'Yes! 2.25 on screen is 2.25 m = 2 m 25 cm; check 2.25 × 4 = 9 m exactly.') },
              { text: q('225 m, vì bỏ dấu chấm nhỏ trên màn hình', '225 m, by dropping the dot on screen'), feedback: q('Sợi dây ban đầu chỉ dài 9 m, nên mỗi đoạn không thể dài tới 225 m được.', 'The whole string is only 9 m long, so each piece cannot possibly be 225 m.') },
              { text: q('2 m và dư 25 cm, vì 25 là đoạn dây thừa', '2 m with 25 cm left, as 25 is leftover'), feedback: q('Nếu cắt 4 đoạn 2 m thì hết 8 m, còn dư 1 m (100 cm), chia đều 4 đoạn thêm 25 cm/đoạn, không thừa dây.', 'Four 2 m pieces use 8 m, leaving 1 m (100 cm) which splits into 25 cm more per piece, with none left.') }
            ],
            explain: q('9 : 4 = 2,25 m = 2 m 25 cm. Dấu chấm trên máy là dấu thập phân, cho biết chính xác độ dài mỗi đoạn.', '9 ÷ 4 = 2.25 m = 2 m 25 cm. The dot on screen is the decimal point showing each exact piece.') }
        ],
        mission: q(
          'Cùng bố mẹ lấy một hoá đơn siêu thị có 3–4 món, tự ước lượng tổng tiền trước rồi bấm máy tính kiểm tra. Thử cố tình bấm thừa một số 0 xem ước lượng có phát hiện ngay không nhé.',
          'With a parent, pick a short receipt of 3–4 items, estimate the total first, then check on a calculator. Try typing an extra zero on purpose to see how fast estimation catches it.'
        )
      },

      review: {
        cards: [
          { id: 'm5ca-r1', front: q('Phím AC (hoặc C) và phím DEL (hoặc CE) khác nhau thế nào?', 'How do AC (or C) and DEL (or CE) differ?'),
            back: q('AC xoá toàn bộ phép tính về 0; DEL hoặc CE chỉ xoá số vừa nhập sai mà giữ nguyên phần trước.', 'AC clears the whole calculation to 0; DEL or CE erases only the last mistyped entry.') },
          { id: 'm5ca-r2', front: q('Trên màn hình máy tính, 8.75 đọc và viết theo tiếng Việt thế nào?', 'On a calculator screen, how is 8.75 read and written in Vietnamese?'),
            back: q('Viết là 8,75 (tám phẩy bảy mươi lăm). Dấu chấm trên máy là dấu phẩy thập phân, không phải dấu nghìn.', 'Written 8,75 (eight point seven five). The screen dot is the decimal mark, not a thousands separator.') },
          { id: 'm5ca-r3', front: q('Vì sao vẫn cần ước lượng dù đã có máy tính cầm tay?', 'Why should we still estimate when using a calculator?'),
            back: q('Vì người bấm có thể gõ thừa/thiếu chữ số 0 hoặc nhầm dấu; ước lượng phát hiện ngay kết quả lệch xa.', 'Because we can type extra or missing zeros or the wrong sign; estimation catches huge errors immediately.') },
          { id: 'm5ca-r4', front: q('Khi bấm phép chia không hết (ví dụ 23 ÷ 4 hiện 5.75), làm sao tìm số dư thật?', 'When a division shows a decimal (e.g. 23 ÷ 4 shows 5.75), how do you find the true remainder?'),
            back: q('Lấy phần nguyên thương nhân số chia rồi trừ khỏi số bị chia: 23 − 5 × 4 = 3 (dư 3, không phải dư 75).', 'Multiply the whole quotient by the divisor and subtract: 23 − 5 × 4 = 3 (remainder 3, not 75).') },
          { id: 'm5ca-r5', front: q('Muốn tính 10 + 6 × 7 trên máy bốn phép tính, vì sao không bấm liền từ trái sang phải?', 'Why not press 10 + 6 × 7 straight through on a 4-function calculator?'),
            back: q('Vì máy bốn phép tính 10 + 6 = 16 trước rồi mới nhân 7 (= 112). Phải bấm 6 × 7 = 42 trước rồi cộng 10 (= 52).', 'Because a 4-function machine computes 10 + 6 = 16 first then × 7 (= 112). Do 6 × 7 = 42 first, then + 10 (= 52).') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
