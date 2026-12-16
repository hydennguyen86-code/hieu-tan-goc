/* m7-data-problems - Giải quyết vấn đề từ số liệu và biểu đồ (Toán 7, yêu cầu cần đạt T7-TK-3).
 * Tham chiếu SGK: CẦN KIỂM SGK (Chương V · Thu thập và biểu diễn dữ liệu, phần nhận xét và giải quyết vấn đề từ biểu đồ
 * trong Toán 7 KNTT tập một). Chưa đối chiếu tên bài, số bài, số trang; không đoán.
 * Nguồn ý tưởng: Illustrative Mathematics 6–8 và OpenSciEd (đặt câu hỏi thống kê, biểu đồ gây hiểu lầm, dùng bằng chứng
 * dữ liệu để quyết định), chỉ lấy ý, tự viết lại. Nội dung do Gemini soạn, Claude rà và chuyển thành bài
 * ("Gemini sua tieng Viet/bai-thieu-cau-de/m7-data-problems.md", ngoài repo).
 * Mọi biểu đồ vẽ bằng KL.widgets['m7-data-problems/data-check'].model (cùng model với bàn thí nghiệm), nên cột cao đúng
 * (giá trị − gốc trục) × đơn vị và hình quạt đúng tỉ lệ × 3,6°. tests/m7-data-problems.test.js đo lại từ SVG.
 * SGK Bài 19 (m7-data) cho phép trục đứng không bắt đầu từ 0; bài này không nói "phải bắt đầu từ 0", chỉ dạy đọc số trên trục.
 */
