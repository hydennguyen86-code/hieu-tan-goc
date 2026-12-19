/* b7-height-chart - Biểu đồ chiều cao: tuổi nào con lớn nhanh nhất? (Liên môn KHTN 7 Sinh trưởng và phát triển ở động vật x Toán 7 Biểu đồ đoạn thẳng).
 * Original text, problems and SVG figures; aligned with KHTN 7 KNTT (Chương IX Sinh trưởng và phát triển) & Toán 7 KNTT (Bài 19 Biểu đồ đoạn thẳng).
 * All student height records (Lan, Minh, An, Chi, Khôi) are assumed illustrative data (số liệu giả sử hợp lí).
 */
(function (root) {
  'use strict';
  var KL = root.KL, T = KL.svg.t, card = KL.svg.card;
  var INK = '#1e293b', RED = '#dc2626', GREEN = '#15803d', BLUE = '#1d4ed8', ORANGE = '#c2410c', PURPLE = '#6d28d9';
  var FILL = { blue: '#dbeafe', orange: '#ffedd5', green: '#dcfce7', purple: '#ede9fe', yellow: '#fef3c7', red: '#fee2e2' };

  function r1(v) { return Math.round(v * 10) / 10; }
  function F(x, y, text, color, size, anchor) {
    return '<text x="' + r1(x) + '" y="' + r1(y) + '" text-anchor="' + (anchor || 'middle') + '" font-size="' + (size || 20) + '" font-weight="800" fill="' + (color || INK) + '">' + text + '</text>';
  }
  function B(x, y, vi, en, size, color) { return T(x, y, vi, en, { size: size || 18, weight: 800, fill: color || INK }); }
  function seg(x1, y1, x2, y2, color, w) {
    return '<line x1="' + r1(x1) + '" y1="' + r1(y1) + '" x2="' + r1(x2) + '" y2="' + r1(y2) + '" stroke="' + color + '" stroke-width="' + (w || 2) + '" stroke-linecap="round"/>';
  }
  function cross(x, y) { return '<path d="M' + x + ',' + y + ' l16,16 M' + (x + 16) + ',' + y + ' l-16,16" stroke="' + RED + '" stroke-width="4" stroke-linecap="round"/>'; }

  /* Hook figure (H2): Only age and cm — no +gain or "dốc đứng" text before hook answer */
  var figHook = card(
    '<rect x="12" y="12" width="180" height="224" rx="14" fill="' + FILL.green + '" stroke="' + GREEN + '" stroke-width="2.2"/>' +
    B(102, 42, 'Giai đoạn 1 (Lan)', 'Period 1 (Lan)', 18, GREEN) +
    B(102, 110, 'Tuổi 10: 134 cm', 'Age 10: 134 cm', 18, INK) +
    B(102, 174, 'Tuổi 11: 145 cm', 'Age 11: 145 cm', 18, GREEN) +
    '<rect x="208" y="12" width="180" height="224" rx="14" fill="' + FILL.orange + '" stroke="' + ORANGE + '" stroke-width="2.2"/>' +
    B(298, 42, 'Giai đoạn 2 (Lan)', 'Period 2 (Lan)', 18, ORANGE) +
    B(298, 110, 'Tuổi 14: 158 cm', 'Age 14: 158 cm', 18, INK) +
    B(298, 174, 'Tuổi 15: 160 cm', 'Age 15: 160 cm', 18, ORANGE), 250);

  /* Why figure 1: Height of dot vs Slope of segment */
  var picSlope = card(
    '<rect x="12" y="12" width="376" height="104" rx="12" fill="' + FILL.blue + '" stroke="' + BLUE + '" stroke-width="2.2"/>' +
    B(200, 38, 'Vị trí chấm = chiều cao đo lúc đó', 'Dot height = height measured then', 18, BLUE) +
    B(200, 86, 'Chấm cao nhất = chiều cao lớn nhất', 'Highest dot = greatest height measured', 18, INK) +
    '<rect x="12" y="128" width="376" height="104" rx="12" fill="' + FILL.green + '" stroke="' + GREEN + '" stroke-width="2.2"/>' +
    B(200, 154, 'Độ dốc đoạn = tốc độ lớn mỗi năm', 'Segment slope = yearly growth rate', 18, GREEN) +
    B(200, 202, 'Tuổi dậy thì thường tạo đoạn dốc', 'Puberty often creates steeper climb', 18, INK), 246);

  /* Why figure 2 (H5): Different puberty spurts & healthy habits (replaces duplicate truncated-axis figure) */
  var picPubertyPace = card(
    '<rect x="12" y="12" width="376" height="104" rx="12" fill="' + FILL.purple + '" stroke="' + PURPLE + '" stroke-width="2.2"/>' +
    B(200, 38, 'Nam và Hùng cùng 12 tuổi', 'Nam and Hung are both 12', 18, PURPLE) +
    B(200, 86, 'Nam đang cao hơn Hùng', 'Nam is taller than Hung now', 18, INK) +
    '<rect x="12" y="128" width="376" height="104" rx="12" fill="' + FILL.yellow + '" stroke="' + ORANGE + '" stroke-width="2.2"/>' +
    B(200, 154, 'Lúc 15 tuổi ai cao hơn?', 'Who is taller at 15?', 18, ORANGE) +
    B(200, 202, 'Con trả lời ở câu dưới', 'Answer in the question below', 18, INK), 246);

  /* Connect figure: Two-line growth graph An vs Chi (ages 10-14 assumed; uniform dots counted by test) */
  var AN_ROWS = [136, 141, 148, 158, 163];
  var CHI_ROWS = [138, 146, 151, 154, 156];
  var picConnect = (function () {
    function cx(i) { return 72 + i * 68; }
    function cy(cm) { return 212 - ((cm - 130) / 36) * 124; }
    var anPts = AN_ROWS.map(function (v, i) { return cx(i) + ',' + r1(cy(v)); }).join(' ');
    var chiPts = CHI_ROWS.map(function (v, i) { return cx(i) + ',' + r1(cy(v)); }).join(' ');
    var dots = '';
    for (var i = 0; i < 5; i++) {
      dots += '<circle cx="' + cx(i) + '" cy="' + r1(cy(AN_ROWS[i])) + '" r="5" fill="' + BLUE + '" data-dot="an"/>';
      dots += '<circle cx="' + cx(i) + '" cy="' + r1(cy(CHI_ROWS[i])) + '" r="5" fill="' + PURPLE + '" data-dot="chi"/>';
      dots += F(cx(i), 238, String(10 + i) + 't', INK, 18);
    }
    return card(
      '<rect x="10" y="10" width="380" height="248" rx="12" fill="#fff" stroke="' + BLUE + '" stroke-width="2.2"/>' +
      B(200, 34, 'An (xanh) vs Chi (tím) 10–14t (giả sử)', 'An (blue) vs Chi (purple) 10–14y', 18, BLUE) +
      seg(54, 76, 54, 212, '#475569', 2) + seg(54, 212, 362, 212, '#475569', 2) +
      F(48, 216, '130', INK, 18, 'end') + F(48, 92, '165', INK, 18, 'end') +
      '<polyline points="' + anPts + '" fill="none" stroke="' + BLUE + '" stroke-width="3.5"/>' +
      '<polyline points="' + chiPts + '" fill="none" stroke="' + PURPLE + '" stroke-width="3.5"/>' +
      dots, 270);
  })();

  /* Apply figure: Khôi’s health record (assumed: 11t 141, 12t 147, 13t 156, 14t 162, 15t 169 -> +9 fastest, +28 total) */
  var figApply = card(
    '<rect x="10" y="10" width="380" height="232" rx="12" fill="#fff" stroke="' + GREEN + '" stroke-width="2.2"/>' +
    '<rect x="10" y="10" width="380" height="54" rx="10" fill="' + FILL.green + '"/>' +
    B(200, 32, 'Sổ sức khoẻ bạn Khôi (giả sử)', 'Khoi’s height record (assumed)', 18, GREEN) +
    B(200, 88, '11t: 141 cm · 12t: 147 cm', '11y: 141 cm · 12y: 147 cm', 18, INK) +
    B(200, 142, '13t: 156 cm · 14t: 162 cm', '13y: 156 cm · 14y: 162 cm', 18, BLUE) +
    B(200, 196, '15t: 169 cm', '15y: 169 cm', 18, ORANGE), 254);

  /* Summary concept map (480 x 620) */
  var figMap = (function () {
    var s = '<svg viewBox="0 0 480 620" xmlns="http://www.w3.org/2000/svg"><rect width="480" height="620" fill="#f8fafc"/>';
    function cell(x, y, stroke) { return '<rect x="' + x + '" y="' + y + '" width="225" height="208" rx="18" fill="#fff" stroke="' + stroke + '" stroke-width="3"/>'; }
    s += '<rect x="26" y="10" width="428" height="76" rx="18" fill="#dbeafe" stroke="' + BLUE + '" stroke-width="4"/>' +
      T(240, 42, 'BIỂU ĐỒ CHIỀU CAO & SINH TRƯỞNG', 'HEIGHT CHART & ANIMAL GROWTH', { size: 19, weight: 800, fill: '#1e3a8a' });
    s += cell(10, 100, GREEN) + B(122, 140, 'Sinh trưởng ở người', 'Human growth', 18, GREEN) +
      B(122, 196, 'Tăng kích thước cơ thể', 'Increase in body size', 18, INK) +
      B(122, 252, 'Dậy thì lớn vọt nhanh', 'Fast puberty spurt', 18, GREEN);
    s += cell(245, 100, BLUE) + B(357, 140, 'Đọc độ dốc đoạn', 'Read segment slope', 18, BLUE) +
      B(357, 196, 'Dốc nhất = lớn nhanh', 'Steepest = fastest', 18, INK) +
      B(357, 252, 'Chấm cao ≠ tăng nhanh', 'Highest ≠ fastest', 18, BLUE);
    s += cell(10, 322, ORANGE) + B(122, 362, 'So hai đường biểu diễn', 'Compare two lines', 18, ORANGE) +
      B(122, 418, 'Hai đường có thể cắt', 'Lines can cross', 18, INK) +
      B(122, 474, 'Đọc đúng số cm thật', 'Read actual cm values', 18, ORANGE);
    s += cell(245, 322, PURPLE) + B(357, 362, 'Nhịp lớn riêng biệt', 'Unique growth pace', 18, PURPLE) +
      B(357, 418, 'Dậy thì sớm muộn khác', 'Different timing', 18, INK) +
      B(357, 474, 'Đừng so vội với bạn', 'Don\'t compare too soon', 18, PURPLE);
    s += '<rect x="24" y="548" width="432" height="58" rx="14" fill="#fef2f2" stroke="' + RED + '" stroke-width="3"/>' +
      cross(38, 569) + B(258, 572, 'Xem độ dốc và số đo thật, đừng nhìn lướt!', 'Check slope and real values, not just height!', 18, RED);
    return s + '</svg>';
  })();

  /* Key point cards (Grade 7: <= 14 words) */
  var kpSlope = card(B(200, 64, 'Đoạn dốc nhất chỉ năm lớn nhanh nhất', 'Steepest segment marks fastest growth', 18, BLUE) +
    B(200, 134, 'Chấm cao nhất: chiều cao lớn nhất đã đo', 'Highest dot: greatest height measured', 18, INK), 210);
  var kpAxis = card(B(200, 64, 'Luôn kiểm tra thang chia trục tung', 'Always check the vertical axis scale', 18, RED) +
    B(200, 134, 'Đọc hiệu số cm thật giữa hai mốc', 'Read the real cm gap between ages', 18, INK), 210);
  var kpPace = card(B(200, 64, 'Mỗi bạn bước vào dậy thì lúc khác nhau', 'Puberty timing differs for each person', 18, PURPLE) +
    B(200, 134, 'Thấp ở tuổi 12 không có nghĩa mãi thấp', 'Shorter at 12 does not stay shorter', 18, INK), 210);
  var kpHabit = card(B(200, 64, 'Mỗi mốc trong sổ cách nhau 1 năm', 'Each log entry is 1 year apart', 18, GREEN) +
    B(200, 134, 'Đọc bảng trước, vẽ chấm sau', 'Read the table, then plot', 18, INK), 210);

  KL.registerLesson({
    id: 'b7-height-chart',
    version: 1,
    minutes: 25,
    summary: {
      vi: 'Nhìn sổ chiều cao từ 10 đến 15 tuổi vẽ bằng biểu đồ đoạn thẳng: làm sao biết năm nào con lớn nhanh nhất và đọc đúng nhịp lớn tuổi dậy thì?',
      en: 'From a line graph of height from age 10 to 15: how do you spot the fastest growth year and read puberty growth patterns?'
    },

    terms: [
      { vi: 'sinh trưởng', en: 'growth', note: { vi: 'sự tăng lên về kích thước và khối lượng của cơ thể sinh vật theo thời gian', en: 'increase in body size and mass of an organism over time' } },
      { vi: 'độ dốc đoạn thẳng', en: 'segment slope', note: { vi: 'mức nghiêng của đoạn nối hai mốc tuổi, cho biết tốc độ tăng nhanh hay chậm', en: 'steepness of the line between two ages, showing how fast height rose' } },
      { vi: 'trục tung bị cắt', en: 'truncated y-axis', note: { vi: 'trục dọc không bắt đầu từ 0 khiến mức tăng nhỏ trông có vẻ dốc đứng', en: 'vertical axis not starting at 0, making small gains look dramatic' } }
    ],

    videos: [
      { kind: 'video', lang: 'vi', source: 'YouTube', verified: '2026-12-19',
        title: { vi: 'KHTN 7: Sinh trưởng và phát triển', en: 'Science 7: Growth and development' },
        url: 'https://www.youtube.com/watch?v=bIbVVlXWDPo' },
      { kind: 'video', lang: 'vi', source: 'YouTube', verified: '2026-12-19',
        title: { vi: 'KHTN 7: Nhân tố ảnh hưởng sinh trưởng', en: 'Science 7: Factors affecting growth' },
        url: 'https://www.youtube.com/watch?v=bYSAKFTawgs' },
      { kind: 'video', lang: 'vi', source: 'YouTube', verified: '2026-12-19',
        title: { vi: 'Toán 7 Bài 19: Biểu đồ đoạn thẳng', en: 'Maths 7 Lesson 19: Line graphs' },
        url: 'https://www.youtube.com/watch?v=u9pZfgW0bd4' },
      { kind: 'search', lang: 'en', source: 'YouTube',
        title: { vi: 'Đọc độ dốc biểu đồ đoạn thẳng lớp 7 (tiếng Anh)', en: 'Line graphs rate of change steepest slope grade 7' },
        url: 'https://www.youtube.com/results?search_query=' + encodeURIComponent('line graph steepest slope rate of change grade 7') },
      { kind: 'search', lang: 'en', source: 'YouTube',
        title: { vi: 'Bẫy trục tung không bắt đầu từ 0 (tiếng Anh)', en: 'Misleading graphs truncated y axis explained' },
        url: 'https://www.youtube.com/results?search_query=' + encodeURIComponent('misleading line graphs truncated y axis math') }
    ],

    steps: {
      hook: {
        scenario: {
          vi: 'Nhìn sổ đo chiều cao của Lan (giả sử): năm 10 tuổi Lan cao 134 cm, năm 11 tuổi cao 145 cm; năm 14 tuổi cao 158 cm, năm 15 tuổi cao 160 cm. Bình chỉ chấm 15 tuổi (160 cm) nói: "Năm 14 → 15 Lan lớn nhanh nhất vì chấm cao nhất!"',
          en: 'On Lan’s height record (assumed), she is 134 cm at age 10, 145 cm at 11, 158 cm at 14, and 160 cm at 15. Binh points at 160 cm and says: "Age 14 → 15 was fastest since the dot is highest!"'
        },
        figure: {
          svg: figHook,
          alt: { vi: 'Lan giai đoạn 1: tuổi 10 là 134 cm, tuổi 11 là 145 cm; giai đoạn 2: tuổi 14 là 158 cm, tuổi 15 là 160 cm.', en: 'Lan period 1: age 10 is 134 cm, age 11 is 145 cm; period 2: age 14 is 158 cm, age 15 is 160 cm.' }
        },
        prompt: { vi: 'Theo con, nhận xét của Bình có đúng không?', en: 'Is Binh’s statement right?' },
        options: [
          { text: { vi: 'Đúng, chấm nằm cao nhất luôn là năm lớn nhanh nhất', en: 'Yes, the highest dot is always the fastest growth year' } },
          { text: { vi: 'Đúng, vì chiều cao 160 cm lớn hơn 145 cm rất nhiều', en: 'Yes, because 160 cm is much taller than 145 cm' } },
          { text: { vi: 'Sai, chấm cao nhất cho biết chiều cao lớn nhất đã đo', en: 'No, the highest dot shows the greatest height measured' } }
        ],
        answer: 2,
        reveal: {
          vi: '**Sai rồi!** Chấm `160 cm` cho biết **chiều cao lớn nhất đã đo** (lúc 15 tuổi), nhưng năm 14 → 15 chỉ tăng `+2 cm`. "Cao nhất" khác "tăng nhanh nhất": muốn biết năm nào lớn nhanh nhất phải nhìn **đoạn dốc nhất** (`10 → 11 tuổi`, tăng tới `+11 cm`)!',
          en: '**Not right!** The `160 cm` dot shows the **greatest height measured** (at age 15), but age 14 → 15 adds only `+2 cm`. "Highest" is not "fastest growth": the fastest year is the **steepest segment** (`age 10 → 11`, `+11 cm`)!'
        }
      },

      explore: {
        intro: {
          vi: 'Chỉnh điểm chiều cao tuổi 13 của bạn Minh khớp bảng số liệu (giả sử), rồi tìm đoạn dốc nhất và mức tăng tương ứng.',
          en: 'Adjust Minh’s age-13 point to match the assumed table, then identify the steepest segment and yearly gain.'
        },
        widget: 'b7-height-chart/height-line',
        tasks: [
          { id: 'plot-point', auto: true, text: { vi: 'Chỉnh điểm 13 tuổi lên đúng 159 cm theo bảng.', en: 'Set the age-13 point to 159 cm from the table.' } },
          { id: 'check-steepest', auto: true, text: { vi: 'Chọn đúng khoảng tuổi có đoạn thẳng dốc nhất.', en: 'Pick the age interval with the steepest segment.' } },
          { id: 'check-gain', auto: true, text: { vi: 'Tìm đúng mức tăng chiều cao (cm) trong năm đó.', en: 'Find the height gain (cm) during that year.' } }
        ]
      },

      why: {
        blocks: [
          { type: 'text', text: {
            vi: 'Đọc biểu đồ chiều cao theo tuổi giúp ta nhìn rõ giai đoạn lớn vọt tuổi dậy thì, phân biệt độ dốc với vị trí chấm và hiểu vì sao mỗi bạn có nhịp lớn riêng.',
            en: 'Height line graphs highlight puberty growth spurts when you read segment slope rather than dot height and remember that each person grows on their own schedule.'
          } },
          { type: 'chain', title: { vi: 'Độ dốc đoạn thẳng và nhịp sinh trưởng riêng', en: 'Segment slope and individual growth pace' }, items: [
            { svg: picSlope, alt: { vi: 'Vị trí chấm là chiều cao đo lúc đó, chấm cao nhất là chiều cao lớn nhất đã đo; độ dốc đoạn thẳng là tốc độ tăng mỗi năm.', en: 'Dot height is the height measured then, the highest dot is the greatest height measured; segment slope shows yearly growth speed.' },
              text: { vi: 'Mỗi mốc cách nhau 1 năm nên đoạn nào nghiêng dốc hơn nghĩa là năm đó cơ thể **sinh trưởng nhanh hơn**.', en: 'With 1-year steps, a steeper segment means **faster growth** that year.' } },
            { svg: picPubertyPace, alt: { vi: 'Nam và Hùng cùng 12 tuổi, Nam đang cao hơn. Câu hỏi: lúc 15 tuổi ai cao hơn?', en: 'Nam and Hung are both 12 and Nam is taller now. Question: who is taller at 15?' },
              text: { vi: 'Biểu đồ hôm nay cho biết ai cao hơn **bây giờ**. Còn sau này thì sao? Con nghĩ rồi trả lời ở câu dưới.', en: 'Today\'s graph shows who is taller **now**. What about later? Think, then answer below.' } }
          ] },
          { type: 'check', question: { id: 'b7hc-c1', type: 'mcq',
            prompt: { vi: 'Sổ chiều cao của Hà (giả sử): 9t: 131 cm; 10t: 135 cm; 11t: 140 cm; 12t: 151 cm; 13t: 154 cm. Đoạn thẳng nào dốc nhất?', en: 'Ha’s assumed height log: 9y: 131 cm; 10y: 135 cm; 11y: 140 cm; 12y: 151 cm; 13y: 154 cm. Which line segment is steepest?' },
            options: [
              { text: { vi: 'Đoạn từ 11 đến 12 tuổi', en: 'Segment from age 11 to 12' }, correct: true, feedback: { vi: 'Chuẩn! Năm 11 → 12 tuổi Hà cao thêm 151 − 140 = 11 cm, lớn hơn các năm khác (4, 5 và 3 cm).', en: 'Spot on! Age 11 → 12 adds 151 − 140 = 11 cm, larger than the other years (4, 5, and 3 cm).' } },
              { text: { vi: 'Đoạn từ 12 đến 13 tuổi', en: 'Segment from age 12 to 13' }, feedback: { vi: 'Chấm 13 tuổi cao nhất (154 cm) nhưng năm 12 → 13 chỉ tăng thêm 3 cm.', en: 'Age 13 is the highest dot (154 cm), yet 12 → 13 only adds 3 cm.' } },
              { text: { vi: 'Đoạn từ 10 đến 11 tuổi', en: 'Segment from age 10 to 11' }, feedback: { vi: 'Năm 10 → 11 tăng 5 cm, nhỏ hơn mức tăng 11 cm của năm 11 → 12 tuổi.', en: 'Age 10 → 11 adds 5 cm, less than 11 cm in age 11 → 12.' } },
              { text: { vi: 'Đoạn từ 9 đến 10 tuổi', en: 'Segment from age 9 to 10' }, feedback: { vi: 'Năm 9 → 10 chỉ tăng 4 cm (135 − 131).', en: 'Age 9 → 10 only adds 4 cm (135 − 131).' } }
            ],
            explain: { vi: 'So hiệu từng năm: 11 → 12 tuổi tăng 151 − 140 = 11 cm (lớn nhất) nên đoạn này dốc nhất.', en: 'Comparing yearly gains: age 11 → 12 rises 151 − 140 = 11 cm (largest), so it is steepest.' } } },
          { type: 'check', question: { id: 'b7hc-c2', type: 'mcq',
            prompt: { vi: 'Năm 12 tuổi, Hùng thấp hơn Nam 4 cm. Vì sao không thể kết luận chắc chắn rằng năm 16 tuổi Hùng vẫn thấp hơn Nam?', en: 'At age 12, Hung is 4 cm shorter than Nam. Why can we not conclude Hung will still be shorter at age 16?' },
            options: [
              { text: { vi: 'Mỗi người dậy thì vào tuổi khác nhau', en: 'People hit puberty at different ages' }, correct: true, feedback: { vi: 'Đúng! Nam có thể lớn vọt sớm ở tuổi 11–12, còn Hùng lớn vọt muộn hơn ở tuổi 13–15.', en: 'Right! Nam may spurt early at 11–12 while Hung spurts later at 13–15.' } },
              { text: { vi: 'Vì từ 12 đến 16 tuổi cơ thể không cao thêm nữa', en: 'Because human bodies stop growing after age 12' }, feedback: { vi: 'Giai đoạn 12–16 tuổi vẫn là thời kỳ tăng chiều cao mạnh ở nhiều bạn.', en: 'Ages 12–16 are often peak growth years for many teens.' } },
              { text: { vi: 'Vì biểu đồ đoạn thẳng luôn đổi vị trí hai bạn', en: 'Because line graphs always swap two people around' }, feedback: { vi: 'Không phải lúc nào cũng đổi, nhưng hoàn toàn có thể đổi nếu nhịp dậy thì khác nhau.', en: 'They do not always swap, yet they easily can when growth spurts occur at different ages.' } },
              { text: { vi: 'Vì chiều cao của Nam sẽ giảm đi theo từng năm', en: 'Because Nam’s height will shrink every year' }, feedback: { vi: 'Nam vẫn tăng chiều cao nhưng chậm lại, còn Hùng có thể tăng nhanh hơn trong giai đoạn sau.', en: 'Nam keeps growing more slowly while Hung may grow faster later.' } }
            ],
            explain: { vi: 'Nhịp sinh trưởng và thời điểm dậy thì khác nhau ở từng người nên thứ tự chiều cao ở tuổi 12 có thể thay đổi sau vài năm.', en: 'Growth timing differs per individual, so height order at age 12 can shift in later years.' } } },
          { type: 'callout', kind: 'tip', text: {
            vi: '**Lưu ý sinh học:** Không cần lo lắng nếu con lớn vọt muộn hơn bạn bè; mỗi người có lịch lớn của riêng mình.',
            en: '**Biology note:** Growing later than peers is normal; everyone has their own growth timetable.'
          } }
        ]
      },

      summary: {
        figure: {
          svg: figMap,
          alt: { vi: 'Sơ đồ 4 ô: sinh trưởng và dậy thì, độ dốc đoạn thẳng khác vị trí chấm, so hai đường biểu diễn, nhịp lớn riêng và thói quen lành mạnh.', en: 'Four-box map: human growth and puberty, slope vs dot height, comparing two lines, unique pace and healthy habits.' },
          caption: { vi: 'Tóm tắt đọc biểu đồ chiều cao theo tuổi và đặc điểm sinh trưởng tuổi dậy thì.', en: 'Summary of height line graphs and puberty growth patterns.' }
        },
        keyPoints: [
          { svg: kpSlope, alt: { vi: 'Đoạn dốc nhất chỉ năm lớn nhanh nhất; chấm cao nhất cho biết chiều cao lớn nhất đã đo.', en: 'Steepest segment means fastest growth; the highest dot shows the greatest height measured.' },
            text: { vi: 'Chấm cao nhất: chiều cao lớn nhất; đoạn dốc nhất: năm lớn nhanh nhất.', en: 'Highest dot: greatest height measured; steepest segment: fastest-growth year.' } },
          { svg: kpAxis, alt: { vi: 'Luôn kiểm tra thang chia trục tung và đọc hiệu số cm thật.', en: 'Always check the y-axis scale and read real cm differences.' },
            text: { vi: 'Luôn kiểm tra thang trục tung và đọc đúng số cm thật.', en: 'Always check the y-axis scale and read actual cm values.' } },
          { svg: kpPace, alt: { vi: 'Mỗi bạn bước vào giai đoạn lớn vọt dậy thì ở tuổi khác nhau.', en: 'Each person enters the puberty growth spurt at a different age.' },
            text: { vi: 'Mỗi người có nhịp dậy thì khác nhau, thấp sớm không mãi thấp.', en: 'Everyone has a unique growth pace; shorter early does not stay shorter.' } },
          { svg: kpHabit, alt: { vi: 'Mỗi mốc trong sổ cách nhau 1 năm; đọc bảng trước rồi mới vẽ chấm.', en: 'Each log entry is one year apart; read the table before plotting.' },
            text: { vi: 'Đọc đúng bảng số đo rồi mới vẽ chấm.', en: 'Read the measurement table carefully before plotting.' } }
        ],
        links: [
          { lesson: 'b7-growth', note: { vi: 'Bài Sinh trưởng và phát triển ôn lại khái niệm sinh trưởng và các nhân tố ảnh hưởng.', en: 'Growth & development reviews core growth concepts and environmental factors.' } },
          { lesson: 'm7-data', note: { vi: 'Bài Dữ liệu và biểu đồ ôn lại cách lập và đọc biểu đồ đoạn thẳng.', en: 'Data & charts reviews building and reading line graphs.' } }
        ]
      },

      practice: {
        questions: [
          { id: 'b7hc-p1', type: 'mcq', kind: 'connect',
            figure: {
              svg: picConnect,
              alt: { vi: 'Biểu đồ chiều cao giả sử 10–14 tuổi: An (xanh: 136, 141, 148, 158, 163 cm) và Chi (tím: 138, 146, 151, 154, 156 cm).', en: 'Assumed height graph age 10–14: An (blue: 136, 141, 148, 158, 163) and Chi (purple: 138, 146, 151, 154, 156 cm).' }
            },
            prompt: { vi: 'Nhìn biểu đồ 2 đường của An (136, 141, 148, 158, 163 cm) và Chi (138, 146, 151, 154, 156 cm) nối KHTN 7 × Toán 7. Nhận xét nào đúng?', en: 'Look at the two-line graph for An (136, 141, 148, 158, 163) and Chi (138, 146, 151, 154, 156 cm). Which conclusion is right?' },
            options: [
              { text: { vi: 'Chi lớn vọt sớm (10–11t), An vọt sau (12–13t)', en: 'Chi spurts early (10–11y), An later (12–13y)' }, correct: true, feedback: { vi: 'Chuẩn! Chi tăng mạnh nhất ở 10 → 11t (+8 cm), còn An tăng mạnh nhất ở 12 → 13t (+10 cm) và vượt lên ở tuổi 13.', en: 'Spot on! Chi peaks at 10 → 11 (+8 cm), while An peaks at 12 → 13 (+10 cm) and passes Chi.' } },
              { text: { vi: 'Hai bạn cùng lớn vọt ở đúng năm 12–13 tuổi', en: 'Both spurt during the exact same year (12–13y)' }, feedback: { vi: 'Ở tuổi 12 → 13, Chi chỉ tăng +3 cm (151 lên 154), còn An mới tăng mạnh nhất (+10 cm).', en: 'At 12 → 13 Chi only adds +3 cm, while An has the steepest climb (+10 cm).' } },
              { text: { vi: 'Vì 10 tuổi Chi cao hơn nên Chi luôn cao hơn An', en: 'Since Chi is taller at 10, Chi stays taller throughout' }, feedback: { vi: 'Từ năm 13 tuổi trở đi, đường xanh của An (158, 163) đã vượt lên trên đường tím của Chi (154, 156).', en: 'From age 13 onward, An’s blue line (158, 163) passes Chi’s purple line (154, 156).' } },
              { text: { vi: 'Năm 14 tuổi cả hai bạn đều tăng mạnh nhất', en: 'Both grow fastest at age 14' }, feedback: { vi: 'Đoạn 13 → 14 tuổi của Chi gần như phẳng (+2 cm), còn của An (+5 cm) kém hơn đoạn 12 → 13 (+10 cm).', en: 'At 13 → 14 Chi adds only +2 cm and An adds +5 cm, less than 12 → 13 (+10 cm).' } }
            ],
            explain: { vi: 'Chi đạt đoạn dốc nhất ở 10 → 11 tuổi (+8 cm), còn An lớn vọt muộn hơn ở 12 → 13 tuổi (+10 cm) và vượt lên trên Chi.', en: 'Chi’s steepest segment is 10 → 11 (+8 cm), while An spurts later at 12 → 13 (+10 cm) and overtakes Chi.' } },

          { id: 'b7hc-p2', type: 'numeric', kind: 'compute',
            prompt: { vi: 'Theo biểu đồ trên, từ năm 10 tuổi (136 cm) đến năm 14 tuổi (163 cm), bạn An cao thêm tất cả bao nhiêu cm?', en: 'From the graph above, how many cm did An grow in total from age 10 (136 cm) to age 14 (163 cm)?' },
            answer: 27, tolerance: 0, unit: { vi: 'cm', en: 'cm' },
            commonErrors: [
              { value: 18, feedback: { vi: '156 − 138 = 18 cm là tổng mức tăng của bạn Chi; đề hỏi bạn An (163 − 136).', en: '156 − 138 = 18 cm is Chi’s total gain; compute An’s (163 − 136).' } },
              { value: 37, feedback: { vi: 'Kiểm lại phép trừ có nhớ: 163 − 136 = 27 cm.', en: 'Check the borrow: 163 − 136 = 27 cm.' } }
            ],
            wrongFeedback: { vi: 'Lấy chiều cao của An lúc 14 tuổi (163) trừ lúc 10 tuổi (136).', en: 'Subtract An’s age-10 height (136) from age-14 height (163).' },
            explain: { vi: '163 − 136 = 27 (cm).', en: '163 − 136 = 27 cm.' } },

          { id: 'b7hc-p3', type: 'mcq', kind: 'find-error',
            prompt: { vi: 'Một quảng cáo vẽ biểu đồ chiều cao tăng từ 148 cm lên 150 cm với trục tung bắt đầu từ 147 cm thay vì 0 cm. Vì sao biểu đồ này dễ gây hiểu nhầm cho người xem?', en: 'An ad plots height rising from 148 to 150 cm on a y-axis starting at 147 cm instead of 0 cm. Why can this graph mislead viewers?' },
            options: [
              { text: { vi: 'Cắt trục tung khỏi 0 làm phóng đại mức tăng 2 cm', en: 'Truncating the y-axis from 0 exaggerates a 2 cm gain' }, correct: true, feedback: { vi: 'Đúng! Tăng 2 cm là rất nhỏ, nhưng trục bắt đầu từ 147 cm kéo giãn hình ảnh trông như tăng gấp bội.', en: 'Right! 2 cm is modest, yet starting the axis at 147 cm visually stretches the slope.' } },
              { text: { vi: 'Không được đo chiều cao người bằng đơn vị xăng-ti-mét', en: 'Human height should never be measured in centimeters' }, feedback: { vi: 'Chiều cao vẫn thường đo bằng cm; lỗi gây hiểu nhầm nằm ở việc cắt gốc trục tung.', en: 'Centimeters are standard; the distortion comes from truncating the y-axis.' } },
              { text: { vi: 'Chiều cao 150 cm nhỏ hơn 148 cm nên không thể tăng', en: '150 cm is smaller than 148 cm so it cannot rise' }, feedback: { vi: '150 cm lớn hơn 148 cm là 2 cm; vấn đề là hình vẽ phóng đại độ dốc bằng cách cắt trục.', en: '150 is 2 cm taller than 148; the issue is exaggerating the visual slope.' } },
              { text: { vi: 'Biểu đồ đoạn thẳng không được vẽ chiều cao theo tuổi', en: 'Line graphs cannot show height changes over ages' }, feedback: { vi: 'Biểu đồ đoạn thẳng rất hợp để theo dõi chiều cao, chỉ cần đọc kỹ thang chia trục.', en: 'Line graphs suit height tracking well as long as you inspect the axis scale.' } }
            ],
            explain: { vi: 'Trục tung không bắt đầu từ 0 làm khoảng chênh nhỏ (2 cm) chiếm gần trọn chiều cao hình, gây cảm giác tăng vọt.', en: 'Starting the y-axis at 147 cm instead of 0 makes a 2 cm rise fill the chart height.' } },

          { id: 'b7hc-p4', type: 'numeric', kind: 'compute',
            prompt: { vi: 'Trong sổ của Chi (10t: 138; 11t: 146; 12t: 151; 13t: 154; 14t: 156 cm), mức tăng ở năm lớn nhanh nhất (10 → 11 tuổi) nhiều hơn năm lớn chậm nhất (13 → 14 tuổi) bao nhiêu cm?', en: 'In Chi’s record (138, 146, 151, 154, 156 cm), how many cm larger is the fastest year’s gain (10 → 11) than the slowest year’s gain (13 → 14)?' },
            answer: 6, tolerance: 0, unit: { vi: 'cm', en: 'cm' },
            commonErrors: [
              { value: 8, feedback: { vi: '8 cm là mức tăng năm 10 → 11 tuổi; cần trừ đi mức tăng năm 13 → 14 tuổi (2 cm).', en: '8 cm is the 10 → 11 gain; subtract the 13 → 14 gain (2 cm).' } },
              { value: 10, feedback: { vi: '8 + 2 = 10 là tổng hai mức tăng; đề hỏi nhiều hơn bao nhiêu nên phải trừ.', en: '8 + 2 = 10 is the sum; subtract 8 − 2 = 6 cm.' } }
            ],
            wrongFeedback: { vi: 'Năm 10 → 11 tăng 8 cm, năm 13 → 14 tăng 2 cm. Lấy 8 trừ 2.', en: 'Age 10 → 11 adds 8 cm, age 13 → 14 adds 2 cm. Subtract 8 − 2.' },
            explain: { vi: '(146 − 138) − (156 − 154) = 8 − 2 = 6 (cm).', en: '8 − 2 = 6 cm.' } },

          { id: 'b7hc-p5', type: 'mcq', kind: 'what-if',
            prompt: { vi: 'Sổ của Lan (giả sử): 12t: 150 cm, 13t: 195 cm, 14t: 160 cm. Nếu vẽ đúng các số này, biểu đồ trông thế nào và con nên làm gì?', en: 'Lan\'s assumed log: 12y: 150 cm, 13y: 195 cm, 14y: 160 cm. Plotted as written, what does the graph show and what should you do?' },
            options: [
              { text: { vi: 'Đường đi lên đều, không cần làm gì', en: 'A steady rise, nothing to fix' }, feedback: { vi: 'Từ 195 cm xuống 160 cm là tụt mạnh, không phải đi lên đều.', en: 'Dropping from 195 cm to 160 cm is a sharp fall, not a steady rise.' } },
              { text: { vi: 'Lan lớn vọt 45 cm thật trong một năm', en: 'Lan really grew 45 cm in a year' }, feedback: { vi: 'Chiều cao không giảm được 35 cm năm sau, nên 195 cm khó là số thật.', en: 'Height cannot drop 35 cm the next year, so 195 cm is unlikely to be real.' } },
              { text: { vi: 'Chấm 13 tuổi vọt lên rồi tụt: kiểm lại số', en: 'Odd age-13 dot: recheck it' }, correct: true, feedback: { vi: 'Đúng! Chiều cao không giảm, nên chấm vọt lên rồi tụt xuống báo ghi nhầm (có thể 159 viết thành 195).', en: 'Right! Height does not shrink, so a jump then a fall signals a recording slip (maybe 159 written as 195).' } },
              { text: { vi: 'Phải sửa luôn tuổi 14 thành 200 cm', en: 'Change age 14 to 200 cm too' }, feedback: { vi: 'Số tuổi 14 hợp lí; số lạ là 195 cm ở tuổi 13.', en: 'The age-14 value is reasonable; the odd one is 195 cm at age 13.' } }
            ],
            explain: { vi: 'Chiều cao chỉ tăng hoặc giữ nguyên. Một chấm vọt lên rồi tụt xuống là dấu hiệu ghi nhầm: kiểm lại sổ trước khi kết luận.', en: 'Height only rises or holds. A dot that jumps up then drops signals a recording error: recheck before concluding.' } }
        ]
      },

      apply: {
        intro: {
          vi: 'Quan sát bảng sổ khám sức khoẻ giả sử của bạn Khôi từ 11 đến 15 tuổi trên hình rồi trả lời 3 câu hỏi.',
          en: 'Read Khoi’s assumed health record from age 11 to 15 above and answer 3 questions.'
        },
        figure: {
          svg: figApply,
          alt: { vi: 'Sổ sức khoẻ bạn Khôi giả sử: 11t 141 cm, 12t 147 cm, 13t 156 cm, 14t 162 cm, 15t 169 cm.', en: 'Khoi’s assumed record: 11y 141, 12y 147, 13y 156, 14y 162, 15y 169 cm.' }
        },
        questions: [
          { id: 'b7hc-a1', type: 'numeric', kind: 'real-world',
            prompt: { vi: 'Theo sổ của Khôi (11t: 141; 12t: 147; 13t: 156; 14t: 162; 15t: 169 cm), năm lớn nhanh nhất (12 → 13 tuổi) bạn ấy cao thêm bao nhiêu cm?', en: 'From Khoi’s record above, how many cm did Khoi grow during his fastest year (age 12 → 13)?' },
            answer: 9, tolerance: 0, unit: { vi: 'cm', en: 'cm' },
            commonErrors: [
              { value: 7, feedback: { vi: '169 − 162 = 7 cm là mức tăng năm 14 → 15 tuổi; năm 12 → 13 là 156 − 147.', en: '169 − 162 = 7 cm is age 14 → 15; check 12 → 13 (156 − 147).' } },
              { value: 6, feedback: { vi: '147 − 141 = 6 cm là năm 11 → 12 tuổi; năm 12 → 13 là 156 − 147 = 9 cm.', en: '147 − 141 = 6 cm is age 11 → 12; check 12 → 13 (156 − 147).' } }
            ],
            wrongFeedback: { vi: 'Lấy chiều cao tuổi 13 (156 cm) trừ tuổi 12 (147 cm).', en: 'Subtract age 12 (147 cm) from age 13 (156 cm).' },
            explain: { vi: '156 − 147 = 9 (cm), lớn hơn các năm khác (6, 6 và 7 cm).', en: '156 − 147 = 9 cm, larger than the other years (6, 6, and 7 cm).' } },

          { id: 'b7hc-a2', type: 'numeric', kind: 'real-world',
            prompt: { vi: 'Từ 11 tuổi (141 cm) đến 15 tuổi (169 cm), bạn Khôi cao thêm tổng cộng bao nhiêu cm?', en: 'From age 11 (141 cm) to age 15 (169 cm), how many cm did Khoi grow in total?' },
            answer: 28, tolerance: 0, unit: { vi: 'cm', en: 'cm' },
            commonErrors: [
              { value: 21, feedback: { vi: '162 − 141 = 21 mới tính đến 14 tuổi; lấy tuổi 15 (169) trừ 141.', en: '162 − 141 = 21 stops at age 14; use age 15 (169) minus 141.' } },
              { value: 22, feedback: { vi: '169 − 147 = 22 là từ 12 tuổi; đề hỏi từ 11 tuổi (141 cm).', en: '169 − 147 = 22 starts at age 12; start at age 11 (141 cm).' } }
            ],
            wrongFeedback: { vi: 'Lấy 169 trừ 141.', en: 'Subtract 141 from 169.' },
            explain: { vi: '169 − 141 = 28 (cm).', en: '169 − 141 = 28 cm.' } },

          { id: 'b7hc-a3', type: 'mcq', kind: 'real-world',
            prompt: { vi: 'Trong giai đoạn dậy thì đang sinh trưởng nhanh, thói quen sinh hoạt nào hỗ trợ cơ thể phát triển chiều cao lành mạnh nhất?', en: 'During the rapid puberty growth phase, which daily habit best supports healthy height development?' },
            options: [
              { text: { vi: 'Ngủ đủ giấc sớm, ăn đủ chất và vận động đều', en: 'Early sleep, balanced food, exercise' }, correct: true, feedback: { vi: 'Chuẩn! Hóc-môn sinh trưởng tiết mạnh khi ngủ sâu, kết hợp dinh dưỡng cân đối và vận động giúp xương phát triển tốt.', en: 'Spot on! Growth hormone peaks during deep sleep, paired with balanced food and exercise.' } },
              { text: { vi: 'Thức khuya chơi điện thoại rồi ngủ bù trưa', en: 'Stay up late on screens and nap at noon' }, feedback: { vi: 'Thức khuya làm giảm giấc ngủ sâu ban đêm, không tốt cho quá trình sinh trưởng.', en: 'Staying up late disrupts deep nighttime sleep needed for growth.' } },
              { text: { vi: 'Bỏ bữa sáng và chỉ uống nước ngọt có ga', en: 'Skip breakfast and drink only fizzy soda' }, feedback: { vi: 'Cơ thể đang lớn nhanh cần đủ đạm, canxi, vitamin và năng lượng từ bữa ăn cân đối.', en: 'A growing body needs protein, calcium, vitamins, and balanced meals.' } },
              { text: { vi: 'Ngồi yên một chỗ cả ngày để tiết kiệm năng lượng', en: 'Sit still all day to save energy' }, feedback: { vi: 'Vận động vừa sức (bơi, bóng rổ, nhảy dây, đi bộ) kích thích xương và cơ phát triển khoẻ mạnh.', en: 'Regular exercise stimulates healthy bone and muscle growth.' } }
            ],
            explain: { vi: 'Ngủ đủ giấc vào ban đêm, ăn đủ chất dinh dưỡng và vận động thể thao đều đặn giúp cơ thể sinh trưởng chiều cao tối ưu.', en: 'Adequate nighttime sleep, balanced nutrition, and regular exercise support optimal height growth.' } }
        ],
        mission: {
          vi: 'Con hãy xem lại sổ khám sức khoẻ hoặc vạch đo chiều cao trên tường nhà mình qua các năm, vẽ nhanh một biểu đồ đoạn thẳng rồi tìm năm con lớn nhanh nhất nhé.',
          en: 'Check your own yearly height marks or health record, sketch a quick line graph, and spot your fastest-growing year.'
        }
      },

      review: {
        cards: [
          { id: 'b7hc-r1', front: { vi: 'Trên biểu đồ chiều cao theo từng năm, "chấm cao nhất" và "đoạn dốc nhất" khác nhau thế nào?', en: 'On a yearly height graph, how do the "highest dot" and "steepest segment" differ?' },
            back: { vi: 'Chấm cao nhất cho biết chiều cao lớn nhất đã đo; đoạn dốc nhất là năm có mức tăng chiều cao (cm) lớn nhất, tức tăng nhanh nhất.', en: 'The highest dot shows the greatest height measured; the steepest segment is the year with the largest cm gain, i.e. the fastest growth.' } },
          { id: 'b7hc-r2', front: { vi: 'Trên biểu đồ 2 đường chiều cao, hai đường cắt nhau cho ta biết điều gì?', en: 'On a two-line height graph, what does it mean when the two lines cross?' },
            back: { vi: 'Tại tuổi đó hai bạn cao bằng nhau, và sau đó bạn vốn thấp hơn đã vượt lên cao hơn.', en: 'At that age both students are the same height, and the shorter one overtakes the other.' } },
          { id: 'b7hc-r3', front: { vi: 'Nếu một bạn 11 tuổi thấp hơn bạn cùng lớp thì sau tuổi dậy thì có chắc chắn vẫn thấp hơn không?', en: 'If a student is shorter at age 11, will they definitely stay shorter after puberty?' },
            back: { vi: 'Không chắc. Mỗi người có thời điểm bước vào giai đoạn lớn vọt dậy thì sớm muộn khác nhau.', en: 'Not necessarily. Each person enters the puberty growth spurt at a different age.' } },
          { id: 'b7hc-r4', front: { vi: 'Trên biểu đồ chiều cao, một chấm vọt lên rồi đoạn sau tụt xuống. Con nghĩ gì?', en: 'On a height graph, one dot jumps up and the next segment falls. What do you think?' },
            back: { vi: 'Chiều cao không giảm, nên đó thường là số ghi nhầm. Kiểm lại sổ đo trước khi kết luận.', en: 'Height does not shrink, so it is usually a recording slip. Recheck the log before concluding.' } },
          { id: 'b7hc-r5', front: { vi: 'Nêu 3 thói quen sinh hoạt giúp học sinh tuổi dậy thì phát triển chiều cao tốt.', en: 'Name 3 daily habits that support healthy height growth during puberty.' },
            back: { vi: 'Ngủ đủ giấc sớm, ăn uống đủ chất (đạm, canxi, rau quả) và vận động thể thao đều đặn.', en: 'Enough early sleep, balanced nutrition (protein, calcium, veggies), and regular exercise.' } }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
