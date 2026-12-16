/* Lesson: m8-data-charts — Dữ liệu và biểu đồ (Toán 8 KNTT · Chương V Bài 18–20). */
(function (root) {
  'use strict';
  var T = root.KL.svg.t;
  var card = root.KL.svg.card;

  /* Hook figure (distinct from all why-chain figures): same data (T9=82, T10=88) plotted on truncated axis (starts at 80) vs 0-based axis.
   * Left panel (truncated 80..90, 9 px/unit, base y=156): 82 -> h=18 (y=138), 88 -> h=72 (y=84) => looks 4x taller!
   * Right panel (true 0..100, 0.9 px/unit, base y=156): 82 -> h=73.8 (y=82.2), 88 -> h=79.2 (y=76.8) => +7.3% only! */
  var picHook = card([
    /* Left: truncated axis */
    '<line x1="42" y1="156" x2="184" y2="156" stroke="#b91c1c" stroke-width="2"/>',
    '<line x1="42" y1="54" x2="42" y2="156" stroke="#b91c1c" stroke-width="2"/>',
    '<rect x="64" y="138" width="38" height="18" rx="3" fill="#f87171"/>',
    '<rect x="122" y="84" width="38" height="72" rx="3" fill="#dc2626"/>',
    '<text x="36" y="160" text-anchor="end" font-size="18" font-weight="700" fill="#dc2626">80</text>',
    '<text x="83" y="132" text-anchor="middle" font-size="18" font-weight="700" fill="#7f1d1d">82</text>',
    '<text x="141" y="78" text-anchor="middle" font-size="18" font-weight="700" fill="#7f1d1d">88</text>',
    '<text x="83" y="178" text-anchor="middle" font-size="18" fill="#0f172a">T9</text>',
    '<text x="141" y="178" text-anchor="middle" font-size="18" fill="#0f172a">T10</text>',
    T(110, 28, 'Trục cắt từ 80', 'Starts at 80', { size: 18, weight: 700, fill: '#b91c1c' }),

    '<line x1="202" y1="16" x2="202" y2="196" stroke="#cbd5e1" stroke-width="1.5" stroke-dasharray="4 3"/>',

    /* Right: true 0-based axis */
    '<line x1="242" y1="156" x2="384" y2="156" stroke="#0f766e" stroke-width="2"/>',
    '<line x1="242" y1="54" x2="242" y2="156" stroke="#0f766e" stroke-width="2"/>',
    '<rect x="264" y="82.2" width="38" height="73.8" rx="3" fill="#2dd4bf"/>',
    '<rect x="322" y="76.8" width="38" height="79.2" rx="3" fill="#0f766e"/>',
    '<text x="236" y="160" text-anchor="end" font-size="18" font-weight="700" fill="#0f766e">0</text>',
    '<text x="283" y="76" text-anchor="middle" font-size="18" font-weight="700" fill="#134e4a">82</text>',
    '<text x="341" y="70" text-anchor="middle" font-size="18" font-weight="700" fill="#134e4a">88</text>',
    '<text x="283" y="178" text-anchor="middle" font-size="18" fill="#0f172a">T9</text>',
    '<text x="341" y="178" text-anchor="middle" font-size="18" fill="#0f172a">T10</text>',
    T(310, 28, 'Trục đúng từ 0', 'Starts at 0', { size: 18, weight: 700, fill: '#0f766e' }),

    T(200, 214, 'Cùng số liệu 82 và 88 quyển sách!', 'Exact same numbers: 82 and 88 books!', { size: 18, weight: 700, fill: '#1e3a8a' })
  ].join(''), 256);

  /* Chain 1: Grade 8 data classification (Discrete vs Continuous quantitative + Qualitative). */
  var picDataTypes = card([
    '<rect x="12" y="10" width="376" height="92" rx="10" fill="#eff6ff" stroke="#2563eb" stroke-width="1.6"/>',
    T(200, 34, 'Dữ liệu định tính (không phải số)', 'Qualitative (non-numeric)', { size: 18, weight: 700, fill: '#1d4ed8' }),
    T(200, 76, 'Môn yêu thích, quê quán, xếp loại', 'Favorite subject, hometown, grade', { size: 18, fill: '#1e293b' }),

    '<rect x="12" y="112" width="376" height="92" rx="10" fill="#ecfdf5" stroke="#0f766e" stroke-width="1.6"/>',
    T(200, 136, 'Số liệu rời rạc (đếm từng đơn vị)', 'Discrete data (counted)', { size: 18, weight: 700, fill: '#0f766e' }),
    T(200, 178, 'Số học sinh (32, 33), số quyển sách', 'Students (32, 33), book count', { size: 18, fill: '#1e293b' }),

    '<rect x="12" y="214" width="376" height="92" rx="10" fill="#fef3c7" stroke="#d97706" stroke-width="1.6"/>',
    T(200, 238, 'Số liệu liên tục (đo trong khoảng)', 'Continuous data (measured)', { size: 18, weight: 700, fill: '#92400e' }),
    T(200, 280, 'Chiều cao (158,4 cm), thời gian, nhiệt độ', 'Height (158.4 cm), time, temp', { size: 18, fill: '#1e293b' })
  ].join(''), 316);

  /* Chain 2: Choosing the right chart (Pie 50%/25%/25% vs Double Bar vs Line).
   * Pie at (80,82) r=42: 50% (180 deg) right half, 25% (90 deg) bottom-left, 25% (90 deg) top-left. */
  var picChooseChart = card([
    /* Left: Pie chart (exact 180, 90, 90 deg) */
    '<path d="M80,84 L80,42 A42,42 0 0,1 80,126 Z" fill="#2563eb" stroke="#fff" stroke-width="2"/>',
    '<path d="M80,84 L80,126 A42,42 0 0,1 38,84 Z" fill="#0f766e" stroke="#fff" stroke-width="2"/>',
    '<path d="M80,84 L38,84 A42,42 0 0,1 80,42 Z" fill="#d97706" stroke="#fff" stroke-width="2"/>',
    T(80, 160, ['Quạt tròn', 'Tỉ lệ % tổng'], 'Pie (%)', { size: 18, weight: 700, fill: '#1d4ed8' }),

    /* Middle: Double bar */
    '<rect x="164" y="64" width="16" height="62" fill="#2563eb"/>',
    '<rect x="182" y="82" width="16" height="44" fill="#0f766e"/>',
    '<rect x="208" y="48" width="16" height="78" fill="#2563eb"/>',
    '<rect x="226" y="70" width="16" height="56" fill="#0f766e"/>',
    '<line x1="156" y1="126" x2="248" y2="126" stroke="#334155" stroke-width="2"/>',
    T(202, 160, ['Cột kép', 'So 2 nhóm'], 'Double bar', { size: 18, weight: 700, fill: '#0f766e' }),

    /* Right: Line chart */
    '<polyline points="282,112 310,94 338,76 366,52" fill="none" stroke="#dc2626" stroke-width="3"/>',
    '<circle cx="282" cy="112" r="4" fill="#dc2626"/><circle cx="310" cy="94" r="4" fill="#dc2626"/>',
    '<circle cx="338" cy="76" r="4" fill="#dc2626"/><circle cx="366" cy="52" r="4" fill="#dc2626"/>',
    '<line x1="274" y1="126" x2="374" y2="126" stroke="#334155" stroke-width="2"/>',
    T(324, 160, ['Đoạn thẳng', 'Theo thời gian'], 'Line (time)', { size: 18, weight: 700, fill: '#b91c1c' })
  ].join(''), 232);

  /* Chain 3: Representative sample vs biased sample. */
  var picSampling = card([
    '<rect x="12" y="14" width="180" height="146" rx="10" fill="#fef2f2" stroke="#dc2626" stroke-width="1.6"/>',
    T(102, 42, '✗ Mẫu bị lệch', 'Biased sample', { size: 18, weight: 700, fill: '#b91c1c' }),
    '<circle cx="62" cy="96" r="10" fill="#dc2626"/><circle cx="88" cy="96" r="10" fill="#dc2626"/>',
    '<circle cx="114" cy="96" r="10" fill="#dc2626"/><circle cx="140" cy="96" r="10" fill="#dc2626"/>',
    T(102, 134, 'Chỉ hỏi 1 CLB', 'Ask 1 club only', { size: 18, fill: '#7f1d1d' }),

    '<rect x="208" y="14" width="180" height="146" rx="10" fill="#ecfdf5" stroke="#0f766e" stroke-width="1.6"/>',
    T(298, 42, '✓ Mẫu đại diện', 'Representative', { size: 18, weight: 700, fill: '#0f766e' }),
    '<circle cx="258" cy="96" r="10" fill="#2563eb"/><circle cx="284" cy="96" r="10" fill="#0f766e"/>',
    '<circle cx="310" cy="96" r="10" fill="#d97706"/><circle cx="336" cy="96" r="10" fill="#7c3aed"/>',
    T(298, 134, 'Ngẫu nhiên đủ khối', 'Random all grades', { size: 18, fill: '#134e4a' }),

    T(200, 194, ['Mẫu nhỏ hoặc lệch không thể', 'suy ra cho cả tập lớn'], 'Small or biased samples misrepresent the group', { size: 18, weight: 700, fill: '#1e293b' })
  ].join(''), 256);

  /* Connect figure (m8dc-p6): Exact proportional double bar chart comparing 8A vs 8B books read.
   * Scale: 1 book = 3.5 px from base y=160.
   * T9: 8A=20 (h=70, y=90), 8B=16 (h=56, y=104)
   * T10: 8A=24 (h=84, y=76), 8B=28 (h=98, y=62)
   * T11: 8A=30 (h=105, y=55), 8B=22 (h=77, y=83) */
  var picConnect = card([
    '<line x1="44" y1="160" x2="376" y2="160" stroke="#334155" stroke-width="2"/>',
    '<line x1="44" y1="30" x2="44" y2="160" stroke="#334155" stroke-width="2"/>',
    '<text x="36" y="166" text-anchor="end" font-size="18" fill="#334155">0</text>',
    /* Legend */
    '<rect x="190" y="14" width="16" height="16" rx="3" fill="#2563eb"/>',
    '<text x="212" y="28" font-size="18" font-weight="700" fill="#1d4ed8">8A</text>',
    '<rect x="260" y="14" width="16" height="16" rx="3" fill="#0f766e"/>',
    '<text x="282" y="28" font-size="18" font-weight="700" fill="#0f766e">8B</text>',
    /* T9 */
    '<rect x="68" y="90" width="32" height="70" rx="3" fill="#2563eb"/>',
    '<rect x="104" y="104" width="32" height="56" rx="3" fill="#0f766e"/>',
    '<text x="84" y="84" text-anchor="middle" font-size="18" font-weight="700" fill="#1d4ed8">20</text>',
    '<text x="120" y="98" text-anchor="middle" font-size="18" font-weight="700" fill="#0f766e">16</text>',
    '<text x="102" y="184" text-anchor="middle" font-size="18" fill="#0f172a">T9</text>',
    /* T10 */
    '<rect x="174" y="76" width="32" height="84" rx="3" fill="#2563eb"/>',
    '<rect x="210" y="62" width="32" height="98" rx="3" fill="#0f766e"/>',
    '<text x="190" y="70" text-anchor="middle" font-size="18" font-weight="700" fill="#1d4ed8">24</text>',
    '<text x="226" y="56" text-anchor="middle" font-size="18" font-weight="700" fill="#0f766e">28</text>',
    '<text x="208" y="184" text-anchor="middle" font-size="18" fill="#0f172a">T10</text>',
    /* T11 */
    '<rect x="280" y="55" width="32" height="105" rx="3" fill="#2563eb"/>',
    '<rect x="316" y="83" width="32" height="77" rx="3" fill="#0f766e"/>',
    '<text x="296" y="49" text-anchor="middle" font-size="18" font-weight="700" fill="#1d4ed8">30</text>',
    '<text x="332" y="77" text-anchor="middle" font-size="18" font-weight="700" fill="#0f766e">22</text>',
    '<text x="314" y="184" text-anchor="middle" font-size="18" fill="#0f172a">T11</text>',
    T(200, 214, 'Số quyển sách mượn của 8A và 8B', 'Books borrowed by 8A and 8B', { size: 18, weight: 700, fill: '#1e3a8a' })
  ].join(''), 252);

  var picSummary = card([
    '<rect x="12" y="10" width="376" height="92" rx="10" fill="#eff6ff" stroke="#2563eb" stroke-width="1.6"/>',
    T(200, 34, 'Phân loại & thu thập dữ liệu', 'Classify & collect data', { size: 18, weight: 700, fill: '#1d4ed8' }),
    T(200, 76, 'Định tính · Rời rạc (đếm) · Liên tục (đo)', 'Qualitative · Discrete · Continuous', { size: 18, fill: '#1e293b' }),

    '<rect x="12" y="112" width="376" height="92" rx="10" fill="#ecfdf5" stroke="#0f766e" stroke-width="1.6"/>',
    T(200, 136, 'Chọn đúng biểu đồ', 'Pick the right chart', { size: 18, weight: 700, fill: '#0f766e' }),
    T(200, 178, 'Cột kép (2 nhóm) · Quạt (%) · Đoạn thẳng (t)', 'Double bar · Pie (%) · Line (time)', { size: 18, fill: '#1e293b' }),

    '<rect x="12" y="214" width="376" height="92" rx="10" fill="#fef3c7" stroke="#d97706" stroke-width="1.6"/>',
    T(200, 238, 'Kiểm tra biểu đồ & mẫu', 'Check charts & samples', { size: 18, weight: 700, fill: '#92400e' }),
    T(200, 280, 'Soi trục đứng từ 0 và tính đại diện mẫu', 'Check zero baseline & sample bias', { size: 18, fill: '#1e293b' })
  ].join(''), 316);

  root.KL.registerLesson({
    id: 'm8-data-charts',
    version: 1,
    minutes: 35,
    summary: {
      vi: 'Cùng một bảng số liệu, vì sao đổi cách vẽ trục đứng lại khiến cột doanh thu trông cao gấp bốn lần sự thật?',
      en: 'With the exact same table of numbers, why can changing the vertical axis make one bar look four times taller?'
    },
    terms: [
      { vi: 'số liệu rời rạc', en: 'discrete data' },
      { vi: 'số liệu liên tục', en: 'continuous data' },
      { vi: 'tính đại diện của mẫu', en: 'sample representativeness' },
      { vi: 'biểu đồ cột kép', en: 'double bar chart' }
    ],
    videos: [
      { kind: 'video', lang: 'vi', source: 'Thầy Lê Ngọc Diên - Toán THCS', verified: '2026-12-17', title: { vi: 'Thu thập, phân loại dữ liệu', en: 'Collecting and classifying data' }, url: 'https://www.youtube.com/watch?v=o3AhljPTlDA' },
      { kind: 'video', lang: 'vi', source: 'THẦY LIÊM', verified: '2026-12-17', title: { vi: 'Biểu diễn dữ liệu bằng biểu đồ', en: 'Showing data with charts' }, url: 'https://www.youtube.com/watch?v=gAQ8LoNjw_s' },
      { kind: 'video', lang: 'vi', source: 'VietJack Tiểu học & THCS', verified: '2026-12-17', title: { vi: 'Phân tích số liệu từ biểu đồ', en: 'Analysing data from charts' }, url: 'https://www.youtube.com/watch?v=MXZp4DahD58' },
      {
        lang: 'en',
        kind: 'search',
        source: 'YouTube',
        title: { vi: 'Discrete vs continuous data statistics', en: 'Discrete vs continuous data statistics' },
        url: 'https://www.youtube.com/results?search_query=discrete+vs+continuous+data+statistics'
      },
      {
        lang: 'en',
        kind: 'search',
        source: 'YouTube',
        title: { vi: 'Misleading graphs truncated y-axis explained', en: 'Misleading graphs truncated y-axis explained' },
        url: 'https://www.youtube.com/results?search_query=misleading+graphs+truncated+y+axis+explained'
      }
    ],
    steps: {
      hook: {
        scenario: {
          vi: 'Thư viện trường bán 82 quyển sách trong tháng 9 và 88 quyển trong tháng 10. Hai bạn vẽ hai biểu đồ cột khác nhau từ đúng hai con số này.',
          en: 'The school bookshop sold 82 books in September and 88 books in October. Two students drew different bar charts from the exact same two numbers.'
        },
        prompt: {
          vi: 'Vì sao ở biểu đồ bên trái, cột tháng 10 trông cao gấp bốn lần cột tháng 9 dù thực tế chỉ hơn 6 quyển?',
          en: 'Why does the October bar look four times taller on the left even though it is only 6 books higher?'
        },
        figure: {
          svg: picHook,
          alt: {
            vi: 'So sánh biểu đồ cột cắt trục đứng từ 80 khiến cột 88 cao gấp bốn lần cột 82 với biểu đồ trục từ 0',
            en: 'Comparing a bar chart starting at 80 (making 88 look 4x taller than 82) with a zero-based bar chart'
          }
        },
        options: [
          { text: { vi: 'Vì trục đứng bên trái bắt đầu từ 80 thay vì 0, phóng đại phần chênh lệch', en: 'Because the left vertical axis starts at 80 instead of 0, exaggerating the gap' } },
          { text: { vi: 'Vì số 88 thực sự gấp bốn lần số 82 khi làm tròn hàng chục', en: 'Because 88 is actually four times 82 after rounding to tens' } },
          { text: { vi: 'Vì màu đỏ luôn làm cột trông cao hơn màu xanh dù cùng trục', en: 'Because red bars always look taller than teal bars on the same axis' } }
        ],
        answer: 0,
        reveal: {
          vi: 'Đúng rồi! Khi cắt trục đứng từ 80, chiều cao cột chỉ còn 82 − 80 = 2 và 88 − 80 = 8 (tỉ lệ 1 : 4), gây hiểu lầm thị giác mạnh so với tỉ lệ thật 82 : 88.',
          en: 'Right! Starting the axis at 80 shrinks the bars to 82 − 80 = 2 and 88 − 80 = 8 (a 1 : 4 visual ratio), distorting the true 82 : 88 ratio.'
        }
      },

      explore: {
        intro: {
          vi: 'Chọn từng bộ dữ liệu rồi thử ghép với các loại biểu đồ khác nhau để xem loại nào truyền đạt thông tin chính xác nhất.',
          en: 'Pick each dataset and test different chart types to see which visual communicates the data best.'
        },
        widget: 'm8-data-charts/chart-picker',
        tasks: [
          {
            id: 'pick-pie',
            text: { vi: 'Với dữ liệu "Tỉ lệ % chọn CLB lớp 8A", chọn biểu đồ phù hợp nhất để thấy tỉ trọng trên tổng 100%.', en: 'For "8A club choices (% of 100%)", pick the best chart to show shares of a whole.' },
            auto: true
          },
          {
            id: 'pick-line',
            text: { vi: 'Với dữ liệu "Nhiệt độ trung bình 4 tháng", chọn biểu đồ thể hiện rõ xu hướng tăng theo thời gian.', en: 'For "Average temp over 4 months", pick the chart that shows trends over time.' },
            auto: true
          },
          {
            id: 'pick-double',
            text: { vi: 'Với dữ liệu "Số sách mượn lớp 8A và 8B", chọn biểu đồ so sánh trực tiếp hai lớp mỗi tuần.', en: 'For "Books borrowed: 8A vs 8B", pick the chart that compares both classes side by side.' },
            auto: true
          }
        ]
      },

      why: {
        blocks: [
          {
            type: 'chain',
            items: [
              {
                text: {
                  vi: 'Dữ liệu định lượng gồm số liệu rời rạc (đếm nguyên từng đơn vị) và số liệu liên tục (đo trong khoảng).',
                  en: 'Quantitative data includes discrete counts (whole units) and continuous measurements (any value in a range).'
                },
                svg: picDataTypes,
                alt: { vi: 'Phân loại dữ liệu thành định tính, số liệu rời rạc và số liệu liên tục', en: 'Data classification into qualitative, discrete quantitative, and continuous quantitative' }
              },
              {
                text: {
                  vi: 'Chọn biểu đồ theo mục tiêu: quạt tròn cho %, cột kép so 2 nhóm, đoạn thẳng theo thời gian.',
                  en: 'Match chart to goal: pie for %, double bar for 2 groups, line for time trends.'
                },
                svg: picChooseChart,
                alt: { vi: 'Minh hoạ ba loại biểu đồ: hình quạt tròn, cột kép và đoạn thẳng', en: 'Illustrating pie chart, double bar chart, and line chart' }
              },
              {
                text: {
                  vi: 'Kết luận chỉ đáng tin khi mẫu đủ đại diện và đã loại giá trị bất hợp lí.',
                  en: 'Conclusions are reliable only with a representative sample and unreasonable values removed.'
                },
                svg: picSampling,
                alt: { vi: 'So sánh mẫu bị lệch chỉ hỏi một câu lạc bộ với mẫu ngẫu nhiên đại diện đủ các khối', en: 'Comparing a biased single-club sample with a representative random sample' }
              }
            ]
          },
          {
            type: 'callout',
            kind: 'warning',
            text: {
              vi: 'Ba bẫy lớp 8: (1) dùng biểu đồ quạt cho dữ liệu thời gian; (2) kết luận cho cả trường từ mẫu nhỏ bị lệch; (3) tin ngay biểu đồ cắt trục đứng không bắt đầu từ 0.',
              en: 'Three Grade 8 traps: (1) using a pie chart for time trends; (2) generalizing from a small biased sample; (3) trusting a bar chart whose y-axis does not start at 0.'
            }
          },
          {
            type: 'check',
            question: {
              id: 'm8dc-c1',
              type: 'mcq',
              kind: 'explain',
              prompt: {
                vi: 'Trong các dãy dữ liệu sau, dãy nào là số liệu liên tục?',
                en: 'Which of the following datasets is continuous data?'
              },
              explain: {
                vi: 'Chiều cao học sinh đo bằng cm có thể nhận mọi giá trị trong một khoảng (ví dụ 154,2 cm; 154,25 cm) nên là số liệu liên tục; số bạn và số bàn là số đếm rời rạc.',
                en: 'Student height in cm can take any value in an interval (like 154.2 cm), making it continuous; counts of students and desks are discrete.'
              },
              options: [
                {
                  text: { vi: 'Số học sinh đi học mỗi ngày trong tuần (34, 35, 33, 35, 34)', en: 'Students attending each weekday (34, 35, 33, 35, 34)' },
                  feedback: { vi: 'Số học sinh là số đếm nguyên, không thể có 34,5 bạn nên là số liệu rời rạc.', en: 'Student counts are whole numbers (no 34.5 students), so they are discrete.' }
                },
                {
                  text: { vi: 'Chiều cao (cm) của học sinh lớp 8A (152,5; 158,4; 161,0; …)', en: 'Heights (cm) of class 8A students (152.5, 158.4, 161.0, ...)' },
                  correct: true,
                  feedback: { vi: 'Chính xác! Chiều cao là đại lượng đo được và nhận giá trị bất kì trong khoảng nên là số liệu liên tục.', en: 'Correct! Height is measured and can take any value in a range, so it is continuous.' }
                },
                {
                  text: { vi: 'Số bộ bàn ghế trong các phòng học (18, 20, 20, 16)', en: 'Number of desks in classrooms (18, 20, 20, 16)' },
                  feedback: { vi: 'Số bộ bàn ghế đếm theo từng bộ nguyên nên là số liệu rời rạc.', en: 'Desks are counted in whole units, making this discrete data.' }
                }
              ]
            }
          }
        ]
      },

      summary: {
        figure: {
          svg: picSummary,
          alt: { vi: 'Tóm tắt phân loại dữ liệu, cách chọn biểu đồ phù hợp và kiểm tra trục đứng cùng tính đại diện', en: 'Summary of data classification, chart selection, zero baseline, and sample bias' }
        },
        keyPoints: [
          {
            text: { vi: 'Rời rạc là số đếm nguyên; liên tục là giá trị đo trong khoảng.', en: 'Discrete data is counted; continuous data is measured in a range.' },
            svg: picDataTypes,
            alt: { vi: 'Dữ liệu định tính, rời rạc và liên tục', en: 'Qualitative, discrete, and continuous data' }
          },
          {
            text: { vi: 'Quạt tròn cho %, cột kép cho 2 nhóm, đoạn thẳng cho thời gian.', en: 'Pie for %, double bar for 2 groups, line for time trends.' },
            svg: picChooseChart,
            alt: { vi: 'Chọn biểu đồ phù hợp', en: 'Choosing the right chart' }
          },
          {
            text: { vi: 'Luôn kiểm tra mẫu đại diện và trục đứng bắt đầu từ 0.', en: 'Always check sample bias and a zero vertical axis.' },
            svg: picSampling,
            alt: { vi: 'Tính đại diện của mẫu thống kê', en: 'Sample representativeness' }
          }
        ],
        links: [
          {
            lesson: 'm7-data',
            note: {
              vi: 'Ôn lại cách đọc và vẽ biểu đồ hình quạt tròn cùng biểu đồ đoạn thẳng cơ bản ở lớp 7.',
              en: 'Review Grade 7 basics of reading and drawing pie charts and line charts.'
            }
          },
          {
            lesson: 'm7-data-problems',
            note: {
              vi: 'Ôn lại cách tính tỉ lệ phần trăm và tổng số lượng từ bảng thống kê lớp 7.',
              en: 'Review Grade 7 percentage and total calculations from statistical tables.'
            }
          }
        ]
      },

      practice: {
        questions: [
          {
            id: 'm8dc-p1',
            type: 'mcq',
            kind: 'explain',
            prompt: {
              vi: 'Trong bảng thu thập dữ liệu một buổi tập thể dục: (1) Thời gian chạy 100 m (giây); (2) Số lần bật xa đạt chuẩn. Phân loại nào đúng?',
              en: 'In a PE session table: (1) 100 m sprint time (seconds); (2) Number of qualifying long jumps. Which classification is right?'
            },
            explain: {
              vi: 'Thời gian chạy 100 m đo được với giá trị thập phân tuỳ ý trong khoảng (liên tục); số lần bật xa là số đếm nguyên (rời rạc).',
              en: 'Sprint time can take any value in a range (continuous); number of jumps is counted in whole units (discrete).'
            },
            options: [
              {
                text: { vi: '(1) liên tục, (2) rời rạc', en: '(1) continuous, (2) discrete' },
                correct: true,
                feedback: { vi: 'Chính xác! Thời gian đo liên tục trong khoảng, còn số lần bật xa là số đếm rời rạc.', en: 'Correct! Time is measured continuously, while jump count is discrete.' }
              },
              {
                text: { vi: '(1) rời rạc, (2) liên tục', en: '(1) discrete, (2) continuous' },
                feedback: { vi: 'Bị ngược rồi: thời gian có thể là 14,32 giây (liên tục), còn số lần bật xa chỉ nhận số nguyên.', en: 'Reversed: time can be 14.32 s (continuous), whereas jump counts are integers.' }
              },
              {
                text: { vi: 'Cả hai đều là dữ liệu định tính', en: 'Both are qualitative data' },
                feedback: { vi: 'Cả hai đều biểu diễn bằng con số nên đều là dữ liệu định lượng.', en: 'Both are expressed as numbers, so both are quantitative.' }
              }
            ]
          },
          {
            id: 'm8dc-p2',
            type: 'mcq',
            kind: 'find-error',
            prompt: {
              vi: 'Nam vẽ một biểu đồ hình quạt tròn để biểu diễn nhiệt độ trung bình của Hà Nội qua 12 tháng trong năm. Lỗi sai của Nam là gì?',
              en: 'Nam drew a pie chart to display Hanoi’s average temperature across the 12 months of the year. What is Nam’s mistake?'
            },
            explain: {
              vi: 'Nhiệt độ từng tháng không cộng lại thành một tổng 100% có nghĩa, mà là sự thay đổi theo thời gian — phải dùng biểu đồ đoạn thẳng.',
              en: 'Monthly temperatures do not add up to a meaningful 100% whole; they track change over time and need a line chart.'
            },
            options: [
              {
                text: { vi: 'Biểu đồ quạt chỉ dùng cho tỉ lệ phần của tổng 100%; dữ liệu theo thời gian phải dùng đoạn thẳng', en: 'Pie charts show shares of a 100% whole; time-series data needs a line chart' },
                correct: true,
                feedback: { vi: 'Bắt lỗi quá chuẩn! Cộng 12 nhiệt độ tháng không tạo thành một tổng ý nghĩa; biểu đồ đoạn thẳng mới cho thấy xu hướng nóng – lạnh.', en: 'Spot on! Summing 12 temperatures has no part-to-whole meaning; a line chart shows seasonal trends.' }
              },
              {
                text: { vi: 'Biểu đồ quạt chỉ vẽ được tối đa 4 hình quạt', en: 'A pie chart can only have at most 4 slices' },
                feedback: { vi: 'Biểu đồ quạt có thể có nhiều hơn 4 phần nếu chúng là tỉ lệ % của một tổng; vấn đề ở đây là bản chất dữ liệu thời gian.', en: 'Pie charts can have more than 4 slices if they form a whole; the error is using it for temperature over time.' }
              },
              {
                text: { vi: 'Nam không sai vì 12 tháng ghép lại thành đúng 1 năm', en: 'Nam is right because 12 months make 1 full year' },
                feedback: { vi: '12 tháng ghép thành 1 năm, nhưng 12 con số nhiệt độ (°C) không phải các phần chia ra từ một tổng nhiệt độ.', en: '12 months make a year, but 12 temperature readings are not shares of a total temperature.' }
              }
            ]
          },
          {
            id: 'm8dc-p3',
            type: 'mcq',
            kind: 'compute',
            prompt: {
              vi: 'Lớp 8A có 40 học sinh, trong đó 14 bạn đi học bằng xe đạp. Khi vẽ biểu đồ hình quạt tròn, nhóm đi xe đạp chiếm bao nhiêu phần trăm và góc ở tâm bao nhiêu độ?',
              en: 'Class 8A has 40 students, and 14 bike to school. On a pie chart, what percentage and central angle represent the biking group?'
            },
            explain: {
              vi: 'Tỉ lệ phần trăm: 14 / 40 = 0,35 = 35%. Góc ở tâm: 35% × 360° = 126°.',
              en: 'Percentage: 14 / 40 = 0.35 = 35%. Central angle: 35% × 360° = 126°.'
            },
            options: [
              {
                text: { vi: '35% và 126°', en: '35% and 126°' },
                correct: true,
                feedback: { vi: 'Chính xác! 14 : 40 = 35% và 0,35 × 360° = 126°.', en: 'Correct! 14 / 40 = 35% and 0.35 × 360° = 126°.' }
              },
              {
                text: { vi: '35% và 35°', en: '35% and 35°' },
                feedback: { vi: 'Một vòng tròn là 360° chứ không phải 100°, nên 35% tương ứng 0,35 × 360° = 126°.', en: 'A full circle is 360°, not 100°, so 35% corresponds to 0.35 × 360° = 126°.' }
              },
              {
                text: { vi: '28% và 100,8°', en: '28% and 100.8°' },
                feedback: { vi: 'Em đã chia 14 cho 50 thay vì chia cho sĩ số 40 bạn.', en: 'You divided 14 by 50 instead of the class size of 40.' }
              }
            ]
          },
          {
            id: 'm8dc-p4',
            type: 'mcq',
            kind: 'what-if',
            prompt: {
              vi: 'Biểu đồ cột điểm trung bình Toán của 4 lớp (8,0; 8,2; 8,4; 8,6) đang có trục đứng bắt đầu từ 0. Nếu cắt trục đứng bắt đầu từ 7,8 thì cảm giác nhìn thay đổi ra sao?',
              en: 'A bar chart of four classes’ math averages (8.0, 8.2, 8.4, 8.6) starts its y-axis at 0. If the axis is truncated to start at 7.8, how does the visual impression change?'
            },
            explain: {
              vi: 'Khi bắt đầu từ 7,8, chiều cao cột 8,0 chỉ còn 0,2 còn cột 8,6 là 0,8 — trông cao gấp 4 lần dù thực tế 8,6 chỉ hơn 8,0 là 7,5%.',
              en: 'Starting at 7.8 gives bar heights 0.2 vs 0.8 — making 8.6 look 4 times taller even though it is only 7.5% higher.'
            },
            options: [
              {
                text: { vi: 'Cột 8,6 trông cao gấp 4 lần cột 8,0, phóng đại quá mức sự chênh lệch nhỏ', en: 'The 8.6 bar looks 4 times taller than 8.0, exaggerating a small gap' },
                correct: true,
                feedback: { vi: 'Rất tỉnh táo! (8,6 − 7,8) / (8,0 − 7,8) = 0,8 / 0,2 = 4 lần, dễ đánh lừa người xem.', en: 'Sharp eye! (8.6 − 7.8) / (8.0 − 7.8) = 4x, easily misleading readers.' }
              },
              {
                text: { vi: 'Cả bốn cột đều cao bằng nhau vì chênh lệch đều là 0,2 điểm', en: 'All four bars look equal because each step is 0.2 points' },
                feedback: { vi: 'Cắt trục làm nổi bật bậc thang giữa các cột chứ không làm chúng bằng nhau.', en: 'Truncating the axis exaggerates the stair-step differences rather than equalizing them.' }
              },
              {
                text: { vi: 'Tỉ lệ chiều cao giữa cột 8,6 và cột 8,0 vẫn giữ nguyên như khi trục bắt đầu từ 0', en: 'The height ratio between 8.6 and 8.0 stays the same as with a 0 baseline' },
                feedback: { vi: 'Tỉ lệ chiều cao chỉ giữ nguyên khi trục đứng bắt đầu đúng từ 0.', en: 'Bar height ratios stay proportional only when the axis starts at 0.' }
              }
            ]
          },
          {
            id: 'm8dc-p5',
            type: 'mcq',
            kind: 'explain',
            prompt: {
              vi: 'Để khảo sát môn thể thao yêu thích của 600 học sinh toàn trường, cách chọn mẫu nào đảm bảo tính đại diện tốt nhất?',
              en: 'To survey the favorite sport of all 600 students in a school, which sampling method is most representative?'
            },
            explain: {
              vi: 'Chọn ngẫu nhiên học sinh từ đủ cả 4 khối 6, 7, 8, 9 giúp mọi nhóm tuổi và sở thích đều có cơ hội góp mặt như nhau.',
              en: 'Randomly sampling students across all four grades (6–9) gives every group a fair chance to be represented.'
            },
            options: [
              {
                text: { vi: 'Chọn ngẫu nhiên mỗi lớp 5 học sinh ở đủ bốn khối 6, 7, 8, 9', en: 'Randomly pick 5 students per class across all grades 6, 7, 8, and 9' },
                correct: true,
                feedback: { vi: 'Chính xác! Lấy mẫu ngẫu nhiên phủ đều các khối giúp kết quả phản ánh đúng toàn trường.', en: 'Correct! Random sampling across all grades fairly reflects the whole school.' }
              },
              {
                text: { vi: 'Chỉ phỏng vấn 30 bạn đang chơi bóng đá ngoài sân giờ ra chơi', en: 'Interview only 30 students playing soccer on the field at recess' },
                feedback: { vi: 'Mẫu này bị lệch nặng về nhóm thích bóng đá, bỏ qua các bạn thích môn khác.', en: 'This sample is heavily biased toward soccer players.' }
              },
              {
                text: { vi: 'Chỉ hỏi 15 bạn thân nhất trong lớp 8A cho nhanh', en: 'Ask only 15 close friends in class 8A to save time' },
                feedback: { vi: 'Mẫu vừa quá nhỏ vừa chỉ gói gọn trong một nhóm bạn cùng lớp nên không đại diện cho 600 học sinh.', en: 'Too small and limited to one friend group to represent 600 students.' }
              }
            ]
          },
          {
            id: 'm8dc-p6',
            type: 'mcq',
            kind: 'connect',
            figure: {
              svg: picConnect,
              alt: { vi: 'Biểu đồ cột kép số quyển sách mượn của lớp 8A và 8B trong ba tháng 9, 10, 11', en: 'Double bar chart of books borrowed by classes 8A and 8B in months 9, 10, and 11' }
            },
            prompt: {
              vi: 'Nối với bài Thống kê lớp 7: nhìn biểu đồ cột kép số sách mượn trong 3 tháng của lớp 8A và 8B, tổng số sách lớp 8A mượn nhiều hơn lớp 8B bao nhiêu quyển?',
              en: 'Connecting Grade 7 Data: from the double bar chart of books borrowed over 3 months, how many more books in total did class 8A borrow than 8B?'
            },
            explain: {
              vi: 'Tổng lớp 8A: 20 + 24 + 30 = 74 quyển. Tổng lớp 8B: 16 + 28 + 22 = 66 quyển. Lớp 8A nhiều hơn 74 − 66 = 8 quyển.',
              en: 'Class 8A total: 20 + 24 + 30 = 74 books. Class 8B total: 16 + 28 + 22 = 66 books. Difference: 74 − 66 = 8 books.'
            },
            options: [
              {
                text: { vi: '8 quyển', en: '8 books' },
                correct: true,
                feedback: { vi: 'Chuẩn xác! 8A mượn 74 quyển, 8B mượn 66 quyển, chênh nhau đúng 8 quyển.', en: 'Spot on! 8A borrowed 74 books and 8B borrowed 66, a difference of 8 books.' }
              },
              {
                text: { vi: '4 quyển', en: '4 books' },
                feedback: { vi: '4 quyển chỉ là hiệu của riêng tháng 9 (20 − 16), chưa cộng đủ ba tháng.', en: '4 books is only the September difference (20 − 16), not the 3-month total.' }
              },
              {
                text: { vi: '12 quyển', en: '12 books' },
                feedback: { vi: 'Em đã cộng thêm 4 ở tháng 10 thay vì trừ đi (tháng 10 lớp 8B mượn nhiều hơn 8A 4 quyển).', en: 'In October 8B borrowed 4 more than 8A, so subtract 4 rather than adding it.' }
              }
            ]
          }
        ]
      },

      apply: {
        intro: {
          vi: 'Vận dụng kĩ năng chọn biểu đồ, thiết kế khảo sát và phát hiện biểu đồ gây hiểu lầm trong đời sống.',
          en: 'Apply chart selection, survey design, and misleading-graph checks to everyday situations.'
        },
        questions: [
          {
            id: 'm8dc-a1',
            type: 'mcq',
            kind: 'real-world',
            prompt: {
              vi: 'Một tờ quảng cáo in biểu đồ cột doanh thu tăng từ 92 triệu đồng (tháng 1) lên 96 triệu đồng (tháng 2), nhưng trục đứng bắt đầu từ 90 triệu khiến cột tháng 2 cao gấp ba lần cột tháng 1. Nhận xét nào đúng?',
              en: 'An ad prints a bar chart showing revenue rising from 92 million VND (Jan) to 96 million VND (Feb), with the y-axis starting at 90 million so Feb looks 3 times taller. Which critique is accurate?'
            },
            explain: {
              vi: 'Thực tế doanh thu chỉ tăng 4 / 92 ≈ 4,3%, nhưng việc cắt trục đứng từ 90 tạo chiều cao cột 2 và 6 (gấp 3 lần), gây hiểu lầm về tốc độ tăng trưởng.',
              en: 'Actual revenue grew only 4 / 92 ≈ 4.3%, while starting the axis at 90 creates bar heights 2 and 6 (3x), misleading viewers.'
            },
            options: [
              {
                text: { vi: 'Biểu đồ gây hiểu lầm vì trục cắt từ 90; thực tế chỉ tăng khoảng 4,3%', en: 'Misleading because the axis starts at 90; real growth is only about 4.3%' },
                correct: true,
                feedback: { vi: 'Rất chuẩn! Đọc biểu đồ ngoài đời luôn phải liếc nhanh gốc trục đứng có bắt đầu từ 0 hay không.', en: 'Spot on! Always check whether a real-world bar chart starts at 0.' }
              },
              {
                text: { vi: 'Biểu đồ hoàn toàn trung thực vì doanh thu tháng 2 thực sự gấp 3 lần tháng 1', en: 'Completely honest because February revenue is truly 3 times January' },
                feedback: { vi: '96 triệu chỉ hơn 92 triệu có 4 triệu, không hề gấp 3 lần.', en: '96 million is only 4 million above 92 million, nowhere near 3 times.' }
              },
              {
                text: { vi: 'Cần đổi sang biểu đồ hình quạt tròn để thấy rõ doanh thu tăng gấp ba', en: 'Switch to a pie chart to show revenue tripling clearly' },
                feedback: { vi: 'Doanh thu không hề tăng gấp ba; chỉ cần vẽ lại biểu đồ cột với trục đứng bắt đầu từ 0.', en: 'Revenue did not triple; simply redraw the bar chart starting at 0.' }
              }
            ]
          },
          {
            id: 'm8dc-a2',
            type: 'mcq',
            kind: 'real-world',
            prompt: {
              vi: 'Đoàn trường muốn so sánh khối lượng rác tái chế (kg) của hai khối 8 và 9 theo 4 loại: Giấy, Nhựa, Kim loại, Thuỷ tinh. Nên chọn biểu đồ nào để học sinh dễ so sánh từng loại nhất?',
              en: 'The school youth union wants to compare recycled waste (kg) of Grades 8 and 9 across 4 materials: Paper, Plastic, Metal, Glass. Which chart makes per-material comparison clearest?'
            },
            explain: {
              vi: 'Có 2 nhóm (khối 8 và khối 9) trên 4 hạng mục rời rạc (không phải chuỗi thời gian, không chỉ xem tỉ lệ %) nên biểu đồ cột kép là phù hợp nhất.',
              en: 'Comparing 2 groups (Grades 8 and 9) across 4 discrete categories is clearest with a double bar chart.'
            },
            options: [
              {
                text: { vi: 'Biểu đồ cột kép', en: 'Double bar chart' },
                correct: true,
                feedback: { vi: 'Chính xác! Hai cột đứng cạnh nhau ở mỗi loại rác giúp so sánh khối 8 và khối 9 ngay lập tức.', en: 'Correct! Side-by-side bars for each material make comparing Grades 8 and 9 instant.' }
              },
              {
                text: { vi: 'Biểu đồ đoạn thẳng', en: 'Line chart' },
                feedback: { vi: 'Giấy, Nhựa, Kim loại, Thuỷ tinh không phải chuỗi thời gian nên nối đoạn thẳng là không hợp lí.', en: 'Material categories are not a time sequence, so connecting them with a line is inappropriate.' }
              },
              {
                text: { vi: 'Một biểu đồ hình quạt tròn duy nhất', en: 'A single pie chart' },
                feedback: { vi: 'Một biểu đồ quạt chỉ biểu diễn tỉ lệ % của một tập duy nhất, không so trực tiếp số kg của hai khối.', en: 'One pie chart shows % shares of a single group, not kg comparisons of two grades.' }
              }
            ]
          },
          {
            id: 'm8dc-a3',
            type: 'open',
            kind: 'real-world',
            prompt: {
              vi: 'Trường em có 400 học sinh (10 lớp) và muốn biết tỉ lệ phần trăm học sinh ủng hộ 4 phương án đồng phục thể dục mới. Hãy đề xuất: (1) cách lấy mẫu khoảng 60 bạn sao cho đại diện; (2) loại biểu đồ phù hợp nhất để báo cáo.',
              en: 'Your school has 400 students (10 classes) and wants the percentage supporting 4 new PE uniform options. Propose: (1) how to sample ~60 students fairly; (2) the best chart to report the percentages.'
            },
            explain: {
              vi: 'Lấy ngẫu nhiên 6 học sinh ở mỗi lớp trong cả 10 lớp (6 × 10 = 60 bạn) để đảm bảo đủ các khối, rồi biểu diễn tỉ lệ phần trăm bằng biểu đồ hình quạt tròn.',
              en: 'Randomly pick 6 students from each of the 10 classes (60 total) for fair representation, then show percentage shares with a pie chart.'
            },
            model: {
              vi: '(1) Để mẫu 60 bạn đại diện cho 400 học sinh, ta bốc thăm ngẫu nhiên mỗi lớp 6 bạn (cả 10 lớp, đủ các khối), tránh chỉ hỏi một lớp hay một nhóm bạn thân. (2) Vì mục tiêu là trình bày tỉ lệ phần trăm từng phương án trên tổng 100%, biểu đồ hình quạt tròn là phù hợp nhất.',
              en: '(1) Randomly draw 6 students from each of the 10 classes (60 total) so every grade is fairly represented, rather than asking only one class or friend group. (2) Since the goal is percentage shares of a 100% total, a pie chart is the best choice.'
            },
            points: [
              { vi: 'Chọn ngẫu nhiên đều khắp cả 10 lớp (6 bạn/lớp = 60 bạn) để mẫu có tính đại diện.', en: 'Sample randomly across all 10 classes (6 per class = 60) for representativeness.' },
              { vi: 'Giải thích tránh chọn lệch (chỉ hỏi 1 lớp hoặc nhóm bạn quen).', en: 'Note avoiding bias (not just one class or friends).' },
              { vi: 'Chọn biểu đồ hình quạt tròn vì cần thể hiện tỉ lệ phần trăm trên tổng 100%.', en: 'Choose a pie chart because the goal is showing % shares of 100%.' }
            ]
          }
        ]
      },

      review: {
        cards: [
          {
            id: 'm8dc-r1',
            front: { vi: 'Số liệu rời rạc khác số liệu liên tục ở điểm nào?', en: 'How does discrete data differ from continuous data?' },
            back: { vi: 'Rời rạc là số đếm nguyên từng đơn vị (số học sinh); liên tục nhận mọi giá trị trong một khoảng đo (chiều cao, thời gian).', en: 'Discrete data is counted in whole units; continuous data can take any measured value in an interval.' }
          },
          {
            id: 'm8dc-r2',
            front: { vi: 'Khi nào nên dùng biểu đồ cột kép?', en: 'When should you use a double bar chart?' },
            back: { vi: 'Khi cần so sánh trực tiếp hai nhóm dữ liệu trên cùng các hạng mục rời rạc.', en: 'When comparing two groups side by side across the same discrete categories.' }
          },
          {
            id: 'm8dc-r3',
            front: { vi: 'Khi nào dùng biểu đồ hình quạt tròn và khi nào KHÔNG dùng?', en: 'When to use a pie chart, and when NOT to?' },
            back: { vi: 'Dùng khi thể hiện tỉ lệ phần trăm từng phần của tổng 100%; không dùng cho dữ liệu biến đổi theo thời gian.', en: 'Use for percentage shares of a 100% whole; never use for time-series trends.' }
          },
          {
            id: 'm8dc-r4',
            front: { vi: 'Cách tính góc ở tâm của một hình quạt khi biết tỉ lệ p%?', en: 'How do you calculate a pie slice central angle from p%?' },
            back: { vi: 'Góc ở tâm = (p / 100) × 360° (hoặc giá trị phần / tổng × 360°).', en: 'Central angle = (p / 100) × 360° (or part / total × 360°).' }
          },
          {
            id: 'm8dc-r5',
            front: { vi: 'Vì sao trục đứng không bắt đầu từ 0 có thể gây hiểu lầm?', en: 'Why can a vertical axis not starting at 0 be misleading?' },
            back: { vi: 'Nó cắt bớt phần gốc của cột, phóng đại giả tạo tỉ lệ chiều cao giữa các giá trị gần nhau.', en: 'It cuts off the base of bars, artificially exaggerating height ratios between close values.' }
          },
          {
            id: 'm8dc-r6',
            front: { vi: 'Thế nào là một mẫu khảo sát có tính đại diện?', en: 'What makes a survey sample representative?' },
            back: { vi: 'Mẫu đủ lớn và được chọn ngẫu nhiên phủ đều các nhóm trong tổng thể, không thiên lệch về một nhóm nhỏ.', en: 'Large enough and randomly chosen across all subgroups without favoring one narrow group.' }
          }
        ]
      }
    }
  });
})(typeof window === 'undefined' ? globalThis : window);
