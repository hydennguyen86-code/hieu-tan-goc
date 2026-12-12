/* [Qoder-dot11] m8-functions-graphs - lesson: hàm số và đồ thị của hàm số (Toán 8 KNTT, Chương VII Bài 27).
 * Nội dung, số liệu và hình đều tự soạn; SGK chỉ dùng để chốt khung kiến thức, thuật ngữ và cách viết (x₀; y₀).
 * Mọi hình vẽ từ model của widget: KL.widgets['m8-functions-graphs/point-lab'].model, nên số và điểm không lệch nhau.
 * Ranh giới: chưa học hàm số bậc nhất y = ax + b và hệ số góc (Bài 28, 29).
 * Màu: TEAL = các điểm của đồ thị, BLUE = điểm đang nói tới, RED = chỗ dễ sai, ORANGE = bảng/biểu đồ.
 */
(function (root) {
  'use strict';
  var KL = root.KL;
  var M = KL.widgets['m8-functions-graphs/point-lab'].model;
  var INK = M.COLORS.ink, BLUE = M.COLORS.blue, ORANGE = M.COLORS.orange, DORANGE = M.COLORS.dorange,
    GREEN = M.COLORS.green, DGREEN = M.COLORS.dgreen, MUTED = M.COLORS.muted, RED = M.COLORS.red,
    PURPLE = M.COLORS.purple, TEAL = M.COLORS.teal;
  var fmt = M.fmt, pair = M.pair;

  /* ---------- figures, all drawn from the model ---------- */
  var TICKS = { tickEvery: 2 };
  /* hook: biểu đồ đoạn thẳng số ô tô bán trong 5 tháng (số tự đặt) */
  var figHook = M.chartSvg({ data: M.SALES, vmin: 0, vmax: M.SALES.axisMax, step: M.SALES.step,
    corner: { vi: 'Số ô tô (chiếc)', en: 'Cars (units)' },
    foot: { vi: 'Biểu đồ số ô tô bán được trong 5 tháng', en: 'Cars sold over five months' } });

  /* table helpers */
  function tableSvg(rows, foot, o) {
    o = o || {};
    return M.tableSvg({ rows: rows, foot: foot, x0: o.x0, y0: o.y0, lw: o.lw, rh: o.rh, h: o.h });
  }
  var figDrive = tableSvg([
    { head: { vi: 't (giờ)', en: 't (hours)' }, cells: M.DRIVE.xs.map(function (t) { return fmt(t); }) },
    { head: { vi: 'S (km)', en: 'S (km)' }, cells: M.DRIVE.ys.map(function (s) { return fmt(s); }), color: DGREEN, fill: '#ecfdf5' }
  ], { vi: 'Xe chạy đều 45 km/h, nên S = 45t', en: 'A steady 45 km/h, so S = 45t' });

  var figTempTable = tableSvg([
    { head: { vi: 't (giờ)', en: 't (hours)' }, cells: M.TEMP.xs.map(function (t) { return fmt(t); }) },
    { head: { vi: 'T (°C)', en: 'T (°C)' }, cells: M.TEMP.ys.map(function (t) { return fmt(t); }), color: DORANGE, fill: '#fff7ed' }
  ], { vi: 'Nhiệt độ ở Đà Lạt, một ngày tháng 12', en: 'Da Lat temperature, one December day' });

  var figTempChart = M.chartSvg({ data: { values: M.TEMP.ys, labels: M.TEMP.xs.map(function (t) { return { vi: t + ' giờ', en: t + ':00' }; }) },
    vmin: 0, vmax: 30, step: 5, corner: { vi: 'Nhiệt độ (°C)', en: 'Temp (°C)' }, color: ORANGE, colorText: DORANGE,
    foot: { vi: 'Vẽ lại số liệu thành biểu đồ đoạn thẳng', en: 'The same numbers drawn as a line chart' } });

  /* hai bảng: một bảng là hàm số, một bảng không */
  function miniRows(name, data) {
    return [
      { head: { vi: 'x (' + name + ')', en: 'x (' + name + ')' }, cells: data.xs.map(function (v) { return fmt(v); }), headFill: '#e0e7ff' },
      { head: { vi: 'y (' + name + ')', en: 'y (' + name + ')' }, cells: data.ys.map(function (v) { return fmt(v); }), headFill: '#e0e7ff' }
    ];
  }
  var figFuncVs = (function () {
    var a = M.table({ rows: miniRows('A', M.ISFUNC), x0: 14, y0: 16, lw: 82, rh: 38 });
    var b = M.table({ rows: miniRows('B', M.NOTAFUNC), x0: 14, y0: 112, lw: 82, rh: 38 });
    /* chữ 18 không vừa một dòng 400 nên tách hai dòng, giữ nguyên ý */
    var o = { size: 18, weight: 800, fill: INK };
    var foot = M.t(200, 212, 'Bảng B có x = −2', 'In table B, x = −2', o) + M.t(200, 250, 'hai giá trị y khác nhau', 'has two different y values', o);
    return '<svg viewBox="0 0 400 280" xmlns="http://www.w3.org/2000/svg">' + M.plate(400, 280) + a.s + b.s + foot + '</svg>';
  })();

  var figSqTable = tableSvg([
    { head: { vi: 'x', en: 'x' }, cells: M.rowsOf('sq').map(function (r) { return fmt(r.x); }) },
    { head: { vi: 'y = x² − 1', en: 'y = x² − 1' }, cells: M.rowsOf('sq').map(function (r) { return fmt(r.y); }), color: TEAL, fill: '#f0fdfa' }
  ], { vi: 'Bảng giá trị của hàm số y = x² − 1', en: 'Table of values of y = x² − 1' });

  var figPairs = tableSvg([
    { head: { vi: 'Cặp số', en: 'The pairs' }, cells: ['(−2; 3)', '(0; −1)', '(2; 3)'] }
  ], { vi: 'Mỗi cột cho một điểm trên đồ thị', en: 'Each column gives one point of the graph' }, { lw: 110 });

  /* plane pictures */
  var figPoint = M.planeSvg(Object.assign({ pts: [{ x: 2, y: 3, label: 'M', color: BLUE }], guides: [{ x: 2, y: 3, color: RED }],
    foot: { vi: 'M(2; 3): hoành độ 2, tung độ 3', en: 'M(2; 3): x-coordinate 2, y-coordinate 3' } }, TICKS));
  var figAxes = M.planeSvg(Object.assign({ pts: [{ x: 0, y: -2, label: 'A', color: PURPLE }, { x: -3, y: 0, label: 'B', color: GREEN }],
    foot: { vi: 'A(0; −2) thuộc Oy, B(−3; 0) thuộc Ox', en: 'A(0; −2) is on Oy, B(−3; 0) is on Ox' } }, TICKS));
  var figQuadrants = M.planeSvg(Object.assign({
    pts: [{ x: 3, y: 2, label: 'M', color: BLUE }, { x: -3, y: 2, label: 'N', color: PURPLE },
      { x: -2, y: -3, label: 'P', color: ORANGE }, { x: 2, y: -3, label: 'Q', color: GREEN }],
    texts: [{ x: 6, y: 4, text: 'I', color: MUTED, size: 18 }, { x: -6, y: 4, text: 'II', color: MUTED, size: 18 },
      { x: -6, y: -4, text: 'III', color: MUTED, size: 18 }, { x: 6, y: -4, text: 'IV', color: MUTED, size: 18 }],
    foot: { vi: 'Bốn góc phần tư I, II, III, IV', en: 'The four quadrants I, II, III, IV' } }, TICKS));
  var figGraph = M.planeSvg(Object.assign({ graph: 'sq',
    foot: { vi: 'Đồ thị y = x² − 1 là năm điểm vừa vẽ', en: 'The graph of y = x² − 1 is these five points' } }, TICKS));
  var figOnOff = M.planeSvg(Object.assign({ graph: 'sq',
    pts: [{ x: 2, y: 3, label: 'A', color: GREEN }, { x: 2, y: 2, label: 'B', color: RED }],
    foot: { vi: 'A(2; 3) thuộc đồ thị, B(2; 2) thì không', en: 'A(2; 3) is on the graph, B(2; 2) is not' } }, TICKS));
  var figReadChart = M.chartSvg({ data: M.SALES, vmin: 0, vmax: M.SALES.axisMax, step: M.SALES.step, mark: 2,
    corner: { vi: 'Số ô tô (chiếc)', en: 'Cars (units)' },
    foot: { vi: 'Đọc điểm khoanh: nhìn sang trục tung', en: 'The circled dot: look across to the vertical axis' } });
  var figMap = M.planeSvg(Object.assign({ graph: 'sq', pts: [{ x: 4, y: 2, label: 'C', color: BLUE }],
    foot: { vi: 'Hàm số → bảng giá trị → các điểm (x; y) → đồ thị', en: 'Function → values table → points (x; y) → graph' } }, TICKS));

  /* ---------- question building blocks (from the same model data) ---------- */
  var sqRow = { vi: 'x: ' + M.rowsOf('sq').map(function (r) { return fmt(r.x); }).join(' · ') + ' | y: ' + M.rowsOf('sq').map(function (r) { return fmt(r.y); }).join(' · '),
    en: 'x: ' + M.rowsOf('sq').map(function (r) { return fmt(r.x); }).join(' · ') + ' | y: ' + M.rowsOf('sq').map(function (r) { return fmt(r.y); }).join(' · ') };

  /* Added 12/12/2026 (idea only from Illustrative Mathematics 6–8, v3, grade 8 unit 5 "Functions and Volume", CC BY 4.0; words and pictures our own) */
  /** A distance-time graph on its own grid: o = { ox, oy, px (px per unit of t), py (px per unit of S), tMax, sMax, tTicks, sTicks,
   *  pts: [[t, S], ...], tName, sName }. Every point is placed by the scale, so a test can measure it back. */
  function distTime(o) {
    var X = function (t) { return o.ox + t * o.px; }, Y = function (v) { return o.oy - v * o.py; }, s = '', d = '';
    o.tTicks.forEach(function (t) { s += '<line x1="' + X(t) + '" y1="' + Y(0) + '" x2="' + X(t) + '" y2="' + Y(o.sMax) + '" stroke="#e2e8f0" stroke-width="1.5"/>' + M.t(X(t), o.oy + 22, String(t), String(t), { size: 18, weight: 700, fill: MUTED }); });
    o.sTicks.forEach(function (v) { s += '<line x1="' + X(0) + '" y1="' + Y(v) + '" x2="' + X(o.tMax) + '" y2="' + Y(v) + '" stroke="#e2e8f0" stroke-width="1.5"/>' + (v ? M.t(X(0) - 8, Y(v) + 6, fmt(v), fmt(v), { size: 18, weight: 700, fill: MUTED, anchor: 'end' }) : ''); });
    s += '<line x1="' + X(0) + '" y1="' + Y(0) + '" x2="' + (X(o.tMax) + 22) + '" y2="' + Y(0) + '" stroke="' + INK + '" stroke-width="2.5"/>' +
      '<line x1="' + X(0) + '" y1="' + Y(0) + '" x2="' + X(0) + '" y2="' + (Y(o.sMax) - 14) + '" stroke="' + INK + '" stroke-width="2.5"/>';
    o.pts.forEach(function (p, i) { d += (i ? ' L' : 'M') + X(p[0]) + ',' + Y(p[1]); });
    s += '<path class="dt" d="' + d + '" fill="none" stroke="' + BLUE + '" stroke-width="4" stroke-linejoin="round"/>';
    o.pts.forEach(function (p) { s += '<circle class="dt-pt" data-t="' + p[0] + '" data-s="' + p[1] + '" cx="' + X(p[0]) + '" cy="' + Y(p[1]) + '" r="5" fill="' + BLUE + '"/>'; });
    s += M.t(X(0) + 8, 24, o.sName[0], o.sName[1], { size: 18, weight: 800, fill: INK, anchor: 'start' }) +
      M.t(392, o.oy - 28, o.tName[0], o.tName[1], { size: 18, weight: 800, fill: INK, anchor: 'end' });
    return { s: s, X: X, Y: Y };
  }
  /* why: a trip (0; 0) → (2; 24) → (3; 24) → (4; 36); 72 px per hour, 44 px per 12 km */
  var figDistRest = (function () {
    var g = distTime({ ox: 58, oy: 178, px: 72, py: 44 / 12, tMax: 4, sMax: 36, tTicks: [0, 1, 2, 3, 4], sTicks: [0, 12, 24, 36],
      pts: [[0, 0], [2, 24], [3, 24], [4, 36]], sName: ['S (km)', 'S (km)'], tName: ['t (giờ)', 't (h)'] });
    return '<svg viewBox="0 0 400 220" xmlns="http://www.w3.org/2000/svg">' + M.plate(400, 220) + g.s +
      M.t(150, 152, 'Đi đều', 'Moving', { size: 18, weight: 800, fill: BLUE, anchor: 'start' }) +
      M.t(238, 116, 'Nghỉ (1 h)', 'Rest (1 h)', { size: 18, weight: 800, fill: DORANGE }) + '</svg>';
  })();
  /* apply: Minh walks (0; 0) → (15; 1200) → (25; 1200) → (35; 2000); 8 px per minute, 7 px per 100 m; the rest is "? phút" */
  var figWalkRest = (function () {
    var g = distTime({ ox: 62, oy: 178, px: 8, py: 7 / 100, tMax: 35, sMax: 2000, tTicks: [0, 15, 25, 35], sTicks: [0, 1200, 2000],
      pts: [[0, 0], [15, 1200], [25, 1200], [35, 2000]], sName: ['S (m)', 'S (m)'], tName: ['t (phút)', 't (min)'] });
    return '<svg viewBox="0 0 400 220" xmlns="http://www.w3.org/2000/svg">' + M.plate(400, 220) + g.s +
      M.t(222, 62, '? phút', '? min', { size: 19, weight: 800, fill: DORANGE }) + '</svg>';
  })();

  KL.registerLesson({
    id: 'm8-functions-graphs',
    version: 5,
    minutes: 32,
    summary: { vi: 'Vì sao mỗi giá trị của x chỉ được phép có đúng một giá trị y, và làm sao đọc điểm (2; 3) trên đồ thị.', en: 'Why each x may have just one y, and how to read the point (2; 3) off a graph.' },

    terms: [
      { vi: 'hàm số', en: 'function', note: { vi: 'y là hàm số của x nếu mỗi giá trị của x cho đúng một giá trị y', en: 'y is a function of x if each x value gives exactly one y value' } },
      { vi: 'biến số', en: 'variable', note: { vi: 'x là đại lượng thay đổi trong hàm số y = f(x)', en: 'x is the quantity that changes in y = f(x)' } },
      { vi: 'giá trị của hàm số', en: 'value of a function', note: { vi: 'với x = a thì y = f(a)', en: 'when x = a, y = f(a)' } },
      { vi: 'giá trị tương ứng', en: 'corresponding value', note: { vi: 'hai số đi cùng nhau trong một cột của bảng', en: 'the two numbers that share one column of the table' } },
      { vi: 'mặt phẳng toạ độ', en: 'coordinate plane', note: { vi: 'mặt phẳng có trục hoành Ox và trục tung Oy', en: 'the plane with the horizontal axis Ox and the vertical axis Oy' } },
      { vi: 'trục hoành', en: 'horizontal axis', note: { vi: 'trục Ox, chứa hoành độ', en: 'the axis Ox, carrying x-coordinates' } },
      { vi: 'trục tung', en: 'vertical axis', note: { vi: 'trục Oy, chứa tung độ', en: 'the axis Oy, carrying y-coordinates' } },
      { vi: 'hoành độ', en: 'x-coordinate', note: { vi: 'số đứng trước trong cặp (x₀; y₀)', en: 'the number written first in (x₀; y₀)' } },
      { vi: 'tung độ', en: 'y-coordinate', note: { vi: 'số đứng sau trong cặp (x₀; y₀)', en: 'the number written second in (x₀; y₀)' } },
      { vi: 'gốc toạ độ', en: 'origin' },
      { vi: 'góc phần tư', en: 'quadrant' },
      { vi: 'đồ thị của hàm số', en: 'graph of a function', note: { vi: 'tập hợp các điểm biểu diễn các cặp (x; y)', en: 'the set of points showing all pairs (x; y)' } }
    ],

    videos: [
      { kind: 'search', lang: 'vi', source: 'YouTube',
        title: { vi: 'Bài giảng Toán 8: khái niệm hàm số và đồ thị (Bài 27)', en: 'Vietnamese Maths 8 lessons: functions and their graphs' },
        url: 'https://www.youtube.com/results?search_query=' + encodeURIComponent('khái niệm hàm số và đồ thị của hàm số toán 8 kết nối tri thức') },
      { kind: 'search', lang: 'vi', source: 'YouTube',
        title: { vi: 'Toạ độ của một điểm trên mặt phẳng Oxy', en: 'Coordinates of a point on the plane Oxy' },
        url: 'https://www.youtube.com/results?search_query=' + encodeURIComponent('toạ độ của một điểm mặt phẳng toạ độ toán 8') },
      { kind: 'search', lang: 'en', source: 'YouTube',
        title: { vi: 'Hàm số và đồ thị (tiếng Anh, có phụ đề)', en: 'Functions and graphs (English, subtitled)' },
        url: 'https://www.youtube.com/results?search_query=' + encodeURIComponent('what is a function coordinate plane graph middle school') }
    ],

    steps: {
      /* 1 ---------------------------------------------------------------- */
      hook: {
        scenario: { vi: 'Một cửa hàng ô tô ghi lại số xe bán được trong 5 tháng rồi vẽ thành biểu đồ. Tháng 4 cửa hàng bán ít hơn hẳn các tháng kia. Bố của Bin chỉ vào điểm thấp nhất và nói: "Tháng này chỉ bán hơn một vạn chiếc."', en: 'A car shop records the cars it sold over five months and draws a chart. Month 4 is much lower than the others. Bin\'s dad points at the lowest dot: "Just over ten thousand that month."' },
        figure: { svg: figHook, alt: { vi: 'Biểu đồ đoạn thẳng: trục ngang là tháng 1 đến tháng 5, trục đứng là số ô tô từ 0 đến 25 000. Năm điểm nối liền nhau, cao 14 500, 18 000, 21 500, 11 000, 20 000.', en: 'A line chart: the horizontal axis runs from month 1 to month 5, the vertical axis from 0 to 25 000 cars. Five joined dots stand at 14 500, 18 000, 21 500, 11 000 and 20 000.' } },
        prompt: { vi: 'Theo biểu đồ, tháng 4 cửa hàng bán được bao nhiêu ô tô?', en: 'According to the chart, how many cars did the shop sell in month 4?' },
        options: [
          { text: { vi: '11 000 chiếc', en: '11 000 cars' } },
          { text: { vi: '15 000 chiếc, làm tròn tới vạch lưới gần nhất', en: '15 000 cars, rounded to the nearest gridline' } },
          { text: { vi: '25 000 chiếc, số lớn nhất trên trục đứng', en: '25 000 cars, the largest number on the vertical axis' } }
        ],
        answer: 0,
        reveal: { vi: 'Đúng là 11 000 chiếc. Điểm của tháng 4 thấp hơn vạch 15 000 một chút, nên không được đọc là 15 000; còn 25 000 chỉ là vạch cuối trục. Mỗi tháng có đúng một số xe, nên số ô tô là **hàm số** của số tháng, và biểu đồ ấy chính là **đồ thị của hàm số**. Hôm nay con học hàm số là gì và đọc điểm trên đồ thị.', en: 'It is 11 000 cars. The month 4 dot sits just below the 15 000 line, so reading 15 000 is wrong, and 25 000 is only the last axis label. Each month has exactly one number, so cars sold is a **function** of the month, and that chart is the **graph of the function**. Today you learn what a function is and how to read points off its graph.' }
      },

      /* 2 ---------------------------------------------------------------- */
      explore: {
        intro: { vi: 'Con làm việc với một điểm M trên mặt phẳng toạ độ. Kéo M (hoặc bấm vào lưới, dùng phím mũi tên) rồi đọc cặp số hiện ra: số trước là **hoành độ**, số sau là **tung độ**. Đổi hàm số ở hàng nút phía trên để xem điểm nào thuộc đồ thị, điểm nào không. Chuyển sang chế độ **Bảng** để đoán giá trị còn thiếu.', en: 'Work with one point M on the coordinate plane. Drag M (or tap the grid, or use the arrow keys) and read the pair that appears: the first number is the **x-coordinate**, the second is the **y-coordinate**. Switch function with the buttons above to see which points belong to the graph. Then open **Table** mode to guess the missing value.' },
        widget: 'm8-functions-graphs/point-lab',
        tasks: [
          { id: 'place', auto: true, text: { vi: 'Đặt M vào ba vị trí khác nhau và đọc cặp số ở mỗi vị trí.', en: 'Put M in three different places and read the pair each time.' } },
          { id: 'on', auto: true, text: { vi: 'Tìm hai điểm thuộc đồ thị đang chọn.', en: 'Find two points that lie on the chosen graph.' } },
          { id: 'same-x', auto: true, text: { vi: 'Đặt M thẳng cột với một điểm của đồ thị nhưng khác chiều cao.', en: 'Put M in the same column as a graph point but at a different height.' } },
          { id: 'predict', auto: true, text: { vi: 'Ở chế độ Bảng, đoán đúng giá trị cần tìm hai lần.', en: 'In Table mode, guess the missing value correctly twice.' } }
        ]
      },

      /* 3 ---------------------------------------------------------------- */
      why: {
        blocks: [
          { type: 'text', text: { vi: 'Hai đại lượng có thể thay đổi cùng nhau, như thời gian với quãng đường. Người ta gọi là **hàm số** khi mỗi giá trị của đại lượng trước chỉ lấy **đúng một** giá trị của đại lượng sau.', en: 'Two quantities can change together, like time and distance. We call the link a **function** when each value of the first quantity takes **exactly one** value of the second.' } },
          { type: 'chain', title: { vi: 'Hàm số là gì', en: 'What a function is' }, items: [
            { svg: figDrive, alt: { vi: 'Bảng hai dòng: t = 1, 2, 3, 4 giờ; S = 45, 90, 135, 180 km.', en: 'A two-row table: t = 1, 2, 3, 4 hours; S = 45, 90, 135, 180 km.' },
              text: { vi: 'Xe chạy đều 45 km/h. Chọn một số giờ, con tính được **đúng một** số km.', en: 'The car goes a steady 45 km/h. Pick one hour and you get **exactly one** distance.' } },
            { svg: figTempTable, alt: { vi: 'Bảng hai dòng: giờ 2, 6, 10, 14, 18, 22; nhiệt độ 16, 18, 22, 25, 20, 17 độ C.', en: 'A two-row table: hours 2, 6, 10, 14, 18, 22; temperatures 16, 18, 22, 25, 20, 17 °C.' },
              text: { vi: 'Bảng nhiệt độ cũng vậy: mỗi giờ ghi **một** số độ, không giờ nào hai số.', en: 'The temperature table works the same: each hour holds **one** number, never two.' } },
            { svg: figFuncVs, alt: { vi: 'Hai bảng A và B. Bảng B có cột x = −2 hai lần, một lần y = 3, một lần y = 5.', en: 'Two tables A and B. Table B lists x = −2 twice, once with y = 3 and once with y = 5.' },
              text: { vi: 'Bảng B có x = −2 cho hai giá trị y, nên y **không phải** hàm số của x.', en: 'In table B, x = −2 gives two values of y, so y is **not a function** of x.' } },
            { svg: figPairs, alt: { vi: 'Bảng một dòng ba cột: các cặp số (−2; 3), (0; −1), (2; 3).', en: 'A one-row table with three cells: the pairs (−2; 3), (0; −1), (2; 3).' },
              text: { vi: 'Quy tắc vàng: **mỗi x → đúng một y**. Viết gọn: y = f(x), x gọi là **biến số**.', en: 'The golden rule: **each x gives exactly one y**. Written short: y = f(x), where x is the **variable**.' } }
          ] },
          { type: 'check', question: { id: 'c-func', type: 'mcq', kind: 'concept', skills: ['concept', 'visual'],
            figure: { svg: figFuncVs, alt: { vi: 'Hai bảng A, B: bảng A mỗi x một y; bảng B có x = −2 với y = 3 và y = 5.', en: 'Tables A and B: in A each x has one y; in B x = −2 has y = 3 and y = 5.' } },
            prompt: { vi: 'Trong hai bảng A và B, bảng nào cho y là hàm số của x?', en: 'Of tables A and B, which one makes y a function of x?' },
            options: [
              { text: { vi: 'Bảng A, vì mỗi x chỉ có một y', en: 'Table A, since each x has one y' }, correct: true, feedback: { vi: 'Bảng A: x = −3 và x = −1 cùng cho y = 4 vẫn được, vì quy tắc chỉ buộc **một x** không được ra **hai y**.', en: 'Table A: x = −3 and x = −1 may both give y = 4, because the rule only forbids **one x** giving **two y** values.' } },
              { text: { vi: 'Bảng B, vì có đủ năm cột số', en: 'Table B, because it has five columns' }, feedback: { vi: 'Số cột không quan trọng. Bảng B ghi x = −2 hai lần với y = 3 và y = 5, tức một x cho hai giá trị y.', en: 'The number of columns is irrelevant. Table B lists x = −2 twice with y = 3 and y = 5: one x, two values.' },
                gate: { prompt: { vi: 'Muốn biết một bảng có cho hàm số không, con kiểm tra gì?', en: 'To test whether a table gives a function, what do you check?' }, options: [
                  { text: { vi: 'Có x nào ứng với hai y khác nhau không', en: 'Whether some x has two different y values' }, correct: true },
                  { text: { vi: 'Bảng có đủ dòng x và dòng y không', en: 'Whether it has an x row and a y row' } },
                  { text: { vi: 'Có giá trị y nào lặp lại không', en: 'Whether some y value repeats' } }
                ] } },
              { text: { vi: 'Cả hai bảng, vì đều có dòng x và dòng y', en: 'Both, since both have an x row and a y row' }, feedback: { vi: 'Có đủ hai dòng chưa đủ. Phải kiểm tra từng giá trị của x: bảng B có x = −2 ứng với hai giá trị y khác nhau.', en: 'Two rows are not enough. Check every x value: in table B, x = −2 answers with two different y values.' } }
            ],
            explain: { vi: 'Đọc bảng **theo hàng** từ trái sang phải: ghép số ở dòng x với số ngay dưới nó ở dòng y. Một x mà ra hai y thì mất chức hàm số.', en: 'Read the table **row by row**, pairing each x with the number directly under it. One x giving two y values breaks the function.' } } },
          { type: 'chain', title: { vi: 'Tính giá trị của hàm số', en: 'Computing the value of a function' }, items: [
            { svg: figSqTable, alt: { vi: 'Bảng: x = −2, −1, 0, 1, 2; y = x² − 1 = 3, 0, −1, 0, 3.', en: 'Table: x = −2, −1, 0, 1, 2; y = x² − 1 = 3, 0, −1, 0, 3.' },
              text: { vi: 'Với y = x² − 1, thay x = −2: (−2)² − 1 = 4 − 1 = **3**.', en: 'For y = x² − 1, put x = −2: (−2)² − 1 = 4 − 1 = **3**.' } },
            { svg: figPairs, alt: { vi: 'Ba cặp số lập được từ bảng: (−2; 3), (0; −1), (2; 3).', en: 'The three pairs from the table: (−2; 3), (0; −1), (2; 3).' },
              text: { vi: 'Thay x = 0 được −1, thay x = 2 được 3. Hai cặp khác nhau nhưng cùng một hàm số.', en: 'x = 0 gives −1 and x = 2 gives 3: two different pairs from one function.' } },
            { svg: figDrive, alt: { vi: 'Bảng S = 45t: t = 1, 2, 3, 4; S = 45, 90, 135, 180.', en: 'Table S = 45t: t = 1, 2, 3, 4; S = 45, 90, 135, 180.' },
              text: { vi: 'SGK viết gọn: f(t) = 45t, nên f(3) = 135. Đọc là "ef của ba bằng một trăm ba mươi lăm".', en: 'The book writes f(t) = 45t, so f(3) = 135, read as "ef of three is one hundred thirty-five".' } }
          ] },
          { type: 'check', question: { id: 'c-value', type: 'mcq', kind: 'compute', skills: ['compute'],
            prompt: { vi: 'Cho hàm số y = x² − 1. Giá trị f(−3) bằng bao nhiêu?', en: 'For the function y = x² − 1, what is f(−3)?' },
            hint: { vi: 'Viết (−3)² thành (−3) · (−3) rồi mới trừ 1.', en: 'Rewrite (−3)² as (−3) · (−3), then subtract 1.' },
            options: [
              { text: { vi: '8', en: '8' }, correct: true, feedback: { vi: '(−3)² − 1 = 9 − 1 = 8. Bình phương một số âm cho số dương.', en: '(−3)² − 1 = 9 − 1 = 8. Squaring a negative gives a positive.' } },
              { text: { vi: '−10', en: '−10' }, feedback: { vi: 'Con tính −3² − 1 = −9 − 1 = −10, quên rằng bình phương gồm cả dấu. Phải là (−3)² = 9.', en: 'You did −3² − 1 = −9 − 1 = −10 and left the sign out of the square. It is (−3)² = 9.' },
                gate: { prompt: { vi: 'Thử với số khác: (−5)² − 1 bằng bao nhiêu?', en: 'Try another number: what is (−5)² − 1?' }, options: [
                  { text: { vi: '24', en: '24' }, correct: true },
                  { text: { vi: '−26', en: '−26' } },
                  { text: { vi: '−24', en: '−24' } }
                ] } },
              { text: { vi: '−8', en: '−8' }, feedback: { vi: 'Con lấy −(3² − 1). Nhưng bình phương tính trước: (−3)² = 9 rồi mới trừ 1, được 8.', en: 'You took −(3² − 1). Square first: (−3)² = 9, then subtract 1 to get 8.' } },
              { text: { vi: '2', en: '2' }, feedback: { vi: 'Con lấy −3 + 1? Ở đây x bị bình phương chứ không cộng: (−3)² − 1 = 8.', en: 'You did −3 + 1? Here x is squared, not increased: (−3)² − 1 = 8.' } }
            ],
            variants: [
              { prompt: { vi: 'Xe chạy đều 45 km/h, S = 45t. S(6) bằng bao nhiêu?', en: 'A car goes a steady 45 km/h, S = 45t. What is S(6)?' }, explain: { vi: 'S(6) = 45 · 6 = 270 km.', en: 'S(6) = 45 · 6 = 270 km.' }, options: [
                { text: { vi: '270', en: '270' }, correct: true, feedback: { vi: '45 · 6 = 270 km.', en: '45 · 6 = 270 km.' } },
                { text: { vi: '51', en: '51' }, feedback: { vi: 'Con cộng 45 + 6. Công thức là nhân: S = 45t.', en: 'You added 45 + 6. The rule multiplies: S = 45t.' } },
                { text: { vi: '7,5', en: '7.5' }, feedback: { vi: 'Con lấy 45 : 6, tức chia ngược. Muốn tìm S thì nhân t với 45.', en: 'You did 45 : 6, dividing the wrong way. To get S, multiply t by 45.' } }
              ] },
              { prompt: { vi: 'Cho y = 8/x. Giá trị của y khi x = −4 là bao nhiêu?', en: 'For y = 8/x, what is y when x = −4?' }, explain: { vi: '8 : (−4) = −2.', en: '8 : (−4) = −2.' }, options: [
                { text: { vi: '−2', en: '−2' }, correct: true, feedback: { vi: '8 : (−4) = −2, thương mang dấu âm.', en: '8 : (−4) = −2, the quotient is negative.' } },
                { text: { vi: '2', en: '2' }, feedback: { vi: 'Con bỏ dấu trừ của −4. Dương chia âm cho thương âm.', en: 'You dropped the minus on −4. Positive divided by negative is negative.' } },
                { text: { vi: '−32', en: '−32' }, feedback: { vi: 'Con nhân 8 · (−4). Công thức là y = 8/x, tức 8 chia cho x.', en: 'You multiplied 8 · (−4). The rule is y = 8/x, a division.' } }
              ] }
            ],
            explain: { vi: 'f(a) nghĩa là "giá trị y khi x = a": thay a vào công thức rồi tính, giữ nguyên dấu trong bình phương.', en: 'f(a) means "the value of y when x = a": substitute a and compute, keeping the sign inside the square.' } } },
          { type: 'chain', title: { vi: 'Đọc bảng, đọc biểu đồ', en: 'Reading a table, reading a chart' }, items: [
            { svg: figTempTable, alt: { vi: 'Bảng nhiệt độ: dòng trên là giờ 2, 6, 10, 14, 18, 22; dòng dưới là 16, 18, 22, 25, 20, 17.', en: 'Temperature table: top row hours 2, 6, 10, 14, 18, 22; bottom row 16, 18, 22, 25, 20, 17.' },
              text: { vi: 'Cột giờ 14 có số 25 ở dòng dưới. Đọc **theo cột**: 14 giờ thì 25 °C.', en: 'The column for 14:00 shows 25 underneath. Read **down the column**: 14:00 means 25 °C.' } },
            { svg: figTempChart, alt: { vi: 'Biểu đồ đoạn thẳng nhiệt độ: sáu điểm nối liền, cao nhất ở 14 giờ với 25 °C.', en: 'Line chart of temperature: six joined dots, highest at 14:00 with 25 °C.' },
              text: { vi: 'Vẽ lại bảng bằng các điểm rồi nối lại. Đọc lên trục đứng thì ra nhiệt độ.', en: 'Turn the table into dots and join them: read across to the vertical axis.' } },
            { svg: figReadChart, alt: { vi: 'Biểu đồ số ô tô, điểm của tháng 3 bị khoanh tròn đỏ, cao 21 500 chiếc.', en: 'Car-sales chart with the month 3 dot circled in red, standing at 21 500 cars.' },
              text: { vi: 'Điểm khoanh cao nhất: tháng 3 bán 21 500 chiếc, nhiều nhất trong năm tháng.', en: 'The circled dot is the highest: month 3 sold 21 500 cars, the most of the five.' } }
          ] },
          { type: 'check', question: { id: 'c-table', type: 'mcq', kind: 'predict', skills: ['visual', 'reason'],
            figure: { svg: figTempChart, alt: { vi: 'Biểu đồ nhiệt độ sáu điểm, lúc 18 giờ cao 20 °C.', en: 'Temperature chart with six dots; at 18:00 the value is 20 °C.' } },
            prompt: { vi: 'Nhìn biểu đồ, lúc 18 giờ nhiệt độ là bao nhiêu?', en: 'From the chart, what is the temperature at 18:00?' },
            options: [
              { text: { vi: '20 °C', en: '20 °C' }, correct: true, feedback: { vi: 'Từ điểm của 18 giờ nhìn sang trục đứng, gặp số 20.', en: 'Look across from the 18:00 dot to the vertical axis and read 20.' } },
              { text: { vi: '22 °C, số ngay sau 18 trên trục giờ', en: '22 °C, the label right after 18 on the time axis' }, feedback: { vi: '22 là mốc giờ kế tiếp trên trục ngang, không phải số độ. Nhiệt độ nằm ở trục đứng.', en: '22 is the next hour mark on the horizontal axis, not a temperature. Temperatures sit on the vertical axis.' },
                gate: { prompt: { vi: 'Trên biểu đồ, đọc nhiệt độ lúc 18 giờ thế nào?', en: 'On the chart, how do you read the temperature at 18:00?' }, options: [
                  { text: { vi: 'Tìm điểm ngay trên mốc 18 giờ, nhìn ngang sang trục đứng', en: 'Find the dot right above 18:00, then look across to the vertical axis' }, correct: true },
                  { text: { vi: 'Đọc nhãn ngay cạnh mốc 18 giờ trên trục ngang', en: 'Read the label next to 18:00 on the horizontal axis' } },
                  { text: { vi: 'Lấy điểm cao nhất trên biểu đồ', en: 'Take the highest dot on the chart' } }
                ] } },
              { text: { vi: '18 °C', en: '18 °C' }, feedback: { vi: '18 là số giờ, không phải số độ. Con chép nhầm dòng giờ xuống dòng nhiệt độ.', en: '18 is the hour, not the temperature. You copied the hour row instead of the value row.' } },
              { text: { vi: '25 °C, vì đó là giá trị lớn nhất', en: '25 °C, the largest value' }, feedback: { vi: '25 °C là của 14 giờ. Giá trị lớn nhất không phải giá trị của mọi cột.', en: '25 °C belongs to 14:00. The maximum is not the value of every column.' } }
            ],
            variants: [
              { prompt: { vi: 'Bảng nhiệt độ: lúc 6 giờ thì T bằng bao nhiêu?', en: 'In the temperature table, what is T at 6:00?' }, explain: { vi: 'Cột có 6 ở dòng giờ mang số 18 ở dòng nhiệt độ.', en: 'The column with 6 in the hour row carries 18 in the temperature row.' }, options: [
                { text: { vi: '18 °C', en: '18 °C' }, correct: true, feedback: { vi: 'Đọc thẳng xuống: 6 giờ → 18 °C.', en: 'Straight down: 6:00 → 18 °C.' } },
                { text: { vi: '6 °C', en: '6 °C' }, feedback: { vi: '6 là giờ. Dòng dưới mới là nhiệt độ.', en: '6 is the hour. The lower row is the temperature.' } },
                { text: { vi: '16 °C', en: '16 °C' }, feedback: { vi: '16 °C là của 2 giờ, cột bên trái cột 6 giờ.', en: '16 °C belongs to 2:00, the column to the left of 6:00.' } }
              ] }
            ],
            explain: { vi: 'Trên biểu đồ hay trong bảng, một giá trị của x chỉ có **một** điểm: đi thẳng từ điểm đó tới trục đứng.', en: 'On a chart or in a table, one x value has **one** point: go straight from that point to the vertical axis.' } } },
          /* Added 12/12/2026 (idea only from Illustrative Mathematics 6–8, v3, grade 8 unit 5 "Functions and Volume", CC BY 4.0; words and pictures our own) */
          { type: 'figure', id: 'm8-fg-chain-dist-time', svg: figDistRest,
            alt: { vi: 'Đồ thị quãng đường theo thời gian đi từ (0; 0) đến (2; 24), nằm ngang từ (2; 24) đến (3; 24) chỉ lúc dừng nghỉ 1 giờ, rồi lên (4; 36).', en: 'Distance-time graph rising from (0, 0) to (2, 24), staying flat from (2, 24) to (3, 24) for a 1-hour rest, then rising to (4, 36).' },
            caption: { vi: 'Trên đồ thị quãng đường – thời gian, đoạn đi lên là đang đi, còn đoạn nằm ngang là đang đứng yên nghỉ.', en: 'On a distance-time graph, a rising segment means moving, while a horizontal segment means resting in place.' } },
          { type: 'chain', title: { vi: 'Mặt phẳng toạ độ', en: 'The coordinate plane' }, items: [
            { svg: figPoint, alt: { vi: 'Mặt phẳng Oxy có lưới ô vuông. Điểm M ở ô ngang 2, ô dọc 3; hai nét đứt kẻ M về hai trục.', en: 'The plane Oxy with a square grid. M stands at 2 across and 3 up; two dashed lines run from M to the axes.' },
              text: { vi: 'Từ gốc O: đi **ngang 2 ô** rồi **dọc 3 ô**. Ta được điểm M(2; 3).', en: 'From O: go **2 squares across** then **3 squares up**. That is the point M(2; 3).' } },
            { svg: figAxes, alt: { vi: 'Điểm A(0; −2) nằm trên trục Oy, điểm B(−3; 0) nằm trên trục Ox.', en: 'Point A(0; −2) lies on the axis Oy, point B(−3; 0) lies on the axis Ox.' },
              text: { vi: 'Hoành độ bằng 0 thì điểm nằm trên trục Oy; tung độ bằng 0 thì nằm trên Ox.', en: 'A point with x = 0 lies on the axis Oy; a point with y = 0 lies on Ox.' } },
            { svg: figQuadrants, alt: { vi: 'Hai trục chia mặt phẳng thành bốn góc phần tư I, II, III, IV với bốn điểm M, N, P, Q.', en: 'The two axes split the plane into four quadrants I, II, III, IV holding points M, N, P, Q.' },
              text: { vi: 'Hai trục chia mặt phẳng thành **bốn góc phần tư**. Mỗi điểm cho đúng một cặp số.', en: 'The two axes split the plane into **four quadrants**. Each point has just one pair.' } }
          ] },
          { type: 'check', question: { id: 'c-coords', type: 'mcq', kind: 'explain', skills: ['visual', 'concept'],
            figure: { svg: figQuadrants, alt: { vi: 'Mặt phẳng Oxy với N ở góc phần tư II, tung độ dương, hoành độ âm.', en: 'The plane Oxy with N in quadrant II: positive y, negative x.' } },
            prompt: { vi: 'Điểm N nằm ở góc phần tư nào của mặt phẳng toạ độ?', en: 'Which quadrant does the point N lie in?' },
            options: [
              { text: { vi: 'Góc phần tư thứ II', en: 'Quadrant II' }, correct: true, feedback: { vi: 'N(−3; 2): hoành độ âm, tung độ dương, nên N ở phía trên bên trái, tức góc phần tư II.', en: 'N is (−3; 2): x negative, y positive, so N is upper-left, in quadrant II.' } },
              { text: { vi: 'Góc phần tư thứ I, vì tung độ của N bằng 2', en: 'Quadrant I, since N has y-coordinate 2' }, feedback: { vi: 'Còn phải nhìn hoành độ nữa. N có hoành độ −3, nên N nằm bên trái trục Oy.', en: 'You also need the x-coordinate. N has x = −3, so it stands left of the axis Oy.' },
                gate: { prompt: { vi: 'Một điểm ở góc phần tư I phải có dấu toạ độ thế nào?', en: 'What signs must a point in quadrant I have?' }, options: [
                  { text: { vi: 'Hoành độ và tung độ đều dương', en: 'x and y both positive' }, correct: true },
                  { text: { vi: 'Chỉ cần tung độ dương', en: 'Only y has to be positive' } },
                  { text: { vi: 'Hoành độ âm, tung độ dương', en: 'x negative, y positive' } }
                ] } },
              { text: { vi: 'Góc phần tư thứ III, vì hoành độ của N âm', en: 'Quadrant III, since N has a negative x-coordinate' }, feedback: { vi: 'Góc phần tư III cần cả hai số đều âm. Tung độ của N là 2, tức N vẫn ở phía trên Ox.', en: 'Quadrant III needs both numbers negative. N has y = 2, so it is still above Ox.' } },
              { text: { vi: 'Không xác định được vì thiếu trục', en: 'Cannot tell, the axes are missing' }, feedback: { vi: 'Hình có đủ trục hoành Ox, trục tung Oy và lưới ô vuông nên xác định được ngay.', en: 'The picture has Ox, Oy and the square grid, so the quadrant is fixed.' } }
            ],
            explain: { vi: 'Đọc cặp số theo thứ tự **hoành độ trước, tung độ sau**: N(−3; 2). Dấu của hai số cho biết điểm ở góc nào.', en: 'Read the pair in order, **x-coordinate first**: N(−3; 2). The two signs tell which corner the point sits in.' } } },
          { type: 'chain', title: { vi: 'Đồ thị của hàm số', en: 'The graph of a function' }, items: [
            { svg: figSqTable, alt: { vi: 'Bảng giá trị của y = x² − 1 với năm cột.', en: 'The table of values of y = x² − 1 with five columns.' },
              text: { vi: 'Bắt đầu từ bảng giá trị: mỗi cột là một cặp (x; y) của hàm số y = x² − 1.', en: 'Start from the table of values: each column is one pair (x; y) of y = x² − 1.' } },
            { svg: figGraph, alt: { vi: 'Năm điểm màu xanh ngọc vẽ trên mặt phẳng Oxy, đối xứng qua trục Oy.', en: 'Five teal points plotted on the plane Oxy, symmetric about Oy.' },
              text: { vi: 'Đặt từng cặp lên mặt phẳng ta được các điểm. **Tập hợp tất cả các điểm đó là đồ thị.**', en: 'Plot every pair and you get points. **The set of all those points is the graph.**' } },
            { svg: figOnOff, alt: { vi: 'Điểm A(2; 3) trùng một điểm của đồ thị, điểm B(2; 2) nằm ngay dưới và không thuộc đồ thị.', en: 'A(2; 3) coincides with a graph point; B(2; 2) sits just below it and is not on the graph.' },
              text: { vi: 'A(2; 3) thuộc đồ thị vì 2² − 1 = 3. B(2; 2) không thuộc, dù cùng hoành độ 2.', en: 'A(2; 3) is on the graph since 2² − 1 = 3. B(2; 2) is not, though it shares x = 2.' } },
            { svg: figHook, alt: { vi: 'Biểu đồ đoạn thẳng năm điểm số ô tô, cũng là đồ thị của một hàm số.', en: 'The five-dot line chart of cars sold, which is also the graph of a function.' },
              text: { vi: 'Biểu đồ đoạn thẳng cũng là một đồ thị. Đồ thị có thể là điểm rời, đường cong, đâu cần thẳng.', en: 'A line chart is a graph too. A graph may be separate dots or a curve, not a line.' } }
          ] },
          { type: 'callout', kind: 'myth', text: { vi: '**"Đồ thị của hàm số là một đường thẳng."** Sai. Đồ thị y = x² − 1 ở bài này là các điểm nằm trên một đường cong. Hàm số bậc nhất cho đường thẳng, nhưng đó là chuyện của Bài 28.', en: '"The graph of a function is a straight line." Wrong. The graph of y = x² − 1 in this lesson is a set of points on a curve. Linear functions give straight lines, but that is Lesson 28.' } },
          { type: 'callout', kind: 'model', text: { vi: 'Biểu đồ ô tô chỉ là hàm số khi **mỗi tháng có đúng một** số liệu. Nếu cửa hàng ghi tháng 3 hai lần với hai số khác nhau thì biểu đồ vỡ, phải ghi thêm điều kiện.', en: 'The car chart is a function only if **each month carries one** number. If the shop wrote month 3 twice with two values, the chart breaks and needs an extra condition.' } }
        ]
      },

      /* 4 ---------------------------------------------------------------- */
      summary: {
        figure: { svg: figMap,
          alt: { vi: 'Mặt phẳng Oxy với năm điểm xanh ngọc của đồ thị y = x² − 1 và điểm C(4; 2) màu xanh dương nằm ngoài đồ thị.', en: 'The plane Oxy with the five teal points of the graph of y = x² − 1 and the blue point C(4; 2), which is not on it.' },
          caption: { vi: 'Bảng giá trị biến thành các điểm, các điểm thành đồ thị.', en: 'A table of values becomes points, and the points become the graph.' } },
        keyPoints: [
          { svg: figDrive, alt: { vi: 'Bảng S = 45t với bốn cột.', en: 'The table S = 45t with four columns.' },
            text: { vi: 'Hàm số: mỗi x cho đúng một giá trị y.', en: 'A function: each x gives exactly one y.' } },
          { svg: figFuncVs, alt: { vi: 'Bảng A và B, bảng B có x = −2 hai giá trị y.', en: 'Tables A and B; in B, x = −2 has two y values.' },
            text: { vi: 'Một x hai y thì không phải hàm số.', en: 'One x with two y values is not a function.' } },
          { svg: figPairs, alt: { vi: 'Ba cặp số (−2; 3), (0; −1), (2; 3).', en: 'Three pairs: (−2; 3), (0; −1), (2; 3).' },
            text: { vi: 'f(a) là giá trị y khi x = a.', en: 'f(a) is the value y when x = a.' } },
          { svg: figPoint, alt: { vi: 'Điểm M(2; 3) với hai nét đứt tới trục.', en: 'The point M(2; 3) with two dashed guides to the axes.' },
            text: { vi: 'Toạ độ viết (hoành độ; tung độ).', en: 'Coordinates read (x first, then y).' } },
          { svg: figGraph, alt: { vi: 'Năm điểm của đồ thị y = x² − 1 trên mặt phẳng Oxy.', en: 'The five points of the graph of y = x² − 1 on the plane.' },
            text: { vi: 'Đồ thị: tập hợp các điểm biểu diễn (x; y).', en: 'The graph: the set of points showing (x; y).' } }
        ],
        links: [
          { lesson: 'm8-linear-eq', note: { vi: 'Bài trước con giải phương trình bậc nhất một ẩn. Ở bài này, tìm giá trị của hàm số hay tìm x để y = a đều quy về giải một phương trình: 45t = 135 cho t = 3.', en: 'Last lesson you solved linear equations in one unknown. Here, finding a function value or the x that makes y = a is still solving an equation: 45t = 135 gives t = 3.' } },
          { lesson: 'm7-proportional', note: { vi: 'Đại lượng tỉ lệ thuận cho công thức y = ax, ví dụ S = 45t. Đó chỉ là một họ nhỏ trong khái niệm hàm số hôm nay.', en: 'Directly proportional quantities give y = ax, for instance S = 45t. That is only one small family inside today\'s idea of a function.' } },
          { lesson: 'm8-linear-function', note: { vi: 'Bài sau con học riêng hàm số bậc nhất và chứng minh đồ thị của nó là một đường thẳng.', en: 'Next lesson studies the linear function and proves its graph is a straight line.' } }
        ]
      },

      /* 5 ---------------------------------------------------------------- */
      practice: {
        questions: [
          { id: 'p-func-table', type: 'mcq', kind: 'explain', skills: ['concept'],
            figure: { svg: figFuncVs, alt: { vi: 'Hai bảng A, B cạnh nhau, bảng B có x = −2 hai lần.', en: 'Tables A and B, with x = −2 twice in table B.' } },
            prompt: { vi: 'Một bạn nói: "Bảng A không phải hàm số vì hai cột đầu của A có cùng y = 4." Bạn ấy đúng hay sai?', en: 'A classmate says: "Table A is not a function because its first two columns share y = 4." Right or wrong?' },
            options: [
              { text: { vi: 'Sai, hai x khác nhau cùng ra y = 4 vẫn được', en: 'Wrong: two different x giving y = 4 is fine' }, correct: true, feedback: { vi: 'x = −3 và x = −1 cùng cho y = 4, mỗi x vẫn chỉ một y, nên bảng A là hàm số. Bảng B mới hỏng: x = −2 ứng với cả y = 3 lẫn y = 5.', en: 'x = −3 and x = −1 both give y = 4, but each x still has one y, so table A is a function. Table B is the broken one: x = −2 gives both y = 3 and y = 5.' } },
              { text: { vi: 'Đúng, vì hai cột đầu trùng số ở dòng y', en: 'Right, because the first two columns match in the y row' }, feedback: { vi: 'Trùng giá trị y không bị cấm. Điều bị cấm là một x cho hai y khác nhau.', en: 'Repeated y values are not forbidden. What is forbidden is one x giving two different y values.' },
                gate: { prompt: { vi: 'Bảng nào dưới đây cho y là hàm số của x?', en: 'Which table below makes y a function of x?' }, options: [
                  { text: { vi: 'x: 1, 2, 3 và y: 5, 5, 5', en: 'x: 1, 2, 3 and y: 5, 5, 5' }, correct: true },
                  { text: { vi: 'x: 1, 1, 2 và y: 5, 6, 7', en: 'x: 1, 1, 2 and y: 5, 6, 7' } },
                  { text: { vi: 'x: 2, 2, 3 và y: 4, 0, 4', en: 'x: 2, 2, 3 and y: 4, 0, 4' } }
                ] } },
              { text: { vi: 'Sai, vì bảng A có x = −2 hai lần', en: 'Wrong, because table A has x = −2 twice' }, feedback: { vi: 'Bảng A không có x = −2. Giá trị x lặp lại là ở bảng B; bảng A mỗi x chỉ một y.', en: 'Table A has no x = −2. The repeated x is in table B; in table A each x has one y.' } }
            ],
            explain: { vi: 'Khi xét hàm số, nhìn **dòng x** trước: có giá trị x nào xuất hiện hai lần với hai y khác nhau không.', en: 'To test a function, look at the **x row** first: does any x appear twice with two different y values?' } },

          { id: 'p-value', type: 'numeric', kind: 'compute', skills: ['compute'],
            prompt: { vi: 'Cho hàm số y = x² − 1. Tính giá trị của y khi x = −4.', en: 'For the function y = x² − 1, compute y when x = −4.' },
            hint: { vi: 'Bình phương là nhân số đó với chính nó, nhớ mang cả dấu trừ.', en: 'Squaring means multiplying the number by itself, minus sign included.' },
            answer: 15, tolerance: 0, unit: { vi: 'đơn vị', en: 'units' },
            commonErrors: [
              { value: 17, feedback: { vi: 'Con tính 16 + 1. Công thức trừ 1: (−4)² − 1 = 16 − 1.', en: 'You did 16 + 1. The rule subtracts 1: (−4)² − 1 = 16 − 1.' } },
              { value: -17, feedback: { vi: 'Con lấy −16 − 1. Bình phương của −4 là 16, không phải −16.', en: 'You took −16 − 1. The square of −4 is 16, not −16.' } },
              { value: -8, feedback: { vi: 'Con lấy −4 · 2 − 1? Ở đây x nhân chính nó: (−4) · (−4) = 16.', en: 'Did you do −4 · 2 − 1? Here x multiplies itself: (−4) · (−4) = 16.' } }
            ],
            wrongFeedback: { vi: 'Thay x = −4 vào y = x² − 1 rồi tính theo thứ tự: bình phương trước, trừ sau.', en: 'Substitute x = −4 into y = x² − 1 and follow the order: square first, then subtract.' },
            explain: { vi: '(−4)² = 16 nên y = 16 − 1 = 15. Vậy f(−4) = 15.', en: '(−4)² = 16, so y = 16 − 1 = 15, i.e. f(−4) = 15.' } },

          { id: 'p-read', type: 'mcq', kind: 'find-error', skills: ['visual', 'reason'],
            figure: { svg: figReadChart, alt: { vi: 'Biểu đồ ô tô, điểm tháng 3 khoanh đỏ cao 21 500 chiếc; vạch lưới gần điểm là 20 000.', en: 'Car-sales chart, the month 3 dot circled in red at 21 500 cars; the gridline near it is 20 000.' } },
            prompt: { vi: 'Mai đọc điểm khoanh tròn: "Tháng 3 bán được 20 000 chiếc". Bạn ấy sai vì đâu?', en: 'Mai reads the circled dot: "Month 3 sold 20 000 cars." Why is she wrong?' },
            hint: { vi: 'Xem điểm khoanh nằm đúng trên vạch hay cao hơn vạch gần nhất.', en: 'Check whether the circled dot sits on a gridline or above the nearest one.' },
            options: [
              { text: { vi: 'Điểm cao hơn vạch 20 000, số đúng là 21 500', en: 'The dot is above the 20 000 line; the right number is 21 500' }, correct: true, feedback: { vi: 'Điểm của tháng 3 nằm trên vạch 20 000 một chút. Số ghi trên điểm là 21 500.', en: 'The month 3 dot sits a little above the 20 000 line. The number written at the dot is 21 500.' } },
              { text: { vi: 'Không sai, điểm đó đúng bằng vạch 20 000', en: 'Not wrong, the dot is exactly on the 20 000 line' }, feedback: { vi: 'So sánh mà xem: điểm của tháng 3 cao hơn vạch 20 000, còn điểm của tháng 5 mới nằm đúng trên vạch ấy.', en: 'Compare: the month 3 dot is above the 20 000 line, while the month 5 dot sits exactly on it.' } },
              { text: { vi: 'Sai vì phải đọc vạch dưới điểm, được 15 000', en: 'Wrong because you read the line below the dot, giving 15 000' }, feedback: { vi: 'Không đọc vạch gần nhất theo kiểu làm tròn xuống. Đọc đúng số của điểm, ở đây là 21 500.', en: 'Do not round down to the nearest gridline. Read the dot\'s own number, here 21 500.' } }
            ],
            explain: { vi: 'Mỗi điểm mang một số liệu riêng. Muốn đọc đúng, nhìn ngang từ điểm ra trục đứng rồi so với vạch gần nhất.', en: 'Each dot carries its own number. Read across to the vertical axis, then compare with the nearest gridline.' } },

          { id: 'p-coords', type: 'mcq', kind: 'explain', skills: ['visual', 'compute'],
            figure: { svg: figAxes, alt: { vi: 'Mặt phẳng Oxy: A(0; −2) trên trục Oy, B(−3; 0) trên trục Ox.', en: 'The plane Oxy: A(0; −2) on Oy, B(−3; 0) on Ox.' } },
            prompt: { vi: 'Một điểm có hoành độ 4 và tung độ −2. Viết cặp số của điểm đó.', en: 'A point has x-coordinate 4 and y-coordinate −2. Write its pair of numbers.' },
            options: [
              { text: { vi: '(4; −2)', en: '(4; −2)' }, correct: true, feedback: { vi: 'Hoành độ viết trước, tung độ viết sau, nên điểm là (4; −2) và nằm ở góc phần tư IV.', en: 'The x-coordinate comes first, so the point is (4; −2), in quadrant IV.' } },
              { text: { vi: '(−2; 4)', en: '(−2; 4)' }, feedback: { vi: 'Con đảo chỗ hai số. Cặp toạ độ luôn viết (hoành độ; tung độ), tức (4; −2).', en: 'You swapped the two numbers. A pair is always (x-coordinate; y-coordinate), so (4; −2).' },
                gate: { prompt: { vi: '(−2; 4) và (4; −2) có phải cùng một điểm không?', en: 'Are (−2; 4) and (4; −2) the same point?' }, options: [
                  { text: { vi: 'Không: (−2; 4) ở góc II, (4; −2) ở góc IV', en: 'No: (−2; 4) is in quadrant II, (4; −2) in quadrant IV' }, correct: true },
                  { text: { vi: 'Có, vì cùng dùng hai số −2 và 4', en: 'Yes, they use the same two numbers −2 and 4' } },
                  { text: { vi: 'Không, nhưng cả hai đều ở góc IV', en: 'No, but both are in quadrant IV' } }
                ] } },
              { text: { vi: '(4; 2)', en: '(4; 2)' }, feedback: { vi: 'Đúng hoành độ nhưng đánh mất dấu trừ. Tung độ −2 nghĩa là điểm nằm dưới trục hoành.', en: 'Right x, but the minus sign is lost. A y-coordinate of −2 puts the point below the horizontal axis.' } }
            ],
            explain: { vi: 'Cặp số có thứ tự: (hoành độ; tung độ). Đổi chỗ là đổi hẳn vị trí điểm trên mặt phẳng.', en: 'The pair is ordered: (x-coordinate; y-coordinate). Swap them and the point moves somewhere else.' } },

          { id: 'p-ongraph', type: 'mcq', kind: 'what-if', skills: ['reason', 'compute'],
            figure: { svg: figOnOff, alt: { vi: 'Đồ thị y = x² − 1 gồm năm điểm; A(2; 3) thuộc đồ thị, B(2; 2) không thuộc.', en: 'The graph of y = x² − 1 has five points; A(2; 3) is on it, B(2; 2) is not.' } },
            prompt: { vi: 'Điểm A(2; 3) thuộc đồ thị y = x² − 1. Nếu giữ nguyên hoành độ và hạ tung độ xuống 2, điểm mới có còn thuộc đồ thị không?', en: 'A(2; 3) lies on the graph of y = x² − 1. Keep the x-coordinate and drop the y-coordinate to 2: is the new point still on the graph?' },
            hint: { vi: 'Giữ nguyên cột x = 2, chỉ đổi chiều cao, rồi thử lại quy tắc.', en: 'Keep the column x = 2, change only the height, then retest the rule.' },
            options: [
              { text: { vi: 'Không, vì x = 2 chỉ cho y = 3', en: 'No, since x = 2 gives y = 3 only' }, correct: true, feedback: { vi: '2² − 1 = 3. Điểm (2; 2) có cùng hoành độ nhưng tung độ sai, nên không thuộc đồ thị.', en: '2² − 1 = 3. The point (2; 2) shares the x-coordinate but has the wrong y, so it is not on the graph.' } },
              { text: { vi: 'Có, vì điểm mới vẫn ở giữa hai điểm của đồ thị', en: 'Yes, the new point is still between two graph points' }, feedback: { vi: 'Nằm gần đồ thị không phải là thuộc đồ thị. Chỉ những cặp đúng nghiệm mới thuộc đồ thị.', en: 'Being close to a graph is not being on it. Only pairs that truly solve the rule belong to the graph.' } },
              { text: { vi: 'Có, vì đồ thị là một đường liền nên mọi điểm dọc cột x = 2 đều thuộc', en: 'Yes, a graph is a solid line, so every point in the column x = 2 belongs' }, feedback: { vi: 'Đồ thị ở đây là tập hợp các điểm rời. Cột x = 2 chỉ có một điểm của đồ thị là (2; 3).', en: 'This graph is a set of separate points. In the column x = 2 only (2; 3) belongs to it.' } }
            ],
            variants: [
              { prompt: { vi: 'Điểm nào sau đây thuộc đồ thị y = 8/x?', en: 'Which of these points lies on the graph of y = 8/x?' }, explain: { vi: 'Cần x · y = 8. Chỉ cặp (−4; −2) thoả: (−4) · (−2) = 8.', en: 'We need x · y = 8. Only (−4; −2) works: (−4) · (−2) = 8.' }, options: [
                { text: { vi: '(−4; −2)', en: '(−4; −2)' }, correct: true, feedback: { vi: '8 : (−4) = −2, đúng bằng tung độ.', en: '8 : (−4) = −2, exactly the y-coordinate.' } },
                { text: { vi: '(−4; 2)', en: '(−4; 2)' }, feedback: { vi: '8 : (−4) = −2 chứ không phải 2. Dấu của thương phải âm.', en: '8 : (−4) = −2, not 2. The quotient must be negative.' } },
                { text: { vi: '(2; 8)', en: '(2; 8)' }, feedback: { vi: 'Với x = 2 thì y = 4, nên (2; 8) không thuộc đồ thị. Kiểm tra bằng tích: 2 · 8 = 16 ≠ 8.', en: 'When x = 2, y = 4, so (2; 8) misses the graph. Check the product: 2 · 8 = 16 ≠ 8.' } }
              ] }
            ],
            explain: { vi: 'Muốn biết một điểm có thuộc đồ thị hay không, thay hoành độ vào quy tắc rồi so tung độ nhận được.', en: 'To test a point, substitute its x-coordinate into the rule and compare the result with its y-coordinate.' } },

          { id: 'p-connect', type: 'mcq', kind: 'connect', skills: ['reason', 'apply'],
            prompt: { vi: 'Bài phương trình bậc nhất: giải 45t = 135 được t = 3. Với hàm số S = 45t, điều đó cho con biết gì?', en: 'From the linear-equation lesson: solving 45t = 135 gives t = 3. For the function S = 45t, what does that tell you?' },
            figure: {
              svg: "<svg viewBox=\"0 0 400 396\" role=\"img\" aria-label=\"Sơ đồ nối nghiệm phương trình 45t = 135 với điểm trên đồ thị hàm số S = 45t\"><rect x=\"14\" y=\"14\" width=\"372\" height=\"164\" rx=\"12\" fill=\"#EFF6FF\" stroke=\"#2563EB\" stroke-width=\"2\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"200\" text-anchor=\"middle\" fill=\"#1D4ED8\" font-weight=\"700\" y=\"48\" font-size=\"22\">Bài trước: Phương trình</text><text class=\"en\" x=\"200\" text-anchor=\"middle\" fill=\"#1D4ED8\" font-weight=\"700\" y=\"71\" font-size=\"18\">Earlier: Linear equation</text></g><text x=\"200\" text-anchor=\"middle\" fill=\"#1E3A8A\" font-weight=\"700\" y=\"105\" font-size=\"24\">45t = 135  ⇒  t = 3</text><g class=\"bi-svg\"><text class=\"vi\" x=\"200\" text-anchor=\"middle\" fill=\"#334155\" y=\"137\" font-size=\"22\">Tìm ẩn t khi biết S = 135</text><text class=\"en\" x=\"200\" text-anchor=\"middle\" fill=\"#334155\" y=\"160\" font-size=\"18\">Find t when S = 135</text></g><path d=\"M200,184 L200,212 M193,203 L200,212 L207,203\" fill=\"none\" stroke=\"#64748B\" stroke-width=\"3.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><rect x=\"14\" y=\"218\" width=\"372\" height=\"164\" rx=\"12\" fill=\"#ECFDF5\" stroke=\"#059669\" stroke-width=\"2\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"200\" text-anchor=\"middle\" fill=\"#047857\" font-weight=\"700\" y=\"252\" font-size=\"22\">Đồ thị hàm số S = 45t</text><text class=\"en\" x=\"200\" text-anchor=\"middle\" fill=\"#047857\" font-weight=\"700\" y=\"275\" font-size=\"18\">Graph of S = 45t</text></g><text x=\"200\" text-anchor=\"middle\" fill=\"#065F46\" font-weight=\"700\" y=\"309\" font-size=\"24\">(t ; S) = ( ? ; ? )</text><g class=\"bi-svg\"><text class=\"vi\" x=\"200\" text-anchor=\"middle\" fill=\"#047857\" y=\"341\" font-size=\"22\">Biến t trước, giá trị S sau</text><text class=\"en\" x=\"200\" text-anchor=\"middle\" fill=\"#047857\" y=\"364\" font-size=\"18\">Input t first, output S second</text></g></svg>",
              alt: { vi: 'Mỗi nghiệm của phương trình f(x) = a ứng với một điểm (x; a) nằm trên đồ thị hàm số.', en: 'Each solution of f(x) = a corresponds to a point (x; a) on the function’s graph.' }
            },
            options: [
              { text: { vi: 'Điểm (3; 135) thuộc đồ thị của S = 45t', en: 'The point (3; 135) lies on the graph of S = 45t' }, correct: true, feedback: { vi: 'Nghiệm t = 3 nghĩa là với t = 3 thì S = 135, tức cặp (3; 135) là một điểm của đồ thị.', en: 'The solution t = 3 means S = 135 when t = 3, so the pair (3; 135) is a point of the graph.' } },
              { text: { vi: 'Điểm (135; 3) thuộc đồ thị của S = 45t', en: 'The point (135; 3) lies on the graph of S = 45t' }, feedback: { vi: 'Chỗ trước là biến số t, chỗ sau là giá trị S. Phải viết (3; 135); kiểm tra: 45 · 3 = 135, còn 45 · 135 ≠ 3.', en: 'The first place is the variable t, the second is the value S. It must be (3; 135); check 45 · 3 = 135, while 45 · 135 ≠ 3.' } },
              { text: { vi: 'Đồ thị của S = 45t đi qua gốc toạ độ và điểm (3; 45)', en: 'The graph of S = 45t passes through the origin and (3; 45)' }, feedback: { vi: 'Ứng với t = 3 là S = 135 chứ không phải 45. Số 45 là vận tốc, hệ số của công thức.', en: 'When t = 3, S = 135, not 45. The 45 is the speed, the number multiplying t.' } }
            ],
            explain: { vi: 'Giải phương trình f(x) = a chính là tìm điểm trên đồ thị có tung độ bằng a. Mỗi nghiệm cho một điểm.', en: 'Solving f(x) = a means finding the point of the graph whose y-coordinate is a. Each solution gives one point.' } },

          { id: 'p-whatif', type: 'mcq', kind: 'what-if', skills: ['concept', 'reason'],
            prompt: { vi: 'Bảng theo dõi cân nặng theo tuổi có hai bạn cùng 14 tuổi nhưng nặng 40 kg và 45 kg. Cân nặng có phải là hàm số của tuổi không?', en: 'A table of weights by age lists two children aged 14, one 40 kg and one 45 kg. Is weight a function of age?' },
            hint: { vi: 'Kẻ bảng hai dòng tuổi và cân nặng, tìm số lặp lại ở dòng trên.', en: 'Table age and weight in two rows, then look for a repeat in the top row.' },
            options: [
              { text: { vi: 'Không, vì tuổi 14 có hai số cân nặng', en: 'No, since the age 14 has two weights' }, correct: true, feedback: { vi: 'Một giá trị của biến số không được ứng với hai giá trị khác nhau. Ở đây tuổi 14 ứng với cả 40 kg lẫn 45 kg.', en: 'One value of the variable may not answer with two different numbers. Age 14 answers with both 40 kg and 45 kg.' } },
              { text: { vi: 'Có, vì mỗi bạn đều có đúng một số cân nặng', en: 'Yes, since each child has exactly one weight' }, feedback: { vi: 'Biến số ở đây là tuổi, không phải tên bạn. Xét theo tuổi thì số 14 cho hai kết quả, nên mất tính hàm số.', en: 'The variable here is age, not the child\'s name. Looked up by age, 14 gives two results, so the function fails.' } },
              { text: { vi: 'Có, vì cân nặng tăng theo tuổi', en: 'Yes, since weight grows with age' }, feedback: { vi: 'Cùng tăng chưa đủ. Hàm số không đòi hỏi chiều tăng, chỉ đòi hỏi mỗi x một y.', en: 'Growing together is not enough. A function does not ask for a direction, only one y for each x.' } }
            ],
            explain: { vi: 'Hãy hỏi: "Chọn một giá trị của biến số, ta có bao nhiêu giá trị tương ứng?" Nếu nhiều hơn một thì không phải hàm số.', en: 'Ask: "Pick one value of the variable. How many matching values do I get?" More than one means it is not a function.' } },

          { id: 'p-quarter', type: 'mcq', kind: 'explain', skills: ['visual'],
            figure: { svg: figQuadrants, alt: { vi: 'Bốn điểm M, N, P, Q nằm rải ở bốn góc phần tư của mặt phẳng Oxy.', en: 'Four points M, N, P, Q spread over the four quadrants of the plane Oxy.' } },
            prompt: { vi: 'Điểm P(−2; −3) và Q(2; −3) khác nhau ở điều nào?', en: 'Between P(−2; −3) and Q(2; −3), what differs?' },
            options: [
              { text: { vi: 'Hoành độ, nên hai điểm khác góc phần tư', en: 'The x-coordinate, so they are in different quadrants' }, correct: true, feedback: { vi: 'Hai điểm có cùng tung độ −3 nhưng hoành độ trái dấu: P ở góc phần tư III, Q ở góc phần tư IV.', en: 'Both have y = −3 but opposite x values: P is in quadrant III, Q in quadrant IV.' } },
              { text: { vi: 'Tung độ, nên hai điểm cao thấp khác nhau', en: 'The y-coordinate, so they stand at different heights' }, feedback: { vi: 'Cả hai đều có tung độ −3 nên cao như nhau, chỉ khác bên trái hay bên phải trục Oy.', en: 'Both have y = −3, so they are equally low and differ only left or right of Oy.' } },
              { text: { vi: 'Không khác nhau, vì cùng có hai số 2 và 3', en: 'Nothing, since both use the numbers 2 and 3' }, feedback: { vi: 'Cặp số có thứ tự: (−2; −3) và (2; −3) là hai điểm hoàn toàn khác nhau trên mặt phẳng.', en: 'Pairs are ordered: (−2; −3) and (2; −3) are two different points in the plane.' } }
            ],
            explain: { vi: 'Đổi dấu hoặc đổi chỗ một trong hai số là điểm đổi vị trí. Vì vậy cặp số gọi là toạ độ của điểm.', en: 'Change a sign or swap the two numbers and the point moves. That is why the pair is called the point\'s coordinates.' } }
        ]
      },

      /* 6 ---------------------------------------------------------------- */
      apply: {
        intro: { vi: 'Ở nhà cũng có hàm số: đồng hồ và nhiệt độ, số km và lượng xăng, ngày và tiền điện. Việc của con là chọn biến số, viết bảng giá trị rồi kiểm tra mỗi giá trị có đúng một kết quả.', en: 'At home there are functions too: the clock and the temperature, kilometres and petrol, days and the electricity bill. Choose the variable, write a value table and check that each value gives one result.' },
        figure: { svg: figTempChart,
          alt: { vi: 'Biểu đồ nhiệt độ Đà Lạt sáu điểm trong ngày, cao nhất 25 °C lúc 14 giờ, thấp nhất 16 °C lúc 2 giờ.', en: 'Line chart of Da Lat temperature with six dots: highest 25 °C at 14:00, lowest 16 °C at 2:00.' },
          caption: { vi: 'Bảng nhiệt độ ở Mục 3 vẽ lại thành biểu đồ.', en: 'The table from step 3 drawn as a chart.' } },
        questions: [
          { id: 'a-chart', type: 'mcq', kind: 'real-world', skills: ['visual', 'reason'],
            prompt: { vi: 'Quan sát biểu đồ nhiệt độ. Phát biểu nào đúng?', en: 'Look at the temperature chart. Which statement is right?' },
            options: [
              { text: { vi: 'Nhiệt độ cao nhất lúc 14 giờ', en: 'The temperature is highest at 14:00' }, correct: true, feedback: { vi: 'Điểm cao nhất là 25 °C, ứng với giờ 14. Từ 14 giờ trở đi biểu đồ đi xuống.', en: 'The highest dot is 25 °C at 14:00. After 14:00 the chart goes down.' } },
              { text: { vi: 'Nhiệt độ cao nhất lúc 25 giờ', en: 'The temperature is highest at 25:00' }, feedback: { vi: '25 là số độ, không phải số giờ. Con đọc nhầm dòng nhiệt độ sang dòng giờ.', en: '25 is degrees, not an hour. You read the temperature row as if it were the hour row.' } },
              { text: { vi: 'Càng về khuya nhiệt độ càng tăng', en: 'The later at night, the higher the temperature' }, feedback: { vi: 'Sau 14 giờ, nhiệt độ giảm: 20 °C lúc 18 giờ rồi 17 °C lúc 22 giờ.', en: 'After 14:00 the temperature falls: 20 °C at 18:00, then 17 °C at 22:00.' } }
            ],
            explain: { vi: 'Đọc biểu đồ là đọc từng cặp (giờ; nhiệt độ). Điểm cao nhất cho biết giờ đạt nhiệt độ lớn nhất.', en: 'Reading a chart means reading the pairs (hour; temperature). The highest dot gives the hour of the maximum.' } },

          { id: 'a-drive', type: 'numeric', kind: 'real-world', skills: ['apply', 'compute'],
            prompt: { vi: 'Một ô tô chạy đều 45 km/h. Viết hàm số S = 45t. Sau 7 giờ, ô tô đi được bao nhiêu km?', en: 'A car drives steadily at 45 km/h, so S = 45t. How many kilometres after 7 hours?' },
            answer: 315, tolerance: 0, unit: { vi: 'km', en: 'km' },
            commonErrors: [
              { value: 52, feedback: { vi: 'Con cộng 45 + 7. Quãng đường bằng vận tốc nhân thời gian.', en: 'You added 45 + 7. Distance is speed times time.' } },
              { value: 45, feedback: { vi: '45 là vận tốc mỗi giờ. Chạy 7 giờ thì quãng đường dài gấp 7 lần.', en: '45 is the distance covered in one hour. Seven hours means seven times that.' } },
              { value: 225, feedback: { vi: 'Con tính 45 · 5. Thời gian ở đây là 7 giờ, nên 45 · 7 = 315.', en: 'You did 45 · 5. The time is 7 hours, so 45 · 7 = 315.' } }
            ],
            wrongFeedback: { vi: 'Thay t = 7 vào S = 45t rồi nhân: S = 45 · 7.', en: 'Substitute t = 7 into S = 45t and multiply: S = 45 · 7.' },
            explain: { vi: 'S = 45 · 7 = 315 km. Điểm (7; 315) thuộc đồ thị của hàm số S = 45t.', en: 'S = 45 · 7 = 315 km. The point (7; 315) lies on the graph of S = 45t.' } },

          { id: 'a-plant', type: 'mcq', kind: 'real-world', skills: ['concept', 'apply'],
            prompt: { vi: 'Lan ghi chiều cao cây đậu theo ngày: ngày 1 cao 2 cm, ngày 3 cao 5 cm, ngày 5 cao 9 cm. Chiều cao có phải hàm số của ngày không?', en: 'Lan records a bean plant\'s height: day 1 → 2 cm, day 3 → 5 cm, day 5 → 9 cm. Is the height a function of the day?' },
            options: [
              { text: { vi: 'Có, mỗi ngày chỉ có một số đo chiều cao', en: 'Yes, each day has one height measurement' }, correct: true, feedback: { vi: 'Đúng quy tắc: chọn một ngày, chỉ xác định được một chiều cao. Các giá trị cách đều nhau hay không cũng chẳng sao.', en: 'Exactly the rule: pick one day and only one height follows. Whether the numbers are evenly spaced does not matter.' } },
              { text: { vi: 'Không, vì các ngày cách nhau 2 hôm chứ không phải 1', en: 'No, because the days jump by 2 instead of 1' }, feedback: { vi: 'Biến số không cần tăng đều. Hàm số chỉ cần mỗi giá trị cho đúng một kết quả.', en: 'The variable need not grow evenly. A function only needs each value to give one result.' } },
              { text: { vi: 'Có, vì cây cao thêm dần theo thời gian', en: 'Yes, because the plant keeps growing taller' }, feedback: { vi: 'Kết luận đúng nhưng lý do chưa chắc. Phải dựa vào quy tắc "một ngày một số đo", chứ không dựa vào việc cây lớn.', en: 'Right conclusion, shaky reason. Use the rule "one day, one measurement", not the fact that the plant grows.' } }
            ],
            explain: { vi: 'Với mỗi ngày, Lan ghi đúng một số đo, nên chiều cao là hàm số của ngày. Muốn chắc, con kẻ bảng hai dòng rồi đọc theo cột.', en: 'For each day Lan writes one number, so the height is a function of the day. To be sure, draw a two-row table and read column by column.' } },

          /* Added 12/12/2026 (idea only from Illustrative Mathematics 6–8, v3, grade 8 unit 5 "Functions and Volume", CC BY 4.0; words and pictures our own) */
          { id: 'm8-fg-apply-walk-rest', type: 'mcq', kind: 'real-world', skills: ['visual', 'apply'],
            prompt: { vi: 'Đồ thị trên ghi quãng đường Minh đi bộ đến thư viện theo thời gian. Dựa vào đoạn nằm ngang, Minh đã dừng nghỉ uống nước bao nhiêu phút?', en: 'The graph shows Minh\'s walk to the library over time. From the horizontal segment, how many minutes did Minh stop to rest?' },
            figure: { svg: figWalkRest, alt: { vi: 'Đồ thị đi bộ của Minh: đi từ 0 đến 1 200 m trong 15 phút đầu, nằm ngang từ phút 15 đến 25 kèm dấu hỏi, rồi đi tiếp lên 2 000 m ở phút 35.', en: 'Minh\'s walking graph: rises to 1,200 m at 15 min, stays flat from 15 to 25 min with a question mark, then rises to 2,000 m at 35 min.' } },
            options: [
              { text: { vi: '10 phút', en: '10 minutes' }, correct: true, feedback: { vi: 'Đúng! Đường đồ thị nằm ngang ở mức 1 200 m từ phút 15 đến phút 25, nên Minh nghỉ 25 − 15 = 10 phút.', en: 'Right! The graph stays flat at 1,200 m from minute 15 to minute 25, so Minh rested 25 − 15 = 10 minutes.' } },
              { text: { vi: '25 phút', en: '25 minutes' }, feedback: { vi: 'Phút 25 là thời điểm Minh đi tiếp, không phải thời gian nghỉ. Cần lấy 25 − 15 = 10 phút.', en: 'Minute 25 is when Minh started walking again, not the rest duration. Subtract: 25 − 15 = 10 minutes.' } },
              { text: { vi: '15 phút', en: '15 minutes' }, feedback: { vi: '15 phút đầu là quãng thời gian Minh đi bộ từ 0 m đến 1 200 m, trước khi dừng nghỉ.', en: 'The first 15 minutes were spent walking from 0 m to 1,200 m before stopping.' } }
            ],
            explain: { vi: 'Khi dừng nghỉ, quãng đường không đổi nên đồ thị nằm ngang từ phút 15 đến phút 25: thời gian nghỉ là 25 − 15 = 10 phút.', en: 'During a rest, distance stays constant so the graph is flat from minute 15 to 25, lasting 25 − 15 = 10 minutes.' } }
        ],
        mission: { vi: 'Con chọn hai số liệu của gia đình trong 5 ngày gần nhất (ví dụ: số phút đọc sách và điểm đọc, hoặc nhiệt độ ngoài trời lúc 7 giờ). Kẻ bảng hai dòng, mỗi cột một ngày, rồi trả lời: đại lượng thứ hai có phải hàm số của ngày không? Vẽ các điểm tương ứng lên mặt phẳng toạ độ rồi đếm xem có bao nhiêu điểm.', en: 'Pick two numbers your family records over the last 5 days (for example minutes of reading and the reading score, or the outdoor temperature at 7 a.m.). Draw a two-row table with one column per day, then answer: is the second quantity a function of the day? Plot the matching points on the coordinate plane and count them.' }
      },

      /* 7 ---------------------------------------------------------------- */
      review: {
        cards: [
          { id: 'r-def', front: { vi: 'Khi nào y được gọi là hàm số của x?', en: 'When is y called a function of x?' },
            back: { vi: 'Khi y phụ thuộc vào x sao cho mỗi giá trị của x xác định được **đúng một** giá trị của y. Khi đó x là biến số.', en: 'When y depends on x so that each value of x determines **exactly one** value of y. Then x is the variable.' } },
          { id: 'r-ways', front: { vi: 'Người ta cho một hàm số bằng những cách nào?', en: 'In how many ways can a function be given?' },
            back: { vi: 'Bằng công thức (y = x² − 1, S = 45t), bằng bảng giá trị, hoặc bằng biểu đồ, bằng sơ đồ.', en: 'By a formula (y = x² − 1, S = 45t), by a table of values, or by a chart or diagram.' } },
          { id: 'r-notation', front: { vi: 'Kí hiệu f(4) nghĩa là gì với hàm số y = f(x)?', en: 'What does f(4) mean for y = f(x)?' },
            back: { vi: 'Là giá trị của y khi x = 4. Với y = x² − 1 thì f(4) = 15.', en: 'It is the value of y when x = 4. For y = x² − 1, f(4) = 15.' } },
          { id: 'r-coords', front: { vi: 'Cặp toạ độ của một điểm viết thế nào, số nào trước?', en: 'How is a coordinate pair written, and which number comes first?' },
            back: { vi: 'Viết (hoành độ; tung độ). Điểm có hoành độ 4, tung độ −2 viết là (4; −2).', en: 'As (x-coordinate; y-coordinate). A point with x = 4 and y = −2 is (4; −2).' } },
          { id: 'r-axes', front: { vi: 'Điểm có hoành độ bằng 0 nằm ở đâu? Còn tung độ bằng 0?', en: 'Where is a point whose x-coordinate is 0? And one whose y-coordinate is 0?' },
            back: { vi: 'Hoành độ bằng 0 thì nằm trên trục tung Oy; tung độ bằng 0 thì nằm trên trục hoành Ox. Gốc O có cả hai bằng 0.', en: 'x = 0 puts it on the vertical axis Oy; y = 0 puts it on the horizontal axis Ox. The origin O has both zero.' } },
          { id: 'r-graph', front: { vi: 'Đồ thị của hàm số y = f(x) là gì?', en: 'What is the graph of a function y = f(x)?' },
            back: { vi: 'Là tập hợp tất cả các điểm biểu diễn các cặp giá trị tương ứng (x; y) trên mặt phẳng toạ độ.', en: 'The set of all points that show the corresponding pairs (x; y) in the coordinate plane.' } },
          { id: 'r-test', front: { vi: 'Làm sao kiểm tra điểm M có thuộc đồ thị hay không?', en: 'How do you check whether a point M lies on the graph?' },
            back: { vi: 'Thay hoành độ của M vào quy tắc, tính giá trị y rồi so với tung độ của M. Bằng nhau thì thuộc đồ thị.', en: 'Substitute M\'s x-coordinate into the rule, compute y and compare it with M\'s y-coordinate. Equal means on the graph.' } },
          { id: 'r-myth', front: { vi: 'Câu "đồ thị của hàm số phải là một đường thẳng" đúng hay sai?', en: 'Is "the graph of a function must be a straight line" true or false?' },
            back: { vi: 'Sai. Đồ thị y = x² − 1 gồm các điểm nằm trên đường cong; biểu đồ ô tô là các điểm rời. Đường thẳng là chuyện của hàm số bậc nhất ở Bài 28.', en: 'False. The graph of y = x² − 1 is points on a curve, and the car chart is separate dots. Straight lines come in Lesson 28 with linear functions.' } }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