(function (root) {
  'use strict';
  var KL = root.KL, card = KL.svg.card, arrow = KL.svg.arrow;
  var M = KL.widgets['m7-data-problems/data-check'].model;
  var RED = M.RED, GREEN = M.GREEN, MUTED = M.MUTED, BLUE = '#1d4ed8', ORANGE = '#c2410c', PURPLE = '#6d28d9';

  function q(vi, en) { return { vi: vi, en: en }; }
  function T(x, y, vi, en, o) { return M.T(x, y, vi, en, o || {}); }
  function search(text) { return 'https://www.youtube.com/results?search_query=' + encodeURIComponent(text); }
  function ok(vi, en) { return { text: q(vi, en), correct: true }; }

  /* ---------------------------------------------------------------- charts */
  function picRevenue() { return M.revenueSvg(96); }
  function picLoans(o) { return M.tableSvg(o); }
  function picHobbies() {
    var H = M.DATA.hobbies;
    return M.pieSvg({ title: H.title, pcts: H.pcts, labels: H.labels, mode: 'true', total: true, h: 290 });
  }
  function picValidPie() {
    return M.pieSvg({ title: q('Biểu đồ hợp lệ', 'A valid chart'), pcts: [40, 30, 20, 10], labels: [q('Toán', 'Maths'), q('Văn', 'Literature'), q('Anh', 'English'), q('Khác', 'Other')],
      mode: 'true', total: true, h: 290 });
  }
  function scoreFrame(from) { return M.frame({ from: from, to: 8, ticks: from ? [7.6, 7.8, 8] : [0, 4, 8] }); }
  function picScores(from) {
    return M.barSvg({ g: scoreFrame(from), values: [7.8, 8], labels: ['7A', '7B'], zeroMark: from === 0,
      title: from ? q('Trục bắt đầu từ 7,6', 'Axis starting at 7.6') : q('Trục bắt đầu từ 0', 'Axis starting at 0') });
  }
  function picFlow() {
    var steps = [q('Kiểm số liệu', 'Check the data'), q('Đọc xu hướng', 'Read the trend'), q('Ra quyết định', 'Decide')], cols = [RED, BLUE, GREEN], s = '';
    steps.forEach(function (t, i) {
      var y = 18 + i * 96;
      s += '<rect x="90" y="' + y + '" width="220" height="64" rx="14" fill="#ffffff" stroke="' + cols[i] + '" stroke-width="3"/>';
      s += T(200, y + 28, (i + 1) + '. ' + t.vi, (i + 1) + '. ' + t.en, { size: 20, fill: cols[i] });
      if (i < 2) s += arrow(200, y + 66, 200, y + 92, MUTED, 4);
    });
    return card(s, 300);
  }
  function picBattery() {
    return M.barSvg({ g: M.frame({ from: 94, to: 99, ticks: [94, 95, 96, 97, 98, 99], h: 320, top: 80, base: 244 }), values: [95, 98], labels: [q('Máy A', 'Phone A'), q('Máy B', 'Phone B')], suffix: '%',
      title: q('Độ bền pin', 'Battery health') });
  }
  function picBus() {
    return M.pieSvg({ title: q('40 bạn lớp 7B đi học bằng gì', 'How 40 students of 7B get to school'), pcts: [50, 25, 25],
      labels: [q('Xe đạp', 'Bike'), q('Xe buýt', 'Bus'), q('Đi bộ', 'Walk')], shown: ['50%', '25%', '?%'], mode: 'true' });
  }
  function picSubjects() {
    return M.pieSvg({ title: q('40 bạn lớp 7A chọn môn', '40 students of 7A pick a subject'), pcts: [40, 30, 25, 10],
      labels: [q('Toán', 'Maths'), q('Văn', 'Literature'), q('Anh', 'English'), q('Khác', 'Other')], mode: 'scaled' });
  }
  function picPower() {
    return M.lineSvg({ g: M.frame({ from: 0, to: 350, ticks: [0, 100, 200, 300], h: 290, top: 80, base: 220 }), values: [180, 210, 260, 310], labels: ['T3', 'T4', 'T5', 'T6'],
      title: q('Điện nhà em dùng (kWh)', 'Electricity used at home (kWh)') });
  }
  /* small icons for the one-picture map */
  function iconPie(x, y) {
    var s = '', at = 0;
    [40, 30, 20, 10].forEach(function (p, i) { s += '<path d="' + M.sectorPath(x, y, 26, at, at + p * 3.6) + '" fill="' + M.COLORS[i] + '" stroke="#fff" stroke-width="2"/>'; at += p * 3.6; });
    return s;
  }
  function iconAxis(x, y) {
    return '<path d="M' + (x - 14) + ',' + (y - 28) + ' V' + (y + 24) + ' H' + (x + 34) + '" fill="none" stroke="' + MUTED + '" stroke-width="3"/>' +
      '<rect x="' + (x - 6) + '" y="' + (y - 6) + '" width="12" height="30" fill="' + M.COLORS[0] + '"/><rect x="' + (x + 12) + '" y="' + (y - 12) + '" width="12" height="36" fill="' + M.COLORS[1] + '"/>' +
      '<circle cx="' + (x - 14) + '" cy="' + (y + 24) + '" r="9" fill="none" stroke="' + RED + '" stroke-width="3"/>';
  }
  function iconTable(x, y) {
    return '<rect x="' + (x - 26) + '" y="' + (y - 22) + '" width="52" height="44" fill="#fff" stroke="' + MUTED + '" stroke-width="2"/>' +
      '<path d="M' + (x - 26) + ',' + y + ' H' + (x + 26) + '" stroke="' + MUTED + '" stroke-width="2"/>' +
      '<path d="M' + (x - 18) + ',' + (y + 4) + ' L' + (x + 18) + ',' + (y + 20) + ' M' + (x + 18) + ',' + (y + 4) + ' L' + (x - 18) + ',' + (y + 20) + '" stroke="' + RED + '" stroke-width="3"/>';
  }
  function iconIdea(x, y) {
    return '<circle cx="' + x + '" cy="' + (y - 6) + '" r="16" fill="#fde68a" stroke="' + ORANGE + '" stroke-width="3"/><rect x="' + (x - 8) + '" y="' + (y + 10) + '" width="16" height="12" fill="' + MUTED + '"/>';
  }
  function picMap() {
    var s = '<rect x="100" y="12" width="200" height="58" rx="14" fill="#e0e7ff" stroke="' + BLUE + '" stroke-width="3"/>' + T(200, 38, 'Dùng dữ liệu đúng', 'Smart data decisions', { size: 20 });
    var cells = [
      { t: q('Kiểm tổng 100%', 'Check 100% sum'), ic: iconPie, c: PURPLE },
      { t: q('Soi trục từ 0', 'Check zero axis'), ic: iconAxis, c: BLUE },
      { t: q('Bỏ số vô lí', 'Spot invalid values'), ic: iconTable, c: RED },
      { t: q('Quyết định có lí do', 'Decide with evidence'), ic: iconIdea, c: GREEN }
    ];
    s += '<path d="M200,70 V84 H22 V' + (96 + 3 * 84 + 36) + '" fill="none" stroke="' + MUTED + '" stroke-width="3"/>';
    cells.forEach(function (c, i) {
      var y = 96 + i * 84;
      s += arrow(22, y + 36, 38, y + 36, c.c, 3);
      s += '<rect x="40" y="' + y + '" width="350" height="72" rx="14" fill="#ffffff" stroke="' + c.c + '" stroke-width="3"/>';
      s += c.ic(92, y + 36);
      s += T(250, y + 32, c.t.vi, c.t.en, { size: 20, fill: c.c });
    });
    return card(s, 444);
  }
  function picSample() {
    var s = T(200, 30, 'Chọn vài bạn ở mọi lớp', 'Pick a few students in every class', { size: 20 });
    ['7A', '7B', '7C', '7D'].forEach(function (cl, k) {
      var x0 = 14 + k * 96;
      s += '<rect x="' + x0 + '" y="70" width="84" height="120" rx="12" fill="#f1f5f9" stroke="' + MUTED + '" stroke-width="2"/>';
      s += T(x0 + 42, 214, cl, cl, { size: 20 });
      for (var i = 0; i < 6; i++) {
        var cx = x0 + 22 + (i % 2) * 40, cy = 96 + Math.floor(i / 2) * 36, pick = i === 1 || i === 4;
        s += '<circle cx="' + cx + '" cy="' + cy + '" r="11" fill="' + M.COLORS[k] + '"/>';
        if (pick) s += '<circle cx="' + cx + '" cy="' + cy + '" r="16" fill="none" stroke="' + GREEN + '" stroke-width="3"/>';
      }
    });
    return card(s, 240);
  }

  KL.registerLesson({
    id: 'm7-data-problems',
    version: 1,
    minutes: 35,
    summary: q('Cột cao gấp đôi có phải số liệu gấp đôi? Con kiểm số liệu vô lí, soi trục đứng của biểu đồ, rồi dùng số liệu để quyết định.',
      'Does a bar twice as tall mean double the data? Spot invalid data, check the vertical axis, then use data to decide.'),

    terms: [
      { vi: 'số liệu vô lí', en: 'invalid data', note: q('con số không thể xảy ra trong thực tế, như số học sinh âm hoặc tổng quạt tròn khác 100%', 'numbers impossible in reality, like negative counts or pie slices not totalling 100%') },
      { vi: 'biểu đồ gây hiểu lầm', en: 'misleading chart', note: q('biểu đồ vẽ trục bị cắt hoặc chia vạch không đều làm mắt người xem hiểu sai tỉ lệ thật', 'a chart with a truncated or uneven axis that distorts true proportions') },
      { vi: 'tính đại diện', en: 'representativeness', note: q('mức độ mẫu khảo sát phản ánh đúng đặc điểm của cả tập thể lớn', 'how well a survey sample reflects the whole group') },
      { vi: 'xu hướng', en: 'trend', note: q('chiều hướng tăng lên hay giảm xuống chung của số liệu theo thời gian', 'the general upward or downward direction of data over time') }
    ],

    videos: [
      { kind: 'video', lang: 'vi', source: 'Học trực tuyến OLM', verified: '2026-12-16',
        title: { vi: 'Dùng biểu đồ quạt để giải bài toán thực tế', en: 'Using a pie chart to solve real problems' },
        url: 'https://www.youtube.com/watch?v=cOSYQDBxMHI' },
      { kind: 'video', lang: 'vi', source: 'Học trực tuyến OLM', verified: '2026-12-16',
        title: { vi: 'Đọc xu hướng tăng giảm trên biểu đồ đoạn thẳng', en: 'Reading rises and falls on a line graph' },
        url: 'https://www.youtube.com/watch?v=fM4xH68gggc' },
      { kind: 'video', lang: 'vi', source: 'Học trực tuyến OLM', verified: '2026-12-16',
        title: { vi: 'Đọc biểu đồ quạt và lập bảng phần trăm', en: 'Reading a pie chart and making a percentage table' },
        url: 'https://www.youtube.com/watch?v=Sh_KnPK6dfU' },
      { kind: 'search', lang: 'en', source: 'YouTube', title: q('Biểu đồ gây hiểu lầm (tiếng Anh)', 'Misleading graphs explained (English)'),
        url: search('misleading graphs truncated axis') }
    ],

    steps: {
      hook: {
        scenario: q('Nhìn biểu đồ doanh thu hai tháng. Bạn Nam nói doanh thu Tháng 2 gấp đôi Tháng 1.', 'Look at the two-month revenue chart. Nam says Month 2 revenue doubled Month 1.'),
        figure: { svg: picRevenue(), alt: q('Biểu đồ cột doanh thu, trục đứng ghi 96, 98, 100. Cột T1 tới 98, cột T2 tới 100 và trông cao gấp đôi cột T1.', 'Revenue bar chart, vertical axis marked 96, 98, 100. Bar T1 reaches 98, bar T2 reaches 100 and looks twice as tall.') },
        prompt: q('Em có đồng ý không?', 'Do you agree?'),
        options: [
          { text: q('Đồng ý, vì cột Tháng 2 cao gấp đôi cột Tháng 1', 'Agree, because the Month 2 bar is twice as tall') },
          { text: q('Không đồng ý, Tháng 2 chỉ tăng thêm 2 triệu', 'Disagree, Month 2 only rose by 2 million') },
          { text: q('Không đồng ý, hai tháng có doanh thu bằng nhau', 'Disagree, both months had equal revenue') },
          { text: q('Không biết, vì biểu đồ vẽ sai số liệu 98 và 100', 'Cannot tell, because 98 and 100 were plotted wrongly') }
        ],
        answer: 1,
        reveal: q('Khi trục đứng không bắt đầu từ 0, chênh lệch nhỏ (2 triệu) bị phóng đại trông như gấp đôi. Luôn đọc số trên trục trước khi kết luận.',
          'When the vertical axis does not start at 0, a small gap (2 million) looks huge. Always read axis values first.')
      },

      explore: {
        intro: q('Bàn thí nghiệm có hai chế độ. Chỉnh trục biểu đồ: kéo điểm bắt đầu trục đứng, số liệu 98 và 100 giữ nguyên. Soi lỗi số liệu: tìm số vô lí trong bảng và sửa biểu đồ quạt tròn cho đủ 100%.',
          'The bench has two modes. Adjust the axis: move where the vertical axis starts while the data 98 and 100 stay the same. Spot bad data: find the impossible number in a table and fix a pie chart to total 100%.'),
        widget: 'm7-data-problems/data-check',
        tasks: [
          { id: 'axis-zero', auto: true, text: q('Kéo điểm bắt đầu trục đứng từ 96 về 0 để xem hình dạng thật của hai cột.', 'Drag the vertical axis start from 96 down to 0 to see the true bars.') },
          { id: 'bad-cell', auto: true, text: q('Tìm và chạm vào ô số liệu vô lí trong bảng lượt mượn sách.', 'Find and tap the invalid value in the book-borrowing table.') },
          { id: 'pie-100', auto: true, text: q('Chỉnh một phần trăm trên biểu đồ quạt tròn để tổng đúng bằng 100%.', 'Adjust one slice of the pie chart so the total equals 100%.') }
        ]
      },

      why: {
        blocks: [
          {
            type: 'chain', title: q('Kiểm số liệu trước khi tin', 'Check the data before trusting it'),
            items: [
              { svg: picLoans({ bad: true, cross: true }), alt: q('Bảng lượt mượn sách: Thứ Hai 45, Thứ Ba 52, Thứ Tư −10 (tô đỏ, gạch chéo), Thứ Năm 48.', 'Book-loan table: Monday 45, Tuesday 52, Wednesday −10 (red, crossed out), Thursday 48.'),
                text: q('Số đếm không thể là số âm: −10 lượt mượn sách là vô lí.', 'A count cannot be negative: −10 book loans is impossible.') },
              { svg: picHobbies(), alt: q('Biểu đồ quạt tròn 35%, 30%, 25%, 20%; phần thừa đè lên chỗ bắt đầu tô đỏ; khung đỏ ghi Tổng 110% ≠ 100%.', 'Pie chart 35%, 30%, 25%, 20%; the extra part overlaps the start in red; a red box says Total 110% ≠ 100%.'),
                text: q('Trước khi tin bảng hay biểu đồ, em kiểm số đếm không âm và tổng biểu đồ quạt tròn đúng 100%.', 'Before trusting a chart, check validity: counts cannot be negative, and pie-chart slices must sum to 100%.') }
            ]
          },
          {
            type: 'check', question: {
              id: 'c-pie-total', type: 'mcq', kind: 'find-error',
              prompt: q('Biểu đồ hình quạt tròn ghi sở thích học sinh: Đọc sách 35%, Thể thao 30%, Âm nhạc 25%, Vẽ 20%. Biểu đồ này có điểm nào vô lí?',
                'A pie chart shows student hobbies: Reading 35%, Sports 30%, Music 25%, Art 20%. What is wrong with it?'),
              options: [
                { text: q('Tổng 110%, vượt 100%', 'The total is 110%, over 100%'), correct: true, feedback: q('Đúng: 35 + 30 + 25 + 20 = 110%.', 'Right: 35 + 30 + 25 + 20 = 110%.') },
                { text: q('Các phần trăm không bằng nhau', 'The percentages are unequal'), feedback: q('Các nhóm sở thích có thể có tỉ lệ khác nhau, miễn tổng đúng 100%.', 'Hobby groups naturally have different shares, as long as they total 100%.') },
                { text: q('Không có điểm nào vô lí', 'Nothing is wrong with it'), feedback: q('Cộng lại ta có 35 + 30 + 25 + 20 = 110%, vượt quá 100% nên vô lí.', 'Adding gives 35 + 30 + 25 + 20 = 110%, which exceeds 100%.') }
              ],
              explain: q('Toàn bộ hình tròn ứng với 100%, nên tổng 110% cho thấy số liệu bị tính hoặc ghi sai.', 'A full circle represents 100%, so a 110% total means the data is invalid.')
            }
          },
          {
            type: 'chain', title: q('Trục đứng không bắt đầu từ 0', 'A vertical axis that skips 0'),
            items: [
              { svg: picScores(7.6), alt: q('Biểu đồ cột điểm trung bình, trục từ 7,6 đến 8: cột 7A tới 7,8, cột 7B tới 8 và cao gấp đôi cột 7A.', 'Bar chart of average marks, axis from 7.6 to 8: bar 7A reaches 7.8, bar 7B reaches 8 and is twice as tall.'),
                text: q('Biểu đồ có trục đứng không bắt đầu từ 0 dễ phóng đại chênh lệch nhỏ thành rất lớn.', 'A bar or line chart whose vertical axis skips 0 exaggerates small differences into huge ones.') },
              { svg: picScores(0), alt: q('Cùng số liệu 7,8 và 8, trục từ 0 đến 8: hai cột gần cao bằng nhau.', 'The same data 7.8 and 8, axis from 0 to 8: the two bars are nearly equal.'),
                text: q('Vẽ lại từ 0: 7,8 và 8,0 gần bằng nhau. Trục cắt vẫn được dùng, miễn đọc số trên trục.', 'Redrawn from 0: 7.8 and 8.0 are nearly equal. A cut axis is allowed if you read its numbers.') }
            ]
          },
          {
            type: 'callout', kind: 'myth',
            text: q('"Cột trên biểu đồ cao gấp đôi nghĩa là số liệu thật cũng lớn gấp đôi." Chưa chắc. Điều đó chỉ đúng khi trục đứng bắt đầu từ 0 và chia vạch đều nhau.',
              '"A bar that looks twice as tall always means the true value is twice as large." Not always. That only holds when the vertical axis starts at 0 with an even scale.')
          },
          {
            type: 'check', question: {
              id: 'c-axis-line', type: 'mcq', kind: 'explain',
              prompt: q('Biểu đồ đoạn thẳng nhiệt độ có trục đứng bắt đầu từ 20 °C thay vì 0 °C. Nếu chỉ nhìn nhanh mà không đọc số, người xem dễ hiểu lầm điều gì?',
                'A temperature line chart starts its vertical axis at 20 °C instead of 0 °C. Without reading values, what might viewers wrongly think?'),
              options: [
                { text: q('Tưởng nhiệt độ không hề thay đổi', 'Temperature never changed'), feedback: q('Cắt trục phóng đại độ dốc lên, không làm phẳng đường biểu diễn.', 'Truncating the axis steepens the slope rather than flattening it.') },
                { text: q('Tưởng nhiệt độ tăng vọt', 'Temperature shot up'), correct: true, feedback: q('Đúng: vài độ tăng trông như dốc đứng.', 'Right: a rise of a few degrees looks like a steep jump.') },
                { text: q('Tưởng đơn vị đo là độ F', 'The unit is degrees Fahrenheit'), feedback: q('Đơn vị °C vẫn ghi rõ trên trục, hiểu lầm nằm ở độ cao trông bị phóng đại.', 'The °C unit is clear; the distortion comes from exaggerated visual height.') }
              ],
              explain: q('Bắt đầu trục từ 20 °C làm độ tăng vài độ trông dốc đứng như tăng gấp nhiều lần.', 'Starting at 20 °C makes a rise of a few degrees look like a dramatic jump.')
            }
          },
          {
            type: 'figure', svg: picFlow(),
            alt: q('Ba bước nối bằng mũi tên: 1. Kiểm số liệu, 2. Đọc xu hướng, 3. Ra quyết định.', 'Three steps joined by arrows: 1. Check the data, 2. Read the trend, 3. Decide.'),
            caption: q('Khi số liệu sạch và mẫu đại diện, em dùng bằng chứng từ biểu đồ để giải thích và quyết định.', 'Once data is verified and representative, use chart evidence to justify real decisions.')
          }
        ]
      },

      summary: {
        figure: { svg: picMap(), alt: q('Sơ đồ: Dùng dữ liệu đúng ở trên, bốn ô: Kiểm tổng 100% (quạt tròn), Soi trục từ 0 (trục khoanh số 0), Bỏ số vô lí (bảng gạch chéo), Quyết định có lí do (bóng đèn).',
          'Map: Smart data decisions on top, four boxes: Check 100% sum (pie), Check zero axis (axis with 0 circled), Spot invalid values (crossed table), Decide with evidence (light bulb).') },
        keyPoints: [
          { svg: picValidPie(), alt: q('Biểu đồ quạt tròn 40%, 30%, 20%, 10%, khung xanh ghi Tổng 100%.', 'Pie chart 40%, 30%, 20%, 10%, a green box says Total 100%.'), text: q('Biểu đồ quạt tròn hợp lệ luôn có tổng đúng 100%.', 'A valid pie chart always adds up to 100%.') },
          { svg: picScores(0), alt: q('Biểu đồ cột có trục đứng bắt đầu từ 0, số 0 được khoanh đỏ.', 'Bar chart whose vertical axis starts at 0, with the 0 circled in red.'), text: q('Luôn kiểm tra trục đứng có bắt đầu từ 0 không.', 'Always check whether the vertical axis starts at 0.') },
          { svg: picLoans({ bad: true, lens: true }), alt: q('Bảng lượt mượn sách, kính lúp soi vào số −10.', 'Book-loan table with a magnifier on −10.'), text: q('Phát hiện ngay số liệu âm hoặc vượt quá tổng số.', 'Catch negative counts or values exceeding the total.') },
          { svg: picSample(), alt: q('Bốn lớp 7A, 7B, 7C, 7D, mỗi lớp khoanh xanh hai bạn được chọn.', 'Four classes 7A to 7D, two students circled in green in each.'), text: q('Mọi quyết định cần dựa vào bằng chứng số liệu đại diện.', 'Base every decision on representative data evidence.') }
        ],
        links: [
          { lesson: 'm7-data', note: q('Bài trước con đọc biểu đồ quạt tròn, biểu đồ đoạn thẳng; bài này con kiểm biểu đồ có đúng không rồi dùng nó để quyết định.', 'Earlier you read pie charts and line graphs; here you check whether a chart is honest, then use it to decide.') }
        ]
      },

      practice: {
        questions: [
          {
            id: 'p-pie-105', type: 'mcq', kind: 'find-error',
            prompt: q('Biểu đồ quạt tròn khảo sát 40 bạn lớp 7A ghi: Toán 40%, Văn 30%, Anh 25%, Khác 10%. Huy nói biểu đồ hợp lí. Huy sai ở đâu?',
              'A pie chart of 40 students in 7A shows Math 40%, Lit 30%, English 25%, Other 10%. Huy says it is valid. Where is Huy wrong?'),
            figure: { svg: picSubjects(), alt: q('Biểu đồ quạt tròn bốn phần ghi 40%, 30%, 25%, 10% (vẽ minh hoạ).', 'Pie chart with four parts labelled 40%, 30%, 25%, 10% (illustration).') },
            options: [
              { text: q('Vì 40% của 40 bạn không phải số nguyên', '40% of 40 is not a whole number'), feedback: q('40% của 40 là 16 bạn, vẫn là số nguyên. Lỗi nằm ở tổng bốn phần trăm.', '40% of 40 is 16, a whole number. The error is the total percentage.') },
              { text: q('Tổng bốn tỉ lệ là 105%, vượt quá 100%', 'The four shares sum to 105%, over 100%'), correct: true, feedback: q('Đúng: 40 + 30 + 25 + 10 = 105%.', 'Right: 40 + 30 + 25 + 10 = 105%.') },
              { text: q('Vì không được có mục "Khác"', 'An "Other" group is not allowed'), feedback: q('Mục "Khác" dùng rất phổ biến để gom các môn ít người chọn.', 'An "Other" category is standard for smaller choices.') },
              { text: q('Huy nói đúng, biểu đồ không có lỗi', 'Huy is right; there is no error'), feedback: q('40 + 30 + 25 + 10 = 105%, không bằng 100% nên biểu đồ sai.', '40 + 30 + 25 + 10 = 105%, not 100%, so the chart is invalid.') }
            ],
            explain: q('Tổng tỉ lệ là 40% + 30% + 25% + 10% = 105% ≠ 100%, nên số liệu biểu đồ không hợp lí.', 'The slices sum to 40 + 30 + 25 + 10 = 105% ≠ 100%, making the chart invalid.')
          },
          {
            id: 'p-axis-zero', type: 'mcq', kind: 'what-if',
            prompt: q('Điểm trung bình 7A là 7,8 và 7B là 8,0; trục đứng từ 7,6 làm cột 7B cao gấp đôi. Nếu sửa trục từ 0, hai cột thế nào?',
              'A bar chart compares averages 7A (7.8) and 7B (8.0) with its axis starting at 7.6, making 7B look twice as tall. If the axis starts at 0, what happens?'),
            options: [
              { text: q('Cột 7B vẫn cao gấp đôi cột 7A', 'Bar 7B still looks twice as tall'), feedback: q('Khi gốc là 0, chiều cao tỉ lệ đúng với 7,8 và 8,0 nên hai cột gần bằng nhau.', 'Starting at 0 makes heights proportional to 7.8 and 8.0, so they look nearly equal.') },
              { text: q('Cột 7A cao hơn cột 7B', 'Bar 7A becomes taller than 7B'), feedback: q('Số liệu không đổi (7,8 < 8,0) nên cột 7B vẫn nhỉnh hơn cột 7A một chút.', 'The data stays 7.8 < 8.0, so 7B remains slightly taller.') },
              { text: q('Hai cột gần cao bằng nhau', 'Both bars look nearly equal'), correct: true, feedback: q('Đúng: 8,0 chỉ hơn 7,8 có 0,2 điểm.', 'Right: 8.0 is only 0.2 higher than 7.8.') },
              { text: q('Số điểm trung bình của hai lớp bị giảm xuống', 'Both class averages decrease'), feedback: q('Điểm trung bình vẫn là 7,8 và 8,0, chỉ cách hiển thị trở nên trung thực hơn.', 'The averages stay 7.8 and 8.0; only the visual display becomes honest.') }
            ],
            explain: q('Đặt trục đứng từ 0 giúp mắt nhìn đúng tỉ lệ thật: 8,0 chỉ hơn 7,8 có 0,2 điểm.', 'Starting the axis at 0 shows the true scale: 8.0 is only 0.2 higher than 7.8.')
          },
          {
            id: 'p-question', type: 'mcq', kind: 'explain',
            prompt: q('Muốn biết học sinh khối 7 thích hoạt động ngoại khoá nào nhất, cách hỏi nào thu được dữ liệu rõ ràng nhất?',
              'To find which outdoor activity Grade 7 students prefer most, which survey question gives the clearest data?'),
            options: [
              { text: q('Em có thích hoạt động ngoại khoá không?', 'Do you like outdoor activities?'), feedback: q('Câu này chỉ biết có thích hay không, không biết thích hoạt động cụ thể nào.', 'That only yields yes/no, not which specific activity is preferred.') },
              { text: q('Chọn một hoạt động em thích nhất', 'Pick your one favourite activity'), correct: true, feedback: q('Đúng: hỏi đúng mục tiêu, rõ lựa chọn, không dẫn dắt.', 'Right: it targets the goal, gives clear choices and does not lead.') },
              { text: q('Cắm trại vui hơn thăm bảo tàng đúng không?', 'Camping is more fun than museums, right?'), feedback: q('Câu hỏi gợi ý sẵn đáp án sẽ làm kết quả khảo sát bị lệch.', 'A leading question pushes answers toward camping and biases the data.') },
              { text: q('Lớp em có bao nhiêu học sinh?', 'How many students are in your class?'), feedback: q('Sĩ số lớp không cho biết học sinh thích hoạt động ngoại khoá nào.', 'Class size does not tell us which activity students prefer.') }
            ],
            explain: q('Câu hỏi thống kê tốt phải hỏi đúng mục tiêu, ngắn gọn, rõ lựa chọn và không dẫn dắt người trả lời.', 'A good survey question targets the goal clearly without leading respondents.')
          },
          {
            id: 'p-walkers', type: 'mcq', kind: 'compute',
            prompt: q('Lớp 7B có 40 học sinh. Biểu đồ quạt tròn cho biết 25% đi xe buýt, 50% đi xe đạp, còn lại đi bộ. Lớp 7B có bao nhiêu bạn đi bộ?',
              'Class 7B has 40 students. A pie chart shows 25% take the bus, 50% bike, and the rest walk. How many students walk?'),
            figure: { svg: picBus(), alt: q('Biểu đồ quạt tròn vẽ đúng góc: Xe đạp 50% (180°), Xe buýt 25% (90°), Đi bộ ?% (90°).', 'Pie chart drawn to scale: Bike 50% (180°), Bus 25% (90°), Walk ?% (90°).') },
            options: [
              { text: q('25 bạn', '25 students'), feedback: q('25% là một phần tư của 40 bạn, tức là 40 × 25% = 10 bạn, không phải 25 bạn.', '25% is one quarter of 40 students, which is 10, not 25.') },
              { text: q('10 bạn', '10 students'), correct: true, feedback: q('Đúng: 100% − 75% = 25%, và 40 × 25% = 10.', 'Right: 100% − 75% = 25%, and 25% of 40 is 10.') },
              { text: q('20 bạn', '20 students'), feedback: q('20 bạn là 50% đi xe đạp. Phần đi bộ chỉ chiếm 100% − 75% = 25%, là 10 bạn.', '20 students is the 50% who bike. Walkers are 25%, which is 10 students.') },
              { text: q('15 bạn', '15 students'), feedback: q('Không lấy 40 trừ 25%. Phải tìm tỉ lệ đi bộ là 25% rồi nhân với 40.', 'Do not subtract 25 from 40. Find 25% of 40 to get 10.') }
            ],
            explain: q('Tỉ lệ bạn đi bộ là 100% − 25% − 50% = 25%. Số bạn đi bộ là 40 × 25% = 10 bạn.', 'Walkers make up 100% − 25% − 50% = 25%, so 40 × 0.25 = 10 students.')
          },
          {
            id: 'p-negative', type: 'mcq', kind: 'find-error',
            prompt: q('Bảng ghi số lượt mượn sách ở thư viện trường: Thứ Hai 45, Thứ Ba 52, Thứ Tư −10, Thứ Năm 48. Giá trị nào vô lí?',
              'Library book loans: Monday 45, Tuesday 52, Wednesday −10, Thursday 48. Which value is invalid?'),
            options: [
              { text: q('45, vì thấp hơn 52', '45, because it is below 52'), feedback: q('45 lượt mượn trong một ngày là hoàn toàn bình thường.', '45 book loans in a day is completely normal.') },
              { text: q('52, vì lớn nhất bảng', '52, because it is the highest'), feedback: q('52 lượt mượn hợp lí với một thư viện trường học.', '52 loans is reasonable for a school library.') },
              { text: q('−10, vì không thể âm', '−10, since it cannot be negative'), correct: true, feedback: q('Đúng: số đếm luôn lớn hơn hoặc bằng 0.', 'Right: a count is always 0 or more.') },
              { text: q('48, vì gần bằng 45', '48, because it is close to 45'), feedback: q('48 lượt mượn là số tự nhiên hợp lí, còn −10 mới vô lí.', '48 is a valid whole number; −10 is impossible.') }
            ],
            explain: q('Số lượt mượn sách là số đếm (lớn hơn hoặc bằng 0), nên giá trị −10 là vô lí.', 'Counts of borrowed books must be 0 or greater, so −10 is invalid.')
          },
          {
            id: 'p-connect', type: 'mcq', kind: 'connect',
            prompt: q('Bài trước: góc ở tâm = tỉ lệ × 3,6°. Một biểu đồ quạt tròn ghi bốn góc 144°, 108°, 72°, 72°. Vì sao biểu đồ này vô lí?',
              'From the last lesson: centre angle = share × 3.6°. A pie chart lists four angles 144°, 108°, 72°, 72°. Why is it impossible?'),
            figure: { svg: M.pieSvg({ title: q('Bốn góc ở tâm', 'Four centre angles'), pcts: [40, 30, 20, 20], labels: [q('Bóng đá', 'Football'), q('Bơi', 'Swimming'), q('Cờ vua', 'Chess'), q('Chạy', 'Running')],
              shown: ['144°', '108°', '72°', '72°'], mode: 'scaled' }), alt: q('Biểu đồ quạt tròn ghi bốn góc 144°, 108°, 72°, 72° (vẽ minh hoạ).', 'Pie chart labelled with four angles 144°, 108°, 72°, 72° (illustration).') },
            options: [
              { text: q('Tổng bốn góc là 396°', 'The angles add up to 396°'), correct: true, feedback: q('Đúng: 144 + 108 + 72 + 72 = 396° > 360°, tức tỉ lệ cộng lại 110%.', 'Right: 144 + 108 + 72 + 72 = 396° > 360°, so the shares add up to 110%.') },
              { text: q('Hai hình quạt không được có góc bằng nhau', 'Two sectors cannot have equal angles'), feedback: q('Hai nhóm có cùng tỉ lệ thì hai góc bằng nhau, không sao cả.', 'Two groups with the same share have equal angles; that is fine.') },
              { text: q('Góc 144° quá lớn, hình quạt phải nhỏ hơn 90°', 'A 144° angle is too big; sectors must be under 90°'), feedback: q('Hình quạt 40% có góc 144° là đúng. Lỗi nằm ở tổng các góc.', 'A 40% sector really is 144°. The error is in the total.') },
              { text: q('Không vô lí, góc nào cũng vẽ được', 'Nothing is wrong; any angle can be drawn'), feedback: q('Cả hình tròn chỉ có 360°, nên bốn góc phải cộng lại đúng 360°.', 'A full circle has only 360°, so the four angles must add up to 360°.') }
            ],
            explain: q('Cả hình tròn là 360° ứng với 100%. Bốn góc cộng lại 396° nên số liệu sai, giống tổng phần trăm 110%.', 'The full circle is 360°, which is 100%. Angles adding to 396° mean the data are wrong, like a 110% total.')
          },
          {
            id: 'p-electric', type: 'mcq', kind: 'what-if',
            prompt: q('Lượng điện nhà em từ Tháng 3 đến Tháng 6 là 180, 210, 260, 310 kWh. Nếu Tháng 7 vẫn nóng, gia đình nên dự đoán điều gì?',
              'Home electricity use (kWh): March 180, April 210, May 260, June 310. If July stays hot, what should the family conclude?'),
            figure: { svg: picPower(), alt: q('Biểu đồ đoạn thẳng, trục đứng từ 0 đến 350: T3 180, T4 210, T5 260, T6 310, đường đi lên.', 'Line chart, vertical axis 0 to 350: March 180, April 210, May 260, June 310, rising.') },
            options: [
              { text: q('Tiền điện tháng 7 chắc chắn giảm mạnh', 'July\'s bill will surely drop sharply'), feedback: q('Biểu đồ đang tăng đều từ 180 lên 310 kWh, nên tháng 7 nắng nóng khó mà giảm mạnh.', 'Usage rose steadily from 180 to 310 kWh, so hot July will not drop sharply.') },
              { text: q('Điện tăng đều, cần dùng thiết bị làm mát tiết kiệm', 'Usage rises steadily, so save energy on cooling'), correct: true, feedback: q('Đúng: 180 → 210 → 260 → 310 kWh, tăng liên tục.', 'Right: 180 → 210 → 260 → 310 kWh, rising every month.') },
              { text: q('Tháng 3 dùng nhiều điện nhất năm', 'March used the most power'), feedback: q('Tháng 3 dùng ít nhất trong bốn tháng (180 kWh), Tháng 6 cao nhất (310 kWh).', 'March was lowest (180 kWh), while June was highest (310 kWh).') },
              { text: q('Không đọc được xu hướng nào từ biểu đồ', 'No trend can be seen'), feedback: q('Đường nối bốn tháng đi lên liên tục, cho thấy xu hướng tăng rất rõ.', 'The line climbs steadily across all four months, showing a clear upward trend.') }
            ],
            explain: q('Lượng điện tăng liên tục qua bốn tháng (180 → 210 → 260 → 310 kWh), nên gia đình cần dùng điện tiết kiệm hơn vào tháng 7.', 'Usage climbed steadily from 180 to 310 kWh, signaling the need to save energy in July.')
          }
        ]
      },

      apply: {
        intro: q('Biểu đồ có ở khắp nơi: quảng cáo, quán nước, khảo sát của trường. Con dùng ba phép kiểm vừa học.', 'Charts are everywhere: adverts, shops, school surveys. Use the three checks you just learned.'),
        mission: q('Tìm một biểu đồ trên báo, mạng hoặc tờ quảng cáo. Kiểm: trục đứng bắt đầu từ đâu, các phần trăm cộng lại bao nhiêu, ai được hỏi. Kể cho bố mẹ nghe biểu đồ có trung thực không.',
          'Find a chart in a newspaper, online or in an advert. Check where the vertical axis starts, what the percentages add up to, and who was asked. Tell a parent whether the chart is honest.'),
        questions: [
          {
            id: 'a-battery', type: 'mcq', kind: 'real-world',
            prompt: q('Biểu đồ so pin: Máy A 95%, Máy B 98%, trục đứng bắt đầu từ 94% làm cột B cao gấp 4 lần. Nhận xét nào đúng?',
              'An ad compares battery health: Phone A 95%, Phone B 98%, with the axis starting at 94% so B looks 4 times taller. Which is right?'),
            figure: { svg: picBattery(), alt: q('Biểu đồ cột trục đứng từ 94% đến 99%: cột A chạm 95%, cột B chạm 98%.', 'Bar chart, vertical axis 94% to 99%: bar A reaches 95%, bar B reaches 98%.') },
            options: [
              { text: q('Pin máy B bền gấp 4 lần máy A', 'Phone B battery is 4 times better'), feedback: q('98% chỉ hơn 95% đúng 3%, hoàn toàn không phải gấp 4 lần.', '98% is only 3% higher than 95%, nowhere near 4 times better.') },
              { text: q('Biểu đồ gây hiểu lầm, hai máy chỉ chênh nhau 3%', 'The chart misleads; the real gap is only 3%'), correct: true, feedback: q('Đúng: 98 − 95 = 3%.', 'Right: 98 − 95 = 3%.') },
              { text: q('Máy A có pin bền hơn máy B', 'Phone A has better battery than B'), feedback: q('Máy B (98%) vẫn nhỉnh hơn Máy A (95%) là 3%.', 'Phone B (98%) is still 3% higher than Phone A (95%).') }
            ],
            explain: q('Cắt trục đứng từ 94% làm chênh lệch 3% trông như gấp 4 lần. Cần luôn đọc số liệu thật.', 'Starting the axis at 94% exaggerates a 3% gap into a 4-to-1 bar height.')
          },
          {
            id: 'a-juice', type: 'mcq', kind: 'real-world',
            prompt: q('Quán nước ép bán trong tuần: Cam 120 ly, Ổi 95 ly, Dưa hấu 150 ly, Táo 40 ly. Tuần tới chủ quán nên nhập loại quả nào nhiều nhất?',
              'Weekly juice sales: Orange 120, Guava 95, Watermelon 150, Apple 40. Which fruit should the shop stock most next week?'),
            options: [
              { text: q('Táo, vì còn ít nhất', 'Apples, since it sold least'), feedback: q('Táo chỉ bán 40 ly, ít khách mua nhất nên nhập nhiều dễ bị ế.', 'Apple sold only 40 cups, the lowest, so stocking most risks waste.') },
              { text: q('Cam, vì đứng đầu danh sách', 'Oranges, since it is listed first'), feedback: q('Cam bán 120 ly, vẫn ít hơn Dưa hấu (150 ly).', 'Orange sold 120 cups, fewer than Watermelon\'s 150.') },
              { text: q('Dưa hấu, vì bán chạy nhất với 150 ly', 'Watermelon, since it sold best at 150 cups'), correct: true, feedback: q('Đúng: 150 là số lớn nhất trong bảng.', 'Right: 150 is the biggest number in the table.') },
              { text: q('Nhập cả bốn loại bằng nhau', 'Stock all four equally'), feedback: q('Sức mua khác nhau rõ rệt (150 so với 40), nên nhập theo số bán sẽ hợp lí hơn.', 'Demand varies sharply (150 vs 40), so stocking by sales data is smarter.') }
            ],
            explain: q('Dưa hấu bán nhiều nhất (150 ly), nên dựa vào dữ liệu tuần qua chủ quán nên ưu tiên nhập dưa hấu nhiều nhất.', 'Watermelon had the highest sales (150 cups), supporting stocking it most.')
          },
          {
            id: 'a-sample', type: 'mcq', kind: 'real-world',
            prompt: q('Hỏi ý kiến toàn trường về giờ mở thư viện nhưng chỉ hỏi 20 bạn câu lạc bộ Đọc sách. Vì sao mẫu chưa đại diện?',
              'To survey the whole school on library hours, a team only asks 20 Reading Club members. Why is this not representative?'),
            options: [
              { text: q('Chỉ hỏi nhóm vốn thích đọc sách nên ý kiến bị lệch', 'Asking only avid readers biases the results'), correct: true, feedback: q('Đúng: một câu lạc bộ có sở thích riêng không nói thay cả trường.', 'Right: one club with its own taste cannot speak for the whole school.') },
              { text: q('Vì 20 bạn đều không biết đọc sách', 'Those 20 students cannot read'), feedback: q('Các bạn câu lạc bộ Đọc sách rất thích đọc, nên ý kiến của họ không phản ánh đủ mọi học sinh khác.', 'Reading Club members love reading, so their views do not reflect everyone else.') },
              { text: q('Vì chỉ được hỏi thầy cô, không hỏi học sinh', 'Only teachers should be asked'), feedback: q('Mục tiêu là hỏi ý kiến học sinh, chỉ cần chọn ngẫu nhiên nhiều bạn ở các lớp khác nhau.', 'Students are the right target; they just need to be sampled across all classes.') }
            ],
            explain: q('Mẫu khảo sát phải đại diện cho nhiều nhóm học sinh khác nhau, không chỉ lấy một câu lạc bộ có sở thích riêng.', 'A representative sample must include students from diverse groups, not just one club.')
          }
        ]
      },

      review: {
        cards: [
          { id: 'r-pie', front: q('Cách kiểm nhanh biểu đồ hình quạt tròn có hợp lí không?', 'How do you quickly check if a pie chart is valid?'), back: q('Cộng tất cả các tỉ lệ phần trăm, tổng phải bằng đúng 100%.', 'Add all percentages; the total must equal exactly 100%.') },
          { id: 'r-axis', front: q('Vì sao biểu đồ cột có trục đứng không bắt đầu từ 0 dễ gây hiểu lầm?', 'Why can a bar chart not starting at 0 mislead viewers?'), back: q('Vì nó phóng đại chênh lệch nhỏ trông như gấp đôi, gấp ba.', 'It exaggerates small gaps to look twice or three times as large.') },
          { id: 'r-count', front: q('Dấu hiệu nào cho thấy một số liệu đếm trong bảng bị vô lí?', 'What shows a count in a table is invalid?'), back: q('Số đếm bị âm, không phải số nguyên (khi đếm người/vật), hoặc vượt quá tổng số.', 'A negative value, a non-whole count of people/objects, or a number above the total.') },
          { id: 'r-sample', front: q('Khi nào một mẫu khảo sát bị coi là thiếu tính đại diện?', 'When is a survey sample not representative?'), back: q('Khi chỉ hỏi một nhóm nhỏ có cùng sở thích thay vì chọn đều nhiều nhóm.', 'When it only asks one narrow group instead of sampling broadly.') },
          { id: 'r-trend', front: q('Biểu đồ đoạn thẳng giúp em nhận ra điều gì nhanh nhất?', 'What does a line chart show fastest?'), back: q('Xu hướng tăng, giảm hoặc giữ ổn định của số liệu theo thời gian.', 'Whether data is rising, falling, or staying steady over time.') },
          { id: 'r-decide', front: q('Muốn đưa ra quyết định thuyết phục từ biểu đồ, em cần làm gì?', 'How do you make a convincing decision from a chart?'), back: q('Kiểm tính hợp lí của dữ liệu trước, rồi nêu con số cụ thể làm bằng chứng.', 'Verify data validity first, then cite specific numbers as evidence.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
/* <hinh-tro-choi> Sinh tự động bởi tools/hinh-tro-choi.js từ đề xuất hình lớp 3, lớp 7 đã soát. Đừng sửa tay. */
(function (root) { root.KL.extendLesson("m7-data-problems", {
 "figures": {
  "p-axis-zero": {
   "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"16\" fill=\"#fff1f2\"/><line x1=\"68\" y1=\"172\" x2=\"68\" y2=\"31\" stroke=\"#1e293b\" stroke-width=\"2.5\"/><polygon points=\"68,24 71.2,31 64.9,31\" fill=\"#1e293b\"/><line x1=\"68\" y1=\"172\" x2=\"269\" y2=\"172\" stroke=\"#1e293b\" stroke-width=\"2.5\"/><polygon points=\"276,172 269,175.2 269,168.9\" fill=\"#1e293b\"/><rect x=\"106\" y=\"112\" width=\"52\" height=\"60\" rx=\"4\" fill=\"#3b82f6\"/><rect x=\"190\" y=\"52\" width=\"52\" height=\"120\" rx=\"4\" fill=\"#ea580c\"/><text x=\"132\" y=\"102\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#2563eb\">7,8</text><text x=\"216\" y=\"42\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#ea580c\">8,0</text><text x=\"132\" y=\"200\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#1e293b\">7A</text><text x=\"216\" y=\"200\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#1e293b\">7B</text><circle cx=\"68\" cy=\"172\" r=\"6\" fill=\"#dc2626\"/><text x=\"36\" y=\"179\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#dc2626\">7,6</text><line x1=\"278\" y1=\"146\" x2=\"88.9\" y2=\"169.1\" stroke=\"#dc2626\" stroke-width=\"2\" stroke-dasharray=\"4,3\"/><polygon points=\"82,170 88.5,166 89.4,172.2\" fill=\"#dc2626\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"330\" y=\"122\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#dc2626\">Gốc 7,6?</text><text class=\"en\" x=\"330\" y=\"144\" text-anchor=\"middle\" font-size=\"16\" fill=\"#dc2626\">Base 7.6?</text></g></svg>",
   "alt": {
    "vi": "Biểu đồ cột trục đứng bắt đầu từ 7,6 làm cột 7B cao gấp đôi cột 7A.",
    "en": "Bar chart starting vertical axis at 7.6 making class 7B look twice as tall as 7A."
   }
  },
  "a-juice": {
   "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"16\" fill=\"#fefce8\"/><line x1=\"44\" y1=\"160\" x2=\"44\" y2=\"27\" stroke=\"#475569\" stroke-width=\"2\"/><polygon points=\"44,20 47.2,27 40.9,27\" fill=\"#475569\"/><line x1=\"44\" y1=\"160\" x2=\"375\" y2=\"160\" stroke=\"#475569\" stroke-width=\"2\"/><polygon points=\"382,160 375,163.2 375,156.9\" fill=\"#475569\"/><rect x=\"68\" y=\"68\" width=\"46\" height=\"92\" rx=\"4\" fill=\"#fb923c\"/><rect x=\"148\" y=\"88\" width=\"46\" height=\"72\" rx=\"4\" fill=\"#34d399\"/><rect x=\"228\" y=\"44\" width=\"46\" height=\"116\" rx=\"4\" fill=\"#f87171\"/><rect x=\"308\" y=\"128\" width=\"46\" height=\"32\" rx=\"4\" fill=\"#a3e635\"/><text x=\"91\" y=\"58\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#ea580c\">120</text><text x=\"171\" y=\"78\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#059669\">95</text><text x=\"251\" y=\"34\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#dc2626\">150</text><text x=\"331\" y=\"118\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#4d7c0f\">40</text><g class=\"bi-svg\"><text class=\"vi\" x=\"91\" y=\"186\" text-anchor=\"middle\" font-size=\"22\" fill=\"#1e293b\">Cam</text><text class=\"en\" x=\"91\" y=\"207\" text-anchor=\"middle\" font-size=\"16\" fill=\"#1e293b\">Orange</text></g><g class=\"bi-svg\"><text class=\"vi\" x=\"171\" y=\"186\" text-anchor=\"middle\" font-size=\"22\" fill=\"#1e293b\">Ổi</text><text class=\"en\" x=\"171\" y=\"207\" text-anchor=\"middle\" font-size=\"16\" fill=\"#1e293b\">Guava</text></g><g class=\"bi-svg\"><text class=\"vi\" x=\"251\" y=\"186\" text-anchor=\"middle\" font-size=\"22\" fill=\"#1e293b\">Dưa</text><text class=\"en\" x=\"251\" y=\"207\" text-anchor=\"middle\" font-size=\"16\" fill=\"#1e293b\">Melon</text></g><g class=\"bi-svg\"><text class=\"vi\" x=\"331\" y=\"186\" text-anchor=\"middle\" font-size=\"22\" fill=\"#1e293b\">Táo</text><text class=\"en\" x=\"331\" y=\"207\" text-anchor=\"middle\" font-size=\"16\" fill=\"#1e293b\">Apple</text></g></svg>",
   "alt": {
    "vi": "Biểu đồ cột số ly nước ép: Cam 120, Ổi 95, Dưa hấu 150, Táo 40.",
    "en": "Bar chart of juice cups sold: Orange 120, Guava 95, Watermelon 150, Apple 40."
   }
  }
 },
 "cards": {
  "r-pie": {
   "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"16\" fill=\"#fff1f2\"/><path d=\"M104,110 L104,38 A72,72 0 0 1 146.3,168.2 Z\" fill=\"#3b82f6\" stroke=\"#ffffff\" stroke-width=\"2\"/><path d=\"M104,110 L146.3,168.2 A72,72 0 0 1 32,110 Z\" fill=\"#059669\" stroke=\"#ffffff\" stroke-width=\"2\"/><path d=\"M104,110 L32,110 A72,72 0 0 1 104,38 Z\" fill=\"#fb923c\" stroke=\"#ffffff\" stroke-width=\"2\"/><text x=\"136\" y=\"98\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#ffffff\">40%</text><text x=\"82\" y=\"148\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#ffffff\">35%</text><text x=\"78\" y=\"84\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#ffffff\">30%</text><rect x=\"196\" y=\"34\" width=\"188\" height=\"150\" rx=\"12\" fill=\"#ffffff\" stroke=\"#dc2626\" stroke-width=\"2.5\"/><text x=\"290\" y=\"76\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#dc2626\">40+35+30 = 105%</text><text x=\"290\" y=\"108\" text-anchor=\"middle\" font-size=\"20\" font-weight=\"700\" fill=\"#dc2626\">≠ 100%</text><g class=\"bi-svg\"><text class=\"vi\" x=\"290\" y=\"144\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#1e293b\">Tổng phải 100%</text><text class=\"en\" x=\"290\" y=\"163\" text-anchor=\"middle\" font-size=\"14\" fill=\"#1e293b\">Must sum 100%</text></g></svg>",
   "alt": {
    "vi": "Biểu đồ quạt tròn ba phần 40%, 35%, 30% kèm khung cảnh báo tổng 105% khác 100%.",
    "en": "Pie chart with 40%, 35%, 30% slices beside a red warning that total is 105%."
   }
  },
  "r-axis": {
   "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"16\" fill=\"#f8fafc\"/><line x1=\"200\" y1=\"16\" x2=\"200\" y2=\"204\" stroke=\"#cbd5e1\" stroke-width=\"2\" stroke-dasharray=\"5,4\"/><line x1=\"36\" y1=\"148\" x2=\"176\" y2=\"148\" stroke=\"#1e293b\" stroke-width=\"2\"/><line x1=\"36\" y1=\"148\" x2=\"36\" y2=\"42\" stroke=\"#1e293b\" stroke-width=\"2\"/><rect x=\"58\" y=\"102\" width=\"38\" height=\"46\" fill=\"#3b82f6\"/><rect x=\"114\" y=\"56\" width=\"38\" height=\"92\" fill=\"#ea580c\"/><text x=\"20\" y=\"152\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#dc2626\">7,6</text><text x=\"166\" y=\"56\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#dc2626\">✕</text><g class=\"bi-svg\"><text class=\"vi\" x=\"104\" y=\"176\" text-anchor=\"middle\" font-size=\"18\" fill=\"#dc2626\">Gốc cắt bớt</text><text class=\"en\" x=\"104\" y=\"195\" text-anchor=\"middle\" font-size=\"14\" fill=\"#dc2626\">Cut baseline</text></g><line x1=\"236\" y1=\"148\" x2=\"376\" y2=\"148\" stroke=\"#1e293b\" stroke-width=\"2\"/><line x1=\"236\" y1=\"148\" x2=\"236\" y2=\"42\" stroke=\"#1e293b\" stroke-width=\"2\"/><rect x=\"258\" y=\"64\" width=\"38\" height=\"84\" fill=\"#3b82f6\"/><rect x=\"314\" y=\"60\" width=\"38\" height=\"88\" fill=\"#ea580c\"/><text x=\"222\" y=\"152\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#059669\">0</text><text x=\"366\" y=\"56\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#059669\">✓</text><g class=\"bi-svg\"><text class=\"vi\" x=\"304\" y=\"176\" text-anchor=\"middle\" font-size=\"18\" fill=\"#059669\">Gốc từ 0</text><text class=\"en\" x=\"304\" y=\"195\" text-anchor=\"middle\" font-size=\"14\" fill=\"#059669\">Zero baseline</text></g></svg>",
   "alt": {
    "vi": "So sánh biểu đồ cột cắt gốc 7,6 gây hiểu lầm với biểu đồ gốc từ 0 trung thực.",
    "en": "Comparison of a misleading chart starting at 7.6 versus an honest chart starting at 0."
   }
  },
  "r-count": {
   "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"16\" fill=\"#fefce8\"/><rect x=\"26\" y=\"28\" width=\"348\" height=\"96\" rx=\"10\" fill=\"#ffffff\" stroke=\"#cbd5e1\" stroke-width=\"2\"/><line x1=\"113\" y1=\"28\" x2=\"113\" y2=\"124\" stroke=\"#cbd5e1\" stroke-width=\"2\"/><line x1=\"200\" y1=\"28\" x2=\"200\" y2=\"124\" stroke=\"#cbd5e1\" stroke-width=\"2\"/><line x1=\"287\" y1=\"28\" x2=\"287\" y2=\"124\" stroke=\"#cbd5e1\" stroke-width=\"2\"/><text x=\"70\" y=\"84\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#1e293b\">45</text><text x=\"156\" y=\"84\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#1e293b\">52</text><circle cx=\"244\" cy=\"76\" r=\"28\" fill=\"#fee2e2\" stroke=\"#dc2626\" stroke-width=\"3\"/><text x=\"244\" y=\"84\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#dc2626\">−10</text><text x=\"330\" y=\"84\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#1e293b\">38</text><g class=\"bi-svg\"><text class=\"vi\" x=\"200\" y=\"164\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#dc2626\">Số lượt không thể âm</text><text class=\"en\" x=\"200\" y=\"183\" text-anchor=\"middle\" font-size=\"14\" fill=\"#dc2626\">Counts cannot be negative</text></g></svg>",
   "alt": {
    "vi": "Bảng số lượt mượn sách gồm 45, 52, âm 10 khoanh đỏ và 38.",
    "en": "Book borrowing table showing 45, 52, minus 10 circled in red, and 38."
   }
  },
  "r-sample": {
   "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"16\" fill=\"#f0f9ff\"/><circle cx=\"116\" cy=\"96\" r=\"66\" fill=\"#ffffff\" stroke=\"#059669\" stroke-width=\"2.5\"/><circle cx=\"92\" cy=\"74\" r=\"10\" fill=\"#2563eb\"/><circle cx=\"136\" cy=\"72\" r=\"10\" fill=\"#ea580c\"/><circle cx=\"114\" cy=\"100\" r=\"10\" fill=\"#059669\"/><circle cx=\"88\" cy=\"118\" r=\"10\" fill=\"#7c3aed\"/><circle cx=\"142\" cy=\"118\" r=\"10\" fill=\"#dc2626\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"116\" y=\"184\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#059669\">Cần đại diện</text><text class=\"en\" x=\"116\" y=\"203\" text-anchor=\"middle\" font-size=\"14\" fill=\"#059669\">Representative</text></g><circle cx=\"296\" cy=\"96\" r=\"50\" fill=\"#ffffff\" stroke=\"#dc2626\" stroke-width=\"2.5\"/><circle cx=\"280\" cy=\"84\" r=\"10\" fill=\"#ea580c\"/><circle cx=\"312\" cy=\"84\" r=\"10\" fill=\"#ea580c\"/><circle cx=\"296\" cy=\"112\" r=\"10\" fill=\"#ea580c\"/><line x1=\"258\" y1=\"58\" x2=\"334\" y2=\"134\" stroke=\"#dc2626\" stroke-width=\"3\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"296\" y=\"184\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#dc2626\">Mẫu lệch</text><text class=\"en\" x=\"296\" y=\"203\" text-anchor=\"middle\" font-size=\"14\" fill=\"#dc2626\">Biased sample</text></g></svg>",
   "alt": {
    "vi": "Vòng tròn toàn trường nhiều màu so với vòng tròn mẫu lệch chỉ một màu bị gạch chéo.",
    "en": "Multicolored school population circle beside a biased single-color sample crossed out."
   }
  }
 },
 "games": [
  {
   "step": "practice",
   "replace": null,
   "q": {
    "id": "p-error-sort",
    "type": "classify",
    "kind": "connect",
    "prompt": {
     "vi": "Xếp mỗi bảng hoặc biểu đồ tin tức vào đúng loại lỗi dữ liệu (nối toán dữ liệu với đọc báo hằng ngày).",
     "en": "Sort each news chart or table into the right data error type."
    },
    "explain": {
     "vi": "Khi đọc số liệu hay biểu đồ, luôn kiểm tổng 100%, gốc trục 0, tính hợp lí của số đếm và cách chọn mẫu.",
     "en": "When reading charts, check the 100% total, zero baseline, realistic counts, and fair sampling."
    },
    "buckets": [
     {
      "id": "b1",
      "label": {
       "vi": "Số liệu vô lí",
       "en": "Impossible data"
      }
     },
     {
      "id": "b2",
      "label": {
       "vi": "Biểu đồ gây hiểu lầm",
       "en": "Misleading chart"
      }
     },
     {
      "id": "b3",
      "label": {
       "vi": "Mẫu không đại diện",
       "en": "Biased sample"
      }
     }
    ],
    "items": [
     {
      "text": {
       "vi": "Biểu đồ quạt tổng 108%",
       "en": "Pie chart sums to 108%"
      },
      "svg": "<svg viewBox=\"0 0 200 140\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"200\" height=\"140\" rx=\"16\" fill=\"#f8fafc\"/><path d=\"M68,70 L68,26 A44,44 0 0 1 96.3,103.7 Z\" fill=\"#3b82f6\" stroke=\"#ffffff\" stroke-width=\"2\"/><path d=\"M68,70 L96.3,103.7 A44,44 0 0 1 24.7,77.6 Z\" fill=\"#475569\" stroke=\"#ffffff\" stroke-width=\"2\"/><path d=\"M68,70 L24.7,77.6 A44,44 0 0 1 68,26 Z\" fill=\"#fb923c\" stroke=\"#ffffff\" stroke-width=\"2\"/><text x=\"152\" y=\"78\" text-anchor=\"middle\" font-size=\"20\" font-weight=\"700\" fill=\"#1e293b\">108%</text></svg>",
      "alt": {
       "vi": "Hình tròn biểu đồ quạt ghi tổng 108 phần trăm.",
       "en": "Pie chart circle labeled with a total of 108 percent."
      },
      "bucket": "b1",
      "feedback": {
       "vi": "Mọi biểu đồ hình quạt tròn đều phải có tổng đúng 100%.",
       "en": "Every pie chart must add up to exactly 100%."
      }
     },
     {
      "text": {
       "vi": "Biểu đồ cột cắt gốc 90",
       "en": "Bar chart starts y-axis at 90"
      },
      "svg": "<svg viewBox=\"0 0 200 140\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"200\" height=\"140\" rx=\"16\" fill=\"#f8fafc\"/><line x1=\"48\" y1=\"112\" x2=\"174\" y2=\"112\" stroke=\"#1e293b\" stroke-width=\"2\"/><line x1=\"48\" y1=\"112\" x2=\"48\" y2=\"24\" stroke=\"#1e293b\" stroke-width=\"2\"/><rect x=\"70\" y=\"76\" width=\"32\" height=\"36\" fill=\"#3b82f6\"/><rect x=\"122\" y=\"40\" width=\"32\" height=\"72\" fill=\"#475569\"/><text x=\"28\" y=\"116\" text-anchor=\"middle\" font-size=\"16\" font-weight=\"700\" fill=\"#1e293b\">90</text><text x=\"86\" y=\"68\" text-anchor=\"middle\" font-size=\"16\" fill=\"#1e293b\">92</text><text x=\"138\" y=\"32\" text-anchor=\"middle\" font-size=\"16\" fill=\"#1e293b\">94</text></svg>",
      "alt": {
       "vi": "Hai cột 92 và 94 vẽ trên trục đứng bắt đầu từ 90.",
       "en": "Two bars for 92 and 94 drawn on an axis starting at 90."
      },
      "bucket": "b2",
      "feedback": {
       "vi": "Cắt trục đứng không bắt đầu từ 0 phóng đại độ chênh giữa các cột.",
       "en": "Starting the vertical axis above 0 exaggerates bar differences."
      }
     },
     {
      "text": {
       "vi": "Hỏi ăn sáng tại quán phở",
       "en": "Ask breakfast choice only at pho shop"
      },
      "svg": "<svg viewBox=\"0 0 200 140\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"200\" height=\"140\" rx=\"16\" fill=\"#f8fafc\"/><rect x=\"20\" y=\"24\" width=\"96\" height=\"92\" rx=\"8\" fill=\"#ffffff\" stroke=\"#64748b\" stroke-width=\"2\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"68\" y=\"60\" text-anchor=\"middle\" font-size=\"16\" font-weight=\"700\" fill=\"#1e293b\">Quán phở</text><text class=\"en\" x=\"68\" y=\"77\" text-anchor=\"middle\" font-size=\"13\" fill=\"#1e293b\">Pho shop</text></g><circle cx=\"152\" cy=\"64\" r=\"16\" fill=\"#fde68a\" stroke=\"#b45309\" stroke-width=\"2\"/><circle cx=\"146.9\" cy=\"60.8\" r=\"2\" fill=\"#1e293b\"/><circle cx=\"157.1\" cy=\"60.8\" r=\"2\" fill=\"#1e293b\"/><path d=\"M146.4,67.2 Q152,72.8 157.6,67.2\" fill=\"none\" stroke=\"#1e293b\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"152\" y1=\"80\" x2=\"152\" y2=\"116\" stroke=\"#1e293b\" stroke-width=\"3\"/></svg>",
      "alt": {
       "vi": "Người phỏng vấn đứng ngay trước cửa quán phở.",
       "en": "An interviewer standing right outside a pho restaurant door."
      },
      "bucket": "b3",
      "feedback": {
       "vi": "Chỉ hỏi khách ở quán phở sẽ bỏ qua người thích món sáng khác.",
       "en": "Surveying only pho shop diners misses people who prefer other foods."
      }
     },
     {
      "text": {
       "vi": "Số học sinh vắng là −2",
       "en": "Table lists −2 absent students"
      },
      "svg": "<svg viewBox=\"0 0 200 140\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"200\" height=\"140\" rx=\"16\" fill=\"#f8fafc\"/><rect x=\"34\" y=\"20\" width=\"132\" height=\"100\" rx=\"8\" fill=\"#ffffff\" stroke=\"#64748b\" stroke-width=\"2\"/><line x1=\"50\" y1=\"46\" x2=\"150\" y2=\"46\" stroke=\"#cbd5e1\" stroke-width=\"3\"/><circle cx=\"100\" cy=\"84\" r=\"24\" fill=\"#ffffff\" stroke=\"#64748b\" stroke-width=\"2.5\"/><text x=\"100\" y=\"91\" text-anchor=\"middle\" font-size=\"20\" font-weight=\"700\" fill=\"#1e293b\">−2</text></svg>",
      "alt": {
       "vi": "Sổ điểm danh có số âm 2 được khoanh tròn đỏ.",
       "en": "Attendance sheet with minus 2 circled in red."
      },
      "bucket": "b1",
      "feedback": {
       "vi": "Số người đếm được luôn là số tự nhiên, không thể âm.",
       "en": "A count of people must be a whole number, never negative."
      }
     }
    ]
   }
  },
  {
   "step": "apply",
   "replace": null,
   "q": {
    "id": "a-check-order",
    "type": "order",
    "kind": "explain",
    "prompt": {
     "vi": "Xếp các bước ra quyết định chọn món bán ở hội chợ trường từ dữ liệu khảo sát.",
     "en": "Order the steps to decide which snack to sell at the school fair using survey data."
    },
    "explain": {
     "vi": "Quyết định tốt dựa trên dữ liệu luôn đi qua bốn bước: hỏi đúng mẫu, lọc lỗi, biểu diễn trung thực, rồi mới kết luận.",
     "en": "Good data decisions follow four steps: fair sampling, error checking, honest charting, then concluding."
    },
    "items": [
     {
      "text": {
       "vi": "Hỏi rõ, chọn mẫu nhiều lớp",
       "en": "Ask clearly and sample many classes"
      },
      "svg": "<svg viewBox=\"0 0 200 140\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"200\" height=\"140\" rx=\"16\" fill=\"#f8fafc\"/><rect x=\"26\" y=\"28\" width=\"44\" height=\"60\" rx=\"6\" fill=\"#ffffff\" stroke=\"#64748b\" stroke-width=\"2\"/><rect x=\"78\" y=\"38\" width=\"44\" height=\"60\" rx=\"6\" fill=\"#ffffff\" stroke=\"#64748b\" stroke-width=\"2\"/><rect x=\"130\" y=\"28\" width=\"44\" height=\"60\" rx=\"6\" fill=\"#ffffff\" stroke=\"#64748b\" stroke-width=\"2\"/><text x=\"48\" y=\"64\" text-anchor=\"middle\" font-size=\"16\" font-weight=\"700\" fill=\"#1e293b\">7A</text><text x=\"100\" y=\"74\" text-anchor=\"middle\" font-size=\"16\" font-weight=\"700\" fill=\"#1e293b\">7B</text><text x=\"152\" y=\"64\" text-anchor=\"middle\" font-size=\"16\" font-weight=\"700\" fill=\"#1e293b\">7C</text></svg>",
      "alt": {
       "vi": "Ba phiếu khảo sát phát cho nhiều lớp khác nhau.",
       "en": "Three short survey cards handed out to different classes."
      }
     },
     {
      "text": {
       "vi": "Kiểm bảng, lọc số vô lí",
       "en": "Check table and remove impossible values"
      },
      "svg": "<svg viewBox=\"0 0 200 140\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"200\" height=\"140\" rx=\"16\" fill=\"#f8fafc\"/><rect x=\"28\" y=\"24\" width=\"110\" height=\"86\" rx=\"8\" fill=\"#ffffff\" stroke=\"#94a3b8\" stroke-width=\"2\"/><line x1=\"42\" y1=\"50\" x2=\"120\" y2=\"50\" stroke=\"#cbd5e1\" stroke-width=\"3\"/><line x1=\"42\" y1=\"76\" x2=\"120\" y2=\"76\" stroke=\"#cbd5e1\" stroke-width=\"3\"/><circle cx=\"128\" cy=\"76\" r=\"26\" fill=\"#ffffff\" fill-opacity=\"0.6\" stroke=\"#64748b\" stroke-width=\"3.5\"/><line x1=\"146\" y1=\"94\" x2=\"170\" y2=\"118\" stroke=\"#64748b\" stroke-width=\"5\" stroke-linecap=\"round\"/></svg>",
      "alt": {
       "vi": "Kính lúp soi bảng số liệu để tìm lỗi sai.",
       "en": "Magnifying glass inspecting a data table for errors."
      }
     },
     {
      "text": {
       "vi": "Vẽ biểu đồ đúng gốc 0",
       "en": "Make a table or zero-based chart"
      },
      "svg": "<svg viewBox=\"0 0 200 140\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"200\" height=\"140\" rx=\"16\" fill=\"#f8fafc\"/><line x1=\"40\" y1=\"112\" x2=\"176\" y2=\"112\" stroke=\"#1e293b\" stroke-width=\"2\"/><line x1=\"40\" y1=\"112\" x2=\"40\" y2=\"22\" stroke=\"#1e293b\" stroke-width=\"2\"/><rect x=\"58\" y=\"64\" width=\"26\" height=\"48\" fill=\"#3b82f6\"/><rect x=\"96\" y=\"36\" width=\"26\" height=\"76\" fill=\"#475569\"/><rect x=\"134\" y=\"80\" width=\"26\" height=\"32\" fill=\"#fb923c\"/><text x=\"24\" y=\"116\" text-anchor=\"middle\" font-size=\"16\" font-weight=\"700\" fill=\"#1e293b\">0</text></svg>",
      "alt": {
       "vi": "Biểu đồ cột ngay ngắn có trục đứng bắt đầu từ 0.",
       "en": "Clean bar chart with its vertical axis starting at zero."
      }
     },
     {
      "text": {
       "vi": "Chốt số lượng từng món nhập",
       "en": "Decide quantities to stock"
      },
      "svg": "<svg viewBox=\"0 0 200 140\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"200\" height=\"140\" rx=\"16\" fill=\"#f8fafc\"/><rect x=\"34\" y=\"18\" width=\"132\" height=\"104\" rx=\"8\" fill=\"#ffffff\" stroke=\"#64748b\" stroke-width=\"2\"/><text x=\"54\" y=\"48\" text-anchor=\"middle\" font-size=\"16\" font-weight=\"700\" fill=\"#1e293b\">1.</text><line x1=\"70\" y1=\"43\" x2=\"146\" y2=\"43\" stroke=\"#64748b\" stroke-width=\"4\" stroke-linecap=\"round\"/><text x=\"54\" y=\"76\" text-anchor=\"middle\" font-size=\"16\" font-weight=\"700\" fill=\"#1e293b\">2.</text><line x1=\"70\" y1=\"71\" x2=\"132\" y2=\"71\" stroke=\"#64748b\" stroke-width=\"4\" stroke-linecap=\"round\"/><text x=\"54\" y=\"104\" text-anchor=\"middle\" font-size=\"16\" font-weight=\"700\" fill=\"#1e293b\">3.</text><line x1=\"70\" y1=\"99\" x2=\"118\" y2=\"99\" stroke=\"#64748b\" stroke-width=\"4\" stroke-linecap=\"round\"/></svg>",
      "alt": {
       "vi": "Danh sách đặt hàng ghi ba món theo thứ tự bán chạy.",
       "en": "Order list showing three snacks ranked by popularity."
      }
     }
    ],
    "wrongFeedback": {
     "vi": "Trước hết phải đặt câu hỏi rõ ràng và chọn mẫu đại diện.",
     "en": "First write a clear question and pick a representative sample."
    }
   }
  }
 ],
 "open": {
  "id": "a-own",
  "type": "open",
  "kind": "find-error",
  "prompt": {
   "vi": "Một quảng cáo vẽ cột pin điện thoại A (10 giờ) cao gấp 3 lần cột pin B (8 giờ) vì trục đứng bắt đầu từ 7 giờ. Biểu đồ này gây hiểu lầm ở đâu? Sửa lại thế nào?",
   "en": "An ad draws phone A battery (10 h) 3 times taller than phone B (8 h) by starting the y-axis at 7 h. How is it misleading, and how should it be fixed?"
  },
  "points": [
   {
    "vi": "Thực tế 10 giờ chỉ hơn 8 giờ có 2 giờ (25%), không hề gấp 3 lần",
    "en": "In reality 10 h is only 2 h more than 8 h, not 3 times"
   },
   {
    "vi": "Cắt trục đứng từ 7 giờ phóng đại phần chênh lệch nên người xem bị lừa mắt",
    "en": "Starting the axis at 7 h exaggerates the gap and misleads viewers"
   },
   {
    "vi": "Cần vẽ lại trục đứng bắt đầu từ 0 giờ để độ cao cột tỉ lệ đúng với số giờ",
    "en": "Redraw the vertical axis starting at 0 h so bar heights match true values"
   }
  ],
  "model": {
   "vi": "Biểu đồ gây hiểu lầm vì cắt trục đứng từ 7 giờ làm cột 10 giờ trông gấp 3 lần cột 8 giờ, trong khi thực tế chỉ hơn 2 giờ. Cần sửa lại trục đứng bắt đầu từ 0 giờ.",
   "en": "The chart misleads because starting at 7 h makes 10 h look 3 times taller than 8 h, though it is only 2 h more. Fix it by starting the vertical axis at 0 h."
  },
  "explain": {
   "vi": "Biểu đồ cột phải có trục số bắt đầu từ 0 để mắt người so sánh đúng tỉ lệ giữa các số liệu.",
   "en": "Bar charts must start their numerical axis at 0 so viewers compare ratios fairly."
  },
  "figure": {
   "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"16\" fill=\"#fff1f2\"/><line x1=\"72\" y1=\"166\" x2=\"72\" y2=\"29\" stroke=\"#1e293b\" stroke-width=\"2.5\"/><polygon points=\"72,22 75.2,29 68.9,29\" fill=\"#1e293b\"/><line x1=\"72\" y1=\"166\" x2=\"269\" y2=\"166\" stroke=\"#1e293b\" stroke-width=\"2.5\"/><polygon points=\"276,166 269,169.2 269,162.9\" fill=\"#1e293b\"/><rect x=\"110\" y=\"48\" width=\"52\" height=\"118\" rx=\"4\" fill=\"#2563eb\"/><rect x=\"194\" y=\"126\" width=\"52\" height=\"40\" rx=\"4\" fill=\"#ea580c\"/><text x=\"136\" y=\"38\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#2563eb\">10 h</text><text x=\"220\" y=\"116\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#ea580c\">8 h</text><text x=\"136\" y=\"196\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#1e293b\">A</text><text x=\"220\" y=\"196\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#1e293b\">B</text><circle cx=\"72\" cy=\"166\" r=\"6\" fill=\"#dc2626\"/><text x=\"38\" y=\"173\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#dc2626\">7 h</text><g class=\"bi-svg\"><text class=\"vi\" x=\"332\" y=\"102\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#dc2626\">Gốc 7 giờ</text><text class=\"en\" x=\"332\" y=\"124\" text-anchor=\"middle\" font-size=\"16\" fill=\"#dc2626\">Starts 7 h</text></g></svg>",
   "alt": {
    "vi": "Hai cột pin A 10 giờ và B 8 giờ trên trục đứng bắt đầu từ 7 giờ.",
    "en": "Battery bars A at 10 h and B at 8 h on a vertical axis starting at 7 h."
   }
  }
 }
}); })(typeof window !== 'undefined' ? window : globalThis);
/* </hinh-tro-choi> */
