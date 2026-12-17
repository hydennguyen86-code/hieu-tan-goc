(function (root) {
  'use strict';
  var KL = root.KL;
  var q = function (vi, en) { return { vi: vi, en: en }; };
  var search = function (term) { return 'https://www.youtube.com/results?search_query=' + encodeURIComponent(term); };

  var PAPER = '#f8fafc';
  var INK = '#1e293b';
  var MUTED = '#64748b';
  var BLUE = '#2563eb';
  var GREEN = '#16a34a';
  var ORANGE = '#ea580c';
  var RED = '#dc2626';
  var PURPLE = '#7c3aed';

  var FIG_HOOK = '<svg viewBox="0 0 360 200" width="100%">' +
    '<rect width="360" height="200" rx="10" fill="' + PAPER + '"/>' +
    '<rect x="36" y="42" width="288" height="118" rx="8" fill="#dbeafe" stroke="' + BLUE + '" stroke-width="2.2"/>' +
    '<rect x="64" y="68" width="232" height="66" rx="4" fill="#dcfce7" stroke="' + GREEN + '" stroke-width="2"/>' +
    '<g class="bi-svg">' +
    '<text class="vi" x="180" y="28" text-anchor="middle" font-size="16" font-weight="700" fill="' + INK + '">Vườn rau có lối đi xung quanh</text>' +
    '<text class="en en-swap" x="180" y="28" text-anchor="middle" font-size="16" font-weight="700" fill="' + INK + '">Garden with surrounding walkway</text>' +
    '<text class="vi" x="180" y="106" text-anchor="middle" font-size="16" font-weight="700" fill="' + GREEN + '">Phần trồng rau: 160 m²</text>' +
    '<text class="en en-swap" x="180" y="106" text-anchor="middle" font-size="16" font-weight="700" fill="' + GREEN + '">Planting area: 160 m²</text>' +
    '<text class="vi" x="180" y="184" text-anchor="middle" font-size="15" font-weight="700" fill="' + ORANGE + '">Lối đi rộng x (m), mảnh đất 20 m × 12 m</text>' +
    '<text class="en en-swap" x="180" y="184" text-anchor="middle" font-size="15" font-weight="700" fill="' + ORANGE + '">Walkway width x (m), plot 20 m × 12 m</text>' +
    '</g></svg>';

  var FIG_STEP_1 = '<svg viewBox="0 0 360 185" width="100%">' +
    '<rect width="360" height="185" rx="10" fill="' + PAPER + '"/>' +
    '<rect x="16" y="18" width="328" height="44" rx="8" fill="#eff6ff" stroke="' + BLUE + '" stroke-width="1.8"/>' +
    '<rect x="16" y="74" width="328" height="44" rx="8" fill="#fff7ed" stroke="' + ORANGE + '" stroke-width="1.8"/>' +
    '<rect x="16" y="130" width="328" height="44" rx="8" fill="#f0fdf4" stroke="' + GREEN + '" stroke-width="1.8"/>' +
    '<g class="bi-svg">' +
    '<text class="vi" x="180" y="46" text-anchor="middle" font-size="15" font-weight="700" fill="' + BLUE + '">B1: Chọn ẩn + đặt điều kiện thực tế</text>' +
    '<text class="en en-swap" x="180" y="46" text-anchor="middle" font-size="15" font-weight="700" fill="' + BLUE + '">S1: Choose variable + domain condition</text>' +
    '<text class="vi" x="180" y="102" text-anchor="middle" font-size="15" font-weight="700" fill="' + ORANGE + '">B2: Lập và giải phương trình bậc hai</text>' +
    '<text class="en en-swap" x="180" y="102" text-anchor="middle" font-size="15" font-weight="700" fill="' + ORANGE + '">S2: Form and solve quadratic equation</text>' +
    '<text class="vi" x="180" y="158" text-anchor="middle" font-size="15" font-weight="700" fill="' + GREEN + '">B3: Đối chiếu điều kiện và kết luận</text>' +
    '<text class="en en-swap" x="180" y="158" text-anchor="middle" font-size="15" font-weight="700" fill="' + GREEN + '">S3: Check roots against domain &amp; answer</text>' +
    '</g></svg>';

  var FIG_STEP_2 = '<svg viewBox="0 0 360 185" width="100%">' +
    '<rect width="360" height="185" rx="10" fill="' + PAPER + '"/>' +
    '<rect x="16" y="20" width="156" height="66" rx="8" fill="#eff6ff" stroke="' + BLUE + '" stroke-width="1.5"/>' +
    '<rect x="188" y="20" width="156" height="66" rx="8" fill="#f0fdf4" stroke="' + GREEN + '" stroke-width="1.5"/>' +
    '<rect x="16" y="102" width="156" height="66" rx="8" fill="#fff7ed" stroke="' + ORANGE + '" stroke-width="1.5"/>' +
    '<rect x="188" y="102" width="156" height="66" rx="8" fill="#f5f3ff" stroke="' + PURPLE + '" stroke-width="1.5"/>' +
    '<g class="bi-svg">' +
    '<text class="vi" x="94" y="48" text-anchor="middle" font-size="15" font-weight="700" fill="' + BLUE + '">Diện tích</text>' +
    '<text class="en en-swap" x="94" y="48" text-anchor="middle" font-size="15" font-weight="700" fill="' + BLUE + '">Area</text>' +
    '<text class="vi" x="266" y="48" text-anchor="middle" font-size="15" font-weight="700" fill="' + GREEN + '">Năng suất</text>' +
    '<text class="en en-swap" x="266" y="48" text-anchor="middle" font-size="15" font-weight="700" fill="' + GREEN + '">Productivity</text>' +
    '<text class="vi" x="94" y="130" text-anchor="middle" font-size="15" font-weight="700" fill="' + ORANGE + '">Chuyển động</text>' +
    '<text class="en en-swap" x="94" y="130" text-anchor="middle" font-size="15" font-weight="700" fill="' + ORANGE + '">Motion</text>' +
    '<text class="vi" x="266" y="130" text-anchor="middle" font-size="15" font-weight="700" fill="' + PURPLE + '">Lãi kép</text>' +
    '<text class="en en-swap" x="266" y="130" text-anchor="middle" font-size="15" font-weight="700" fill="' + PURPLE + '">Interest</text>' +
    '</g>' +
    '<text x="94" y="74" text-anchor="middle" font-size="15" fill="' + INK + '">x &gt; 0</text>' +
    '<text x="266" y="74" text-anchor="middle" font-size="15" fill="' + INK + '">x ∈ ℕ*</text>' +
    '<g class="bi-svg">' +
    '<text class="vi" x="94" y="156" text-anchor="middle" font-size="15" fill="' + INK + '">v &gt; v_nước</text>' +
    '<text class="en en-swap" x="94" y="156" text-anchor="middle" font-size="15" fill="' + INK + '">v &gt; v_river</text>' +
    '</g>' +
    '<text x="266" y="156" text-anchor="middle" font-size="15" fill="' + INK + '">r &gt; 0</text>' +
    '</svg>';

  var FIG_STEP_3 = '<svg viewBox="0 0 360 185" width="100%">' +
    '<rect width="360" height="185" rx="10" fill="' + PAPER + '"/>' +
    '<text x="180" y="36" text-anchor="middle" font-size="16" font-weight="700" fill="' + INK + '">x² + 4x − 60 = 0</text>' +
    '<rect x="20" y="60" width="150" height="96" rx="8" fill="#f0fdf4" stroke="' + GREEN + '" stroke-width="2"/>' +
    '<rect x="190" y="60" width="150" height="96" rx="8" fill="#fef2f2" stroke="' + RED + '" stroke-width="2"/>' +
    '<text x="95" y="96" text-anchor="middle" font-size="18" font-weight="700" fill="' + GREEN + '">x₁ = 6</text>' +
    '<text x="265" y="96" text-anchor="middle" font-size="18" font-weight="700" fill="' + RED + '">x₂ = −10</text>' +
    '<g class="bi-svg">' +
    '<text class="vi" x="95" y="134" text-anchor="middle" font-size="15" font-weight="700" fill="' + GREEN + '">Thỏa mãn x &gt; 0</text>' +
    '<text class="en en-swap" x="95" y="134" text-anchor="middle" font-size="15" font-weight="700" fill="' + GREEN + '">Valid (x &gt; 0)</text>' +
    '<text class="vi" x="265" y="134" text-anchor="middle" font-size="15" font-weight="700" fill="' + RED + '">Loại vì âm</text>' +
    '<text class="en en-swap" x="265" y="134" text-anchor="middle" font-size="15" font-weight="700" fill="' + RED + '">Rejected (&lt; 0)</text>' +
    '</g></svg>';

  var FIG_CONNECT = '<svg viewBox="0 0 360 190" width="100%">' +
    '<rect width="360" height="190" rx="10" fill="' + PAPER + '"/>' +
    '<rect x="16" y="24" width="152" height="140" rx="8" fill="#eff6ff" stroke="' + BLUE + '" stroke-width="1.8"/>' +
    '<rect x="192" y="24" width="152" height="140" rx="8" fill="#f0fdf4" stroke="' + GREEN + '" stroke-width="1.8"/>' +
    '<g class="bi-svg">' +
    '<text class="vi" x="92" y="54" text-anchor="middle" font-size="15" font-weight="700" fill="' + BLUE + '">Lớp 8: Bậc nhất</text>' +
    '<text class="en en-swap" x="92" y="54" text-anchor="middle" font-size="15" font-weight="700" fill="' + BLUE + '">Gr 8: Linear</text>' +
    '<text class="vi" x="268" y="54" text-anchor="middle" font-size="15" font-weight="700" fill="' + GREEN + '">Lớp 9: Bậc hai</text>' +
    '<text class="en en-swap" x="268" y="54" text-anchor="middle" font-size="15" font-weight="700" fill="' + GREEN + '">Gr 9: Quadratic</text>' +
    '<text class="vi" x="92" y="96" text-anchor="middle" font-size="15" fill="' + INK + '">1 nghiệm duy nhất</text>' +
    '<text class="en en-swap" x="92" y="96" text-anchor="middle" font-size="15" fill="' + INK + '">1 unique root</text>' +
    '<text class="vi" x="268" y="96" text-anchor="middle" font-size="15" fill="' + INK + '">Tối đa 2 nghiệm</text>' +
    '<text class="en en-swap" x="268" y="96" text-anchor="middle" font-size="15" fill="' + INK + '">Up to 2 roots</text>' +
    '<text class="vi" x="268" y="136" text-anchor="middle" font-size="15" font-weight="700" fill="' + RED + '">Phải lọc điều kiện!</text>' +
    '<text class="en en-swap" x="268" y="136" text-anchor="middle" font-size="15" font-weight="700" fill="' + RED + '">Must filter roots!</text>' +
    '</g></svg>';

  var FIG_APPLY = '<svg viewBox="0 0 360 195" width="100%">' +
    '<rect width="360" height="195" rx="10" fill="' + PAPER + '"/>' +
    '<rect x="20" y="52" width="320" height="58" rx="8" fill="#dbeafe" stroke="' + BLUE + '" stroke-width="1.8"/>' +
    '<line x1="50" y1="81" x2="310" y2="81" stroke="' + BLUE + '" stroke-width="2" stroke-dasharray="6,4"/>' +
    '<polygon points="314,81 304,75 304,87" fill="' + BLUE + '"/>' +
    '<g class="bi-svg">' +
    '<text class="vi" x="180" y="34" text-anchor="middle" font-size="16" font-weight="700" fill="' + INK + '">Ca nô đi xuôi và ngược dòng 48 km</text>' +
    '<text class="en en-swap" x="180" y="34" text-anchor="middle" font-size="16" font-weight="700" fill="' + INK + '">Boat going 48 km downstream &amp; upstream</text>' +
    '<text class="vi" x="180" y="72" text-anchor="middle" font-size="15" font-weight="700" fill="' + BLUE + '">Dòng nước chảy: 4 km/h</text>' +
    '<text class="en en-swap" x="180" y="72" text-anchor="middle" font-size="15" font-weight="700" fill="' + BLUE + '">River current: 4 km/h</text>' +
    '<text class="vi" x="180" y="142" text-anchor="middle" font-size="15" font-weight="700" fill="' + GREEN + '">Xuôi dòng: x + 4  |  Ngược dòng: x − 4</text>' +
    '<text class="en en-swap" x="180" y="142" text-anchor="middle" font-size="15" font-weight="700" fill="' + GREEN + '">Downstream: x + 4  |  Upstream: x − 4</text>' +
    '<text class="vi" x="180" y="174" text-anchor="middle" font-size="15" font-weight="700" fill="' + RED + '">Điều kiện bắt buộc: x &gt; 4 (km/h)</text>' +
    '<text class="en en-swap" x="180" y="174" text-anchor="middle" font-size="15" font-weight="700" fill="' + RED + '">Required domain: x &gt; 4 (km/h)</text>' +
    '</g></svg>';

  KL.registerLesson({
    id: 'm9-quadratic-problems',
    version: 1,
    minutes: 30,
    summary: q(
      'Làm sao biến bài toán thực tế thành phương trình bậc hai và không giữ nhầm nghiệm vô lí?',
      'How do you model real-world problems with quadratic equations and avoid keeping invalid roots?'
    ),
    terms: [
      { vi: 'Điều kiện của ẩn', en: 'Domain condition of the unknown', note: q('Ràng buộc thực tế ngay khi gọi ẩn: x > 0 (độ dài), x ∈ ℕ* (số người), x > v_nước (ca nô).', 'Real-world bounds set when defining x: x > 0 (length), x ∈ ℕ* (count), x > v_current.') },
      { vi: 'Đối chiếu điều kiện', en: 'Filtering roots against constraints', note: q('Kiểm tra từng nghiệm của phương trình bậc hai, loại nghiệm âm hoặc vượt giới hạn.', 'Check each quadratic root against domain bounds and reject invalid ones.') },
      { vi: 'Bài toán lãi kép', en: 'Compound interest problem', note: q('Sau 2 kỳ với lãi suất x/kỳ, số tiền là A(1 + x)² (điều kiện x > 0).', 'After 2 periods at rate x, total amount is A(1 + x)² (with x > 0).') }
    ],
    videos: [
      { kind: 'video', lang: 'vi', source: 'VietJack Tiểu học & THCS', verified: '2026-12-17', title: { vi: 'Giải bài toán bằng lập phương trình', en: 'Word problems with equations' }, url: 'https://www.youtube.com/watch?v=T3pB1NRto7c' },
      { kind: 'video', lang: 'vi', source: 'VietJack Tiểu học & THCS', verified: '2026-12-17', title: { vi: 'Các bước giải bài toán', en: 'Steps to solve a word problem' }, url: 'https://www.youtube.com/watch?v=RUQlHMxDcqU' },
      { kind: 'video', lang: 'vi', source: 'THẦY QUANG', verified: '2026-12-17', title: { vi: 'Bài 21 Chương VI', en: 'Lesson 21, Chapter VI' }, url: 'https://www.youtube.com/watch?v=Mze7t8zvA3k' },
      { kind: 'search', lang: 'en', source: 'YouTube', title: q('Quadratic word problems (Khan Academy)', 'Quadratic word problems (Khan Academy)'), url: search('Khan Academy quadratic word problems area motion') },
      { kind: 'search', lang: 'en', source: 'YouTube', title: q('Checking extraneous roots in word problems', 'Checking extraneous roots in word problems'), url: search('quadratic word problems rejecting negative roots') }
    ],
    steps: {
      hook: {
        scenario: q('Một mảnh vườn 20 m × 12 m làm lối đi rộng x (m) bao quanh 4 cạnh, phần trồng rau ở giữa còn 160 m².', 'A 20 m × 12 m plot has a border walkway of width x (m) on all 4 sides, leaving 160 m² for planting.'),
        figure: { svg: FIG_HOOK, alt: q('Vườn rau 20m x 12m có lối đi rộng x bao quanh, phần trồng rau 160 m²', '20m x 12m garden with walkway of width x and 160 m² planting area') },
        text: q('Chiều dài và chiều rộng phần trồng rau là (20 − 2x) và (12 − 2x). Giải (20 − 2x)(12 − 2x) = 160 được hai nghiệm x = 1 và x = 15.', 'The inner rectangle is (20 − 2x) by (12 − 2x). Solving (20 − 2x)(12 − 2x) = 160 gives x = 1 and x = 15.'),
        prompt: q('Tại sao nghiệm x = 15 m là số dương nhưng vẫn phải loại?', 'Why must x = 15 m be rejected even though it is positive?'),
        options: [
          { text: q('Vì lối đi rộng 15 m lớn hơn cả chiều rộng mảnh đất 12 m (cần 0 < x < 6).', 'Because a 15 m walkway exceeds the 12 m plot width (requires 0 < x < 6).') },
          { text: q('Vì phương trình bậc hai chỉ được phép nhận nghiệm nhỏ hơn 10.', 'Because quadratic word problems only allow roots under 10.') },
          { text: q('Vì 15 không phải là ước của diện tích 160 m².', 'Because 15 does not divide 160 evenly.') }
        ],
        answer: 0,
        reveal: q('Chính xác! Chiều rộng phần rau 12 − 2x phải dương nên 0 < x < 6. Vì vậy chỉ nhận x = 1 m và loại x = 15 m!', 'Right! Inner width 12 − 2x > 0 forces 0 < x < 6, so only x = 1 m is valid and x = 15 m is rejected!')
      },
      explore: {
        intro: q('Kéo thanh trượt chiều rộng x của mảnh vườn (chiều dài hơn chiều rộng 4 m) để tìm x ứng với diện tích 60 m².', 'Drag the width slider x for a garden whose length is 4 m longer than its width to reach 60 m².'),
        widget: 'm9-quadratic-problems/garden',
        tasks: [
          { id: 'try-overshoot', auto: true, text: q('Kéo x lớn hơn 6 m để thấy diện tích vượt quá 60 m².', 'Slide x above 6 m to see the area exceed 60 m².') },
          { id: 'match-target', auto: true, text: q('Điều chỉnh x về đúng giá trị cho diện tích 60 m² và đọc phần loại nghiệm âm.', 'Set x to reach exactly 60 m² and note why the negative root is rejected.') }
        ]
      },
      why: {
        blocks: [
          {
            type: 'chain',
            title: q('Quy trình 3 bước giải bài toán bằng cách lập phương trình bậc hai', '3-step workflow for quadratic word problems'),
            items: [
              { svg: FIG_STEP_1, alt: q('Sơ đồ 3 bước lập và giải phương trình bậc hai', '3-step quadratic word problem flowchart'), text: q('Bước 1: Chọn ẩn, ghi đơn vị và điều kiện thực tế thật chặt ngay từ đầu.', 'Step 1: Define the unknown with units and tight domain constraints up front.') },
              { svg: FIG_STEP_2, alt: q('Bốn dạng bài toán thực tế và điều kiện ẩn tương ứng', 'Four real-world problem types and their domain conditions'), text: q('Bước 2: Biểu diễn đại lượng theo ẩn, lập phương trình bậc hai rồi giải tìm nghiệm.', 'Step 2: Express quantities in terms of x, form the quadratic equation, and solve.') },
              { svg: FIG_STEP_3, alt: q('Đối chiếu hai nghiệm x₁ = 6 và x₂ = -10 với điều kiện x > 0', 'Checking roots x₁ = 6 and x₂ = -10 against x > 0'), text: q('Bước 3: Đối chiếu từng nghiệm với điều kiện, loại nghiệm vô lí rồi mới kết luận.', 'Step 3: Filter each root against the domain condition before stating the answer.') }
            ]
          },
          {
            type: 'callout',
            kind: 'warning',
            text: q('Đừng chỉ viết "x > 0"! Số người cần x ∈ ℕ*; vận tốc ca nô cần x > v_nước; lối đi trên đất rộng 12 m cần 0 < x < 6.', 'Never stop at "x > 0"! Counts need x ∈ ℕ*; boat speed needs x > v_river; a border on a 12 m plot needs 0 < x < 6.')
          },
          {
            type: 'callout',
            kind: 'tip',
            text: q('Khi lập phương trình từ bài toán có phân thức (chuyển động, năng suất), nhớ quy đồng khử mẫu và kiểm tra điều kiện mẫu khác 0 trước khi dùng công thức nghiệm.', 'For rational equations (motion, productivity), clear denominators carefully and verify denominators are nonzero before solving.')
          },
          {
            type: 'check',
            question: {
              id: 'm9qp-chk-1',
              type: 'mcq',
              kind: 'predict',
              prompt: q('Gọi x (người) là số học sinh một lớp tham gia trồng cây. Điều kiện chính xác nhất của x là gì?', 'Let x be the number of students planting trees. What is the most accurate domain condition for x?'),
              options: [
                { text: q('x > 0 (mọi số thực dương đều thỏa mãn).', 'x > 0 (any positive real number).'), feedback: q('Số học sinh không thể là số thập phân như 24,5 người.', 'Student count cannot be a fraction like 24.5.') },
                { text: q('x ∈ ℕ* (số nguyên dương).', 'x ∈ ℕ* (positive integer).'), correct: true, feedback: q('Chính xác! Số học sinh phải là số nguyên dương (x ∈ ℕ*).', 'Correct! A count of people must be a positive integer (x ∈ ℕ*).') },
                { text: q('x ≥ 0 vì có thể không có học sinh nào tham gia.', 'x ≥ 0 allowing zero students.'), feedback: q('Nếu x = 0 thì không thể chia số cây cho x (mẫu bằng 0).', 'x = 0 would cause division by zero when sharing trees per student.') },
                { text: q('x ≠ 0 kể cả số nguyên âm cũng được chấp nhận.', 'x ≠ 0 including negative integers.'), feedback: q('Số người không thể mang giá trị âm.', 'Number of people cannot be negative.') }
              ],
              explain: q('Số người tham gia phải là số nguyên dương, tức x ∈ ℕ*.', 'A count of participants must be a positive integer: x ∈ ℕ*.')
            }
          },
          {
            type: 'check',
            question: {
              id: 'm9qp-chk-2',
              type: 'mcq',
              kind: 'predict',
              prompt: q('Một bác nông dân gửi 100 triệu đồng kì hạn 1 năm, lãi nhập gốc với lãi suất x/năm (x > 0). Sau 2 năm số tiền cả gốc lẫn lãi là biểu thức nào?', 'A farmer deposits 100 million VND at annual compound rate x (x > 0). What is the total after 2 years?'),
              options: [
                { text: q('100(1 + 2x) triệu đồng vì cộng dồn hai năm lãi đơn.', '100(1 + 2x) million VND using simple interest.'), feedback: q('Lãi nhập gốc (lãi kép): năm thứ hai tính lãi trên cả gốc lẫn lãi năm đầu.', 'Compound interest applies rate x to the year-1 total, not just the principal.') },
                { text: q('100(1 + x)² triệu đồng.', '100(1 + x)² million VND.'), correct: true, feedback: q('Chuẩn xác! Sau năm 1 có 100(1 + x); sau năm 2 nhân thêm (1 + x) thành 100(1 + x)².', 'Exact! Year 1 gives 100(1 + x); year 2 multiplies by (1 + x) again to give 100(1 + x)².') },
                { text: q('100 + x² triệu đồng vì chỉ bình phương lãi suất x.', '100 + x² million VND by squaring x only.'), feedback: q('Phải nhân cả số tiền gốc 100 với (1 + x)².', 'Multiply the principal 100 by (1 + x)².') },
                { text: q('100x² triệu đồng vì chỉ giữ phần hệ số mũ hai.', '100x² million VND keeping only the squared term.'), feedback: q('Thiếu phần tiền gốc 1 trong thừa số (1 + x).', 'You dropped the principal part 1 inside (1 + x).') }
              ],
              explain: q('Với lãi kép kì hạn 1 năm, sau 2 năm số tiền là A(1 + x)² = 100(1 + x)² triệu đồng.', 'With annual compounding, after 2 years the balance is A(1 + x)² = 100(1 + x)².')
            }
          }
        ]
      },
      summary: {
        figure: { svg: FIG_STEP_1, alt: q('Tóm tắt 3 bước giải bài toán lập phương trình bậc hai', '3-step summary for quadratic word problems') },
        keyPoints: [
          { svg: FIG_STEP_1, alt: q('Ba bước giải bài toán', 'Three solving steps'), text: q('Ba bước: đặt ẩn kèm điều kiện, giải PT, đối chiếu kết luận.', 'Three steps: define variable + domain, solve equation, filter roots.') },
          { svg: FIG_STEP_2, alt: q('Điều kiện thực tế của ẩn', 'Domain constraints'), text: q('Đặt điều kiện chặt: x > 0, x ∈ ℕ*, hoặc x > v_nước.', 'Set tight bounds: x > 0, x ∈ ℕ*, or x > v_current.') },
          { svg: FIG_STEP_3, alt: q('Lọc nghiệm âm', 'Filtering negative roots'), text: q('Luôn đối chiếu cả hai nghiệm và loại nghiệm không thỏa điều kiện.', 'Always check both roots and discard any violating the domain.') }
        ],
        links: [
          { lesson: 'm9-quadratic', note: q('Dùng công thức nghiệm Δ để giải phương trình bậc hai lập được ở Bước 2.', 'Use the quadratic formula Δ to solve the equation built in Step 2.') },
          { lesson: 'm8-word-problems', note: q('Mở rộng từ bài toán lập phương trình bậc nhất lớp 8 sang bậc hai (thêm bước lọc 2 nghiệm).', 'Extends Grade 8 linear word problems to quadratics with two-root filtering.') }
        ]
      },
      practice: {
        questions: [
          {
            id: 'm9qp-p1',
            type: 'mcq',
            kind: 'compute',
            prompt: q('Một hình chữ nhật có chiều dài hơn chiều rộng 5 m và diện tích bằng 36 m². Chiều rộng của hình chữ nhật là bao nhiêu?', 'A rectangle’s length is 5 m more than its width and its area is 36 m². What is its width?'),
            options: [
              { text: q('9 m vì 9 · 4 = 36 và 9 là số lớn hơn.', '9 m since 9 · 4 = 36 and 9 is larger.'), feedback: q('9 m là chiều dài (x + 5), đề bài hỏi chiều rộng x.', '9 m is the length (x + 5); the question asks for width x.') },
              { text: q('4 m.', '4 m.'), correct: true, feedback: q('Chính xác! x(x + 5) = 36 ⇔ x² + 5x − 36 = 0 cho x₁ = 4 (nhận) và x₂ = −9 (loại).', 'Correct! x(x + 5) = 36 gives x₁ = 4 (valid) and x₂ = −9 (rejected).') },
              { text: q('6 m vì cạnh hình vuông diện tích 36 m² bằng 6 m.', '6 m since a 36 m² square has side 6 m.'), feedback: q('Nếu rộng 6 m thì dài 11 m, diện tích là 66 m² ≠ 36 m².', 'Width 6 m gives length 11 m and area 66 m² ≠ 36 m².') },
              { text: q('4 m hoặc −9 m vì cả hai đều là nghiệm của phương trình.', '4 m or −9 m since both satisfy the equation.'), feedback: q('Chiều rộng x > 0 nên phải loại nghiệm x = −9.', 'Width must be positive, so reject x = −9.') }
            ],
            explain: q('Gọi chiều rộng là x (m, x > 0). Ta có x(x + 5) = 36 ⇔ x² + 5x − 36 = 0 ⇒ x = 4 (thỏa mãn) hoặc x = −9 (loại).', 'Let width be x > 0. Then x(x + 5) = 36 ⇒ x = 4 (valid) or x = −9 (rejected).')
          },
          {
            id: 'm9qp-p2',
            type: 'mcq',
            kind: 'find-error',
            prompt: q('Giải bài toán tìm số dãy ghế x của một phòng họp, bạn Lan giải được x₁ = 12 và x₂ = −15 rồi kết luận: "Phòng họp có 12 dãy ghế hoặc −15 dãy ghế." Lan mắc lỗi gì?', 'Solving for the number of seat rows x, Lan got x₁ = 12 and x₂ = −15 and concluded "12 rows or −15 rows." What is Lan’s error?'),
            options: [
              { text: q('Giải sai phương trình bậc hai vì không thể có nghiệm âm.', 'Solved the quadratic wrongly because negative roots are impossible.'), feedback: q('Phương trình bậc hai hoàn toàn có thể có nghiệm âm về mặt đại số.', 'A quadratic can algebraically have a negative root.') },
              { text: q('Quên đối chiếu điều kiện x ∈ ℕ* để loại nghiệm âm x = −15.', 'Forgot to check x ∈ ℕ* and reject the negative root x = −15.'), correct: true, feedback: q('Phát hiện chuẩn! Số dãy ghế phải là số nguyên dương nên phải loại x = −15, chỉ kết luận 12 dãy.', 'Great catch! Row count must be in ℕ*, so reject x = −15 and keep only 12.') },
              { text: q('Chưa đổi dấu nghiệm −15 thành +15 để lấy hai đáp số dương.', 'Forgot to flip −15 to +15 to get two positive answers.'), feedback: q('Không được tự ý đổi dấu nghiệm; +15 không thỏa mãn phương trình ban đầu.', 'Never flip a root’s sign; +15 does not satisfy the equation.') },
              { text: q('Thiếu bước tính trung bình cộng hai nghiệm để ra kết quả.', 'Missed averaging the two roots.'), feedback: q('Không bao giờ lấy trung bình cộng hai nghiệm trong bài toán lập phương trình.', 'Never average roots in word problems.') }
            ],
            explain: q('Bước 3 bắt buộc đối chiếu điều kiện thực tế (x ∈ ℕ*): loại x = −15 và chỉ nhận x = 12 dãy ghế.', 'Step 3 requires checking x ∈ ℕ*: reject x = −15 and keep x = 12 rows.')
          },
          {
            id: 'm9qp-p3',
            type: 'mcq',
            kind: 'compute',
            prompt: q('Một tổ dự định may 120 chiếc áo. Thực tế mỗi ngày may vượt 2 chiếc nên hoàn thành sớm hơn 3 ngày. Gọi x (áo/ngày, x ∈ ℕ*) là năng suất dự định. Phương trình đúng là gì?', 'A team plans to sew 120 shirts. Sewing 2 extra shirts per day finishes 3 days early. With planned rate x ∈ ℕ*, which equation is right?'),
            options: [
              { text: q('120/x − 120/(x + 2) = 3.', '120/x − 120/(x + 2) = 3.'), correct: true, feedback: q('Rất chuẩn! Thời gian dự định là 120/x, thời gian thực tế ít hơn là 120/(x + 2), hiệu bằng 3 ngày.', 'Spot on! Planned time 120/x minus actual time 120/(x + 2) equals 3 days.') },
              { text: q('120/(x + 2) − 120/x = 3 vì năng suất mới lớn hơn năng suất cũ.', '120/(x + 2) − 120/x = 3 because the new rate is larger.'), feedback: q('Năng suất lớn hơn thì thời gian làm ít hơn, nên 120/x > 120/(x + 2).', 'Higher rate means less time, so 120/x > 120/(x + 2).') },
              { text: q('120/x + 120/(x + 2) = 3 vì tổng hai thời gian bằng 3 ngày.', '120/x + 120/(x + 2) = 3 since total time is 3 days.'), feedback: q('3 ngày là hiệu thời gian (sớm hơn 3 ngày), không phải tổng thời gian.', '3 days is the time difference (finished earlier), not the sum.') },
              { text: q('120/x − 120/(x − 2) = 3 vì làm nhanh hơn nên trừ 2.', '120/x − 120/(x − 2) = 3 by subtracting 2.'), feedback: q('Mỗi ngày may vượt 2 chiếc nên năng suất thực tế là x + 2, không phải x − 2.', 'Sewing 2 extra per day means rate x + 2, not x − 2.') }
            ],
            explain: q('Thời gian dự định 120/x (ngày) lớn hơn thời gian thực tế 120/(x + 2) đúng 3 ngày, nên 120/x − 120/(x + 2) = 3 (giải ra x = 8).', 'Planned time 120/x exceeds actual time 120/(x + 2) by 3 days, giving 120/x − 120/(x + 2) = 3 (x = 8).')
          },
          {
            id: 'm9qp-p4',
            type: 'mcq',
            kind: 'what-if',
            prompt: q('Trong bài toán tổ may 120 áo ở trên, nếu đề bài đổi lại thành "mỗi ngày may ít hơn dự định 2 chiếc nên chậm hơn 3 ngày" thì điều kiện của năng suất dự định x cần siết chặt thế nào?', 'In the 120-shirt problem, if the team instead sewed 2 fewer shirts per day and finished 3 days late, how must the condition on x tighten?'),
            options: [
              { text: q('Vẫn chỉ cần x ∈ ℕ* như cũ là đủ.', 'x ∈ ℕ* alone is still sufficient.'), feedback: q('Nếu x = 1 hoặc x = 2 thì năng suất thực tế x − 2 ≤ 0, vô lí!', 'If x = 1 or 2 then actual rate x − 2 ≤ 0, impossible!') },
              { text: q('x ∈ ℕ* và x > 2.', 'x ∈ ℕ* and x > 2.'), correct: true, feedback: q('Chính xác! Năng suất thực tế x − 2 phải dương nên bắt buộc x > 2.', 'Exact! Actual rate x − 2 must be positive, so x > 2 is required.') },
              { text: q('x > 120 để mỗi ngày làm xong toàn bộ đơn hàng.', 'x > 120 to finish in a single day.'), feedback: q('Không cần x > 120, chỉ cần năng suất thực tế x − 2 > 0.', 'x does not need to exceed 120; only x − 2 > 0 is needed.') },
              { text: q('0 < x < 2 để đảm bảo số ngày luôn lớn hơn 3.', '0 < x < 2 to keep days above 3.'), feedback: q('Nếu x < 2 thì x − 2 < 0 (năng suất âm!).', 'If x < 2 then x − 2 < 0 (negative productivity!).') }
            ],
            explain: q('Vì năng suất thực tế là x − 2 > 0 nên điều kiện chặt phải là x ∈ ℕ* và x > 2.', 'Since actual rate is x − 2 > 0, the domain must tighten to x ∈ ℕ* and x > 2.')
          },
          {
            id: 'm9qp-p5',
            type: 'mcq',
            kind: 'connect',
            figure: { svg: FIG_CONNECT, alt: q('So sánh bài toán lập PT bậc nhất lớp 8 và bậc hai lớp 9', 'Comparing Grade 8 linear vs Grade 9 quadratic word problems') },
            prompt: q('So với bài toán lập phương trình bậc nhất ở lớp 8, điểm khác biệt quan trọng nhất ở Bước 3 khi giải bài toán lập phương trình bậc hai lớp 9 là gì?', 'Compared with Grade 8 linear word problems, what is the key difference in Step 3 for Grade 9 quadratic word problems?'),
            options: [
              { text: q('Có thể có tới 2 nghiệm nên phải kiểm tra từng nghiệm (có thể nhận 1 hoặc cả 2 nghiệm).', 'There may be up to 2 roots, so each must be checked (1 or both may be valid).'), correct: true, feedback: q('Liên kết tuyệt vời! Phương trình bậc hai có thể cho 2 nghiệm: thường loại 1 nghiệm âm, nhưng đôi khi cả 2 nghiệm dương đều thỏa mãn.', 'Great connection! A quadratic can yield 2 roots: often one is rejected, though sometimes both positive roots are valid.') },
              { text: q('Không cần đặt điều kiện ẩn ở Bước 1 vì công thức nghiệm Δ tự lọc nghiệm.', 'No need for Step 1 domain conditions since Δ filters roots automatically.'), feedback: q('Công thức Δ chỉ tìm nghiệm đại số, không biết ẩn là chiều dài hay số người.', 'The discriminant Δ only finds algebraic roots, ignoring real-world bounds.') },
              { text: q('Luôn luôn có đúng 1 nghiệm dương và 1 nghiệm âm trong mọi bài toán.', 'There is always exactly 1 positive and 1 negative root.'), feedback: q('Có bài cả hai nghiệm đều dương (như x = 1 và x = 15 ở bài lối đi) nhưng vẫn phải loại nghiệm vượt giới hạn.', 'Both roots can be positive (like x = 1 and x = 15 in the walkway problem) yet one still fails the upper bound.') },
              { text: q('Không bao giờ dùng đơn vị đo cho ẩn x như ở lớp 8.', 'Units are no longer written for x.'), feedback: q('Vẫn phải ghi rõ đơn vị và điều kiện của ẩn ở Bước 1.', 'Units and domain conditions remain mandatory in Step 1.') }
            ],
            explain: q('Phương trình bậc hai có thể có 2 nghiệm, nên Bước 3 phải đối chiếu cẩn thận từng nghiệm với toàn bộ điều kiện thực tế.', 'Quadratics can produce 2 roots, so Step 3 must test every root against all real-world bounds.')
          },
          {
            id: 'm9qp-p6',
            type: 'mcq',
            kind: 'predict',
            prompt: q('Gửi tiết kiệm 50 triệu đồng lãi kép kì hạn 1 năm; sau 2 năm thu được 56,18 triệu đồng. Lãi suất năm x (x > 0) là bao nhiêu?', '50 million VND compounded annually grows to 56.18 million VND in 2 years. What is the annual rate x (x > 0)?'),
            options: [
              { text: q('6,18%/năm vì lấy phần lãi chia cho 100.', '6.18%/year from the extra 6.18 million.'), feedback: q('6,18 triệu là tổng lãi của cả 2 năm trên 50 triệu (tức 12,36% trong 2 năm).', '6.18 million is 2-year total interest on 50 million (12.36%).') },
              { text: q('6%/năm.', '6%/year.'), correct: true, feedback: q('Chính xác! 50(1 + x)² = 56,18 ⇒ (1 + x)² = 1,1236 ⇒ 1 + x = 1,06 (vì x > 0) ⇒ x = 0,06 = 6%.', 'Correct! (1 + x)² = 1.1236 ⇒ 1 + x = 1.06 ⇒ x = 0.06 = 6%.') },
              { text: q('12,36%/năm vì (1 + x)² = 1,1236.', '12.36%/year since (1 + x)² = 1.1236.'), feedback: q('Cần lấy căn bậc hai của 1,1236 là 1,06 rồi trừ 1.', 'Take the square root of 1.1236 (1.06) and subtract 1.') },
              { text: q('5%/năm vì 50 · 1,05² xấp xỉ 56 triệu.', '5%/year since 50 · 1.05² ≈ 56.'), feedback: q('50 · 1,05² = 55,125 triệu, nhỏ hơn 56,18 triệu.', '50 · 1.05² = 55.125, less than 56.18.') }
            ],
            explain: q('Ta có 50(1 + x)² = 56,18 ⇒ (1 + x)² = 1,1236 = 1,06². Do x > 0 nên 1 + x = 1,06 ⇒ x = 0,06 = 6%/năm.', '50(1 + x)² = 56.18 ⇒ (1 + x)² = 1.1236 ⇒ x = 0.06 = 6%/year.')
          }
        ]
      },
      apply: {
        intro: q('Một ca nô chạy xuôi dòng 48 km rồi chạy ngược dòng 48 km hết tổng cộng 5 giờ. Biết vận tốc dòng nước là 4 km/h.', 'A motorboat travels 48 km downstream and 48 km upstream in 5 hours total. The river current is 4 km/h.'),
        figure: { svg: FIG_APPLY, alt: q('Ca nô đi xuôi và ngược dòng 48 km với dòng nước 4 km/h', 'Boat going 48 km downstream and upstream with 4 km/h current') },
        mission: q('Lập phương trình bậc hai để tìm vận tốc riêng của ca nô khi nước yên lặng.', 'Form and solve a quadratic equation to find the boat’s speed in still water.'),
        questions: [
          {
            id: 'm9qp-a1',
            type: 'mcq',
            kind: 'real-world',
            prompt: q('Gọi x (km/h) là vận tốc riêng của ca nô. Điều kiện đúng và phương trình tương ứng là gì?', 'Let x (km/h) be the boat’s still-water speed. What are the valid domain and equation?'),
            options: [
              { text: q('x > 0 và 48/(x + 4) + 48/(x − 4) = 5.', 'x > 0 and 48/(x + 4) + 48/(x − 4) = 5.'), feedback: q('Điều kiện x > 0 chưa đủ chặt: để đi ngược dòng được thì x − 4 > 0, tức x > 4.', 'x > 0 is too loose: going upstream requires x − 4 > 0, so x > 4.') },
              { text: q('x > 4 và 48/(x + 4) + 48/(x − 4) = 5.', 'x > 4 and 48/(x + 4) + 48/(x − 4) = 5.'), correct: true, feedback: q('Chuẩn xác! Cần x > 4 để ngược dòng được; tổng thời gian đi và về bằng 5 giờ.', 'Exact! x > 4 ensures upstream progress, and total round-trip time is 5 hours.') },
              { text: q('x > 4 và 48/(x − 4) − 48/(x + 4) = 5.', 'x > 4 and 48/(x − 4) − 48/(x + 4) = 5.'), feedback: q('Đề cho tổng thời gian là 5 giờ (dấu cộng), không phải hiệu thời gian.', '5 hours is the total time (addition), not the difference.') },
              { text: q('x > 4 và 96/x = 5 vì xuôi dòng và ngược dòng triệt tiêu nhau.', 'x > 4 and 96/x = 5 since currents cancel out.'), feedback: q('Không thể cộng hai vận tốc rồi chia đôi: thời gian tỉ lệ nghịch với vận tốc.', 'Currents do not cancel in travel time; sum the two fractions separately.') }
            ],
            explain: q('Vận tốc xuôi là x + 4, ngược là x − 4 (cần x > 4). Tổng thời gian: 48/(x + 4) + 48/(x − 4) = 5.', 'Downstream speed is x + 4, upstream x − 4 (x > 4). Total time: 48/(x + 4) + 48/(x − 4) = 5.')
          },
          {
            id: 'm9qp-a2',
            type: 'mcq',
            kind: 'real-world',
            prompt: q('Quy đồng phương trình trên được 5x² − 96x − 80 = 0. Vận tốc riêng của ca nô là bao nhiêu?', 'Clearing denominators gives 5x² − 96x − 80 = 0. What is the boat’s still-water speed?'),
            options: [
              { text: q('20 km/h.', '20 km/h.'), correct: true, feedback: q('Xuất sắc! Giải 5x² − 96x − 80 = 0 được x₁ = 20 (thỏa x > 4) và x₂ = −0,8 (loại). Thử lại: 48/24 + 48/16 = 2 + 3 = 5 giờ.', 'Excellent! Roots are x₁ = 20 (valid) and x₂ = −0.8 (rejected). Check: 48/24 + 48/16 = 2 + 3 = 5 h.') },
              { text: q('16 km/h vì 48 : 16 = 3 giờ.', '16 km/h since 48 / 16 = 3 h.'), feedback: q('16 km/h là vận tốc ngược dòng (x − 4), còn vận tốc riêng x = 20 km/h.', '16 km/h is the upstream speed (x − 4); still-water speed is 20 km/h.') },
              { text: q('24 km/h vì 48 : 24 = 2 giờ.', '24 km/h since 48 / 24 = 2 h.'), feedback: q('24 km/h là vận tốc xuôi dòng (x + 4), không phải vận tốc riêng.', '24 km/h is the downstream speed (x + 4), not still-water speed.') },
              { text: q('20 km/h hoặc −0,8 km/h vì cả hai đều là nghiệm.', '20 km/h or −0.8 km/h since both solve the quadratic.'), feedback: q('Loại ngay x = −0,8 vì không thỏa mãn điều kiện x > 4.', 'Reject x = −0.8 immediately as it fails x > 4.') }
            ],
            explain: q('5x² − 96x − 80 = 0 có Δ\' = 48² + 400 = 2704 = 52² ⇒ x₁ = 20 (nhận), x₂ = −0,8 (loại). Vậy vận tốc riêng là 20 km/h.', '5x² − 96x − 80 = 0 gives x₁ = 20 (valid) and x₂ = −0.8 (rejected), so speed is 20 km/h.')
          },
          {
            id: 'm9qp-a3',
            type: 'open',
            kind: 'explain',
            prompt: q('Nêu hai lí do vì sao trong bài toán ca nô trên, điều kiện của x phải là x > 4 chứ không phải x > 0.', 'Give two reasons why the boat problem requires x > 4 rather than just x > 0.'),
            points: [
              q('Vận tốc ngược dòng là x − 4 phải dương để ca nô tiến ngược dòng được.', 'Upstream speed x − 4 must be positive for the boat to move upstream.'),
              q('Mẫu số (x − 4) phải khác 0 để phân thức 48/(x − 4) có nghĩa.', 'Denominator (x − 4) must be nonzero so 48/(x − 4) is defined.'),
              q('Nếu 0 < x ≤ 4 thì ca nô bị nước đẩy lùi hoặc đứng yên, không thể đi ngược dòng.', 'If 0 < x ≤ 4 the current pushes the boat back or stalls it.')
            ],
            model: q('Thứ nhất, vận tốc ngược dòng x − 4 phải dương (x > 4) thì ca nô mới thắng được dòng nước. Thứ hai, mẫu số x − 4 phải khác 0 để phân thức thời gian xác định.', 'First, upstream speed x − 4 must be positive (x > 4) to overcome the current. Second, denominator x − 4 cannot be zero.'),
            explain: q('Điều kiện x > 4 vừa bảo đảm ý nghĩa vật lí (ngược dòng được) vừa bảo đảm mẫu số khác 0.', 'x > 4 guarantees both physical feasibility and a nonzero denominator.')
          }
        ]
      },
      review: {
        cards: [
          { id: 'r-qp-1', front: q('Ba bước giải bài toán bằng cách lập phương trình bậc hai?', 'Three steps for solving quadratic word problems?'), back: q('B1: Chọn ẩn + điều kiện chặt; B2: Lập và giải PT; B3: Đối chiếu điều kiện và kết luận.', 'S1: Variable + tight domain; S2: Form & solve; S3: Filter roots & conclude.'), figure: { svg: FIG_STEP_1, alt: q('Sơ đồ 3 bước', '3-step flowchart') } },
          { id: 'r-qp-2', front: q('Điều kiện ẩn khi x là số người / số sản phẩm?', 'Domain condition when x is people or item count?'), back: q('x ∈ ℕ* (số nguyên dương), và thêm cận trên/dưới nếu đề có trừ bớt.', 'x ∈ ℕ* (positive integer), plus extra bounds if subtracted.'), figure: { svg: FIG_STEP_2, alt: q('Các dạng điều kiện', 'Domain types') } },
          { id: 'r-qp-3', front: q('Điều kiện ẩn khi x là vận tốc riêng ca nô trên sông chảy v₀?', 'Domain condition for boat speed x in current v₀?'), back: q('x > v₀ (để vận tốc ngược dòng x − v₀ > 0).', 'x > v₀ (so upstream speed x − v₀ > 0).'), figure: { svg: FIG_APPLY, alt: q('Ca nô trên sông', 'Boat on river') } },
          { id: 'r-qp-4', front: q('Vì sao nghiệm dương đôi khi vẫn bị loại?', 'Why can a positive root still be rejected?'), back: q('Vì nó vượt giới hạn thực tế (ví dụ lối đi x = 15 m lớn hơn chiều rộng đất 12 m).', 'It may violate an upper bound (e.g., 15 m walkway on a 12 m plot).'), figure: { svg: FIG_HOOK, alt: q('Vườn có lối đi', 'Garden with walkway') } },
          { id: 'r-qp-5', front: q('Công thức số tiền sau 2 kỳ lãi kép với gốc A và lãi suất x?', 'Formula for balance after 2 compound periods with principal A and rate x?'), back: q('A(1 + x)² với điều kiện x > 0.', 'A(1 + x)² with x > 0.'), figure: { svg: FIG_STEP_3, alt: q('Đối chiếu nghiệm', 'Root filtering') } }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
