/* [Qoder-dot11] m8-functions-graphs - lesson: hàm số và đồ thị của hàm số (Chương trình GDPT 2018 lớp 8).
 * Nội dung, số liệu và hình đều tự soạn theo chuẩn chương trình lớp 8.
 * Mọi hình vẽ từ model của widget: KL.widgets['m8-functions-graphs/point-lab'].model, nên số và điểm không lệch nhau.
 * Ranh giới: chưa học hàm số bậc nhất và hệ số góc (bài sau).
 * Màu: TEAL = các điểm của đồ thị, BLUE = điểm đang nói tới, RED = chỗ dễ sai, ORANGE = bảng/biểu đồ.
 */
(function (root) {
  'use strict';
  var KL = root.KL;
  var M = KL.widgets['m8-functions-graphs/point-lab'].model;
  var INK = M.COLORS.ink, BLUE = M.COLORS.blue, ORANGE = M.COLORS.orange, DORANGE = M.COLORS.dorange,
    GREEN = M.COLORS.green, DGREEN = M.COLORS.dgreen, MUTED = M.COLORS.muted, RED = M.COLORS.red,
    PURPLE = M.COLORS.purple, TEAL = M.COLORS.teal;
  var fmt = M.fmt;

  /* ---------- figures, all drawn from the model ---------- */
  var TICKS = { tickEvery: 2 };
  var figHook = M.chartSvg({ data: M.SALES, vmin: 0, vmax: M.SALES.axisMax, step: M.SALES.step,
    corner: { vi: 'Số ô tô (chiếc)', en: 'Cars (units)' },
    foot: { vi: 'Số ô tô bán theo tháng', en: 'Cars sold by month' } });

  function tableSvg(rows, foot, o) {
    o = o || {};
    return M.tableSvg({ rows: rows, foot: foot, x0: o.x0, y0: o.y0, lw: o.lw, rh: o.rh, h: o.h });
  }
  var figDrive = tableSvg([
    { head: { vi: 't (giờ)', en: 't (h)' }, cells: M.DRIVE.xs.map(function (t) { return fmt(t); }) },
    { head: { vi: 'S (km)', en: 'S (km)' }, cells: M.DRIVE.ys.map(function (s) { return fmt(s); }), color: DGREEN, fill: '#ecfdf5' }
  ], { vi: 'Xe chạy đều: S = 45t', en: 'Steady speed: S = 45t' });

  var figTempTable = tableSvg([
    { head: { vi: 't (giờ)', en: 't (h)' }, cells: M.TEMP.xs.map(function (t) { return fmt(t); }) },
    { head: { vi: 'T (°C)', en: 'T (°C)' }, cells: M.TEMP.ys.map(function (t) { return fmt(t); }), color: DORANGE, fill: '#fff7ed' }
  ], { vi: 'Nhiệt độ Đà Lạt (giả sử)', en: 'Da Lat temperature (assumed)' });

  var figTempChart = M.chartSvg({
    data: { values: M.TEMP.ys, ticks: M.TEMP.xs.map(function (t) { return String(t); }),
      labels: M.TEMP.xs.map(function (t) { return { vi: t + ' giờ', en: t + ':00' }; }) },
    vmin: 0, vmax: 30, step: 5, corner: { vi: 'Nhiệt độ (°C)', en: 'Temp (°C)' }, color: ORANGE, colorText: DORANGE,
    foot: { vi: 'Nhiệt độ theo giờ', en: 'Temperature by hour' } });

  function miniRows(name, data) {
    return [
      { head: 'x (' + name + ')', cells: data.xs.map(function (v) { return fmt(v); }), headFill: '#e0e7ff' },
      { head: 'y (' + name + ')', cells: data.ys.map(function (v) { return fmt(v); }), headFill: '#e0e7ff' }
    ];
  }
  var figFuncVs = (function () {
    var a = M.table({ rows: miniRows('A', M.ISFUNC), x0: 10, y0: 14, lw: 78, rh: 40 });
    var b = M.table({ rows: miniRows('B', M.NOTAFUNC), x0: 10, y0: 108, lw: 78, rh: 40 });
    var o = { size: 21, weight: 800, fill: INK };
    var foot = M.t(200, 222, 'Bảng B: x = −2 ra hai y', 'Table B: x = −2 gives two y', o);
    return '<svg viewBox="0 0 400 264" xmlns="http://www.w3.org/2000/svg">' + M.plate(400, 264) + a.s + b.s + foot + '</svg>';
  })();

  /* c-func: two fresh tables, no caption that names the answer */
  var TABLE_C = { xs: [-2, 0, 3, 5], ys: [7, 1, 4, -1] }, TABLE_D = { xs: [1, 4, 4, 9], ys: [1, -2, 2, 3] };
  var figFuncCD = '<svg viewBox="0 0 400 202" xmlns="http://www.w3.org/2000/svg">' + M.plate(400, 202) +
    M.table({ rows: miniRows('C', TABLE_C), x0: 10, y0: 14, lw: 78, rh: 40 }).s +
    M.table({ rows: miniRows('D', TABLE_D), x0: 10, y0: 108, lw: 78, rh: 40 }).s + '</svg>';
  /* p-func-table, p-whatif: table A alone */
  var figTableA = '<svg viewBox="0 0 400 108" xmlns="http://www.w3.org/2000/svg">' + M.plate(400, 108) +
    M.table({ rows: miniRows('A', M.ISFUNC), x0: 10, y0: 14, lw: 78, rh: 40 }).s + '</svg>';

  var figSqTable = tableSvg([
    { head: 'x', cells: M.rowsOf('sq').map(function (r) { return fmt(r.x); }) },
    { head: 'y = x² − 1', cells: M.rowsOf('sq').map(function (r) { return fmt(r.y); }), color: TEAL, fill: '#f0fdfa' }
  ], { vi: 'Bảng giá trị y = x² − 1', en: 'Table of values, y = x² − 1' }, { lw: 112, rh: 44 });

  var figPairs = tableSvg([
    { head: { vi: 'Cặp số', en: 'Pairs' }, cells: ['(−2; 3)', '(0; −1)', '(2; 3)'] }
  ], { vi: 'Mỗi cặp là một điểm', en: 'Each pair is one point' }, { lw: 100 });

  var figPoint = M.planeSvg(Object.assign({ pts: [{ x: 2, y: 3, label: 'M', color: BLUE }], guides: [{ x: 2, y: 3, color: RED }],
    foot: { vi: 'M(2; 3): ngang 2, dọc 3', en: 'M(2; 3): 2 across, 3 up' } }, TICKS));
  var figAxes = M.planeSvg(Object.assign({ pts: [{ x: 0, y: -2, label: 'A', color: PURPLE }, { x: -3, y: 0, label: 'B', color: GREEN }],
    foot: { vi: 'A thuộc Oy, B thuộc Ox', en: 'A on Oy, B on Ox' } }, TICKS));
  var figQuadrants = M.planeSvg(Object.assign({
    pts: [{ x: 3, y: 2, label: 'M', color: BLUE }, { x: -3, y: 2, label: 'N', color: PURPLE },
      { x: -2, y: -3, label: 'P', color: ORANGE }, { x: 2, y: -3, label: 'Q', color: GREEN }],
    texts: [{ x: 6, y: 4, text: 'I', color: MUTED, size: 18 }, { x: -6, y: 4, text: 'II', color: MUTED, size: 18 },
      { x: -6, y: -4, text: 'III', color: MUTED, size: 18 }, { x: 6, y: -4, text: 'IV', color: MUTED, size: 18 }],
    foot: { vi: 'Bốn góc phần tư', en: 'The four quadrants' } }, TICKS));
  var figGraph = M.planeSvg(Object.assign({ graph: 'sq',
    foot: { vi: '5 điểm của đồ thị y = x² − 1', en: '5 points of the graph y = x² − 1' } }, TICKS));
  var figOnOff = M.planeSvg(Object.assign({ graph: 'sq',
    pts: [{ x: 2, y: 3, label: 'A', color: GREEN }, { x: 2, y: 2, label: 'B', color: RED }],
    foot: { vi: 'A thuộc đồ thị, B thì không', en: 'A is on the graph, B is not' } }, TICKS));
  /* c-coords: N alone; p-coords: an empty plane; p-ongraph: A(3; 5) alone */
  var figMoveN = M.planeSvg(Object.assign({ pts: [{ x: -3, y: 2, label: 'N', color: PURPLE }],
    foot: { vi: 'N đi sang phải 5 ô', en: 'N moves 5 squares right' } }, TICKS));
  var figEmptyPlane = M.planeSvg(Object.assign({}, TICKS));
  var figOnePoint = M.planeSvg(Object.assign({ pts: [{ x: 3, y: 5, label: 'A', color: BLUE }],
    foot: { vi: 'A(3; 5), y = x² − 4', en: 'A(3; 5), y = x² − 4' } }, TICKS));
  var figReadChart = M.chartSvg({ data: M.SALES, vmin: 0, vmax: M.SALES.axisMax, step: M.SALES.step, mark: 2,
    corner: { vi: 'Số ô tô (chiếc)', en: 'Cars (units)' },
    foot: { vi: 'Nhìn ngang sang trục đứng', en: 'Look across to the vertical axis' } });
  var figMap = M.planeSvg(Object.assign({ graph: 'sq', pts: [{ x: 4, y: 2, label: 'C', color: BLUE }],
    foot: { vi: 'Bảng → các điểm → đồ thị', en: 'Table → points → graph' } }, TICKS));

  /* Mini coordinate plot for p-connect: real axes for S = 45t showing (3; 135) with '?' */
  var figConnect = (function () {
    var s = M.plate(400, 266);
    /* axes: origin (66, 178), t-axis to 360, S-axis to 34 */
    s += '<line x1="66" y1="178" x2="366" y2="178" stroke="' + INK + '" stroke-width="2.5"/>';
    s += '<line x1="66" y1="178" x2="66" y2="34" stroke="' + INK + '" stroke-width="2.5"/>';
    s += '<path d="M366,178 l-10,-5 l0,10 z" fill="' + INK + '"/><path d="M66,34 l-5,10 l10,0 z" fill="' + INK + '"/>';
    /* ray from origin through (3; 135) at (246, 70) */
    s += '<line x1="66" y1="178" x2="306" y2="34" stroke="' + TEAL + '" stroke-width="3" stroke-dasharray="6 5"/>';
    /* dashed guides to t = 3 (x=246) and S = 135 (y=70) */
    s += '<line x1="246" y1="70" x2="246" y2="178" stroke="' + BLUE + '" stroke-width="2.5" stroke-dasharray="6 5"/>';
    s += '<line x1="66" y1="70" x2="246" y2="70" stroke="' + BLUE + '" stroke-width="2.5" stroke-dasharray="6 5"/>';
    s += '<circle cx="246" cy="70" r="7" fill="' + BLUE + '" stroke="#fff" stroke-width="2"/>';
    s += M.label(56, 198, 'O', INK, 18, 'end') +
      M.label(246, 200, '3', BLUE, 18) +
      M.label(58, 76, '135', BLUE, 18, 'end') +
      M.label(358, 168, 't', INK, 18) +
      M.label(82, 46, 'S', INK, 18, 'start') +
      M.label(258, 96, '(? ; ?)', BLUE, 19, 'start');
    s += M.t(200, 228, 'Nghiệm t = 3 của 45t = 135', 'Root t = 3 of 45t = 135', { size: 21, weight: 800, fill: INK });
    return '<svg viewBox="0 0 400 266" xmlns="http://www.w3.org/2000/svg">' + s + '</svg>';
  })();

  /* Added 12/12/2026 (idea only from Illustrative Mathematics 6–8, v3, grade 8 unit 5 "Functions and Volume", CC BY 4.0; words and pictures our own) */
  function distTime(o) {
    var X = function (t) { return o.ox + t * o.px; }, Y = function (v) { return o.oy - v * o.py; }, s = '', d = '';
    o.tTicks.forEach(function (t) {
      s += '<line x1="' + X(t) + '" y1="' + Y(0) + '" x2="' + X(t) + '" y2="' + Y(o.sMax) + '" stroke="#e2e8f0" stroke-width="1.5"/>' +
        M.t(X(t), o.oy + 22, String(t), String(t), { size: 18, weight: 700, fill: MUTED });
    });
    o.sTicks.forEach(function (v) {
      s += '<line x1="' + X(0) + '" y1="' + Y(v) + '" x2="' + X(o.tMax) + '" y2="' + Y(v) + '" stroke="#e2e8f0" stroke-width="1.5"/>' +
        (v ? M.t(X(0) - 8, Y(v) + 6, fmt(v), fmt(v), { size: 18, weight: 700, fill: MUTED, anchor: 'end' }) : '');
    });
    s += '<line x1="' + X(0) + '" y1="' + Y(0) + '" x2="' + (X(o.tMax) + 22) + '" y2="' + Y(0) + '" stroke="' + INK + '" stroke-width="2.5"/>' +
      '<line x1="' + X(0) + '" y1="' + Y(0) + '" x2="' + X(0) + '" y2="' + (Y(o.sMax) - 14) + '" stroke="' + INK + '" stroke-width="2.5"/>';
    o.pts.forEach(function (p, i) { d += (i ? ' L' : 'M') + X(p[0]) + ',' + Y(p[1]); });
    s += '<path class="dt" d="' + d + '" fill="none" stroke="' + BLUE + '" stroke-width="4" stroke-linejoin="round"/>';
    o.pts.forEach(function (p) { s += '<circle class="dt-pt" data-t="' + p[0] + '" data-s="' + p[1] + '" cx="' + X(p[0]) + '" cy="' + Y(p[1]) + '" r="5" fill="' + BLUE + '"/>'; });
    s += M.t(X(0) + 8, 24, o.sName[0], o.sName[1], { size: 18, weight: 800, fill: INK, anchor: 'start' }) +
      M.t(394, o.oy - 44, o.tName[0], o.tName[1], { size: 21, weight: 800, fill: INK, anchor: 'end', rim: true });
    return { s: s, X: X, Y: Y };
  }
  /* why: a trip (0; 0) → (2; 24) → (3; 24) → (4; 36); 72 px per hour, 44 px per 12 km */
  var figDistRest = (function () {
    var g = distTime({ ox: 58, oy: 178, px: 72, py: 44 / 12, tMax: 4, sMax: 36, tTicks: [0, 1, 2, 3, 4], sTicks: [0, 12, 24, 36],
      pts: [[0, 0], [2, 24], [3, 24], [4, 36]], sName: ['S (km)', 'S (km)'], tName: ['t (giờ)', 't (h)'] });
    return '<svg viewBox="0 0 400 220" xmlns="http://www.w3.org/2000/svg">' + M.plate(400, 220) + g.s +
      M.t(146, 144, 'Đi đều', 'Moving', { size: 21, weight: 800, fill: BLUE, anchor: 'start', rim: true }) +
      M.t(238, 46, 'Nghỉ (1 h)', 'Rest (1 h)', { size: 21, weight: 800, fill: DORANGE, rim: true }) + '</svg>';
  })();
  /* apply: Minh walks (0; 0) → (15; 1200) → (25; 1200) → (35; 2000); 8 px per minute, 7 px per 100 m; nothing in the picture points at the rest */
  var figWalkRest = (function () {
    var g = distTime({ ox: 62, oy: 178, px: 8, py: 7 / 100, tMax: 35, sMax: 2000, tTicks: [0, 15, 25, 35], sTicks: [0, 1200, 2000],
      pts: [[0, 0], [15, 1200], [25, 1200], [35, 2000]], sName: ['S (m)', 'S (m)'], tName: ['t (phút)', 't (min)'] });
    return '<svg viewBox="0 0 400 220" xmlns="http://www.w3.org/2000/svg">' + M.plate(400, 220) + g.s + '</svg>';
  })();

  KL.registerLesson({
    id: 'm8-functions-graphs',
    version: 6,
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
      { kind: 'video', lang: 'vi', source: 'Học trực tuyến OLM', verified: '2026-12-16',
        title: { vi: 'Khái niệm hàm số, biến số và cách tính giá trị', en: 'Functions, variables, and evaluating outputs' },
        url: 'https://www.youtube.com/watch?v=zSCyL2DfvhU' },
      { kind: 'video', lang: 'vi', source: 'Học trực tuyến OLM', verified: '2026-12-16',
        title: { vi: 'Biểu diễn điểm và đồ thị hàm số trên mặt phẳng', en: 'Plotting points and function graphs on Oxy' },
        url: 'https://www.youtube.com/watch?v=gT1lqaUR22s' },
      { kind: 'search', lang: 'en', source: 'YouTube',
        title: { vi: 'Hàm số và đồ thị (tiếng Anh, có phụ đề)', en: 'Functions and graphs (English, subtitled)' },
        url: 'https://www.youtube.com/results?search_query=' + encodeURIComponent('what is a function coordinate plane graph middle school') }
    ],

    steps: {
      /* 1 ---------------------------------------------------------------- */
      hook: {
        scenario: { vi: 'Giả sử một hãng ô tô ghi lại số xe bán được trong 5 tháng rồi vẽ thành biểu đồ. Tháng 4 hãng bán ít hơn hẳn các tháng kia. Bố của Bin chỉ vào điểm thấp nhất và nói: "Tháng này chỉ bán hơn một vạn chiếc."', en: 'Suppose a car maker records the cars it sold over five months and draws a chart. Month 4 is much lower than the others. Bin\'s dad points at the lowest dot: "Just over ten thousand that month."' },
        figure: { svg: figHook, alt: { vi: 'Biểu đồ đoạn thẳng: trục ngang là tháng 1 đến tháng 5, trục đứng là số ô tô từ 0 đến 25 000. Năm điểm nối liền nhau, cao 14 500, 18 000, 21 500, 11 000, 20 000.', en: 'A line chart: horizontal axis months 1 to 5, vertical axis 0 to 25 000 cars. Five joined dots stand at 14 500, 18 000, 21 500, 11 000 and 20 000.' } },
        prompt: { vi: 'Theo biểu đồ, tháng 4 hãng bán được bao nhiêu ô tô?', en: 'According to the chart, how many cars did the maker sell in month 4?' },
        options: [
          { text: { vi: '11 000 chiếc', en: '11 000 cars' } },
          { text: { vi: '15 000 chiếc', en: '15 000 cars' } },
          { text: { vi: '25 000 chiếc', en: '25 000 cars' } }
        ],
        answer: 0,
        reveal: { vi: 'Đúng là 11 000 chiếc. Điểm của tháng 4 thấp hơn vạch 15 000, không làm tròn lên vạch gần nhất; còn 25 000 chỉ là vạch cuối trục. Mỗi tháng có đúng một số xe, nên số ô tô là **hàm số** của số tháng, và biểu đồ ấy là **đồ thị của hàm số**.', en: 'It is 11 000 cars. The month 4 dot sits below the 15 000 line, so do not round up; 25 000 is only the top axis label. Each month has exactly one number, so cars sold is a **function** of the month, and that chart is the **graph of the function**.' }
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
            figure: { svg: figFuncCD, alt: { vi: 'Bảng C: x là −2, 0, 3, 5; y là 7, 1, 4, −1. Bảng D: x là 1, 4, 4, 9; y là 1, −2, 2, 3.', en: 'Table C: x is −2, 0, 3, 5; y is 7, 1, 4, −1. Table D: x is 1, 4, 4, 9; y is 1, −2, 2, 3.' } },
            prompt: { vi: 'Trong hai bảng C và D, bảng nào cho y là hàm số của x?', en: 'Of tables C and D, which one makes y a function of x?' },
            options: [
              {
                text: { vi: 'Chỉ bảng C', en: 'Only table C' },
                feedback: { vi: 'Đúng. Trong bảng C, mỗi giá trị x đi với đúng một giá trị y.', en: 'Right. In table C each x value goes with exactly one y value.' },
                correct: true
              },
              {
                text: { vi: 'Chỉ bảng D', en: 'Only table D' },
                feedback: { vi: 'Con đọc lại dòng x của bảng D: có số nào xuất hiện hai lần không?', en: 'Read the x row of table D again: does any number appear twice?' },
                gate: {
                  prompt: { vi: 'Trong bảng D, x = 4 ứng với những giá trị y nào?', en: 'In table D, which y values go with x = 4?' },
                  options: [
                    { text: { vi: '−2 và 2', en: '−2 and 2' }, correct: true },
                    { text: { vi: 'Chỉ −2', en: 'Only −2' } },
                    { text: { vi: 'Chỉ 2', en: 'Only 2' } }
                  ]
                }
              },
              {
                text: { vi: 'Cả hai bảng', en: 'Both tables' },
                feedback: { vi: 'Bảng D có x = 4 ứng với cả y = −2 và y = 2, nên không cho hàm số.', en: 'In table D, x = 4 goes with both y = −2 and y = 2, so it is not a function.' }
              }
            ],
            explain: { vi: 'Đọc theo cột: ghép mỗi số ở dòng x với số ngay dưới nó. Bảng D có một x đi với hai y khác nhau.', en: 'Read down the columns: pair each x with the number under it. In table D one x has two different y values.' }} },
          { type: 'chain', title: { vi: 'Tính giá trị của hàm số', en: 'Computing the value of a function' }, items: [
            { svg: figSqTable, alt: { vi: 'Bảng: x = −2, −1, 0, 1, 2; y = x² − 1 = 3, 0, −1, 0, 3.', en: 'Table: x = −2, −1, 0, 1, 2; y = x² − 1 = 3, 0, −1, 0, 3.' },
              text: { vi: 'Với y = x² − 1, thay x = −2: (−2)² − 1 = 4 − 1 = **3**.', en: 'For y = x² − 1, put x = −2: (−2)² − 1 = 4 − 1 = **3**.' } },
            { svg: figPairs, alt: { vi: 'Ba cặp số lập được từ bảng: (−2; 3), (0; −1), (2; 3).', en: 'The three pairs from the table: (−2; 3), (0; −1), (2; 3).' },
              text: { vi: 'Thay x = 0 được −1, thay x = 2 được 3. Hai cặp khác nhau nhưng cùng một hàm số.', en: 'x = 0 gives −1 and x = 2 gives 3: two different pairs from one function.' } },
            { svg: figDrive, alt: { vi: 'Bảng S = 45t: t = 1, 2, 3, 4; S = 45, 90, 135, 180.', en: 'Table S = 45t: t = 1, 2, 3, 4; S = 45, 90, 135, 180.' },
              text: { vi: 'Ta viết gọn: f(t) = 45t, nên f(3) = 135, đọc là "ef của ba bằng 135".', en: 'We write f(t) = 45t, so f(3) = 135, read as "ef of three is 135".' } }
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
              { text: { vi: '−8', en: '−8' }, feedback: { vi: 'Con lấy −(3² − 1). Bình phương tính trước: (−3)² = 9, rồi con trừ 1 xem ra bao nhiêu.', en: 'You worked out −(3² − 1). Square first: (−3)² = 9, then subtract 1.' } },
              { text: { vi: '2', en: '2' }, feedback: { vi: 'Con lấy 3 − 1 = 2, tức là quên bình phương; con tính lại (−3)² − 1 nhé.', en: 'You worked out 3 − 1 = 2, forgetting to square; recalculate (−3)² − 1.' } }
            ],
            variants: [
              { prompt: { vi: 'Xe chạy đều 45 km/h, S = 45t. S(6) bằng bao nhiêu?', en: 'A car goes a steady 45 km/h, S = 45t. What is S(6)?' }, explain: { vi: 'S(6) = 45 · 6 = 270 km.', en: 'S(6) = 45 · 6 = 270 km.' }, options: [
                { text: { vi: '270', en: '270' }, correct: true, feedback: { vi: '45 · 6 = 270 km.', en: '45 · 6 = 270 km.' } },
                { text: { vi: '51', en: '51' }, feedback: { vi: 'Con cộng 45 + 6. Công thức là nhân: S = 45t.', en: 'You added 45 + 6. The rule multiplies: S = 45t.' } },
                { text: { vi: '7,5', en: '7.5' }, feedback: { vi: 'Con lấy 45 : 6, tức chia ngược. Muốn tìm S thì nhân t với 45.', en: 'You did 45 : 6, dividing the wrong way. To get S, multiply t by 45.' } }
              ] },
              { prompt: { vi: 'Cho y = 8/x. Giá trị của y khi x = −5 là bao nhiêu?', en: 'For y = 8/x, what is y when x = −5?' }, explain: { vi: '8 : (−5) = −1,6.', en: '8 : (−5) = −1.6.' }, options: [
                { text: { vi: '−1,6', en: '−1.6' }, correct: true, feedback: { vi: '8 : (−5) = −1,6, thương mang dấu âm.', en: '8 : (−5) = −1.6, the quotient is negative.' } },
                { text: { vi: '1,6', en: '1.6' }, feedback: { vi: 'Con bỏ dấu trừ của −5. Dương chia âm cho thương âm.', en: 'You dropped the minus on −5. Positive divided by negative is negative.' } },
                { text: { vi: '−40', en: '−40' }, feedback: { vi: 'Con nhân 8 · (−5). Công thức là y = 8/x, tức 8 chia cho x.', en: 'You multiplied 8 · (−5). The rule is y = 8/x, a division.' } }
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
            figure: { svg: figTempChart, alt: { vi: 'Biểu đồ nhiệt độ sáu điểm: 2 giờ 16 °C, 6 giờ 18 °C, 10 giờ 22 °C, 14 giờ 25 °C, 18 giờ 20 °C, 22 giờ 17 °C.', en: 'Temperature chart with six dots: 2:00 16 °C, 6:00 18 °C, 10:00 22 °C, 14:00 25 °C, 18:00 20 °C, 22:00 17 °C.' } },
            prompt: { vi: 'Nhìn biểu đồ nhiệt độ, trong khoảng thời gian nào nhiệt độ giảm nhiều nhất?', en: 'On the temperature chart, during which period does the temperature drop the most?' },
            options: [
              {
                text: { vi: 'Từ 14 giờ đến 18 giờ', en: 'From 14:00 to 18:00' },
                feedback: { vi: 'Đúng. Nhiệt độ từ 25 °C xuống 20 °C, giảm 5 °C.', en: 'Right. It goes from 25 °C to 20 °C, a drop of 5 °C.' },
                correct: true
              },
              {
                text: { vi: 'Từ 18 giờ đến 22 giờ', en: 'From 18:00 to 22:00' },
                feedback: { vi: 'Đoạn này cũng đi xuống. Con tính xem giảm mấy độ rồi so với đoạn trước nó.', en: 'This part goes down too. Work out the drop and compare it with the part before.' },
                gate: {
                  prompt: { vi: 'Từ 18 giờ đến 22 giờ, nhiệt độ giảm mấy độ?', en: 'How many degrees is the drop from 18:00 to 22:00?' },
                  options: [
                    { text: { vi: '3 °C', en: '3 °C' }, correct: true },
                    { text: { vi: '5 °C', en: '5 °C' } },
                    { text: { vi: '17 °C', en: '17 °C' } }
                  ]
                }
              },
              {
                text: { vi: 'Từ 6 giờ đến 10 giờ', en: 'From 6:00 to 10:00' },
                feedback: { vi: 'Đoạn này dốc nhưng đi lên: từ 18 °C đến 22 °C là tăng 4 °C.', en: 'This part is steep but goes up: from 18 °C to 22 °C it rises 4 °C.' }
              },
              {
                text: { vi: 'Từ 2 giờ đến 6 giờ', en: 'From 2:00 to 6:00' },
                feedback: { vi: 'Đây là lúc nhiệt độ thấp, không phải lúc giảm nhiều. Từ 16 °C đến 18 °C là tăng.', en: 'The temperature is low here, but it is not dropping. From 16 °C to 18 °C it rises.' }
              }
            ],
            variants: [
              { prompt: { vi: 'Bảng nhiệt độ: lúc 6 giờ thì T bằng bao nhiêu?', en: 'In the temperature table, what is T at 6:00?' }, explain: { vi: 'Cột có 6 ở dòng giờ mang số 18 ở dòng nhiệt độ.', en: 'The column with 6 in the hour row carries 18 in the temperature row.' }, options: [
                { text: { vi: '18 °C', en: '18 °C' }, correct: true, feedback: { vi: 'Đọc thẳng xuống: 6 giờ → 18 °C.', en: 'Straight down: 6:00 → 18 °C.' } },
                { text: { vi: '6 °C', en: '6 °C' }, feedback: { vi: '6 là giờ. Dòng dưới mới là nhiệt độ.', en: '6 is the hour. The lower row is the temperature.' } },
                { text: { vi: '16 °C', en: '16 °C' }, feedback: { vi: '16 °C là của 2 giờ, cột bên trái cột 6 giờ.', en: '16 °C belongs to 2:00, the column to the left of 6:00.' } }
              ] }
            ],
            explain: { vi: 'Đoạn đi xuống là nhiệt độ giảm. So hai đoạn đi xuống: 25 − 20 = 5 và 20 − 17 = 3.', en: 'A falling segment means a drop. Compare the two falling ones: 25 − 20 = 5 and 20 − 17 = 3.' }} },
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
            figure: { svg: figMoveN, alt: { vi: 'Mặt phẳng Oxy với điểm N ở ô ngang −3, ô dọc 2.', en: 'The plane Oxy with point N at −3 across and 2 up.' } },
            prompt: { vi: 'Từ điểm N(−3; 2), đi sang phải 5 ô thì tới điểm K. Điểm K nằm ở đâu?', en: 'From N(−3; 2), move 5 squares to the right to reach K. Where is K?' },
            options: [
              {
                text: { vi: 'Góc phần tư thứ I', en: 'Quadrant I' },
                feedback: { vi: 'Đúng. K(2; 2) có hoành độ và tung độ đều dương.', en: 'Right. K(2; 2) has both coordinates positive.' },
                correct: true
              },
              {
                text: { vi: 'Góc phần tư thứ II', en: 'Quadrant II' },
                feedback: { vi: 'Con đếm lại: −3 + 5 = 2, tức là K đã sang bên phải trục Oy.', en: 'Count again: −3 + 5 = 2, so K has crossed to the right of Oy.' },
                gate: {
                  prompt: { vi: 'Đi sang phải 5 ô thì cặp số (−3; 2) đổi thế nào?', en: 'Move 5 squares right. How does the pair (−3; 2) change?' },
                  options: [
                    { text: { vi: 'Thành (2; 2)', en: 'It becomes (2; 2)' }, correct: true },
                    { text: { vi: 'Thành (−3; 7)', en: 'It becomes (−3; 7)' } },
                    { text: { vi: 'Thành (−8; 2)', en: 'It becomes (−8; 2)' } }
                  ]
                }
              },
              {
                text: { vi: 'Góc phần tư thứ IV', en: 'Quadrant IV' },
                feedback: { vi: 'Góc phần tư IV nằm dưới trục Ox. Đi ngang thì tung độ vẫn bằng 2.', en: 'Quadrant IV is below Ox. Moving sideways keeps the y-coordinate at 2.' }
              },
              {
                text: { vi: 'Nằm trên trục Oy', en: 'On the axis Oy' },
                feedback: { vi: 'Muốn dừng trên trục Oy chỉ đi 3 ô, vì −3 + 3 = 0.', en: 'To stop on Oy you move only 3 squares, since −3 + 3 = 0.' }
              }
            ],
            explain: { vi: 'Đi ngang chỉ đổi hoành độ: −3 + 5 = 2, tung độ vẫn là 2. K(2; 2) ở góc phần tư thứ I.', en: 'Moving sideways changes only the x-coordinate: −3 + 5 = 2, y stays 2. K(2; 2) is in quadrant I.' }} },
          { type: 'chain', title: { vi: 'Đồ thị của hàm số', en: 'The graph of a function' }, items: [
            { svg: figSqTable, alt: { vi: 'Bảng giá trị của y = x² − 1 với năm cột.', en: 'The table of values of y = x² − 1 with five columns.' },
              text: { vi: 'Bắt đầu từ bảng giá trị: mỗi cột là một cặp (x; y) của hàm số y = x² − 1.', en: 'Start from the table of values: each column is one pair (x; y) of y = x² − 1.' } },
            { svg: figGraph, alt: { vi: 'Năm điểm màu xanh ngọc vẽ trên mặt phẳng Oxy, đối xứng qua trục Oy.', en: 'Five teal points plotted on the plane Oxy, symmetric about Oy.' },
              text: { vi: 'Đặt từng cặp lên mặt phẳng ta được các điểm. **Tập hợp tất cả các điểm như thế là đồ thị.**', en: 'Plot every pair and you get points. **The set of all such points is the graph.**' } },
            { svg: figOnOff, alt: { vi: 'Điểm A(2; 3) trùng một điểm của đồ thị, điểm B(2; 2) nằm ngay dưới và không thuộc đồ thị.', en: 'A(2; 3) coincides with a graph point; B(2; 2) sits just below it and is not on the graph.' },
              text: { vi: 'A(2; 3) thuộc đồ thị vì 2² − 1 = 3. B(2; 2) không thuộc, dù cùng hoành độ 2.', en: 'A(2; 3) is on the graph since 2² − 1 = 3. B(2; 2) is not, though it shares x = 2.' } },
            { svg: figHook, alt: { vi: 'Biểu đồ đoạn thẳng năm điểm số ô tô, cũng là đồ thị của một hàm số.', en: 'The five-dot line chart of cars sold, which is also the graph of a function.' },
              text: { vi: 'Biểu đồ đoạn thẳng cũng là một đồ thị. Đồ thị có thể là điểm rời, đường cong, đâu cần thẳng.', en: 'A line chart is a graph too. A graph may be separate dots or a curve; it need not be a line.' } }
          ] },
          { type: 'callout', kind: 'myth', text: { vi: '**"Đồ thị của hàm số là một đường thẳng."** Sai. Đồ thị y = x² − 1 ở bài này là các điểm nằm trên một đường cong. Hàm số bậc nhất cho đường thẳng, nhưng đó là nội dung bài sau.', en: '"The graph of a function is a straight line." Wrong. The graph of y = x² − 1 here is points on a curve. Linear functions give straight lines, which comes in the next lesson.' } },
          { type: 'callout', kind: 'model', text: { vi: 'Biểu đồ ô tô chỉ là hàm số khi **mỗi tháng có đúng một** số liệu. Nếu tháng 3 bị ghi hai lần với hai số khác nhau thì số ô tô không còn là hàm số của tháng.', en: 'The car chart is a function only if **each month carries one** number. If month 3 were written twice with two different values, cars sold would no longer be a function of the month.' } }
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
          { svg: figGraph, alt: { vi: 'Năm điểm thuộc đồ thị y = x² − 1 trên mặt phẳng Oxy.', en: 'Five points that lie on the graph of y = x² − 1 in the plane.' },
            text: { vi: 'Đồ thị: tập hợp các điểm biểu diễn (x; y).', en: 'The graph: the set of points showing (x; y).' } }
        ],
        links: [
          { lesson: 'm8-linear-eq', note: { vi: 'Bài trước con giải phương trình bậc nhất một ẩn. Ở bài này, tìm x để y = a quy về giải phương trình: 45t = 135 cho t = 3.', en: 'Last lesson you solved linear equations in one unknown. Here, finding x for y = a is solving an equation: 45t = 135 gives t = 3.' } },
          { lesson: 'm7-proportional', note: { vi: 'Đại lượng tỉ lệ thuận cho công thức y = ax, ví dụ S = 45t. Đó chỉ là một họ nhỏ trong khái niệm hàm số hôm nay.', en: 'Directly proportional quantities give y = ax, for instance S = 45t. That is only one small family inside today\'s idea of a function.' } },
          { lesson: 'm8-linear-function', note: { vi: 'Bài sau con học riêng hàm số bậc nhất và chứng minh đồ thị của nó là một đường thẳng.', en: 'Next lesson studies the linear function and proves its graph is a straight line.' } }
        ]
      },

      /* 5 ---------------------------------------------------------------- */
      practice: {
        questions: [
          { id: 'p-func-table', type: 'mcq', kind: 'explain', skills: ['concept'],
            figure: { svg: figTableA, alt: { vi: 'Bảng A: x là −3, −1, 0, 2, 4; y là 4, 4, 1, 1, 7.', en: 'Table A: x is −3, −1, 0, 2, 4; y is 4, 4, 1, 1, 7.' } },
            prompt: { vi: 'Một bạn nói: "Bảng A không phải hàm số vì hai cột đầu của A có cùng y = 4." Bạn ấy đúng hay sai?', en: 'A classmate says: "Table A is not a function because its first two columns share y = 4." Right or wrong?' },
            options: [
              { text: { vi: 'Sai, bảng A là một hàm số', en: 'Wrong, table A is a function' }, correct: true, feedback: { vi: 'Đúng. x = −3 và x = −1 cùng ra y = 4, nhưng mỗi x vẫn chỉ có một y.', en: 'Right. x = −3 and x = −1 both give y = 4, but each x still has just one y.' } },
              { text: { vi: 'Đúng, bảng A không phải hàm số', en: 'Right, table A is not a function' }, feedback: { vi: 'Trùng giá trị y không bị cấm. Điều bị cấm là một x cho hai y khác nhau.', en: 'Repeated y values are not forbidden. What is forbidden is one x giving two different y values.' },
                gate: { prompt: { vi: 'Bảng nào dưới đây cho y là hàm số của x?', en: 'Which table below makes y a function of x?' }, options: [
                  { text: { vi: 'x: 1, 2, 3 và y: 5, 5, 5', en: 'x: 1, 2, 3 and y: 5, 5, 5' }, correct: true },
                  { text: { vi: 'x: 1, 1, 2 và y: 5, 6, 7', en: 'x: 1, 1, 2 and y: 5, 6, 7' } },
                  { text: { vi: 'x: 2, 2, 3 và y: 4, 0, 4', en: 'x: 2, 2, 3 and y: 4, 0, 4' } }
                ] } },
              { text: { vi: 'Chưa đủ dữ kiện kết luận', en: 'Not enough data to decide' }, feedback: { vi: 'Bảng A đã ghi đủ cả 5 cặp (x; y), nên con kiểm tra dòng x xem có giá trị nào lặp lại không để kết luận.', en: 'Table A lists all 5 pairs (x; y), so check whether any x value repeats to reach your conclusion.' } }
            ],
            explain: { vi: 'Khi xét hàm số, nhìn **dòng x** trước: có giá trị x nào xuất hiện hai lần với hai y khác nhau không.', en: 'To test a function, look at the **x row** first: does any x appear twice with two different y values?' } },

          { id: 'p-value', type: 'numeric', kind: 'compute', skills: ['compute'],
            prompt: { vi: 'Cho hàm số y = 3x. Tìm giá trị của biến số x để hàm số nhận giá trị y = 45.', en: 'For the function y = 3x, find the value of x that gives y = 45.' },
            hint: { vi: 'Thay y = 45 vào y = 3x rồi giải phương trình tìm x.', en: 'Substitute y = 45 into y = 3x and solve for x.' },
            answer: 15, tolerance: 0,
            commonErrors: [
              { value: 135, feedback: { vi: 'Con tính 45 · 3 = 135, tức nhầm 45 là x. Ở đây 45 là y, nên 3x = 45 cho x = 15.', en: 'You did 45 · 3 = 135, treating 45 as x. Here 45 is y, so 3x = 45 gives x = 15.' } },
              { value: 42, feedback: { vi: 'Con lấy 45 − 3. Phép nhân 3x phải giải ngược bằng phép chia: 45 : 3 = 15.', en: 'You did 45 − 3. Undo multiplication by dividing: 45 / 3 = 15.' } },
              { value: 48, feedback: { vi: 'Con lấy 45 + 3. 3x là 3 nhân x nên phải chia.', en: 'You did 45 + 3. 3x means 3 times x, so divide.' } }
            ],
            wrongFeedback: { vi: 'Viết phương trình 3x = 45 rồi chia hai vế cho 3 để tìm x.', en: 'Write 3x = 45 and divide both sides by 3 to find x.' },
            explain: { vi: 'Thay y = 45 vào y = 3x ta được 3x = 45, suy ra x = 45 : 3 = 15.', en: 'Putting y = 45 into y = 3x gives 3x = 45, so x = 45 / 3 = 15.' } },

          { id: 'p-read', type: 'mcq', kind: 'find-error', skills: ['visual', 'reason'],
            figure: { svg: figHook, alt: { vi: 'Biểu đồ số ô tô bán: tháng 1 đến tháng 5 lần lượt 14 500, 18 000, 21 500, 11 000, 20 000 chiếc.', en: 'Chart of cars sold: months 1 to 5 show 14 500, 18 000, 21 500, 11 000 and 20 000.' } },
            prompt: { vi: 'Mai nhìn biểu đồ rồi nói: “Từ tháng 4 sang tháng 5, số xe bán được tăng 20 000 chiếc.” Mai sai ở đâu?', en: 'Mai reads the chart: “From month 4 to month 5, sales rose by 20 000 cars.” What did she get wrong?' },
            hint: { vi: 'Đọc số xe của từng tháng, rồi mới tính mức tăng.', en: 'Read the number for each month first, then work out the rise.' },
            options: [
              {
                text: { vi: 'Lấy số xe tháng 5 làm mức tăng', en: 'Took the month 5 sales as the rise' },
                feedback: { vi: 'Đúng. 20 000 là số xe tháng 5. Mức tăng là 20 000 − 11 000 = 9 000 chiếc.', en: 'Right. 20 000 is the month 5 figure. The rise is 20 000 − 11 000 = 9 000 cars.' },
                correct: true
              },
              {
                text: { vi: 'Đọc nhầm sang số xe của tháng 3', en: 'Read the number for month 3 instead' },
                feedback: { vi: 'Tháng 3 bán 21 500 chiếc. Số 20 000 đúng là của tháng 5.', en: 'Month 3 sold 21 500 cars. The number 20 000 does belong to month 5.' }
              },
              {
                text: { vi: 'Không sai, tăng đúng 20 000 chiếc', en: 'Nothing, the rise is 20 000 cars' },
                feedback: { vi: 'Nếu tăng 20 000 thì tháng 5 phải bán 31 000 chiếc. Con đọc lại điểm của tháng 5.', en: 'A rise of 20 000 would make month 5 sell 31 000. Read the month 5 dot again.' }
              }
            ],
            explain: { vi: 'Tung độ của một điểm là số xe của tháng đó. Mức tăng là hiệu hai tung độ: 20 000 − 11 000 = 9 000.', en: 'The height of a dot is that month\'s sales. The rise is the difference of two heights: 20 000 − 11 000 = 9 000.' }},

          { id: 'p-coords', type: 'mcq', kind: 'explain', skills: ['visual', 'compute'],
            figure: { svg: figEmptyPlane, alt: { vi: 'Mặt phẳng toạ độ Oxy có lưới ô vuông, chưa có điểm nào.', en: 'The coordinate plane Oxy with a square grid and no points.' } },
            prompt: { vi: 'Một điểm nằm bên phải trục Oy 4 ô và bên dưới trục Ox 2 ô. Cặp số của điểm đó là gì?', en: 'A point is 4 squares right of the axis Oy and 2 squares below the axis Ox. What is its pair of numbers?' },
            options: [
              {
                text: { vi: '(4; −2)', en: '(4; −2)' },
                feedback: { vi: 'Đúng. Bên phải Oy 4 ô thì hoành độ là 4, dưới Ox 2 ô thì tung độ là −2.', en: 'Right. 4 right of Oy gives x = 4, and 2 below Ox gives y = −2.' },
                correct: true
              },
              {
                text: { vi: '(−2; 4)', en: '(−2; 4)' },
                feedback: { vi: 'Con đổi chỗ hai số. Hoành độ (ngang) viết trước, tung độ (dọc) viết sau.', en: 'You swapped the numbers. The x-coordinate (across) comes first, then the y-coordinate.' },
                gate: {
                  prompt: { vi: 'Điểm (−2; 4) nằm ở đâu so với hai trục?', en: 'Where is the point (−2; 4) relative to the axes?' },
                  options: [
                    { text: { vi: 'Bên trái Oy, phía trên Ox', en: 'Left of Oy, above Ox' }, correct: true },
                    { text: { vi: 'Bên phải Oy, phía dưới Ox', en: 'Right of Oy, below Ox' } },
                    { text: { vi: 'Bên trái Oy, phía dưới Ox', en: 'Left of Oy, below Ox' } }
                  ]
                }
              },
              {
                text: { vi: '(4; 2)', en: '(4; 2)' },
                feedback: { vi: 'Điểm nằm dưới trục Ox nên tung độ phải âm.', en: 'The point is below Ox, so the y-coordinate must be negative.' }
              }
            ],
            explain: { vi: 'Phải, trái cho dấu của hoành độ; trên, dưới cho dấu của tung độ. Viết hoành độ trước.', en: 'Right or left gives the sign of x; above or below gives the sign of y. Write x first.' }},

          { id: 'p-ongraph', type: 'mcq', kind: 'what-if', skills: ['reason', 'compute'],
            figure: { svg: figOnePoint, alt: { vi: 'Mặt phẳng Oxy với điểm A ở ô ngang 3, ô dọc 5.', en: 'The plane Oxy with point A at 3 across and 5 up.' } },
            prompt: { vi: 'Điểm A(3; 5) thuộc đồ thị y = x² − 4. Nếu đổi hoành độ thành −3 và giữ tung độ, điểm mới có thuộc đồ thị không?', en: 'A(3; 5) lies on the graph of y = x² − 4. Change the x-coordinate to −3 and keep the y-coordinate: is the new point on the graph?' },
            hint: { vi: 'Thay x = −3 vào quy tắc rồi so với tung độ của điểm.', en: 'Put x = −3 into the rule and compare with the y-coordinate.' },
            options: [
              {
                text: { vi: 'Có, điểm mới vẫn thuộc đồ thị', en: 'Yes, it is still on the graph' },
                feedback: { vi: 'Đúng. (−3)² − 4 = 9 − 4 = 5, đúng bằng tung độ.', en: 'Right. (−3)² − 4 = 9 − 4 = 5, exactly the y-coordinate.' },
                correct: true
              },
              {
                text: { vi: 'Không, vì tung độ phải là −5', en: 'No, y would have to be −5' },
                feedback: { vi: 'Đổi dấu x không làm y đổi dấu. Con thay x = −3 vào x² − 4 rồi tính.', en: 'Changing the sign of x does not flip y. Put x = −3 into x² − 4 and work it out.' }
              },
              {
                text: { vi: 'Không, vì tung độ phải là −13', en: 'No, y would have to be −13' },
                feedback: { vi: 'Con tính −3² − 4 = −13. Bình phương cả số −3 thì được 9.', en: 'You worked out −3² − 4 = −13. Squaring the whole number −3 gives 9.' }
              }
            ],
            variants: [
              { prompt: { vi: 'Điểm nào thuộc đồ thị y = 12/x?', en: 'Which point lies on the graph of y = 12/x?' }, explain: { vi: 'Cần x · y = 12. Chỉ (−6) · (−2) = 12.', en: 'We need x · y = 12. Only (−6) · (−2) = 12.' }, options: [
                { text: { vi: '(−6; −2)', en: '(−6; −2)' }, correct: true, feedback: { vi: '12 : (−6) = −2, đúng bằng tung độ.', en: '12 : (−6) = −2, exactly the y-coordinate.' } },
                { text: { vi: '(−6; 2)', en: '(−6; 2)' }, feedback: { vi: '12 : (−6) = −2 chứ không phải 2. Dấu của thương phải âm.', en: '12 : (−6) = −2, not 2. The quotient must be negative.' } },
                { text: { vi: '(3; 12)', en: '(3; 12)' }, feedback: { vi: '3 · 12 = 36, khác 12.', en: '3 · 12 = 36, not 12.' } }
              ] }
            ],
            explain: { vi: 'Muốn biết một điểm có thuộc đồ thị không, thay hoành độ vào quy tắc rồi so với tung độ.', en: 'To test a point, put its x-coordinate into the rule and compare with its y-coordinate.' }},

          { id: 'p-connect', type: 'mcq', kind: 'connect', skills: ['reason', 'apply'],
            prompt: { vi: 'Bài phương trình bậc nhất: giải 45t = 135 được t = 3. Với hàm số S = 45t, điều đó cho con biết gì?', en: 'From the linear-equation lesson: solving 45t = 135 gives t = 3. For the function S = 45t, what does that tell you?' },
            figure: {
              svg: figConnect,
              alt: { vi: 'Mặt phẳng toạ độ với trục t và S, đường nét đứt nối t = 3 với S = 135 tại một điểm đánh dấu chấm hỏi trên tia S = 45t.', en: 'Coordinate plane with axes t and S, dashed guides connecting t = 3 and S = 135 at a point marked with question marks on the ray S = 45t.' }
            },
            options: [
              { text: { vi: 'Điểm (3; 135) thuộc đồ thị S = 45t', en: 'Point (3; 135) lies on S = 45t' }, correct: true, feedback: { vi: 'Nghiệm t = 3 nghĩa là với t = 3 thì S = 135, tức cặp (3; 135) là một điểm của đồ thị.', en: 'The solution t = 3 means S = 135 when t = 3, so the pair (3; 135) is a point of the graph.' } },
              { text: { vi: 'Điểm (135; 3) thuộc đồ thị S = 45t', en: 'Point (135; 3) lies on S = 45t' }, feedback: { vi: 'Chỗ trước là biến số t, chỗ sau là giá trị S; con đổi lại đúng thứ tự (t; S) rồi kiểm tra bằng S = 45t.', en: 'The first coordinate is t and the second is S; put them in the order (t; S) and check with S = 45t.' } },
              { text: { vi: 'Điểm (3; 45) thuộc đồ thị S = 45t', en: 'Point (3; 45) lies on S = 45t' }, feedback: { vi: '45 là vận tốc (hệ số của công thức), chưa phải quãng đường S ứng với t = 3; con xem lại nghiệm đã cho.', en: '45 is the speed (the coefficient in the formula), not the distance S when t = 3; recheck the given solution.' } }
            ],
            explain: { vi: 'Giải phương trình f(x) = a chính là tìm điểm trên đồ thị có tung độ bằng a. Mỗi nghiệm cho một điểm.', en: 'Solving f(x) = a means finding the point of the graph whose y-coordinate is a. Each solution gives one point.' } },

          { id: 'p-whatif', type: 'mcq', kind: 'what-if', skills: ['concept', 'reason'],
            figure: { svg: figTableA, alt: { vi: 'Bảng A: x là −3, −1, 0, 2, 4; y là 4, 4, 1, 1, 7.', en: 'Table A: x is −3, −1, 0, 2, 4; y is 4, 4, 1, 1, 7.' } },
            prompt: { vi: 'Nếu đổi vai trò hai dòng của bảng A (coi x phụ thuộc theo y), thì x có còn là hàm số của y không?', en: 'If you swap the roles of x and y in table A (treating x as depending on y), is x still a function of y?' },
            hint: { vi: 'Coi y là số cho trước: mỗi giá trị y có đi với đúng một x không?', en: 'Take y as given: does each y value go with exactly one x?' },
            options: [
              {
                text: { vi: 'Không, x không là hàm số của y', en: 'No, x is not a function of y' },
                feedback: { vi: 'Đúng. Khi coi y là biến số, giá trị y = 4 ứng với hai giá trị x = −3 và x = −1 (và y = 1 cũng ứng với hai x), nên không còn là hàm số.', en: 'Right. With y as the input, y = 4 matches both x = −3 and x = −1 (and y = 1 matches two x values too), so it is not a function.' },
                correct: true
              },
              {
                text: { vi: 'Có, x vẫn là hàm số của y', en: 'Yes, x is still a function of y' },
                feedback: { vi: 'y là hàm số của x không tự động suy ra x là hàm số của y. Cần kiểm tra lại: y = 4 cho hai giá trị x khác nhau.', en: 'y being a function of x does not mean x is a function of y. Check: y = 4 gives two different x values.' }
              },
              {
                text: { vi: 'Không đủ dữ kiện để kết luận', en: 'There is not enough data to tell' },
                feedback: { vi: 'Bảng đã ghi đủ năm cặp số. Chỉ cần một giá trị y đi với hai giá trị x là kết luận được.', en: 'The table lists all five pairs. One y value with two x values is enough to decide.' }
              }
            ],
            explain: { vi: 'Khi đổi vai trò x và y, dòng y trở thành biến số. Vì y = 4 cho hai giá trị x khác nhau (−3 và −1), x không phải hàm số của y.', en: 'Swapping roles makes y the variable. Since y = 4 maps to two different x values (−3 and −1), x is not a function of y.' } },

          { id: 'p-quarter', type: 'mcq', kind: 'explain', skills: ['visual'],
            figure: { svg: figQuadrants, alt: { vi: 'Bốn điểm M, N, P, Q nằm rải ở bốn góc phần tư của mặt phẳng Oxy.', en: 'Four points M, N, P, Q spread over the four quadrants of the plane Oxy.' } },
            prompt: { vi: 'Nối điểm P(−2; −3) với điểm Q(2; −3). Đoạn thẳng PQ nằm thế nào so với hai trục?', en: 'Join P(−2; −3) to Q(2; −3). How does the segment PQ lie relative to the axes?' },
            options: [
              {
                text: { vi: 'Song song với trục Ox', en: 'Parallel to the axis Ox' },
                feedback: { vi: 'Đúng. Hai điểm cùng tung độ −3 nên cùng cách Ox 3 ô về phía dưới.', en: 'Right. Both have y = −3, so both are 3 squares below Ox.' },
                correct: true
              },
              {
                text: { vi: 'Song song với trục Oy', en: 'Parallel to the axis Oy' },
                feedback: { vi: 'Muốn song song với Oy thì hai điểm phải cùng hoành độ. Ở đây là −2 và 2.', en: 'For that, the points need the same x-coordinate. Here they are −2 and 2.' }
              },
              {
                text: { vi: 'Đi qua gốc toạ độ O', en: 'It passes through O' },
                feedback: { vi: 'PQ cắt trục Oy tại (0; −3), nằm dưới gốc O.', en: 'PQ crosses Oy at (0; −3), which is below O.' }
              }
            ],
            explain: { vi: 'Cùng tung độ thì đoạn thẳng nằm ngang; cùng hoành độ thì đoạn thẳng thẳng đứng.', en: 'The same y-coordinate makes a horizontal segment; the same x-coordinate makes a vertical one.' }}
        ]
      },

      /* 6 ---------------------------------------------------------------- */
      apply: {
        intro: { vi: 'Ở nhà cũng có hàm số: đồng hồ và nhiệt độ, số km và lượng xăng, ngày và tiền điện. Việc của con là chọn biến số, viết bảng giá trị rồi kiểm tra mỗi giá trị có đúng một kết quả.', en: 'At home there are functions too: the clock and the temperature, kilometres and petrol, days and the electricity bill. Choose the variable, write a value table and check that each value gives one result.' },
        figure: { svg: figTempChart,
          alt: { vi: 'Biểu đồ nhiệt độ Đà Lạt sáu điểm trong ngày, cao nhất 25 °C lúc 14 giờ, thấp nhất 16 °C lúc 2 giờ.', en: 'Line chart of Da Lat temperature with six dots: highest 25 °C at 14:00, lowest 16 °C at 2:00.' },
          caption: { vi: 'Bảng nhiệt độ ở bước Vì sao, vẽ thành biểu đồ.', en: 'The table from the Why step, drawn as a chart.' } },
        questions: [
          { id: 'a-chart', type: 'mcq', kind: 'real-world', skills: ['visual', 'reason'],
            prompt: { vi: 'Quan sát biểu đồ nhiệt độ. Phát biểu nào đúng?', en: 'Look at the temperature chart. Which statement is right?' },
            options: [
              {
                text: { vi: 'Có hai lần đo được trên 20 °C', en: 'Two readings are above 20 °C' },
                feedback: { vi: 'Đúng. Đó là 22 °C lúc 10 giờ và 25 °C lúc 14 giờ.', en: 'Right. They are 22 °C at 10:00 and 25 °C at 14:00.' },
                correct: true
              },
              {
                text: { vi: 'Có ba lần đo được trên 20 °C', en: 'Three readings are above 20 °C' },
                feedback: { vi: 'Lúc 18 giờ nhiệt độ đúng bằng 20 °C, không phải trên 20 °C.', en: 'At 18:00 it is exactly 20 °C, not above 20 °C.' }
              },
              {
                text: { vi: 'Càng về khuya trời càng ấm lên', en: 'It gets warmer late at night' },
                feedback: { vi: 'Từ 18 giờ đến 22 giờ, nhiệt độ từ 20 °C xuống 17 °C.', en: 'From 18:00 to 22:00 it falls from 20 °C to 17 °C.' }
              }
            ],
            explain: { vi: 'Vẽ một đường ngang ở mức 20 °C: điểm nằm hẳn phía trên mới là trên 20 °C.', en: 'Imagine a level line at 20 °C: only dots strictly above it are above 20 °C.' }},

          { id: 'a-drive', type: 'numeric', kind: 'real-world', skills: ['apply', 'compute'],
            prompt: { vi: 'Giả sử một tàu hàng chạy đều 45 km/h từ 8 giờ sáng đến 3 giờ chiều, không dừng. Tàu đi được bao nhiêu km?', en: 'Suppose a freight train runs steadily at 45 km/h from 8 a.m. to 3 p.m. without stopping. How many kilometres does it cover?' },
            answer: 315, tolerance: 0, unit: { vi: 'km', en: 'km' },
            commonErrors: [
              { value: 52, feedback: { vi: 'Con cộng 45 + 7. Quãng đường bằng vận tốc nhân thời gian.', en: 'You added 45 + 7. Distance is speed times time.' } },
              { value: 45, feedback: { vi: '45 km là quãng đường của một giờ. Con đếm xem tàu chạy mấy giờ.', en: '45 km is the distance for one hour. Count how many hours the train runs.' } },
              { value: 225, feedback: { vi: 'Con lấy 8 − 3 = 5 giờ. 3 giờ chiều là 15 giờ, nên tàu chạy 15 − 8 = 7 giờ.', en: 'You took 8 − 3 = 5 hours. 3 p.m. is 15:00, so the train runs 15 − 8 = 7 hours.' } }
            ],
            wrongFeedback: { vi: 'Tìm số giờ tàu chạy từ 8 giờ đến 15 giờ, rồi thay vào S = 45t.', en: 'Find the hours from 8:00 to 15:00, then put them into S = 45t.' },
            explain: { vi: '3 giờ chiều là 15 giờ, nên t = 15 − 8 = 7. S = 45 · 7 = 315 km: điểm (7; 315) thuộc đồ thị của hàm số S = 45t.', en: '3 p.m. is 15:00, so t = 15 − 8 = 7. S = 45 · 7 = 315 km: the point (7; 315) lies on the graph of S = 45t.' }},

          { id: 'a-plant', type: 'mcq', kind: 'real-world', skills: ['concept', 'apply'],
            prompt: { vi: 'Sổ đo cây đậu của Lan nhầm một dòng: ngày 1: 2 cm, ngày 3: 5 cm, ngày 3: 7 cm, ngày 5: 9 cm. Sửa gì để chiều cao là hàm số của ngày?', en: 'One line in Lan\'s bean log is wrong: day 1: 2 cm, day 3: 5 cm, day 3: 7 cm, day 5: 9 cm. Which edit makes the height a function of the day?' },
            options: [
              { text: { vi: 'Đổi ngày 3 thứ hai thành ngày 4', en: 'Change the second day 3 to day 4' }, correct: true, feedback: { vi: 'Đúng. Khi đổi thành ngày 4, mỗi ngày (1, 3, 4, 5) đều ứng với đúng một số đo chiều cao.', en: 'Right. Changing it to day 4 gives each day (1, 3, 4, 5) exactly one height measurement.' } },
              { text: { vi: 'Đổi chiều cao ngày 1 thành 3 cm', en: 'Change the day 1 height to 3 cm' }, feedback: { vi: 'Đổi ngày 1 vẫn để nguyên lỗi ở ngày 3: một ngày 3 vẫn có hai chiều cao 5 cm và 7 cm.', en: 'Editing day 1 leaves the day 3 conflict untouched: day 3 still has two heights, 5 cm and 7 cm.' } },
              { text: { vi: 'Xếp lại các số đo theo thứ tự giảm', en: 'Sort all the heights in decreasing order' }, feedback: { vi: 'Đổi thứ tự ghi không xoá được việc ngày 3 xuất hiện hai lần với hai kết quả khác nhau.', en: 'Reordering the entries does not remove the repeated day 3 with two different heights.' } }
            ],
            explain: { vi: 'Để bảng là hàm số của ngày, không được có ngày nào lặp với hai số đo khác nhau; đổi mốc ngày 3 thứ hai thành ngày 4 sẽ sửa dứt lỗi.', en: 'For the table to be a function of the day, no day may repeat with two heights; changing the second day 3 to day 4 fixes it.' } },

          /* Added 12/12/2026 (idea only from Illustrative Mathematics 6–8, v3, grade 8 unit 5 "Functions and Volume", CC BY 4.0; words and pictures our own) */
          { id: 'm8-fg-apply-walk-rest', type: 'mcq', kind: 'real-world', skills: ['visual', 'apply'],
            prompt: { vi: 'Đồ thị trên ghi quãng đường Minh đi bộ đến thư viện theo thời gian. Minh đã dừng nghỉ bao nhiêu phút?', en: 'The graph shows Minh\'s walk to the library over time. How many minutes did Minh stop to rest?' },
            figure: { svg: figWalkRest, alt: { vi: 'Đồ thị đi bộ của Minh: đi từ 0 đến 1 200 m trong 15 phút đầu, nằm ngang từ phút 15 đến phút 25, rồi đi tiếp lên 2 000 m ở phút 35.', en: 'Minh\'s walking graph: rises to 1,200 m at 15 min, stays flat from 15 to 25 min, then rises to 2,000 m at 35 min.' } },
            options: [
              { text: { vi: '10 phút', en: '10 minutes' }, correct: true, feedback: { vi: 'Đúng! Đường đồ thị nằm ngang ở mức 1 200 m từ phút 15 đến phút 25, nên Minh nghỉ 25 − 15 = 10 phút.', en: 'Right! The graph stays flat at 1,200 m from minute 15 to minute 25, so Minh rested 25 − 15 = 10 minutes.' } },
              { text: { vi: '25 phút', en: '25 minutes' }, feedback: { vi: 'Phút 25 là thời điểm Minh đi tiếp, không phải thời gian nghỉ. Con trừ thời điểm bắt đầu nghỉ nhé.', en: '25 minutes is when Minh starts walking again, not the rest duration. Subtract the time he started resting.' } },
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
          { id: 'r-notation', front: { vi: 'Kí hiệu f(5) nghĩa là gì với hàm số y = f(x)?', en: 'What does f(5) mean for y = f(x)?' },
            back: { vi: 'Là giá trị của y khi x = 5. Với y = x² − 1 thì f(5) = 24.', en: 'It is the value of y when x = 5. For y = x² − 1, f(5) = 24.' } },
          { id: 'r-coords', front: { vi: 'Cặp toạ độ của một điểm viết thế nào, số nào trước?', en: 'How is a coordinate pair written, and which number comes first?' },
            back: { vi: 'Viết (hoành độ; tung độ). Điểm có hoành độ 5, tung độ −1 viết là (5; −1).', en: 'As (x-coordinate; y-coordinate). A point with x = 5 and y = −1 is (5; −1).' } },
          { id: 'r-axes', front: { vi: 'Điểm có hoành độ bằng 0 nằm ở đâu? Còn tung độ bằng 0?', en: 'Where is a point whose x-coordinate is 0? And one whose y-coordinate is 0?' },
            back: { vi: 'Hoành độ bằng 0 thì nằm trên trục tung Oy; tung độ bằng 0 thì nằm trên trục hoành Ox. Gốc O có cả hai bằng 0.', en: 'x = 0 puts it on the vertical axis Oy; y = 0 puts it on the horizontal axis Ox. The origin O has both zero.' } },
          { id: 'r-graph', front: { vi: 'Đồ thị của hàm số y = f(x) là gì?', en: 'What is the graph of a function y = f(x)?' },
            back: { vi: 'Là tập hợp tất cả các điểm biểu diễn các cặp giá trị tương ứng (x; y) trên mặt phẳng toạ độ.', en: 'The set of all points that show the corresponding pairs (x; y) in the coordinate plane.' } },
          { id: 'r-test', front: { vi: 'Làm sao kiểm tra điểm M có thuộc đồ thị hay không?', en: 'How do you check whether a point M lies on the graph?' },
            back: { vi: 'Thay hoành độ của M vào quy tắc, tính giá trị y rồi so với tung độ của M. Bằng nhau thì thuộc đồ thị.', en: 'Substitute M\'s x-coordinate into the rule, compute y and compare it with M\'s y-coordinate. Equal means on the graph.' } },
          { id: 'r-myth', front: { vi: 'Câu "đồ thị của hàm số phải là một đường thẳng" đúng hay sai?', en: 'Is "the graph of a function must be a straight line" true or false?' },
            back: { vi: 'Sai. Đồ thị y = x² − 1 gồm các điểm nằm trên đường cong; biểu đồ ô tô là các điểm rời. Đường thẳng là nội dung bài hàm số bậc nhất sau này.', en: 'False. The graph of y = x² − 1 is points on a curve, and the car chart is separate dots. Straight lines come later with linear functions.' } }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
