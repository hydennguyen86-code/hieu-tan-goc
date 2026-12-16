/* [Opus] m4-compare-round - So sánh, làm tròn số có nhiều chữ số, dãy số tự nhiên (lớp 4). Original text and figures.
 * Every number line is drawn by model.lineSvg (positions computed: x = 70 + 260 * (n - low) / (high - low)),
 * every pair of numbers in columns by model.columnsSvg. Every rounding / comparison written here is model.round / model.compare.
 * Pictures that are counted by tests: <rect class="digit-box" data-row> (one box per digit), <circle class="ray-dot" data-value>
 * (natural numbers on the ray), <rect class="nb-box" data-value> (a number and its neighbours). */
(function (root) {
  'use strict';
  var KL = root.KL, T = KL.svg.t, card = KL.svg.card, arrow = KL.svg.arrow;
  var M = KL.widgets['m4-compare-round/round-line'].model;
  var INK = '#1e293b', MUTED = '#64748b', RED = '#dc2626', GREEN = '#15803d', BLUE = '#1d4ed8', ORANGE = '#c2410c', HI = '#fde047';
  var HP = 'hundred-thousands';
  var F = M.format;

  function tick(x, y, k) { k = k || 1; return '<path d="M' + x + ',' + y + ' l' + 12 * k + ',' + 14 * k + ' l' + 24 * k + ',-' + 30 * k + '" fill="none" stroke="' + GREEN + '" stroke-width="' + 7 * k + '" stroke-linecap="round" stroke-linejoin="round"/>'; }
  function cross(x, y, k) { k = k || 1; var d = 30 * k; return '<path d="M' + x + ',' + y + ' l' + d + ',' + d + ' M' + (x + d) + ',' + y + ' l-' + d + ',' + d + '" stroke="' + RED + '" stroke-width="' + 7 * k + '" stroke-linecap="round"/>'; }
  function num(x, y, s, size, fill, anchor) {   // a number: same in both languages, one line
    return '<text x="' + x + '" y="' + y + '" text-anchor="' + (anchor || 'middle') + '" font-size="' + size + '" font-weight="800" fill="' + (fill || INK) + '">' + s + '</text>';
  }
  /* a written number drawn one character at a time (so a digit can be boxed or coloured): returns { svg, x: [centre of each digit, left to right] } */
  function digitsRow(n, cx, y, size, colour) {
    var s = F(n), dw = size * 0.7, sw = size * 0.34, w = 0, i;
    for (i = 0; i < s.length; i++) w += s[i] === ' ' ? sw : dw;
    var x = cx - w / 2, out = '', xs = [];
    for (i = 0; i < s.length; i++) {
      if (s[i] === ' ') { x += sw; continue; }
      var c = x + dw / 2;
      xs.push(+c.toFixed(1));
      out += num(c.toFixed(1), y, s[i], size, colour ? colour(xs.length - 1) : INK);
      x += dw;
    }
    return { svg: out, x: xs };
  }

  /* ---------- hook: who is right? ---------- */
  function kid(cx, cy, hair) {
    return '<circle cx="' + cx + '" cy="' + cy + '" r="22" fill="#fcd9b6" stroke="' + INK + '" stroke-width="2.5"/><path d="M' + (cx - 22) + ',' + (cy - 6) + ' A22,22 0 0 1 ' + (cx + 22) + ',' + (cy - 6) + ' Z" fill="' + hair + '"/>' +
      '<circle cx="' + (cx - 7) + '" cy="' + (cy + 3) + '" r="2.5" fill="' + INK + '"/><circle cx="' + (cx + 7) + '" cy="' + (cy + 3) + '" r="2.5" fill="' + INK + '"/>';
  }
  var picHook = card(
    '<rect x="20" y="24" width="160" height="80" rx="12" fill="#fff" stroke="' + BLUE + '" stroke-width="4"/>' + num(100, 80, '9 999', 40, BLUE) +
    '<rect x="220" y="24" width="160" height="80" rx="12" fill="#fff" stroke="' + ORANGE + '" stroke-width="4"/>' + num(300, 80, '10 000', 40, ORANGE) +
    num(200, 80, '?', 44, RED) + kid(100, 150, '#3f2a1d') + kid(300, 150, '#7c2d12') +
    T(100, 202, 'Nam', 'Nam', { size: 22, weight: 800, fill: INK }) + T(300, 202, 'Lan', 'Lan', { size: 22, weight: 800, fill: INK }), 220);

  /* ---------- chain 1: comparing ---------- */
  /* one box per digit, right-aligned at x = 380 (ones under ones) */
  function boxRow(n, y, row, colour) {
    var s = String(n), out = '';
    for (var i = 0; i < s.length; i++) {
      var x = 380 - (s.length - i) * 46;
      out += '<rect class="digit-box" data-row="' + row + '" x="' + x + '" y="' + y + '" width="42" height="52" rx="7" fill="#fff" stroke="' + colour + '" stroke-width="3"/>' + num(x + 21, y + 38, s[i], 32, INK);
    }
    return out;
  }
  var picDigitsCount = card(
    boxRow(9999, 18, 'a', BLUE) + T(20, 52, '4 chữ số', '4 digits', { size: 22, weight: 800, fill: BLUE, anchor: 'start' }) +
    boxRow(10000, 92, 'b', ORANGE) + T(20, 126, '5 chữ số', '5 digits', { size: 22, weight: 800, fill: ORANGE, anchor: 'start' }) +
    num(200, 200, '9 999 &lt; 10 000', 34, INK), 220);

  var c6 = 6;
  var picColumns = card(
    arrow(M.columnX(5, c6) - 30, 22, M.columnX(4, c6) + 8, 22, RED, 4) +
    M.columnsSvg(352000, 325000, { y: 36, cols: c6 }) +
    num(M.columnX(5, c6), 198, '=', 30, MUTED) + num(M.columnX(4, c6), 198, '&gt;', 32, RED) +
    T(270, 198, 'so từ trái', 'from the left', { size: 22, weight: 800, fill: RED }), 230);

  var picOnLine = card(M.lineSvg(352000, HP, { y: 4, low: 300000, zones: false, midLabel: false,
    pins: [{ n: 325000, color: BLUE, level: 1 }, { n: 352000, color: RED }] }) +
    '<text x="200" y="196" text-anchor="middle" font-size="32" font-weight="800"><tspan fill="' + BLUE + '">325 000</tspan><tspan fill="' + INK + '"> &lt; </tspan><tspan fill="' + RED + '">352 000</tspan></text>', 214);

  var pic9999 = card((function () {
    var vals = [9998, 9999, 10000, 10001], s = '<line x1="20" y1="80" x2="380" y2="80" stroke="' + INK + '" stroke-width="3"/>';
    vals.forEach(function (v, i) {
      var x = 60 + i * 93, on = v === 9999 || v === 10000;
      s += '<line x1="' + x + '" y1="70" x2="' + x + '" y2="90" stroke="' + INK + '" stroke-width="3"/>' + num(x, 120, F(v), 22, on ? INK : MUTED);
    });
    s += '<path d="M153,64 Q200,18 247,64" fill="none" stroke="' + GREEN + '" stroke-width="4"/><path d="M233,58 L247,64 L240,50" fill="none" stroke="' + GREEN + '" stroke-width="4" stroke-linecap="round"/>' + num(200, 30, '+1', 24, GREEN);
    return s + num(170, 186, '9 999 &lt; 10 000', 30, INK) + tick(300, 160);
  })(), 210);

  /* ---------- chain 2: rounding to the hundred thousands ---------- */
  var picRoundDown = card(M.lineSvg(3420000, HP, { y: 8, arrow: true, result: true }), 160);
  var picRoundUp = card(M.lineSvg(3452000, HP, { y: 8, arrow: true, result: true }), 160);
  var picDigitRule = card((function () {
    var r = digitsRow(3452000, 200, 62, 46, function (i) { return i === 2 ? RED : INK; });
    var x4 = r.x[1], x5 = r.x[2];
    return '<rect x="' + (x4 - 20) + '" y="20" width="40" height="56" rx="6" fill="' + HI + '" stroke="#ca8a04" stroke-width="3"/>' + r.svg +
      arrow(x5, 84, x5, 108, RED, 4) + T(x5 + 6, 134, 'chữ số 5: làm tròn lên', 'digit 5: round up', { size: 22, weight: 800, fill: RED }) +
      num(200, 206, '3 500 000', 40, GREEN);
  })(), 226);
  var picZones = card(M.lineSvg(3400000, HP, { y: 34, pins: [], digits: true }) +
    T(135, 36, 'xuống', 'down', { size: 24, weight: 800, fill: BLUE }) + T(265, 36, 'lên', 'up', { size: 24, weight: 800, fill: ORANGE }), 180);

  var picLastDigit = card(M.lineSvg(2130009, HP, { y: 4, arrow: true, result: true }) +
    num(92, 198, '2 200 000', 28, RED) + cross(164, 176, 0.7) + num(268, 198, '2 100 000', 28, GREEN) + tick(340, 182, 0.7), 218);
  var picCarry = card(M.lineSvg(2960000, HP, { y: 4, arrow: true, result: true }) +
    T(200, 176, '9 trăm nghìn + 1 trăm nghìn = 1 triệu', '9 + 1 hundred thousands = 1 million', { size: 22, weight: 800, fill: INK }) +
    num(200, 232, '2 960 000 → 3 000 000', 28, GREEN), 248);
  var picCheckRound = card(M.lineSvg(7250000, HP, { y: 8 }), 160);

  /* ---------- chain 3: the natural numbers ---------- */
  function ray(y, from, count, x0, step, extra) {
    var s = '<line x1="' + (x0 - 16) + '" y1="' + y + '" x2="388" y2="' + y + '" stroke="' + INK + '" stroke-width="3"/><path d="M376,' + (y - 9) + ' L390,' + y + ' L376,' + (y + 9) + '" fill="none" stroke="' + INK + '" stroke-width="3" stroke-linejoin="round"/>';
    for (var i = 0; i < count; i++) {
      var x = x0 + i * step;
      s += '<circle class="ray-dot" data-value="' + (from + i) + '" cx="' + x + '" cy="' + y + '" r="6" fill="' + (i === 0 ? RED : BLUE) + '"/>' + num(x, y + 34, String(from + i), 22, i === 0 ? RED : INK);
    }
    return s + (extra || '');
  }
  var picRay = card(num(200, 52, '0; 1; 2; 3; 4; …', 32, INK) + ray(100, 0, 11, 30, 30) + num(366, 134, '…', 24, MUTED), 160);
  function nbBox(x, y, w, n, colour) {
    return '<rect class="nb-box" data-value="' + n + '" x="' + x + '" y="' + y + '" width="' + w + '" height="52" rx="10" fill="#fff" stroke="' + colour + '" stroke-width="4"/>' + num(x + w / 2, y + 37, F(n), 28, colour);
  }
  var picNeighbors = card(nbBox(120, 14, 160, 1000000, INK) +
    arrow(150, 72, 100, 120, BLUE, 4) + num(98, 98, '−1', 24, BLUE) + arrow(250, 72, 300, 120, ORANGE, 4) + num(304, 98, '+1', 24, ORANGE) +
    nbBox(20, 126, 160, 999999, BLUE) + nbBox(220, 126, 160, 1000001, ORANGE) +
    T(100, 208, 'số liền trước', 'number before', { size: 22, weight: 800, fill: BLUE }) + T(300, 208, 'số liền sau', 'next number', { size: 22, weight: 800, fill: ORANGE }), 244);
  var picNoEnd = card(nbBox(100, 12, 200, 9999999, INK) + arrow(200, 70, 200, 100, GREEN, 4) + num(232, 92, '+1', 24, GREEN) +
    nbBox(100, 106, 200, 10000000, INK) + arrow(200, 164, 200, 194, GREEN, 4) + num(232, 186, '+1', 24, GREEN) + num(200, 226, '…', 36, MUTED), 240);
  var picZero = card(ray(96, 0, 6, 120, 48) +
    '<circle cx="52" cy="96" r="20" fill="#fff" stroke="' + MUTED + '" stroke-width="3" stroke-dasharray="5 4"/>' + num(52, 105, '?', 24, MUTED) + cross(37, 81, 1) +
    T(200, 36, 'trước số 0 không có số nào', 'nothing comes before 0', { size: 22, weight: 800, fill: RED }), 160);

  /* ---------- summary map ---------- */
  var figMap = (function () {
    var s = '<svg viewBox="0 0 400 670" xmlns="http://www.w3.org/2000/svg"><rect width="400" height="670" fill="#f8fafc"/>';
    s += '<rect x="70" y="10" width="260" height="56" rx="28" fill="#ede9fe" stroke="#7c3aed" stroke-width="4"/>' + T(200, 36, 'So sánh và làm tròn', 'Compare and round', { size: 22, weight: 800, fill: '#6d28d9' });
    function panel(y, title, inner, stroke) {
      return '<rect x="10" y="' + y + '" width="380" height="134" rx="16" fill="#fff" stroke="' + stroke + '" stroke-width="3"/>' + T(200, y + 30, title[0], title[1], { size: 22, weight: 800, fill: INK }) + inner;
    }
    s += panel(78, ['Nhiều chữ số hơn thì lớn hơn', 'More digits: bigger'], num(200, 182, '9 999 &lt; 10 000', 36, INK), BLUE);
    s += panel(226, ['So từ trái sang phải', 'Compare from the left'],
      '<text x="200" y="330" text-anchor="middle" font-size="34" font-weight="800" fill="' + INK + '">3<tspan fill="' + RED + '">5</tspan>2 000 &gt; 3<tspan fill="' + RED + '">2</tspan>5 000</text>', RED);
    s += panel(374, ['Làm tròn: nhìn hàng liền sau', 'Round: look at the next place'],
      '<text x="200" y="478" text-anchor="middle" font-size="30" font-weight="800" fill="' + INK + '">3 4<tspan fill="' + RED + '">5</tspan>2 000 → <tspan fill="' + GREEN + '">3 500 000</tspan></text>', GREEN);
    s += panel(522, ['Dãy số tự nhiên kéo dài mãi', 'Natural numbers never end'], num(200, 626, '0; 1; 2; 3; …', 36, INK), ORANGE);
    return s + '</svg>';
  })();

  function q(vi, en) { return { vi: vi, en: en }; }
  function search(text) { return 'https://www.youtube.com/results?search_query=' + encodeURIComponent(text); }

  KL.registerLesson({
    id: 'm4-compare-round',
    version: 3,
    minutes: 25,
    summary: q('9 999 hay 10 000, số nào lớn hơn? Con sẽ học cách so sánh, làm tròn số lớn và làm quen với dãy số tự nhiên.', '9 999 or 10 000: which is bigger? Learn to compare and round big numbers, and meet the natural numbers.'),

    terms: [
      { vi: 'so sánh', en: 'compare', note: q('tìm xem số nào lớn hơn, bé hơn hay hai số bằng nhau, rồi viết dấu >, < hoặc =', 'find which number is bigger, smaller, or if they are equal; write >, < or =') },
      { vi: 'làm tròn số', en: 'rounding', note: q('thay một số bằng số tròn gần số đó nhất, ví dụ 3 452 000 thành 3 500 000', 'swap a number for the nearest round number, like 3 452 000 to 3 500 000') },
      { vi: 'làm tròn lên', en: 'round up', note: q('khi chữ số hàng liền sau từ 5 trở lên, thêm 1 vào hàng làm tròn', 'the next digit is 5 or more: add 1 to the rounding place') },
      { vi: 'làm tròn xuống', en: 'round down', note: q('khi chữ số hàng liền sau bé hơn 5, giữ nguyên hàng làm tròn', 'the next digit is less than 5: keep the rounding place as it is') },
      { vi: 'số tự nhiên', en: 'natural number', note: q('các số 0, 1, 2, 3, …', 'the numbers 0, 1, 2, 3, ...') },
      { vi: 'dãy số tự nhiên', en: 'sequence of natural numbers', note: q('các số tự nhiên xếp từ bé đến lớn: 0; 1; 2; 3; …', 'the natural numbers in order from smallest: 0; 1; 2; 3; ...') },
      { vi: 'số liền sau', en: 'next number', note: q('số lớn hơn số đã cho 1 đơn vị', 'the number 1 more than the given number') },
      { vi: 'số liền trước', en: 'number before', note: q('số bé hơn số đã cho 1 đơn vị', 'the number 1 less than the given number') },
      { vi: 'tia số', en: 'number line', note: q('đường thẳng có các vạch, số xếp từ bé bên trái đến lớn bên phải', 'a line with marks; numbers go from small (left) to big (right)') }
    ],

    videos: [
      { kind: 'video', lang: 'vi', source: 'Học trực tuyến OLM', verified: '2026-12-16',
        title: { vi: 'Cách làm tròn số lớn đến hàng trăm nghìn', en: 'Rounding large numbers to the nearest hundred thousand' },
        url: 'https://www.youtube.com/watch?v=mi9QhkekSUE' },
      { kind: 'video', lang: 'vi', source: 'Học trực tuyến OLM', verified: '2026-12-16',
        title: { vi: 'So sánh và sắp xếp các số có nhiều chữ số', en: 'Comparing and ordering multi-digit numbers' },
        url: 'https://www.youtube.com/watch?v=Vf1BYfA68cg' },
      { kind: 'video', lang: 'vi', source: 'VioEdu TV', verified: '2026-12-16',
        title: { vi: 'Mẹo so sánh nhanh hai số có nhiều chữ số', en: 'Quick tips for comparing two multi-digit numbers' },
        url: 'https://www.youtube.com/watch?v=GQpqTlbb7eA' },
      { kind: 'search', lang: 'en', source: 'YouTube',
        title: q('Làm tròn số lớn trên tia số (tiếng Anh)', 'Rounding large numbers on a number line (English)'),
        url: search('rounding large numbers number line grade 4') },
      { kind: 'search', lang: 'en', source: 'YouTube',
        title: q('So sánh số lớn theo giá trị hàng (tiếng Anh)', 'Comparing large numbers with place value (English)'),
        url: search('comparing multi-digit numbers place value grade 4') }
    ],

    steps: {
      hook: {
        scenario: q('Nam nói: “9 999 lớn hơn 10 000, vì 9 lớn hơn 1.” Lan lắc đầu, bảo Nam nói sai rồi.', 'Nam says: “9 999 is bigger than 10 000, because 9 is bigger than 1.” Lan shakes her head and says Nam is wrong.'),
        figure: { svg: picHook, alt: q('Hai tấm thẻ ghi 9 999 và 10 000, giữa là dấu hỏi. Bên dưới là hai bạn Nam và Lan.', 'Two cards show 9 999 and 10 000 with a question mark between them. Nam and Lan stand below.') },
        prompt: q('Con nghĩ số nào lớn hơn?', 'Which number do you think is bigger?'),
        options: [
          { text: q('9 999', '9 999') },
          { text: q('10 000', '10 000') },
          { text: q('Hai số bằng nhau', 'They are equal') }
        ],
        answer: 1,
        reveal: q('Lan nói đúng, 10 000 lớn hơn. Số 9 999 thêm 1 nữa mới được 10 000.\nNam chỉ nhìn chữ số đầu tiên mà quên đếm xem mỗi số có mấy chữ số. Hôm nay con sẽ học cách so sánh cho chắc chắn.', 'Lan is right: 10 000 is bigger. You must add 1 to 9 999 to reach 10 000.\nNam only looked at the first digit and forgot to count how many digits each number has. Today you will learn a sure way to compare.')
      },

      explore: {
        intro: q('Đây là **tia số làm tròn**. Chấm đỏ là số của con, hai vạch đậm là hai mốc tròn. Con bấm các nút để đổi số rồi bấm **Làm tròn**.', 'This is the **rounding number line**. The red dot is your number; the two thick marks are round numbers. Change the number with the buttons, then press **Round**.'),
        widget: 'm4-compare-round/round-line',
        tasks: [
          { id: 'round-3452', auto: true, text: q('Con chọn hàng trăm nghìn, bấm số 3 452 000 rồi bấm Làm tròn. Chấm đỏ trượt về mốc nào?', 'Choose hundred thousands, press 3 452 000, then Round. Which mark does the red dot slide to?') },
          { id: 'middle', auto: true, text: q('Con bấm các nút cộng, trừ để chấm đỏ đứng đúng điểm giữa rồi bấm Làm tròn. Số đó làm tròn lên hay xuống?', 'Use the plus and minus buttons to put the red dot exactly on the middle, then Round. Does it go up or down?') },
          { id: 'carry-2960', auto: true, text: q('Con làm tròn 2 960 000 đến hàng trăm nghìn. Vì sao kết quả có chữ số 3 ở hàng triệu?', 'Round 2 960 000 to the hundred thousands. Why does the answer have a 3 in the millions place?') },
          { id: 'compare-9999', auto: true, text: q('Con chuyển sang chế độ So sánh rồi chọn cặp 9 999 và 10 000. Số nào lớn hơn?', 'Switch to Compare and choose 9 999 and 10 000. Which is bigger?') },
          { id: 'make-equal', auto: true, text: q('Con chạm vào các ô để đổi chữ số cho đến khi hai số bằng nhau.', 'Tap the boxes to change digits until the two numbers are equal.') }
        ]
      },

      why: {
        blocks: [
          { type: 'chain', title: q('So sánh hai số', 'Comparing two numbers'), items: [
            { svg: picDigitsCount, alt: q('9 999 có 4 ô chữ số, 10 000 có 5 ô chữ số, xếp thẳng cột từ bên phải. 9 999 < 10 000.', '9 999 fills 4 digit boxes, 10 000 fills 5, lined up from the right. 9 999 < 10 000.'),
              text: q('Số nào có nhiều chữ số hơn thì số đó lớn hơn.', 'The number with more digits is bigger.') },
            { svg: picColumns, alt: q('352 000 viết trên 325 000 theo cột. Hàng trăm nghìn đều là 3. Hàng chục nghìn tô vàng: 5 > 2.', '352 000 above 325 000 in columns. Both hundred thousands digits are 3. The ten thousands column is yellow: 5 > 2.'),
              text: q('Cùng số chữ số thì so từng cặp, từ trái sang phải.', 'Same number of digits: compare pair by pair, from the left.') },
            { svg: picOnLine, alt: q('Tia số từ 300 000 đến 400 000. Chấm xanh 325 000 ở bên trái chấm đỏ 352 000.', 'A number line from 300 000 to 400 000. The blue dot 325 000 is left of the red dot 352 000.'),
              text: q('Trên tia số, số lớn hơn nằm bên phải.', 'On a number line, the bigger number is further right.') }
          ] },
          { type: 'check', question: { id: 'c-compare', type: 'mcq',
            prompt: q('Con điền dấu nào vào chỗ trống: 4 560 000 … 4 506 000?', 'Which sign goes in the gap: 4 560 000 … 4 506 000?'),
            figure: { svg: card(M.columnsSvg(4560000, 4506000, { y: 12, hi: false }), 152), alt: q('4 560 000 viết trên 4 506 000 theo cột.', '4 560 000 above 4 506 000 in columns.') },
            options: [
              { text: q('>', '>'), correct: true, feedback: q('Con so đúng rồi. Hai số đều có 7 chữ số, hàng triệu và hàng trăm nghìn giống nhau. Đến hàng chục nghìn thì 6 > 0.', 'Right. Both have 7 digits. Millions and hundred thousands match; at the ten thousands, 6 > 0.') },
              { text: q('<', '<'), feedback: q('Chắc con nhìn chữ số 6 ở hàng nghìn của số sau rồi. Hàng chục nghìn đứng trước đã khác nhau, 6 > 0.', 'You looked at the 6 in the thousands place of the second number. The ten thousands come first and already differ: 6 > 0.') },
              { text: q('=', '='), feedback: q('Hai số có cùng các chữ số 4, 5, 6 nhưng xếp ở hàng khác nhau, nên không bằng nhau.', 'Both use the digits 4, 5, 6, but in different places, so they are not equal.') }
            ],
            explain: q('Viết thẳng cột rồi so từ trái sang phải. Hàng đầu tiên khác nhau cho biết số nào lớn hơn.', 'Line them up and compare from the left. The first place that differs decides.') } },
          { type: 'callout', kind: 'myth', text: q('**“9 999 > 10 000 vì 9 lớn hơn 1.”** Sai rồi. 9 999 có 4 chữ số, 10 000 có 5 chữ số. 9 999 thêm 1 mới được 10 000.', '**“9 999 > 10 000 because 9 is bigger than 1.”** Wrong. 9 999 has 4 digits and 10 000 has 5. You add 1 to 9 999 to get 10 000.') },
          { type: 'figure', svg: pic9999,
            alt: q('Tia số có 9 998, 9 999, 10 000, 10 001. Một bước nhảy +1 đi từ 9 999 sang 10 000. Dưới là 9 999 < 10 000 có dấu đúng.', 'A number line with 9 998, 9 999, 10 000, 10 001. A +1 jump goes from 9 999 to 10 000. Below: 9 999 < 10 000 with a tick.') },
          { type: 'chain', title: q('Làm tròn đến hàng trăm nghìn', 'Rounding to the hundred thousands'), items: [
            { svg: picRoundDown, alt: q('Tia số từ 3 400 000 đến 3 500 000. Chấm đỏ 3 420 000 ở nửa bên trái, mũi tên xanh chỉ về 3 400 000.', 'A number line from 3 400 000 to 3 500 000. The red dot 3 420 000 is in the left half; a green arrow points to 3 400 000.'),
              text: q('3 420 000 gần mốc 3 400 000 hơn, nên làm tròn xuống.', '3 420 000 is closer to 3 400 000, so round down.') },
            { svg: picRoundUp, alt: q('Chấm đỏ 3 452 000 đã qua điểm giữa 3 450 000, mũi tên xanh chỉ về 3 500 000.', 'The red dot 3 452 000 is past the middle 3 450 000; a green arrow points to 3 500 000.'),
              text: q('3 452 000 đã qua điểm giữa, nên làm tròn lên.', '3 452 000 is past the middle, so round up.') },
            { svg: picDigitRule, alt: q('Số 3 452 000: chữ số 4 ở hàng trăm nghìn tô vàng, chữ số 5 ở hàng chục nghìn màu đỏ. Kết quả 3 500 000.', '3 452 000: the 4 in the hundred thousands is yellow, the 5 in the ten thousands is red. Result: 3 500 000.'),
              text: q('Làm tròn đến hàng trăm nghìn thì nhìn chữ số hàng chục nghìn.', 'To round to the hundred thousands, look at the ten thousands digit.') },
            { svg: picZones, alt: q('Đoạn tia số chia 10 phần ghi chữ số 0 đến 9. Phần 0 đến 4 màu xanh (xuống), phần 5 đến 9 màu cam (lên).', 'The line is cut into 10 parts marked 0 to 9. Parts 0 to 4 are blue (down), 5 to 9 are orange (up).'),
              text: q('Chữ số 0 đến 4 thì xuống, 5 đến 9 thì lên.', 'Digits 0 to 4 go down, 5 to 9 go up.') }
          ] },
          { type: 'check', question: { id: 'c-round', type: 'mcq',
            prompt: q('Làm tròn số 7 250 000 đến hàng trăm nghìn thì được số nào?', 'Round 7 250 000 to the hundred thousands.'),
            figure: { svg: picCheckRound, alt: q('Tia số từ 7 200 000 đến 7 300 000, chấm đỏ 7 250 000 đứng đúng điểm giữa.', 'A number line from 7 200 000 to 7 300 000; the red dot 7 250 000 is exactly on the middle.') },
            options: [
              { text: q('7 300 000', '7 300 000'), correct: true, feedback: q('Chính xác. Chữ số hàng chục nghìn là 5, từ 5 trở lên thì làm tròn lên.', 'Yes! The ten thousands digit is 5; 5 or more rounds up.') },
              { text: q('7 200 000', '7 200 000'), feedback: q('Số này đứng đúng điểm giữa, chữ số hàng chục nghìn là 5. Gặp 5 thì làm tròn lên chứ không xuống.', 'It is exactly in the middle; the ten thousands digit is 5. A 5 rounds up, not down.') },
              { text: q('7 000 000', '7 000 000'), feedback: q('Con làm tròn đến hàng triệu mất rồi. Đề hỏi làm tròn đến hàng trăm nghìn.', 'That rounds to the millions. The question asks for the hundred thousands.') }
            ],
            explain: q('Chữ số hàng liền sau là 5 thì làm tròn lên.', 'If the next digit is 5, round up.') } },
          { type: 'callout', kind: 'myth', text: q('**“Làm tròn là nhìn chữ số cuối cùng.”** Sai. Làm tròn 2 130 009 đến hàng trăm nghìn thì nhìn chữ số hàng chục nghìn là 3, nên được 2 100 000.', '**“To round, look at the last digit.”** No. To round 2 130 009 to the hundred thousands, look at the ten thousands digit, 3, so you get 2 100 000.') },
          { type: 'figure', svg: picLastDigit,
            alt: q('Chấm đỏ 2 130 009 ở nửa trái của đoạn 2 100 000 đến 2 200 000. 2 200 000 bị gạch, 2 100 000 có dấu đúng.', 'The red dot 2 130 009 is in the left half between 2 100 000 and 2 200 000. 2 200 000 is crossed out; 2 100 000 has a tick.') },
          { type: 'callout', kind: 'myth', text: q('**“2 960 000 làm tròn đến hàng trăm nghìn là 2 000 000.”** Sai. Phải làm tròn lên. 9 trăm nghìn thêm 1 là 1 triệu, nên được 3 000 000.', '**“2 960 000 to the hundred thousands is 2 000 000.”** Wrong. It rounds up: 9 hundred thousands plus 1 make 1 million, so the answer is 3 000 000.') },
          { type: 'figure', svg: picCarry,
            alt: q('Chấm đỏ 2 960 000 ở nửa phải của đoạn 2 900 000 đến 3 000 000, mũi tên chỉ về 3 000 000. 9 trăm nghìn thêm 1 trăm nghìn là 1 triệu.', 'The red dot 2 960 000 is in the right half between 2 900 000 and 3 000 000; the arrow points to 3 000 000. 9 hundred thousands plus 1 make 1 million.') },
          { type: 'chain', title: q('Dãy số tự nhiên', 'The natural numbers'), items: [
            { svg: picRay, alt: q('Tia số có các chấm 0, 1, 2, …, 10 cách đều nhau, mũi tên đi tiếp sang phải.', 'A number line with evenly spaced dots 0, 1, 2, ..., 10 and an arrow going on to the right.'),
              text: q('Các số tự nhiên xếp từ bé đến lớn là dãy số tự nhiên.', 'The natural numbers in order from smallest make the sequence of natural numbers.') },
            { svg: picNeighbors, alt: q('Ở giữa là 1 000 000. Bớt 1 được 999 999, là số liền trước. Thêm 1 được 1 000 001, là số liền sau.', '1 000 000 in the middle. Take 1 away: 999 999, the number before. Add 1: 1 000 001, the next number.'),
              text: q('Thêm 1 được số liền sau, bớt 1 được số liền trước.', 'Add 1 to get the next number; take 1 away to get the one before.') },
            { svg: picNoEnd, alt: q('9 999 999 thêm 1 được 10 000 000, thêm 1 nữa, cứ thế mãi.', '9 999 999 plus 1 is 10 000 000, plus 1 again, and so on forever.'),
              text: q('Số nào thêm 1 cũng lớn hơn, nên không có số lớn nhất.', 'Any number plus 1 is bigger, so there is no biggest number.') },
            { svg: picZero, alt: q('Tia số bắt đầu từ 0. Bên trái số 0 là một ô dấu hỏi bị gạch.', 'A number line starting at 0. Left of 0 is a crossed-out question mark.'),
              text: q('Trước 0 không có số tự nhiên nào, nên 0 là số bé nhất.', 'No natural number comes before 0, so 0 is the smallest.') }
          ] },
          { type: 'check', question: { id: 'c-next', type: 'mcq',
            prompt: q('Số liền sau của 99 999 là số nào?', 'What is the next number after 99 999?'),
            options: [
              { text: q('100 000', '100 000'), correct: true, feedback: q('Giỏi lắm. 99 999 thêm 1 được 100 000, số mới có 6 chữ số.', 'Well done! 99 999 plus 1 is 100 000, a number with 6 digits.') },
              { text: q('99 998', '99 998'), feedback: q('99 998 là số liền trước, vì con bớt đi 1 rồi. Số liền sau phải thêm 1.', '99 998 is the number before: you took 1 away. The next number is 1 more.') },
              { text: q('10 000', '10 000'), feedback: q('10 000 còn bé hơn 99 999. Số liền sau phải lớn hơn 1 đơn vị, nên phải có 6 chữ số.', '10 000 is smaller than 99 999. The next number is 1 more, so it has 6 digits.') }
            ],
            explain: q('Số liền sau = số đó thêm 1.', 'Next number = the number plus 1.') } },
          { type: 'callout', kind: 'myth', text: q('**“Có một số tự nhiên lớn nhất.”** Không có đâu. Con nghĩ ra số nào thật lớn thì thêm 1 vẫn được số lớn hơn. Dãy số tự nhiên kéo dài mãi.', '**“There is a biggest natural number.”** There is not. Think of any huge number: add 1 and you get a bigger one. The natural numbers go on forever.') }
        ]
      },

      summary: {
        figure: { svg: figMap,
          alt: q('Sơ đồ So sánh và làm tròn gồm bốn ô. Nhiều chữ số hơn thì lớn hơn: 9 999 < 10 000. So từ trái sang phải: 352 000 > 325 000. Làm tròn: nhìn hàng liền sau, 3 452 000 thành 3 500 000. Dãy số tự nhiên kéo dài mãi: 0; 1; 2; 3; …', 'A map in four panels. More digits: bigger, 9 999 < 10 000. Compare from the left: 352 000 > 325 000. Round: look at the next place, 3 452 000 becomes 3 500 000. Natural numbers never end: 0; 1; 2; 3; ...'),
          caption: q('Cả bài trong một hình.', 'The whole lesson in one picture.') },
        keyPoints: [
          { svg: picDigitsCount, alt: q('9 999 có 4 chữ số, 10 000 có 5 chữ số.', '9 999 has 4 digits, 10 000 has 5.'), text: q('Nhiều chữ số hơn thì lớn hơn.', 'More digits means bigger.') },
          { svg: picColumns, alt: q('352 000 và 325 000 thẳng cột, khác nhau đầu tiên ở hàng chục nghìn.', '352 000 and 325 000 in columns; they first differ at the ten thousands.'), text: q('So từng hàng, từ trái sang phải.', 'Compare place by place, from the left.') },
          { svg: picDigitRule, alt: q('3 452 000 làm tròn đến hàng trăm nghìn được 3 500 000.', '3 452 000 rounded to the hundred thousands is 3 500 000.'), text: q('Làm tròn: nhìn chữ số hàng liền sau.', 'To round, look at the next digit.') },
          { svg: picZones, alt: q('Chữ số 0 đến 4 làm tròn xuống, 5 đến 9 làm tròn lên.', 'Digits 0 to 4 round down, 5 to 9 round up.'), text: q('0 đến 4 xuống, 5 đến 9 lên.', '0 to 4 down, 5 to 9 up.') },
          { svg: picNoEnd, alt: q('Thêm 1 mãi, dãy số không dừng.', 'Keep adding 1: the numbers never stop.'), text: q('Không có số tự nhiên lớn nhất.', 'There is no biggest natural number.') },
          { svg: picZero, alt: q('Trước số 0 không có số tự nhiên nào.', 'No natural number comes before 0.'), text: q('Số 0 là số tự nhiên bé nhất.', '0 is the smallest natural number.') }
        ],
        links: [
          { lesson: 'm4-big-numbers', note: q('Ở bài trước con đã biết hàng, lớp và giá trị của từng chữ số. Nhờ vậy con mới so được từng hàng từ trái sang phải và biết chữ số nào cần nhìn khi làm tròn.', 'In the last lesson you learned places, periods and the value of each digit. That is why you can compare place by place from the left and know which digit to look at when rounding.') }
        ]
      },

      practice: {
        questions: [
          { id: 'p-more-digits', type: 'mcq', kind: 'explain',
            prompt: q('98 765 hay 102 345, số nào lớn hơn?', 'Which is bigger: 98 765 or 102 345?'),
            options: [
              { text: q('102 345', '102 345'), correct: true, feedback: q('Chuẩn rồi. 102 345 có 6 chữ số, 98 765 chỉ có 5 chữ số, nên 102 345 lớn hơn.', 'Yes! 102 345 has 6 digits and 98 765 has only 5, so 102 345 is bigger.') },
              { text: q('98 765', '98 765'), feedback: q('Con thấy 9 lớn hơn 1 nên chọn số này, nhưng phải đếm số chữ số trước đã. 98 765 chỉ có 5 chữ số thôi.', 'You saw that 9 is bigger than 1. But count the digits first: 98 765 has only 5.') },
              { text: q('Không so được', 'You cannot compare them'), feedback: q('Hai số khác số chữ số vẫn so được. Số nào nhiều chữ số hơn thì lớn hơn.', 'Numbers with different lengths can still be compared: the one with more digits is bigger.') }
            ],
            explain: q('Con đếm số chữ số trước, số có 6 chữ số lớn hơn số có 5 chữ số.', 'Count the digits first: 6 digits beat 5 digits.') },

          { id: 'p-first-diff', type: 'mcq', kind: 'explain',
            prompt: q('So sánh 5 307 200 và 5 370 200. Hai số khác nhau đầu tiên ở hàng nào?', 'Compare 5 307 200 and 5 370 200. In which place do they first differ?'),
            figure: { svg: card(M.columnsSvg(5307200, 5370200, { y: 12, hi: false }), 152), alt: q('5 307 200 viết trên 5 370 200 theo cột.', '5 307 200 above 5 370 200 in columns.') },
            options: [
              { text: q('hàng chục nghìn', 'ten thousands'), correct: true, feedback: q('Hay lắm. Hàng triệu đều là 5, hàng trăm nghìn đều là 3. Đến hàng chục nghìn thì 0 khác 7, nên 5 307 200 < 5 370 200.', 'Great! Millions are both 5, hundred thousands both 3; at the ten thousands 0 and 7 differ, so 5 307 200 < 5 370 200.') },
              { text: q('hàng trăm nghìn', 'hundred thousands'), feedback: q('Hàng trăm nghìn của hai số đều là chữ số 3, chưa khác nhau. Con so tiếp sang hàng bên phải.', 'Both hundred thousands digits are 3: no difference yet. Move one place to the right.') },
              { text: q('hàng nghìn', 'thousands'), feedback: q('Hàng nghìn cũng khác nhau (7 và 0), nhưng có một hàng cao hơn đã khác trước rồi. So từ trái sang phải nhé.', 'The thousands differ too (7 and 0), but a higher place differs first. Compare from the left.') },
              { text: q('hàng triệu', 'millions'), feedback: q('Hàng triệu của hai số đều là 5. Chữ số giống nhau thì chưa biết được số nào lớn hơn.', 'Both millions digits are 5. Equal digits do not decide anything.') }
            ],
            explain: q('So từng cặp chữ số từ trái sang phải. Cặp đầu tiên khác nhau cho biết số nào lớn hơn.', 'Compare digit pairs from the left. The first pair that differs decides.') },

          { id: 'p-order', type: 'order', kind: 'explain',
            prompt: q('Xếp các số theo thứ tự từ bé đến lớn.', 'Put the numbers in order from smallest to biggest.'),
            items: [
              { text: q('9 980', '9 980') },
              { text: q('76 050', '76 050') },
              { text: q('76 500', '76 500') },
              { text: q('765 000', '765 000') }
            ],
            wrongFeedback: q('Con đếm số chữ số trước. Số có 4 chữ số bé nhất, số có 6 chữ số lớn nhất. Hai số có 5 chữ số thì so từ trái sang phải.', 'Count digits first: the 4-digit number is smallest, the 6-digit one biggest. For the two 5-digit numbers, compare from the left.'),
            explain: q('9 980 < 76 050 < 76 500 < 765 000.', '9 980 < 76 050 < 76 500 < 765 000.') },

          { id: 'p-carry-error', type: 'mcq', kind: 'find-error',
            prompt: q('Hà làm tròn 2 960 000 đến hàng trăm nghìn và được 2 000 000. Hà sai ở đâu?', 'Ha rounds 2 960 000 to the hundred thousands and gets 2 000 000. What went wrong?'),
            options: [
              { text: q('Quên nhớ 1 sang hàng triệu', 'Forgot to carry 1 to the millions'), correct: true, feedback: q('Con tìm đúng lỗi rồi. Chữ số hàng chục nghìn là 6 nên phải làm tròn lên. 9 trăm nghìn thêm 1 là 10 trăm nghìn, tức 1 triệu, nên kết quả là 3 000 000.', 'Spot on. The 6 says round up; 9 hundred thousands plus 1 is 10, that is 1 million, so the answer is 3 000 000.') },
              { text: q('Hà làm đúng, không sai gì', 'Ha is right, nothing is wrong'), feedback: q('2 000 000 cách 2 960 000 rất xa. Mốc gần nhất là 3 000 000.', '2 000 000 is far from 2 960 000. The nearest mark is 3 000 000.') },
              { text: q('Phải làm tròn xuống 2 900 000', 'It should round down to 2 900 000'), feedback: q('Chữ số hàng chục nghìn là 6, từ 5 trở lên nên phải làm tròn lên chứ không xuống.', 'The ten thousands digit is 6, which is 5 or more, so it rounds up, not down.') }
            ],
            explain: q('2 960 000 nằm giữa 2 900 000 và 3 000 000, gần 3 000 000 hơn.', '2 960 000 lies between 2 900 000 and 3 000 000, closer to 3 000 000.') },

          { id: 'p-middle', type: 'mcq', kind: 'what-if',
            prompt: q('3 449 999 làm tròn đến hàng trăm nghìn được 3 400 000. Nếu thêm 1 thành 3 450 000 thì làm tròn được số nào?', '3 449 999 rounds to 3 400 000. If you add 1 to get 3 450 000, what does it round to?'),
            options: [
              { text: q('3 500 000', '3 500 000'), correct: true, feedback: q('Đúng vậy. 3 450 000 đứng đúng điểm giữa, chữ số hàng chục nghìn là 5 nên làm tròn lên.', 'Yes! 3 450 000 is exactly in the middle; its ten thousands digit is 5, so it rounds up.') },
              { text: q('3 400 000', '3 400 000'), feedback: q('Chỉ thêm 1 thôi nhưng chữ số hàng chục nghìn đã đổi từ 4 thành 5. Gặp 5 thì làm tròn lên.', 'Only 1 more, but the ten thousands digit changed from 4 to 5. A 5 rounds up.') },
              { text: q('3 450 000', '3 450 000'), feedback: q('Số 3 450 000 chưa tròn trăm nghìn. Làm tròn xong thì hàng chục nghìn phải là 0.', '3 450 000 is not a round hundred thousand yet. After rounding, the ten thousands digit must be 0.') }
            ],
            explain: q('Số đứng đúng điểm giữa hai mốc thì làm tròn lên.', 'The middle point between two marks rounds up.') },

          { id: 'p-classify', type: 'classify', kind: 'explain',
            prompt: q('Làm tròn mỗi số đến hàng trăm nghìn. Con xếp số đó vào đúng ô kết quả.', 'Round each number to the hundred thousands and put it in the right box.'),
            buckets: [ { id: 'r41', label: q('4 100 000', '4 100 000') }, { id: 'r42', label: q('4 200 000', '4 200 000') } ],
            items: [
              { text: q('4 120 000', '4 120 000'), bucket: 'r41', feedback: q('Chữ số hàng chục nghìn là 2, bé hơn 5, nên làm tròn xuống 4 100 000.', 'The ten thousands digit is 2, less than 5: down to 4 100 000.') },
              { text: q('4 149 999', '4 149 999'), bucket: 'r41', feedback: q('Chữ số hàng chục nghìn là 4, nên vẫn làm tròn xuống dù các chữ số sau toàn là 9.', 'The ten thousands digit is 4, so it rounds down even though the rest are 9s.') },
              { text: q('4 085 000', '4 085 000'), bucket: 'r41', feedback: q('Số này nằm giữa 4 000 000 và 4 100 000. Chữ số hàng chục nghìn là 8 nên làm tròn lên 4 100 000.', 'It lies between 4 000 000 and 4 100 000. The 8 says round up to 4 100 000.') },
              { text: q('4 150 000', '4 150 000'), bucket: 'r42', feedback: q('Số này đứng đúng điểm giữa, chữ số hàng chục nghìn là 5, nên làm tròn lên 4 200 000.', 'Exactly the middle: the ten thousands digit is 5, so up to 4 200 000.') },
              { text: q('4 199 000', '4 199 000'), bucket: 'r42', feedback: q('Chữ số hàng chục nghìn là 9, nên làm tròn lên 4 200 000.', 'The ten thousands digit is 9: up to 4 200 000.') },
              { text: q('4 236 000', '4 236 000'), bucket: 'r42', feedback: q('Số này lớn hơn 4 200 000. Chữ số hàng chục nghìn là 3, nên làm tròn xuống 4 200 000.', 'It is above 4 200 000. The ten thousands digit is 3: down to 4 200 000.') }
            ],
            explain: q('Chỉ cần nhìn chữ số hàng chục nghìn, 0 đến 4 thì xuống, 5 đến 9 thì lên.', 'Look only at the ten thousands digit: 0 to 4 down, 5 to 9 up.') },

          { id: 'p-next', type: 'numeric', kind: 'compute',
            prompt: q('Số liền sau của 999 999 là số nào?', 'What is the next number after 999 999?'),
            answer: 1000000, tolerance: 0,
            commonErrors: [
              { value: 999998, feedback: q('Đó là số liền trước. Số liền sau là thêm 1, không phải bớt 1.', 'That is the number before. The next number is 1 more, not 1 less.') },
              { value: 100000, feedback: q('Con viết thiếu một chữ số 0. 999 999 thêm 1 được 1 triệu, có 7 chữ số.', 'One zero is missing. 999 999 plus 1 is 1 million, with 7 digits.') },
              { value: 10000000, feedback: q('Con viết thừa một chữ số 0. 999 999 thêm 1 được 1 triệu, có 7 chữ số.', 'One zero too many. 999 999 plus 1 is 1 million, with 7 digits.') }
            ],
            wrongFeedback: q('Con thêm 1 vào hàng đơn vị. Mỗi hàng đủ 10 thì nhớ 1 sang hàng bên trái.', 'Add 1 to the ones. Each place that reaches 10 carries 1 to the left.'),
            explain: q('999 999 + 1 = 1 000 000.', '999 999 + 1 = 1 000 000.') },

          { id: 'p-biggest', type: 'mcq', kind: 'explain',
            prompt: q('Tú nói: “999 999 999 là số tự nhiên lớn nhất.” Tú nói đúng không?', 'Tu says: “999 999 999 is the biggest natural number.” Is Tu right?'),
            options: [
              { text: q('Sai, thêm 1 vẫn được số lớn hơn', 'No, adding 1 gives a bigger one'), correct: true, feedback: q('Con nghĩ đúng rồi. Số nào cũng có số liền sau, nên không có số tự nhiên lớn nhất.', 'Right. Every number has a next number, so there is no biggest natural number.') },
              { text: q('Đúng, vì số đó toàn chữ số 9', 'Yes, because it is all 9s'), feedback: q('Toàn chữ số 9 chỉ là số lớn nhất có 9 chữ số. Thêm 1 sẽ được số có 10 chữ số.', 'All 9s is only the biggest 9-digit number. Add 1 and you get a 10-digit number.') },
              { text: q('Đúng, vì không có hàng nào cao hơn', 'Yes, there is no higher place'), feedback: q('Hàng thì vẫn còn cao hơn nữa. Bảng hàng của con chỉ dừng ở hàng trăm triệu thôi, còn số thì không dừng.', 'There are higher places. Your place board just stops at hundred millions; numbers do not stop.') }
            ],
            explain: q('Thêm 1 vào số nào cũng được số liền sau, nên dãy số tự nhiên kéo dài mãi.', 'Adding 1 to any number gives the next one, so the natural numbers go on forever.') }
        ]
      },

      apply: {
        intro: q('Giá tiền, số dân hay quãng đường thường là những số lớn nên người ta hay so sánh và làm tròn. Con thử làm nhé.', 'Prices, populations and distances are often big numbers. People compare and round them all the time. Try these.'),
        questions: [
          { id: 'a-connect', type: 'mcq', kind: 'connect',
            figure: { svg: "<svg viewBox=\"0 0 400 421\" role=\"img\" aria-label=\"Sơ đồ nối đọc viết số có nhiều chữ số với so sánh hai số lớp triệu\"><rect x=\"14\" y=\"14\" width=\"372\" height=\"164\" rx=\"12\" fill=\"#EFF6FF\" stroke=\"#2563EB\" stroke-width=\"2\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"200\" text-anchor=\"middle\" fill=\"#1D4ED8\" font-weight=\"700\" y=\"48\" font-size=\"22\">Bài trước: Viết đúng hàng</text><text class=\"en\" x=\"200\" text-anchor=\"middle\" fill=\"#1D4ED8\" font-weight=\"700\" y=\"71\" font-size=\"18\">Earlier: Place-value writing</text></g><text x=\"200\" text-anchor=\"middle\" fill=\"#1E3A8A\" font-weight=\"700\" y=\"105\" font-size=\"24\">3 002 000  |  3 200 000</text><g class=\"bi-svg\"><text class=\"vi\" x=\"200\" text-anchor=\"middle\" fill=\"#334155\" y=\"137\" font-size=\"22\">Đổi chữ sang số theo từng lớp</text><text class=\"en\" x=\"200\" text-anchor=\"middle\" fill=\"#334155\" y=\"160\" font-size=\"18\">Write words into digits by period</text></g><path d=\"M200,184 L200,212 M193,203 L200,212 L207,203\" fill=\"none\" stroke=\"#64748B\" stroke-width=\"3.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><rect x=\"14\" y=\"218\" width=\"372\" height=\"189\" rx=\"12\" fill=\"#ECFDF5\" stroke=\"#059669\" stroke-width=\"2\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"200\" text-anchor=\"middle\" fill=\"#047857\" font-weight=\"700\" y=\"252\" font-size=\"22\">So sánh từ trái sang phải</text><text class=\"en\" x=\"200\" text-anchor=\"middle\" fill=\"#047857\" font-weight=\"700\" y=\"275\" font-size=\"18\">Compare left to right</text></g><g class=\"bi-svg\"><text class=\"vi\" x=\"200\" text-anchor=\"middle\" fill=\"#065F46\" font-weight=\"700\" y=\"309\" font-size=\"24\">Hàng trăm nghìn: 0 &lt; 2</text><text class=\"en\" x=\"200\" text-anchor=\"middle\" fill=\"#065F46\" font-weight=\"700\" y=\"334\" font-size=\"19\">Hundred-thousands: 0 &lt; 2</text></g><g class=\"bi-svg\"><text class=\"vi\" x=\"200\" text-anchor=\"middle\" fill=\"#047857\" y=\"366\" font-size=\"22\">3 002 000 bé hơn 3 200 000</text><text class=\"en\" x=\"200\" text-anchor=\"middle\" fill=\"#047857\" y=\"389\" font-size=\"18\">3 002 000 is less than 3 200 000</text></g></svg>", alt: {"vi":"Viết đúng từng lớp chữ số rồi so sánh từ hàng cao nhất sang phải giúp so sánh nhanh hai số lớn.","en":"Write each period cleanly in digits, then compare from the highest place to the right."} },
            prompt: q('Số “ba triệu không trăm linh hai nghìn” và số 3 200 000, số nào lớn hơn?', 'Which is bigger: “three million two thousand” or 3 200 000?'),
            options: [
              { text: q('3 200 000', '3 200 000'), correct: true, feedback: q('Con làm đúng rồi. “Ba triệu không trăm linh hai nghìn” viết là 3 002 000. Ở hàng trăm nghìn, 0 < 2 nên 3 200 000 lớn hơn.', 'Right. “Three million two thousand” is 3 002 000. At the hundred thousands, 0 < 2, so 3 200 000 is bigger.') },
              { text: q('Ba triệu không trăm linh hai nghìn', 'Three million two thousand'), feedback: q('Con viết số đó ra trước là 3 002 000, lớp nghìn là 002. Ở hàng trăm nghìn, 0 bé hơn 2.', 'Write it first: 3 002 000, the thousands period is 002. At the hundred thousands, 0 is less than 2.') },
              { text: q('Hai số bằng nhau', 'They are equal'), feedback: q('Hai số cùng có chữ số 3 và 2, nhưng chữ số 2 đứng ở hai hàng khác nhau: 3 002 000 và 3 200 000.', 'Both have a 3 and a 2, but the 2 stands in different places: 3 002 000 and 3 200 000.') }
            ],
            explain: q('Viết số theo từng lớp như bài trước, rồi so từ trái sang phải.', 'Write the number period by period, as in the last lesson, then compare from the left.') },

          { id: 'a-news', type: 'mcq', kind: 'real-world',
            prompt: q('Một thành phố có 1 236 000 người. Báo viết “khoảng 1 200 000 người”. Báo đã làm tròn đến hàng nào?', 'A city has 1 236 000 people. The paper says “about 1 200 000 people”. Which place did it round to?'),
            options: [
              { text: q('hàng trăm nghìn', 'hundred thousands'), correct: true, feedback: q('Chính xác. Chữ số hàng chục nghìn là 3, bé hơn 5, nên làm tròn xuống 1 200 000.', 'Exactly. The ten thousands digit is 3, less than 5, so it rounds down to 1 200 000.') },
              { text: q('hàng chục nghìn', 'ten thousands'), feedback: q('Làm tròn đến hàng chục nghìn thì được 1 240 000, vì chữ số hàng nghìn là 6.', 'To the ten thousands it would be 1 240 000, because the thousands digit is 6.') },
              { text: q('hàng triệu', 'millions'), feedback: q('Làm tròn đến hàng triệu thì được 1 000 000. Báo vẫn còn giữ chữ số 2 ở hàng trăm nghìn.', 'To the millions it would be 1 000 000. The paper still keeps the 2 in the hundred thousands.') }
            ],
            explain: q('1 200 000 là số tròn trăm nghìn gần 1 236 000 nhất.', '1 200 000 is the round hundred thousand nearest to 1 236 000.') },

          { id: 'a-bikes', type: 'mcq', kind: 'real-world',
            prompt: q('Xe đạp xanh giá 2 450 000 đồng, xe đạp đỏ giá 2 405 000 đồng. Xe nào rẻ hơn?', 'The blue bike costs 2 450 000 dong, the red bike 2 405 000 dong. Which is cheaper?'),
            options: [
              { text: q('Xe đỏ', 'The red bike'), correct: true, feedback: q('Giỏi quá. Hai giá cùng 7 chữ số. Đến hàng chục nghìn thì 0 < 5, nên 2 405 000 bé hơn.', 'Great! Both prices have 7 digits; at the ten thousands 0 < 5, so 2 405 000 is less.') },
              { text: q('Xe xanh', 'The blue bike'), feedback: q('Chắc con nhìn nhầm chữ số 5 ở giá xe đỏ rồi. Hàng chục nghìn đứng trước, xe xanh là 5 còn xe đỏ là 0.', 'Did you look at the 5 near the end of the red price? The ten thousands come first: blue has 5, red has 0.') },
              { text: q('Giá bằng nhau', 'Same price'), feedback: q('Hai giá có cùng các chữ số nhưng chữ số 5 và 0 đổi chỗ cho nhau, nên không bằng nhau.', 'The prices use the same digits, but the 5 and the 0 swap places, so they are not equal.') }
            ],
            explain: q('2 405 000 < 2 450 000 vì ở hàng chục nghìn 0 < 5.', '2 405 000 < 2 450 000 because at the ten thousands 0 < 5.') },

          { id: 'a-tv', type: 'numeric', kind: 'compute',
            prompt: q('Một chiếc ti vi giá 7 680 000 đồng. Làm tròn đến hàng trăm nghìn thì ti vi giá khoảng bao nhiêu đồng?', 'A TV costs 7 680 000 dong. Rounded to the hundred thousands, about how much is it?'),
            answer: 7700000, tolerance: 0, unit: q('đồng', 'dong'),
            commonErrors: [
              { value: 7600000, feedback: q('Chữ số hàng chục nghìn là 8, từ 5 trở lên nên phải làm tròn lên, không phải xuống.', 'The ten thousands digit is 8, which is 5 or more: round up, not down.') },
              { value: 8000000, feedback: q('Con làm tròn đến hàng triệu rồi. Đề hỏi hàng trăm nghìn.', 'That rounds to the millions. The question asks for the hundred thousands.') },
              { value: 7680000, feedback: q('Đây vẫn là giá cũ. Làm tròn đến hàng trăm nghìn thì các hàng sau phải là 0.', 'That is the same price. Rounded to the hundred thousands, the places after it must be 0.') }
            ],
            wrongFeedback: q('Con nhìn chữ số hàng chục nghìn của 7 680 000 rồi xem nên làm tròn lên hay xuống.', 'Look at the ten thousands digit of 7 680 000, then decide up or down.'),
            explain: q('Chữ số hàng chục nghìn là 8 nên làm tròn lên thành 7 700 000 đồng.', 'The ten thousands digit is 8, so round up: 7 700 000 dong.') }
        ],
        mission: q('Con tìm hai giá tiền lớn trên tờ quảng cáo hoặc hoá đơn, so sánh hai giá đó, rồi làm tròn từng giá đến hàng trăm nghìn và nói cho bố mẹ nghe.', 'Find two big prices on a flyer or a bill. Compare them, round each to the hundred thousands, and tell your parents.')
      },

      review: {
        cards: [
          { id: 'more-digits', front: q('Vì sao 10 000 lớn hơn 9 999?', 'Why is 10 000 bigger than 9 999?'),
            back: q('Vì 10 000 có 5 chữ số, còn 9 999 chỉ có 4 chữ số. Số nào nhiều chữ số hơn thì lớn hơn.', 'Because 10 000 has 5 digits and 9 999 has only 4. More digits means bigger.'),
            figure: { svg: picDigitsCount, alt: q('9 999 có 4 ô chữ số, 10 000 có 5 ô.', '9 999 fills 4 boxes, 10 000 fills 5.') } },
          { id: 'same-length', front: q('Hai số có cùng số chữ số thì so sánh thế nào?', 'How do you compare two numbers with the same number of digits?'),
            back: q('So từng cặp chữ số cùng hàng, từ trái sang phải. Cặp đầu tiên khác nhau cho biết số nào lớn hơn.', 'Compare digits in the same place, from the left. The first pair that differs tells you which is bigger.') },
          { id: 'round-look', front: q('Làm tròn đến hàng trăm nghìn thì nhìn chữ số nào?', 'To round to the hundred thousands, which digit do you look at?'),
            back: q('Chữ số hàng chục nghìn. Bé hơn 5 thì làm tròn xuống, từ 5 trở lên thì làm tròn lên.', 'The ten thousands digit. Less than 5: round down. 5 or more: round up.') },
          { id: 'round-carry', front: q('2 960 000 làm tròn đến hàng trăm nghìn được số nào? Vì sao?', 'What is 2 960 000 rounded to the hundred thousands? Why?'),
            back: q('3 000 000. Chữ số hàng chục nghìn là 6 nên làm tròn lên, 9 trăm nghìn thêm 1 thành 1 triệu.', '3 000 000. The 6 says round up; 9 hundred thousands plus 1 make 1 million.') },
          { id: 'round-middle', front: q('3 450 000 làm tròn đến hàng trăm nghìn được số nào?', 'What is 3 450 000 rounded to the hundred thousands?'),
            back: q('3 500 000. Số ở đúng điểm giữa thì làm tròn lên.', '3 500 000. A number exactly in the middle rounds up.') },
          { id: 'no-biggest', front: q('Có số tự nhiên lớn nhất không? Vì sao?', 'Is there a biggest natural number? Why?'),
            back: q('Không có. Thêm 1 vào số nào cũng được số lớn hơn.', 'No. Adding 1 to any number gives a bigger one.') },
          { id: 'smallest', front: q('Số tự nhiên bé nhất là số nào?', 'What is the smallest natural number?'),
            back: q('Số 0, vì không có số tự nhiên nào liền trước số 0.', '0, because no natural number comes before it.') },
          { id: 'neighbors', front: q('Số liền trước và số liền sau của 1 000 000 là số nào?', 'What are the numbers before and after 1 000 000?'),
            back: q('Liền trước là 999 999, liền sau là 1 000 001.', 'Before: 999 999. After: 1 000 001.'),
            figure: { svg: picNeighbors, alt: q('999 999, 1 000 000 và 1 000 001.', '999 999, 1 000 000 and 1 000 001.') } }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
