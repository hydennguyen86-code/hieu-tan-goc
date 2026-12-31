/* Lesson: m8-data-charts — Dữ liệu và biểu đồ (Toán 8 KNTT · Chương V Bài 18–20). */
(function (root) {
  'use strict';
  var card = root.KL.svg.card;
  function BI(x, y, vi, en, opts) {
    opts = opts || {};
    var fs = opts.size || 21;
    var enFs = Math.max(18, opts.enSize || 18);
    var gap = Math.ceil(fs * 1.2);
    var anchor = opts.anchor || 'middle';
    var fill = opts.fill || '#1e293b';
    var w = opts.weight ? ' font-weight="' + opts.weight + '"' : '';
    return '<g class="bi-svg">' +
      '<text class="vi" x="' + x + '" y="' + y + '" text-anchor="' + anchor + '" font-size="' + fs + '"' + w + ' fill="' + fill + '">' + vi + '</text>' +
      '<text class="en" x="' + x + '" y="' + (y + gap) + '" text-anchor="' + anchor + '" font-size="' + enFs + '"' + w + ' fill="' + fill + '">' + en + '</text>' +
      '</g>';
  }
  function N(x, y, txt, opts) {
    opts = opts || {};
    var fs = opts.size || 21;
    var anchor = opts.anchor || 'middle';
    var fill = opts.fill || '#1e293b';
    var w = opts.weight ? ' font-weight="' + opts.weight + '"' : '';
    return '<text x="' + x + '" y="' + y + '" text-anchor="' + anchor + '" font-size="' + fs + '"' + w + ' fill="' + fill + '">' + txt + '</text>';
  }

  /* A short label with its own English word in the same place (VI, or VI+EN: Vietnamese; EN: English). */
  function S(x, y, vi, en) {
    var at = ' x="' + x + '" y="' + y + '" text-anchor="middle" font-size="21" fill="#0f172a">';
    return '<g class="bi-svg"><text class="vi"' + at + vi + '</text><text class="en en-swap"' + at + en + '</text></g>';
  }

  /* Hook figure: same data (T9=73, T10=79) plotted on truncated axis (starts at 70) vs 0-based axis.
   * Left panel (truncated 70..80, 9 px/unit, base y=162): 73 -> h=27 (y=135), 79 -> h=81 (y=81) => looks 3x taller!
   * Right panel (true 0..100, 0.9 px/unit, base y=162): 73 -> h=65.7 (y=96.3), 79 -> h=71.1 (y=90.9).
   * No titles or values that name the trick: the learner finds it on the axes. */
  var picHook = card([
    /* Left: truncated axis */
    '<line x1="42" y1="162" x2="184" y2="162" stroke="#b91c1c" stroke-width="2"/>',
    '<line x1="42" y1="68" x2="42" y2="162" stroke="#b91c1c" stroke-width="2"/>',
    '<rect class="bar-t1" x="64" y="135" width="38" height="27" rx="3" fill="#f87171"/>',
    '<rect class="bar-t2" x="122" y="81" width="38" height="81" rx="3" fill="#dc2626"/>',
    N(36, 166, '70', { weight: 700, fill: '#dc2626', anchor: 'end' }),
    S(83, 186, 'T9', 'Sep'),
    S(141, 186, 'T10', 'Oct'),
    BI(110, 26, 'Hình trái', 'Left chart', { size: 21, weight: 700, fill: '#b91c1c' }),

    '<line x1="202" y1="14" x2="202" y2="196" stroke="#cbd5e1" stroke-width="1.5" stroke-dasharray="4 3"/>',

    /* Right: true 0-based axis */
    '<line x1="242" y1="162" x2="384" y2="162" stroke="#0f766e" stroke-width="2"/>',
    '<line x1="242" y1="68" x2="242" y2="162" stroke="#0f766e" stroke-width="2"/>',
    '<rect class="bar-z1" x="264" y="96.3" width="38" height="65.7" rx="3" fill="#2dd4bf"/>',
    '<rect class="bar-z2" x="322" y="90.9" width="38" height="71.1" rx="3" fill="#0f766e"/>',
    N(236, 166, '0', { weight: 700, fill: '#0f766e', anchor: 'end' }),
    S(283, 186, 'T9', 'Sep'),
    S(341, 186, 'T10', 'Oct'),
    BI(310, 26, 'Hình phải', 'Right chart', { size: 21, weight: 700, fill: '#0f766e' }),

    BI(200, 218, 'Cùng số liệu 73 và 79 quyển', 'Same data: 73 and 79 books', { size: 21, weight: 700, fill: '#1e3a8a' })
  ].join(''), 258);

  /* Chain 1: Grade 8 data classification with visual icons (tag, tally cubes, ruler). */
  var picDataTypes = card([
    '<rect x="10" y="10" width="380" height="82" rx="10" fill="#eff6ff" stroke="#2563eb" stroke-width="1.6"/>',
    '<polygon points="24,38 50,38 62,51 50,64 24,64" fill="#93c5fd" stroke="#1d4ed8" stroke-width="2"/>',
    '<circle cx="34" cy="51" r="3" fill="#1d4ed8"/>',
    BI(226, 40, 'Định tính: chữ, nhãn', 'Qualitative: labels', { size: 21, weight: 700, fill: '#1d4ed8' }),

    '<rect x="10" y="104" width="380" height="82" rx="10" fill="#ecfdf5" stroke="#0f766e" stroke-width="1.6"/>',
    '<rect x="24" y="148" width="10" height="18" rx="2" fill="#0f766e"/>',
    '<rect x="38" y="136" width="10" height="30" rx="2" fill="#0f766e"/>',
    '<rect x="52" y="126" width="10" height="40" rx="2" fill="#0f766e"/>',
    BI(226, 134, 'Rời rạc: đếm nguyên', 'Discrete: whole counts', { size: 21, weight: 700, fill: '#0f766e' }),

    '<rect x="10" y="198" width="380" height="82" rx="10" fill="#fef3c7" stroke="#d97706" stroke-width="1.6"/>',
    '<rect x="22" y="232" width="44" height="16" rx="2" fill="#fde68a" stroke="#b45309" stroke-width="2"/>',
    '<path d="M30,232 v7 M38,232 v10 M46,232 v7 M54,232 v10" stroke="#b45309" stroke-width="1.8"/>',
    BI(226, 228, 'Liên tục: đo khoảng', 'Continuous: measured', { size: 21, weight: 700, fill: '#92400e' })
  ].join(''), 292);

  /* Chain 2: Choosing the right chart (Pie 50%/25%/25% vs Paired Bar vs Line). */
  var picChooseChart = card([
    /* Left: Pie chart (exact 180, 90, 90 deg) */
    '<path class="pie-50" d="M74,72 L74,30 A42,42 0 0,1 74,114 Z" fill="#2563eb" stroke="#fff" stroke-width="2"/>',
    '<path class="pie-25a" d="M74,72 L74,114 A42,42 0 0,1 32,72 Z" fill="#0f766e" stroke="#fff" stroke-width="2"/>',
    '<path class="pie-25b" d="M74,72 L32,72 A42,42 0 0,1 74,30 Z" fill="#d97706" stroke="#fff" stroke-width="2"/>',
    BI(74, 152, 'Quạt (%)', 'Pie (%)', { size: 21, weight: 700, fill: '#1d4ed8' }),

    /* Middle: Paired bars */
    '<rect x="160" y="52" width="16" height="62" fill="#2563eb"/>',
    '<rect x="178" y="70" width="16" height="44" fill="#0f766e"/>',
    '<rect x="204" y="36" width="16" height="78" fill="#2563eb"/>',
    '<rect x="222" y="58" width="16" height="56" fill="#0f766e"/>',
    '<line x1="152" y1="114" x2="246" y2="114" stroke="#334155" stroke-width="2"/>',
    BI(200, 152, '2 nhóm', '2 groups', { size: 21, weight: 700, fill: '#0f766e' }),

    /* Right: Line chart */
    '<polyline points="278,100 306,82 334,64 362,40" fill="none" stroke="#dc2626" stroke-width="3"/>',
    '<circle cx="278" cy="100" r="4" fill="#dc2626"/><circle cx="306" cy="82" r="4" fill="#dc2626"/>',
    '<circle cx="334" cy="64" r="4" fill="#dc2626"/><circle cx="362" cy="40" r="4" fill="#dc2626"/>',
    '<line x1="270" y1="114" x2="370" y2="114" stroke="#334155" stroke-width="2"/>',
    BI(322, 152, 'Đoạn thẳng', 'Line', { size: 21, weight: 700, fill: '#b91c1c' })
  ].join(''), 200);

  /* Chain 3: Representative sample vs biased sample. */
  var picSampling = card([
    '<rect x="10" y="14" width="184" height="176" rx="10" fill="#fef2f2" stroke="#dc2626" stroke-width="1.6"/>',
    BI(102, 42, '✗ Mẫu bị lệch', 'Biased sample', { size: 21, weight: 700, fill: '#b91c1c' }),
    '<circle cx="62" cy="104" r="10" fill="#dc2626"/><circle cx="88" cy="104" r="10" fill="#dc2626"/>',
    '<circle cx="114" cy="104" r="10" fill="#dc2626"/><circle cx="140" cy="104" r="10" fill="#dc2626"/>',
    BI(102, 146, 'Chỉ hỏi 1 CLB', '1 club only', { size: 21, fill: '#7f1d1d' }),

    '<rect x="206" y="14" width="184" height="176" rx="10" fill="#ecfdf5" stroke="#0f766e" stroke-width="1.6"/>',
    BI(298, 42, '✓ Mẫu đại diện', 'Fair sample', { size: 21, weight: 700, fill: '#0f766e' }),
    '<circle cx="258" cy="104" r="10" fill="#2563eb"/><circle cx="284" cy="104" r="10" fill="#0f766e"/>',
    '<circle cx="310" cy="104" r="10" fill="#d97706"/><circle cx="336" cy="104" r="10" fill="#7c3aed"/>',
    BI(298, 146, 'Đủ các khối', 'All grades', { size: 21, fill: '#134e4a' })
  ].join(''), 206);

  /* Connect figure (m8dc-p6): Exact proportional paired bar chart comparing 8A vs 8B books read.
   * Scale: 1 book = 3.5 px from base y=160.
   * T9: 8A=20 (h=70, y=90), 8B=16 (h=56, y=104)
   * T10: 8A=24 (h=84, y=76), 8B=28 (h=98, y=62)
   * T11: 8A=30 (h=105, y=55), 8B=22 (h=77, y=83) */
  var picConnect = card([
    '<line x1="44" y1="160" x2="376" y2="160" stroke="#334155" stroke-width="2"/>',
    '<line x1="44" y1="30" x2="44" y2="160" stroke="#334155" stroke-width="2"/>',
    N(36, 166, '0', { fill: '#334155', anchor: 'end' }),
    /* Legend */
    '<rect x="64" y="12" width="16" height="16" rx="3" fill="#2563eb"/>',
    N(86, 27, '8A', { weight: 700, fill: '#1d4ed8', anchor: 'start' }),
    '<rect x="134" y="12" width="16" height="16" rx="3" fill="#0f766e"/>',
    N(156, 27, '8B', { weight: 700, fill: '#0f766e', anchor: 'start' }),
    /* T9 */
    '<rect class="b8a" x="68" y="90" width="32" height="70" rx="3" fill="#2563eb"/>',
    '<rect class="b8b" x="104" y="104" width="32" height="56" rx="3" fill="#0f766e"/>',
    N(84, 84, '20', { weight: 700, fill: '#1d4ed8' }),
    N(120, 98, '16', { weight: 700, fill: '#0f766e' }),
    S(102, 186, 'T9', 'Sep'),
    /* T10 */
    '<rect class="b8a" x="174" y="76" width="32" height="84" rx="3" fill="#2563eb"/>',
    '<rect class="b8b" x="210" y="62" width="32" height="98" rx="3" fill="#0f766e"/>',
    N(190, 70, '24', { weight: 700, fill: '#1d4ed8' }),
    N(226, 56, '28', { weight: 700, fill: '#0f766e' }),
    S(208, 186, 'T10', 'Oct'),
    /* T11 */
    '<rect class="b8a" x="280" y="55" width="32" height="105" rx="3" fill="#2563eb"/>',
    '<rect class="b8b" x="316" y="83" width="32" height="77" rx="3" fill="#0f766e"/>',
    N(296, 49, '30', { weight: 700, fill: '#1d4ed8' }),
    N(332, 77, '22', { weight: 700, fill: '#0f766e' }),
    S(314, 186, 'T11', 'Nov'),
    BI(200, 214, 'Số sách mượn lớp 8A và 8B', 'Books borrowed: 8A and 8B', { size: 21, weight: 700, fill: '#1e3a8a' })
  ].join(''), 256);

  var picSummary = card([
    '<rect x="10" y="10" width="380" height="78" rx="10" fill="#eff6ff" stroke="#2563eb" stroke-width="1.6"/>',
    '<circle cx="40" cy="49" r="14" fill="#bfdbfe" stroke="#1d4ed8" stroke-width="2"/>',
    '<path d="M40,35 V49 H54" fill="none" stroke="#1d4ed8" stroke-width="2"/>',
    BI(222, 40, 'Nhãn · Đếm được · Đo được', 'Labels · Counted · Measured', { size: 21, weight: 700, fill: '#1d4ed8' }),

    '<rect x="10" y="100" width="380" height="78" rx="10" fill="#ecfdf5" stroke="#0f766e" stroke-width="1.6"/>',
    '<rect x="26" y="138" width="10" height="22" fill="#0f766e"/><rect x="40" y="124" width="10" height="36" fill="#2563eb"/>',
    BI(222, 130, 'Chọn biểu đồ hợp dữ liệu', 'Pick the chart to fit the data', { size: 21, weight: 700, fill: '#0f766e' }),

    '<rect x="10" y="190" width="380" height="78" rx="10" fill="#fef3c7" stroke="#d97706" stroke-width="1.6"/>',
    '<line x1="26" y1="248" x2="54" y2="248" stroke="#92400e" stroke-width="2.5"/>',
    '<line x1="26" y1="214" x2="26" y2="248" stroke="#92400e" stroke-width="2.5"/>',
    BI(222, 220, 'Soi trục từ 0 & mẫu đại diện', 'Check 0-axis & fair sample', { size: 21, weight: 700, fill: '#92400e' })
  ].join(''), 280);

  root.KL.registerLesson({
    id: 'm8-data-charts',
    version: 2,
    minutes: 35,
    summary: {
      vi: 'Cùng một bảng số liệu, vì sao hai biểu đồ lại cho hai ấn tượng khác hẳn nhau?',
      en: 'With the same table of numbers, why can two charts give such different impressions?'
    },
    terms: [
      { vi: 'số liệu rời rạc', en: 'discrete data' },
      { vi: 'số liệu liên tục', en: 'continuous data' },
      { vi: 'tính đại diện của mẫu', en: 'sample representativeness' },
      { vi: 'cột ghép hai nhóm', en: 'paired bar chart' }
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
          vi: 'Giả sử quầy sách của trường bán 73 quyển sách trong tháng 9 và 79 quyển trong tháng 10. Hai bạn vẽ hai biểu đồ cột khác nhau từ đúng hai con số này.',
          en: 'Suppose the school bookshop sold 73 books in September and 79 books in October. Two students drew different bar charts from the exact same two numbers.'
        },
        prompt: {
          vi: 'Vì sao ở biểu đồ bên trái, cột tháng 10 trông cao gấp ba lần cột tháng 9 dù thực tế chỉ hơn 6 quyển?',
          en: 'Why does the October bar look three times taller on the left even though it is only 6 books higher?'
        },
        figure: {
          svg: picHook,
          alt: {
            vi: 'Hai biểu đồ cột cùng số liệu 73 và 79: hình trái cột sau cao gấp ba, hình phải hai cột gần bằng nhau.',
            en: 'Two bar charts of the same data, 73 and 79: on the left the second bar is three times as tall, on the right the bars are almost equal.'
          }
        },
        options: [
          { text: { vi: 'Trục đứng không bắt đầu từ 0', en: 'The vertical axis does not start at 0' } },
          { text: { vi: 'Số liệu tháng 10 bị ghi sai', en: 'The October number is written wrong' } },
          { text: { vi: 'Cột tháng 10 được vẽ rộng hơn', en: 'The October bar is drawn wider' } }
        ],
        answer: 0,
        reveal: {
          vi: 'Đúng rồi! Khi cắt trục đứng từ 70, chiều cao cột chỉ còn 73 − 70 = 3 và 79 − 70 = 9 (tỉ lệ 1 : 3), gây hiểu lầm thị giác mạnh so với tỉ lệ thật 73 : 79.',
          en: 'Right! Starting the axis at 70 shrinks the bars to 73 − 70 = 3 and 79 − 70 = 9 (a 1 : 3 visual ratio), distorting the true 73 : 79 ratio.'
        }
      },

      explore: {
        intro: {
          vi: 'Chọn từng bộ dữ liệu (số liệu giả sử), thử các loại biểu đồ, rồi bấm “Chốt” khi em thấy loại phù hợp nhất.',
          en: 'Pick each dataset (assumed data), try the chart types, then press “Lock it in” when you find the best one.'
        },
        widget: 'm8-data-charts/chart-picker',
        tasks: [
          {
            id: 'pick-pie',
            text: { vi: 'Với dữ liệu "Tỉ lệ % chọn CLB lớp 8A", chọn rồi chốt biểu đồ thấy rõ nhất mỗi phần chiếm bao nhiêu trong 100%.', en: 'For "8A club choices (% of 100%)", pick and lock in the chart that best shows each share of 100%.' },
            auto: true
          },
          {
            id: 'pick-line',
            text: { vi: 'Với dữ liệu "Nhiệt độ trung bình 4 tháng", chọn rồi chốt biểu đồ thấy rõ nhất sự tăng giảm theo thời gian.', en: 'For "Average temp over 4 months", pick and lock in the chart that best shows change over time.' },
            auto: true
          },
          {
            id: 'pick-double',
            text: { vi: 'Với dữ liệu "Số cây trồng lớp 8A và 8B", chọn rồi chốt biểu đồ so được hai lớp ở từng đợt.', en: 'For "Trees planted: 8A vs 8B", pick and lock in the chart that compares the two classes in each round.' },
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
                  vi: 'Chọn biểu đồ theo mục tiêu: quạt tròn cho %, hai cột cạnh nhau so 2 nhóm, đoạn thẳng theo thời gian.',
                  en: 'Match chart to goal: pie for %, paired bars for 2 groups, line for time trends.'
                },
                svg: picChooseChart,
                alt: { vi: 'Minh hoạ ba loại biểu đồ: hình quạt tròn, hai cột cạnh nhau và đoạn thẳng', en: 'Illustrating pie chart, paired bars, and line chart' }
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
              en: 'Three Grade 8 traps: (1) using a pie chart for time trends; (2) generalising from a small biased sample; (3) trusting a bar chart whose y-axis does not start at 0.'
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
                  text: { vi: 'Số học sinh đi học mỗi ngày trong tuần', en: 'Students attending school each weekday' },
                  feedback: { vi: 'Số học sinh là số đếm nguyên, không thể có 34,5 bạn nên là số liệu rời rạc.', en: 'Student counts are whole numbers (no 34.5 students), so they are discrete.' }
                },
                {
                  text: { vi: 'Chiều cao (cm) của học sinh lớp 8A', en: 'Heights (cm) of class 8A students' },
                  correct: true,
                  feedback: { vi: 'Chính xác! Chiều cao là đại lượng đo được và nhận giá trị bất kì trong khoảng nên là số liệu liên tục.', en: 'Correct! Height is measured and can take any value in a range, so it is continuous.' }
                },
                {
                  text: { vi: 'Số bộ bàn ghế trong các phòng học', en: 'Number of desks in each classroom' },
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
            text: { vi: 'Quạt tròn cho %, cột ghép cho 2 nhóm, đoạn thẳng theo thời gian.', en: 'Pie for %, paired bars for 2 groups, line for time trends.' },
            svg: picChooseChart,
            alt: { vi: 'Chọn biểu đồ phù hợp', en: 'Choosing the right chart' }
          },
          {
            text: { vi: 'Soi tính đại diện của mẫu và kiểm tra mốc 0 ở trục đứng.', en: 'Always check sample bias and a zero vertical axis.' },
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
            prompt: { vi: 'Đội bóng lớp 8A ghi: (1) cỡ áo S, M hay L của mỗi bạn; (2) số bàn thắng của mỗi bạn. Phân loại nào đúng?', en: 'The class 8A football team records: (1) each player’s shirt size S, M or L; (2) each player’s number of goals. Which classification is right?' },
            explain: { vi: 'Cỡ áo là nhãn nên là dữ liệu định tính. Số bàn thắng là số đếm nên là số liệu rời rạc.', en: 'Shirt size is a label, so it is qualitative. Goals are counted, so they are discrete data.' },
            options: [
              {
                text: { vi: '(1) định tính, (2) rời rạc', en: '(1) qualitative, (2) discrete' },
                feedback: { vi: 'Đúng. S, M, L là nhãn, không phải số. Số bàn thắng là số đếm.', en: 'Right. S, M, L are labels, not numbers. Goals are counted.' },
                correct: true
              },
              {
                text: { vi: '(1) rời rạc, (2) liên tục', en: '(1) discrete, (2) continuous' },
                feedback: { vi: 'S, M, L không phải số nên không phải số liệu. Số bàn thắng đếm từng bàn, không có 1,5 bàn.', en: 'S, M, L are not numbers, so they are not numerical data. Goals are counted one by one; there is no 1.5 goals.' }
              },
              {
                text: { vi: 'Cả hai đều là số liệu rời rạc', en: 'Both are discrete numerical data' },
                feedback: { vi: 'Cỡ áo chỉ có vài loại nhưng là nhãn chữ, không phải số liệu. Nó là dữ liệu định tính.', en: 'There are only a few shirt sizes, but they are letter labels, not numbers. That is qualitative data.' }
              }
            ]
          },
          {
            id: 'm8dc-p2',
            type: 'mcq',
            kind: 'find-error',
            prompt: { vi: 'Giả sử mỗi bạn lớp 8A được chọn nhiều môn: bóng đá 60%, cầu lông 45%, bơi 30%. Nam vẽ một biểu đồ hình quạt tròn từ ba số này. Nam sai ở đâu?', en: 'Suppose each student in class 8A may pick several sports: football 60%, badminton 45%, swimming 30%. Nam draws one pie chart from these three numbers. What is wrong?' },
            explain: { vi: 'Hình quạt tròn chia một tổng 100% thành các phần không chồng nhau. Ở đây 60% + 45% + 30% = 135% vì có bạn chọn nhiều môn. Nên vẽ biểu đồ cột.', en: 'A pie chart splits one whole of 100% into parts that do not overlap. Here 60% + 45% + 30% = 135% because some students picked several sports. Use a bar chart.' },
            options: [
              {
                text: { vi: 'Ba tỉ lệ cộng lại vượt quá 100%', en: 'The three shares add up to over 100%' },
                feedback: { vi: 'Đúng. 60 + 45 + 30 = 135. Có bạn chọn nhiều môn nên ba phần không ghép thành một tổng 100%.', en: 'Right. 60 + 45 + 30 = 135. Some students picked several sports, so the parts do not make one whole of 100%.' },
                correct: true
              },
              {
                text: { vi: 'Ba môn quá ít để vẽ hình quạt', en: 'Three sports are too few for a pie chart' },
                feedback: { vi: 'Ba phần vẫn vẽ được hình quạt tròn, miễn là cộng lại đúng 100%.', en: 'Three parts are fine for a pie chart, as long as they add up to 100%.' }
              },
              {
                text: { vi: 'Tỉ lệ phần trăm phải vẽ đoạn thẳng', en: 'Percentages always need a line chart' },
                feedback: { vi: 'Biểu đồ đoạn thẳng dùng cho số liệu đổi theo thời gian. Ba môn thể thao không phải các mốc thời gian.', en: 'A line chart is for data that changes over time. Three sports are not points in time.' }
              }
            ]
          },
          {
            id: 'm8dc-p3',
            type: 'mcq',
            kind: 'compute',
            prompt: { vi: 'Giả sử lớp 8A có 40 học sinh, 14 bạn đi xe đạp đến trường. Trên hình quạt tròn, nhóm này chiếm bao nhiêu phần trăm, góc ở tâm bao nhiêu độ?', en: 'Suppose class 8A has 40 students and 14 of them bike to school. On a pie chart, what percentage and what central angle does this group have?' },
            explain: { vi: 'Tỉ lệ phần trăm: 14 / 40 = 0,35 = 35%. Góc ở tâm: 35% × 360° = 126°.', en: 'Percentage: 14 / 40 = 0.35 = 35%. Central angle: 35% × 360° = 126°.' },
            options: [
              {
                text: { vi: '35% và 126°', en: '35% and 126°' },
                feedback: { vi: 'Chính xác! 14 : 40 = 35% và 0,35 × 360° = 126°.', en: 'Correct! 14 / 40 = 35% and 0.35 × 360° = 126°.' },
                correct: true
              },
              {
                text: { vi: '35% và 35°', en: '35% and 35°' },
                feedback: { vi: 'Một vòng tròn là 360° chứ không phải 100°, nên 35% tương ứng 0,35 × 360° = 126°.', en: 'A full circle is 360°, not 100°, so 35% corresponds to 0.35 × 360° = 126°.' }
              },
              {
                text: { vi: '14% và 50,4°', en: '14% and 50.4°' },
                feedback: { vi: 'Em coi 14 bạn là 14%. Phải lấy 14 chia cho 40 bạn của lớp.', en: 'You read 14 students as 14%. Divide 14 by the 40 students in the class.' }
              }
            ]
          },
          {
            id: 'm8dc-p4',
            type: 'mcq',
            kind: 'what-if',
            prompt: { vi: 'Giả sử điểm trung bình Toán của 4 lớp là 7,4; 7,6; 7,8; 8,0. Cách vẽ cột nào vừa đúng tỉ lệ, vừa giúp người xem thấy rõ chênh lệch nhỏ?', en: 'Suppose four classes average 7.4, 7.6, 7.8 and 8.0 in maths. Which bar chart keeps true proportions and still lets readers see the small gaps?' },
            explain: { vi: 'Trục từ 0 giữ đúng tỉ lệ 7,4 : 8,0. Ghi số trên cột để người xem vẫn thấy chênh lệch nhỏ.', en: 'An axis from 0 keeps the true ratio 7.4 : 8.0. Values on the bars still show the small gaps.' },
            options: [
              {
                text: { vi: 'Trục từ 0, ghi số trên mỗi cột', en: 'Axis from 0, value on each bar' },
                feedback: { vi: 'Đúng. Chiều cao cột đúng tỉ lệ, còn con số giúp đọc được chênh lệch 0,2.', en: 'Right. The heights are in proportion, and the numbers let readers see the 0.2 gaps.' },
                correct: true
              },
              {
                text: { vi: 'Trục từ 7,2, ghi số trên mỗi cột', en: 'Axis from 7.2, value on each bar' },
                feedback: { vi: 'Khi đó cột 8,0 cao gấp bốn lần cột 7,4 (0,8 so với 0,2). Tỉ lệ chiều cao bị sai.', en: 'Then the 8.0 bar is four times as tall as the 7.4 bar (0.8 against 0.2). The proportions are wrong.' }
              },
              {
                text: { vi: 'Trục từ 0, bỏ số cho đỡ rối', en: 'Axis from 0, no values shown' },
                feedback: { vi: 'Tỉ lệ đúng, nhưng bốn cột trông gần bằng nhau và khó đọc ra chênh lệch 0,2.', en: 'The proportions are right, but the four bars look almost equal and the 0.2 gaps are hard to read.' }
              }
            ]
          },
          {
            id: 'm8dc-p5',
            type: 'mcq',
            kind: 'explain',
            prompt: { vi: 'Trường có 600 học sinh. Mẫu nào đáng tin nhất để biết môn thể thao yêu thích của cả trường?', en: 'A school has 600 students. Which sample is the most reliable for finding the whole school’s favourite sport?' },
            explain: { vi: 'Mẫu đông chưa chắc đại diện. Cách chọn quan trọng hơn: bốc thăm từ danh sách toàn trường cho mọi bạn cơ hội như nhau.', en: 'A large sample is not always representative. How it is chosen matters more: drawing from the full list gives everyone the same chance.' },
            options: [
              {
                text: { vi: '50 bạn bốc thăm từ danh sách toàn trường', en: '50 students drawn from the full school list' },
                feedback: { vi: 'Đúng. Bạn nào cũng có cơ hội được chọn như nhau, nên mẫu này không nghiêng về nhóm nào.', en: 'Right. Every student has the same chance of being picked, so this sample does not lean towards any group.' },
                correct: true
              },
              {
                text: { vi: '200 bạn đến xem trận chung kết bóng đá', en: '200 students watching the football final' },
                feedback: { vi: 'Mẫu đông, nhưng người đến xem phần lớn đã thích bóng đá.', en: 'It is a large sample, but most people watching already like football.' }
              },
              {
                text: { vi: '150 bạn tự nguyện trả lời trên mạng', en: '150 students who choose to reply online' },
                feedback: { vi: 'Bạn nào thích thể thao thì dễ trả lời hơn, nên nhóm này có thể lệch.', en: 'Students who like sport are more likely to reply, so this group can be biased.' }
              }
            ]
          },
          {
            id: 'm8dc-p6',
            type: 'mcq',
            kind: 'connect',
            prompt: { vi: 'Nối với bài Thống kê lớp 7: theo biểu đồ (số liệu giả sử), trong cả 3 tháng, lớp 8A mượn nhiều hơn lớp 8B bao nhiêu quyển sách?', en: 'Connecting to Grade 7 statistics: from the chart (assumed data), how many more books did class 8A borrow than class 8B over all 3 months?' },
            figure: {
              svg: picConnect,
              alt: { vi: 'Biểu đồ hai cột ghép cạnh nhau: số sách mượn của lớp 8A và 8B trong tháng 9, 10, 11.', en: 'Paired bar chart of the books borrowed by classes 8A and 8B in September, October and November.' }
            },
            explain: { vi: 'Tổng lớp 8A: 20 + 24 + 30 = 74 quyển. Tổng lớp 8B: 16 + 28 + 22 = 66 quyển. Lớp 8A nhiều hơn 74 − 66 = 8 quyển.', en: 'Class 8A total: 20 + 24 + 30 = 74 books. Class 8B total: 16 + 28 + 22 = 66 books. Difference: 74 − 66 = 8 books.' },
            options: [
              {
                text: { vi: '8 quyển', en: '8 books' },
                feedback: { vi: 'Chuẩn xác! 8A mượn 74 quyển, 8B mượn 66 quyển, chênh nhau đúng 8 quyển.', en: 'Spot on! 8A borrowed 74 books and 8B borrowed 66, a difference of 8 books.' },
                correct: true
              },
              {
                text: { vi: '4 quyển', en: '4 books' },
                feedback: { vi: '4 quyển chỉ là hiệu của riêng tháng 9 (20 − 16), chưa cộng đủ ba tháng.', en: '4 books is only the September difference (20 − 16), not the 3-month total.' }
              },
              {
                text: { vi: '12 quyển', en: '12 books' },
                feedback: { vi: 'Em mới cộng tháng 9 (4) và tháng 11 (8). Tháng 10 lớp 8B mượn nhiều hơn 4 quyển, phải trừ đi.', en: 'You added only September (4) and November (8). In October 8B borrowed 4 more, so subtract 4.' }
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
            prompt: { vi: 'Quảng cáo (giả sử) vẽ cột doanh thu từ mốc 90 triệu đồng, mỗi ô 1 triệu. Cột tháng 1 cao 2 ô, tháng 2 cao 6 ô. Doanh thu tăng khoảng bao nhiêu %?', en: 'Suppose an ad draws revenue bars on an axis starting at 90 million dong, 1 million per square. January is 2 squares tall, February 6. By about what percentage did revenue grow?' },
            explain: { vi: 'Tháng 1: 90 + 2 = 92 triệu đồng. Tháng 2: 90 + 6 = 96 triệu đồng. Tăng 4 : 92 ≈ 4,3%, dù cột tháng 2 cao gấp ba.', en: 'January: 90 + 2 = 92 million dong. February: 90 + 6 = 96 million dong. The rise is 4 : 92 ≈ 4.3%, although the February bar is three times as tall.' },
            options: [
              {
                text: { vi: 'Khoảng 4%', en: 'About 4%' },
                feedback: { vi: 'Đúng. Doanh thu từ 92 lên 96 triệu đồng, tăng 4 : 92 ≈ 4,3%.', en: 'Right. Revenue went from 92 to 96 million dong, a rise of 4 : 92 ≈ 4.3%.' },
                correct: true
              },
              {
                text: { vi: 'Khoảng 200%', en: 'About 200%' },
                feedback: { vi: 'Con số này so chiều cao hai cột: (6 − 2) : 2. Em quên 90 triệu nằm dưới gốc trục.', en: 'This compares the bar heights: (6 − 2) : 2. You forgot the 90 million below the start of the axis.' }
              },
              {
                text: { vi: 'Khoảng 67%', en: 'About 67%' },
                feedback: { vi: 'Em lấy 4 : 6. Phải so phần tăng với doanh thu thật của tháng 1 là 92 triệu.', en: 'You did 4 : 6. Compare the rise with the real January revenue, 92 million.' }
              }
            ]
          },
          {
            id: 'm8dc-a2',
            type: 'mcq',
            kind: 'real-world',
            prompt: { vi: 'Đoàn trường có số kg rác tái chế của khối 8 và khối 9 theo 4 loại. Muốn tìm nhanh loại rác hai khối chênh nhau nhiều kg nhất, nên vẽ gì?', en: 'The youth union has the kg of recycled waste of Grades 8 and 9 for 4 materials. Which chart quickly shows the material with the biggest gap in kg?' },
            explain: { vi: 'Cần so số kg của hai nhóm ở từng loại, nên đặt hai cột cạnh nhau cho mỗi loại rác.', en: 'You compare the kg of two groups for each material, so put two bars side by side for each one.' },
            options: [
              {
                text: { vi: 'Biểu đồ cột kép', en: 'Double bar chart' },
                feedback: { vi: 'Đúng. Ở mỗi loại rác, hai cột đứng cạnh nhau nên thấy ngay chỗ chênh nhiều nhất.', en: 'Right. For each material the two bars stand side by side, so the biggest gap is easy to spot.' },
                correct: true
              },
              {
                text: { vi: 'Biểu đồ đoạn thẳng', en: 'Line chart' },
                feedback: { vi: 'Bốn loại rác không phải các mốc thời gian, nối chúng bằng đoạn thẳng thì không có nghĩa.', en: 'Four materials are not points in time, so joining them with a line means nothing.' }
              },
              {
                text: { vi: 'Hai biểu đồ hình quạt tròn', en: 'Two pie charts' },
                feedback: { vi: 'Hình quạt cho tỉ lệ % trong từng khối, không cho số kg. Hai phần bằng nhau vẫn có thể khác số kg.', en: 'A pie chart gives the % within one grade, not the kg. Two equal slices can still stand for different weights.' }
              }
            ]
          },
          {
            id: 'm8dc-a3',
            type: 'open',
            kind: 'real-world',
            prompt: {
              vi: 'Giả sử trường em có 400 học sinh (10 lớp) và muốn biết tỉ lệ phần trăm học sinh ủng hộ 4 phương án đồng phục thể dục mới. Hãy đề xuất: (1) cách lấy mẫu khoảng 60 bạn sao cho đại diện; (2) loại biểu đồ phù hợp nhất để báo cáo.',
              en: 'Suppose your school has 400 students (10 classes) and wants to know the percentage supporting 4 new PE uniform options. Propose: (1) how to sample ~60 students fairly; (2) the best chart to report the percentages.'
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
            front: { vi: 'Khi nào nên vẽ hai cột ghép cạnh nhau?', en: 'When should you draw side-by-side paired bars?' },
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
            back: { vi: 'Mẫu đủ lớn và được chọn ngẫu nhiên phủ đều các nhóm trong tổng thể, không thiên lệch về một nhóm nhỏ.', en: 'Large enough and randomly chosen across all subgroups without favouring one narrow group.' }
          }
        ]
      }
    }
  });
})(typeof window === 'undefined' ? globalThis : window);
